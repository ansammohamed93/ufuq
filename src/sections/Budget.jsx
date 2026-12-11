import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import { useUnits } from "../hooks/useUnits.js";
import { useLang } from "../hooks/useLang.jsx";
import { price, beds } from "../lib/format.js";

const MIN = 2000000;
const MAX = 13000000;
const STEP = 250000;

export default function Budget() {
  const { units } = useUnits();
  const { t, isAr } = useLang();
  const [ceiling, setCeiling] = useState(8000000);

  const inRange = useMemo(() => units.filter((u) => u.price <= ceiling), [units, ceiling]);
  const nearest = useMemo(() => {
    const sorted = [...units].sort((a, b) => Math.abs(a.price - ceiling) - Math.abs(b.price - ceiling));
    return sorted[0];
  }, [units, ceiling]);

  const pick = inRange[inRange.length - 1] || nearest;

  return (
    <section className="section budget">
      <div className="container budget__grid">
        <div>
          <p className="eyebrow">{t.budget.eyebrow}</p>
          <h2 className="h2" style={{ marginBlock: "14px 12px" }}>{t.budget.title}</h2>
          <p className="lead">{t.budget.nearest}: {t.units[nearest.id].name}</p>
        </div>

        <div className="budget__panel">
          <p className="budget__hint">{t.budget.hint}</p>
          <p className="budget__num">{price(ceiling, t.common.currency)}</p>
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={STEP}
            value={ceiling}
            onChange={(e) => setCeiling(Number(e.target.value))}
            aria-label={t.budget.hint}
          />
          <p className="budget__count">
            {inRange.length === 0 ? t.budget.none : `${inRange.length} ${inRange.length === 1 ? t.budget.matchOne : t.budget.matches}`}
          </p>
          <Link className="budget__pick" to={`/properties/${pick.id}`}>
            <Photo name={pick.img} />
            <span>
              <span className="budget__pickname">{t.units[pick.id].name}</span>
              <span className="budget__pickmeta">
                {pick.area} م² · {beds(pick.beds, isAr)} · {price(pick.price, t.common.currency)}
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
