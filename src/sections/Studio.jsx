import { Link } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import Parallax from "../motion/Parallax.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";

export default function Studio() {
  const { t } = useLang();
  return (
    <section className="section">
      <div className="container studio">
        <Parallax shift={40}>
          <Photo name="architect.jpg" />
        </Parallax>
        <Reveal className="studio__body">
          <p className="eyebrow">{t.studio.eyebrow}</p>
          <h2 className="h2">{t.studio.title}</h2>
          <p className="lead">{t.studio.text}</p>
          <Link className="btn btn--ghost" to="/about" style={{ justifySelf: "start" }}>{t.studio.cta}</Link>
        </Reveal>
      </div>
    </section>
  );
}
