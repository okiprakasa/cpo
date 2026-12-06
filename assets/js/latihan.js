/* =========================================================
   Latihan: bank soal (sebagian besar dibuat otomatis dari data situs)
   dan pemutar soal. Jenis: pilihan ganda (mc), benar/salah (tf),
   mengurutkan (order), menjodohkan (match), isian angka (num).
   Kemajuan disimpan di localStorage pada perangkat pengguna.
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA;
  const host = document.getElementById("latihanApp");
  if (!host) return;

  /* ---------- utilitas ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = (seed) => { let a = hash(String(seed)); return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const shuffle = (arr, r = Math.random) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const first = (t, n = 1) => { const p = String(t || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý0-9"(])/); return p.slice(0, n).join(" "); };
  const name = (id) => (D.items[id] && (D.items[id].short || D.items[id].name)) || id;
  const full = (id) => (D.items[id] && D.items[id].name) || id;
  const hsOk = (h) => { const x = String(h || "").trim(); return /^(ex\s*)?\d{2}\.\d{2}|^(ex\s*)?\d{4}\.\d{2}/.test(x) && !/[\/,;]| atau /.test(x); };
  const heading = (h) => { const m = String(h).replace(/^ex\s*/, "").match(/^(\d{2})\.?(\d{2})/); return m ? m[1] + m[2] : null; };
  const chap = (h) => { const x = heading(h); return x ? x.slice(0, 2) : null; };
  const nf = (v) => new Intl.NumberFormat("id-ID", { maximumFractionDigits: v >= 100 ? 0 : 1 }).format(v);
  const PAGE_OF_CLU = { hulu: "pks", rafinasi: "pabrikref", inti: "pabrikkcp", oleo: "pabrikoleo", turunan: "pabrikoleo", energi: "pabrikbio", pangan: "pohon", fito: "pohon", biomassa: "pohon" };
  const tagItem = (id, extra = {}) => { const it = D.items[id] || {}; return Object.assign({ items: [id], hs: hsOk(it.hs) ? [chap(it.hs)] : [], clu: it.cluster ? [it.cluster] : [], page: PAGE_OF_CLU[it.cluster] || "pohon" }, extra); };

  const BANK = [];
  const add = (q) => { if (q && !BANK.some((x) => x.id === q.id)) BANK.push(q); };
  const ITEMS = Object.keys(D.items).filter((id) => D.items[id] && D.items[id].name);
  const WITH_HS = ITEMS.filter((id) => hsOk(D.items[id].hs));

  /* ---------- 1. produk → kode HS (pilihan ganda) ---------- */
  WITH_HS.forEach((id) => {
    const it = D.items[id], r = rng("hs" + id), h = heading(it.hs);
    const pool = shuffle(WITH_HS.filter((x) => x !== id && heading(D.items[x].hs) !== h), r);
    const opts = [it.hs.trim()], heads = new Set([h]);
    for (const x of pool) { const hx = heading(D.items[x].hs); if (!heads.has(hx)) { heads.add(hx); opts.push(D.items[x].hs.trim()); } if (opts.length === 4) break; }
    if (opts.length < 4) return;
    const o = shuffle(opts, r);
    add({ id: "hs-" + id, type: "mc", q: `Kode HS yang paling tepat untuk ${full(id)} adalah…`, o, a: o.indexOf(it.hs.trim()),
      e: `${name(id)}: ${it.hs.trim()}. ${it.hsNote || ""}${it.hn ? " " + it.hn : ""}`, tags: tagItem(id, { topic: "kode" }) });
  });

  /* ---------- 2. produk → proses (pilihan ganda) ---------- */
  const PROCS = Object.keys(D.processes || {});
  ITEMS.forEach((id) => {
    const it = D.items[id], pr = it.proc && D.processes[it.proc];
    if (!pr || it.cat === "bahan" || it.cat === "penolong") return;
    const r = rng("pr" + id);
    const others = shuffle(PROCS.filter((k) => k !== it.proc && D.processes[k].name !== pr.name), r).slice(0, 3).map((k) => D.processes[k].name);
    if (others.length < 3) return;
    const o = shuffle([pr.name, ...others], r);
    add({ id: "pr-" + id, type: "mc", q: `${full(id)} terutama dihasilkan dari proses…`, o, a: o.indexOf(pr.name),
      e: `${pr.name}. ${first(it.what, 2)}`, tags: tagItem(id, { topic: "proses" }) });
  });

  /* ---------- 3. kode HS → produk (pilihan ganda) ---------- */
  Object.entries(D.hsDict || {}).forEach(([k, v]) => {
    if (k.length < 7 || !(v.p && v.p.length)) return;
    const ok = v.p.filter((id) => D.items[id]); if (!ok.length) return;
    const r = rng("hp" + k), h = k.replace(/\./g, "").slice(0, 4), ans = name(ok[0]);
    const others = shuffle(WITH_HS.filter((x) => heading(D.items[x].hs) !== h && !ok.includes(x)), r).map(name).filter((n, i, a) => n !== ans && a.indexOf(n) === i).slice(0, 3);
    if (others.length < 3) return;
    const o = shuffle([ans, ...others], r);
    add({ id: "hp-" + k, type: "mc", q: `Produk mana yang masuk kode ${k}?`, o, a: o.indexOf(ans),
      e: `${k}: ${v.desc}.${v.note ? " " + v.note : ""}`, tags: { items: ok, hs: [k.slice(0, 2)], clu: ok.map((x) => D.items[x].cluster).filter(Boolean), page: "kamus", topic: "kode" } });
  });

  /* ---------- 4. benar/salah: produk di Bab HS tertentu ---------- */
  const CHAPS = [...new Set(WITH_HS.map((id) => chap(D.items[id].hs)))];
  const chapName = (c) => (D.chapters && D.chapters[c] && D.chapters[c].short) || (D.hsDict[c] && first(D.hsDict[c].desc).slice(0, 50)) || "";
  WITH_HS.forEach((id) => {
    const it = D.items[id], c = chap(it.hs), r = rng("tf" + id), truth = r() < 0.5;
    const c2 = truth ? c : shuffle(CHAPS.filter((x) => x !== c), r)[0];
    if (!c2) return;
    add({ id: "tf-" + id, type: "tf", q: `${full(id)} diklasifikasikan di Bab ${c2}${chapName(c2) ? ` (${chapName(c2).toLowerCase()})` : ""}.`, a: truth,
      e: `${truth ? "Benar" : "Salah"}. ${name(id)} masuk ${it.hs.trim()}. ${it.hsNote || ""}`, tags: tagItem(id, { topic: "kode" }) });
  });

  /* ---------- 5. istilah: arti (pilihan ganda) & menjodohkan ---------- */
  const GL = (D.glos || []).filter((g) => g.t && g.d && g.d.length > 40);
  const defOf = (g) => { let d = first(g.d); const words = g.t.split(/[\s&(),·/]+/).filter((w) => w.length > 3); words.forEach((w) => { d = d.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "…"); }); return d.length > 220 ? d.slice(0, 217) + "…" : d; };
  const byCat = {};
  GL.forEach((g) => (byCat[g.c || "dasar"] = byCat[g.c || "dasar"] || []).push(g));
  GL.forEach((g) => {
    const r = rng("gl" + g.t), pool = byCat[g.c || "dasar"].length >= 4 ? byCat[g.c || "dasar"] : GL;
    const others = shuffle(pool.filter((x) => x !== g), r).slice(0, 3);
    if (others.length < 3) return;
    const ans = defOf(g), o = shuffle([ans, ...others.map(defOf)], r);
    if (new Set(o).size < 4) return;
    add({ id: "gl-" + g.t, type: "mc", q: `Apa arti istilah "${g.t}"?`, o, a: o.indexOf(ans), e: `${g.t}${g.a ? " (" + g.a + ")" : ""}: ${first(g.d, 2)}`,
      tags: { items: (g.r || []).filter((x) => D.items[x]), hs: [], clu: [], page: "glosarium", topic: "istilah" } });
  });
  Object.entries(byCat).forEach(([c, arr]) => {
    const list = shuffle(arr, rng("mg" + c));
    for (let i = 0; i + 4 <= list.length; i += 4) {
      const set = list.slice(i, i + 4);
      add({ id: `mg-${c}-${i / 4}`, type: "match", q: "Jodohkan setiap istilah dengan artinya.", pairs: set.map((g) => [g.t, defOf(g)]),
        e: set.map((g) => `${g.t}: ${first(g.d)}`).join(" "), tags: { items: [], hs: [], clu: [], page: "glosarium", topic: "istilah" } });
    }
  });

  /* ---------- 6. menjodohkan produk ↔ kode HS, per klaster ---------- */
  Object.keys(D.clusters || {}).forEach((k) => {
    const ids = shuffle(WITH_HS.filter((id) => D.items[id].cluster === k), rng("mh" + k));
    const sets = []; let cur = [], used = new Set();
    ids.forEach((id) => { const h = heading(D.items[id].hs); if (!used.has(h)) { cur.push(id); used.add(h); } if (cur.length === 4) { sets.push(cur); cur = []; used = new Set(); } });
    sets.forEach((set, i) => add({ id: `mh-${k}-${i}`, type: "match", q: "Jodohkan setiap produk dengan kode HS-nya.", pairs: set.map((id) => [name(id), D.items[id].hs.trim()]),
      e: set.map((id) => `${name(id)} → ${D.items[id].hs.trim()}: ${first(D.items[id].hsNote)}`).join(" "),
      tags: { items: set, hs: [...new Set(set.map((id) => chap(D.items[id].hs)))], clu: [k], page: PAGE_OF_CLU[k] || "pohon", topic: "kode" } }));
  });

  /* ---------- 7. mengurutkan stasiun pabrik ---------- */
  const PLANTS = [["pks", "pabrik kelapa sawit", D.pks && D.pks.stations], ["pabrikkcp", "pabrik minyak inti", D.pabrik && D.pabrik.kcp.stations],
    ["pabrikref", "refinery", D.pabrik && D.pabrik.ref.stations], ["pabrikbio", "pabrik biodiesel", D.pabrik && D.pabrik.bio.stations], ["pabrikoleo", "pabrik oleokimia", D.pabrik && D.pabrik.oleo.stations]];
  PLANTS.forEach(([pg, nm, st]) => {
    if (!st) return;
    const names = st.map((s) => s.name);
    const wins = names.length <= 6 ? [0] : Array.from({ length: Math.ceil((names.length - 5) / 2) + 1 }, (_, i) => Math.min(i * 2, names.length - 5));
    [...new Set(wins)].forEach((s0) => {
      const seq = names.length <= 6 ? names : names.slice(s0, s0 + 5);
      add({ id: `or-${pg}-${s0}`, type: "order", q: `Urutkan tahap di ${nm} berikut dari yang paling awal.`, items: seq,
        e: "Urutan yang benar: " + seq.join(" → ") + ".", tags: { items: [], hs: [], clu: [], page: pg, topic: "proses" } });
    });
  });

  /* ---------- 8. isian angka dari rendemen ---------- */
  if (window.RANTAI) window.RANTAI.S.forEach((s) => s.o.forEach(([id, lo, mid, hi]) => {
    add({ id: `nu-${s.id}-${id}`, type: "num", q: `Di ${s.name.toLowerCase()}, dari 1.000 ton ${name(s.from)}, kira-kira berapa ton ${name(id)} yang dihasilkan?`, unit: "ton",
      ans: [lo * 1000 * 0.9, hi * 1000 * 1.1], mid: mid * 1000,
      e: `Kisaran khas ${nf(lo * 1000)}–${nf(hi * 1000)} ton, nilai tengah ±${nf(mid * 1000)} ton. Jawaban dalam kisaran itu (dengan kelonggaran 10%) dianggap tepat. Coba variasinya di Kalkulator.`,
      tags: tagItem(id, { page: s.href.startsWith("#pabrik") || s.href === "#pks" ? s.href.slice(1) : "hitung", topic: "angka" }) });
  }));

  /* ---------- 9. reaksi: bolak-balik atau searah; jodohkan ---------- */
  const RX = (window.ILUS && window.ILUS.RX) || [];
  RX.forEach((x) => {
    const r = rng("rx" + x.id), askRev = r() < 0.5, truth = askRev ? x.dir === 2 : x.dir !== 2;
    add({ id: "rx-" + x.id, type: "tf", q: `${x.name}: reaksi ini ${askRev ? "bolak-balik (bisa berbalik arah dan berhenti di titik setimbang)" : "praktis berjalan satu arah (searah)"}.`, a: truth,
      e: `${truth ? "Benar" : "Salah"}. ${x.name} ${x.dir === 2 ? "adalah reaksi bolak-balik" : "praktis searah"}. ${x.where || ""}`, tags: { items: [], hs: [], clu: [], page: "kimia", topic: "kimia" } });
  });
  shuffle(RX, rng("mrx")).forEach((x, i, a) => {
    if (i % 4 || i + 4 > a.length) return;
    const set = a.slice(i, i + 4);
    add({ id: "mx-" + i / 4, type: "match", q: "Jodohkan setiap reaksi dengan uraian katanya.", pairs: set.map((y) => [y.name, y.word]),
      e: set.map((y) => `${y.name}: ${y.word}.`).join(" "), tags: { items: [], hs: [], clu: [], page: "kimia", topic: "kimia" } });
  });

  /* ---------- 10. soal bab yang ditulis tangan (kuis.js) ---------- */
  Object.entries(window.KUIS || {}).forEach(([pg, qs]) => qs.forEach((x, i) => add({ id: `kq-${pg}-${i}`, type: "mc", q: x.q, o: x.o, a: x.a, e: x.e, tags: { items: [], hs: [], clu: [], page: pg, topic: "konsep" } })));

  /* ---------- 11. soal konsep tambahan ---------- */
  const T = (page, topic, hs = []) => ({ items: [], hs, clu: [], page, topic });
  [
    { id: "x-hs-urut", type: "order", q: "Urutkan tingkat kode HS dari yang paling umum ke paling rinci.", items: ["Bab (2 digit)", "Pos (4 digit)", "Subpos (6 digit)", "Pos tarif nasional (8 digit)"], e: "Bab → Pos → Subpos → Pos tarif. Enam digit pertama seragam di seluruh dunia; digit ke-7 dan ke-8 ditetapkan di tingkat ASEAN (AHTN) dan dipakai dalam BTKI.", tags: T("hs", "kode") },
    { id: "x-kumhs-urut", type: "order", q: "Urutkan langkah memilih kode untuk barang campuran seperti fatty matter.", items: ["Baca teks pos dan Catatan Bab/Bagian (KUMHS 1)", "Pilih pos yang uraiannya paling spesifik (KUMHS 3a)", "Bila masih ragu, ikuti komponen yang memberi karakter utama (KUMHS 3b)", "Bila tetap seimbang, pilih pos dengan nomor paling akhir (KUMHS 3c)", "Ulangi di tingkat subpos (KUMHS 6)"], e: "KUMHS dipakai berurutan: aturan berikutnya hanya dipakai bila aturan sebelumnya belum menyelesaikan.", tags: T("hs", "kode") },
    { id: "x-ref-urut", type: "order", q: "Urutkan tahap pengolahan dari TBS sampai olein.", items: ["Sterilisasi TBS di PKS", "Pengempaan dan klarifikasi menjadi CPO", "Degumming dan pemucatan", "Deodorisasi menjadi RBDPO", "Fraksinasi menjadi olein dan stearin"], e: "Buah direbus dan dipres di PKS menjadi CPO, CPO dimurnikan di refinery menjadi RBDPO, lalu RBDPO difraksinasi.", tags: T("pabrikref", "proses", ["15"]) },
    { id: "x-fm-1", type: "mc", q: "Fatty matter hasil uji: asam lemak bebas 62%, metil ester 20%, gliserida 15%, lain-lain 3%. Kode yang paling mungkin?", o: ["3823.19.90", "3826.00.90", "1511.90", "3824.99.99"], a: 0, e: "Asam lemak bebas mendominasi sehingga karakter utamanya asam lemak (KUMHS 3b). Catatan 1 Bab 15 mengeluarkan asam lemak dari Bab 15; pos 38.23 menyebutnya tegas; bukan stearat/oleat murni dan bukan PFAD → 3823.19.90.", tags: T("fatty", "kode", ["38"]) },
    { id: "x-fm-2", type: "mc", q: "Light end dengan metil ester 85%, banyak warna dan kotoran, tidak memenuhi syarat bahan bakar. Kode yang paling mungkin?", o: ["3826.00.21", "3824.99.99", "3823.19.20", "2710.19"], a: 1, e: "Dominan metil ester, tetapi bukan berjenis bahan bakar sehingga tidak memenuhi definisi biodiesel (Catatan 7 Bab 38). Bukan asam lemak (38.23) dan bukan senyawa tunggal (Bab 29), jadi masuk pos sisa 3824.99.99.", tags: T("fatty", "kode", ["38"]) },
    { id: "x-fm-3", type: "mc", q: "Metil ester sawit dengan kadar ester 97,2% yang lolos uji SNI 7182. Kode yang paling tepat?", o: ["3826.00.21", "3826.00.22", "3824.99.99", "3826.00.90"], a: 0, e: "Biodiesel metil ester sawit dengan kadar alkil ester 96,5% sampai 98% → 3826.00.21. Di atas 98% → 3826.00.22.", tags: T("peta", "kode", ["38"]) },
    { id: "x-fm-4", type: "tf", q: "Nama dagang 'fatty matter' sudah cukup untuk menentukan kode HS-nya.", a: false, e: "Salah. Nama yang sama dipakai untuk aliran berbeda isi. Kode ditentukan komposisi hasil uji laboratorium (KUMHS 3b) dan, untuk metil ester, sifat bahan bakarnya.", tags: T("fatty", "kode", ["38"]) },
    { id: "x-27-1", type: "tf", q: "Campuran B40 (40% biodiesel, 60% solar) diklasifikasikan di pos 27.10 karena solarnya masih lebih banyak.", a: false, e: "Salah. 27.10 hanya untuk campuran dengan minyak bumi ≥ 70% menurut berat. B40 mengandung minyak bumi ±59% berat, jadi masuk 38.26. Batasnya jatuh sekitar B29.", tags: T("hitung", "kode", ["27", "38"]) },
    { id: "x-pome-1", type: "mc", q: "Pada 2023 ekspor POME dan HAPOR tercatat ±4,87 juta ton, sedangkan residu wajar diperkirakan ±300 ribu ton. Apa kesimpulan yang tepat?", o: ["Pasti terjadi penyelundupan", "Ada indikasi kuat CPO ikut tercampur; perlu pemeriksaan dan uji laboratorium", "PKS di Indonesia sangat boros", "Angka residu wajar pasti salah"], a: 1, e: "Uji kewajaran volume memberi sinyal, bukan bukti. Pembuktian memerlukan uji ALB, karoten, DOBI, dan penelusuran asal barang.", tags: T("residu", "konsep", ["15", "38"]) },
    { id: "x-pome-2", type: "mc", q: "Minyak residu dengan ALB 63% dan karoten 130 ppm paling mungkin masuk…", o: ["1511.10 (CPO)", "38.23 (asam lemak industri)", "15.22 (residu pengolahan lemak) atau 38.23, tergantung komposisi rinci", "2306.60 (bungkil inti)"], a: 2, e: "ALB tinggi menunjukkan karakter asam lemak sehingga 38.23 sering dipilih, tetapi klasifikasi pastinya bergantung pada komposisi lengkap dan Catatan Penjelasan. Yang jelas ia bukan CPO biasa (ALB CPO 2–5%).", tags: T("residu", "kode", ["15", "38"]) },
    { id: "x-ref-1", type: "mc", q: "RBDPO dan olein tetap masuk pos 15.11 karena…", o: ["Masih trigliserida: pemurnian dan fraksinasi tidak mengubah molekulnya", "Harganya masih dekat dengan CPO", "Masih berwarna merah", "Belum dikemas"], a: 0, e: "Proses fisik dan ringan tidak mengubah susunan kimia. Bedanya di subpos: 1511.10 kasar, 1511.90 lainnya (dimurnikan/difraksinasi).", tags: T("pabrikref", "kode", ["15"]) },
    { id: "x-hyd-1", type: "mc", q: "Minyak sawit yang dihidrogenasi pindah dari 15.11 ke…", o: ["15.16", "38.23", "15.18", "29.15"], a: 0, e: "Pos 15.16 menyebut lemak dan minyak yang dihidrogenasi, diinteresterifikasi, direesterifikasi, atau dielaidinisasi. Karena molekulnya diubah, ia keluar dari 15.11.", tags: T("pohon", "kode", ["15"]) },
    { id: "x-gly-1", type: "mc", q: "Gliserin kasar (±80%) dan gliserin murni (≥ 99,5%) masing-masing masuk…", o: ["1520.00 dan 2905.45", "2905.45 dan 1520.00", "3823.70 dan 2905.45", "1520.00 dan 3824.99"], a: 0, e: "Pos 15.20 untuk gliserol mentah, air gliserol, dan larutan alkali gliserol. Gliserol yang sudah murni adalah senyawa tunggal di Bab 29 (2905.45).", tags: T("pabrikoleo", "kode", ["15", "29"]) },
    { id: "x-stear-1", type: "mc", q: "Asam stearat komersial (campuran C16/C18) dan asam stearat dengan kemurnian ≥ 90% masing-masing masuk…", o: ["3823.11 dan 2915.70", "2915.70 dan 3823.11", "1511.90 dan 3823.11", "3823.19 dan 3823.11"], a: 0, e: "Asam lemak industri (campuran) di 38.23. Bila kemurniannya ≥ 90% atas berat kering, ia senyawa tunggal di Bab 29.", tags: T("pabrikoleo", "kode", ["29", "38"]) },
    { id: "x-pke-1", type: "tf", q: "Bungkil inti sawit hasil pres (PKE) dan hasil ekstraksi pelarut (PKM) masuk subpos yang sama.", a: true, e: "Benar. Keduanya residu padat ekstraksi minyak dari inti sawit, subpos 2306.60. Cara ekstraksi tidak mengubah pos.", tags: T("pabrikkcp", "kode", ["23"]) },
    { id: "x-eudr-1", type: "tf", q: "Kewajiban uji tuntas EUDR ditentukan dari daftar kode HS di lampiran regulasinya.", a: true, e: "Benar. Barang yang terkena didaftar menurut kode HS, misalnya 15.11, 15.13, 2306.60, 2905.45, dan 38.23. Klasifikasi menentukan kewajiban.", tags: T("olahan", "konsep") },
    { id: "x-alb-1", type: "mc", q: "Mengapa CPO dengan ALB tinggi menghasilkan RBDPO lebih sedikit di refinery?", o: ["ALB menguap di deodorizer menjadi PFAD, sehingga bagian yang tersisa sebagai RBDPO berkurang", "ALB terserap bentonit", "ALB membuat warna lebih gelap saja", "ALB berubah menjadi stearin"], a: 0, e: "Rendemen RBDPO kira-kira 100 dikurangi (ALB × 1,1–1,3) dikurangi kotoran dan kehilangan.", tags: T("pabrikref", "angka") },
    { id: "x-num-oer", type: "num", q: "Sebuah PKS mengolah 60.000 ton TBS dengan OER 21%. Berapa ton CPO yang dihasilkan?", unit: "ton", ans: [12500, 12700], mid: 12600, e: "60.000 × 21% = 12.600 ton.", tags: T("pks", "angka") },
    { id: "x-num-b", type: "num", q: "Untuk membuat 100 ton biodiesel dari RBDPO, kira-kira berapa ton metanol yang benar-benar ikut bereaksi?", unit: "ton", ans: [9.5, 12.5], mid: 11, e: "Kebutuhan reaksi ±10–12 kg metanol per 100 kg minyak; untuk ±100 ton biodiesel diperlukan ±103 ton minyak, jadi ±11 ton metanol. Yang diumpankan sekitar dua kali lipat, sisanya dipulihkan.", tags: T("pabrikbio", "angka") },
    { id: "x-lewis-1", type: "mc", q: "Berapa pasangan elektron bebas pada atom oksigen dalam molekul air (H₂O)?", o: ["0", "1", "2", "3"], a: 2, e: "Oksigen punya 6 elektron terluar; 2 dipakai untuk dua ikatan O–H, 4 sisanya membentuk 2 pasangan bebas. Pasangan bebas inilah yang membuat air bengkok dan polar.", tags: T("kimia", "kimia") },
    { id: "x-polar-1", type: "mc", q: "Mengapa lapisan gliserol turun ke bawah dan lapisan metil ester naik ke atas setelah transesterifikasi?", o: ["Gliserol polar dan lebih berat (±1,26 g/cm³), ester nonpolar dan lebih ringan (±0,88 g/cm³), dan keduanya tidak saling larut", "Gliserol bermuatan listrik", "Ester lebih panas", "Karena katalis menarik gliserol"], a: 0, e: "Zat polar dan nonpolar sukar saling melarutkan; perbedaan massa jenis membuat keduanya memisah menjadi dua lapisan.", tags: T("kimia", "kimia") },
    { id: "x-ikat-1", type: "order", q: "Urutkan dari tarikan yang paling kuat ke paling lemah (secara umum).", items: ["Ikatan kovalen", "Ikatan ion (dalam kristal)", "Ikatan hidrogen", "Gaya van der Waals"], e: "Ikatan kovalen dan ion mengikat atom di dalam molekul atau kristal. Ikatan hidrogen dan van der Waals hanya tarikan antarmolekul, jauh lebih lemah. Urutan kovalen vs ion bisa berbeda per zat; yang penting dua yang terakhir jauh lebih lemah.", tags: T("kimia", "kimia") },
    { id: "x-minyak-1", type: "tf", q: "Minyak sawit dan minyak bumi sama-sama tersusun dari trigliserida.", a: false, e: "Salah. Minyak sawit adalah trigliserida (ester gliserol dan asam lemak) yang mengandung oksigen. Minyak bumi adalah campuran hidrokarbon (hanya karbon dan hidrogen). Karena itu kodenya pun beda: Bab 15 vs Bab 27.", tags: T("bahan", "konsep", ["15", "27"]) },
    { id: "x-hvo-1", type: "mc", q: "Apa beda utama green diesel (HVO) dan biodiesel (FAME)?", o: ["HVO adalah hidrokarbon tanpa oksigen hasil reaksi dengan hidrogen; FAME adalah ester yang mengandung oksigen", "Keduanya sama, hanya beda nama", "HVO dibuat dari minyak bumi", "FAME dibuat dengan hidrogen"], a: 0, e: "HVO kimianya mirip solar (hidrokarbon), sehingga umumnya diklasifikasikan bersama bahan bakar minyak di Bab 27, sedangkan FAME di 38.26.", tags: T("pabrikbio", "konsep", ["27", "38"]) }
  ].forEach(add);

  /* ---------- filter & pilihan soal ---------- */
  const KEY = "latihan-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (st) => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  let ST = load();

  const TYPE_NAME = { mc: "Pilihan ganda", tf: "Benar / salah", order: "Mengurutkan", match: "Menjodohkan", num: "Isian angka" };
  const TOPIC_NAME = { kode: "Kode HS", proses: "Proses", istilah: "Istilah", angka: "Angka & rendemen", kimia: "Kimia", konsep: "Konsep" };
  const PAGES = [...document.querySelectorAll("section.page")].filter((s) => BANK.some((q) => q.tags.page === s.id)).map((s) => [s.id, s.dataset.short]);
  const els = {
    focus: host.querySelector("#ltFocus"), item: host.querySelector("#ltItem"), types: host.querySelector("#ltTypes"), n: host.querySelector("#ltN"),
    info: host.querySelector("#ltInfo"), start: host.querySelector("#ltStart"), stage: host.querySelector("#ltStage"), reset: host.querySelector("#ltReset")
  };
  els.focus.innerHTML = `<option value="all">Semua soal</option>
    <optgroup label="Per jenis materi">${Object.entries(TOPIC_NAME).map(([k, v]) => `<option value="t:${k}">${v}</option>`).join("")}</optgroup>
    <optgroup label="Per bab situs">${PAGES.map(([id, s]) => `<option value="p:${id}">${s.replace(/&amp;/g, "&")}</option>`).join("")}</optgroup>
    <optgroup label="Per klaster produk">${Object.entries(D.clusters).map(([k, c]) => `<option value="c:${k}">${esc(c.name)}</option>`).join("")}</optgroup>
    <optgroup label="Per Bab HS">${CHAPS.sort().map((c) => `<option value="h:${c}">Bab ${c}${chapName(c) ? " · " + esc(chapName(c)) : ""}</option>`).join("")}</optgroup>`;
  const itemIds = [...new Set(BANK.flatMap((q) => q.tags.items))].filter((id) => D.items[id]).sort((a, b) => name(a).localeCompare(name(b), "id"));
  els.item.innerHTML = `<option value="">Semua produk</option>` + itemIds.map((id) => `<option value="${id}">${esc(name(id))}</option>`).join("");
  els.types.innerHTML = Object.entries(TYPE_NAME).map(([k, v]) => `<label class="check lt-type"><input type="checkbox" value="${k}" checked><span>${v} <span class="muted" data-cnt="${k}"></span></span></label>`).join("");

  function pool() {
    const f = els.focus.value, it = els.item.value, ty = new Set([...els.types.querySelectorAll("input:checked")].map((x) => x.value));
    return BANK.filter((q) => {
      if (!ty.has(q.type)) return false;
      if (it && !q.tags.items.includes(it)) return false;
      if (f === "all") return true;
      const [k, v] = f.split(":");
      return k === "t" ? q.tags.topic === v : k === "p" ? q.tags.page === v : k === "c" ? q.tags.clu.includes(v) : k === "h" ? q.tags.hs.includes(v) : true;
    });
  }
  function info() {
    const P = pool(), done = P.filter((q) => ST[q.id] && ST[q.id][2] === 1).length;
    const allDone = BANK.filter((q) => ST[q.id] && ST[q.id][2] === 1).length;
    els.info.innerHTML = `Bank soal: <b>${BANK.length}</b> soal. Sesuai pilihan: <b>${P.length}</b> soal, sudah dijawab benar terakhir kali: <b>${done}</b>. Total dikuasai: <b>${allDone}</b> dari ${BANK.length}.`;
    Object.keys(TYPE_NAME).forEach((k) => { const el = els.types.querySelector(`[data-cnt="${k}"]`); if (el) el.textContent = "(" + BANK.filter((q) => q.type === k).length + ")"; });
    els.start.disabled = !P.length;
  }
  [els.focus, els.item, els.types].forEach((e) => e.addEventListener("change", info));
  els.reset.addEventListener("click", () => { if (confirm("Hapus catatan kemajuan latihan di perangkat ini?")) { ST = {}; save(ST); info(); } });

  /* prioritas: belum pernah → terakhir salah → sisanya */
  function pick(P, n) {
    const score = (q) => { const s = ST[q.id]; return !s ? 0 : s[2] === 0 ? 1 : 2; };
    return shuffle(P).sort((a, b) => score(a) - score(b)).slice(0, n);
  }

  /* ---------- pemutar ---------- */
  let RUN = null;
  els.start.addEventListener("click", () => begin(pick(pool(), +els.n.value)));
  function begin(list) { RUN = { list, i: 0, ok: 0, wrong: [] }; show(); els.stage.scrollIntoView({ behavior: "smooth", block: "start" }); }

  function show() {
    const R = RUN, q = R.list[R.i];
    if (!q) return finish();
    let body = "";
    if (q.type === "mc") body = `<div class="lt-o">${shuffleOpts(q).map(([t, j]) => `<button type="button" data-j="${j}">${esc(t)}</button>`).join("")}</div>`;
    else if (q.type === "tf") body = `<div class="lt-o lt-tf"><button type="button" data-tf="1">Benar</button><button type="button" data-tf="0">Salah</button></div>`;
    else if (q.type === "order") { const sh = shuffle(q.items); if (sh.join() === q.items.join()) sh.reverse(); body = `<ol class="lt-order">${sh.map((t) => `<li data-t="${esc(t)}"><span>${esc(t)}</span><span class="lt-mv"><button type="button" data-mv="-1" aria-label="Naikkan">↑</button><button type="button" data-mv="1" aria-label="Turunkan">↓</button></span></li>`).join("")}</ol><button type="button" class="btn primary lt-check">Periksa urutan</button>`; }
    else if (q.type === "match") { const rights = shuffle(q.pairs.map((p) => p[1])); body = `<div class="lt-match">${q.pairs.map((p, k) => `<div class="lt-mrow"><b>${esc(p[0])}</b><select data-k="${k}"><option value="">Pilih pasangannya…</option>${rights.map((r) => `<option>${esc(r)}</option>`).join("")}</select></div>`).join("")}</div><button type="button" class="btn primary lt-check">Periksa pasangan</button>`; }
    else if (q.type === "num") body = `<div class="lt-num"><input type="number" step="any" inputmode="decimal" aria-label="Jawaban"> <span>${esc(q.unit || "")}</span> <button type="button" class="btn primary lt-check">Periksa</button></div>`;
    els.stage.innerHTML = `<div class="card lt-card">
      <div class="lt-top"><span class="lt-prog">Soal ${R.i + 1} dari ${R.list.length}</span><span class="lt-kind">${TYPE_NAME[q.type]} · ${TOPIC_NAME[q.tags.topic] || ""}</span></div>
      <div class="lt-bar"><i style="width:${(R.i / R.list.length) * 100}%"></i></div>
      <p class="lt-q">${esc(q.q)}</p>${body}
      <div class="lt-fb" hidden></div>
    </div>`;
  }
  function shuffleOpts(q) { return shuffle(q.o.map((t, j) => [t, j])); }

  function verdict(q, ok, detail) {
    const R = RUN; const s = ST[q.id] || [0, 0, 0]; s[0]++; if (ok) s[1]++; s[2] = ok ? 1 : 0; ST[q.id] = s; save(ST);
    if (ok) R.ok++; else R.wrong.push(q);
    const fb = els.stage.querySelector(".lt-fb");
    fb.hidden = false; fb.className = "lt-fb " + (ok ? "is-ok" : "is-no");
    fb.innerHTML = `<p class="lt-v">${ok ? "Tepat." : "Belum tepat."}</p>${detail || ""}<p>${esc(q.e)}</p>
      <button type="button" class="btn primary lt-next">${R.i + 1 < R.list.length ? "Soal berikutnya →" : "Lihat hasil"}</button>`;
    els.stage.querySelectorAll(".lt-card button:not(.lt-next), .lt-card select, .lt-card input").forEach((b) => (b.disabled = true));
    fb.querySelector(".lt-next").focus({ preventScroll: true });
  }

  els.stage.addEventListener("click", (ev) => {
    if (!RUN) return;
    const q = RUN.list[RUN.i], card = els.stage.querySelector(".lt-card"), t = ev.target.closest("button");
    if (!t || !card || t.disabled) return;
    if (t.classList.contains("lt-next")) { RUN.i++; show(); return; }
    if (t.dataset.again != null) { begin(shuffle(RUN.wrong)); return; }
    if (t.dataset.new != null) { RUN = null; els.stage.innerHTML = ""; host.scrollIntoView({ behavior: "smooth" }); return; }
    if (q.type === "mc" && t.dataset.j != null) {
      const j = +t.dataset.j; card.querySelectorAll("[data-j]").forEach((b) => { if (+b.dataset.j === q.a) b.classList.add("ok"); });
      if (j !== q.a) t.classList.add("no");
      verdict(q, j === q.a, j === q.a ? "" : `<p class="small">Jawaban yang benar: <b>${esc(q.o[q.a])}</b></p>`);
    } else if (q.type === "tf" && t.dataset.tf != null) {
      const v = t.dataset.tf === "1"; card.querySelector(`[data-tf="${q.a ? 1 : 0}"]`).classList.add("ok"); if (v !== q.a) t.classList.add("no");
      verdict(q, v === q.a);
    } else if (t.dataset.mv) {
      const li = t.closest("li"), d = +t.dataset.mv;
      if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
      if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
    } else if (t.classList.contains("lt-check")) {
      if (q.type === "order") {
        const got = [...card.querySelectorAll(".lt-order li")].map((li) => li.dataset.t);
        card.querySelectorAll(".lt-order li").forEach((li, k) => li.classList.add(li.dataset.t === q.items[k] ? "ok" : "no"));
        const ok = got.join("|") === q.items.join("|");
        verdict(q, ok, ok ? "" : `<ol class="small lt-correct">${q.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`);
      } else if (q.type === "match") {
        const sels = [...card.querySelectorAll(".lt-match select")];
        if (sels.some((s) => !s.value)) { card.querySelector(".lt-check").textContent = "Lengkapi semua pasangan dulu"; return; }
        let ok = true; sels.forEach((s) => { const good = s.value === q.pairs[+s.dataset.k][1]; s.closest(".lt-mrow").classList.add(good ? "ok" : "no"); if (!good) ok = false; });
        verdict(q, ok, ok ? "" : `<ul class="small lt-correct">${q.pairs.map((p) => `<li><b>${esc(p[0])}</b> → ${esc(p[1])}</li>`).join("")}</ul>`);
      } else if (q.type === "num") {
        const inp = card.querySelector(".lt-num input"), v = parseFloat(String(inp.value).replace(/\./g, "").replace(",", "."));
        if (!isFinite(v)) { inp.focus(); return; }
        const ok = v >= q.ans[0] && v <= q.ans[1];
        verdict(q, ok, `<p class="small">Jawaban Anda ${nf(v)} ${esc(q.unit || "")}; kisaran yang diterima ${nf(q.ans[0])}–${nf(q.ans[1])}.</p>`);
      }
    }
  });
  els.stage.addEventListener("keydown", (ev) => { if (ev.key === "Enter" && ev.target.matches(".lt-num input")) { const b = els.stage.querySelector(".lt-check"); if (b) b.click(); } });

  function finish() {
    const R = RUN, pct = Math.round((R.ok / R.list.length) * 100);
    els.stage.innerHTML = `<div class="card lt-card lt-end">
      <p class="lt-score"><b>${R.ok}</b> dari ${R.list.length} benar (${pct}%)</p>
      <p>${pct >= 85 ? "Sangat baik. Coba topik lain atau jenis soal yang lebih sulit seperti mengurutkan dan menjodohkan." : pct >= 60 ? "Cukup baik. Ulangi soal yang salah supaya pemahamannya melekat." : "Tidak apa-apa: membaca penjelasan soal yang salah adalah cara belajar yang paling cepat. Ulangi sekarang."}</p>
      ${R.wrong.length ? `<h4>Soal yang perlu diulang</h4><ul class="small">${R.wrong.map((q) => `<li>${esc(q.q)}</li>`).join("")}</ul>
      <button type="button" class="btn primary" data-again>Ulangi ${R.wrong.length} soal yang salah</button>` : ""}
      <button type="button" class="btn" data-new>Atur latihan baru</button>
    </div>`;
    info();
  }

  info();
  window.LATIHAN = { BANK };
})();
