'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeRequest, parsePlan } = require('../server/lib/itinerary');
const { toCandidates } = require('../server/lib/places');

const valid = { destination: 'Rome, Italy', startDate: '2026-12-24', dayCount: 2, language: 'tr' };

const context = {
  destination: { name: 'Rome', latitude: 41.9, longitude: 12.49 },
  candidates: [
    { id: 'node-1', name: 'Colosseum', category: 'attraction' },
    { id: 'node-2', name: 'Vatican Museums', category: 'museum' },
    { id: 'node-3', name: 'Trattoria', category: 'restaurant' },
    { id: 'node-4', name: 'Pincio', category: 'viewpoint' }
  ]
};

test('normalizeRequest accepts a valid request and fills defaults', () => {
  const result = normalizeRequest({ ...valid, budget: '', pace: 'unknown' });
  assert.equal(result.dayCount, 2);
  assert.equal(result.budget, null);
  assert.equal(result.pace, 'medium');
  assert.equal(result.language, 'tr');
});

test('normalizeRequest rejects missing fields and bad day counts with 400', () => {
  assert.throws(() => normalizeRequest({ ...valid, destination: ' ' }), { status: 400 });
  assert.throws(() => normalizeRequest({ ...valid, dayCount: 15 }), { status: 400 });
  assert.throws(() => normalizeRequest(null), { status: 400 });
});

test('parsePlan maps activities onto verified places', () => {
  const text = JSON.stringify({ days: [
    { activities: [{ time: '09:00', placeId: 'node-1', title: 'Colosseum tour', category: 'gezi' }, { time: '13:00', placeId: 'node-3', category: 'yemek' }] },
    { activities: [{ time: '10:00', placeId: 'node-2', category: 'muze' }, { time: '18:00', placeId: 'node-4', category: 'manzara' }] }
  ] });
  const plan = parsePlan(text, context, 2);
  assert.equal(plan.days.length, 2);
  assert.equal(plan.days[0].activities[0].title, 'Colosseum tour');
  assert.equal(plan.days[0].activities[1].place.name, 'Trattoria');
});

test('parsePlan replaces invented or repeated places with verified ones', () => {
  const text = '```json\n' + JSON.stringify({ days: [
    { activities: [{ time: '09:00', placeId: 'node-1' }, { time: '11:00', placeId: 'made-up', title: 'Fake Palace' }, { time: '12:00', placeId: 'node-1' }] }
  ] }) + '\n```';
  const [day] = parsePlan(text, context, 1).days;
  const ids = day.activities.map((a) => a.place.id);
  assert.equal(new Set(ids).size, 3);
  assert.ok(!day.activities.some((a) => a.title === 'Fake Palace'));
});

test('parsePlan rejects wrong day counts, bad times and invalid JSON with 502', () => {
  assert.throws(() => parsePlan('{"days":[]}', context, 1), { status: 502 });
  const badTimes = JSON.stringify({ days: [{ activities: [{ time: '12:00', placeId: 'node-1' }, { time: '09:00', placeId: 'node-2' }] }] });
  assert.throws(() => parsePlan(badTimes, context, 1), { status: 502 });
  assert.throws(() => parsePlan('not json', context, 1), { status: 502 });
});

test('toCandidates drops unnamed places and duplicates', () => {
  const result = toCandidates([
    { type: 'node', id: 1, lat: 1, lon: 1, tags: { name: 'A' } },
    { type: 'node', id: 1, lat: 1, lon: 1, tags: { name: 'A' } },
    { type: 'way', id: 2, center: { lat: 2, lon: 2 }, tags: { name: 'B', historic: 'castle' } },
    { type: 'node', id: 3, lat: 3, lon: 3, tags: {} }
  ]);
  assert.deepEqual(result.map((p) => p.id), ['node-1', 'way-2']);
  assert.equal(result[1].category, 'castle');
});
