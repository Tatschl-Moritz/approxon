import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, ShoppingCart } from "lucide-react";
import Page from "../components/Page.jsx";
import { load, save, remove } from "../lib/storage.js";
import { company } from "../data/company.js";

const PRICE = 9.99;
const VAT = 0.2;

function euro(value) {
  return value.toLocaleString("de-AT", { style: "currency", currency: "EUR" });
}

function makeLicenseKey() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const parts = [];
  for (let p = 0; p < 4; p++) {
    let part = "";
    for (let i = 0; i < 4; i++) {
      part += chars[Math.floor(Math.random() * chars.length)];
    }
    parts.push(part);
  }
  return "APX-" + parts.join("-");
}

const EMPTY = { name: "", email: "", country: "AT", payment: "", terms: false, waiver: false };

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) {
    errors.name = "Bitte gib deinen Namen ein.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Bitte gib eine gültige E-Mail-Adresse ein, z. B. name@beispiel.at.";
  }
  if (form.payment === "") {
    errors.payment = "Bitte wähle eine Zahlungsart.";
  }
  if (!form.terms) {
    errors.terms = "Bitte akzeptiere die Lizenz- und Geschäftsbedingungen.";
  }
  if (!form.waiver) {
    errors.waiver = "Für die sofortige Freischaltung brauchen wir deine Zustimmung.";
  }
  return errors;
}

const FIELD_ORDER = ["name", "email", "payment", "terms", "waiver"];

