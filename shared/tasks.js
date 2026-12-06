// Aufgaben-Generator für Approxon.
// Jede Aufgabe entsteht aus einem Template: Werte werden gewürfelt,
// die Lösung wird gleich mitberechnet. Wird im Browser (Training)
// UND auf dem Server (Ranking, Tageschallenge) verwendet.
//
// Aufbau einer Aufgabe:
//   question  – Fragetext (normaler Text, darf leer sein)
//   tex       – Aufgabe als LaTeX; bei Formeln: Formel UND eingesetzte Werte
//   spoken    – ausformulierter Text für Screenreader
//   hint      – Hinweis vor dem Antworten { text, tex? } (nur im Training sichtbar)
//   solution  – Lösungsweg als LaTeX: Formel → eingesetzt → Ergebnis
//   note      – kurzer Tipp nach dem Antworten (normaler Text)
//   unit, answer, tolerance

import { pick, randInt, randStep, createRng, hashString, shuffle } from "./random.js";
import { de, sciSpoken, spokenResult } from "./format.js";
import { R, num, sci, unitTex, q, qs, expSum, expDiff, resultTex, resultLine, aligned } from "./tex.js";
import { REL, ABS, FACTOR, T, H, task, formulaTask, convertTask } from "./taskkit.js";
import { E1_TOPICS, E1_GENERATORS, E1_SHARED_TOPICS } from "./tasks-e1.js";

// ---------- Niveaus und Bereiche ----------
export const LEVELS = [
  { id: "einstieg", label: "Einstieg", description: "Unterstufe und Mittelschule: Grundrechnungen, einfache Formeln und Einheiten." },
  { id: "matura", label: "Matura", description: "Oberstufe AHS, BHS und HTL: Zehnerpotenzen, Gleichungen, Energie, Wellen." },
  { id: "uni", label: "Uni", description: "Bachelor Physik und Technik: große Exponenten, Analysis, Näherungen, moderne Physik." },
  { id: "e1", label: "Experimentalphysik 1", description: "Uni, 1. Semester: Vektoren, Statistik, Mechanik, Fluide, Schwingungen und Wärmelehre." }
];
export const LEVEL_IDS = LEVELS.map(function (l) {
  return l.id;
});
export const DEFAULT_LEVEL = "matura";

export const FOCUSES = [
  { id: "mathe", label: "Rechnen", description: "Nur Mathematik: Zehnerpotenzen, Kopfrechnen, Gleichungen, Funktionen." },
  { id: "physik", label: "Physik", description: "Einheiten, Formeln, Naturkonstanten und Abschätzen." },
  { id: "gemischt", label: "Gemischt", description: "Rechnen und Physik abwechselnd." }
];
export const FOCUS_IDS = FOCUSES.map(function (f) {
  return f.id;
});
export const DEFAULT_FOCUS = "gemischt";

export const TOPICS = [
  { id: "potenzen", label: "Zehnerpotenzen", area: "mathe", pro: false },
  { id: "kopfrechnen", label: "Kopfrechnen", area: "mathe", pro: false },
  { id: "gleichungen", label: "Gleichungen", area: "mathe", pro: false },
  { id: "mathe", label: "Funktionen & Analysis", area: "mathe", pro: false },
  { id: "einheiten", label: "Einheiten umrechnen", area: "physik", pro: false },
  { id: "formeln", label: "Formeln einsetzen", area: "physik", pro: false },
  { id: "konstanten", label: "Naturkonstanten", area: "physik", pro: false },
  { id: "abschaetzen", label: "Abschätzen (Fermi)", area: "physik", pro: false },
  { id: "elektro", label: "Elektrodynamik", area: "physik", pro: true },
  { id: "thermo", label: "Thermodynamik", area: "physik", pro: true },
  { id: "quanten", label: "Quantenphysik", area: "physik", pro: true }
].concat(E1_TOPICS);

export const FREE_TOPIC_IDS = TOPICS.filter(function (t) {
  return !t.pro;
}).map(function (t) {
  return t.id;
});

const ALL = ["einstieg", "matura", "uni"];
const MU = ["matura", "uni"];
const EM = ["einstieg", "matura"];

// ========== MATHE ==========

