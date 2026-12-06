// Aufgaben für das Niveau "Experimentalphysik 1" (Uni, 1. Semester: Mechanik und Wärmelehre).
// Eigene Aufgaben von Approxon: Themenauswahl orientiert am üblichen Stoff einer
// Einführungsvorlesung. Formeln und Naturgesetze sind als solche nicht urheberrechtlich
// geschützt; Texte, Angaben und Abbildungen aus Vorlesungsunterlagen werden NICHT verwendet.

import { pick, randInt } from "./random.js";
import { de } from "./format.js";
import { R, num, sci, q, qs, resultLine, aligned } from "./tex.js";
import { REL, ABS, T, H, task, formulaTask } from "./taskkit.js";

const E = ["e1"];
const G = 10; // in E1-Aufgaben rechnen wir bewusst mit g ≈ 10 m/s²

function vec(v) {
  return R`\begin{pmatrix}` + v.join(R` \\ `) + R`\end{pmatrix}`;
}

function sgn(v) {
  return v < 0 ? "(" + v + ")" : String(v);
}

// ---------- Vektorrechnung (Mathe) ----------
const vektoren = [
  T(E, function dot(rng) {
    const a = [randInt(rng, -4, 5), randInt(rng, -4, 5), randInt(rng, -4, 5)];
    const b = [randInt(rng, -4, 5), randInt(rng, -4, 5), randInt(rng, -4, 5)];
    const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    return task({
      question: "Skalarprodukt",
      tex: R`\vec{a} = ` + vec(a) + R`,\quad \vec{b} = ` + vec(b) + R`,\quad \vec{a} \cdot \vec{b} = \;{?}`,
      spoken: "Skalarprodukt der Vektoren a gleich " + a.join(", ") + " und b gleich " + b.join(", "),
      hint: H("Komponentenweise multiplizieren und addieren:", R`\vec{a} \cdot \vec{b} = a_x b_x + a_y b_y + a_z b_z`),
      answer: d,
      tolerance: ABS(0.001),
      solution: aligned([
        R`\vec{a} \cdot \vec{b} &= ` + a[0] + R` \cdot ` + sgn(b[0]) + " + " + sgn(a[1]) + R` \cdot ` + sgn(b[1]) + " + " + sgn(a[2]) + R` \cdot ` + sgn(b[2]),
        "&= " + d
      ])
    });
  }),
  T(E, function norm(rng) {
    const quad = pick(rng, [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9]]);
    const v = [quad[0], quad[1], quad[2]].map(function (x) {
      return rng() < 0.3 ? -x : x;
    });
    const sum = quad[0] * quad[0] + quad[1] * quad[1] + quad[2] * quad[2];
    return task({
      question: "Betrag eines Vektors",
      tex: R`\left\lvert ` + vec(v) + R` \right\rvert = \;{?}`,
      spoken: "Betrag des Vektors " + v.join(", "),
      hint: H("Pythagoras in drei Dimensionen:", R`\lvert \vec{a} \rvert = \sqrt{a_x^2 + a_y^2 + a_z^2}`),
      answer: quad[3],
      tolerance: REL(0.001),
      solution: aligned([
        R`\lvert \vec{a} \rvert &= \sqrt{` + sgn(v[0]) + "^2 + " + sgn(v[1]) + "^2 + " + sgn(v[2]) + "^2}",
        R`&= \sqrt{` + sum + "}",
        "&= " + quad[3]
      ])
    });
  }),
  T(E, function crossPlane(rng) {
    const a = [randInt(rng, 1, 6), randInt(rng, -3, 4), 0];
    const b = [randInt(rng, -3, 4), randInt(rng, 1, 6), 0];
    const z = a[0] * b[1] - a[1] * b[0];
    return task({
      question: "Fläche des aufgespannten Parallelogramms",
      tex: R`\vec{a} = ` + vec(a) + R`,\quad \vec{b} = ` + vec(b) + R`,\quad \lvert \vec{a} \times \vec{b} \rvert = \;{?}`,
      spoken: "Betrag des Kreuzprodukts von a gleich " + a.join(", ") + " und b gleich " + b.join(", "),
      hint: H("Beide Vektoren liegen in der x-y-Ebene, also hat das Kreuzprodukt nur eine z-Komponente:", R`(\vec{a} \times \vec{b})_z = a_x b_y - a_y b_x`),
      answer: Math.abs(z),
      tolerance: ABS(0.001),
      solution: aligned([
        R`(\vec{a} \times \vec{b})_z &= ` + a[0] + R` \cdot ` + sgn(b[1]) + " - " + sgn(a[1]) + R` \cdot ` + sgn(b[0]),
        "&= " + z,
        R`\lvert \vec{a} \times \vec{b} \rvert &= ` + Math.abs(z)
      ])
    });
  }),
  T(E, function angle(rng) {
    const item = pick(rng, [
      [[1, 0, 0], [1, 1, 0], 45], [[1, 1, 0], [0, 1, 1], 60], [[1, 0, 0], [0, 0, 1], 90],
      [[1, 1, 1], [1, -1, 0], 90], [[1, 0, 0], [-1, 1, 0], 135], [[1, 0, 1], [0, 1, 1], 60], [[1, 1, 0], [-1, 0, -1], 120]
    ]);
    const a = item[0], b = item[1];
    const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const na = a[0] * a[0] + a[1] * a[1] + a[2] * a[2];
    const nb = b[0] * b[0] + b[1] * b[1] + b[2] * b[2];
    const c = d / Math.sqrt(na * nb);
    return task({
      question: "Winkel zwischen zwei Vektoren (in Grad)",
      tex: R`\vec{a} = ` + vec(a) + R`,\quad \vec{b} = ` + vec(b) + R`,\quad \varphi = \;{?}`,
      spoken: "Winkel zwischen a gleich " + a.join(", ") + " und b gleich " + b.join(", ") + ", in Grad",
      hint: H("Über das Skalarprodukt:", R`\cos\varphi = \dfrac{\vec{a} \cdot \vec{b}}{\lvert \vec{a} \rvert\, \lvert \vec{b} \rvert}`),
      unit: "°",
      answer: item[2],
      tolerance: ABS(1),
      solution: aligned([
        R`\cos\varphi &= \dfrac{` + d + R`}{\sqrt{` + na + R`}\,\sqrt{` + nb + "}}",
        "&" + resultLine(c, ""),
        R`\varphi &= ` + item[2] + R`^{\circ}`
      ])
    });
  })
];

