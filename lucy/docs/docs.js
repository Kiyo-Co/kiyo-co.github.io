/* Документация Lucy: тема, поиск, подсветка раздела. Без этого файла страница читается целиком. */
(() => {
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 860px)");
  const isLight = () => root.dataset.theme === "light";
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const ease = (v) => (v < 0.5 ? 2 * v * v : 1 - (2 - 2 * v) ** 2 / 2);

  /* ---- переключатель, чёрно-белый: 0 луна, 0,5 полное затмение, 1 чёрное солнце на белом ----
     Тень закрывает луну, вокруг загорается белая корона, у края вспыхивает свет и разливается на весь переключатель,
     а чёрный диск остаётся солнцем. */
  const rays = Array.from({ length: 8 }, (_, i) => `<line y1="-9.6" y2="-11.7" transform="rotate(${i * 45})"/>`).join("");
  const SVG = `<svg viewBox="0 0 52 24" aria-hidden="true"><defs>
    <radialGradient id="sk-h"><stop offset=".56" stop-color="#fff" stop-opacity="0"/><stop offset=".58" stop-color="#fff"/><stop offset=".66" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="sk-d"><stop stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="sk-m" maskUnits="userSpaceOnUse" x="-20" y="-20" width="40" height="40"><circle r="6.5" fill="#fff"/><circle class="k" r="6.63" fill="#000"/></mask></defs>
    <rect width="52" height="24" fill="#000"/>
    <g fill="#fff"><circle class="s" cx="28" cy="8" r=".55"/><circle class="s" cx="36" cy="15.5" r=".75"/><circle class="s" cx="42" cy="8" r=".5"/></g>
    <g class="d"><circle class="w" fill="#fff"/><circle class="h" r="11.3" fill="url(#sk-h)"/><circle class="o" r="6.5" fill="#fff" mask="url(#sk-m)"/><circle class="b" r="6.5" fill="#000"/>
    <g transform="translate(4.7 -4.5)"><circle class="e" r="4.9" fill="url(#sk-d)"/></g><g class="r" stroke="#000" stroke-width="1.95" stroke-linecap="round">${rays}</g></g></svg>`;

  let tide = null;
  function draw(b, p) {
    if (tide && b !== tide.twin) draw(tide.twin, p);
    /* Рамка меняет цвет вместе с ходом затмения, а не рывком в конце. */
    const mix = (a, z) => `rgb(${a.map((c, i) => Math.round(c + (z[i] - c) * ease(p))).join(" ")})`;
    b.style.setProperty("--ring", mix([42, 42, 46], [217, 217, 222])); b.style.setProperty("--ring-hot", mix([142, 142, 147], [110, 110, 115]));
    b.classList.toggle("mid", p > 0 && p < 1);
    const set = (s, k, v) => b.querySelector(s).setAttribute(k, v);
    const near = ease(clamp(p / 0.4)), fire = ease(clamp(Math.min((p - 0.37) / 0.12, (0.84 - p) / 0.2)));
    /* Солнце меньше луны, чтобы вокруг лучей со всех сторон был одинаковый зазор. */
    const size = 1 - 0.385 * ease(clamp((p - 0.62) / 0.38));
    set(".k", "cx", 3.58 * (1 - near)); set(".k", "cy", -2.47 * (1 - near));
    set(".d", "transform", `translate(${12 + 28 * ease(p) + 1.1 * (1 - near)} ${12 - 0.4 * (1 - near)}) scale(${size})`);
    set(".o", "opacity", p < 0.42 ? 1 : 0);
    set(".b", "opacity", p < 0.4 ? 0 : 1);
    set(".h", "opacity", fire); set(".h", "transform", `scale(${0.97 + 0.03 * fire})`);
    const spark = ease(clamp(1 - Math.abs(p - 0.58) / 0.1));
    set(".e", "opacity", spark); set(".e", "transform", `scale(${0.3 + 0.7 * spark})`);
    set(".w", "r", (p > 0.5 ? 6.2 : 0) + 52 / size * ease(clamp((p - 0.58) / 0.38)));
    const r = ease(clamp((p - 0.74) / 0.26));
    set(".r", "opacity", r); set(".r", "transform", `rotate(${-40 * (1 - r)}) scale(${0.72 + 0.28 * r})`);
    b.querySelectorAll(".s").forEach((s, i) => s.setAttribute("opacity", 1 - 0.7 * ease(clamp(Math.min((p - 0.1 - i * 0.03) / (0.2 - i * 0.03), (0.6 - p) / 0.1)))));
  }

  const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* тема просто не запомнится */ } };
  const sky = () => document.querySelector(".sky");
  function setTheme(light) {
    root.dataset.theme = light ? "light" : "dark";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#ffffff" : "#000000");
    sky()?.setAttribute("aria-checked", String(light));
  }
  let pos = isLight() ? 1 : 0, aim = pos, run = 0;
  const LONG = 900;

  /* Новая тема расходится кругом от переключателя в миг затмения. Круг открывает вторую копию видимой части страницы,
     уже в новой теме и на том же месте, поэтому в конце подмена не видна. Без фильтров на весь экран (на телефонах они
     мерцают) и без startViewTransition: он ронял страницу внутри рамки (Chromium 159). */
  function double(light) {
    const layer = (cls) => {
      const d = document.createElement("div");
      d.className = cls; d.dataset.theme = light ? "light" : "dark"; d.inert = true; d.setAttribute("aria-hidden", "true");
      d.style.width = root.clientWidth + "px"; return d;
    };
    const veil = layer("tide"), cap = layer("tide cap");
    const host = sky().closest(".top").parentElement, H = innerHeight, skip = new Map();
    /* Далёкие от экрана части держат только место: копия длинной страницы делается быстро. */
    for (const el of host.querySelectorAll("main section")) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -H || r.top > 2 * H) skip.set(el, (el.nextElementSibling?.getBoundingClientRect().top ?? r.bottom) - r.top);
    }
    const from = [], copy = (el) => {
      if (el.nodeType !== 1) return el.cloneNode();
      const c = el.cloneNode(); c.removeAttribute("id");
      if (skip.has(el)) { c.style.cssText = `height:${skip.get(el)}px;box-sizing:border-box;padding:0`; return c; }
      if (el.matches(".sky")) { c.innerHTML = el.innerHTML; c.classList.toggle("hot", el.matches(":hover")); return c; }
      if (el.tagName === "IMG") { c.decoding = "sync"; c.loading = "eager"; }
      if (el.matches(".side") && narrow.matches) { c.style.cssText = `top:${scrollY}px;bottom:auto;height:${H}px`; } /* внутри копии экран начинается отсюда */
      if (el.scrollTop) from.push([c, el.scrollTop]);
      for (const k of el.childNodes) c.append(copy(k));
      return c;
    };
    for (const k of host.children) {
      if (k.matches("script, style, .tide, .glass, .haze")) continue;
      if (k.matches(".top")) { cap.append(copy(k)); const gap = document.createElement("div"); gap.className = "gap"; veil.append(gap); } else veil.append(copy(k));
    }
    document.body.append(veil, cap);
    veil.scrollTop = scrollY; for (const [c, y] of from) c.scrollTop = y;
    return [veil, cap];
  }
  const follow = () => { if (tide) tide.veil.scrollTop = scrollY; };
  addEventListener("scroll", follow, { passive: true });
  function spread(light) {
    if (tide) { if (tide.to !== light) { tide.to = light; for (const g of [tide.go, ...tide.rest]) g.reverse(); } return; }
    if (isLight() === light) return;
    const box = sky().getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
    const far = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
    const [veil, cap] = double(light), twin = cap.querySelector(".sky"), top = sky().closest(".top"); draw(twin, pos);
    /* Круг одним и тем же ходом открывает новую страницу и новую шапку и стирает старую шапку. */
    const hole = (r) => `path(evenodd, "M-9 -9H9999V999H-9Z M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z")`;
    const ring = (r) => `circle(${r}px at ${x}px ${y}px)`;
    const run = (el, shape) => el.animate({ clipPath: [shape(0), shape(far)] }, { duration: 620, easing: "cubic-bezier(.4,0,.2,1)", fill: "both" });
    const go = run(veil, ring), rest = [run(cap, ring), run(top, hole)];
    tide = { to: light, go, rest, twin, veil };
    go.onfinish = () => {
      const t = tide.to; tide = null;
      root.classList.add("still"); setTheme(t); draw(sky(), pos); rest[1].cancel(); cap.remove();
      /* Копия уходит через кадр: настоящая страница под ней уже перерисована. */
      requestAnimationFrame(() => requestAnimationFrame(() => { veil.remove(); root.classList.remove("still"); }));
    };
  }
  /* Снимок второй темы грузится сразу за первым, чтобы при смене темы не было пустого места. */
  document.addEventListener("load", (e) => { const m = e.target; if (m.matches?.(".shot img")) for (const o of m.parentElement.querySelectorAll("img")) o.loading = "eager"; }, true);
  function toggle() {
    aim = aim ? 0 : 1;
    save("docs-theme", aim ? "light" : "dark");
    cancelAnimationFrame(run);
    if (calm.matches) { pos = aim; setTheme(!!aim); draw(sky(), pos); return; }
    play();
  }
  function play() {
    let last = performance.now();
    const step = (now) => {
      /* Пока браузер снимает страницу, кадр длинный: не перепрыгиваем через затмение. */
      const d = Math.min(now - last, 34) / LONG; last = now;
      const was = pos;
      pos = aim ? Math.min(1, pos + d) : Math.max(0, pos - d);
      draw(sky(), pos);
      if ((was - 0.5) * (pos - 0.5) <= 0) spread(!!aim);
      if (pos !== aim) run = requestAnimationFrame(step);
      else if (!tide && isLight() !== !!aim) setTheme(!!aim);
    };
    run = requestAnimationFrame(step);
  }

  /* Тянуть мышкой или пальцем: диск идёт за указателем, отпустили: доезжает до ближней стороны. */
  const away = (v) => (v < 0.5 ? Math.sqrt(v / 2) : 1 - Math.sqrt((1 - v) / 2)); /* обратное к ease */
  function settle(to) {
    aim = to; save("docs-theme", aim ? "light" : "dark"); cancelAnimationFrame(run);
    if (calm.matches) { pos = aim; setTheme(!!aim); draw(sky(), pos); return; }
    /* Тянули дальше середины: затмение уже показано, тема меняется сразу. */
    if (aim ? pos >= 0.5 : pos <= 0.5) spread(!!aim);
    play();
  }
  function grab(b) {
    let from = null, moved = false;
    b.onpointerdown = (e) => { if (e.button) return; from = { x: e.clientX, v: ease(pos), px: b.getBoundingClientRect().width / 52 }; moved = false; b.setPointerCapture(e.pointerId); };
    b.onpointermove = (e) => {
      if (!from) return;
      const d = e.clientX - from.x;
      if (!moved && Math.abs(d) < 4) return;
      if (!moved) { moved = true; cancelAnimationFrame(run); b.classList.add("hold"); }
      pos = away(clamp(from.v + d / from.px / 28)); draw(b, pos);
    };
    const drop = () => { if (!from) return; from = null; b.classList.remove("hold"); if (moved) settle(pos >= 0.5 ? 1 : 0); };
    b.onpointerup = drop; b.onpointercancel = drop;
    b.onclick = (e) => { if (moved && e.detail) { moved = false; return; } toggle(); };
  }

  /* ---- поиск ---- */
  const fold = (s) => s.toLowerCase().replace(/ё/g, "е");
  const words = (s) => fold(s).match(/[\p{L}\p{N}]+/gu) ?? [];
  /* «лайки», «лайком» → «лайк»: у длинного слова не смотрим на последние буквы. */
  const stem = (w) => (w.length > 7 ? w.slice(0, -3) : w.length > 5 ? w.slice(0, -2) : w.length > 4 || /[аяоеуюыиь]$/.test(w) && w.length > 3 ? w.slice(0, -1) : w);
  /* «темы» находит «тема» и «тёмная», но не «тем» и не «температура» */
  const alike = (w, q) => w.startsWith(q) || (q.length > 3 && w.startsWith(stem(q)) && w.length > 3 && (stem(q).length > 3 || w.length <= q.length + 2));
  const near = (a, b) => { /* одна опечатка */
    if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, miss = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++miss > 1) return false;
      if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
    }
    return miss + (a.length - i) + (b.length - j) <= 1;
  };
  let index = [];
  const weigh = (q, list, full, typo) => {
    let best = 0;
    for (const w of list) {
      if (w === q) return full;
      if (w.startsWith(q)) best = Math.max(best, full * (q.length > 3 && w.length - q.length < 3 ? 0.9 : 0.8)); /* таймер, таймеры */
      else if (alike(w, q)) best = Math.max(best, full * (q.length > 4 && stem(w) === stem(q) ? 0.9 : 0.6)); /* то же слово в другом падеже */
      else if (typo && (near(q, w.slice(0, q.length)) || near(q, w))) best = Math.max(best, full * 0.3);
    }
    return best;
  };
  const LITTLE = new Set("и в на не по с у как что а или для из про об о где найти люси lucy the a to is in on of how do i my".split(" "));
  const asked = (text) => { const qs = words(text), big = qs.filter((w) => !LITTLE.has(w)); return big.length ? big : qs; };
  /* важность: сам раздел, потом подраздел, потом строки внутри */
  const score = (e, q, typo) => Math.max(weigh(q, e.tw, e.p ? 16 : e.top ? 12 : 10, typo), weigh(q, e.kw, 6, typo), weigh(q, e.xw, 3, typo));
  const best = (rate, n) => index.map((e, i) => ({ e, i, s: rate(e) })).filter((r) => r.s).sort((a, b) => b.s - a.s || a.i - b.i).filter((r, i, l) => i < 4 || r.s >= l[0].s * 0.35).slice(0, n).map((r) => r.e); /* слабые, когда хватает сильных, уходят в «Может, вы искали это» */
  function search(text) {
    const qs = asked(text); if (!qs.length) return index.filter((e) => e.top);
    const all = (typo) => best((e) => { let sum = 0; for (const q of qs) { const s = score(e, q, typo); if (!s) return 0; sum += s; } return sum + (e.tw.length <= qs.length && qs.every((q) => weigh(q, e.tw, 1)) ? (e.top ? 2 : 0.5) : 0); }, 12); /* название целиком из этих слов ещё выше */
    const exact = all(false); return exact.length ? exact : all(true); /* опечатку прощаем, только когда без неё ничего нет */
  }
  /* «Может, вы искали это»: те же слова другими словами. Список общий с приложением, src/data/synonyms.json. */
  const others = (q) => {
    const mine = (s) => s === q || (q.length > 2 && s.startsWith(q)) || (s.length > 2 && (q.startsWith(s) && s.length > 3 || alike(s, q)));
    return [...new Set((window.DOCS?.same ?? []).filter((g) => g.some(mine)).flat())].filter((s) => !mine(s));
  };
  const means = (e, s) => { if (s.includes(" ")) return fold(e.t).includes(s) ? 5 : 0; const f = (l) => l.some((w) => (s.length > 3 ? w.startsWith(s) : w === s)); return f(e.tw) ? 5 : f(e.kw) ? 2 : f(e.xw) ? 1 : 0; };
  function maybe(text, hits) {
    const qs = asked(text), had = new Set(hits); if (!qs.length) return { list: [], also: [] };
    const also = qs.map(others), few = hits.length < 3;
    const list = best((e) => {
      if (had.has(e)) return 0;
      let sum = 0, miss = 0;
      qs.forEach((q, n) => { const s = Math.max(score(e, q), ...also[n].map((a) => means(e, a))); if (s) sum += s; else miss++; });
      return miss && (!few || miss === qs.length || sum < 5) ? 0 : sum / (1 + miss);
    }, 4);
    return { list, also: also.flat().flatMap((s) => s.split(" ")) };
  }
  const safe = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const lit = (s, qs) => s.split(/([\p{L}\p{N}]+)/u).map((w) => (w && qs.some((q) => alike(fold(w), q)) ? `<mark>${safe(w)}</mark>` : safe(w))).join("");
  let sel = 0, want = null; /* want: что подчеркнуть, когда приедем */
  const box = () => document.getElementById("docs-q");
  function show() {
    const d = document.querySelector(".sd"), q = box().value, hits = search(q), qs = words(q).filter((w) => !LITTLE.has(w)), more = maybe(q, hits);
    sel = 0; want = null;
    const ul = d.querySelector("ul"), all = [...hits, ...more.list], sub = [...qs, ...more.also];
    const row = (e, i, w) => `<li role="presentation"><a id="hit-${i}" role="option" aria-selected="${!i}" tabindex="-1" href="${e.u}"${i ? "" : ' class="sel"'}><b>${lit(e.t, w)}</b><span>${lit(e.x, w)}</span></a></li>`;
    ul.innerHTML = hits.map((e, i) => row(e, i, qs)).join("") + (more.list.length ? `<li class="maybe" role="presentation">${root.lang === "ru" ? "Может, вы искали это" : "Maybe you were looking for"}</li>` : "") + more.list.map((e, i) => row(e, i + hits.length, sub)).join("");
    d.pens = (a) => { const n = +a.id.slice(4); return { id: a.hash.slice(1), words: n < hits.length ? qs : sub }; };
    ul.scrollTop = 0; d.querySelector(".none").hidden = !!all.length;
    if (all.length) box().setAttribute("aria-activedescendant", "hit-0"); else box().removeAttribute("aria-activedescendant");
  }
  function pick(n, mouse) {
    const all = [...document.querySelectorAll(".sd li a")]; if (!all.length) return;
    all[sel]?.classList.remove("sel"); all[sel]?.setAttribute("aria-selected", "false"); sel = (n + all.length) % all.length;
    all[sel].classList.add("sel"); all[sel].setAttribute("aria-selected", "true"); box().setAttribute("aria-activedescendant", all[sel].id);
    if (!mouse) all[sel].scrollIntoView({ block: "nearest" });
  }
  /* Поле в шапке и есть поиск: встал в него курсор, под ним ответы, страница размыта. */
  function seek(on) {
    if (on === root.classList.contains("seek")) return;
    const q = box();
    if (on) { drawer(false); show(); }
    root.classList.toggle("seek", on); q.setAttribute("aria-expanded", String(on));
    if (!on) { q.value = ""; q.blur(); }
  }
  function openSearch() { box().focus({ preventScroll: true }); box().select(); }
  /* Сами, без прокрутки: телефон иначе везёт страницу к полю. */
  document.addEventListener("click", (e) => { if (e.target.closest?.(".find label") && e.target !== box()) { e.preventDefault(); box().focus({ preventScroll: true }); } });
  const fit = () => root.style.setProperty("--seen", `${visualViewport.height}px`); /* над клавиатурой телефона */
  if (window.visualViewport) { visualViewport.addEventListener("resize", fit); fit(); }
  const aside = (e) => { if (root.classList.contains("seek") && !e.target.closest?.(".find, .haze")) seek(false); };
  document.addEventListener("pointerdown", aside, true); document.addEventListener("focusin", aside);
  document.addEventListener("click", (e) => { if (e.target.closest?.(".haze, .find .x")) seek(false); });

