import TeX from "../TeX.jsx";

// Rückmeldung zur letzten Antwort.
// Die Live-Region ist IMMER im DOM, damit Screenreader Änderungen ansagen (WCAG 4.1.3).
// Angesagt wird nur das Kurz-Ergebnis; der Rechenweg steht darunter (als MathML lesbar).
export default function Feedback(props) {
  const fb = props.feedback;
  let state = "idle";
  let live = <span className="muted">Rückmeldung zur letzten Aufgabe erscheint hier.</span>;
  let details = null;

  let next = null;
  if (props.nextSpoken) {
    next = <span className="visually-hidden"> Nächste Aufgabe: {props.nextSpoken}</span>;
  }

  if (fb !== null) {
    let title = "Falsch.";
    state = "bad";
    if (fb.skipped) {
      title = "Übersprungen.";
    } else if (fb.correct) {
      title = "Richtig!";
      state = "ok";
    }
    let unit = "";
    if (fb.unit) {
      unit = " " + fb.unit;
    }
    live = (
      <>
        <strong>{title}</strong>
        <span>
          Lösung: <TeX tex={fb.resultTex} spoken={fb.resultSpoken + unit} />
        </span>
        {next}
      </>
    );
    let note = null;
    if (fb.note) {
      note = <p className="hint" style={{ margin: "0.5rem 0 0" }}>{fb.note}</p>;
    }
    details = (
      <div className="feedback-steps">
        <p className="feedback-label">Rechenweg</p>
        <TeX display tex={fb.solution} />
        {note}
      </div>
    );
  }

  return (
    <div className="feedback" data-state={state}>
      <div role="status" aria-live="polite" aria-atomic="true">{live}</div>
      {details}
    </div>
  );
}
