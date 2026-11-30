// Prüft den Aufgaben-Generator: erzeugt pro Niveau und Thema 300 Aufgaben und testet,
// ob Aufgabe, Lösungsweg und Hinweis mit KaTeX fehlerfrei setzbar sind und ob die
// eigene Lösung als richtig erkannt wird. Am Ende: Anzahl verschiedener Aufgaben.
//
// Aufruf (im Projektordner, nach "npm install" in web/):
//   node tools/qa/tasktest.mjs
import katex from "../../web/node_modules/katex/dist/katex.mjs";
import * as T from "../../shared/tasks.js";
import { createRng } from "../../shared/random.js";

let errors = 0;
let count = 0;
for (const level of T.LEVEL_IDS) {
  const distinct = new Set();
  for (const topic of T.topicsForLevel(level)) {
    const rng = createRng(42);
    for (let i = 0; i < 300; i++) {
      const t = T.generateTask(rng, [topic], level);
      count++;
      distinct.add(t.question + "|" + t.tex);
      if (!t.hint || !t.hint.text) {
        errors++;
        console.log("KEIN HINWEIS", topic, level);
      } else if (t.hint.tex) {
        try {
          katex.renderToString(t.hint.tex, { throwOnError: true, strict: "ignore" });
        } catch (e) {
          errors++;
          console.log("HINWEIS-TEX", topic, level, e.message);
        }
      }
      for (const f of ["tex", "solution"]) {
        if (!t[f]) {
          if (f === "solution" || topic !== "abschaetzen") {
            errors++;
            console.log("LEER", f, topic, level);
          }
          continue;
        }
        try {
          katex.renderToString(t[f], { throwOnError: true, strict: "ignore", displayMode: true });
        } catch (e) {
          errors++;
          console.log("TEX", topic, level, f, e.message, "\n  ", t[f]);
        }
      }
      if (!T.checkAnswer(t, t.answer)) {
        errors++;
        console.log("EIGENE LÖSUNG FALSCH", topic, level, t.answer);
      }
      if (!Number.isFinite(t.answer) || !t.spoken) {
        errors++;
        console.log("UNGÜLTIG", topic, level);
      }
    }
  }
  console.log(level.padEnd(9), "Themen:", T.topicsForLevel(level).length, "| verschiedene Aufgaben (Stichprobe):", distinct.size);
}
console.log("Aufgaben geprüft:", count, "| Fehler:", errors);
process.exitCode = errors > 0 ? 1 : 0;
