/*
 * Builds the project markup from projects.js. Used in the browser by main.js and in
 * Node by scripts/prerender.mjs, so crawlers and visitors see the same structure.
 */
(function (root) {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ARROW = '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>';

  const urlOf = (p) => p.live || (p.type !== "site" ? p.code : "");
  const tags = (p) => (p.tags && p.tags.length ? `<p class="tags">${p.tags.map(esc).join(" · ")}</p>` : "");
  const shot = (p, url, alt, sizes) => p.image
    ? `<a class="shot" href="${esc(url)}" target="_blank" rel="noopener" tabindex="-1"><img src="${esc(p.image)}" alt="${esc(alt + p.name)}" loading="lazy" decoding="async" width="718" height="449" sizes="${sizes}"></a>`
    : "";
  const title = (p, url, tag) => `<${tag} class="name">${url
    ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(p.name)}${ARROW}</a>`
    : esc(p.name)}</${tag}>`;

  // Anchor id for a project, so luccazovedi.tech/#slug points straight at it.
  const idOf = (p) => (p.slug ? ` id="${esc(p.slug)}"` : "");

  function projects(list, lang, t) {
    const alt = lang === "pt" ? "Tela inicial do site " : "Home page of ";
    const text = (p) => esc(p[lang] || p.pt || "");
    const badge = (p) => (p.badge ? `<span class="badge">${esc(p.badge[lang] || p.badge.pt || "")}</span>` : "");
    const year = (p) => `<span class="meta">${badge(p)}<span class="year">${esc(p.year || "")}</span></span>`;
    const types = [...new Set(list.map((p) => p.type))];

    return types.map((type) => {
      const items = list.filter((p) => p.type === type);
      let body;
      if (type === "product") {
        body = items.map((p) => {
          const url = urlOf(p);
          return `<article class="feature"${idOf(p)}>
            ${shot(p, url, alt, "(min-width: 900px) 60vw, 100vw")}
            <div class="feature-body">
              ${title(p, url, "h4")}
              <p>${text(p)}</p>
              ${tags(p)}
              <p class="meta">${badge(p)}<span class="year">${esc(p.year || "")}</span></p>
            </div>
          </article>`;
        }).join("");
      } else if (type === "site") {
        // The first site spans the full row; with an even total the last one does too,
        // so the two-column grid never ends on a lone card.
        const last = items.length - 1;
        body = `<ul class="sites">${items.map((p, i) => {
          const url = urlOf(p);
          const wide = i === 0 || (i === last && items.length % 2 === 0);
          return `<li class="site${wide ? " wide" : ""}"${idOf(p)}>
            ${shot(p, url, alt, "(min-width: 900px) 50vw, 100vw")}
            <div class="site-head">${title(p, url, "h4")}${year(p)}</div>
            <p>${text(p)}</p>
          </li>`;
        }).join("")}</ul>`;
      } else {
        body = `<ul class="rows">${items.map((p) => {
          const url = urlOf(p);
          return `<li class="row"${idOf(p)}>
            ${title(p, url, "h4")}
            <p>${text(p)}</p>
            ${tags(p)}
            ${year(p)}
          </li>`;
        }).join("")}</ul>`;
      }
      return `<div class="group" id="g-${esc(type)}">
          <h3 class="group-title">${esc(t("g." + type))}<span class="count">${items.length}</span></h3>
          ${body}
        </div>`;
    }).join("");
  }

  // Count per group, for the numbers in the strip under the hero.
  const counts = (list) => list.reduce((acc, p) => ((acc[p.type] = (acc[p.type] || 0) + 1), acc), {});

  root.Render = { projects, counts, esc, ARROW };
})(typeof window !== "undefined" ? window : globalThis);
