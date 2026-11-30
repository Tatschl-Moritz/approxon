// SQLite-Datenbank für das Ranking.
// Datensparsam: nur Nickname, Modus, Punkte und Datum. Keine IP, keine E-Mail.

import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

let DB_PATH = "./data/approxon.db";
if (process.env.DB_PATH) {
  DB_PATH = process.env.DB_PATH;
}

mkdirSync(dirname(DB_PATH), { recursive: true });

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mode TEXT NOT NULL,
    level TEXT NOT NULL DEFAULT 'matura',
    focus TEXT NOT NULL DEFAULT 'gemischt',
    day TEXT NOT NULL,
    nickname TEXT NOT NULL,
    score INTEGER NOT NULL,
    correct INTEGER NOT NULL,
    total INTEGER NOT NULL,
    duration_ms INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_scores_mode_day ON scores (mode, day);
`);

// Bestehende Datenbank (vor Einführung der Niveaus) um die Spalte "level" ergänzen
const columns = db.prepare("PRAGMA table_info(scores)").all().map(function (c) {
  return c.name;
});
if (!columns.includes("level")) {
  db.exec("ALTER TABLE scores ADD COLUMN level TEXT NOT NULL DEFAULT 'matura'");
}
if (!columns.includes("focus")) {
  db.exec("ALTER TABLE scores ADD COLUMN focus TEXT NOT NULL DEFAULT 'gemischt'");
}
db.exec("CREATE INDEX IF NOT EXISTS idx_scores_board ON scores (mode, level, focus, day)");

const insertStmt = db.prepare(`
  INSERT INTO scores (mode, level, focus, day, nickname, score, correct, total, duration_ms)
  VALUES (@mode, @level, @focus, @day, @nickname, @score, @correct, @total, @durationMs)
`);

export function saveScore(entry) {
  const info = insertStmt.run(entry);
  return info.lastInsertRowid;
}

const ORDER = "ORDER BY score DESC, duration_ms ASC, created_at ASC";

export function topScores(mode, level, focus, fromDay, toDay, limit) {
  const stmt = db.prepare(`
    SELECT nickname, score, correct, total, duration_ms AS durationMs, day
    FROM scores
    WHERE mode = ? AND level = ? AND focus = ? AND day >= ? AND day <= ?
    ${ORDER}
    LIMIT ?
  `);
  return stmt.all(mode, level, focus, fromDay, toDay, limit);
}

export function rankOf(id) {
  const row = db.prepare("SELECT * FROM scores WHERE id = ?").get(id);
  if (!row) {
    return null;
  }
  const better = db.prepare(`
    SELECT COUNT(*) AS n FROM scores
    WHERE mode = ? AND level = ? AND focus = ? AND day = ? AND (score > ? OR (score = ? AND duration_ms < ?))
  `).get(row.mode, row.level, row.focus, row.day, row.score, row.score, row.duration_ms);
  return better.n + 1;
}

// Speicherdauer laut Datenschutzerklärung: 12 Monate
export function deleteOldScores() {
  db.prepare("DELETE FROM scores WHERE created_at < datetime('now', '-12 months')").run();
}