// ---------- Messung & Statistik (Mathe) ----------
const statistik = [
  T(E, function mean(rng) {
    const base = pick(rng, [9.8, 12.4, 2.5, 101.3]);
    const dev = [[-0.2, 0.1, 0, 0.3, -0.1], [0.1, 0.1, -0.2, 0.2, -0.1], [-0.3, 0.2, 0.1, 0, 0.2]][randInt(rng, 0, 2)];
    const xs = dev.map(function (d) {
      return Math.round((base + d) * 100) / 100;
    });
    const sum = xs.reduce(function (s, x) { return s + x; }, 0);
    return task({
      question: "Mittelwert von fünf Messwerten",
      tex: xs.map(function (x) { return num(x); }).join(R`;\ `) + R` \quad\Rightarrow\quad \bar{x} = \;{?}`,
      spoken: "Mittelwert der Messwerte " + xs.map(function (x) { return de(x); }).join(", "),
      hint: H("Tipp: Nur die Abweichungen von einem runden Wert mitteln und dann dazuzählen.", R`\bar{x} = \dfrac{1}{n} \sum_{i=1}^{n} x_i`),
      answer: sum / 5,
      tolerance: ABS(0.01),
      solution: aligned([R`\bar{x} &= \dfrac{` + num(sum) + "}{5}", "&" + resultLine(sum / 5, "")])
    });
  }),
  T(E, function stdDev(rng) {
    const sets = [[-1, -1, 1, 1], [-2, -1, 1, 2], [-2, -1, 0, 1, 2], [-3, 0, 0, 3]];
    const dev = pick(rng, sets);
    const d = pick(rng, [0.1, 0.2, 0.5, 1]);
    const m = pick(rng, [5, 10, 20, 50]);
    const xs = dev.map(function (k) { return Math.round((m + k * d) * 100) / 100; });
    const n = xs.length;
    const ss = dev.reduce(function (s, k) { return s + k * k; }, 0) * d * d;
    const s = Math.sqrt(ss / (n - 1));
    return task({
      question: "Empirische Standardabweichung (mit n − 1)",
      tex: xs.map(function (x) { return num(x); }).join(R`;\ `) + R` \quad\Rightarrow\quad s = \;{?}`,
      spoken: "Standardabweichung der Messwerte " + xs.map(function (x) { return de(x); }).join(", "),
      hint: H("Erst den Mittelwert bilden (hier ist er glatt), dann die quadrierten Abweichungen summieren:", R`s = \sqrt{\dfrac{1}{n-1} \sum (x_i - \bar{x})^2}`),
      answer: s,
      tolerance: REL(0.02),
      solution: aligned([
        R`\bar{x} &= ` + num(m),
        R`\textstyle\sum (x_i - \bar{x})^2 &= ` + num(ss, 4),
        R`s &= \sqrt{\dfrac{` + num(ss, 4) + "}{" + (n - 1) + "}}",
        "&" + resultLine(s, "")
      ])
    });
  }),
  T(E, function stdError(rng) {
    const sigma = pick(rng, [0.2, 0.5, 1, 3]);
    const n = pick(rng, [4, 16, 25, 100]);
    return formulaTask({
      question: "Standardfehler des Mittelwerts",
      symbol: R`\sigma_{\bar{x}}`, formula: R`\dfrac{\sigma}{\sqrt{n}}`,
      sub: R`\dfrac{` + num(sigma) + R`}{\sqrt{` + n + "}}",
      steps: [R`= \dfrac{` + num(sigma) + "}{" + Math.sqrt(n) + "}"],
      answer: sigma / Math.sqrt(n), unit: "", tolerance: REL(0.01),
      spoken: "Standardfehler bei Standardabweichung " + de(sigma) + " und " + n + " Messungen",
      hint: H("Viermal so viele Messungen halbieren den Fehler des Mittelwerts.")
    });
  }),
  T(E, function errorProduct(rng) {
    const pair = pick(rng, [[3, 4], [6, 8], [5, 12], [1, 1], [2, 2]]);
    const r = Math.sqrt(pair[0] * pair[0] + pair[1] * pair[1]);
    return formulaTask({
      question: "Relativer Fehler eines Produkts f = a · b (Fehler unabhängig)",
      symbol: R`\dfrac{\Delta f}{f}`, formula: R`\sqrt{\left(\dfrac{\Delta a}{a}\right)^2 + \left(\dfrac{\Delta b}{b}\right)^2}`,
      sub: R`\sqrt{(` + pair[0] + R`\,\%)^2 + (` + pair[1] + R`\,\%)^2}`,
      steps: [R`= \sqrt{` + (pair[0] * pair[0] + pair[1] * pair[1]) + R`}\,\%`],
      answer: r, unit: "%", tolerance: REL(0.02),
      spoken: "Relativer Fehler eines Produkts, wenn a auf " + pair[0] + " Prozent und b auf " + pair[1] + " Prozent genau ist",
      hint: H("Bei Produkten und Quotienten addieren sich die relativen Fehler quadratisch (Gaußsche Fehlerfortpflanzung).")
    });
  }),
  T(E, function gaussSigma(rng) {
    const item = pick(rng, [[1, 68.3], [2, 95.4], [3, 99.7]]);
    return task({
      question: "Normalverteilung: Anteil der Messwerte innerhalb von ±" + item[0] + "σ um den Mittelwert",
      tex: R`P\left(\lvert x - \mu \rvert \le ` + (item[0] === 1 ? "" : item[0]) + R`\sigma\right) \approx \;{?}\,\%`,
      spoken: "Anteil der Werte einer Normalverteilung innerhalb von plus minus " + item[0] + " Sigma, in Prozent",
      hint: H("Merkregel 68 – 95 – 99,7."),
      unit: "%",
      answer: item[1],
      tolerance: ABS(1),
      solution: R`P\left(\lvert x - \mu \rvert \le ` + (item[0] === 1 ? "" : item[0]) + R`\sigma\right) \approx ` + num(item[1]) + R`\,\%`
    });
  })
];

