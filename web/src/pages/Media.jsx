import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import { company, LAST_UPDATED } from "../data/company.js";

// Urheberrechtshinweise und Lizenzen aller verwendeten Medien (Aufgabe 2 der Angabe).
// Lizenzangaben der Pakete geprüft anhand der jeweiligen package.json/LICENSE-Dateien.

const OWN = [
  { what: "Wortbildmarke „approxon“ (hell und dunkel)", type: "Grafik (SVG)", file: "approxon-wortbildmarke.svg, approxon-wortbildmarke-hell.svg" },
  { what: "Bildzeichen, Favicon, App-Icon, Vorschaubild", type: "Grafik (SVG, PNG)", file: "approxon-bildzeichen.svg, approxon-bildzeichen-512.png, favicon.svg, apple-touch-icon.png, og-image.png" },
  { what: "Bewegungsmarke „Teilchen auf der Welle“", type: "Video/Animation (WebM, MP4, Standbild WebP)", file: "approxon-bewegungsmarke.webm, .mp4, -poster.webp" },
  { what: "Mustermarke „Wellenfeld“", type: "Grafik (SVG)", file: "approxon-mustermarke.svg, approxon-mustermarke-kachel.svg" },
  { what: "Alle Texte, Aufgaben, Lösungswege und die Lernen-Seite", type: "Text", file: "–" }
];

const FONTS = [
  { name: "Space Grotesk", use: "Überschriften, Schriftzug der Wortbildmarke", by: "The Space Grotesk Project Authors (Florian Karsten)", src: "https://github.com/floriankarsten/space-grotesk" },
  { name: "Geist", use: "Fließtext", by: "The Geist Project Authors (Vercel)", src: "https://github.com/vercel/geist-font" },
  { name: "Archivo", use: "große Überschrift auf der Startseite", by: "The Archivo Project Authors (Omnibus-Type)", src: "https://github.com/Omnibus-Type/Archivo" },
  { name: "JetBrains Mono", use: "Beschriftungen, Zahlen", by: "The JetBrains Mono Project Authors (JetBrains)", src: "https://github.com/JetBrains/JetBrainsMono" }
];

const LIBS = [
  { name: "React, React DOM", license: "MIT", by: "Meta Platforms, Inc. and affiliates" },
  { name: "React Router", license: "MIT", by: "Remix Software Inc." },
  { name: "Framer Motion (Animationen)", license: "MIT", by: "Framer B.V." },
  { name: "KaTeX (Formelsatz, inkl. mitgelieferter Mathe-Schriften)", license: "MIT", by: "Khan Academy and other contributors" },
  { name: "Lucide (Symbole/Icons)", license: "ISC", by: "Lucide Contributors" },
  { name: "Vite (Build-Werkzeug)", license: "MIT", by: "VoidZero Inc. and Vite contributors" },
  { name: "Fastify, @fastify/rate-limit (Server)", license: "MIT", by: "The Fastify Team" },
  { name: "better-sqlite3 (Datenbank)", license: "MIT", by: "Joshua Wise" }
];

