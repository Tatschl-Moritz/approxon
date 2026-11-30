import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { toleranceText } from "@shared/tasks.js";
import TeX from "../TeX.jsx";

// Zeigt eine Aufgabe mit Eingabefeld.
// Sichtbar: Formelsatz (KaTeX). Für Screenreader: ausformulierter deutscher Text.
export default function TaskView(props) {
  const inputId = useId();
  const toleranceId = useId();
  const promptId = useId();
  const inputRef = useRef(null);
  const hintId = useId();
  const [value, setValue] = useState("");
  const [hintOpen, setHintOpen] = useState(false);
  const task = props.task;

  useEffect(function () {
    setValue("");
    setHintOpen(false);
    if (inputRef.current !== null) {
      inputRef.current.focus();
    }
  }, [task]);

  function onSubmit(e) {
    e.preventDefault();
    if (props.disabled) {
      return;
    }
    props.onAnswer(value);
  }

  let unit = null;
  if (task.unit) {
    unit = <span className="unit-tag" aria-hidden="true">{task.unit}</span>;
  }
  let unitText = "";
  if (task.unit) {
    unitText = " in " + task.unit;
  }

  let question = null;
  if (task.question) {
    question = <p className="task-question" aria-hidden="true">{task.question}</p>;
  }
  let formula = null;
  if (task.tex) {
    formula = <TeX display tex={task.tex} spoken="" className="task-formula" />;
  }

  // Hinweis (nur im Training; im Ranking schickt der Server keinen Hinweis)
  let hintArea = null;
  if (props.allowHint && task.hint) {
    let hintBody = null;
    if (hintOpen) {
      let hintFormula = null;
      if (task.hint.tex) {
        hintFormula = <TeX display tex={task.hint.tex} />;
      }
      hintBody = (
        <div className="hint-box">
          <p style={{ margin: 0 }}>{task.hint.text}</p>
          {hintFormula}
        </div>
      );
    }
    hintArea = (
      <div className="hint-area">
        <button
          type="button"
          className="btn btn-secondary btn-small"
          aria-expanded={hintOpen}
          aria-controls={hintId}
          onClick={function () {
            if (!hintOpen && props.onHint) {
              props.onHint();
            }
            setHintOpen(!hintOpen);
          }}
        >
          <Lightbulb aria-hidden="true" /> {hintOpen ? "Hinweis ausblenden" : "Hinweis anzeigen"}
        </button>
        <div id={hintId} aria-live="polite">{hintBody}</div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <AnimatePresence mode="wait">
        <motion.div
          key={task.tex + task.question + props.index}
          className="task-prompt"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
        >
          {question}
          {formula}
          <span className="visually-hidden" id={promptId}>{task.spoken}</span>
        </motion.div>
      </AnimatePresence>
      {hintArea}
      <div className="answer-row">
        <div className="field">
          <label htmlFor={inputId}>Deine Antwort{unitText}</label>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              inputMode="text"
              autoComplete="off"
              spellCheck="false"
              aria-describedby={promptId + " " + toleranceId}
              value={value}
              disabled={props.disabled}
              onChange={function (e) { setValue(e.target.value); }}
            />
            {unit}
          </div>
          <span id={toleranceId} className="hint">
            Toleranz: {toleranceText(task.tolerance)}. Schreibweisen: <code>3e8</code>, <code>3*10^8</code>, <code>0,5</code>
          </span>
        </div>
        <button type="submit" className="btn btn-primary" disabled={props.disabled}>Prüfen</button>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={props.disabled}
          onClick={function () { props.onSkip(); }}
        >
          Überspringen
        </button>
      </div>
    </form>
  );
}
