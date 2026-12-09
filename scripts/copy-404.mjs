// GitHub Pages serves 404.html for unknown paths. Every real route also gets its
// own directory with an index.html, so the path answers 200 and the app boots
// straight into the page.
import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["properties", "about", "reviews", "contact"];

// One directory per property page. Add the slug here when a listing is added
// src/content/ar/index.js and src/content/en/index.js.
const detailRoutes = ["properties/p1", "properties/p2", "properties/p3", "properties/p4", "properties/p5", "properties/p6", "properties/p7"];

for (const route of [...routes, ...detailRoutes]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + detailRoutes.length} route entries written`);
