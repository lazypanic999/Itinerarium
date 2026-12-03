'use strict';

const { HttpError } = require('./errors');
const { createJsonFetcher, getPlaceContext } = require('./places');

const NVIDIA_API_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';
const DEFAULT_MODELS = 'openai/gpt-oss-20b,deepseek-ai/deepseek-v4-flash-0731';
const CATEGORIES = ['muze', 'yemek', 'gezi', 'manzara', 'ulasim'];
const PACES = ['slow', 'medium', 'fast', 'düşük', 'orta', 'yüksek'];

function normalizeRequest(body) {
  if (!body || typeof body !== 'object') throw new HttpError(400, 'Request body must be a JSON object.');
  for (const key of ['destination', 'startDate', 'language']) {
    if (typeof body[key] !== 'string' || !body[key].trim()) throw new HttpError(400, `${key} is required.`);
  }
  const dayCount = Number(body.dayCount);
  if (!Number.isInteger(dayCount) || dayCount < 1 || dayCount > 14) throw new HttpError(400, 'dayCount must be between 1 and 14.');
  return {
    destination: body.destination.trim().slice(0, 100),
    startDate: body.startDate,
    dayCount,
    budget: body.budget !== '' && Number.isFinite(Number(body.budget)) ? Number(body.budget) : null,
    interests: String(body.interests || '').slice(0, 400),
    tripType: String(body.tripType || '').slice(0, 100),
    food: String(body.food || '').slice(0, 200),
    pace: PACES.includes(body.pace) ? body.pace : 'medium',
    walkingLimit: String(body.walkingLimit || '').slice(0, 50),
    startLocation: String(body.startLocation || '').slice(0, 150),
    language: body.language === 'tr' ? 'tr' : 'en'
  };
}

function itineraryPrompt(preferences, context) {
  const language = preferences.language === 'tr' ? 'Turkish' : 'English';
  return `Create a ${preferences.dayCount}-day travel itinerary in ${language}. You are a planner, not a place-data source. Use ONLY the verified candidate IDs provided below; never invent a place, address, opening hour, price, distance, or route. Group nearby candidate coordinates into efficient daily sequences and honor the origin when present. Return ONLY JSON: {"days":[{"activities":[{"time":"HH:MM","placeId":"candidate id","title":"short title","note":"short practical note","category":"${CATEGORIES.join('|')}"}]}]}. Each day must have 3 or 4 activities with ascending times.\nPreferences: ${JSON.stringify(preferences)}\nVerified map-tool context: ${JSON.stringify(context)}`;
}

// Validates model output and maps every activity onto a verified place.
function parsePlan(text, context, dayCount) {
  let parsed;
  try { parsed = JSON.parse(String(text).replace(/```json|```/g, '').trim()); } catch { throw new HttpError(502, 'The model did not return valid JSON.'); }
  if (!Array.isArray(parsed.days) || parsed.days.length !== dayCount) throw new HttpError(502, 'The model returned an invalid day count.');
  const places = new Map(context.candidates.map((place) => [place.id, place]));
  const seen = new Set();
  const pickReplacement = (category) =>
    [...places.values()].find((c) => !seen.has(c.id) && (category !== 'yemek' || /restaurant|cafe/.test(c.category))) ||
    [...places.values()].find((c) => !seen.has(c.id));

  return {
    destination: context.destination,
    days: parsed.days.map((day, dayIndex) => {
      if (!Array.isArray(day.activities) || day.activities.length < 2 || day.activities.length > 5) {
        throw new HttpError(502, `The model returned an invalid activity count for day ${dayIndex + 1}.`);
      }
      let previousTime = '';
      seen.clear();
      const activities = day.activities.map((activity) => {
        if (!/^\d{2}:\d{2}$/.test(activity.time || '') || activity.time <= previousTime) throw new HttpError(502, 'The model returned invalid activity times.');
        previousTime = activity.time;
        const category = CATEGORIES.includes(activity.category) ? activity.category : 'gezi';
        let place = places.get(activity.placeId);
        const needsReplacement = !place || seen.has(place.id);
        if (needsReplacement) {
          place = pickReplacement(category);
          if (!place) throw new HttpError(502, 'Not enough verified places were found for a unique daily plan.');
        }
        seen.add(place.id);
        return {
          time: activity.time,
          title: String(needsReplacement ? place.name : activity.title || place.name).slice(0, 80),
          note: String(activity.note || '').slice(0, 160),
          category,
          place
        };
      });
      return { activities };
    })
  };
}

function createItineraryService({ env = process.env, fetchImpl = fetch } = {}) {
  const fetchJson = createJsonFetcher(fetchImpl);

  return async function createItinerary(preferences) {
    if (!env.NVIDIA_API_KEY) throw new HttpError(503, 'The AI planner is not configured on this server.');
    const context = await getPlaceContext(fetchJson, preferences.destination, preferences.startLocation);
    const models = (env.NVIDIA_MODEL || DEFAULT_MODELS).split(',').map((m) => m.trim()).filter(Boolean);
    let unavailableModelError;
    for (const model of models) {
      const response = await fetchImpl(NVIDIA_API_URL, {
        method: 'POST',
        signal: AbortSignal.timeout(90_000),
        headers: { Authorization: `Bearer ${env.NVIDIA_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          max_tokens: 800,
          ...(model === 'openai/gpt-oss-20b' ? { reasoning_effort: 'low' } : {}),
          messages: [
            { role: 'system', content: 'Follow the requested JSON schema exactly.' },
            { role: 'user', content: itineraryPrompt(preferences, context) }
          ]
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (response.ok) return parsePlan(payload.choices?.[0]?.message?.content, context, preferences.dayCount);
      if ([404, 410].includes(response.status)) {
        unavailableModelError = payload.error?.message || `NVIDIA NIM returned ${response.status} for ${model}.`;
        continue;
      }
      throw new HttpError(502, payload.error?.message || `NVIDIA NIM returned ${response.status}.`);
    }
    throw new HttpError(502, unavailableModelError || 'No configured NVIDIA model is available.');
  };
}

module.exports = { normalizeRequest, itineraryPrompt, parsePlan, createItineraryService };
