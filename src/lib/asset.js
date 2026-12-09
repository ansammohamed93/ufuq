// Every image lives in public/img and the site is published under a sub-path,
// so the path has to carry the Vite base or the request lands at the domain root.
// The build script also imports the unit data in plain Node, where there is no
// Vite env, so fall back to the root when it is missing.
const base = (import.meta.env && import.meta.env.BASE_URL) || "/";

export const asset = (path) => base + path.replace(/^\//, "");
