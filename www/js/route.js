/* Route optimiser: groups nearby sights into the same day and orders each day so you are not
   crossing the city back and forth. Meal and evening times stay where they are; only which
   sight sits in which daytime slot changes. Lunches and dinners are swapped between days so they
   land near that day's sights. */
const Route = (() => {
  const isMeal = (a) => a.cat === 'yemek';
  const isFixed = (a) => a.time >= '17:30' || a.cat === 'ulasim' && /^(Günübirlik|Day trip)/.test(a.title);
  const isDayTripDay = (d) => d.activities.some((a) => /^(Günübirlik|Day trip)/.test(a.title));

  function centroid(points) {
    if (!points.length) return null;
    return { lat: points.reduce((s, p) => s + p.lat, 0) / points.length, lon: points.reduce((s, p) => s + p.lon, 0) / points.length };
  }

  // Nearest-neighbour ordering, starting from the point farthest from the group's centre.
  function order(items) {
    if (items.length < 3) return items;
    const c = centroid(items.map((x) => x.pos));
    const left = [...items];
    left.sort((a, b) => Geo.km(b.pos, c) - Geo.km(a.pos, c));
    const out = [left.shift()];
    while (left.length) {
      const last = out[out.length - 1].pos;
      left.sort((a, b) => Geo.km(a.pos, last) - Geo.km(b.pos, last));
      out.push(left.shift());
    }
    return out;
  }

  async function optimize(trip, onProgress) {
    const days = trip.days.filter((d) => !isDayTripDay(d));
    const sights = [];
    const meals = { lunch: [], dinner: [] };
    days.forEach((d, di) => d.activities.forEach((a) => {
      if (isMeal(a) && a.kind === 'food') (a.time < '16:00' ? meals.lunch : meals.dinner).push({ a, di });
      else if (!isMeal(a) && !isFixed(a)) sights.push({ a, di });
    }));
    const all = [...sights, ...meals.lunch, ...meals.dinner];
    let done = 0;
    await Promise.all(all.map(async (x) => {
      x.pos = await Geo.locate(x.a, trip.place);
      done++;
      if (onProgress) onProgress(done, all.length);
    }));

    const placed = sights.filter((x) => x.pos);
    if (placed.length < 3) return 0;

    // Each day keeps its number of sight slots; days are filled from a seed (the day's first sight)
    // with the nearest remaining sights.
    const slots = days.map((d, di) => d.activities.filter((a) => !isMeal(a) && !isFixed(a)).filter((a) => placed.some((x) => x.a === a)).map((a) => a.time).sort());
    const remaining = new Set(placed);
    const groups = days.map(() => []);
    days.forEach((d, di) => {
      if (!slots[di].length) return;
      const seed = placed.find((x) => x.di === di && remaining.has(x)) || [...remaining][0];
      if (!seed) return;
      remaining.delete(seed);
      groups[di].push(seed);
      while (groups[di].length < slots[di].length && remaining.size) {
        const c = centroid(groups[di].map((x) => x.pos));
        let best = null, bestD = Infinity;
        for (const x of remaining) { const dd = Geo.km(x.pos, c); if (dd < bestD) { best = x; bestD = dd; } }
        remaining.delete(best);
        groups[di].push(best);
      }
    });

    let moved = 0;
    days.forEach((d, di) => {
      const ordered = order(groups[di]);
      const keep = d.activities.filter((a) => !placed.some((x) => x.a === a));
      ordered.forEach((x, k) => {
        if (x.di !== di || x.a.time !== slots[di][k]) moved++;
        x.a.time = slots[di][k];
      });
      d.activities = [...keep, ...ordered.map((x) => x.a)];
    });

    // Swap restaurants so each day's meals are near that day's sights.
    for (const kind of ['lunch', 'dinner']) {
      const list = meals[kind].filter((x) => x.pos);
      const pool = new Set(list);
      const centres = days.map((d) => centroid(d.activities.filter((a) => !isMeal(a)).map((a) => (placed.find((x) => x.a === a) || {}).pos).filter(Boolean)));
      const slotsByDay = days.map((d, di) => list.filter((x) => x.di === di).map((x) => x.a.time));
      days.forEach((d, di) => {
        if (!centres[di]) return;
        slotsByDay[di].forEach((time) => {
          let best = null, bestD = Infinity;
          for (const x of pool) { const dd = Geo.km(x.pos, centres[di]); if (dd < bestD) { best = x; bestD = dd; } }
          if (!best) return;
          pool.delete(best);
          if (best.di !== di) {
            days[best.di].activities = days[best.di].activities.filter((a) => a !== best.a);
            d.activities.push(best.a);
            moved++;
          }
          best.a.time = time;
          best.newDay = di;
        });
      });
      // Any day that lost a meal without receiving one keeps a free slot; nothing is dropped.
      list.filter((x) => pool.has(x)).forEach((x) => { if (!days[x.di].activities.includes(x.a)) days[x.di].activities.push(x.a); });
    }
    days.forEach((d) => d.activities.sort((a, b) => (a.time || "").localeCompare(b.time || "")));
    return moved;
  }

  return { optimize };
})();
