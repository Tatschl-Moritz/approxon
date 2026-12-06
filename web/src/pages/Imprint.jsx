import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import { company, LAST_UPDATED } from "../data/company.js";

export default function Imprint() {
  return (
    <Page
      title="Impressum"
      heading="Impressum"
      eyebrow={"Offenlegung gemäß § 24 f MedienG, § 5 ECG, § 14 UGB, § 63 GewO · Stand: " + LAST_UPDATED}
      lead="Wer hinter Approxon steht und wie du uns rechtlich erreichst."
    >
      <div className="prose">
        <p>
          <strong>Medieninhaber, Herausgeber und für den Inhalt verantwortlich:</strong><br />
          {company.name}<br />
          {company.street}<br />
          {company.zip} {company.city}, {company.country}
        </p>

        <p>
          <strong>Unternehmensgegenstand:</strong> {company.purpose}<br />
          <strong>Geschäftsführung:</strong> {company.ceo}<br />
          <strong>Firmenbuchnummer:</strong> {company.fn} – {company.court}<br />
          <strong>UID-Nummer:</strong> {company.uid}
        </p>

        <p>
          <strong>E-Mail:</strong> <a href={"mailto:" + company.email}>{company.email}</a>
        </p>

        <p>
          <strong>Gewerbebehörde:</strong> {company.authority}<br />
          <strong>Mitglied der:</strong> {company.chamber}<br />
          <strong>Anzuwendende Rechtsvorschrift:</strong> Gewerbeordnung 1994 (abrufbar unter{" "}
          <a href="https://www.ris.bka.gv.at" target="_blank" rel="noreferrer">www.ris.bka.gv.at</a>),
          einsehbar bei der Gewerbebehörde.
        </p>

        <h2>Online-Streitbeilegung</h2>
        <p>
          Plattform der EU-Kommission zur Online-Streitbeilegung:{" "}
          <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noreferrer">
            ec.europa.eu/consumers/odr
          </a>. Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>

        <h2>Grundlegende Richtung (§ 25 MedienG)</h2>
        <p>
          Approxon ist ein Lernspiel-Webshop für Physik- und Technik-Aufgaben. Die Inhalte dienen der
          Information über und Bewerbung der eigenen Produkte; es findet keine redaktionelle Berichterstattung
          statt.
        </p>

        <h2>Beteiligungsverhältnisse (§ 25 MedienG)</h2>
        <p>{company.shareholders}.</p>

        <h2>Hinweis zum Studienprojekt</h2>
        <p>
          {company.realOperator.note} Diese Website ist trotzdem echt erreichbar; echter Betreiber ist{" "}
          {company.realOperator.name} (siehe E-Mail oben).
        </p>

        <p>
          Urheberrechtlich geschützte Inhalte dieser Website – Details zu verwendeten Medien und Lizenzen
          siehe <Link to="/medien">Medien &amp; Lizenzen</Link>.
        </p>
      </div>
    </Page>
  );
}
