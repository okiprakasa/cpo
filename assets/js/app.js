/* =========================================================
   Sawit → Biodiesel · logika interaktif (tanpa dependensi)
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmt = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });
  const fmt2 = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2, minimumFractionDigits: 1 });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const CONF = { tinggi: "Tinggi", sedang: "Sedang", uji: "Uji lab" };
  const CMP = { sama: "sama", sebagian: "sebagian berbeda", beda: "berbeda" };

  /* ---------------- tema ---------------- */
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) { /* abaikan */ }
  $("#themeBtn").addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* abaikan */ }
  });

  /* ---------------- legenda ---------------- */
  if ($("#legend")) $("#legend").innerHTML = Object.entries(D.categories)
    .map(([k, v]) => `<span class="${k}"><i class="swatch" style="background:var(--c)"></i>${v.label}</span>`).join("");

  /* ---------------- chip produk ---------------- */
  function chip(id, showHs = true) {
    const it = D.items[id];
    if (!it) return "";
    let short = "";
    if (showHs && it.hs && !it.hs.startsWith("–")) {
      const parts = it.hs.split(" ");
      short = it.conf === "uji" ? "uji lab" : parts[0] === "ex" ? parts.slice(0, 2).join(" ") : parts[0];
    }
    const hs = short ? ` <span class="hs">${esc(short)}</span>` : "";
    return `<button type="button" class="chip ${it.cat}" data-item="${id}">${esc(it.name)}${hs}</button>`;
  }

  /* ---------------- peta proses ---------------- */
  const CORE = ["s3", "s4", "s5", "s6"];
  const arrowSvg = `<div class="arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 4v14m0 0-6-6m6 6 6-6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  $("#flow").innerHTML = D.stages.map((s, i) => `
    ${i ? arrowSvg : ""}
    <article class="stage ${CORE.includes(s.id) ? "core" : ""}" id="${s.id}">
      <div class="stage-head">
        <span class="num">${s.no}</span>
        <h3>${esc(s.title)}</h3>
        <div class="place">${esc(s.place)}</div>
      </div>
      <div class="stage-proc">${esc(s.process)}</div>
      <div class="stage-io">
        <div><div class="io-label">Masuk</div><div class="chips-row">${s.inputs.map((x) => chip(x, false)).join("")}</div></div>
        <div><div class="io-label">Keluar</div><div class="chips-row">${s.outputs.map((x) => chip(x)).join("")}</div></div>
      </div>
    </article>`).join("");

  /* ---------------- dialog detail ---------------- */
  const dlg = $("#detail");
  function openItem(id) {
    const it = D.items[id];
    if (!it) return;
    const cat = D.categories[it.cat];
    const where = D.stages.filter((s) => s.outputs.includes(id) || s.inputs.includes(id));
    const rel = Object.entries(D.hsDict || {}).filter(([, v]) => (v.p || []).includes(id) || (v.c || []).includes(id));
    const relBlock = rel.length ? `<div class="d-section"><h4>Buka di Kamus HS (kode → arti &amp; produk lain)</h4><div class="d-links">${rel.map(([k, v]) => {
      const cond = !(v.p || []).includes(id);
      return `<button type="button" class="hs-link ${cond ? "cond" : ""}" data-hs="${esc(k)}">${esc(k)}${cond ? " <small>bersyarat</small>" : ""}</button>`;
    }).join("")}</div></div>` : "";
    const permBlock = it.perm && it.perm !== "–"
      ? `<div class="d-perm"><b>Permenperin 32/2024</b> <span class="muted">(pembanding)</span>: ${it.perm.split(" · ").map((c) => `<span class="code-pill">${esc(c)}</span>`).join(" ")}${it.cmp !== "na" ? ` <span class="cmp ${it.cmp}">${CMP[it.cmp]}</span>` : ""}</div>`
      : `<div class="d-perm muted">Tidak tercantum di Permenperin 32/2024.</div>`;
    const procs = [].concat(it.proc || []).filter((p) => D.processes && D.processes[p]);
    Object.entries(D.processes || {}).forEach(([k, p]) => { if (!procs.includes(k) && p.outs.includes(id)) procs.push(k); });
    const clu = it.cluster && D.clusters ? D.clusters[it.cluster] : null;
    const procBlock = procs.length || clu ? `<div class="d-section"><h4>Cara dibuat &amp; posisinya di pohon industri</h4><div class="d-links">${clu ? `<button type="button" class="chip antara" data-clu="${it.cluster}">${clu.icon} ${esc(clu.name)}</button>` : ""}${procs.map((p) => `<button type="button" class="chip proc-chip" data-proc="${p}">${esc(D.processes[p].name)}</button>`).join("")}</div></div>` : "";
    $("#detailBody").innerHTML = `
      <div class="d-head ${it.cat}">
        <div class="cat-badge"><i></i>${cat.label}</div>
        <h2 id="dTitle">${esc(it.name)}</h2>
        <div class="palias">${esc(it.alias || "")}</div>
      </div>
      <div class="d-body">
        <div class="d-analogy">${esc(it.analogy)}</div>
        <button type="button" class="btn small fk-open" data-focus="${id}">Fokus produk ini: asal-usul, proses, parameter &amp; HS</button>
        <div class="d-section"><h4>Apa ini?</h4><p>${esc(it.what)}</p></div>
        ${it.use ? `<div class="d-section"><h4>Dipakai untuk</h4><p>${esc(it.use)}</p></div>` : ""}
        ${procBlock}
        <div class="d-hs">
          <div class="top"><span class="code">${esc(it.hs)}</span><span class="conf"><i class="dot ${it.conf}"></i>Keyakinan: ${CONF[it.conf]}</span></div>
          <div class="note">${esc(it.hsNote)}</div>
          <div class="basis"><b>Dasar:</b> ${esc(it.basis)}</div>
        </div>
        ${window.HSKAJIAN ? window.HSKAJIAN(id, false) : ""}
        ${window.FAME_EXTRA ? window.FAME_EXTRA(id) : ""}
        ${relBlock}
        ${permBlock}
        ${where.length ? `<div class="d-section"><h4>Muncul di tahap</h4><div class="d-links">${where.map((s) => `<a class="chip antara" href="#${s.id}" data-close>${s.no}. ${esc(s.title)}</a>`).join("")}</div></div>` : ""}
      </div>`;
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }
  document.addEventListener("click", (e) => {
    const h = e.target.closest("[data-hs]");
    if (h) { e.preventDefault(); if (dlg.open) dlg.close(); if (window.openHS) window.openHS(h.dataset.hs, true); return; }
    const b = e.target.closest("[data-item]");
    if (b) { e.preventDefault(); openItem(b.dataset.item); return; }
    if (e.target.closest("[data-close]")) dlg.close();
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  /* ---------------- stepper & molekul ---------------- */
  const NS = "http://www.w3.org/2000/svg";
  function S(tag, attrs, parent, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function mover(node, dx, dy) { node.classList.add("m-move"); node.dataset.dx = dx; node.dataset.dy = dy; return node; }
  function after(node) { node.classList.add("m-fade", "m-after"); node.style.opacity = 0; return node; }
  function before(node) { node.classList.add("m-fade", "m-before"); return node; }
  function zig(x0, x1, y, amp = 9, step = 20) {
    const pts = [];
    let up = true;
    for (let x = x0; x <= x1; x += step) { pts.push(`${x},${y + (up ? -amp : amp)}`); up = !up; }
    return pts.join(" ");
  }

  const MOL = {
    tg: {
      title: "Trigliserida + 3 metanol → 3 FAME + gliserol",
      f: "C₃H₅(OCOR)₃ + 3 CH₃OH ⇌ C₃H₅(OH)₃ + 3 R–COOCH₃  ·  contoh: tripalmitin C₅₁H₉₈O₆ + 3 CH₄O ⇌ gliserol C₃H₈O₃ + 3 metil palmitat C₁₇H₃₄O₂",
      cap0: "Satu molekul minyak (trigliserida): tulang gliserol (kuning) dengan tiga ekor asam lemak (oranye). Di kanan: tiga molekul metanol (biru).",
      cap1: "Metanol memotong ketiga ekor. Gugus metil (CH₃) menempel di ujung ekor → 3 FAME. Hidrogen (merah) dari metanol menempel ke tulang gliserol → gliserol bebas (gliserin).",
      build(svg) {
        const ys = [120, 210, 300];
        before(S("text", { x: 250, y: 60, "text-anchor": "middle", class: "m-label" }, svg, "Trigliserida (minyak)"));
        before(S("text", { x: 540, y: 60, "text-anchor": "middle", class: "m-label" }, svg, "3 × Metanol"));
        after(S("text", { x: 430, y: 60, "text-anchor": "middle", class: "m-label" }, svg, "3 × FAME (biodiesel)"));
        after(S("text", { x: 96, y: 60, "text-anchor": "middle", class: "m-label" }, svg, "Gliserol"));
        S("line", { x1: 96, y1: ys[0], x2: 96, y2: ys[2], stroke: "var(--c-samping)", "stroke-width": 6 }, svg);
        ys.forEach((y) => {
          S("circle", { cx: 96, cy: y, r: 15, class: "m-gly" }, svg);
          const g = mover(S("g", {}, svg), 120, 0);
          S("circle", { cx: 128, cy: y, r: 7, fill: "var(--c-residu)" }, g);
          S("polyline", { points: zig(140, 400, y), class: "m-tail" }, g);
          const me = mover(S("g", {}, svg), -290, 0);
          S("circle", { cx: 520, cy: y, r: 15, class: "m-me" }, me);
          S("text", { x: 520, y: y + 4, "text-anchor": "middle", class: "m-small", style: "fill:#fff !important;font-weight:700" }, me, "CH₃");
          const ohm = mover(S("g", {}, svg), -420, 0);
          S("circle", { cx: 555, cy: y, r: 10, fill: "#d05a5a" }, ohm);
          S("text", { x: 555, y: y + 4, "text-anchor": "middle", class: "m-small", style: "fill:#fff !important;font-weight:700" }, ohm, "H");
        });
        S("text", { x: 320, y: 370, "text-anchor": "middle", class: "m-small" }, svg, "kuning = gliserol · oranye = asam lemak · biru = metil · merah = hidrogen");
      }
    },
    ffa: {
      title: "Asam lemak bebas + metanol → FAME + air",
      f: "R–COOH + CH₃OH ⇌ R–COOCH₃ + H₂O  ·  contoh: asam palmitat C₁₆H₃₂O₂ + CH₄O ⇌ metil palmitat C₁₇H₃₄O₂ + H₂O",
      cap0: "Asam lemak bebas (ALB): ekor yang sudah lepas dari gliserol, ujungnya gugus asam (–COOH).",
      cap1: "Dengan katalis asam, metil menggantikan H pada ujung asam → FAME. H dan OH bergabung menjadi air. Tidak ada gliserin yang terbentuk.",
      build(svg) {
        const y = 190;
        before(S("text", { x: 260, y: 70, "text-anchor": "middle", class: "m-label" }, svg, "Asam lemak bebas"));
        before(S("text", { x: 540, y: 70, "text-anchor": "middle", class: "m-label" }, svg, "Metanol"));
        after(S("text", { x: 260, y: 70, "text-anchor": "middle", class: "m-label" }, svg, "FAME (biodiesel)"));
        S("circle", { cx: 128, cy: y, r: 8, fill: "var(--c-residu)" }, svg);
        S("polyline", { points: zig(140, 400, y), class: "m-tail" }, svg);
        const h = mover(S("g", {}, svg), 170, 130);
        S("circle", { cx: 104, cy: y, r: 10, fill: "#d05a5a" }, h);
        S("text", { x: 104, y: y + 4, "text-anchor": "middle", class: "m-small", style: "fill:#fff !important;font-weight:700" }, h, "H");
        const me = mover(S("g", {}, svg), -416, 0);
        S("circle", { cx: 520, cy: y, r: 15, class: "m-me" }, me);
        S("text", { x: 520, y: y + 4, "text-anchor": "middle", class: "m-small", style: "fill:#fff !important;font-weight:700" }, me, "CH₃");
        const oh = mover(S("g", {}, svg), -255, 130);
        S("circle", { cx: 555, cy: y, r: 12, fill: "#4aa3df" }, oh);
        S("text", { x: 555, y: y + 4, "text-anchor": "middle", class: "m-small", style: "fill:#fff !important;font-weight:700" }, oh, "OH");
        after(S("text", { x: 300, y: 360, "text-anchor": "middle", class: "m-label" }, svg, "H₂O (air)"));
      }
    },
    sep: {
      title: "Pemisahan: FAME naik, gliserin turun",
      cap0: "Setelah reaksi, semua masih tercampur seperti kopi susu yang diaduk.",
      cap1: "Didiamkan/disentrifus: FAME yang ringan (hijau) di atas, fasa gliserin yang berat (coklat) di bawah.",
      build(svg) { beaker(svg); dots(svg, 46, 0.62); after(S("text", { x: 470, y: 140, class: "m-label" }, svg, "← FAME kasar")); after(S("text", { x: 470, y: 290, class: "m-label" }, svg, "← Fasa gliserin")); }
    },
    dist: {
      title: "Distilasi vakum FAME",
      cap0: "FAME kasar masuk kolom distilasi dalam kondisi vakum dan panas.",
      cap1: "Komponen terpisah menurut titik didih: paling ringan di puncak (light end), FAME murni diambil di tengah, sisa berat di dasar (heavy end).",
      build(svg) {
        S("rect", { x: 280, y: 50, width: 80, height: 290, rx: 30, fill: "var(--surface)", stroke: "var(--muted)", "stroke-width": 2 }, svg);
        for (let i = 0; i < 6; i++) S("line", { x1: 290, x2: 350, y1: 90 + i * 40, y2: 90 + i * 40, stroke: "var(--line)", "stroke-width": 2 }, svg);
        S("line", { x1: 150, y1: 230, x2: 280, y2: 230, stroke: "var(--c-antara)", "stroke-width": 5 }, svg);
        S("text", { x: 150, y: 220, class: "m-label" }, svg, "FAME kasar →");
        for (let i = 0; i < 10; i++) {
          const c = S("circle", { cx: 300 + (i % 3) * 20, cy: 320, r: 6, fill: i < 2 ? "var(--c-samping)" : "var(--c-utama)" }, svg);
          const top = i < 2 ? -255 : -(150 - (i % 3) * 10);
          mover(c, 0, i >= 8 ? 0 : top);
          if (i >= 8) c.setAttribute("fill", "var(--c-residu)");
        }
        const out = [
          [70, "Light end (fraksi ringan)", "var(--c-samping)"],
          [170, "Distilled FAME (produk)", "var(--c-utama)"],
          [330, "Heavy end (residu)", "var(--c-residu)"]
        ];
        out.forEach(([y, t, c]) => {
          after(S("line", { x1: 360, y1: y, x2: 420, y2: y, stroke: c, "stroke-width": 5 }, svg));
          after(S("text", { x: 428, y: y + 5, class: "m-label" }, svg, t));
        });
      }
    },
    gly: {
      title: "Asidulasi fasa gliserin → fatty matter",
      f: "R–COONa + HCl → R–COOH + NaCl  (atau 2 R–COONa + H₂SO₄ → 2 R–COOH + Na₂SO₄)",
      cap0: "Fasa gliserin coklat berisi gliserol, sabun, metanol, dan sisa katalis.",
      cap1: "Asam ditambahkan: sabun pecah menjadi asam lemak yang mengapung (fatty matter). Metanol diuapkan untuk dipakai lagi. Tersisa gliserin kasar ±80%.",
      build(svg) {
        beaker(svg);
        const liquid = S("rect", { x: 204, y: 130, width: 232, height: 206, fill: "var(--c-residu)", opacity: .55 }, svg);
        before(liquid);
        after(S("rect", { x: 204, y: 130, width: 232, height: 50, fill: "var(--c-bahan)", opacity: .8 }, svg));
        after(S("rect", { x: 204, y: 180, width: 232, height: 156, fill: "var(--c-samping)", opacity: .55 }, svg));
        for (let i = 0; i < 4; i++) {
          const d = S("circle", { cx: 280 + i * 25, cy: 40, r: 6, fill: "#d05a5a" }, svg);
          mover(d, 0, 110);
          d.classList.add("m-before");
        }
        S("text", { x: 300, y: 28, "text-anchor": "middle", class: "m-small" }, svg, "asam (HCl / H₃PO₄)");
        after(S("text", { x: 448, y: 160, class: "m-label" }, svg, "← Fatty matter"));
        after(S("text", { x: 448, y: 270, class: "m-label" }, svg, "← Gliserin kasar"));
        after(S("text", { x: 70, y: 100, class: "m-label" }, svg, "Metanol ↑ daur ulang"));
      }
    }
  };
  function beaker(svg) {
    S("path", { d: "M200 70 V330 a10 10 0 0 0 10 10 H430 a10 10 0 0 0 10 -10 V70", fill: "none", stroke: "var(--muted)", "stroke-width": 4 }, svg);
  }
  function dots(svg, n, fameShare) {
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < n; i++) {
      const fame = i < n * fameShare;
      const x = 220 + rnd() * 200, y = 100 + rnd() * 220;
      const ty = fame ? 100 + rnd() * 110 : 240 + rnd() * 85;
      const c = S("circle", { cx: x, cy: y, r: 7, fill: fame ? "var(--c-utama)" : "var(--c-residu)" }, svg);
      mover(c, 0, ty - y);
    }
  }

  let stepIdx = 0, reacted = false;
  function drawMol(mode) {
    const m = MOL[mode];
    const stage = $("#molStage");
    stage.innerHTML = "";
    const svg = S("svg", { viewBox: "0 0 640 390", role: "img", "aria-label": m.title });
    stage.appendChild(svg);
    m.build(svg);
    $("#molTitle").textContent = m.title;
    reacted = false;
    applyReact(svg, false);
    $("#molCaption").textContent = m.cap0;
    const mf = $("#molFormula"); if (mf) { mf.hidden = !m.f; mf.innerHTML = m.f ? `<span class="rx-lab">Rumus</span>${m.f}` : ""; }
    $("#reactBtn").textContent = "Jalankan reaksi";
  }
  function applyReact(svg, on) {
    $$(".m-move", svg).forEach((n) => { n.style.transform = on ? `translate(${n.dataset.dx}px, ${n.dataset.dy}px)` : "translate(0,0)"; });
    $$(".m-after", svg).forEach((n) => { n.style.opacity = on ? 1 : 0; });
    $$(".m-before", svg).forEach((n) => { n.style.opacity = on ? 0 : 1; });
  }
  $("#reactBtn").addEventListener("click", () => {
    const svg = $("#molStage svg");
    reacted = !reacted;
    applyReact(svg, reacted);
    const m = MOL[D.steps[stepIdx].mode];
    $("#molCaption").textContent = reacted ? m.cap1 : m.cap0;
    $("#reactBtn").textContent = reacted ? "Ulangi" : "Jalankan reaksi";
  });

  const tabs = $("#stepTabs");
  tabs.innerHTML = D.steps.map((s, i) => `<button class="step-tab" role="tab" type="button" aria-selected="${i === 0}" data-step="${i}"><span class="n">${i + 1}</span>${esc(s.short)}</button>`).join("");
  function showStep(i) {
    stepIdx = i;
    const s = D.steps[i];
    $$(".step-tab", tabs).forEach((t, j) => t.setAttribute("aria-selected", String(i === j)));
    $("#stepText").innerHTML = `
      <p class="eyebrow">Langkah ${i + 1} dari ${D.steps.length}</p>
      <h3>${esc(s.title)}</h3>
      <p>${s.body}</p>
      <ul class="facts">${s.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <div class="step-nav">
        <button class="btn small" type="button" data-go="${i - 1}" ${i === 0 ? "disabled" : ""}>← Sebelumnya</button>
        <button class="btn small primary" type="button" data-go="${i + 1}" ${i === D.steps.length - 1 ? "disabled" : ""}>Berikutnya →</button>
      </div>`;
    drawMol(s.mode);
  }
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-step]"); if (b) showStep(+b.dataset.step); });
  $("#stepText").addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b && !b.disabled) showStep(+b.dataset.go); });
  showStep(0);

  /* ---------------- fatty matter: kartu ---------------- */
  const FM = [
    { id: "fatty-matter", tag: "Dari fasa gliserin", cat: "samping",
      text: "Terbentuk saat fasa gliserin diasamkan: sabun pecah menjadi asam lemak yang mengapung. Biasanya didominasi asam lemak bebas." },
    { id: "light-end", tag: "Dari distilasi FAME: atas", cat: "samping",
      text: "Fraksi paling ringan yang menguap duluan di kolom distilasi. Biasanya didominasi metil ester rantai pendek–menengah." },
    { id: "heavy-end", tag: "Dari distilasi FAME: bawah", cat: "residu",
      text: "Sisa di dasar kolom: gliserida, ester terpolimerisasi, sterol, sabun, dan sebagian FAME. Gelap dan kental." }
  ];
  $("#fmCards").innerHTML = FM.map((f) => {
    const it = D.items[f.id];
    return `<article class="fm-card ${f.cat}">
      <span class="tag">${esc(f.tag)}</span>
      <h3>${esc(it.name.replace("Fatty Matter: ", "").replace(" (dari fasa gliserin)", ""))}</h3>
      <p>${esc(f.text)}</p>
      <div class="codes">
        <div>Analisis: <span class="code-pill">${esc(it.hs)}</span></div>
        <div class="muted">Permenperin: <span class="code-pill">ex 1522.00.90</span> <span class="cmp ${it.cmp}">${CMP[it.cmp]}</span></div>
        <button class="btn small" type="button" data-item="${f.id}">Detail &amp; alasan</button>
      </div>
    </article>`;
  }).join("");

  /* ---------------- fatty matter: pemeriksa komposisi ---------------- */
  const COMP = [
    { k: "fame", label: "Metil ester (FAME)", color: "var(--c-utama)" },
    { k: "ffa", label: "Asam lemak bebas (ALB)", color: "var(--c-bahan)" },
    { k: "gly", label: "Gliserida (minyak: mono/di/tri)", color: "var(--c-samping)" },
    { k: "oth", label: "Lainnya (sabun, polimer, sterol, garam, air)", color: "var(--c-residu)" }
  ];
  const PRESETS = [
    { name: "Fatty matter asidulasi", v: { fame: 15, ffa: 70, gly: 8, oth: 7 }, fuel: false },
    { name: "Light end", v: { fame: 85, ffa: 8, gly: 2, oth: 5 }, fuel: false },
    { name: "Heavy end", v: { fame: 25, ffa: 10, gly: 45, oth: 20 }, fuel: false },
    { name: "POME oil (ALB 50%)", v: { fame: 0, ffa: 50, gly: 45, oth: 5 }, fuel: false },
    { name: "Biodiesel B100", v: { fame: 97.6, ffa: 0.2, gly: 0.8, oth: 1.4 }, fuel: true }
  ];
  const comp = { fame: 15, ffa: 70, gly: 8, oth: 7 };
  $("#sliders").innerHTML = `<div class="comp-bar" id="compBar"></div>` + COMP.map((c) => `
    <div class="slider-row">
      <label for="sl-${c.k}"><i style="background:${c.color}"></i>${c.label}</label>
      <output id="o-${c.k}"></output>
      <input type="range" id="sl-${c.k}" min="0" max="100" step="0.5" value="${comp[c.k]}">
    </div>`).join("");
  $("#presets").innerHTML = `<span class="small muted" style="align-self:center">Contoh:</span>` + PRESETS.map((p, i) => `<button type="button" class="preset" data-preset="${i}">${esc(p.name)}</button>`).join("");
  $("#presets").addEventListener("click", (e) => {
    const b = e.target.closest("[data-preset]"); if (!b) return;
    const p = PRESETS[+b.dataset.preset];
    COMP.forEach((c) => { comp[c.k] = p.v[c.k]; $("#sl-" + c.k).value = p.v[c.k]; });
    $("#fuelSpec").checked = p.fuel;
    classify();
  });
  COMP.forEach((c) => $("#sl-" + c.k).addEventListener("input", (e) => { comp[c.k] = +e.target.value; classify(); }));
  $("#fuelSpec").addEventListener("change", classify);
  $("#isPalmOil").addEventListener("change", classify);

  function classify() {
    const tot = COMP.reduce((a, c) => a + comp[c.k], 0) || 1;
    const p = {}; COMP.forEach((c) => (p[c.k] = (comp[c.k] / tot) * 100));
    COMP.forEach((c) => ($("#o-" + c.k).textContent = fmt.format(p[c.k]) + "%"));
    $("#compBar").innerHTML = COMP.map((c) => `<div style="width:${p[c.k]}%;background:${c.color}" title="${c.label}"></div>`).join("");

    const fuel = $("#fuelSpec").checked, palm = $("#isPalmOil").checked;
    const reasons = [];
    let code, title, warn = false, extra = "";

    // Kandidat per komponen: [kode, pos 4 digit untuk aturan 3(c), uraian]
    const cand = {
      fame: ["3824.99.99", 3824, "Campuran metil ester (bukan spesifikasi bahan bakar) → produk kimia pos 38.24."],
      ffa: ["ex 3823.19.90", 3823, "Didominasi asam lemak → 'asam lemak monokarboksilat industri; acid oil' pos 38.23. Catatan Bab 15 mengecualikan asam lemak dari Bab 15."],
      gly: palm && p.oth < 15
        ? ["1511.10.00", 1511, "Didominasi minyak sawit (trigliserida) yang belum dimodifikasi → tetap minyak sawit kasar pos 15.11."]
        : ["ex 1522.00.90", 1522, "Didominasi gliserida bercampur pengotor/polimer → residu hasil pengolahan zat lemak pos 15.22."],
      oth: ["ex 1522.00.90", 1522, "Didominasi residu non-lemak (sabun, polimer, garam) → residu pos 15.22. Perlu kajian lanjutan (alternatif pos 38.25)."]
    };

    if (fuel && p.fame >= 96.5) {
      code = p.fame > 98 ? "3826.00.22" : "3826.00.21";
      title = "Biodiesel metil ester sawit";
      reasons.push(`Kadar metil ester ${fmt.format(p.fame)}% dan memenuhi spesifikasi bahan bakar → pos 38.26 (biodiesel), KUMHS 1.`);
      reasons.push(p.fame > 98 ? "Kadar metil ester di atas 98% → subpos 8 digit .22." : "Kadar metil ester 96,5%–98% → subpos 8 digit .21.");
      reasons.push("Bila bukan metil ester sawit atau kelapa (mis. dari jelantah campuran) → 3826.00.30.");
    } else {
      if (fuel) { warn = true; reasons.push("⚠ Ditandai memenuhi spesifikasi bahan bakar, tetapi kadar metil ester < 96,5%, tidak konsisten. Dianalisis sebagai campuran biasa."); }
      const ranked = ["fame", "ffa", "gly", "oth"].sort((a, b) => p[b] - p[a]);
      const [a, b] = ranked;
      const gap = p[a] - p[b];
      let pick = a;
      const name = (k) => COMP.find((c) => c.k === k).label;
      if (gap < 2) {
        pick = cand[a][1] >= cand[b][1] ? a : b;
        reasons.push(`Dua komponen terbesar hampir seimbang (${name(a)} ${fmt.format(p[a])}% vs ${name(b)} ${fmt.format(p[b])}%), karakter utama tidak dapat ditentukan → <b>KUMHS 3(c)</b>: pilih pos dengan nomor urut terakhir (${cand[pick][1]}).`);
        warn = true;
      } else {
        reasons.push(`Komponen dominan: <b>${name(a)}</b> ${fmt.format(p[a])}% (selisih ${fmt.format(gap)} poin dari komponen berikutnya) → <b>KUMHS 3(b)</b>: karakter utama.`);
      }
      code = cand[pick][0];
      reasons.push(cand[pick][2]);
      title = { fame: "Campuran metil ester", ffa: "Campuran asam lemak (sejenis acid oil)", gly: code.startsWith("1511") ? "Minyak sawit kasar (mutu rendah)" : "Residu pengolahan zat lemak", oth: "Residu pengolahan" }[pick];
      if (pick === "fame") extra = "Jika produk ini jelas merupakan jenis yang digunakan sebagai bahan bakar (meski off-spec), pertimbangkan 3826.00.29 (metil ester sawit dengan kadar metil ester di bawah 96,5%).";
      if (pick === "ffa" && p.ffa >= 90) extra = "Jika kemurnian satu jenis asam lemak ≥90% (oleat ≥85%) berat kering → Bab 29 (2915/2916).";
      if (pick === "oth") warn = true;
      if (Math.max(p.fame, p.ffa, p.gly, p.oth) < 50) { reasons.push("Tidak ada komponen yang melebihi 50%, karakter utama lemah; lampirkan hasil uji lengkap saat mengajukan penetapan klasifikasi."); warn = true; }
    }

    $("#clsResult").innerHTML = `
      <div class="verdict ${warn ? "warn" : ""}">
        <span class="small muted">Perkiraan kode HS (BTKI 2022)</span>
        <span class="big">${esc(code)}</span>
        <b>${esc(title)}</b>
      </div>
      <ul class="reason">${reasons.map((r) => `<li>${r}</li>`).join("")}</ul>
      ${extra ? `<p class="small">${esc(extra)}</p>` : ""}
      <div class="vs-perm">Sebagai perbandingan, lampiran Permenperin 32/2024 mencantumkan <i>fatty matter</i> (heavy end &amp; light end) pada <span class="code-pill">ex 1522.00.90</span>. ${code.includes("1522") ? "Untuk komposisi ini, analisis penyusun sejalan." : "Untuk komposisi ini, analisis penyusun menghasilkan kode yang <b>berbeda</b>."}</div>`;
  }
  classify();

  /* ---------------- kalkulator neraca massa ---------------- */
  const tonsEl = $("#tons"), ffaEl = $("#ffa"), feedEl = $("#feed"), distEl = $("#distill");
  function massBalance() {
    const T = +tonsEl.value, f = +ffaEl.value, feed = feedEl.value;
    $("#tonsOut").textContent = fmt.format(T);
    $("#ffaOut").textContent = fmt2.format(f);
    $("#ffaField").style.display = feed === "cpo" ? "" : "none";
    if (feed === "pfad") { distEl.checked = true; distEl.disabled = true; } else distEl.disabled = false;
    const dist = distEl.checked;

    const rows = []; // [grup, id, label, ton]
    rows.push(["Masuk", feed === "pfad" ? "pfad" : feed, feed === "cpo" ? "CPO" : feed === "rbdpo" ? "RBDPO" : "PFAD", T]);
    let oil = T, meoh = 0, glyPure = 0, crude = 0, fm = 0, water = 0, heavyExtra = 0;

    if (feed === "cpo") {
      const pfad = T * (f * 1.05 + 0.3) / 100;
      const sbe = T * 0.013;
      oil = T - pfad - T * 0.003 - T * 0.005;
      rows.push(["Pemurnian (refinery)", "pfad", "PFAD", pfad]);
      rows.push(["Pemurnian (refinery)", "sbe", "SBE (tanah pemucat bekas)", sbe]);
      rows.push(["Pemurnian (refinery)", "rbdpo", "RBDPO → reaktor", oil]);
    }
    if (feed === "pfad") {
      const ffa = 0.85 * T, gl = 0.13 * T;
      meoh = ffa * 32 / 256 + gl * 0.1135;
      water = ffa * 18 / 256;
      crude = (ffa * 270 / 256 + gl * 1.0048) * 0.97;
      glyPure = gl * 0.1087 * 0.98;
      fm = 0.01 * T;
      heavyExtra = 0.02 * T; // fraksi tak tersabunkan
    } else {
      meoh = oil * 0.1135;
      crude = oil * 1.0048 * 0.98;
      glyPure = oil * 0.1087 * 0.98;
      fm = oil * 0.01;
    }
    rows.push(["Masuk", "methanol", "Metanol yang bereaksi", meoh]);
    let light = 0, heavy = 0, fame;
    if (dist) { light = crude * 0.01; heavy = crude * 0.035 + heavyExtra; fame = crude - crude * 0.045; }
    else fame = crude * 0.995;
    rows.push(["Produk utama", dist ? "dfame" : "fame", dist ? "Distilled FAME" : "FAME (B100)", fame]);
    rows.push(["Produk samping", "crude-glycerin", "Gliserin kasar (±80%)", glyPure / 0.8]);
    rows.push(["Produk samping", "fatty-matter", "Fatty matter (asidulasi)", fm]);
    if (dist) rows.push(["Produk samping", "light-end", "Fatty matter: light end", light]);
    if (dist) rows.push(["Residu", "heavy-end", "Fatty matter: heavy end", heavy]);
    if (water) rows.push(["Residu", null, "Air hasil esterifikasi", water]);

    const GO = ["Masuk", "Pemurnian (refinery)", "Produk utama", "Produk samping", "Residu"];
    rows.sort((a, b) => GO.indexOf(a[0]) - GO.indexOf(b[0]));
    const max = Math.max(...rows.map((r) => r[3]));
    let html = "", g = "";
    rows.forEach(([grp, id, label, v]) => {
      if (grp !== g) { html += `<div class="mgroup">${grp}</div>`; g = grp; }
      const cat = id && D.items[id] ? D.items[id].cat : "antara";
      html += `<div class="mrow ${cat}">
        <div class="mname"><i></i>${id ? `<button type="button" data-item="${id}">${esc(label)}</button>` : esc(label)}</div>
        <div class="mbar"><div style="width:${Math.max(0.6, (v / max) * 100)}%"></div></div>
        <div class="mval">${fmt.format(v)} t</div>
      </div>`;
    });
    html += `<p class="small muted" style="margin-top:10px">Metanol diberikan berlebih (±2× kebutuhan); kelebihannya diuapkan dan dipakai ulang. Asumsi: konversi 98%, fatty matter ±1% bahan baku, distilasi: light end 1% & heavy end 3,5% dari FAME kasar${feed === "pfad" ? ", PFAD: 85% ALB, 13% gliserida, 2% tak tersabunkan" : ""}.</p>`;
    $("#massOut").innerHTML = html;
  }
  [tonsEl, ffaEl, feedEl, distEl].forEach((n) => n.addEventListener("input", massBalance));
  feedEl.addEventListener("change", massBalance);
  massBalance();

  /* ---------------- kalkulator campuran ---------------- */
  const RHO_F = 0.877, RHO_D = 0.835;
  function blend() {
    const B = +$("#blendV").value, v = B / 100;
    $("#blendVOut").textContent = B;
    const wF = v === 0 ? 0 : (v * RHO_F) / (v * RHO_F + (1 - v) * RHO_D);
    const petro = 1 - wF;
    $("#blendFame").style.width = wF * 100 + "%";
    let code, txt;
    if (B === 0) { code = "2710.19"; txt = "Solar murni (minyak bumi), tanpa biodiesel."; }
    else if (B === 100) { code = "3826.00.21/.22"; txt = "B100: biodiesel murni (metil ester sawit)."; }
    else if (petro >= 0.7) { code = "2710.20"; txt = "Minyak bumi ≥70% berat yang mengandung biodiesel."; }
    else { code = "3826.00.90"; txt = "Campuran biodiesel dengan minyak bumi <70% berat."; }
    $("#blendOut").innerHTML = `
      <div class="kpi"><span>FAME menurut berat</span><b>${fmt.format(wF * 100)}%</b></div>
      <div class="kpi"><span>Minyak bumi menurut berat</span><b>${fmt.format(petro * 100)}%</b></div>
      <div class="kpi"><span>Perkiraan kode HS</span><b>${code}</b><span>${txt}</span></div>`;
  }
  $("#blendV").addEventListener("input", blend);
  blend();

  /* ---------------- tabel HS ---------------- */
  let activeCat = "semua", activeClu = "semua";
  const order = ["bahan", "utama", "samping", "residu", "penolong", "antara"];
  $("#catChips").innerHTML = `<button type="button" class="fchip" aria-pressed="true" data-cat="semua">Semua</button>` +
    order.map((k) => `<button type="button" class="fchip ${k}" aria-pressed="false" data-cat="${k}"><i></i>${D.categories[k].label}</button>`).join("");
  $("#catChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    activeCat = b.dataset.cat;
    $$(".fchip", $("#catChips")).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderTable();
  });
  if (D.clusters && $("#cluChips")) {
    $("#cluChips").innerHTML = `<button type="button" class="fchip" aria-pressed="true" data-clu-f="semua">Semua klaster</button>` +
      Object.entries(D.clusters).map(([k, c]) => `<button type="button" class="fchip" aria-pressed="false" data-clu-f="${k}">${c.icon} ${esc(c.name)}</button>`).join("");
    $("#cluChips").addEventListener("click", (e) => {
      const b = e.target.closest("[data-clu-f]"); if (!b) return;
      activeClu = b.dataset.cluF;
      $$(".fchip", $("#cluChips")).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      renderTable();
    });
  }
  $("#q").addEventListener("input", renderTable);
  // urutan awal: hulu ke hilir (kategori, lalu urutan data)
  const BASE = Object.keys(D.items).sort((a, b) => order.indexOf(D.items[a].cat) - order.indexOf(D.items[b].cat));
  const RANK = {}; BASE.forEach((id, i) => { RANK[id] = i + 1; });
  const ROM = { I: 1, II: 2, III: 3, IV: 4, V: 5 };
  const pnOf = (id) => (D.permNo && D.permNo[id]) || [];
  const pnVal = (id) => { const p = pnOf(id)[0]; if (!p) return Infinity; const [g, n] = p[0].split("."); return ROM[g] * 100 + +n; };
  const none = (v) => !v || /^(–|-|belum)/.test(v);
  const KEY = {
    no: (id) => RANK[id],
    name: (id) => D.items[id].name.toLowerCase(),
    cat: (id) => order.indexOf(D.items[id].cat) * 1000 + RANK[id],
    hs: (id) => (none(D.items[id].hs) ? "~" : D.items[id].hs.replace(/^ex\s*/i, "")),
    conf: (id) => ["tinggi", "sedang", "uji"].indexOf(D.items[id].conf) * 1000 + RANK[id],
    kom: pnVal,
    perm: (id) => (none(D.items[id].perm) ? "~" : D.items[id].perm.replace(/^ex\s*/i, ""))
  };
  let sortK = "no", sortDir = 1;
  const thead = $("#hsBody").closest("table").querySelector("thead");
  thead.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sort]"); if (!b) return;
    const k = b.dataset.sort;
    if (k === sortK) sortDir = -sortDir; else { sortK = k; sortDir = 1; }
    renderTable();
  });
  function markSort() {
    $$("th[data-col]", thead).forEach((th) => {
      const on = th.dataset.col === sortK;
      th.setAttribute("aria-sort", on ? (sortDir > 0 ? "ascending" : "descending") : "none");
      const i = $(".sort-i", th); if (i) i.textContent = on ? (sortDir > 0 ? "▲" : "▼") : "↕";
    });
    const r = $("#hsReset"); if (r) r.hidden = sortK === "no" && sortDir === 1;
  }
  const resetBtn = $("#hsReset");
  if (resetBtn) resetBtn.addEventListener("click", () => { sortK = "no"; sortDir = 1; renderTable(); });
  function renderTable() {
    const q = $("#q").value.trim().toLowerCase();
    const ids = Object.keys(D.items)
      .filter((id) => activeCat === "semua" || D.items[id].cat === activeCat)
      .filter((id) => activeClu === "semua" || D.items[id].cluster === activeClu)
      .filter((id) => { const it = D.items[id]; return !q || [it.name, it.alias, it.hs, it.perm, it.what, it.use].join(" ").toLowerCase().includes(q); })
      .sort((a, b) => {
        const f = KEY[sortK], x = f(a), y = f(b);
        // yang kosong (tidak tercantum) selalu di bawah, apa pun arahnya
        const xe = x === Infinity || x === "~", ye = y === Infinity || y === "~";
        if (xe !== ye) return xe ? 1 : -1;
        const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "id", { numeric: true });
        return (c || RANK[a] - RANK[b]) * (c ? sortDir : 1);
      });
    markSort();
    $("#hsBody").innerHTML = ids.map((id) => {
      const it = D.items[id];
      const pn = pnOf(id);
      return `<tr data-item="${id}" tabindex="0">
        <td class="hs-no">${RANK[id]}</td>
        <td><span class="pname">${esc(it.name)}</span><span class="palias">${esc(it.alias || "")}</span>${it.cluster && D.clusters ? `<span class="clu-tag">${D.clusters[it.cluster].icon} ${esc(D.clusters[it.cluster].name)}</span>` : ""}</td>
        <td><span class="cat-badge ${it.cat}"><i></i>${D.categories[it.cat].label}</span></td>
        <td><span class="hs-main">${esc(it.hs)}</span></td>
        <td><span class="conf"><i class="dot ${it.conf}"></i>${CONF[it.conf]}</span></td>
        <td>${pn.length ? pn.map(([n, t]) => `<span class="pn"><b>${n}</b> ${esc(t)}</span>`).join("") : `<span class="muted">–</span>`}</td>
        <td><span class="perm">${esc(it.perm)}</span>${it.cmp !== "na" ? `<span class="cmp ${it.cmp}">${CMP[it.cmp]}</span>` : ""}</td>
      </tr>`;
    }).join("") || `<tr><td colspan="7" class="muted">Tidak ada yang cocok.</td></tr>`;
    $("#hsCount").textContent = `${ids.length} dari ${Object.keys(D.items).length} produk ditampilkan · ketuk baris untuk detail.`;
  }
  $("#hsBody").addEventListener("keydown", (e) => { if (e.key === "Enter") { const r = e.target.closest("[data-item]"); if (r) openItem(r.dataset.item); } });
  renderTable();

  /* ---------------- daftar perbedaan Permenperin ---------------- */
  const WHY = {
    "fatty-matter": "Lampiran mencantumkan fatty matter pada pos residu 15.22. Catatan Bab 15 mengecualikan asam lemak dan produk kimia Bagian VI dari Bab 15, sedangkan fatty matter hasil asidulasi umumnya didominasi asam lemak → pos 38.23.",
    "light-end": "Light end umumnya didominasi metil ester. Metil ester adalah produk kimia (38.24) atau biodiesel (38.26), bukan 'residu zat lemak' pos 15.22.",
    "heavy-end": "Bisa sejalan (ex 1522.00.90) bila dominan gliserida/polimer, tetapi tidak otomatis, jika FAME masih dominan → 3824.99.99. Penentunya uji lab.",
    "pome-oil": "Pos 23.06 untuk bungkil & residu PADAT ekstraksi minyak. POME oil berupa minyak. Sutartib & Purwana (2025): dominan minyak → 1511.10, dominan ALB → 3823.19 (KUMHS 3(b)/3(c)).",
    "sbe-oil": "Pos 15.18 untuk minyak yang dimodifikasi kimia (dioksidasi, dipolimerisasi, dll.) atau campuran tak dapat dimakan dari minyak yang berbeda. Minyak sawit hasil ekstraksi SBE yang tidak dimodifikasi tetap 15.11, atau 38.23 bila dominan ALB.",
    "oleic-acid": "Asam oleat adalah asam TAK JENUH → pos 29.16 (subpos 2916.15), bukan 29.15 yang khusus asam jenuh. Mutu industri → 3823.12.",
    "me-oleo": "Pos 29.15 hanya untuk senyawa tunggal yang ditentukan secara kimia (Catatan Bab 29). Metil ester komersial (single/mid cut) umumnya campuran → 3824.99.99.",
    "fatty-acid": "Asam lemak 'berbasis palmitat' komersial adalah campuran; masuk 2915.70 hanya bila kemurniannya ≥90% (berat kering). Selebihnya 3823.19.90."
  };
  $("#diffList").innerHTML = Object.keys(D.items).filter((id) => ["beda", "sebagian"].includes(D.items[id].cmp))
    .sort((a, b) => D.items[a].name.localeCompare(D.items[b].name, "id", { sensitivity: "base", numeric: true })).map((id) => {
    const it = D.items[id];
    return `<div class="diff" data-q="${esc([it.name, it.short || "", it.perm || "", it.hs || "", WHY[id] || it.why || it.hsNote].join(" ").toLowerCase())}">
      <h4>${esc(it.name)} <span class="cmp ${it.cmp}">${CMP[it.cmp]}</span></h4>
      <div class="row"><span>Permenperin</span><span class="mono muted">${esc(it.perm)}</span></div>
      <div class="row"><span>Analisis</span><span class="mono">${esc(it.hs)}</span></div>
      <div class="why">${esc(WHY[id] || it.why || it.hsNote)}</div>
      <div><button type="button" class="btn small" data-item="${id}">Lihat detail</button></div>
    </div>`;
  }).join("");

  const dq = $("#diffQ");
  if (dq) dq.addEventListener("input", () => {
    const q = dq.value.trim().toLowerCase(); let n = 0;
    $$("#diffList .diff").forEach((d) => { const ok = !q || d.dataset.q.includes(q); d.hidden = !ok; if (ok) n++; });
    $("#diffEmpty").hidden = n > 0;
  });

  /* ---------------- glosarium & sumber ---------------- */
  if (!D.glos) $("#glossary").innerHTML = D.glossary.map(([t, d]) => `<details><summary>${esc(t)}</summary><p>${esc(d)}</p></details>`).join("");
  $("#sources").innerHTML = D.sources.map(([t, u]) => u ? `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>` : `<li>${esc(t)}</li>`).join("");

  /* ---------------- nav aktif ---------------- */
  const links = $$(".nav a");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (en.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => io.observe(s));
  }

  window.FAME_UI = { openItem, esc, CONF, CMP, WHY };
})();
