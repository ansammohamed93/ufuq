import { useRef } from "react";
import { useViewVar } from "../hooks/useScrollMotion.js";

// Moves its children against the scroll by --shift pixels across the crossing.
export default function Parallax({ children, shift = 80, className = "", as: Tag = "div", style }) {
  const ref = useRef(null);
  useViewVar(ref);
  return (
    <Tag ref={ref} className={`parallax ${className}`.trim()} style={{ "--shift": `${shift}px`, ...style }}>
      {children}
    </Tag>
  );
}
