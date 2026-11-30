import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import TeX from "../components/TeX.jsx";
import { SECTIONS } from "../data/reference.js";
import { LEVELS } from "@shared/tasks.js";
import { load } from "../lib/storage.js";

const AREAS = [
  { id: "alle", label: "Alles" },
  { id: "mathe", label: "Rechnen" },
  { id: "physik", label: "Physik" }
];

function levelLabel(id) {
  let label = id;
  LEVELS.forEach(function (l) {
    if (l.id === id) {
      label = l.label;
    }
  });
  return label;
}

function matches(item, query) {
  if (query === "") {
    return true;
  }
  const hay = (item.name + " " + item.text + " " + item.keywords + " " + item.tex).toLowerCase();
  return query.toLowerCase().split(/\s+/).every(function (word) {
    return hay.indexOf(word) >= 0;
  });
}

export default function Learn() {
  const ids = { level: useId(), area: useId(), search: useId() };
  const [level, setLevel] = useState(function () {
    const stored = load("level", "alle");
    return typeof stored === "string" ? stored : "alle";
  });
  const [area, setArea] = useState("alle");
  const [query, setQuery] = useState("");

  const filtered = useMemo(function () {
    return SECTIONS.filter(function (s) {
      return area === "alle" || s.area === area;
    }).map(function (s) {
      const groups = s.groups.map(function (g) {
        return Object.assign({}, g, {
          items: g.items.filter(function (it) {
            return (level === "alle" || it.levels.includes(level)) && matches(it, query.trim());
          })
        });
      }).filter(function (g) {
        return g.items.length > 0;
      });
      return Object.assign({}, s, { groups: groups });
    }).filter(function (s) {
      return s.groups.length > 0;
    });
  }, [level, area, query]);

  let count = 0;
  filtered.forEach(function (s) {
    s.groups.forEach(function (g) {
      count += g.items.length;
    });
  });

  return (
    <Page
      title="Lernen"
      eyebrow="Nachschlagen"
      lead="Rechenregeln, Formeln, Konstanten und Größenordnungen – alles, was du für die Aufgaben brauchst. Filtere nach deinem Niveau oder suche direkt."
    >
      <div className="learn-filters card" role="search" aria-label="Nachschlagewerk filtern">
        <div className="field">
          <label htmlFor={ids.level}>Niveau</label>
          <select id={ids.level} value={level} onChange={function (e) { setLevel(e.target.value); }}>
            <option value="alle">Alle Niveaus</option>
            {LEVELS.map(function (l) {
              return <option key={l.id} value={l.id}>{l.label}</option>;
            })}
          </select>
        </div>
        <div className="field">
          <label htmlFor={ids.area}>Bereich</label>
          <select id={ids.area} value={area} onChange={function (e) { setArea(e.target.value); }}>
            {AREAS.map(function (a) {
              return <option key={a.id} value={a.id}>{a.label}</option>;
            })}
          </select>
        </div>
        <div className="field learn-search">
          <label htmlFor={ids.search}>Suchen</label>
          <input
            id={ids.search}
            type="search"
            value={query}
            placeholder="z. B. Impuls, Dichte, Vektor"
            onChange={function (e) { setQuery(e.target.value); }}
          />
        </div>
      </div>
      <p className="hint" role="status" aria-live="polite">
        {count} {count === 1 ? "Eintrag" : "Einträge"} gefunden.
      </p>

      {filtered.length > 0 ? (
        <nav aria-label="Abschnitte" className="learn-toc">
          <ul>
            {filtered.map(function (s) {
              return <li key={s.id}><a href={"#" + s.id}>{s.title}</a></li>;
            })}
          </ul>
        </nav>
      ) : (
        <p>Nichts gefunden. Versuch einen anderen Suchbegriff oder wähle „Alle Niveaus“.</p>
      )}

      {filtered.map(function (s) {
        return (
          <section key={s.id} aria-labelledby={s.id} className="learn-section">
            <h2 id={s.id}>{s.title}</h2>
            {s.groups.map(function (g, gi) {
              const ItemHeading = g.title ? "h4" : "h3";
              return (
                <div key={s.id + gi}>
                  {g.title ? <h3>{g.title}</h3> : null}
                  <ul className="ref-list">
                    {g.items.map(function (it) {
                      return (
                        <li key={it.name} className="ref-item">
                          <ItemHeading className="ref-name">{it.name}</ItemHeading>
                          {it.tex ? <TeX display tex={it.tex} /> : null}
                          {it.text ? <p className="ref-text">{it.text}</p> : null}
                          <p className="ref-levels">
                            <span className="visually-hidden">Niveaus: </span>
                            {it.levels.map(levelLabel).join(" · ")}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </section>
        );
      })}

      <p className="hint" style={{ marginTop: "3rem" }}>
        Eigene Zusammenstellung von Approxon Labs. Werte der Naturkonstanten gerundet nach CODATA.
        Zum Üben: <Link to="/spielen">Spielen</Link>.
      </p>
    </Page>
  );
}
