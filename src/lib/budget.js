// The budget planner's maths, in one place so the page, the tests and the copy
// can all point at the same numbers. No interest, no fees: see mathNote.
export const RANGE = {
  budget: { min: 2500000, max: 12000000, step: 100000 },
  down: { min: 10, max: 50, step: 5 },
  years: { min: 3, max: 15, step: 1 },
};

export const DEFAULT = { budget: 5000000, down: 20, years: 8 };

export const clampToRange = (value, { min, max, step }) => {
  const snapped = Math.round(value / step) * step;
  return Math.min(max, Math.max(min, snapped));
};

export function plan({ budget, down, years }) {
  const downAmount = Math.round((budget * down) / 100);
  const financed = Math.max(0, budget - downAmount);
  const months = Math.max(1, Math.round(years * 12));
  return {
    downAmount,
    financed,
    months,
    monthly: Math.round(financed / months),
  };
}

export function insideBudget(units, budget) {
  return units.filter((u) => u.price <= budget).sort((a, b) => b.price - a.price);
}

export function closestTo(units, budget) {
  if (!units.length) return null;
  return units.reduce((best, u) =>
    Math.abs(u.price - budget) < Math.abs(best.price - budget) ? u : best
  );
}

export const money = (n) => n.toLocaleString("en-US");
