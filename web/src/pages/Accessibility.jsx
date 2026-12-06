import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import { company } from "../data/company.js";

// Erklärung zur Barrierefreiheit – Gliederung nach § 4 WZG (Vorlesung „Digitale Barrierefreiheit“):
// Einleitung, Stand der Vereinbarkeit, nicht barrierefreie Inhalte, Erstellung (Datum, Methode),
// Feedback-Mechanismus, Durchsetzungsverfahren.
const CREATED = "6. Dezember 2026";

export default function Accessibility() {
  return (
    <Page
      title="Erklärung zur Barrierefreiheit"
      heading="Barrierefreiheit"
      eyebrow="Erklärung zur Barrierefreiheit"
      lead={"Approxon soll für alle nutzbar sein – mit und ohne Beeinträchtigung. Hier steht, wie gut uns das gelingt und wo es noch hakt. Stand: " + CREATED + "."}
    >
      <div className="prose">
        <h2>1. Geltungsbereich</h2>
        <p>
          Diese Erklärung gilt für die Website <a href={company.website}>{company.website.replace("https://", "")}</a>{" "}
          einschließlich Webshop, Spiel und Lernen-Seite. Sie folgt dem Aufbau der Erklärung zur Barrierefreiheit
          nach § 4 Web-Zugänglichkeits-Gesetz (WZG).
        </p>
        <p>
          <strong>Rechtlicher Rahmen:</strong> Das WZG gilt nur für öffentliche Stellen. Für Unternehmen gilt seit
          28. Juni 2025 das Barrierefreiheitsgesetz (BaFG), das Online-Shops gegenüber Verbraucher:innen erfasst.
          Kleinstunternehmen, die Dienstleistungen erbringen (weniger als 10 Beschäftigte und höchstens
          2 Mio. € Jahresumsatz bzw. Bilanzsumme), sind davon ausgenommen. {company.name} ist ein solches
          Kleinstunternehmen. Wir erfüllen die Anforderungen trotzdem freiwillig und orientieren uns an den
          Web Content Accessibility Guidelines <strong>WCAG 2.2, Konformitätsstufe AA</strong>.
        </p>

        <h2>2. Stand der Vereinbarkeit</h2>
        <p>
          Diese Website ist <strong>teilweise vereinbar</strong> mit WCAG 2.2 AA. Bei unserer automatischen und
          manuellen Prüfung (siehe Abschnitt 4) haben wir keine Verstöße gegen die Erfolgskriterien gefunden.
          „Teilweise“ geben wir an, weil mathematische Formeln nicht mit allen Screenreadern gleich gut
          funktionieren, die Website noch nicht von Menschen mit Behinderungen getestet wurde und auch eine
          sorgfältige Prüfung nicht jeden Fehler findet (siehe Abschnitt 3 und 4).
        </p>

        <h3>Was wir für Barrierefreiheit tun</h3>
        <ul>
          <li><strong>Tastatur:</strong> Alles ist ohne Maus bedienbar. Ein Link „Zum Inhalt springen“ steht ganz am Anfang, der Tastaturfokus ist immer deutlich sichtbar.</li>
          <li><strong>Kontraste:</strong> Texte haben mindestens 4,5 : 1 Kontrast zum Hintergrund, Bedienelemente mindestens 3 : 1.</li>
          <li><strong>Struktur:</strong> Überschriften, Landmarks (Kopf, Navigation, Inhalt, Fußzeile), Listen und Tabellen sind semantisch ausgezeichnet. Jede Seite hat einen eigenen Titel.</li>
          <li><strong>Formulare:</strong> Jedes Feld hat ein sichtbares Label. Fehler werden beim Feld genannt, oben zusammengefasst und die Zusammenfassung bekommt den Fokus.</li>
          <li><strong>Formeln:</strong> Jede Spielaufgabe hat zusätzlich einen ausformulierten deutschen Text für Screenreader (z. B. „3 mal 10 hoch 8“). Lösungswege und die Lernen-Seite enthalten MathML.</li>
          <li><strong>Rückmeldungen</strong> im Spiel („Richtig“, „Falsch“, Lösung) werden Screenreadern automatisch vorgelesen.</li>
          <li><strong>Bilder und Video:</strong> Bilder haben Alternativtexte. Die Bewegungsmarke hat eine ausführliche Textbeschreibung. Das Video hat keinen Ton und startet nur auf Klick.</li>
          <li><strong>Bewegung und Ton:</strong> Animationen werden abgeschaltet, wenn du im Betriebssystem „Bewegung reduzieren“ eingestellt hast. Die Website spielt keine Töne ab.</li>
          <li><strong>Zoom und Handy:</strong> Die Seite funktioniert ab 320 Pixel Breite und bei 400 % Zoom ohne seitliches Scrollen.</li>
          <li><strong>Sprache:</strong> Die Seite ist als Deutsch (Österreich) ausgezeichnet. Wir schreiben in kurzen Sätzen und erklären Fachbegriffe.</li>
        </ul>

        <h2>3. Nicht barrierefreie Inhalte</h2>
        <p>Die folgenden Inhalte sind nicht oder nur eingeschränkt barrierefrei:</p>
        <ul>
          <li>
            <strong>Zeitlimit in der Blitzrunde:</strong> Die Blitzrunde dauert genau 60 Sekunden und lässt sich nicht
            verlängern. Das Zeitlimit ist der Kern dieses Wettbewerbs; WCAG erlaubt solche Zeitlimits
            (Erfolgskriterium 2.2.1, Ausnahme „Echtzeit/wesentlich“). Zehn Sekunden vor Schluss wird ein Hinweis
            vorgelesen. <strong>Alternative:</strong> Das <Link to="/spielen">Training</Link> und die Tageschallenge
            haben kein Zeitlimit.
          </li>
          <li>
            <strong>Mathematische Formeln in Lösungswegen und auf der Lernen-Seite:</strong> Diese sind als MathML
            hinterlegt. Ob MathML gut vorgelesen wird, hängt vom Screenreader ab (bei NVDA z. B. mit der
            Erweiterung MathCAT). Für die Aufgaben selbst gibt es immer einen deutschen Vorlesetext, für das
            Ergebnis ebenfalls.
          </li>
          <li>
            <strong>Breite Formeln auf kleinen Bildschirmen</strong> lassen sich innerhalb ihres Kastens seitlich
            scrollen. Der Kasten ist dann per Tastatur erreichbar.
          </li>
        </ul>

        <h2>4. Erstellung dieser Erklärung</h2>
        <p>
          Diese Erklärung wurde am <strong>{CREATED}</strong> erstellt. Grundlage ist eine{" "}
          <strong>Selbstbewertung</strong> durch {company.name}:
        </p>
        <ul>
          <li>automatisierte Prüfung aller Seiten mit <strong>axe-core</strong> (Regeln für WCAG 2.0, 2.1 und 2.2, Stufen A und AA) in Chrome, jeweils in Desktop-Breite (1440 px) und Handy-Breite (375 px und 320 px);</li>
          <li>Prüfung auf seitliches Überlaufen der Seiten bei 375 px Breite (Umbruch, WCAG 1.4.10);</li>
          <li>Nachrechnen aller Farbkontraste nach der WCAG-Formel;</li>
          <li>manuelle Prüfung aller Seiten: Bedienung nur mit der Tastatur, Prüfung mit dem Werkzeug WAVE und Vergrößerung auf 200 % und 400 % – ohne Probleme;</li>
          <li>Durchspielen von Training, Tageschallenge und Ranking mit automatisierter Prüfung in jedem Zwischenzustand (Hinweis geöffnet, Lösung angezeigt).</li>
        </ul>
        <p>
          Automatische Werkzeuge finden nur einen Teil der möglichen Barrieren. Eine Prüfung durch Menschen mit
          Behinderungen hat bisher nicht stattgefunden.
        </p>

        <h2>5. Feedback und Kontakt</h2>
        <p>
          Bist du auf eine Barriere gestoßen, oder brauchst du einen Inhalt in einer anderen Form? Schreib uns an{" "}
          <a href={"mailto:" + company.email + "?subject=Barriere%20auf%20approxon"}>{company.email}</a> oder nutze die{" "}
          <Link to="/kontakt">Kontaktseite</Link> (Thema „Barriere melden“). Bitte nenne die Seite und beschreibe kurz das
          Problem. Wir antworten so schnell wie möglich, spätestens innerhalb von zwei Monaten.
        </p>

        <h2>6. Durchsetzungsverfahren</h2>
        <p>
          Wenn du mit unserer Antwort nicht zufrieden bist, kannst du dich an folgende Stellen wenden:
        </p>
        <ul>
          <li>
            <strong>Schlichtungsverfahren nach dem Bundes-Behinderten{"­"}gleichstellungs{"­"}gesetz (BGStG)</strong> beim
            Sozialministeriumservice – kostenlos, bevor eine Klage wegen Diskriminierung möglich ist:{" "}
            <a href="https://www.sozialministeriumservice.at" target="_blank" rel="noreferrer">sozialministeriumservice.at<span className="visually-hidden"> (öffnet in neuem Tab)</span></a>.
          </li>
          <li>
            <strong>Marktüberwachung nach dem Barrierefreiheitsgesetz (BaFG):</strong> zuständige Behörde ist ebenfalls
            das Sozialministeriumservice.
          </li>
          <li>
            Zur Information: Für Websites öffentlicher Stellen ist nach dem WZG die Beschwerdestelle der{" "}
            Österreichischen Forschungs{"­"}förderungs{"­"}gesellschaft (FFG) zuständig. Für Approxon als privates
            Unternehmen gilt sie nicht.
          </li>
        </ul>
      </div>
    </Page>
  );
}