export default function Shop() {
  const [step, setStep] = useState("product");
  const [license, setLicense] = useState(load("license", null));
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const summaryRef = useRef(null);
  const stepHeadingRef = useRef(null);
  const ids = {
    name: useId(), email: useId(), country: useId(), payment: useId(), terms: useId(), waiver: useId()
  };

  useEffect(function () {
    if (step !== "product" && stepHeadingRef.current !== null) {
      stepHeadingRef.current.focus();
    }
  }, [step]);

  function update(field, value) {
    const next = Object.assign({}, form);
    next[field] = value;
    setForm(next);
  }

  function submit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setTimeout(function () {
        if (summaryRef.current !== null) {
          summaryRef.current.focus();
        }
      }, 0);
      return;
    }
    // Simulierter Kauf: es werden keine Daten übertragen.
    const newLicense = { key: makeLicenseKey(), date: new Date().toISOString() };
    save("license", newLicense);
    setLicense(newLicense);
    setForm(EMPTY);
    setStep("done");
  }

  function fieldError(field) {
    if (errors[field]) {
      return <p className="error-text" id={ids[field] + "-err"}>{errors[field]}</p>;
    }
    return null;
  }

  function invalid(field) {
    if (errors[field]) {
      return "true";
    }
    return "false";
  }

  function describedBy(field, extra) {
    const list = [];
    if (extra) {
      list.push(extra);
    }
    if (errors[field]) {
      list.push(ids[field] + "-err");
    }
    if (list.length === 0) {
      return undefined;
    }
    return list.join(" ");
  }

  const net = PRICE / (1 + VAT);
  const vat = PRICE - net;

  // ---------- Produkt ----------
  let content = null;
  if (step === "product") {
    let action = (
      <button type="button" className="btn btn-primary" onClick={function () { setStep("cart"); }}>
        <ShoppingCart aria-hidden="true" /> In den Warenkorb
      </button>
    );
    if (license !== null) {
      action = (
        <div className="success-box">
          <p style={{ margin: 0 }}>
            Pro ist auf diesem Gerät aktiv. Lizenzschlüssel: <code>{license.key}</code>
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ marginTop: "0.8rem" }}
            onClick={function () { remove("license"); setLicense(null); }}
          >
            Demo zurücksetzen (Pro deaktivieren)
          </button>
        </div>
      );
    }
    content = (
      <div className="grid">
        <section className="card" aria-labelledby="p-free">
          <h2 id="p-free" style={{ marginTop: 0 }}>Approxon</h2>
          <p style={{ fontSize: "2rem", fontFamily: "var(--font-display)", margin: "0 0 0.5rem" }}>0 €</p>
          <ul>
            <li>Alle Grundthemen auf vier Niveaus</li>
            <li>Training, Blitzrunde, Tageschallenge</li>
            <li>Ranking</li>
          </ul>
          <Link to="/spielen" className="btn btn-secondary">Gratis spielen</Link>
        </section>
        <section className="card" aria-labelledby="p-pro" style={{ borderColor: "var(--text)" }}>
          <h2 id="p-pro" style={{ marginTop: 0 }}>Approxon Pro</h2>
          <p style={{ fontSize: "2rem", fontFamily: "var(--font-display)", margin: "0 0 0.25rem" }}>{euro(PRICE)}</p>
          <p className="hint">Einmalzahlung, inkl. 20 % USt. Kein Abo.</p>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {["Alles aus der Gratis-Version", "Elektrodynamik, Thermodynamik, Quantenphysik", "Neue Pro-Themen ohne Aufpreis", "Lizenz für eine Person, unbefristet"].map(function (t) {
              return (
                <li key={t} style={{ display: "flex", gap: "0.5rem" }}>
                  <Check aria-hidden="true" color="var(--accent)" size={20} style={{ flex: "none", marginTop: "0.25rem" }} />
                  {t}
                </li>
              );
            })}
          </ul>
          {action}
        </section>
      </div>
    );
  }

  // ---------- Warenkorb ----------
  if (step === "cart") {
    content = (
      <section className="card" style={{ maxWidth: "640px" }}>
        <h2 ref={stepHeadingRef} tabIndex={-1} style={{ marginTop: 0 }}>Warenkorb</h2>
        <div className="table-wrap">
          <table>
            <caption className="visually-hidden">Warenkorb-Übersicht</caption>
            <thead>
              <tr><th scope="col">Produkt</th><th scope="col">Menge</th><th scope="col">Preis</th></tr>
            </thead>
            <tbody>
              <tr><td>Approxon Pro – Einzellizenz (digitale Inhalte)</td><td>1</td><td>{euro(PRICE)}</td></tr>
            </tbody>
            <tfoot>
              <tr><td colSpan="2">davon Nettobetrag</td><td>{euro(net)}</td></tr>
              <tr><td colSpan="2">davon 20 % USt</td><td>{euro(vat)}</td></tr>
              <tr><th scope="row" colSpan="2">Gesamt</th><th>{euro(PRICE)}</th></tr>
            </tfoot>
          </table>
        </div>
        <p className="hint">Digitaler Inhalt, keine Versandkosten. Freischaltung sofort nach Kauf.</p>
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={function () { setStep("checkout"); }}>Zur Kasse</button>
          <button type="button" className="btn btn-secondary" onClick={function () { setStep("product"); }}>Weiter einkaufen</button>
        </div>
      </section>
    );
  }

  // ---------- Kasse ----------
  if (step === "checkout") {
    let summary = null;
    const keys = FIELD_ORDER.filter(function (f) { return errors[f]; });
    if (keys.length > 0) {
      summary = (
        <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="err-title">
          <h3 id="err-title" style={{ marginTop: 0 }}>Bitte prüfe {keys.length} Angabe(n):</h3>
          <ul>
            {keys.map(function (k) {
              return <li key={k}><a href={"#" + ids[k]}>{errors[k]}</a></li>;
            })}
          </ul>
        </div>
      );
    }
    content = (
      <section className="card" style={{ maxWidth: "680px" }}>
        <h2 ref={stepHeadingRef} tabIndex={-1} style={{ marginTop: 0 }}>Kasse</h2>
        <p className="hint">
          Demo: Es findet keine echte Zahlung statt und deine Eingaben verlassen deinen Browser nicht.
          Bitte gib keine echten Zahlungsdaten ein – das Formular fragt auch keine ab.
        </p>
        {summary}
        <form onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor={ids.name}>Vor- und Nachname</label>
            <input id={ids.name} type="text" autoComplete="name" value={form.name}
              aria-invalid={invalid("name")} aria-describedby={describedBy("name")}
              onChange={function (e) { update("name", e.target.value); }} />
            {fieldError("name")}
          </div>
          <div className="field">
            <label htmlFor={ids.email}>E-Mail-Adresse (für Rechnung und Lizenzschlüssel)</label>
            <input id={ids.email} type="email" autoComplete="email" value={form.email}
              aria-invalid={invalid("email")} aria-describedby={describedBy("email")}
              onChange={function (e) { update("email", e.target.value); }} />
            {fieldError("email")}
          </div>
          <div className="field">
            <label htmlFor={ids.country}>Land</label>
            <select id={ids.country} autoComplete="country" value={form.country}
              onChange={function (e) { update("country", e.target.value); }}>
              <option value="AT">Österreich</option>
              <option value="DE">Deutschland</option>
              <option value="CH">Schweiz</option>
              <option value="IT">Italien</option>
              <option value="OTHER">anderes EU-Land</option>
            </select>
          </div>
          <fieldset aria-describedby={describedBy("payment")} id={ids.payment} tabIndex={-1}>
            <legend>Zahlungsart (simuliert)</legend>
            {[["card", "Kredit- oder Debitkarte"], ["transfer", "Online-Überweisung"], ["invoice", "Rechnung"]].map(function (p) {
              return (
                <div className="checkbox" key={p[0]} style={{ marginBottom: "0.5rem" }}>
                  <input type="radio" name="payment" id={ids.payment + p[0]} value={p[0]}
                    checked={form.payment === p[0]}
                    onChange={function () { update("payment", p[0]); }} />
                  <label htmlFor={ids.payment + p[0]}>{p[1]}</label>
                </div>
              );
            })}
            {fieldError("payment")}
          </fieldset>
          <div className="field">
            <div className="checkbox">
              <input type="checkbox" id={ids.terms} checked={form.terms}
                aria-invalid={invalid("terms")} aria-describedby={describedBy("terms")}
                onChange={function (e) { update("terms", e.target.checked); }} />
              <label htmlFor={ids.terms}>
                Ich akzeptiere die <Link to="/lizenz">Lizenz- und Geschäftsbedingungen</Link> und habe
                die <Link to="/datenschutz">Datenschutzerklärung</Link> gelesen.
              </label>
            </div>
            {fieldError("terms")}
          </div>
          <div className="field">
            <div className="checkbox">
              <input type="checkbox" id={ids.waiver} checked={form.waiver}
                aria-invalid={invalid("waiver")} aria-describedby={describedBy("waiver")}
                onChange={function (e) { update("waiver", e.target.checked); }} />
              <label htmlFor={ids.waiver}>
                Ich stimme ausdrücklich zu, dass Approxon Pro vor Ablauf der Rücktrittsfrist sofort freigeschaltet wird.
                Mir ist bekannt, dass ich dadurch mein Rücktrittsrecht verliere (§ 18 Abs. 1 Z 11 FAGG).
              </label>
            </div>
            {fieldError("waiver")}
          </div>
          <p>
            Gesamtbetrag: <strong>{euro(PRICE)}</strong> inkl. 20 % USt.
            Vertragspartner: {company.name}.
          </p>
          <div className="btn-row">
            <button type="submit" className="btn btn-primary">Zahlungspflichtig bestellen</button>
            <button type="button" className="btn btn-secondary" onClick={function () { setStep("cart"); }}>Zurück zum Warenkorb</button>
          </div>
        </form>
      </section>
    );
  }

  // ---------- Danke ----------
  if (step === "done") {
    let key = "";
    if (license !== null) {
      key = license.key;
    }
    content = (
      <section className="success-box" style={{ maxWidth: "640px" }}>
        <h2 ref={stepHeadingRef} tabIndex={-1} style={{ marginTop: 0 }}>Danke! Approxon Pro ist aktiv.</h2>
        <p>Dein Lizenzschlüssel (Demo): <code>{key}</code></p>
        <p className="muted">
          In echt würdest du jetzt eine Bestätigung mit Rechnung per E-Mail erhalten (§ 7 FAGG).
          In dieser Demo wird nichts versendet.
        </p>
        <div className="btn-row">
          <Link to="/spielen" className="btn btn-primary">Pro-Themen trainieren</Link>
          <button type="button" className="btn btn-secondary" onClick={function () { setStep("product"); }}>Zurück zum Shop</button>
        </div>
      </section>
    );
  }

  return (
    <Page
      title="Shop"
      eyebrow="Approxon Pro"
      lead="Einmal zahlen, für immer behalten. Kein Abo, kein Pay-to-Win: Pro erweitert das Training, nicht dein Ranking."
    >
      {content}
    </Page>
  );
}
