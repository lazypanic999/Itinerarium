'use strict';

// Fixed-window, in-memory limiter. Good enough for a single instance; use a shared store when scaling out.
function createRateLimiter({ limit, windowMs, now = Date.now }) {
  const hits = new Map();
  return function check(key) {
    const time = now();
    let entry = hits.get(key);
    if (!entry || time - entry.start >= windowMs) {
      entry = { start: time, count: 0 };
      hits.set(key, entry);
    }
    entry.count += 1;
    if (hits.size > 10_000) {
      for (const [k, v] of hits) if (time - v.start >= windowMs) hits.delete(k);
    }
    const retryAfter = Math.ceil((entry.start + windowMs - time) / 1000);
    return { allowed: entry.count <= limit, remaining: Math.max(0, limit - entry.count), retryAfter };
  };
}

module.exports = { createRateLimiter };