// ---------- Kinematik ----------
const kinematik = [
  T(E, function brakingDistance(rng) {
    const kmh = pick(rng, [36, 54, 72, 90, 108]);
    const v = kmh / 3.6;
    const a = pick(rng, [4, 5, 8]);
    return formulaTask({
      question: "Bremsweg bei " + kmh + " km/h und konstanter Verzögerung " + a + " m/s²",
      symbol: "s", formula: R`\dfrac{v^2}{2a}`,
      sub: R`\dfrac{\left(` + q(v, "m/s") + R`\right)^2}{2 \cdot ` + q(a, "m/s²") + "}",
      steps: [R`= \dfrac{` + num(v * v) + "}{" + 2 * a + R`}\,\mathrm{m}`],
      answer: (v * v) / (2 * a), unit: "m", tolerance: REL(0.02),
      spoken: "Bremsweg bei " + kmh + " Kilometer pro Stunde und Verzögerung " + a + " Meter pro Sekunde zum Quadrat",
      hint: H("Zuerst km/h in m/s umrechnen (durch 3,6). Aus v² = 2as folgt:", R`s = \dfrac{v^2}{2a}`)
    });
  }),
  T(E, function fallTime(rng) {
    const h = pick(rng, [5, 20, 45, 80, 125, 180]);
    return formulaTask({
      question: "Fallzeit aus der Höhe h (ohne Luftwiderstand, g ≈ 10 m/s²)",
      symbol: "t", formula: R`\sqrt{\dfrac{2h}{g}}`,
      sub: R`\sqrt{\dfrac{2 \cdot ` + q(h, "m") + R`}{10\,\mathrm{m/s^2}}}`,
      steps: [R`= \sqrt{` + (2 * h) / G + R`}\,\mathrm{s}`],
      answer: Math.sqrt((2 * h) / G), unit: "s", tolerance: REL(0.02),
      spoken: "Fallzeit aus " + h + " Meter Höhe mit g gleich 10",
      hint: H("Aus h = ½ g t² nach t auflösen.")
    });
  }),
  T(E, function range(rng) {
    const v0 = pick(rng, [10, 20, 30, 40]);
    const alpha = pick(rng, [15, 30, 45]);
    const s2a = Math.sin((2 * alpha * Math.PI) / 180);
    const s2aTex = { 15: R`\tfrac{1}{2}`, 30: R`\tfrac{\sqrt{3}}{2}`, 45: "1" }[alpha];
    return formulaTask({
      question: "Wurfweite beim schiefen Wurf (Start und Landung auf gleicher Höhe, g ≈ 10 m/s²)",
      symbol: "w", formula: R`\dfrac{v_0^2 \sin(2\alpha)}{g}`,
      sub: R`\dfrac{\left(` + q(v0, "m/s") + R`\right)^2 \cdot \sin(` + 2 * alpha + R`^{\circ})}{10\,\mathrm{m/s^2}}`,
      steps: [R`= \dfrac{` + v0 * v0 + R` \cdot ` + s2aTex + R`}{10}\,\mathrm{m}`],
      answer: (v0 * v0 * s2a) / G, unit: "m", tolerance: REL(0.02),
      spoken: "Wurfweite bei Abwurfgeschwindigkeit " + v0 + " Meter pro Sekunde unter " + alpha + " Grad",
      hint: H("Die größte Weite gibt es bei 45°, weil dort sin(2α) = 1 ist.")
    });
  }),
  T(E, function maxHeight(rng) {
    const v0 = pick(rng, [10, 20, 30]);
    const alpha = pick(rng, [30, 45, 90]);
    const s2 = { 30: 0.25, 45: 0.5, 90: 1 }[alpha];
    return formulaTask({
      question: "Maximale Steighöhe beim schiefen Wurf (g ≈ 10 m/s²)",
      symbol: R`h_{\text{max}}`, formula: R`\dfrac{v_0^2 \sin^2\alpha}{2g}`,
      sub: R`\dfrac{\left(` + q(v0, "m/s") + R`\right)^2 \cdot \sin^2(` + alpha + R`^{\circ})}{2 \cdot 10\,\mathrm{m/s^2}}`,
      steps: [R`= \dfrac{` + v0 * v0 + R` \cdot ` + num(s2) + R`}{20}\,\mathrm{m}`],
      answer: (v0 * v0 * s2) / (2 * G), unit: "m", tolerance: REL(0.02),
      spoken: "Maximale Steighöhe bei " + v0 + " Meter pro Sekunde unter " + alpha + " Grad",
      hint: H("Nur die vertikale Komponente v₀ · sin α zählt für die Höhe.")
    });
  }),
  T(E, function accelDistance(rng) {
    const a = pick(rng, [2, 3, 4, 5]);
    const t = randInt(rng, 2, 10);
    return formulaTask({
      question: "Strecke aus dem Stand bei konstanter Beschleunigung",
      symbol: "s", formula: R`\tfrac{1}{2}\, a t^2`,
      sub: R`\tfrac{1}{2} \cdot ` + q(a, "m/s²") + R` \cdot \left(` + q(t, "s") + R`\right)^2`,
      answer: 0.5 * a * t * t, unit: "m", tolerance: REL(0.01),
      spoken: "Strecke aus dem Stand mit a gleich " + a + " Meter pro Sekunde zum Quadrat nach " + t + " Sekunden",
      hint: H("Zuerst t² ausrechnen, dann mit a/2 multiplizieren.")
    });
  }),
  T(E, function vectorSpeed(rng) {
    const pair = pick(rng, [[120, 160], [60, 80], [90, 120], [150, 200], [30, 40]]);
    return formulaTask({
      question: "Geschwindigkeit über Grund: Flugzeug fliegt " + pair[1] + " km/h nach Norden, Seitenwind " + pair[0] + " km/h nach Osten",
      symbol: R`\lvert \vec{v} \rvert`, formula: R`\sqrt{v_N^2 + v_O^2}`,
      sub: R`\sqrt{\left(` + q(pair[1], "km/h") + R`\right)^2 + \left(` + q(pair[0], "km/h") + R`\right)^2}`,
      answer: Math.sqrt(pair[0] * pair[0] + pair[1] * pair[1]), unit: "km/h", tolerance: REL(0.01),
      spoken: "Betrag der Geschwindigkeit aus " + pair[1] + " Kilometer pro Stunde nach Norden und " + pair[0] + " nach Osten",
      hint: H("Senkrechte Komponenten – Pythagoras. Die Zahlen sind ein Vielfaches von 3-4-5.")
    });
  })
];

