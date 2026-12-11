import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { img } from "../lib/asset.js";
import { site } from "../content/site.js";
import "../styles/hero.css";

const SHOTS = ["hero-1.jpg", "hero-2.jpg", "hero-3.jpg"];

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <ScrollStage className="hero" height={330} label={h.title}>
      <div className="hero__shots">
        {SHOTS.map((src, i) => (
          <figure className={`hero__shot hero__shot--${i}`} key={src}>
            <img src={img(src)} alt="" fetchPriority={i === 0 ? "high" : "low"} decoding="async" />
          </figure>
        ))}
        <div className="hero__veil" />
      </div>

      <div className="hero__copy">
        <div className="hero__inner">
          <div className="hero__head">
            <p className="hero__kicker">{h.kicker}</p>
            <div className="hero__titleWrap">
              <span className="hero__frame" aria-hidden="true"><i /><i /><i /><i /></span>
              <h1 className="hero__title"><span>{h.title}</span></h1>
            </div>
          </div>
          <p className="hero__line">{h.line}</p>
          <div className="hero__actions">
            <Link className="btn btn--solid" to="/properties">{h.cta}</Link>
            <a className="btn btn--light" href={site.whatsapp} target="_blank" rel="noreferrer">{h.cta2}</a>
          </div>
        </div>
      </div>

      <ol className="hero__rail" aria-hidden="true">
        {h.shots.map((caption, i) => (
          <li key={caption}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <span />
            <span>{caption}</span>
          </li>
        ))}
      </ol>

      <div className="hero__cue" aria-hidden="true">
        <span>{h.scroll}</span>
        <i />
      </div>
    </ScrollStage>
  );
}
