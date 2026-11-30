import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import Logo from "./Logo.jsx";
import CookieBanner from "./CookieBanner.jsx";
import { resetConsent } from "../lib/consent.js";
import { currentTheme, setTheme } from "../lib/theme.js";
import { company } from "../data/company.js";

const NAV = [
  { to: "/spielen", label: "Spielen" },
  { to: "/lernen", label: "Lernen" },
  { to: "/ranking", label: "Ranking" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "Über uns" },
  { to: "/kontakt", label: "Kontakt" }
];

function navClass() {
  return "nav-link";
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setThemeState] = useState(currentTheme());
  const location = useLocation();

  function toggleTheme() {
    let next = "light";
    if (theme === "light") {
      next = "dark";
    }
    setTheme(next);
    setThemeState(next);
  }

  let themeIcon = <Sun aria-hidden="true" />;
  let themeLabel = "Hellen Modus aktivieren";
  if (theme === "light") {
    themeIcon = <Moon aria-hidden="true" />;
    themeLabel = "Dunklen Modus aktivieren";
  }

  useEffect(function () {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(function () {
    function onKey(e) {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return function () {
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  let menuIcon = <Menu aria-hidden="true" />;
  // Zustand (offen/geschlossen) wird über aria-expanded angesagt
  const menuLabel = "Menü";
  if (menuOpen) {
    menuIcon = <X aria-hidden="true" />;
  }

  return (
    <>
      <a className="skip-link" href="#inhalt">Zum Inhalt springen</a>
      <header className="site-header">
        <div className="study-banner" role="note">
          Studienprojekt (TU Wien): Approxon Labs ist ein fiktives Unternehmen – Käufe sind nur simuliert.
        </div>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Approxon – Startseite">
            <Logo />
            <span aria-hidden="true">approxon</span>
          </Link>
          <nav id="hauptnavigation" className="site-nav" aria-label="Hauptnavigation" data-open={String(menuOpen)}>
            <ul className="nav-list">
              {NAV.map(function (item) {
                return (
                  <li key={item.to}>
                    <NavLink to={item.to} className={navClass}>{item.label}</NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="header-actions">
            <button type="button" className="icon-button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
              {themeIcon}
            </button>
            <Link to="/spielen" className="status-pill">Tageschallenge live</Link>
            <button
              type="button"
              className="btn btn-secondary menu-button"
              aria-expanded={menuOpen}
              aria-controls="hauptnavigation"
              onClick={function () { setMenuOpen(!menuOpen); }}
            >
              {menuIcon}
              <span>{menuLabel}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="inhalt" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand" aria-label="Approxon – Startseite">
                <Logo />
                <span aria-hidden="true">approxon</span>
              </Link>
              <p className="muted" style={{ marginTop: "0.8rem", maxWidth: "26rem" }}>
                Physik im Kopf. Abschätzen, Zehnerpotenzen, Einheiten und Formeln – fair trainiert, ohne Abo.
              </p>
            </div>
            <nav aria-label="Produkt">
              <h2>Produkt</h2>
              <ul>
                <li><Link to="/spielen">Spielen</Link></li>
                <li><Link to="/lernen">Lernen</Link></li>
                <li><Link to="/ranking">Ranking</Link></li>
                <li><Link to="/shop">Approxon Pro</Link></li>
                <li><Link to="/about">Über uns & Marken</Link></li>
              </ul>
            </nav>
            <nav aria-label="Rechtliches">
              <h2>Rechtliches</h2>
              <ul>
                <li><Link to="/impressum">Impressum</Link></li>
                <li><Link to="/datenschutz">Datenschutz</Link></li>
                <li><Link to="/lizenz">Lizenz & AGB</Link></li>
                <li><Link to="/barrierefreiheit">Barrierefreiheit</Link></li>
              </ul>
            </nav>
            <nav aria-label="Service">
              <h2>Service</h2>
              <ul>
                <li><Link to="/kontakt">Kontakt</Link></li>
                <li><Link to="/medien">Medien & Lizenzen</Link></li>
                <li>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ minHeight: "36px", padding: "0 0.9rem", marginTop: "0.4rem" }}
                    onClick={resetConsent}
                  >
                    Cookie-Einstellungen
                  </button>
                </li>
              </ul>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© {company.founded} {company.name} (fiktiv)</span>
            <span>Gehostet in der EU · keine Tracker von Dritten · Schriften lokal</span>
          </div>
        </div>
      </footer>
      <CookieBanner />
    </>
  );
}
