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
    pabrikkcp: [
      { q: "Mengapa inti sawit diolah di pabrik terpisah, bukan dipres bersama daging buah?",
        o: ["Inti tidak mengandung minyak", "Minyaknya berbeda jenis (laurik) dan intinya keras sehingga butuh mesin lain", "Inti harus difermentasi dulu", "Peraturan melarang keduanya dicampur"], a: 1,
        e: "Minyak inti kaya asam laurat dan mirip minyak kelapa, sedangkan CPO kaya palmitat dan oleat. Keduanya dijual terpisah, dan inti yang keras serta kering perlu digiling, dipanaskan, dan dipres dengan mesin khusus." },
      { q: "Apa beda PKE dan PKM?",
        o: ["PKE dari pres dengan sisa minyak ±7–10%; PKM dari ekstraksi pelarut dengan sisa minyak < ±2%", "PKE untuk pangan, PKM untuk bahan bakar", "PKE dari daging buah, PKM dari inti", "Tidak ada bedanya"], a: 0,
        e: "Keduanya bungkil inti sawit untuk pakan dan sama-sama masuk subpos 2306.60. Bedanya cara pengambilan minyak: pres saja (expeller) atau pres lalu ekstraksi heksana (meal)." },
      { q: "Dari 100 kg inti yang hanya dipres, kira-kira berapa minyak inti kasar (CPKO) yang diperoleh?",
        o: ["±5 kg", "±21 kg", "±44–45 kg", "±90 kg"], a: 2,
        e: "Inti mengandung ±45–50% minyak. Pres saja meninggalkan ±7–10% minyak di bungkil, sehingga CPKO ±44–45 kg. Dengan ekstraksi pelarut bisa naik ke ±47–48 kg." }
    ],
    pabrikref: [
      { q: "Urutan tahap rafinasi fisik minyak sawit yang benar adalah…",
        o: ["Deodorisasi → degumming → pemucatan", "Degumming → pemucatan → deodorisasi", "Pemucatan → fraksinasi → degumming", "Fraksinasi → deodorisasi → degumming"], a: 1,
        e: "Getah dibuang dulu dengan asam fosfat, lalu pigmen dan pengotor diserap bentonit, baru ALB dan bau diuapkan di deodorizer. Fraksinasi dilakukan setelahnya pada RBDPO." },
      { q: "Ke mana ALB dari CPO pergi pada rafinasi fisik?",
        o: ["Terserap bentonit", "Menjadi sabun (soapstock)", "Menguap di deodorizer dan dikumpulkan sebagai PFAD", "Tetap di dalam RBDPO"], a: 2,
        e: "Pada suhu ±240–265 °C dan vakum, ALB menguap terbawa uap air lalu diembunkan sebagai PFAD (asam lemak ±80–90%). Soapstock hanya muncul pada rafinasi kimia." },
      { q: "Kenapa olein dan stearin tetap diklasifikasikan di pos 15.11, sedangkan PFAD di 38.23?",
        o: ["Karena olein dan stearin lebih mahal", "Olein dan stearin masih trigliserida (molekul tidak diubah); PFAD sebagian besar asam lemak bebas", "Karena PFAD berwarna gelap", "Karena PFAD berasal dari inti sawit"], a: 1,
        e: "Pemurnian dan fraksinasi hanya membuang pengotor dan memisahkan menurut titik leleh. PFAD adalah asam lemak yang dikeluarkan dari Bab 15 oleh Catatan Bab, dan disebut tegas di pos 38.23." }
    ],
    pabrikbio: [
      { q: "Mengapa bahan baku biodiesel harus ber-ALB rendah dan kering bila memakai katalis basa?",
        o: ["Agar warnanya pucat", "ALB dan air membentuk sabun, menghabiskan katalis, dan membuat ester sulit dipisah", "Agar metanol tidak menguap", "Supaya titik kabutnya turun"], a: 1,
        e: "Katalis basa bereaksi dengan ALB menjadi sabun. Air memecah ester kembali menjadi asam lemak yang lalu menjadi sabun juga. Sabun membentuk emulsi sehingga lapisan ester dan gliserol tidak terpisah bersih." },
      { q: "Mengapa metanol diumpankan sekitar dua kali kebutuhan reaksi dan gliserol dikeluarkan di antara reaktor?",
        o: ["Supaya reaksi bolak-balik bergeser ke arah metil ester", "Supaya katalis tidak dibutuhkan", "Supaya gliserol berubah menjadi ester", "Supaya titik nyala turun"], a: 0,
        e: "Transesterifikasi adalah reaksi bolak-balik. Menambah pereaksi (metanol) dan membuang produk (gliserol) menggeser kesetimbangan ke kanan, sesuai prinsip Le Chatelier." },
      { q: "Fatty matter di pabrik biodiesel terutama terbentuk ketika…",
        o: ["Biodiesel didistilasi", "Fase gliserol diasamkan sehingga sabun pecah menjadi asam lemak", "Minyak dipucatkan dengan bentonit", "Metanol dipulihkan"], a: 1,
        e: "Sabun dan sisa minyak yang terbawa ke fase gliserol pecah saat diberi asam. Asam lemak yang terbentuk mengapung bersama sedikit ester dan gliserida, lalu dipisahkan sebagai fatty matter." }
    ],
    pabrikoleo: [
      { q: "Pada fat splitting, minyak dipecah oleh…",
        o: ["Metanol dan katalis basa", "Air pada suhu ±250 °C dan tekanan tinggi, tanpa katalis", "Soda kaustik", "Hidrogen dan katalis nikel"], a: 1,
        e: "Proses Colgate-Emery memakai air panas bertekanan dalam kolom berlawanan arah. Hasilnya asam lemak dan air manis yang mengandung gliserol." },
      { q: "Mengapa asam lemak dan gliserin didistilasi dalam vakum?",
        o: ["Supaya lebih cepat dingin", "Vakum menurunkan titik didih sehingga bahan tidak rusak atau terurai karena panas", "Supaya warnanya lebih gelap", "Supaya tidak perlu kolom"], a: 1,
        e: "Pada tekanan biasa asam palmitat mendidih di atas ±350 °C dan gliserol ±290 °C. Pada suhu itu asam lemak menjadi gelap dan gliserol terurai menjadi akrolein. Vakum menurunkan titik didih keduanya." },
      { q: "Alkohol lemak umumnya dibuat dari…",
        o: ["Hidrogenolisis metil ester dengan katalis tembaga", "Fraksinasi kering olein", "Penyabunan stearin", "Deodorisasi CPO"], a: 0,
        e: "Metil ester direaksikan dengan hidrogen bertekanan sangat tinggi; gugus ester berubah menjadi gugus alkohol dan metanol lepas untuk dipakai lagi. Asam lemak bebas jarang direaksikan langsung karena merusak katalis tembaga." }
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

  window.KUIS = Q;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // semua soal "Cek pemahaman" dikumpulkan di bab Latihan soal, dikelompokkan per bab
  const host = document.getElementById("latihan");
  if (host) {
    const P = (window.APP && window.APP.PAGE) || {};
    const box = document.createElement("div");
    box.className = "quiz";
    box.innerHTML = `<h2 class="h-sec" id="cek-pemahaman">Cek pemahaman per bab</h2>
      <p class="muted">Dua sampai tiga soal inti untuk tiap bab. Pilih jawaban; penjelasannya langsung muncul. Soal yang sama juga ikut diacak di latihan di atas.</p>
      ${Object.entries(Q).filter(([page]) => document.getElementById(page)).map(([page, qs]) => {
        const pg = P[page] || {}, sec = document.getElementById(page);
        const title = (pg.short || sec.dataset.short || page);
        return `<details class="more cek-bab" id="cek-${page}">
          <summary>${pg.ch ? `<span class="cek-n">Bab ${pg.n}</span>` : ""}${title}<span class="cek-c">${qs.length} soal</span></summary>
          ${qs.map((x, i) => `<div class="qz" data-a="${x.a}">
            <p class="qz-q"><span class="qz-n">${i + 1}</span><span>${esc(x.q)}</span></p>
            <div class="qz-o">${x.o.map((o, j) => `<button type="button" data-j="${j}">${esc(o)}</button>`).join("")}</div>
            <p class="qz-e" hidden>${esc(x.e)}</p>
          </div>`).join("")}
          <p class="small"><a href="#${page}">Baca lagi bab ${title} →</a></p>
        </details>`;
      }).join("")}`;
    host.appendChild(box);
  }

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
