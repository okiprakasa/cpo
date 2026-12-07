/* =========================================================
   Kerangka situs: satu bab per layar, menu alur belajar,
   pencarian global, dan isi bab baru (PKS, minyak residu, KUMHS)
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA;
  const UI = window.FAME_UI || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const nf = (d) => new Intl.NumberFormat("id-ID", { maximumFractionDigits: d, minimumFractionDigits: d });

  /* ---------------- halaman ---------------- */
  const pages = $$(".page");
  const PAGE = {};
  let num = 0;
  pages.forEach((p) => {
    const part = p.dataset.part || "";
    // bab di bagian berhuruf (A, B, C, …) dinomori berurutan sesuai urutan di HTML,
    // jadi memindah atau menghapus satu bab otomatis menggeser nomor sesudahnya
    // semua halaman bernomor urut di menu; kata "Bab" hanya untuk halaman di bagian berhuruf
    const numbered = /^[A-Z] ·/.test(part);
    PAGE[p.id] = { id: p.id, el: p, part, short: p.dataset.short || $("h1", p).textContent, title: $("h1", p).textContent, n: ++num, ch: numbered };
    const eb = $(".eyebrow[data-auto-eb]", p);
    if (eb && numbered) eb.textContent = `Bagian ${part.charAt(0)} · Bab ${num}`;
  });
  const ORDER = pages.map((p) => p.id);
  const ICON = {};

  /* ---------------- sidebar ---------------- */
  const side = $("#sidebar");
  function drawSide() {
    let html = "", part = null;
    ORDER.forEach((id) => {
      const P = PAGE[id];
      if (P.part !== part) {
        if (part !== null) html += `</ol>`;
        part = P.part;
        html += `<p class="side-part">${part}</p><ol class="side-list">`;
      }
      const mark = P.n ? `<span class="side-n">${P.n}</span>` : `<span class="side-n ico" aria-hidden="true"></span>`;
      html += `<li><a href="#${id}" data-page="${id}">${mark}<span class="side-t">${P.short}</span></a>`;
      if (id === "pohon" && D.clusters) html += `<ol class="side-sub">${Object.entries(D.clusters).map(([k, c]) => `<li><a href="#klaster/${k}" data-clu-nav="${k}">${esc(c.name)}</a></li>`).join("")}</ol>`;
      html += `</li>`;
    });
    html += `</ol><p class="side-foot">${Object.keys(D.items).length} produk · ${Object.keys(D.processes).length} proses · ${D.glos.length} istilah</p>`;
    side.innerHTML = html;
  }
  drawSide();

  /* ---------------- menu ponsel ---------------- */
  const menuBtn = $("#menuBtn"), scrim = $("#scrim");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    scrim.hidden = !open;
  }
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  scrim.addEventListener("click", () => setMenu(false));

  /* ---------------- router ---------------- */
  let current = null;
  const origScroll = Element.prototype.scrollIntoView;
  function openDetails(el) {
    for (let d = el && el.closest && el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
  }
  function pageOfHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return "mulai";
    if (h.startsWith("fokus/")) return "fokus";
    if (h.startsWith("klaster/")) return "pohon";
    const el = document.getElementById(h);
    const pg = el && (el.classList.contains("page") ? el : el.closest(".page"));
    return pg ? pg.id : null;
  }
  function show(id, opt = {}) {
    const P = PAGE[id]; if (!P) return;
    if (current !== id) {
      pages.forEach((p) => { p.hidden = p.id !== id; });
      current = id;
      document.title = (id === "mulai" ? "" : P.short.replace(/&amp;/g, "&") + " · ") + "Peta Produk Sawit";
      $$("a[data-page]", side).forEach((a) => a.classList.toggle("active", a.dataset.page === id));
      drawPager();
      document.dispatchEvent(new CustomEvent("pagechange", { detail: { id } }));
      if (!opt.keepScroll) window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (opt.updateHash && pageOfHash() !== id && history.replaceState) history.replaceState(null, "", "#" + id);
    setMenu(false);
  }
  // fungsi lama memakai scrollIntoView ke elemen di bab lain: tampilkan dulu bab-nya
  Element.prototype.scrollIntoView = function (o) {
    const pg = this.closest && this.closest(".page");
    if (pg && pg.id !== current) show(pg.id, { keepScroll: true, updateHash: true });
    openDetails(this);
    return origScroll.call(this, o);
  };
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const id = pageOfHash();
    if (!id) { show("mulai"); return; }
    show(id);
    if (h.startsWith("klaster/")) {
      const k = h.slice(8);
      if (window.FAME_TREE && D.clusters[k]) { window.FAME_TREE.select(k); markClu(k); const t = $("#cluBagan"); requestAnimationFrame(() => origScroll.call(t, { behavior: "smooth", block: "start" })); }
      return;
    }
    if (h && h !== id && !h.startsWith("fokus/")) {
      const el = document.getElementById(h);
      // gulir langsung (bukan halus): gulir halus jarak jauh sering terhenti saat isi bab masih disusun
      if (el) { openDetails(el); requestAnimationFrame(() => { origScroll.call(el, { behavior: "instant", block: "start" }); setTimeout(() => origScroll.call(el, { behavior: "instant", block: "start" }), 350); }); flash(el); }
    }
  }
  function markClu(k) { $$("a[data-clu-nav]", side).forEach((a) => a.classList.toggle("active", a.dataset.cluNav === k)); }
  document.addEventListener("click", (e) => { const c = e.target.closest("[data-clu],[data-clu-t]"); if (c) markClu(c.dataset.clu || c.dataset.cluT); });
  function flash(el) { el.classList.remove("flash-soft"); void el.offsetWidth; el.classList.add("flash-soft"); }
  window.addEventListener("hashchange", route);

  /* ---------------- pager ---------------- */
  function drawPager() {
    const i = ORDER.indexOf(current);
    const prev = ORDER[i - 1], next = ORDER[i + 1];
    const card = (id, dir) => {
      if (!id) return `<span></span>`;
      const P = PAGE[id];
      return `<a class="pager-card ${dir}" href="#${id}"><span class="pager-dir">${dir === "prev" ? "← Sebelumnya" : "Berikutnya →"}</span><b>${P.n ? P.n + ". " : ""}${P.short}</b></a>`;
    };
    $("#pager").innerHTML = card(prev, "prev") + card(next, "next");
  }

  /* ---------------- progres gulir ---------------- */
  const bar = $("#progressBar");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? Math.min(100, (scrollY / h) * 100) : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  /* ---------------- beranda: alur belajar ---------------- */
  (function journey() {
    const DESC = {
      bahan: "Daging buah vs inti, isi setetes CPO, mutu CPO.",
      pks: "Delapan stasiun PKS, neraca 100 kg TBS, OER, limbah cair.",
      pabrikpeta: "Semua jenis pabrik di rantai sawit dan bagaimana mereka saling memasok.",
      pabrikkcp: "Inti sawit dipres menjadi minyak inti dan bungkil pakan.",
      pabrikref: "CPO dimurnikan dan dipisah menjadi minyak goreng, olein, stearin, PFAD.",
      pabrikbio: "Dari minyak dan metanol menjadi biodiesel, gliserin, dan fatty matter.",
      pabrikoleo: "Fat splitting, distilasi, alkohol lemak, gliserin murni, sabun dan surfaktan.",
      kimia: "Asam lemak, trigliserida, ester, dan semua reaksi penting: mana yang bolak-balik, mana yang searah.",
      pohon: "9 klaster, ±170 produk, 33 proses: pangan, oleokimia, energi, fitonutrien, biomassa.",
      peta: "Satu cabang energi dibahas rinci: bagan, tahap, animasi reaksi, produk samping.",
      hs: "Membaca kode, 6 aturan KUMHS, pohon keputusan.",
      kamus: "Dari kode ke arti dan produk yang masuk.",
      tabel: "Semua produk dan kodenya, bisa dicari.",
      fatty: "Produk samping biodiesel: satu nama, beberapa barang.",
      olahan: "Produk ekspor terbesar: pungutan ekspor, bea keluar, EUDR, dan 3-MCPD.",
      mentah: "Arti 'mentah' di kode HS, parameter pembeda CPO dan RBDPO, penanda proses, dan kasus batas.",
      interester: "Apa yang berubah, parameter spesifikasi, cara membuktikan, dan kode HS lemak interesterifikasi.",
      residu: "Produk samping PKS: POME oil, HAPOR, EFB oil & uji kewajaran jumlah.",
      permenperin: "Pendapat pribadi penyusun tentang perbedaan kode HS.",
      latihan: "Ratusan soal: pilihan ganda, benar/salah, mengurutkan, menjodohkan, isian angka.",
      fokus: "Semua tentang satu produk dalam satu layar.",
      hitung: "Rantai produk maju-mundur dari TBS sampai produk akhir, neraca biodiesel, campuran B-xx.",
      glosarium: "Daftar semua istilah.",
      sumber: "Rujukan & batasan.",
      ketentuan: "Penafian, tanggung jawab pengguna & hak cipta."
    };
    const PARTNOTE = {
      "D · Pendalaman": "Opsional. Pendalaman per produk dan isu terkini yang menerapkan bab-bab sebelumnya, dari proses sampai kode HS.",
      "Appendix": "Rujukan, catatan penyusun, dan ketentuan penggunaan."
    };
    const groups = {};
    ORDER.filter((id) => id !== "mulai" && id !== "mindmap").forEach((id) => { (groups[PAGE[id].part] = groups[PAGE[id].part] || []).push(id); });
    $("#journey").innerHTML = Object.entries(groups).map(([part, ids]) => `
      <div class="j-group">
        <p class="j-part">${part}</p>${PARTNOTE[part] ? `<p class="j-note">${PARTNOTE[part]}</p>` : ""}
        <div class="j-list">${ids.map((id) => `<a class="j-item" href="#${id}">
          <span class="j-n">${PAGE[id].n || ""}</span>
          <span><b>${PAGE[id].short}</b><span class="j-d">${esc(DESC[id] || "")}</span></span></a>`).join("")}</div>
      </div>`).join("");
  })();

  /* ---------------- chip produk ---------------- */
  function chip(id, label) {
    const it = D.items[id];
    if (!it) return `<span class="tag-out">${esc(label || id)}</span>`;
    return `<button type="button" class="chip ${it.cat}" data-item="${id}">${esc(label || it.short || it.name)}</button>`;
  }

  /* ---------------- stasiun pabrik (PKS, biodiesel, oleokimia) ---------------- */
  function stationsHTML(list) {
    const rows = (arr) => arr.map(([id, label]) => D.items[id] ? `<div class="st-out-row">${chip(id, id === "bunch-ash" ? "Abu boiler" : undefined)}<span class="small muted">${esc(label)}</span></div>` : `<div class="st-out-row"><span class="small">${esc(label)}</span></div>`).join("");
    return list.map((s, i) => `
      <article class="station" id="st-${s.id}">
        <div class="st-rail"><span class="st-n">${i + 1}</span></div>
        <div class="st-body">
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.what)}</p>
          ${s.cond ? `<div class="st-cond">${s.cond.map((c) => `<span>${esc(c)}</span>`).join("")}</div>` : ""}
          ${s.why ? `<details class="more mini"><summary>Kenapa perlu?</summary><ul class="tight">${s.why.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>${s.side ? `<p class="small st-side"><b>Efek samping:</b> ${esc(s.side.replace(/^Efek samping[^:]*: /, ""))}</p>` : ""}</details>` : ""}
          ${s.inp && s.inp.length ? `<div class="st-out st-in"><span class="io-label">Masuk</span>${rows(s.inp)}</div>` : ""}
          ${s.out && s.out.length ? `<div class="st-out"><span class="io-label">Keluar</span>${rows(s.out)}</div>` : ""}
        </div>
      </article>`).join("");
  }

  /* ---------------- bab pabrik biodiesel & oleokimia ---------------- */
  if (D.pabrik) {
    const mlabel = (id, label) => id && D.items[id] ? `<button type="button" class="link-btn" data-item="${id}">${esc(label)}</button>` : esc(label);
    const fmt = (v) => nf(v % 1 ? 1 : 0).format(v);
    const stack = (arr, tot) => `<div class="mass-stack">${arr.map(([id, label, v, cat]) => `<div class="ms ${cat}" style="flex:${v}" title="${esc(label)} ${fmt(v)} kg">${v / tot >= 0.06 ? `<span>${fmt(v)}</span>` : ""}</div>`).join("")}</div>`;
    const legend = (arr) => `<div class="mass-legend">${arr.map(([id, label, v, cat]) => `<div class="ml ${cat}"><i></i>${mlabel(id, label)}<b>${fmt(v)} kg</b></div>`).join("")}</div>`;
    document.querySelectorAll("[data-stations]").forEach((el) => { const P = D.pabrik[el.dataset.stations]; if (P) el.innerHTML = stationsHTML(P.stations); });
    document.querySelectorAll("[data-massio]").forEach((el) => {
      const P = D.pabrik[el.dataset.massio]; if (!P) return;
      el.innerHTML = P.mass.map((m) => {
        const ti = m.inp.reduce((a, x) => a + x[2], 0), to = m.out.reduce((a, x) => a + x[2], 0);
        return `<div class="card massio">
          <h3 class="h-card">${esc(m.t)}</h3>
          <p class="mio-lab">Masuk <b>${fmt(ti)} kg</b></p>${stack(m.inp, ti)}${legend(m.inp)}
          <p class="mio-lab">Keluar <b>${fmt(to)} kg</b></p>${stack(m.out, to)}${legend(m.out)}
          <p class="small muted">${esc(m.note)}</p>
        </div>`;
      }).join("");
    });
    document.querySelectorAll("[data-mutu]").forEach((el) => {
      const P = D.pabrik[el.dataset.mutu]; if (!P) return;
      const h = P.mutuHead || (el.dataset.mutu === "bio" ? ["Parameter", "Batas", "Dikendalikan di tahap"] : ["Yang diukur", "Artinya", "Dikendalikan di tahap"]);
      el.innerHTML = `<thead><tr>${h.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${P.mutu.map((r) => `<tr><td>${esc(r[0])}${window.PWHY ? window.PWHY(r[0], "M:" + el.dataset.mutu) : ""}</td><td><b>${esc(r[1])}</b></td><td class="muted">${esc(r[2])}</td></tr>`).join("")}</tbody>`;
    });
    document.querySelectorAll("[data-hsout]").forEach((el) => {
      const P = D.pabrik[el.dataset.hsout]; if (!P) return;
      const first = (t) => String(t || "").split(/(?<=\.)\s/)[0];
      el.innerHTML = `<thead><tr><th>Produk</th><th>Kode HS</th><th>Alasan singkat</th></tr></thead><tbody>${P.hs.filter((id) => D.items[id]).map((id) => { const it = D.items[id]; return `<tr><td>${chip(id)}</td><td class="mono">${esc(it.hs || "–")}</td><td class="small">${esc(first(it.hsNote))}</td></tr>`; }).join("")}</tbody>`;
    });
    document.querySelectorAll("[data-mutunote]").forEach((el) => { const P = D.pabrik[el.dataset.mutunote]; if (P && P.mutuNote) el.textContent = P.mutuNote; else el.remove(); });
    if ($("#plantMap") && D.pabrikPeta) $("#plantMap").innerHTML = D.pabrikPeta.map((x) => `<a href="${x.h}"><b>${esc(x.n)}</b><span>${esc(x.d)}</span><em>${x.ch ? "Bab tersendiri →" : "Lihat produknya di Pohon industri →"}</em></a>`).join("");
  }

  /* ---------------- tanya-jawab "kenapa?" di tiap bab ---------------- */
  const faqOf = (k) => (D.faq && D.faq[k]) || (D.pabrik && D.pabrik[k] && D.pabrik[k].faq) || null;
  $$("[data-faq]").forEach((el) => {
    const k = el.dataset.faq, list = faqOf(k); if (!list) return;
    el.innerHTML = list.map(([q, a], i) => `<details class="more" id="faq-${k}-${i}"><summary>${esc(q)}</summary><p>${a}</p></details>`).join("");
  });

  /* ---------------- Bab 1: mutu CPO ---------------- */
  if ($("#cpoQuality") && D.pks) {
    $("#cpoQuality").innerHTML = `<thead><tr><th>Parameter</th><th>CPO Indonesia</th><th>Acuan</th><th>Standar</th></tr></thead><tbody>${D.pks.quality.map(([p, v, s, r, ok]) => `<tr class="${ok === "low" ? "row-warn" : ""}"><td>${esc(p)}${window.PWHY ? window.PWHY(p, "Q:cpo") : ""}</td><td><b>${esc(v)}</b></td><td>${esc(s)}</td><td class="muted">${esc(r)}</td></tr>`).join("")}</tbody>`;
  }

  /* ---------------- Bab 2: PKS ---------------- */
  if ($("#pksStations") && D.pks) {
    const P = D.pks;
    $("#pksStations").innerHTML = stationsHTML(P.stations);

    const tot = P.mass.reduce((a, m) => a + m[2], 0);
    $("#pksMass").innerHTML = P.mass.map(([id, label, v, cat]) => `<div class="ms ${cat}" style="flex:${v}" title="${esc(label)} ${nf(1).format(v)} kg">${v >= 5 ? `<span>${nf(v % 1 ? 1 : 0).format(v)}</span>` : ""}</div>`).join("");
    $("#pksMassLegend").innerHTML = P.mass.map(([id, label, v, cat]) => `<div class="ml ${cat}"><i></i>${id ? `<button type="button" class="link-btn" data-item="${id}">${esc(label)}</button>` : esc(label)}<b>${nf(1).format(v)} kg</b></div>`).join("") + `<div class="ml total">Total <b>${nf(0).format(tot)} kg</b></div>`;

    $("#pomeTable").innerHTML = `<thead><tr><th>Parameter</th><th>A</th><th>B</th></tr></thead><tbody>${P.pome.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody>`;
    const useMap = { "Minyak (POME oil)": "pome-oil", "Biogas": "biogas", "Pupuk cair": "compost" };
    $("#pomeUse").innerHTML = P.pomeUse.map((u) => useMap[u] && D.items[useMap[u]] ? chip(useMap[u], u) : `<span class="tag-out">${esc(u)}</span>`).join("");

    const oer = () => {
      const rows = [["A", +$("#oerA").value, +$("#lossA").value], ["B", +$("#oerB").value, +$("#lossB").value]].map(([n, o, l]) => ({ n, o, l, t: o + l, e: o + l > 0 ? (o / (o + l)) * 100 : 0 }));
      const best = rows[0].e === rows[1].e ? null : rows[0].e > rows[1].e ? "A" : "B";
      const higher = rows[0].o === rows[1].o ? null : rows[0].o > rows[1].o ? "A" : "B";
      $("#oerOut").innerHTML = rows.map((r) => `<div class="oer-res ${best === r.n ? "best" : ""}">
          <span class="oer-tag">Pabrik ${r.n}</span>
          <div class="oer-bar"><i style="width:${(r.o / 30) * 100}%"></i><i class="loss" style="width:${(r.l / 30) * 100}%"></i></div>
          <div class="small">Total minyak <b>${nf(1).format(r.t)}%</b> · Efisiensi <b>${nf(1).format(r.e)}%</b></div>
        </div>`).join("") +
        `<p class="small">${best && higher && best !== higher ? `Pabrik ${higher} punya OER lebih tinggi, tetapi <b>Pabrik ${best} lebih efisien</b>. OER Pabrik ${higher} lebih tinggi karena buahnya lebih kaya minyak, bukan karena pengolahannya lebih baik. (Contoh dari Hong Wai Onn.)` : best ? `Pabrik ${best} lebih efisien memeras minyak dari buahnya.` : "Efisiensi keduanya sama."}</p>`;
    };
    ["oerA", "lossA", "oerB", "lossB"].forEach((k) => $("#" + k).addEventListener("input", oer));
    oer();
  }

  /* ---------------- Bab 6: KUMHS ---------------- */
  if ($("#kumhsRules")) {
    const R = [
      ["1", "Judul hanya petunjuk. Yang mengikat adalah teks pos dan Catatan.", "Catatan Bab 15 mengeluarkan asam lemak monokarboksilat industri dari Bab 15, sehingga PFAD tidak masuk 15.11 melainkan 38.23."],
      ["2(a)", "Barang yang belum lengkap atau belum dirakit diperlakukan seperti barang jadinya bila sudah punya karakter utamanya.", "Jarang dipakai untuk produk sawit."],
      ["2(b)", "Barang campuran atau barang dari beberapa bahan diselesaikan dengan aturan 3.", "Fatty matter, POME oil, dan heavy end adalah campuran asam lemak, ester, dan gliserida."],
      ["3(a)", "Pilih pos dengan uraian paling spesifik.", "Biodiesel disebut tegas di 38.26, lebih spesifik daripada 'produk kimia lainnya' 38.24."],
      ["3(b)", "Untuk campuran: ikuti komponen yang memberi karakter utama.", "POME oil dengan ALB 60% berkarakter asam lemak → 38.23."],
      ["3(c)", "Bila tetap seimbang: pilih pos dengan nomor urut paling akhir.", "ALB 48% vs gliserida 48% → 38.23 (lebih akhir dari 15.11)."],
      ["4", "Bila tak ada pos yang cocok: pilih pos barang yang paling mirip.", "Sangat jarang dipakai, karena hampir semua produk sawit punya pos yang menyebutnya."],
      ["5", "Kemasan yang lazim dipakai untuk suatu barang diklasifikasikan bersama barangnya.", "Minyak dalam drum atau flexibag tetap diklasifikasikan sebagai minyaknya."],
      ["6", "Di tingkat subpos, ulangi aturan yang sama, tetapi hanya membandingkan subpos yang setingkat.", "1511.10 (kasar) vs 1511.90 (lainnya, mis. olein &amp; RBDPO)."]
    ];
    $("#kumhsRules").innerHTML = R.map(([n, t, x]) => `<li><span class="rule-n">${n}</span><div><b>${t}</b><span class="rule-x">Contoh sawit: ${x}</span></div></li>`).join("");
  }

  /* ---------------- Bab 10: minyak residu ---------------- */
  if ($("#resFamily") && D.pks) {
    const FAM = [
      ["pome-oil", "Dikutip dari fat pit dan kolam awal pengolahan POME.", "Minyak dari kondensat rebusan, lumpur, dan air proses yang terbawa ke limbah."],
      ["hapor", "Dikutip dari kolam tahap lanjut.", "Lebih lama di kolam → ALB sangat tinggi (sering > 50%), coklat–hitam."],
      ["efb-oil", "Dari tandan kosong.", "Minyak yang terserap tandan saat sterilisasi, diperas atau diekstraksi kembali."],
      ["ha-palm-oil", "Diklaim dari brondolan / buah terlambat olah.", "ALB dan kotoran bisa sama dengan POME oil/HAPOR, sehingga sulit dibedakan dari hasil uji saja."]
    ];
    $("#resFamily").innerHTML = FAM.map(([id, src, ciri]) => {
      const it = D.items[id]; if (!it) return "";
      return `<article class="fam-card ${it.cat}">
        <h3>${esc(it.short || it.name)}</h3>
        <p class="fam-src"><b>Asal:</b> ${esc(src)}</p>
        <p class="small">${esc(ciri)}</p>
        <div class="fam-hs"><span class="code-pill">${esc(it.hs)}</span>${it.perm && it.perm !== "–" && it.perm !== "belum dicek" ? `<span class="small muted">Permenperin (pembanding): ${esc(it.perm)}</span>` : ""}</div>
        <button type="button" class="btn small" data-item="${id}">Detail &amp; alasan kode</button>
      </article>`;
    }).join("");
    $("#resTable").innerHTML = `<thead><tr><th>Parameter</th><th>Residu CP</th><th>Residu AP</th><th>CPO</th></tr></thead><tbody>${D.pks.residue.map((r) => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td><td><b>${esc(r[2])}</b></td><td class="muted">${esc(r[3])}</td></tr>`).join("")}</tbody>`;

    const ids = ["snCpo", "snPome", "snOg", "snOg2", "snExp"];
    const sanity = () => {
      let cpo = +$("#snCpo").value, pome = +$("#snPome").value, a = +$("#snOg").value, b = +$("#snOg2").value, ex = +$("#snExp").value;
      if (a > b) [a, b] = [b, a];
      $("#snCpoO").textContent = nf(2).format(cpo);
      $("#snPomeO").textContent = nf(1).format(pome);
      $("#snOgO").textContent = `${nf(2).format(a)}–${nf(2).format(b)}%`;
      $("#snExpO").textContent = nf(2).format(ex);
      const vol = cpo * pome;                 // juta m³ POME
      const lo = vol * a / 100 * 0.89, hi = vol * b / 100 * 0.89; // juta ton minyak
      const max = Math.max(hi, ex) * 1.08;
      const over = ex > hi;
      $("#snOut").innerHTML = `
        <div class="sn-row"><span>POME yang dihasilkan</span><b>${nf(1).format(vol)} juta m³</b></div>
        <div class="sn-bars">
          <div class="sn-lbl">Potensi minyak dari POME</div>
          <div class="sn-track"><i class="pot" style="left:${(lo / max) * 100}%;width:${((hi - lo) / max) * 100}%"></i><i class="pot-min" style="width:${(lo / max) * 100}%"></i></div>
          <div class="sn-val">${nf(2).format(lo)}–${nf(2).format(hi)} juta ton</div>
          <div class="sn-lbl">Dilaporkan diekspor</div>
          <div class="sn-track"><i class="exp ${over ? "over" : ""}" style="width:${(ex / max) * 100}%"></i></div>
          <div class="sn-val">${nf(2).format(ex)} juta ton</div>
        </div>
        <div class="verdict ${over ? "warn" : ""}">
          ${over
            ? `<span class="big">${nf(1).format(ex / hi)}–${nf(1).format(ex / Math.max(lo, 1e-9))}×</span><b>potensi teoretisnya</b><span class="small">Volume yang dilaporkan melampaui minyak yang secara fisik mungkin dikutip dari POME. Selisihnya patut diduga berasal dari minyak lain (mis. CPO mutu rendah, EFB oil, minyak brondolan) atau campuran/turunan, perlu pemeriksaan asal-usul dan uji lab.</span>`
            : `<span class="big">≤ potensi</span><b>masih dalam kisaran teoretis</b><span class="small">Volume ini masih mungkin berasal dari POME, tetapi tetap perlu dicocokkan dengan karakter hasil uji lab.</span>`}
        </div>`;
    };
    ids.forEach((k) => $("#" + k).addEventListener("input", sanity));
    sanity();
  }

  /* ---------------- pencarian global ---------------- */
  const gIn = $("#gSearch"), gOut = $("#gResults");
  const IDX = [];
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  ORDER.forEach((id) => IDX.push({ g: "Bab", label: PAGE[id].short.replace(/&amp;/g, "&"), sub: PAGE[id].title, key: norm(PAGE[id].short + " " + PAGE[id].title), act: () => { location.hash = "#" + id; } }));
  Object.entries(D.items).forEach(([id, it]) => IDX.push({ g: "Produk", label: it.name, sub: (it.alias || "") + (it.hs ? " · " + it.hs : ""), key: norm([it.name, it.short, it.alias, it.hs, id].join(" ")), act: () => UI.openItem && UI.openItem(id) }));
  Object.entries(D.processes || {}).forEach(([k, p]) => IDX.push({ g: "Proses", label: p.name, sub: (D.clusters[p.cluster] || {}).name || "", key: norm(p.name), act: () => window.FAME_TREE && window.FAME_TREE.showProc(k) }));
  (D.glos || []).forEach((g) => IDX.push({ g: "Istilah", label: g.t, sub: g.a || "", key: norm(g.t + " " + (g.a || "")), act: () => window.ISTILAH && window.ISTILAH.openGlos(g.t, gIn) }));
  $$("[data-faq]").forEach((el) => {
    const pg = el.closest(".page"); if (!pg) return;
    $$("details[id]", el).forEach((d) => {
      const q = $("summary", d).textContent, ans = $("p", d).textContent;
      IDX.push({ g: "Tanya-jawab", label: q, sub: PAGE[pg.id].short.replace(/&amp;/g, "&"), key: norm(q + " " + ans), act: () => { d.open = true; if (location.hash === "#" + d.id) route(); else location.hash = "#" + d.id; } });
    });
  });
  (window.LAB_IDX || []).forEach((x) => IDX.push(Object.assign({}, x, { key: norm(x.key) })));
  Object.entries(D.hsDict || {}).forEach(([k, v]) => IDX.push({ g: "Kode HS", label: k, sub: v.desc || "", key: norm(k + " " + k.replace(/\./g, "") + " " + (v.desc || "")), act: () => window.openHS && window.openHS(k, true) }));
  let hits = [], sel = 0;
  function search() {
    const q = norm(gIn.value.trim());
    if (!q) { gOut.hidden = true; gIn.setAttribute("aria-expanded", "false"); return; }
    const scored = [];
    IDX.forEach((e) => {
      const i = e.key.indexOf(q);
      if (i < 0) return;
      const lab = norm(e.label);
      const s = (lab === q ? 0 : lab.startsWith(q) ? 1 : i === 0 ? 2 : lab.includes(q) ? 3 : 5) + (e.g === "Kode HS" ? 0.5 : 0);
      scored.push([s, e]);
    });
    scored.sort((a, b) => a[0] - b[0] || a[1].label.length - b[1].label.length);
    const per = {}; hits = [];
    scored.forEach(([, e]) => { per[e.g] = (per[e.g] || 0) + 1; if (per[e.g] <= 5 && hits.length < 22) hits.push(e); });
    const GO = ["Bab", "Produk", "Istilah", "Tanya-jawab", "Proses", "Uji lab", "Kode HS"];
    hits.sort((a, b) => GO.indexOf(a.g) - GO.indexOf(b.g));
    sel = 0;
    let g = "";
    gOut.innerHTML = hits.length ? hits.map((e, i) => (e.g !== g ? `<div class="sr-g">${(g = e.g)}</div>` : "") +
      `<button type="button" class="sr-item${i === 0 ? " sel" : ""}" role="option" data-i="${i}"><span class="sr-l">${esc(e.label)}</span><span class="sr-s">${esc(e.sub.slice(0, 90))}</span></button>`).join("")
      : `<div class="sr-empty">Tidak ditemukan. Coba kata lain atau kode tanpa titik.</div>`;
    gOut.hidden = false; gIn.setAttribute("aria-expanded", "true");
  }
  function choose(i) {
    const e = hits[i]; if (!e) return;
    gOut.hidden = true; gIn.blur();
    e.act();
    gIn.value = "";
  }
  gIn.addEventListener("input", search);
  gIn.addEventListener("focus", () => gIn.value && search());
  gIn.addEventListener("keydown", (ev) => {
    const items = $$(".sr-item", gOut);
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault(); if (!items.length) return;
      sel = (sel + (ev.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach((b, i) => b.classList.toggle("sel", i === sel));
      // gulir di dalam daftar saja; scrollIntoView ikut menggeser halaman bila daftar terpotong layar
      const it = items[sel], top = it.offsetTop, bot = top + it.offsetHeight;
      if (top < gOut.scrollTop) gOut.scrollTop = top - 30;
      else if (bot > gOut.scrollTop + gOut.clientHeight) gOut.scrollTop = bot - gOut.clientHeight + 6;
    } else if (ev.key === "Enter") { ev.preventDefault(); choose(sel); }
    else if (ev.key === "Escape") { gOut.hidden = true; gIn.blur(); }
  });
  // mousedown hanya menahan fokus; pilihan dijalankan pada "click" agar tidak langsung
  // ditutup oleh penutup kartu istilah (yang mendengarkan click di fase capture)
  gOut.addEventListener("mousedown", (ev) => { if (ev.target.closest(".sr-item")) ev.preventDefault(); });
  gOut.addEventListener("click", (ev) => { const b = ev.target.closest(".sr-item"); if (b) { ev.stopPropagation(); choose(+b.dataset.i); } });
  gIn.addEventListener("blur", () => setTimeout(() => { gOut.hidden = true; }, 120));
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName) && !(document.activeElement.isContentEditable)) { ev.preventDefault(); gIn.focus(); }
  });

  // tinggi layar yang benar-benar terlihat (di ponsel berkurang saat papan ketik muncul)
  const vv = window.visualViewport;
  const setVvh = () => document.documentElement.style.setProperty("--vvh", (vv ? vv.height : innerHeight) + "px");
  setVvh(); (vv || window).addEventListener("resize", setVvh);

  /* Kolom saring di dalam bab: daftar di bawahnya memendek saat diketik. Bila pembaca sudah
     menggulir jauh, halaman yang memendek membuat browser menarik posisi gulir ke atas.
     Tahan tinggi bab selama menyaring; lepas saat pindah bab. */
  const mainEl = $("#main");
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!t.matches || !t.matches('input[type="search"], input[type="text"], input:not([type])') || !mainEl.contains(t)) return;
    const h = mainEl.offsetHeight;
    if (h > (parseFloat(mainEl.style.minHeight) || 0)) mainEl.style.minHeight = h + "px";
  }, true);
  window.addEventListener("hashchange", () => { mainEl.style.minHeight = ""; });

  window.APP = { show, route, PAGE, ORDER, current: () => current };
  route();
})();
