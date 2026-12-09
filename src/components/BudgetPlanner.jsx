import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { units } from "../content/units.js";
import { RANGE, DEFAULT, plan, insideBudget, closestTo, money, clampToRange } from "../lib/budget.js";
import Icon from "./Icons.jsx";

const SLIDERS = [
  { key: "budget", label: "budget", range: RANGE.budget, format: (v, cur) => money(v) + " " + cur },
  { key: "down", label: "down", range: RANGE.down, format: (v) => v + "٪" },
  { key: "years", label: "years", range: RANGE.years, format: (v, cur, p) => v + " " + p.yearUnit },
];

export default function BudgetPlanner({ compact = false }) {
  const { t, isAr } = useLang();
  const p = t.planner;
  const [state, setState] = useState(DEFAULT);

  const result = useMemo(() => plan(state), [state]);
  const fits = useMemo(() => insideBudget(units, state.budget), [state.budget]);
  const closest = fits.length ? null : closestTo(units, state.budget);
  const title = (u) => (isAr ? u.titleAr : u.titleEn);

  const set = (key, value, range) => setState((s) => ({ ...s, [key]: clampToRange(value, range) }));

  return (
    <div className={"plan " + (compact ? "plan--compact" : "")}>
      <div className="plan__controls">
        {SLIDERS.map(({ key, label, range, format }) => {
          const value = state[key];
          const pct = ((value - range.min) / (range.max - range.min)) * 100;
          return (
            <label className="plan__slider" key={key}>
              <span className="plan__slider-head">
                <span>{p[label]}</span>
                <strong dir="ltr">{format(value, t.common.currency, p)}</strong>
              </span>
              <input
                type="range"
                min={range.min}
                max={range.max}
                step={range.step}
                value={value}
                onChange={(e) => set(key, Number(e.target.value), range)}
                style={{ "--pct": pct + "%" }}
                aria-label={p[label]}
              />
              <span className="plan__scale" dir="ltr">
                <span>{format(range.min, t.common.currency, p)}</span>
                <span>{format(range.max, t.common.currency, p)}</span>
              </span>
            </label>
          );
        })}
        <p className="plan__hint">{p.hint}</p>
      </div>

      <div className="plan__result">
        <div className="plan__monthly">
          <span>{p.monthly}</span>
          <strong dir="ltr">{money(result.monthly)} <i>{t.common.currency}</i></strong>
          <small>{p.monthlyNote}</small>
        </div>

        <dl className="plan__split">
          <div>
            <dt>{p.down}</dt>
            <dd dir="ltr">{money(result.downAmount)}</dd>
          </div>
          <div>
            <dt>{p.months}</dt>
            <dd dir="ltr">{result.months}</dd>
          </div>
        </dl>

        {fits.length > 0 && (
          <p className="plan__count">
            {fits.length === 1 ? p.countOne : p.count.replace("{count}", fits.length)}
          </p>
        )}

        {fits.length ? (
          <ul className="plan__fits">
            {fits.slice(0, compact ? 3 : 7).map((u) => (
              <li key={u.slug}>
                <Link to={"/units/" + u.slug}>
                  <span>{title(u)}</span>
                  <strong dir="ltr">{money(u.price)}</strong>
                  <Icon name="arrow" size={15} />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="plan__empty">
            <p className="plan__empty-title">{p.empty}</p>
            <p className="plan__empty-hint">{p.emptyHint}</p>
            {closest && (
              <Link className="plan__closest" to={"/units/" + closest.slug}>
                <span>{p.closest}</span>
                <strong>{title(closest)}</strong>
                <b dir="ltr">{money(closest.price)} {t.common.currency}</b>
              </Link>
            )}
          </div>
        )}

        <button type="button" className="plan__reset" onClick={() => setState(DEFAULT)}>
          {p.reset}
        </button>
      </div>
    </div>
  );
}
