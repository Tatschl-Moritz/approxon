import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import {
  TOPICS, LEVELS, FOCUSES, generateTask, parseAnswer, checkAnswer, solutionOf, topicsForLevel, freeTopicsForLevel
} from "@shared/tasks.js";
import { createRng, randomSeed } from "@shared/random.js";
import { isPro } from "../../lib/storage.js";
import { play } from "../../lib/sound.js";
import TaskView from "./TaskView.jsx";
import Feedback from "./Feedback.jsx";

function labelOf(list, id) {
  let label = id;
  list.forEach(function (l) {
    if (l.id === id) {
      label = l.label;
    }
  });
  return label;
}

// Training: läuft komplett im Browser, ohne Zeitdruck und ohne Ranking.
export default function TrainingGame(props) {
  const level = props.level;
  const focus = props.focus;
  const pro = isPro();
  const rng = useMemo(function () {
    return createRng(randomSeed());
  }, []);
  const available = topicsForLevel(level, focus);
  const [selected, setSelected] = useState(freeTopicsForLevel(level, focus));
  const [hints, setHints] = useState(0);
  const [running, setRunning] = useState(false);
  const [task, setTask] = useState(null);
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [stats, setStats] = useState({ correct: 0, total: 0 });

  function toggleTopic(id) {
    if (selected.includes(id)) {
      setSelected(selected.filter(function (t) { return t !== id; }));
    } else {
      setSelected(selected.concat([id]));
    }
  }

  function start() {
    setStats({ correct: 0, total: 0 });
    setHints(0);
    setFeedback(null);
    setIndex(0);
    setTask(generateTask(rng, selected, level));
    setRunning(true);
  }

  function next(correct, skipped) {
    let correctCount = stats.correct;
    if (correct) {
      correctCount += 1;
      play("ui-richtig");
    } else if (!skipped) {
      play("ui-falsch");
    }
    setStats({ correct: correctCount, total: stats.total + 1 });
    const nextTask = generateTask(rng, selected, level);
    setFeedback(Object.assign(solutionOf(task), {
      correct: correct,
      skipped: skipped,
      nextSpoken: nextTask.spoken
    }));
    setTask(nextTask);
    setIndex(index + 1);
  }

  if (!running) {
    let error = null;
    if (selected.length === 0) {
      error = <p className="error-text" role="alert">Bitte wähle mindestens ein Thema.</p>;
    }
    return (
      <div className="game-shell">
        <fieldset>
          <legend>Themen auswählen ({labelOf(LEVELS, level)} · {labelOf(FOCUSES, focus)})</legend>
          <div className="topic-grid">
            {TOPICS.filter(function (topic) {
              return available.includes(topic.id);
            }).map(function (topic) {
              const locked = topic.pro && !pro;
              let badge = null;
              if (topic.pro) {
                badge = <span className="pill pill-pro">Pro</span>;
              }
              let lockIcon = null;
              if (locked) {
                lockIcon = <Lock aria-hidden="true" size={16} />;
              }
              let label = topic.label;
              if (locked) {
                label = topic.label + " (nur mit Pro)";
              }
              return (
                <label key={topic.id} className="topic-option">
                  <input
                    type="checkbox"
                    checked={selected.includes(topic.id)}
                    disabled={locked}
                    onChange={function () { toggleTopic(topic.id); }}
                  />
                  <span>{label}</span>
                  {badge}
                  {lockIcon}
                </label>
              );
            })}
          </div>
        </fieldset>
        {error}
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={start} disabled={selected.length === 0}>
            Training starten
          </button>
          <button type="button" className="btn btn-secondary" onClick={props.onBack}>Zurück</button>
        </div>
        <p className="hint" style={{ marginTop: "1rem" }}>
          Kein Zeitlimit, keine Wertung, Hinweise jederzeit. Formeln und Konstanten findest du unter <Link to="/lernen">Lernen</Link>. Pro-Themen (ab Matura) schaltest du im <Link to="/shop">Shop</Link> frei.
        </p>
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
        <span>Training · {labelOf(LEVELS, level)} · {labelOf(FOCUSES, focus)}</span>
        <span>{stats.correct} / {stats.total} richtig · {hints} {hints === 1 ? "Hinweis" : "Hinweise"}</span>
      </div>
      <TaskView
        task={task}
        index={index}
        disabled={false}
        allowHint={true}
        onHint={function () { setHints(hints + 1); }}
        onAnswer={function (value) { next(checkAnswer(task, parseAnswer(value)), false); }}
        onSkip={function () { next(false, true); }}
      />
      <Feedback feedback={feedback} nextSpoken={nextSpoken} />
      <div className="btn-row" style={{ marginTop: "1.25rem" }}>
        <button type="button" className="btn btn-secondary" onClick={function () { setRunning(false); }}>
          Training beenden
        </button>
      </div>
    </div>
  );
}
