/* =========================================================
   Peta pikiran (mindmap) interaktif: pohon mendatar yang bisa
   dibuka-tutup, digeser, dan diperbesar. Tanpa pustaka luar.
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA;
  const svg = document.getElementById("mm");
  if (!svg) return;
  const wrap = document.getElementById("mmWrap");
  const NS = "http://www.w3.org/2000/svg";
  const S = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; };
  const COLORS = ["var(--c-bahan)", "var(--c-utama)", "var(--c-penolong)", "var(--c-samping)", "var(--c-residu)", "#8a5cc2", "#1f8a8a", "#c24f7a", "#6b8f1f", "var(--c-antara)"];

  /* ---------------- data per mode ---------------- */
  const I = (id, label) => D.items[id] ? { label: label || D.items[id].short || D.items[id].name, item: id } : null;
  const G = (t, label) => ({ label: label || t, glos: t });
  const P = (id, label) => D.processes[id] ? { label: label || D.processes[id].name, proc: id } : null;
  const clean = (arr) => arr.filter(Boolean);
  const more = (k) => ({ label: `Semua produk ${D.clusters[k].name.toLowerCase()} →`, href: "#klaster/" + k, more: true });

  function besar() {
    return { label: "Kelapa sawit", href: "#mulai", children: [
      { label: "Kebun & buah", href: "#bahan", children: clean([I("tbs", "Tandan buah segar (TBS)"), G("Mesokarp, endokarp & kernel", "Bagian buah"), G("Dura, Pisifera & Tenera", "Varietas"), G("Brondolan"), I("cpo", "Daging buah → CPO"), I("pk", "Inti → minyak inti")]) },
      { label: "Pabrik kelapa sawit (PKS)", href: "#pks", children: [
        { label: "Proses", children: clean([G("Sterilisasi (perebusan)", "Sterilisasi"), G("Thresher", "Perontokan"), G("Digester", "Pelumatan"), G("Screw press", "Pengempaan"), G("Klarifikasi"), G("Ripple mill", "Stasiun inti"), G("OER", "Rendemen (OER)")]) },
        { label: "Produk utama", children: clean([I("cpo"), I("pk")]) },
        { label: "Produk samping padat", children: clean([I("efb"), I("fiber-frond"), I("pks-shell"), I("decanter-solid"), I("bunch-ash")]) },
        { label: "Limbah cair (POME)", children: clean([G("POME"), I("pome-oil"), I("hapor"), I("efb-oil"), I("biogas")]) }
      ] },
      { label: "Pabrik lanjutan", href: "#pabrikpeta", children: [
        { label: "Pabrik minyak inti (KCP)", href: "#pabrikkcp", children: clean([I("cpko"), I("pke"), I("pkm")]) },
        { label: "Refinery & fraksinasi", href: "#pabrikref", children: clean([G("Degumming"), G("Bleaching (pemucatan)", "Pemucatan"), G("Deodorisasi"), G("Fraksinasi kering"), I("rbdpo"), I("olein"), I("stearin"), I("pfad")]) },
        { label: "Pabrik biodiesel", href: "#pabrikbio", children: clean([G("Transesterifikasi"), I("methanol"), I("naome"), I("fame"), I("crude-glycerin"), I("fatty-matter")]) },
        { label: "Pabrik oleokimia", href: "#pabrikoleo", children: clean([G("Fat splitting"), I("fatty-acid"), I("fatty-alcohol"), I("refined-glycerin"), I("soap-noodle"), I("sls")]) }
      ] },
      { label: "Kimia minyak", href: "#kimia", children: clean([G("Asam lemak"), G("Trigliserida"), G("Ester & esterifikasi"), G("Reaksi bolak-balik & kesetimbangan", "Reaksi bolak-balik"), G("Katalis"), G("Hidrolisis"), G("Transesterifikasi"), G("Saponifikasi", "Penyabunan"), G("Hidrogenasi"), G("Oksidasi lemak", "Oksidasi")]) },
      { label: "Pemurnian & fraksinasi", href: "#klaster/rafinasi", children: clean([P("degum", "Degumming & pemucatan"), P("deodor", "Deodorisasi"), P("fraksi", "Fraksinasi"), I("rbdpo"), I("olein"), I("stearin"), I("pfad"), I("sbe"), more("rafinasi")]) },
      { label: "Inti sawit (laurik)", href: "#klaster/inti", children: clean([I("cpko"), I("pke"), I("rbdpko"), I("pkfad"), I("pk-olein"), I("pk-stearin"), more("inti")]) },
      { label: "Pangan & lemak khusus", href: "#klaster/pangan", children: clean([I("cooking-oil"), I("margarine"), I("shortening"), I("hydrofat"), I("interesterified"), I("cbe"), I("mct"), I("opo"), more("pangan")]) },
      { label: "Oleokimia", href: "#klaster/oleo", children: [
        { label: "Dasar", children: clean([P("split", "Fat splitting"), I("fatty-acid"), I("fatty-alcohol"), I("crude-glycerin"), I("refined-glycerin"), I("me-oleo"), more("oleo")]) },
        { label: "Turunan", children: clean([I("soap-noodle"), I("mes"), I("sls"), I("ethoxylate"), I("gms"), I("biolube"), I("epoxy-polyol"), more("turunan")]) }
      ] },
      { label: "Energi", href: "#klaster/energi", children: [
        { label: "Biodiesel (FAME)", href: "#peta", children: clean([I("fame"), I("dfame"), I("crude-glycerin"), I("fatty-matter"), I("light-end"), I("heavy-end"), I("blend")]) },
        ...clean([I("green-diesel"), I("saf"), I("green-gasoline"), I("biogas"), I("bioethanol")])
      ] },
      { label: "Fitonutrien", href: "#klaster/fito", children: clean([I("carotene"), I("vit-e"), I("squalene"), I("phytosterol"), I("palm-phenolics")]) },
      { label: "Biomassa", href: "#klaster/biomassa", children: clean([I("efb"), I("pks-shell"), I("activated-carbon"), I("biomass-pellet"), I("compost"), I("palm-plywood"), I("biochar"), more("biomassa")]) },
      { label: "Kode HS", href: "#hs", children: [
        { label: "Cara membaca & memilih", children: [G("Bab, Pos, Subpos & Pos tarif", "Bab · Pos · Subpos · Pos tarif"), G("KUMHS"), G("Karakter utama (KUMHS 3b)", "Karakter utama (3b)"), G("Catatan Penjelasan (EN)", "Catatan Penjelasan (EN)"), G("Senyawa tunggal (Bab 29)", "Senyawa tunggal (Bab 29)")] },
        { label: "Bab yang sering muncul", children: [["15", "Bab 15 · minyak & lemak"], ["23", "Bab 23 · bungkil & residu padat"], ["29", "Bab 29 · senyawa kimia tunggal"], ["34", "Bab 34 · sabun & surfaktan"], ["38", "Bab 38 · asam lemak industri, biodiesel"], ["44", "Bab 44 · kayu & arang"]].filter(([c]) => D.hsDict[c]).map(([c, l]) => ({ label: l, hs: c })) },
      ] },
      { label: "Pendalaman", children: [{ label: "Biodiesel (FAME)", href: "#peta" }, { label: "Fatty matter", href: "#fatty" }, { label: "Minyak residu PKS", href: "#residu" }, { label: "Olein & RBDPO (ekspor terbesar)", href: "#olahan" }, { label: "Lemak interesterifikasi", href: "#interester" }] }
    ] };
  }
  function klaster() {
    const CAT = ["bahan", "utama", "samping", "residu", "penolong", "antara"];
    return { label: "Produk sawit", href: "#pohon", children: Object.entries(D.clusters).map(([k, c]) => ({
      label: c.name, href: "#klaster/" + k,
      children: Object.keys(D.items).filter((id) => D.items[id].cluster === k).sort((a, b) => CAT.indexOf(D.items[a].cat) - CAT.indexOf(D.items[b].cat)).map((id) => I(id))
    })) };
  }
  function proses() {
    return { label: "Proses", href: "#pohon", children: Object.entries(D.clusters).map(([k, c]) => ({
      label: c.name, href: "#klaster/" + k,
      children: Object.keys(D.processes).filter((p) => D.processes[p].cluster === k).map((p) => ({ ...P(p), children: clean(D.processes[p].outs.map((o) => I(o))) }))
    })).filter((n) => n.children.length) };
  }
  function hs() {
    const ch = window.FAME_HS && window.FAME_HS.chapterOfItem;
    const groups = {};
    Object.keys(D.items).forEach((id) => { const c = ch ? ch(id) : (D.items[id].hs.match(/\d{2}/) || ["?"])[0]; (groups[c] = groups[c] || []).push(id); });
    return { label: "Kode HS produk sawit", href: "#kamus", children: Object.keys(groups).sort().map((c) => ({
      label: `Bab ${c}` + (D.chapters && D.chapters[c] ? " · " + D.chapters[c].short : ""), hs: D.hsDict[c] ? c : null,
      children: groups[c].map((id) => ({ ...I(id), label: (D.items[id].short || D.items[id].name) + "  " + D.items[id].hs.split(" ")[0] }))
    })) };
  }
  const BUILD = { besar, klaster, proses, hs };

  /* ---------------- status ---------------- */
  let mode = "besar", root = null, uid = 0;
  const tf = { x: 40, y: 0, k: 1 };
  function prep(n, depth, color, path) {
    n.id = n.id || "n" + (++uid);
    n.depth = depth;
    n.color = depth === 1 ? COLORS[path % COLORS.length] : color;
    n.open = depth === 0;
    (n.children || []).forEach((c, i) => prep(c, depth + 1, n.color, depth === 0 ? i : path));
  }
  function build(m) { mode = m; uid = 0; root = BUILD[m](); prep(root, 0, "var(--c-utama)", 0); render(true); }

  /* ---------------- tata letak ---------------- */
  const ctx = document.createElement("canvas").getContext("2d");
  function textW(s, depth) { ctx.font = `${depth <= 1 ? 600 : 400} ${depth === 0 ? 15 : 13}px system-ui, -apple-system, "Segoe UI", sans-serif`; return ctx.measureText(s).width; }
  const ROW = 30, GAP = 46;
  function layout() {
    const colW = [];
    const vis = [];
    (function walk(n) { vis.push(n); n.w = textW(n.label, n.depth) + (n.depth <= 1 ? 28 : 14); colW[n.depth] = Math.max(colW[n.depth] || 0, n.w); if (n.open) (n.children || []).forEach(walk); })(root);
    const colX = [0]; for (let d = 1; d < colW.length; d++) colX[d] = colX[d - 1] + colW[d - 1] + GAP;
    let leaf = 0;
    (function pos(n) {
      n.x = colX[n.depth];
      const kids = n.open ? n.children || [] : [];
      if (!kids.length) { n.y = leaf++ * ROW; return; }
      kids.forEach(pos);
      n.y = (kids[0].y + kids[kids.length - 1].y) / 2;
    })(root);
    return vis;
  }

  /* ---------------- gambar ---------------- */
  const vp = S("g", { class: "mm-vp" }, svg);
  const gl = S("g", { class: "mm-links" }, vp);
  const gn = S("g", { class: "mm-nodes" }, vp);
  const els = new Map();
  function render(fitAfter) {
    const vis = layout();
    gl.innerHTML = "";
    vis.forEach((n) => { if (n.open) (n.children || []).forEach((c) => {
      const x1 = n.x + n.w, y1 = n.y, x2 = c.x, y2 = c.y, mx = (x1 + x2) / 2;
      S("path", { d: `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`, stroke: c.color, class: "mm-link" }, gl);
    }); });
    const keep = new Set(vis.map((n) => n.id));
    els.forEach((el, id) => { if (!keep.has(id)) { el.remove(); els.delete(id); } });
    vis.forEach((n) => {
      let g = els.get(n.id);
      const kids = (n.children || []).length;
      if (!g) {
        g = S("g", { class: `mm-node d${Math.min(n.depth, 2)}${n.more ? " more" : ""}${n.warn ? " warn" : ""}`, tabindex: 0, role: "button" }, gn);
        g.dataset.id = n.id;
        g.style.setProperty("--b", n.color);
        if (n.depth <= 1) S("rect", { x: 0, y: -13 - (n.depth === 0 ? 2 : 0), width: n.w, height: 26 + (n.depth === 0 ? 4 : 0), rx: 14, class: "mm-pill" }, g);
        else S("line", { x1: 0, y1: 9, x2: n.w, y2: 9, class: "mm-under" }, g);
        const t = S("text", { x: n.depth <= 1 ? 14 : 2, y: n.depth <= 1 ? 5 : 4, class: "mm-text" + (n.item || n.glos || n.proc || n.hs || n.href ? " linked" : "") }, g);
        t.textContent = n.label;
        if (kids) {
          const tg = S("g", { class: "mm-tog", transform: `translate(${n.w + (n.depth <= 1 ? 9 : 7)},${n.depth <= 1 ? 0 : 9})` }, g);
          S("circle", { r: 8 }, tg);
          S("text", { class: "mm-cnt", y: 3.5, "text-anchor": "middle" }, tg);
        }
        g.style.transform = `translate(${(n.parentX ?? n.x)}px, ${(n.parentY ?? n.y)}px)`;
        els.set(n.id, g);
      }
      const tog = g.querySelector(".mm-tog");
      if (tog) { tog.classList.toggle("open", !!n.open); tog.querySelector(".mm-cnt").textContent = n.open ? "–" : kids; }
      requestAnimationFrame(() => { g.style.transform = `translate(${n.x}px, ${n.y}px)`; });
      (n.children || []).forEach((c) => { c.parentX = n.x + n.w; c.parentY = n.y; });
    });
    if (fitAfter) requestAnimationFrame(fit);
  }

  /* ---------------- geser & perbesar ---------------- */
  const apply = () => vp.setAttribute("transform", `translate(${tf.x},${tf.y}) scale(${tf.k})`);
  function fit() {
    const vis = layout();
    if (!wrap.clientWidth) return;
    const minY = Math.min(...vis.map((n) => n.y)) - 24, maxY = Math.max(...vis.map((n) => n.y)) + 24;
    const maxX = Math.max(...vis.map((n) => n.x + n.w + 30));
    const W = wrap.clientWidth, H = wrap.clientHeight;
    tf.k = Math.max(0.35, Math.min(1.25, Math.min((W - 40) / maxX, (H - 20) / (maxY - minY))));
    tf.x = 20; tf.y = (H - (maxY + minY) * tf.k) / 2;
    if ((maxY - minY) * tf.k > H) tf.y = 20 - minY * tf.k;
    apply();
  }
  function zoomAt(f, cx, cy) {
    const k = Math.max(0.3, Math.min(2.5, tf.k * f));
    tf.x = cx - (cx - tf.x) * (k / tf.k); tf.y = cy - (cy - tf.y) * (k / tf.k); tf.k = k; apply();
  }
  wrap.addEventListener("wheel", (e) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    const r = wrap.getBoundingClientRect();
    zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  const ptrs = new Map(); let drag = null, pinch = null, moved = false;
  wrap.addEventListener("pointerdown", (e) => {
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = false;
    if (ptrs.size === 1) drag = { x: e.clientX, y: e.clientY, tx: tf.x, ty: tf.y };
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: tf.k }; drag = null; }
  });
  wrap.addEventListener("pointermove", (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size === 2) {
      const [a, b] = [...ptrs.values()]; const r = wrap.getBoundingClientRect();
      zoomAt((pinch.k * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d) / tf.k, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      moved = true;
    } else if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) { moved = true; wrap.classList.add("grabbing"); if (!wrap.hasPointerCapture(e.pointerId)) wrap.setPointerCapture(e.pointerId); }
      if (moved) { tf.x = drag.tx + dx; tf.y = drag.ty + dy; apply(); }
    }
  });
  const up = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) { drag = null; wrap.classList.remove("grabbing"); } };
  wrap.addEventListener("pointerup", up);
  wrap.addEventListener("pointercancel", up);

  /* ---------------- interaksi node ---------------- */
  function find(id, n = root) { if (n.id === id) return n; for (const c of n.children || []) { const r = find(id, c); if (r) return r; } return null; }
  function setAll(n, v) { if ((n.children || []).length) n.open = v || n.depth === 0; (n.children || []).forEach((c) => setAll(c, v)); }
  function info(n, el) {
    const T = window.ISTILAH;
    if (!T) return false;
    if (n.item) { T.openItem(n.item, el); return true; }
    if (n.glos) { T.openGlos(n.glos, el); return true; }
    if (n.proc) { T.openProc(n.proc, el); return true; }
    if (n.hs && T.openCode) { T.openCode(n.hs, el); return true; }
    return false;
  }
  function activate(g, onToggle) {
    const n = find(g.dataset.id); if (!n) return;
    const kids = (n.children || []).length;
    if (onToggle && kids) { n.open = !n.open; render(); return; }
    if (info(n, g.querySelector("text"))) return;
    if (kids) { n.open = !n.open; render(); return; }
    if (n.href) location.hash = n.href;
  }
  svg.addEventListener("click", (e) => {
    if (moved) return;
    const g = e.target.closest(".mm-node"); if (!g) return;
    e.stopPropagation();
    activate(g, !!e.target.closest(".mm-tog"));
  });
  svg.addEventListener("dblclick", (e) => { const g = e.target.closest(".mm-node"); if (!g) return; const n = find(g.dataset.id); if (n && n.href) location.hash = n.href; });
  svg.addEventListener("keydown", (e) => {
    const g = e.target.closest && e.target.closest(".mm-node"); if (!g) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(g, e.key === " "); }
  });

  document.getElementById("mmMode").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mm]"); if (!b) return;
    document.querySelectorAll("#mmMode [data-mm]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    els.forEach((el) => el.remove()); els.clear();
    build(b.dataset.mm);
  });
  document.querySelector(".mm-actions").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mmact]"); if (!b) return;
    const a = b.dataset.mmact;
    if (a === "expand") { setAll(root, true); render(true); }
    if (a === "collapse") { setAll(root, false); render(true); }
    if (a === "fit") fit();
  });

  let built = false;
  document.addEventListener("pagechange", (e) => {
    if (e.detail.id !== "mindmap") return;
    if (!built) { built = true; build("besar"); } else requestAnimationFrame(fit);
  });
  if (!document.getElementById("mindmap").hidden) { built = true; build("besar"); }
  addEventListener("resize", () => { if (built && !document.getElementById("mindmap").hidden) fit(); });
})();
