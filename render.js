/*
 * Builds the résumé and project markup from curriculo.js and projects.js. Used in the
 * browser by main.js and in Node by scripts/prerender.mjs, so crawlers and visitors
 * see the same structure.
 */
(function (root) {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ARROW = '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>';
  const out = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}${ARROW}</a>`;

  const urlOf = (p) => p.live || (p.type !== "site" ? p.code : "");
  const idOf = (p) => (p.slug ? ` id="${esc(p.slug)}"` : "");
  const title = (p, tag) => `<${tag} class="name">${urlOf(p) ? out(urlOf(p), p.name) : esc(p.name)}</${tag}>`;
  const tags = (p) => (p.tags && p.tags.length ? `<p class="tags">${p.tags.map(esc).join(", ")}</p>` : "");

  const experience = (cv, lang) => `<ol class="jobs">${cv.experience.map((x) => `<li class="job" id="${esc(x.id)}">
            <div class="job-head">
              <h3 class="name">${esc(x.role[lang])}</h3>
              <p class="period">${esc(x.period[lang])}</p>
              <p class="org">${x.url ? out(x.url, x.org) : esc(x.org)}</p>
            </div>
            <p>${esc(x.summary[lang])}</p>
            ${x.points ? `<ul class="points">${x.points[lang].map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          </li>`).join("")}</ol>`;

  const skills = (cv, lang) => `<dl class="facts">${cv.skills.map((s) =>
    `<div><dt>${esc(s.name[lang])}</dt><dd>${esc(s.items)}</dd></div>`).join("")}</dl>`;

  const education = (cv, lang) => `<ul class="edu">${cv.education.map((e) => `<li>
            <h3 class="name">${esc(e.title[lang])}</h3>
            <p class="period">${esc(e.period[lang])}</p>
            <p class="org">${esc(e.org[lang])}</p>
          </li>`).join("")}</ul>`;

  // Systems first (code to read), then live sites with a preview.
  const systems = (list, lang) => `<ul class="rows">${list.filter((p) => p.type === "system").map((p) => `<li class="row"${idOf(p)}>
            ${title(p, "h4")}
            <p class="year">${esc(p.year || "")}</p>
            <p>${esc(p[lang] || p.pt)}</p>
            ${tags(p)}
          </li>`).join("")}</ul>`;

  const sites = (list, lang) => `<ul class="sites">${list.filter((p) => p.type === "site").map((p) => `<li class="site"${idOf(p)}>
            <a class="shot" href="${esc(urlOf(p))}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${esc(p.image)}" alt="" loading="lazy" decoding="async" width="718" height="449"></a>
            <div class="site-head">${title(p, "h4")}<p class="year">${esc(p.year || "")}</p></div>
            <p>${esc(p[lang] || p.pt)}</p>
          </li>`).join("")}</ul>`;

  root.Render = { experience, skills, education, systems, sites, esc, ARROW };
})(typeof window !== "undefined" ? window : globalThis);
