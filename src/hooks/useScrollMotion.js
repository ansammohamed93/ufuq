import { useEffect } from "react";
import { onFrame, paint, prefersReduced, stageProgress, viewProgress } from "../motion/scroll.js";

export function useStageVar(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      el.style.setProperty("--p", "0.3");
      return;
    }
    return onFrame(() => paint(el, "p", stageProgress(el)));
  }, [ref]);
}

export function useViewVar(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      el.style.setProperty("--v", "0.5");
      return;
    }
    return onFrame(() => paint(el, "v", viewProgress(el)));
  }, [ref]);
}
