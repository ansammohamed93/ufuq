export const price = (value, currency) => `${Number(value).toLocaleString("en-US")} ${currency}`;

// Arabic counts bedrooms as words up to ten, so "1 غرف" never appears.
export function beds(n, isAr) {
  if (!isAr) return `${n} ${n === 1 ? "bedroom" : "bedrooms"}`;
  if (n === 1) return "غرفة";
  if (n === 2) return "غرفتين";
  return `${n} غرف`;
}

// counts of homes, so "1 وحدات" never appears
export function homes(n, isAr) {
  if (isAr) {
    if (n === 0) return "مفيش وحدات";
    if (n === 1) return "وحدة واحدة";
    if (n === 2) return "وحدتين";
    return `${n} وحدات`;
  }
  return `${n} ${n === 1 ? "home" : "homes"}`;
}
