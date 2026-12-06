/*
 * PERAGA MOLEKUL 3D
 * Model bola-tongkat sederhana yang bisa diputar (seret), diperbesar (roda/cubit),
 * dan dibandingkan. Koordinat dibangun dari geometri ideal (panjang ikatan &
 * sudut tetrahedral), jadi bentuknya mendekati aslinya, bukan hasil kristalografi.
 */
(function () {
  "use strict";

  /* ---------- vektor ---------- */
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = (a) => Math.hypot(a[0], a[1], a[2]);
  const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const D2R = Math.PI / 180;

  /* ---------- pembangun molekul ---------- */
  function Mol() { this.a = []; this.b = []; }
  Mol.prototype.at = function (el, p, o = {}) { this.a.push({ el, p, ch: o.ch || 0, noH: !!o.noH }); return this.a.length - 1; };
  Mol.prototype.bd = function (i, j, o = 1) { this.b.push([i, j, o]); };

  // rantai karbon zigzag dalam bidang (u, w) dari titik awal; kinks: {k: "cis"|"trans"} ikatan rangkap antara C(k) dan C(k+1)
  function chain(m, start, prevIdx, n, u, w, dbl = {}, startHeading = 35.25) {
    const ids = [];
    let p = start, axis = 0, sgn = startHeading > 0 ? 1 : -1, prev = prevIdx;
    for (let i = 1; i <= n; i++) {
      const isD = dbl[i - 1] !== undefined; // ikatan dari C(i-1) ke C(i) rangkap?
      const h = (axis + sgn * 35.25) * D2R, L = prev == null ? 0 : isD ? 1.34 : 1.53;
      if (prev != null) p = add(p, add(mul(u, Math.cos(h) * L), mul(w, Math.sin(h) * L)));
      const id = m.at("C", p);
      if (prev != null) m.bd(prev, id, isD ? 2 : 1);
      ids.push(id); prev = id;
      if (dbl[i] === "cis") axis -= sgn * 58; // lekukan cis: rantai berbelok
      sgn = -sgn;
    }
    return ids;
  }

  // tambahkan atom H sesuai valensi dengan geometri tetrahedral / trigonal
  function addH(m) {
    const VAL = { C: 4, O: 2, N: 3 };
    const nb = m.a.map(() => []), ord = m.a.map(() => 0);
    m.b.forEach(([i, j, o]) => { nb[i].push(j); nb[j].push(i); ord[i] += o; ord[j] += o; });
    const N0 = m.a.length;
    for (let i = 0; i < N0; i++) {
      const A = m.a[i];
      if (A.noH || !VAL[A.el]) continue;
      const nH = VAL[A.el] - ord[i] + A.ch;
      if (nH <= 0) continue;
      const P = A.p, bl = A.el === "C" ? 1.09 : 0.97;
      const dirs = nb[i].map((j) => norm(sub(m.a[j].p, P)));
      let out = [];
      if (dirs.length === 0) { // molekul air
        out = [[Math.cos(52.25 * D2R), Math.sin(52.25 * D2R), 0], [-Math.cos(52.25 * D2R), Math.sin(52.25 * D2R), 0]];
      } else if (dirs.length === 1) {
        const d = mul(dirs[0], -1);
        const j = nb[i][0], far = nb[j].find((k) => k !== i);
        let ref = far != null ? sub(m.a[far].p, m.a[j].p) : [0, 0, 1];
        if (Math.abs(dot(norm(ref), d)) > 0.95) ref = [0, 1, 0];
        const p1 = norm(cross(d, ref)), p2 = norm(cross(d, p1));
        if (nH === 1) { // O–H: sudut ±109°
          out = [add(mul(d, Math.cos(70.5 * D2R)), mul(p2, Math.sin(70.5 * D2R)))];
        } else {
          for (let k = 0; k < nH; k++) { const t = (k * 120 + 60) * D2R; out.push(add(mul(d, 0.334), mul(add(mul(p1, Math.cos(t)), mul(p2, Math.sin(t))), 0.943))); }
        }
      } else if (dirs.length === 2) {
        const bis = mul(norm(add(dirs[0], dirs[1])), -1);
        if (nH === 1) out = [bis];
        else { const pp = norm(cross(dirs[0], dirs[1])); out = [add(mul(bis, 0.577), mul(pp, 0.816)), add(mul(bis, 0.577), mul(pp, -0.816))]; }
      } else if (dirs.length === 3) {
        out = [mul(norm(add(add(dirs[0], dirs[1]), dirs[2])), -1)];
      }
      out.slice(0, nH).forEach((d) => { const h = m.at("H", add(P, mul(norm(d), bl))); m.bd(i, h, 1); });
    }
    return m;
  }

  // kepala karboksil / ester pada C1 (rantai di bidang u-w, C1 di 'start')
  function acid(nC, dbl, head) {
    const m = new Mol(), u = [1, 0, 0], w = [0, 1, 0];
    const ids = chain(m, [0, 0, 0], null, nC, u, w, dbl, -35.25);
    const c1 = ids[0], c2p = m.a[ids[1]].p;
    const back = norm(sub([0, 0, 0], c2p));
    const rot = (v, deg) => { const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, 0]; };
    const o1 = m.at("O", mul(rot(back, 60), 1.21)); m.bd(c1, o1, 2);
    const o2p = mul(rot(back, -60), head === "soap" ? 1.26 : 1.34);
    const o2 = m.at("O", o2p, { ch: head === "soap" ? -1 : 0, noH: head !== "acid" });
    m.bd(c1, o2, 1);
    if (head === "ester") { const c = m.at("C", add(o2p, mul(rot(back, -120), 1.43))); m.bd(o2, c, 1); }
    if (head === "soap") m.at("Na", add(o2p, mul(rot(back, -100), 2.3)));
    return addH(m);
  }
  function alkane(n) { const m = new Mol(); chain(m, [0, 0, 0], null, n, [1, 0, 0], [0, 1, 0]); return addH(m); }
  function water() { const m = new Mol(); m.at("O", [0, 0, 0]); return addH(m); }
  function methanol() { const m = new Mol(); const c = m.at("C", [0, 0, 0]); const o = m.at("O", [1.43, 0, 0]); m.bd(c, o); return addH(m); }
  function h2() { const m = new Mol(); const a = m.at("H", [0, 0, 0]), b = m.at("H", [0.74, 0, 0]); m.bd(a, b); return m; }
  function naoh() { const m = new Mol(); m.at("Na", [-2.3, 0, 0]); m.at("O", [0, 0, 0], { ch: -1 }); return addH(m); }
  function co2() { const m = new Mol(); const c = m.at("C", [0, 0, 0]); m.bd(c, m.at("O", [-1.16, 0, 0]), 2); m.bd(c, m.at("O", [1.16, 0, 0]), 2); return m; }
  function methane() {
    const m = new Mol(); const c = m.at("C", [0, 0, 0]);
    [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].forEach((d) => m.bd(c, m.at("H", mul(norm(d), 1.09))));
    return m;
  }
  function ammonia() {
    const m = new Mol(); const n = m.at("N", [0, 0, 0]);
    [0, 120, 240].forEach((t) => m.bd(n, m.at("H", [0.95 * Math.cos(t * D2R), 0.95 * Math.sin(t * D2R), -0.37])));
    return m;
  }
  // alkohol: rantai n karbon, atom berikutnya di zigzag dijadikan oksigen (–OH di ujung)
  function alcohol(n) {
    const m = new Mol(); const ids = chain(m, [0, 0, 0], null, n + 1, [1, 0, 0], [0, 1, 0]);
    m.a[ids[n]].el = "O";
    return addH(m);
  }
  function glycerol() {
    const m = new Mol();
    const c = chain(m, [0, 0, 0], null, 3, [1, 0, 0], [0, 1, 0]);
    const o1 = m.at("O", [-1.24, 0.88, 0]); m.bd(c[0], o1);
    const o3 = m.at("O", [m.a[c[2]].p[0] + 1.24, 0.88, 0]); m.bd(c[2], o3);
    const p2 = m.a[c[1]].p, o2 = m.at("O", add(p2, [0, 0.83, 1.17])); m.bd(c[1], o2);
    return addH(m);
  }
  // trigliserida: tiga rantai asil di bidang sejajar, tulang gliserol di depan
  function triglyceride(chains) {
    const m = new Mol();
    const G = [[0, 0.75, 1.25], [0, 0, 0], [0, 0.75, -1.25]].map((p) => m.at("C", p));
    m.bd(G[0], G[1]); m.bd(G[1], G[2]);
    const Opos = [[0.9, 0.75, 2.35], [1.0, -1.0, 0], [0.9, 0.75, -2.35]];
    chains.forEach(([n, dbl], k) => {
      const o = m.at("O", Opos[k], { noH: true }); m.bd(G[k], o);
      const u = [1, 0, 0], w = [0, 1, 0];
      const c1p = add(Opos[k], add(mul(u, 1.34 * Math.cos(30 * D2R)), mul(w, 1.34 * Math.sin(30 * D2R))));
      const c1 = m.at("C", c1p); m.bd(o, c1);
      const od = m.at("O", add(c1p, [0, 1.21, 0])); m.bd(c1, od, 2);
      const c2p = add(c1p, add(mul(u, 1.52 * Math.cos(-30 * D2R)), mul(w, 1.52 * Math.sin(-30 * D2R))));
      const shifted = {}; Object.entries(dbl || {}).forEach(([i, t]) => { shifted[+i - 1] = t; });
      chain(m, c2p, c1, n - 1, u, w, shifted, 35.25);
    });
    return addH(m);
  }

  /* g = kelompok, mp = titik leleh, w = wujud pada ±25 °C, db = jumlah ikatan rangkap C=C */
  const TG = (a, b, c) => () => triglyceride([a, b, c]);
  const P16 = [16], S18 = [18], O18 = [18, { 9: "cis" }], E18 = [18, { 9: "trans" }];
  const MOLS = [
    // asam lemak
    { id: "laurat", g: "Asam lemak", name: "Asam laurat (C12:0)", f: "C₁₂H₂₄O₂", mp: "±44 °C", w: "padat", db: 0, make: () => acid(12, {}, "acid"),
      d: "Asam lemak utama minyak inti sawit (±48%). Jenuh dan pendek (12 karbon), sehingga titik lelehnya lebih rendah daripada palmitat. Rantai pendek inilah yang membuat minyak inti cocok untuk sabun berbusa banyak." },
    { id: "miristat", g: "Asam lemak", name: "Asam miristat (C14:0)", f: "C₁₄H₂₈O₂", mp: "±54 °C", w: "padat", db: 0, make: () => acid(14, {}, "acid"),
      d: "Jenuh, 14 karbon. Banyak di minyak inti sawit (±16%), sedikit di minyak sawit (±1%)." },
    { id: "palmitat", g: "Asam lemak", name: "Asam palmitat (C16:0)", f: "C₁₆H₃₂O₂", mp: "±63 °C", w: "padat", db: 0, make: () => acid(16, {}, "acid"),
      d: "Asam lemak utama sawit (±44%). Semua ikatan tunggal, sehingga rantainya lurus dan bisa tersusun rapat dengan rantai lain. Akibatnya titik lelehnya tinggi. Kepala –COOH di ujung yang membuatnya asam." },
    { id: "stearat", g: "Asam lemak", name: "Asam stearat (C18:0)", f: "C₁₈H₃₆O₂", mp: "±69 °C", w: "padat", db: 0, make: () => acid(18, {}, "acid"),
      d: "Jenuh, 18 karbon, lurus. Inilah hasil hidrogenasi penuh asam oleat: ikatan rangkapnya sudah dijenuhkan dua atom hidrogen. Bandingkan dengan oleat yang menekuk." },
    { id: "oleat", g: "Asam lemak", name: "Asam oleat (C18:1 cis)", f: "C₁₈H₃₄O₂", mp: "±13 °C", w: "cair", db: 1, make: () => acid(18, { 9: "cis" }, "acid"),
      d: "Asam lemak kedua terbanyak di sawit (±39%). Satu ikatan rangkap cis di antara karbon ke-9 dan ke-10 membuat rantai menekuk. Rantai yang bengkok tidak bisa tersusun rapat, sehingga oleat cair pada suhu ruang." },
    { id: "elaidat", g: "Asam lemak", name: "Asam elaidat (C18:1 trans)", f: "C₁₈H₃₄O₂", mp: "±44 °C", w: "padat", db: 1, make: () => acid(18, { 9: "trans" }, "acid"),
      d: "Rumus kimianya sama persis dengan oleat, hanya ikatan rangkapnya berbentuk trans. Rantainya tetap lurus seperti asam lemak jenuh sehingga lebih padat. Inilah contoh lemak trans yang terbentuk saat hidrogenasi parsial." },
    { id: "linoleat", g: "Asam lemak", name: "Asam linoleat (C18:2 cis)", f: "C₁₈H₃₂O₂", mp: "±−5 °C", w: "cair", db: 2, make: () => acid(18, { 9: "cis", 12: "cis" }, "acid"),
      d: "Dua ikatan rangkap cis (karbon 9 dan 12), jadi rantainya menekuk dua kali. Di sawit ±10%. Makin banyak ikatan rangkap, makin cair, tetapi juga makin mudah teroksidasi (tengik)." },
    { id: "linolenat", g: "Asam lemak", name: "Asam linolenat (C18:3 cis)", f: "C₁₈H₃₀O₂", mp: "±−11 °C", w: "cair", db: 3, make: () => acid(18, { 9: "cis", 12: "cis", 15: "cis" }, "acid"),
      d: "Tiga ikatan rangkap cis. Di sawit hanya ±0,3%, tetapi banyak di minyak kedelai dan biji rami. Paling cepat tengik di antara asam lemak umum." },
    // gliserida
    { id: "pop", g: "Trigliserida (minyak & lemak)", name: "Trigliserida POP", f: "C₅₃H₁₀₀O₆", mp: "±35 °C", w: "padat lunak", db: 1, make: TG(P16, O18, P16),
      d: "Trigliserida paling banyak di minyak sawit: palmitat-oleat-palmitat. Tulang gliserol di depan, tiga rantai asam lemak memanjang ke belakang seperti garpu. Rantai tengah (oleat) menekuk." },
    { id: "ppp", g: "Trigliserida (minyak & lemak)", name: "Tripalmitin (PPP)", f: "C₅₁H₉₈O₆", mp: "±66 °C", w: "padat", db: 0, make: TG(P16, P16, P16),
      d: "Tiga palmitat. Semua rantai lurus sehingga molekulnya bisa ditumpuk rapat seperti batang korek. Banyak di stearin sawit, bagian yang padat." },
    { id: "ooo", g: "Trigliserida (minyak & lemak)", name: "Triolein (OOO)", f: "C₅₇H₁₀₄O₆", mp: "±5 °C", w: "cair", db: 3, make: TG(O18, O18, O18),
      d: "Tiga oleat. Ketiga rantai menekuk sehingga molekul tidak bisa tersusun rapat: cair pada suhu ruang. Contoh minyak cair sebelum dihidrogenasi." },
    { id: "sss", g: "Trigliserida (minyak & lemak)", name: "Tristearin (SSS)", f: "C₅₇H₁₁₀O₆", mp: "±72 °C", w: "padat", db: 0, make: TG(S18, S18, S18),
      d: "Hasil hidrogenasi penuh triolein: enam atom hidrogen masuk, tiga ikatan rangkap hilang, semua rantai lurus. Lemak sangat keras, misalnya untuk hydrofat." },
    { id: "eee", g: "Trigliserida (minyak & lemak)", name: "Trielaidin (EEE)", f: "C₅₇H₁₀₄O₆", mp: "±42 °C", w: "padat", db: 3, make: TG(E18, E18, E18),
      d: "Rumusnya sama dengan triolein, tetapi ketiga ikatan rangkapnya trans. Rantai jadi lurus dan lemaknya padat. Contoh ekstrem lemak trans dari hidrogenasi parsial." },
    // hasil olahan
    { id: "fame", g: "Hasil olahan", name: "Metil palmitat (FAME)", f: "C₁₇H₃₄O₂", mp: "±30 °C", w: "padat lunak", db: 0, make: () => acid(16, {}, "ester"),
      d: "Satu molekul biodiesel. Rantainya sama dengan asam palmitat, tetapi ujungnya menjadi ester dengan gugus metil (–OCH₃). Masih ada dua atom oksigen. Molekulnya sepertiga trigliserida, karena itu jauh lebih encer." },
    { id: "metiloleat", g: "Hasil olahan", name: "Metil oleat (FAME)", f: "C₁₉H₃₆O₂", mp: "±−20 °C", w: "cair", db: 1, make: () => acid(18, { 9: "cis" }, "ester"),
      d: "FAME dari asam oleat. Karena menekuk, tetap cair pada suhu dingin. Biodiesel sawit kaya metil palmitat yang lurus, jadi lebih cepat keruh di udara dingin dibanding biodiesel kaya metil oleat." },
    { id: "hvo", g: "Hasil olahan", name: "Heksadekana (HVO)", f: "C₁₆H₃₄", mp: "±18 °C", w: "cair", db: 0, make: () => alkane(16),
      d: "Hidrokarbon murni: hanya karbon dan hidrogen, tanpa oksigen. Seperti inilah molekul HVO/diesel hijau dan juga komponen solar fosil. Hilangnya oksigen inilah yang membuat HVO masuk kelompok hidrokarbon, bukan ester." },
    { id: "setil", g: "Hasil olahan", name: "Setil alkohol (alkohol lemak C16)", f: "C₁₆H₃₄O", mp: "±49 °C", w: "padat", db: 0, make: () => alcohol(16),
      d: "Alkohol lemak: rantai 16 karbon dengan gugus –OH di ujung. Dibuat dari metil palmitat yang gugus esternya dijenuhkan hidrogen. Bahan pengental krim dan bahan baku surfaktan." },
    { id: "sabun", g: "Hasil olahan", name: "Natrium palmitat (sabun)", f: "C₁₆H₃₁NaO₂", mp: "terurai sebelum meleleh", w: "padat", db: 0, make: () => acid(16, {}, "soap"),
      d: "Sabun: kepala karboksilat bermuatan negatif dengan ion natrium (ungu) di dekatnya, ekornya rantai karbon. Kepala suka air, ekor suka minyak; karena itu sabun bisa mengangkat kotoran berminyak ke dalam air." },
    { id: "gliserol", g: "Hasil olahan", name: "Gliserol", f: "C₃H₈O₃", mp: "±18 °C", w: "cair kental", db: 0, make: glycerol,
      d: "Tiga karbon, masing-masing membawa satu gugus –OH. Tiga gugus –OH inilah tempat tiga asam lemak menempel dalam trigliserida. Banyaknya –OH membuat gliserol manis, kental, dan larut dalam air." },
    // molekul kecil
    { id: "air", g: "Molekul kecil & bahan penolong", name: "Air", f: "H₂O", mp: "0 °C", w: "cair", db: 0, make: water,
      d: "Satu oksigen mengikat dua hidrogen dengan sudut ±104,5°, bukan lurus. Bentuk bengkok ini membuat air polar, sehingga tidak bercampur dengan minyak yang nonpolar." },
    { id: "metanol", g: "Molekul kecil & bahan penolong", name: "Metanol", f: "CH₃OH", mp: "±−98 °C", w: "cair", db: 0, make: methanol,
      d: "Alkohol paling sederhana. Inilah yang menggantikan gliserol pada transesterifikasi, sehingga terbentuk metil ester." },
    { id: "etanol", g: "Molekul kecil & bahan penolong", name: "Etanol", f: "C₂H₅OH", mp: "±−114 °C", w: "cair", db: 0, make: () => alcohol(2),
      d: "Alkohol dua karbon. Dibuat dengan fermentasi gula, misalnya gula dari serat tandan kosong. Bisa dicampur ke bensin." },
    { id: "naoh", g: "Molekul kecil & bahan penolong", name: "Natrium hidroksida (soda kaustik)", f: "NaOH", mp: "±318 °C", w: "padat", db: 0, make: naoh,
      d: "Basa kuat. Ion natrium (ungu, bermuatan +) berpasangan dengan ion hidroksida (O–H, bermuatan −). Dipakai untuk menyabunkan minyak dan menetralkan asam lemak bebas." },
    { id: "h2", g: "Molekul kecil & bahan penolong", name: "Hidrogen", f: "H₂", mp: "±−259 °C", w: "gas", db: 0, make: h2,
      d: "Molekul paling kecil: dua atom hidrogen dengan satu ikatan. Dipakai di hidrogenasi, pembuatan alkohol lemak, dan kilang HVO." },
    { id: "propana", g: "Molekul kecil & bahan penolong", name: "Propana", f: "C₃H₈", mp: "±−188 °C", w: "gas", db: 0, make: () => alkane(3),
      d: "Gas tiga karbon. Muncul di kilang HVO karena tulang gliserol ikut dijenuhkan hidrogen. Bisa dipakai sebagai bahan bakar gas." },
    { id: "metana", g: "Molekul kecil & bahan penolong", name: "Metana", f: "CH₄", mp: "±−182 °C", w: "gas", db: 0, make: methane,
      d: "Satu karbon dengan empat hidrogen ke empat sudut tetrahedron (sudut ±109,5°). Komponen utama biogas dari kolam POME." },
    { id: "co2", g: "Molekul kecil & bahan penolong", name: "Karbon dioksida", f: "CO₂", mp: "menyublim ±−78 °C", w: "gas", db: 0, make: co2,
      d: "Satu karbon dengan dua ikatan rangkap ke oksigen, lurus 180°. Ikut terbentuk di biogas dan di salah satu jalur kilang HVO." },
    { id: "amonia", g: "Molekul kecil & bahan penolong", name: "Amonia", f: "NH₃", mp: "±−78 °C", w: "gas", db: 0, make: ammonia,
      d: "Nitrogen dengan tiga hidrogen, berbentuk piramida pendek. Direaksikan dengan asam lemak untuk membuat nitril, lalu amina lemak." }
  ];

  const PRESETS = [
    ["stearat", "oleat", "Jenuh vs tak jenuh (C18:0 vs C18:1)"],
    ["oleat", "elaidat", "Cis vs trans"],
    ["ooo", "sss", "Sebelum vs sesudah hidrogenasi"],
    ["ooo", "eee", "Hidrogenasi parsial (lemak trans)"],
    ["oleat", "linoleat", "1 vs 2 ikatan rangkap"],
    ["laurat", "stearat", "Rantai pendek vs panjang"],
    ["pop", "fame", "Minyak vs biodiesel"],
    ["fame", "hvo", "FAME vs HVO"],
    ["palmitat", "sabun", "Asam lemak vs sabun"]
  ];

  /* ---------- tampilan ---------- */
  const COL = { C: "#5b6168", H: "#f2f2ee", O: "#e0452e", N: "#3b6fd1", Na: "#9b6ad6" };
  const RB = { C: 0.36, H: 0.22, O: 0.38, N: 0.37, Na: 0.6 };      // bola-tongkat
  const RV = { C: 1.7, H: 1.2, O: 1.52, N: 1.55, Na: 2.27 };       // isi ruang (van der Waals)
  const NAMA = { C: "karbon", H: "hidrogen", O: "oksigen", N: "nitrogen", Na: "natrium" };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const cache = {};
  const geom = (mol) => {
    if (!cache[mol.id]) {
      const m = mol.make(), ps = m.a.map((a) => a.p);
      const center = [0, 1, 2].map((k) => (Math.min(...ps.map((p) => p[k])) + Math.max(...ps.map((p) => p[k]))) / 2);
      cache[mol.id] = { atoms: m.a, bonds: m.b, center, R: Math.max(...ps.map((p) => len(sub(p, center)))) + 1.6 };
    }
    return cache[mol.id];
  };

  /* Pasang peraga di elemen mana saja. opt.ids = daftar molekul (bawaan: semua); opt.start; opt.cmp = [a, b]. */
  function mount(host, opt = {}) {
    if (host._m3) { if (opt.start) { host._m3.single(); host._m3.load(opt.start); } return host._m3; }
    const full = !opt.ids;
    const LIST = full ? MOLS.slice() : opt.ids.map((id) => MOLS.find((m) => m.id === id)).filter(Boolean);
    const options = () => {
      const groups = [...new Set(LIST.map((m) => m.g))];
      return groups.map((g) => `<optgroup label="${esc(g)}">${LIST.filter((m) => m.g === g).map((m) => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}</optgroup>`).join("");
    };
    host.innerHTML = `
      <div class="m3-top">
        <div class="m3-sels">
          <label class="m3-sel"><span>Molekul</span><select class="m3-pick" data-v="0">${options()}</select></label>
          <label class="m3-sel m3-sel2" hidden><span>dibandingkan dengan</span><select class="m3-pick" data-v="1">${options()}</select></label>
        </div>
        <div class="m3-btns">
          <button type="button" class="btn small" data-m3="cmp" aria-pressed="false">Bandingkan</button>
          <button type="button" class="btn small" data-m3="mode" aria-pressed="false">Isi ruang</button>
          <button type="button" class="btn small" data-m3="h" aria-pressed="true">Hidrogen</button>
          <button type="button" class="btn small" data-m3="spin" aria-pressed="true">Putar otomatis</button>
          <button type="button" class="btn small" data-m3="reset">Ulang</button>
        </div>
      </div>
      ${full ? `<div class="m3-presets"><span class="m3-plab">Bandingkan cepat:</span>${PRESETS.map(([a, b, t]) => `<button type="button" class="chip" data-m3p="${a},${b}">${esc(t)}</button>`).join("")}</div>` : ""}
      <div class="m3-stages">
        <div class="m3-stage"><canvas class="m3-c" aria-label="Model molekul 3D; seret untuk memutar"></canvas><span class="m3-tag"></span><span class="m3-hint">Seret untuk memutar · roda/cubit untuk memperbesar</span></div>
        <div class="m3-stage" hidden><canvas class="m3-c" aria-label="Model molekul pembanding; seret untuk memutar"></canvas><span class="m3-tag"></span></div>
      </div>
      <div class="m3-info"></div>`;

    const stages = [...host.querySelectorAll(".m3-stage")], picks = [...host.querySelectorAll(".m3-pick")];
    const V = stages.map((el, i) => ({ el, cv: el.querySelector("canvas"), tag: el.querySelector(".m3-tag"), pick: picks[i], mol: null }));
    V.forEach((v) => { v.ctx = v.cv.getContext("2d"); });
    const info = host.querySelector(".m3-info");
    const st = { yaw: -0.5, pitch: 0.35, zoom: 1, mode: "ball", h: true, spin: true, cmp: false };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) st.spin = false;
    host.querySelector('[data-m3="spin"]').setAttribute("aria-pressed", String(st.spin));

    const ensure = (mol) => {
      if (LIST.includes(mol)) return;
      LIST.push(mol); picks.forEach((p) => p.insertAdjacentHTML("beforeend", `<option value="${mol.id}">${esc(mol.name)}</option>`));
    };
    function load(i, id) {
      const mol = MOLS.find((m) => m.id === id) || LIST[0];
      ensure(mol);
      V[i].mol = mol; V[i].g = geom(mol); V[i].pick.value = mol.id; V[i].tag.textContent = mol.name;
      renderInfo(); drawAll();
    }
    function setCmp(on) {
      st.cmp = on;
      host.classList.toggle("is-cmp", on);
      host.querySelector('[data-m3="cmp"]').setAttribute("aria-pressed", String(on));
      host.querySelector(".m3-sel2").hidden = !on; stages[1].hidden = !on;
      if (on && !V[1].mol) load(1, (LIST.find((m) => m !== V[0].mol) || LIST[0]).id);
      host.querySelectorAll("[data-m3p]").forEach((b) => b.classList.toggle("is-on", on && b.dataset.m3p === V[0].mol.id + "," + V[1].mol.id));
      renderInfo(); resize();
    }
    const nAtom = (v) => v.g.atoms.length;
    const keyOf = (els) => `<div class="m3-key">${els.map((e) => `<span><i style="background:${COL[e]}"></i>${NAMA[e]}</span>`).join("")}</div>`;
    function renderInfo() {
      const a = V[0];
      if (!a.mol) return;
      if (!st.cmp || !V[1].mol) {
        info.innerHTML = `<p class="m3-f"><b>${esc(a.mol.name)}</b> · ${a.mol.f} · ${nAtom(a)} atom · titik leleh ${a.mol.mp}</p><p>${esc(a.mol.d)}</p>${keyOf([...new Set(a.g.atoms.map((x) => x.el))])}`;
        return;
      }
      const b = V[1], row = (lab, x, y) => `<tr><th scope="row">${lab}</th><td>${x}</td><td>${y}</td></tr>`;
      const same = a.mol.f === b.mol.f && a.mol.id !== b.mol.id;
      info.innerHTML = `<div class="table-wrap plain"><table class="m3-tab"><thead><tr><th></th><th>${esc(a.mol.name)}</th><th>${esc(b.mol.name)}</th></tr></thead><tbody>
        ${row("Rumus kimia", a.mol.f, b.mol.f)}
        ${row("Jumlah atom", nAtom(a), nAtom(b))}
        ${row("Ikatan rangkap C=C", a.mol.db, b.mol.db)}
        ${row("Titik leleh", a.mol.mp, b.mol.mp)}
        ${row("Wujud pada ±25 °C", a.mol.w, b.mol.w)}
      </tbody></table></div>
      ${same ? `<p class="m3-note">Rumus kimianya sama persis. Yang berbeda hanya bentuk ruangnya, dan itu saja sudah cukup untuk mengubah titik leleh.</p>` : ""}
      <p><b>${esc(a.mol.name)}.</b> ${esc(a.mol.d)}</p><p><b>${esc(b.mol.name)}.</b> ${esc(b.mol.d)}</p>
      ${keyOf([...new Set([...a.g.atoms, ...b.g.atoms].map((x) => x.el))])}`;
    }

    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      V.forEach((v) => { const r = v.cv.getBoundingClientRect(); if (!r.width) return; v.cv.width = Math.round(r.width * dpr); v.cv.height = Math.round(r.height * dpr); v.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); });
      drawAll();
    }
    function drawAll() {
      const on = st.cmp ? V.filter((v) => v.mol) : [V[0]];
      if (!on[0] || !on[0].mol) return;
      const R = Math.max(...on.map((v) => v.g.R));     // skala sama supaya ukurannya bisa dibandingkan
      on.forEach((v) => draw(v, R));
    }
    function draw(v, Rs) {
      const { cv, ctx } = v, { atoms, bonds, center } = v.g;
      const W = cv.clientWidth, H = cv.clientHeight;
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
      const S = (Math.min(W, H * 1.35) / 2) / Rs * st.zoom;
      const proj = atoms.map((a) => {
        const p = sub(a.p, center);
        const x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy;
        const y2 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp;
        const f = 1 + z2 / (Rs * 6);
        return { x: W / 2 + x1 * S * f, y: H / 2 - y2 * S * f, z: z2, f };
      });
      const vis = (i) => st.h || atoms[i].el !== "H";
      const items = [], R = st.mode === "ball" ? RB : RV;
      atoms.forEach((a, i) => { if (vis(i)) items.push({ t: 0, i, z: proj[i].z }); });
      if (st.mode === "ball") bonds.forEach(([i, j, o]) => { if (vis(i) && vis(j)) items.push({ t: 1, i, j, o, z: (proj[i].z + proj[j].z) / 2 - 0.05 }); });
      items.sort((a, b) => a.z - b.z);
      const dark = document.documentElement.dataset.theme === "dark" || (document.documentElement.dataset.theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
      items.forEach((it) => {
        if (it.t === 1) {
          const A = proj[it.i], B = proj[it.j], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
          const dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, px = -dy / L, py = dx / L;
          const wdt = Math.max(1.5, S * 0.13 * ((A.f + B.f) / 2));
          const offs = it.o === 1 ? [0] : it.o === 2 ? [-wdt * 0.75, wdt * 0.75] : [-wdt, 0, wdt];
          offs.forEach((k) => {
            ctx.lineCap = "round"; ctx.lineWidth = it.o === 1 ? wdt : wdt * 0.6;
            ctx.strokeStyle = COL[atoms[it.i].el]; ctx.beginPath(); ctx.moveTo(A.x + px * k, A.y + py * k); ctx.lineTo(mx + px * k, my + py * k); ctx.stroke();
            ctx.strokeStyle = COL[atoms[it.j].el]; ctx.beginPath(); ctx.moveTo(mx + px * k, my + py * k); ctx.lineTo(B.x + px * k, B.y + py * k); ctx.stroke();
          });
        } else {
          const a = atoms[it.i], P = proj[it.i], r = R[a.el] * S * P.f;
          const g = ctx.createRadialGradient(P.x - r * 0.35, P.y - r * 0.35, r * 0.1, P.x, P.y, r);
          g.addColorStop(0, "#ffffff"); g.addColorStop(0.25, COL[a.el]); g.addColorStop(1, shade(COL[a.el], dark ? 0.45 : 0.6));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); ctx.fill();
          if (a.el === "H") { ctx.strokeStyle = "rgba(0,0,0,.18)"; ctx.lineWidth = 0.6; ctx.stroke(); }
          if (a.el === "Na" || a.ch) { ctx.fillStyle = "#fff"; ctx.font = `700 ${Math.max(9, r * 0.9)}px system-ui`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(a.el === "Na" ? "+" : "−", P.x, P.y + 0.5); }
        }
      });
    }

    /* ---------- interaksi (kedua kanvas berputar bersama) ---------- */
    let drag = null, pinch = null, raf = null, last = 0, inView = false;
    const ptrs = new Map();
    V.forEach(({ cv }) => {
      cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); drag = [e.clientX, e.clientY]; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
      cv.addEventListener("pointermove", (e) => {
        if (!ptrs.has(e.pointerId)) return;
        ptrs.set(e.pointerId, [e.clientX, e.clientY]);
        if (ptrs.size === 2 && pinch) { const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); st.zoom = Math.min(4, Math.max(0.5, st.zoom * d / pinch)); pinch = d; drawAll(); return; }
        if (!drag) return;
        st.yaw += (e.clientX - drag[0]) * 0.01; st.pitch = Math.max(-1.5, Math.min(1.5, st.pitch + (e.clientY - drag[1]) * 0.01));
        drag = [e.clientX, e.clientY]; drawAll();
      });
      const up = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) drag = null; };
      cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
      cv.addEventListener("wheel", (e) => { e.preventDefault(); st.zoom = Math.min(4, Math.max(0.5, st.zoom * (e.deltaY < 0 ? 1.1 : 0.9))); drawAll(); }, { passive: false });
    });
    function tick(t) {
      raf = null;
      if (st.spin && !drag && inView && !document.hidden) { st.yaw += Math.min(50, t - last) * 0.0005; drawAll(); }
      last = t;
      if (st.spin && inView) raf = requestAnimationFrame(tick);
    }
    const kick = () => { if (!raf && st.spin && inView) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    new IntersectionObserver((es) => { inView = es[0].isIntersecting; if (inView) { resize(); kick(); } }).observe(host);

    host.addEventListener("click", (e) => {
      const p = e.target.closest("[data-m3p]");
      if (p) { const [a, b] = p.dataset.m3p.split(","); load(0, a); load(1, b); setCmp(true); return; }
      const b = e.target.closest("[data-m3]"); if (!b) return;
      const k = b.dataset.m3;
      if (k === "cmp") { setCmp(!st.cmp); return; }
      if (k === "mode") { st.mode = st.mode === "ball" ? "fill" : "ball"; b.setAttribute("aria-pressed", String(st.mode === "fill")); }
      if (k === "h") { st.h = !st.h; b.setAttribute("aria-pressed", String(st.h)); }
      if (k === "spin") { st.spin = !st.spin; b.setAttribute("aria-pressed", String(st.spin)); kick(); }
      if (k === "reset") { st.yaw = -0.5; st.pitch = 0.35; st.zoom = 1; }
      drawAll();
    });
    picks.forEach((p, i) => p.addEventListener("change", () => { load(i, p.value); if (st.cmp) setCmp(true); }));
    window.addEventListener("resize", resize);
    document.addEventListener("pagechange", () => setTimeout(resize, 30));

    load(0, opt.start || (opt.cmp && opt.cmp[0]) || LIST[0].id);
    if (opt.cmp) { load(1, opt.cmp[1]); setCmp(true); }
    return (host._m3 = { load: (id) => load(0, id), single: () => { if (st.cmp) setCmp(false); }, compare: (a, b) => { load(0, a); load(1, b); setCmp(true); } });
  }
  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
  }
  const main = document.getElementById("mol3d");
  if (main) mount(main, { cmp: ["stearat", "oleat"] });
  window.MOL3D = { mount, MOLS, list: MOLS.map((m) => m.id) };
})();