// ---------- Zehnerpotenzen ----------
const potenzen = [
  T(ALL, function multiply(rng, level) {
    let a = randInt(rng, 1, 9);
    let b = randInt(rng, 1, 9);
    let m = randInt(rng, -12, 12);
    let n = randInt(rng, -12, 12);
    if (level === "einstieg") {
      a = randInt(rng, 1, 3);
      b = randInt(rng, 1, 3);
      m = randInt(rng, 1, 6);
      n = randInt(rng, 1, 6);
    } else if (level === "uni") {
      a = randInt(rng, 2, 9);
      b = randInt(rng, 2, 9);
      m = randInt(rng, -30, 30);
      n = randInt(rng, -30, 30);
    }
    const p = a * b;
    const e = m + n;
    const expr = "(" + sci(a, m) + R`) \cdot (` + sci(b, n) + ")";
    const lines = [
      expr + R` &= (` + a + R` \cdot ` + b + R`) \cdot 10^{` + expSum(m, n) + "}",
      "&= " + sci(p, e)
    ];
    if (p >= 10) {
      lines.push("&= " + sci(p / 10, e + 1));
    }
    return task({
      tex: expr + R` = \;{?}`,
      spoken: sciSpoken(a, m) + ", multipliziert mit " + sciSpoken(b, n),
      hint: H("Mantissen multiplizieren, Exponenten addieren:", R`(a \cdot 10^{m}) \cdot (b \cdot 10^{n}) = a b \cdot 10^{m+n}`),
      answer: p * Math.pow(10, e),
      tolerance: REL(0.01),
      solution: aligned(lines)
    });
  }),
  T(MU, function divide(rng, level) {
    const b = randInt(rng, 2, 9);
    const k = randInt(rng, 1, 9);
    const a = b * k;
    const range = level === "uni" ? 30 : 10;
    const m = randInt(rng, -range, range);
    const n = randInt(rng, -range, range);
    const expr = R`\dfrac{` + sci(a, m) + "}{" + sci(b, n) + "}";
    return task({
      tex: expr + R` = \;{?}`,
      spoken: sciSpoken(a, m) + ", geteilt durch " + sciSpoken(b, n),
      hint: H("Mantissen dividieren, Exponenten subtrahieren:", R`\dfrac{a \cdot 10^{m}}{b \cdot 10^{n}} = \dfrac{a}{b} \cdot 10^{m-n}`),
      answer: k * Math.pow(10, m - n),
      tolerance: REL(0.01),
      solution: aligned([
        expr + R` &= \dfrac{` + a + "}{" + b + R`} \cdot 10^{` + expDiff(m, n) + "}",
        "&= " + sci(k, m - n)
      ])
    });
  }),
  T(["matura"], function root(rng) {
    const a = randInt(rng, 2, 9);
    const m = pick(rng, [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
    const expr = R`\sqrt{` + sci(a * a, 2 * m) + "}";
    return task({
      tex: expr + R` = \;{?}`,
      spoken: "Wurzel aus " + sciSpoken(a * a, 2 * m),
      hint: H("Wurzel aus der Mantisse ziehen, Exponent halbieren:", R`\sqrt{a \cdot 10^{2k}} = \sqrt{a} \cdot 10^{k}`),
      answer: a * Math.pow(10, m),
      tolerance: REL(0.01),
      solution: aligned([
        expr + R` &= \sqrt{` + a * a + R`} \cdot \sqrt{10^{` + 2 * m + "}}",
        "&= " + sci(a, m)
      ])
    });
  }),
  T(["uni"], function rootOdd(rng) {
    const a = randInt(rng, 1, 4);
    const m = randInt(rng, -10, 10);
    const expr = R`\sqrt{` + sci(a * a, 2 * m + 1) + "}";
    return task({
      tex: expr + R` = \;{?}`,
      spoken: "Wurzel aus " + sciSpoken(a * a, 2 * m + 1),
      hint: H("Ungerader Exponent: eine Zehnerpotenz in die Mantisse schieben. Merkwert:", R`\sqrt{10} \approx 3{,}16`),
      answer: a * Math.sqrt(10) * Math.pow(10, m),
      tolerance: REL(0.02),
      solution: aligned([
        expr + R` &= \sqrt{` + 10 * a * a + R` \cdot 10^{` + 2 * m + "}}",
        R`&= \sqrt{` + 10 * a * a + R`} \cdot 10^{` + m + "}",
        R`&\approx ` + resultTex(a * Math.sqrt(10) * Math.pow(10, m))
      ])
    });
  }),
  T(ALL, function power(rng, level) {
    if (level === "einstieg") {
      const m = randInt(rng, 2, 5);
      const k = randInt(rng, 2, 3);
      const expr = R`\left(10^{` + m + R`}\right)^{` + k + "}";
      return task({
        tex: expr + R` = \;{?}`,
        spoken: "10 hoch " + m + ", das Ganze hoch " + k,
        hint: H("Potenz einer Potenz: Exponenten multiplizieren.", R`\left(10^{m}\right)^{k} = 10^{m \cdot k}`),
        answer: Math.pow(10, m * k),
        tolerance: REL(0.01),
        solution: aligned([expr + R` &= 10^{` + m + R` \cdot ` + k + "}", R`&= 10^{` + m * k + "}"])
      });
    }
    let a = randInt(rng, 2, 5);
    let k = 2;
    let m = randInt(rng, -6, 6);
    if (level === "uni") {
      a = randInt(rng, 2, 4);
      k = 3;
      m = randInt(rng, -8, 8);
    }
    const expr = R`\left(` + sci(a, m) + R`\right)^{` + k + "}";
    const p = Math.pow(a, k);
    const lines = [
      expr + " &= " + a + "^{" + k + R`} \cdot 10^{` + m + R` \cdot ` + k + "}",
      "&= " + sci(p, m * k)
    ];
    if (p >= 10) {
      const s = p >= 100 ? 2 : 1;
      lines.push("&= " + sci(p / Math.pow(10, s), m * k + s));
    }
    return task({
      tex: expr + R` = \;{?}`,
      spoken: sciSpoken(a, m) + ", hoch " + k,
      hint: H("Mantisse potenzieren, Exponent mit der Hochzahl multiplizieren:", R`\left(a \cdot 10^{m}\right)^{k} = a^{k} \cdot 10^{m k}`),
      answer: p * Math.pow(10, m * k),
      tolerance: REL(0.01),
      solution: aligned(lines)
    });
  })
];

// ---------- Kopfrechnen ----------
const kopfrechnen = [
  T(["einstieg"], function percent(rng) {
    const p = pick(rng, [10, 15, 20, 25, 50, 75]);
    const g = pick(rng, [80, 120, 240, 360, 500]);
    const expr = p + R`\,\%\ \text{von}\ ` + g;
    return task({
      tex: expr + R` = \;{?}`,
      spoken: p + " Prozent von " + g,
      hint: H("Prozent heißt Hundertstel. 10 % bekommst du, indem du durch 10 teilst.", R`p\,\% \text{ von } G = \dfrac{p}{100} \cdot G`),
      answer: (p / 100) * g,
      tolerance: REL(0.001),
      solution: aligned([expr + " &= " + num(p / 100) + R` \cdot ` + g, "&= " + num((p / 100) * g)])
    });
  }),
  T(EM, function square(rng, level) {
    let n = randInt(rng, 11, 25);
    if (level === "matura") {
      n = pick(rng, [31, 41, 49, 51, 59, 61, 71, 79, 89, 99]);
    }
    const t = n % 10;
    const z = n - t;
    let lines = [
      n + "^2 &= (" + z + " + " + t + ")^2",
      "&= " + z + "^2 + 2 \\cdot " + z + " \\cdot " + t + " + " + t + "^2",
      "&= " + z * z + " + " + 2 * z * t + " + " + t * t,
      "&= " + num(n * n)
    ];
    if (t === 9) {
      const up = n + 1;
      lines = [
        n + "^2 &= (" + up + " - 1)^2",
        "&= " + up + "^2 - 2 \\cdot " + up + " + 1",
        "&= " + num(up * up) + " - " + 2 * up + " + 1",
        "&= " + num(n * n)
      ];
    }
    return task({
      tex: n + R`^2 = \;{?}`,
      spoken: n + " zum Quadrat",
      hint: H("Zerlege die Zahl und nutze die binomische Formel:", R`(a \pm b)^2 = a^2 \pm 2ab + b^2`),
      answer: n * n,
      tolerance: REL(0.000001),
      solution: aligned(lines)
    });
  }),
  T(EM, function mentalMultiply(rng) {
    const kind = pick(rng, ["25", "99", "11"]);
    let a = 25;
    let b = 4 * randInt(rng, 3, 25);
    let lines = [];
    let hint = null;
    if (kind === "25") {
      lines = [a + R` \cdot ` + b + R` &= \dfrac{100}{4} \cdot ` + b, R`&= 100 \cdot ` + b / 4, "&= " + num(a * b)];
      hint = H("25 ist ein Viertel von 100.", R`25 \cdot b = \dfrac{100 \cdot b}{4}`);
    } else if (kind === "99") {
      a = 99;
      b = randInt(rng, 12, 48);
      lines = [a + R` \cdot ` + b + R` &= 100 \cdot ` + b + " - " + b, "&= " + num(100 * b) + " - " + b, "&= " + num(a * b)];
      hint = H("99 ist 100 minus 1.", R`99 \cdot b = 100 \cdot b - b`);
    } else {
      a = 11;
      b = randInt(rng, 12, 81);
      lines = [a + R` \cdot ` + b + R` &= 10 \cdot ` + b + " + " + b, "&= " + num(a * b)];
      hint = H("11 ist 10 plus 1.", R`11 \cdot b = 10 \cdot b + b`);
    }
    return task({
      tex: a + R` \cdot ` + b + R` = \;{?}`,
      spoken: a + " mal " + b,
      hint: hint,
      answer: a * b,
      tolerance: REL(0.000001),
      solution: aligned(lines)
    });
  }),
  T(["einstieg"], function fractions(rng) {
    const pair = pick(rng, [[1, 2, 1, 4], [3, 4, 1, 8], [1, 3, 1, 6], [2, 5, 1, 10], [1, 4, 1, 5], [1, 2, 3, 8]]);
    const a = pair[0], b = pair[1], c = pair[2], d = pair[3];
    const den = b * d / gcd(b, d);
    const n1 = a * (den / b);
    const n2 = c * (den / d);
    const expr = R`\dfrac{` + a + "}{" + b + R`} + \dfrac{` + c + "}{" + d + "}";
    return task({
      question: "Ergebnis als Dezimalzahl",
      tex: expr + R` = \;{?}`,
      spoken: a + " " + b + "tel plus " + c + " " + d + "tel, als Dezimalzahl",
      hint: H("Bring beide Brüche auf denselben Nenner, dann Zähler addieren.", R`\dfrac{a}{b} + \dfrac{c}{d} = \dfrac{a \cdot d + c \cdot b}{b \cdot d}`),
      answer: a / b + c / d,
      tolerance: REL(0.001),
      solution: aligned([
        expr + R` &= \dfrac{` + n1 + "}{" + den + R`} + \dfrac{` + n2 + "}{" + den + "}",
        R`&= \dfrac{` + (n1 + n2) + "}{" + den + "}",
        "&= " + num(a / b + c / d)
      ])
    });
  }),
  T(ALL, function powerOfTwo(rng, level) {
    if (level === "uni") {
      const k = randInt(rng, 20, 40);
      const qn = Math.floor(k / 10);
      const r = k % 10;
      return task({
        tex: "2^{" + k + R`} \approx \;{?}`,
        spoken: "2 hoch " + k + ", ungefähr",
        hint: H("Zerlege den Exponenten in Zehner. Merkwert:", R`2^{10} = 1024 \approx 10^{3}`),
        answer: Math.pow(2, k),
        tolerance: REL(0.1),
        solution: aligned([
          "2^{" + k + "} &= 2^{" + r + R`} \cdot \left(2^{10}\right)^{` + qn + "}",
          R`&\approx ` + Math.pow(2, r) + R` \cdot 10^{` + 3 * qn + "}"
        ]),
        note: "Toleranz hier 10 %, weil 2¹⁰ nur ungefähr 10³ ist."
      });
    }
    const k = level === "matura" ? randInt(rng, 8, 16) : randInt(rng, 5, 10);
    return task({
      tex: "2^{" + k + R`} = \;{?}`,
      spoken: "2 hoch " + k,
      hint: H("Verdopple Schritt für Schritt von einem Wert aus, den du kennst:", R`2^{5} = 32, \quad 2^{10} = 1024`),
      answer: Math.pow(2, k),
      tolerance: REL(0.000001),
      solution: "2^{" + k + "} = " + num(Math.pow(2, k))
    });
  })
];

function gcd(a, b) {
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

// ---------- Gleichungen ----------
const gleichungen = [
  T(["einstieg"], function linear(rng) {
    const a = randInt(rng, 2, 9);
    const x = randInt(rng, -5, 12);
    const b = randInt(rng, 1, 30);
    const c = a * x + b;
    const eq = a + "x + " + b + " = " + c;
    return task({
      question: "Löse nach x",
      tex: eq + R`, \quad x = \;{?}`,
      spoken: "Löse nach x: " + a + " x plus " + b + " gleich " + c,
      hint: H("Zuerst die Zahl ohne x auf die andere Seite bringen, dann durch den Faktor vor x teilen."),
      answer: x,
      tolerance: ABS(0.001),
      solution: aligned([
        a + "x + " + b + " &= " + c + R` \quad \mid -` + b,
        a + "x &= " + (c - b) + R` \quad \mid :` + a,
        "x &= " + x
      ])
    });
  }),
  T(["matura"], function linearBoth(rng) {
    const a = randInt(rng, 4, 9);
    const c = randInt(rng, 1, a - 1);
    const x = randInt(rng, -6, 10);
    const d = randInt(rng, -20, 20);
    const b = (c - a) * x + d;
    const sign = function (v) {
      return v < 0 ? " - " + (-v) : " + " + v;
    };
    const eq = a + "x" + sign(b) + " = " + c + "x" + sign(d);
    return task({
      question: "Löse nach x",
      tex: eq + R`, \quad x = \;{?}`,
      spoken: "Löse nach x: " + a + " x " + (b < 0 ? "minus " + -b : "plus " + b) + " gleich " + c + " x " + (d < 0 ? "minus " + -d : "plus " + d),
      hint: H("Alle x-Terme auf eine Seite, alle Zahlen auf die andere."),
      answer: x,
      tolerance: ABS(0.001),
      solution: aligned([
        eq.replace("=", "&="),
        (a - c) + "x &= " + (d - b),
        "x &= " + x
      ])
    });
  }),
  T(["matura"], function quadratic(rng) {
    const r1 = randInt(rng, -6, 4);
    const r2 = r1 + randInt(rng, 1, 7);
    const p = -(r1 + r2);
    const qq = r1 * r2;
    const term = function (v, s) {
      if (v === 0) {
        return "";
      }
      return (v < 0 ? " - " : " + ") + (Math.abs(v) === 1 && s ? "" : Math.abs(v)) + s;
    };
    const eq = "x^2" + term(p, "x") + term(qq, "") + " = 0";
    return task({
      question: "Gib die größere Lösung an",
      tex: eq + R`, \quad x_{\text{max}} = \;{?}`,
      spoken: "Quadratische Gleichung x Quadrat " + (p < 0 ? "minus " + -p : "plus " + p) + " x " + (qq < 0 ? "minus " + -qq : "plus " + qq) + " gleich 0. Gib die größere Lösung an.",
      hint: H("Satz von Vieta: Suche zwei Zahlen, deren Summe −p und deren Produkt q ist. Oder die p-q-Formel:", R`x_{1,2} = -\dfrac{p}{2} \pm \sqrt{\left(\dfrac{p}{2}\right)^2 - q}`),
      answer: r2,
      tolerance: ABS(0.001),
      solution: aligned([
        R`x_{1,2} &= -\dfrac{` + p + R`}{2} \pm \sqrt{\left(\dfrac{` + p + R`}{2}\right)^2 - (` + qq + ")}",
        R`&= ` + num(-p / 2) + R` \pm ` + num((r2 - r1) / 2),
        R`x_{\text{max}} &= ` + r2
      ])
    });
  }),
  T(MU, function exponential(rng, level) {
    if (level === "uni") {
      const v = pick(rng, [20, 50, 200, 0.5, 0.2]);
      return task({
        question: "Löse nach x (Näherung)",
        tex: R`e^{x} = ` + num(v) + R`, \quad x \approx \;{?}`,
        spoken: "e hoch x gleich " + de(v) + ", x ungefähr",
        hint: H("Zerlege die Zahl in Faktoren, deren Logarithmus du kennst:", R`\ln 2 \approx 0{,}69, \quad \ln 10 \approx 2{,}30`),
        answer: Math.log(v),
        tolerance: ABS(0.05),
        solution: aligned([R`x &= \ln ` + num(v), R`&\approx ` + num(Math.log(v), 3)])
      });
    }
    const base = pick(rng, [2, 10]);
    const k = base === 2 ? randInt(rng, 3, 10) : randInt(rng, -4, 6);
    const v = Math.pow(base, k);
    return task({
      question: "Löse nach x",
      tex: base + "^{x} = " + resultTex(v) + R`, \quad x = \;{?}`,
      spoken: base + " hoch x gleich " + spokenResult(v),
      hint: H("Frag dich: Wie oft muss ich die Basis mit sich selbst multiplizieren?", R`a^{x} = b \;\Leftrightarrow\; x = \log_a b`),
      answer: k,
      tolerance: ABS(0.001),
      solution: aligned([R`x &= \log_{` + base + "} " + resultTex(v), "&= " + k])
    });
  })
];

// ---------- Funktionen & Analysis ----------
const TRIG = [
  { f: "sin", deg: 0, v: 0, t: "0" }, { f: "sin", deg: 30, v: 0.5, t: R`\tfrac{1}{2}` },
  { f: "sin", deg: 45, v: Math.SQRT1_2, t: R`\tfrac{\sqrt{2}}{2}` }, { f: "sin", deg: 60, v: Math.sqrt(3) / 2, t: R`\tfrac{\sqrt{3}}{2}` },
  { f: "sin", deg: 90, v: 1, t: "1" }, { f: "cos", deg: 0, v: 1, t: "1" },
  { f: "cos", deg: 30, v: Math.sqrt(3) / 2, t: R`\tfrac{\sqrt{3}}{2}` }, { f: "cos", deg: 45, v: Math.SQRT1_2, t: R`\tfrac{\sqrt{2}}{2}` },
  { f: "cos", deg: 60, v: 0.5, t: R`\tfrac{1}{2}` }, { f: "cos", deg: 90, v: 0, t: "0" }, { f: "tan", deg: 45, v: 1, t: "1" }
];

export const MATH_VALUES = [
  { levels: EM, p: R`\pi`, s: "Pi", v: Math.PI, aid: "Kreisumfang durch Durchmesser – etwas mehr als 3." },
  { levels: EM, p: R`\sqrt{2}`, s: "Wurzel aus 2", v: Math.SQRT2, aid: "1,4² = 1,96 – knapp daneben." },
  { levels: ["matura"], p: R`\sqrt{3}`, s: "Wurzel aus 3", v: Math.sqrt(3), aid: "1,7² = 2,89 – knapp darunter." },
  { levels: MU, p: R`\sqrt{10}`, s: "Wurzel aus 10", v: Math.sqrt(10), aid: "Fast genau π." },
  { levels: MU, p: R`\ln 2`, s: "natürlicher Logarithmus von 2", v: Math.LN2, aid: "Daraus kommt die 70er-Regel für Verdopplungszeiten." },
  { levels: ["uni"], p: R`\ln 10`, s: "natürlicher Logarithmus von 10", v: Math.LN10, aid: "e² ≈ 7,4 und e³ ≈ 20 – also liegt ln 10 dazwischen." },
  { levels: ["matura"], p: R`\log_{10} 2`, s: "Zehnerlogarithmus von 2", v: Math.log10(2), aid: "2¹⁰ ≈ 10³, also ist 10 · lg 2 ≈ 3." },
  { levels: ["uni"], p: R`\log_{10} 3`, s: "Zehnerlogarithmus von 3", v: Math.log10(3), aid: "3² ≈ 10, also ist lg 3 knapp unter 0,5." },
  { levels: MU, p: "e", s: "die Eulersche Zahl e", v: Math.E, aid: "Merkhilfe: 2,7 1828 1828 – die 1828 kommt zweimal." },
  { levels: ["uni"], p: R`\pi^2`, s: "Pi zum Quadrat", v: Math.PI * Math.PI, aid: "Fast genau die Erdbeschleunigung in m/s²." }
];

const mathe = [
  T(MU, function trig(rng) {
    const t = pick(rng, TRIG);
    const expr = "\\" + t.f + "(" + t.deg + R`^{\circ})`;
    let solution = expr + " = " + t.t;
    if (t.t.indexOf("sqrt") >= 0) {
      solution = aligned([expr + " &= " + t.t, "&" + resultLine(t.v, "")]);
    }
    return task({
      tex: expr + R` = \;{?}`,
      spoken: t.f + " von " + t.deg + " Grad",
      hint: H("Merkhilfe für 0°, 30°, 45°, 60°, 90°:", R`\sin = \tfrac{\sqrt{0}}{2},\ \tfrac{\sqrt{1}}{2},\ \tfrac{\sqrt{2}}{2},\ \tfrac{\sqrt{3}}{2},\ \tfrac{\sqrt{4}}{2}; \quad \cos \text{ umgekehrt}`),
      answer: t.v,
      tolerance: ABS(0.01),
      solution: solution
    });
  }),
  T(ALL, function value(rng, level) {
    const list = MATH_VALUES.filter(function (m) {
      return m.levels.includes(level);
    });
    const m = pick(rng, list);
    return task({
      tex: m.p + R` \approx \;{?}`,
      spoken: "Ungefährer Wert von " + m.s,
      hint: H(m.aid),
      answer: m.v,
      tolerance: REL(0.01),
      solution: m.p + R` \approx ` + num(m.v, 4)
    });
  }),
  T(["matura"], function logValue(rng) {
    const a = pick(rng, [2, 3, 5]);
    const k = randInt(rng, 1, 5);
    const v = a * Math.pow(10, k);
    const lg = { 2: "0{,}301", 3: "0{,}477", 5: "0{,}699" };
    return task({
      tex: R`\lg(` + num(v) + R`) \approx \;{?}`,
      spoken: "Zehnerlogarithmus von " + de(v) + ", ungefähr",
      hint: H("Zerlege in Mantisse und Zehnerpotenz:", R`\lg(a \cdot 10^{k}) = \lg a + k`),
      answer: Math.log10(v),
      tolerance: ABS(0.02),
      solution: aligned([R`\lg(` + num(v) + R`) &= \lg ` + a + " + " + k, R`&\approx ` + lg[a] + " + " + k, R`&= ` + num(Math.log10(a) + k, 3)])
    });
  }),
  T(MU, function derivative(rng, level) {
    const a = randInt(rng, 1, 5);
    const n = level === "uni" ? randInt(rng, 3, 5) : randInt(rng, 2, 3);
    const x0 = randInt(rng, 1, 3);
    const d = a * n * Math.pow(x0, n - 1);
    const f = (a === 1 ? "" : a) + "x^{" + n + "}";
    return task({
      question: "Ableitung an einer Stelle",
      tex: R`f(x) = ` + f + R`, \quad f'(` + x0 + R`) = \;{?}`,
      spoken: "f von x gleich " + a + " mal x hoch " + n + ". Ableitung an der Stelle " + x0,
      hint: H("Potenzregel:", R`\left(a x^{n}\right)' = a\, n\, x^{n-1}`),
      answer: d,
      tolerance: REL(0.001),
      solution: aligned([
        R`f'(x) &= ` + (a * n) + "x^{" + (n - 1) + "}",
        R`f'(` + x0 + ") &= " + (a * n) + R` \cdot ` + x0 + "^{" + (n - 1) + "}",
        "&= " + num(d)
      ])
    });
  }),
  T(MU, function integral(rng, level) {
    const n = level === "uni" ? randInt(rng, 2, 3) : randInt(rng, 1, 2);
    const b = randInt(rng, 1, 3);
    const a = n + 1;
    const val = Math.pow(b, n + 1);
    return task({
      question: "Bestimmtes Integral",
      tex: R`\displaystyle\int_0^{` + b + "} " + a + "x^{" + n + R`}\,\mathrm{d}x = \;{?}`,
      spoken: "Integral von 0 bis " + b + " über " + a + " mal x hoch " + n + " d x",
      hint: H("Stammfunktion bilden, dann obere minus untere Grenze einsetzen:", R`\int x^{n}\,\mathrm{d}x = \dfrac{x^{n+1}}{n+1}`),
      answer: val,
      tolerance: REL(0.001),
      solution: aligned([
        R`\int_0^{` + b + "} " + a + "x^{" + n + R`}\,\mathrm{d}x &= \Big[\, x^{` + (n + 1) + R`} \,\Big]_0^{` + b + "}",
        "&= " + b + "^{" + (n + 1) + "} - 0",
        "&= " + num(val)
      ])
    });
  }),
  T(["uni"], function complexAbs(rng) {
    const pair = pick(rng, [[3, 4], [6, 8], [5, 12], [8, 15], [1, 1], [1, 2]]);
    const a = pair[0], b = pair[1];
    return task({
      tex: R`\lvert ` + a + " + " + (b === 1 ? "" : b) + R`\mathrm{i} \rvert = \;{?}`,
      spoken: "Betrag der komplexen Zahl " + a + " plus " + b + " i",
      hint: H("Der Betrag ist der Abstand zum Ursprung – Pythagoras:", R`\lvert a + b\mathrm{i} \rvert = \sqrt{a^2 + b^2}`),
      answer: Math.sqrt(a * a + b * b),
      tolerance: REL(0.01),
      solution: aligned([R`\lvert ` + a + " + " + (b === 1 ? "" : b) + R`\mathrm{i} \rvert &= \sqrt{` + a + "^2 + " + b + "^2}", R`&= \sqrt{` + (a * a + b * b) + "}", "&" + resultLine(Math.sqrt(a * a + b * b), "")])
    });
  }),
  T(["uni"], function expTaylor(rng) {
    const x = pick(rng, [0.01, 0.02, 0.05, 0.1]);
    return task({
      question: "Taylor-Näherung",
      tex: "e^{" + num(x) + R`} \approx \;{?}`,
      spoken: "e hoch " + de(x) + ", ungefähr",
      hint: H("Für kleine x reicht die Taylor-Reihe bis zum quadratischen Glied:", R`e^{x} \approx 1 + x + \dfrac{x^2}{2}`),
      answer: Math.exp(x),
      tolerance: REL(0.001),
      solution: aligned([
        R`e^{x} &\approx 1 + x + \dfrac{x^2}{2}`,
        "&= 1 + " + num(x) + R` + \dfrac{` + num(x) + "^2}{2}",
        R`&\approx ` + num(1 + x + (x * x) / 2, 5)
      ])
    });
  }),
  T(["uni"], function lnTaylor(rng) {
    const x = pick(rng, [0.01, 0.02, 0.05, 0.1]);
    return task({
      question: "Taylor-Näherung",
      tex: R`\ln(` + num(1 + x) + R`) \approx \;{?}`,
      spoken: "natürlicher Logarithmus von " + de(1 + x) + ", ungefähr",
      hint: H("Taylor-Reihe des Logarithmus um 1:", R`\ln(1 + x) \approx x - \dfrac{x^2}{2}`),
      answer: Math.log(1 + x),
      tolerance: REL(0.01),
      solution: aligned([
        R`\ln(1 + x) &\approx x - \dfrac{x^2}{2}`,
        "&= " + num(x) + R` - \dfrac{` + num(x) + "^2}{2}",
        R`&\approx ` + num(x - (x * x) / 2, 5)
      ])
    });
  })
];

// ========== PHYSIK ==========

// ---------- Einheiten ----------
const PREFIXES = [
  { from: "km", to: "m", f: 1000, spokenFrom: "Kilometer", spokenTo: "Meter", rule: R`\mathrm{k} = 10^{3}` },
  { from: "cm", to: "m", f: 0.01, spokenFrom: "Zentimeter", spokenTo: "Meter", rule: R`\mathrm{c} = 10^{-2}` },
  { from: "g", to: "kg", f: 0.001, spokenFrom: "Gramm", spokenTo: "Kilogramm", rule: R`1\,\mathrm{kg} = 1000\,\mathrm{g}` },
  { from: "mA", to: "A", f: 0.001, spokenFrom: "Milliampere", spokenTo: "Ampere", rule: R`\mathrm{m} = 10^{-3}` },
  { from: "ms", to: "s", f: 0.001, spokenFrom: "Millisekunden", spokenTo: "Sekunden", rule: R`\mathrm{m} = 10^{-3}` },
  { from: "kW", to: "W", f: 1000, spokenFrom: "Kilowatt", spokenTo: "Watt", rule: R`\mathrm{k} = 10^{3}` },
  { from: "mL", to: "L", f: 0.001, spokenFrom: "Milliliter", spokenTo: "Liter", rule: R`\mathrm{m} = 10^{-3}` }
];

const einheiten = [
  T(["einstieg"], function prefix(rng) {
    const p = pick(rng, PREFIXES);
    const v = pick(rng, [2, 5, 12, 25, 250, 750, 1500]);
    return convertTask({
      value: v, from: p.from, to: p.to,
      steps: ["= " + num(v) + R` \cdot ` + num(p.f) + unitTex(p.to)],
      answer: v * p.f,
      tolerance: REL(0.01),
      spoken: v + " " + p.spokenFrom + " in " + p.spokenTo,
      hint: H("Der Vorsatz verrät den Faktor:", p.rule)
    });
  }),
  T(EM, function kmhToMs(rng) {
    const v = pick(rng, [18, 36, 54, 72, 90, 108, 126, 144, 180]);
    return convertTask({
      value: v, from: "km/h", to: "m/s",
      steps: [
        R`= ` + v + R` \cdot \dfrac{1000\,\mathrm{m}}{3600\,\mathrm{s}}`,
        R`= \dfrac{` + v + R`}{3{,}6}\,\mathrm{m/s}`
      ],
      answer: v / 3.6,
      tolerance: REL(0.01),
      spoken: v + " Kilometer pro Stunde in Meter pro Sekunde",
      hint: H("1 km = 1000 m und 1 h = 3600 s. Kurz:", R`1\,\mathrm{m/s} = 3{,}6\,\mathrm{km/h}`)
    });
  }),
  T(EM, function msToKmh(rng) {
    const v = pick(rng, [5, 10, 15, 20, 25, 30, 40, 50]);
    return convertTask({
      value: v, from: "m/s", to: "km/h",
      steps: [
        R`= ` + v + R` \cdot \dfrac{0{,}001\,\mathrm{km}}{\frac{1}{3600}\,\mathrm{h}}`,
        R`= ` + v + R` \cdot 3{,}6\,\mathrm{km/h}`
      ],
      answer: v * 3.6,
      tolerance: REL(0.01),
      spoken: v + " Meter pro Sekunde in Kilometer pro Stunde",
      hint: H("Merkwert:", R`1\,\mathrm{m/s} = 3{,}6\,\mathrm{km/h}`)
    });
  }),
  T(["einstieg"], function hoursToSeconds(rng) {
    const h = randInt(rng, 2, 24);
    return convertTask({
      value: h, from: "h", to: "s",
      steps: ["= " + h + R` \cdot 60 \cdot 60\,\mathrm{s}`, "= " + h + R` \cdot 3600\,\mathrm{s}`],
      answer: h * 3600,
      tolerance: REL(0.01),
      spoken: h + " Stunden in Sekunden",
      hint: H("Eine Stunde hat 60 Minuten, eine Minute 60 Sekunden.")
    });
  }),
  T(EM, function litreToCubic(rng) {
    const x = pick(rng, [2, 5, 20, 50, 250, 500, 750]);
    return convertTask({
      value: x, from: "L", to: "m³",
      steps: ["= " + x + R` \cdot 10^{-3}\,\mathrm{m^3}`],
      answer: x / 1000,
      tolerance: REL(0.01),
      spoken: x + " Liter in Kubikmeter",
      hint: H("Ein Würfel mit 1 m Kantenlänge fasst 1000 Liter:", R`1\,\mathrm{m^3} = 1000\,\mathrm{L}`)
    });
  }),
  T(["matura"], function celsiusToKelvin(rng) {
    const t = randInt(rng, -50, 300);
    return convertTask({
      value: t, from: "°C", to: "K",
      steps: ["= (" + num(t) + R` + 273{,}15)\,\mathrm{K}`],
      answer: t + 273.15,
      tolerance: ABS(0.5),
      spoken: t + " Grad Celsius in Kelvin",
      hint: H("Der absolute Nullpunkt liegt bei −273,15 °C.", R`T = (t + 273{,}15)\,\mathrm{K}`)
    });
  }),
  T(MU, function densityConvert(rng) {
    const x = randStep(rng, 0.5, 20, 0.5);
    return convertTask({
      value: x, from: "g/cm³", to: "kg/m³",
      steps: [
        "= " + num(x) + R` \cdot \dfrac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}`,
        "= " + num(x) + R` \cdot 10^{3}\,\mathrm{kg/m^3}`
      ],
      answer: x * 1000,
      tolerance: REL(0.01),
      spoken: de(x) + " Gramm pro Kubikzentimeter in Kilogramm pro Kubikmeter",
      hint: H("Zähler und Nenner getrennt umrechnen:", R`1\,\mathrm{g} = 10^{-3}\,\mathrm{kg}, \quad 1\,\mathrm{cm^3} = 10^{-6}\,\mathrm{m^3}`)
    });
  }),
  T(MU, function kwhToJ(rng) {
    const x = randInt(rng, 1, 9);
    return convertTask({
      value: x, from: "kWh", to: "J",
      steps: [
        "= " + x + R` \cdot 1000\,\mathrm{W} \cdot 3600\,\mathrm{s}`,
        "= " + x + R` \cdot 3{,}6 \cdot 10^{6}\,\mathrm{J}`
      ],
      answer: x * 3.6e6,
      tolerance: REL(0.02),
      spoken: x + " Kilowattstunden in Joule",
      hint: H("Eine Kilowattstunde ist eine Leistung mal eine Zeit:", R`1\,\mathrm{J} = 1\,\mathrm{W} \cdot 1\,\mathrm{s}`)
    });
  }),
  T(["matura"], function nanometers(rng) {
    const x = pick(rng, [400, 500, 550, 633, 700, 1064]);
    return convertTask({
      value: x, from: "nm", to: "m",
      steps: ["= " + x + R` \cdot 10^{-9}\,\mathrm{m}`],
      answer: x * 1e-9,
      tolerance: REL(0.01),
      spoken: x + " Nanometer in Meter",
      hint: H("Nano bedeutet ein Milliardstel:", R`\mathrm{n} = 10^{-9}`)
    });
  }),
  T(["matura"], function barToPa(rng) {
    const x = pick(rng, [1, 2, 2.5, 6, 8, 200]);
    return convertTask({
      value: x, from: "bar", to: "Pa",
      steps: ["= " + num(x) + R` \cdot 10^{5}\,\mathrm{Pa}`],
      answer: x * 1e5,
      tolerance: REL(0.01),
      spoken: de(x) + " bar in Pascal",
      hint: H("Der Luftdruck auf Meereshöhe ist etwa 1 bar, also rund 100 000 Pa.")
    });
  }),
  T(["uni"], function evToJoule(rng) {
    const x = pick(rng, [1, 2, 5, 13.6, 100, 1000, 1e6]);
    return convertTask({
      value: x, from: "eV", to: "J",
      steps: ["= " + num(x) + R` \cdot 1{,}602 \cdot 10^{-19}\,\mathrm{J}`],
      answer: x * 1.602e-19,
      tolerance: REL(0.03),
      spoken: de(x) + " Elektronenvolt in Joule",
      hint: H("Ein Elektronenvolt ist die Energie einer Elementarladung bei 1 V:", R`1\,\mathrm{eV} = e \cdot 1\,\mathrm{V}`)
    });
  }),
  T(["uni"], function lightYear() {
    return convertTask({
      value: 1, from: "Lj", to: "m",
      steps: [R`= 3 \cdot 10^{8}\,\mathrm{m/s} \cdot 3{,}16 \cdot 10^{7}\,\mathrm{s}`],
      answer: 9.461e15,
      tolerance: REL(0.05),
      spoken: "Ein Lichtjahr in Meter",
      hint: H("Strecke, die Licht in einem Jahr zurücklegt. Merkwert:", R`1\,\text{Jahr} \approx \pi \cdot 10^{7}\,\mathrm{s}`)
    });
  })
];

// ---------- Formeln ----------
const formeln = [
  T(["einstieg"], function speed(rng) {
    const v = pick(rng, [2, 4, 5, 8, 10, 12, 20, 25]);
    const t = pick(rng, [10, 20, 25, 50, 100, 120]);
    const s = v * t;
    return formulaTask({
      question: "Geschwindigkeit",
      symbol: "v", formula: R`\dfrac{s}{t}`,
      sub: R`\dfrac{` + q(s, "m") + "}{" + q(t, "s") + "}",
      answer: v, unit: "m/s", tolerance: REL(0.01),
      spoken: "Geschwindigkeit v gleich s durch t, mit s gleich " + s + " Meter und t gleich " + t + " Sekunden",
      hint: H("Strecke durch Zeit: Wie viele Meter pro Sekunde?")
    });
  }),
  T(["einstieg"], function density(rng) {
    const rho = pick(rng, [500, 800, 1000, 2700, 7800]);
    const vol = pick(rng, [0.5, 2, 3, 4, 10]);
    const m = rho * vol;
    return formulaTask({
      question: "Dichte",
      symbol: R`\rho`, formula: R`\dfrac{m}{V}`,
      sub: R`\dfrac{` + q(m, "kg") + "}{" + q(vol, "m³") + "}",
      answer: rho, unit: "kg/m³", tolerance: REL(0.01),
      spoken: "Dichte rho gleich m durch V, mit m gleich " + de(m) + " Kilogramm und V gleich " + de(vol) + " Kubikmeter",
      hint: H("Masse durch Volumen. Zum Vergleich: Wasser hat 1000 kg/m³.")
    });
  }),
  T(EM, function newton(rng, level) {
    let m = randInt(rng, 1, 50);
    let a = randStep(rng, 0.5, 20, 0.5);
    if (level === "einstieg") {
      m = pick(rng, [2, 5, 10, 20, 50]);
      a = pick(rng, [1, 2, 3, 4, 5, 10]);
    }
    return formulaTask({
      question: "Kraft",
      symbol: "F", formula: R`m \cdot a`,
      sub: q(m, "kg") + R` \cdot ` + q(a, "m/s²"),
      answer: m * a, unit: "N", tolerance: REL(0.01),
      spoken: "F gleich m mal a, mit m gleich " + m + " Kilogramm und a gleich " + de(a) + " Meter pro Sekunde zum Quadrat",
      hint: H("Einfach multiplizieren – die Einheiten ergeben Newton:", R`1\,\mathrm{N} = 1\,\mathrm{kg \cdot m/s^2}`)
    });
  }),
  T(EM, function momentum(rng) {
    const m = randInt(rng, 1, 100);
    const v = randInt(rng, 1, 30);
    return formulaTask({
      question: "Impuls",
      symbol: "p", formula: R`m \cdot v`,
      sub: q(m, "kg") + R` \cdot ` + q(v, "m/s"),
      answer: m * v, unit: "kg·m/s", tolerance: REL(0.01),
      spoken: "Impuls p gleich m mal v, mit m gleich " + m + " Kilogramm und v gleich " + v + " Meter pro Sekunde",
      hint: H("Masse mal Geschwindigkeit. Tipp: Zerlege eine Zahl, z. B. 47 · 12 = 47 · 10 + 47 · 2.")
    });
  }),
  T(EM, function electricPower(rng, level) {
    let u = pick(rng, [5, 12, 24, 230, 400]);
    let i = randStep(rng, 0.5, 10, 0.5);
    if (level === "einstieg") {
      u = pick(rng, [12, 230]);
      i = pick(rng, [0.5, 1, 2, 5, 10]);
    }
    return formulaTask({
      question: "Elektrische Leistung",
      symbol: "P", formula: R`U \cdot I`,
      sub: q(u, "V") + R` \cdot ` + q(i, "A"),
      answer: u * i, unit: "W", tolerance: REL(0.01),
      spoken: "Leistung P gleich U mal I, mit U gleich " + u + " Volt und I gleich " + de(i) + " Ampere",
      hint: H("Spannung mal Strom:", R`1\,\mathrm{W} = 1\,\mathrm{V} \cdot 1\,\mathrm{A}`)
    });
  }),
  T(EM, function ohm(rng, level) {
    let r = pick(rng, [10, 20, 47, 50, 100, 220, 470, 1000]);
    let i = pick(rng, [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2]);
    if (level === "einstieg") {
      r = pick(rng, [10, 20, 50, 100]);
      i = pick(rng, [0.5, 1, 2]);
    }
    return formulaTask({
      question: "Spannung (ohmsches Gesetz)",
      symbol: "U", formula: R`R \cdot I`,
      sub: q(r, "Ω") + R` \cdot ` + q(i, "A"),
      answer: r * i, unit: "V", tolerance: REL(0.01),
      spoken: "Spannung U gleich R mal I, mit R gleich " + r + " Ohm und I gleich " + de(i) + " Ampere",
      hint: H("Widerstand mal Strom. Kleine Ströme: 0,05 A sind 5 Hundertstel.")
    });
  }),
  T(MU, function kineticEnergy(rng, level) {
    let m = pick(rng, [2, 4, 6, 8, 10, 50, 80]);
    let v = randInt(rng, 2, 20);
    if (level === "uni") {
      m = pick(rng, [800, 1000, 1500, 2000]);
      v = pick(rng, [10, 20, 30, 40]);
    }
    return formulaTask({
      question: "Kinetische Energie",
      symbol: R`E_{\mathrm{kin}}`, formula: R`\tfrac{1}{2}\, m v^2`,
      sub: R`\tfrac{1}{2} \cdot ` + q(m, "kg") + R` \cdot \left(` + q(v, "m/s") + R`\right)^2`,
      steps: [R`= \tfrac{1}{2} \cdot ` + m + R` \cdot ` + v * v + R`\,\mathrm{J}`],
      answer: 0.5 * m * v * v, unit: "J", tolerance: REL(0.01),
      spoken: "Kinetische Energie, ein halb m v Quadrat, mit m gleich " + m + " Kilogramm und v gleich " + v + " Meter pro Sekunde",
      hint: H("Zuerst v² ausrechnen, dann mit der halben Masse multiplizieren.")
    });
  }),
  T(["matura"], function potentialEnergy(rng) {
    const m = randInt(rng, 1, 80);
    const h = randInt(rng, 1, 50);
    return formulaTask({
      question: "Lageenergie",
      symbol: R`E_{\mathrm{pot}}`, formula: R`m \cdot g \cdot h`,
      sub: q(m, "kg") + R` \cdot 9{,}81\,\mathrm{m/s^2} \cdot ` + q(h, "m"),
      steps: [R`\approx ` + m + R` \cdot 10 \cdot ` + h + R`\,\mathrm{J}`],
      answer: m * 9.81 * h, unit: "J", tolerance: REL(0.03),
      spoken: "Lageenergie m g h, mit m gleich " + m + " Kilogramm, g gleich 9,81 Meter pro Sekunde zum Quadrat und h gleich " + h + " Meter",
      hint: H("Rechne mit g ≈ 10 m/s² – die Toleranz von 3 % reicht dafür."),
      note: "Mit g ≈ 10 m/s² liegst du knapp 2 % daneben – das zählt noch."
    });
  }),
  T(["matura"], function freeFall(rng) {
    const h = pick(rng, [5, 20, 45, 80, 125]);
    return formulaTask({
      question: "Aufprallgeschwindigkeit beim freien Fall (g ≈ 10 m/s²)",
      symbol: "v", formula: R`\sqrt{2 g h}`,
      sub: R`\sqrt{2 \cdot 10\,\mathrm{m/s^2} \cdot ` + q(h, "m") + "}",
      steps: [R`= \sqrt{` + 20 * h + R`}\,\mathrm{m/s}`],
      answer: Math.sqrt(20 * h), unit: "m/s", tolerance: REL(0.02),
      spoken: "Freier Fall aus " + h + " Meter Höhe: v gleich Wurzel aus 2 g h, mit g gleich 10",
      hint: H("Erst 2 · 10 · h ausrechnen, dann die Wurzel ziehen. Die Zahl unter der Wurzel ist ein Quadrat.")
    });
  }),
  T(MU, function wavelength(rng) {
    const k = pick(rng, [1, 2, 3, 5, 6]);
    const n = randInt(rng, 3, 15);
    const f = k * Math.pow(10, n);
    return formulaTask({
      question: "Wellenlänge",
      symbol: R`\lambda`, formula: R`\dfrac{c}{f}`,
      sub: R`\dfrac{3 \cdot 10^{8}\,\mathrm{m/s}}{` + qs(k, n, "Hz") + "}",
      steps: [R`= \dfrac{3}{` + k + R`} \cdot 10^{` + expDiff(8, n) + R`}\,\mathrm{m}`],
      answer: 3e8 / f, unit: "m", tolerance: REL(0.02),
      spoken: "Wellenlänge Lambda gleich c durch f, mit c gleich 3 mal 10 hoch 8 Meter pro Sekunde und f gleich " + sciSpoken(k, n) + " Hertz",
      hint: H("Mantissen und Zehnerpotenzen getrennt dividieren.")
    });
  }),
  T(MU, function pendulum(rng, level) {
    const l = pick(rng, [0.25, 1, 2.25, 4]);
    let note = "";
    let steps = [R`\approx 2\pi \cdot ` + num(Math.sqrt(l / 9.81), 3) + R`\,\mathrm{s}`];
    if (level === "uni") {
      note = "Trick: g ≈ π² m/s², dann ist T ≈ 2·√l (l in m).";
      steps = [R`\approx 2\pi\sqrt{\dfrac{` + num(l) + R`}{\pi^2}}\,\mathrm{s}`, R`= 2\sqrt{` + num(l) + R`}\,\mathrm{s}`];
    }
    return formulaTask({
      question: "Schwingungsdauer eines Fadenpendels",
      symbol: "T", formula: R`2\pi \sqrt{\dfrac{l}{g}}`,
      sub: R`2\pi \sqrt{\dfrac{` + q(l, "m") + R`}{9{,}81\,\mathrm{m/s^2}}}`,
      steps: steps,
      answer: 2 * Math.PI * Math.sqrt(l / 9.81), unit: "s", tolerance: REL(0.03),
      spoken: "Schwingungsdauer T gleich 2 Pi mal Wurzel aus l durch g, mit l gleich " + de(l) + " Meter und g gleich 9,81",
      hint: H("Trick: g ist fast genau π² m/s². Dann kürzt sich das π weg:", R`T \approx 2\sqrt{l / \mathrm{m}}\,\mathrm{s}`),
      note: note
    });
  }),
  T(["uni"], function gravitation(rng) {
    const m2 = pick(rng, [1, 70, 1000]);
    const answer = (6.67e-11 * 5.97e24 * m2) / (6.37e6 * 6.37e6);
    return formulaTask({
      question: "Gewichtskraft aus dem Gravitationsgesetz (Masse an der Erdoberfläche)",
      symbol: "F", formula: R`G\,\dfrac{M_{\mathrm{E}}\, m}{R_{\mathrm{E}}^2}`,
      sub: R`6{,}67 \cdot 10^{-11}\,\mathrm{\tfrac{m^3}{kg\,s^2}} \cdot \dfrac{5{,}97 \cdot 10^{24}\,\mathrm{kg} \cdot ` + q(m2, "kg") + R`}{\left(6{,}37 \cdot 10^{6}\,\mathrm{m}\right)^2}`,
      steps: [R`\approx ` + m2 + R` \cdot 9{,}8\,\mathrm{N}`],
      answer: answer, unit: "N", tolerance: REL(0.05),
      spoken: "Gravitationskraft der Erde auf eine Masse von " + m2 + " Kilogramm an der Erdoberfläche",
      hint: H("Überleg, was G · M_E / R_E² an der Erdoberfläche sein muss."),
      note: "Ergebnis: genau m·g – so hängt g mit G zusammen."
    });
  }),
  T(["uni"], function lorentzFactor(rng) {
    const beta = pick(rng, [0.28, 0.6, 0.8, 0.96]);
    const inner = 1 - beta * beta;
    return formulaTask({
      question: "Lorentzfaktor",
      symbol: R`\gamma`, formula: R`\dfrac{1}{\sqrt{1 - v^2/c^2}}`,
      sub: R`\dfrac{1}{\sqrt{1 - ` + num(beta) + "^2}}",
      steps: [R`= \dfrac{1}{\sqrt{` + num(inner) + "}}", R`= \dfrac{1}{` + num(Math.sqrt(inner), 2) + "}"],
      answer: 1 / Math.sqrt(inner), unit: "", tolerance: REL(0.01),
      spoken: "Lorentzfaktor Gamma bei v gleich " + de(beta) + " c",
      hint: H("Diese Werte sind so gewählt, dass 1 − β² eine schöne Quadratzahl ergibt (z. B. 0,64 = 0,8²).")
    });
  })
];

// ---------- Konstanten ----------
export const CONSTANTS = [
  { levels: ALL, sym: "g", name: "Erdbeschleunigung", unit: "m/s²", value: 9.81, aid: "Ein fallender Stein ist nach 1 s etwa 10 m/s schnell." },
  { levels: ALL, sym: "c", name: "Lichtgeschwindigkeit", unit: "m/s", value: 2.998e8, aid: "Licht umrundet die Erde in einer Sekunde etwa 7,5-mal (Erdumfang 40 000 km)." },
  { levels: EM, sym: R`c_{\mathrm{Schall}}`, name: "Schallgeschwindigkeit in Luft (20 °C)", unit: "m/s", value: 343, aid: "Blitz-Donner-Regel: Der Schall braucht etwa 3 Sekunden pro Kilometer." },
  { levels: MU, sym: "e", name: "Elementarladung", unit: "C", value: 1.602e-19, aid: "Derselbe Zahlenwert wie der Umrechnungsfaktor von eV in J." },
  { levels: MU, sym: "h", name: "Planck-Konstante", unit: "J·s", value: 6.626e-34, aid: "Größenordnung 10⁻³⁴ – deshalb merkt man im Alltag nichts von Quanteneffekten." },
  { levels: MU, sym: R`N_{\mathrm{A}}`, name: "Avogadro-Konstante", unit: "1/mol", value: 6.022e23, aid: "Etwa eine 6 mit 23 Nullen." },
  { levels: MU, sym: R`R_{\mathrm{E}}`, name: "Erdradius", unit: "m", value: 6.371e6, aid: "Der Erdumfang ist etwa 40 000 km = 2π · R_E." },
  { levels: MU, sym: "R", name: "universelle Gaskonstante", unit: "J/(mol·K)", value: 8.314, aid: "R = N_A · k_B." },
  { levels: ["uni"], sym: R`k_{\mathrm{B}}`, name: "Boltzmann-Konstante", unit: "J/K", value: 1.381e-23, aid: "k_B = R / N_A." },
  { levels: ["uni"], sym: "G", name: "Gravitationskonstante", unit: "m³/(kg·s²)", value: 6.674e-11, aid: "Größenordnung 10⁻¹¹ – Gravitation ist sehr schwach." },
  { levels: ["uni"], sym: R`m_{\mathrm{e}}`, name: "Elektronenmasse", unit: "kg", value: 9.109e-31, aid: "Ein Proton ist etwa 1836-mal schwerer." },
  { levels: ["uni"], sym: R`m_{\mathrm{p}}`, name: "Protonenmasse", unit: "kg", value: 1.673e-27, aid: "Fast genau eine atomare Masseneinheit u ≈ 1,66 · 10⁻²⁷ kg." },
  { levels: ["uni"], sym: R`\varepsilon_0`, name: "elektrische Feldkonstante", unit: "F/m", value: 8.854e-12, aid: "1/(4π ε₀) ≈ 9 · 10⁹ – die Coulomb-Konstante." },
  { levels: ["uni"], sym: R`\sigma`, name: "Stefan-Boltzmann-Konstante", unit: "W/(m²·K⁴)", value: 5.67e-8, aid: "Merkhilfe 5-6-7-8: 5,67 · 10⁻⁸." }
];

const konstanten = [
  T(ALL, function constant(rng, level) {
    const list = CONSTANTS.filter(function (c) {
      return c.levels.includes(level);
    });
    const c = pick(rng, list);
    return task({
      question: c.name,
      tex: c.sym + R` = \;{?}` + unitTex(c.unit),
      spoken: "Wert der " + c.name + " in " + c.unit,
      hint: H(c.aid),
      unit: c.unit,
      answer: c.value,
      tolerance: REL(0.05),
      solution: c.sym + R` \approx ` + resultTex(c.value) + unitTex(c.unit)
    });
  })
];

// ---------- Abschätzen (Fermi) ----------
// Toleranz: Faktor 3 – die Größenordnung zählt.
export const FERMI = [
  { levels: EM, q: "Wie viele Sekunden hat ein Jahr?", unit: "s", value: 3.156e7,
    hint: "Ein Tag hat 24 · 3600 = 86 400 Sekunden.",
    steps: R`365 \cdot 24 \cdot 3600\,\mathrm{s} \approx 3{,}2 \cdot 10^{7}\,\mathrm{s}` },
  { levels: ["einstieg"], q: "Wie viele Haare hat ein Mensch auf dem Kopf?", unit: "Haare", value: 1e5,
    hint: "Auf 1 cm² Kopfhaut wachsen etwa 200 Haare. Die behaarte Kopfhaut ist etwa 500 cm² groß.",
    steps: R`200\,\tfrac{\text{Haare}}{\mathrm{cm^2}} \cdot 500\,\mathrm{cm^2} = 10^{5}\ \text{Haare}` },
  { levels: ["einstieg"], q: "Wie viele Liter Wasser verbraucht eine 5-Minuten-Dusche?", unit: "L", value: 50,
    hint: "Ein normaler Duschkopf liefert etwa 10 Liter pro Minute (Sparduschköpfe 6 L/min).",
    steps: R`10\,\mathrm{L/min} \cdot 5\,\mathrm{min} = 50\,\mathrm{L}` },
  { levels: EM, q: "Wie lang ist der Erdumfang?", unit: "km", value: 40075,
    hint: "Der Erdradius ist etwa 6400 km. Umfang eines Kreises: 2πr.",
    steps: R`2\pi R_{\mathrm{E}} \approx 2\pi \cdot 6400\,\mathrm{km} \approx 40\,000\,\mathrm{km}` },
  { levels: ["einstieg"], q: "Wie viele Schritte gehst du von Wien nach Graz (ca. 200 km)?", unit: "Schritte", value: 2.9e5,
    hint: "Ein Schritt ist etwa 0,7 m lang.",
    steps: R`\dfrac{200\,000\,\mathrm{m}}{0{,}7\,\mathrm{m}} \approx 3 \cdot 10^{5}\ \text{Schritte}` },
  { levels: MU, q: "Wie lange braucht Licht von der Sonne zur Erde?", unit: "s", value: 499,
    hint: "Die Sonne ist etwa 1,5 · 10¹¹ m entfernt, Licht ist etwa 3 · 10⁸ m/s schnell.",
    steps: R`t = \dfrac{d}{c} = \dfrac{1{,}5 \cdot 10^{11}\,\mathrm{m}}{3 \cdot 10^{8}\,\mathrm{m/s}} = 500\,\mathrm{s}` },
  { levels: ["matura"], q: "Wie oft schlägt ein Herz in 80 Jahren?", unit: "Schläge", value: 2.9e9,
    hint: "Der Ruhepuls liegt bei etwa 70 Schlägen pro Minute.",
    steps: R`70\,\tfrac{1}{\mathrm{min}} \cdot 60 \cdot 24 \cdot 365 \cdot 80 \approx 3 \cdot 10^{9}` },
  { levels: ["matura"], q: "Wie weit ist der Mond von der Erde entfernt?", unit: "km", value: 384400,
    hint: "Der Mond ist etwa 60 Erdradien entfernt. Erdradius ≈ 6400 km.",
    steps: R`60 \cdot R_{\mathrm{E}} \approx 60 \cdot 6400\,\mathrm{km} \approx 3{,}8 \cdot 10^{5}\,\mathrm{km}` },
  { levels: ["matura"], q: "Wie viel wiegt die Luft in einem 20-m²-Zimmer (2,5 m hoch)?", unit: "kg", value: 60,
    hint: "Luft hat eine Dichte von etwa 1,2 kg pro Kubikmeter.",
    steps: R`m = \rho V = 1{,}2\,\mathrm{kg/m^3} \cdot 50\,\mathrm{m^3} = 60\,\mathrm{kg}` },
  { levels: MU, q: "Welche Leistung trifft mittags bei klarem Himmel auf 1 m² Erdboden?", unit: "W", value: 1000,
    hint: "Außerhalb der Atmosphäre kommen 1361 W/m² an (Solarkonstante). Die Atmosphäre schluckt einen Teil davon.",
    steps: R`1361\,\mathrm{W/m^2}\ \text{(Solarkonstante)} - \text{Atmosphäre} \approx 1000\,\mathrm{W}` },
  { levels: MU, q: "Wie viel Energie speichert ein Handy-Akku (4000 mAh, 3,8 V)?", unit: "J", value: 5.5e4,
    hint: "Energie = Ladung · Spannung. 1 Ah = 3600 C, also 1 Wh = 3600 J.",
    steps: R`E = Q U = 4\,\mathrm{Ah} \cdot 3{,}8\,\mathrm{V} \approx 15\,\mathrm{Wh} = 15 \cdot 3600\,\mathrm{J} \approx 5{,}5 \cdot 10^{4}\,\mathrm{J}` },
  { levels: ["uni"], q: "Wie viele Wassermoleküle sind in 1 Liter Wasser?", unit: "Moleküle", value: 3.3e25,
    hint: "1 L Wasser wiegt 1000 g, ein Mol Wasser 18 g. Ein Mol enthält etwa 6 · 10²³ Teilchen.",
    steps: R`\dfrac{1000\,\mathrm{g}}{18\,\mathrm{g/mol}} \cdot 6 \cdot 10^{23}\,\tfrac{1}{\mathrm{mol}} \approx 3 \cdot 10^{25}` },
  { levels: ["uni"], q: "Wie viel Energie setzt ein typischer Blitz frei?", unit: "J", value: 1e9,
    hint: "Ein Blitz transportiert etwa 10 C Ladung bei einer Spannung von rund 10⁸ V.",
    steps: R`E = Q U \approx 10\,\mathrm{C} \cdot 10^{8}\,\mathrm{V} = 10^{9}\,\mathrm{J}` },
  { levels: ["uni"], q: "Wie viele Atome hat ein menschlicher Körper?", unit: "Atome", value: 7e27,
    hint: "Der Körper hat etwa 70 kg. Wegen des vielen Wasserstoffs ist ein Atom im Mittel nur etwa 6 u schwer (1 u ≈ 1,66 · 10⁻²⁷ kg).",
    steps: R`\dfrac{70\,\mathrm{kg}}{6\,\mathrm{u}} = \dfrac{70\,\mathrm{kg}}{6 \cdot 1{,}66 \cdot 10^{-27}\,\mathrm{kg}} \approx 7 \cdot 10^{27}` }
];

const abschaetzen = [
  T(ALL, function fermi(rng, level) {
    const list = FERMI.filter(function (f) {
      return f.levels.includes(level);
    });
    const item = pick(rng, list);
    return task({
      question: item.q + " (in " + item.unit + ")",
      spoken: item.q + " Antwort in " + item.unit,
      hint: H(item.hint),
      unit: item.unit,
      answer: item.value,
      tolerance: FACTOR(3),
      solution: item.steps,
      note: "Hier zählt die Größenordnung: Bis Faktor 3 daneben ist richtig."
    });
  })
];

// ---------- Pro-Themen (nur Training, nie im Ranking) ----------
const elektro = [
  T(MU, function coulomb(rng) {
    const q1 = randInt(rng, 1, 9);
    const q2 = randInt(rng, 1, 9);
    const r = pick(rng, [1, 2, 3]);
    const answer = (9e9 * q1 * 1e-6 * q2 * 1e-6) / (r * r);
    return formulaTask({
      question: "Coulombkraft zwischen zwei Ladungen",
      symbol: "F", formula: R`k\,\dfrac{q_1 q_2}{r^2}`,
      sub: R`9 \cdot 10^{9}\,\mathrm{\tfrac{N\,m^2}{C^2}} \cdot \dfrac{` + q1 + R`\,\mathrm{\mu C} \cdot ` + q2 + R`\,\mathrm{\mu C}}{\left(` + q(r, "m") + R`\right)^2}`,
      steps: [R`= \dfrac{9 \cdot ` + q1 * q2 + R`}{` + r * r + R`} \cdot 10^{9-12}\,\mathrm{N}`],
      answer: answer, unit: "N", tolerance: REL(0.03),
      spoken: "Coulombkraft zwischen " + q1 + " und " + q2 + " Mikrocoulomb im Abstand " + r + " Meter, k gleich 9 mal 10 hoch 9",
      hint: H("Mikro bedeutet 10⁻⁶. Rechne Zahlen und Zehnerpotenzen getrennt.", R`\mu\mathrm{C} \cdot \mu\mathrm{C} = 10^{-12}\,\mathrm{C^2}`)
    });
  }),
  T(MU, function capacitor(rng) {
    const c = pick(rng, [1, 2, 4.7, 10, 22, 47, 100]);
    const u = pick(rng, [5, 9, 12, 24]);
    return formulaTask({
      question: "Ladung eines Kondensators",
      symbol: "Q", formula: R`C \cdot U`,
      sub: q(c, "µF") + R` \cdot ` + q(u, "V"),
      steps: ["= " + num(c * u) + R` \cdot 10^{-6}\,\mathrm{C}`],
      answer: c * 1e-6 * u, unit: "C", tolerance: REL(0.02),
      spoken: "Ladung Q gleich C mal U, mit C gleich " + de(c) + " Mikrofarad und U gleich " + u + " Volt",
      hint: H("Erst die Zahlen multiplizieren, dann den Faktor 10⁻⁶ für Mikro anhängen.")
    });
  }),
  T(["matura"], function parallelResistors(rng) {
    const pair = pick(rng, [[6, 3], [12, 6], [20, 30], [100, 100], [10, 40], [60, 30]]);
    const r1 = pair[0];
    const r2 = pair[1];
    return formulaTask({
      question: "Parallelschaltung zweier Widerstände",
      symbol: "R", formula: R`\dfrac{R_1 R_2}{R_1 + R_2}`,
      sub: R`\dfrac{` + q(r1, "Ω") + R` \cdot ` + q(r2, "Ω") + "}{" + q(r1, "Ω") + " + " + q(r2, "Ω") + "}",
      steps: [R`= \dfrac{` + r1 * r2 + "}{" + (r1 + r2) + R`}\,\Omega`],
      answer: (r1 * r2) / (r1 + r2), unit: "Ω", tolerance: REL(0.01),
      spoken: "Parallelschaltung von " + r1 + " Ohm und " + r2 + " Ohm",
      hint: H("Produkt durch Summe. Das Ergebnis ist immer kleiner als der kleinere Widerstand.")
    });
  }),
  T(["uni"], function rcTau(rng) {
    const r = pick(rng, [1e3, 1e4, 1e5]);
    const c = pick(rng, [1e-7, 1e-6, 1e-5]);
    return formulaTask({
      question: "Zeitkonstante eines RC-Glieds",
      symbol: R`\tau`, formula: R`R \cdot C`,
      sub: qs(1, Math.round(Math.log10(r)), "Ω") + R` \cdot ` + qs(1, Math.round(Math.log10(c)), "F"),
      answer: r * c, unit: "s", tolerance: REL(0.02),
      spoken: "Zeitkonstante Tau gleich R mal C, mit R gleich " + spokenResult(r) + " Ohm und C gleich " + spokenResult(c) + " Farad",
      hint: H("Zehnerpotenzen multiplizieren heißt Exponenten addieren. Ω · F ergibt Sekunden.")
    });
  }),
  T(["uni"], function lorentzForce(rng) {
    const v = pick(rng, [1, 2, 5]);
    const b = pick(rng, [0.1, 0.5, 1]);
    const answer = 1.602e-19 * v * 1e6 * b;
    return formulaTask({
      question: "Lorentzkraft auf ein Elektron (senkrecht zum Magnetfeld)",
      symbol: "F", formula: R`e\, v\, B`,
      sub: R`1{,}602 \cdot 10^{-19}\,\mathrm{C} \cdot ` + qs(v, 6, "m/s") + R` \cdot ` + q(b, "T"),
      answer: answer, unit: "N", tolerance: REL(0.03),
      spoken: "Lorentzkraft auf ein Elektron mit " + v + " mal 10 hoch 6 Meter pro Sekunde im Magnetfeld " + de(b) + " Tesla",
      hint: H("Mantissen multiplizieren, Exponenten addieren: −19 + 6 = −13.")
    });
  })
];

const thermo = [
  T(MU, function heatWater(rng) {
    const m = randInt(rng, 1, 5);
    const dt = pick(rng, [10, 20, 50, 80]);
    return formulaTask({
      question: "Wärme zum Erwärmen von Wasser",
      symbol: "Q", formula: R`m\, c\, \Delta T`,
      sub: q(m, "kg") + R` \cdot 4{,}19\,\mathrm{\tfrac{kJ}{kg\,K}} \cdot ` + q(dt, "K"),
      answer: m * 4.19 * dt, unit: "kJ", tolerance: REL(0.03),
      spoken: m + " Kilogramm Wasser um " + dt + " Kelvin erwärmen, c gleich 4,19 Kilojoule pro Kilogramm und Kelvin",
      hint: H("Das Ergebnis kommt in kJ heraus, weil c in kJ/(kg·K) gegeben ist. Rechne mit c ≈ 4,2.")
    });
  }),
  T(MU, function carnot(rng) {
    const pair = pick(rng, [[300, 600], [300, 400], [280, 350], [300, 500]]);
    return formulaTask({
      question: "Carnot-Wirkungsgrad (als Dezimalzahl)",
      symbol: R`\eta`, formula: R`1 - \dfrac{T_{\mathrm{k}}}{T_{\mathrm{w}}}`,
      sub: R`1 - \dfrac{` + q(pair[0], "K") + "}{" + q(pair[1], "K") + "}",
      answer: 1 - pair[0] / pair[1], unit: "", tolerance: ABS(0.01),
      spoken: "Carnot-Wirkungsgrad mit kalter Temperatur " + pair[0] + " Kelvin und warmer Temperatur " + pair[1] + " Kelvin",
      hint: H("Bruch kürzen, dann von 1 abziehen. Ein Wirkungsgrad liegt immer zwischen 0 und 1.")
    });
  }),
  T(["uni"], function idealGas(rng) {
    const n = randInt(rng, 1, 5);
    const t = pick(rng, [273, 300, 350, 400]);
    return formulaTask({
      question: "Volumen eines idealen Gases",
      symbol: "V", formula: R`\dfrac{nRT}{p}`,
      sub: R`\dfrac{` + q(n, "mol") + R` \cdot 8{,}31\,\mathrm{\tfrac{J}{mol\,K}} \cdot ` + q(t, "K") + R`}{10^{5}\,\mathrm{Pa}}`,
      answer: (n * 8.31 * t) / 1e5, unit: "m³", tolerance: REL(0.03),
      spoken: "Volumen eines idealen Gases mit " + n + " Mol bei " + t + " Kelvin und 10 hoch 5 Pascal",
      hint: H("Vergleichswert: 1 mol ideales Gas nimmt bei 0 °C und 1 bar etwa 22,7 L = 0,0227 m³ ein.")
    });
  }),
  T(["uni"], function stefanBoltzmann(rng) {
    const t = pick(rng, [300, 1000, 3000, 6000]);
    const answer = 5.67e-8 * Math.pow(t, 4);
    return formulaTask({
      question: "Abgestrahlte Leistung eines schwarzen Strahlers (A = 1 m²)",
      symbol: "P", formula: R`\sigma A T^4`,
      sub: R`5{,}67 \cdot 10^{-8}\,\mathrm{\tfrac{W}{m^2 K^4}} \cdot 1\,\mathrm{m^2} \cdot \left(` + q(t, "K") + R`\right)^4`,
      answer: answer, unit: "W", tolerance: REL(0.05),
      spoken: "Stefan-Boltzmann-Gesetz, Fläche 1 Quadratmeter, Temperatur " + t + " Kelvin",
      hint: H("Schreib T als a · 10ⁿ und potenziere getrennt:", R`(a \cdot 10^{n})^4 = a^4 \cdot 10^{4n}`)
    });
  })
];

const quanten = [
  T(MU, function photonEnergy(rng) {
    const lambda = pick(rng, [400, 500, 620, 700, 248, 124]);
    return formulaTask({
      question: "Energie eines Photons",
      symbol: "E", formula: R`\dfrac{hc}{\lambda}`,
      sub: R`\dfrac{1240\,\mathrm{eV\,nm}}{` + q(lambda, "nm") + "}",
      answer: 1240 / lambda, unit: "eV", tolerance: REL(0.02),
      spoken: "Energie eines Photons mit " + lambda + " Nanometer Wellenlänge, h c gleich 1240 Elektronenvolt Nanometer",
      hint: H("1240 durch die Wellenlänge in Nanometer – die Einheiten nm kürzen sich weg."),
      note: "Merkwert: h·c ≈ 1240 eV·nm."
    });
  }),
  T(MU, function bohr(rng) {
    const n = randInt(rng, 1, 5);
    return formulaTask({
      question: "Energieniveau im Wasserstoffatom",
      symbol: "E_n", formula: R`-\dfrac{13{,}6\,\mathrm{eV}}{n^2}`,
      sub: R`-\dfrac{13{,}6\,\mathrm{eV}}{` + n + "^2}",
      answer: -13.6 / (n * n), unit: "eV", tolerance: REL(0.02),
      spoken: "Bohrsches Atommodell: Energie des Niveaus n gleich " + n + " im Wasserstoffatom",
      hint: H("Gebundene Zustände haben negative Energie – das Minus gehört zur Antwort.")
    });
  }),
  T(["uni"], function deBroglie(rng) {
    const p = pick(rng, [1, 2, 3, 6]);
    return formulaTask({
      question: "de-Broglie-Wellenlänge",
      symbol: R`\lambda`, formula: R`\dfrac{h}{p}`,
      sub: R`\dfrac{6{,}63 \cdot 10^{-34}\,\mathrm{J\,s}}{` + qs(p, -24, "kg·m/s") + "}",
      steps: [R`= \dfrac{6{,}63}{` + p + R`} \cdot 10^{-10}\,\mathrm{m}`],
      answer: 6.63e-34 / (p * 1e-24), unit: "m", tolerance: REL(0.03),
      spoken: "de-Broglie-Wellenlänge bei Impuls " + sciSpoken(p, -24) + " Kilogramm Meter pro Sekunde",
      hint: H("Exponenten subtrahieren: −34 − (−24) = −10.")
    });
  })
];

const GENERATORS = {
  potenzen: potenzen,
  kopfrechnen: kopfrechnen,
  gleichungen: gleichungen,
  mathe: mathe,
  einheiten: einheiten,
  formeln: formeln,
  konstanten: konstanten,
  abschaetzen: abschaetzen,
  elektro: elektro,
  thermo: thermo,
  quanten: quanten
};
Object.assign(GENERATORS, E1_GENERATORS);

// Auf dem Niveau E1 werden die gemeinsamen Themen mit den Uni-Aufgaben gespielt
function sourceLevel(topic, level) {
  if (level === "e1" && E1_SHARED_TOPICS.includes(topic)) {
    return "uni";
  }
  return level;
}

export function normalizeLevel(level) {
  if (LEVEL_IDS.includes(level)) {
    return level;
  }
  return DEFAULT_LEVEL;
}

export function normalizeFocus(focus) {
  if (FOCUS_IDS.includes(focus)) {
    return focus;
  }
  return DEFAULT_FOCUS;
}

function templatesFor(topic, level) {
  const src = sourceLevel(topic, level);
  return GENERATORS[topic].filter(function (t) {
    return t.levels.includes(src);
  });
}

function inFocus(topicId, focus) {
  if (focus === "gemischt") {
    return true;
  }
  return TOPICS.some(function (t) {
    return t.id === topicId && t.area === focus;
  });
}

// Themen, für die es auf diesem Niveau (und Bereich) Aufgaben gibt
export function topicsForLevel(level, focus) {
  const f = normalizeFocus(focus);
  return TOPICS.filter(function (t) {
    return templatesFor(t.id, level).length > 0 && inFocus(t.id, f);
  }).map(function (t) {
    return t.id;
  });
}

export function freeTopicsForLevel(level, focus) {
  return topicsForLevel(level, focus).filter(function (id) {
    return FREE_TOPIC_IDS.includes(id);
  });
}

export function generateTask(rng, topicIds, level) {
  const lvl = normalizeLevel(level);
  const usable = topicIds.filter(function (id) {
    return GENERATORS[id] && templatesFor(id, lvl).length > 0;
  });
  const topic = pick(rng, usable);
  const template = pick(rng, templatesFor(topic, lvl));
  const t = template.gen(rng, sourceLevel(topic, lvl));
  t.topic = topic;
  t.level = lvl;
  return t;
}

// Aufgabe ohne Lösung und ohne Hinweis – so wird sie im Ranking an den Browser geschickt
export function publicTask(t) {
  return {
    topic: t.topic,
    level: t.level,
    question: t.question,
    tex: t.tex,
    spoken: t.spoken,
    unit: t.unit,
    tolerance: t.tolerance
  };
}

// Lösung + Lösungsweg – wird nach dem Antworten gezeigt
export function solutionOf(t) {
  return {
    resultTex: resultTex(t.answer) + unitTex(t.unit),
    resultSpoken: spokenResult(t.answer),
    unit: t.unit,
    solution: t.solution,
    note: t.note
  };
}

// ---------- Tageschallenge ----------
export const DAILY_LENGTH = 10;

export function dailyTasks(dayString, level, focus) {
  const lvl = normalizeLevel(level);
  const f = normalizeFocus(focus);
  const rng = createRng(hashString("approxon-daily-" + lvl + "-" + f + "-" + dayString));
  // Jedes freie Thema kommt reihum dran, damit die Challenge abwechslungsreich ist
  const free = shuffle(rng, freeTopicsForLevel(lvl, f));
  const tasks = [];
  for (let i = 0; i < DAILY_LENGTH; i++) {
    tasks.push(generateTask(rng, [free[i % free.length]], lvl));
  }
  return shuffle(rng, tasks);
}

// ---------- Antwort einlesen ----------
// Erlaubt: 3e8 | 3*10^8 | 3·10^8 | 3x10^8 | 10^-3 | 2,5 (Punkt und Komma = Dezimaltrennzeichen)
export function parseAnswer(input) {
  if (typeof input !== "string") {
    return null;
  }
  let text = input.trim().toLowerCase();
  text = text.replace(/\s+/g, "");
  text = text.replace(/,/g, ".");
  text = text.replace(/[·×x*]/g, "*");
  text = text.replace(/−/g, "-");
  if (text === "") {
    return null;
  }
  const withMantissa = text.match(/^([+-]?\d*\.?\d+)\*10\^([+-]?\d+)$/);
  if (withMantissa) {
    return parseFloat(withMantissa[1]) * Math.pow(10, parseInt(withMantissa[2], 10));
  }
  const onlyPower = text.match(/^([+-]?)10\^([+-]?\d+)$/);
  if (onlyPower) {
    let sign = 1;
    if (onlyPower[1] === "-") {
      sign = -1;
    }
    return sign * Math.pow(10, parseInt(onlyPower[2], 10));
  }
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/.test(text)) {
    return null;
  }
  const value = Number(text);
  if (Number.isFinite(value)) {
    return value;
  }
  return null;
}

export function checkAnswer(t, value) {
  if (value === null) {
    return false;
  }
  const answer = t.answer;
  const tol = t.tolerance;
  if (tol.type === "abs") {
    return Math.abs(value - answer) <= tol.value;
  }
  if (tol.type === "factor") {
    if (value <= 0) {
      return false;
    }
    return Math.abs(Math.log10(value / answer)) <= Math.log10(tol.value);
  }
  if (answer === 0) {
    return Math.abs(value) <= 1e-9;
  }
  return Math.abs(value - answer) <= tol.value * Math.abs(answer);
}

export function toleranceText(tol) {
  if (tol.type === "abs") {
    return "± " + de(tol.value);
  }
  if (tol.type === "factor") {
    return "Größenordnung (Faktor " + tol.value + ")";
  }
  if (tol.value < 0.001) {
    return "exakt";
  }
  return "± " + de(tol.value * 100) + " %";
}
