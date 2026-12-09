import { useMemo, useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { units } from "../content/units.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import UnitCard from "../components/UnitCard.jsx";
import "../styles/pages.css";

const TYPES = ["all", "apartment", "villa", "chalet", "duplex", "penthouse"];

export default function Listings() {
  const { t } = useLang();
  usePageTitle(t.listings.title);
  const [type, setType] = useState("all");

  const shown = useMemo(
    () => (type === "all" ? units : units.filter((u) => u.type === type)),
    [type]
  );

  return (
    <section className="page">
      <div className="container">
        <header className="page__head">
          <span className="eyebrow">{t.listings.eyebrow}</span>
          <h1>{t.listings.title}</h1>
          <p>{t.listings.subtitle}</p>
        </header>

        <div className="chips" role="group" aria-label={t.unit.type}>
          {TYPES.map((key) => (
            <button
              key={key}
              type="button"
              className={"chip " + (type === key ? "is-on" : "")}
              aria-pressed={type === key}
              onClick={() => setType(key)}
            >
              {key === "all" ? t.listings.allTypes : t.unit.types[key]}
            </button>
          ))}
        </div>

        <div className="units-grid">
          {shown.map((u, i) => (
            <UnitCard key={u.slug} unit={u} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
