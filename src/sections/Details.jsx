import Photo from "../components/Photo.jsx";
import Parallax from "../motion/Parallax.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";

export default function Details() {
  const { t } = useLang();
  return (
    <section className="section">
      <div className="container">
        <Reveal className="sec-head">
          <div>
            <p className="eyebrow">{t.details.eyebrow}</p>
            <h2 className="h2">{t.details.title}</h2>
          </div>
        </Reveal>
        <div className="det">
          {t.details.items.map((item, i) => (
            <Reveal className="det__item" key={item.label} delay={i * 80}>
              <Parallax shift={i === 1 ? 70 : 40}>
                <Photo name={item.img} className="det__ph" />
              </Parallax>
              <p className="det__label">{item.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
