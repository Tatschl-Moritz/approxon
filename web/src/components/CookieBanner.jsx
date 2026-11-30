import { useEffect, useState, useId } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { getConsent, setConsent, onConsentChange } from "../lib/consent.js";

// Cookie-/Speicher-Banner nach § 165 Abs. 3 TKG 2021 und DSGVO.
// "Ablehnen" ist gleich prominent wie "Akzeptieren".
export default function CookieBanner() {
  const [consent, setConsentState] = useState(getConsent());
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const titleId = useId();
  const descId = useId();

  useEffect(function () {
    return onConsentChange(function (value) {
      setConsentState(value);
      if (value === null) {
        setShowDetails(false);
        setAnalytics(false);
      }
    });
  }, []);

  let content = null;
  if (consent === null) {
    let details = null;
    if (showDetails) {
      details = (
        <fieldset>
          <legend>Einstellungen</legend>
          <div className="checkbox">
            <input type="checkbox" id="c-necessary" checked disabled />
            <label htmlFor="c-necessary">
              <strong>Notwendig</strong> – speichert deine Einstellungen und diese Auswahl lokal in deinem Browser.
            </label>
          </div>
          <div className="checkbox" style={{ marginTop: "0.75rem" }}>
            <input
              type="checkbox"
              id="c-analytics"
              checked={analytics}
              onChange={function (e) {
                setAnalytics(e.target.checked);
              }}
            />
            <label htmlFor="c-analytics">
              <strong>Statistik</strong> – anonyme Reichweitenmessung mit selbst gehostetem Matomo (in dieser Demo simuliert).
            </label>
          </div>
        </fieldset>
      );
    }

    let detailButton = (
      <button type="button" className="btn btn-secondary" onClick={function () { setShowDetails(true); }}>
        Einstellungen
      </button>
    );
    if (showDetails) {
      detailButton = (
        <button type="button" className="btn btn-secondary" onClick={function () { setConsent(analytics); }}>
          Auswahl speichern
        </button>
      );
    }

    content = (
      <motion.section
        className="cookie-banner"
        role="region"
        aria-labelledby={titleId}
        aria-describedby={descId}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
      >
        <h2 id={titleId}>Datenschutz-Einstellungen</h2>
        <p id={descId}>
          Wir verwenden nur notwendige lokale Speicherung. Mit deiner Einwilligung messen wir zusätzlich
          anonym, welche Seiten genutzt werden. Du kannst das jederzeit im Footer unter
          „Cookie-Einstellungen“ ändern. Mehr dazu in der <Link to="/datenschutz">Datenschutzerklärung</Link>.
        </p>
        {details}
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={function () { setConsent(false); }}>
            Nur notwendige
          </button>
          {detailButton}
          <button type="button" className="btn btn-secondary" onClick={function () { setConsent(true); }}>
            Alle akzeptieren
          </button>
        </div>
      </motion.section>
    );
  }

  return <AnimatePresence>{content}</AnimatePresence>;
}
