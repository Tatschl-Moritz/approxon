// Hilfsfunktionen für die Darstellung von Zahlen und Aufgaben.
// Jede Aufgabe hat einen sichtbaren Text (prompt) und einen
// gesprochenen Text (spoken) für Screenreader.

const SUPERSCRIPT = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻"
};

export function sup(exponent) {
  const text = String(exponent);
  let result = "";
  for (const char of text) {
    result += SUPERSCRIPT[char];
  }
  return result;
}

// Zahl im deutschen Format (Komma als Dezimaltrennzeichen)
export function de(value, maxDigits) {
  let digits = 4;
  if (maxDigits !== undefined) {
    digits = maxDigits;
  }
  return value.toLocaleString("de-AT", { maximumFractionDigits: digits });
}

// a·10ⁿ
export function sci(mantissa, exponent) {
  return de(mantissa) + "·10" + sup(exponent);
}

export function sciSpoken(mantissa, exponent) {
  return de(mantissa) + " mal 10 hoch " + spokenNumber(exponent);
}

function spokenNumber(value) {
  if (value < 0) {
    return "minus " + Math.abs(value);
  }
  return String(value);
}

// Ergebnis als Text für Screenreader, z. B. "6 mal 10 hoch 5"
export function spokenResult(value) {
  if (value === 0) {
    return "0";
  }
  const abs = Math.abs(value);
  if (abs >= 1e5 || abs < 1e-3) {
    let exponent = Math.floor(Math.log10(abs));
    let mantissa = Math.round((value / Math.pow(10, exponent)) * 1000) / 1000;
    if (Math.abs(mantissa) >= 10) {
      mantissa = mantissa / 10;
      exponent += 1;
    }
    return sciSpoken(mantissa, exponent);
  }
  return de(Math.round(value * 10000) / 10000);
}

// Ergebnis lesbar machen, egal wie groß oder klein
export function formatResult(value) {
  if (value === 0) {
    return "0";
  }
  const abs = Math.abs(value);
  if (abs >= 1e5 || abs < 1e-3) {
    const exponent = Math.floor(Math.log10(abs));
    const mantissa = Math.round((value / Math.pow(10, exponent)) * 1000) / 1000;
    return sci(mantissa, exponent);
  }
  return de(Math.round(value * 10000) / 10000);
}
