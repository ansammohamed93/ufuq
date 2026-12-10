import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Contacts from "../components/Contacts.jsx";
import Price from "../components/Price.jsx";
import "../styles/pages.css";

export default function Property() {
  const { id } = useParams();
  const { t, setPageTitle, isAr } = useLang();
  const p = t.properties;
  const unit = p.items.find((u) => u.id === id);

  useEffect(() => {
    setPageTitle(unit ? unit.title + " | " + t.common.brand : null);
    return () => setPageTitle(null);
  }, [unit, setPageTitle, t.common.brand]);

  if (!unit) {
    return (
      <div className="container page">
        <div className="pagehead">
          <h1>{p.eyebrow}</h1>
        </div>
        <p style={{ marginBlockStart: 18 }}>
          <Link className="back" to="/properties">
            {p.backTo}
          </Link>
        </p>
      </div>
    );
  }

  const others = p.items.filter((u) => u.id !== unit.id).slice(0, 4);

  return (
    <div className="container page">
      <Link className="back" to="/properties">
        {p.backTo}
      </Link>

      <div className="pagehead" style={{ borderBlockEnd: 0, paddingBlockEnd: 0 }}>
        <h1>{unit.title}</h1>
        <p>
          {unit.district} · {unit.type}
        </p>
      </div>

      <div className="pdetail__grid">
        <div>
          <div className="pdetail__figure">
            <img src={import.meta.env.BASE_URL + unit.img} alt={unit.title} />
          </div>
          <p className="pdetail__lead">{unit.text}</p>
          <div className="pdetail__next">
            <p className="eyebrow">{p.priceLabel}</p>
            <p className="pdetail__price">
              <Price value={unit.price} currency={t.common.currency} />
            </p>
            <div className="pdetail__actions">
              <Link className="btn btn--solid" to="/contact">
                {t.common.book}
              </Link>
              <Contacts />
            </div>
          </div>
        </div>

        <dl className="pdetail__facts">
          <div>
            <dt>{p.area}</dt>
            <dd>
              {unit.area} {p.areaUnit}
            </dd>
          </div>
          <div>
            <dt>{p.beds}</dt>
            <dd>{unit.beds}</dd>
          </div>
          <div>
            <dt>{p.baths}</dt>
            <dd>{unit.baths}</dd>
          </div>
          <div>
            <dt>{p.ref}</dt>
            <dd>{unit.ref}</dd>
          </div>
        </dl>
      </div>

      <section className="section">
        <div className="section__head">
          <h2>{p.otherTitle}</h2>
          <Link className="link" to="/properties">
            {p.all}
          </Link>
        </div>
        {others.map((u, i) => (
          <Link key={u.id} className="prow" to={"/properties/" + u.id}>
            <span className="prow__idx">{String(i + 1).padStart(2, "0")}</span>
            <span className="prow__name">
              {u.title}
              <small>
                {u.district} · {u.type}
              </small>
            </span>
            <span className="prow__meta prow__meta--dur">
              {u.area} {p.areaUnit}
            </span>
            <span className="prow__meta">
              <Price value={u.price} currency={t.common.currency} />
            </span>
            <span className="prow__go" aria-hidden="true">
              {isAr ? "←" : "→"}
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
