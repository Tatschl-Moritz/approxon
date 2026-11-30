// Datenbank-Attrappe für lokale Tests unter Windows (better-sqlite3 lässt sich dort ohne
// Build-Tools nicht installieren). Gleiche Schnittstelle wie api/src/db.js, aber nur im Arbeitsspeicher.
//
// Verwendung: api/ in einen Testordner kopieren, dort src/db.js durch diese Datei ersetzen,
// shared/ daneben kopieren, "npm install fastify@4 @fastify/rate-limit@9" und "node src/server.js".
// NICHT auf dem echten Server verwenden.
const rows = [];

export function saveScore(e) {
  rows.push(Object.assign({ id: rows.length + 1 }, e));
  return rows.length;
}

export function topScores(mode, level, focus, from, to, limit) {
  return rows.filter(function (r) {
    return r.mode === mode && r.level === level && r.focus === focus && r.day >= from && r.day <= to;
  }).sort(function (a, b) {
    return b.score - a.score || a.durationMs - b.durationMs;
  }).slice(0, limit);
}

export function rankOf(id) {
  const r = rows[id - 1];
  return rows.filter(function (x) {
    return x.mode === r.mode && x.level === r.level && x.focus === r.focus && x.day === r.day && x.score > r.score;
  }).length + 1;
}

export function deleteOldScores() {}
