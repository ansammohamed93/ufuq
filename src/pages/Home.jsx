import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { asset } from "../lib/asset.js";
import { units } from "../content/units.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import UnitCard from "../components/UnitCard.jsx";
import BudgetPlanner from "../components/BudgetPlanner.jsx";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import "../styles/home.css";

export default function Home() {
  const { t, isAr } = useLang();
  usePageTitle(null);
  const h = t.hero;

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">{h.badge}</span>
            <h1>
              {h.title}
              <em>{h.titleAccent}</em>
            </h1>
            <p className="hero__text">{h.text}</p>
            <div className="hero__actions">
              <Link to="/listings" className="btn btn--primary">{h.primaryCta}</Link>
              <a className="btn btn--ghost" href={"https://wa.me/" + site.whatsapp} target="_blank" rel="noopener noreferrer">
                {h.secondaryCta}
              </a>
            </div>
            <p className="hero__rating">
              <strong dir="ltr">{h.ratingValue}</strong>
              <span>{h.ratingLabel}</span>
              <span className="hero__rating-count">{h.ratingCount}</span>
            </p>
          </div>

          <figure className="hero__figure">
            <img src={asset("/img/hero.jpg")} alt={h.imageAlt} />
            <figcaption className="hero__card">
              <span>{h.cardLabel}</span>
              <strong>{h.cardTitle}</strong>
              <small>{h.cardMeta}</small>
              <b dir="ltr">{h.cardPrice}</b>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="band">
        <div className="container band__inner">
          {t.stats.map((s) => (
            <div className="band__item" key={s.label}>
              <strong dir="ltr">{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <header className="section__head">
              <span className="eyebrow">{t.listings.eyebrow}</span>
              <h2>{t.listings.title}</h2>
              <p>{t.listings.subtitle}</p>
            </header>
          </Reveal>
          <div className="units-grid">
            {units.slice(0, 3).map((u, i) => (
              <Reveal key={u.slug} delay={i * 60}>
                <UnitCard unit={u} index={i} />
              </Reveal>
            ))}
          </div>
          <div className="section__foot">
            <Link to="/listings" className="link-arrow">
              {t.common.browse} <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal>
            <header className="section__head">
              <span className="eyebrow">{t.planner.eyebrow}</span>
              <h2>{t.planner.title}</h2>
              <p>{t.planner.subtitle}</p>
            </header>
          </Reveal>
          <Reveal>
            <BudgetPlanner compact />
          </Reveal>
          <div className="section__foot">
            <Link to="/planner" className="link-arrow">
              {t.nav.planner} <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <header className="section__head">
              <span className="eyebrow">{t.services.eyebrow}</span>
              <h2>{t.services.title}</h2>
              <p>{t.services.subtitle}</p>
            </header>
          </Reveal>
          <div className="services-grid">
            {t.services.items.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <article className="service-card">
                  <span className="service-card__icon"><Icon name={s.icon} size={22} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="services-note">{t.services.note}</p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal>
            <header className="section__head">
              <span className="eyebrow">{t.process.eyebrow}</span>
              <h2>{t.process.title}</h2>
              <p>{t.process.subtitle}</p>
            </header>
          </Reveal>
          <ol className="steps">
            {t.process.steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step__num" dir="ltr">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <header className="section__head">
              <span className="eyebrow">{t.testimonials.eyebrow}</span>
              <h2>{t.testimonials.title}</h2>
              <p>{t.testimonials.ratingText}</p>
            </header>
          </Reveal>
          <div className="quotes">
            {t.testimonials.items.map((q, i) => (
              <Reveal key={q.name} delay={i * 60}>
                <figure className="quote">
                  <blockquote>{q.quote}</blockquote>
                  <figcaption>
                    <span className="quote__initials">{q.initials}</span>
                    <span>
                      <strong>{q.name}</strong>
                      <small>{q.tag}</small>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>{t.inquiry.title}</h2>
            <p>{t.inquiry.subtitle}</p>
          </div>
          <Link to="/contact" className="btn btn--primary">{t.common.requestVisit}</Link>
        </div>
      </section>
    </>
  );
}
