// LaTeX-Bausteine für den Formelsatz (gerendert im Browser mit KaTeX).
// Konventionen: Dezimalkomma ({,}), schmales Leerzeichen zwischen Zahl und Einheit (\,),
// Einheiten aufrecht (\mathrm), Tausendergruppen ab 5 Stellen mit \, getrennt.

export const R = String.raw;

// Zahl im deutschen Format als TeX, z. B. 3{,}5 oder 12\,000
export function num(value, digits) {
  let d = 4;
  if (digits !== undefined) {
    d = digits;
  }
  const factor = Math.pow(10, d);
  let v = Math.round(value * factor) / factor;
  let sign = "";
  if (v < 0) {
    sign = "-";
    v = -v;
  }
  const parts = v.toFixed(d).split(".");
  let int = parts[0];
  let frac = "";
  if (parts.length > 1) {
    frac = parts[1].replace(/0+$/, "");
  }
  if (int.length >= 5) {
    int = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
  }
  let text = int;
  if (frac !== "") {
    text = int + "{,}" + frac;
  }
  return sign + text;
}

// a·10ⁿ als TeX. Mantisse 1 wird weggelassen: 10^{n}
export function sci(mantissa, exponent) {
  if (exponent === 0) {
    return num(mantissa);
  }
  if (mantissa === 1) {
    return "10^{" + exponent + "}";
  }
  return num(mantissa) + R` \cdot 10^{` + exponent + "}";
}

// Einheit als TeX (aufrecht, mit schmalem Abstand davor)
export function unitTex(unit) {
  if (!unit) {
    return "";
  }
  if (unit === "°C") {
    return R`\,{}^{\circ}\mathrm{C}`;
  }
  if (unit === "%") {
    return R`\,\%`;
  }
  // Zähl-Wörter wie "Schläge" oder "Atome"
  if (/^[A-Za-zÄÖÜäöüß]{5,}$/.test(unit)) {
    return R`\ \text{` + unit + "}";
  }
  let t = unit;
  t = t.replace(/·/g, R`\cdot `);
  t = t.replace(/²/g, "^2");
  t = t.replace(/³/g, "^3");
  t = t.replace(/⁴/g, "^4");
  t = t.replace(/µ/g, R`\mu `);
  t = t.replace(/Ω/g, R`\Omega `);
  return R`\,\mathrm{` + t + "}";
}

// Größe = Zahl + Einheit
export function q(value, unit, digits) {
  return num(value, digits) + unitTex(unit);
}

export function qs(mantissa, exponent, unit) {
  return sci(mantissa, exponent) + unitTex(unit);
}

// Exponenten-Summe/Differenz lesbar: 8+(-3) wird zu 8-3
export function expSum(m, n) {
  if (n < 0) {
    return m + "-" + (-n);
  }
  return m + "+" + n;
}

export function expDiff(m, n) {
  if (n < 0) {
    return m + "+" + (-n);
  }
  return m + "-" + n;
}

// Zerlegt einen Wert in Mantisse (3 Nachkommastellen) und Exponent
export function splitSci(value) {
  const abs = Math.abs(value);
  let exponent = Math.floor(Math.log10(abs));
  let mantissa = Math.round((value / Math.pow(10, exponent)) * 1000) / 1000;
  if (Math.abs(mantissa) >= 10) {
    mantissa = mantissa / 10;
    exponent += 1;
  }
  return { mantissa: mantissa, exponent: exponent };
}

function useSci(value) {
  const abs = Math.abs(value);
  return value !== 0 && (abs >= 1e5 || abs < 1e-3);
}

function isClose(a, b) {
  return Math.abs(a - b) <= Math.abs(b) * 1e-9;
}

// Angezeigter Wert im Normalbereich: exakt, wenn er höchstens 4 Nachkommastellen hat,
// sonst auf 4 signifikante Stellen gerundet
function shownPlain(value) {
  const r4 = Math.round(value * 10000) / 10000;
  if (isClose(r4, value)) {
    return r4;
  }
  return Number(value.toPrecision(4));
}

// Ergebnis als TeX – wissenschaftliche Schreibweise bei sehr großen/kleinen Werten
export function resultTex(value) {
  if (useSci(value)) {
    const s = splitSci(value);
    return sci(s.mantissa, s.exponent);
  }
  return num(shownPlain(value), 10);
}

// "=" wenn die Anzeige exakt ist, sonst "≈"
export function relation(value) {
  let shown = shownPlain(value);
  if (useSci(value)) {
    const s = splitSci(value);
    shown = s.mantissa * Math.pow(10, s.exponent);
  }
  if (value === 0 || isClose(shown, value)) {
    return "=";
  }
  return R`\approx`;
}

// Letzte Zeile einer Rechnung: "= 42\,\mathrm{N}" bzw. "\approx …"
export function resultLine(value, unit) {
  return relation(value) + " " + resultTex(value) + unitTex(unit);
}

// Mehrzeilige, am Gleichheitszeichen ausgerichtete Rechnung
export function aligned(lines) {
  return R`\begin{aligned}` + lines.join(R` \\ `) + R`\end{aligned}`;
}
