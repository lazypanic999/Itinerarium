'use strict';

const { HttpError } = require('./errors');

const USER_AGENT = 'Itinerarium/1.1 (travel-planner)';
const OVERPASS_ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];

function createJsonFetcher(fetchImpl) {
  return async function fetchJson(url, options = {}, timeout = 12_000) {
    const response = await fetchImpl(url, { ...options, signal: AbortSignal.timeout(timeout) });
    if (!response.ok) throw new HttpError(502, `Place data provider returned ${response.status}.`);
    return response.json();
  };
}

async function fetchPlaces(fetchJson, query) {
  const options = {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': USER_AGENT },
    body: `data=${encodeURIComponent(query)}`
  };
  let lastError;
  for (const endpoint of OVERPASS_ENDPOINTS) {
    try { return await fetchJson(endpoint, options, 30_000); } catch (error) { lastError = error; }
  }
  throw lastError;
}

function geocode(fetchJson, query) {
  return fetchJson(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`,
    { headers: { 'User-Agent': USER_AGENT } }
  );
}

function toCandidates(elements) {
  const candidates = elements.map((element) => {
    const tags = element.tags || {};
    const point = element.center || element;
    return {
      id: `${element.type}-${element.id}`,
      name: tags.name,
      category: tags.tourism || tags.historic || tags.amenity || 'sightseeing',
      latitude: point.lat,
      longitude: point.lon,
      address: [tags['addr:street'], tags['addr:housenumber']].filter(Boolean).join(' ') || null
    };
  }).filter((place) => place.name && Number.isFinite(place.latitude) && Number.isFinite(place.longitude));
  return [...new Map(candidates.map((place) => [place.id, place])).values()].slice(0, 20);
}

// Resolves the destination and collects verified OpenStreetMap places the model may choose from.
async function getPlaceContext(fetchJson, destination, startLocation) {
  const [city] = await geocode(fetchJson, destination);
  if (!city) throw new HttpError(422, 'Destination could not be found.');
  const latitude = Number(city.lat);
  const longitude = Number(city.lon);
  const around = `around:12000,${latitude},${longitude}`;
  const overpassQuery = `[out:json][timeout:10];(nwr["tourism"~"attraction|museum|gallery|viewpoint"](${around});nwr["historic"](${around});nwr["amenity"~"restaurant|cafe"](${around}););out center tags 50;`;
  const candidates = toCandidates((await fetchPlaces(fetchJson, overpassQuery)).elements || []);
  if (candidates.length < 4) throw new HttpError(422, 'Not enough verified places were found for this destination.');

  let origin = null;
  if (startLocation) {
    const [found] = await geocode(fetchJson, `${startLocation}, ${destination}`);
    if (found) origin = { name: found.display_name, latitude: Number(found.lat), longitude: Number(found.lon) };
  }
  return { destination: { name: city.display_name, latitude, longitude }, origin, candidates };
}

module.exports = { createJsonFetcher, getPlaceContext, toCandidates };