// ---------- Dynamik & Stöße ----------
const dynamik = [
  T(E, function centripetal(rng) {
    const v = pick(rng, [10, 20, 30]);
    const r = pick(rng, [50, 100, 200]);
    return formulaTask({
      question: "Zentripetalbeschleunigung in einer Kurve",
      symbol: R`a_{\mathrm{z}}`, formula: R`\dfrac{v^2}{r}`,
      sub: R`\dfrac{\left(` + q(v, "m/s") + R`\right)^2}{` + q(r, "m") + "}",
      answer: (v * v) / r, unit: "m/s²", tolerance: REL(0.01),
      spoken: "Zentripetalbeschleunigung bei " + v + " Meter pro Sekunde auf einem Kreis mit Radius " + r + " Meter",
      hint: H("Doppelte Geschwindigkeit bedeutet vierfache Beschleunigung.")
    });
  }),
  T(E, function rpmToOmega(rng) {
    const n = pick(rng, [600, 1200, 3000, 6000]);
    return formulaTask({
      question: "Winkelgeschwindigkeit aus der Drehzahl " + n + " U/min",
      symbol: R`\omega`, formula: R`2\pi f`,
      sub: R`2\pi \cdot \dfrac{` + n + R`}{60\,\mathrm{s}}`,
      steps: [R`= 2\pi \cdot ` + n / 60 + R`\,\mathrm{s^{-1}}`],
      answer: (2 * Math.PI * n) / 60, unit: "1/s", tolerance: REL(0.02),
      spoken: "Winkelgeschwindigkeit bei " + n + " Umdrehungen pro Minute",
      hint: H("Umdrehungen pro Minute durch 60 ergibt die Frequenz in Hertz. Eine Umdrehung entspricht 2π.")
    });
  }),
  T(E, function inclineFriction(rng) {
    const mu = pick(rng, [0.1, 0.2, 0.3]);
    const a = G * (0.5 - mu * Math.sqrt(3) / 2);
    return formulaTask({
      question: "Beschleunigung auf einer schiefen Ebene (30°) mit Gleitreibung μ = " + de(mu) + ", g ≈ 10 m/s²",
      symbol: "a", formula: R`g\,(\sin\alpha - \mu \cos\alpha)`,
      sub: R`10\,\mathrm{m/s^2} \cdot \left(\tfrac{1}{2} - ` + num(mu) + R` \cdot \tfrac{\sqrt{3}}{2}\right)`,
      steps: [R`\approx 10 \cdot (0{,}5 - ` + num(mu * 0.866, 3) + R`)\,\mathrm{m/s^2}`],
      answer: a, unit: "m/s²", tolerance: REL(0.02),
      spoken: "Beschleunigung auf einer schiefen Ebene mit 30 Grad und Reibungszahl " + de(mu),
      hint: H("Hangabtrieb minus Reibung, beides geteilt durch die Masse. cos 30° ≈ 0,866.")
    });
  }),
  T(E, function impulseForce(rng) {
    const m = pick(rng, [0.5, 2, 5, 10]);
    const dv = pick(rng, [10, 20, 30]);
    const dt = pick(rng, [0.01, 0.05, 0.1]);
    return formulaTask({
      question: "Mittlere Kraft beim Abbremsen (Kraftstoß)",
      symbol: R`\bar{F}`, formula: R`\dfrac{\Delta p}{\Delta t} = \dfrac{m\,\Delta v}{\Delta t}`,
      sub: R`\dfrac{` + q(m, "kg") + R` \cdot ` + q(dv, "m/s") + "}{" + q(dt, "s") + "}",
      answer: (m * dv) / dt, unit: "N", tolerance: REL(0.01),
      spoken: "Mittlere Kraft, wenn " + de(m) + " Kilogramm in " + de(dt) + " Sekunden um " + dv + " Meter pro Sekunde abgebremst werden",
      hint: H("Kraft = Impulsänderung pro Zeit. Je kürzer der Stoß, desto größer die Kraft.")
    });
  }),
  T(E, function inelastic(rng) {
    const m1 = randInt(rng, 1, 10);
    const m2 = randInt(rng, 1, 10);
    const v1 = randInt(rng, 2, 10);
    const v2 = pick(rng, [0, -2, -4, 1]);
    const v = (m1 * v1 + m2 * v2) / (m1 + m2);
    return formulaTask({
      question: "Vollständig inelastischer Stoß: gemeinsame Geschwindigkeit danach",
      symbol: R`v'`, formula: R`\dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}`,
      sub: R`\dfrac{` + m1 + R` \cdot ` + v1 + " + " + m2 + R` \cdot ` + sgn(v2) + "}{" + m1 + " + " + m2 + R`}\,\mathrm{m/s}`,
      steps: [R`= \dfrac{` + (m1 * v1 + m2 * v2) + "}{" + (m1 + m2) + R`}\,\mathrm{m/s}`],
      answer: v, unit: "m/s", tolerance: ABS(0.05),
      spoken: "Inelastischer Stoß: Masse " + m1 + " Kilogramm mit " + v1 + " Meter pro Sekunde trifft Masse " + m2 + " Kilogramm mit " + v2 + " Meter pro Sekunde",
      hint: H("Nur der Impuls bleibt erhalten, die kinetische Energie nicht.")
    });
  }),
  T(E, function elastic(rng) {
    const m1 = randInt(rng, 1, 6);
    const m2 = randInt(rng, 1, 6);
    const v1 = randInt(rng, 2, 9);
    const u2 = (2 * m1 * v1) / (m1 + m2);
    return formulaTask({
      question: "Elastischer, zentraler Stoß: Geschwindigkeit des vorher ruhenden Körpers 2",
      symbol: R`v_2'`, formula: R`\dfrac{2 m_1}{m_1 + m_2}\, v_1`,
      sub: R`\dfrac{2 \cdot ` + q(m1, "kg") + "}{" + q(m1, "kg") + " + " + q(m2, "kg") + R`} \cdot ` + q(v1, "m/s"),
      answer: u2, unit: "m/s", tolerance: ABS(0.05),
      spoken: "Elastischer Stoß: " + m1 + " Kilogramm mit " + v1 + " Meter pro Sekunde trifft ruhende " + m2 + " Kilogramm",
      hint: H("Impuls UND kinetische Energie bleiben erhalten. Bei gleichen Massen tauschen die Körper ihre Geschwindigkeiten.")
    });
  }),
  T(E, function rocket(rng) {
    const ve = pick(rng, [2000, 3000, 4000]);
    const ratio = pick(rng, [2, 4, 10]);
    const ln = { 2: "0{,}693", 4: "1{,}386", 10: "2{,}303" }[ratio];
    return formulaTask({
      question: "Raketengleichung: Geschwindigkeitszuwachs (Massenverhältnis m₀/m₁ = " + ratio + ")",
      symbol: R`\Delta v`, formula: R`v_{\mathrm{e}} \ln\dfrac{m_0}{m_1}`,
      sub: q(ve, "m/s") + R` \cdot \ln ` + ratio,
      steps: [R`\approx ` + ve + R` \cdot ` + ln + R`\,\mathrm{m/s}`],
      answer: ve * Math.log(ratio), unit: "m/s", tolerance: REL(0.02),
      spoken: "Raketengleichung mit Ausströmgeschwindigkeit " + ve + " Meter pro Sekunde und Massenverhältnis " + ratio,
      hint: H("Merkwerte:", R`\ln 2 \approx 0{,}69, \quad \ln 10 \approx 2{,}30, \quad \ln 4 = 2 \ln 2`)
    });
  })
];

// ---------- Gravitation ----------
const gravitation = [
  T(E, function orbitSpeed(rng) {
    const item = pick(rng, [[400, "Raumstation (ISS)"], [20200, "GPS-Satellit"], [35786, "geostationärer Satellit"]]);
    const r = (6371 + item[0]) * 1000;
    const v = Math.sqrt(3.99e14 / r);
    return formulaTask({
      question: "Bahngeschwindigkeit auf einer Kreisbahn: " + item[1] + ", " + item[0] + " km über der Erdoberfläche",
      symbol: "v", formula: R`\sqrt{\dfrac{G M_{\mathrm{E}}}{r}}`,
      sub: R`\sqrt{\dfrac{3{,}99 \cdot 10^{14}\,\mathrm{m^3/s^2}}{` + qs(Math.round(r / 1e4) / 100, 6, "m") + "}}",
      answer: v, unit: "m/s", tolerance: REL(0.03),
      spoken: "Bahngeschwindigkeit in " + item[0] + " Kilometer Höhe, G mal Erdmasse gleich 3,99 mal 10 hoch 14",
      hint: H("r ist der Abstand vom Erdmittelpunkt: Erdradius (6371 km) plus Höhe.")
    });
  }),
  T(E, function escapeSpeed(rng) {
    const b = pick(rng, [["Erde", 3.99e14, 6.371e6], ["Mond", 4.9e12, 1.737e6], ["Mars", 4.28e13, 3.39e6]]);
    const v = Math.sqrt((2 * b[1]) / b[2]);
    const s = sci(Math.round((b[1] / Math.pow(10, Math.floor(Math.log10(b[1])))) * 100) / 100, Math.floor(Math.log10(b[1])));
    return formulaTask({
      question: "Fluchtgeschwindigkeit von der Oberfläche: " + b[0],
      symbol: R`v_{\mathrm{F}}`, formula: R`\sqrt{\dfrac{2 G M}{R}}`,
      sub: R`\sqrt{\dfrac{2 \cdot ` + s + R`\,\mathrm{m^3/s^2}}{` + q(b[2], "m") + "}}",
      answer: v, unit: "m/s", tolerance: REL(0.03),
      spoken: "Fluchtgeschwindigkeit von " + b[0],
      hint: H("Kinetische Energie muss die (negative) potentielle Energie ausgleichen: ½ m v² = G M m / R.")
    });
  }),
  T(E, function kepler(rng) {
    const a = pick(rng, [4, 9, 16, 1.52, 5.2]);
    return formulaTask({
      question: "3. Keplersches Gesetz: Umlaufzeit eines Planeten mit großer Halbachse a (in AE)",
      symbol: R`T`, formula: R`T_{\mathrm{E}} \left(\dfrac{a}{a_{\mathrm{E}}}\right)^{3/2}`,
      sub: R`1\,\text{Jahr} \cdot ` + num(a) + "^{3/2}",
      answer: Math.pow(a, 1.5), unit: "Jahre", tolerance: REL(0.02),
      spoken: "Umlaufzeit eines Planeten mit großer Halbachse " + de(a) + " astronomische Einheiten, in Jahren",
      hint: H("Für alle Planeten der Sonne gilt T² ∝ a³. Mit der Erde als Maßstab: T in Jahren, a in AE.")
    });
  }),
  T(E, function schwarzschild(rng) {
    const b = pick(rng, [["Sonne", 1.99, 30], ["Erde", 5.97, 24]]);
    const m = b[1] * Math.pow(10, b[2]);
    const r = (2 * 6.67e-11 * m) / 9e16;
    return formulaTask({
      question: "Schwarzschildradius: auf welchen Radius müsste man die " + b[0] + " zusammendrücken?",
      symbol: R`r_{\mathrm{s}}`, formula: R`\dfrac{2 G M}{c^2}`,
      sub: R`\dfrac{2 \cdot 6{,}67 \cdot 10^{-11}\,\mathrm{\tfrac{m^3}{kg\,s^2}} \cdot ` + qs(b[1], b[2], "kg") + R`}{\left(3 \cdot 10^{8}\,\mathrm{m/s}\right)^2}`,
      answer: r, unit: "m", tolerance: REL(0.03),
      spoken: "Schwarzschildradius der " + b[0],
      hint: H("Zahlen und Zehnerpotenzen getrennt rechnen; c² = 9 · 10¹⁶ m²/s².")
    });
  }),
  T(E, function gHeight(rng) {
    const item = pick(rng, [[1, "R_{\\mathrm{E}}", "einem Erdradius"], [2, "2R_{\\mathrm{E}}", "zwei Erdradien"], [0.5, "\\tfrac{1}{2}R_{\\mathrm{E}}", "einem halben Erdradius"]]);
    const f = 1 / Math.pow(1 + item[0], 2);
    return formulaTask({
      question: "Fallbeschleunigung in der Höhe h = " + item[2] + " über der Erdoberfläche",
      symbol: R`g(h)`, formula: R`g_0 \left(\dfrac{R_{\mathrm{E}}}{R_{\mathrm{E}} + h}\right)^2`,
      sub: R`9{,}81\,\mathrm{m/s^2} \cdot \left(\dfrac{R_{\mathrm{E}}}{R_{\mathrm{E}} + ` + item[1] + R`}\right)^2`,
      steps: [R`= 9{,}81 \cdot ` + num(f, 4) + R`\,\mathrm{m/s^2}`],
      answer: 9.81 * f, unit: "m/s²", tolerance: REL(0.02),
      spoken: "Fallbeschleunigung in einer Höhe von " + item[2],
      hint: H("Gravitation fällt mit 1/r² ab – r zählt vom Erdmittelpunkt.")
    });
  })
];

