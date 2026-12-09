import { Link, useParams, Navigate } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { units, findUnit } from "../content/units.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { money } from "../lib/budget.js";
import UnitCard from "../components/UnitCard.jsx";
import Icon from "../components/Icons.jsx";
import "../styles/pages.css";

export default function Unit() {
  const { slug } = useParams();
  const { t, isAr } = useLang();
  const unit = findUnit(slug);
  usePageTitle(unit ? (isAr ? unit.titleAr : unit.titleEn) : t.unit.notFound);

  if (!unit) {
    return (
      <section className="page">
        <div className="container page__head">
          <h1>{t.unit.notFound}</h1>
          <p>{t.unit.notFoundHint}</p>
          <Link to="/listings" className="btn btn--primary">{t.unit.back}</Link>
        </div>
      </section>
    );
  }

  const title = isAr ? unit.titleAr : unit.titleEn;
  const desc = isAr ? unit.descAr : unit.descEn;
  const features = isAr ? unit.featuresAr : unit.featuresEn;
  const others = units.filter((u) => u.slug !== unit.slug).slice(0, 3);
  const perMeter = Math.round(unit.price / unit.area);

  return (
    <section className="page unit-page">
      <div className="container">
        <Link to="/listings" className="back-link">
          <Icon name="arrow" size={16} /> {t.unit.back}
        </Link>

        <div className="unit-page__grid">
          <figure className="unit-page__media">
            <img src={unit.photo} alt={title} />
          </figure>

          <div className="unit-page__body">
            <span className="eyebrow" dir="ltr">{unit.ref}</span>
            <h1>{title}</h1>
            <p className="unit-page__price" dir="ltr">{money(unit.price)} <i>{t.common.currency}</i></p>
            <p className="unit-page__desc">{desc}</p>

            <dl className="facts">
              <div><dt>{t.unit.area}</dt><dd dir="ltr">{unit.area} {t.listings.areaUnit}</dd></div>
              <div><dt>{t.unit.beds}</dt><dd>{unit.beds}</dd></div>
              <div><dt>{t.unit.baths}</dt><dd>{unit.baths}</dd></div>
              <div><dt>{t.unit.type}</dt><dd>{t.unit.types[unit.type]}</dd></div>
              <div><dt>{t.unit.perMeter}</dt><dd dir="ltr">{money(perMeter)} {t.common.currency}</dd></div>
            </dl>

            <ul className="feature-list">
              {features.map((f) => (
                <li key={f}><Icon name="check" size={16} /> {f}</li>
              ))}
            </ul>

            <div className="unit-page__actions">
              <Link to="/contact" className="btn btn--primary">{t.unit.cta}</Link>
              <a
                className="btn btn--ghost"
                href={"https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(unit.ref + " · " + title)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.unit.whatsapp}
              </a>
            </div>
          </div>
        </div>

        <h2 className="unit-page__others-title">{t.unit.others}</h2>
        <div className="units-grid">
          {others.map((u, i) => (
            <UnitCard key={u.slug} unit={u} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
