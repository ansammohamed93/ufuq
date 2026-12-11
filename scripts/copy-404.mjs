// GitHub Pages answers unknown paths with 404.html, so every route also gets its
// own folder with a copy of the shell. Deep links then load the app directly.
import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["properties", "areas", "about", "contact"];
const units = ["p1", "p2", "p3", "p4", "p5", "p6", "p7"];

for (const route of [...routes, ...units.map((id) => `properties/${id}`)]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
