# Approxon – Projektübergabe

Studienprojekt für **TU Wien, VU 280.A69 Daten- und Informatikrecht (WS 2026)**, Übung „Praxisbeispiel (Programmierbeispiel)“.
Ein fiktives Start-up verkauft Software über einen Webshop. **Abgabe: 06.12.2026, 23:59** als Link in TUWEL
(keine verspäteten Abgaben). Die Website muss bis Semesterende erreichbar bleiben.

Stand dieser Datei: 26.11.2026.

## Regeln für die Zusammenarbeit (vom Nutzer festgelegt – unbedingt einhalten)

- **Strikt nach der Angabe** (`Angabe/Angabe.txt`). Nichts machen, was nicht erlaubt ist.
- **An die Vorlesungsfolien halten** (`Angabe/scripten/.../Vorlesungsinhalte/*.pdf`, Text z. B. mit `pdftotext -layout`).
  Wo die Folien etwas **nicht** abdecken, das dem Nutzer **ausdrücklich sagen** (z. B. Impressum/§ 24–25 MedienG,
  § 5 ECG, § 14 UGB, § 63 GewO stehen nicht in den Folien). Cookies/§ 165 TKG 2021 stehen entgegen einer
  früheren Notiz hier **doch** in den Folien (Datenschutz.pdf, Folie 114–115 „Cookies").
- **KI-Nutzung ist erlaubt** (von der LVA bestätigt), für die Website sogar erwünscht.
- **Rechtstexte gemeinsam mit dem Nutzer** erarbeiten, Abschnitt für Abschnitt: Entwurf + Quelle (Folie/Gesetz) vorschlagen,
  der Nutzer entscheidet. Nicht allein fertig schreiben. Grund: Das ist der bewertete Teil, und es kann ein
  Abgabegespräch geben – der Nutzer muss alles erklären können.
- **Alles andere (Code, Design, Medien) darf komplett „gevibecodet“ werden.**
- Der Nutzer schreibt Deutsch; auf Deutsch antworten.
- **Lehrveranstaltungsunterlagen nie veröffentlichen**: `Angabe/` und `Experimentalpysik1/` (Folien, Angaben, Lösungen
  von Experimentalphysik 1, teils aus Tipler/Mosca, teils mit Namen von Personen) sind nur lokale Inspiration.
  Urheberrecht + Datenschutz. Nichts daraus wörtlich übernehmen; nur Themen/Formeln (Formeln und Fakten sind frei,
  siehe Folie „Urheberrecht – ungeschützt / Freihaltebedürfnis“). Steht in `.gitignore`.

## Aufgabe 0 – das Produkt

- **Approxon**: Lernspiel für Kopfrechnen und Abschätzen in Physik und Technik.
- **Firma**: Approxon Labs GmbH (fiktiv), Wien, Ein-Personen-Firma (seit 30.11.2026 – vorher 3 fiktive
  Mitarbeitende, auf Wunsch des Nutzers auf ihn allein reduziert). Alle Firmendaten zentral in `web/src/data/company.js`.
- **Geschäftsmodell**: Freemium. Gratis: alle Grundthemen + Ranking. **Approxon Pro** einmalig 9,99 € (inkl. 20 % USt),
  schaltet Pro-Themen (Elektrodynamik, Thermodynamik, Quantenphysik; ab Matura) frei. Pro zählt nie im Ranking.
  Kauf ist simuliert (Lizenzschlüssel im localStorage).
- **Niveaus**: Einstieg, Matura, Uni, **Experimentalphysik 1** (eigene Themen: Vektoren, Statistik, Kinematik, Dynamik,
  Gravitation, starre Körper, Fluide, Schwingungen/Wellen, Wärmelehre). E1 ist gratis (Entscheidung offen, ob Pro).
- **Bereiche**: Rechnen (nur Mathe) / Physik / Gemischt. Ranking und Tageschallenge je Kombination Niveau × Bereich.
- **Spielmodi**: Training (im Browser, mit Hinweis-Button und Rechenweg), Blitzrunde (60 s, Server prüft),
  Tageschallenge (10 Aufgaben/Tag, Server prüft). Hinweise **nur im Training** (Ranking-Fairness).
- **Lernen-Seite** (`/lernen`): Nachschlagewerk mit Regeln, Formeln, Konstanten, Größenordnungen; Filter + Suche.

## Stand der Aufgaben der Angabe

| Aufgabe | Stand |
|---|---|
| 1 Barrierefreiheit | Technik war fertig: axe-Test (WCAG 2.2 AA) auf allen Seiten fehlerfrei, Desktop/375 px (Hell/Dunkel-Umschalter seit 30.11.2026 entfernt, nur noch ein Modus – **axe-Test nach der Farb-/Theme-Änderung noch nicht neu gelaufen, bitte vor Abgabe wiederholen**). **Barrierefreiheitserklärung fehlt** (`web/src/pages/Accessibility.jsx` ist Platzhalter). Gliederung nach § 4 WZG laut Folien. Manueller Test (Tastatur, WAVE, ggf. NVDA) macht der Nutzer. |
| 2 Urheberrecht | Medien vorhanden (Bild, Video, Sounds, Schriften, Texte). **Seite „Medien & Lizenzen“ fehlt** (`Media.jsx` Platzhalter). |
| 3 Marke | `About.jsx` fertig: Wortbildmarke, Mustermarke „Wellenfeld“ (statt Klangmarke, seit 06.12.2026 – keine Sounds mehr auf der Website), Bewegungsmarke, Nizza-Klassen 9/41/42, Prüfung Wort/Bild/Farbe/Position/Form. **Offen:** TMview/EUIPO-Recherche durch den Nutzer (Platzhalter `company.trademarkCheck`); „Nizza 12. Ausgabe“ prüfen (vermutlich 13. Ausgabe seit 2026). |
| 4 Lizenz | `License.jsx` fertig (Werknutzungsbewilligung § 24 UrhG, § 40e UrhG, Haftung nach § 6 KSchG, FAGG-Rücktritt). **Mit neuem Umfang abgleichen** (Niveaus, E1, Lernen-Seite). |
| 5 Datenschutz | Cookie-Banner + gemockte Webanalyse (Matomo, nur Konsole) vorhanden. **Datenschutzerklärung fehlt** (`Privacy.jsx` Platzhalter). |
| 6 Gewerbe | Kontaktseite fertig (simuliertes Formular). **Impressum fehlt** (`Imprint.jsx` Platzhalter). Datenschutzhinweis am Kontaktformular ist ein TODO (gemeinsam formulieren). |

## Nächste Schritte (Reihenfolge)

1. **Datenschutzerklärung** gemeinsam (zuerst Hoster/Serverstandort vom Nutzer klären).
2. **Impressum** gemeinsam (echte Betreiberdaten vom Nutzer einholen).
3. **Barrierefreiheitserklärung** gemeinsam (nach manuellem Test des Nutzers, mit Datum und Methode).
4. **Medien & Lizenzen** gemeinsam.
5. Kleinigkeiten: Startseite und Shop sagen noch „6 Grundlagenthemen“ → aktualisieren; Nizza-Ausgabe; Lizenzseite abgleichen.
6. Optional: schwache Aufgabenvielfalt ausbauen (Uni-Formeln nur ~90 Varianten, Uni-Gleichungen 5, Gravitation/Wellen/Fluide in E1 wenig; Konstanten/Fermi sind feste Listen).
7. Git-Repository anlegen (Nutzer hat noch nicht zugestimmt – fragen), deployen, auf echter Adresse testen, Link in TUWEL abgeben.

## Was in die Datenschutzerklärung muss (Sammlung aus der Entwicklung)

- **Server/Hosting**: Bisher steht in `company.js` „Hetzner Online GmbH, Deutschland“ – **mit dem Nutzer klären**, wo der echte Server läuft.
- **Ranking (Backend, echte Verarbeitung!)**: gespeichert werden Nickname, Modus, Niveau, Bereich, Punkte, Anzahl, Dauer, Datum.
  Keine IP, keine E-Mail. Unbefristet gespeichert (bewusst, Zweck „Bestenliste aller Zeiten"), Löschung auf
  Anfrage über den echten Kontaktweg jederzeit möglich (Art. 17 DSGVO) – seit 30.11.2026 kein automatisches
  Löschen mehr, `deleteOldScores` wurde entfernt.
- **Rate-Limit**: IP-Adressen nur im Arbeitsspeicher, 1 Minute (`@fastify/rate-limit`). Fastify-Request-Logs sind aus.
- **Webserver-Logs** des echten Servers (nginx o. ä.) – mit dem Nutzer klären (Dauer, Inhalt).
- **localStorage (technisch notwendig / Einstellungen)**, Präfix `approxon:`: `consent`, `level`, `focus`,
  `nickname`, `dailyDone-<niveau>-<bereich>`, `license` (Demo-Pro).
- **Statistik (Einwilligung)**: gemockte Matomo-Analyse, nur nach Zustimmung im Banner (`web/src/lib/consent.js`).
- **Kontaktformular** und **Shop-Kasse**: simuliert, Eingaben verlassen den Browser nicht – trotzdem typische Prozesse
  beschreiben (Angabe verlangt das „auch wenn gemockt“).
- Keine externen Dienste: Schriften lokal (Fontsource), keine CDNs, keine Tracker.

## Was auf die Seite „Medien & Lizenzen“ muss

- Eigene Werke (erzeugt mit `tools/brand.py`, Mustermarke-SVGs von Hand – Skripte wurden mit KI geschrieben; Schöpferprinzip:
  ehrlich formulieren, dass bei KI-Unterstützung der Werkschutz fraglich ist, fremde Rechte aber keine bestehen):
  Wortbildmarke (SVG), Bildzeichen/Favicon, Bewegungsmarke (MP4/WebM + Poster), Bild „Teilchenspuren“ (WebP/JPG),
  Mustermarke (`approxon-mustermarke.svg` + `-kachel.svg`, Kachel als Streifen im Footer). Sounds/Klangmarke am 06.12.2026 komplett entfernt.
- Schriften (alle SIL Open Font License 1.1, lokal eingebunden): **Space Grotesk**, **Geist**, **Archivo** (breit, für
  die Startseiten-Überschrift), **JetBrains Mono**. Inter wurde entfernt.
- Bibliotheken: React, React Router, Framer Motion, Vite (MIT), **lucide-react** (ISC), **KaTeX** (MIT; ob die KaTeX-Schriften
  auch MIT sind, noch prüfen), Fastify, better-sqlite3.
- Texte: eigene Texte; Formeln/Konstanten auf der Lernen-Seite sind keine Werke (CODATA-Werte gerundet).
- Bewusst **nicht** verwendet: Schrift „Milker“ von tatschlmoritz.com (vermutlich nur private Nutzung) → stattdessen Archivo.

## Technik

```
web/      React 18 + Vite 5 (SPA, React Router). Seiten in web/src/pages, Layout/Komponenten in web/src/components
api/      Fastify 4 + better-sqlite3 (Ranking, Blitzrunde, Tageschallenge; Server erzeugt + prüft Aufgaben)
shared/   Aufgaben-Generator, von web UND api genutzt
          tasks.js (Niveaus, Bereiche, Themen, Templates), tasks-e1.js (Experimentalphysik 1),
          taskkit.js (Bausteine), tex.js (LaTeX-Formatierung), format.js, random.js
tools/    brand.py (Medien-Generator; brand.py läuft jetzt relativ zum Projekt, braucht
          ein Python-venv mit fonttools+brotli+Pillow und ffmpeg, siehe Kommentare im Skript)
tools/qa/ tasktest.mjs (Generator-Test), a11y.mjs (axe + Reflow in Chrome), db-memory.js (DB-Attrappe)
```

- **Design** angelehnt an tatschlmoritz.com (Seite des Nutzers): warmes Schwarz `#0f0e0c`, Creme `#ede8df`,
  Butter-Gelb `#f0dc8c` als einzige Akzentfarbe (UI **und** Marke), Mono-Labels in Versalien, riesige
  Archivo-Überschrift. Nur ein Farbmodus (dunkel), kein Hell/Dunkel-Umschalter mehr (seit 30.11.2026 entfernt,
  vorher Türkis/Violett als Markenfarben – komplett auf Gelb umgestellt, inkl. Logo, Bewegungsmarke, Favicon
  und Teilchenspuren-Bild über `tools/brand.py`). Der Farbverlauf-Text auf der About-Seite (Aufgabe 3, Marke)
  wurde entsprechend neu geschrieben – TMview/EUIPO-Recherche steht für die neue Farbe noch aus.
  Gedämpfte Grautöne wurden für WCAG aufgehellt (Inspo-Seite hatte nur 3,9:1 bzw. 3,4:1). Tokens in `web/src/styles.css`.
- **Formelsatz** mit KaTeX (`web/src/components/TeX.jsx`): Bei Aufgaben eigener deutscher Vorlesetext,
  sonst MathML. Breite Formeln scrollen und sind dann per Tastatur fokussierbar.
- **Jede Formel-Aufgabe** zeigt Formel UND eingesetzte Werte (Wunsch des Nutzers); Lösungsweg Schritt für Schritt;
  gerundete Werte mit ≈; Konstanten im Rechenweg = Konstanten in der Berechnung.
- **Aufgaben-Templates**: `T(levels, gen)`, Hilfen `formulaTask`, `convertTask`, `task`, Hinweis `H(text, tex)`.
  Jede Aufgabe braucht `hint`. Nach Änderungen immer `node tools/qa/tasktest.mjs` (muss 0 Fehler melden).
- **Datenbank-Migration** läuft automatisch beim API-Start (Spalten `level`, `focus` werden ergänzt).
- **Ranking-Sicherheit**: `publicTask()` schickt weder Lösung noch Hinweis an den Browser.

### Lokal starten (Windows)

```bash
cd web && npm install && npm run dev        # http://localhost:5173 (Proxy /api → 127.0.0.1:3001)
```

Die echte API braucht `better-sqlite3`; das kompiliert unter Windows ohne Build-Tools nicht. Für lokale Tests:
`api/` in einen Testordner kopieren, `src/db.js` durch `tools/qa/db-memory.js` ersetzen, `shared/` daneben kopieren,
`npm install fastify@4 @fastify/rate-limit@9`, `node src/server.js`. Auf dem Linux-Server: `cd api && npm install && npm start`
(Umgebungsvariablen `PORT`, `HOST`, `DB_PATH`).

### Prüfen

```bash
node tools/qa/tasktest.mjs                                   # Aufgaben-Generator
cd tools/qa && npm install && cd ../..                       # einmalig
cd web && npm run build && npx vite preview --port 4173      # in eigenem Terminal
MSYS_NO_PATHCONV=1 node tools/qa/a11y.mjs                    # alle Seiten, Desktop/Handy
```

`MSYS_NO_PATHCONV=1` ist in Git Bash nötig, sonst werden `/pfade` zu Windows-Pfaden. Chrome-Pfad notfalls mit `CHROME=…` setzen.

### Deploy (noch offen)

- `web/dist` statisch ausliefern, **SPA-Fallback** (alle unbekannten Pfade → `index.html`), sonst 404 bei `/impressum` usw.
- `/api` per Reverse-Proxy an die API (Standard `127.0.0.1:3001`). HTTPS.
- Geplante Adresse laut `company.js`: `https://approxon.tatschlmoritz.com`.

## Offene Fragen an den Nutzer

- Echter Hoster + Serverstandort, Webserver-Logs (für Datenschutz).
- Echte Betreiberdaten (Name, Adresse, E-Mail) für den Studienprojekt-Hinweis im Impressum (`company.realOperator`).
- Ergebnis der TMview/EUIPO-Recherche mit Datum.
- Soll E1 gratis bleiben oder Pro werden?
- Git-Repository anlegen und committen?
