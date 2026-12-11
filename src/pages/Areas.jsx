import { Link } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import Reveal from "../components/Reveal.jsx";
import { useUnits } from "../hooks/useUnits.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/pages.css";

export default function Areas() {
  const { units } = useUnits();
  const { t } = useLang();
  usePageTitle(t.pages.areas.title);

  return (
    <div className="container">
      <header className="page-head">
        <h1 className="page-head__title">{t.pages.areas.title}</h1>
        <p className="lead">{t.pages.areas.lead}</p>
      </header>
      {t.areas.items.map((item, i) => {
        const count = units.filter((u) => u.type === item.key).length;
        return (
          <Reveal className="about-grid" key={item.key} delay={i * 60}>
            <Photo name={item.img} />
            <div style={{ display: "grid", gap: 16 }}>
              <p className="eyebrow">{count} {t.areas.unit}</p>
              <h2 className="h2">{item.name}</h2>
              <p className="lead">{item.text}</p>
              <Link className="btn btn--ghost" to={`/properties?type=${item.key}`} style={{ justifySelf: "start" }}>
                {t.common.more}
              </Link>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
