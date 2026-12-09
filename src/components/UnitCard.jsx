import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { money } from "../lib/budget.js";
import Icon from "./Icons.jsx";

export default function UnitCard({ unit, index = 0 }) {
  const { t, isAr } = useLang();
  const l = t.listings;
  const badge = isAr ? unit.badge : unit.badgeEn;

  return (
    <article className="unit-card" style={{ "--i": index }}>
      <Link to={"/units/" + unit.slug} className="unit-card__media">
        <img src={unit.photo} alt={isAr ? unit.titleAr : unit.titleEn} loading="lazy" />
        {badge ? <span className="unit-card__badge">{badge}</span> : null}
        <span className="unit-card__ref" dir="ltr">{unit.ref}</span>
      </Link>
      <div className="unit-card__body">
        <h3>{isAr ? unit.titleAr : unit.titleEn}</h3>
        <ul className="unit-card__meta">
          <li><Icon name="area" size={15} /> <span dir="ltr">{unit.area}</span> {l.areaUnit}</li>
          <li><Icon name="bed" size={15} /> {unit.beds} {l.bedsUnit}</li>
          <li><Icon name="bath" size={15} /> {unit.baths} {l.bathsUnit}</li>
        </ul>
        <div className="unit-card__foot">
          <span className="unit-card__price" dir="ltr">{money(unit.price)} <i>{t.common.currency}</i></span>
          <Link to={"/units/" + unit.slug} className="unit-card__cta">{l.viewCta}</Link>
        </div>
      </div>
    </article>
  );
}
