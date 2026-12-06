/* =========================================================
   UJI LABORATORIUM: uji per produk, produk per uji,
   metode standar per penerbit, dan instrumen.
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA, UI = window.FAME_UI, G = window.FAME_HS;
  const page = document.getElementById("ujilab");
  if (!page || !D.lab) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = UI.esc;
  const { tests, inst, org, orgOf } = D.lab;
  const T = Object.fromEntries(tests.map((t) => [t.k, t]));
  const orgCls = (m) => "o-" + orgOf(m).replace(/[^a-z]/gi, "").toLowerCase();
  const mChip = (m) => `<span class="lab-m ${orgCls(m)}" title="${esc(org[orgOf(m)] ? org[orgOf(m)].n : "")}">${esc(m)}</span>`;
  const iChip = (k) => inst[k] ? `<a class="lab-i" href="#lab-i-${k}">${esc(inst[k].a)}</a>` : "";
  const tLink = (t) => `<a class="lab-tl" href="#lab-${t.k}">${esc(t.n)}</a>`;
  const abc = (a, b) => a.localeCompare(b, "id", { sensitivity: "base", numeric: true });
  const orgLabel = (o) => (o === "Ph." ? "Ph. Eur." : o === "GC-MS" ? "Metode internal" : o);
  const chip = (id) => (G && G.itemChip ? G.itemChip(id) : `<button type="button" class="chip" data-item="${id}">${esc(D.items[id].short || D.items[id].name)}</button>`);

  /* ---------- produk → uji (dari daftar produk tiap uji + parameter mutu khas) ---------- */
  const byItem = {};
  const put = (id, t, spec) => {
    if (!D.items[id]) return;
    const m = byItem[id] || (byItem[id] = new Map());
    if (!m.has(t.k)) m.set(t.k, { t, specs: [] });
    if (spec) m.get(t.k).specs.push(spec);
  };
  tests.forEach((t) => t.prod.forEach((id) => put(id, t)));
  Object.entries(D.specs || {}).forEach(([id, rows]) => rows.forEach(([p, v]) => {
    tests.forEach((t) => {
      if (!t.re || !t.re.test(p)) return;
      if (t.skip && t.skip.includes(id)) return;
      if (t.only && !t.only.includes(id)) return;
      put(id, t, [p, v]);
    });
  }));
  const prodOf = (t) => Object.keys(byItem).filter((id) => byItem[id].has(t.k));

  /* ---------- ringkasan ---------- */
  const allM = new Set(), usedI = new Set();
  tests.forEach((t) => { t.m.forEach((m) => allM.add(m)); t.i.forEach((k) => usedI.add(k)); });
  $("#labStats").innerHTML = [[tests.length, "jenis uji"], [Object.keys(byItem).length, "produk"], [allM.size, "kode metode standar"], [usedI.size, "instrumen"]]
    .map(([n, t]) => `<div class="lab-stat"><b>${n}</b><span>${t}</span></div>`).join("");

  /* ---------- batas nilai lampiran Permenperin 32/2024 per produk ---------- */
  // parameter lampiran -> jenis uji di halaman ini (dicoba berurutan; yang pertama ada di produk dipakai)
  const PMAP = [
    [/^kadar alb/i, ["alb"]], [/^angka asam/i, ["av"]], [/^angka penyabunan/i, ["sv"]], [/^splitting ratio/i, ["sv", "av"]],
    [/^angka yodium/i, ["iv"]], [/^angka hidroksil/i, ["oh"]], [/^angka peroksida/i, ["pv"]], [/^totox/i, ["anv"]],
    [/^total polar/i, ["polar"]], [/^kadar air dan impurities/i, ["air", "imp"]], [/^kadar air dan zat menguap/i, ["air"]],
    [/^kadar air/i, ["kf", "air"]], [/impurities partikulat/i, ["imp"]], [/lovibond/i, ["lov"]], [/^warna/i, ["warna2", "lov"]],
    [/^kadar (fosfor|fosfat|besi|logam)/i, ["logam"]], [/^kadar klorida/i, ["logam", "xrf", "farmakope"]],
    [/^densitas|^specific gravity/i, ["dens"]], [/^dobi|karoten|provitamin/i, ["dobi"]], [/^kadar inti/i, ["intikadar"]],
    [/zat padat terlarut|gula total/i, ["brix"]], [/^break test/i, ["break"]], [/^titik leleh/i, ["smp"]],
    [/^kadar minyak/i, ["minyakpadat"]], [/^kadar metil ester/i, ["ester"]], [/gliserol total/i, ["ester", "gliserol"]],
    [/^kadar monogliserida/i, ["mono", "ester"]], [/^kadar gliserol/i, ["gliserol"]], [/^kestabilan oksidasi/i, ["oksidasi"]],
    [/^cfpp/i, ["cold"]], [/^kadar abu|^kadar mong|^kadar garam/i, ["glyabu", "tfm"]], [/total fatty matter/i, ["tfm"]],
    [/tokoferol|vitamin e/i, ["tocol"]], [/^kadar ppp|^kadar pop/i, ["tag"]], [/^komposisi c|asam lemak c|fatty alcohol c|^kadar alkohol c/i, ["fac"]],
    [/bahan aktif/i, ["aktif"]], [/asam lemak dan ester/i, ["farmakope", "gliserol"]]
  ];
  const permOf = (id) => ((D.permNo && D.permNo[id]) || []).filter(([no]) => D.permLim && (D.permLim[no] || (D.permLimNote || {})[no]));
  function permRows(id, have) {
    const out = {}, rest = [];
    permOf(id).forEach(([no]) => (D.permLim[no] || []).forEach(([pa, v, u]) => {
      const m = PMAP.find(([re]) => re.test(pa)), keys = m ? m[1] : [];
      const k = keys.find((x) => have.has(x)) || keys.find((x) => T[x]);
      const e = { no, pa, v, u };
      if (k) (out[k] = out[k] || []).push(e); else rest.push(e);
    }));
    return { out, rest };
  }
  const limTxt = (e, multi, withPa) => `<span class="lab-pl">${multi ? `<b>${esc(e.no)}</b> ` : ""}${withPa ? `<span>${esc(e.pa)}</span> ` : ""}<strong>${esc(e.v)}</strong>${e.u ? " " + esc(e.u) : ""}</span>`;

  /* ---------- 1. per produk ---------- */
  const sel = $("#labItem");
  const order = ["bahan", "utama", "samping", "residu", "penolong", "antara"];
  sel.innerHTML = order.map((c) => {
    const ids = Object.keys(byItem).filter((id) => D.items[id].cat === c).sort((a, b) => D.items[a].name.localeCompare(D.items[b].name, "id"));
    return ids.length ? `<optgroup label="${esc(D.categories[c].label)}">${ids.map((id) => `<option value="${id}">${esc(D.items[id].name)} (${byItem[id].size} uji)</option>`).join("")}</optgroup>` : "";
  }).join("");
  sel.value = "cpo";
  function drawItem() {
    const id = sel.value, m = byItem[id];
    if (!m) { $("#labByItem").innerHTML = ""; return; }
    const pr = permRows(id, new Set(m.keys()));
    const all = new Map(m);
    Object.keys(pr.out).forEach((k) => { if (!all.has(k)) all.set(k, { t: T[k], specs: [] }); });
    const rows = [...all.values()].sort((a, b) => tests.indexOf(a.t) - tests.indexOf(b.t));
    const pn = permOf(id), multi = pn.length > 1;
    // nama parameter lampiran ditulis bila berbeda dari nama uji di baris itu (mis. splitting ratio di baris angka penyabunan)
    const core = (pa) => pa.toLowerCase().replace(/^(kadar|angka)\s+/, "").replace(/\*/g, "").replace(/\s*\(.*\)\s*$/, "").trim();
    const limCell = (k) => (pr.out[k] || []).map((e) => limTxt(e, multi, !T[k].n.toLowerCase().includes(core(e.pa)))).join("") || `<span class="muted">tidak ada batas</span>`;
    const notes = pn.map(([no]) => (D.permLimNote || {})[no] ? `<li><b>${esc(no)}</b> ${esc(D.permLimNote[no])}</li>` : "").join("")
      + (Object.values(pr.out).some((a) => a.some((e) => /^break/i.test(e.pa))) && D.permBreakNote ? `<li>${esc(D.permBreakNote)}</li>` : "");
    const permHead = pn.length
      ? `<p class="lab-permhead"><span class="lab-permtag">Permenperin 32/2024</span> ${pn.map(([no, nm]) => `<b>${esc(no)}</b> ${esc(nm)}`).join(" · ")}</p>`
      : `<p class="lab-permhead muted small">Produk ini tidak punya baris sendiri di lampiran Permenperin 32/2024, jadi kolom batas nilai kosong.</p>`;
    $("#labByItem").innerHTML = `<p class="lab-item-head">${chip(id)} <span class="muted small">${rows.length} uji · ketuk nama uji untuk penjelasan lengkap</span></p>${permHead}
      <div class="table-wrap"><table class="lab-table"><thead><tr><th scope="col">Pengujian</th><th scope="col">Nilai khas produk ini</th><th scope="col">Metode standar</th><th scope="col">Instrumen</th><th scope="col" class="lab-perm-th">Batas Permenperin 32/2024</th></tr></thead>
      <tbody>${rows.map(({ t, specs }) => `<tr><th scope="row">${tLink(t)}<span class="lab-unit">${esc(t.p)}</span></th>
        <td data-l="Nilai khas">${specs.length ? specs.map(([p, v]) => `<span class="lab-spec"><span>${esc(p)}</span> <b>${esc(v)}</b></span>`).join("") : `<span class="muted">lihat spesifikasi kontrak</span>`}</td>
        <td data-l="Metode">${t.m.map(mChip).join("")}</td><td data-l="Instrumen">${t.i.map(iChip).join("")}</td><td data-l="Batas Permenperin" class="lab-perm-td">${pn.length ? limCell(t.k) : `<span class="muted">tidak ada di lampiran</span>`}</td></tr>`).join("")}
        ${pr.rest.length ? `<tr><th scope="row"><span class="lab-tl">Parameter lain di lampiran</span><span class="lab-unit">belum punya kartu uji di halaman ini</span></th><td data-l="Nilai khas"><span class="muted">lihat spesifikasi kontrak</span></td><td data-l="Metode"><span class="muted">tidak ditetapkan lampiran</span></td><td data-l="Instrumen"></td><td data-l="Batas Permenperin" class="lab-perm-td">${pr.rest.map((e) => limTxt(e, multi, true)).join("")}</td></tr>` : ""}</tbody></table></div>
      <div class="lab-permnote"><p><b>Cara membaca kolom terakhir.</b> Nilainya disalin dari tabel identifikasi teknis lampiran Permenperin 32/2024, yang berlaku dan mengikat untuk keperluan yang diaturnya. Lampiran itu menetapkan <b>nilai</b>, tetapi umumnya tidak menetapkan <b>metode uji</b> per parameter. Kolom "Metode standar" berisi metode yang lazim dipakai laboratorium, bukan metode yang ditetapkan peraturan. Bila hasil akan dipakai untuk keperluan Permenperin, pastikan metode disepakati dengan instansi atau laboratorium penguji, dan pakai acuan yang disebut lampiran bila ada.</p>${notes ? `<p><b>Acuan yang disebut lampiran untuk produk ini:</b></p><ul class="tight">${notes}</ul>` : ""}</div>`;
  }
  sel.addEventListener("change", drawItem);
  drawItem();

  /* ---------- 2. per pengujian ---------- */
  function drawTests() {
    const q = ($("#labQ").value || "").trim().toLowerCase();
    const list = tests.slice().sort((a, b) => abc(a.n, b.n)).filter((t) => !q || [t.n, t.p, t.d, t.m.join(" "), t.i.map((k) => inst[k].n + " " + inst[k].a).join(" "), prodOf(t).map((id) => D.items[id].name).join(" ")].join(" ").toLowerCase().includes(q));
    $("#labTests").innerHTML = list.length ? list.map((t) => {
      const ps = prodOf(t);
      const why = D.whyParam ? D.whyParam(t.n, "") : "";
      return `<details class="lab-test" id="lab-${t.k}"${q ? " open" : ""}>
        <summary><span class="lab-tn">${esc(t.n)}</span><span class="lab-tc">${ps.length} produk · ${t.m.length} metode</span></summary>
        <div class="lab-body">
          <p class="lab-unit-l"><b>Hasil:</b> ${esc(t.p)}</p>
          ${t.d ? `<p><b>Cara kerja:</b> ${esc(t.d)}</p>` : ""}
          ${why ? `<p class="lab-why"><b>Kenapa diukur:</b> ${esc(why)}</p>` : ""}
          <div class="lab-row"><span class="lab-lbl">Metode standar</span><div>${t.m.map(mChip).join("")}</div></div>
          <div class="lab-row"><span class="lab-lbl">Instrumen</span><div>${t.i.map(iChip).join("")}</div></div>
          <div class="lab-row"><span class="lab-lbl">Produk (${ps.length})</span><div class="chips-row">${ps.map(chip).join("") || `<span class="muted small">khusus limbah atau bahan, bukan produk di daftar</span>`}</div></div>
        </div></details>`;
    }).join("") : `<p class="muted">Tidak ada uji yang cocok.</p>`;
  }
  $("#labQ").addEventListener("input", drawTests);
  drawTests();

  /* ---------- 3. metode standar per penerbit ---------- */
  const byOrg = {};
  tests.forEach((t) => t.m.forEach((m) => { const o = orgOf(m); (byOrg[o] = byOrg[o] || new Map()); const mm = byOrg[o]; if (!mm.has(m)) mm.set(m, []); mm.get(m).push(t); }));
  $("#labStd").innerHTML = Object.keys(byOrg).sort((a, b) => abc(orgLabel(a), orgLabel(b))).map((o) => {
    const rows = [...byOrg[o].entries()].sort((a, b) => a[0].localeCompare(b[0], "en", { numeric: true }));
    return `<details class="lab-org o-${o.replace(/[^a-z]/gi, "").toLowerCase()}"><summary><span class="lab-org-k">${esc(orgLabel(o))}</span><span class="lab-org-n">${esc(org[o].n)}</span><span class="lab-tc">${rows.length} kode</span></summary>
      <p class="small">${esc(org[o].d)}</p>
      <div class="table-wrap"><table class="lab-table"><thead><tr><th scope="col">Kode</th><th scope="col">Dipakai untuk</th></tr></thead>
      <tbody>${rows.map(([m, ts]) => `<tr><td class="mono">${esc(m)}</td><td>${ts.slice().sort((a, b) => abc(a.n, b.n)).map(tLink).join(", ")}</td></tr>`).join("")}</tbody></table></div></details>`;
  }).join("");

  /* ---------- 4. instrumen ---------- */
  const iq = $("#labIQ");
  if (iq) iq.addEventListener("input", () => {
    const q = iq.value.trim().toLowerCase(); let n = 0;
    $$("#labInst .lab-icard").forEach((c) => { const ok = !q || c.textContent.toLowerCase().includes(q); c.hidden = !ok; if (ok) n++; });
    $("#labIEmpty").hidden = n > 0;
  });
  $("#labInst").innerHTML = Object.entries(inst).filter(([k]) => usedI.has(k)).sort((a, b) => abc(a[1].n, b[1].n)).map(([k, x]) => {
    const ts = tests.filter((t) => t.i.includes(k));
    return `<div class="lab-icard" id="lab-i-${k}"><p class="lab-ia">${esc(x.a)}</p><h3>${esc(x.n)}</h3><p>${esc(x.d)}</p><p class="small"><b>Dipakai untuk:</b> ${ts.slice().sort((a, b) => abc(a.n, b.n)).map(tLink).join(", ")}</p></div>`;
  }).join("");

  // tautan ke kartu uji: buka lipatannya dulu, lalu biarkan router menggulir
  page.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#lab-"]'); if (!a) return;
    const el = document.getElementById(a.getAttribute("href").slice(1));
    if (el && el.tagName === "DETAILS") el.open = true;
    if (el && location.hash === a.getAttribute("href")) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });

  /* ---------- masuk pencarian utama ---------- */
  const go = (id) => () => { const el = document.getElementById(id); if (el && el.tagName === "DETAILS") el.open = true; if (location.hash === "#" + id && window.APP) window.APP.route(); else location.hash = "#" + id; };
  window.LAB_IDX = tests.map((t) => ({ g: "Uji lab", label: t.n, sub: t.m.slice(0, 3).join(" · "), key: [t.n, t.p, t.m.join(" "), t.i.map((k) => inst[k].n + " " + inst[k].a).join(" ")].join(" "), act: go("lab-" + t.k) }))
    .concat(Object.entries(inst).filter(([k]) => usedI.has(k)).map(([k, x]) => ({ g: "Uji lab", label: x.n, sub: "Instrumen · " + x.a, key: x.n + " " + x.a, act: go("lab-i-" + k) })));
  window.LAB_ITEM_TESTS = (id) => (byItem[id] ? [...byItem[id].keys()].map((k) => T[k]) : []);
})();