// ---------- Starre Körper ----------
const BODIES = [
  { name: "Vollzylinder (Scheibe), Achse durch die Mitte", k: 0.5, kt: R`\tfrac{1}{2}`, len: "r" },
  { name: "dünner Ring, Achse durch die Mitte", k: 1, kt: "", len: "r" },
  { name: "Vollkugel, Achse durch die Mitte", k: 0.4, kt: R`\tfrac{2}{5}`, len: "r" },
  { name: "Hohlkugel (dünnwandig)", k: 2 / 3, kt: R`\tfrac{2}{3}`, len: "r" },
  { name: "dünner Stab, Achse durch die Mitte", k: 1 / 12, kt: R`\tfrac{1}{12}`, len: "l" }
];

const starr = [
  T(E, function inertia(rng) {
    const b = pick(rng, BODIES);
    const m = pick(rng, [2, 4, 5, 10]);
    const L = b.len === "l" ? pick(rng, [1, 2, 3]) : pick(rng, [0.1, 0.2, 0.5]);
    return formulaTask({
      question: "Trägheitsmoment: " + b.name,
      symbol: "I", formula: b.kt + R`\, m ` + b.len + "^2",
      sub: b.kt + (b.kt ? R` \cdot ` : "") + q(m, "kg") + R` \cdot \left(` + q(L, "m") + R`\right)^2`,
      answer: b.k * m * L * L, unit: "kg·m²", tolerance: REL(0.02),
      spoken: "Trägheitsmoment, " + b.name + ", Masse " + m + " Kilogramm, " + (b.len === "l" ? "Länge " : "Radius ") + de(L) + " Meter",
      hint: H("Je weiter die Masse von der Achse entfernt ist, desto größer der Vorfaktor: Ring 1, Scheibe ½, Kugel ⅖.")
    });
  }),
  T(E, function steiner(rng) {
    const m = pick(rng, [1, 2, 3, 6]);
    const l = pick(rng, [1, 2]);
    return formulaTask({
      question: "Satz von Steiner: dünner Stab, Achse durch ein Ende",
      symbol: "I", formula: R`I_{\mathrm{S}} + m d^2 = \tfrac{1}{12} m l^2 + m \left(\tfrac{l}{2}\right)^2`,
      sub: R`\tfrac{1}{12} \cdot ` + m + R` \cdot ` + l + R`^2 + ` + m + R` \cdot ` + num(l / 2) + R`^2\,\mathrm{kg\,m^2}`,
      steps: [R`= \tfrac{1}{3} \cdot ` + m + R` \cdot ` + l + R`^2\,\mathrm{kg\,m^2}`],
      answer: (m * l * l) / 3, unit: "kg·m²", tolerance: REL(0.02),
      spoken: "Trägheitsmoment eines Stabs mit " + m + " Kilogramm und " + l + " Meter Länge um eine Achse durch ein Ende",
      hint: H("Schwerpunkts-Trägheitsmoment plus Masse mal Abstand² der beiden Achsen.")
    });
  }),
  T(E, function rotEnergy(rng) {
    const I = pick(rng, [0.5, 2, 10]);
    const w = pick(rng, [10, 20, 50]);
    return formulaTask({
      question: "Rotationsenergie",
      symbol: R`E_{\mathrm{rot}}`, formula: R`\tfrac{1}{2} I \omega^2`,
      sub: R`\tfrac{1}{2} \cdot ` + q(I, "kg·m²") + R` \cdot \left(` + q(w, "1/s") + R`\right)^2`,
      answer: 0.5 * I * w * w, unit: "J", tolerance: REL(0.01),
      spoken: "Rotationsenergie mit Trägheitsmoment " + de(I) + " Kilogramm Quadratmeter und Winkelgeschwindigkeit " + w + " pro Sekunde",
      hint: H("Wie ½ m v² – nur mit I statt m und ω statt v.")
    });
  }),
  T(E, function torque(rng) {
    const r = pick(rng, [0.2, 0.3, 0.5]);
    const F = pick(rng, [10, 20, 50, 100]);
    const a = pick(rng, [90, 30]);
    const s = a === 90 ? 1 : 0.5;
    return formulaTask({
      question: "Drehmoment (Kraft greift unter " + a + "° zum Hebelarm an)",
      symbol: "M", formula: R`r F \sin\alpha`,
      sub: q(r, "m") + R` \cdot ` + q(F, "N") + R` \cdot \sin(` + a + R`^{\circ})`,
      answer: r * F * s, unit: "N·m", tolerance: REL(0.01),
      spoken: "Drehmoment mit Hebelarm " + de(r) + " Meter, Kraft " + F + " Newton unter " + a + " Grad",
      hint: H("Nur die Kraftkomponente senkrecht zum Hebelarm erzeugt ein Drehmoment. sin 30° = ½.")
    });
  }),
  T(E, function rolling(rng) {
    const b = pick(rng, [["Vollzylinder", 0.5, R`\tfrac{1}{2}`], ["Vollkugel", 0.4, R`\tfrac{2}{5}`], ["dünner Ring", 1, "1"]]);
    const h = pick(rng, [0.5, 1, 2, 5]);
    const v = Math.sqrt((2 * G * h) / (1 + b[1]));
    return formulaTask({
      question: b[0] + " rollt ohne Schlupf eine Höhe h hinunter (aus der Ruhe, g ≈ 10 m/s²)",
      symbol: "v", formula: R`\sqrt{\dfrac{2 g h}{1 + I/(m r^2)}}`,
      sub: R`\sqrt{\dfrac{2 \cdot 10 \cdot ` + num(h) + R`}{1 + ` + b[2] + R`}}\,\mathrm{m/s}`,
      answer: v, unit: "m/s", tolerance: REL(0.02),
      spoken: b[0] + " rollt " + de(h) + " Meter hinunter, Geschwindigkeit unten",
      hint: H("Energieerhaltung: m g h = ½ m v² + ½ I ω², mit ω = v / r.")
    });
  })
];