/* ---- линия от руки под названием, цветом текста ---- */
  const pen = (w) => {
    const r = (n) => (Math.random() - 0.5) * n, f = (n) => n.toFixed(1);
    /* Длинный росчерк слева направо и короткий обратно, каждый раз чуть другой. */
    const back = w * (0.3 + Math.random() * 0.15);
    return `M2 ${f(6 + r(2))}C${f(w * 0.25)} ${f(2.5 + r(2))} ${f(w * 0.6)} ${f(3 + r(2.5))} ${f(w - 3)} ${f(4.5 + r(2))}C${f(w * 0.85)} ${f(5.5 + r(1))} ${f(w - back * 0.7)} ${f(7.5 + r(1.5))} ${f(w - back)} ${f(10 + r(1.5))}`;
  };
  function underline(id, same) {
    document.querySelectorAll(".pen").forEach((e) => { e.style.opacity = 0; setTimeout(() => e.remove(), 250); });
    const el = id ? document.getElementById(id) : null;
    const t = el && (el.matches("h3") ? el : el.querySelector(":scope > h2 .t, h4 .t, td span"));
    if (!t) return;
    t.classList.add("penned");
    const line = document.createRange(); line.selectNodeContents(t);
    const w = Math.max(40, line.getBoundingClientRect().width), box = document.createElement("span");
    box.className = "pen"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = `<svg width="${w}" height="14" viewBox="0 0 ${w} 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="${pen(w)}"/></svg>`;
    t.append(box);
    if (same) { const svg = box.firstChild, old = same.firstChild; svg.innerHTML = old.innerHTML; svg.setAttribute("viewBox", old.getAttribute("viewBox")); svg.setAttribute("preserveAspectRatio", "none"); return; }
    if (!calm.matches) {
      const p = box.querySelector("path"), n = p.getTotalLength();
      p.style.strokeDasharray = n;
      p.animate([{ strokeDashoffset: n }, { strokeDashoffset: 0 }], { duration: 750, easing: "cubic-bezier(.45,.05,.3,1)", fill: "backwards" }).finished.then(() => { p.style.strokeDasharray = ""; }, () => {});
    }
  }

  /* Пришли из поиска: ручка подчёркивает найденные слова и через 3 секунды уходит тем же ходом. */
  let pens = null;
  const lift = () => { const p = pens; pens = null; if (!p) return; clearTimeout(p.timer); p.box.style.opacity = 0; setTimeout(() => p.box.remove(), 250); };
  /* Пришли по ссылке из текста или новостей: та же ручка подчёркивает заголовок, с которого начинать читать. */
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("main a[href]"), h = a?.getAttribute("href") ?? "";
    if (a && !a.closest(".pages") && !/\.txt$/.test(h) && /^(\/lucy\/docs\/|#)/.test(h)) want = { id: h.split("#")[1] ?? "", words: [] };
  }, true);
  function trace(id) {
    const w = want; want = null; lift(); if (!w || w.id !== (id || "")) return;
    const main = document.querySelector("main"), el = id ? document.getElementById(id) : main?.querySelector("h1"); if (!el || !main) return;
    const found = [], deep = el.matches("section") ? 3 : 6, walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode()) && found.length < deep;) {
      if (n.parentElement.closest(".def, .beta, .tip, .go, .pen, thead, svg")) continue;
      let last = null;
      for (const m of n.data.matchAll(/[\p{L}\p{N}]+/gu)) {
        if (!w.words.some((q) => alike(fold(m[0]), q))) { last = null; continue; }
        if (last) last.to = m.index + m[0].length; else found.push(last = { n, from: m.index, to: m.index + m[0].length }); /* соседние слова одной чертой */
      }
    }
    const range = document.createRange(), home = main.getBoundingClientRect(), all = [];
    const add = () => { for (const b of range.getClientRects()) if (b.width > 3) all.push(b); };
    for (const f of found.slice(0, deep)) { range.setStart(f.n, f.from); range.setEnd(f.n, f.to); add(); }
    if (!all.length) { const t = el.matches("h1, h3") ? el : el.querySelector(":scope > h2 .t, h4 .t, td span"); if (!t) return; range.selectNodeContents(t); add(); }
    const box = document.createElement("div"); box.className = "pens"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = all.map((b) => { const wide = Math.max(18, b.width); return `<svg style="left:${(b.left - home.left).toFixed(1)}px;top:${(b.bottom - home.top - (b.height > 30 ? 7 : 4)).toFixed(1)}px" width="${wide}" height="14" viewBox="0 0 ${wide} 14" fill="none" stroke="currentColor" stroke-width="${b.height > 30 ? 2.6 : 2}" stroke-linecap="round"><path d="${pen(wide)}"/></svg>`; }).join("");
    main.append(box); const mine = pens = { box, timer: 0 };
    const go = (from, to, ms, gap, fill) => Promise.all([...box.querySelectorAll("path")].map((p, i) => { const n = p.getTotalLength() + 4; p.style.strokeDasharray = n; return p.animate([{ strokeDashoffset: from * n }, { strokeDashoffset: to * n }], { duration: calm.matches ? 1 : ms, delay: calm.matches ? 0 : i * gap, easing: "cubic-bezier(.45,.05,.3,1)", fill }).finished; }));
    go(1, 0, 600, 140, "both").then(() => { if (pens === mine) mine.timer = setTimeout(() => go(0, -1, 700, 90, "both").then(() => { box.remove(); if (pens === mine) pens = null; }, () => {}), 3000); }, () => {});
  }

  /* ---- переходы внутри страницы: плавно туда и, по «назад», плавно обратно ---- */
  const path = () => window.docsPath ?? location.pathname;
  const where = new Map();
  let step = history.state?.i ?? 0, hold = 0, look = () => {}, mark = () => {};
  const keep = () => { where.set(step, scrollY); history.scrollRestoration = "manual"; try { history.replaceState({ i: step, v: path() }, ""); } catch { /* в рамке без истории просто едем */ } };
  const push = (id) => { step++; try { history.pushState({ i: step, v: path() }, "", id ? `#${id}` : undefined); } catch { /* то же */ } };
  function ride(id, y, draws) {
    const el = id ? document.getElementById(id) : null, part = el?.closest("section");
    const top = y ?? (el ? el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(root).scrollPaddingTop) : 0);
    const far = Math.abs(Math.min(top, root.scrollHeight - innerHeight) - scrollY) > 2;
    let done = false; lift();
    const end = () => { if (done) return; done = true; hold = 0; if (y == null && part) { mark(part.id); if (draws) underline(id); trace(id); } else look(); };
    underline(null);
    if (part && y == null) mark(part.id);
    hold = performance.now() + 1500;
    scrollTo({ top, behavior: calm.matches ? "instant" : "smooth" });
    if (!far || calm.matches) end(); else { addEventListener("scrollend", end, { once: true }); setTimeout(end, 1400); }
  }
  const inside = (a) => { const [u, h] = (a.getAttribute("href") ?? "").split("#"); return h && (!u || u === path()) && document.getElementById(h) ? h : null; };
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a"), id = a && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey && inside(a);
    if (!id) return;
    land(); e.preventDefault(); seek(false); drawer(false);
    keep(); push(id); ride(id, undefined, !!a.closest(".sub, .toc")); /* линия только по кнопкам подразделов */
  });
  addEventListener("popstate", (e) => {
    land();
    if (!e.state) { if (location.hash.length > 1) ride(location.hash.slice(1)); else if (where.has(0)) { where.set(step, scrollY); step = 0; ride(null, where.get(0)); } return; }
    where.set(step, scrollY); step = e.state.i;
    const u = e.state.v, to = where.get(step);
    if (window.docsPath ? u !== path() : u !== here) {
      if (/\/en\//.test(u) === (root.lang === "en")) { visit(u, location.hash.slice(1), to ?? null); return; }
      if (window.docsPath) swap(() => window.docsShow(u), to); else load(u).then((v) => swap(() => put(u, v), to), () => location.reload());
      return;
    }
    ride(location.hash.slice(1), where.get(step));
  });
  addEventListener("pagehide", () => { history.scrollRestoration = "auto"; });
  window.docsNav = (change, lang) => { if (lang && flow) return turn(); land(); keep(); if (lang) swap(change); else { change(); rise(document.querySelector("main")); } push(null); };

  /* ---- смена языка: каждая строка расшифровывается слева направо, русское слово сразу становится английским ----
     Первый кадр точно такой, как был: прежние строки стоят на прежних местах. */
  const ABC = { ru: "абвгдежзиклмнопрстуфхцчшыэюя", en: "abcdefghijklmnopqrstuvwxyz" };
  const view = () => document.getElementById("view"), skip = (n) => n.nodeType === 1 && n.matches(".pen, .pens, .tip, svg, img, .sd, .haze, script");
  const kids = (el) => [...el.childNodes].filter((n) => (n.nodeType === 1 || (n.nodeType === 3 && n.data.trim())) && !skip(n));
  const seenBox = (b) => b.bottom > -60 && b.top < innerHeight + 60 && b.width > 0;
  const ruler = document.createRange();
  function lines(n) {
    const all = [];
    for (const m of n.data.matchAll(/\s*\S+\s*/g)) {
      const lead = m[0].length - m[0].trimStart().length;
      ruler.setStart(n, m.index + lead); ruler.setEnd(n, m.index + lead + 1);
      const b = ruler.getBoundingClientRect(), last = all.at(-1), word = m[0].replace(/\s+/g, " ");
      if (last && Math.abs(last.y - b.top) < 4) last.text += word; else all.push({ text: word.trimStart(), x: b.left, y: b.top });
    }
    return all;
  }
  /* Страницы на двух языках собраны одинаково, поэтому куски текста находим по месту в дереве. */
  const shape = (el) => {
    const b = el.getBoundingClientRect();
    return { tag: el.tagName, x: b.left, y: b.top, w: b.width, h: b.height, kids: seenBox(b) ? kids(el).map((n) => (n.nodeType === 3 ? { all: n.data, lines: lines(n) } : shape(n))) : [] };
  };
  /* тот же ход, что у букв, чтобы соседи двигались вместе со словом */
  const soft = `linear(${Array.from({ length: 21 }, (_, i) => ease(i / 20).toFixed(4))})`;
  const GLIDE = { duration: 640, fill: "both", easing: CSS.supports("animation-timing-function", soft) ? soft : "cubic-bezier(.45,.05,.55,.95)" };
  /* Пока буквы меняются, flow помнит весь ход: второе нажатие на язык ведёт его назад с того же места. */
  let flow = null;
  const glide = (el, frames, o) => { const a = el.animate(frames, { ...GLIDE, ...o }); flow.all.push(a); return a; };
  const land = () => { const f = flow; if (!f) return; flow = null; cancelAnimationFrame(f.run); if (f.way < 0) f.home(); else f.tidy(); for (const a of f.all) a.cancel(); };
  function turn() {
    const f = flow; f.away ??= [path(), location.href]; f.way = -f.way; f.t = Math.min(f.t, 730);
    for (const a of f.all) { a.playbackRate = f.way; a.currentTime = Math.min(f.t, GLIDE.duration); }
    const [v, href] = f.way > 0 ? f.away : f.from;
    try { history.replaceState({ i: step, v }, "", href); } catch { /* в рамке без истории */ }
  }
  const shots = () => [...document.querySelectorAll("main img")];
  function fade(old) {
    shots().forEach((img, i) => {
      const o = old[i]; if (!o || o.img.src === img.src || !seenBox(img.getBoundingClientRect())) return;
      const box = img.parentNode; if (getComputedStyle(box).position === "static") box.style.position = "relative";
      Object.assign(o.img.style, { position: "absolute", left: `${img.offsetLeft}px`, top: `${img.offsetTop}px`, width: `${img.offsetWidth}px`, height: `${img.offsetHeight}px`, margin: 0, pointerEvents: "none" });
      o.img.alt = ""; box.append(o.img);
      glide(o.img, [{ opacity: 1 }, { opacity: 0 }]); flow.olds.push(o.img);
    });
  }
  function morph(was) {
    const texts = [], lift = [], abc = ABC[root.lang];
    const walk = (el, old, ux, uy) => {
      if (!old || old.tag !== el.tagName) return;
      const b = el.getBoundingClientRect(); if (!seenBox(b)) return;
      const flat = getComputedStyle(el).display === "inline";
      let dx = flat ? 0 : old.x - b.left - ux, dy = flat ? 0 : old.y - b.top - uy;
      if (Math.abs(dy) > innerHeight) return;
      if (el === view()) dx = dy = 0; /* сдвиг всей страницы утащил бы за собой закреплённую шапку */
      if (Math.abs(dx) + Math.abs(dy) < 0.5) dx = dy = 0;
      const wide = el.matches("a.path, .lang") && Math.abs(old.h - b.height) < 2 && Math.abs(old.w - b.width) > 1;
      const tall = el.matches(".opt, .qa, .cmd td, .ex") && Math.abs(old.h - b.height) > 0.5;
      if (dx || dy || wide || tall) lift.push([el, dx, dy, wide && [old.w, b.width], tall && [old.h, b.height]]);
      kids(el).forEach((n, i) => {
        const o = old.kids[i]; if (!o) return;
        if (n.nodeType === 1) o.tag && walk(n, o, ux + dx, uy + dy);
        else if (o.all && o.all !== n.data) texts.push({ n, from: o.lines, to: lines(n), ux: ux + dx, uy: uy + dy });
      });
    };
    walk(view(), was, 0, 0);
    for (const [el, dx, dy, w, h] of lift) {
      if (h) glide(el, [{ height: `${h[0]}px` }, { height: `${h[1]}px` }], { pseudoElement: "::after" });
      if (dx || dy) glide(el, [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }]);
      if (w) glide(el, [{ width: `${w[0]}px`, whiteSpace: "nowrap" }, { width: `${w[1]}px`, whiteSpace: "nowrap" }]);
    }
    const rows = [];
    for (const t of texts) {
      if (!t.to.length || !t.from.length) continue;
      const box = document.createElement("x-t"), real = document.createElement("x-r"), zero = t.to[0];
      real.textContent = t.n.data; box.append(real); t.box = box; t.text = t.n.data;
      for (let i = 0; i < Math.max(t.from.length, t.to.length); i++) {
        const a = t.from[i], b = t.to[i], s = document.createElement("x-l"); s.setAttribute("aria-hidden", "true");
        const ax = a ? a.x - t.ux : b.x, ay = a ? a.y - t.uy : b.y, bx = b ? b.x : ax, by = b ? b.y : ay;
        s.textContent = a?.text ?? ""; s.style.left = `${ax - zero.x}px`; s.style.top = `${ay - zero.y}px`;
        if (Math.abs(bx - ax) + Math.abs(by - ay) > 0.5) glide(s, [{ transform: "none" }, { transform: `translate(${bx - ax}px, ${by - ay}px)` }]);
        box.append(s); rows.push({ s, at: a, left: ax - zero.x, top: ay - zero.y, a: a?.text ?? "", b: b?.text ?? "", late: t.n.parentNode.closest("header") ? 0 : Math.random() * 90 });
      }
      t.n.replaceWith(box);
    }
    /* шрифт и строка округляются по-разному: сверяем с прежним местом и подгоняем до доли пикселя */
    const off = rows.map((j) => { const b = j.at && j.s.getBoundingClientRect(); return b && [b.left - j.at.x, b.top - j.at.y]; });
    rows.forEach((j, i) => { const o = off[i]; if (o && Math.abs(o[0]) + Math.abs(o[1]) > 0.02 && Math.abs(o[1]) < 20) { j.s.style.left = `${j.left - o[0]}px`; j.s.style.top = `${j.top - o[1]}px`; } });
    let seen = 0, last = performance.now(); const f = flow;
    f.tidy = () => { for (const t of texts) t.box?.replaceWith(t.text); for (const o of f.olds) o.remove(); };
    const tick = (now) => {
      f.t = Math.max(0, f.t + Math.max(0, now - last) * f.way); last = now; const t = f.t;
      if (t > 760 || (f.way < 0 && !t && !tide && f.still)) return land(); /* назад: сначала кадр с прежними буквами, потом сама прежняя страница */
      f.run = requestAnimationFrame(tick);
      if (f.way < 0 && !t) { f.still = true; seen = 0; } else f.still = false;
      if (now - seen < 30) return; seen = now;
      for (const j of rows) {
        const p = clamp((t - j.late) / 640), q = ease(j.b ? (j.a ? p : clamp(p * 2 - 1)) : clamp(p * 2)); /* лишняя строка уходит раньше, новая приходит позже */
        if (q === j.q) continue; j.q = q;
        const n = Math.round(q * j.b.length), o = Math.round(q * j.a.length), k = q === 0 || q === 1 ? 0 : Math.min(3, j.b.length - n, j.a.length - o);
        let mid = ""; /* на границе три буквы ещё подбираются, пробелы и знаки свои */
        for (let i = n; i < n + k; i++) { const c = j.b[i], x = abc[Math.floor(Math.random() * abc.length)]; mid += !/\p{L}/u.test(c) ? c : c === c.toLowerCase() ? x : x.toUpperCase(); }
        j.s.textContent = j.b.slice(0, n) + mid + j.a.slice(o + k);
      }
    };
    f.run = requestAnimationFrame(tick);
  }
  /* Что у верхнего края: подраздел, настройка или вопрос и сколько до него. Якоря на обоих языках одинаковые. */
  const spot = () => {
    if (scrollY < 200) return null;
    const el = [...document.querySelectorAll("main [id]")].findLast((x) => x.getBoundingClientRect().top < 160);
    return el ? { id: el.id, y: el.getBoundingClientRect().top } : null;
  };
  function tongue(change, y, back) {
    land(); root.classList.add("still");
    const old = shots().map((img) => ({ img }));
    const at = spot(), from = scrollY, was = shape(view()), side = document.querySelector(".side")?.scrollTop, pen = document.querySelector(".pen"), lined = pen?.closest("[id]").id, long = pen?.firstChild.getBoundingClientRect().width;
    const u0 = window.docsPath ?? here, start = [u0, window.docsPath || history.state?.v === u0 ? location.href : u0];
    change();
    const el = at && document.getElementById(at.id);
    scrollTo({ top: y ?? (el ? el.getBoundingClientRect().top + scrollY - at.y : from), behavior: "instant" }); look();
    const s = document.querySelector(".side"); if (s) s.scrollTop = side;
    const now = scrollY;
    if (!calm.matches) flow = { way: 1, t: 0, run: 0, all: [], olds: [], from: start, home: () => {
      /* Буквы вернулись: ставим саму прежнюю страницу на то же место. */
      const q = box(), typed = document.activeElement === q ? q.value : null, top = from + scrollY - now, left = document.querySelector(".side")?.scrollTop;
      root.classList.add("still"); back();
      scrollTo({ top, behavior: "instant" }); look(); const s = document.querySelector(".side"); if (s) s.scrollTop = left;
      if (lined) underline(lined, pen);
      if (typed !== null) { box().focus({ preventScroll: true }); box().value = typed; show(); }
      void view().offsetHeight; root.classList.remove("still");
    } };
    if (lined) { /* та же линия, только тянется под новую длину */
      underline(lined, pen); const svg = document.querySelector(".pen svg");
      if (svg && flow) glide(svg, [{ transform: `scaleX(${long / svg.getBoundingClientRect().width})` }, { transform: "none" }]);
    }
    void view().offsetHeight; root.classList.remove("still");
    if (flow) { morph(was); fade(old); }
  }

  /* На сайте вторая страница подгружается заранее и встаёт на место этой, адрес меняется. В показе всё уже внутри. */
  const pages = new Map();
  const load = (u) => {
    if (!pages.has(u)) pages.set(u, (async () => {
      const r = await fetch(u); if (!r.ok) throw new Error(r.status);
      const d = new DOMParser().parseFromString(await r.text(), "text/html"), lang = d.documentElement.lang;
      if (!window.DOCS?.[lang]) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = `/lucy/docs/search-${lang}.js`; s.onload = ok; s.onerror = no; document.head.append(s); });
      return { lang, title: d.title, html: d.getElementById("view").innerHTML };
    })().catch((e) => { pages.delete(u); throw e; }));
    return pages.get(u);
  };
  let here = path();
  const rise = (el) => { if (el && !calm.matches) el.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: "cubic-bezier(.2,.7,.2,1)" }); };
  const put = (u, v) => { here = u; page = v; root.lang = v.lang; document.title = v.title; view().innerHTML = v.html; mount(); };
  let page = { lang: root.lang, title: document.title, html: view().innerHTML };
  /* Как в Telegram: прежняя страница уезжает, новая въезжает следом одной лентой. Шапка и поиск остаются на месте. */
  const EASE = { duration: 480, easing: "cubic-bezier(.22,.75,.2,1)" };
  const rows = () => new Map([...document.querySelectorAll(".side > ul > li > a")].map((a) => [a.pathname, a.getBoundingClientRect().top]));
  function slide(u, v, place) {
    const old = document.querySelector("main"), cols = document.querySelector(".cols"), side = document.querySelector(".side"), b = old.getBoundingClientRect(), was = rows(), to = [...was.keys()];
    const way = to.indexOf(u) >= to.indexOf(window.docsPath ?? here) ? 1 : -1 /* при «назад» адрес уже новый, поэтому откуда едем, смотрим по here */, moves = !calm.matches;
    if (moves) for (const a of old.getAnimations()) a.cancel();
    const gone = document.createElement("div"), next = document.createElement("template"); next.innerHTML = v.html; gone.className = "gone"; gone.setAttribute("aria-hidden", "true"); gone.inert = true;
    old.replaceWith(next.content.querySelector("main")); document.querySelector(".toc").replaceWith(next.content.querySelector(".toc"));
    const top = side.scrollTop; side.innerHTML = next.content.querySelector(".side").innerHTML; side.scrollTop = top;
    document.querySelector(".top .lang").setAttribute("href", next.content.querySelector(".lang").getAttribute("href"));
    root.lang = v.lang; document.title = v.title;
    if (window.docsPath) window.docsAt(u); else { here = u; page = v; }
    mount(); hold = 0; place();
    if (!moves) return Promise.resolve();
    hold = performance.now() + 3000; /* пока едет, подраздел слева не пересчитываем */
    const main = document.querySelector("main"), far = innerHeight * way;
    Object.assign(old.style, { position: "absolute", left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, margin: 0 });
    gone.append(old); document.body.append(gone);
    const seam = document.createElement("div"); seam.className = "seam"; seam.setAttribute("aria-hidden", "true"); /* стык двух страниц: без него обрезанные строки наползают друг на друга */
    Object.assign(seam.style, { left: `${b.left - 60}px`, width: `${b.width + 120}px`, top: way > 0 ? "100vh" : 0 }); document.body.append(seam); cols.classList.add("sliding");
    const n = main.getBoundingClientRect(); main.style.clipPath = `inset(${Math.max(0, -n.top)}px -60px ${Math.max(0, n.bottom - innerHeight)}px)`; /* только то, что на экране: полосы не перекрываются */
    gone.animate([{ transform: "none" }, { transform: `translateY(${-far}px)` }], { ...EASE, fill: "both" });
    seam.animate([{ transform: "none" }, { transform: `translateY(${-far}px)` }], { ...EASE, fill: "both" });
    seam.animate([{ opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: EASE.duration, fill: "both" });
    for (const a of document.querySelectorAll(".side > ul > li > a")) { const d = was.get(a.pathname) - a.getBoundingClientRect().top; if (d && !narrow.matches) a.parentNode.animate([{ transform: `translateY(${d}px)` }, { transform: "none" }], EASE); }
    const subs = document.querySelector(".side .subs"); if (subs && !narrow.matches) subs.animate([{ opacity: 0 }, { opacity: 0, offset: 0.5 }, {}], { duration: 600 }) /* когда разделы уже разъехались, иначе надписи ложатся друг на друга */;
    rise(document.querySelector(".toc"));
    return main.animate([{ transform: `translateY(${far}px)` }, { transform: "none" }], EASE).finished.catch(() => {}).then(() => { gone.remove(); seam.remove(); if (!main.isConnected || main.getAnimations().length) return; main.style.clipPath = ""; cols.classList.remove("sliding"); hold = 0; });
  }
  let trip = 0;
  async function visit(u, id, y) { /* y: вернулись «назад» на прежнее место */
    const mine = ++trip, back = y !== undefined; let v;
    try { v = window.docsView ? window.docsView(u) : await load(u); } catch { location.href = u + (id ? `#${id}` : ""); return; }
    if (mine !== trip) return;
    land(); lift(); seek(false); drawer(false); if (!back) keep();
    const done = slide(u, v, () => {
      const el = id ? document.getElementById(id) : null;
      scrollTo({ top: y ?? (el ? el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(root).scrollPaddingTop) : 0), behavior: "instant" });
      const part = el?.closest("section"); if (part && y == null) mark(part.id); else look();
    });
    if (!back) { step++; try { history.pushState({ i: step, v: u }, "", window.docsPath ? undefined : u + (id ? `#${id}` : "")); } catch { /* в рамке без истории */ } window.goatcounter?.count?.({ path: u, title: v.title }); }
    await done; if (mine === trip) { if (!id || back) look(); trace(id); }
  }
  window.docsVisit = visit;
  const other = (a) => { const u = a?.pathname; return a && a.origin === location.origin && !a.target && !a.matches(".lang") && /^\/lucy\/docs\/(en\/)?([a-z]+\/)?$/.test(u) && u !== here && /\/en\//.test(u) === (root.lang === "en") ? u : null; };
  const swap = (change, y) => { const u = window.docsPath ?? here, v = page; tongue(change, y, () => (window.docsPath ? window.docsShow(u) : put(u, v))); };
  if (!window.docsPath) {
    pages.set(here, Promise.resolve(page));
    for (const ev of ["pointerover", "touchstart"]) document.addEventListener(ev, (e) => { const u = other(e.target.closest?.("a")); if (u) load(u).catch(() => {}); }, { passive: true });
    document.addEventListener("click", (e) => { const a = e.target.closest?.("a"), u = other(a); if (!u || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); visit(u, a.hash.slice(1)); });
    addEventListener("load", () => setTimeout(() => { const a = document.querySelector(".lang"); if (a) load(a.pathname).catch(() => {}); }, 800));
    document.addEventListener("click", async (e) => {
      const a = e.target.closest?.(".lang"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); if (flow) return turn(); const u = a.pathname;
      try { const v = await load(u); if (here === u) return; keep(); swap(() => put(u, v)); step++; history.pushState({ i: step, v: u }, "", u); window.goatcounter?.count?.({ path: u, title: v.title }); } catch { location.href = u; }
    });
  }

  /* ---- спрятать разделы слева или подразделы ---- */
  function flip(k) {
    const at = spot(), main = document.querySelector("main"), x = main.getBoundingClientRect().left;
    const on = root.classList.toggle(k); save(`docs-${k}`, on ? "1" : "0"); said();
    if (k !== "bare") return;
    /* Место ставим сразу, а сдвиг рисуем: строки не перевёрстываются на каждом кадре. */
    const el = at && document.getElementById(at.id); if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - at.y, behavior: "instant" });
    const d = x - main.getBoundingClientRect().left;
    if (d && !calm.matches) main.animate([{ transform: `translateX(${d}px)` }, { transform: "none" }], { duration: 350, easing: "cubic-bezier(.2,.7,.2,1)" });
  }
  const said = () => {
    const say = (s, on) => document.querySelector(s)?.setAttribute("aria-expanded", String(on));
    say(".pane", narrow.matches ? root.classList.contains("drawer") : !root.classList.contains("bare")); say(".turn", !root.classList.contains("shut"));
  };
  /* На телефоне тот же столбец выезжает слева. Закрыть: кнопка, нажатие мимо, смахнуть влево, Esc. */
  function drawer(on) {
    if (on === root.classList.contains("drawer")) return;
    const side = document.querySelector(".side"), a = side?.querySelector(".sub a.here") ?? side?.querySelector("[aria-current]");
    if (on && a) side.scrollTop += a.getBoundingClientRect().top - side.clientHeight / 2;
    root.classList.toggle("drawer", on); said();
  }
  narrow.addEventListener("change", () => { root.classList.remove("drawer"); said(); });
  document.addEventListener("click", (e) => {
    if (!root.classList.contains("drawer") || e.target.closest?.(".pane, .sky, .lang, .turn")) return;
    const inSide = e.target.closest?.(".side");
    if (!inSide && !e.target.closest?.(".top")) { e.preventDefault(); e.stopPropagation(); }
    if (!inSide || e.target.closest("a")) drawer(false);
  }, true);
  let swipe = null;
  addEventListener("touchstart", (e) => { const t = e.touches[0]; swipe = root.classList.contains("drawer") && e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null; }, { passive: true });
  addEventListener("touchend", (e) => { const t = e.changedTouches[0]; if (swipe && swipe.x - t.clientX > 50 && Math.abs(t.clientY - swipe.y) < 60) drawer(false); swipe = null; }, { passive: true });
  document.addEventListener("click", (e) => { const b = e.target.closest?.(".pane, .turn"); if (!b) return; if (b.matches(".pane") && narrow.matches) drawer(!root.classList.contains("drawer")); else flip(b.matches(".pane") ? "bare" : "shut"); });

  /* ---- «Открыть в Lucy» ---- */
  root.classList.toggle("win", /win/i.test(navigator.userAgentData?.platform ?? navigator.platform));
  let quiet = 0;
  function tell(text) {
    document.querySelector(".tell")?.remove(); clearTimeout(quiet);
    const box = document.createElement("div"); box.className = "tell"; box.setAttribute("role", "status"); box.textContent = text;
    document.body.append(box); quiet = setTimeout(() => box.remove(), 6000);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href^="lucy:"]'); if (!a) return;
    /* Вели мышкой, чтобы выделить и скопировать текст: это не нажатие. */
    const picked = getSelection(); if (e.detail && picked && !picked.isCollapsed && picked.containsNode(a, true)) { e.preventDefault(); return; }
    const ru = root.lang === "ru";
    if (window.docsPath) { e.preventDefault(); return tell(ru ? "Здесь только показ. На сайте эта кнопка откроет место в Lucy." : "This is a preview. On the site this button opens the place in Lucy."); }
    /* Lucy или вопрос браузера забирают окно себе. Ничего не случилось: её нет или она старая. */
    let gone = false; const off = () => { gone = true; }; addEventListener("blur", off, { once: true });
    setTimeout(() => { removeEventListener("blur", off); if (!gone && !document.hidden) tell(ru ? `Не открылось? Нужна последняя версия Lucy, хотя бы раз запущенная на этом ПК.` : `Didn't open? You need the latest Lucy, started at least once on this PC.`); }, 2000);
  });

  /* ---- страница ---- */
  let spy;
  function mount() {
    const b = sky();
    b.innerHTML = SVG; b.setAttribute("aria-checked", String(isLight())); draw(b, pos);
    grab(b); said();
    index = (window.DOCS?.[root.lang] ?? []).map((e) => ({ ...e, tw: words(e.t), kw: words(e.k ?? ""), xw: words(e.x) }));
    root.classList.remove("seek");
    const q = box(), d = document.querySelector(".sd");
    q.onfocus = () => seek(true); q.oninput = show;
    d.onmousedown = (e) => e.preventDefault(); /* курсор остаётся в поле */
    d.onmousemove = (e) => { const a = e.target.closest("a"), n = a ? [...d.querySelectorAll("li a")].indexOf(a) : sel; if (n !== sel) pick(n, true); };
    d.onclick = (e) => { if (e.target.closest("a") && !e.ctrlKey && !e.metaKey) { want = d.pens(e.target.closest("a")); setTimeout(() => seek(false)); } };
    q.onkeydown = (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); pick(sel + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); pick(sel - 1); }
      else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); d.querySelector("a.sel")?.click(); }
    };
    /* где мы сейчас: подраздел слева, его содержимое справа, на телефоне то же в панели слева */
    const parts = [...document.querySelectorAll("main section")], side = document.querySelector(".side");
    let now = null;
    mark = (id) => {
      if (id === now) return; const fresh = now === null; now = id;
      document.querySelectorAll(".sub a").forEach((a) => a.classList.toggle("here", a.hash.slice(1) === id));
      document.querySelectorAll(".toc ul").forEach((u) => { const on = u.dataset.of === id; if (on && !fresh && !u.classList.contains("on")) rise(u); u.classList.toggle("on", on); });
      const a = side?.querySelector(".sub a.here");
      if (a && !root.matches(".shut") && (narrow.matches || !root.matches(".bare"))) { const r = a.getBoundingClientRect(), s = side.getBoundingClientRect(); if (r.top < s.top + 40 || r.bottom > s.bottom - 40) side.scrollTop += r.top - s.top - s.height / 2; }
    };
    look = () => {
      if (!parts.length) return;
      if (hold > performance.now()) return;
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      mark((end ? parts.at(-1) : parts.findLast((p) => p.getBoundingClientRect().top < 160) ?? parts[0]).id);
    };
    spy?.abort(); spy = new AbortController();
    let wait = 0;
    addEventListener("scroll", () => { wait ||= requestAnimationFrame(() => { wait = 0; look(); }); }, { passive: true, signal: spy.signal });
    look();
  }
  addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
    if ((e.ctrlKey || e.metaKey) && e.code === "KeyK") { e.preventDefault(); openSearch(); }
    else if (e.key === "Escape") { seek(false); drawer(false); }
    else if (e.key === "/" && !typing) { e.preventDefault(); openSearch(); }
  });
  /* плашка «Покажет в Люси» всегда на целом пикселе экрана, иначе в конце движения дёргается */
  const level = (e) => {
    const a = e.target.closest?.("a.path"), t = a?.querySelector(".tip"); if (!t || t.style.left) return;
    const r = a.getBoundingClientRect(), k = devicePixelRatio, at = (v) => Math.round(v * k) / k;
    t.style.left = at(r.right + 12) - r.left + "px"; t.style.top = at(r.top + r.height / 2 - 15) - r.top + "px";
  };
  addEventListener("pointerover", level, { passive: true }); addEventListener("focusin", level);
  window.docsMount = mount;
  window.docsDraw = (p) => draw(sky(), p); /* для проверки кадров */
  mount();
})();
