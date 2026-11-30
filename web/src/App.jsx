import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Play from "./pages/Play.jsx";
import Learn from "./pages/Learn.jsx";
import Ranking from "./pages/Ranking.jsx";
import Shop from "./pages/Shop.jsx";
import About from "./pages/About.jsx";
import License from "./pages/License.jsx";
import Privacy from "./pages/Privacy.jsx";
import Imprint from "./pages/Imprint.jsx";
import Contact from "./pages/Contact.jsx";
import Accessibility from "./pages/Accessibility.jsx";
import Media from "./pages/Media.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    // reducedMotion="user": respektiert die Systemeinstellung "Bewegung reduzieren"
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="spielen" element={<Play />} />
          <Route path="lernen" element={<Learn />} />
          <Route path="ranking" element={<Ranking />} />
          <Route path="shop" element={<Shop />} />
          <Route path="about" element={<About />} />
          <Route path="lizenz" element={<License />} />
          <Route path="datenschutz" element={<Privacy />} />
          <Route path="impressum" element={<Imprint />} />
          <Route path="kontakt" element={<Contact />} />
          <Route path="barrierefreiheit" element={<Accessibility />} />
          <Route path="medien" element={<Media />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </MotionConfig>
  );
}
