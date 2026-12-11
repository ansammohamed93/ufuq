import { Link } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import Reveal from "../components/Reveal.jsx";
import { useUnits } from "../hooks/useUnits.js";
import { useLang } from "../hooks/useLang.jsx";
import { price } from "../lib/format.js";

export default function Availability() {
  const { units } = useUnits();
  const { t } = useLang();

  return (
    <section className="section">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <p className="eyebrow">{t.avail.eyebrow}</p>
            <h2 className="h2">{t.avail.title}</h2>
          </div>
        </Reveal>
        <div className="avail__head">
          <span>{t.avail.cols.unit}</span>
          <span>{t.avail.cols.area}</span>
          <span>{t.avail.cols.floor}</span>
          <span>{t.avail.cols.price}</span>
        </div>
        {units.map((unit) => (
          <Link className="avail__row" to={`/properties/${unit.id}`} key={unit.id}>
            <span className="avail__unit">
              <Photo name={unit.img} className="avail__thumb" />
              <span>
                <span className="avail__name">{t.units[unit.id].name}</span>
                <span className="avail__type">{t.units[unit.id].type}</span>
              </span>
            </span>
            <span className="ucard__meta">{unit.area} م²</span>
            <span className="ucard__meta">{unit.floor || "—"}</span>
            <span className="avail__price">
              <span className={`avail__status ${unit.status === "held" ? "avail__status--held" : ""}`}>
                <i className="avail__dot" />
                {t.avail.status[unit.status]}
              </span>
              <span>{price(unit.price, t.common.currency)}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
