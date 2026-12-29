(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const SITE = window.SITE || {};
  const PROJECTS = (window.PROJECTS || []).filter((p) => p.show !== false);
  const { esc, ARROW } = window.Render;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- i18n ----------
   * Portuguese lives in index.html (that is what crawlers read). English lives here. */
  const EN = {
    skip: "Skip to experience",
    "nav.exp": "Experience", "nav.work": "Projects", "nav.edu": "Education", "nav.contact": "Contact",
    "hero.role": "Full stack developer, back-end focused",
    "hero.lead": "I build and maintain web applications, from requirements to deploy. I created MeuChatFinanceiro, a personal finance SaaS on WhatsApp, in production since 2024 with more than 100 active users.",
    "hero.pdf": "Download résumé as PDF", "hero.work": "See projects",
    "f.city": "City", "f.city.d": "São Paulo, Brazil",
    "f.open": "Looking for", "f.open.d": "A developer role, on-site, hybrid or remote",
    "f.mail": "Email",
    "exp.title": "Experience", "work.title": "Projects", "skills.title": "Skills", "edu.title": "Education", "cta.title": "Contact",
    "case.p": "Logging expenses should not take yet another app. With MeuChatFinanceiro, people send text, audio or a photo on WhatsApp, and the entry shows up organized on the dashboard, with goals, bills and reports.",
    "path.title": "The path of a message", "path.kind": "Message type",
    "path.text": "Text", "path.audio": "Audio", "path.photo": "Photo",
    "path.1": "Message", "path.2": "AI reading", "path.3": "Database record", "path.4": "Dashboard",
    "path.note": "Sample values.",
    "g.system": "Systems with code on GitHub", "g.site": "Live websites",
    "cta.lead": "Hiring, or curious about one of the projects? Write to me.",
    "cta.copy": "Copy email", "cta.copied": "Copied", "cta.copyfail": "Couldn't copy. Select the address instead.",
    top: "Back to top"
  };
  const PT = { "cta.copied": "Copiado", "cta.copyfail": "Não deu para copiar. Selecione o endereço." };
  $$("[data-i18n]").forEach((el) => (PT[el.dataset.i18n] = el.textContent));

  // One example per message type, for the diagram in the MeuChatFinanceiro case.
  const PATHS = {
    text: {
      pt: ["“Mercado 84,90 no débito”", "Despesa, categoria Mercado", "R$\u00a084,90 em Mercado", "Orçamento de Mercado atualizado"],
      en: ["“Groceries 84.90, debit card”", "Expense, Groceries category", "R$\u00a084.90 in Groceries", "Groceries budget updated"]
    },
    audio: {
      pt: ["Áudio: “paguei trinta e dois no almoço”", "Despesa, categoria Alimentação", "R$\u00a032,00 em Alimentação", "Fluxo de caixa do dia atualizado"],
      en: ["Audio: “paid thirty-two for lunch”", "Expense, Food category", "R$\u00a032.00 in Food", "Cash flow of the day updated"]
    },
    photo: {
      pt: ["Foto do cupom da farmácia", "Despesa, categoria Saúde", "R$\u00a047,60 em Saúde", "Relatório do mês atualizado"],
      en: ["Photo of a pharmacy receipt", "Expense, Health category", "R$\u00a047.60 in Health", "Monthly report updated"]
    }
  };

  let lang = "pt";
  try {
    lang = localStorage.getItem("lang") || ((navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
  } catch (e) { /* storage unavailable */ }
  if (lang !== "en") lang = "pt";
  const t = (k) => (lang === "en" ? EN[k] : PT[k]) ?? PT[k] ?? k;

  function applyLang() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("#lang [data-lang]").forEach((el) => el.classList.toggle("on", el.dataset.lang === lang));
    $("#pdf").setAttribute("href", lang === "pt" ? "assets/curriculo-lucca-zovedi.pdf" : "assets/resume-lucca-zovedi.pdf");
    $$("[data-render]").forEach((el) => {
      const kind = el.dataset.render;
      el.innerHTML = window.Render[kind](kind === "systems" || kind === "sites" ? PROJECTS : window.CV, lang);
    });
    fillPath();
  }

  /* ---------- the path of a message ---------- */
  const path = $("#path"), steps = $("#path-steps");
  const kind = () => $("input[name=kind]:checked", path).value;
  function fillPath() {
    PATHS[kind()][lang].forEach((text, i) => ($("p", steps.children[i]).textContent = text));
  }
  // The line runs once from the message to the dashboard; each step lights up as it passes.
  // The end state is the plain CSS, so an interrupted or unsupported animation loses nothing.
  let running = [];
  function playPath() {
    if (calm.matches || !steps.animate) return;
    running.forEach((a) => a.cancel());
    const down = getComputedStyle(steps).getPropertyValue("--axis").trim() === "y";
    running = [
      steps.animate([{ transform: down ? "scaleY(0)" : "scaleX(0)" }, { transform: "none" }],
        { pseudoElement: "::after", duration: 1400, easing: "cubic-bezier(0.77, 0, 0.175, 1)" }),
      ...[...steps.children].map((li, i) => li.animate(
        [{ opacity: 0.25 }, { opacity: 1 }],
        { duration: 400, delay: i * 320, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" }))
    ];
  }
  path.addEventListener("change", () => { fillPath(); playPath(); });

  if ("IntersectionObserver" in window) {
    const once = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      once.disconnect();
      playPath();
    }, { threshold: 0.5 });
    once.observe(steps);

    // The menu marks the section being read.
    const links = $$('.nav a[href^="#"]');
    const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
      const link = links.find((a) => a.hash === "#" + en.target.id);
      if (!link) return;
      if (en.isIntersecting) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
    }), { rootMargin: "-30% 0px -69% 0px" });
    links.forEach((a) => spy.observe($(a.hash)));
  }

  // The header gains a rule once the page scrolls.
  const top = $(".top");
  const onScroll = () => top.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  $("#lang").addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
    applyLang();
  });

  /* ---------- contact ---------- */
  const email = SITE.email || "";
  const mail = $("#mail");
  mail.href = "mailto:" + email;
  mail.textContent = email;

  const copy = $("#copy"), status = $("#copy-status");
  let copyTimer = 0;
  copy.addEventListener("click", async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(email); } catch (err) { ok = false; }
    $("span", copy).textContent = ok ? t("cta.copied") : t("cta.copy");
    copy.classList.toggle("done", ok);
    status.textContent = ok ? t("cta.copied") : t("cta.copyfail");
    if (!ok) getSelection().selectAllChildren(mail);
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { $("span", copy).textContent = t("cta.copy"); copy.classList.remove("done"); }, 1800);
  });

  $("#social").innerHTML = Object.entries(SITE.social || {})
    .filter(([, url]) => url)
    .map(([name, url]) => `<a class="link" href="${esc(url)}" target="_blank" rel="noopener me">${esc(name)}${ARROW}</a>`)
    .join("");

  $("#year").textContent = new Date().getFullYear();
  applyLang();
})();
