import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Price from "../components/Price.jsx";
import HeroStage from "../components/HeroStage.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import "../styles/home.css";

function money(value) {
  return value.toLocaleString("en-US");
}

export default function Home() {
  const { t, isAr } = useLang();
  const { isDark } = useTheme();
  const h = t.hero;
  const p = t.properties;
  const items = p.items;
  const sectionRef = useRef(null);

  const prices = items.map((u) => u.price);
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  const [budget, setBudget] = useState(high);
  // The input stays LTR in every browser and every language, so the thumb lands in the
  // same place everywhere. In Arabic the axis is mirrored: the maximum sits at the left end.
  const pct = isAr ? ((high - budget) / (high - low)) * 100 : ((budget - low) / (high - low)) * 100;

  const matches = useMemo(() => items.filter((u) => u.price <= budget), [items, budget]);
  const shown = matches.length ? matches[matches.length - 1] : null;
  const poster = import.meta.env.BASE_URL + (shown ? shown.img : items[0].img);

  return (
    <>
      <section className="hero" ref={sectionRef}>
        <div className="hero__sticky">
          <HeroStage
            sectionRef={sectionRef}
            dark={isDark}
            mirror={isAr}
            poster={poster}
            name={shown ? shown.title : ""}
            price={shown ? money(shown.price) + " " + t.common.currency : ""}
          />

          <div className="hero__copy container">
            <p className="eyebrow">{h.badge}</p>
            <h1 className="hero__title">
              {h.title}
              <em>{h.titleAccent}</em>
            </h1>
            <p className="hero__text">{h.text}</p>
            <div className="hero__actions">
              <Link className="btn btn--solid" to="/properties">
                {h.primaryCta}
              </Link>
              <a className="link" href={t.site.whatsapp} target="_blank" rel="noopener noreferrer">
                {h.secondaryCta}
              </a>
            </div>
          </div>

          <div className="hero__dock">
            <div className="container hero__dock-in">
              <div className="ruler">
                <div className="ruler__head">
                  <label className="ruler__label" htmlFor="budget">
                    {h.rulerLabel}
                  </label>
                </div>
                <div className="ruler__track">
                  <output
                    className="ruler__value"
                    htmlFor="budget"
                    style={{
                      left: pct + "%",
                      transform: pct < 12 ? "none" : pct > 88 ? "translateX(-100%)" : "translateX(-50%)",
                    }}
                  >
                    <Price value={budget} currency={t.common.currency} />
                  </output>
                  <input
                    id="budget"
                    className="ruler__input"
                    type="range"
                    min={low}
                    max={high}
                    step={100000}
                    value={isAr ? low + high - budget : budget}
                    onChange={(e) =>
                      setBudget(isAr ? low + high - Number(e.target.value) : Number(e.target.value))
                    }
                    aria-valuetext={budget.toLocaleString("en-US") + " " + t.common.currency}
                  />
                </div>
                <div className="ruler__scale">
                  <span>
                    {h.from} {money(low)}
                  </span>
                  <span>
                    {h.to} {money(high)}
                  </span>
                </div>
                <p className="ruler__count">
                  {matches.length === 0
                    ? h.none
                    : matches.length === 1
                      ? h.matchesOne
                      : matches.length + " " + h.matches}
                </p>
              </div>

              {shown ? (
                <article className="dockunit" key={shown.id}>
                  <p className="dockunit__eyebrow">{h.closest}</p>
                  <h2 className="dockunit__title">{shown.title}</h2>
                  <p className="dockunit__meta">
                    {shown.district} · {shown.area} {p.areaUnit} · {shown.beds} {p.bedsUnit} ·{" "}
                    {shown.baths} {p.bathsUnit}
                  </p>
                  <div className="dockunit__foot">
                    <p className="dockunit__price">
                      <Price value={shown.price} currency={t.common.currency} />
                    </p>
                    <Link className="btn btn--solid" to={"/properties/" + shown.id}>
                      {t.common.book}
                    </Link>
                  </div>
                </article>
              ) : (
                <p className="dockunit__empty">{h.none}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="books">
        <div className="container">
          <div className="books__head">
            <div>
              <p className="eyebrow">{p.eyebrow}</p>
              <h2 className="books__title">{p.title}</h2>
            </div>
            <Link className="link" to="/properties">
              {p.all}
            </Link>
          </div>
          <ul className="books__list">
            {items.slice(0, 4).map((u) => (
              <li key={u.id}>
                <Link className="books__row" to={"/properties/" + u.id}>
                  <span className="books__name">{u.title}</span>
                  <span className="books__spec">
                    {u.area} {p.areaUnit} · {u.beds} {p.bedsUnit}
                  </span>
                  <span className="books__price">
                    <Price value={u.price} currency={t.common.currency} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <img className="band__img" src={import.meta.env.BASE_URL + items[1].img} alt="" aria-hidden="true" />
        <p className="band__line">{p.note}</p>
      </section>
    </>
  );
}
