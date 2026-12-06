/* =========================================================
   Gaya dokumentasi: jejak lokasi (breadcrumb), daftar isi
   "Di halaman ini" dengan penanda posisi, tautan per judul,
   info halaman (waktu baca), dan menu samping yang bisa dilipat.
   ========================================================= */
(function () {
  "use strict";
  const A = window.APP;
  if (!A) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/&amp;/g, "dan").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  const partName = (p) => p.replace(/&amp;/g, "&").replace(/^([A-Z]) · /, "$1. ");
  // tiap bagian punya warna sendiri: dipakai di menu, jejak lokasi, judul, dan daftar isi
  const partKey = (p) => { const m = /^([A-Z]) ·/.exec(p); return m ? m[1].toLowerCase() : p.toLowerCase().replace(/[^a-z]+/g, ""); };
  const TOPH = () => (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top-h")) || 56) + 24;

  /* ---------- daftar isi di kanan (layar lebar) ---------- */
  const layout = $(".layout");
  const toc = document.createElement("aside");
  toc.className = "toc no-term";
  toc.setAttribute("aria-label", "Di halaman ini");
  layout.appendChild(toc);

  /* ---------- tanda salin tautan ---------- */
  const toast = document.createElement("div");
  toast.className = "doc-toast"; toast.setAttribute("role", "status"); toast.hidden = true;
  document.body.appendChild(toast);
  let tt = 0;
  function say(t) { toast.textContent = t; toast.hidden = false; clearTimeout(tt); tt = setTimeout(() => { toast.hidden = true; }, 1600); }

  const built = new Set();
  let heads = [];

  function headsOf(pg) {
    // judul bagian bab (h2) yang terlihat; bukan judul di dalam kartu, dialog, atau lipatan tertutup
    return $$("h2", pg).filter((h) => !h.closest(".tip-layer, dialog, details:not([open]), [hidden]") && h.offsetParent !== null);
  }
  function textOf(h) { const c = h.cloneNode(true); $$(".h-anchor", c).forEach((a) => a.remove()); return c.textContent.replace(/\s+/g, " ").trim(); }

  function prepare(pg) {
    const P = A.PAGE[pg.id];
    const head = $(".page-head", pg);
    if (!built.has(pg.id) && head) {
      built.add(pg.id);
      // jejak lokasi
      if (pg.id !== "mulai") {
        const nav = document.createElement("nav");
        nav.className = "crumbs no-term"; nav.setAttribute("aria-label", "Lokasi halaman");
        const first = A.ORDER.find((id) => A.PAGE[id].part === P.part);
        nav.innerHTML = `<a href="#mulai">Beranda</a><span aria-hidden="true">/</span>${first && first !== pg.id ? `<a href="#${first}">${esc(partName(P.part))}</a>` : `<span>${esc(partName(P.part))}</span>`}<span aria-hidden="true">/</span><span aria-current="page">${P.n ? "Bab " + P.n + " · " : ""}${P.short}</span>`;
        head.prepend(nav);
        head.classList.add("has-crumbs");
      }
      // info halaman: waktu baca
      const words = $$("p, li, td, figcaption, summary", pg).filter((e) => !e.closest(".table-wrap table, .tip-layer, .search-results")).reduce((n, e) => n + (e.textContent.trim().split(/\s+/).length || 0), 0);
      const meta = document.createElement("p");
      meta.className = "page-meta no-term";
      const min = Math.max(2, Math.round(words / 180));
      meta.innerHTML = `<span>± ${min} menit baca</span><span>Diperbarui Desember 2026</span>`;
      head.appendChild(meta);
      // daftar isi ringkas untuk layar sempit
      const box = document.createElement("details");
      box.className = "toc-inline no-term";
      box.innerHTML = `<summary>Di halaman ini</summary><ol></ol>`;
      head.after(box);
    }
    // tautan pada judul
    headsOf(pg).forEach((h) => {
      if (!h.id) {
        let id = pg.id + "-" + slug(textOf(h)), k = 2;
        while (document.getElementById(id)) id = pg.id + "-" + slug(textOf(h)) + "-" + k++;
        h.id = id;
      }
      if (!$(".h-anchor", h)) h.insertAdjacentHTML("beforeend", `<a class="h-anchor" href="#${h.id}" aria-label="Tautan ke bagian ini">#</a>`);
    });
  }

  function draw() {
    const id = A.current(); const pg = id && document.getElementById(id);
    if (!pg) return;
    prepare(pg);
    document.body.dataset.part = partKey(A.PAGE[id].part.replace(/&amp;/g, "&"));
    heads = headsOf(pg);
    const list = heads.map((h) => `<li><a href="#${h.id}" data-toc="${h.id}">${esc(textOf(h))}</a></li>`).join("");
    const show = heads.length >= 2;
    document.body.classList.toggle("has-toc", show);
    // tombol < dan > ke bab sebelum/sesudah, di samping "kembali ke atas"
    const i = A.ORDER.indexOf(id), prev = A.ORDER[i - 1], next = A.ORDER[i + 1];
    const nm = (k) => { const P = A.PAGE[k]; return (P.n ? "Bab " + P.n + " · " : "") + String(P.short).replace(/&amp;/g, "&"); };
    const step = (k, cls, sym, lab) => k
      ? `<a class="toc-step ${cls}" href="#${k}" title="${lab}: ${esc(nm(k))}" aria-label="${lab}: ${esc(nm(k))}">${sym}</a>`
      : `<span class="toc-step ${cls}" aria-hidden="true">${sym}</span>`;
    const navRow = `<div class="toc-nav">${step(prev, "prev", "‹", "Bab sebelumnya")}<a class="toc-top" href="#${id}">↑ Kembali ke atas</a>${step(next, "next", "›", "Bab berikutnya")}</div>`
      + `<p class="toc-near">${prev ? `<a href="#${prev}"><span>‹ Sebelumnya</span>${esc(nm(prev))}</a>` : ""}${next ? `<a href="#${next}"><span>Berikutnya ›</span>${esc(nm(next))}</a>` : ""}</p>`;
    toc.innerHTML = show ? `<p class="toc-h">Di halaman ini</p><ol>${list}</ol>${navRow}` : "";
    const box = pg.querySelector(":scope > .toc-inline");
    if (box) { box.hidden = !show; box.querySelector("ol").innerHTML = list; }
    spy();
  }

  function spy() {
    if (!heads.length) return;
    const lim = TOPH() + 40;
    let cur = heads[0].id;
    for (const h of heads) { if (h.getBoundingClientRect().top <= lim) cur = h.id; else break; }
    $$("a[data-toc]", toc).forEach((a) => a.classList.toggle("on", a.dataset.toc === cur));
    const on = $("a.on", toc);
    if (on && toc.scrollHeight > toc.clientHeight) {
      const r = on.getBoundingClientRect(), t = toc.getBoundingClientRect();
      if (r.top < t.top + 40 || r.bottom > t.bottom - 40) toc.scrollTop += r.top - t.top - t.height / 2;
    }
  }
  let raf = 0;
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; spy(); }); }, { passive: true });

  // salin tautan saat ikon # diklik; lipat daftar isi ringkas setelah memilih
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".h-anchor");
    if (a) {
      const url = location.href.split("#")[0] + a.getAttribute("href");
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => say("Tautan bagian ini disalin"), () => {});
    }
    const t = e.target.closest(".toc-inline a");
    if (t) t.closest("details").open = false;
    if (e.target.closest(".toc-top")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });

  // judul yang dibuat belakangan (mis. isi klaster, fokus produk) ikut masuk daftar isi
  let mt = 0;
  new MutationObserver((ms) => {
    if (ms.every((m) => m.target.closest && m.target.closest(".toc, .crumbs, .toc-inline, .tip-layer"))) return;
    clearTimeout(mt); mt = setTimeout(draw, 250);
  }).observe($("#main"), { childList: true, subtree: true });
  document.addEventListener("toggle", (e) => { if (e.target.matches && e.target.matches("details") && $("h2", e.target)) { clearTimeout(mt); mt = setTimeout(draw, 50); } }, true);
  document.addEventListener("pagechange", () => setTimeout(draw, 0));

  /* ---------- menu samping: kelompok bisa dilipat ---------- */
  const side = $("#sidebar");
  let shut = new Set();
  try { shut = new Set(JSON.parse(localStorage.getItem("sideShut") || "[]")); } catch (e) { /* abaikan */ }
  function groupSide() {
    $$(".side-part", side).forEach((p) => {
      if (p.tagName === "BUTTON") return;
      const list = p.nextElementSibling;
      if (!list || !list.matches(".side-list")) return;
      const name = p.textContent;
      const b = document.createElement("button");
      b.type = "button"; b.className = "side-part"; b.dataset.pk = list.dataset.pk = partKey(name); b.innerHTML = `<span>${esc(name)}</span><i aria-hidden="true"></i>`;
      const hasActive = !!list.querySelector("a.active");
      const closed = shut.has(name) && !hasActive;
      b.setAttribute("aria-expanded", String(!closed));
      list.hidden = closed;
      b.addEventListener("click", () => {
        const open = list.hidden;
        list.hidden = !open; b.setAttribute("aria-expanded", String(open));
        open ? shut.delete(name) : shut.add(name);
        try { localStorage.setItem("sideShut", JSON.stringify([...shut])); } catch (e) { /* abaikan */ }
      });
      p.replaceWith(b);
    });
  }
  // menu samping digambar ulang saat bab baru dibuka (tanda ✓)
  new MutationObserver(() => groupSide()).observe(side, { childList: true });
  groupSide();
  document.addEventListener("pagechange", () => {
    // pastikan kelompok bab yang sedang dibuka tidak terlipat
    const a = $("a.active", side); const list = a && a.closest(".side-list");
    if (list && list.hidden) { list.hidden = false; const b = list.previousElementSibling; if (b) b.setAttribute("aria-expanded", "true"); }
    if (a) { const r = a.getBoundingClientRect(), s = side.getBoundingClientRect(); if (r.top < s.top || r.bottom > s.bottom) side.scrollTop += r.top - s.top - s.height / 3; }
  });

  // beri id ke semua judul bab sejak awal, supaya tautan langsung ke satu bagian bisa dibuka
  $$(".page h2").forEach((h) => {
    if (h.id) return;
    const pg = h.closest(".page"); let id = pg.id + "-" + slug(textOf(h)), k = 2;
    while (document.getElementById(id)) id = pg.id + "-" + slug(textOf(h)) + "-" + k++;
    h.id = id;
  });
  const want = decodeURIComponent(location.hash.slice(1));
  if (want && document.getElementById(want) && !document.getElementById(want).closest("#" + A.current())) A.route();
  draw();
})();
