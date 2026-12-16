// Takes the preview image of a project for the work section: the top of the page at
// a 1436x898 desktop viewport, saved as assets/<slug>.jpg at 718x449 (the size every
// card uses). Accepts a URL or a page in this repo.
//
//   node scripts/shot.mjs https://example.com.br exemplo
//   node scripts/shot.mjs gracianos/index.html gracianos
//
// Needs Playwright with Chromium:  npm i -D playwright && npx playwright install chromium
// (or run it once with npx -p playwright node scripts/shot.mjs ...)
import { fileURLToPath, pathToFileURL } from "node:url";
import { existsSync } from "node:fs";
import { chromium } from "playwright";

const [target, slug] = process.argv.slice(2);
if (!target || !slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error("uso: node scripts/shot.mjs <url ou arquivo> <slug>");
  process.exit(1);
}

const root = fileURLToPath(new URL("..", import.meta.url));
const url = /^https?:\/\//.test(target)
  ? target
  : pathToFileURL(existsSync(target) ? target : root + target).href;
const out = `${root}assets/${slug}.jpg`;

const browser = await chromium.launch();
try {
  // Half-scale render of a 1436px-wide desktop: the same layout a laptop sees, at card size.
  const page = await browser.newPage({ viewport: { width: 1436, height: 898 }, deviceScaleFactor: 0.5, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800); // let entrance animations settle
  await page.screenshot({ path: out, type: "jpeg", quality: 82 });
  console.log(`assets/${slug}.jpg  ←  ${url}`);
} finally {
  await browser.close();
}