// ---------- Fluide & Festkörper ----------
const fluide = [
  T(E, function hydrostatic(rng) {
    const h = pick(rng, [2, 5, 10, 20, 50]);
    return formulaTask({
      question: "Hydrostatischer Druck (Überdruck) in Wasser in " + h + " m Tiefe (g ≈ 10 m/s²)",
      symbol: "p", formula: R`\rho g h`,
      sub: R`1000\,\mathrm{kg/m^3} \cdot 10\,\mathrm{m/s^2} \cdot ` + q(h, "m"),
      answer: 1e4 * h, unit: "Pa", tolerance: REL(0.01),
      spoken: "Hydrostatischer Druck in Wasser in " + h + " Meter Tiefe",
      hint: H("Merkregel: Je 10 m Wassertiefe kommt etwa 1 bar = 10⁵ Pa dazu.")
    });
  }),
  T(E, function buoyancy(rng) {
    const V = pick(rng, [0.001, 0.01, 0.5, 2]);
    return formulaTask({
      question: "Auftriebskraft eines vollständig eingetauchten Körpers in Wasser (g ≈ 10 m/s²)",
      symbol: R`F_{\mathrm{A}}`, formula: R`\rho_{\mathrm{Fl}}\, g\, V`,
      sub: R`1000\,\mathrm{kg/m^3} \cdot 10\,\mathrm{m/s^2} \cdot ` + q(V, "m³"),
      answer: 1e4 * V, unit: "N", tolerance: REL(0.01),
      spoken: "Auftrieb in Wasser bei einem Volumen von " + de(V) + " Kubikmeter",
      hint: H("Archimedes: Auftrieb = Gewicht der verdrängten Flüssigkeit. 1 Liter Wasser wiegt etwa 10 N.")
    });
  }),
  T(E, function continuity(rng) {
    const k = pick(rng, [2, 3, 4]);
    const v1 = pick(rng, [0.5, 1, 2]);
    return formulaTask({
      question: "Kontinuitätsgleichung: Rohr verengt sich auf 1/" + k + " des Durchmessers",
      symbol: R`v_2`, formula: R`v_1 \dfrac{A_1}{A_2} = v_1 \left(\dfrac{d_1}{d_2}\right)^2`,
      sub: q(v1, "m/s") + R` \cdot ` + k + "^2",
      answer: v1 * k * k, unit: "m/s", tolerance: REL(0.01),
      spoken: "Strömungsgeschwindigkeit, wenn sich der Durchmesser auf ein " + k + "tel verringert, Anfangsgeschwindigkeit " + de(v1) + " Meter pro Sekunde",
      hint: H("Die Querschnittsfläche geht mit dem Quadrat des Durchmessers.")
    });
  }),
  T(E, function torricelli(rng) {
    const h = pick(rng, [0.2, 0.45, 0.8, 1.25, 1.8, 5]);
    return formulaTask({
      question: "Ausflussgeschwindigkeit nach Torricelli (Loch " + de(h) + " m unter dem Wasserspiegel, g ≈ 10 m/s²)",
      symbol: "v", formula: R`\sqrt{2 g h}`,
      sub: R`\sqrt{2 \cdot 10\,\mathrm{m/s^2} \cdot ` + q(h, "m") + "}",
      answer: Math.sqrt(2 * G * h), unit: "m/s", tolerance: REL(0.02),
      spoken: "Ausflussgeschwindigkeit bei " + de(h) + " Meter Wasserhöhe über dem Loch",
      hint: H("Folgt aus Bernoulli – wie beim freien Fall aus der Höhe h.")
    });
  }),
  T(E, function hooke(rng) {
    const F = pick(rng, [100, 500, 1000]);
    const L = pick(rng, [1, 2]);
    const dl = (F * L) / (1e-6 * 2e11);
    return formulaTask({
      question: "Verlängerung eines Stahldrahts (Querschnitt 1 mm², E = 2 · 10¹¹ Pa)",
      symbol: R`\Delta l`, formula: R`\dfrac{F\, l}{A\, E}`,
      sub: R`\dfrac{` + q(F, "N") + R` \cdot ` + q(L, "m") + R`}{10^{-6}\,\mathrm{m^2} \cdot 2 \cdot 10^{11}\,\mathrm{Pa}}`,
      answer: dl, unit: "m", tolerance: REL(0.02),
      spoken: "Verlängerung eines Stahldrahts mit 1 Quadratmillimeter Querschnitt, Länge " + L + " Meter, Kraft " + F + " Newton",
      hint: H("Hookesches Gesetz: Spannung σ = F/A, Dehnung ε = σ/E = Δl/l.")
    });
  }),
  T(E, function barometric(rng) {
    const h = pick(rng, [4, 8, 16]);
    return formulaTask({
      question: "Barometrische Höhenformel: Luftdruck in " + h + " km Höhe (Skalenhöhe 8 km)",
      symbol: R`p(h)`, formula: R`p_0\, e^{-h/H}`,
      sub: R`1013\,\mathrm{hPa} \cdot e^{-` + h + "/8}",
      steps: [R`= 1013 \cdot e^{-` + num(h / 8) + R`}\,\mathrm{hPa}`],
      answer: 1013 * Math.exp(-h / 8), unit: "hPa", tolerance: REL(0.03),
      spoken: "Luftdruck in " + h + " Kilometer Höhe nach der barometrischen Höhenformel",
      hint: H("Je 8 km Höhe sinkt der Druck auf etwa 1/e ≈ 37 %.")
    });
  }),
  T(E, function reynolds(rng) {
    const v = pick(rng, [0.1, 1, 2]);
    const d = pick(rng, [0.01, 0.02, 0.1]);
    return formulaTask({
      question: "Reynoldszahl für Wasser im Rohr (ρ = 1000 kg/m³, η = 10⁻³ Pa·s)",
      symbol: "Re", formula: R`\dfrac{\rho\, v\, d}{\eta}`,
      sub: R`\dfrac{1000 \cdot ` + num(v) + R` \cdot ` + num(d) + R`}{10^{-3}}`,
      answer: (1000 * v * d) / 1e-3, unit: "", tolerance: REL(0.01),
      spoken: "Reynoldszahl für Wasser mit " + de(v) + " Meter pro Sekunde im Rohr mit " + de(d) + " Meter Durchmesser",
      hint: H("Re ist dimensionslos. Ab etwa 2300 wird Rohrströmung turbulent.")
    });
  })
];

