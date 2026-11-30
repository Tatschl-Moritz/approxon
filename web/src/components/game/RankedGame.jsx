import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { startSession, sendAnswer, finishSession } from "../../lib/api.js";
import { load, save } from "../../lib/storage.js";
import { play } from "../../lib/sound.js";
import TaskView from "./TaskView.jsx";
import Feedback from "./Feedback.jsx";
import { LEVELS, FOCUSES } from "@shared/tasks.js";

const NICK_RE = /^[A-Za-z0-9ÄÖÜäöüß_-]{3,16}$/;

function viennaToday() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Vienna" }).format(new Date());
}

// Ranking-Spiel: Aufgaben kommen vom Server, der Server prüft die Antworten.
export default function RankedGame(props) {
  const mode = props.mode;
  const level = props.level;
  const focus = props.focus;
  let focusLabel = focus;
  FOCUSES.forEach(function (f) {
    if (f.id === focus) {
      focusLabel = f.label;
    }
  });
  let levelLabel = level;
  LEVELS.forEach(function (l) {
    if (l.id === level) {
      levelLabel = l.label;
    }
  });
  const dailyKey = "dailyDone-" + level + "-" + focus;
  const [phase, setPhase] = useState("intro");
  const [session, setSession] = useState(null);
  const [task, setTask] = useState(null);
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [remaining, setRemaining] = useState(60000);
  const [timeNotice, setTimeNotice] = useState("");
  const [nickname, setNickname] = useState(load("nickname", ""));
  const [nickError, setNickError] = useState("");
  const [result, setResult] = useState(null);
  const deadlineRef = useRef(0);
  const warnedRef = useRef(false);
  const nickId = useId();
  const nickErrId = useId();
  const resultHeadingRef = useRef(null);

  const alreadyPlayedToday = mode === "daily" && load(dailyKey, "") === viennaToday();

  // Countdown für die Blitzrunde
  useEffect(function () {
    if (phase !== "playing" || mode !== "blitz") {
      return undefined;
    }
    const timer = setInterval(function () {
      const left = deadlineRef.current - Date.now();
      if (left <= 10000 && !warnedRef.current) {
        warnedRef.current = true;
        setTimeNotice("Noch 10 Sekunden.");
      }
      if (left <= 0) {
        setRemaining(0);
        setPhase("result");
      } else {
        setRemaining(left);
      }
    }, 200);
    return function () {
      clearInterval(timer);
    };
  }, [phase, mode]);

  useEffect(function () {
    if (phase === "result" && resultHeadingRef.current !== null) {
      resultHeadingRef.current.focus();
    }
  }, [phase]);

  async function begin() {
    setPhase("loading");
    setError("");
    try {
      const data = await startSession(mode, level, focus);
      setSession(data);
      setTask(data.task);
      setIndex(0);
      setScore(0);
      setAnswered(0);
      setFeedback(null);
      warnedRef.current = false;
      setTimeNotice("");
      if (data.timeLimitMs !== null) {
        deadlineRef.current = Date.now() + data.timeLimitMs;
        setRemaining(data.timeLimitMs);
      }
      setPhase("playing");
    } catch (err) {
      setError(err.message);
      setPhase("error");
    }
  }

  async function answer(value, skip) {
    if (busy) {
      return;
    }
    setBusy(true);
    try {
      const data = await sendAnswer(session.sessionId, value, skip);
      if (data.correct) {
        play("ui-richtig");
      } else if (!skip) {
        play("ui-falsch");
      }
      let nextSpoken = null;
      if (data.next !== null) {
        nextSpoken = data.next.spoken;
      }
      setFeedback({
        correct: data.correct,
        skipped: skip,
        resultTex: data.resultTex,
        resultSpoken: data.resultSpoken,
        unit: data.unit,
        solution: data.solution,
        note: data.note,
        nextSpoken: nextSpoken
      });
      setScore(data.score);
      setAnswered(data.answered);
      if (data.next === null) {
        setPhase("result");
      } else {
        setTask(data.next);
        setIndex(index + 1);
      }
    } catch (err) {
      if (err.status === 409) {
        setPhase("result");
      } else {
        setError(err.message);
        setPhase("error");
      }
    } finally {
      setBusy(false);
    }
  }

  async function submitScore(e) {
    e.preventDefault();
    const nick = nickname.trim();
    if (!NICK_RE.test(nick)) {
      setNickError("Bitte 3–16 Zeichen verwenden: Buchstaben, Ziffern, _ oder -.");
      return;
    }
    setNickError("");
    setBusy(true);
    try {
      const data = await finishSession(session.sessionId, nick);
      save("nickname", nick);
      if (mode === "daily") {
        save(dailyKey, viennaToday());
      }
      setResult(data);
      setPhase("saved");
    } catch (err) {
      setNickError(err.message);
    } finally {
      setBusy(false);
    }
  }

  let title = "Blitzrunde · " + levelLabel + " · " + focusLabel;
  if (mode === "daily") {
    title = "Tageschallenge · " + levelLabel + " · " + focusLabel;
  }

  // ---------- Intro ----------
  if (phase === "intro" || phase === "loading") {
    let rules = (
      <>
        <p>
          Du hast <strong>60 Sekunden</strong>. Löse so viele Aufgaben wie möglich. Jede richtige Antwort zählt einen Punkt.
        </p>
        <p className="hint">
          Hinweis zur Barrierefreiheit: Das Zeitlimit ist Teil des Wettbewerbs und kann hier nicht verlängert
          werden. Ohne Zeitdruck übst du im Training.
        </p>
      </>
    );
    if (mode === "daily") {
      rules = (
        <p>
          <strong>10 Aufgaben</strong>, für alle gleich. Gewertet wird die Anzahl richtiger Antworten,
          bei Gleichstand gewinnt die schnellere Zeit. Ein Versuch pro Tag.
        </p>
      );
    }
    let startButton = (
      <button type="button" className="btn btn-primary" onClick={begin} disabled={phase === "loading"}>
        {title} starten
      </button>
    );
    if (alreadyPlayedToday) {
      startButton = (
        <p className="success-box">
          Du hast die heutige Challenge schon gespielt. Morgen gibt es neue Aufgaben –
          schau inzwischen ins <Link to="/ranking">Ranking</Link>.
        </p>
      );
    }
    return (
      <div className="game-shell">
        <h2 style={{ marginTop: 0 }}>{title}</h2>
        {rules}
        <p className="hint">
          Hinweise gibt es hier nicht – sonst wäre das Ranking unfair. Zum Üben mit Hinweisen nimm das Training.
        </p>
        <p className="hint">
          Für das Ranking speichern wir nur deinen Nickname und dein Ergebnis (siehe <Link to="/datenschutz">Datenschutz</Link>).
        </p>
        <div className="btn-row">
          {startButton}
          <button type="button" className="btn btn-secondary" onClick={props.onBack}>Zurück</button>
        </div>
      </div>
    );
  }

  // ---------- Fehler ----------
  if (phase === "error") {
    return (
      <div className="game-shell">
        <h2 style={{ marginTop: 0 }}>Das hat nicht geklappt</h2>
        <p role="alert">{error}</p>
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={begin}>Erneut versuchen</button>
          <button type="button" className="btn btn-secondary" onClick={props.onBack}>Zurück</button>
        </div>
      </div>
    );
  }

  // ---------- Ergebnis ----------
  if (phase === "result" || phase === "saved") {
    let body = null;
    if (phase === "saved") {
      body = (
        <div className="success-box" role="status">
          <p style={{ margin: 0 }}>
            Gespeichert! Du bist heute auf <strong>Platz {result.rank}</strong> ({levelLabel} · {focusLabel}).
          </p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link to="/ranking" className="btn btn-primary">Zum Ranking</Link>
            <button type="button" className="btn btn-secondary" onClick={props.onBack}>Andere Spielart</button>
          </div>
        </div>
      );
    } else {
      let errorEl = null;
      let invalid = "false";
      if (nickError) {
        invalid = "true";
        errorEl = <p id={nickErrId} className="error-text" role="alert">{nickError}</p>;
      }
      body = (
        <form onSubmit={submitScore} noValidate>
          <div className="field">
            <label htmlFor={nickId}>Nickname für das Ranking</label>
            <span className="hint" id={nickId + "-hint"}>3–16 Zeichen. Bitte nicht deinen echten vollen Namen.</span>
            <input
              id={nickId}
              type="text"
              autoComplete="nickname"
              value={nickname}
              aria-invalid={invalid}
              aria-describedby={nickId + "-hint " + nickErrId}
              onChange={function (e) { setNickname(e.target.value); }}
            />
            {errorEl}
          </div>
          <div className="btn-row">
            <button type="submit" className="btn btn-primary" disabled={busy}>Ergebnis eintragen</button>
            <button type="button" className="btn btn-secondary" onClick={props.onBack}>Nicht eintragen</button>
          </div>
        </form>
      );
    }
    return (
      <div className="game-shell">
        <h2 ref={resultHeadingRef} tabIndex={-1} style={{ marginTop: 0 }}>
          {title} beendet: {score} von {answered} richtig
        </h2>
        <Feedback feedback={feedback} nextSpoken={null} />
        <div style={{ marginTop: "1.5rem" }}>{body}</div>
      </div>
    );
  }

  // ---------- Spiel ----------
  let progress = null;
  let status = "Aufgabe " + (index + 1) + " von " + session.total;
  if (mode === "blitz") {
    const seconds = Math.ceil(remaining / 1000);
    status = "Restzeit: " + seconds + " s";
    progress = (
      <div className="timer-bar" aria-hidden="true">
        <span style={{ width: (remaining / 600) + "%" }} />
      </div>
    );
  } else {
    progress = (
      <div className="timer-bar" aria-hidden="true">
        <span style={{ width: (index / session.total) * 100 + "%" }} />
      </div>
    );
  }

  let nextSpoken = null;
  if (feedback !== null) {
    nextSpoken = feedback.nextSpoken;
  }

  return (
    <div className="game-shell">
      <div className="game-top">
        <span role="timer" aria-live="off">{status}</span>
        <span>Punkte: {score}</span>
      </div>
      {progress}
      <p className="visually-hidden" role="status" aria-live="assertive">{timeNotice}</p>
      <TaskView
        task={task}
        index={index}
        disabled={false}
        onAnswer={function (value) { answer(value, false); }}
        onSkip={function () { answer("", true); }}
      />
      <Feedback feedback={feedback} nextSpoken={nextSpoken} />
    </div>
  );
}
