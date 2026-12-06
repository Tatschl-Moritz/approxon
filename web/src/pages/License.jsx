import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import { company, LAST_UPDATED } from "../data/company.js";

export default function License() {
  return (
    <Page
      title="Lizenz- und Geschäftsbedingungen"
      heading="Lizenz & AGB"
      eyebrow="Endnutzer-Lizenzvertrag (EULA)"
      lead={"Was du mit Approxon darfst, was bei uns bleibt und wofür wir haften. Stand: " + LAST_UPDATED + "."}
    >
      <nav aria-label="Inhalt dieser Seite" className="card" style={{ maxWidth: "46rem", marginBottom: "2rem" }}>
        <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Inhalt</h2>
        <ol>
          <li><a href="#geltung">Geltungsbereich und Vertragspartner</a></li>
          <li><a href="#produkt">Vertragsgegenstand</a></li>
          <li><a href="#rechte-nutzer">Welche Rechte du mit dem Kauf erwirbst</a></li>
          <li><a href="#verboten">Was nicht erlaubt ist</a></li>
          <li><a href="#rechte-firma">Rechte, die bei Approxon Labs bleiben</a></li>
          <li><a href="#nickname">Ranking und Nickname</a></li>
          <li><a href="#preis">Preise, Vertragsschluss, Rücktrittsrecht</a></li>
          <li><a href="#gewaehr">Gewährleistung und Verfügbarkeit</a></li>
          <li><a href="#haftung">Haftungsbeschränkung</a></li>
          <li><a href="#ende">Laufzeit und Beendigung</a></li>
          <li><a href="#recht">Anwendbares Recht, Gerichtsstand, Beschwerden</a></li>
        </ol>
      </nav>

      <div className="prose">
        <h2 id="geltung">1. Geltungsbereich und Vertragspartner</h2>
        <p>
          Diese Bedingungen gelten für die Nutzung der Lernsoftware „Approxon“ (Web-App) und den Kauf von
          „Approxon Pro“. Vertragspartner ist die {company.name}, {company.street}, {company.zip} {company.city}
          (siehe <Link to="/impressum">Impressum</Link>). Abweichende Bedingungen von Kund:innen gelten nicht.
        </p>
        <p>
          „Verbraucher:innen“ sind Personen, die Approxon nicht für ihr Unternehmen nutzen (§ 1 KSchG).
          Zwingende Verbraucherschutzrechte bleiben von diesen Bedingungen immer unberührt.
        </p>

        <h2 id="produkt">2. Vertragsgegenstand</h2>
        <ul>
          <li><strong>Approxon (gratis):</strong> Training, Blitzrunde, Tageschallenge, Ranking und die Lernen-Seite mit allen Grundlagenthemen auf vier Niveaus (Einstieg, Matura, Uni, Experimentalphysik 1).</li>
          <li><strong>Approxon Pro (Einmalkauf):</strong> zusätzliche Themenpakete (derzeit Elektrodynamik, Thermodynamik, Quantenphysik) sowie künftige Pro-Themen ohne Aufpreis.</li>
        </ul>
        <p>
          Approxon Pro ist ein <strong>digitaler Inhalt</strong>. Es wird kein Datenträger geliefert. Pro-Inhalte
          beeinflussen das Ranking nicht.
        </p>

        <h2 id="rechte-nutzer">3. Welche Rechte du mit dem Kauf erwirbst</h2>
        <p>Mit dem Kauf von Approxon Pro erhältst du ein</p>
        <ul>
          <li><strong>nicht exklusives</strong>,</li>
          <li><strong>nicht übertragbares und nicht unterlizenzierbares</strong>,</li>
          <li><strong>zeitlich unbefristetes</strong> und</li>
          <li><strong>persönliches</strong> Nutzungsrecht (Werknutzungsbewilligung im Sinne des § 24 Abs. 1 UrhG),</li>
        </ul>
        <p>
          die Pro-Funktionen für eigene Lern- und Übungszwecke auf deinen eigenen Geräten zu nutzen. Erlaubt sind
          auch die Nutzung im Rahmen deines Studiums oder deiner Ausbildung sowie die Weitergabe einzelner, selbst
          gelöster Aufgaben an deine Lerngruppe zu Lernzwecken.
        </p>
        <p>
          Für Schulen, Hochschulen und Unternehmen (z. B. Nutzung durch ganze Klassen oder Teams) bieten wir
          gesonderte Mehrplatzlizenzen an. Bitte <Link to="/kontakt">kontaktiere uns</Link>.
        </p>

        <h2 id="verboten">4. Was nicht erlaubt ist</h2>
        <ul>
          <li>den Lizenzschlüssel weiterzugeben, zu verkaufen, zu vermieten oder öffentlich zu teilen;</li>
          <li>die Aufgabenbibliothek, Texte oder Grafiken systematisch auszulesen („Scraping“), zu vervielfältigen oder in eigene Produkte zu übernehmen;</li>
          <li>Bots, Skripte oder andere Automatisierung im Ranking einzusetzen oder Ergebnisse zu manipulieren;</li>
          <li>die Software zu dekompilieren oder zurückzuentwickeln, soweit dies nicht nach § 40e UrhG (z. B. zur Herstellung der Interoperabilität oder zur Fehlerbehebung) zwingend erlaubt ist;</li>
          <li>Urheberrechts- und Markenhinweise zu entfernen oder zu verändern.</li>
        </ul>

        <h2 id="rechte-firma">5. Rechte, die bei Approxon Labs bleiben</h2>
        <p>Mit dem Kauf erwirbst du <strong>kein Eigentum</strong> an der Software. Bei der {company.name} verbleiben insbesondere:</p>
        <ul>
          <li>alle <strong>Werknutzungsrechte</strong> am Quellcode, an der Benutzeroberfläche, den Texten, Grafiken und Animationen (UrhG). Urheber ist {company.ceo}, der sie der {company.name} ausschließlich eingeräumt hat (siehe <Link to="/medien">Medien & Lizenzen</Link>);</li>
          <li>das <strong>Schutzrecht des Datenbankherstellers</strong> an der Aufgabenbibliothek (§§ 76c ff. UrhG);</li>
          <li>die Rechte an den <strong>Marken</strong> „Approxon“ (Wortbildmarke, Mustermarke und Bewegungsmarke) sowie am Unternehmenskennzeichen;</li>
          <li>das Recht, Approxon weiterzuentwickeln, Funktionen zu ändern und neue Inhalte hinzuzufügen. Bereits gekaufte Pro-Themen nehmen wir dir nicht weg;</li>
          <li>das Recht, Ranking-Einträge zu entfernen, die gegen Punkt 4 oder Punkt 6 verstoßen.</li>
        </ul>
        <p>
          Bestandteile von Dritten (z. B. Open-Source-Bibliotheken und Schriftarten) unterliegen ihren eigenen
          Lizenzen. Diese findest du unter <Link to="/medien">Medien & Lizenzen</Link>.
        </p>

        <h2 id="nickname">6. Ranking und Nickname</h2>
        <p>
          Dein Nickname darf keine Rechte Dritter verletzen und nicht beleidigend, diskriminierend oder irreführend
          sein (z. B. kein fremder Klarname, keine fremde Marke). Mit dem Eintragen räumst du uns das einfache,
          unentgeltliche Recht ein, Nickname und Ergebnis in der öffentlichen Bestenliste anzuzeigen, solange
          der Eintrag gespeichert ist (siehe <Link to="/datenschutz">Datenschutz</Link>).
        </p>

        <h2 id="preis">7. Preise, Vertragsschluss, Rücktrittsrecht</h2>
        <p>
          Approxon Pro kostet einmalig <strong>{company.proPrice} €</strong> inklusive 20 % Umsatzsteuer.
          Es gibt kein Abonnement und keine automatische Verlängerung. Der Vertrag kommt zustande, wenn du auf
          „Zahlungspflichtig bestellen“ klickst und wir die Bestellung bestätigen.
        </p>
        <h3>Rücktrittsrecht für Verbraucher:innen</h3>
        <p>
          Grundsätzlich kannst du binnen <strong>14 Tagen</strong> ohne Angabe von Gründen vom Vertrag zurücktreten
          (§ 11 FAGG). Die Frist beginnt mit dem Vertragsabschluss. Für den Rücktritt genügt eine eindeutige
          Erklärung, z. B. per E-Mail an {company.email}.
        </p>
        <p>
          <strong>Vorzeitiges Erlöschen:</strong> Bei digitalen Inhalten erlischt das Rücktrittsrecht, wenn wir
          mit der Bereitstellung beginnen, nachdem du ausdrücklich zugestimmt hast, dass wir vor Ablauf der
          Rücktrittsfrist beginnen, und du bestätigt hast, dass du dadurch dein Rücktrittsrecht verlierst
          (§ 18 Abs. 1 Z 11 FAGG). Diese Zustimmung holen wir beim Kauf gesondert ein. Wir bestätigen sie dir
          per E-Mail.
        </p>

        <h2 id="gewaehr">8. Gewährleistung und Verfügbarkeit</h2>
        <p>
          Für Verbraucher:innen gilt die gesetzliche Gewährleistung für digitale Leistungen nach dem
          Verbrauchergewährleistungsgesetz (VGG). Wir stellen außerdem die für die Funktion nötigen Updates bereit.
        </p>
        <p>
          Die Online-Funktionen (Ranking, Tageschallenge) betreiben wir mit größtmöglicher Sorgfalt. Wartung,
          Störungen bei Dritten (z. B. Hoster) oder höhere Gewalt können zu kurzen Unterbrechungen führen.
          Das Training funktioniert auch ohne Server.
        </p>
        <p>
          Approxon arbeitet bewusst mit <strong>Näherungswerten und Toleranzen</strong>. Die Aufgaben dienen dem
          Üben. Sie ersetzen keine Lehrveranstaltung, kein Lehrbuch und keine exakten Berechnungen.
        </p>

        <h2 id="haftung">9. Haftungsbeschränkung</h2>
        <ol>
          <li>
            Wir haften <strong>unbeschränkt</strong> für Schäden aus Vorsatz und grober Fahrlässigkeit sowie
            für Personenschäden (Verletzung von Leben, Körper oder Gesundheit).
          </li>
          <li>
            Für <strong>leichte Fahrlässigkeit</strong> haften wir nicht. Gegenüber Verbraucher:innen gilt dieser
            Ausschluss nicht für Personenschäden (§ 6 Abs. 1 Z 9 KSchG).
          </li>
          <li>
            Gegenüber <strong>Unternehmer:innen</strong> ist unsere Haftung zusätzlich mit dem Kaufpreis begrenzt,
            und wir haften nicht für entgangenen Gewinn, Folgeschäden oder Datenverlust, soweit gesetzlich zulässig.
          </li>
          <li>
            Wir haften nicht für <strong>Prüfungs- oder Lernergebnisse</strong>. Ob du eine Prüfung bestehst,
            hängt nicht von Approxon ab.
          </li>
          <li>
            Für Inhalte <strong>externer Websites</strong>, auf die wir verlinken, sind deren Betreiber verantwortlich.
            Wir haben die Links bei der Aufnahme geprüft. Wenn uns rechtswidrige Inhalte bekannt werden,
            entfernen wir den Link.
          </li>
        </ol>

        <h2 id="ende">10. Laufzeit und Beendigung</h2>
        <p>
          Die Pro-Lizenz gilt unbefristet. Verstößt du schwerwiegend gegen Punkt 4 (z. B. Verkauf von
          Lizenzschlüsseln, Bots im Ranking), können wir die Lizenz nach vorheriger Abmahnung aus wichtigem Grund
          beenden. Solltest du die Nutzung beenden wollen, genügt es, Approxon nicht mehr zu verwenden.
          Stellen wir Approxon ein, informieren wir dich mindestens 3 Monate vorher.
        </p>

        <h2 id="recht">11. Anwendbares Recht, Gerichtsstand, Beschwerden</h2>
        <p>
          Es gilt österreichisches Recht unter Ausschluss des UN-Kaufrechts und der Verweisungsnormen.
          Für Verbraucher:innen mit gewöhnlichem Aufenthalt in einem anderen EU-Staat bleiben die zwingenden
          Schutzbestimmungen dieses Staates anwendbar. Gerichtsstand für Unternehmer:innen ist Wien. Für
          Verbraucher:innen gilt § 14 KSchG (Gericht an deinem Wohnsitz).
        </p>
        <p>
          Beschwerden richtest du bitte an <a href={"mailto:" + company.email}>{company.email}</a>.
          Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </div>
    </Page>
  );
}