// ---------- Schwingungen & Wellen ----------
const wellen = [
  T(E, function springPeriod(rng) {
    const pair = pick(rng, [[100, 1], [400, 4], [50, 2], [900, 1], [25, 1]]);
    const w = Math.sqrt(pair[0] / pair[1]);
    return formulaTask({
      question: "Periodendauer eines Federpendels",
      symbol: "T", formula: R`2\pi \sqrt{\dfrac{m}{D}}`,
      sub: R`2\pi \sqrt{\dfrac{` + q(pair[1], "kg") + "}{" + q(pair[0], "N/m") + "}}",
      steps: [R`= \dfrac{2\pi}{` + w + R`}\,\mathrm{s}`],
      answer: (2 * Math.PI) / w, unit: "s", tolerance: REL(0.02),
      spoken: "Periodendauer eines Federpendels mit " + pair[1] + " Kilogramm und Federkonstante " + pair[0] + " Newton pro Meter",
      hint: H("Erst ω = √(D/m) berechnen – die Werte sind so gewählt, dass die Wurzel aufgeht.")
    });
  }),
  T(E, function soundWavelength(rng) {
    const f = pick(rng, [170, 340, 440, 680, 1700]);
    return formulaTask({
      question: "Wellenlänge eines Tons in Luft (Schallgeschwindigkeit 340 m/s)",
      symbol: R`\lambda`, formula: R`\dfrac{c}{f}`,
      sub: R`\dfrac{340\,\mathrm{m/s}}{` + q(f, "Hz") + "}",
      answer: 340 / f, unit: "m", tolerance: REL(0.01),
      spoken: "Wellenlänge eines Tons mit " + f + " Hertz in Luft",
      hint: H("Ausbreitungsgeschwindigkeit = Wellenlänge mal Frequenz.")
    });
  }),
  T(E, function stringFreq(rng) {
    const v = pick(rng, [200, 300, 440]);
    const L = pick(rng, [0.5, 0.65, 1]);
    return formulaTask({
      question: "Grundfrequenz einer an beiden Enden eingespannten Saite",
      symbol: R`f_1`, formula: R`\dfrac{c}{2L}`,
      sub: R`\dfrac{` + q(v, "m/s") + R`}{2 \cdot ` + q(L, "m") + "}",
      answer: v / (2 * L), unit: "Hz", tolerance: REL(0.01),
      spoken: "Grundfrequenz einer Saite mit Länge " + de(L) + " Meter und Wellengeschwindigkeit " + v + " Meter pro Sekunde",
      hint: H("Bei der Grundschwingung passt genau eine halbe Wellenlänge auf die Saite: λ = 2L.")
    });
  }),
  T(E, function doppler(rng) {
    const v = pick(rng, [17, 34, 68]);
    const f = pick(rng, [400, 500, 1000]);
    return formulaTask({
      question: "Dopplereffekt: Schallquelle (" + f + " Hz) bewegt sich mit " + v + " m/s auf dich zu (c = 340 m/s)",
      symbol: R`f'`, formula: R`\dfrac{f}{1 - v/c}`,
      sub: R`\dfrac{` + q(f, "Hz") + R`}{1 - ` + v + "/340}",
      steps: [R`= \dfrac{` + f + "}{" + num(1 - v / 340) + R`}\,\mathrm{Hz}`],
      answer: f / (1 - v / 340), unit: "Hz", tolerance: REL(0.01),
      spoken: "Dopplereffekt: Quelle mit " + f + " Hertz nähert sich mit " + v + " Meter pro Sekunde",
      hint: H("Nähert sich die Quelle, werden die Wellenberge gestaucht – die Frequenz steigt.")
    });
  }),
  T(E, function decibel(rng) {
    const k = randInt(rng, 2, 8);
    return formulaTask({
      question: "Schallpegel bei der Intensität I = 10⁻" + k + " W/m² (Hörschwelle I₀ = 10⁻¹² W/m²)",
      symbol: "L", formula: R`10 \lg\dfrac{I}{I_0}\,\mathrm{dB}`,
      sub: R`10 \lg\dfrac{10^{-` + k + R`}}{10^{-12}}\,\mathrm{dB}`,
      steps: [R`= 10 \cdot ` + (12 - k) + R`\,\mathrm{dB}`],
      answer: 10 * (12 - k), unit: "dB", tolerance: ABS(0.5),
      spoken: "Schallpegel bei 10 hoch minus " + k + " Watt pro Quadratmeter",
      hint: H("Jede Zehnerpotenz Intensität bringt 10 dB.")
    });
  })
];

