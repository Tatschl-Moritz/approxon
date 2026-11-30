import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Zap, CalendarDays } from "lucide-react";
import Page from "../components/Page.jsx";
import TrainingGame from "../components/game/TrainingGame.jsx";
import RankedGame from "../components/game/RankedGame.jsx";
import ChoicePicker from "../components/game/ChoicePicker.jsx";
import { soundEnabled, setSoundEnabled } from "../lib/sound.js";
import { load, save } from "../lib/storage.js";
import { LEVELS, DEFAULT_LEVEL, normalizeLevel, FOCUSES, DEFAULT_FOCUS, normalizeFocus } from "@shared/tasks.js";

const MODES = [
  {
    id: "training",
    icon: BookOpen,
    title: "Training",
    text: "Themen frei wählen, ohne Zeitlimit, mit Hinweisen und Rechenweg. Ideal zum Lernen."
  },
  {
    id: "blitz",
    icon: Zap,
    title: "Blitzrunde",
    text: "60 Sekunden, gemischte Gratis-Themen. Zählt für das Ranking deines Niveaus und Bereichs."
  },
  {
    id: "daily",
    icon: CalendarDays,
    title: "Tageschallenge",
    text: "10 Aufgaben – heute für alle mit deiner Auswahl dieselben. Ein Versuch pro Tag."
  }
];

export default function Play() {
  const [mode, setMode] = useState(null);
  const [level, setLevelState] = useState(normalizeLevel(load("level", DEFAULT_LEVEL)));
  const [focus, setFocusState] = useState(normalizeFocus(load("focus", DEFAULT_FOCUS)));
  const [sound, setSound] = useState(soundEnabled());

  function back() {
    setMode(null);
  }

  function setLevel(id) {
    setLevelState(id);
    save("level", id);
  }

  function setFocus(id) {
    setFocusState(id);
    save("focus", id);
  }

  let content = null;
  if (mode === "training") {
    content = <TrainingGame level={level} focus={focus} onBack={back} />;
  } else if (mode === "blitz") {
    content = <RankedGame mode="blitz" level={level} focus={focus} onBack={back} />;
  } else if (mode === "daily") {
    content = <RankedGame mode="daily" level={level} focus={focus} onBack={back} />;
  } else {
    content = (
      <>
        <ChoicePicker legend="Niveau" name="level" options={LEVELS} value={level} onChange={setLevel} />
        <ChoicePicker legend="Bereich" name="focus" options={FOCUSES} value={focus} onChange={setFocus} />
        <p className="hint" style={{ marginTop: "-0.75rem", marginBottom: "1.75rem" }}>
          Formeln und Konstanten zum Nachschlagen findest du unter <Link to="/lernen">Lernen</Link>.
        </p>
        <div className="mode-cards">
          {MODES.map(function (m) {
            const Icon = m.icon;
            return (
              <section key={m.id} className="card mode-card" aria-labelledby={"mode-" + m.id}>
                <Icon aria-hidden="true" color="var(--accent)" />
                <h2 id={"mode-" + m.id} style={{ marginTop: "0.4rem", fontSize: "1.3rem" }}>{m.title}</h2>
                <p className="muted">{m.text}</p>
                <button type="button" className="btn btn-primary" onClick={function () { setMode(m.id); }}>
                  {m.title} wählen
                </button>
              </section>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <Page
      title="Spielen"
      eyebrow="Spielmodi"
      lead="Wähle Niveau, Bereich und Spielart. Antworten darfst du mit Komma oder Punkt eingeben, Zehnerpotenzen als 3e8 oder 3*10^8."
    >
      <div className="checkbox" style={{ margin: "0 0 1.5rem" }}>
        <input
          type="checkbox"
          id="sound-toggle"
          checked={sound}
          onChange={function (e) {
            setSound(e.target.checked);
            setSoundEnabled(e.target.checked);
          }}
        />
        <label htmlFor="sound-toggle">Soundeffekte bei richtigen und falschen Antworten (standardmäßig aus)</label>
      </div>
      {content}
    </Page>
  );
}
