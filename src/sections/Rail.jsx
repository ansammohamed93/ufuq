import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import UnitCard from "../components/UnitCard.jsx";
import Reveal from "../components/Reveal.jsx";
import { useUnits } from "../hooks/useUnits.js";
import { useLang } from "../hooks/useLang.jsx";

export default function Rail() {
  const { units } = useUnits();
  const { t } = useLang();
  const track = useRef(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = 0;

    const onDown = (e) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = 0;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.classList.add("is-dragging");
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      down = false;
      el.classList.remove("is-dragging");
    };
    const onClick = (e) => {
      if (moved > 8) {
        e.preventDefault();
        moved = 0;
      }
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("click", onClick, true);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("click", onClick, true);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <section className="section section--tight">
      <div className="container sec-head">
        <Reveal>
          <p className="eyebrow">{t.rail.eyebrow}</p>
          <h2 className="h2">{t.rail.title}</h2>
        </Reveal>
        <Link className="btn btn--text" to="/properties">{t.rail.all}</Link>
      </div>
      <div className="rail__track" ref={track}>
        {units.map((unit) => (
          <UnitCard key={unit.id} unit={unit} />
        ))}
      </div>
    </section>
  );
}
