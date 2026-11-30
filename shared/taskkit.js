// Bausteine für Aufgaben-Templates (gemeinsam für tasks.js und tasks-e1.js)
import { R, q, unitTex, resultLine, aligned } from "./tex.js";

export const REL = function (value) {
  return { type: "rel", value: value };
};
export const ABS = function (value) {
  return { type: "abs", value: value };
};
export const FACTOR = function (value) {
  return { type: "factor", value: value };
};

// Template mit den Niveaus, für die es passt
export function T(levels, gen) {
  return { levels: levels, gen: gen };
}

// Hinweis: Text und optional eine Formel
export function H(text, tex) {
  if (tex === undefined) {
    return { text: text, tex: "" };
  }
  return { text: text, tex: tex };
}

// Standard-Aufgabe zusammenbauen (fehlende Felder auffüllen)
export function task(o) {
  return {
    question: o.question || "",
    tex: o.tex || "",
    spoken: o.spoken,
    hint: o.hint || null,
    unit: o.unit || "",
    answer: o.answer,
    tolerance: o.tolerance,
    solution: o.solution,
    note: o.note || ""
  };
}

// Aufgabe "Formel einsetzen": zeigt Formel UND eingesetzte Werte,
// die Lösung rechnet Schritt für Schritt bis zum Ergebnis.
// steps: Zwischenschritte, jeweils mit Relation am Anfang ("= …" oder "\approx …")
export function formulaTask(o) {
  const lines = [o.symbol + " &= " + o.formula, "&= " + o.sub];
  const steps = o.steps || [];
  const solutionLines = lines.concat(steps.map(function (s) {
    return "&" + s;
  }));
  solutionLines.push("&" + resultLine(o.answer, o.unit));
  return task({
    question: o.question,
    tex: aligned(lines.concat([R`&= \;{?}` + unitTex(o.unit)])),
    spoken: o.spoken,
    hint: o.hint,
    unit: o.unit,
    answer: o.answer,
    tolerance: o.tolerance,
    solution: aligned(solutionLines),
    note: o.note
  });
}

// Aufgabe "Umrechnen": a [von] = ? [nach]
export function convertTask(o) {
  const lines = [q(o.value, o.from) + " &" + o.steps[0]];
  for (let i = 1; i < o.steps.length; i++) {
    lines.push("&" + o.steps[i]);
  }
  lines.push("&" + resultLine(o.answer, o.to));
  return task({
    tex: q(o.value, o.from) + R` = \;{?}` + unitTex(o.to),
    spoken: o.spoken,
    hint: o.hint,
    unit: o.to,
    answer: o.answer,
    tolerance: o.tolerance,
    solution: aligned(lines),
    note: o.note
  });
}
