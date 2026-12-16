// Writes everything that comes from projects.js into the static files, so crawlers and
// AI assistants that do not run JavaScript still see it:
//   - index.html: the project list (in Portuguese, markup from render.js, the same file
//     main.js uses) and the numbers in the strip under the hero
//   - llms.txt: the "Projetos" list
//   - sitemap.xml: today's date
// Run after editing projects.js:  node scripts/prerender.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (f) => readFileSync(root + f, "utf8");

const window = {};
vm.runInNewContext(read("projects.js") + "\n" + read("render.js"), { window });
const projects = window.PROJECTS.filter((p) => p.show !== false);

// Slugs become page anchors, so they must be unique and URL-safe.
const seen = new Set();
for (const p of projects) {
  if (!p.slug) continue;
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`slug inválido em "${p.name}": use só a-z, 0-9 e -`);
  if (seen.has(p.slug)) throw new Error(`slug repetido: ${p.slug}`);
  seen.add(p.slug);
}

const GROUPS = { "g.product": "Produtos", "g.site": "Sites", "g.system": "Sistemas" };
const html = window.Render.projects(projects, "pt", (k) => GROUPS[k] || k);

const marker = /<!--prerender:start-->[\s\S]*?<!--prerender:end-->/;
let index = read("index.html");
if (!marker.test(index)) throw new Error("prerender markers not found in index.html");
index = index.replace(marker, () => `<!--prerender:start-->${html}<!--prerender:end-->`);

const counts = window.Render.counts(projects);
index = index.replace(
  /(<a href="#g-([a-z]+)"><strong class="num" data-count=")\d+(">)\d+(<\/strong>)/g,
  (_, a, type, b, c) => `${a}${counts[type] || 0}${b}${counts[type] || 0}${c}`
);
writeFileSync(root + "index.html", index);

// llms.txt: one line per project, between the "## Projetos" heading and the next heading.
const line = (p) => {
  const url = p.live || p.code;
  const name = url ? `[${p.name}](${url})` : p.name;
  const badge = p.badge ? ` (${p.badge.pt})` : "";
  const tags = p.tags && p.tags.length ? ` Stack: ${p.tags.join(", ")}.` : "";
  return `- ${name}${badge}: ${p.pt}${tags}`;
};
const llms = read("llms.txt");
const section = /(## Projetos\n\n)[\s\S]*?(\n## )/;
if (!section.test(llms)) throw new Error('"## Projetos" section not found in llms.txt');
writeFileSync(root + "llms.txt", llms.replace(section, (_, head, next) => `${head}${projects.map(line).join("\n")}\n${next}`));

const today = new Date().toISOString().slice(0, 10);
writeFileSync(root + "sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://luccazovedi.tech/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`);

console.log(`index.html e llms.txt: ${projects.length} projetos (${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(", ")}); sitemap.xml: ${today}`);
