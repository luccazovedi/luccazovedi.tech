// Writes everything that comes from curriculo.js and projects.js into the static files, so
// crawlers and AI assistants that do not run JavaScript still see it:
//   - index.html: experience, projects, skills and education (in Portuguese, markup from
//     render.js, the same file main.js uses)
//   - llms.txt: the "Experiência" and "Projetos" lists
//   - sitemap.xml: today's date
// Run after editing the data:  node scripts/prerender.mjs
// Data still in [brackets] is not confirmed and stops the script. To build a preview
// with it anyway:  node scripts/prerender.mjs --rascunho
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (f) => readFileSync(root + f, "utf8");

const window = {};
vm.runInNewContext([read("curriculo.js"), read("projects.js"), read("render.js")].join("\n"), { window });
const { CV, Render } = window;
const projects = window.PROJECTS.filter((p) => p.show !== false);

const pending = [...new Set(JSON.stringify([CV, projects]).match(/\[[^\[\]{}",]+\]/g) || [])];
if (pending.length) {
  console.warn("Dados a confirmar: " + pending.join(", "));
  if (!process.argv.includes("--rascunho")) {
    console.error("Nada foi gravado. Preencha em curriculo.js ou rode com --rascunho para uma prévia.");
    process.exit(1);
  }
}

// Slugs become page anchors, so they must be unique and URL-safe.
const seen = new Set();
for (const p of projects) {
  if (!p.slug) continue;
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`slug inválido em "${p.name}": use só a-z, 0-9 e -`);
  if (seen.has(p.slug)) throw new Error(`slug repetido: ${p.slug}`);
  seen.add(p.slug);
}

let index = read("index.html");
for (const kind of ["experience", "systems", "sites", "skills", "education"]) {
  const marker = new RegExp(`<!--prerender:${kind}-->[\\s\\S]*?<!--/prerender:${kind}-->`);
  if (!marker.test(index)) throw new Error(`marcador ${kind} não encontrado em index.html`);
  const html = Render[kind](kind === "systems" || kind === "sites" ? projects : CV, "pt");
  index = index.replace(marker, () => `<!--prerender:${kind}-->${html}<!--/prerender:${kind}-->`);
}
writeFileSync(root + "index.html", index);

// llms.txt: one line per item, between a "## Heading" and the next one.
const project = (p) => {
  const url = p.live || p.code;
  const name = url ? `[${p.name}](${url})` : p.name;
  const tags = p.tags && p.tags.length ? ` Stack: ${p.tags.join(", ")}.` : "";
  return `- ${name}: ${p.pt}${tags}`;
};
const job = (x) => `- ${x.role.pt}, ${x.org} (${x.period.pt}): ${[x.summary.pt, ...(x.points ? x.points.pt : [])].join(" ")}`;
let llms = read("llms.txt");
for (const [heading, lines] of [["Experiência", CV.experience.map(job)], ["Projetos", projects.map(project)]]) {
  const section = new RegExp(`(## ${heading}\\n\\n)[\\s\\S]*?(\\n## )`);
  if (!section.test(llms)) throw new Error(`seção "## ${heading}" não encontrada em llms.txt`);
  llms = llms.replace(section, (_, head, next) => `${head}${lines.join("\n")}\n${next}`);
}
writeFileSync(root + "llms.txt", llms);

const today = new Date().toISOString().slice(0, 10);
writeFileSync(root + "sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://luccazovedi.tech/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`);

console.log(`index.html e llms.txt: ${CV.experience.length} experiências, ${projects.length} projetos; sitemap.xml: ${today}`);
