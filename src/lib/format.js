export const price = (value, currency) => `${Number(value).toLocaleString("en-US")} ${currency}`;

// Arabic counts bedrooms as words up to ten, so "1 غرف" never appears.
export function beds(n, isAr) {
  if (!isAr) return `${n} ${n === 1 ? "bedroom" : "bedrooms"}`;
  if (n === 1) return "غرفة";
  if (n === 2) return "غرفتين";
  return `${n} غرف`;
}
