// Barrierefreiheits- und Layout-Check mit axe-core in Chrome (headless).
// Prüft jede Seite (nur ein Farbmodus, dunkel), Desktop (1440 px) und Handy (375 px):
// zusätzlich 320 px (entspricht 400 % Zoom, WCAG 1.4.10).
// WCAG 2.0/2.1/2.2 A+AA + Best Practices, und ob die Seite seitlich überläuft (Reflow).
//
// Vorbereitung (einmalig):   cd tools/qa && npm install
// Website starten:           cd web && npm run build && npx vite preview --port 4173
// Aufruf (Git Bash):         MSYS_NO_PATHCONV=1 node tools/qa/a11y.mjs [Seiten...]
//   z. B.                    MSYS_NO_PATHCONV=1 node tools/qa/a11y.mjs / /lernen /impressum
// Umgebungsvariablen:        BASE_URL (Standard http://localhost:4173), CHROME (Pfad zu Chrome),
//                            SHOTS (Ordner für Screenshots, optional)
import puppeteer from "puppeteer-core";
import { readFileSync, mkdirSync } from "node:fs";

const axeSrc = readFileSync(new URL("./node_modules/axe-core/axe.min.js", import.meta.url), "utf8");
const BASE = process.env.BASE_URL || "http://localhost:4173";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SHOTS = process.env.SHOTS || "";
let paths = process.argv.slice(2);
if (paths.length === 0) {
  paths = ["/", "/spielen", "/lernen", "/ranking", "/shop", "/about", "/lizenz", "/kontakt",
    "/datenschutz", "/impressum", "/barrierefreiheit", "/medien", "/gibtsnicht"];
}
if (SHOTS) {
  mkdirSync(SHOTS, { recursive: true });
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
let problems = 0;
for (const p of paths) {
  for (const vp of [{ w: 1440, h: 1000, n: "desktop" }, { w: 375, h: 800, n: "handy" }, { w: 320, h: 640, n: "320px" }]) {
    const page = await browser.newPage();
    await page.setViewport({ width: vp.w, height: vp.h });
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.evaluateOnNewDocument(function () {
      localStorage.setItem("approxon:consent", JSON.stringify({ necessary: true, analytics: false, date: "x", version: 1 }));
    });
    await page.goto(BASE + p, { waitUntil: "networkidle0" });
    // Warten bis Schriften (inkl. KaTeX) fertig geladen sind, nicht nur eine geschätzte Zeit:
    // Formeln werden breiter, sobald die echte Schrift statt des Fallbacks einrastet, und erst
    // danach entscheidet TeX.jsx endgültig, ob eine Formel scrollbar (und damit fokussierbar) ist.
    await page.evaluate(function () {
      return document.fonts.ready;
    });
    await new Promise(function (r) { setTimeout(r, 300); });
    const overflow = await page.evaluate(function () {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });
    await page.addScriptTag({ content: axeSrc });
    const violations = await page.evaluate(async function () {
      const r = await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] });
      return r.violations.map(function (v) {
        return v.id + " (" + v.nodes.length + "×): " + v.nodes[0].target.join(" ");
      });
    });
    if (SHOTS) {
      const slug = (p === "/" ? "home" : p.slice(1).replace(/\//g, "-")) + "-" + vp.n;
      await page.screenshot({ path: SHOTS + "/" + slug + ".png", fullPage: vp.n === "handy" });
    }
    const ok = violations.length === 0 && overflow <= 0;
    if (!ok) {
      problems++;
    }
    console.log((ok ? "OK    " : "FEHLER") + " " + p + " [" + vp.n + "]" +
      (overflow > 0 ? " | läuft " + overflow + " px seitlich über" : "") +
      (violations.length ? " | " + violations.join(" | ") : ""));
    await page.close();
  }
}
await browser.close();
console.log(problems === 0 ? "Alles bestanden." : problems + " Prüfungen mit Problemen.");
process.exitCode = problems > 0 ? 1 : 0;
