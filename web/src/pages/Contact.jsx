import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import Page from "../components/Page.jsx";
import { company } from "../data/company.js";

const TOPICS = [
  { id: "", label: "Bitte wählen" },
  { id: "support", label: "Hilfe zum Spiel oder zu Approxon Pro" },
  { id: "license", label: "Mehrplatzlizenz für Schule, Hochschule oder Firma" },
  { id: "privacy", label: "Datenschutz-Anfrage" },
  { id: "a11y", label: "Barriere melden" },
  { id: "other", label: "Sonstiges" }
];

const EMPTY = { name: "", email: "", topic: "", message: "" };
const FIELD_ORDER = ["name", "email", "topic", "message"];

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) {
    errors.name = "Bitte gib deinen Namen ein.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Bitte gib eine gültige E-Mail-Adresse ein, z. B. name@beispiel.at.";
  }
  if (form.topic === "") {
    errors.topic = "Bitte wähle ein Thema.";
  }
  if (form.message.trim().length < 10) {
    errors.message = "Bitte schreib uns mindestens 10 Zeichen.";
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const summaryRef = useRef(null);
  const successRef = useRef(null);
  const ids = { name: useId(), email: useId(), topic: useId(), message: useId() };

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
    // Simuliert: Die Nachricht wird NICHT übertragen und nicht gespeichert.
    setForm(EMPTY);
    setSent(true);
    setTimeout(function () {
      if (successRef.current !== null) {
        successRef.current.focus();
      }
    }, 0);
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

  function invalid(field) {
    if (errors[field]) {
      return "true";
    }
    return "false";
  }

  function fieldError(field) {
    if (errors[field]) {
      return <p className="error-text" id={ids[field] + "-err"}>{errors[field]}</p>;
    }
    return null;
  }

  let summary = null;
  const keys = FIELD_ORDER.filter(function (f) { return errors[f]; });
  if (keys.length > 0) {
    summary = (
      <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="contact-err-title">
        <h3 id="contact-err-title" style={{ marginTop: 0 }}>Bitte prüfe {keys.length} Angabe(n):</h3>
        <ul>
          {keys.map(function (k) {
            return <li key={k}><a href={"#" + ids[k]}>{errors[k]}</a></li>;
          })}
        </ul>
      </div>
    );
  }

  let formArea = null;
  if (sent) {
    formArea = (
      <div className="success-box" ref={successRef} tabIndex={-1} role="status">
        <h3 style={{ marginTop: 0 }}>Danke für deine Nachricht!</h3>
        <p>
          Demo: Die Nachricht wurde nicht versendet und nicht gespeichert. In echt würden wir dir
          innerhalb von 2 Werktagen antworten.
        </p>
        <button type="button" className="btn btn-secondary" onClick={function () { setSent(false); }}>
          Neue Nachricht schreiben
        </button>
      </div>
    );
  } else {
    formArea = (
      <form onSubmit={submit} noValidate>
        {summary}
        <p className="hint">Alle Felder sind Pflichtfelder.</p>
        <div className="field">
          <label htmlFor={ids.name}>Vor- und Nachname</label>
          <input id={ids.name} type="text" autoComplete="name" value={form.name}
            aria-invalid={invalid("name")} aria-describedby={describedBy("name")}
            onChange={function (e) { update("name", e.target.value); }} />
          {fieldError("name")}
        </div>
        <div className="field">
          <label htmlFor={ids.email}>E-Mail-Adresse (für unsere Antwort)</label>
          <input id={ids.email} type="email" autoComplete="email" value={form.email}
            aria-invalid={invalid("email")} aria-describedby={describedBy("email")}
            onChange={function (e) { update("email", e.target.value); }} />
          {fieldError("email")}
        </div>
        <div className="field">
          <label htmlFor={ids.topic}>Worum geht es?</label>
          <select id={ids.topic} value={form.topic}
            aria-invalid={invalid("topic")} aria-describedby={describedBy("topic")}
            onChange={function (e) { update("topic", e.target.value); }}>
            {TOPICS.map(function (t) {
              return <option key={t.id} value={t.id}>{t.label}</option>;
            })}
          </select>
          {fieldError("topic")}
        </div>
        <div className="field">
          <label htmlFor={ids.message}>Deine Nachricht</label>
          <textarea id={ids.message} value={form.message}
            aria-invalid={invalid("message")} aria-describedby={describedBy("message")}
            onChange={function (e) { update("message", e.target.value); }} />
          {fieldError("message")}
        </div>
        {/* TODO (gemeinsam): Datenschutzhinweis am Formular final formulieren */}
        <p className="hint" id="contact-privacy">
          Wir verwenden deine Angaben nur, um deine Anfrage zu beantworten. Details findest du in der{" "}
          <Link to="/datenschutz">Datenschutzerklärung</Link>.
        </p>
        <button type="submit" className="btn btn-primary">Nachricht senden</button>
      </form>
    );
  }

  return (
    <Page
      title="Kontakt"
      eyebrow="Kontakt"
      lead="Fragen zu Approxon, zu deiner Pro-Lizenz oder eine Barriere gefunden? Schreib uns."
    >
      <div className="contact-layout">
        <section className="card" aria-labelledby="contact-direct">
          <h2 id="contact-direct" style={{ marginTop: 0, fontSize: "1.3rem" }}>Direkt erreichen</h2>
          <address>
            <p style={{ display: "flex", gap: "0.6rem" }}>
              <MapPin aria-hidden="true" size={20} style={{ flex: "none", marginTop: "0.25rem" }} />
              <span>
                {company.name}<br />
                {company.street}<br />
                {company.zip} {company.city}, {company.country}
              </span>
            </p>
            <p style={{ display: "flex", gap: "0.6rem" }}>
              <Mail aria-hidden="true" size={20} style={{ flex: "none", marginTop: "0.25rem" }} />
              <span>E-Mail: <a href={"mailto:" + company.email}>{company.email}</a></span>
            </p>
            <p style={{ display: "flex", gap: "0.6rem" }}>
              <Phone aria-hidden="true" size={20} style={{ flex: "none", marginTop: "0.25rem" }} />
              <span>Telefon: <a href={"tel:" + company.phoneHref}>{company.phone}</a> (Mo–Fr, 9–16 Uhr)</span>
            </p>
          </address>
          <h3>Spezielle Anliegen</h3>
          <dl className="facts">
            <dt>Support & Pro</dt>
            <dd><a href={"mailto:" + company.supportEmail}>{company.supportEmail}</a></dd>
            <dt>Datenschutz</dt>
            <dd><a href={"mailto:" + company.privacyEmail}>{company.privacyEmail}</a></dd>
            <dt>Barrierefreiheit</dt>
            <dd><a href={"mailto:" + company.accessibilityEmail}>{company.accessibilityEmail}</a></dd>
            <dt>Beschwerden</dt>
            <dd><a href={"mailto:" + company.complaintsEmail}>{company.complaintsEmail}</a></dd>
          </dl>
          <p className="hint" style={{ marginTop: "1rem" }}>
            Alle Unternehmensangaben findest du im <Link to="/impressum">Impressum</Link>.
          </p>
        </section>

        <section className="card" aria-labelledby="contact-form">
          <h2 id="contact-form" style={{ marginTop: 0, fontSize: "1.3rem" }}>Kontaktformular</h2>
          <p className="hint">Demo: Das Formular ist simuliert. Es wird nichts übertragen oder gespeichert.</p>
          {formArea}
        </section>
      </div>
    </Page>
  );
}
