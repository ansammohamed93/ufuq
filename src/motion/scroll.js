// One scroll listener for the whole page: every moving element registers a read
// function and gets called once per frame.
const readers = new Set();
let frame = 0;

function tick() {
  frame = 0;
  readers.forEach((read) => read());
  if (readers.size) frame = requestAnimationFrame(tick);
}

export function onFrame(read) {
  readers.add(read);
  if (!frame) frame = requestAnimationFrame(tick);
  return () => {
    readers.delete(read);
    if (!readers.size && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

export const prefersReduced = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

// How far a pinned section has been scrolled through: 0 at the start, 1 when the
// distance it holds is used up.
export function stageProgress(el) {
  const rect = el.getBoundingClientRect();
  const span = rect.height - window.innerHeight;
  if (span <= 0) return 1;
  return clamp01(-rect.top / span);
}

// How far an element has crossed the viewport: 0 below, 1 above.
export function viewProgress(el) {
  const rect = el.getBoundingClientRect();
  const span = window.innerHeight + rect.height;
  if (span <= 0) return 0;
  return clamp01((window.innerHeight - rect.top) / span);
}

// Writes the value to a CSS variable, and only when it changed.
export function paint(el, name, value) {
  const next = value.toFixed(3);
  if (el.dataset[name] === next) return;
  el.dataset[name] = next;
  el.style.setProperty(`--${name}`, next);
}
