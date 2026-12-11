import { Link, useParams } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import UnitCard from "../components/UnitCard.jsx";
import Contacts from "../components/Contacts.jsx";
import Reveal from "../components/Reveal.jsx";
import { useUnits } from "../hooks/useUnits.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { img } from "../lib/asset.js";
import { price, beds } from "../lib/format.js";
import { site } from "../content/site.js";
import "../styles/pages.css";

export default function Property() {
  const { id } = useParams();
  const { units } = useUnits();
  const { t, isAr } = useLang();
  const unit = units.find((u) => u.id === id);
  usePageTitle(unit ? t.units[unit.id].name : t.pages.properties.title);

  if (!unit) {
    return (
      <div className="container" style={{ paddingBlock: 120 }}>
        <p className="lead">{t.pages.properties.empty}</p>
        <Link className="btn btn--ghost" to="/properties" style={{ marginBlockStart: 20 }}>{t.common.back}</Link>
      </div>
    );
  }

  const copy = t.units[unit.id];
  const others = units.filter((u) => u.id !== unit.id).slice(0, 3);

  return (
    <>
      <div className="unit-hero">
        <img src={img(unit.img)} alt="" />
        <div className="unit-hero__veil" />
        <div className="unit-hero__copy">
          <p className="unit-hero__meta">{copy.type} · {t.common.city}</p>
          <h1 className="unit-hero__title">{copy.name}</h1>
        </div>
      </div>

      <div className="container unit-body">
        <div>
          <p className="lead">{copy.text}</p>
          <dl className="unit-facts" style={{ marginBlockStart: 30 }}>
            <div><dt>{t.spot.facts.area}</dt><dd>{unit.area} م²</dd></div>
            <div><dt>{t.spot.facts.beds}</dt><dd>{beds(unit.beds, isAr)}</dd></div>
            <div><dt>{t.spot.facts.baths}</dt><dd>{unit.baths}</dd></div>
            <div><dt>{t.spot.facts.floor}</dt><dd>{unit.floor || "—"}</dd></div>
            <div><dt>{t.pages.property.status}</dt><dd>{t.avail.status[unit.status]}</dd></div>
          </dl>
        </div>

        <aside className="unit-side">
          <p className="unit-side__price">{price(unit.price, t.common.currency)}</p>
          <p className="unit-side__status">{t.avail.status[unit.status]} · {unit.area} م²</p>
          <a className="btn btn--solid" href={site.whatsapp} target="_blank" rel="noreferrer">{t.pages.property.cta}</a>
          <Contacts />
        </aside>
      </div>

      <div className="container gallery">
        {unit.gallery.map((name) => (
          <Photo key={name} name={name} />
        ))}
        <Photo name="u-living.jpg" />
      </div>

      <div className="container">
        <Reveal className="sec-head">
          <div>
            <p className="eyebrow">{t.pages.property.plan}</p>
            <h2 className="h2">{t.plan.title}</h2>
          </div>
        </Reveal>
        <div className="plan" style={{ paddingBlockEnd: 40 }}>
          {t.plan.steps.map((step, i) => (
            <Reveal className="plan__step" key={step.title} delay={i * 80}>
              <span className="plan__num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="plan__title">{step.title}</h3>
              <p className="plan__text">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="container other">
        <p className="eyebrow" style={{ marginBlockEnd: 24 }}>{t.pages.property.others}</p>
        <div className="grid" style={{ paddingBlockStart: 0 }}>
          {others.map((u) => (
            <UnitCard key={u.id} unit={u} />
          ))}
        </div>
      </div>
    </>
  );
}
