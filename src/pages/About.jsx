import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function About() {
  const { t } = useLang();
  const a = t.about;
  const s = t.services;
  const pr = t.process;

  return (
    <div className="container page">
      <div className="pagehead">
        <p className="eyebrow">{a.eyebrow}</p>
        <h1>{a.title}</h1>
      </div>

      <div className="about__grid">
        <p className="about__text">{a.text}</p>
        <ul className="features">
          {a.features.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <section className="section">
        <div className="section__head">
          <div>
            <p className="eyebrow">{s.eyebrow}</p>
            <h2 style={{ marginBlockStart: 8 }}>{s.title}</h2>
          </div>
          <p style={{ fontSize: "0.84rem", color: "var(--ink-soft)", maxWidth: "24rem" }}>{s.subtitle}</p>
        </div>
        <ul className="features" style={{ marginBlockStart: "clamp(18px, 2.6vw, 28px)" }}>
          {s.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        {s.note ? (
          <p style={{ marginBlockStart: 14, fontSize: "0.8rem", color: "var(--ink-faint)" }}>{s.note}</p>
        ) : null}
      </section>

      {pr && pr.steps ? (
        <section className="section">
          <div className="section__head">
            <div>
              <p className="eyebrow">{pr.eyebrow}</p>
              <h2 style={{ marginBlockStart: 8 }}>{pr.title}</h2>
            </div>
            <p style={{ fontSize: "0.84rem", color: "var(--ink-soft)", maxWidth: "24rem" }}>{pr.subtitle}</p>
          </div>
          <ol className="steps">
            {pr.steps.map((step, i) => (
              <li key={typeof step === "string" ? step : step.title}>
                <span className="steps__num">{i + 1}</span>
                <div>
                  <h3>{typeof step === "string" ? step : step.title}</h3>
                  {typeof step === "string" ? null : <p>{step.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </div>
  );
}
