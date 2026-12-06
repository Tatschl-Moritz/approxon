import Page from "../components/Page.jsx";
import { company, LAST_UPDATED } from "../data/company.js";

export default function Privacy() {
  return (
    <Page
      title="Datenschutzerklärung"
      heading="Datenschutz"
      eyebrow="Information gemäß Art. 13 DSGVO"
      lead={"Was wir wirklich speichern, was nur simuliert ist, und wie du deine Rechte ausübst. Stand: " + LAST_UPDATED + "."}
    >
      <nav aria-label="Inhalt dieser Seite" className="card" style={{ maxWidth: "46rem", marginBottom: "2rem" }}>
        <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Inhalt</h2>
        <ol>
          <li><a href="#verantwortlicher">Verantwortlicher</a></li>
          <li><a href="#hosting">Hosting und Server-Logs</a></li>
          <li><a href="#ranking">Ranking-Daten</a></li>
          <li><a href="#ratelimit">Rate-Limiting</a></li>
          <li><a href="#localstorage">Lokale Speicherung im Browser</a></li>
          <li><a href="#statistik">Statistik/Analyse und Cookies</a></li>
          <li><a href="#kontaktformular">Kontaktformular</a></li>
          <li><a href="#shop">Shop und Kaufprozess</a></li>
          <li><a href="#rechte">Deine Rechte als betroffene Person</a></li>
          <li><a href="#beschwerde">Beschwerderecht</a></li>
          <li><a href="#drittland">Keine Datenweitergabe ins Ausland</a></li>
          <li><a href="#pflicht">Pflicht zur Bereitstellung und automatisierte Entscheidungen</a></li>
          <li><a href="#kontakt-ds">Kontakt für Datenschutzanfragen</a></li>
        </ol>
      </nav>

      <div className="prose">
        <h2 id="verantwortlicher">1. Verantwortlicher</h2>
        <p>
          Verantwortlich im Sinne der DSGVO für die Datenverarbeitung auf dieser Website ist die {company.name},{" "}
          {company.street}, {company.zip} {company.city}, {company.country}. E-Mail:{" "}
          <a href={"mailto:" + company.email}>{company.email}</a>.
        </p>
        <p>
          <strong>Hinweis zum Studienprojekt:</strong> {company.name} ist ein fiktives Unternehmen im Rahmen eines
          Studienprojekts der TU Wien (siehe Hinweisleiste oben auf jeder Seite). Die Website ist trotzdem echt
          erreichbar. Echter Betreiber ist {company.realOperator.name} (siehe E-Mail oben). Anfragen zu dieser
          Datenschutzerklärung und zu deinen Rechten richtest du an diese Adresse.
        </p>
        <p>
          Ein Datenschutzbeauftragter wurde nicht bestellt. Approxon verarbeitet keine besonderen Kategorien
          personenbezogener Daten und keine umfangreiche systematische Überwachung von Personen, eine
          verpflichtende Bestellung besteht daher nicht.
        </p>

        <h2 id="hosting">2. Hosting und Server-Logs</h2>
        <p>
          Diese Website wird auf einem Server der Hetzner Online GmbH betrieben ({company.hoster}; Rechenzentrum
          Nürnberg, Deutschland – innerhalb der EU). Hetzner ist unser Auftragsverarbeiter für den Serverbetrieb.
        </p>
        <p>
          Der Webserver und der Reverse-Proxy speichern <strong>keine</strong> Zugriffsprotokolle (Server-Logs)
          mit IP-Adressen. Das ist eine bewusste technische Entscheidung: Weder beim Aufruf der Website noch bei
          API-Anfragen wird deine IP-Adresse dauerhaft gespeichert. Zur kurzen, flüchtigen Verarbeitung von
          IP-Adressen beim Rate-Limiting siehe Abschnitt 4.
        </p>
        <p>
          Rechtsgrundlage für den Betrieb des Servers ist unser berechtigtes Interesse an einer funktionierenden,
          sicheren Website (Art. 6 Abs. 1 lit. f DSGVO). Da sich der Server in der EU befindet, findet keine
          Datenübermittlung in ein Drittland statt (siehe Abschnitt 11).
        </p>

        <h2 id="ranking">3. Ranking-Daten</h2>
        <p>
          Wenn du am Ranking, an der Blitzrunde oder an der Tageschallenge teilnimmst, speichert unser Server
          (nicht nur dein Browser) folgende Daten: Nickname (frei wählbar, muss kein echter Name sein),
          Spielmodus, Niveau, Bereich, erzielte Punkte, Anzahl richtiger/gesamter Aufgaben, Dauer der Session
          und Datum.
        </p>
        <p>
          Wir speichern <strong>keine IP-Adresse und keine E-Mail-Adresse</strong> zu diesen Einträgen. Dein
          Nickname wird öffentlich in der Bestenliste angezeigt (siehe auch <a href="/lizenz">Lizenz &amp; AGB</a>).
        </p>
        <p>
          Rechtsgrundlage ist die Erfüllung der von dir gewünschten Leistung – die Teilnahme am Ranking
          (Art. 6 Abs. 1 lit. b DSGVO).
        </p>
        <p>
          <strong>Speicherdauer:</strong> Die Bestenliste ist als dauerhafte „Bestenliste aller Zeiten" angelegt –
          genau das ist ihr Zweck, ein Vergleich der besten jemals erzielten Ergebnisse. Einträge werden deshalb
          nicht automatisch gelöscht. Du kannst die Löschung deines eigenen Eintrags jederzeit formlos über{" "}
          <a href={"mailto:" + company.realOperator.email}>{company.realOperator.email}</a> verlangen (Recht auf
          Löschung, Art. 17 DSGVO) – wir setzen das innerhalb eines Monats um. Approxon-Pro-Themen zählen nie
          im Ranking.
        </p>

        <h2 id="ratelimit">4. Rate-Limiting</h2>
        <p>
          Um Missbrauch (z. B. automatisierte Massenanfragen) zu verhindern, merkt sich unser Server für
          maximal eine Minute, wie viele Anfragen von einer IP-Adresse kommen. Diese Information liegt
          ausschließlich im Arbeitsspeicher, wird nie auf die Festplatte geschrieben und danach automatisch
          verworfen.
        </p>
        <p>
          Rechtsgrundlage ist unser berechtigtes Interesse an einem stabilen, missbrauchsfreien Betrieb
          (Art. 6 Abs. 1 lit. f DSGVO).
        </p>

        <h2 id="localstorage">5. Lokale Speicherung im Browser</h2>
        <p>
          Approxon setzt <strong>keine Cookies</strong>. Einige Einstellungen speichern wir aber im lokalen
          Speicher deines Browsers („localStorage“). Diese Daten bleiben auf deinem Gerät, werden nicht an
          unseren Server übertragen und wir können sie nicht auslesen. Rechtlich gilt für diese Speicherung
          dasselbe wie für Cookies (§ 165 Abs. 3 TKG 2021).
        </p>
        <div className="table-wrap">
          <table>
            <caption>Einträge im lokalen Speicher (alle mit dem Präfix „approxon:“)</caption>
            <thead>
              <tr><th scope="col">Eintrag</th><th scope="col">Zweck</th><th scope="col">Wann gesetzt</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row"><code>consent</code></th><td>Deine Auswahl im Datenschutz-Banner, damit wir nicht bei jedem Besuch erneut fragen</td><td>Sobald du im Banner wählst</td></tr>
              <tr><th scope="row"><code>level</code>, <code>focus</code></th><td>Zuletzt gewähltes Niveau und gewählter Bereich</td><td>Wenn du sie unter „Spielen“ änderst</td></tr>
              <tr><th scope="row"><code>nickname</code></th><td>Dein Nickname, damit du ihn beim nächsten Ranking-Eintrag nicht neu tippen musst</td><td>Wenn du ein Ergebnis einträgst</td></tr>
              <tr><th scope="row"><code>dailyDone-…</code></th><td>Merkt sich, dass du die heutige Tageschallenge (je Niveau und Bereich) schon gespielt hast</td><td>Nach einer Tageschallenge</td></tr>
              <tr><th scope="row"><code>license</code></th><td>Simulierter Lizenzschlüssel von Approxon Pro (Demo)</td><td>Nach einem simulierten Kauf</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Alle diese Einträge sind <strong>technisch notwendig</strong> für Funktionen, die du selbst ausdrücklich
          nutzt. Dafür ist keine Einwilligung nötig (§ 165 Abs. 3 TKG 2021). Rechtsgrundlage für die damit
          verbundene Verarbeitung ist Art. 6 Abs. 1 lit. b bzw. f DSGVO.
        </p>
        <p>
          <strong>Speicherdauer und Löschen:</strong> Die Einträge bleiben, bis du sie löschst. Das geht jederzeit
          über die Browser-Einstellungen („Websitedaten löschen“). Die Auswahl im Datenschutz-Banner kannst du
          zusätzlich über „Cookie-Einstellungen“ unten auf jeder Seite zurücksetzen.
        </p>

        <h2 id="statistik">6. Statistik/Analyse und Cookies</h2>
        <p>
          Beim ersten Besuch fragt dich ein Banner, ob wir die Nutzung der Website statistisch auswerten dürfen.
          „Nur notwendige“ und „Alle akzeptieren“ sind gleich gut erreichbar, nichts ist vorausgewählt.
        </p>
        <p>
          <strong>Im Studienprojekt ist die Statistik nur simuliert:</strong> Auch wenn du zustimmst, wird nichts an
          einen Server übertragen. Der Aufruf erscheint lediglich in der Entwicklerkonsole deines Browsers, um den
          Ablauf zu zeigen.
        </p>
        <p>
          In einer echten Produktivversion würden wir dafür ein <strong>selbst gehostetes Matomo</strong> auf unserem
          eigenen Server in der EU einsetzen, ohne Weitergabe an Dritte. Verarbeitet würden: aufgerufene Seiten,
          Zeitpunkt, Browser-Typ und Bildschirmgröße sowie die IP-Adresse in gekürzter Form (die letzten zwei Bytes
          entfernt), damit kein Personenbezug zu dir hergestellt werden kann. Zweck wäre, zu verstehen, welche
          Seiten und Spielmodi genutzt werden, um Approxon zu verbessern. Speicherdauer: 14 Monate.
        </p>
        <p>
          Rechtsgrundlage ist deine <strong>Einwilligung</strong> (Art. 6 Abs. 1 lit. a DSGVO, § 165 Abs. 3 TKG 2021).
          Ohne Einwilligung findet keine Statistik statt. Du kannst die Einwilligung jederzeit mit Wirkung für die
          Zukunft widerrufen – über „Cookie-Einstellungen“ unten auf jeder Seite (Art. 7 Abs. 3 DSGVO).
        </p>

        <h2 id="kontaktformular">7. Kontaktformular</h2>
        <p>
          Unsere <a href="/kontakt">Kontaktseite</a> ist Teil des Studienprojekts und bewusst simuliert: Deine
          Eingaben (Name, E-Mail, Nachricht) verlassen deinen Browser nicht und werden nicht übertragen,
          gespeichert oder von uns gelesen. Das Formular weist direkt darauf hin.
        </p>
        <p>
          In einer echten Produktivversion würden wir Name, E-Mail-Adresse und Nachrichtentext verarbeiten, um
          deine Anfrage zu beantworten. Rechtsgrundlage wäre unser berechtigtes Interesse an der Bearbeitung von
          Anfragen bzw. die Anbahnung eines Vertrags (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Diese Daten würden wir
          nur so lange speichern, wie es für die Bearbeitung deiner Anfrage nötig ist.
        </p>

        <h2 id="shop">8. Shop und Kaufprozess</h2>
        <p>
          Der <a href="/shop">Kaufprozess für Approxon Pro</a> ist vollständig simuliert: Es findet keine echte
          Zahlung statt, es werden keine echten Zahlungsdaten abgefragt, und deine Eingaben im Warenkorb/an der
          Kasse verlassen deinen Browser nicht. Nach dem simulierten Kauf wird lediglich lokal in deinem Browser
          vermerkt, dass Pro freigeschaltet ist (siehe Abschnitt 5, Schlüssel <code>license</code>).
        </p>
        <p>
          In einer echten Produktivversion würden Zahlungsdaten über einen externen, PCI-DSS-zertifizierten
          Zahlungsdienstleister abgewickelt (wir selbst würden keine Kartendaten speichern), und
          Rechnungsdaten würden aus steuerrechtlichen Gründen aufbewahrt (§ 132 BAO, Aufbewahrungspflicht
          7 Jahre).
        </p>

        <h2 id="rechte">9. Deine Rechte als betroffene Person</h2>
        <p>Du hast jederzeit das Recht auf:</p>
        <ul>
          <li><strong>Auskunft</strong> (Art. 15 DSGVO) über die zu dir gespeicherten Daten;</li>
          <li><strong>Berichtigung</strong> (Art. 16 DSGVO) unrichtiger Daten;</li>
          <li><strong>Löschung</strong> (Art. 17 DSGVO), z. B. deines Ranking-Eintrags (siehe Abschnitt 3);</li>
          <li><strong>Einschränkung der Verarbeitung</strong> (Art. 18 DSGVO);</li>
          <li><strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO) in einem strukturierten, gängigen,
            maschinenlesbaren Format;</li>
          <li><strong>Widerspruch</strong> (Art. 21 DSGVO) gegen Verarbeitungen, die auf berechtigtem Interesse
            beruhen;</li>
          <li><strong>Widerruf</strong> einer erteilten Einwilligung (z. B. der Statistik-Zustimmung) mit
            Wirkung für die Zukunft.</li>
        </ul>
        <p>
          Wir beantworten Anfragen grundsätzlich innerhalb eines Monats und kostenlos, außer bei offenkundig
          unbegründeten oder exzessiven Anträgen. Nutze dafür die Kontaktdaten in Abschnitt 13.
        </p>

        <h2 id="beschwerde">10. Beschwerderecht</h2>
        <p>
          Du hast außerdem das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Für Österreich
          ist das die Österreichische Datenschutzbehörde:
        </p>
        <p>
          Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Wien,{" "}
          <a href="https://www.dsb.gv.at" target="_blank" rel="noreferrer">www.dsb.gv.at</a>.
        </p>

        <h2 id="drittland">11. Keine Datenweitergabe ins Ausland</h2>
        <p>
          Wir setzen bewusst keine externen Dienste von Drittanbietern ein, die Daten verarbeiten könnten:
          Schriften sind lokal eingebunden (kein Google Fonts o. Ä.), es gibt keine CDNs und keine
          Tracking-Dienste Dritter. Der einzige externe Dienstleister ist unser Hoster (Hetzner, siehe
          Abschnitt 2), der sich innerhalb der EU befindet. Eine Übermittlung personenbezogener Daten in ein
          Drittland (außerhalb der EU/des EWR) findet nicht statt.
        </p>

        <h2 id="pflicht">12. Pflicht zur Bereitstellung und automatisierte Entscheidungen</h2>
        <p>
          Du bist weder gesetzlich noch vertraglich verpflichtet, uns personenbezogene Daten bereitzustellen.
          Ohne Nickname kannst du lediglich nicht am Ranking teilnehmen. Alle anderen Funktionen nutzt du ohne
          Angaben. Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet
          nicht statt.
        </p>

        <h2 id="kontakt-ds">13. Kontakt für Datenschutzanfragen</h2>
        <p>
          Für alle Anliegen zu dieser Datenschutzerklärung, zu deinen Rechten oder zur Löschung deiner Daten
          wende dich bitte an {company.realOperator.name}:{" "}
          <a href={"mailto:" + company.realOperator.email}>{company.realOperator.email}</a>.
        </p>
        <p className="hint">Stand dieser Datenschutzerklärung: {LAST_UPDATED}.</p>
      </div>
    </Page>
  );
}
