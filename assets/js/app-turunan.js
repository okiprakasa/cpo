/* =========================================================
   POHON INDUSTRI SAWIT: klaster, bagan otomatis, kartu proses
   ========================================================= */
(function () {
  const D = window.FAME_DATA;
  const UI = window.FAME_UI;
  const G = window.FAME_HS;
  const esc = UI.esc;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  if (!$("#pohon") || !D.clusters || !D.flows) return;

  const PSHORT = {
    pks: "Pengolahan di PKS", kernel: "Pengempaan inti", pome: "Kolam POME", degum: "Degumming & bleaching",
    deodor: "Deodorisasi", neutral: "Netralisasi", sbeproc: "Ekstraksi minyak SBE", fraksi: "Fraksinasi",
    fraksi2: "Fraksinasi ulang", hidro: "Hidrogenasi", interest: "Interesterifikasi", reester: "Re-esterifikasi",
    blend: "Formulasi & kristalisasi", glycerolysis: "Gliserolisis", split: "Fat splitting", fadist: "Distilasi asam lemak",
    gly: "Pemurnian gliserin", me: "Trans/esterifikasi", foh: "Hidrogenasi ester", sabun: "Saponifikasi",
    surfak: "Sulfonasi / etoksilasi", ester: "Esterifikasi khusus", meta: "Metatesis", hvo: "Hydrotreating",
    fito: "Ekstraksi fitonutrien", biomassa: "Karbonisasi / kompos / pelet",
    ozon: "Ozonolisis", glyderiv: "Konversi gliserin", amina: "Aminasi & kuaternisasi", formula: "Formulasi produk",
    logam: "Sabun logam / bypass", lignosel: "Biorefineri lignoselulosa", kayu: "Panel batang & serat"
  };
  const ORDER = Object.keys(D.clusters);
  const label = (id) => { const it = D.items[id]; return it ? (it.short || it.name) : id; };
  const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;

  /* ---------- tata letak otomatis (kolom = kedalaman, baris = barycenter) ---------- */
  function layout(edges, makeNode, opt = {}) {
    const ids = [], seen = new Set();
    edges.forEach((e) => e.forEach((n) => { if (!seen.has(n)) { seen.add(n); ids.push(n); } }));
    const par = {}, chi = {};
    ids.forEach((n) => { par[n] = []; chi[n] = []; });
    edges.forEach(([a, b]) => { par[b].push(a); chi[a].push(b); });
    const col = {};
    const depth = (n, stack = new Set()) => {
      if (col[n] != null) return col[n];
      if (stack.has(n)) return 0;
      stack.add(n);
      col[n] = par[n].length ? Math.max(...par[n].map((p) => depth(p, stack))) + 1 : 0;
      return col[n];
    };
    ids.forEach((n) => depth(n));
    // sumber (tanpa induk) digeser ke kanan, tepat sebelum anak terdekatnya
    ids.filter((n) => !par[n].length && chi[n].length).forEach((n) => { col[n] = Math.max(0, Math.min(...chi[n].map((c) => col[c])) - 1); });
    const ncol = Math.max(...ids.map((n) => col[n])) + 1;
    const cols = Array.from({ length: ncol }, () => []);
    ids.forEach((n) => cols[col[n]].push(n));
    const r = {};
    cols.forEach((l) => l.forEach((n, i) => { r[n] = i; }));
    const pack = (list, want) => {
      list.sort((a, b) => want[a] - want[b] || r[a] - r[b]);
      let y = -Infinity;
      const pos = {};
      list.forEach((n) => { y = Math.max(want[n], y + 1); pos[n] = y; });
      const shift = avg(list.map((n) => want[n] - pos[n]));
      list.forEach((n) => { r[n] = pos[n] + shift; });
    };
    const sweep = (c, useP, useC) => {
      const want = {};
      cols[c].forEach((n) => {
        const nb = [...(useP ? par[n] : []), ...(useC ? chi[n] : [])];
        want[n] = nb.length ? avg(nb.map((x) => r[x])) : r[n];
      });
      pack(cols[c], want);
    };
    for (let it = 0; it < 6; it++) {
      for (let c = 1; c < ncol; c++) sweep(c, true, it > 2);
      for (let c = ncol - 2; c >= 0; c--) sweep(c, it > 2, true);
    }
    // padatkan pita kosong (tak ada kotak di kolom mana pun) agar bagan tidak berongga
    const vals = [...new Set(ids.map((n) => r[n]))].sort((a, b) => a - b);
    const nv = new Map([[vals[0], 0]]);
    for (let i = 1; i < vals.length; i++) nv.set(vals[i], nv.get(vals[i - 1]) + Math.min(vals[i] - vals[i - 1], 1.25));
    ids.forEach((n) => { r[n] = Math.round(nv.get(r[n]) * 100) / 100; });
    const maxR = Math.max(...ids.map((n) => r[n]));
    const gap = opt.gap || 224, w = opt.w || 176, h = opt.h || 46, rowH = opt.rowH || 60, pad = 14;
    const xs = Array.from({ length: ncol }, (_, i) => pad + w / 2 + i * gap);
    return {
      orient: "LR", cols: xs, top: pad + h / 2, rowH, w, h,
      width: xs[ncol - 1] + w / 2 + pad, height: pad * 2 + h + maxR * rowH,
      nodes: ids.map((n) => Object.assign({ id: n, c: col[n], r: r[n] }, makeNode(n))),
      edges
    };
  }
  const flowNode = (n) => {
    if (n[0] === "@") {
      const p = n.slice(1).split("#")[0];
      return { kind: "proc", label: PSHORT[p] || D.processes[p].name, stage: "proc-" + p, data: { proc: p } };
    }
    return { kind: "item", item: n, label: label(n) };
  };

  /* ---------- 2a. peta klaster ---------- */
  const cluCount = {};
  Object.entries(D.items).forEach(([, it]) => { if (it.cluster) cluCount[it.cluster] = (cluCount[it.cluster] || 0) + 1; });
  const procsOf = (k) => {
    const s = new Set();
    D.flows[k].forEach((e) => e.forEach((n) => { if (n[0] === "@") s.add(n.slice(1).split("#")[0]); }));
    return [...s];
  };
  const overEdges = [["tbs", "hulu"], ["hulu", "rafinasi"], ["hulu", "inti"], ["hulu", "biomassa"], ["rafinasi", "pangan"], ["inti", "pangan"],
    ["rafinasi", "oleo"], ["inti", "oleo"], ["rafinasi", "energi"], ["rafinasi", "fito"], ["oleo", "turunan"], ["oleo", "energi"]];
  const ov = layout(overEdges, (n) => n === "tbs"
    ? { kind: "item", item: "tbs", label: label("tbs") }
    : { kind: "clu", label: D.clusters[n].icon + " " + D.clusters[n].name.replace(/ \(.*\)/, ""), sub: `${cluCount[n] || 0} produk · ${procsOf(n).length} proses`, data: { clu: n } },
  { w: 240, gap: 280, h: 50, rowH: 66 });
  G.renderDiagram($("#cluMap"), ov, "cat");
  G.diagKeys($("#cluMap"));
  $("#cluMap").style.minWidth = "820px";

  $("#cluCards").innerHTML = ORDER.map((k) => {
    const c = D.clusters[k];
    return `<button type="button" class="clu-card" data-clu="${k}" aria-pressed="false">
      <span class="clu-ico" aria-hidden="true">${c.icon}</span>
      <span class="clu-name">${esc(c.name)}</span>
      <span class="clu-desc">${esc(c.desc)}</span>
      <span class="clu-meta">${cluCount[k] || 0} produk · ${procsOf(k).length} proses</span>
    </button>`;
  }).join("");

  /* ---------- 2b. bagan klaster ---------- */
  let cur = "rafinasi", mode = "cat";
  const tabs = $("#cluTabs");
  tabs.innerHTML = ORDER.map((k) => `<button type="button" class="fchip" data-clu-t="${k}" aria-pressed="false">${D.clusters[k].icon} ${esc(D.clusters[k].name.replace(/ \(.*\)/, ""))}</button>`).join("");
  const seg = $("#cluSeg");
  seg.innerHTML = `<span class="small muted">Warnai menurut:</span>` +
    [["cat", "Kategori produk"], ["bab", "Bab HS"]].map(([k, t]) => `<button type="button" class="seg-btn" data-tmode="${k}" aria-pressed="${k === mode}">${t}</button>`).join("");

  function legend(spec, lg = $("#cluLegend"), m = mode) {
    if (m === "cat") {
      const used = new Set(spec.nodes.filter((n) => n.item).map((n) => D.items[n.item].cat));
      lg.innerHTML = Object.entries(D.categories).filter(([k]) => used.has(k)).map(([k, v]) => `<span class="${k}"><i class="swatch" style="background:var(--c)"></i>${v.label}</span>`).join("");
    } else {
      const used = new Set(spec.nodes.filter((n) => n.item).map((n) => G.chapterOfItem(n.item)));
      lg.innerHTML = Object.keys(D.chapters).filter((k) => used.has(k)).map((k) => `<span class="ch${k}"><i class="swatch" style="background:var(--c)"></i>Bab ${k} · ${esc(D.chapters[k].short)}</span>`).join("") +
        (used.has("uji") ? `<span class="chuji"><i class="swatch" style="background:repeating-linear-gradient(45deg,var(--huji) 0 2px,transparent 2px 5px);border:1px solid var(--huji)"></i>Bergantung uji lab</span>` : "");
    }
  }
  function draw() {
    const c = D.clusters[cur];
    $("#cluHead").innerHTML = `<span class="clu-ico" aria-hidden="true">${c.icon}</span><div><h4>${esc(c.name)}</h4><p>${esc(c.desc)}</p></div>`;
    const spec = layout(D.flows[cur], flowNode);
    G.renderDiagram($("#cluDiagram"), spec, mode);
    $("#cluDiagram").style.minWidth = Math.max(760, Math.round(spec.width * 0.78)) + "px";
    legend(spec);
    // produk klaster (termasuk yang tidak tergambar)
    const inFlow = new Set(spec.nodes.filter((n) => n.item).map((n) => n.item));
    const own = Object.keys(D.items).filter((id) => D.items[id].cluster === cur);
    $("#cluProducts").innerHTML = own.map((id) => {
      const it = D.items[id];
      return `<button type="button" class="chip ${it.cat}" data-item="${id}">${esc(it.short || it.name)}<span class="code-mini">${esc(G.shortHs(it))}</span></button>`;
    }).join("") + ([...inFlow].filter((id) => !own.includes(id)).length
      ? `<span class="small muted" style="align-self:center">dari klaster lain:</span>` + [...inFlow].filter((id) => !own.includes(id)).map((id) => G.itemChip(id, true)).join("")
      : "");
    $("#cluProdTitle").textContent = `Produk di klaster ini (${own.length})`;
    // kartu proses
    const ps = procsOf(cur);
    $("#procCards").innerHTML = ps.map(procCard).join("");
    $$("[data-clu-t]", tabs).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cluT === cur)));
    $$(".clu-card").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.clu === cur)));
  }

  /* ---------- 2c. kartu proses + ilustrasi alat ---------- */
  const GLYPH = {
    press: `<rect x="14" y="34" width="78" height="24" rx="12" class="g-body"/><path d="M22 46h62" class="g-line"/><path d="M26 38l6 16M38 38l6 16M50 38l6 16M62 38l6 16M74 38l6 16" class="g-line"/><path d="M92 46h16" class="g-arrow"/><path d="M4 46h10" class="g-arrow"/><path d="M40 62c0 6 4 9 4 12a4 4 0 0 1-8 0c0-3 4-6 4-12zM60 62c0 6 4 9 4 12a4 4 0 0 1-8 0c0-3 4-6 4-12z" class="g-oil"/>`,
    tank: `<path d="M30 18h60v50a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10z" class="g-body"/><path d="M60 8v52M48 58h24" class="g-line"/><path d="M34 40h52v28a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6z" class="g-oil"/><path d="M90 66h22" class="g-arrow"/><path d="M8 26h22" class="g-arrow"/><circle cx="46" cy="50" r="1.8" class="g-dot"/><circle cx="70" cy="56" r="1.8" class="g-dot"/><circle cx="58" cy="66" r="1.8" class="g-dot"/>`,
    column: `<rect x="44" y="6" width="32" height="78" rx="10" class="g-body"/><path d="M48 22h24M48 34h24M48 46h24M48 58h24M48 70h24" class="g-line"/><path d="M76 14h24" class="g-arrow"/><path d="M76 76h24" class="g-arrow"/><path d="M20 46h24" class="g-arrow"/><path d="M96 6c4 3-4 5 0 8" class="g-steam"/><path d="M50 72h20v8a4 4 0 0 1-4 4H54a4 4 0 0 1-4-4z" class="g-oil"/>`,
    reactor: `<rect x="30" y="16" width="60" height="64" rx="22" class="g-body"/><rect x="36" y="22" width="48" height="52" rx="18" class="g-jacket"/><path d="M60 4v60M48 62l24-8M48 54l24 8" class="g-line"/><circle cx="88" cy="10" r="7" class="g-body"/><path d="M88 10l3-3" class="g-line"/><circle cx="46" cy="40" r="2.2" class="g-dot"/><circle cx="74" cy="34" r="2.2" class="g-dot"/><circle cx="52" cy="28" r="2.2" class="g-dot"/><path d="M6 60h24" class="g-arrow"/><path d="M90 70h24" class="g-arrow"/>`,
    crystal: `<path d="M18 14h44v52a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8z" class="g-body"/><path d="M28 36l6 6m0-6l-6 6M44 48l6 6m0-6l-6 6M30 60l6 6m0-6l-6 6M46 26l6 6m0-6l-6 6" class="g-ice"/><path d="M62 50h8" class="g-arrow"/><path d="M72 26h8v48h-8zM84 26h8v48h-8zM96 26h8v48h-8z" class="g-plate"/><path d="M104 38h12" class="g-arrow"/><path d="M88 74v12" class="g-arrow"/>`,
    centrifuge: `<path d="M30 30h60l-12 40H42z" class="g-body"/><ellipse cx="60" cy="30" rx="30" ry="8" class="g-jacket"/><path d="M60 10v20" class="g-line"/><path d="M40 18a24 10 0 0 1 40 0" class="g-arrow"/><path d="M78 56h30" class="g-arrow"/><path d="M60 70v14" class="g-arrow"/><path d="M6 30h22" class="g-arrow"/>`,
    mixer: `<rect x="12" y="34" width="96" height="22" rx="11" class="g-jacket"/><rect x="18" y="38" width="84" height="14" rx="7" class="g-body"/><path d="M26 45h68M34 39v12M46 39v12M58 39v12M70 39v12M82 39v12" class="g-line"/><path d="M30 20c0 6 6 6 6 12M54 20c0 6 6 6 6 12M78 20c0 6 6 6 6 12" class="g-ice"/><rect x="40" y="64" width="40" height="18" rx="3" class="g-oil"/>`,
    kiln: `<path d="M24 80V36l36-24 36 24v44z" class="g-body"/><rect x="44" y="52" width="32" height="28" rx="4" class="g-jacket"/><path d="M52 78c-4-8 6-10 2-18 8 6 10 12 6 18M64 78c-2-6 6-8 4-14 6 6 6 10 2 14" class="g-fire"/><path d="M84 18v-10" class="g-line"/><path d="M84 6c4 3-4 5 0 8" class="g-steam"/>`,
    pond: `<path d="M6 54c14-6 24 6 38 0s24 6 38 0 24 6 32 0v22H6z" class="g-water"/><path d="M14 52h20M48 50h22M84 52h18" class="g-oil-line"/><circle cx="30" cy="66" r="2" class="g-dot"/><circle cx="62" cy="70" r="2" class="g-dot"/><circle cx="92" cy="64" r="2" class="g-dot"/><path d="M60 40c0-12 14-12 14-24" class="g-steam"/><text x="78" y="16" class="g-tx">CH₄</text>`
  };
  /* penjelasan mendalam: alasan tiap langkah & perubahan parameter */
  // penjelasan singkat "kenapa parameter ini yang diukur?" (data-paramwhy.js)
  const pWhy = (p, ctx) => { const t = D.whyParam && D.whyParam(p, ctx); return t ? `<details class="p-why"><summary>kenapa diukur?</summary><p>${esc(t)}</p></details>` : ""; };
  window.PWHY = pWhy;
  function procDeep(k, open) {
    const d = D.procDetail && D.procDetail[k];
    if (!d) return "";
    return `<details class="proc-deep"${open ? " open" : ""}>
      <summary>Kenapa caranya begitu &amp; parameter apa yang berubah?</summary>
      <p class="proc-goal"><b>Tujuan:</b> ${esc(d.goal)}</p>
      <h5>Langkah &amp; alasannya</h5>
      <ol class="why-steps">${d.steps.map(([s, w]) => `<li><b>${esc(s)}</b><span>${esc(w)}</span></li>`).join("")}</ol>
      ${d.why && d.why.length ? `<h5>Tanya-jawab</h5><div class="qa">${d.why.map(([q, a]) => `<div class="qa-item"><p class="q">${esc(q)}</p><p class="a">${esc(a)}</p></div>`).join("")}</div>` : ""}
      <h5>Perubahan parameter (masuk → keluar)</h5>
      <div class="pt-wrap"><table class="param-table"><thead><tr><th scope="col">Parameter</th><th scope="col">Masuk</th><th scope="col">Keluar</th><th scope="col">Kenapa berubah / dampaknya</th></tr></thead>
        <tbody>${d.params.map(([p, a, b, w]) => `<tr><th scope="row">${esc(p)}${pWhy(p, "P:" + k)}</th><td data-l="Masuk">${esc(a)}</td><td data-l="Keluar"><b>${esc(b)}</b></td><td data-l="Kenapa">${esc(w)}</td></tr>`).join("")}</tbody></table></div>
      ${d.watch && d.watch.length ? `<h5>Yang harus dijaga</h5><ul class="watch">${d.watch.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
    </details>`;
  }
  const glyph = (g) => `<svg class="glyph" viewBox="0 0 120 90" aria-hidden="true">${GLYPH[g] || GLYPH.tank}</svg>`;
  function procCard(k) {
    const p = D.processes[k];
    const chips = (ids) => ids.filter((i) => D.items[i]).map((i) => `<button type="button" class="chip ${D.items[i].cat}" data-item="${i}">${esc(D.items[i].short || D.items[i].name)}</button>`).join("");
    const home = D.clusters[p.cluster];
    return `<article class="card proc-card" id="proc-${k}">
      <header class="proc-head">
        <div>
          <p class="eyebrow">Proses${home && p.cluster !== cur ? ` · dari klaster ${esc(home.name)}` : ""}</p>
          <h4>${esc(p.name)}</h4>
        </div>
      </header>
      <div class="proc-io">
        <div class="io-col"><div class="io-label">Masuk</div><div class="chips-row">${chips(p.ins) || `<span class="small muted">limbah cair PKS</span>`}</div></div>
        <div class="io-mid">${glyph(p.glyph)}</div>
        <div class="io-col"><div class="io-label">Keluar</div><div class="chips-row">${chips(p.outs)}</div></div>
      </div>
      <div class="d-analogy">${esc(p.an)}</div>
      <p>${esc(p.what)}</p>
      ${p.eq ? `<div class="proc-eq">${esc(p.eq)}</div>` : ""}<div data-procrx="${k}"></div>
      <div class="proc-cols">
        <div><h5>Urutan langkah</h5><ol class="proc-steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>
        <div><h5>Kondisi khas</h5><ul class="proc-cond">${p.cond.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
      </div>
      ${procDeep(k, false)}
      <p class="small muted proc-src">Angka kira-kira, berbeda antar pabrik. Rujukan: ${esc(p.src)}</p>
    </article>`;
  }

  /* ---------- interaksi ---------- */
  function select(k, scrollTo) {
    if (!D.clusters[k]) return;
    cur = k; draw();
    if (scrollTo) $(scrollTo).scrollIntoView({ behavior: "smooth", block: "start" });
  }
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-clu-t]"); if (b) select(b.dataset.cluT); });
  seg.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tmode]"); if (!b) return;
    mode = b.dataset.tmode;
    $$("[data-tmode]", seg).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    draw();
  });
  function flash(el) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function showProc(k) {
    const p = D.processes[k]; if (!p) return;
    const inCur = procsOf(cur).includes(k);
    if (!inCur) {
      const home = procsOf(p.cluster).includes(k) ? p.cluster : ORDER.find((c) => procsOf(c).includes(k));
      if (home) { cur = home; draw(); }
    }
    const el = document.getElementById("proc-" + k);
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); flash(el); }
  }
  document.addEventListener("click", (e) => {
    const dlg = $("#detail");
    const pr = e.target.closest("[data-proc]");
    if (pr && !e.target.closest("[data-stage]")) { e.preventDefault(); if (dlg.open) dlg.close(); showProc(pr.dataset.proc); return; }
    const cl = e.target.closest("[data-clu]");
    if (cl) { e.preventDefault(); if (dlg.open) dlg.close(); select(cl.dataset.clu, "#cluBagan"); }
  });
  // kotak proses di bagan: biarkan handler global menggulir, tapi beri efek kilat
  $("#cluDiagram").addEventListener("click", (e) => {
    const s = e.target.closest("[data-proc]"); if (!s) return;
    const el = document.getElementById("proc-" + s.dataset.proc); if (el) flash(el);
  });
  G.diagKeys($("#cluDiagram"));

  draw();

  /* ---------- 2d. peta proses gabungan (halaman Peta pikiran) ---------- */
  const allHost = $("#allFlow");
  if (allHost) {
    // satukan semua bagan klaster; kotak proses bernomor (#x) tetap milik klasternya
    const seenE = new Set(), allEdges = [];
    ORDER.forEach((k) => (D.flows[k] || []).forEach(([a, b]) => {
      const fix = (n) => (n[0] === "@" && n.includes("#") ? n + "-" + k : n);
      const e = [fix(a), fix(b)], key = e.join(">");
      if (!seenE.has(key)) { seenE.add(key); allEdges.push(e); }
    }));
    const allSpec = layout(allEdges, flowNode);
    let allMode = "cat", zoom = 1;
    const allSeg = $("#allSeg");
    allSeg.innerHTML = `<span class="small muted">Warnai menurut:</span>` +
      [["cat", "Kategori produk"], ["bab", "Bab HS"]].map(([k, t]) => `<button type="button" class="seg-btn" data-amode="${k}" aria-pressed="${k === allMode}">${t}</button>`).join("");
    const drawAll = () => {
      G.renderDiagram(allHost, allSpec, allMode);
      allHost.style.minWidth = Math.round(allSpec.width * 0.6 * zoom) + "px";
      legend(allSpec, $("#allLegend"), allMode);
      $$("[data-amode]", allSeg).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.amode === allMode)));
    };
    const nItem = allSpec.nodes.filter((n) => n.item).length, nProc = allSpec.nodes.filter((n) => !n.item).length;
    $("#allStat").textContent = `${nItem} produk dan ${nProc} kotak proses dari ${ORDER.length} klaster dalam satu bagan. Warna garis mengikuti kotak asalnya; arahkan kursor ke sebuah kotak: jalur asalnya (hulu) dan hasilnya (hilir) menyala, dan garisnya bergerak searah alur.`;
    allSeg.addEventListener("click", (e) => { const b = e.target.closest("[data-amode]"); if (b) { allMode = b.dataset.amode; drawAll(); } });
    $("#allZoom").addEventListener("click", (e) => {
      const b = e.target.closest("[data-allz]"); if (!b) return;
      const d = +b.dataset.allz;
      zoom = d === 0 ? 1 : Math.min(2.2, Math.max(0.4, zoom * (d > 0 ? 1.25 : 0.8)));
      drawAll();
    });
    // kotak proses: buka Bab 9 lalu tunjukkan kartu prosesnya
    allHost.addEventListener("click", (e) => {
      const s = e.target.closest("[data-proc]"); if (!s) return;
      e.preventDefault(); e.stopPropagation();
      const k = s.dataset.proc;
      location.hash = "#pohon";
      setTimeout(() => showProc(k), 120);
    }, true);
    G.diagKeys(allHost);
    drawAll();
    // saat halaman dibuka, arahkan bagan ke TBS (titik awal) supaya tidak mulai dari sudut kosong
    const toStart = () => {
      const wrap = allHost.parentElement, t = allSpec.nodes.find((n) => n.id === "tbs");
      if (!t || !wrap.clientWidth) return;
      const k = allHost.getBoundingClientRect().width / allSpec.width;
      wrap.scrollTop = Math.max(0, (allSpec.top + t.r * allSpec.rowH) * k - wrap.clientHeight / 3);
      wrap.scrollLeft = 0;
    };
    let started = false;
    const onPage = () => { if (!started && window.APP && APP.current() === "mindmap") { started = true; setTimeout(toStart, 60); } };
    document.addEventListener("pagechange", onPage);
    setTimeout(onPage, 0);
  }
  window.FAME_TREE = { select, showProc, layout, flowNode, procDeep, glyph, PSHORT };
})();
