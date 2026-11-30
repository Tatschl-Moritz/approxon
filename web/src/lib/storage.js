// Lokale Speicherung (localStorage) – nur technisch notwendige Werte
// bzw. Werte, die nach Einwilligung gesetzt werden. Siehe Datenschutzerklärung.

const PREFIX = "approxon:";

export function load(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) {
      return fallback;
    }
    return JSON.parse(raw);
  } catch (err) {
    return fallback;
  }
}

export function save(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch (err) {
    // z. B. privater Modus – App funktioniert trotzdem
  }
}

export function remove(key) {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch (err) {
    // ignorieren
  }
}

export function isPro() {
  const license = load("license", null);
  if (license === null) {
    return false;
  }
  return true;
}
