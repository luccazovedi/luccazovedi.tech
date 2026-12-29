// Prints the page to the two PDF résumés (Portuguese and English). The layout comes from
// the print styles in styles.css, so the PDF and the site always say the same thing.
//   node scripts/pdf.mjs
// Run after node scripts/prerender.mjs. Needs Playwright with Chromium (see shot.mjs).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("..", import.meta.url));
const TYPES = { html: "text/html", css: "text/css", js: "text/javascript", svg: "image/svg+xml", woff2: "font/woff2", webp: "image/webp", jpg: "image/jpeg" };
const server = createServer(async (req, res) => {
  const file = decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/$/, "/index.html");
  try {
    if (file.includes("..")) throw new Error("path");
    const body = await readFile(root + file.slice(1));
    res.writeHead(200, { "content-type": TYPES[file.split(".").pop()] || "application/octet-stream" }).end(body);
  } catch (e) { res.writeHead(404).end(); }
}).listen(0, "127.0.0.1");
await new Promise((ok) => server.once("listening", ok));

const browser = await chromium.launch();
try {
  for (const [lang, file] of [["pt", "curriculo-lucca-zovedi.pdf"], ["en", "resume-lucca-zovedi.pdf"]]) {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await page.addInitScript((l) => localStorage.setItem("lang", l), lang);
    await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: `${root}assets/${file}`, preferCSSPageSize: true, printBackground: true, tagged: true });
    console.log(`assets/${file}`);
  }
} finally {
  await browser.close();
  server.close();
}
