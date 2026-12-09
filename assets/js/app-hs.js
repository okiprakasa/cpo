/* =========================================================
   Ilustrasi, bagan alir, anatomi HS, pohon keputusan, Kamus HS
   (bergantung pada data.js, data-hs.js, app.js)
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA;
  const UI = window.FAME_UI;
  const esc = UI.esc;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const NS = "http://www.w3.org/2000/svg";
  const DICT = D.hsDict;
  let uid = 0;

  function S(tag, attrs, parent, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  /* ---------- bantuan HS ---------- */
  const digits = (k) => k.replace(/[^0-9x]/g, "");
  function levelOf(k) {
    if (/^\d{2}$/.test(k)) return 1;
    if (/^\d{2}\.\d{2}$/.test(k)) return 2;
    if (/^\d{4}\.\d{2}$/.test(k)) return 3;
    return 4;
  }
  function keyAt(k, lv) {
    const d = digits(k);
    if (lv === 1) return d.slice(0, 2);
    if (lv === 2) return d.slice(0, 2) + "." + d.slice(2, 4);
    if (lv === 3) return d.slice(0, 4) + "." + d.slice(4, 6);
    return k;
  }
  function parentOf(k) {
    for (let lv = levelOf(k) - 1; lv >= 1; lv--) { const p = keyAt(k, lv); if (DICT[p]) return p; }
    return null;
  }
  function ancestors(k) { const a = []; let p = parentOf(k); while (p) { a.unshift(p); p = parentOf(p); } return a; }
  const KEYS = Object.keys(DICT).sort((a, b) => (digits(a) < digits(b) ? -1 : digits(a) > digits(b) ? 1 : 0));
  const children = {};
  KEYS.forEach((k) => { const p = parentOf(k); if (p) (children[p] = children[p] || []).push(k); });
  function descendants(k) { const out = []; (children[k] || []).forEach((c) => { out.push(c); out.push(...descendants(c)); }); return out; }
  function productsOf(k, deep) {
    const keys = deep ? [k, ...descendants(k)] : [k];
    const p = new Set(), c = new Set();
    keys.forEach((x) => { (DICT[x].p || []).forEach((i) => p.add(i)); (DICT[x].c || []).forEach((i) => c.add(i)); });
    p.forEach((i) => c.delete(i));
    return { p: [...p], c: [...c] };
  }
  const LV = [null,
    { name: "Bab", an: "≈ provinsi", scope: "2 digit · internasional (WCO)" },
    { name: "Pos", an: "≈ kota", scope: "4 digit · internasional (WCO)" },
    { name: "Subpos", an: "≈ kecamatan", scope: "6 digit · sama di seluruh dunia" },
    { name: "Pos tarif", an: "≈ nomor rumah", scope: "8 digit · ASEAN (AHTN) / Indonesia (BTKI)" }
  ];
  function chapterOfItem(id) {
    const it = D.items[id];
    if (!it || it.conf === "uji") return "uji";
    const m = it.hs.match(/\d{2}/);
    return m && D.chapters[m[0]] ? m[0] : "uji";
  }
  function shortHs(it) {
    if (!it || !it.hs || it.hs.startsWith("–")) return "";
    if (it.conf === "uji") return "uji lab";
    const p = it.hs.split(" ");
    return p[0] === "ex" ? p.slice(0, 2).join(" ") : p[0];
  }
  function itemChip(id, cond) {
    const it = D.items[id]; if (!it) return "";
    return `<button type="button" class="chip ${it.cat} ${cond ? "cond" : ""}" data-item="${id}">${esc(it.name)}</button>`;
  }

  /* =========================================================
     1. ILUSTRASI
     ========================================================= */
  (function fruit() {
    const fig = $("#fruitIllus");
    fig.innerHTML = `<h4>Dari satu tandan ke satu butir buah</h4>`;
    const svg = S("svg", { viewBox: "0 0 740 330", role: "img", "aria-label": "Ilustrasi tandan dan penampang buah sawit" }, fig);
    // tandan
    S("path", { d: "M120 300 Q118 270 122 250", stroke: "#6b4b2a", "stroke-width": 10, fill: "none", "stroke-linecap": "round" }, svg);
    let seed = 3; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 60; i++) {
      const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd());
      const x = 122 + Math.cos(a) * rr * 78, y = 150 + Math.sin(a) * rr * 98;
      const t = rnd();
      S("ellipse", { cx: x, cy: y, rx: 13, ry: 15, fill: t < .35 ? "#5a1a10" : t < .7 ? "#a8321a" : "#e2671d", stroke: "rgba(0,0,0,.25)", "stroke-width": 1 }, svg);
    }
    S("text", { x: 122, y: 28, "text-anchor": "middle", class: "lbl" }, svg, "Tandan Buah Segar (TBS)");
    S("text", { x: 122, y: 322, "text-anchor": "middle", class: "lbl2" }, svg, "±15–25 kg · ratusan–ribuan butir");
    // panah
    S("path", { d: "M215 165 H285", stroke: "var(--muted)", "stroke-width": 2.5, fill: "none", "marker-end": "url(#fa)" }, svg);
    const defs = S("defs", {}, svg);
    const mk = S("marker", { id: "fa", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" }, defs);
    S("path", { d: "M0 0 L10 5 L0 10 z", fill: "var(--muted)" }, mk);
    S("text", { x: 250, y: 152, "text-anchor": "middle", class: "lbl2" }, svg, "1 butir dibelah");
    // penampang
    const cx = 410, cy = 168;
    S("circle", { cx, cy, r: 118, fill: "#6e1d10" }, svg);
    const meso = S("g", { "data-item": "cpo", class: "dg-node", tabindex: 0, role: "button", "aria-label": "Daging buah: CPO" }, svg);
    S("circle", { cx, cy, r: 110, fill: "#f08a24" }, meso);
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; S("line", { x1: cx + Math.cos(a) * 66, y1: cy + Math.sin(a) * 66, x2: cx + Math.cos(a) * 106, y2: cy + Math.sin(a) * 106, stroke: "#f6a856", "stroke-width": 1.2 }, meso); }
    S("circle", { cx, cy, r: 62, fill: "#3b2a20" }, svg);
    const ker = S("g", { "data-item": "pk", class: "dg-node", tabindex: 0, role: "button", "aria-label": "Inti sawit" }, svg);
    S("circle", { cx, cy, r: 44, fill: "#f3e8d2" }, ker);
    S("ellipse", { cx: cx - 8, cy: cy - 6, rx: 14, ry: 10, fill: "#e6d6b6" }, ker);
    const labels = [
      [cx + 80, cy - 82, 562, 52, "Kulit (eksokarp)", "lapisan luar tipis"],
      [cx + 92, cy - 30, 562, 118, "Daging buah (mesokarp)", "→ CPO, ±20–23% berat TBS"],
      [cx + 52, cy + 24, 562, 196, "Cangkang (endokarp)", "→ bahan bakar boiler"],
      [cx + 22, cy + 14, 562, 262, "Inti (kernel)", "→ CPKO + bungkil, ±4–5% TBS"]
    ];
    labels.forEach(([x1, y1, x2, y2, t, s]) => {
      S("path", { d: `M${x1} ${y1} L${x2 - 40} ${y2 - 4} H${x2 - 6}`, class: "lead-line" }, svg);
      S("circle", { cx: x1, cy: y1, r: 3, fill: "var(--ink)" }, svg);
      S("text", { x: x2, y: y2 - 1, class: "lbl" }, svg, t);
      S("text", { x: x2, y: y2 + 15, class: "lbl2" }, svg, s);
    });
    const cap = document.createElement("figcaption");
    cap.innerHTML = "Ketuk <b>daging buah</b> atau <b>inti</b> untuk melihat produk &amp; HS-nya. Persentase = rendemen khas pabrik (kira-kira).";
    fig.appendChild(cap);
  })();

  (function cpoComp() {
    const fig = $("#cpoIllus");
    const rows = [
      { pct: 94, show: "±94%", name: "Gliserida (trigliserida dll.)", go: "→ menjadi RBDPO → FAME + gliserin", item: "rbdpo", color: "var(--c-bahan)" },
      { pct: 4, show: "3–5%", name: "Asam lemak bebas (ALB)", go: "→ menguap menjadi PFAD", item: "pfad", color: "var(--c-samping)" },
      { pct: 1.5, show: "±1–1,5%", name: "Getah, karoten, vitamin E, sterol", go: "→ terikat di SBE / ikut PFAD", item: "sbe", color: "var(--c-residu)" },
      { pct: 0.5, show: "≤0,5%", name: "Air & kotoran", go: "→ dibuang saat pengeringan", item: null, color: "var(--c-penolong)" }
    ];
    fig.innerHTML = `<h4>Isi setetes CPO: dan ke mana perginya</h4>
      <svg viewBox="0 0 120 150" style="width:90px;align-self:center" aria-hidden="true">
        <path d="M60 6 C60 6 12 70 12 98 a48 48 0 0 0 96 0 C108 70 60 6 60 6z" fill="var(--c-bahan)" opacity=".9"/>
        <path d="M60 6 C60 6 12 70 12 98 a48 48 0 0 0 96 0 C108 70 60 6 60 6z" fill="none" stroke="var(--ink)" stroke-opacity=".25" stroke-width="2"/>
        <ellipse cx="42" cy="88" rx="9" ry="16" fill="#fff" opacity=".35"/>
      </svg>
      <div class="comp-rows">${rows.map((r) => `
        <div class="comp-row">
          <div class="comp-top"><b>${esc(r.name)}</b><span class="mono">${r.show}</span></div>
          <div class="mbar"><div style="width:${Math.max(r.pct, 1.2)}%;background:${r.color}"></div></div>
          <div class="small muted">${r.item ? `<button type="button" class="linklike" data-item="${r.item}">${esc(r.go)}</button>` : esc(r.go)}</div>
        </div>`).join("")}</div>
      <figcaption>Angka kira-kira untuk CPO mutu ekspor. Batang kecil sengaja dibesarkan sedikit agar terlihat.</figcaption>`;
  })();

  /* =========================================================
     2. MESIN BAGAN ALIR (SVG)
     ========================================================= */
  function renderDiagram(host, spec, mode) {
    host.innerHTML = "";
    const id = "dg" + (++uid);
    const svg = S("svg", { viewBox: `0 0 ${spec.width} ${spec.height}`, role: "img", "aria-label": "Bagan alir" }, host);
    const defs = S("defs", {}, svg);
    const mk = S("marker", { id: id + "a", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, defs);
    S("path", { d: "M0 0 L10 5 L0 10 z", fill: "var(--muted)" }, mk);
    const pat = S("pattern", { id: id + "h", width: 8, height: 8, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
    S("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "var(--huji)", "stroke-width": 3, "stroke-opacity": .35 }, pat);

    const W = spec.w, H = spec.h;
    const pos = {};
    spec.nodes.forEach((n) => { pos[n.id] = { x: spec.cols[n.c], y: spec.top + n.r * spec.rowH, n }; });

    const eg = S("g", {}, svg);
    // semua bagan alir: garis diberi warna menurut kotak asalnya, dan garis dari asal yang berbeda
    // diberi jalur sendiri di celah antarkolom (LR) atau antarbaris (TB) supaya tidak saling menimpa
    const EC = ["#e0701a", "#2a6fb5", "#1f8a4c", "#d6336c", "#7c4dcc", "#0e8f8f", "#b8860b", "#c2410c", "#4f6d8f", "#8a5a3a", "#2f9e44", "#9c36b5"];
    const multi = spec.multi !== false, srcColor = {}, lane = {};
    const LR = spec.orient === "LR";
    if (multi) {
      const srcs = [...new Set(spec.edges.map(([a]) => a))].filter((a) => pos[a]).sort((p, q) => pos[p].x - pos[q].x || pos[p].y - pos[q].y);
      srcs.forEach((a, i) => { srcColor[a] = EC[i % EC.length]; });
      Object.values(srcColor).filter((c, i, all) => all.indexOf(c) === i).forEach((c) => {
        const m = S("marker", { id: id + "a" + c.slice(1), viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, defs);
        S("path", { d: "M0 0 L10 5 L0 10 z", fill: c }, m);
      });
      // jalur per celah: kelompokkan asal yang garisnya melewati celah yang sama
      const gaps = {};
      spec.edges.forEach(([a, b]) => {
        const A = pos[a], B = pos[b]; if (!A || !B || A.n.r === B.n.r || A.n.c === B.n.c) return;
        const g = LR ? Math.round(A.x + W / 2) + "|" + Math.round(B.x - W / 2) : Math.round(A.y + H / 2) + "|" + Math.round(B.y - H / 2);
        (gaps[g] = gaps[g] || new Set()).add(a);
      });
      Object.entries(gaps).forEach(([g, set]) => {
        const [v1, v2] = g.split("|").map(Number), list = [...set].sort((p, q) => LR ? pos[p].y - pos[q].y : pos[p].x - pos[q].x), n = list.length;
        list.forEach((a, i) => { lane[g + "|" + a] = v1 + (v2 - v1) * (i + 1) / (n + 1); });
      });
    }
    spec.edges.forEach(([a, b]) => {
      const A = pos[a], B = pos[b]; if (!A || !B) return;
      let d;
      if (A.n.r === B.n.r) {
        const dir = B.x > A.x ? 1 : -1;
        d = `M${A.x + dir * W / 2} ${A.y} H${B.x - dir * W / 2}`;
      } else if (A.n.c === B.n.c) {
        const dir = B.y > A.y ? 1 : -1;
        d = `M${A.x} ${A.y + dir * H / 2} V${B.y - dir * H / 2}`;
      } else if (spec.orient === "LR") {
        const x1 = A.x + W / 2, x2 = B.x - W / 2, mx = lane[Math.round(x1) + "|" + Math.round(x2) + "|" + a] || (x1 + x2) / 2;
        d = `M${x1} ${A.y} H${mx} V${B.y} H${x2}`;
      } else {
        const y1 = A.y + H / 2, y2 = B.y - H / 2, my = lane[Math.round(y1) + "|" + Math.round(y2) + "|" + a] || (y1 + y2) / 2;
        d = `M${A.x} ${y1} V${my} H${B.x} V${y2}`;
      }
      if (multi) S("path", { d, class: "dg-edge multi", style: `stroke:${srcColor[a]};color:${srcColor[a]}`, "data-a": a, "data-b": b, "marker-end": `url(#${id}a${srcColor[a].slice(1)})` }, eg);
      else S("path", { d, class: "dg-edge", "marker-end": `url(#${id}a)` }, eg);
    });

    spec.nodes.forEach((n) => {
      const { x, y } = pos[n.id];
      const kind = n.kind || "item";
      const it = n.item ? D.items[n.item] : null;
      let cls = "dg-node dg-" + kind;
      let sub = n.sub || "";
      let hatch = false;
      if (kind === "item" && it) {
        if (mode === "bab") {
          const ch = chapterOfItem(n.item);
          cls += " ch" + ch;
          hatch = ch === "uji";
          sub = ch === "uji" ? "uji lab / bersyarat" : `Bab ${ch} · ${shortHs(it)}`;
        } else {
          cls += " " + it.cat;
          sub = shortHs(it);
        }
      }
      if (kind === "proc") { sub = n.sub || "proses"; if (n.core) cls += " core"; }
      if (kind === "ext") { cls += " ch27"; sub = n.hs; }
      const g = S("g", { class: cls, tabindex: 0, role: "button", "aria-label": n.label + (sub ? ": " + sub : "") }, svg);
      if (multi) g.setAttribute("data-n", n.id);
      if (n.item) g.setAttribute("data-item", n.item);
      if (n.stage) g.setAttribute("data-stage", n.stage);
      if (n.data) for (const k in n.data) g.setAttribute("data-" + k, n.data[k]);
      if (kind === "hs") g.setAttribute("data-hs", n.code);
      if (kind === "ext") g.setAttribute("data-hs", n.hs);
      S("rect", { x: x - W / 2, y: y - H / 2, width: W, height: H, rx: kind === "hs" ? 24 : 11, class: "bg" }, g);
      if (hatch) S("rect", { x: x - W / 2, y: y - H / 2, width: W, height: H, rx: 11, fill: `url(#${id}h)`, "pointer-events": "none" }, g);
      if (kind === "proc" && n.core) S("rect", { x: x - W / 2 - 4, y: y - H / 2 - 4, width: W + 8, height: H + 8, rx: 14, fill: "none", stroke: "var(--c-utama)", "stroke-opacity": .3, "stroke-width": 2 }, g);
      S("text", { x, y: sub ? y - 4 : y + 4, "text-anchor": "middle", class: "dg-label" }, g, n.label);
      if (sub) S("text", { x, y: y + 13, "text-anchor": "middle", class: "dg-sub" }, g, sub);
    });
    // arahkan kursor atau fokus ke kotak: seluruh jalur hulu (asal) dan hilir (hasil) menyala,
    // garisnya bergerak searah alur, dan garis lain dipudarkan
    if (multi) {
      const paths = $$(".dg-edge.multi", svg), nodes = $$(".dg-node[data-n]", svg);
      const outE = {}, inE = {};
      paths.forEach((p) => { (outE[p.dataset.a] = outE[p.dataset.a] || []).push(p); (inE[p.dataset.b] = inE[p.dataset.b] || []).push(p); });
      const walk = (start, adj, to, cls, seen) => {
        const q = [start];
        while (q.length) {
          const v = q.shift();
          (adj[v] || []).forEach((p) => { p.classList.add("on", cls); if (v === start) p.classList.add("near"); const w = p.dataset[to]; if (!seen.has(w)) { seen.add(w); q.push(w); } });
        }
      };
      let cur = null;
      const lit = (nid) => {
        if (nid === cur) return;
        cur = nid;
        svg.classList.toggle("hl", !!nid);
        paths.forEach((p) => p.classList.remove("on", "up", "down", "near"));
        nodes.forEach((g) => g.classList.remove("on", "cur", "up", "down"));
        if (!nid) return;
        const up = new Set([nid]), down = new Set([nid]);
        walk(nid, inE, "a", "up", up);
        walk(nid, outE, "b", "down", down);
        nodes.forEach((g) => {
          const n = g.dataset.n;
          if (n === nid) g.classList.add("on", "cur");
          else if (up.has(n)) g.classList.add("on", "up");
          else if (down.has(n)) g.classList.add("on", "down");
        });
      };
      const over = (e) => { const g = e.target.closest && e.target.closest(".dg-node[data-n]"); lit(g ? g.dataset.n : null); };
      svg.addEventListener("mouseover", over);
      svg.addEventListener("focusin", over);
      svg.addEventListener("mouseleave", () => lit(null));
    }
  }
  function diagKeys(host) {
    host.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.closest(".dg-node")) { e.preventDefault(); e.target.closest(".dg-node").dispatchEvent(new MouseEvent("click", { bubbles: true })); }
    });
  }

  let pfdMode = "cat";
  function drawPfd() {
    renderDiagram($("#pfd"), D.pfd, pfdMode);
    const lg = $("#pfdLegend");
    if (pfdMode === "cat") {
      lg.innerHTML = Object.entries(D.categories).map(([k, v]) => `<span class="${k}"><i class="swatch" style="background:var(--c)"></i>${v.label}</span>`).join("");
    } else {
      const used = new Set(D.pfd.nodes.filter((n) => n.item).map((n) => chapterOfItem(n.item)));
      used.add("27");
      lg.innerHTML = Object.keys(D.chapters).filter((k) => used.has(k)).map((k) => `<span class="ch${k}"><i class="swatch" style="background:var(--c)"></i>Bab ${k} · ${esc(D.chapters[k].short)}</span>`).join("") +
        `<span class="chuji"><i class="swatch" style="background:repeating-linear-gradient(45deg,var(--huji) 0 2px,transparent 2px 5px);border:1px solid var(--huji)"></i>Bergantung uji lab</span>`;
    }
  }
  $$(".seg-btn").forEach((b) => b.addEventListener("click", () => {
    pfdMode = b.dataset.color;
    $$(".seg-btn").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    drawPfd();
  }));
  drawPfd(); diagKeys($("#pfd"));
  renderDiagram($("#fmd"), D.fmd, "cat"); diagKeys($("#fmd"));

  // proses → kartu tahap
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-stage]");
    if (!s || e.target.closest("[data-item]")) return;
    const card = document.getElementById(s.dataset.stage);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
  });

  /* =========================================================
     3. ANATOMI KODE
     ========================================================= */
  function anatomyHTML(code, opts = {}) {
    const lv = levelOf(code), d = digits(code);
    const parts = [d.slice(0, 2), d.slice(2, 4), d.slice(4, 6), d.slice(6, 8)];
    const big = `<div class="anat-code" aria-label="Kode ${esc(code)}">
      <span class="lv1">${parts[0]}</span><span class="lv2 ${lv < 2 ? "dim" : ""}">${parts[1] || "··"}</span><span class="dot">.</span><span class="lv3 ${lv < 3 ? "dim" : ""}">${parts[2] || "··"}</span><span class="dot">.</span><span class="lv4 ${lv < 4 ? "dim" : ""}">${parts[3] || "··"}</span>
    </div>`;
    const boxes = [1, 2, 3, 4].map((L) => {
      const k = L <= lv ? keyAt(code, L) : null;
      const e = k ? DICT[k] : null;
      const cls = `anat-lv lv${L} ${L === lv ? "sel" : ""} ${L > lv ? "off" : ""}`;
      const desc = e ? e.desc : L > lv ? "(lebih rinci: pilih kode turunannya)" : "(tingkat ini tidak dirinci di situs)";
      const inner = `<span class="lv">${LV[L].name} <span class="muted">${LV[L].an}</span></span>
        <span class="cd">${k ? esc(k) : "–"}</span><span class="ds">${esc(desc)}</span><span class="an">${LV[L].scope}</span>`;
      return e && opts.clickable && k !== code ? `<button type="button" class="${cls}" data-hs="${esc(k)}" style="text-align:left;font:inherit;color:inherit;cursor:pointer">${inner}</button>` : `<div class="${cls}">${inner}</div>`;
    }).join("");
    return big + `<div class="anat-levels">${boxes}</div>`;
  }
  const anatSel = $("#anatSel");
  anatSel.innerHTML = KEYS.filter((k) => levelOf(k) === 4 && !k.includes("x")).map((k) => `<option value="${k}">${k}: ${esc(DICT[k].desc.slice(0, 60))}</option>`).join("");
  anatSel.value = "3826.00.21";
  const drawAnat = () => { $("#anatomy").innerHTML = anatomyHTML(anatSel.value, { clickable: true }) + `<p class="small muted" style="margin:12px 0 0">Seperti alamat: makin panjang kodenya, makin spesifik barangnya. 6 digit pertama sama di seluruh dunia; digit 7–8 adalah tambahan ASEAN/Indonesia. Ketuk kotak tingkat untuk membukanya di Kamus HS.</p>`; };
  anatSel.addEventListener("change", drawAnat);
  drawAnat();

  /* =========================================================
     4. POHON KEPUTUSAN
     ========================================================= */
  const T = D.dtree;
  const dtEx = (ex) => ex && ex.length ? `<details class="dt-ex"><summary>Catatan & pengecualian (${ex.length})</summary><ul>${ex.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : "";
  if ($("#dtSimple") && T.simplified) $("#dtSimple").innerHTML = T.simplified.map(([k, v]) => `<li><b>${esc(k)}.</b> ${esc(v)}</li>`).join("");
  $("#dtree").innerHTML = T.questions.map((q, i) => `
    <div class="dt-row" data-q="${q.id}">
      <div class="dt-q"><span class="dt-num"><b>${i + 1}</b></span>${esc(q.q)}<small>${esc(q.hint)}</small>${dtEx(q.ex)}</div>
      <span class="dt-yes-arrow">Ya →</span>
      <button type="button" class="dt-leaf" data-hs="${q.yes.code}">${esc(q.yes.label)}<small>buka di Kamus HS</small></button>
    </div>
    <div class="dt-no" data-no="${q.id}">Tidak ↓</div>`).join("") + `
    <div class="dt-final" data-q="${T.final.id}">
      <div class="dt-q"><span class="dt-num"><b>${T.questions.length + 1}</b></span>${esc(T.final.q)}<small>${esc(T.final.hint)}</small>${dtEx(T.final.ex)}</div>
      <div class="dt-leaves">${T.final.leaves.map((l) => `<button type="button" class="dt-leaf" data-leaf="${l.key}" data-hs="${l.code}">${esc(l.label)}<small>${esc(l.sub)}</small></button>`).join("")}</div>
    </div>
    <div id="dtResult" class="small" style="margin-top:12px"></div>`;
  const dtSel = $("#dtProduct");
  dtSel.innerHTML = `<option value="">Pilih produk…</option>` + Object.keys(T.paths).map((id) => `<option value="${id}">${esc(D.items[id].name)}</option>`).join("");
  dtSel.addEventListener("change", () => {
    const tree = $("#dtree");
    $$(".on-no,.on-yes,.hit,.on", tree).forEach((n) => n.classList.remove("on-no", "on-yes", "hit", "on"));
    const id = dtSel.value;
    tree.classList.toggle("has-path", !!id);
    if (!id) { $("#dtResult").innerHTML = ""; return; }
    const [qid, leaf] = T.paths[id].split(":");
    const order = [...T.questions.map((q) => q.id), T.final.id];
    for (const q of order) {
      const row = tree.querySelector(`[data-q="${q}"]`);
      if (q === qid) {
        row.classList.add("on-yes");
        const lf = leaf ? row.querySelector(`[data-leaf="${leaf}"]`) : row.querySelector(".dt-leaf");
        if (lf) lf.classList.add("hit");
        break;
      }
      row.classList.add("on-no");
      const no = tree.querySelector(`[data-no="${q}"]`); if (no) no.classList.add("on");
    }
    const it = D.items[id];
    $("#dtResult").innerHTML = `<b>${esc(it.name)}</b> → kode analisis: <span class="code-pill">${esc(it.hs)}</span> ${it.conf === "uji" ? "<span class='muted'>(jalur di atas = komposisi khasnya; pastikan dengan uji lab)</span>" : ""} <button type="button" class="btn small" data-item="${id}">Detail produk</button>`;
  });

  /* =========================================================
     5. KAMUS HS (kode → produk)
     ========================================================= */
  let kSel = "38.26", kBab = "semua";
  const BABS = KEYS.filter((k) => levelOf(k) === 1);
  $("#babChips").innerHTML = `<button type="button" class="fchip" aria-pressed="true" data-bab="semua">Semua Bab</button>` +
    BABS.map((b) => `<button type="button" class="fchip ch${b}" aria-pressed="false" data-bab="${b}"><i></i>Bab ${b}</button>`).join("");
  $("#babChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-bab]"); if (!b) return;
    kBab = b.dataset.bab;
    $$(".fchip", $("#babChips")).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    drawTree();
  });
  $("#kq").addEventListener("input", drawTree);

  function matches(k, q) {
    if (!q) return true;
    const e = DICT[k];
    const prods = [...(e.p || []), ...(e.c || [])].map((i) => D.items[i] ? D.items[i].name + " " + (D.items[i].alias || "") : "").join(" ");
    return (k + " " + digits(k) + " " + e.desc + " " + (e.note || "") + " " + (e.ex || []).join(" ") + " " + prods).toLowerCase().includes(q);
  }
  function drawTree() {
    const q = $("#kq").value.trim().toLowerCase();
    const show = new Set();
    KEYS.forEach((k) => { if (matches(k, q)) { show.add(k); ancestors(k).forEach((a) => show.add(a)); } });
    const html = BABS.filter((b) => (kBab === "semua" || kBab === b) && show.has(b)).map((b) => {
      const rows = [b, ...descendants(b)].filter((k) => show.has(k)).map((k) => {
        const n = productsOf(k, true);
        const cnt = n.p.length + n.c.length;
        return `<button type="button" class="kt-node kt-l${levelOf(k)} ${k === kSel ? "sel" : ""}" data-k="${k}">
          <span class="kc">${levelOf(k) === 1 ? "Bab " + k : k}</span><span class="kd">${esc(DICT[k].desc)}</span><span class="kn ${cnt ? "" : "zero"}" title="${cnt} produk sawit di situs ini masuk kode ini (termasuk rinciannya). Pilih untuk melihat daftarnya." aria-label="${cnt} produk">${cnt}</span></button>`;
      }).join("");
      return `<div class="kt-bab ch${b}">${rows}</div>`;
    }).join("");
    $("#ktree").innerHTML = html || `<p class="muted small" style="padding:10px">Tidak ada kode yang cocok.</p>`;
  }
  $("#ktree").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) selectK(b.dataset.k, false, true); });

  function drawCard() {
    const k = kSel, e = DICT[k], lv = levelOf(k), bab = keyAt(k, 1);
    const anc = ancestors(k);
    const own = productsOf(k, false), all = productsOf(k, true);
    const kids = children[k] || [];
    const prodBlock = (lab, ids, cond) => ids.length ? `<div class="kc-sec"><h4>${lab}</h4><div class="chips-row">${ids.map((i) => itemChip(i, cond)).join("")}</div></div>` : "";
    const useAll = lv < 4 && kids.length;
    const P = useAll ? all : own;
    $("#kcard").innerHTML = `
      <div class="kc-head ch${bab}">
        <span class="sec">${esc(D.chapters[bab].sec)}</span>
        <span class="big">${lv === 1 ? "Bab " + k : esc(k)}</span>
        <span class="lvl">${LV[lv].name} · ${LV[lv].scope}</span>
      </div>
      <div class="kc-body">
        <div class="kc-path">${[...anc, k].map((a) => `<button type="button" data-k2="${a}" class="${a === k ? "cur" : ""}">${levelOf(a) === 1 ? "Bab " + a : a}</button>`).join("<span class='muted'>›</span>")}</div>
        <div class="kc-desc">${esc(e.desc)}</div>
        ${e.note ? `<div class="kc-note">${esc(e.note)}</div>` : ""}
        ${prodBlock((useAll ? "Produk sawit di kode ini & rinciannya" : "Produk sawit yang masuk kode ini") + ` (${P.p.length})`, P.p, false)}
        ${prodBlock(`Bisa masuk sini, tergantung komposisi atau kemurnian (${P.c.length})`, P.c, true)}
        ${!P.p.length && !P.c.length ? `<p class="small muted">Belum ada produk di situs ini yang masuk kode ini. Kode ini ditampilkan sebagai pembanding dan pelengkap hierarki.</p>` : ""}
        ${lv >= 2 ? `<div class="kc-sec"><h4>Anatomi kode</h4>${anatomyHTML(k, { clickable: true })}</div>` : ""}
        ${kids.length ? `<div class="kc-sec"><h4>Rincian di bawahnya</h4><div class="kc-children">${kids.map((c) => { const n = productsOf(c, true); return `<button type="button" class="kc-child" data-k2="${c}"><b>${c}</b><span>${esc(DICT[c].desc)}</span><span class="muted">${n.p.length + n.c.length} produk</span></button>`; }).join("")}</div></div>` : ""}
        ${e.ex && e.ex.length ? `<div class="kc-sec"><h4>Contoh barang lain di kode ini (di luar situs)</h4><ul class="kc-ex">${e.ex.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
        <p class="small muted" style="margin:0">Uraian adalah parafrase ringkas. Teks resmi: BTKI 2022 (PMK 26/2022) / portal INSW.</p>
      </div>`;
  }
  $("#kcard").addEventListener("click", (e) => {
    const b = e.target.closest("[data-k2]"); if (b) selectK(b.dataset.k2, false);
  });
  function selectK(k, scroll, fromTree) {
    if (!DICT[k]) return;
    kSel = k;
    const bab = keyAt(k, 1);
    if (kBab !== "semua" && kBab !== bab) { kBab = "semua"; $$(".fchip", $("#babChips")).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.bab === "semua"))); }
    if ($("#kq").value && !matches(k, $("#kq").value.trim().toLowerCase())) $("#kq").value = "";
    drawTree(); drawCard();
    const node = $(`#ktree [data-k="${CSS.escape(k)}"]`);
    if (node) { const t = $("#ktree"); t.scrollTop = node.offsetTop - t.offsetTop - 60; }
    const narrow = matchMedia("(max-width: 959px)").matches;
    if (narrow && (scroll || fromTree)) $("#kcard").scrollIntoView({ behavior: "smooth", block: "start" });
    else if (scroll) $("#kamus").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  window.FAME_HS = { renderDiagram, diagKeys, chapterOfItem, shortHs, itemChip };
  window.openHS = (code, scroll) => {
    let k = code;
    while (k && !DICT[k]) k = parentOf(k) || null;
    selectK(k || code, scroll !== false);
  };
  drawTree(); drawCard();
})();
