// Approxon API
// Der Server erzeugt die Ranking-Aufgaben und prüft die Antworten selbst.
// Der Browser bekommt nie die Lösung vorab – so kann niemand einfach
// einen Fake-Score schicken.

import Fastify from "fastify";
import rateLimit from "@fastify/rate-limit";
import { randomUUID } from "node:crypto";
import {
  generateTask, publicTask, solutionOf, checkAnswer, parseAnswer, dailyTasks,
  freeTopicsForLevel, normalizeLevel, normalizeFocus, DAILY_LENGTH
} from "../../shared/tasks.js";
import { createRng, randomSeed } from "../../shared/random.js";
import { saveScore, topScores, rankOf, deleteOldScores } from "./db.js";

function env(name, fallback) {
  const value = process.env[name];
  if (value === undefined || value === "") {
    return fallback;
  }
  return value;
}

const PORT = Number(env("PORT", "3001"));
const HOST = env("HOST", "127.0.0.1");
const BLITZ_MS = 60000;
const GRACE_MS = 2000;
const SESSION_TTL_MS = 15 * 60 * 1000;
const NICKNAME_RE = /^[A-Za-z0-9ÄÖÜäöüß_-]{3,16}$/;

// Datenschutz: Fastify-Request-Logs würden IP-Adressen enthalten -> aus.
const app = Fastify({ logger: { level: "warn" }, disableRequestLogging: true, trustProxy: true });

// Rate-Limit: hält IP-Adressen nur kurz im Arbeitsspeicher (1 Minute), nie auf der Platte.
await app.register(rateLimit, { max: 120, timeWindow: "1 minute" });

const sessions = new Map();

function today() {
  // Tageswechsel nach österreichischer Zeit
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Vienna" }).format(new Date());
}

function daysAgo(n) {
  const d = new Date(Date.now() - n * 86400000);
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Vienna" }).format(d);
}

function cleanupSessions() {
  const now = Date.now();
  for (const [id, s] of sessions) {
    if (now - s.startedAt > SESSION_TTL_MS) {
      sessions.delete(id);
    }
  }
}
setInterval(cleanupSessions, 60000).unref();
setInterval(deleteOldScores, 24 * 3600 * 1000).unref();
deleteOldScores();

function nextTask(session) {
  if (session.mode === "daily") {
    return session.dailyList[session.index];
  }
  return generateTask(session.rng, freeTopicsForLevel(session.level, session.focus), session.level);
}

function isOver(session) {
  if (session.mode === "daily") {
    return session.index >= DAILY_LENGTH;
  }
  return Date.now() > session.startedAt + BLITZ_MS + GRACE_MS;
}

app.get("/api/health", async function () {
  return { ok: true };
});

app.post("/api/session", async function (request, reply) {
  const body = request.body;
  let mode = "blitz";
  if (body && body.mode === "daily") {
    mode = "daily";
  }
  let level = "matura";
  if (body && typeof body.level === "string") {
    level = normalizeLevel(body.level);
  }
  let focus = "gemischt";
  if (body && typeof body.focus === "string") {
    focus = normalizeFocus(body.focus);
  }
  const session = {
    id: randomUUID(),
    mode: mode,
    level: level,
    focus: focus,
    day: today(),
    startedAt: Date.now(),
    index: 0,
    correct: 0,
    answered: 0,
    finished: false,
    rng: createRng(randomSeed()),
    dailyList: null,
    current: null
  };
  if (mode === "daily") {
    session.dailyList = dailyTasks(session.day, level, focus);
  }
  session.current = nextTask(session);
  sessions.set(session.id, session);

  let total = null;
  let timeLimitMs = null;
  if (mode === "daily") {
    total = DAILY_LENGTH;
  } else {
    timeLimitMs = BLITZ_MS;
  }
  reply.code(201);
  return {
    sessionId: session.id,
    mode: mode,
    level: level,
    focus: focus,
    day: session.day,
    total: total,
    timeLimitMs: timeLimitMs,
    task: publicTask(session.current)
  };
});

app.post("/api/session/:id/answer", async function (request, reply) {
  const session = sessions.get(request.params.id);
  if (!session || session.finished) {
    reply.code(404);
    return { error: "Sitzung nicht gefunden oder abgelaufen." };
  }
  if (isOver(session)) {
    reply.code(409);
    return { error: "Die Zeit ist abgelaufen.", over: true };
  }
  const body = request.body;
  let raw = "";
  if (body && typeof body.answer === "string") {
    raw = body.answer.slice(0, 40);
  }
  let skipped = false;
  if (body && body.skip === true) {
    skipped = true;
  }

  const task = session.current;
  let correct = false;
  if (!skipped) {
    correct = checkAnswer(task, parseAnswer(raw));
  }
  session.answered += 1;
  if (correct) {
    session.correct += 1;
  }
  session.index += 1;

  let next = null;
  if (!isOver(session)) {
    session.current = nextTask(session);
    next = publicTask(session.current);
  }

  return Object.assign(solutionOf(task), {
    correct: correct,
    score: session.correct,
    answered: session.answered,
    next: next
  });
});

app.post("/api/session/:id/finish", async function (request, reply) {
  const session = sessions.get(request.params.id);
  if (!session || session.finished) {
    reply.code(404);
    return { error: "Sitzung nicht gefunden oder abgelaufen." };
  }
  if (session.mode === "blitz" && Date.now() < session.startedAt + BLITZ_MS - 1000) {
    reply.code(409);
    return { error: "Der Blitz-Modus läuft noch." };
  }
  if (session.mode === "daily" && session.index < DAILY_LENGTH) {
    reply.code(409);
    return { error: "Die Tageschallenge ist noch nicht fertig." };
  }
  const body = request.body;
  let nickname = "";
  if (body && typeof body.nickname === "string") {
    nickname = body.nickname.trim();
  }
  if (!NICKNAME_RE.test(nickname)) {
    reply.code(400);
    return { error: "Nickname: 3–16 Zeichen, nur Buchstaben, Ziffern, _ und -." };
  }
  session.finished = true;
  let durationMs = Date.now() - session.startedAt;
  if (session.mode === "blitz") {
    durationMs = BLITZ_MS;
  }
  const id = saveScore({
    mode: session.mode,
    level: session.level,
    focus: session.focus,
    day: session.day,
    nickname: nickname,
    score: session.correct,
    correct: session.correct,
    total: session.answered,
    durationMs: durationMs
  });
  sessions.delete(session.id);
  return { saved: true, rank: rankOf(id), score: session.correct };
});

app.get("/api/leaderboard", async function (request) {
  const q = request.query;
  let mode = "blitz";
  if (q.mode === "daily") {
    mode = "daily";
  }
  let level = "matura";
  if (typeof q.level === "string") {
    level = normalizeLevel(q.level);
  }
  let focus = "gemischt";
  if (typeof q.focus === "string") {
    focus = normalizeFocus(q.focus);
  }
  let from = today();
  if (q.range === "week") {
    from = daysAgo(6);
  } else if (q.range === "all") {
    from = "0000-00-00";
  }
  return { mode: mode, level: level, focus: focus, from: from, to: today(), entries: topScores(mode, level, focus, from, today(), 50) };
});

app.listen({ port: PORT, host: HOST }).then(function () {
  console.log("Approxon API läuft auf http://" + HOST + ":" + PORT);
});
