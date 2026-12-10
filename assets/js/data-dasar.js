/*
 * ISTILAH DASAR UNTUK PEMBACA AWAM
 * ------------------------------------------------------------
 * Melengkapi glosarium dengan istilah kimia & teknik dasar yang muncul di
 * penjelasan, supaya pembaca tidak perlu mencari ke tempat lain.
 * Field tambahan v: [variasi kata] → ikut dikenali di teks tetapi tidak
 * ditampilkan sebagai nama lain (mis. bentuk berimbuhan "terhidrolisis").
 */
(function () {
  const D = window.FAME_DATA;
  D.glosCat = Object.assign({ dasar: "Dasar kimia untuk pemula" }, D.glosCat);

  const add = [
    /* ---------- bangunan dasar ---------- */
    { t: "Atom & molekul", c: "dasar", v: ["atom", "molekul", "molekulnya"],
      d: "Atom adalah satuan terkecil dari suatu unsur, misalnya karbon (C), hidrogen (H), dan oksigen (O). Molekul adalah beberapa atom yang saling terikat menjadi satu kesatuan. Air adalah molekul kecil (2 atom H + 1 atom O). Minyak tersusun dari molekul besar yang berisi puluhan atom C, H, dan O.",
      x: "Air H₂O (3 atom) · metanol CH₃OH (6 atom) · tripalmitin, salah satu trigliserida sawit, C₅₁H₉₈O₆ (155 atom)." },
    { t: "Senyawa & campuran", c: "dasar", v: ["senyawa", "senyawanya", "campuran"],
      d: "Senyawa adalah zat yang tersusun dari dua unsur atau lebih yang terikat secara kimia dengan perbandingan tetap, misalnya air atau asam palmitat. Campuran adalah beberapa zat yang hanya tercampur tanpa terikat dan perbandingannya bisa berubah-ubah, misalnya minyak sawit (campuran banyak jenis trigliserida) atau biodiesel (campuran beberapa metil ester). Bedanya penting untuk kode HS: Bab 29 hanya untuk senyawa tunggal yang murni.",
      r: [] },
    { t: "Rumus kimia & simbol R", c: "dasar", v: ["rumus kimia", "R–COOH", "R-COOH"],
      d: "Rumus kimia menuliskan atom penyusun suatu molekul. Untuk molekul berantai panjang, bagian rantai yang tidak ikut bereaksi sering disingkat huruf R (rest, sisa). Jadi R–COOH berarti 'sebuah rantai karbon yang ujungnya gugus asam', R–COO–CH₃ berarti metil ester, dan R–COONa berarti sabun natrium. Tanda → berarti reaksi berjalan satu arah, sedangkan ⇌ berarti reaksi bisa bolak-balik.",
      x: "R–COOH + CH₃OH ⇌ R–COOCH₃ + H₂O (asam lemak + metanol ⇌ metil ester + air)" },
    { t: "Gugus fungsi", c: "dasar", v: ["gugus", "gugus fungsi", "gugusnya"],
      d: "Bagian kecil di dalam molekul yang menentukan sifat dan cara molekul itu bereaksi, ibarat 'tangan' molekul. Molekul dengan rantai sama tetapi gugus berbeda bisa sangat berbeda sifatnya.",
      x: "–COOH karboksil (asam) · –OH hidroksil (alkohol) · –COO– ester · C=C ikatan rangkap · –SO₃⁻ sulfonat · C–O–C dalam cincin epoksi." },
    { t: "Gugus hidroksil (–OH)", c: "dasar", v: ["hidroksil", "gugus hidroksil", "gugus –OH", "–OH"],
      d: "Gugus berupa satu atom oksigen dan satu atom hidrogen yang menempel pada karbon. Gugus inilah yang membuat suatu senyawa disebut alkohol. Gugus –OH suka air dan bisa bereaksi dengan asam membentuk ester. Gliserol punya tiga gugus –OH, sehingga bisa mengikat tiga asam lemak menjadi trigliserida.",
      r: ["gly"] },
    { t: "Asam karboksilat", a: "asam organik", c: "dasar", v: ["karboksilat", "asam monokarboksilat", "monokarboksilat", "gugus karboksil", "karboksil", "–COOH"],
      d: "Senyawa organik yang memiliki gugus karboksil, –COOH, yaitu satu karbon yang mengikat satu oksigen dengan ikatan rangkap dan satu gugus –OH. Gugus ini bisa melepas ion H⁺, sehingga bersifat asam lemah (jauh lebih lemah dari asam sulfat). Asam lemak adalah asam karboksilat yang rantainya panjang. 'Monokarboksilat' berarti hanya punya satu gugus –COOH; istilah ini dipakai di Catatan Bab 15 dan pos 38.23 untuk asam lemak industri.",
      x: "Asam asetat (cuka) CH₃COOH, 2 karbon · asam laurat C12 · asam palmitat C16 · asam oleat C18. Reaksi khasnya: dengan basa menjadi garam/sabun, dengan alkohol menjadi ester.",
      r: ["fatty-acid"] },
    { t: "Alkohol (dalam kimia)", c: "dasar", v: ["alkohol", "alkoholnya"],
      d: "Dalam kimia, alkohol bukan hanya minuman. Alkohol adalah setiap senyawa yang punya gugus –OH pada atom karbon. Alkohol bereaksi dengan asam karboksilat membentuk ester. Di industri sawit, alkohol yang paling sering muncul adalah metanol (pembuat biodiesel), etanol, gliserol, dan alkohol lemak.",
      x: "Metanol 1 karbon · etanol 2 karbon · gliserol 3 karbon dengan 3 gugus –OH · alkohol lemak 8–18 karbon (bahan deterjen dan kosmetik)." },
    { t: "Etanol", a: "etil alkohol", c: "dasar", v: ["etanol"],
      d: "Alkohol dengan 2 atom karbon (C₂H₅OH), titik didih ±78 °C. Dibuat dari fermentasi gula atau dari minyak bumi. Bisa menggantikan metanol untuk membuat biodiesel (hasilnya etil ester, FAEE), tetapi reaksinya lebih lambat dan pemisahan gliserolnya lebih sulit, sehingga di Indonesia biodiesel umumnya memakai metanol." },
    { t: "Rantai karbon", c: "dasar", v: ["rantai karbon", "panjang rantai", "atom karbon", "jumlah karbon"],
      d: "Atom-atom karbon yang tersambung berderet seperti gerbong kereta, menjadi kerangka molekul organik. Panjangnya ditulis dengan jumlah karbon, misalnya C12 atau C16. Rantai pendek cenderung cair dan mudah menguap, rantai panjang cenderung padat. Inilah yang membedakan minyak sawit (dominan C16 dan C18) dari minyak inti sawit (dominan C12 dan C14).",
      x: "C8–C10 rantai sedang (bahan MCT) · C12–C14 laurat & miristat · C16 palmitat · C18 stearat, oleat, linoleat." },
    { t: "Ikatan ester", c: "dasar", v: ["ikatan ester", "gugus ester", "–COO–"],
      d: "Sambungan –COO– yang terbentuk ketika gugus asam (–COOH) bergabung dengan gugus alkohol (–OH) dan melepas air. Pada trigliserida, ikatan ester menyambungkan tiap asam lemak ke gliserol. Hampir semua reaksi penting minyak sawit terjadi di sambungan ini: diputus air (hidrolisis), diputus basa (penyabunan), atau ditukar dengan alkohol lain (transesterifikasi).",
      r: ["me", "split"] },
    { t: "Gliserida", a: "asilgliserol", c: "dasar", v: ["gliserida", "asilgliserol", "gliseridanya"],
      d: "Sebutan umum untuk gliserol yang mengikat asam lemak. Bila mengikat tiga asam lemak disebut trigliserida (TG), dua disebut digliserida (DG), satu disebut monogliserida (MG). Minyak segar hampir seluruhnya trigliserida. Di dan monogliserida muncul bila sebagian asam lemak lepas, misalnya karena hidrolisis atau reaksi biodiesel yang belum tuntas.",
      x: "TG = 1 gliserol + 3 asam lemak · DG = + 2 · MG = + 1 · gliserol bebas = tanpa asam lemak.", r: ["cpo", "gms"] },
    { t: "Nama asam lemak & akhiran -at", c: "dasar",
      v: ["palmitat", "stearat", "oleat", "laurat", "miristat", "linoleat", "linolenat", "kaprilat", "kaprat", "asam kaprilat", "asam kaprat", "asam miristat", "asam linolenat", "metil palmitat", "metil oleat", "metil stearat", "metil laurat"],
      d: "Asam lemak diberi nama dari sumber asalnya, misalnya laurat dari daun salam Eropa (laurel) dan palmitat dari palma. Akhiran -at menunjukkan bentuk turunan: 'asam palmitat' adalah asamnya, 'natrium palmitat' adalah garamnya (sabun), dan 'metil palmitat' adalah esternya (komponen biodiesel). Kode Cx:y menuliskan jumlah karbon dan jumlah ikatan rangkap.",
      x: "Kaprilat C8:0 · kaprat C10:0 · laurat C12:0 · miristat C14:0 · palmitat C16:0 · stearat C18:0 · oleat C18:1 · linoleat C18:2 · linolenat C18:3.",
      r: ["fatty-acid"] },

    /* ---------- reaksi & katalis ---------- */
    { t: "Katalis", c: "dasar", v: ["katalis", "katalisnya", "dikatalisis", "katalis basa", "katalis asam", "katalis logam", "katalis nikel", "katalis tembaga", "katalis homogen", "katalis heterogen"],
      d: "Zat yang mempercepat reaksi tanpa ikut habis, ibarat mak comblang yang mempertemukan dua pihak lalu pergi lagi. Katalis tidak mengubah ke mana reaksi akhirnya berhenti (titik setimbang), hanya membuatnya lebih cepat sampai. Katalis homogen larut dalam campuran (misalnya NaOH dalam metanol). Katalis heterogen berupa padatan yang bisa disaring (misalnya nikel atau resin).",
      x: "Katalis basa (NaOMe, NaOH, KOH): cepat untuk transesterifikasi, tetapi bereaksi dengan ALB menjadi sabun. Katalis asam (H₂SO₄): lebih lambat, tetapi bisa mengubah ALB menjadi ester. Nikel: hidrogenasi. Tembaga: membuat alkohol lemak. Enzim: katalis alami.",
      r: ["me", "hidro"] },
    { t: "Enzim & lipase", c: "dasar", v: ["enzim", "enzimatis", "lipase"],
      d: "Enzim adalah protein yang bekerja sebagai katalis di makhluk hidup. Lipase adalah enzim yang memotong ikatan ester pada lemak. Di dalam buah sawit, lipase aktif begitu buah memar atau terlalu lama menunggu, sehingga ALB naik. Karena itu TBS harus segera direbus untuk mematikan enzimnya. Di industri, lipase juga dipakai dengan sengaja, misalnya untuk interesterifikasi enzimatis yang bisa memilih posisi asam lemak.",
      r: ["cpo", "interest"] },
    { t: "Asam, basa & pH", c: "dasar", v: ["pH", "basa", "asam kuat", "asam lemah", "basa kuat", "bersifat asam", "bersifat basa"],
      d: "Asam adalah zat yang melepas ion H⁺ dalam air (rasanya masam), sedangkan basa menerima H⁺ atau melepas OH⁻ (terasa licin, seperti sabun). Tingkat keasaman diukur dengan skala pH 0–14: 7 netral, di bawah 7 asam, di atas 7 basa. Asam bertemu basa menghasilkan garam dan air; reaksi ini disebut netralisasi.",
      x: "Asam sulfat pH ±1 · cuka ±3 · air murni 7 · larutan sabun ±9–10 · larutan NaOH ±13–14." },
    { t: "Basa kuat: NaOH & KOH", a: "soda kaustik · kalium hidroksida", c: "dasar", v: ["NaOH", "KOH", "natrium hidroksida", "kalium hidroksida", "soda kaustik", "kaustik soda"],
      d: "Natrium hidroksida (NaOH, soda kaustik) dan kalium hidroksida (KOH) adalah basa kuat yang korosif. Di industri sawit dipakai untuk: menetralkan ALB pada rafinasi kimia (hasilnya soap stock), membuat sabun (NaOH menghasilkan sabun batang yang keras, KOH sabun lunak atau cair), dan sebagai katalis biodiesel. KOH juga dipakai di laboratorium untuk mengukur angka asam dan angka penyabunan (satuan mg KOH/g).",
      r: ["neutral", "sabun", "me"] },
    { t: "Asam sulfat", a: "H₂SO₄", c: "dasar", v: ["asam sulfat", "H₂SO₄", "H2SO4"],
      d: "Asam mineral kuat. Di pabrik biodiesel dipakai sebagai katalis esterifikasi untuk mengubah ALB menjadi metil ester sebelum transesterifikasi, dan untuk asidulasi fasa gliserin atau soap stock (memecah sabun kembali menjadi asam lemak). Juga bahan pembuat sulfat pada surfaktan." },
    { t: "Asam fosfat", a: "H₃PO₄", c: "dasar", v: ["asam fosfat", "H₃PO₄", "H3PO4"],
      d: "Asam mineral sedang yang aman untuk pangan dalam jumlah kecil. Pada degumming, asam fosfat mengubah fosfatida yang tidak suka air menjadi bentuk yang bisa mengikat air sehingga mudah dipisahkan atau diserap tanah pemucat. Pada CPO dengan getah rendah cukup ±0,05–0,1%.", r: ["degum"] },
    { t: "Asam sitrat", c: "dasar", v: ["asam sitrat"],
      d: "Asam organik lemah yang ada di jeruk, di industri dibuat dengan fermentasi. Di pemurnian minyak dipakai untuk degumming dan, setelah deodorisasi, untuk 'mengikat' jejak logam besi dan tembaga (sebagai pengkelat) supaya minyak tidak cepat tengik.", r: ["degum", "deodor"] },
    { t: "Asam klorida", a: "HCl", c: "dasar", v: ["asam klorida", "HCl"],
      d: "Asam mineral kuat (asam lambung juga HCl encer). Dipakai untuk asidulasi sabun dan untuk menetralkan sisa katalis basa di biodiesel atau gliserin kasar. Reaksinya dengan sabun natrium menghasilkan asam lemak dan garam dapur (NaCl).",
      x: "R–COONa + HCl → R–COOH + NaCl" },
    { t: "Asam asetat", a: "asam cuka", c: "dasar", v: ["asam asetat", "asam cuka", "cuka"],
      d: "Asam karboksilat sederhana dengan 2 karbon (CH₃COOH), komponen utama cuka dapur (±4–5% di cuka makan). Contoh mudah bahwa asam lemak dan cuka 'bersaudara': keduanya punya gugus –COOH, bedanya hanya panjang rantai. Di industri dipakai bersama hidrogen peroksida untuk epoksidasi minyak." },
    { t: "Reaksi bolak-balik & kesetimbangan", a: "reaksi reversibel", c: "dasar",
      v: ["kesetimbangan", "setimbang", "reaksi setimbang", "bolak-balik", "reversibel", "reaksi reversibel", "Le Chatelier", "titik setimbang"],
      d: "Banyak reaksi bisa berjalan dua arah (ditulis ⇌): bahan menjadi produk, tetapi produk juga bisa bereaksi kembali menjadi bahan. Setelah beberapa waktu, laju maju dan laju balik sama besar sehingga komposisinya tidak berubah lagi. Keadaan ini disebut setimbang. Artinya reaksi berhenti sebelum semua bahan habis. Untuk mendorong lebih banyak produk (prinsip Le Chatelier): tambahkan salah satu bahan secara berlebih, atau buang produknya dari campuran.",
      x: "Biodiesel: metanol dibuat berlebih (±6 : 1 mol, dua kali kebutuhan) dan gliserol dikeluarkan di antara dua reaktor. Esterifikasi: air hasil reaksi diuapkan. Fat splitting: gliserol terus dialirkan keluar bersama air. Reaksi yang praktis searah (→): penyabunan, hidrogenasi, pembakaran.",
      r: ["me", "split"] },
    { t: "Stoikiometri & mol", a: "perbandingan mol", c: "dasar", v: ["stoikiometri", "stoikiometris", "mol", "rasio molar", "perbandingan mol", "kmol"],
      d: "Mol adalah satuan jumlah molekul, seperti 'lusin' untuk telur: 1 mol = 6,02 × 10²³ molekul. Persamaan reaksi dibaca dalam mol. Stoikiometri adalah hitungan berapa banyak bahan yang dibutuhkan dan produk yang dihasilkan berdasarkan persamaan itu. Karena berat tiap molekul berbeda, perbandingan mol tidak sama dengan perbandingan berat.",
      x: "1 mol trigliserida sawit (±850 g) + 3 mol metanol (3 × 32 = 96 g) → 3 mol metil ester (±858 g) + 1 mol gliserol (92 g). Dalam ton: 1 ton minyak + ±0,11 ton metanol → ±1 ton FAME + ±0,11 ton gliserol." },
    { t: "Ion, kation & anion", c: "dasar", v: ["ion", "kation", "anion", "ionik", "bermuatan"],
      d: "Ion adalah atom atau molekul yang bermuatan listrik karena kelebihan atau kekurangan elektron. Kation bermuatan positif (Na⁺, K⁺, H⁺), anion bermuatan negatif (Cl⁻, OH⁻, R–COO⁻). Sabun dan banyak surfaktan bekerja karena ujungnya berupa ion yang suka air." },
    { t: "Suka air & suka minyak", a: "hidrofilik · lipofilik", c: "dasar", v: ["hidrofilik", "hidrofobik", "lipofilik", "polar", "nonpolar", "suka air", "suka minyak", "larut air", "larut lemak", "larut minyak"],
      d: "Zat yang 'mirip' saling melarutkan. Air dan zat bermuatan atau ber-OH banyak bersifat polar (suka air, hidrofilik). Minyak dan rantai karbon panjang bersifat nonpolar (suka minyak, lipofilik, menolak air). Karena itu minyak dan air memisah. Molekul yang punya dua ujung, satu suka air dan satu suka minyak, bisa menjadi jembatan: itulah sabun, surfaktan, dan pengemulsi.",
      x: "Gliserol, gula, garam: suka air · trigliserida, FAME, karoten, vitamin E: suka minyak · monogliserida, sabun: dua-duanya." },
    { t: "Pelarut & ekstraksi pelarut", a: "heksana", c: "dasar", v: ["pelarut", "heksana", "n-heksana", "ekstraksi pelarut", "solvent", "diekstraksi"],
      d: "Pelarut adalah cairan yang dipakai untuk melarutkan zat lain. Pada ekstraksi pelarut, bahan yang masih mengandung minyak (bungkil inti, tanah pemucat bekas) direndam atau dialiri pelarut, biasanya heksana, sehingga minyaknya larut. Pelarut lalu diuapkan dan dipakai ulang, minyaknya tertinggal. Cara ini mengambil minyak jauh lebih tuntas daripada pengepresan, tetapi sisa pelarut di produk pangan dibatasi ketat.",
      x: "Bungkil inti hasil pres masih ±8–10% minyak; setelah ekstraksi pelarut tinggal ±1–2%." },

    /* ---------- kerusakan & mutu ---------- */
    { t: "Peroksida & hidroperoksida", c: "dasar", v: ["peroksida", "hidroperoksida"],
      d: "Hasil pertama ketika oksigen menyerang asam lemak tak jenuh: oksigen menempel di dekat ikatan rangkap membentuk hidroperoksida. Pada tahap ini minyak belum berbau tengik, tetapi sudah mulai rusak. Banyaknya diukur dengan bilangan peroksida. Hidroperoksida tidak stabil dan kemudian pecah menjadi aldehida dan keton yang berbau tengik.", r: ["deodor"] },
    { t: "Aldehida & keton", c: "dasar", v: ["aldehida", "keton"],
      d: "Senyawa yang punya gugus karbonil (karbon berikatan rangkap dengan oksigen, C=O). Pada minyak, keduanya terbentuk dari pecahnya hidroperoksida dan menjadi sumber bau tengik, bahkan dalam jumlah sangat kecil. Diukur dengan bilangan anisidin, dan sebagian besar dibuang saat deodorisasi karena mudah menguap.",
      x: "Heksanal (bau rumput/tengik) dari oksidasi asam linoleat." },
    { t: "Antioksidan", c: "dasar", v: ["antioksidan", "antioksidannya", "pro-oksidan"],
      d: "Zat yang memperlambat oksidasi dengan 'mengorbankan diri', yaitu bereaksi lebih dulu dengan senyawa perusak sehingga rantai reaksi oksidasi terputus. Minyak sawit kaya antioksidan alami: tokoferol dan tokotrienol (vitamin E) serta karoten. Sebagian hilang saat deodorisasi, sehingga minyak goreng atau biodiesel sering diberi antioksidan tambahan (misalnya TBHQ). Kebalikannya, pro-oksidan seperti jejak besi dan tembaga justru mempercepat oksidasi.",
      r: ["vit-e"] },
    { t: "Emulsi & pengemulsi", a: "emulsifier", c: "dasar", v: ["emulsi", "pengemulsi", "emulsifier", "teremulsi", "mengemulsi", "mengemulsikan"],
      d: "Emulsi adalah campuran dua cairan yang biasanya tidak bisa bercampur (minyak dan air), dengan salah satunya tersebar sebagai tetes-tetes sangat kecil di dalam yang lain. Pengemulsi adalah zat yang punya ujung suka air dan ujung suka minyak, sehingga menjaga tetes itu tidak menyatu lagi. Di pangan emulsi dicari (margarin, mayones); di pabrik biodiesel emulsi justru masalah, karena sabun membuat FAME dan gliserol sulit dipisahkan.",
      x: "Margarin: air dalam minyak · susu & mayones: minyak dalam air · pengemulsi: monogliserida (GMS), lesitin, polisorbat.",
      r: ["emulsifier", "gms"] },
    { t: "Sabun (secara kimia)", c: "dasar", v: ["sabun", "garam asam lemak", "terbentuk sabun", "sabunnya"],
      d: "Secara kimia, sabun adalah garam dari asam lemak, misalnya natrium palmitat (R–COONa). Ujung –COO⁻ suka air, rantai karbonnya suka minyak, sehingga sabun bisa mengangkat kotoran berminyak. Sabun terbentuk dengan sengaja (penyabunan lemak atau netralisasi asam lemak dengan NaOH/KOH) atau tidak sengaja, misalnya di reaktor biodiesel ketika ALB atau air bertemu katalis basa. Sabun yang tak diinginkan menghabiskan katalis, membentuk emulsi, dan menurunkan rendemen.",
      x: "R–COOH (ALB) + NaOH → R–COONa (sabun) + H₂O", r: ["sabun", "neutral"] },
    { t: "Kristalisasi", c: "dasar", v: ["kristalisasi", "mengkristal", "kristal", "dikristalkan"],
      d: "Pembentukan padatan teratur (kristal) dari cairan yang didinginkan atau dari larutan yang dipekatkan. Pada fraksinasi minyak sawit, minyak didinginkan perlahan dan diaduk sehingga trigliserida yang lebih jenuh mengkristal lebih dulu. Kristal itu (stearin) lalu disaring dari bagian yang tetap cair (olein). Kecepatan pendinginan menentukan ukuran kristal dan seberapa mudah disaring.",
      r: ["fraksi", "olein", "stearin"] },
    { t: "Titik didih", c: "dasar", v: ["titik didih", "mendidih"],
      d: "Suhu ketika cairan mendidih dan berubah menjadi uap. Makin panjang rantai molekul, makin tinggi titik didihnya. Perbedaan titik didih inilah dasar distilasi: komponen ringan menguap lebih dulu dan dipisahkan dari yang berat. Pada tekanan rendah (vakum) titik didih turun, sehingga distilasi bisa dilakukan tanpa memanaskan minyak berlebihan.",
      x: "Metanol ±65 °C · air 100 °C · gliserol ±290 °C · asam lemak dan metil ester ±200–350 °C (perlu vakum) · trigliserida terurai sebelum mendidih." },
    { t: "Titik nyala", a: "flash point", c: "dasar", v: ["titik nyala", "flash point"],
      d: "Suhu terendah ketika uap suatu cairan bisa tersulut api bila didekatkan nyala. Makin tinggi titik nyala, makin aman disimpan dan diangkut. Biodiesel murni titik nyalanya tinggi (SNI minimal 100 °C) dibandingkan solar (sekitar 52 °C ke atas). Sisa metanol menurunkan titik nyala biodiesel, sehingga titik nyala juga dipakai untuk memeriksa apakah metanol sudah dibuang tuntas." },
    { t: "Massa jenis", a: "densitas · berat jenis", c: "dasar", v: ["massa jenis", "densitas", "berat jenis"],
      d: "Massa per satuan volume, misalnya kilogram per liter. Minyak (±0,89–0,92 kg/L, bergantung suhu) lebih ringan dari air (1 kg/L), sehingga mengapung. Prinsip sederhana ini dipakai di banyak tempat: klarifikasi CPO, fat pit dan kolam POME, sentrifus, sampai pemisahan FAME (lapisan atas) dari gliserol (lapisan bawah, ±1,26 kg/L bila murni).",
      x: "Biodiesel SNI: 850–890 kg/m³ pada 40 °C." },
    { t: "ppm", a: "bagian per sejuta", c: "dasar", v: ["ppm", "mg/kg"],
      d: "Singkatan parts per million, bagian per sejuta. 1 ppm = 1 miligram per kilogram = 0,0001%. Dipakai untuk zat yang jumlahnya sangat kecil tetapi berpengaruh besar, misalnya karoten, fosfor, logam, atau air dalam biodiesel.",
      x: "Karoten CPO 500–700 ppm = 0,05–0,07% · 350 ppm air = 0,035%." },
    { t: "Pigmen", c: "dasar", v: ["pigmen", "pigmennya", "zat warna"],
      d: "Zat pemberi warna alami. Di minyak sawit, pigmen utama adalah karoten (jingga-merah) dan sedikit klorofil (hijau, terutama dari buah mentah). Pigmen dihilangkan dengan pemucatan (diserap tanah pemucat) dan dengan panas saat deodorisasi, sehingga minyak goreng berwarna kuning pucat." },
    { t: "Vitamin A & provitamin A", c: "dasar", v: ["vitamin A", "provitamin A", "retinol"],
      d: "Vitamin A (retinol) penting untuk penglihatan dan kekebalan tubuh. Provitamin A adalah zat yang diubah tubuh menjadi vitamin A, terutama β-karoten. Minyak sawit merah (yang karotennya dipertahankan) termasuk sumber provitamin A nabati terkaya. Minyak goreng biasa sudah kehilangan karotennya, sehingga di Indonesia wajib difortifikasi vitamin A.", r: ["carotene"] },
    { t: "Lilin & malam", a: "wax", c: "dasar", v: ["lilin", "malam", "wax", "lilin nabati", "malam nabati"],
      d: "Malam (wax) adalah zat padat berlemak yang lebih keras dari lemak biasa, umumnya berupa ester asam lemak dengan alkohol rantai panjang (bukan dengan gliserol), atau berupa parafin dari minyak bumi. Dalam bahasa sehari-hari, 'lilin' bisa berarti bahannya (malam) atau barang jadinya (lilin penerangan). Kode HS-nya berbeda: malam nabati 15.21, malam buatan 34.04, lilin penerangan 34.06." },
    { t: "Volatil", a: "mudah menguap", c: "dasar", v: ["volatil", "mudah menguap", "senyawa volatil"],
      d: "Sifat zat yang mudah berubah menjadi uap pada suhu relatif rendah. Senyawa volatil pada minyak, seperti penyebab bau, aldehida, dan ALB, dibuang dengan mengalirkan uap air pada suhu tinggi dan vakum (deodorisasi). Pelarut seperti metanol dan heksana juga volatil, sehingga bisa diuapkan kembali dari produk.", r: ["deodor"] },

    /* ---------- peralatan & operasi ---------- */
    { t: "Vakum", a: "hampa udara", c: "dasar", v: ["vakum", "hampa", "hampa udara", "tekanan rendah"],
      d: "Keadaan tekanan jauh di bawah tekanan udara biasa. Pada vakum, titik didih zat turun, sehingga distilasi, deodorisasi, dan pengeringan bisa dilakukan pada suhu lebih rendah. Selain menghemat panas, minyak juga terlindung dari oksigen sehingga tidak cepat rusak.",
      x: "Udara biasa ±1.013 mbar · deodorisasi ±2–5 mbar · distilasi molekuler < 0,01 mbar.", r: ["deodor"] },
    { t: "Sentrifus", a: "pemisah sentrifugal", c: "dasar", v: ["sentrifus", "sentrifugasi", "sentrifugal", "disentrifus", "separator"],
      d: "Alat yang memutar campuran dengan sangat cepat, sehingga komponen yang lebih berat terlempar ke luar dan yang lebih ringan berkumpul di tengah. Prinsipnya sama dengan pengendapan biasa, hanya ribuan kali lebih cepat. Dipakai di PKS (memisahkan minyak dari sludge), di pemurnian (memisahkan soap stock), dan di pabrik biodiesel (memisahkan FAME dari gliserol)." },
    { t: "Filtrasi", a: "penyaringan", c: "dasar", v: ["filtrasi", "penyaringan", "filter press", "disaring"],
      d: "Pemisahan padatan dari cairan dengan melewatkannya pada media berpori (kain, kertas, atau lapisan padatan). Di industri sawit dipakai untuk memisahkan tanah pemucat bekas dari minyak, kristal stearin dari olein, dan katalis nikel dari minyak terhidrogenasi." },
    { t: "Adsorben & adsorpsi", c: "dasar", v: ["adsorben", "adsorpsi"],
      d: "Adsorpsi adalah menempelnya molekul pada permukaan padatan berpori, ibarat debu yang menempel pada kain lap. Padatan penangkapnya disebut adsorben. Satu gram adsorben yang baik punya luas permukaan ratusan meter persegi. Contohnya tanah pemucat (menangkap pigmen, sabun, logam, sisa getah) dan karbon aktif (menangkap warna dan bau).", r: ["sbe"] },

    /* ---------- bahan bakar & hidrokarbon ---------- */
    { t: "Hidrokarbon", c: "energi", v: ["hidrokarbon", "biohidrokarbon"],
      d: "Senyawa yang hanya tersusun dari karbon dan hidrogen, tanpa oksigen. Bensin, solar, avtur, dan minyak tanah adalah campuran hidrokarbon. Ini perbedaan pokok antara biodiesel FAME (masih ester, mengandung oksigen) dan HVO atau SAF (sudah menjadi hidrokarbon, sehingga sifatnya mendekati bahan bakar fosil; HVO bisa dipakai murni, sedangkan SAF saat ini dibatasi campuran maks. 50% dengan avtur fosil).",
      x: "Hidrokarbon jenuh = parafin (alkana) · hidrokarbon dengan ikatan rangkap = olefin (alkena)." },
    { t: "Parafin", a: "alkana", c: "energi", v: ["parafin", "alkana", "n-parafin", "isoparafin"],
      d: "Hidrokarbon jenuh, yaitu semua atom karbonnya berikatan tunggal. Parafin rantai lurus (n-parafin) punya angka setana tinggi tetapi mudah membeku; parafin bercabang (isoparafin) tetap cair di suhu dingin. HVO terutama berisi n-parafin C15–C18, dan untuk avtur sebagian diubah menjadi isoparafin. 'Lilin parafin' adalah parafin rantai sangat panjang yang padat." },
    { t: "Olefin", a: "alkena", c: "energi", v: ["olefin", "alkena", "bio-olefin"],
      d: "Hidrokarbon yang punya ikatan rangkap C=C. Olefin kecil seperti etilena dan propilena adalah bahan baku utama plastik. Dari minyak nabati, olefin bisa dibuat melalui metatesis (memotong rantai di ikatan rangkap) atau perengkahan, sehingga disebut bio-olefin." },
    { t: "Solar", a: "minyak solar · petrodiesel", c: "energi", v: ["solar", "minyak solar", "petrodiesel"],
      d: "Bahan bakar mesin diesel dari minyak bumi, berupa campuran hidrokarbon kira-kira 10–22 atom karbon. Kode HS-nya di 27.10. Program biodiesel Indonesia mencampurkan FAME ke solar: B40 berarti 40% FAME dan 60% solar." },
    { t: "Nafta", c: "energi", v: ["nafta", "bionafta"],
      d: "Fraksi ringan hidrokarbon (kira-kira 5–12 atom karbon) yang menjadi bahan bensin dan bahan baku petrokimia. Pada pembuatan HVO dan SAF, sebagian kecil umpan ikut terpotong menjadi bionafta sebagai produk samping." },
    { t: "Avtur & kerosin", a: "jet fuel · minyak tanah", c: "energi", v: ["avtur", "kerosin", "minyak tanah", "jet fuel", "Jet A-1"],
      d: "Avtur adalah bahan bakar pesawat jet, berupa hidrokarbon kira-kira 8–16 atom karbon dari fraksi kerosin (minyak tanah). Syaratnya sangat ketat, terutama harus tetap cair pada suhu sangat dingin di ketinggian. SAF atau bioavtur adalah pengganti avtur dari bahan terbarukan seperti minyak nabati." },
    { t: "Dekarboksilasi & dekarbonilasi", c: "energi", v: ["dekarboksilasi", "dekarbonilasi"],
      d: "Dua cara melepas oksigen dari asam lemak saat membuat HVO, selain hidrodeoksigenasi. Pada dekarboksilasi, gugus –COOH lepas sebagai CO₂. Pada dekarbonilasi, lepas sebagai CO dan air. Keduanya membuat rantai lebih pendek satu karbon dan butuh hidrogen lebih sedikit.",
      x: "Dekarboksilasi: R–COOH → R–H + CO₂ · Dekarbonilasi: R–COOH + H₂ → R–H + CO + H₂O · Hidrodeoksigenasi: R–COOH + 3H₂ → R–CH₃ + 2H₂O" },
    { t: "Isomerisasi", c: "energi", v: ["isomerisasi", "isomer", "diisomerisasi"],
      d: "Isomer adalah molekul dengan jumlah atom sama tetapi susunannya berbeda, sehingga sifatnya berbeda. Isomerisasi mengubah susunan itu tanpa menambah atau membuang atom. Pada HVO dan SAF, rantai lurus dibuat bercabang supaya tidak membeku di suhu dingin. Pada hidrogenasi parsial, sebagian ikatan rangkap cis berubah menjadi trans (juga isomerisasi)." },
    { t: "Perengkahan", a: "cracking", c: "energi", v: ["perengkahan", "cracking", "hydrocracking", "direngkah"],
      d: "Pemotongan molekul hidrokarbon panjang menjadi molekul lebih pendek dengan panas dan katalis. Dalam pembuatan SAF, rantai C15–C18 dari minyak sawit dipotong sebagian supaya masuk rentang avtur (kira-kira C8–C16)." },
    { t: "Fermentasi", c: "dasar", v: ["fermentasi", "difermentasi", "terfermentasi"],
      d: "Proses ketika mikroba (ragi atau bakteri) mengubah bahan organik, terutama gula, menjadi produk lain. Contohnya gula menjadi etanol, atau limbah organik seperti POME diuraikan tanpa oksigen menjadi biogas (metana dan CO₂)." },
    { t: "Metana", a: "CH₄", c: "lingkungan", v: ["metana", "CH₄", "CH4"],
      d: "Gas hidrokarbon paling sederhana (1 karbon, 4 hidrogen), komponen utama gas alam dan biogas (±55–65% pada biogas POME). Terbentuk ketika POME terurai di kolam tanpa oksigen. Sebagai gas rumah kaca, metana sekitar 28 kali lebih kuat menahan panas daripada CO₂ dalam 100 tahun, sehingga menangkapnya untuk listrik atau bio-CNG sangat menurunkan emisi PKS." },
    { t: "Karbon dioksida", a: "CO₂", c: "lingkungan", v: ["karbon dioksida", "CO₂", "CO2"],
      d: "Gas yang terbentuk dari pembakaran bahan berkarbon dan dari pernapasan atau penguraian. Gas rumah kaca utama. Pada bahan bakar nabati, CO₂ dari pembakaran dianggap berasal dari karbon yang baru diserap tanaman, sehingga emisi bersihnya dihitung dari seluruh rantai produksi (pupuk, pabrik, transportasi, perubahan lahan)." },
    { t: "Hidrogen", a: "H₂", c: "dasar", v: ["hidrogen", "gas hidrogen", "H₂", "H2"],
      d: "Unsur paling ringan. Sebagai gas (H₂) dipakai untuk menjenuhkan ikatan rangkap (hidrogenasi) dan untuk membuang oksigen dari minyak saat membuat HVO dan SAF. Sebagian besar hidrogen industri saat ini dibuat dari gas alam, sehingga sumber hidrogen ikut menentukan jejak emisi HVO." },
    { t: "Oksigen", a: "O₂", c: "dasar", v: ["oksigen", "O₂"],
      d: "Unsur yang ada di udara (±21%) dan di dalam molekul minyak (pada gugus ester). Oksigen udara adalah penyebab oksidasi minyak, sehingga minyak disimpan tertutup, kadang diselimuti gas nitrogen. Oksigen di dalam FAME membuatnya terbakar lebih bersih, tetapi juga sedikit menurunkan kandungan energinya dibanding solar." },
    { t: "Nitrogen", a: "N₂", c: "dasar", v: ["nitrogen", "gas nitrogen", "N₂"],
      d: "Unsur terbanyak di udara (±78%). Gas nitrogen tidak mudah bereaksi, sehingga dipakai untuk menyelimuti tangki minyak dan biodiesel agar terhindar dari oksigen. Sebagai unsur hara, nitrogen adalah salah satu nutrisi utama tanaman (pupuk N), dan ikut terkandung dalam kompos tandan kosong dan POME." },
    { t: "Natrium & kalium", a: "Na · K", c: "dasar", v: ["natrium", "kalium", "K₂O"],
      d: "Dua logam yang sangat reaktif, di alam selalu dalam bentuk senyawa. Natrium ada di garam dapur, NaOH, natrium metoksida, dan sabun batang. Kalium ada di KOH dan sabun cair. Kalium juga hara utama tanaman sawit: abu tandan kosong kaya kalium (dinyatakan sebagai K₂O) sehingga dipakai sebagai pupuk." },
    { t: "Fosfor", a: "P", c: "dasar", v: ["fosfor", "kadar fosfor"],
      d: "Unsur yang dalam minyak berasal dari fosfatida (getah). Kadar fosfor dipakai untuk menilai seberapa bersih degumming. Pemurnian fisik menuntut fosfor tinggal beberapa ppm sebelum deodorisasi, karena sisa fosfatida membuat minyak gelap dan sulit dipucatkan. Di pertanian, fosfor adalah hara utama (pupuk P).", r: ["degum"] },
    { t: "Klorida", a: "Cl⁻", c: "dasar", v: ["klorida", "klorin", "kadar klorida"],
      d: "Bentuk ion dari unsur klor, seperti pada garam dapur (NaCl). Di CPO, klorida bisa berasal dari pupuk, air, atau bahan kimia. Saat deodorisasi bersuhu tinggi, klorida ikut membentuk kontaminan 3-MCPD ester, sehingga CPO berklorida rendah makin dicari pembeli pangan.", r: ["deodor"] },
    { t: "Logam dalam minyak: besi, tembaga, nikel", c: "dasar", v: ["logam", "besi", "tembaga", "nikel", "logam berat"],
      d: "Jejak besi (Fe) dan tembaga (Cu), misalnya dari peralatan yang aus, mempercepat oksidasi minyak walau hanya beberapa ppm. Tembaga paling kuat pengaruhnya, karena itu peralatan minyak memakai baja tahan karat. Sebaliknya, beberapa logam sengaja dipakai sebagai katalis: nikel untuk hidrogenasi (harus disaring tuntas dari produk), dan tembaga untuk membuat alkohol lemak." },
    { t: "Sulfur", a: "belerang", c: "energi", v: ["sulfur", "belerang", "kadar sulfur"],
      d: "Unsur yang terkandung dalam bahan bakar fosil. Saat dibakar menjadi SO₂ yang menyebabkan hujan asam dan merusak katalis knalpot. Biodiesel dan HVO dari minyak sawit hampir bebas sulfur, salah satu kelebihannya sebagai campuran solar." },

    /* ---------- pangan & kesehatan ---------- */
    { t: "Kolesterol & LDL", c: "dasar", v: ["kolesterol", "LDL", "HDL"],
      d: "Kolesterol adalah sterol yang dibuat tubuh dan hanya ada di bahan hewani. Minyak nabati, termasuk minyak sawit, praktis tidak mengandung kolesterol (paling banyak jejak); yang dimilikinya adalah fitosterol. LDL sering disebut 'kolesterol jahat' dalam darah. Lemak trans menaikkan LDL paling kuat, sedangkan sebagian asam lemak jenuh (laurat, miristat, palmitat) cenderung menaikkannya bila dibandingkan dengan lemak tak jenuh." },
    { t: "Glukosa", c: "dasar", v: ["glukosa"],
      d: "Gula sederhana (C₆H₁₂O₆), satuan penyusun pati dan selulosa. Selulosa dari tandan kosong atau batang sawit bisa dipecah menjadi glukosa, lalu difermentasi menjadi etanol, atau diubah menjadi sorbitol." },
    { t: "Protein", c: "dasar", v: ["protein", "protein kasar"],
      d: "Molekul besar yang tersusun dari asam amino, zat gizi pembangun tubuh. Enzim termasuk protein. Bungkil inti sawit (PKE) mengandung protein kasar sekitar 14–18%, sehingga dipakai sebagai bahan pakan ternak.", r: ["pke"] },
    { t: "Humektan", c: "dasar", v: ["humektan"],
      d: "Zat yang menarik dan menahan air sehingga produk tetap lembap, misalnya gliserin pada sabun, losion, pasta gigi, dan kue.", r: ["refined-glycerin"] },

    /* ---------- oleokimia turunan ---------- */
    { t: "Alkil (metil, etil, lauril)", c: "kimia", v: ["alkil", "metil", "etil", "lauril", "setil", "stearil"],
      d: "Sebutan untuk rantai hidrokarbon yang menempel pada suatu gugus. Namanya dari jumlah karbon: metil (1), etil (2), lauril (12), setil (16), stearil (18). 'Metil ester' berarti ester yang bagian alkoholnya metil (dari metanol). 'Natrium lauril sulfat' berarti rantai 12 karbon yang membawa gugus sulfat." },
    { t: "Jenis surfaktan: anionik, kationik, nonionik", c: "kimia", v: ["anionik", "kationik", "nonionik", "amfoter"],
      d: "Surfaktan dikelompokkan menurut muatan ujungnya yang suka air. Anionik bermuatan negatif dan paling banyak berbusa, dipakai sebagai pembersih (sabun, SLS, SLES, MES). Kationik bermuatan positif dan menempel pada kain atau rambut, dipakai sebagai pelembut dan kondisioner (esterquat). Nonionik tidak bermuatan, lembut, dan pandai mengemulsi (etoksilat, ester sorbitan). Amfoter bisa positif atau negatif tergantung pH, dipakai di sampo bayi (betain)." },
    { t: "Sulfat & sulfonat", c: "kimia", v: ["sulfat", "sulfonat", "ester sulfonat", "tersulfasi", "tersulfonasi"],
      d: "Dua gugus bermuatan negatif yang membuat surfaktan anionik suka air. Pada sulfat, gugus SO₃ menempel melalui atom oksigen (–O–SO₃⁻), misalnya SLS dari alkohol lemak. Pada sulfonat, gugus SO₃ menempel langsung pada karbon (–SO₃⁻), misalnya MES dari metil ester. Ikatan sulfonat lebih tahan terhadap air dan panas." },
    { t: "Etilen oksida", a: "EO", c: "kimia", v: ["etilen oksida", "EO"],
      d: "Gas yang sangat reaktif dan beracun, berbentuk cincin kecil (2 karbon + 1 oksigen). Pada etoksilasi, cincin ini dibuka dan ditempelkan berulang-ulang pada alkohol lemak, membentuk rantai yang suka air. Hasilnya surfaktan nonionik (etoksilat), atau bahan SLES bila kemudian disulfasi.", r: ["ethoxylate"] },
    { t: "Glikol", c: "kimia", v: ["glikol", "propilen glikol", "etilen glikol", "propana-1,2-diol"],
      d: "Alkohol dengan dua gugus –OH. Propilen glikol dipakai di pangan, kosmetik, dan obat; dapat dibuat dari gliserol dengan hidrogen (bio-propilen glikol). Etilen glikol dipakai untuk antibeku dan plastik PET, umumnya dari minyak bumi." },
    { t: "Sorbitol & sorbitan", c: "kimia", v: ["sorbitol", "sorbitan"],
      d: "Sorbitol adalah gula alkohol dari glukosa. Bila dipanaskan, sorbitol melepas air dan membentuk cincin yang disebut sorbitan. Sorbitan yang diesterkan dengan asam lemak menghasilkan pengemulsi 'Span'; bila dietoksilasi lagi menjadi 'Tween' (polisorbat). Keduanya banyak dipakai di pangan, kosmetik, dan obat." },
    { t: "Poliol & poliuretan", c: "kimia", v: ["poliol", "polyol", "poliuretan", "PU"],
      d: "Poliol adalah senyawa dengan banyak gugus –OH, misalnya gliserol, sorbitol, atau poliol dari minyak sawit yang diepoksidasi lalu dibuka cincinnya. Poliol direaksikan dengan isosianat menjadi poliuretan: busa kasur, jok, insulasi, pelapis, dan perekat." },
    { t: "Epoksi", a: "epoksida", c: "kimia", v: ["epoksi", "epoksida", "terepoksidasi", "diepoksidasi"],
      d: "Cincin kecil berisi dua atom karbon dan satu oksigen. Pada epoksidasi, ikatan rangkap asam lemak diubah menjadi cincin epoksi memakai hidrogen peroksida dan asam asetat atau format. Minyak terepoksidasi dipakai sebagai plastisizer dan penstabil PVC, serta sebagai bahan poliol. 'Resin epoksi' adalah polimer perekat dan pelapis yang memanfaatkan gugus yang sama." },
    { t: "Resin & resin alkid", c: "kimia", v: ["resin", "alkid", "resin alkid"],
      d: "Resin adalah bahan kental atau padat berbasis polimer yang mengeras membentuk lapisan, dipakai untuk cat, pernis, dan perekat. Resin alkid dibuat dari poliol (misalnya gliserol), asam berbasa dua (misalnya anhidrida ftalat), dan asam lemak atau minyak. Inilah bahan pengikat cat minyak dan cat kayu. Kode HS-nya di 39.07." },
    { t: "Plastisizer", a: "pemlastis", c: "kimia", v: ["plastisizer", "plasticizer", "pemlastis"],
      d: "Zat yang dicampurkan ke plastik (terutama PVC) supaya lentur dan tidak getas. Minyak nabati terepoksidasi menjadi alternatif plastisizer ftalat yang dipersoalkan dari sisi kesehatan." },
    { t: "Pelumas", a: "lubricant", c: "kimia", v: ["pelumas", "pelumasan", "lubricant", "biopelumas"],
      d: "Zat yang mengurangi gesekan dan keausan di antara permukaan yang bergerak. Terdiri dari minyak dasar dan aditif. Ester sintetis dari minyak sawit bisa menjadi minyak dasar biopelumas yang mudah terurai di alam, cocok untuk alat di hutan, laut, atau pertanian.", r: ["biolube"] },

    /* ---------- mutu biodiesel & minyak ---------- */
    { t: "Gliserol bebas & gliserol total", c: "mutu", v: ["gliserol bebas", "gliserol total", "gliserin bebas", "gliserin total"],
      d: "Dua ukuran tuntasnya reaksi dan pencucian biodiesel. Gliserol bebas adalah gliserol yang terlarut dan belum tercuci. Gliserol total adalah gliserol bebas ditambah gliserol yang masih terikat dalam mono-, di-, dan trigliserida yang belum bereaksi. Karena transesterifikasi bolak-balik dan tidak pernah 100%, selalu ada sisa terikat; standar membatasinya agar tidak membentuk endapan dan kerak di mesin.",
      x: "SNI 7182: gliserol bebas ≤ 0,02% massa · gliserol total ≤ 0,24% massa.", r: ["fame", "me"] },
    { t: "Sterol glukosida", a: "SG", c: "mutu", v: ["sterol glukosida", "steril glukosida"],
      d: "Fitosterol yang terikat pada gula. Di minyak jumlahnya kecil dan larut, tetapi setelah menjadi biodiesel ia tidak larut lagi dan pelan-pelan mengendap sebagai partikel halus yang menyumbat filter, bahkan pada suhu di atas titik kabut. Dibuang dengan penyaringan khusus atau distilasi FAME.", r: ["fame"] },
    { t: "Kadar air", c: "mutu", v: ["kadar air", "kandungan air"],
      d: "Persentase air dalam bahan. Pada minyak, air memicu hidrolisis (ALB naik) dan pertumbuhan mikroba. Pada biodiesel, air menyebabkan korosi, pertumbuhan mikroba di tangki, dan merusak sistem injeksi, sehingga dibatasi sangat ketat dalam satuan ppm. Pada biomassa padat seperti cangkang atau tandan kosong, kadar air menentukan nilai bakarnya." },
    { t: "Fraksinasi", c: "proses", v: ["fraksinasi", "difraksinasi", "fraksi"],
      d: "Pemisahan suatu bahan menjadi beberapa bagian (fraksi) yang sifatnya berbeda. Pada minyak sawit, pemisahannya berdasarkan titik leleh: minyak didinginkan sampai sebagian mengkristal, lalu disaring menjadi olein (cair) dan stearin (padat). Cara yang paling umum adalah fraksinasi kering, tanpa bahan kimia. Pada distilasi, 'fraksi' berarti bagian yang menguap pada rentang suhu tertentu (misalnya light end dan heavy end).",
      r: ["fraksi", "olein", "stearin"] },
    { t: "Polimer & polimerisasi", c: "dasar", v: ["polimer", "polimerisasi", "berpolimerisasi", "terpolimerisasi", "dipolimerisasi", "oligomer", "dimer", "trimer"],
      d: "Polimer adalah molekul raksasa yang tersusun dari banyak satuan kecil yang bersambung, seperti rangkaian manik-manik. Plastik, karet, protein, dan selulosa adalah polimer. Polimerisasi adalah proses penyambungannya. Minyak yang dipanaskan terlalu lama, misalnya minyak jelantah atau sisa dasar kolom distilasi, sebagian molekulnya saling bersambung menjadi dimer, trimer, dan polimer sehingga menjadi kental dan gelap. Polimer dalam bentuk primer diklasifikasikan di Bab 39." },
    { t: "Tanah pemucat", a: "bleaching earth", c: "proses", v: ["tanah pemucat", "bleaching earth", "bentonit"],
      d: "Lempung (bentonit) yang diaktifkan dengan asam sehingga berpori dan luas permukaannya besar. Ditambahkan ±0,5–2% ke minyak panas dalam vakum untuk menyerap pigmen, sisa getah, sabun, logam, dan hasil oksidasi, lalu disaring. Bekasnya (SBE) masih membawa banyak minyak.", r: ["sbe"] },
    { t: "Viskositas", a: "kekentalan", c: "mutu", v: ["viskositas", "kekentalan", "viskositas kinematik", "kekentalan kinematik"],
      d: "Ukuran seberapa kental suatu cairan, atau seberapa sulit ia mengalir. Minyak sawit sekitar sepuluh kali lebih kental dari solar, sehingga tidak bisa langsung dipakai di mesin diesel modern: semprotannya kasar dan meninggalkan kerak. Transesterifikasi memecah satu molekul trigliserida besar menjadi tiga molekul metil ester kecil, sehingga kekentalannya turun mendekati solar.",
      x: "Kekentalan kinematik pada 40 °C: minyak sawit ±35–45 mm²/s · biodiesel 2,3–6,0 mm²/s (SNI) · solar ±2–4,5 mm²/s." },
    { t: "Reaktor", c: "proses", v: ["reaktor", "reaktornya"],
      d: "Bejana tempat reaksi kimia dilangsungkan dengan suhu, tekanan, dan pengadukan yang diatur. Reaktor bisa berupa tangki berpengaduk (diisi lalu dikosongkan, atau dialiri terus-menerus), kolom, atau pipa panjang. Pada biodiesel, sering dipakai dua reaktor berurutan dengan pemisahan gliserol di antaranya." },
    { t: "Konversi", c: "dasar", v: ["konversi", "terkonversi", "dikonversi"],
      d: "Persentase bahan yang benar-benar berubah menjadi produk. Konversi transesterifikasi 98% berarti 98% gliserida sudah menjadi metil ester, sisanya masih berupa mono-, di-, atau trigliserida. Berbeda dengan rendemen, yang menghitung berapa banyak produk akhir yang diperoleh setelah semua kehilangan di proses." },
    { t: "Fasa", a: "lapisan", c: "dasar", v: ["fasa", "fase", "fasa atas", "fasa bawah"],
      d: "Bagian campuran yang sifatnya seragam dan terpisah jelas dari bagian lain. Minyak dan air yang didiamkan membentuk dua fasa: minyak di atas, air di bawah. Setelah transesterifikasi juga terbentuk dua fasa: fasa ester (FAME, di atas) dan fasa gliserin (gliserol, sisa metanol, sabun, dan katalis, di bawah)." },
    { t: "Pati", c: "dasar", v: ["pati"],
      d: "Cadangan makanan tumbuhan berupa rantai panjang glukosa, misalnya pada singkong dan jagung. Batang sawit tua yang ditebang saat peremajaan mengandung pati dan gula di bagian tengahnya, yang dapat difermentasi." },
    { t: "Amonia", a: "NH₃", c: "dasar", v: ["amonia", "NH₃"],
      d: "Gas berbau tajam dari nitrogen dan hidrogen. Bahan dasar pupuk nitrogen, dan di oleokimia direaksikan dengan asam lemak untuk membuat amida dan amina lemak (bahan pelembut kain, pelumas, dan surfaktan kationik)." }
  ];
  D.glos.push(...add);

  /* ---------- variasi kata & perbaikan untuk istilah yang sudah ada ---------- */
  const find = (t) => D.glos.find((g) => g.t === t);
  const patch = (t, o) => { const g = find(t); if (g) Object.assign(g, o, { v: [...(g.v || []), ...(o.v || [])] }); };

  patch("Ester & esterifikasi", {
    d: "Ester adalah senyawa yang terbentuk ketika asam karboksilat bergabung dengan alkohol sambil melepas satu molekul air: asam + alkohol ⇌ ester + air. Sambungan yang terbentuk (–COO–) disebut ikatan ester. Reaksinya bolak-balik: ester bisa dipecah lagi oleh air (hidrolisis). Supaya ester terbentuk banyak, air hasil reaksi dibuang atau alkoholnya dibuat berlebih, dan reaksi dibantu katalis asam serta panas. Trigliserida (minyak), FAME, IPM, MCT, dan malam semuanya ester. Di pabrik biodiesel, esterifikasi dipakai untuk mengubah ALB menjadi FAME sebelum transesterifikasi, karena ALB akan menjadi sabun bila langsung bertemu katalis basa.",
    x: "Asam palmitat + metanol ⇌ metil palmitat + air (katalis H₂SO₄, ±60–90 °C). Tidak menghasilkan gliserol.",
    v: ["ester", "diesterkan", "mengesterkan", "teresterifikasi", "diesterifikasi", "pra-esterifikasi"]
  });
  patch("Transesterifikasi", {
    d: "Reaksi 'tukar pasangan' pada ester: bagian alkohol suatu ester ditukar dengan alkohol lain. Pada biodiesel, gliserol pada trigliserida ditukar dengan metanol: trigliserida + 3 metanol ⇌ 3 metil ester (FAME) + gliserol, dengan katalis basa (natrium metoksida, NaOH, atau KOH). Reaksinya tidak sekali jadi, tetapi tiga tahap berurutan: trigliserida → digliserida → monogliserida → gliserol, dan tiap tahap melepas satu metil ester. Setiap tahap bolak-balik, artinya metil ester dan gliserol bisa bereaksi kembali menjadi gliserida. Karena itu pabrik memakai metanol berlebih (±6 : 1 mol, dua kali kebutuhan) dan memisahkan gliserol di antara dua reaktor agar reaksi terdorong ke arah FAME. Sisa yang belum bereaksi (mono-, di-, dan trigliserida) dibatasi dalam standar biodiesel. Rantai asam lemaknya sendiri tidak berubah, sehingga susunan asam lemak FAME sama dengan minyak asalnya.",
    x: "Tahap 1: TG + metanol ⇌ DG + ME · Tahap 2: DG + metanol ⇌ MG + ME · Tahap 3: MG + metanol ⇌ gliserol + ME. Kondisi umum ±60–65 °C, NaOMe ±0,5–1% dari berat minyak, konversi > 98% dengan dua tahap.",
    v: ["transesterifikasinya", "ditransesterifikasi", "alkoholisis", "metanolisis"]
  });
  patch("Hidrolisis", {
    d: "Pemecahan ikatan ester oleh air, kebalikan dari esterifikasi: trigliserida + 3 H₂O ⇌ 3 asam lemak + gliserol. Seperti esterifikasi, reaksinya bolak-balik dan juga bertahap (trigliserida → digliserida → monogliserida → gliserol). Di buah dan minyak, hidrolisis berlangsung pelan dan dipercepat enzim lipase, panas, dan air, sehingga ALB naik (tidak diinginkan). Di fat splitting justru dibuat tuntas: air berlebih, suhu ±250 °C, tekanan ±50–60 bar, dan gliserol terus dialirkan keluar agar reaksi tidak berbalik.",
    v: ["terhidrolisis", "dihidrolisis", "menghidrolisis", "hidrolisisnya"]
  });
  patch("Saponifikasi", {
    d: "Pemecahan lemak oleh basa kuat (NaOH atau KOH) menjadi sabun (garam asam lemak) dan gliserol: trigliserida + 3 NaOH → 3 sabun + gliserol. Berbeda dengan hidrolisis oleh air, reaksi ini praktis searah, karena sabun yang terbentuk tidak bisa bereaksi kembali dengan gliserol. Bila yang direaksikan asam lemak bebas, reaksinya disebut netralisasi dan hasilnya hanya sabun + air. Di pabrik biodiesel, penyabunan adalah reaksi samping yang dihindari.",
    v: ["penyabunan", "menyabunkan", "disabunkan"]
  });
  patch("Hidrogenasi", { v: ["hidrogenasi parsial", "hidrogenasi penuh", "dihidrogenasi", "terhidrogenasi", "menghidrogenasi"] });
  patch("Oksidasi lemak", { v: ["oksidasi", "teroksidasi", "mengoksidasi", "ketengikan", "tengik"] });
  patch("Ikatan rangkap cis dan trans", { v: ["ikatan rangkap", "C=C", "asam lemak trans", "trans"] });
  patch("Interesterifikasi", { v: ["diinteresterifikasi", "interesterifikasinya"] });
  patch("Asidulasi", { v: ["diasidulasi", "pengasaman"] });
  patch("Angka yodium", { v: ["IV", "angka iodium", "bilangan iodin", "bilangan yodium", "iodine value"] });
  patch("Titik keruh (cloud point)", { v: ["titik kabut", "cloud point", "titik keruh"] });
  patch("3-MCPD ester & glisidil ester", { v: ["3-MCPD", "glisidil ester", "3-MCPD ester"] });
  patch("Pitch", { v: ["residu distilasi"] });
  patch("Tokoferol & tokotrienol", { v: ["vitamin E", "tokoferol", "tokotrienol"] });
  patch("Fitosterol & skualen", { v: ["fitosterol", "sterol", "skualen"] });
  patch("HVO / diesel hijau", { v: ["green diesel", "diesel hijau", "renewable diesel"] });
  patch("SAF / bioavtur", { v: ["bioavtur"] });
  patch("Fosfatida", { v: ["fosfolipid", "getah", "gum", "lesitin"] });
  patch("Stripping uap", { v: ["stripping", "uap pelucut"] });
  patch("Lignoselulosa", { v: ["selulosa", "hemiselulosa", "lignin"] });
  patch("Angka setana", { v: ["setana", "bilangan setana", "cetane number"] });
  patch("Rafinasi fisik vs kimia", { v: ["dimurnikan", "pemurnian minyak", "rafinasi"] });
  patch("Bleaching (pemucatan)", { v: ["pemucatan", "dipucatkan", "bleaching"] });
  patch("Deodorisasi", { v: ["dideodorisasi", "deodorizer"] });
  patch("Kromatografi gas (GC)", {
    d: "Teknik laboratorium untuk memisahkan dan mengukur komponen campuran. Sampel diuapkan lalu dialirkan gas melewati kolom panjang yang tipis; tiap komponen keluar pada waktu yang berbeda (waktu retensi) dan dicatat detektor sebagai puncak. Luas puncak menunjukkan banyaknya. Trigliserida terlalu besar untuk diuapkan, sehingga untuk mengukur profil asam lemak minyak, sampel diubah dulu menjadi metil ester (FAME) melalui transesterifikasi kecil di laboratorium. Karena rantai asam lemak tidak berubah, persentase tiap metil ester sama dengan persentase asam lemak di minyaknya. GC juga dipakai untuk kadar ester, gliserol, dan mono-, di-, trigliserida pada biodiesel.",
    x: "Profil asam lemak CPO dari GC: palmitat ±44%, oleat ±39%, linoleat ±10%, stearat ±4–5%, miristat ±1%.",
    v: ["kromatografi", "kromatografi gas", "GC", "GC-FID", "profil asam lemak", "komposisi asam lemak"]
  });
})();
