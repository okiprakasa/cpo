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
      f: "C₃H₅(OCOR)₃ + 3 H₂O ⇌ C₃H₅(OH)₃ + 3 R–COOH", fx: "tripalmitin C₅₁H₉₈O₆ + 3 H₂O ⇌ gliserol C₃H₈O₃ + 3 asam palmitat C₁₆H₃₂O₂", st: ["TG", "+", ["H2O", 3], "⇌", "GLY", "+", ["FA", 3]],
      where: "Tak diinginkan di buah dan CPO (ALB naik). Sengaja dibuat tuntas di fat splitting: air berlebih, ±250 °C, gliserol terus dibuang." },
    { id: "esterifikasi", name: "Esterifikasi", dir: 2, g: "Ester & esterifikasi",
      eq: [["FFA"], "+", ["MEOH"], "⇌", ["ME"], "+", ["H2O"]],
      word: "asam lemak + metanol ⇌ metil ester + air",
      f: "R–COOH + CH₃OH ⇌ R–COOCH₃ + H₂O", fx: "asam palmitat C₁₆H₃₂O₂ + CH₄O ⇌ metil palmitat C₁₇H₃₄O₂ + H₂O", st: ["FA", "+", "MEOH", "⇌", "ME", "+", "H2O"],
      where: "Kebalikan hidrolisis. Pra-perlakuan biodiesel untuk bahan ber-ALB tinggi (PFAD, POME oil). Katalis asam; air dibuang agar tidak berbalik." },
    { id: "transesterifikasi", name: "Transesterifikasi", dir: 2, g: "Transesterifikasi",
      eq: [["TG"], "+", ["MEOH", 3], "⇌", ["GLY"], "+", ["ME", 3]],
      word: "trigliserida + 3 metanol ⇌ gliserol + 3 metil ester",
      f: "C₃H₅(OCOR)₃ + 3 CH₃OH ⇌ C₃H₅(OH)₃ + 3 R–COOCH₃", fx: "tripalmitin C₅₁H₉₈O₆ + 3 CH₄O ⇌ gliserol C₃H₈O₃ + 3 metil palmitat C₁₇H₃₄O₂", st: ["TG", "+", ["MEOH", 3], "⇌", "GLY", "+", ["ME", 3]],
      where: "Inti pembuatan biodiesel dan metil ester oleokimia. Berlangsung tiga tahap; metanol dibuat berlebih dan gliserol dibuang supaya terdorong ke kanan." },
    { id: "gliserolisis", name: "Gliserolisis", dir: 2, g: null,
      eq: [["TG"], "+", ["GLY"], "⇌", ["MG"], "+", ["DG"]],
      word: "trigliserida + gliserol ⇌ monogliserida + digliserida",
      f: "C₃H₅(OCOR)₃ + C₃H₅(OH)₃ ⇌ C₃H₅(OH)₂(OCOR) + C₃H₅(OH)(OCOR)₂", fx: "tripalmitin C₅₁H₉₈O₆ + C₃H₈O₃ ⇌ monopalmitin C₁₉H₃₈O₄ + dipalmitin C₃₅H₆₈O₅", st: ["TG", "+", "GLY", "⇌", "MG", "+", "DG"],
      where: "Membuat pengemulsi mono- dan digliserida (misalnya GMS). Katalis basa, suhu ±220–250 °C." },
    { id: "interesterifikasi", name: "Interesterifikasi", dir: 2, g: "Interesterifikasi",
      eq: [["TG", 1, { tails: [SAT_T, SAT_T, SAT_T], lab: "lemak jenuh" }], "+", ["TG", 1, { tails: [UNS_T, UNS_T, UNS_T], lab: "minyak cair" }], "⇌", ["TG", 1, { tails: [SAT_T, UNS_T, SAT_T], lab: "campuran" }], "+", ["TG", 1, { tails: [UNS_T, SAT_T, UNS_T], lab: "campuran" }]],
      word: "asam lemak berpindah tempat antar-trigliserida",
      f: "R₁R₁R₁ + R₂R₂R₂ ⇌ R₁R₂R₁ + R₂R₁R₂ (huruf = asam lemak di posisi sn-1, sn-2, sn-3)", fx: "PPP C₅₁H₉₈O₆ + OOO C₅₇H₁₀₄O₆ ⇌ POP C₅₃H₁₀₀O₆ + OPO C₅₅H₁₀₂O₆ (P = palmitat, O = oleat)", st: ["TGa", "+", "TGb", "⇌", "TGab", "+", "TGba"],
      where: "Mengatur titik leleh lemak tanpa membentuk lemak trans (margarin, shortening). Jumlah tiap asam lemak tetap, hanya susunannya yang berubah." },
    { id: "penyabunan", name: "Penyabunan", dir: 1, g: "Saponifikasi",
      eq: [["TG"], "+", ["NAOH", 3], "→", ["GLY"], "+", ["SOAP", 3]],
      word: "trigliserida + 3 NaOH → gliserol + 3 sabun",
      f: "C₃H₅(OCOR)₃ + 3 NaOH → C₃H₅(OH)₃ + 3 R–COONa", fx: "tripalmitin C₅₁H₉₈O₆ + 3 NaOH → gliserol C₃H₈O₃ + 3 natrium palmitat C₁₆H₃₁O₂Na", st: ["TG", "+", ["NAOH", 3], "→", "GLY", "+", ["SOAP", 3]],
      where: "Cara membuat sabun. Praktis searah. Di pabrik biodiesel menjadi reaksi samping yang dihindari." },
    { id: "netralisasi", name: "Netralisasi", dir: 1, g: null,
      eq: [["FFA"], "+", ["NAOH"], "→", ["SOAP"], "+", ["H2O"]],
      word: "asam lemak + NaOH → sabun + air",
      f: "R–COOH + NaOH → R–COONa + H₂O", fx: "asam palmitat C₁₆H₃₂O₂ + NaOH → natrium palmitat C₁₆H₃₁O₂Na + H₂O", st: ["FA", "+", "NAOH", "→", "SOAP", "+", "H2O"],
      where: "Rafinasi kimia membuang ALB sebagai soap stock. Juga yang terjadi bila ALB bertemu katalis basa di reaktor biodiesel." },
    { id: "asidulasi", name: "Asidulasi", dir: 1, g: "Asidulasi",
      eq: [["SOAP"], "+", ["ACID"], "→", ["FFA"], "+", ["SALT"]],
      word: "sabun + asam kuat → asam lemak + garam",
      f: "R–COONa + HCl → R–COOH + NaCl  ·  atau 2 R–COONa + H₂SO₄ → 2 R–COOH + Na₂SO₄", fx: "2 natrium palmitat C₁₆H₃₁O₂Na + H₂SO₄ → 2 asam palmitat C₁₆H₃₂O₂ + Na₂SO₄", st: ["SOAP", "+", "HCL", "→", "FA", "+", "NACL"],
      where: "Kebalikan netralisasi dengan bantuan asam kuat. Memulihkan asam lemak dari soap stock (acid oil) dan fasa gliserin biodiesel (fatty matter)." },
    { id: "hidrogenasi", name: "Hidrogenasi", dir: 1, g: "Hidrogenasi",
      eq: [["UNS"], "+", ["H2"], "→", ["SAT"]],
      word: "ikatan rangkap + hidrogen → ikatan tunggal (jenuh)",
      f: "R–CH=CH–R′ + H₂ → R–CH₂–CH₂–R′ (katalis Ni)", fx: "asam oleat C₁₈H₃₄O₂ + H₂ → asam stearat C₁₈H₃₆O₂; triolein C₅₇H₁₀₄O₆ + 3 H₂ → tristearin C₅₇H₁₁₀O₆", st: ["UNS", "+", "H2", "→", "SAT"],
      where: "Minyak cair menjadi lemak padat (hydrofat). Katalis nikel. Bila hanya sebagian (parsial), sebagian ikatan berubah menjadi bentuk trans." },
    { id: "oksidasi", name: "Oksidasi", dir: 1, g: "Oksidasi lemak",
      eq: [["UNS"], "+", ["O2"], "→", ["OOH"], "→", ["ALD"]],
      word: "asam lemak tak jenuh + oksigen → hidroperoksida → aldehida & keton (bau tengik)",
      f: "R–CH=CH–CH₂–R′ + O₂ → hidroperoksida R–CH=CH–CH(OOH)–R′ → aldehida R–CHO + keton", fx: "contoh hasil akhir: heksanal C₆H₁₂O (bau langu) dari asam linoleat", st: ["UNS", "+", "O2", "→", "OOH", "→", "ALD"],
      where: "Kerusakan saat disimpan dan dipanaskan. Dihambat antioksidan, dicegah dengan menjauhkan udara, cahaya, panas, dan jejak logam." },
    { id: "hdo", name: "Hydrotreating (HVO, SAF)", dir: 1, g: "Hydrotreating / hidrodeoksigenasi",
      eq: [["TG"], "+", ["H2", 12], "→", ["PROP"], "+", ["HC", 3], "+", ["H2O", 6]],
      word: "trigliserida + hidrogen → propana + hidrokarbon + air (sebagian oksigen lepas sebagai CO₂/CO)",
      f: "C₃H₅(OCOR)₃ + H₂ → C₃H₈ + 3 R–CH₃ + H₂O  (atau melepas CO₂: → C₃H₈ + 3 R–H + 3 CO₂)", fx: "tripalmitin C₅₁H₉₈O₆ + 12 H₂ → propana C₃H₈ + 3 heksadekana C₁₆H₃₄ + 6 H₂O; jalur dekarboksilasi: C₅₁H₉₈O₆ + 3 H₂ → C₃H₈ + 3 pentadekana C₁₅H₃₂ + 3 CO₂", st: ["TG", "+", "H2", "→", "PROP", "+", ["ALK", 3], "+", "H2O"],
      where: "Membuang seluruh oksigen sehingga hasilnya hidrokarbon murni yang sifatnya sama dengan solar atau avtur fosil." },
    { id: "hidrogenolisis", name: "Hidrogenasi ester (alkohol lemak)", dir: 1, g: "Alkohol lemak",
      word: "metil ester + 2 hidrogen → alkohol lemak + metanol",
      f: "R–COOCH₃ + 2 H₂ → R–CH₂OH + CH₃OH (katalis tembaga, ±200–250 °C, ±200–300 bar)", fx: "metil palmitat C₁₇H₃₄O₂ + 2 H₂ → heksadekanol (setil alkohol) C₁₆H₃₄O + CH₄O",
      st: ["ME", "+", ["H2", 2], "→", "FOH", "+", "MEOH"],
      where: "Cara utama membuat alkohol lemak (C12–C18) untuk surfaktan dan kosmetik. Gugus ester (bukan ikatan rangkap) yang dijenuhkan, sehingga butuh tekanan sangat tinggi." },
    { id: "aminasi", name: "Nitrilasi & hidrogenasi (amina lemak)", dir: 1, g: "Nitril & nitrilasi",
      word: "asam lemak + amonia → nitril + air; nitril + hidrogen → amina lemak",
      f: "R–COOH + NH₃ → R–C≡N + 2 H₂O;  R–C≡N + 2 H₂ → R–CH₂NH₂", fx: "asam stearat C₁₈H₃₆O₂ + NH₃ → stearonitril C₁₈H₃₅N + 2 H₂O; lalu + 2 H₂ → oktadesilamina C₁₈H₃₉N",
      st: ["FA", "+", "NH3", "→", "NITRIL", "+", ["H2O", 2]],
      where: "Jalur pembuatan amina lemak, bahan surfaktan kationik, pelembut kain, dan bahan antigumpal pupuk." },
    { id: "epoksidasi", name: "Epoksidasi", dir: 1, g: null,
      word: "ikatan rangkap + hidrogen peroksida → cincin epoksida + air",
      f: "R–CH=CH–R′ + H₂O₂ → R–CH(–O–)CH–R′ + H₂O (melalui asam performat atau perasetat)", fx: "metil oleat C₁₉H₃₆O₂ + H₂O₂ → metil epoksistearat C₁₉H₃₆O₃ + H₂O",
      st: ["UNS", "+", "H2O2", "→", "EPOX", "+", "H2O"],
      where: "Membuat minyak terepoksidasi (plastisizer dan penstabil PVC) dan bahan poliol untuk poliuretan. Minyak dengan banyak ikatan rangkap lebih cocok, jadi olein lebih dipakai daripada stearin." },
    { id: "sulfonasi", name: "Sulfonasi metil ester (MES)", dir: 1, g: null,
      word: "metil ester + sulfur trioksida (lalu dinetralkan NaOH) → metil ester sulfonat",
      f: "R–CH₂–COOCH₃ + SO₃ → R–CH(SO₃H)–COOCH₃;  + NaOH → R–CH(SO₃Na)–COOCH₃ + H₂O", fx: "metil palmitat C₁₇H₃₄O₂ + SO₃ + NaOH → natrium metil ester sulfonat C₁₇H₃₃NaO₅S + H₂O",
      st: ["MEH", "+", "SO3", "+", "NAOH2", "→", "MES"],
      where: "Surfaktan anionik untuk deterjen dari metil ester sawit, pesaing LAS dari minyak bumi. Biasanya memakai metil ester C16–C18 hasil distilasi." },
    { id: "etoksilasi", name: "Etoksilasi", dir: 1, g: null,
      word: "alkohol lemak + n etilena oksida → etoksilat",
      f: "R–OH + n C₂H₄O → R–O–(CH₂CH₂O)ₙ–H (katalis KOH, ±150–180 °C)", fx: "alkohol laurat C₁₂H₂₆O + 7 C₂H₄O → laurat etoksilat 7 EO C₂₆H₅₄O₈",
      st: ["ROH", "+", ["EO", "n"], "→", "ETX"],
      where: "Membuat surfaktan nonionik (etoksilat) untuk deterjen, sampo, dan pengemulsi industri; bila disulfasi lagi menjadi SLES. Etilena oksida umumnya dari minyak bumi." },
    { id: "fermentasi", name: "Fermentasi etanol", dir: 1, g: "Bioetanol",
      word: "glukosa → 2 etanol + 2 karbon dioksida (oleh ragi)",
      f: "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂", fx: "180 g glukosa → 92 g etanol + 88 g CO₂ (hasil teoretis ±51% berat)",
      st: ["GLU", "→", ["ETOH", 2], "+", ["CO2", 2]],
      where: "Tahap akhir etanol dari biomassa sawit. Glukosa didapat dari selulosa tandan kosong setelah pra-perlakuan dan hidrolisis enzim." },
    { id: "biogas", name: "Penguraian anaerob (biogas)", dir: 1, g: null,
      word: "zat organik (contoh: glukosa) → metana + karbon dioksida, oleh mikroba tanpa oksigen",
      f: "C₆H₁₂O₆ → 3 CH₄ + 3 CO₂ (ringkasan; berlangsung bertahap oleh banyak jenis mikroba)", fx: "biogas POME berisi ±50–65% metana, sisanya terutama CO₂",
      st: ["GLU", "→", ["CH4", 3], "+", ["CO2", 3]],
      where: "Yang terjadi di kolam anaerob atau digester POME. Metana bisa dibakar untuk listrik; bila dilepas ke udara, metana adalah gas rumah kaca yang jauh lebih kuat daripada CO₂." }
  ];
  /* ---------- rumus struktur (atom & ikatan, pasangan elektron bebas ala Lewis) ----------
   * atom: [label, x, y, lp]   (x, y dalam satuan kisi; lp = jumlah pasangan elektron bebas)
   * ikatan: [i, j, orde]       (orde 1, 2, 3; 0 = ikatan ion, tidak digambar)
   */
  const U = 30;
  const ACOL = { C: "var(--ink)", H: "var(--muted)", O: "#c0392b", N: "#2f6fb0", Na: "#7a5aa6", Cl: "#2e8b57", S: "#b8860b", R: "var(--c-bahan)" };
  const acol = (l) => { const k = l.replace(/[⁺⁻₀-₉'’]/g, "").replace(/^(CH|H)\d?$/, "C"); return ACOL[l.startsWith("R") ? "R" : l.startsWith("Na") ? "Na" : l.startsWith("Cl") ? "Cl" : /^C/.test(k) ? "C" : k[0]] || "var(--ink)"; };
  const textW = (l) => [...l].reduce((w, ch) => w + (/[₀-₉⁺⁻']/.test(ch) ? 4.5 : 8.2), 0);
  const S = {
    H2O: { a: [["H", 0, 0.65], ["O", 0.8, 0, 2], ["H", 1.6, 0.65]], b: [[0, 1], [1, 2]], n: "air" },
    MEOH: { a: [["H", 0, 0], ["C", 1, 0], ["H", 1, -1], ["H", 1, 1], ["O", 2, 0, 2], ["H", 3, 0]], b: [[0, 1], [1, 2], [1, 3], [1, 4], [4, 5]], n: "metanol" },
    ETOH: { a: [["CH₃", 0, 0], ["CH₂", 1.2, 0], ["O", 2.2, 0, 2], ["H", 3, 0]], b: [[0, 1], [1, 2], [2, 3]], n: "etanol" },
    FA: { a: [["R", 0, 0], ["C", 1, 0], ["O", 1, -1, 2], ["O", 2, 0, 2], ["H", 3, 0]], b: [[0, 1], [1, 2, 2], [1, 3], [3, 4]], n: "asam lemak" },
    ME: { a: [["R", 0, 0], ["C", 1, 0], ["O", 1, -1, 2], ["O", 2, 0, 2], ["CH₃", 3.1, 0]], b: [[0, 1], [1, 2, 2], [1, 3], [3, 4]], n: "metil ester" },
    MEH: { a: [["R", 0, 0], ["CH₂", 1.2, 0], ["C", 2.3, 0], ["O", 2.3, -1, 2], ["O", 3.3, 0, 2], ["CH₃", 4.4, 0]], b: [[0, 1], [1, 2], [2, 3, 2], [2, 4], [4, 5]], n: "metil ester" },
    MES: { a: [["R", 0, 0], ["CH", 1.2, 0], ["SO₃⁻Na⁺", 1.2, -1.1], ["C", 2.3, 0], ["O", 2.3, 1, 2], ["O", 3.3, 0, 2], ["CH₃", 4.4, 0]], b: [[0, 1], [1, 2], [1, 3], [3, 4, 2], [3, 5], [5, 6]], n: "metil ester sulfonat (MES)" },
    SO3: { a: [["SO₃", 0, 0]], b: [], n: "sulfur trioksida" },
    NAOH2: { a: [["NaOH", 0, 0]], b: [], n: "" },
    GLY: { a: [["CH₂", 0, 0], ["CH", 0, 1.1], ["CH₂", 0, 2.2], ["O", 1.1, 0, 2], ["O", 1.1, 1.1, 2], ["O", 1.1, 2.2, 2], ["H", 2, 0], ["H", 2, 1.1], ["H", 2, 2.2]], b: [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 6], [4, 7], [5, 8]], n: "gliserol" },
    NAOH: { a: [["Na⁺", 0, 0], ["O⁻", 1.2, 0, 3], ["H", 2.1, 0]], b: [[1, 2]], n: "natrium hidroksida" },
    METO: { a: [["H", 0, 0], ["C", 1, 0], ["H", 1, -1], ["H", 1, 1], ["O⁻", 2.1, 0, 3]], b: [[0, 1], [1, 2], [1, 3], [1, 4]], n: "ion metoksida" },
    SOAP: { a: [["R", 0, 0], ["C", 1, 0], ["O", 1, -1, 2], ["O⁻", 2, 0, 3], ["Na⁺", 3.2, 0]], b: [[0, 1], [1, 2, 2], [1, 3]], n: "sabun" },
    HCL: { a: [["H", 0, 0], ["Cl", 1, 0, 3]], b: [[0, 1]], n: "asam klorida" },
    NACL: { a: [["Na⁺", 0, 0], ["Cl⁻", 1.3, 0]], b: [], n: "garam" },
    H2: { a: [["H", 0, 0], ["H", 1, 0]], b: [[0, 1]], n: "hidrogen" },
    O2: { a: [["O", 0, 0, 2], ["O", 1, 0, 2]], b: [[0, 1, 2]], n: "oksigen" },
    CO2: { a: [["O", 0, 0, 2], ["C", 1, 0], ["O", 2, 0, 2]], b: [[0, 1, 2], [1, 2, 2]], n: "karbon dioksida" },
    CH4: { a: [["C", 1, 1], ["H", 0, 1], ["H", 2, 1], ["H", 1, 0], ["H", 1, 2]], b: [[0, 1], [0, 2], [0, 3], [0, 4]], n: "metana" },
    NH3: { a: [["H", 0, 0], ["N", 1, 0, 1], ["H", 2, 0], ["H", 1, 1]], b: [[0, 1], [1, 2], [1, 3]], n: "amonia" },
    H2O2: { a: [["H", 0, 0], ["O", 1, 0, 2], ["O", 2, 0, 2], ["H", 3, 0]], b: [[0, 1], [1, 2], [2, 3]], n: "hidrogen peroksida" },
    UNS: { a: [["R", 0, 0], ["CH", 1, 0], ["CH", 2.1, 0], ["R'", 3.1, 0]], b: [[0, 1], [1, 2, 2], [2, 3]], n: "ikatan rangkap" },
    SAT: { a: [["R", 0, 0], ["CH₂", 1.2, 0], ["CH₂", 2.5, 0], ["R'", 3.6, 0]], b: [[0, 1], [1, 2], [2, 3]], n: "ikatan tunggal" },
    OOH: { a: [["R", 0, 0], ["CH", 1.1, 0], ["R'", 2.2, 0], ["O", 1.1, -1, 2], ["O", 1.1, -2, 2], ["H", 1.1, -2.9]], b: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5]], n: "hidroperoksida" },
    ALD: { a: [["R", 0, 0], ["C", 1, 0], ["O", 1, -1, 2], ["H", 2, 0]], b: [[0, 1], [1, 2, 2], [1, 3]], n: "aldehida" },
    EPOX: { a: [["R", 0, 0], ["CH", 1, 0], ["CH", 2.2, 0], ["R'", 3.2, 0], ["O", 1.6, -0.95, 2]], b: [[0, 1], [1, 2], [2, 3], [1, 4], [2, 4]], n: "epoksida" },
    FOH: { a: [["R", 0, 0], ["CH₂", 1.2, 0], ["O", 2.2, 0, 2], ["H", 3, 0]], b: [[0, 1], [1, 2], [2, 3]], n: "alkohol lemak" },
    ROH: { a: [["R", 0, 0], ["O", 1, 0, 2], ["H", 1.9, 0]], b: [[0, 1], [1, 2]], n: "alkohol lemak" },
    EO: { a: [["CH₂", 0, 0], ["CH₂", 1.3, 0], ["O", 0.65, -0.95, 2]], b: [[0, 1], [0, 2], [1, 2]], n: "etilena oksida" },
    ETX: { a: [["R", 0, 0], ["O", 1, 0, 2], ["(CH₂CH₂O)ₙ", 2.9, 0], ["H", 4.6, 0]], b: [[0, 1], [1, 2], [2, 3]], n: "etoksilat" },
    NITRIL: { a: [["R", 0, 0], ["C", 1, 0], ["N", 2, 0, 1]], b: [[0, 1], [1, 2, 3]], n: "nitril" },
    AMIN: { a: [["R", 0, 0], ["CH₂", 1.2, 0], ["N", 2.2, 0, 1], ["H", 3, 0], ["H", 2.2, 0.9]], b: [[0, 1], [1, 2], [2, 3], [2, 4]], n: "amina lemak" },
    ALK: { a: [["R", 0, 0], ["CH₃", 1.2, 0]], b: [[0, 1]], n: "hidrokarbon" },
    PROP: { a: [["CH₃", 0, 0], ["CH₂", 1.2, 0], ["CH₃", 2.4, 0]], b: [[0, 1], [1, 2]], n: "propana" },
    GLU: { a: [["C₆H₁₂O₆", 0, 0]], b: [], n: "glukosa" }
  };
  // gliserida: rows = isi tiap posisi: "R1" (asam lemak) atau null (–OH)
  function glyS(rows, n) {
    const a = [], b = [], dy = 1.7;
    rows.forEach((r, i) => {
      const y = i * dy, c = a.length;
      a.push([i === 1 ? "CH" : "CH₂", 0, y]);
      if (i) b.push([c - (rows[i - 1] ? 5 : 3), c]);
      a.push(["O", 1.1, y, 2]); b.push([c, c + 1]);
      if (r) { a.push(["C", 2.1, y]); a.push(["O", 2.1, y - 0.85, 2]); a.push([r, 3.1, y]); b.push([c + 1, c + 2], [c + 2, c + 3, 2], [c + 2, c + 4]); }
      else { a.push(["H", 1.9, y]); b.push([c + 1, c + 2]); }
    });
    return { a, b, n };
  }
  S.TG = glyS(["R₁", "R₂", "R₃"], "trigliserida");
  S.DG = glyS(["R₁", "R₂", null], "digliserida");
  S.MG = glyS(["R₁", null, null], "monogliserida");
  S.TGa = glyS(["R₁", "R₁", "R₁"], "lemak A");
  S.TGb = glyS(["R₂", "R₂", "R₂"], "minyak B");
  S.TGab = glyS(["R₁", "R₂", "R₁"], "campuran");
  S.TGba = glyS(["R₂", "R₁", "R₂"], "campuran");

  function drawMol(m, ox, oy) {
    const P = m.a.map(([l, x, y]) => [ox + x * U, oy + y * U]);
    let s = "";
    const hw = (l) => (l.length === 1 ? 6 : textW(l) / 2 + 2);
    m.b.forEach(([i, j, o = 1]) => {
      if (!o) return;
      const [x1, y1] = P[i], [x2, y2] = P[j], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      const r1 = Math.abs(ux) * hw(m.a[i][0]) + Math.abs(uy) * 8, r2 = Math.abs(ux) * hw(m.a[j][0]) + Math.abs(uy) * 8;
      const ax = x1 + ux * r1, ay = y1 + uy * r1, bx = x2 - ux * r2, by = y2 - uy * r2, px = -uy, py = ux;
      const offs = o === 1 ? [0] : o === 2 ? [-2.4, 2.4] : [-3.6, 0, 3.6];
      offs.forEach((k) => { s += `<line x1="${(ax + px * k).toFixed(1)}" y1="${(ay + py * k).toFixed(1)}" x2="${(bx + px * k).toFixed(1)}" y2="${(by + py * k).toFixed(1)}" class="st-bond"/>`; });
    });
    m.a.forEach(([l, , , lp = 0], i) => {
      const [x, y] = P[i];
      s += `<text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" text-anchor="middle" class="st-at" style="fill:${acol(l)}">${l}</text>`;
      if (lp) {
        const bd = m.b.filter((q) => q[0] === i || q[1] === i).map((q) => { const o = P[q[0] === i ? q[1] : q[0]]; return Math.atan2(o[1] - y, o[0] - x); });
        const cand = [0, 45, 90, 135, 180, 225, 270, 315].map((d) => d * Math.PI / 180);
        const dist = (a, b) => { const d = Math.abs(a - b) % (2 * Math.PI); return Math.min(d, 2 * Math.PI - d); };
        const away = bd.length ? Math.atan2(-bd.reduce((q, t) => q + Math.sin(t), 0), -bd.reduce((q, t) => q + Math.cos(t), 0)) : -Math.PI / 2;
        // pilih kombinasi arah yang paling berjauhan dari ikatan dan dari sesamanya
        let bestSet = null, bestScore = -1;
        const combo = (start, pick) => {
          if (pick.length === lp) {
            const all = [...bd, ...pick]; let mn = 9;
            for (let p1 = 0; p1 < all.length; p1++) for (let p2 = p1 + 1; p2 < all.length; p2++) mn = Math.min(mn, dist(all[p1], all[p2]));
            const sc = mn - 0.05 * pick.reduce((q, c) => q + dist(c, away), 0);
            if (sc > bestScore + 1e-6) { bestScore = sc; bestSet = pick.slice(); }
            return;
          }
          for (let q = start; q < cand.length; q++) { pick.push(cand[q]); combo(q + 1, pick); pick.pop(); }
        };
        combo(0, []);
        (bestSet || []).forEach((best) => {
          const r = l.length > 1 ? hw(l) + 3 : 10, cx = x + Math.cos(best) * r, cy = y + Math.sin(best) * r, qx = -Math.sin(best) * 2.6, qy = Math.cos(best) * 2.6;
          s += `<circle cx="${(cx + qx).toFixed(1)}" cy="${(cy + qy).toFixed(1)}" r="1.25" class="st-lp"/><circle cx="${(cx - qx).toFixed(1)}" cy="${(cy - qy).toFixed(1)}" r="1.25" class="st-lp"/>`;
        });
      }
    });
    return s;
  }
  function bbox(m) {
    const xs = m.a.map((p) => p[1]), ys = m.a.map((p) => p[2]);
    const wl = m.a.map((p) => textW(p[0]) / 2 / U);
    return { x0: Math.min(...xs.map((x, i) => x - wl[i])) - 0.35, x1: Math.max(...xs.map((x, i) => x + wl[i])) + 0.35, y0: Math.min(...ys) - 0.6, y1: Math.max(...ys) + 0.6 };
  }
  // tokens: "S.KEY" atau [KEY, koef] atau operator
  function structEq(tokens, aria, wrap = true) {
    const items = tokens.map((t) => (typeof t === "string" && !S[t] ? { op: t } : { m: S[Array.isArray(t) ? t[0] : t], k: Array.isArray(t) ? t[1] : 1 }));
    const H = Math.max(...items.filter((i) => i.m).map((i) => { const b = bbox(i.m); return b.y1 - b.y0; })) * U + 30;
    const mid = H / 2 - 8;
    if (wrap) {
      // tiap molekul satu gambar; baris otomatis turun bila tidak muat, jadi tidak ada yang terpotong
      return `<div class="st-flow" role="img" aria-label="${esc(aria || "")}">` + items.map((it) => {
        if (it.op) return `<span class="st-flow-op">${it.op}</span>`;
        const b = bbox(it.m), mw = (b.x1 - b.x0) * U, w = Math.ceil(Math.max(mw, it.m.n ? textW(it.m.n) * 0.8 : 0) + 6);
        const h = Math.ceil((b.y1 - b.y0) * U + (it.m.n ? 22 : 6)), ox = (w - mw) / 2 - b.x0 * U, oy = 3 - b.y0 * U;
        const svg = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${drawMol(it.m, ox, oy)}${it.m.n ? `<text x="${w / 2}" y="${h - 4}" text-anchor="middle" class="st-n">${it.m.n}</text>` : ""}</svg>`;
        return `<span class="st-flow-m">${it.k !== 1 ? `<span class="st-flow-k">${it.k}</span>` : ""}${svg}</span>`;
      }).join("") + `</div>`;
    }
    let x = 8, s = "";
    items.forEach((it) => {
      if (it.op) { s += `<text x="${x + 14}" y="${mid + 6}" text-anchor="middle" class="st-op">${it.op}</text>`; x += 28; return; }
      if (it.k !== 1) { s += `<text x="${x + 6}" y="${mid + 5}" text-anchor="middle" class="st-k">${it.k}</text>`; x += 16; }
      const b = bbox(it.m), ox = x - b.x0 * U, oy = mid - ((b.y0 + b.y1) / 2) * U;
      s += drawMol(it.m, ox, oy);
      if (it.m.n) s += `<text x="${x + (b.x1 - b.x0) * U / 2}" y="${H - 6}" text-anchor="middle" class="st-n">${it.m.n}</text>`;
      x += (b.x1 - b.x0) * U + 6;
    });
    return `<svg viewBox="0 0 ${Math.ceil(x + 6)} ${Math.ceil(H)}" width="${Math.ceil(x + 6)}" role="img" aria-label="${esc(aria || "")}">${s}</svg>`;
  }

  const DIR = { 1: ["→", "searah"], 2: ["⇌", "bolak-balik"] };

  function renderRx(host, list) {
    host.innerHTML = list.map((r) => `
      <article class="rx-card" id="rx-${r.id}" data-rxid="${r.id}">
        <header><h3>${esc(r.name)}</h3><span class="rx-dir d${r.dir}" title="${r.dir === 2 ? "Reaksi bisa berbalik arah; berhenti di titik setimbang" : "Praktis berjalan satu arah"}">${DIR[r.dir][0]} ${DIR[r.dir][1]}</span></header>
        ${r.eq ? `<div class="rx-pic">${equation(r.eq, { aria: r.word })}</div>` : ""}
        <p class="rx-word">${esc(r.word)}</p>
        ${r.f ? `<p class="rx-f"><span class="rx-lab">Rumus</span>${esc(r.f)}</p>` : ""}
        ${r.fx ? `<p class="rx-f rx-fx"><span class="rx-lab">Contoh</span>${esc(r.fx)}</p>` : ""}
        ${r.st ? `<details class="rx-st" open><summary>Rumus struktur Lewis (atom, ikatan, elektron bebas)</summary><div class="rx-st-pic">${structEq(r.st, r.f)}</div></details>` : ""}
        <p class="rx-where">${esc(r.where)}</p>
        ${m3Section(r.id)}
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

  // 15–16. alur pabrik biodiesel & oleokimia
  const fDrop = (x, y, col) => `<path transform="translate(${x} ${y})" d="M0 -24 C0 -24 -17 0 -17 9 a17 17 0 0 0 34 0 C17 0 0 -24 0 -24z" fill="${col}" stroke="var(--ink)" stroke-opacity=".2"/>`;
  const fBox = (x, y, w, t1, t2, dash) => `<rect x="${x}" y="${y}" width="${w}" height="46" rx="8" fill="var(--surface, #fff)" stroke="${dash ? C.muted : "var(--ink)"}" stroke-opacity="${dash ? 1 : 0.55}"${dash ? ' stroke-dasharray="4 3"' : ""}/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" class="lbl">${t1}</text><text x="${x + w / 2}" y="${y + 36}" text-anchor="middle" class="lbl2">${t2}</text>`;
  const fArr = (d, dash) => `<path d="${d}" class="rx-arrow"${dash ? ' stroke-dasharray="4 3"' : ""} marker-end="url(#rxa)"/>`;
  FIG.alurbio = () => `<h4>Minyak + metanol → biodiesel + gliserin</h4>
      <svg viewBox="0 0 760 248" role="img" aria-label="Alur pabrik biodiesel: minyak melewati perlakuan awal, transesterifikasi dengan metanol dan katalis, pemisahan dua lapisan, pencucian dan pengeringan menjadi biodiesel. Fase gliserol diolah menjadi gliserin kasar, fatty matter, dan garam, sementara metanol dipulihkan kembali ke reaktor.">${DEFS}
        ${fDrop(40, 70, "#f6d77a")}<text x="40" y="110" text-anchor="middle" class="lbl">Minyak</text><text x="40" y="125" text-anchor="middle" class="lbl2">RBDPO/DBPO</text>
        ${fArr("M60 66 H84")}
        ${fBox(88, 43, 118, "Perlakuan awal", "bila bahan kotor", true)}
        ${fArr("M147 89 V118")}<text x="154" y="106" class="lbl2">tanah pemucat</text><text x="154" y="119" class="lbl2">bekas, air</text>
        ${fArr("M206 66 H224")}
        <text x="296" y="16" text-anchor="middle" class="lbl2">metanol + katalis</text>${fArr("M296 22 V41")}
        ${fBox(228, 43, 136, "Transesterifikasi", "±60 °C, katalis basa")}
        ${fArr("M364 66 H382")}
        ${fBox(386, 43, 94, "Pemisahan", "dua lapisan")}
        ${fArr("M480 66 H500")}
        ${fBox(504, 43, 128, "Cuci & keringkan", "air ≤ 350 ppm")}
        ${fArr("M568 89 V110")}<text x="568" y="124" text-anchor="middle" class="lbl2">air cuci</text>
        ${fArr("M632 66 H654")}
        ${fDrop(684, 70, "#e9b949")}<text x="684" y="110" text-anchor="middle" class="lbl">Biodiesel</text><text x="684" y="125" text-anchor="middle" class="lbl2">B100 (FAME)</text>
        ${fArr("M433 89 V146")}<text x="439" y="122" class="lbl2">fase gliserol</text>
        ${fBox(356, 148, 154, "Olah fase gliserol", "diasamkan, metanol diuap")}
        ${fArr("M510 171 H530")}
        <text x="536" y="160" class="lbl2">gliserin kasar ±80–88%</text><text x="536" y="176" class="lbl2">fatty matter (dari sabun)</text><text x="536" y="192" class="lbl2">garam (dari katalis)</text>
        ${fArr("M356 171 H296 V91", true)}<text x="290" y="140" text-anchor="end" class="lbl2">metanol dipulihkan</text>
        <text x="380" y="236" text-anchor="middle" class="lbl2">Per 100 kg minyak + ±11 kg metanol → ±97 kg biodiesel + ±13 kg gliserin kasar + ±1 kg fatty matter (nilai tengah)</text>
      </svg>
      <figcaption>Kotak bergaris putus-putus hanya ada di pabrik yang memakai bahan ber-ALB tinggi atau CPO. Sebagian pabrik juga menyuling biodieselnya (distilasi vakum) sehingga keluar fraksi ringan dan fraksi berat.</figcaption>`;
  FIG.aluroleo = () => `<h4>Tiga jalur di pabrik oleokimia</h4>
      <svg viewBox="0 0 760 278" role="img" aria-label="Alur pabrik oleokimia: minyak dipecah dengan air (fat splitting) lalu didistilasi vakum menjadi asam lemak per rantai dan pitch. Air manis dari splitting dimurnikan menjadi gliserin murni. Jalur ketiga: minyak ditransesterifikasi menjadi metil ester lalu dihidrogenolisis menjadi alkohol lemak, metanolnya dipakai lagi dan gliserolnya ke unit gliserin.">${DEFS}
        ${fDrop(40, 148, "#f6d77a")}<text x="40" y="188" text-anchor="middle" class="lbl">Minyak</text><text x="40" y="203" text-anchor="middle" class="lbl2">sawit / inti</text>
        ${fArr("M57 136 C76 136 76 53 96 53")}${fArr("M57 160 C76 160 76 243 96 243")}
        ${fBox(100, 30, 150, "Fat splitting", "±255 °C, ±55 bar, air")}
        ${fArr("M250 53 H268")}
        ${fBox(272, 30, 160, "Distilasi vakum", "dipisah menurut rantai C")}
        ${fArr("M432 53 H452")}
        <text x="458" y="40" class="lbl2">asam laurat, miristat (C12–C14)</text><text x="458" y="56" class="lbl2">asam palmitat, stearat, oleat</text><text x="458" y="72" class="lbl2">→ dihidrogenasi bila perlu jenuh</text>
        ${fArr("M352 76 V96")}<text x="352" y="110" text-anchor="middle" class="lbl2">pitch (residu)</text>
        ${fArr("M170 76 V128")}<text x="178" y="98" class="lbl2">air manis</text><text x="178" y="112" class="lbl2">10–20% gliserol</text>
        ${fBox(100, 130, 150, "Pemurnian gliserin", "evaporasi, distilasi")}
        ${fArr("M250 153 H268")}
        <text x="274" y="148" class="lbl">gliserin murni ≥ 99,5%</text><text x="274" y="164" class="lbl2">mutu farmasi</text>
        ${fBox(100, 220, 150, "Transesterifikasi", "+ metanol → metil ester")}
        ${fArr("M178 220 V178", true)}<text x="184" y="204" class="lbl2">gliserol</text>
        ${fArr("M250 243 H268")}
        <text x="352" y="204" text-anchor="middle" class="lbl2">H₂</text>${fArr("M352 208 V218")}
        ${fBox(272, 220, 160, "Hidrogenolisis", "±250 °C, ±250 bar, Cu")}
        ${fArr("M432 243 H452")}
        <text x="458" y="238" class="lbl">alkohol lemak C12–C18</text><text x="458" y="254" class="lbl2">metanol lepas, dipakai lagi</text>
      </svg>
      <figcaption>Ketiga produk dasar ini sering langsung diolah lagi di kompleks yang sama: asam lemak menjadi sabun, alkohol lemak menjadi surfaktan seperti SLS, gliserol + asam lemak menjadi pengemulsi GMS.</figcaption>`;

  // 17. peta antar pabrik
  FIG.antarpabrik = () => {
    const N = (x, y, w, t1, t2, href, col) => `<a href="${href}"><rect x="${x}" y="${y}" width="${w}" height="44" rx="9" fill="var(--surface, #fff)" stroke="${col}" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + 19}" text-anchor="middle" class="lbl">${t1}</text><text x="${x + w / 2}" y="${y + 35}" text-anchor="middle" class="lbl2">${t2}</text></a>`;
    const L = (x, y, t, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" class="lbl2" style="paint-order:stroke;stroke:var(--surface,#fff);stroke-width:4px">${t}</text>`;
    return `<h4>Produk satu pabrik menjadi bahan baku pabrik berikutnya</h4>
      <svg viewBox="0 0 760 300" role="img" aria-label="Kebun memasok TBS ke PKS. PKS memasok inti ke pabrik minyak inti, CPO ke refinery, dan biomassa serta limbah cair ke pabrik biomassa dan biogas. Pabrik minyak inti memasok bungkil ke pakan ternak dan CPKO ke refinery. Refinery memasok olein dan stearin ke pabrik pangan, RBDPO ke pabrik biodiesel, serta stearin dan PFAD ke pabrik oleokimia. Pabrik biodiesel memasok gliserin kasar ke pabrik oleokimia.">${DEFS}
        ${fArr("M114 171 H156")}${L(135, 163, "TBS")}
        ${fArr("M280 160 C304 160 300 62 326 62")}${L(300, 104, "inti")}
        ${fArr("M280 171 H326")}${L(303, 164, "CPO")}
        ${fArr("M280 182 C304 182 300 272 326 272")}${L(296, 236, "biomassa,", "end")}${L(296, 249, "POME", "end")}
        ${fArr("M480 52 C506 52 508 36 536 36")}${L(508, 34, "bungkil")}
        ${fArr("M405 84 V146")}${L(411, 120, "CPKO", "start")}
        ${fArr("M480 160 C508 160 508 106 536 106")}${L(512, 142, "olein, stearin", "start")}
        ${fArr("M480 171 C508 171 508 176 536 176")}${L(508, 168, "RBDPO")}
        ${fArr("M480 182 C508 182 508 246 536 246")}${L(500, 216, "stearin, PFAD", "end")}
        ${fArr("M615 198 V222")}${L(621, 214, "gliserin", "start")}
        ${N(14, 149, 100, "Kebun", "TBS", "#bahan", "var(--c-utama)")}
        ${N(160, 149, 120, "PKS", "CPO + inti", "#pks", "var(--c-bahan)")}
        ${N(330, 40, 150, "Pabrik minyak inti", "CPKO + bungkil", "#pabrikkcp", "var(--c-bahan)")}
        ${N(330, 149, 150, "Refinery", "RBDPO, olein, PFAD", "#pabrikref", "var(--c-bahan)")}
        ${N(330, 250, 150, "Biomassa & biogas", "listrik, pelet, kompos", "#klaster/biomassa", "var(--c-residu)")}
        ${N(540, 14, 150, "Pakan ternak", "bungkil, PFAD", "#klaster/inti", "var(--c-samping)")}
        ${N(540, 84, 150, "Pangan & lemak", "minyak goreng, margarin", "#klaster/pangan", "var(--c-samping)")}
        ${N(540, 154, 150, "Pabrik biodiesel", "B100 → dicampur solar", "#pabrikbio", "var(--c-penolong)")}
        ${N(540, 224, 150, "Pabrik oleokimia", "asam lemak, gliserin", "#pabrikoleo", "var(--c-penolong)")}
      </svg>
      <figcaption>Disederhanakan: hanya aliran utama. Ketuk kotak untuk membuka babnya. Pabrik oleokimia juga menerima minyak inti, dan PFAD juga dipakai pabrik biodiesel dan pakan.</figcaption>`;
  };

  // 12. struktur Lewis langkah demi langkah
  FIG.lewis = () => {
    const one = (k, title, count) => `<div class="lw-cell"><div class="lw-pic">${structEq([k], title)}</div><p class="lw-t"><b>${title}</b></p><p class="lw-c">${count}</p></div>`;
    return `<h4>Struktur Lewis: siapa berbagi elektron dengan siapa</h4>
      <div class="lw-grid">
        ${one("H2O", "Air, H₂O", "O punya 6 elektron terluar, tiap H 1 → total 8. Dua ikatan O–H (4 elektron) + dua pasangan bebas di O (4 elektron).")}
        ${one("MEOH", "Metanol, CH₃OH", "C 4 + O 6 + 4×H 1 = 14. Lima ikatan (10 elektron) + dua pasangan bebas di O (4 elektron).")}
        ${one("CO2", "Karbon dioksida, CO₂", "C 4 + 2×O 6 = 16. Dua ikatan rangkap C=O (8 elektron) + dua pasangan bebas di tiap O (8 elektron).")}
        ${one("NH3", "Amonia, NH₃", "N 5 + 3×H 1 = 8. Tiga ikatan N–H (6 elektron) + satu pasangan bebas di N (2 elektron).")}
      </div>
      <figcaption>Aturan praktis: setiap garis = 2 elektron yang dipakai bersama. Atom C, N, O cenderung dikelilingi 8 elektron (aturan oktet), H cukup 2. Karena itu karbon selalu punya 4 ikatan, nitrogen 3, oksigen 2, dan hidrogen 1. Pasangan elektron bebas (titik merah) tidak dipakai berikatan, tetapi ikut menentukan bentuk molekul dan membuat oksigen bersifat agak negatif.</figcaption>`;
  };

  // 12b. struktur Lewis gugus-gugus pada minyak dan produknya
  FIG.lewisminyak = () => {
    const one = (k, title, txt) => `<div class="lw-cell"><div class="lw-pic">${structEq([k], title)}</div><p class="lw-t"><b>${title}</b></p><p class="lw-c">${txt}</p></div>`;
    return `<h4>Struktur Lewis pada molekul minyak dan produknya</h4>
      <div class="lw-grid">
        ${one("FA", "Asam lemak, R–COOH", "Karbon karboksil punya 4 ikatan: ke R, rangkap ke O, dan tunggal ke O–H. Tiap oksigen membawa 2 pasangan bebas. H pada O–H mudah lepas sebagai H⁺, maka gugus ini bersifat asam.")}
        ${one("ME", "Metil ester, R–COOCH₃", "Sama seperti asam lemak, tetapi H pada O diganti CH₃. Tidak ada H yang mudah lepas, sehingga ester tidak menetralkan basa; ia hanya tersabunkan perlahan bila ada basa dan air.")}
        ${one("UNS", "Ikatan rangkap C=C", "Dua pasang elektron di antara dua karbon. Pasangan kedua (ikatan pi) lebih terbuka dan mudah diserang hidrogen, oksigen, atau yodium. Inilah dasar hidrogenasi, ketengikan, dan angka yodium.")}
        ${one("GLY", "Gliserol", "Tiga gugus –OH; tiap oksigen punya 2 ikatan dan 2 pasangan bebas. Gugus ini membentuk ikatan hidrogen dengan air, sehingga gliserol larut di air dan terpisah dari biodiesel.")}
        ${one("METO", "Ion metoksida, CH₃O⁻", "C 4 + 3 × H 1 + O 6 + 1 elektron tambahan = 14. Oksigen punya 1 ikatan dan 3 pasangan bebas, muatan formalnya −1. Pasangan bebas inilah yang menyerang karbon C=O saat transesterifikasi.")}
        ${one("SOAP", "Sabun, R–COO⁻ Na⁺", "H⁺ pada asam lemak diganti Na⁺. Muatan negatif tersebar di kedua oksigen (resonansi). Kepala bermuatan ini suka air, ekor R suka minyak.")}
      </div>
      <figcaption>R adalah rantai karbon panjang (misalnya 15 sampai 17 karbon pada asam palmitat dan oleat). Rantai itu hanya berisi ikatan C–C dan C–H tanpa pasangan bebas, sehingga tidak ikut digambar: yang menentukan reaksi adalah kepala molekulnya dan ikatan rangkapnya.</figcaption>`;
  };

  // 13. empat jenis ikatan & gaya antarmolekul
  FIG.ikatan = () => {
    const box = (x, t, sub) => `<text x="${x + 105}" y="22" text-anchor="middle" class="lbl">${t}</text><text x="${x + 105}" y="38" text-anchor="middle" class="lbl2">${sub}</text>`;
    const atom = (x, y, r, col, l, lc = "#fff") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" class="mini-w" style="font-size:12px;fill:${lc}">${l}</text>`;
    const O = "#e0452e", Hc = "#cfd3d6", Cc = "#5b6168", Na = "#9b6ad6", Cl = "#2e8b57";
    // kovalen: dua C berbagi pasangan elektron
    let a = box(0, "Kovalen", "berbagi elektron") + `<ellipse cx="105" cy="92" rx="58" ry="30" fill="none" stroke="${C.line}" stroke-dasharray="3 3"/>` + atom(80, 92, 20, Cc, "C") + atom(130, 92, 20, Cc, "C") + `<circle cx="105" cy="86" r="3" fill="${C.acid}"/><circle cx="105" cy="98" r="3" fill="${C.acid}"/><text x="105" y="146" text-anchor="middle" class="lbl2">C–C, C–H, C=O, O–H</text><text x="105" y="161" text-anchor="middle" class="lbl2">ikatan di dalam molekul minyak</text>`;
    // ion
    let b = box(220, "Ion", "serah-terima elektron") + atom(295, 92, 16, Na, "Na⁺") + atom(360, 92, 24, Cl, "Cl⁻") + `<path d="M312 70 C328 56 344 56 352 66" class="rx-arrow" marker-end="url(#rxa)"/><text x="330" y="52" text-anchor="middle" class="lbl2">1 elektron</text><text x="325" y="146" text-anchor="middle" class="lbl2">garam dapur, sabun (Na⁺ ⁻OOC–R)</text><text x="325" y="161" text-anchor="middle" class="lbl2">ditarik oleh muatan + dan −</text>`;
    // hidrogen
    const water = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">${atom(0, 0, 13, O, "O")}${atom(-15, 12, 8, Hc, "H", "#333")}${atom(15, 12, 8, Hc, "H", "#333")}</g>`;
    let c = box(440, "Ikatan hidrogen", "tarikan antarmolekul, sedang") + water(500, 82, 0) + water(565, 112, 200) + `<path d="M515 94 L552 104" stroke="${C.penolong || "var(--c-penolong)"}" stroke-width="2" stroke-dasharray="3 3"/><text x="545" y="146" text-anchor="middle" class="lbl2">H pada O–H menarik O tetangga</text><text x="545" y="161" text-anchor="middle" class="lbl2">air, gliserol: kental, didih tinggi</text>`;
    // van der waals
    const zz = (y) => `<polyline points="${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `${712 + i * 14},${y + (i % 2 ? 6 : 0)}`).join(" ")}" fill="none" stroke="var(--c-bahan)" stroke-width="3" stroke-linejoin="round"/>`;
    let d = box(660, "Van der Waals", "tarikan lemah, rantai panjang") + zz(70) + zz(90) + zz(110) + `<path d="M740 79 V88 M770 79 V88 M740 99 V108 M770 99 V108" stroke="${C.muted}" stroke-dasharray="2 2"/><text x="765" y="146" text-anchor="middle" class="lbl2">makin panjang & lurus, makin kuat</text><text x="765" y="161" text-anchor="middle" class="lbl2">karena itu palmitat padat, oleat cair</text>`;
    return `<h4>Empat cara atom dan molekul saling menempel</h4>
      <svg viewBox="0 0 880 172" role="img" aria-label="Ikatan kovalen, ikatan ion, ikatan hidrogen, dan gaya van der Waals">${DEFS}${a}${b}${c}${d}
        <line x1="218" y1="12" x2="218" y2="166" stroke="${C.line}"/><line x1="438" y1="12" x2="438" y2="166" stroke="${C.line}"/><line x1="658" y1="12" x2="658" y2="166" stroke="${C.line}"/></svg>
      <figcaption>Dua yang pertama adalah ikatan kimia sungguhan yang menyusun molekul; memutusnya berarti reaksi kimia. Dua yang terakhir hanya tarikan antarmolekul; memutusnya cukup dengan panas (meleleh, menguap). Contohnya, saat minyak sawit meleleh, yang lepas adalah tarikan van der Waals antar-rantai, bukan ikatan di dalam molekulnya.</figcaption>`;
  };

  // 14. polar vs nonpolar
  FIG.polar = () => {
    const O = "#e0452e", Hc = "#cfd3d6";
    const atom = (x, y, r, col, l, lc = "#fff") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="mini-w" style="font-size:11px;fill:${lc}">${l}</text>`;
    const micelle = (cx, cy) => [...Array(12)].map((_, i) => { const t = i * 30 * Math.PI / 180, x1 = cx + Math.cos(t) * 34, y1 = cy + Math.sin(t) * 34, x2 = cx + Math.cos(t) * 12, y2 = cy + Math.sin(t) * 12; return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--c-bahan)" stroke-width="2.4"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="5" fill="#2f6fb0"/>`; }).join("") + `<circle cx="${cx}" cy="${cy}" r="9" fill="#c2410c" opacity=".8"/>`;
    return `<h4>Polar dan nonpolar: kenapa minyak dan air tidak bercampur</h4>
      <svg viewBox="0 0 740 220" role="img" aria-label="Molekul air polar dengan muatan parsial; corong pemisah berisi FAME di atas dan gliserol di bawah; misel sabun mengurung minyak">${DEFS}
        <text x="20" y="22" class="lbl">1. Muatan tidak rata</text>
        ${atom(90, 90, 20, O, "O")}${atom(62, 118, 12, Hc, "H", "#333")}${atom(118, 118, 12, Hc, "H", "#333")}
        <text x="90" y="58" text-anchor="middle" class="lbl" style="fill:${O}">δ−</text><text x="48" y="146" class="lbl">δ+</text><text x="122" y="146" class="lbl">δ+</text>
        <text x="20" y="176" class="lbl2">O menarik elektron lebih kuat daripada H:</text><text x="20" y="191" class="lbl2">ujung O agak negatif, ujung H agak positif.</text><text x="20" y="206" class="lbl2">C–H hampir rata → rantai minyak nonpolar.</text>
        <line x1="255" y1="12" x2="255" y2="210" stroke="${C.line}"/>
        <text x="275" y="22" class="lbl">2. Sejenis melarutkan sejenis</text>
        <path d="M330 40 h80 v60 l-26 70 h-28 l-26 -70 z" fill="none" stroke="${C.muted}" stroke-width="1.5"/>
        <path d="M331 52 h78 v48 l-4 10 h-70 l-4 -10 z" fill="#f6d77a" opacity=".85"/>
        <path d="M335 110 h70 l-21 58 h-28 z" fill="#4a90c2" opacity=".55"/>
        <text x="420" y="80" class="lbl2">FAME / minyak</text><text x="420" y="94" class="lbl2">nonpolar, ringan (0,88)</text>
        <text x="420" y="138" class="lbl2">gliserol + metanol</text><text x="420" y="152" class="lbl2">polar, berat (1,26)</text>
        <text x="275" y="191" class="lbl2">Begitulah gliserol dipisahkan dari FAME:</text><text x="275" y="206" class="lbl2">dibiarkan mengendap atau disentrifus.</text>
        <line x1="530" y1="12" x2="530" y2="210" stroke="${C.line}"/>
        <text x="550" y="22" class="lbl">3. Sabun sebagai jembatan</text>
        ${micelle(630, 100)}
        <text x="550" y="176" class="lbl2">Kepala polar (biru) menghadap air,</text><text x="550" y="191" class="lbl2">ekor nonpolar mengurung minyak</text><text x="550" y="206" class="lbl2">di tengah: disebut misel.</text>
      </svg>
      <figcaption>Molekul polar (air, gliserol, metanol, garam) mudah bercampur sesamanya; molekul nonpolar (minyak, FAME, solar, HVO) bercampur sesamanya. Sabun dan pengemulsi bersifat amfifilik: punya bagian polar dan nonpolar sekaligus, sehingga bisa menyatukan keduanya.</figcaption>`;
  };

  /* ---------- render ---------- */
  document.querySelectorAll("figure[data-illus]").forEach((f) => { const fn = FIG[f.dataset.illus]; if (fn) f.innerHTML = uniq(fn()); });
  const cat = document.getElementById("rxCatalog");
  const openAll = document.getElementById("rxOpenAll");
  if (openAll) openAll.addEventListener("click", () => {
    const ds = [...document.querySelectorAll("#rxCatalog details.rx-st")], anyClosed = ds.some((d) => !d.open);
    ds.forEach((d) => { d.open = anyClosed; });
    openAll.textContent = anyClosed ? "Tutup semua rumus struktur" : "Buka semua rumus struktur";
    openAll.dataset.state = anyClosed ? "open" : "closed";
  });
  /* ---------- blok reaksi untuk kartu proses & bab pabrik ----------
     Gambar molekul, rumus umum, contoh rumus molekul, rumus struktur Lewis, dan model 3D
     untuk setiap molekul yang ikut bereaksi. */
  const RXMOL = {
    hidrolisis: ["pop", "air", "gliserol", "palmitat"],
    esterifikasi: ["palmitat", "metanol", "fame", "air"],
    transesterifikasi: ["pop", "metanol", "gliserol", "fame"],
    gliserolisis: ["pop", "gliserol"],
    interesterifikasi: ["pop", "palmitat", "oleat"],
    penyabunan: ["pop", "naoh", "gliserol", "sabun"],
    netralisasi: ["palmitat", "naoh", "sabun", "air"],
    asidulasi: ["sabun", "palmitat"],
    hidrogenasi: ["oleat", "h2", "stearat", "elaidat"],
    oksidasi: ["oleat"],
    hdo: ["pop", "h2", "hvo", "propana", "air", "co2"],
    hidrogenolisis: ["fame", "h2", "setil", "metanol"],
    aminasi: ["stearat", "amonia", "air", "h2"],
    epoksidasi: ["oleat", "air"],
    sulfonasi: ["fame", "naoh", "air"],
    etoksilasi: ["setil"],
    fermentasi: ["etanol", "co2"],
    biogas: ["metana", "co2"]
  };
  const PROC_RX = {
    neutral: ["netralisasi"], hidro: ["hidrogenasi"], interest: ["interesterifikasi"], reester: ["-hidrolisis"],
    glycerolysis: ["gliserolisis"], split: ["hidrolisis"], me: ["transesterifikasi", "esterifikasi"], foh: ["hidrogenolisis"],
    sabun: ["penyabunan", "netralisasi"], surfak: ["sulfonasi", "etoksilasi", "aminasi"], ester: ["esterifikasi", "epoksidasi"],
    hvo: ["hdo"], pome: ["biogas"], amina: ["aminasi"], lignosel: ["fermentasi"]
  };
  const swapSide = (t) => { const p = String(t).split(" ⇌ "); return p.length === 2 ? p[1] + " ⇌ " + p[0] : t; };
  function rxGet(key) {
    const rev = key[0] === "-", id = rev ? key.slice(1) : key, r = RX.find((x) => x.id === id);
    if (!r || !rev) return r;
    return Object.assign({}, r, { rev: true, name: id === "hidrolisis" ? "Esterifikasi gliserol (kebalikan hidrolisis)" : r.name + " (arah balik)",
      eq: r.eq && r.eq.slice().reverse(), st: r.st && r.st.slice().reverse(), word: swapSide(r.word), f: swapSide(r.f), fx: swapSide(r.fx) });
  }
  const MOLNAME = (id) => { const m = window.MOL3D && MOL3D.MOLS.find((x) => x.id === id); return m ? m.name.replace(/\s*\(.*\)$/, "") + " " + m.f : id; };
  function m3Section(id) {
    const mols = RXMOL[id] || [];
    return mols.length ? `<div class="rxb-3d"><p class="rx-f"><span class="rx-lab">Model 3D</span></p><div class="chips-row">${mols.map((m) => `<button type="button" class="btn small" data-m3open="${m}" aria-pressed="false">${esc(MOLNAME(m))}</button>`).join("")}</div><div class="card mol3d rxb-stage" hidden></div></div>` : "";
  }
  function rxBlock(key, o = {}) {
    const r = rxGet(key); if (!r) return "";
    return `<div class="rxb" data-rxid="${r.id}">
      <p class="rxb-h"><b>${esc(r.name)}</b><span class="rx-dir d${r.dir}">${DIR[r.dir][0]} ${DIR[r.dir][1]}</span><a class="rxb-link" href="#rx-${r.id}">katalog reaksi</a></p>
      ${r.eq ? `<div class="rx-pic">${equation(r.eq, { aria: r.word })}</div>` : ""}
      <p class="rx-word">${esc(r.word)}</p>
      ${r.f ? `<p class="rx-f"><span class="rx-lab">Rumus</span>${esc(r.f)}</p>` : ""}
      ${r.fx ? `<p class="rx-f rx-fx"><span class="rx-lab">Contoh</span>${esc(r.fx)}</p>` : ""}
      ${r.st ? `<div class="rxb-st"><p class="rx-f"><span class="rx-lab">Struktur Lewis</span></p><div class="rx-st-pic">${structEq(r.st, r.f)}</div></div>` : ""}
      ${m3Section(r.id)}
    </div>`;
  }
  function rxFold(list) {
    const names = list.map((x) => rxGet(x)).filter(Boolean).map((r) => r.name);
    return `<details class="proc-deep proc-rx"><summary>Reaksi kimianya: ${esc(names.join(", "))}</summary><p class="small muted rxb-sub">Rumus, struktur Lewis, dan model 3D tiap molekul.</p>${list.map((x) => rxBlock(x)).join("")}</details>`;
  }
  function procRx(k) {
    const list = PROC_RX[k]; if (!list) return "";
    const [first, ...rest] = list;
    return rxFold(list);
  }
  function fillRx(root) {
    root.querySelectorAll("[data-procrx]:not([data-done])").forEach((el) => { el.dataset.done = "1"; el.innerHTML = procRx(el.dataset.procrx); });
    root.querySelectorAll("[data-rxblock]:not([data-done])").forEach((el) => { el.dataset.done = "1"; el.innerHTML = rxFold(el.dataset.rxblock.split(",")); });
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-m3open]"); if (!b || !window.MOL3D) return;
    const box = b.closest("[data-rxid]"), stage = box.querySelector(".rxb-stage");
    const on = b.getAttribute("aria-pressed") === "true";
    box.querySelectorAll("[data-m3open]").forEach((x) => x.setAttribute("aria-pressed", "false"));
    if (on) { stage.hidden = true; return; }
    b.setAttribute("aria-pressed", "true");
    stage.hidden = false;
    const cmp = b.dataset.m3cmp ? b.dataset.m3cmp.split(",") : null;
    const api = MOL3D.mount(stage, { ids: RXMOL[box.dataset.rxid], start: cmp ? null : b.dataset.m3open, cmp });
    if (cmp && api.compare) api.compare(cmp[0], cmp[1]);
  });
  /* ---------- rumus & 3D di bawah gambar yang memperlihatkan reaksi atau molekul ---------- */
  RXMOL["fig-asamlemak"] = ["stearat", "oleat", "elaidat", "linoleat", "palmitat", "laurat"];
  RXMOL["fig-profil"] = ["palmitat", "oleat", "linoleat", "stearat", "miristat", "laurat"];
  RXMOL["fig-lewis"] = ["air", "metanol", "co2", "amonia"];
  RXMOL["fig-lewisminyak"] = ["oleat", "fame", "gliserol", "metanol", "sabun"];
  RXMOL["fig-polar"] = ["air", "gliserol", "fame", "hvo", "sabun"];
  const FIG_RX = { trigliserida: "-hidrolisis", transtahap: "transesterifikasi" };
  const FIG_3D = {
    asamlemak: { cmp: "stearat,oleat", lab: "Bandingkan 3D: jenuh (C18:0) vs tak jenuh (C18:1 cis)", f: [["Pola", "asam lemak jenuh CₙH₂ₙO₂; tiap ikatan rangkap C=C mengurangi 2 H"], ["Contoh", "asam stearat C18:0 = C₁₈H₃₆O₂ · asam oleat C18:1 = C₁₈H₃₄O₂ · asam linoleat C18:2 = C₁₈H₃₂O₂"]] },
    profil: { f: [["Pola", "semua asam lemak di grafik ini mengikuti CₙH₂ₙ₋₂dO₂ (n = jumlah karbon, d = jumlah ikatan rangkap)"]] },
    lewis: {}, lewisminyak: {}, polar: {}
  };
  function rxBrief(key) {
    const r = rxGet(key); if (!r) return "";
    return `<div class="rxb rxb-fig" data-rxid="${r.id}">
      ${r.f ? `<p class="rx-f"><span class="rx-lab">Rumus</span>${esc(r.f)}</p>` : ""}
      ${r.fx ? `<p class="rx-f rx-fx"><span class="rx-lab">Contoh</span>${esc(r.fx)}</p>` : ""}
      <details class="rxb-more"><summary>Struktur Lewis &amp; model 3D</summary>
        ${r.st ? `<div class="rx-st-pic">${structEq(r.st, r.f)}</div>` : ""}
        ${m3Section(r.id)}
      </details>
    </div>`;
  }
  function figBrief(k, o) {
    const id = "fig-" + k, mols = RXMOL[id] || [];
    const btns = (o.cmp ? `<button type="button" class="btn small" data-m3open="${o.cmp.split(",")[0]}" data-m3cmp="${o.cmp}" aria-pressed="false">${esc(o.lab)}</button>` : "") +
      mols.map((m) => `<button type="button" class="btn small" data-m3open="${m}" aria-pressed="false">${esc(MOLNAME(m))}</button>`).join("");
    return `<div class="rxb rxb-fig" data-rxid="${id}">
      ${(o.f || []).map(([l, t]) => `<p class="rx-f"><span class="rx-lab">${esc(l)}</span>${esc(t)}</p>`).join("")}
      <details class="rxb-more"><summary>Model 3D molekulnya</summary><div class="rxb-3d"><div class="chips-row">${btns}</div><div class="card mol3d rxb-stage" hidden></div></div></details>
    </div>`;
  }
  document.querySelectorAll("figure[data-illus]").forEach((f) => {
    const k = f.dataset.illus;
    if (FIG_RX[k]) f.insertAdjacentHTML("beforeend", rxBrief(FIG_RX[k]));
    else if (FIG_3D[k]) f.insertAdjacentHTML("beforeend", figBrief(k, FIG_3D[k]));
  });

  if (cat) renderRx(cat, RX);
  const mainEl = document.getElementById("main");
  if (mainEl) { fillRx(mainEl); new MutationObserver(() => fillRx(mainEl)).observe(mainEl, { childList: true, subtree: true }); }

  window.ILUS = { equation, RX, renderRx, structEq, S, rxBlock, procRx };
})();
