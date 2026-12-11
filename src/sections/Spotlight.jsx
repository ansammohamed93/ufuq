import { Link } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import Parallax from "../motion/Parallax.jsx";
import Reveal from "../components/Reveal.jsx";
import { useUnits } from "../hooks/useUnits.js";
import { useLang } from "../hooks/useLang.jsx";
import { price } from "../lib/format.js";

export default function Spotlight() {
  const { units } = useUnits();
  const { t } = useLang();
  const unit = units.find((u) => u.id === "p3") || units[0];
  const copy = t.units[unit.id];

  return (
    <section className="section">
      <div className="container spot">
        <Parallax shift={54} className="spot__media">
          <Photo name={unit.img} />
        </Parallax>
        <Reveal className="spot__body">
          <p className="eyebrow">{t.spot.eyebrow}</p>
          <h2 className="spot__name">{copy.name}</h2>
          <p className="spot__text">{copy.text}</p>
          <dl className="spot__facts">
            <div>
              <dt>{t.spot.facts.area}</dt>
              <dd>{unit.area} م²</dd>
            </div>
            <div>
              <dt>{t.spot.facts.beds}</dt>
              <dd>{unit.beds}</dd>
            </div>
            <div>
              <dt>{t.spot.facts.baths}</dt>
              <dd>{unit.baths}</dd>
            </div>
            <div>
              <dt>{t.spot.facts.floor}</dt>
              <dd>{unit.floor || "—"}</dd>
            </div>
          </dl>
          <div className="spot__price">
            <b>{price(unit.price, t.common.currency)}</b>
            <Link className="btn btn--solid" to={`/properties/${unit.id}`}>{t.spot.cta}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
