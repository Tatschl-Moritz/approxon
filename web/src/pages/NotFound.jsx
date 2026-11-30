import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";

export default function NotFound() {
  return (
    <Page title="Seite nicht gefunden" eyebrow="Fehler 404" lead="Diese Seite existiert nicht – nicht einmal ungefähr.">
      <Link to="/" className="btn btn-primary">Zur Startseite</Link>
    </Page>
  );
}
