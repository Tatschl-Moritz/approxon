import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Zap, CalendarDays, Trophy, Gauge, Scale, Accessibility as A11yIcon } from "lucide-react";
import Page from "../components/Page.jsx";
import Reveal from "../components/Reveal.jsx";
import Logo from "../components/Logo.jsx";
import { company } from "../data/company.js";
import TeX from "../components/TeX.jsx";

const FEATURES = [
  { icon: Gauge, title: "Abschätzen wie Fermi", text: "Wie lange braucht Licht von der Sonne? Bei Approxon zählt die richtige Größenordnung – genau wie in der Prüfung." },
  { icon: Zap, title: "Blitzrunde", text: "60 Sekunden, so viele Aufgaben wie möglich. Der Server prüft jede Antwort – Schummeln bringt nichts." },
  { icon: CalendarDays, title: "Tageschallenge", text: "Jeden Tag dieselben 10 Aufgaben für alle. Vergleiche dich fair mit deiner Lerngruppe." },
  { icon: Trophy, title: "Faires Ranking", text: "Ranking-Modi nutzen nur Gratis-Inhalte. Mit Geld kannst du dir keinen Platz kaufen." },
  { icon: Scale, title: "Kein Abo", text: "Alles Wichtige ist gratis. Pro kostet einmalig – kein Abo, keine Werbung." },
  { icon: A11yIcon, title: "Barrierearm", text: "Volle Tastatursteuerung, Screenreader-Texte für jede Formel und ein Modus ohne Zeitdruck." }
];

const EXAMPLES = [
  { q: String.raw`(3 \cdot 10^{8}) \cdot (2 \cdot 10^{-3})`, a: String.raw`6 \cdot 10^{5}`, s: "3 mal 10 hoch 8, mal 2 mal 10 hoch minus 3: Ergebnis 6 mal 10 hoch 5" },
  { q: String.raw`72\,\mathrm{km/h} = \dfrac{72}{3{,}6}\,\mathrm{m/s}`, a: String.raw`20\,\mathrm{m/s}`, s: "72 Kilometer pro Stunde sind 72 durch 3,6, also 20 Meter pro Sekunde" },
  { q: String.raw`\tfrac{1}{2}\, m v^2 = \tfrac{1}{2} \cdot 4\,\mathrm{kg} \cdot (5\,\mathrm{m/s})^2`, a: String.raw`50\,\mathrm{J}`, s: "Kinetische Energie ein halb m v Quadrat mit 4 Kilogramm und 5 Meter pro Sekunde: 50 Joule" },
  { q: String.raw`365 \cdot 24 \cdot 3600\,\mathrm{s}`, a: String.raw`\approx 3 \cdot 10^{7}\,\mathrm{s}`, s: "Sekunden pro Jahr: ungefähr 3 mal 10 hoch 7" }
];

function HeroMeta() {
  return (
    <div className="hero-meta">
      <span className="eyebrow">Lernspiel – {company.founded} / v1.0</span>
      <p className="hero-meta-right">
        <strong>{company.city}, {company.country}</strong>
        {company.name} · Ein-Personen-Firma
      </p>
    </div>
  );
}

function line(text, delay, className) {
  let cls = "line";
  if (className) {
    cls = "line " + className;
  }
  return (
    <motion.span
      className={cls}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: delay }}
    >
      {text}
    </motion.span>
  );
}

export default function Home() {
  return (
    <Page
      title="Kopfrechnen für Physik & Technik"
      before={<HeroMeta />}
      headingClassName="hero-title"
      heading={<>{line("Physik", 0)}{line("im Kopf", 0.08)}{line("≈ approxon", 0.16, "accent")}</>}
    >
      <div className="hero-bottom">
        <div>
          <p className="hero-sub">Kopfrechnen & Abschätzen für Physik und Technik</p>
          <p className="muted">Ungefähr richtig ist oft genau richtig.</p>
        </div>
        <div className="btn-row">
          <Link to="/spielen" className="btn btn-primary">Gratis spielen <ArrowRight aria-hidden="true" /></Link>
          <Link to="/shop" className="btn btn-secondary">Approxon Pro</Link>
        </div>
      </div>

      <p className="section-label" aria-hidden="true">01 — Was du trainierst</p>
      <div className="grid" style={{ alignItems: "center" }}>
        <div>
          <h2 style={{ marginTop: 0 }}>Was Taschenrechner nicht können</h2>
          <p className="lead">
            Approxon trainiert Größenordnungen, Zehnerpotenzen, Einheiten und Formeln im Kopf. Für Physik-,
            Technik- und Informatik-Studierende sowie HTL- und Maturaklassen.
          </p>
        </div>
        <div className="formula-card" role="group" aria-label="Beispielaufgaben">
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "1rem" }}>
            <Logo animate className="hero-logo" />
            <span className="muted">Beispielaufgaben</span>
          </div>
          <dl style={{ margin: 0 }}>
            {EXAMPLES.map(function (ex) {
              return (
                <div
                  key={ex.q}
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem 1rem", padding: "0.7rem 0", borderBottom: "1px solid var(--border)" }}
                >
                  <dt><TeX tex={ex.q} spoken={ex.s} /></dt>
                  <dd style={{ margin: 0, color: "var(--accent)", whiteSpace: "nowrap" }}><TeX tex={ex.a} spoken="" /></dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>

      <p className="section-label" aria-hidden="true">02 — Warum Approxon</p>
      <h2 className="visually-hidden">Warum Approxon?</h2>
      <div className="grid feature-grid">
        {FEATURES.map(function (f, i) {
          const Icon = f.icon;
          return (
            <Reveal key={f.title} delay={i * 0.05} className="card">
              <Icon aria-hidden="true" color="var(--accent)" />
              <h3 style={{ marginTop: "0.6rem" }}>{f.title}</h3>
              <p className="muted" style={{ margin: 0 }}>{f.text}</p>
            </Reveal>
          );
        })}
      </div>

      <p className="section-label" aria-hidden="true">03 — Preise</p>
      <Reveal>
        <h2 style={{ marginTop: 0 }}>Gratis vs. Pro</h2>
        <div className="grid">
          <div className="card">
            <h3>Approxon (gratis)</h3>
            <ul>
              <li>Alle Grundthemen – vom Kopfrechnen bis zur Experimentalphysik, auf vier Niveaus</li>
              <li>Training, Blitzrunde und Tageschallenge</li>
              <li>Teilnahme am Ranking</li>
            </ul>
          </div>
          <div className="card">
            <h3>Approxon Pro <span className="pill pill-pro">einmalig {company.proPrice} €</span></h3>
            <ul>
              <li>Zusatzthemen: Elektrodynamik, Thermodynamik, Quantenphysik</li>
              <li>Neue Pro-Themen ohne Aufpreis, sobald sie erscheinen</li>
              <li>Unterstützt die Weiterentwicklung – ohne Werbung, ohne Abo</li>
            </ul>
            <p className="muted">Pro-Themen zählen bewusst nicht im Ranking – kein Pay-to-Win.</p>
          </div>
        </div>
      </Reveal>
    </Page>
  );
}
