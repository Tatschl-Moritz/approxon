import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import Reveal from "../components/Reveal.jsx";
import { company } from "../data/company.js";

const NICE = [
  { cls: "9", text: "Herunterladbare und aufgezeichnete Software; Lernsoftware; Spielsoftware; herunterladbare Apps." },
  { cls: "41", text: "Erziehung und Ausbildung; Bereitstellung von Online-Lernangeboten und Online-Spielen; Durchführung von Wettbewerben (Ranking, Tageschallenge)." },
  { cls: "42", text: "Software as a Service (SaaS); Bereitstellung von nicht herunterladbarer Online-Software; Hosting der Lernplattform." }
];

const CHECKS = [
  { what: "Wortwahl", how: "„Approxon“ ist ein Fantasiewort. Ähnliche Namen wie „Aproxy“ (Proxy-Software) oder „Aproxen“ (Arzneimittel, Klasse 5) unterscheiden sich in Klang, Bedeutung und Branche." },
  { what: "Bildwahl", how: "Das Zeichen ≈ ist ein allgemeines mathematisches Symbol. Geschützt ist nur unsere eigene Gestaltung aus Wellen und Punkt. Keine Atome, Glühbirnen oder Gehirne, wie sie bei Lern-Apps üblich sind." },
  { what: "Farbwahl", how: "Nur eine Farbe (Butter-Gelb auf Schwarz). Farben bekannter Lern-Apps (sattes Grün, Türkis-Violett, kräftiges Rot) haben wir bewusst vermieden." },
  { what: "Positionswahl", how: "Keine Positionsmarke. Das Logo steht nicht an Stellen, die für andere Marken typisch sind." },
  { what: "Formwahl", how: "Wellen und Kreise sind gestalterisch frei. Wir übernehmen keine typischen Formen anderer Marken, etwa Maskottchen." },
  { what: "Muster & Bewegung", how: "Muster und Animation sind selbst gestaltet und ahmen keine bekannten Muster oder Intros nach." }
];

