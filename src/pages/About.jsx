import Photo from "../components/Photo.jsx";
import Contacts from "../components/Contacts.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/pages.css";

export default function About() {
  const { t } = useLang();
  usePageTitle(t.pages.about.title);

  return (
    <div className="container">
      <header className="page-head">
        <h1 className="page-head__title">{t.pages.about.title}</h1>
        <p className="lead">{t.pages.about.lead}</p>
      </header>

      <Reveal className="about-grid">
        <Photo name="architect.jpg" />
        <div style={{ display: "grid", gap: 18 }}>
          <p className="lead">{t.pages.about.p1}</p>
          <p className="lead">{t.pages.about.p2}</p>
          <ul className="principles">
            {t.pages.about.principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Contacts />
        </div>
      </Reveal>
    </div>
  );
}