export default function Media() {
  return (
    <Page
      title="Medien & Lizenzen"
      eyebrow="Urheberrecht"
      lead={"Woher jede Grafik, jedes Video, jede Schrift und jeder Text auf dieser Website stammt – und mit welchem Recht wir sie verwenden. Stand: " + LAST_UPDATED + "."}
    >
      <div className="prose">
        <h2>1. Eigene Werke von {company.name}</h2>
        <p>
          Die folgenden Medien wurden für Approxon selbst erstellt. Bilder und Animationen sind nicht aus
          fremden Quellen übernommen, sondern mit eigenen Programmen erzeugt: Die Grafiken und die Animation werden
          aus mathematischen Kurven berechnet (zwei Wellen und ein Punkt). Es wurden keine Fotos, Stockbilder oder Grafiken Dritter verwendet. Die
          Website enthält keine Musik und keine Soundeffekte.
        </p>
      </div>
      <div className="table-wrap">
        <table>
          <caption>Eigene Medien – Urheber: {company.ceo} – Werknutzungsrecht: {company.name}</caption>
          <thead>
            <tr><th scope="col">Werk</th><th scope="col">Medienart</th><th scope="col">Dateien</th></tr>
          </thead>
          <tbody>
            {OWN.map(function (o) {
              return <tr key={o.what}><th scope="row">{o.what}</th><td>{o.type}</td><td><code>{o.file}</code></td></tr>;
            })}
          </tbody>
        </table>
      </div>
      <div className="prose">
        <p>
          <strong>Verwertungsrechte:</strong> Urheber der eigenen Werke ist {company.ceo}. Das Urheberrecht selbst
          ist an ihn gebunden und nicht übertragbar (Schöpferprinzip). Er hat der {company.name} das
          ausschließliche, unbefristete Werknutzungsrecht (§ 24 UrhG) eingeräumt. Damit darf die GmbH die Werke
          vervielfältigen, verbreiten und im Internet zur Verfügung stellen (§§ 14 ff. UrhG). Rechte Dritter
          bestehen nicht. Wie du Approxon nutzen darfst, regelt unsere <Link to="/lizenz">Lizenz</Link>.
        </p>
        <p>
          <strong>Hinweis zu KI-Unterstützung:</strong> Die Programme, mit denen Grafiken und Animation
          erzeugt wurden, sowie Teile des Codes sind mit Unterstützung eines KI-Assistenten
          entstanden. Nach dem Schöpferprinzip schützt das Urheberrecht nur die eigentümliche geistige Schöpfung
          eines Menschen (§ 1 UrhG). Geschützt sind daher die von uns gestalteten und ausgewählten Elemente;
          soweit ein Teil ohne ausreichenden menschlichen schöpferischen Beitrag entstanden ist, genießt er
          möglicherweise keinen Urheberrechtsschutz. An unserem Recht, die Medien zu verwenden, ändert das nichts,
          weil keine fremden Werke enthalten sind. Unabhängig davon sind die Zeichen als Marken gedacht
          (siehe <Link to="/about#marken">Über uns</Link>).
        </p>

        <h2>2. Schriftarten</h2>
        <p>
          Alle Schriften stehen unter der <strong>SIL Open Font License 1.1</strong>. Sie erlaubt ausdrücklich die
          Verwendung, auch kommerziell, und das Einbetten in Websites, solange die Schrift nicht allein verkauft
          und der Lizenzhinweis beibehalten wird. Die Schriften liegen auf unserem eigenen Server (eingebunden
          über das Fontsource-Projekt). Es werden keine Schriften von Google Fonts oder anderen Diensten geladen.
        </p>
      </div>
      <div className="table-wrap">
        <table>
          <caption>Schriftarten – Lizenz jeweils SIL Open Font License 1.1</caption>
          <thead>
            <tr><th scope="col">Schrift</th><th scope="col">Verwendung</th><th scope="col">Urheber</th><th scope="col">Quelle</th></tr>
          </thead>
          <tbody>
            {FONTS.map(function (f) {
              return (
                <tr key={f.name}>
                  <th scope="row">{f.name}</th>
                  <td>{f.use}</td>
                  <td>{f.by}</td>
                  <td><a href={f.src} target="_blank" rel="noreferrer">GitHub<span className="visually-hidden"> – {f.name} (öffnet in neuem Tab)</span></a></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="prose">
        <p>
          Lizenztext: <a href="https://openfontlicense.org" target="_blank" rel="noreferrer">openfontlicense.org<span className="visually-hidden"> (öffnet in neuem Tab)</span></a>.
          Eine Schrift, die nur für private Zwecke frei ist, haben wir bewusst <strong>nicht</strong> verwendet,
          weil Approxon ein (simuliert) kommerzielles Produkt ist.
        </p>

        <h2>3. Software-Bibliotheken (Open Source)</h2>
        <p>
          Approxon nutzt Open-Source-Bibliotheken. Ihre Lizenzen (MIT und ISC) erlauben die Nutzung, Veränderung
          und Weitergabe, auch kommerziell, unter der Bedingung, dass der Urheberrechtshinweis und der Lizenztext
          erhalten bleiben. Die vollständigen Lizenztexte liegen den Paketen bei.
        </p>
      </div>
      <div className="table-wrap">
        <table>
          <caption>Verwendete Bibliotheken</caption>
          <thead>
            <tr><th scope="col">Bibliothek</th><th scope="col">Lizenz</th><th scope="col">Copyright</th></tr>
          </thead>
          <tbody>
            {LIBS.map(function (l) {
              return <tr key={l.name}><th scope="row">{l.name}</th><td>{l.license}</td><td>© {l.by}</td></tr>;
            })}
          </tbody>
        </table>
      </div>
      <div className="prose">
        <h2>4. Formeln, Naturkonstanten und Fakten</h2>
        <p>
          Die Formeln, Rechenregeln und Naturkonstanten in den Aufgaben und auf der <Link to="/lernen">Lernen-Seite</Link>{" "}
          sind als solche nicht urheberrechtlich geschützt: Mathematische Formeln, Theorien, Methoden und Fakten
          unterliegen dem Freihaltebedürfnis. Werte der Naturkonstanten sind gerundet nach CODATA (NIST). Die
          Aufgabenstellungen, Lösungswege, Hinweise und Erklärungen sind eigene Texte. Aus Lehrbüchern,
          Vorlesungsunterlagen oder Übungsblättern wurde nichts übernommen.
        </p>

        <h2>5. Externe Links</h2>
        <p>
          Wir verlinken auf einige externe Seiten (z. B. Lizenztexte, Datenschutzbehörde). Für deren Inhalte sind die
          jeweiligen Betreiber verantwortlich. Beim Klick auf einen solchen Link verlässt du Approxon.
        </p>

        <h2>6. Fragen und Hinweise</h2>
        <p>
          Glaubst du, dass auf dieser Website Rechte verletzt werden, oder fehlt ein Hinweis? Schreib uns an{" "}
          <a href={"mailto:" + company.email}>{company.email}</a>. Wir prüfen jeden Hinweis und entfernen
          betroffene Inhalte bei Bedarf umgehend.
        </p>
      </div>
    </Page>
  );
}
