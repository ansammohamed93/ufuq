import { useRef } from "react";
import { useStageVar } from "../hooks/useScrollMotion.js";

// A tall section that pins its content and writes --p from 0 to 1 while it scrolls.
export default function ScrollStage({ children, height = 280, className = "", id, label }) {
  const ref = useRef(null);
  useStageVar(ref);
  return (
    <section
      id={id}
      ref={ref}
      aria-label={label}
      className={`stage ${className}`.trim()}
      style={{ "--stage": `${height}vh` }}
    >
      <div className="stage__pin">{children}</div>
    </section>
  );
}
