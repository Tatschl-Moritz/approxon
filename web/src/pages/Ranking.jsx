import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import { getLeaderboard } from "../lib/api.js";
import { load } from "../lib/storage.js";
import { LEVELS, DEFAULT_LEVEL, normalizeLevel, FOCUSES, DEFAULT_FOCUS, normalizeFocus } from "@shared/tasks.js";

const MODE_OPTIONS = [
  { id: "blitz", label: "Blitzrunde" },
  { id: "daily", label: "Tageschallenge" }
];
const RANGE_OPTIONS = [
  { id: "today", label: "Heute" },
  { id: "week", label: "7 Tage" },
  { id: "all", label: "Gesamt" }
];

function formatSeconds(ms) {
  return (ms / 1000).toLocaleString("de-AT", { maximumFractionDigits: 1 }) + " s";
}

function ToggleGroup(props) {
  return (
    <fieldset style={{ display: "inline-block", marginRight: "1rem" }}>
      <legend>{props.legend}</legend>
      <div className="btn-row">
        {props.options.map(function (o) {
          let cls = "btn btn-secondary";
          if (o.id === props.value) {
            cls = "btn btn-primary";
          }
          return (
            <button
              key={o.id}
              type="button"
              className={cls}
              aria-pressed={o.id === props.value}
              onClick={function () { props.onChange(o.id); }}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function Ranking() {
  const [mode, setMode] = useState("blitz");
  const [range, setRange] = useState("today");
  const [level, setLevel] = useState(normalizeLevel(load("level", DEFAULT_LEVEL)));
  const [focus, setFocus] = useState(normalizeFocus(load("focus", DEFAULT_FOCUS)));
  const [state, setState] = useState({ loading: true, error: "", entries: [] });

  useEffect(function () {
    let cancelled = false;
    setState({ loading: true, error: "", entries: [] });
    getLeaderboard(mode, level, focus, range)
      .then(function (data) {
        if (!cancelled) {
          setState({ loading: false, error: "", entries: data.entries });
        }
      })
      .catch(function (err) {
        if (!cancelled) {
          setState({ loading: false, error: err.message, entries: [] });
        }
      });
    return function () {
      cancelled = true;
    };
  }, [mode, level, focus, range]);

  let modeLabel = "Blitzrunde";
  if (mode === "daily") {
    modeLabel = "Tageschallenge";
  }
  let levelLabel = "";
  LEVELS.forEach(function (l) {
    if (l.id === level) {
      levelLabel = l.label;
    }
  });
  let focusLabel = "";
  FOCUSES.forEach(function (f) {
    if (f.id === focus) {
      focusLabel = f.label;
    }
  });
  let rangeLabel = "";
  RANGE_OPTIONS.forEach(function (r) {
    if (r.id === range) {
      rangeLabel = r.label;
    }
  });

  let body = null;
  if (state.loading) {
    body = <p role="status">Ranking wird geladen …</p>;
  } else if (state.error) {
    body = <p role="alert">Das Ranking ist gerade nicht erreichbar: {state.error}</p>;
  } else if (state.entries.length === 0) {
    body = (
      <p role="status">
        Noch keine Einträge. <Link to="/spielen">Sei die erste Person im Ranking!</Link>
      </p>
    );
  } else {
    body = (
      <div className="table-wrap">
        <table>
          <caption>{modeLabel} – {levelLabel} · {focusLabel} – {rangeLabel}, die besten 50</caption>
          <thead>
            <tr>
              <th scope="col">Platz</th>
              <th scope="col">Nickname</th>
              <th scope="col">Punkte</th>
              <th scope="col">Beantwortet</th>
              <th scope="col">Zeit</th>
              <th scope="col">Datum</th>
            </tr>
          </thead>
          <tbody>
            {state.entries.map(function (e, i) {
              return (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{e.nickname}</td>
                  <td>{e.score}</td>
                  <td>{e.total}</td>
                  <td>{formatSeconds(e.durationMs)}</td>
                  <td>{new Date(e.day).toLocaleDateString("de-AT")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <Page
      title="Ranking"
      eyebrow="Bestenliste"
      lead="Jede Kombination aus Niveau und Bereich hat eine eigene Bestenliste. Gewertet werden nur Gratis-Themen, und der Server prüft jede Antwort selbst. Gleichstand? Dann zählt die schnellere Zeit."
    >
      <div style={{ marginBottom: "1.5rem" }}>
        <ToggleGroup legend="Niveau" options={LEVELS} value={level} onChange={setLevel} />
        <ToggleGroup legend="Bereich" options={FOCUSES} value={focus} onChange={setFocus} />
        <ToggleGroup legend="Modus" options={MODE_OPTIONS} value={mode} onChange={setMode} />
        <ToggleGroup legend="Zeitraum" options={RANGE_OPTIONS} value={range} onChange={setRange} />
      </div>
      <div aria-live="polite">{body}</div>
    </Page>
  );
}
