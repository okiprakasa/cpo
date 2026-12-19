/* =========================================================
   FOKUS PRODUK: satu produk, semua informasinya di satu tempat:
   asal-usul (bagan), proses per langkah (alasan & parameter),
   parameter mutu, kode HS (BTKI + Catatan Penjelasan/EN), pembanding,
   dan produk lanjutannya. Juga: glosarium lengkap & tambahan dialog.
   ========================================================= */
(function () {
  const D = window.FAME_DATA;
  const UI = window.FAME_UI;
  const G = window.FAME_HS;
  const T = window.FAME_TREE;
  const esc = UI.esc;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const name = (id) => (D.items[id] ? D.items[id].name : id);
  const chip = (id) => D.items[id] ? `<button type="button" class="chip ${D.items[id].cat}" data-item="${id}">${esc(D.items[id].short || D.items[id].name)}</button>` : "";
  const isProc = (n) => n[0] === "@";
  const pkey = (n) => n.slice(1).split("#")[0];

  /* ---------------- graf global dari semua bagan klaster ---------------- */
  const E = [];
  Object.entries(D.flows).forEach(([k, list]) => list.forEach(([a, b]) => E.push({ k, a, b })));

  function lineage(target) {
    const edges = new Set();
    const seen = new Set();
    const q = [{ n: target }];
    while (q.length) {
      const cur = q.shift();
      if (!isProc(cur.n)) {
        if (seen.has(cur.n)) continue;
        seen.add(cur.n);
        E.filter((e) => e.b === cur.n).forEach((e) => {
          edges.add(e.a + ">" + e.b);
          if (isProc(e.a)) q.push({ n: e.a, k: e.k, forItem: cur.n });
          else q.push({ n: e.a });
        });
      } else {
        const key = cur.n + "|" + cur.k + "|" + cur.forItem;
        if (seen.has(key)) continue;
        seen.add(key);
        const rec = D.recipe && D.recipe[cur.forItem];
        E.filter((e) => e.k === cur.k && e.b === cur.n)
          .filter((e) => isProc(e.a) || !rec || rec.includes(e.a))
          .forEach((e) => {
            edges.add(e.a + ">" + e.b);
            q.push(isProc(e.a) ? { n: e.a, k: e.k, forItem: cur.forItem } : { n: e.a });
          });
      }
    }
    return [...edges].map((s) => s.split(">"));
  }
  function downstream(target) {
    const out = new Map();
    E.filter((e) => e.a === target).forEach((e) => {
      if (!isProc(e.b)) { out.set(e.b, null); return; }
      E.filter((x) => x.k === e.k && x.a === e.b && !isProc(x.b)).forEach((x) => {
        const rec = D.recipe && D.recipe[x.b];
        if (!rec || rec.includes(target)) out.set(x.b, pkey(e.b));
      });
    });
    out.delete(target);
    return out;
  }

  /* ---------------- HS: pos, Kamus, EN ---------------- */
  const headingsOf = (it) => {
    const s = new Set();
    (it.hs + " " + (it.dk || []).join(" ") + " " + (it.dc || []).join(" ")).replace(/(\d{2})(\d{2})(?=[.\s]|$)/g, (m, a, b) => { s.add(a + "." + b); return m; });
    (it.hs.match(/\b\d{2}\.\d{2}\b/g) || []).forEach((h) => s.add(h));
    return [...s].filter((h) => D.en && D.en[h]);
  };
  const dictKeys = (id, it) => {
    const ks = new Set([...(it.dk || []), ...(it.dc || [])]);
    Object.entries(D.hsDict).forEach(([k, v]) => { if ((v.p || []).includes(id) || (v.c || []).includes(id)) ks.add(k); });
    return [...ks].filter((k) => D.hsDict[k] && k.length > 5);
  };
  function dtPath(id) {
    const p = D.dtree.paths[id];
    if (!p) return "";
    const [qid, leaf] = p.split(":");
    const Q = D.dtree.questions;
    const idx = Q.findIndex((x) => x.id === qid);
    const rows = [];
    const upto = idx >= 0 ? idx : Q.length;
    Q.slice(0, upto).forEach((x) => rows.push(`<li><span class="fk-q">${esc(x.q)}</span> <span class="fk-a no">Tidak</span></li>`));
    if (idx >= 0) rows.push(`<li><span class="fk-q">${esc(Q[idx].q)}</span> <span class="fk-a yes">Ya → ${esc(Q[idx].yes.label)}</span></li>`);
    else {
      const f = D.dtree.final, lf = f.leaves.find((l) => l.key === leaf);
      rows.push(`<li><span class="fk-q">${esc(f.q)}</span> <span class="fk-a yes">${esc(lf ? lf.label + " → " + lf.sub : leaf)}</span></li>`);
    }
    return `<ol class="fk-path">${rows.join("")}</ol>`;
  }
  function hsBlock(id, full) {
    const it = D.items[id];
    const heads = headingsOf(it);
    const en = (D.enItem && D.enItem[id] ? `<div class="en-box spec"><b>Analisis EN untuk produk ini</b><p>${esc(D.enItem[id])}</p></div>` : "") +
      heads.map((h) => `<div class="en-box"><b>Catatan Penjelasan (EN) · Pos ${esc(h)}</b><p>${esc(D.en[h])}</p></div>`).join("");
    if (!full) return en ? `<div class="d-section"><h4>Catatan Penjelasan (EN) & catatan Bab</h4>${en}</div>` : "";
    const keys = dictKeys(id, it);
    const why = (UI.WHY && UI.WHY[id]) || it.why || "";
    return `
      <div class="d-hs fk-code">
        <div class="top"><span class="code">${esc(it.hs)}</span><span class="conf"><i class="dot ${it.conf}"></i>Keyakinan: ${UI.CONF[it.conf]}</span></div>
        <div class="note">${esc(it.hsNote)}</div>
        <div class="basis"><b>Dasar (BTKI/KUMHS):</b> ${esc(it.basis)}</div>
      </div>
      ${window.HSKAJIAN ? window.HSKAJIAN(id, true) : ""}
      ${keys.length ? `<h5>Uraian pos tarif BTKI 2022 (parafrase)</h5><ul class="btki-list">${keys.map((k) => `<li><button type="button" class="hs-link" data-hs="${esc(k)}">${esc(k)}</button> ${esc(D.hsDict[k].desc)}${D.hsDict[k].note ? ` <span class="muted">(${esc(D.hsDict[k].note)})</span>` : ""}</li>`).join("")}</ul>` : ""}
      ${en ? `<h5>Catatan Penjelasan (EN) WCO & Catatan Bab</h5>${en}` : `<p class="small muted">Belum ada ringkasan EN khusus untuk pos ini, klasifikasi mengikuti teks pos & KUMHS di atas.</p>`}
      ${dtPath(id) ? `<h5>Jalur pohon keputusan (disederhanakan)</h5>${dtPath(id)}` : ""}
      <h5>Pembanding Permenperin 32/2024</h5>
      <div class="fk-perm"><span class="code-pill">${esc(it.perm || "–")}</span>${it.cmp && it.cmp !== "na" ? ` <span class="cmp ${it.cmp}">${UI.CMP[it.cmp]}</span>` : ""}${why ? `<p>${esc(why)}</p>` : ""}</div>
      <p class="small muted">Pos tarif 8 digit wajib dicocokkan dengan BTKI 2022 resmi; untuk kepastian, ajukan penetapan klasifikasi ke DJBC.</p>`;
  }
  function specBlock(id, title) {
    const s = D.specs && D.specs[id];
    if (!s) return "";
    return `${title ? `<h5>${title}</h5>` : ""}<div class="pt-wrap"><table class="param-table spec-table"><thead><tr><th scope="col">Parameter</th><th scope="col">Nilai</th><th scope="col">Sumber / catatan</th></tr></thead>
      <tbody>${s.map(([p, v, n]) => `<tr><th scope="row">${esc(p)}${window.PWHY ? window.PWHY(p, "S:" + id) : ""}</th><td data-l="Nilai"><b>${esc(v)}</b></td><td data-l="Catatan">${esc(n)}</td></tr>`).join("")}</tbody></table></div>`;
  }

  /* ---------------- tambahan di dialog detail produk ---------------- */
  window.FAME_EXTRA = (id) => {
    const sp = specBlock(id, "");
    return (sp ? `<div class="d-section"><h4>Parameter mutu khas</h4>${sp}</div>` : "") + hsBlock(id, false);
  };

  /* ---------------- UI Fokus ---------------- */
  const host = $("#fokus");
  if (host) {
    const sel = $("#fkSelect"), inp = $("#fkSearch"), dl = $("#fkList"), out = $("#fkOut");
    const ORDER = Object.keys(D.clusters);
    const byName = new Map();
    sel.innerHTML = `<option value="">Pilih produk…</option>` + ORDER.map((k) => {
      const ids = Object.keys(D.items).filter((id) => D.items[id].cluster === k).sort((a, b) => name(a).localeCompare(name(b), "id"));
      return `<optgroup label="${esc(D.clusters[k].icon + " " + D.clusters[k].name)}">${ids.map((id) => `<option value="${id}">${esc(name(id))}</option>`).join("")}</optgroup>`;
    }).join("");
    dl.innerHTML = Object.keys(D.items).map((id) => {
      const it = D.items[id];
      const label = it.name + (it.short && it.short !== it.name ? ` · ${it.short}` : "");
      byName.set(label.toLowerCase(), id); byName.set(it.name.toLowerCase(), id);
      if (it.short) byName.set(it.short.toLowerCase(), id);
      return `<option value="${esc(label)}"></option>`;
    }).join("");
    const QUICK = ["cpo", "olein", "pfad", "bfad", "hydrofat", "margarine", "cbs", "fame", "fatty-matter", "refined-glycerin", "sles", "saf", "vit-e", "activated-carbon"];
    $("#fkQuick").innerHTML = QUICK.filter((id) => D.items[id]).map((id) => `<button type="button" class="fchip" data-fk="${id}">${esc(D.items[id].short || D.items[id].name)}</button>`).join("");

    let mode = "cat", current = null;
    function render(id, keepHash) {
      const it = D.items[id];
      if (!it) return;
      current = id;
      sel.value = id;
      const clu = D.clusters[it.cluster];
      const cat = D.categories[it.cat];
      const edges = lineage(id);
      const ds = downstream(id);
      // susunan bagan
      let spec = null, order = [];
      if (edges.length) {
        spec = T.layout(edges, (n) => isProc(n)
          ? { kind: "proc", label: T.PSHORT[pkey(n)] || D.processes[pkey(n)].name, stage: "fk-" + pkey(n) }
          : { kind: "item", item: n, label: D.items[n].short || D.items[n].name }, { w: 184, gap: 226 });
        order = spec.nodes.slice().sort((a, b) => a.c - b.c || a.r - b.r);
      }
      // daftar proses berurutan (termasuk proses implisit pada panah produk → produk)
      const steps = new Map();
      const addStep = (k, ins, outs, col) => {
        if (!D.processes[k]) return;
        const s = steps.get(k) || { k, ins: new Set(), outs: new Set(), col };
        ins.forEach((x) => s.ins.add(x)); outs.forEach((x) => s.outs.add(x));
        s.col = Math.min(s.col, col);
        steps.set(k, s);
      };
      order.forEach((n) => {
        if (isProc(n.id)) {
          addStep(pkey(n.id), edges.filter(([, b]) => b === n.id).map(([a]) => a).filter((a) => !isProc(a)),
            edges.filter(([a]) => a === n.id).map(([, b]) => b).filter((b) => !isProc(b)), n.c);
        } else {
          edges.filter(([a, b]) => b === n.id && !isProc(a)).forEach(([a]) => { if (D.items[n.id].proc) addStep(D.items[n.id].proc, [a], [n.id], n.c - 0.5); });
        }
      });
      if (!steps.size && it.proc && D.processes[it.proc] && D.processes[it.proc].outs.includes(id)) addStep(it.proc, [], [id], 0);
      const stepList = [...steps.values()].sort((a, b) => a.col - b.col);

      out.innerHTML = `
        <article class="fk-hero ${it.cat}">
          <div class="fk-hero-main">
            <div class="cat-badge"><i></i>${esc(cat.label)}</div>
            <h3>${esc(it.name)}</h3>
            <div class="palias">${esc(it.alias || "")}</div>
            <div class="d-analogy">${esc(it.analogy || "")}</div>
            <p>${esc(it.what)}</p>
            ${it.use ? `<p><b>Dipakai untuk:</b> ${esc(it.use)}</p>` : ""}
            <div class="chips-row">${clu ? `<button type="button" class="chip antara" data-clu="${it.cluster}">${clu.icon} ${esc(clu.name)}</button>` : ""}<button type="button" class="chip" data-item="${id}">Ringkasan di dialog</button></div>
          </div>
          <div class="fk-hero-hs">
            <div class="fk-label">Kode HS (analisis situs)</div>
            <div class="fk-bigcode">${esc(it.hs)}</div>
            <div class="conf"><i class="dot ${it.conf}"></i>Keyakinan: ${UI.CONF[it.conf]}</div>
            <div class="fk-label" style="margin-top:10px">Permenperin 32/2024</div>
            <div class="mono small">${esc(it.perm || "–")}</div>
          </div>
        </article>
        <nav class="fk-toc" aria-label="Isi fokus">
          <a href="#fkBagan">① Asal-usul</a><a href="#fkProses">② Proses (${stepList.length})</a><a href="#fkParam">③ Parameter</a><a href="#fkHs">④ Kode HS &amp; alasan</a><a href="#fkHilir">⑤ Produk lanjutan</a>
        </nav>

        <h4 class="fk-h" id="fkBagan">① Dari mana asalnya?</h4>
        ${spec ? `<div class="diagram-tools"><div class="seg" id="fkSeg"><span class="small muted">Warnai menurut:</span>${[["cat", "Kategori produk"], ["bab", "Bab HS"]].map(([k, t]) => `<button type="button" class="seg-btn" data-fkmode="${k}" aria-pressed="${k === mode}">${t}</button>`).join("")}</div></div>
          <p class="small muted swipe-hint">Geser bagan ke samping →</p>
          <div class="diagram-wrap"><div class="diagram" id="fkDiagram"></div></div>
          <p class="small muted">Kotak bergaris tebal = produk yang difokuskan. Ketuk kotak <b>proses</b> untuk melompat ke penjelasannya di bawah; ketuk kotak <b>produk</b> untuk ringkasannya. Bila satu proses punya beberapa bahan masuk, artinya produk ini bisa dibuat dari salah satu jalur tersebut (atau campurannya).</p>`
          : `<p class="muted">Produk ini adalah bahan awal/bahan penolong, tidak dibuat dari produk sawit lain di situs ini.</p>`}

        <h4 class="fk-h" id="fkProses">② Bagaimana dibuat?: ${stepList.length} proses berurutan</h4>
        ${stepList.length ? `<div class="fk-steps">${stepList.map((s, i) => stepCard(s, i + 1, id)).join("")}</div>` : `<p class="muted">Tidak ada proses pembuatan di dalam pohon industri (bahan dari luar/bahan alam).</p>`}

        <h4 class="fk-h" id="fkParam">③ Parameter mutu produk</h4>
        ${specBlock(id, "") || `<p class="muted small">Spesifikasi khas belum dicantumkan untuk produk ini. Lihat tabel perubahan parameter pada proses di atas, kolom "Keluar" menunjukkan nilai khas hasil proses.</p>`}

        <h4 class="fk-h" id="fkHs">④ Kode HS &amp; kenapa kode itu</h4>
        ${hsBlock(id, true)}

        <h4 class="fk-h" id="fkHilir">⑤ Diolah lebih lanjut menjadi</h4>
        ${ds.size ? (() => {
          const grp = new Map();
          ds.forEach((p, x) => { const k = p || ""; if (!grp.has(k)) grp.set(k, []); grp.get(k).push(x); });
          return `<div class="fk-down-list">${[...grp.entries()].map(([p, xs]) => `<div class="fk-down"><div class="io-label">${p ? `lewat ${esc(D.processes[p].name)}` : "Langsung menjadi / dicampur ke"}</div><div class="chips-row">${xs.map((x) => `${chip(x)}<button type="button" class="linklike small" data-fk="${x}" aria-label="Fokus ke ${esc(name(x))}">fokus</button>`).join("")}</div></div>`).join("")}</div>`;
        })() : `<p class="muted small">Produk akhir: tidak diolah lagi menjadi produk lain di situs ini.</p>`}
      `;
      if (spec) {
        G.renderDiagram($("#fkDiagram"), spec, mode);
        G.diagKeys($("#fkDiagram"));
        $("#fkDiagram").style.minWidth = Math.max(640, Math.round(spec.width * 0.8)) + "px";
        const g = $(`#fkDiagram [data-item="${id}"]`);
        if (g) g.classList.add("dg-focus");
      }
      if (!keepHash && location.hash !== "#fokus/" + id && history.replaceState) history.replaceState(null, "", "#fokus/" + id);
    }
    function stepCard(s, n, target) {
      const p = D.processes[s.k];
      return `<article class="card proc-card fk-step" id="fk-${s.k}">
        <header class="proc-head"><div><p class="eyebrow">Langkah ${n} · Proses</p><h4>${esc(p.name)}</h4></div></header>
        <div class="proc-io">
          <div class="io-col"><div class="io-label">Masuk</div><div class="chips-row">${[...s.ins].map(chip).join("") || `<span class="small muted">–</span>`}</div></div>
          <div class="io-mid">${T.glyph(p.glyph)}</div>
          <div class="io-col"><div class="io-label">Keluar</div><div class="chips-row">${[...s.outs].map((x) => x === target ? chip(x).replace('class="chip', 'class="chip is-focus') : chip(x)).join("")}</div></div>
        </div>
        <div class="d-analogy">${esc(p.an)}</div>
        <p>${esc(p.what)}</p>
        ${p.eq ? `<div class="proc-eq">${esc(p.eq)}</div>` : ""}<div data-procrx="${s.k}"></div>
        <div class="proc-cols"><div><h5>Kondisi khas</h5><ul class="proc-cond">${p.cond.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
          <div><h5>Produk lain dari proses ini</h5><div class="chips-row">${p.outs.filter((x) => !s.outs.has(x)).slice(0, 10).map(chip).join("") || `<span class="small muted">–</span>`}</div></div></div>
        ${T.procDeep(s.k, true)}
        <p class="small muted proc-src">Angka kira-kira, berbeda antar pabrik. Rujukan: ${esc(p.src)}</p>
      </article>`;
    }
    function pick(id, scroll) {
      if (!D.items[id]) return;
      render(id);
      inp.value = "";
      if (scroll) host.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    sel.addEventListener("change", () => sel.value && pick(sel.value));
    const fromInput = () => { const id = byName.get(inp.value.trim().toLowerCase()); if (id) pick(id); };
    inp.addEventListener("change", fromInput);
    inp.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      const v = inp.value.trim().toLowerCase();
      if (!v) return;
      const id = byName.get(v) || Object.keys(D.items).find((k) => [D.items[k].name, D.items[k].short, D.items[k].alias, k].join(" ").toLowerCase().includes(v));
      if (id) pick(id);
    });
    document.addEventListener("click", (e) => {
      const f = e.target.closest("[data-focus],[data-fk]");
      if (f) {
        e.preventDefault();
        const dlg = $("#detail"); if (dlg && dlg.open) dlg.close();
        pick(f.dataset.focus || f.dataset.fk, true);
        return;
      }
      const m = e.target.closest("[data-fkmode]");
      if (m && current) { mode = m.dataset.fkmode; render(current, true); }
    });
    const fromHash = () => { const m = location.hash.match(/^#fokus\/(.+)$/); if (m && D.items[decodeURIComponent(m[1])]) { pick(decodeURIComponent(m[1])); host.scrollIntoView(); return true; } return false; };
    window.addEventListener("hashchange", fromHash);
    if (!fromHash()) render("bfad", true);
  }

  /* ---------------- Glosarium lengkap ---------------- */
  const gl = $("#glossary");
  if (gl && D.glos) {
    const tools = $("#glosTools");
    let gcat = "semua";
    tools.innerHTML = `<input type="search" id="glosQ" placeholder="Cari istilah: DOBI, deodorisasi, EN, 3-MCPD…" aria-label="Cari istilah glosarium">
      <div class="chips" role="group" aria-label="Kategori glosarium"><button type="button" class="fchip" data-gc="semua" aria-pressed="true">Semua (${D.glos.length})</button>${Object.entries(D.glosCat).map(([k, v]) => `<button type="button" class="fchip" data-gc="${k}" aria-pressed="false">${esc(v)} (${D.glos.filter((g) => g.c === k).length})</button>`).join("")}</div>`;
    const refChip = (r) => D.items[r] ? chip(r) : D.processes[r] ? `<button type="button" class="chip proc-chip" data-proc="${r}">${esc(D.processes[r].name)}</button>` : "";
    const AZ = ["#"].concat("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""));
    const letterOf = (t) => { const c = String(t).normalize("NFD").charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : "#"; };
    const letterId = (L) => "glos-" + (L === "#" ? "angka" : L.toLowerCase());
    window.GLOS_AZ = AZ;
    // id tetap per istilah, supaya kartu istilah bisa menautkan langsung ke sini (#istilah-catatan-bab)
    const gid = new Map(), used = new Set();
    D.glos.forEach((g) => {
      const base = "istilah-" + (String(g.t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x");
      let id = base, n = 2;
      while (used.has(id)) id = base + "-" + n++;
      used.add(id); gid.set(g, id);
    });
    window.GLOS = {
      id: (g) => gid.get(g),
      show(g) {
        // saringan yang aktif bisa menyembunyikan istilah tujuan: kosongkan dulu
        $("#glosQ").value = ""; gcat = "semua";
        $$("[data-gc]", tools).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.gc === gcat)));
        drawGlos();
        const h = "#" + gid.get(g);
        if (location.hash === h) window.APP.route(); else location.hash = h;
      }
    };
    function drawGlos() {
      const q = ($("#glosQ").value || "").trim().toLowerCase();
      const list = D.glos.filter((g) => (gcat === "semua" || g.c === gcat) && (!q || [g.t, g.a, g.d, g.x].join(" ").toLowerCase().includes(q)))
        .sort((a, b) => a.t.localeCompare(b.t, "id"));
      // kelompokkan per huruf awal, supaya bisa lompat langsung (A–Z)
      let last = "";
      const letters = [...new Set(list.map((g) => letterOf(g.t)))];
      const bar = `<nav class="glos-az no-term" aria-label="Lompat ke huruf">${AZ.map((L) => letters.includes(L) ? `<a href="#${letterId(L)}">${L}</a>` : `<span aria-hidden="true">${L}</span>`).join("")}</nav>`;
      gl.innerHTML = list.length ? bar + list.map((g) => { const L = letterOf(g.t); const h = L !== last ? `<h3 class="glos-letter no-term" id="${letterId(L)}">${L}</h3>` : ""; last = L; return h + `<details class="glos-item" id="${gid.get(g)}"${q ? " open" : ""}>
        <summary><span class="glos-t">${esc(g.t)}</span>${g.a ? `<span class="glos-a">${esc(g.a)}</span>` : ""}<span class="glos-c">${esc(D.glosCat[g.c])}</span></summary>
        <div class="glos-body"><p>${esc(g.d)}</p>${g.x ? `<p class="glos-x"><b>Angka/contoh:</b> ${esc(g.x)}</p>` : ""}${(g.r || []).length ? `<div class="chips-row">${g.r.map(refChip).join("")}</div>` : ""}</div>
      </details>`; }).join("") : `<p class="muted">Tidak ada istilah yang cocok.</p>`;
      $("#glosCount").textContent = `${list.length} istilah`;
    }
    tools.addEventListener("input", drawGlos);
    tools.addEventListener("click", (e) => {
      const b = e.target.closest("[data-gc]"); if (!b) return;
      gcat = b.dataset.gc;
      $$("[data-gc]", tools).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      drawGlos();
    });
    drawGlos();
  }
})();
