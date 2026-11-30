// Deterministischer Zufallsgenerator (mulberry32).
// Gleicher Seed => gleiche Zahlenfolge. Wird für die Tageschallenge genutzt,
// damit alle Spieler:innen am selben Tag dieselben Aufgaben bekommen.

export function hashString(text) {
  let hash = 1779033703 ^ text.length;
  for (let i = 0; i < text.length; i++) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 3432918353);
    hash = (hash << 13) | (hash >>> 19);
  }
  hash = Math.imul(hash ^ (hash >>> 16), 2246822507);
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
  return (hash ^ (hash >>> 16)) >>> 0;
}

export function createRng(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomSeed() {
  return Math.floor(Math.random() * 4294967296);
}

export function randInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

// Zufallszahl in Schritten, z. B. randStep(rng, 0.5, 10, 0.5) => 0.5, 1, 1.5 ...
export function randStep(rng, min, max, step) {
  const steps = Math.round((max - min) / step);
  const value = min + randInt(rng, 0, steps) * step;
  return Math.round(value * 1e6) / 1e6;
}

// Mischt eine Kopie der Liste (Fisher-Yates)
export function shuffle(rng, list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}