// ---------- Wärmelehre ----------
const waerme = [
  T(E, function gasPressure(rng) {
    const n = pick(rng, [1, 2]);
    const t = pick(rng, [273, 300]);
    const V = pick(rng, [0.01, 0.02, 0.025]);
    return formulaTask({
      question: "Druck eines idealen Gases",
      symbol: "p", formula: R`\dfrac{n R T}{V}`,
      sub: R`\dfrac{` + q(n, "mol") + R` \cdot 8{,}31\,\mathrm{\tfrac{J}{mol\,K}} \cdot ` + q(t, "K") + "}{" + q(V, "m³") + "}",
      answer: (n * 8.31 * t) / V, unit: "Pa", tolerance: REL(0.03),
      spoken: "Druck von " + n + " Mol idealem Gas bei " + t + " Kelvin in " + de(V) + " Kubikmeter",
      hint: H("Rechne n·R·T ≈ " + de(Math.round(n * 8.31 * t)) + " J und teile durch das Volumen.")
    });
  }),
  T(E, function expansion(rng) {
    const L = pick(rng, [10, 100, 1000]);
    const dT = pick(rng, [20, 40, 50]);
    return formulaTask({
      question: "Thermische Längenausdehnung von Stahl (α = 1,2 · 10⁻⁵ 1/K)",
      symbol: R`\Delta L`, formula: R`\alpha L \Delta T`,
      sub: R`1{,}2 \cdot 10^{-5}\,\mathrm{K^{-1}} \cdot ` + q(L, "m") + R` \cdot ` + q(dT, "K"),
      answer: 1.2e-5 * L * dT, unit: "m", tolerance: REL(0.02),
      spoken: "Längenausdehnung von " + L + " Meter Stahl bei " + dT + " Kelvin Erwärmung",
      hint: H("Zahlen multiplizieren, dann die Zehnerpotenz 10⁻⁵ berücksichtigen.")
    });
  }),
  T(E, function mixing(rng) {
    const m1 = pick(rng, [1, 2, 3]);
    const m2 = pick(rng, [1, 2, 4]);
    const t1 = pick(rng, [10, 20]);
    const t2 = pick(rng, [60, 80, 90]);
    const tm = (m1 * t1 + m2 * t2) / (m1 + m2);
    return formulaTask({
      question: "Mischtemperatur: " + m1 + " kg Wasser (" + t1 + " °C) und " + m2 + " kg Wasser (" + t2 + " °C)",
      symbol: R`T_{\mathrm{m}}`, formula: R`\dfrac{m_1 T_1 + m_2 T_2}{m_1 + m_2}`,
      sub: R`\dfrac{` + m1 + R` \cdot ` + t1 + " + " + m2 + R` \cdot ` + t2 + "}{" + m1 + " + " + m2 + R`}\,{}^{\circ}\mathrm{C}`,
      answer: tm, unit: "°C", tolerance: ABS(0.5),
      spoken: "Mischtemperatur aus " + m1 + " Kilogramm Wasser mit " + t1 + " Grad und " + m2 + " Kilogramm mit " + t2 + " Grad",
      hint: H("Gleicher Stoff, gleiche Wärmekapazität: Es ist ein gewichteter Mittelwert.")
    });
  }),
  T(E, function isothermalWork(rng) {
    const ratio = pick(rng, [2, 10]);
    const t = 300;
    const ln = ratio === 2 ? "0{,}693" : "2{,}303";
    return formulaTask({
      question: "Isotherme Expansion von 1 mol idealem Gas bei 300 K auf das " + ratio + "-fache Volumen: verrichtete Arbeit",
      symbol: "W", formula: R`n R T \ln\dfrac{V_2}{V_1}`,
      sub: R`1\,\mathrm{mol} \cdot 8{,}31\,\mathrm{\tfrac{J}{mol\,K}} \cdot 300\,\mathrm{K} \cdot \ln ` + ratio,
      steps: [R`\approx 2493 \cdot ` + ln + R`\,\mathrm{J}`],
      answer: 8.31 * t * Math.log(ratio), unit: "J", tolerance: REL(0.03),
      spoken: "Isotherme Arbeit bei Expansion auf das " + ratio + "-fache Volumen, ein Mol, 300 Kelvin",
      hint: H("Merkwerte: ln 2 ≈ 0,69 und ln 10 ≈ 2,30.")
    });
  }),
  T(E, function adiabatic(rng) {
    const t1 = pick(rng, [250, 300]);
    return formulaTask({
      question: "Adiabatische Kompression von Luft (γ = 1,4) auf 1/32 des Volumens",
      symbol: R`T_2`, formula: R`T_1 \left(\dfrac{V_1}{V_2}\right)^{\gamma - 1}`,
      sub: q(t1, "K") + R` \cdot 32^{0{,}4}`,
      steps: [R`= ` + t1 + R` \cdot \left(2^{5}\right)^{0{,}4}\,\mathrm{K}`, R`= ` + t1 + R` \cdot 2^{2}\,\mathrm{K}`],
      answer: t1 * 4, unit: "K", tolerance: REL(0.01),
      spoken: "Adiabatische Kompression von " + t1 + " Kelvin auf ein 32stel des Volumens, Gamma 1,4",
      hint: H("32 = 2⁵, und 5 · 0,4 = 2.")
    });
  }),
  T(E, function rmsSpeed(rng) {
    const g = pick(rng, [["Stickstoff (N₂)", 0.028], ["Sauerstoff (O₂)", 0.032], ["Helium", 0.004], ["Wasserstoff (H₂)", 0.002]]);
    const v = Math.sqrt((3 * 8.31 * 300) / g[1]);
    return formulaTask({
      question: "Mittlere (quadratische) Teilchengeschwindigkeit von " + g[0] + " bei 300 K",
      symbol: R`v_{\mathrm{rms}}`, formula: R`\sqrt{\dfrac{3 R T}{M}}`,
      sub: R`\sqrt{\dfrac{3 \cdot 8{,}31 \cdot 300}{` + num(g[1]) + R`}}\,\mathrm{m/s}`,
      answer: v, unit: "m/s", tolerance: REL(0.03),
      spoken: "Mittlere Geschwindigkeit von " + g[0] + " bei 300 Kelvin",
      hint: H("Molare Masse M in kg/mol einsetzen (z. B. 28 g/mol = 0,028 kg/mol).")
    });
  }),
  T(E, function wien(rng) {
    const item = pick(rng, [[5800, "Sonnenoberfläche"], [3000, "Glühdraht"], [310, "menschlicher Körper"], [2.7, "kosmische Hintergrundstrahlung"]]);
    return formulaTask({
      question: "Wiensches Verschiebungsgesetz: Wellenlänge des Strahlungsmaximums (" + item[1] + ", " + de(item[0]) + " K)",
      symbol: R`\lambda_{\text{max}}`, formula: R`\dfrac{b}{T}`,
      sub: R`\dfrac{2{,}9 \cdot 10^{-3}\,\mathrm{m\,K}}{` + q(item[0], "K") + "}",
      answer: 2.9e-3 / item[0], unit: "m", tolerance: REL(0.03),
      spoken: "Wellenlänge des Strahlungsmaximums bei " + de(item[0]) + " Kelvin",
      hint: H("Heißere Körper strahlen bei kürzeren Wellenlängen. Sonne → sichtbares Licht um 500 nm.")
    });
  }),
  T(E, function entropyMelt(rng) {
    const m = pick(rng, [1, 2]);
    const Q = m * 334000;
    return formulaTask({
      question: "Entropieänderung beim Schmelzen von " + m + " kg Eis bei 0 °C (Schmelzwärme 334 kJ/kg)",
      symbol: R`\Delta S`, formula: R`\dfrac{Q}{T} = \dfrac{m\, L_{\mathrm{s}}}{T}`,
      sub: R`\dfrac{` + q(m, "kg") + R` \cdot 334\,000\,\mathrm{J/kg}}{273\,\mathrm{K}}`,
      answer: Q / 273, unit: "J/K", tolerance: REL(0.02),
      spoken: "Entropieänderung beim Schmelzen von " + m + " Kilogramm Eis",
      hint: H("Die Temperatur bleibt beim Schmelzen konstant – daher einfach Q durch T.")
    });
  })
];

// Themen des Niveaus "Experimentalphysik 1"
export const E1_TOPICS = [
  { id: "e1-vektoren", label: "Vektorrechnung", area: "mathe", pro: false },
  { id: "e1-statistik", label: "Messung & Statistik", area: "mathe", pro: false },
  { id: "e1-kinematik", label: "Kinematik", area: "physik", pro: false },
  { id: "e1-dynamik", label: "Dynamik & Stöße", area: "physik", pro: false },
  { id: "e1-gravitation", label: "Gravitation", area: "physik", pro: false },
  { id: "e1-starr", label: "Starre Körper", area: "physik", pro: false },
  { id: "e1-fluide", label: "Fluide & Festkörper", area: "physik", pro: false },
  { id: "e1-wellen", label: "Schwingungen & Wellen", area: "physik", pro: false },
  { id: "e1-waerme", label: "Wärmelehre", area: "physik", pro: false }
];

export const E1_GENERATORS = {
  "e1-vektoren": vektoren,
  "e1-statistik": statistik,
  "e1-kinematik": kinematik,
  "e1-dynamik": dynamik,
  "e1-gravitation": gravitation,
  "e1-starr": starr,
  "e1-fluide": fluide,
  "e1-wellen": wellen,
  "e1-waerme": waerme
};

// Diese allgemeinen Themen gibt es auf dem Niveau E1 zusätzlich (mit den Uni-Aufgaben)
export const E1_SHARED_TOPICS = ["potenzen", "mathe", "einheiten", "konstanten"];
