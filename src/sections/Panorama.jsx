import { useRef } from "react";
import { useStageVar } from "../hooks/useScrollMotion.js";
import { useLang } from "../hooks/useLang.jsx";
import { img } from "../lib/asset.js";

export default function Panorama() {
  const { t } = useLang();
  const ref = useRef(null);
  useStageVar(ref);

  return (
    <section className="pano" ref={ref} aria-label={t.pano.title}>
      <img src={img("pano.jpg")} alt="" loading="lazy" decoding="async" />
      <div className="pano__veil" />
      <div className="pano__copy">
        <h2 className="pano__title">{t.pano.title}</h2>
        <p className="pano__cap">{t.pano.caption}</p>
      </div>
    </section>
  );
}
