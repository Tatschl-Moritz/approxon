// Hell-/Dunkelmodus. Standard: Systemeinstellung (prefers-color-scheme).
// Eine manuelle Wahl wird lokal gespeichert (technisch notwendig, siehe Datenschutz).
import { load, save } from "./storage.js";

export function systemTheme() {
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    return "light";
  }
  return "dark";
}

export function currentTheme() {
  const stored = load("theme", null);
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  return systemTheme();
}

export function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function setTheme(theme) {
  save("theme", theme);
  applyTheme(theme);
}
