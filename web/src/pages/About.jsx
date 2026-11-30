import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import Reveal from "../components/Reveal.jsx";
import { company } from "../data/company.js";

const TEAM = [
  { initials: "MT", name: "Moritz Tatschl", role: "Gründer, Entwicklung & Geschäftsführung" },
  { initials: "LH", name: "Lena Hofer", role: "Physik-Inhalte & Aufgabenbibliothek (fiktiv)" },
  { initials: "JB", name: "Jonas Berger", role: "Design, Sound & Marketing (fiktiv)" }
];

const NICE = [
  { cls: "9", text: "Herunterladbare und aufgezeichnete Software; Lernsoftware; Spielsoftware; herunterladbare Apps." },
  { cls: "41", text: "Erziehung und Ausbildung; Bereitstellung von Online-Lernangeboten und Online-Spielen; Durchführung von Wettbewerben (Ranking, Tageschallenge)." },
  { cls: "42", text: "Software as a Service (SaaS); Bereitstellung von nicht herunterladbarer Online-Software; Hosting der Lernplattform." }
];

export default function About() {
  return (
    <Page
      title="Über uns & unsere Marken"
      heading="Über uns"
      eyebrow="Approxon Labs"
      lead="Wir sind ein kleines Wiener Start-up aus dem Umfeld der TU Wien. Unsere Mission: Physik soll sich im Kopf anfühlen, nicht im Taschenrechner."
    >
      <div className="prose">
        <h2>Unsere Geschichte</h2>
        <p>
          Approxon entstand {company.founded} aus einer einfachen Beobachtung im Studium: In Physik-Prüfungen
          scheitert man selten an der Formel, sondern an der Größenordnung. Wer schnell abschätzen kann, ob ein
          Ergebnis 10⁻³ oder 10³ sein muss, findet Fehler sofort. Genau das trainieren wir – spielerisch,
          fair und ohne Abo.
        </p>
        <p>
          Der Name verbindet „approx“ (≈, ungefähr) mit der Endung „-on“ von Teilchen wie Photon,
          Elektron oder Gluon: <strong>Approxon ist das Teilchen des Abschätzens.</strong>
        </p>
      </div>

      <figure className="brand-figure" style={{ margin: "2rem 0" }}>
        <picture>
          <source srcSet="/media/teilchenspuren.webp" type="image/webp" />
          <img
            src="/media/teilchenspuren.jpg"
            width="1600"
            height="900"
            loading="lazy"
            alt="Abstrakte Grafik: Von einem hellen Punkt gehen viele gekrümmte und spiralförmige Linien in Türkis und Violett aus, wie Teilchenspuren in einer Blasenkammer."
          />
        </picture>
        <figcaption>„Teilchenspuren“ – prozedural erzeugte Grafik, eigenes Werk von Approxon Labs.</figcaption>
      </figure>

      <h2>Team</h2>
      <p className="muted">{company.employees} Mitarbeiter:innen, Sitz in {company.city}.</p>
      <ul className="grid" style={{ listStyle: "none", padding: 0 }}>
        {TEAM.map(function (p) {
          return (
            <li key={p.name} className="card" style={{ display: "flex", gap: "1rem", alignItems: "center", margin: 0 }}>
              <span
                aria-hidden="true"
                style={{
                  width: 52, height: 52, borderRadius: "50%", display: "grid", placeItems: "center", flex: "none",
                  background: "linear-gradient(135deg, var(--accent), var(--accent-2))", color: "var(--on-accent)",
                  fontFamily: "var(--font-display)", fontWeight: 700
                }}
              >
                {p.initials}
              </span>
              <span><strong>{p.name}</strong><br /><span className="muted">{p.role}</span></span>
            </li>
          );
        })}
      </ul>

      <h2 id="marken">Unsere Marken</h2>
      <p className="prose">
        Approxon verwendet drei unterschiedliche Markenformen. Alle drei basieren auf derselben Idee:
        <strong> zwei fast gleiche Dinge, die zusammen etwas Neues ergeben</strong> – wie das Zeichen ≈.
      </p>

      <Reveal className="card">
        <h3>1. Wortbildmarke „approxon“</h3>
        <div className="grid" style={{ alignItems: "center" }}>
          <div className="wordmark-box">
            <img src="/media/approxon-wortbildmarke.svg" alt="Wortbildmarke: zwei geschwungene Linien in Türkis-Violett-Verlauf mit einem violetten Punkt am Ende der oberen Linie, daneben der Schriftzug approxon in Kleinbuchstaben." width="264" height="64" style={{ width: "100%", maxWidth: "340px", height: "auto" }} />
          </div>
          <div className="wordmark-box light">
            <img src="/media/approxon-wortbildmarke-hell.svg" alt="Dieselbe Wortbildmarke auf hellem Hintergrund mit dunklem Schriftzug." width="264" height="64" style={{ width: "100%", maxWidth: "340px", height: "auto" }} />
          </div>
        </div>
        <h4>Bedeutung</h4>
        <ul>
          <li><strong>Bildzeichen:</strong> Die zwei Wellen bilden das Ungefähr-Zeichen ≈. Gleichzeitig sind sie Wellen wie in der Physik (Schwingung, Welle-Teilchen-Dualismus).</li>
          <li><strong>Der Punkt:</strong> ein Teilchen, das auf der Welle reitet – das „-on“ im Namen.</li>
          <li><strong>Farbverlauf:</strong> Türkis (Ruhe, Präzision) geht in Violett (Energie, kurze Wellenlänge) über – vom sichtbaren Spektrum inspiriert.</li>
          <li><strong>Schriftzug:</strong> Space Grotesk in Kleinbuchstaben, technisch und freundlich zugleich.</li>
        </ul>
        <ul className="swatches" aria-label="Markenfarben">
          <li><span className="swatch" style={{ background: "#5eead4" }} aria-hidden="true" /> Türkis #5EEAD4</li>
          <li><span className="swatch" style={{ background: "#a78bfa" }} aria-hidden="true" /> Violett #A78BFA</li>
          <li><span className="swatch" style={{ background: "#0b0e1a" }} aria-hidden="true" /> Nachtblau #0B0E1A</li>
          <li><span className="swatch" style={{ background: "#e8ecf8" }} aria-hidden="true" /> Hell #E8ECF8</li>
        </ul>
      </Reveal>

      <Reveal className="card">
        <h3>2. Klangmarke „Schwebung“</h3>
        <audio controls preload="none" aria-describedby="klang-desc">
          <source src="/media/approxon-klangmarke.ogg" type="audio/ogg" />
          <source src="/media/approxon-klangmarke.mp3" type="audio/mpeg" />
          Dein Browser kann die Klangmarke nicht abspielen. <a href="/media/approxon-klangmarke.mp3">MP3 herunterladen</a>.
        </audio>
        <p id="klang-desc">
          <strong>Textbeschreibung:</strong> Drei kurze, helle Töne steigen auf (D – Fis – A, ein D-Dur-Dreiklang).
          Der letzte Ton klingt als zwei fast gleich hohe Töne (880 Hz und 884 Hz) weiter. Man hört ein
          leichtes Pulsieren, das langsamer wird und in einem reinen Ton endet. Dauer: etwa 2,5 Sekunden.
        </p>
        <h4>Bedeutung</h4>
        <p>
          Zwei fast gleiche Frequenzen überlagern sich zu einer <strong>Schwebung</strong> – ein klassisches
          Physikphänomen. Hörbar wird so das „≈“: Zwei Werte, die ungefähr gleich sind, finden zueinander.
          Der aufsteigende Dreiklang steht für Fortschritt beim Lernen.
        </p>
      </Reveal>

      <Reveal className="card">
        <h3>3. Bewegungsmarke „Teilchen auf der Welle“</h3>
        <figure className="brand-figure">
          <video controls preload="metadata" poster="/media/approxon-bewegungsmarke-poster.webp" width="1280" height="720" aria-describedby="bewegung-desc" muted playsInline>
            <source src="/media/approxon-bewegungsmarke.webm" type="video/webm" />
            <source src="/media/approxon-bewegungsmarke.mp4" type="video/mp4" />
            Dein Browser kann das Video nicht abspielen. <a href="/media/approxon-bewegungsmarke.mp4">MP4 herunterladen</a>.
          </video>
          <figcaption id="bewegung-desc">
            <strong>Textbeschreibung (Video ohne Ton, 3,2 Sekunden):</strong> Auf nachtblauem Grund zeichnen sich zwei
            Wellenlinien von links nach rechts. Am Ende der oberen Welle springt ein violetter Punkt federnd ins
            Bild. Danach erscheint Buchstabe für Buchstabe der Schriftzug „approxon“.
          </figcaption>
        </figure>
        <h4>Bedeutung</h4>
        <p>
          Die Bewegung erzählt die Marke: Erst entsteht die Welle (das Ungefähre), dann taucht das Teilchen auf
          (das konkrete Ergebnis). Die Animation wird als Intro in der App und in Videos verwendet. Auf der
          Website läuft sie nur auf Klick – automatische Bewegung kann ablenken.
        </p>
      </Reveal>

      <h2 id="nizza">Nizza-Klassifikation</h2>
      <p className="prose">
        Alle drei Marken würden wir für dieselben Waren und Dienstleistungen anmelden (Nizza-Klassifikation, 12. Ausgabe):
      </p>
      <div className="table-wrap">
        <table>
          <caption>Klassen für Wortbildmarke, Klangmarke und Bewegungsmarke</caption>
          <thead><tr><th scope="col">Klasse</th><th scope="col">Waren / Dienstleistungen</th></tr></thead>
          <tbody>
            {NICE.map(function (n) {
              return <tr key={n.cls}><th scope="row">{n.cls}</th><td>{n.text}</td></tr>;
            })}
          </tbody>
        </table>
      </div>

      <h2 id="markenrecherche">Wie wir Markenrechtsverletzungen vermeiden</h2>
      <div className="prose">
        <h3>Recherche</h3>
        <p>
          Wir haben „Approxon“ sowie ähnliche Schreibweisen („Aproxon“, „Approx*“) in TMview, EUIPO eSearch und
          WIPO Madrid Monitor gesucht, gefiltert auf die Klassen 9, 41 und 42. {company.trademarkCheck}
        </p>
        <h3>Was wir geprüft haben</h3>
        <ul>
          <li>
            <strong>Wortwahl:</strong> „Approxon“ ist ein Fantasiewort und deshalb gut unterscheidbar.
            Ähnlich klingende Namen haben wir verglichen: „Aproxy“ (Proxy-Software) unterscheidet sich in
            Endung, Klang und Bedeutung; „Aproxen“ ist ein Arzneimittel in Klasse 5, also eine ganz andere Branche.
            Mit Doppel-p ist der Abstand zu beiden größer.
          </li>
          <li>
            <strong>Bildwahl:</strong> Das ≈-Zeichen ist ein allgemeines mathematisches Symbol. Geschützt ist nur unsere
            konkrete Gestaltung aus Wellen und Teilchen. Wir verwenden keine Atom-Symbole, Glühbirnen oder Gehirne,
            wie sie bei Lern-Apps verbreitet sind.
          </li>
          <li>
            <strong>Farbwahl:</strong> Wir nutzen einen Türkis-Violett-Verlauf auf Nachtblau. Einzelne Farben bekannter
            Lern-Apps (z. B. ein sattes Grün oder ein kräftiges Rot) haben wir bewusst nicht als Hauptfarbe gewählt.
          </li>
          <li>
            <strong>Positionswahl:</strong> Wir setzen keine Positionsmarke ein und platzieren das Logo nicht an
            Stellen, die für andere Marken typisch sind.
          </li>
          <li>
            <strong>Formwahl:</strong> Runde Wellen und ein Kreis sind gestalterisch frei. Wir übernehmen keine
            charakteristischen Formen anderer Marken (z. B. Maskottchen-Figuren).
          </li>
          <li>
            <strong>Klang & Bewegung:</strong> Die Klangmarke ist selbst komponiert und synthetisch erzeugt.
            Sie zitiert keine bekannten Jingles. Die Bewegungsmarke ist eine eigene Animation.
          </li>
        </ul>
        <p>
          Mehr zu Herkunft und Lizenzen aller Medien findest du unter <Link to="/medien">Medien & Lizenzen</Link>.
        </p>
      </div>
    </Page>
  );
}
