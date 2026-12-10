// GitHub Pages has no SPA fallback: give every sitemap route its own index.html
// so deep links like /team return 200, and add 404.html for everything else.
import { readFileSync, existsSync, mkdirSync, copyFileSync } from "fs";
import { join } from "path";

const shell = join("dist", "index.html");
const sitemap = readFileSync(join("dist", "sitemap.xml"), "utf8");
let created = 0;

for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const route = new URL(loc.trim()).pathname.replace(/^\/|\/$/g, "");
  const target = join("dist", route, "index.html");
  if (!route || existsSync(target)) continue; // keep prerendered pages
  mkdirSync(join("dist", route), { recursive: true });
  copyFileSync(shell, target);
  created++;
}
copyFileSync(shell, join("dist", "404.html"));
console.log(`pages-postbuild: ${created} route files + 404.html`);
