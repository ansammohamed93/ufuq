import { Link } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import Reveal from "../components/Reveal.jsx";
import { useUnits } from "../hooks/useUnits.js";
import { useLang } from "../hooks/useLang.jsx";
import { homes } from "../lib/format.js";

export default function Types() {
  const { units } = useUnits();
  const { t, isAr } = useLang();

  return (
    <section className="section">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <p className="eyebrow">{t.areas.eyebrow}</p>
            <h2 className="h2">{t.areas.title}</h2>
          </div>
        </Reveal>
        <div className="types">
          {t.areas.items.map((item, i) => {
            const count = units.filter((u) => u.type === item.key).length;
            return (
              <Reveal className="type" key={item.key} delay={i * 90}>
                <Link to={`/properties?type=${item.key}`}>
                  <Photo name={item.img} />
                  <span className="type__row">
                    <span className="type__name">{item.name}</span>
                    <span className="type__count">{homes(count, isAr)}</span>
                  </span>
                  <span className="type__text">{item.text}</span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
