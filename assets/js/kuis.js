/* Cek pemahaman: 2–3 soal pilihan ganda di akhir bab.
 * a = indeks jawaban benar, e = penjelasan (istilah di dalamnya otomatis bisa diketuk). */
(function () {
  "use strict";
  const Q = {
    bahan: [
      { q: "Minyak dari daging buah (mesokarp) dan minyak dari inti sawit masing-masing disebut…",
        o: ["CPO dan PKO", "PKO dan CPO", "Olein dan stearin", "RBDPO dan PKO"], a: 0,
        e: "CPO (crude palm oil) diperas dari daging buah dan kaya asam palmitat serta oleat. PKO (palm kernel oil) berasal dari inti, kaya asam laurat, sifatnya mirip minyak kelapa." },
      { q: "Warna jingga-merah pada CPO berasal dari…",
        o: ["Asam lemak bebas", "Karoten", "Klorofil", "Air dan kotoran"], a: 1,
        e: "CPO mengandung karoten sekitar 500–700 ppm. Warnanya hilang saat pemucatan dan deodorisasi, sehingga minyak goreng berwarna kuning pucat." },
      { q: "Kadar asam lemak bebas (ALB) yang tinggi pada CPO paling sering menandakan…",
        o: ["Buah memar atau terlambat diolah", "Buah masih mentah", "Kadar karoten tinggi", "Minyak sudah dimurnikan"], a: 0,
        e: "Begitu buah memar atau menunggu terlalu lama, enzim lipase memecah trigliserida menjadi ALB. Karena itu TBS harus cepat diolah dan segera direbus." }
    ],
    pks: [
      { q: "Mengapa TBS direbus (sterilisasi) sebelum diolah?",
        o: ["Supaya kadar minyaknya bertambah", "Menghentikan enzim pembentuk ALB dan melunakkan buah agar mudah lepas", "Memisahkan inti dari cangkang", "Menghilangkan warna minyak"], a: 1,
        e: "Uap panas mematikan enzim lipase sehingga ALB tidak terus naik, sekaligus melunakkan tandan sehingga brondolan mudah dirontokkan dan minyak mudah diperas. Perebusan tidak menambah jumlah minyak." },
      { q: "OER sebuah pabrik 21%. Artinya…",
        o: ["21% minyak terbuang ke limbah", "Dari 100 kg TBS diperoleh sekitar 21 kg CPO", "Kadar ALB CPO-nya 21%", "Efisiensi pabrik hanya 21%"], a: 1,
        e: "OER (oil extraction rate) adalah CPO yang dihasilkan dibagi TBS yang diolah. OER bergantung pada mutu buah, bukan hanya kinerja pabrik; efisiensi pabrik dilihat dari kehilangan minyak." },
      { q: "Sebagian besar POME berasal dari…",
        o: ["Air rebusan (kondensat) sterilisasi dan sludge stasiun klarifikasi", "Tandan kosong yang diperas ulang", "Air pendingin boiler", "Cangkang dan serat"], a: 0,
        e: "POME adalah limbah cair PKS. Sumber utamanya kondensat dari sterilisasi dan sludge dari klarifikasi, ditambah air dari pemisahan inti (hidrosiklon/claybath)." }
    ],
    pohon: [
      { q: "Proses yang mereaksikan trigliserida dengan metanol menjadi metil ester (biodiesel) dan gliserol disebut…",
        o: ["Hidrogenasi", "Fraksinasi", "Transesterifikasi", "Interesterifikasi"], a: 2,
        e: "Pada transesterifikasi, gugus gliserol pada trigliserida ditukar dengan metanol memakai katalis basa. Hasilnya metil ester asam lemak (FAME) dan gliserol sebagai produk samping." },
      { q: "Fraksinasi minyak sawit menghasilkan…",
        o: ["Olein (cair) dan stearin (padat)", "Asam lemak dan gliserol", "Biodiesel dan gliserin", "PFAD dan RBDPO"], a: 0,
        e: "Fraksinasi memisahkan minyak berdasarkan titik leleh melalui pendinginan terkendali, tanpa mengubah susunan kimianya. Olein jadi dasar minyak goreng, stearin untuk margarin, shortening, dan oleokimia." }
    ],
    hs: [
      { q: "Berapa digit kode HS yang seragam di seluruh negara anggota WCO?",
        o: ["2 digit", "6 digit", "8 digit", "10 digit"], a: 1,
        e: "Enam digit pertama (Bab, Pos, Subpos) ditetapkan WCO dan sama di semua negara. Digit ke-7 dan ke-8 di Indonesia mengikuti AHTN/BTKI." },
      { q: "Menurut KUMHS 1, klasifikasi ditentukan terutama oleh…",
        o: ["Judul Bagian dan Bab", "Nama dagang di dokumen", "Uraian pos dan Catatan Bagian/Bab", "Tarif yang paling rendah"], a: 2,
        e: "Judul Bagian dan Bab hanya untuk memudahkan pencarian. Yang mengikat adalah bunyi uraian pos dan Catatan Bagian atau Bab." },
      { q: "Barang campuran yang tidak bisa diselesaikan dengan KUMHS 3a diklasifikasikan menurut 3b, yaitu berdasarkan…",
        o: ["Pos dengan nomor urut terakhir", "Komponen yang memberi sifat utama", "Pos yang tarifnya tertinggi", "Negara asal barang"], a: 1,
        e: "KUMHS 3b melihat komponen yang memberi sifat utama (essential character). Bila itu pun tidak bisa ditentukan, baru dipakai 3c: pos dengan nomor urut terakhir di antara yang sama-sama layak." }
    ],
    fatty: [
      { q: "Apakah nama dagang \"fatty matter\" cukup untuk menentukan kode HS-nya?",
        o: ["Ya, selalu 15.22", "Ya, selalu 38.23", "Tidak, kodenya ditentukan komposisi hasil uji laboratorium", "Ya, selalu 38.26"], a: 2,
        e: "Nama yang sama dipakai untuk barang yang isinya berbeda-beda. Komposisi (kadar gliserida, ALB, metil ester, dan lainnya) yang menentukan pos, lewat KUMHS 1 dan bila perlu KUMHS 3b." },
      { q: "Sebagai parameter uji, \"fatty matter\" mencakup…",
        o: ["Hanya asam lemak bebas", "Trigliserida, di- dan monogliserida, asam lemak bebas, dan ester", "Hanya gliserol", "Air dan kotoran"], a: 1,
        e: "Sebagai parameter, fatty matter adalah seluruh senyawa berbasis lipid yang tidak larut air. Jangan tertukar dengan fatty matter sebagai nama aliran produk samping pabrik biodiesel." }
    ],
    residu: [
      { q: "POME oil berbentuk minyak yang isinya didominasi gliserida dan ALB. Pos 23.06 (bungkil dan residu padat) tidak tepat karena…",
        o: ["Barangnya berupa minyak, bukan ampas padat", "Harganya terlalu murah", "Berasal dari limbah", "Tidak layak pangan"], a: 0,
        e: "Pos 23.06 untuk bungkil dan residu padat sisa ekstraksi minyak. POME oil adalah minyak, sehingga pilihannya 15.11 atau 38.23 menurut komposisinya." },
      { q: "Mengapa volume ekspor minyak residu perlu diuji kewajarannya?",
        o: ["Karena minyak residu dilarang diekspor", "Karena jumlah minyak yang bisa dipulihkan dari limbah terbatas oleh produksi CPO; volume jauh di atas itu patut ditelusuri", "Karena kadar airnya terlalu tinggi", "Karena harganya lebih mahal dari CPO"], a: 1,
        e: "Minyak di POME hanya sebagian kecil dari volume limbah. Bila volume yang dilaporkan jauh melampaui perkiraan itu, ada kemungkinan tercampur CPO atau minyak lain. Hasilnya sinyal untuk pemeriksaan, bukan bukti." }
    ]
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  Object.entries(Q).forEach(([page, qs]) => {
    const sec = document.getElementById(page);
    if (!sec) return;
    const box = document.createElement("div");
    box.className = "quiz";
    box.innerHTML = `<h2 class="h-sec">Cek pemahaman</h2>
      <p class="muted small">Pilih jawaban; penjelasannya langsung muncul.</p>
      ${qs.map((x, i) => `<div class="qz" data-a="${x.a}">
        <p class="qz-q"><span class="qz-n">${i + 1}</span><span>${esc(x.q)}</span></p>
        <div class="qz-o">${x.o.map((o, j) => `<button type="button" data-j="${j}">${esc(o)}</button>`).join("")}</div>
        <p class="qz-e" hidden>${esc(x.e)}</p>
      </div>`).join("")}`;
    sec.appendChild(box);
  });

  document.addEventListener("click", (ev) => {
    const b = ev.target.closest(".qz-o button");
    if (!b) return;
    const qz = b.closest(".qz"), a = +qz.dataset.a, j = +b.dataset.j;
    qz.querySelectorAll(".qz-o button").forEach((x) => {
      x.classList.remove("ok", "no");
      if (+x.dataset.j === a) x.classList.add("ok");
    });
    b.classList.add(j === a ? "ok" : "no");
    const e = qz.querySelector(".qz-e");
    e.hidden = false;
    e.classList.toggle("is-ok", j === a);
    e.dataset.verdict = j === a ? "Tepat." : "Belum tepat. Jawaban yang benar ditandai hijau.";
  });
})();
