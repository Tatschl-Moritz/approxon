// Einwilligungs-Verwaltung + GEMOCKTE Webanalyse.
// Es werden KEINE Daten an Dritte übertragen. Die Analyse-Aufrufe
// landen nur in der Browser-Konsole, um den Ablauf zu demonstrieren.
import { load, save, remove } from "./storage.js";

const listeners = new Set();

export function getConsent() {
  return load("consent", null);
}

export function setConsent(analytics) {
  const value = { necessary: true, analytics: analytics, date: new Date().toISOString(), version: 1 };
  save("consent", value);
  listeners.forEach(function (fn) {
    fn(value);
  });
}

export function resetConsent() {
  remove("consent");
  listeners.forEach(function (fn) {
    fn(null);
  });
}

export function onConsentChange(fn) {
  listeners.add(fn);
  return function () {
    listeners.delete(fn);
  };
}

export function trackPageview(path) {
  const consent = getConsent();
  if (consent === null) {
    return;
  }
  if (consent.analytics !== true) {
    return;
  }
  // Mock: in echt würde hier ein selbst gehostetes Matomo (IP anonymisiert) aufgerufen
  console.info("[Approxon Analyse – Demo] Seitenaufruf:", path);
}
