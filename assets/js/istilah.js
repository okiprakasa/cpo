/* =========================================================
   Istilah melayang (popover) bertingkat
   - Semua istilah glosarium, nama produk, nama proses, dan kode HS
     di dalam teks otomatis bisa diarahkan kursor / diketuk.
   - Di dalam penjelasan, istilah lain bisa dibuka lagi (bertingkat).
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA;
  const UI = window.FAME_UI || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const CONF = { tinggi: "Keyakinan tinggi", sedang: "Keyakinan sedang", uji: "Bergantung uji lab" };

  /* ---------------- 1. kamus istilah ---------------- */
  const E = new Map();          // key → entri
  const byExact = new Map();    // teks persis (peka huruf besar) → key
  const byLower = new Map();    // teks huruf kecil → key
  const keyOfItem = {}, keyOfProc = {}, keyOfGlos = {};
  const STOP = new Set(["minyak", "lemak", "asam", "air", "uap", "kimia", "fisik", "residu", "limbah", "produk", "bahan", "proses", "lainnya", "abu", "garam", "gula", "padat", "cair", "kasar", "murni", "kode", "pos", "bab", "contoh", "pangan"]);
  const upperCount = (s) => (s.match(/\p{Lu}/gu) || []).length;
  const isAcr = (s) => upperCount(s) >= 2 && s.length <= 12;
  const caseSensitive = (s) => isAcr(s) || s.length <= 3;

  function variants(raw, { parens = "smart", split = true } = {}) {
    const out = new Set();
    const s = String(raw || "").replace(/\s+/g, " ").trim();
    if (!s) return [];
    const paren = [...s.matchAll(/\(([^)]*)\)/g)].map((m) => m[1]);
    const base = s.replace(/\s*\([^)]*\)/g, "").trim();
    out.add(base);
    if (split) base.split(/\s*(?:\s&\s|,\s|\s\/\s|\s·\s|\sdan\s|\svs\.?\s)\s*/).forEach((p) => out.add(p.trim()));
    if (parens !== "none") paren.forEach((p) => p.split(/\s*[\/·,]\s*/).forEach((q) => {
      q = q.trim();
      // parens "acr": hanya singkatan di dalam kurung yang diambil
      if (isAcr(q) || (parens !== "acr" && !/\s/.test(q) && q.length >= 4 && !/['’]/.test(q))) out.add(q);
    }));
    return [...out].filter((v) => v.length >= 2 && !/^[\d.,\s%–-]+$/.test(v) && !STOP.has(v.toLowerCase()) && (v.length >= 3 || isAcr(v) || /^[A-Z]{2}$/.test(v)));
  }
  function aliasParts(a) {
    return String(a || "").split(/\s*[·\/,]\s*/).map((x) => x.trim()).filter((x) => x.length >= 3 && !STOP.has(x.toLowerCase()) && !/^(dulu|juga|alias)\b/i.test(x));
  }
  function claim(text, key) {
    if (caseSensitive(text)) { if (!byExact.has(text)) byExact.set(text, key); }
    else { const l = text.toLowerCase(); if (!byLower.has(l)) byLower.set(l, key); }
  }
  function owner(text) { return caseSensitive(text) ? byExact.get(text) : byLower.get(text.toLowerCase()); }

  // a) glosarium (prioritas tertinggi)
  (D.glos || []).forEach((g) => {
    const key = "g:" + g.t;
    E.set(key, { key, title: g.t, alias: g.a || "", glos: g, tv: new Set(variants(g.t).map((x) => x.toLowerCase())) });
    keyOfGlos[g.t.toLowerCase()] = key;
    variants(g.t).concat(aliasParts(g.a), (g.v || []).filter((x) => x && x.length >= 2)).forEach((v) => claim(v, key));
  });
  // b) produk: digabung dengan istilah glosarium yang namanya sama
  Object.entries(D.items).forEach(([id, it]) => {
    const short = it.short ? variants(it.short, { split: false }) : [];
    const main = short.length ? short.concat(variants(it.name, { parens: "none", split: false })) : variants(it.name, { parens: "acr", split: false });
    const vs = variants(it.name).concat(short, aliasParts(it.alias));
    let key = null;
    // digabung ke istilah glosarium hanya bila NAMA produknya sama, bukan karena nama lain/aliasnya
    // atau kata di dalam kurung (mis. "Biochar (Arang Hayati Tandan Kosong/Serat)" bukan istilah "serat")
    for (const v of main) { const k = owner(v); if (k && k.startsWith("g:") && !E.get(k).item && E.get(k).tv.has(v.toLowerCase())) { key = k; break; } }
    if (key) E.get(key).item = id;
    else { key = "i:" + id; E.set(key, { key, title: it.name, alias: it.alias || "", item: id }); }
    keyOfItem[id] = key;
    vs.forEach((v) => claim(v, key));
  });
  // c) proses
  Object.entries(D.processes || {}).forEach(([id, p]) => {
    const vs = variants(p.name, { parens: "none" }).filter((v) => v.length >= 6 || isAcr(v));
    let key = null;
    for (const v of vs) { const k = owner(v); if (k && k.startsWith("g:") && !E.get(k).proc) { key = k; break; } }
    if (key) E.get(key).proc = id;
    else { key = "p:" + id; E.set(key, { key, title: p.name, alias: "", proc: id }); }
    keyOfProc[id] = key;
    vs.forEach((v) => claim(v, key));
  });

  // d) satu regex besar (terpanjang dulu)
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pats = [...byExact.keys(), ...byLower.keys()].sort((a, b) => b.length - a.length);
  const CODE = "\\d{4}\\.\\d{2}(?:\\.\\d{2})?|(?:pos |Pos )?\\d{2}\\.\\d{2}";
  const RX = new RegExp(`(?<![\\p{L}\\p{N}_.])(${CODE}|${pats.map(reEsc).join("|")})(?![\\p{L}\\p{N}_]|\\.\\d)`, "giu");

  function hsKey(code) {
    const c = code.replace(/^pos /i, "");
    if (!D.hsDict || !D.hsDict[c]) return null;
    const key = "h:" + c;
    if (!E.has(key)) E.set(key, { key, title: c, alias: "Kode HS", hs: c });
    return key;
  }
  function resolve(m) {
    if (/^(pos )?\d{2}/i.test(m)) return hsKey(m);
    if (byExact.has(m)) return byExact.get(m);
    const l = m.toLowerCase();
    if (byLower.has(l)) return byLower.get(l);
    return null;
  }

  /* ---------------- 2. menandai teks ---------------- */
  const SKIP = "a,button,input,select,textarea,option,label,code,kbd,script,style,svg,summary,h1,h2,h3,h4,h5,h6,.term,.no-term,.eyebrow,.tip-head,.tip-actions,.sr-item,.chip,.fchip,[data-item],[data-proc],[data-hs],[data-k],[data-clu],[data-clu-t],[data-focus],[data-fk],[data-stage],[role=tab],.mol-stage,.diagram,.mm-wrap";
  const BLOCK = "p,li,td,th,dd,dt,figcaption,blockquote,.tip-body,div";
  const done = new WeakSet();
  const seenIn = new WeakMap();
  let busy = false;

  function annotate(root, exclude) {
    if (!root) return;
    busy = true;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (done.has(n) || !n.nodeValue || n.nodeValue.trim().length < 2) return NodeFilter.FILTER_REJECT;
        const p = n.parentElement;
        if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    for (let n = tw.nextNode(); n; n = tw.nextNode()) nodes.push(n);
    const exKey = exclude || (root.closest && root.closest("[data-exclude]") ? root.closest("[data-exclude]").dataset.exclude : null);
    nodes.forEach((n) => {
      done.add(n);
      const txt = n.nodeValue;
      const block = n.parentElement.closest(BLOCK) || root;
      let seen = seenIn.get(block);
      if (!seen) { seen = new Set(); seenIn.set(block, seen); }
      // kata yang sangat sering (minyak, lemak): cukup ditandai sekali per halaman / kartu
      const scope = n.parentElement.closest(".page, .tip-body, #detailBody") || root;
      let seenS = seenIn.get(scope);
      if (!seenS) { seenS = new Set(); seenIn.set(scope, seenS); }
      RX.lastIndex = 0;
      let m, last = 0, frag = null;
      while ((m = RX.exec(txt))) {
        const key = resolve(m[1]);
        if (!key || key === exKey || seen.has(key)) continue;
        const once = E.get(key) && E.get(key).glos && E.get(key).glos.once;
        if (once && seenS.has(key)) continue;
        seen.add(key);
        if (once) seenS.add(key);
        frag = frag || document.createDocumentFragment();
        if (m.index > last) { const t = document.createTextNode(txt.slice(last, m.index)); done.add(t); frag.appendChild(t); }
        const sp = document.createElement("span");
        sp.className = "term" + (key.startsWith("h:") ? " term-hs" : "");
        sp.tabIndex = 0;
        sp.setAttribute("role", "button");
        sp.dataset.term = key;
        sp.textContent = m[1];
        done.add(sp.firstChild);
        frag.appendChild(sp);
        last = m.index + m[1].length;
      }
      if (frag) {
        if (last < txt.length) { const t = document.createTextNode(txt.slice(last)); done.add(t); frag.appendChild(t); }
        n.parentNode.replaceChild(frag, n);
      }
    });
    busy = false;
  }

  // jalankan pada bab yang tampil & dialog, dan setiap kali isinya berubah
  let pending = null;
  function schedule() {
    if (pending) return;
    pending = setTimeout(() => {
      pending = null;
      const pg = $(".page:not([hidden])");
      annotate(pg);
      if ($("#detail").open) annotate($("#detailBody"));
      obs.takeRecords();
    }, 60);
  }
  const obs = new MutationObserver(() => { if (!busy) schedule(); });
  obs.observe($("#main"), { childList: true, subtree: true });
  obs.observe($("#detailBody"), { childList: true, subtree: true });
  document.addEventListener("pagechange", () => { closeAll(); schedule(); });

  /* ---------------- 3. kartu melayang ---------------- */
  const layer = $("#tipLayer");
  const stack = []; // {el, key, anchor, pinned, timer}
  const narrow = () => matchMedia("(max-width: 640px), (pointer: coarse)").matches;

  function chipFor(r) {
    if (D.items[r]) return `<button type="button" class="chip ${D.items[r].cat}" data-item="${r}">${esc(D.items[r].short || D.items[r].name)}</button>`;
    if (D.processes && D.processes[r]) return `<button type="button" class="chip proc-chip" data-proc="${r}">⚙ ${esc(D.processes[r].name)}</button>`;
    return "";
  }
  function kindLabel(e) {
    const k = [];
    if (e.glos) k.push(e.item || e.proc ? "Istilah" : "Istilah · " + (D.glosCat[e.glos.c] || ""));
    if (e.item) k.push(e.glos ? "Produk" : "Produk · " + ((D.categories[D.items[e.item].cat] || {}).label || "").toLowerCase());
    if (e.proc) k.push("Proses");
    if (e.hs) k.push("Kode HS");
    return k.join(" · ");
  }
  function cardHTML(e, level) {
    let body = "", acts = [];
    if (e.glos) {
      body += `<p>${esc(e.glos.d)}</p>`;
      if (e.glos.x) body += `<p class="tip-x"><b>Angka/contoh:</b> ${esc(e.glos.x)}</p>`;
    }
    if (e.item) {
      const it = D.items[e.item];
      if (!e.glos) body += `<p>${esc(it.what)}</p>`;
      if (it.analogy && !e.glos) body += `<p class="tip-an"><span>Analogi</span> ${esc(it.analogy)}</p>`;
      if (it.hs) body += `<div class="tip-hs"><span class="tip-hs-l">Kode HS (analisis)</span><span class="code-pill">${esc(it.hs)}</span><span class="tip-conf"><i class="dot ${it.conf}"></i>${CONF[it.conf] || ""}</span></div>`;
      acts.push(`<button type="button" class="btn small primary" data-item="${e.item}">Detail produk</button>`, `<button type="button" class="btn small" data-focus="${e.item}">Fokus produk</button>`);
    }
    if (e.proc) {
      const p = D.processes[e.proc];
      if (!e.glos) body += `<p>${esc(p.what)}</p>`;
      if (p.an) body += `<p class="tip-an"><span>Analogi</span> ${esc(p.an)}</p>`;
      if (!e.glos && p.steps && p.steps.length) body += `<p class="tip-steps"><b>Langkah:</b> ${p.steps.map(esc).join(" → ")}</p>`;
      acts.push(`<button type="button" class="btn small" data-proc="${e.proc}">Cara kerja proses</button>`);
    }
    if (e.hs) {
      const v = D.hsDict[e.hs];
      const path = []; let k = e.hs;
      while (k) { path.unshift(k); k = parentCode(k); }
      body += `<p class="tip-path">${path.map((c) => `<span class="code-pill">${esc(c)}</span>`).join(" › ")}</p><p>${esc(v.desc || "")}</p>`;
      if (v.note) body += `<p class="tip-x">${esc(v.note)}</p>`;
      const dig = e.hs.replace(/\./g, "");
      const all = new Set();
      Object.entries(D.hsDict).forEach(([k, x]) => { if (k.replace(/\./g, "").startsWith(dig)) [...(x.p || []), ...(x.c || [])].forEach((id) => all.add(id)); });
      const prods = [...all].filter((id) => D.items[id]);
      if (prods.length) body += `<div class="tip-rel"><span class="tip-rel-l">Produk sawit di kode ini${prods.length > 10 ? ` (10 dari ${prods.length})` : ""}</span><div class="chips-row">${prods.slice(0, 10).map(chipFor).join("")}</div></div>`;
      acts.push(`<button type="button" class="btn small primary" data-hs="${esc(e.hs)}">Buka di Kamus HS</button>`);
    }
    if (e.glos && (e.glos.r || []).length) {
      const rel = e.glos.r.filter((r) => r !== e.item && r !== e.proc).map(chipFor).filter(Boolean);
      if (rel.length) body += `<div class="tip-rel"><span class="tip-rel-l">Terkait</span><div class="chips-row">${rel.join("")}</div></div>`;
    }
    return `<div class="tip-head">
        ${level > 0 ? `<button type="button" class="tip-back" aria-label="Kembali ke istilah sebelumnya">←</button>` : ""}
        <div class="tip-titles"><span class="tip-kind">${esc(kindLabel(e))}</span><b class="tip-title">${esc(e.title)}</b>${e.alias && e.alias !== "Kode HS" ? `<span class="tip-alias">${esc(e.alias)}</span>` : ""}</div>
        <button type="button" class="tip-x-btn" aria-label="Tutup">✕</button>
      </div>
      <div class="tip-body" data-exclude="${esc(e.key)}">${body}</div>
      ${acts.length ? `<div class="tip-actions">${acts.join("")}</div>` : ""}`;
  }
  function parentCode(k) {
    if (/^\d{4}\.\d{2}\.\d{2}$/.test(k)) return D.hsDict[k.slice(0, 7)] ? k.slice(0, 7) : D.hsDict[k.slice(0, 2) + "." + k.slice(2, 4)] ? k.slice(0, 2) + "." + k.slice(2, 4) : null;
    if (/^\d{4}\.\d{2}$/.test(k)) { const p = k.slice(0, 2) + "." + k.slice(2, 4); return D.hsDict[p] ? p : (D.hsDict[k.slice(0, 2)] ? k.slice(0, 2) : null); }
    if (/^\d{2}\.\d{2}$/.test(k)) return D.hsDict[k.slice(0, 2)] ? k.slice(0, 2) : null;
    return null;
  }

  function hostEl() { return document.querySelector("dialog[open]") || document.body; }
  function place(t) {
    const el = t.el;
    if (narrow()) { el.style.left = el.style.top = ""; return; }
    const a = t.anchor && t.anchor.isConnected ? t.anchor.getBoundingClientRect() : null;
    const w = el.offsetWidth, h = el.offsetHeight, vw = innerWidth, vh = innerHeight;
    let x, y;
    if (a) {
      x = Math.min(Math.max(8, a.left - 16), vw - w - 8);
      y = a.bottom + 8;
      if (y + h > vh - 8 && a.top - h - 8 > 8) y = a.top - h - 8;
      if (y + h > vh - 8) y = Math.max(8, vh - h - 8);
    } else { x = (vw - w) / 2; y = Math.max(8, (vh - h) / 3); }
    el.style.left = x + "px"; el.style.top = y + "px";
  }
  function open(key, anchor, level, pinned) {
    const e = E.get(key); if (!e) return;
    // tutup kartu yang lebih dalam dari level ini
    closeFrom(level);
    const host = hostEl();
    if (layer.parentNode !== host) host.appendChild(layer);
    const el = document.createElement("div");
    el.className = "tip" + (pinned ? " pinned" : "");
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", e.title);
    el.dataset.level = level;
    el.innerHTML = cardHTML(e, level);
    el.style.zIndex = 1000 + level;
    layer.appendChild(el);
    const t = { el, key, anchor, pinned: !!pinned, timer: null };
    stack[level] = t;
    stack.length = level + 1;
    annotate(el.querySelector(".tip-body"), key);
    place(t);
    if (anchor && anchor.classList) anchor.classList.add("term-open");
    el.addEventListener("mouseenter", () => { for (let i = 0; i <= level; i++) if (stack[i]) clearTimeout(stack[i].timer); });
    el.addEventListener("mouseleave", (ev) => { if (!t.pinned && !(ev.relatedTarget && ev.relatedTarget.closest && ev.relatedTarget.closest(".tip"))) laterClose(level); });
    layer.classList.toggle("sheet", narrow());
    return t;
  }
  function closeFrom(level) {
    for (let i = stack.length - 1; i >= level; i--) {
      const t = stack[i]; if (!t) continue;
      clearTimeout(t.timer);
      if (t.anchor && t.anchor.classList) t.anchor.classList.remove("term-open");
      t.el.remove();
    }
    stack.length = Math.min(stack.length, level);
    // tanpa kartu tersisa, lapisan gelap (mode lembar bawah di ponsel) harus ikut hilang
    if (!stack.length) layer.classList.remove("sheet");
  }
  function closeAll() { closeFrom(0); }
  function laterClose(level) {
    const t = stack[level]; if (!t || t.pinned) return;
    clearTimeout(t.timer);
    t.timer = setTimeout(() => closeFrom(level), 280);
  }
  const levelOf = (node) => { const c = node.closest(".tip"); return c ? +c.dataset.level + 1 : 0; };

  // hover (mouse)
  let hoverTimer = null;
  document.addEventListener("mouseover", (ev) => {
    if (narrow()) return;
    const term = ev.target.closest && ev.target.closest(".term");
    if (!term) return;
    const lvl = levelOf(term);
    if (stack[lvl - 1]) clearTimeout(stack[lvl - 1].timer);
    const cur = stack[lvl];
    if (cur && cur.anchor === term) { clearTimeout(cur.timer); return; }
    if (cur && cur.pinned) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => open(term.dataset.term, term, lvl, false), 200);
  });
  document.addEventListener("mouseout", (ev) => {
    const term = ev.target.closest && ev.target.closest(".term");
    if (!term) return;
    clearTimeout(hoverTimer);
    const lvl = levelOf(term);
    const to = ev.relatedTarget;
    if (to && to.closest && to.closest(".tip")) return;
    if (stack[lvl] && stack[lvl].anchor === term) laterClose(lvl);
  });

  // klik / ketuk
  document.addEventListener("click", (ev) => {
    const term = ev.target.closest(".term");
    if (term) {
      ev.preventDefault(); ev.stopPropagation();
      clearTimeout(hoverTimer);
      const lvl = levelOf(term);
      const cur = stack[lvl];
      if (cur && cur.anchor === term) { cur.pinned = true; cur.el.classList.add("pinned"); clearTimeout(cur.timer); return; }
      open(term.dataset.term, term, lvl, true);
      for (let i = 0; i < lvl; i++) if (stack[i]) { stack[i].pinned = true; stack[i].el.classList.add("pinned"); }
      return;
    }
    const tip = ev.target.closest(".tip");
    if (tip) {
      const lvl = +tip.dataset.level;
      if (ev.target.closest(".tip-x-btn")) { closeFrom(lvl); return; }
      if (ev.target.closest(".tip-back")) { closeFrom(lvl); return; }
      // tombol aksi (detail, fokus, proses, kamus) → tutup semua kartu, biarkan handler lain bekerja
      if (ev.target.closest("[data-item],[data-proc],[data-hs],[data-focus],[data-clu]")) { closeAll(); return; }
      stack[lvl] && (stack[lvl].pinned = true, tip.classList.add("pinned"));
      return;
    }
    if (stack.length) closeAll();
  }, true);
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && stack.length) { ev.stopPropagation(); ev.preventDefault(); closeFrom(stack.length - 1); return; }
    if ((ev.key === "Enter" || ev.key === " ") && document.activeElement && document.activeElement.classList.contains("term")) {
      ev.preventDefault();
      const term = document.activeElement;
      open(term.dataset.term, term, levelOf(term), true);
      const b = stack[stack.length - 1]; if (b) { const f = b.el.querySelector(".term, button"); if (f) f.focus({ preventScroll: true }); }
    }
  }, true);
  const reposition = () => stack.forEach((t) => {
    if (!t) return;
    if (!t.pinned && t.anchor && t.anchor.isConnected) { const r = t.anchor.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return closeFrom(+t.el.dataset.level); }
    place(t);
  });
  addEventListener("scroll", () => requestAnimationFrame(reposition), { passive: true, capture: true });
  addEventListener("resize", () => requestAnimationFrame(reposition));
  $("#detail").addEventListener("close", closeAll);
  $("#detail").addEventListener("click", (ev) => { if (ev.target === $("#detail")) closeAll(); });

  /* ---------------- 4. API ---------------- */
  window.ISTILAH = {
    annotate, closeAll,
    lookup(text) { return owner(String(text)) || null; },
    openKey(key, anchor) { return open(key, anchor || null, 0, true); },
    openGlos(t, anchor) { const k = keyOfGlos[String(t).toLowerCase()]; if (k) open(k, anchor || null, 0, true); },
    openItem(id, anchor) { const k = keyOfItem[id]; if (k) open(k, anchor || null, 0, true); },
    openProc(id, anchor) { const k = keyOfProc[id]; if (k) open(k, anchor || null, 0, true); },
    openCode(code, anchor) { const k = hsKey(code); if (k) open(k, anchor || null, 0, true); },
    keyOfItem, keyOfProc, keyOfGlos, entries: E
  };
  schedule();
})();
