import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { img } from "../lib/asset.js";

export default function Voices() {
  const { t } = useLang();
  return (
    <section className="section">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <p className="eyebrow">{t.voices.eyebrow}</p>
            <h2 className="h2">{t.voices.title}</h2>
          </div>
        </Reveal>
        <div className="voices">
          {t.voices.items.map((item, i) => (
            <Reveal className="voice" key={item.name} delay={i * 80}>
              <p className="voice__quote">“{item.quote}”</p>
              <div className="voice__who">
                <img src={img(item.img)} alt="" loading="lazy" decoding="async" />
                <span>
                  <span className="voice__name">{item.name}</span>
                  <span className="voice__role">{item.role}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
