/*
 * Everything that moves with the page. One loop reads the scroll position, eases towards
 * it and writes transform and opacity; there is no library.
 *
 * All of it is optional: the styles that pin, stack or hide something exist only under
 * html.motion, which is set here. Without JavaScript, with "reduce motion" on, on very
 * short screens and in print, the page is the plain static résumé.
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;
  const allowed = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 560px)");
  const wide = matchMedia("(min-width: 761px)");
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const part = (p, from, to) => clamp((p - from) / (to - from));
  const mix = (a, b, k) => a + (b - a) * k;
  const out = (k) => 1 - Math.pow(1 - k, 3);
  const inOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

  const hero = $(".hero"), letters = $$(".big-name .ch > span");
  const path = $("#path"), pile = $(".pile"), sheets = $$(".sheet"), steps = $$("#path-steps li"), stepLine = $("#path-steps");
  const gallery = $("#sites"), ribbon = $$(".ribbon p"), closing = $("#contato");
  let words = [], lines = [], box = {}, vh = innerHeight, y = scrollY, frame = 0, last = 0;

  const on = () => html.classList.contains("motion");
  const set = (el, transform, opacity) => {
    el.style.transform = transform;
    if (opacity !== undefined) el.style.opacity = opacity;
  };

  /* ---------- text split into words, so each one can be lit or raised ---------- */
  function split(el, cls) {
    const text = el.textContent;
    el.innerHTML = "";
    return text.split(" ").flatMap((w, i) => {
      const outer = document.createElement("span"), inner = document.createElement("span");
      outer.className = cls; inner.textContent = w; outer.append(inner);
      el.append(...(i ? [" "] : []), outer);
      return inner;
    });
  }

  function measure() {
    vh = innerHeight;
    const at = (el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; };
    box = { hero: at(hero), say: at($(".statement")), path: at(path), sites: at(gallery), ribbon: at($(".ribbon")), closing: at(closing) };
    const list = $(".sites", gallery);
    box.slide = Math.max(0, list.scrollWidth - list.clientWidth);
    const w = $(".stage").clientWidth, sh = $(".stage").clientHeight;
    pileScale = Math.min(1, w / 640, sh / 560);
    faceScale = Math.min((w * 0.98) / 520, (sh * 0.92) / 328);
  }
  let pileScale = 1, faceScale = 1;

  /* ---------- one drawing per frame ---------- */
  // Progress of a tall block with a pinned child: 0 when it pins, 1 when it lets go.
  const pinned = (b) => clamp((y - b.top) / Math.max(1, b.h - vh));
  // Progress of a block crossing the screen: 0 entering at the bottom, 1 leaving at the top.
  const crossing = (b) => clamp((y + vh - b.top) / (b.h + vh));

  function draw() {
    // Name: each letter leaves at its own speed.
    const h = clamp((y - box.hero.top) / box.hero.h);
    letters.forEach((el, i) => set(el.parentElement, `translate3d(0, ${-h * (40 + ((i * 37) % 60) * 3)}px, 0)`));

    // Statement: the words light up along the reading line.
    const s = part(crossing(box.say), 0.28, 0.62) * words.length;
    words.forEach((el, i) => (el.style.opacity = mix(0.22, 1, clamp(s - i))));

    drawPath(pinned(box.path));

    if (wide.matches) {
      const g = pinned(box.sites);
      $(".sites", gallery).style.transform = `translate3d(${-g * box.slide}px, 0, 0)`;
      $$(".site", gallery).forEach((el, i, all) => {
        const d = clamp(i - g * (all.length - 1), -1, 1);
        el.style.transform = `perspective(1400px) rotateY(${-d * 14}deg) scale(${1 - Math.abs(d) * 0.05})`;
      });
    }

    const r = crossing(box.ribbon);
    ribbon.forEach((el, i) => set(el, `translate3d(${i ? mix(-46, -6, r) : mix(-4, -44, r)}%, 0, 0)`));

    const c = part(crossing(box.closing), 0.1, 0.55);
    lines.forEach((el, i) => set(el, `translate3d(0, ${(1 - out(clamp(c * 1.6 - i * 0.3))) * 105}%, 0)`));
  }

  // MeuChatFinanceiro: a sheet lands on the pile for each step, then the real screen turns to face you.
  function drawPath(p) {
    const n = sheets.length, build = part(p, 0, 0.72), face = inOut(part(p, 0.76, 0.94)), gap = 84;
    const now = build * (n - 1) + 0.001;
    stepLine.style.setProperty("--fill", clamp(now / (n - 1)));
    steps.forEach((el, i) => (el.style.opacity = mix(0.4, 1, clamp(now - i + 1))));
    set(pile, `scale(${mix(pileScale, faceScale, face)}) rotateX(${mix(54, 0, face)}deg) rotateZ(${mix(-34 + build * 8, 0, face)}deg) translateZ(${-now * gap * 0.6 * (1 - face)}px)`);
    sheets.forEach((el, i) => {
      const land = i === 0 ? 1 : out(clamp((now - (i - 1)) * 1.35));
      const front = i === n - 1;
      set(el, `translate3d(0, 0, ${(i * gap + (1 - land) * 320) * (1 - face) + (front ? face * 4 : 0)}px)`,
        clamp(land * 1.6) * (front ? 1 : 1 - face));
      // The text of a covered sheet fades, so it does not show in slices behind the next one.
      const text = $(".sheet-big", el);
      if (text) text.style.opacity = 1 - 0.85 * clamp((now - i) * 1.6 - 0.3);
      el.classList.toggle("lit", Math.round(now) === i);
    });
  }

  function tick(t) {
    const dt = Math.min(64, t - last || 16);
    last = t;
    const target = scrollY, gone = Math.abs(target - y);
    // A jump (menu link, reload) goes straight there; wheel steps are smoothed.
    y = gone > vh * 1.5 || gone < 0.3 ? target : y + (target - y) * (1 - Math.exp(-dt / 70));
    draw();
    const moving = weigh();
    if (y !== target || moving) frame = requestAnimationFrame(tick);
    else { frame = 0; last = 0; }
  }
  const wake = () => { if (on() && !frame) frame = requestAnimationFrame(tick); };

  /* ---------- the name gets lighter under the cursor ---------- */
  let px = -1e4, py = -1e4;
  const weight = letters.map(() => 700);
  // Widths are locked first, so a thinner letter never pushes its neighbours.
  function lockLetters() {
    letters.forEach((el) => { el.parentElement.style.width = ""; el.style.fontWeight = ""; });
    const size = parseFloat(getComputedStyle(letters[0]).fontSize);
    const widths = letters.map((el) => el.parentElement.getBoundingClientRect().width / size);
    letters.forEach((el, i) => (el.parentElement.style.width = widths[i] + "em"));
  }
  function weigh() {
    if (!mouse.matches || y > box.hero.h) return false;
    let moving = false;
    letters.forEach((el, i) => {
      const r = el.parentElement.getBoundingClientRect();
      const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2)) / (r.height * 1.3);
      const goal = mix(400, 700, clamp(d));
      if (Math.abs(goal - weight[i]) < 1) return;
      weight[i] = mix(weight[i], goal, 0.16);
      el.style.fontWeight = Math.round(weight[i]);
      moving = true;
    });
    return moving;
  }
  hero.addEventListener("pointermove", (e) => { px = e.clientX; py = e.clientY; wake(); });
  hero.addEventListener("pointerleave", () => { px = py = -1e4; wake(); });

  /* ---------- lists: the rule is drawn, then the text comes up ---------- */
  const seen = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty("--d", i * 70 + "ms");
        e.target.classList.add("in");
        seen.unobserve(e.target);
      }), { rootMargin: "0px 0px -12% 0px" })
    : null;
  let first = true;

  function refresh() {
    const run = allowed.matches;
    html.classList.toggle("motion", run);
    $$("[data-words]").forEach((el) => (words = split(el, "w")));
    $$("[data-lines]").forEach((el) => (lines = split(el, "mask")));
    $$(".job, .row, .edu li, #competencias .facts > div" + (wide.matches ? "" : ", .site")).forEach((el) => {
      el.classList.add("draw");
      if (first && run && seen) seen.observe(el); else el.classList.add("in");
    });
    first = false;
    if (run) { measure(); y = scrollY; draw(); wake(); }
    else $$(".ch, .pile, .sheet, .sites, .site, .ribbon p, #path-steps li").forEach((el) => { el.style.transform = ""; el.style.opacity = ""; });
  }

  // Text that changes with the chips: a quick dip, so the swap is noticed.
  function swap(els) {
    if (on()) els.forEach((el) => el.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
      { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }));
  }

  // Tab or a link like #hayashi-sushi can point at a site that is still off to the side:
  // go to the scroll position that brings it in.
  function bring(el) {
    const site = el && el.closest && el.closest(".site");
    if (!site || !on() || !wide.matches) return;
    html.scrollLeft = document.body.scrollLeft = 0;
    const all = $$(".site", gallery);
    scrollTo({ top: box.sites.top + (all.indexOf(site) / (all.length - 1)) * (box.sites.h - vh), behavior: "instant" });
  }
  gallery.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) bring(e.target); });
  const byHash = () => bring(document.getElementById(location.hash.slice(1)));
  addEventListener("hashchange", byHash);
  addEventListener("load", byHash);

  // The name in the header takes over once the big one has left.
  const top = $(".top");
  // Over a dark scene the header goes dark too.
  if (seen) {
    const under = new Set();
    const watch = new IntersectionObserver((entries) => {
      entries.forEach((e) => under[e.isIntersecting ? "add" : "delete"](e.target));
      top.classList.toggle("dark", under.size > 0);
    }, { rootMargin: "-32px 0px -94% 0px" });
    $$("main .dark:not(.btn)").forEach((el) => watch.observe(el));
  }
  if (seen) new IntersectionObserver(([e]) => top.classList.toggle("named", !e.isIntersecting), { rootMargin: "-64px 0px 0px 0px" }).observe($("#hero-h"));

  addEventListener("scroll", wake, { passive: true });
  allowed.addEventListener("change", refresh);
  let width = innerWidth;
  const resized = () => { if (!on()) return; if (innerWidth !== width) { width = innerWidth; lockLetters(); } measure(); draw(); wake(); };
  addEventListener("resize", resized);
  if ("ResizeObserver" in window) new ResizeObserver(resized).observe($("main"));
  document.fonts.ready.then(() => { if (mouse.matches) lockLetters(); resized(); });

  window.Motion = { refresh, swap, on };
})();
