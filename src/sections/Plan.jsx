import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";

export default function Plan() {
  const { t } = useLang();
  return (
    <section className="section">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <p className="eyebrow">{t.plan.eyebrow}</p>
            <h2 className="h2">{t.plan.title}</h2>
          </div>
        </Reveal>
        <div className="plan">
          {t.plan.steps.map((step, i) => (
            <Reveal className="plan__step" key={step.title} delay={i * 90}>
              <span className="plan__num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="plan__title">{step.title}</h3>
              <p className="plan__text">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