export default function About() {
  return (
    <Page
      title="Über uns & unsere Marken"
      heading="Über uns"
      eyebrow="Approxon Labs"
      lead="Ungefähr richtig ist oft genau richtig."
    >
      <div className="prose">
        <p>
          Ich studiere selbst Physik. Bei mir und bei vielen anderen sehe ich immer wieder dasselbe: Es scheitert
          selten an der Formel, sondern am Abschätzen. Ist das Ergebnis 10⁻³ oder 10³? Wer das schnell sieht,
          findet Fehler sofort. Dieses Gefühl für Größenordnungen kommt nur durch Übung.
        </p>
        <p>
          Deshalb habe ich {company.founded} in {company.city} Approxon gegründet, als Ein-Personen-Firma. Der Name
          verbindet „approx“ (≈, ungefähr) mit der Endung „-on“ von Teilchen wie Photon oder Elektron:
          <strong> Approxon ist das Teilchen des Abschätzens.</strong>
        </p>
      </div>

      <p className="section-label" aria-hidden="true">01 — Marken</p>
      <h2 id="marken" style={{ marginTop: 0 }}>Unsere drei Marken</h2>
      <p className="prose muted">
        Alle drei beruhen auf derselben Idee: zwei fast gleiche Wellen (≈) und ein Teilchen.
      </p>

      <div className="brand-grid">
        <Reveal className="card brand-card">
          <div className="wordmark-box">
            <img src="/media/approxon-wortbildmarke.svg" alt="Wortbildmarke: zwei geschwungene Linien in Butter-Gelb mit einem gelben Punkt am Ende der oberen Linie, daneben der Schriftzug approxon in Kleinbuchstaben." width="264" height="64" />
          </div>
          <h3>Wortbildmarke</h3>
          <p className="muted">
            Die zwei Wellen bilden das Zeichen ≈ und stehen zugleich für Schwingungen in der Physik. Der Punkt ist
            das Teilchen, das „-on“. Schrift: Space Grotesk in Kleinbuchstaben.
          </p>
          <ul className="swatches" aria-label="Markenfarben">
            <li><span className="swatch" style={{ background: "#f0dc8c" }} aria-hidden="true" /> #F0DC8C</li>
            <li><span className="swatch" style={{ background: "#0f0e0c" }} aria-hidden="true" /> #0F0E0C</li>
            <li><span className="swatch" style={{ background: "#ede8df" }} aria-hidden="true" /> #EDE8DF</li>
          </ul>
        </Reveal>

        <Reveal className="card brand-card" delay={0.05}>
          <img className="brand-media" src="/media/approxon-mustermarke.svg" alt="Mustermarke: viele kleine Ungefähr-Zeichen mit Punkt in Butter-Gelb, in versetzten Reihen regelmäßig wiederholt, auf schwarzem Grund." width="576" height="224" />
          <h3>Mustermarke „Wellenfeld“</h3>
          <p className="muted">
            Das Bildzeichen in kleinen, versetzten Reihen regelmäßig wiederholt, wie ein Feld aus Wellen. Wir
            verwenden es als Hintergrund, auf dieser Website etwa dezent im Fußbereich.
          </p>
        </Reveal>

        <Reveal className="card brand-card" delay={0.1}>
          <figure className="brand-figure">
            <video controls preload="metadata" poster="/media/approxon-bewegungsmarke-poster.webp" width="1280" height="720" aria-describedby="bewegung-desc" muted playsInline>
              <source src="/media/approxon-bewegungsmarke.webm" type="video/webm" />
              <source src="/media/approxon-bewegungsmarke.mp4" type="video/mp4" />
              Dein Browser kann das Video nicht abspielen. <a href="/media/approxon-bewegungsmarke.mp4">MP4 herunterladen</a>.
            </video>
            <figcaption id="bewegung-desc">
              Video ohne Ton, 3,2 Sekunden: Zwei gelbe Wellen zeichnen sich von links nach rechts, am Ende der
              oberen springt ein Punkt ins Bild, dann erscheint Buchstabe für Buchstabe „approxon“.
            </figcaption>
          </figure>
          <h3>Bewegungsmarke</h3>
          <p className="muted">
            Erst entsteht die Welle (das Ungefähre), dann das Teilchen (das Ergebnis). Läuft nur auf Klick.
          </p>
        </Reveal>
      </div>

      <p className="section-label" aria-hidden="true">02 — Nizza-Klassen</p>
      <h2 id="nizza" style={{ marginTop: 0 }}>Nizza-Klassifikation</h2>
      <div className="table-wrap">
        <table>
          <caption>Klassen für alle drei Marken (aktuell gültige Fassung der Nizza-Klassifikation)</caption>
          <thead><tr><th scope="col">Klasse</th><th scope="col">Waren / Dienstleistungen</th></tr></thead>
          <tbody>
            {NICE.map(function (n) {
              return <tr key={n.cls}><th scope="row">{n.cls}</th><td>{n.text}</td></tr>;
            })}
          </tbody>
        </table>
      </div>

      <p className="section-label" aria-hidden="true">03 — Markenrecht</p>
      <h2 id="markenrecherche" style={{ marginTop: 0 }}>Keine fremden Marken verletzen</h2>
      <div className="prose">
        <p>
          <strong>Recherche am 06.12.2026</strong> in EUIPO eSearch plus („Approxon“, „Aproxon“, „Approx*“) und
          WIPO Madrid Monitor („Approxon“). Für „Approxon“ und „Aproxon“ gab es keine Treffer. „Approx*“ ergab vier
          Marken: drei für ganz andere Waren (Klassen 1, 5, 10, 30), die vierte („APPROX“, Klassen 9 und 16) wurde
          zurückgewiesen. TMview und see.ip waren nicht erreichbar, diese Suche holen wir vor einer echten
          Anmeldung nach.
        </p>
      </div>
      <div className="table-wrap">
        <table>
          <caption>Was wir bei der Gestaltung geprüft haben</caption>
          <thead><tr><th scope="col">Kriterium</th><th scope="col">Prüfung</th></tr></thead>
          <tbody>
            {CHECKS.map(function (c) {
              return <tr key={c.what}><th scope="row">{c.what}</th><td>{c.how}</td></tr>;
            })}
          </tbody>
        </table>
      </div>
      <p className="muted">
        Herkunft und Lizenzen aller Medien: <Link to="/medien">Medien & Lizenzen</Link>.
      </p>
    </Page>
  );
}
