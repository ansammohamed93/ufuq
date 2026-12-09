import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import { asset } from "../lib/asset.js";
import "../styles/pages.css";

export default function About() {
  const { t } = useLang();
  usePageTitle(t.about.title);
  const a = t.about;

  return (
    <section className="page">
      <div className="container">
        <header className="page__head">
          <span className="eyebrow">{a.eyebrow}</span>
          <h1>{a.title}</h1>
        </header>

        <div className="about-split">
          <figure className="about-split__media">
            <img src={asset("/img/about.jpg")} alt={a.imageAlt} loading="lazy" />
          </figure>
          <div className="about-split__copy">
            <p>{a.text}</p>
            <div className="band__inner band__inner--plain">
              {t.stats.map((s) => (
                <div className="band__item" key={s.label}>
                  <strong dir="ltr">{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="feature-grid">
          {a.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 50}>
              <article className="feature">
                <span className="feature__icon"><Icon name={f.icon} size={20} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <h2 className="section__title">{t.process.title}</h2>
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
  );
}
