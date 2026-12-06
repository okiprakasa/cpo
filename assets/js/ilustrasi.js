/*
 * ILUSTRASI KIMIA & PROSES
 * Piktogram molekul sederhana (bukan struktur kimia sebenarnya) supaya pembaca
 * awam bisa "melihat" reaksi: gliserol = batang biru, asam lemak = ekor zigzag,
 * gugus asam = bulatan merah, metil = kotak hijau, air = bulatan biru muda.
 * Ilustrasi dirender ke elemen <figure data-illus="nama"> dan <div data-rx="id">.
 */
(function () {
  "use strict";
  const C = {
    gly: "var(--c-penolong)", tail: "var(--c-bahan)", tail2: "var(--c-samping)", acid: "#c0392b",
    me: "var(--c-utama)", water: "#4a90c2", na: "var(--c-antara)", ink: "var(--ink)", muted: "var(--muted)", line: "var(--line)"
  };
  let uid = 0;
  // id marker panah dibuat unik per SVG: marker di halaman yang tersembunyi tidak ikut tergambar
  const uniq = (html) => { const u = ++uid; return html.replace(/\brx([ah])\b/g, "rx$1" + u); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* ---------- primitif ---------- */
  // ekor asam lemak: zigzag mendatar; kink = ada ikatan rangkap cis (ekor menekuk)
  function zig(x, y, n, o = {}) {
    const step = o.step || 8, amp = o.amp || 3.2, col = o.col || C.tail, w = o.w || 2.6;
    const pts = [];
    let cx = x, cy = y, dir = 1, dy = 0;
    for (let i = 0; i <= n; i++) {
      pts.push(`${cx.toFixed(1)},${(cy + (i % 2 ? -amp : amp)).toFixed(1)}`);
      if (o.kink && i === Math.floor(n / 2)) dy = o.kinkDy || 4.5;
      cx += step * dir; cy += dy;
    }
    let s = `<polyline points="${pts.join(" ")}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (o.kink) {
      const k = Math.floor(n / 2), kx = x + k * step, ky = y + (k % 2 ? -amp : amp);
      s += `<circle cx="${kx}" cy="${ky}" r="3.2" fill="none" stroke="${C.ink}" stroke-width="1" opacity=".55"/>`;
    }
    return { s, endX: cx - step, endY: cy - dy };
  }
  const backbone = (x, y, h = 46) => `<rect x="${x}" y="${y - h / 2}" width="12" height="${h}" rx="4" fill="${C.gly}"/>`;
  const oh = (x, y) => `<line x1="${x}" y1="${y}" x2="${x + 9}" y2="${y}" stroke="${C.gly}" stroke-width="2"/><circle cx="${x + 11}" cy="${y}" r="2.6" fill="none" stroke="${C.gly}" stroke-width="1.6"/>`;
  const esterDot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${C.ink}"/>`;

  /* ---------- molekul (masing-masing mengembalikan lebar & svg, berpusat di y) ---------- */
  const N = 6; // segmen ekor
  function glyceride(x, y, tails) { // tails: array 3 item: null (=OH) atau {col, kink}
    let s = backbone(x, y);
    [-16, 0, 16].forEach((dy, i) => {
      const t = tails[i];
      if (!t) s += oh(x + 12, y + dy);
      else { s += esterDot(x + 14, y + dy) + zig(x + 17, y + dy, N, t).s; }
    });
    return s;
  }
  const M = {
    TG: { w: 66, lab: "trigliserida", d: (x, y, o) => glyceride(x, y, o.tails || [{}, {}, {}]) },
    DG: { w: 66, lab: "digliserida", d: (x, y) => glyceride(x, y, [{}, null, {}]) },
    MG: { w: 66, lab: "monogliserida", d: (x, y) => glyceride(x, y, [{}, null, null]) },
    GLY: { w: 26, lab: "gliserol", d: (x, y) => backbone(x, y) + oh(x + 12, y - 16) + oh(x + 12, y) + oh(x + 12, y + 16) },
    FFA: { w: 64, lab: "asam lemak", d: (x, y, o) => zig(x, y, N, o).s + `<circle cx="${x + N * 8 + 7}" cy="${y + (N % 2 ? -3.2 : 3.2)}" r="5.5" fill="${C.acid}"/>` },
    ME: { w: 62, lab: "metil ester", d: (x, y) => zig(x, y, N).s + `<rect x="${x + N * 8 + 2}" y="${y + 3.2 - 5}" width="10" height="10" rx="2" fill="${C.me}"/>` },
    MEOH: { w: 20, lab: "metanol", d: (x, y) => `<rect x="${x + 1}" y="${y - 5}" width="10" height="10" rx="2" fill="${C.me}"/>` + `<line x1="${x + 11}" y1="${y}" x2="${x + 16}" y2="${y}" stroke="${C.gly}" stroke-width="2"/>` },
    H2O: { w: 18, lab: "air", d: (x, y) => `<circle cx="${x + 8}" cy="${y}" r="6.5" fill="${C.water}"/>` },
    NAOH: { w: 20, lab: "NaOH", d: (x, y) => `<circle cx="${x + 9}" cy="${y}" r="7.5" fill="${C.na}"/><text x="${x + 9}" y="${y + 3}" text-anchor="middle" class="mini-w">Na</text>` },
    ACID: { w: 22, lab: "asam kuat", d: (x, y) => `<circle cx="${x + 10}" cy="${y}" r="7.5" fill="${C.acid}" opacity=".75"/><text x="${x + 10}" y="${y + 3}" text-anchor="middle" class="mini-w">H⁺</text>` },
    SALT: { w: 20, lab: "garam", d: (x, y) => `<rect x="${x + 2}" y="${y - 6}" width="13" height="12" rx="2" fill="${C.na}" opacity=".7"/>` },
    SOAP: { w: 66, lab: "sabun", d: (x, y) => zig(x, y, N).s + `<circle cx="${x + N * 8 + 8}" cy="${y + 3.2}" r="7" fill="${C.na}"/><text x="${x + N * 8 + 8}" y="${y + 6.2}" text-anchor="middle" class="mini-w">Na</text>` },
    H2: { w: 22, lab: "hidrogen", d: (x, y) => `<circle cx="${x + 6}" cy="${y}" r="4.5" fill="none" stroke="${C.ink}" stroke-width="1.4"/><circle cx="${x + 14}" cy="${y}" r="4.5" fill="none" stroke="${C.ink}" stroke-width="1.4"/>` },
    O2: { w: 22, lab: "oksigen", d: (x, y) => `<circle cx="${x + 6}" cy="${y}" r="5" fill="${C.acid}" opacity=".55"/><circle cx="${x + 15}" cy="${y}" r="5" fill="${C.acid}" opacity=".55"/>` },
    UNS: { w: 54, lab: "tak jenuh", d: (x, y) => zig(x, y - 4, N, { kink: true }).s },
    SAT: { w: 54, lab: "jenuh", d: (x, y) => zig(x, y, N).s },
    OOH: { w: 60, lab: "hidroperoksida", d: (x, y) => zig(x, y - 4, N, { kink: true }).s + `<circle cx="${x + 26}" cy="${y - 13}" r="4" fill="${C.acid}" opacity=".6"/><circle cx="${x + 33}" cy="${y - 17}" r="4" fill="${C.acid}" opacity=".6"/>` },
    ALD: { w: 56, lab: "aldehida/keton", d: (x, y) => zig(x, y, 3).s + `<circle cx="${x + 30}" cy="${y - 3}" r="4" fill="${C.acid}" opacity=".6"/>` + zig(x + 36, y + 6, 2, { col: C.tail2 }).s },
    HC: { w: 54, lab: "hidrokarbon", d: (x, y) => zig(x, y, N, { col: C.ink, w: 2.2 }).s },
    PROP: { w: 26, lab: "propana", d: (x, y) => zig(x, y, 2, { col: C.ink, w: 2.2 }).s }
  };

  /* ---------- persamaan reaksi bergambar ---------- */
  // tokens: "+", "⇌", "→", atau [tipe, jumlah, opsi]
  function equation(tokens, o = {}) {
    const H = o.h || 92, cy = 38;
    const widths = tokens.map((t) => typeof t === "string" ? (t === "+" ? 16 : 38) : (M[t[0]].w + ((t[1] || 1) > 1 ? 18 : 0)));
    const W = widths.reduce((a, b) => a + b, 0) + 8;
    let x = 4, s = "";
    tokens.forEach((t, i) => {
      if (t === "+") s += `<text x="${x + 8}" y="${cy + 5}" text-anchor="middle" class="op">+</text>`;
      else if (t === "→") s += `<path d="M${x + 5} ${cy} H${x + 32}" class="rx-arrow" marker-end="url(#rxa)"/>`;
      else if (t === "⇌") s += `<path d="M${x + 5} ${cy - 4} H${x + 32}" class="rx-arrow" marker-end="url(#rxh)"/><path d="M${x + 33} ${cy + 4} H${x + 6}" class="rx-arrow" marker-end="url(#rxh)"/>`;
      else {
        const [type, n = 1, opt = {}] = t, m = M[type];
        let mx = x;
        if (n > 1) { s += `<text x="${x + 8}" y="${cy + 4}" text-anchor="middle" class="cnt">${n}×</text>`; mx += 18; }
        s += m.d(mx, cy, opt);
        s += `<text x="${mx + m.w / 2}" y="${H - 8}" text-anchor="middle" class="mini">${esc(opt.lab || m.lab)}</text>`;
      }
      x += widths[i];
    });
    return uniq(`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria || "Ilustrasi reaksi")}">${DEFS}${s}</svg>`);
  }
  const DEFS = `<defs>
    <marker id="rxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--muted)"/></marker>
    <marker id="rxh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 5 z" fill="var(--muted)"/></marker>
  </defs>`;

  /* ---------- katalog reaksi ---------- */
  const SAT_T = { col: C.tail }, UNS_T = { col: C.tail2, kink: true };
  const RX = [
    { id: "hidrolisis", name: "Hidrolisis", dir: 2, g: "Hidrolisis",
      eq: [["TG"], "+", ["H2O", 3], "⇌", ["GLY"], "+", ["FFA", 3]],
      word: "trigliserida + 3 air ⇌ gliserol + 3 asam lemak",
      where: "Tak diinginkan di buah dan CPO (ALB naik). Sengaja dibuat tuntas di fat splitting: air berlebih, ±250 °C, gliserol terus dibuang." },
    { id: "esterifikasi", name: "Esterifikasi", dir: 2, g: "Ester & esterifikasi",
      eq: [["FFA"], "+", ["MEOH"], "⇌", ["ME"], "+", ["H2O"]],
      word: "asam lemak + metanol ⇌ metil ester + air",
      where: "Kebalikan hidrolisis. Pra-perlakuan biodiesel untuk bahan ber-ALB tinggi (PFAD, POME oil). Katalis asam; air dibuang agar tidak berbalik." },
    { id: "transesterifikasi", name: "Transesterifikasi", dir: 2, g: "Transesterifikasi",
      eq: [["TG"], "+", ["MEOH", 3], "⇌", ["GLY"], "+", ["ME", 3]],
      word: "trigliserida + 3 metanol ⇌ gliserol + 3 metil ester",
      where: "Inti pembuatan biodiesel dan metil ester oleokimia. Berlangsung tiga tahap; metanol dibuat berlebih dan gliserol dibuang supaya terdorong ke kanan." },
    { id: "gliserolisis", name: "Gliserolisis", dir: 2, g: null,
      eq: [["TG"], "+", ["GLY"], "⇌", ["MG"], "+", ["DG"]],
      word: "trigliserida + gliserol ⇌ monogliserida + digliserida",
      where: "Membuat pengemulsi mono- dan digliserida (misalnya GMS). Katalis basa, suhu ±220–250 °C." },
    { id: "interesterifikasi", name: "Interesterifikasi", dir: 2, g: "Interesterifikasi",
      eq: [["TG", 1, { tails: [SAT_T, SAT_T, SAT_T], lab: "lemak jenuh" }], "+", ["TG", 1, { tails: [UNS_T, UNS_T, UNS_T], lab: "minyak cair" }], "⇌", ["TG", 1, { tails: [SAT_T, UNS_T, SAT_T], lab: "campuran" }], "+", ["TG", 1, { tails: [UNS_T, SAT_T, UNS_T], lab: "campuran" }]],
      word: "asam lemak berpindah tempat antar-trigliserida",
      where: "Mengatur titik leleh lemak tanpa membentuk lemak trans (margarin, shortening). Jumlah tiap asam lemak tetap, hanya susunannya yang berubah." },
    { id: "penyabunan", name: "Penyabunan", dir: 1, g: "Saponifikasi",
      eq: [["TG"], "+", ["NAOH", 3], "→", ["GLY"], "+", ["SOAP", 3]],
      word: "trigliserida + 3 NaOH → gliserol + 3 sabun",
      where: "Cara membuat sabun. Praktis searah. Di pabrik biodiesel menjadi reaksi samping yang dihindari." },
    { id: "netralisasi", name: "Netralisasi", dir: 1, g: null,
      eq: [["FFA"], "+", ["NAOH"], "→", ["SOAP"], "+", ["H2O"]],
      word: "asam lemak + NaOH → sabun + air",
      where: "Rafinasi kimia membuang ALB sebagai soap stock. Juga yang terjadi bila ALB bertemu katalis basa di reaktor biodiesel." },
    { id: "asidulasi", name: "Asidulasi", dir: 1, g: "Asidulasi",
      eq: [["SOAP"], "+", ["ACID"], "→", ["FFA"], "+", ["SALT"]],
      word: "sabun + asam kuat → asam lemak + garam",
      where: "Kebalikan netralisasi dengan bantuan asam kuat. Memulihkan asam lemak dari soap stock (acid oil) dan fasa gliserin biodiesel (fatty matter)." },
    { id: "hidrogenasi", name: "Hidrogenasi", dir: 1, g: "Hidrogenasi",
      eq: [["UNS"], "+", ["H2"], "→", ["SAT"]],
      word: "ikatan rangkap + hidrogen → ikatan tunggal (jenuh)",
      where: "Minyak cair menjadi lemak padat (hydrofat). Katalis nikel. Bila hanya sebagian (parsial), sebagian ikatan berubah menjadi bentuk trans." },
    { id: "oksidasi", name: "Oksidasi", dir: 1, g: "Oksidasi lemak",
      eq: [["UNS"], "+", ["O2"], "→", ["OOH"], "→", ["ALD"]],
      word: "asam lemak tak jenuh + oksigen → hidroperoksida → aldehida & keton (bau tengik)",
      where: "Kerusakan saat disimpan dan dipanaskan. Dihambat antioksidan, dicegah dengan menjauhkan udara, cahaya, panas, dan jejak logam." },
    { id: "hdo", name: "Hydrotreating (HVO, SAF)", dir: 1, g: "Hydrotreating / hidrodeoksigenasi",
      eq: [["TG"], "+", ["H2", 12], "→", ["PROP"], "+", ["HC", 3], "+", ["H2O", 6]],
      word: "trigliserida + hidrogen → propana + hidrokarbon + air (sebagian oksigen lepas sebagai CO₂/CO)",
      where: "Membuang seluruh oksigen sehingga hasilnya hidrokarbon murni yang sifatnya sama dengan solar atau avtur fosil." }
  ];
  const DIR = { 1: ["→", "searah"], 2: ["⇌", "bolak-balik"] };

  function renderRx(host, list) {
    host.innerHTML = list.map((r) => `
      <article class="rx-card" id="rx-${r.id}">
        <header><h3>${esc(r.name)}</h3><span class="rx-dir d${r.dir}" title="${r.dir === 2 ? "Reaksi bisa berbalik arah; berhenti di titik setimbang" : "Praktis berjalan satu arah"}">${DIR[r.dir][0]} ${DIR[r.dir][1]}</span></header>
        <div class="rx-pic">${equation(r.eq, { aria: r.word })}</div>
        <p class="rx-word">${esc(r.word)}</p>
        <p class="rx-where">${esc(r.where)}</p>
      </article>`).join("");
  }

  /* ---------- figur-figur ---------- */
  const FIG = {};

  // 1. asam lemak jenuh vs tak jenuh
  FIG.asamlemak = () => {
    // rantai zigzag yang benar-benar menekuk di ikatan rangkap cis
    const chain = (x, y, n, kinkAt) => {
      const step = 19, amp = 6, th = 32 * Math.PI / 180;
      let dir = [1, 0], px = x, py = y; const pts = [];
      for (let i = 0; i < n; i++) {
        const nx = -dir[1], ny = dir[0], sgn = i % 2 ? -1 : 1;
        pts.push([px + nx * amp * sgn, py + ny * amp * sgn]);
        if (kinkAt && i === kinkAt) dir = [Math.cos(th), Math.sin(th)];
        px += dir[0] * step; py += dir[1] * step;
      }
      const P = (p) => p.map((v) => v.toFixed(1)).join(",");
      let s = `<polyline points="${pts.map(P).join(" ")}" fill="none" stroke="${C.tail}" stroke-width="3" stroke-linejoin="round"/>`;
      pts.forEach((p) => { s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="${C.tail}"/>`; });
      if (kinkAt) {
        const a = pts[kinkAt], b = pts[kinkAt + 1], vx = b[0] - a[0], vy = b[1] - a[1], L = Math.hypot(vx, vy), ox = -vy / L * 5, oy = vx / L * 5;
        const sx = (a[0] + vx * .18 + ox), sy = (a[1] + vy * .18 + oy), ex = (a[0] + vx * .82 + ox), ey = (a[1] + vy * .82 + oy);
        s += `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${C.ink}" stroke-width="2.2"/>`;
        s += `<text x="${(a[0] + 10).toFixed(1)}" y="${(a[1] - 16).toFixed(1)}" class="lbl2">ikatan rangkap cis (C=C)</text>`;
      }
      const last = pts[n - 1];
      s += `<rect x="${(last[0] + 6).toFixed(1)}" y="${(last[1] - 10).toFixed(1)}" width="44" height="20" rx="10" fill="${C.acid}"/><text x="${(last[0] + 28).toFixed(1)}" y="${(last[1] + 4).toFixed(1)}" text-anchor="middle" class="mini-w">COOH</text>`;
      return s;
    };
    const stackS = [0, 1, 2, 3].map((i) => `<path d="M580 ${56 + i * 9} h120" stroke="${C.tail}" stroke-width="3" stroke-linecap="round"/>`).join("");
    const stackU = [0, 1, 2].map((i) => `<path d="M${580 + i * 6} ${170 + i * 20} h46 l22 15 h50" stroke="${C.tail2}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
    return `<h4>Asam lemak: kepala asam, ekor rantai karbon</h4>
      <svg viewBox="0 0 740 300" role="img" aria-label="Rantai asam palmitat yang lurus dan asam oleat yang menekuk">
        <text x="24" y="28" class="lbl">Asam palmitat · C16:0 · jenuh</text>
        <text x="24" y="44" class="lbl2">16 atom karbon, semua ikatan tunggal → rantai lurus</text>
        ${chain(30, 80, 15)}
        <text x="24" y="138" class="lbl">Asam oleat · C18:1 · tak jenuh tunggal</text>
        <text x="24" y="154" class="lbl2">18 atom karbon, satu ikatan rangkap cis di tengah → rantai menekuk</text>
        ${chain(30, 196, 17, 8)}
        <line x1="555" y1="20" x2="555" y2="285" stroke="${C.line}"/>
        <text x="580" y="38" class="lbl">Lurus: rapat, padat</text>${stackS}
        <text x="580" y="110" class="lbl2">contoh: stearin, lemak padat</text>
        <text x="580" y="152" class="lbl">Menekuk: renggang, cair</text>${stackU}
        <text x="580" y="250" class="lbl2">contoh: olein, minyak goreng</text>
      </svg>
      <figcaption>Titik bulat = atom karbon; satu karbon lagi ada di dalam gugus <b>–COOH</b> di ujung, yang membuatnya bersifat asam. Atom hidrogen tidak digambar. Makin banyak ikatan rangkap, makin cair dan makin mudah teroksidasi.</figcaption>`;
  };

  // 2. pembentukan trigliserida
  FIG.trigliserida = () => `<h4>Gliserol + 3 asam lemak = trigliserida (minyak)</h4>
    <div class="illus-eq">${equation([["GLY"], "+", ["FFA", 3], "⇌", ["TG"], "+", ["H2O", 3]], { aria: "Gliserol ditambah tiga asam lemak menjadi trigliserida dan tiga air" })}</div>
    <div class="illus-key">
      <span><i style="background:${C.gly}"></i>gliserol (3 gugus –OH)</span>
      <span><i style="background:${C.tail}"></i>rantai asam lemak</span>
      <span><i style="background:${C.acid}"></i>gugus asam –COOH</span>
      <span><i class="dot"></i>ikatan ester</span>
      <span><i style="background:${C.water};border-radius:50%"></i>air</span>
    </div>
    <figcaption>Tiap gugus –OH gliserol bergabung dengan satu gugus –COOH asam lemak dan melepas satu molekul air. Sambungan yang terbentuk (titik hitam) adalah <b>ikatan ester</b>. Bentuknya mirip huruf E: satu tulang, tiga ekor. Hampir semua pengolahan minyak adalah mengutak-atik sambungan ini.</figcaption>`;

  // 3. transesterifikasi bertahap
  FIG.transtahap = () => {
    const W = 760, cy = 70;
    const xs = [20, 215, 410, 625];
    let s = "";
    s += M.TG.d(xs[0], cy, {}) + M.DG.d(xs[1], cy) + M.MG.d(xs[2], cy) + M.GLY.d(xs[3] + 20, cy);
    ["trigliserida (TG)", "digliserida (DG)", "monogliserida (MG)", "gliserol"].forEach((l, i) => { s += `<text x="${xs[i] + (i === 3 ? 33 : 33)}" y="${cy + 44}" text-anchor="middle" class="lbl">${l}</text>`; });
    [0, 1, 2].forEach((i) => {
      const x1 = xs[i] + 82, x2 = xs[i + 1] - 12, mid = (x1 + x2) / 2;
      s += `<path d="M${x1} ${cy - 5} H${x2}" class="rx-arrow" marker-end="url(#rxh)"/><path d="M${x2} ${cy + 5} H${x1}" class="rx-arrow" marker-end="url(#rxh)"/>`;
      s += `<text x="${mid}" y="${cy - 30}" text-anchor="middle" class="lbl2">+ metanol</text>` + M.MEOH.d(mid - 8, cy - 18);
      s += M.ME.d(mid - 30, cy + 78) + `<text x="${mid}" y="${cy + 102}" text-anchor="middle" class="lbl2">lepas 1 metil ester</text>`;
      s += `<path d="M${mid} ${cy + 12} V${cy + 64}" stroke="${C.muted}" stroke-dasharray="3 3"/>`;
    });
    return `<h4>Transesterifikasi berlangsung tiga tahap, dan tiap tahap bisa berbalik</h4>
      <svg viewBox="0 0 ${W} 190" role="img" aria-label="Trigliserida menjadi digliserida, monogliserida, lalu gliserol; tiap tahap melepas satu metil ester dan bisa berbalik">${DEFS}${s}</svg>
      <figcaption>Panah dua arah: metil ester dan gliserol bisa bereaksi kembali menjadi gliserida. Kalau dibiarkan, campuran berhenti di titik setimbang dengan sisa TG, DG, dan MG. Sisa inilah yang diukur sebagai <b>gliserol total</b> dan monogliserida pada standar biodiesel.</figcaption>`;
  };

  // 4. profil asam lemak minyak = FAME
  FIG.profil = () => {
    const P = [["Palmitat C16:0", 44, C.tail], ["Oleat C18:1", 39, C.tail2], ["Linoleat C18:2", 10, "var(--c-residu)"], ["Stearat C18:0", 4.5, "var(--c-penolong)"], ["Lainnya", 2.5, C.muted]];
    const bar = (y, lab) => {
      let x = 150, s = `<text x="140" y="${y + 16}" text-anchor="end" class="lbl">${lab}</text>`;
      P.forEach(([n, v, c]) => { const w = v * 5.6; s += `<rect x="${x}" y="${y}" width="${w}" height="24" fill="${c}"/>`; if (v >= 9) s += `<text x="${x + w / 2}" y="${y + 16}" text-anchor="middle" class="mini-w">${String(v).replace(".", ",")}%</text>`; x += w; });
      return s;
    };
    const legend = P.map(([n, v, c], i) => `<rect x="${150 + i * 112}" y="112" width="10" height="10" fill="${c}"/><text x="${165 + i * 112}" y="121" class="lbl2">${n}</text>`).join("");
    return `<h4>Susunan asam lemak FAME sama dengan minyak asalnya</h4>
      <svg viewBox="0 0 740 135" role="img" aria-label="Profil asam lemak minyak sawit dan FAME sawit sama">
        ${bar(14, "Minyak sawit")}${bar(56, "FAME sawit")}${legend}
      </svg>
      <figcaption>Transesterifikasi hanya memindahkan rantai asam lemak dari gliserol ke metanol; rantainya tidak dipotong atau diubah. Karena itu FAME sawit kaya metil palmitat (titik kabut ±13–16 °C), FAME kedelai kaya metil linoleat. Ini juga sebabnya laboratorium mengukur profil asam lemak minyak dengan mengubahnya dulu menjadi FAME lalu menganalisisnya dengan kromatografi gas.</figcaption>`;
  };

  // 5. pemurnian & fraksinasi CPO
  FIG.pemurnian = () => {
    const drop = (x, y, col, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -26 C0 -26 -18 0 -18 10 a18 18 0 0 0 36 0 C18 0 0 -26 0 -26z" fill="${col}" stroke="var(--ink)" stroke-opacity=".2"/>`;
    const box = (x, y, w, t1, t2) => `<rect x="${x}" y="${y}" width="${w}" height="46" rx="8" fill="none" stroke="${C.muted}" stroke-dasharray="4 3"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" class="lbl">${t1}</text><text x="${x + w / 2}" y="${y + 36}" text-anchor="middle" class="lbl2">${t2}</text>`;
    const arr = (x1, x2, y) => `<path d="M${x1} ${y} H${x2}" class="rx-arrow" marker-end="url(#rxa)"/>`;
    const down = (x, y1, y2) => `<path d="M${x} ${y1} V${y2}" class="rx-arrow" marker-end="url(#rxa)"/>`;
    return `<h4>Jalur utama: CPO dimurnikan lalu dipisah</h4>
      <svg viewBox="0 0 760 250" role="img" aria-label="CPO dimurnikan menjadi RBDPO lalu difraksinasi menjadi olein dan stearin">${DEFS}
        ${drop(55, 70, "#c2410c")}<text x="55" y="112" text-anchor="middle" class="lbl">CPO</text><text x="55" y="127" text-anchor="middle" class="lbl2">merah, ALB 3–5%</text>
        ${arr(78, 101, 66)}
        ${box(105, 43, 172, "Degumming & pemucatan", "getah & pigmen diserap")}
        ${down(191, 92, 140)}<text x="191" y="158" text-anchor="middle" class="lbl2">tanah pemucat bekas (SBE)</text>
        ${arr(279, 303, 66)}
        ${box(307, 43, 152, "Deodorisasi", "±240–265 °C, vakum, uap")}
        ${down(383, 92, 140)}<text x="383" y="158" text-anchor="middle" class="lbl2">PFAD (ALB menguap)</text>
        ${arr(461, 486, 66)}
        ${drop(512, 70, "#f6d77a")}<text x="512" y="112" text-anchor="middle" class="lbl">RBDPO</text><text x="512" y="127" text-anchor="middle" class="lbl2">kuning pucat, hambar</text>
        ${arr(536, 560, 66)}
        ${box(564, 43, 112, "Fraksinasi", "didinginkan, disaring")}
        <path d="M676 58 C690 58 690 40 700 40" class="rx-arrow" marker-end="url(#rxa)"/>
        <path d="M676 76 C690 76 690 96 700 96" class="rx-arrow" marker-end="url(#rxa)"/>
        <rect x="704" y="24" width="30" height="32" rx="4" fill="#f9e7a0" stroke="var(--ink)" stroke-opacity=".25"/><text x="719" y="72" text-anchor="middle" class="lbl2">olein</text>
        <rect x="704" y="84" width="30" height="24" rx="2" fill="#efe4c8" stroke="var(--ink)" stroke-opacity=".25"/>
        ${[0, 1, 2].map((i) => `<rect x="${708 + i * 8}" y="88" width="6" height="6" fill="#d9c79a"/>`).join("")}
        <text x="719" y="124" text-anchor="middle" class="lbl2">stearin</text>
        <text x="380" y="205" text-anchor="middle" class="lbl2">Pemurnian dan fraksinasi hanya proses fisik/ringan: hasilnya tetap minyak sawit (pos 15.11).</text>
        <text x="380" y="222" text-anchor="middle" class="lbl2">Olein ±70–80% (cair, minyak goreng) · stearin ±20–30% (padat, margarin & oleokimia)</text>
      </svg>
      <figcaption>Rafinasi fisik (umum untuk sawit): ALB dibuang dengan penguapan di deodorizer, bukan dengan soda kaustik. Warna merah karoten terutama hilang karena panas di tahap deodorisasi.</figcaption>`;
  };

  // 6. asal minyak residu PKS
  FIG.residu = () => {
    const src = (y, t) => `<rect x="20" y="${y}" width="170" height="34" rx="6" fill="var(--t-penolong)" stroke="${C.gly}" stroke-opacity=".5"/><text x="105" y="${y + 21}" text-anchor="middle" class="lbl2" style="fill:var(--ink)!important">${t}</text>`;
    const pond = (x, w, t1, t2, oil) => `<path d="M${x} 112 h${w} l-14 46 h-${w - 28} z" fill="#7a6a4a" opacity=".35"/><rect x="${x + 6}" y="108" width="${w - 12}" height="${oil}" fill="#c2410c" opacity=".8"/><text x="${x + w / 2}" y="178" text-anchor="middle" class="lbl">${t1}</text><text x="${x + w / 2}" y="194" text-anchor="middle" class="lbl2">${t2}</text>`;
    return `<h4>Dari mana minyak residu berasal</h4>
      <svg viewBox="0 0 760 270" role="img" aria-label="Sumber limbah cair PKS mengalir ke fat pit dan kolam; minyak yang mengapung dikutip">${DEFS}
        ${src(30, "Kondensat rebusan")}${src(74, "Sludge klarifikasi")}${src(118, "Air hidrosiklon/claybath")}
        <path d="M190 47 C220 47 220 120 250 124" class="rx-arrow"/><path d="M190 91 C220 91 220 124 250 128" class="rx-arrow"/><path d="M190 135 C220 135 222 132 250 132" class="rx-arrow" marker-end="url(#rxa)"/>
        ${pond(255, 110, "Fat pit", "minyak mengapung dikutip", 5)}
        <path d="M368 134 H398" class="rx-arrow" marker-end="url(#rxa)"/>
        ${pond(402, 120, "Kolam pendingin", "minyak sisa ikut terkutip", 4)}
        <path d="M525 134 H555" class="rx-arrow" marker-end="url(#rxa)"/>
        ${pond(559, 130, "Kolam anaerob", "biogas (metana)", 3)}
        <path d="M310 104 V74" class="rx-arrow" marker-end="url(#rxa)"/><path d="M462 104 V74" class="rx-arrow" marker-end="url(#rxa)"/>
        <rect x="262" y="34" width="250" height="36" rx="18" fill="#c2410c" opacity=".14"/><text x="387" y="57" text-anchor="middle" class="lbl">POME oil / HAPOR</text>
        <text x="705" y="80" text-anchor="end" class="lbl2">Makin lama di kolam →</text><text x="705" y="96" text-anchor="end" class="lbl2">ALB makin tinggi (hidrolisis)</text>
        <rect x="20" y="214" width="170" height="34" rx="6" fill="var(--t-residu)" stroke="var(--c-residu)" stroke-opacity=".5"/><text x="105" y="235" text-anchor="middle" class="lbl2" style="fill:var(--ink)!important">Tandan kosong dipres</text>
        <path d="M190 231 H250" class="rx-arrow" marker-end="url(#rxa)"/><text x="258" y="235" class="lbl">EFB oil</text><text x="318" y="235" class="lbl2">minyak yang tersisa di tandan kosong</text>
      </svg>
      <figcaption>Minyak residu adalah minyak sawit yang lolos dari proses utama lalu tertahan di limbah. Karena lama bercampur air dan panas, sebagian besar gliseridanya sudah terhidrolisis menjadi ALB, dan karotennya rusak.</figcaption>`;
  };

  // 7. kode HS sebagai alamat
  FIG.hsalamat = () => {
    const cols = [
      ["15", "Bab 15", "lemak & minyak hewani/nabati", "≈ provinsi", "bahan"],
      ["11", "Pos 15.11", "minyak sawit dan fraksinya", "≈ kota", "samping"],
      ["10", "Subpos 1511.10", "minyak kasar (CPO)", "≈ kecamatan", "utama"],
      ["00", "Pos tarif 1511.10.00", "rincian tingkat nasional", "≈ nomor rumah", "penolong"]
    ];
    let s = `<rect x="20" y="8" width="720" height="26" rx="13" fill="var(--t-antara)"/>
      <text x="380" y="25" text-anchor="middle" class="lbl2">Bagian III · Lemak dan minyak. Judul Bagian dan Bab hanya penunjuk jalan, tidak punya digit dan tidak mengikat.</text>`;
    cols.forEach(([d, t, desc, an, cat], i) => {
      const cx = 105 + i * 183;
      s += `<rect x="${cx - 44}" y="48" width="88" height="62" rx="10" fill="var(--t-${cat})" stroke="var(--c-${cat})" stroke-width="1.5"/>
        <text x="${cx}" y="91" text-anchor="middle" class="dig">${d}</text>
        <text x="${cx}" y="134" text-anchor="middle" class="lbl">${t}</text>
        <text x="${cx}" y="151" text-anchor="middle" class="lbl2">${desc}</text>
        <text x="${cx}" y="167" text-anchor="middle" class="lbl2">${an}</text>`;
      if (i < 3) s += `<path d="M${cx + 52} 79 H${cx + 131}" class="rx-arrow" marker-end="url(#rxa)"/><text x="${cx + 91}" y="72" text-anchor="middle" class="lbl2">${i ? "rinci" : "lebih rinci"}</text>`;
    });
    s += `<path d="M61 184 v8 H515 v-8" fill="none" stroke="var(--c-utama)" stroke-width="1.5"/>
      <text x="288" y="210" text-anchor="middle" class="lbl">6 digit pertama: ditetapkan WCO</text>
      <text x="288" y="226" text-anchor="middle" class="lbl2">sama di semua negara pemakai HS</text>
      <path d="M610 184 v8 H700 v-8" fill="none" stroke="var(--c-penolong)" stroke-width="1.5"/>
      <text x="655" y="210" text-anchor="middle" class="lbl">digit 7–8</text>
      <text x="655" y="226" text-anchor="middle" class="lbl2">AHTN (ASEAN) → BTKI</text>`;
    return `<h4>Satu kode, empat tingkat: 1511.10.00 = minyak sawit kasar (CPO)</h4>
      <svg viewBox="0 0 760 236" role="img" aria-label="Kode 1511.10.00 dipecah menjadi Bab 15, Pos 15.11, Subpos 1511.10, dan Pos tarif 1511.10.00">${DEFS}${s}</svg>
      <figcaption>Dibaca dari kiri: tiap pasang digit mempersempit wilayah, seperti alamat dari provinsi sampai nomor rumah. Angka 00 di akhir berarti subpos itu tidak dirinci lagi di tingkat nasional. Karena enam digit pertama seragam, kode 1511.10 di Indonesia sama artinya dengan 1511.10 di negara tujuan ekspor.</figcaption>`;
  };

  // 8. tangga KUMHS
  FIG.kumhs = () => {
    const steps = [["1", "Teks pos &", "Catatan"], ["2", "Belum jadi /", "campuran"], ["3a", "Uraian paling", "spesifik"], ["3b", "Sifat utama", "(karakter utama)"], ["3c", "Nomor pos", "paling akhir"], ["4", "Barang yang", "paling mirip"]];
    let s = "";
    steps.forEach(([n, a, b], i) => {
      const x = 20 + i * 120, y = 44 + i * 14;
      s += `<rect x="${x}" y="${y}" width="114" height="${200 - y}" rx="6" fill="var(--t-penolong)" fill-opacity="${1 - i * 0.12}" stroke="var(--c-penolong)" stroke-opacity=".45"/>
        <text x="${x + 10}" y="${y + 26}" class="dig" style="font-size:22px">${n}</text>
        <text x="${x + 10}" y="${y + 46}" class="lbl2">${a}</text><text x="${x + 10}" y="${y + 61}" class="lbl2">${b}</text>`;
      if (i < 5) s += `<path d="M${x + 96} ${y - 4} C${x + 112} ${y - 22} ${x + 128} ${y - 16} ${x + 132} ${y + 12}" class="rx-arrow" marker-end="url(#rxa)"/>`;
    });
    s += `<text x="20" y="22" class="lbl">Mulai dari anak tangga 1. Turun hanya bila tangga di atasnya belum bisa memutuskan.</text>
      <text x="380" y="222" text-anchor="middle" class="lbl2">Aturan 5: wadah dan kemasan · Aturan 6: ulangi langkah yang sama untuk memilih subpos</text>`;
    return `<h4>KUMHS bekerja seperti tangga</h4>
      <svg viewBox="0 0 760 232" role="img" aria-label="Urutan aturan KUMHS 1, 2, 3a, 3b, 3c, 4 seperti anak tangga yang menurun">${DEFS}${s}</svg>
      <figcaption>Sebagian besar produk sawit selesai di anak tangga 1: teks pos dan Catatan Bab sudah cukup. Produk samping yang berupa campuran sering sampai di 3b. Sifat utama tidak selalu sama dengan komponen terbanyak menurut berat; perannya dalam barang, nilai, dan kegunaannya ikut dipertimbangkan, tetapi untuk campuran lemak dan asam lemak, komposisi hasil uji lab biasanya jadi pegangan utama.</figcaption>`;
  };

  // 9. neraca massa transesterifikasi (timbangan)
  FIG.neraca = () => {
    const blk = (x, y, w, h, cat, t1, t2, side) => {
      const tx = side < 0 ? x - 10 : x + w + 10, an = side < 0 ? "end" : "start";
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="var(--c-${cat})" fill-opacity=".85"/>
        <text x="${tx}" y="${y + h / 2}" text-anchor="${an}" class="lbl">${t1}</text><text x="${tx}" y="${y + h / 2 + 15}" text-anchor="${an}" class="lbl2">${t2}</text>`;
    };
    const pan = (cx) => `<path d="M${cx} 162 V174" stroke="${C.muted}" stroke-width="3"/><rect x="${cx - 62}" y="158" width="124" height="5" rx="2" fill="${C.muted}"/>`;
    return `<h4>Massa tidak hilang: yang masuk sama dengan yang keluar</h4>
      <svg viewBox="0 56 760 192" role="img" aria-label="Timbangan seimbang: 1000 kg minyak dan 113,5 kg metanol menjadi 1004,8 kg FAME dan 108,7 kg gliserol">${DEFS}
        <path d="M380 176 L356 214 H404 Z" fill="var(--line)"/>
        <path d="M150 176 H610" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><circle cx="380" cy="176" r="5" fill="${C.muted}"/>
        <text x="380" y="140" text-anchor="middle" class="lbl2">seimbang</text><path d="M380 148 V166" stroke="${C.muted}" stroke-dasharray="2 3"/>
        ${pan(190)}${pan(570)}
        ${blk(150, 86, 80, 70, "bahan", "Minyak (trigliserida)", "1.000 kg", -1)}
        ${blk(150, 76, 80, 8, "penolong", "Metanol", "113,5 kg", 1)}
        ${blk(530, 85, 80, 71, "utama", "FAME (biodiesel)", "1.004,8 kg", 1)}
        ${blk(530, 76, 80, 8, "samping", "Gliserol", "108,7 kg", -1)}
        <text x="190" y="208" text-anchor="middle" class="lbl">Masuk: 1.113,5 kg</text>
        <text x="570" y="208" text-anchor="middle" class="lbl">Keluar: 1.113,5 kg</text>
        <text x="380" y="236" text-anchor="middle" class="lbl2">1 molekul minyak (±847 g/mol) + 3 metanol (3 × 32) → 3 metil ester + 1 gliserol (92)</text>
      </svg>
      <figcaption>Angka teoretis untuk reaksi sempurna. FAME yang keluar hampir sama beratnya dengan minyak yang masuk, karena metanol yang ikut masuk hampir seberat gliserol yang lepas. Di pabrik, metanol diberikan sekitar dua kali kebutuhan dan kelebihannya diuapkan lalu dipakai lagi, jadi tidak dihitung sebagai bahan yang habis. Kalkulator di bawah memakai konversi 98% dan memperhitungkan kehilangan proses.</figcaption>`;
  };

  // 10. campuran biodiesel-solar: volume vs berat
  FIG.campuran = () => {
    const X = 200, W = 520, bar = (y, a, ta, tb, lab, sub) => `<text x="${X - 12}" y="${y + 15}" text-anchor="end" class="lbl">${lab}</text><text x="${X - 12}" y="${y + 30}" text-anchor="end" class="lbl2">${sub}</text>
      <rect x="${X}" y="${y}" width="${W * a}" height="30" fill="var(--c-utama)" fill-opacity=".85"/><rect x="${X + W * a}" y="${y}" width="${W * (1 - a)}" height="30" fill="var(--c-antara)" fill-opacity=".85"/>
      <text x="${X + 8}" y="${y + 20}" class="mini-w" style="font-size:11px">${ta}</text><text x="${X + W - 8}" y="${y + 20}" text-anchor="end" class="mini-w" style="font-size:11px">${tb}</text>`;
    const lim = X + W * 0.3;
    return `<h4>B29: 29% volume FAME, tetapi sudah 30% beratnya</h4>
      <svg viewBox="0 0 760 196" role="img" aria-label="Campuran B29: volume 29 liter FAME dan 71 liter solar; berat 25,4 kg FAME dan 59,3 kg solar, minyak bumi 69,98 persen berat">
        ${bar(30, 0.29, "FAME 29 L", "solar 71 L", "Menurut volume", "100 L campuran B29")}
        ${bar(92, 0.3002, "FAME 25,4 kg · 30,0%", "solar 59,3 kg · 69,98%", "Menurut berat", "total 84,7 kg")}
        <path d="M${lim} 18 V136" stroke="var(--c-residu)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="${lim}" y="152" text-anchor="middle" class="lbl2">batas: minyak bumi 70% berat</text>
        <text x="${X}" y="182" class="lbl2">1 L FAME = 0,877 kg · 1 L solar = 0,835 kg (15 °C). Liter yang sama, FAME lebih berat.</text>
      </svg>
      <figcaption>Pos 38.26 menghitung kadar minyak bumi <b>menurut berat</b>. Pada B28 minyak buminya 71,0% berat sehingga masih masuk 27.10; mulai B29 turun di bawah 70% dan pindah ke 38.26. Bila densitas sebenarnya berbeda, batasnya bisa bergeser sedikit, jadi untuk barang nyata yang dipakai adalah hasil uji.</figcaption>`;
  };

  // 11. kehilangan minyak di PKS
  FIG.kehilangan = () => {
    const X = 30, W = 700, tot = 23, oer = 21.5, wO = W * oer / tot;
    const L = [["serat pres", 0.55], ["tandan kosong", 0.45], ["limbah cair (sludge)", 0.45], ["biji & inti", 0.05]];
    const ZX = 300, ZW = 430;
    let zx = ZX, z = "";
    L.forEach(([n, v], i) => {
      const w = ZW * v / 1.5;
      z += `<rect x="${zx}" y="120" width="${w}" height="26" fill="var(--c-residu)" fill-opacity="${0.9 - i * 0.18}" stroke="var(--card, #fff)"/>`;
      const cx = zx + w / 2;
      if (v >= 0.4) z += `<text x="${cx}" y="137" text-anchor="middle" class="mini-w" style="font-size:10.5px">±${String(v).replace(".", ",")}%</text><text x="${cx}" y="164" text-anchor="middle" class="lbl2">${n}</text>`;
      else z += `<path d="M${cx} 146 V176" class="lead-line"/><text x="${cx - 4}" y="188" text-anchor="end" class="lbl2">${n} ±0,05%</text>`;
      zx += w;
    });
    return `<h4>Tidak semua minyak di buah tertangkap menjadi CPO</h4>
      <svg viewBox="0 0 760 200" role="img" aria-label="Total minyak dalam buah 23 persen dari TBS: 21,5 persen menjadi CPO dan 1,5 persen hilang di serat, tandan kosong, limbah cair, dan biji">
        <text x="${X}" y="22" class="lbl">Total minyak dalam buah: ±23 kg per 100 kg TBS (contoh)</text>
        <rect x="${X}" y="34" width="${wO}" height="34" rx="4" fill="#c2410c" fill-opacity=".85"/>
        <text x="${X + 12}" y="56" class="mini-w" style="font-size:12px">OER 21,5%: jadi CPO</text>
        <rect x="${X + wO}" y="34" width="${W - wO}" height="34" fill="var(--c-residu)"/>
        <path d="M${X + wO} 70 L${ZX} 118 M${X + W} 70 L${ZX + ZW} 118" class="lead-line" stroke-dasharray="3 3"/>
        <text x="${ZX - 12}" y="130" text-anchor="end" class="lbl">Kehilangan ±1,5%</text>
        <text x="${ZX - 12}" y="146" text-anchor="end" class="lbl2">diperbesar →</text>
        <text x="${X}" y="188" class="lbl2">Efisiensi = 21,5 ÷ 23 = 93,5%</text>
        ${z}
      </svg>
      <figcaption>Angka contoh dalam kisaran khas, sebagai persen terhadap berat TBS. Minyak yang ikut terbuang di tandan kosong dan limbah cair inilah yang kemudian dipulihkan sebagai EFB oil dan POME oil (lihat bab <a href="#residu">minyak residu</a>).</figcaption>`;
  };

  /* ---------- render ---------- */
  document.querySelectorAll("figure[data-illus]").forEach((f) => { const fn = FIG[f.dataset.illus]; if (fn) f.innerHTML = uniq(fn()); });
  const cat = document.getElementById("rxCatalog");
  if (cat) renderRx(cat, RX);
  window.ILUS = { equation, RX, renderRx };
})();
