/*
 * DATA BAB: Pabrik biodiesel & pabrik oleokimia
 * ------------------------------------------------------------
 * Angka = kisaran/nilai khas industri, bukan data satu pabrik tertentu.
 * Rujukan umum: Knothe, Krahl & Van Gerpen, The Biodiesel Handbook (AOCS Press);
 * Gunstone & Hamilton (eds.), Oleochemical Manufacture and Applications;
 * Lai, Tan & Akoh (eds.), Palm Oil (AOCS Press, 2012); SNI 7182:2015 dan
 * Keputusan Dirjen EBTKE tentang standar mutu biodiesel (B30 ke atas).
 * Neraca massa dihitung dari stoikiometri reaksi lalu dibulatkan.
 */
(function () {
  const D = window.FAME_DATA;

  D.pabrik = {
    /* ===================================================== BIODIESEL */
    bio: {
      stations: [
        { id: "bd-terima", name: "Penerimaan bahan & tangki",
          what: "Minyak datang lewat pipa dari refinery di sebelahnya, truk tangki, atau kapal. Yang paling umum di Indonesia adalah RBDPO atau minyak sawit yang sudah di-degumming dan dipucatkan (DBPO). Tiap kiriman dicek kadar ALB, air, dan fosfornya. Metanol dan katalis disimpan di tangki terpisah dengan pengaman khusus, karena metanol mudah terbakar dan beracun.",
          cond: ["ALB bahan dijaga rendah, umumnya ≤ ±0,5%", "Air ≤ ±0,1%"],
          inp: [["rbdpo", "Minyak sawit murni (RBDPO)"], ["dbpo", "atau DBPO / CPO"], ["methanol", "Metanol"], ["naome", "Katalis natrium metoksida"]] },
        { id: "bd-awal", name: "Perlakuan awal (bila bahannya belum bersih)",
          what: "Pabrik yang memakai CPO atau minyak ber-ALB tinggi menambah tahap ini. Getah dibuang dengan asam fosfat, warna dan logam diserap bentonit, lalu ALB diubah menjadi metil ester lewat esterifikasi memakai katalis asam. Air hasil reaksi dibuang dan minyak dikeringkan dalam vakum.",
          cond: ["Esterifikasi ±60–90 °C, katalis asam sulfat atau resin", "Pengeringan vakum"],
          why: ["Katalis basa bereaksi dengan ALB membentuk sabun. Katalis habis terpakai dan sabun membuat ester dan gliserol sulit dipisah (emulsi).", "Air memecah minyak dan ester kembali menjadi asam lemak (hidrolisis), lalu asam lemak itu menjadi sabun lagi."],
          inp: [["h3po4", "Asam fosfat"], ["bleaching-earth", "Bentonit (tanah pemucat)"], ["h2so4", "Asam sulfat"]],
          out: [["sbe", "Tanah pemucat bekas"], ["esterified-oil", "Minyak hasil esterifikasi, ALB sudah rendah"]] },
        { id: "bd-reaktor", name: "Transesterifikasi (reaktor)",
          what: "Minyak, metanol, dan katalis diaduk dalam dua atau tiga reaktor yang disambung berurutan. Trigliserida berubah bertahap: menjadi digliserida, monogliserida, lalu metil ester, dan setiap langkah melepas gliserol. Di antara reaktor, gliserol yang terbentuk dikeluarkan.",
          cond: ["±55–65 °C, tekanan biasa", "Metanol : minyak ±6 : 1 (mol), dua kali kebutuhan reaksi", "Katalis ±0,5–1% berat minyak", "±1 jam per reaktor"],
          why: ["Reaksinya bolak-balik. Metanol berlebih dan pengeluaran gliserol di tengah jalan menggeser kesetimbangan ke arah ester (prinsip Le Chatelier).", "Suhu dijaga sedikit di bawah titik didih metanol (64,7 °C) agar metanol tidak mendidih dan hilang.", "Reaktor bertingkat membuat monogliserida tersisa sangat sedikit. Monogliserida yang tinggi bisa mengendap di tangki dan menyumbat filter kendaraan."],
          out: [["crude-fame", "Campuran ester kasar + gliserol"]] },
        { id: "bd-pisah", name: "Pemisahan dua lapisan",
          what: "Campuran dari reaktor didiamkan di tangki pengendap atau diputar dalam sentrifus. Ester yang ringan naik ke atas. Fase gliserol yang berat turun ke bawah, membawa sebagian besar metanol berlebih, katalis, dan sabun.",
          cond: ["Gliserol ±1,26 g/cm³ vs metil ester ±0,88 g/cm³"],
          out: [["crude-fame", "Lapisan atas: metil ester kasar"], ["glycerin-phase", "Lapisan bawah: fase gliserol"]] },
        { id: "bd-cuci", name: "Pencucian & pengeringan ester",
          what: "Ester kasar dicuci dengan air, biasanya sedikit diasamkan, untuk melarutkan sisa sabun, katalis, metanol, dan gliserol. Ada juga cuci kering memakai resin penukar ion atau adsorben. Setelah itu ester dikeringkan dalam pengering vakum.",
          cond: ["Air ≤ ±350 ppm", "Gliserol bebas ≤ 0,02%"],
          why: ["Sisa gliserol dan sabun membentuk endapan di tangki dan menyumbat filter mesin.", "Sisa metanol menurunkan titik nyala, sehingga biodiesel lebih berbahaya saat disimpan dan diangkut.", "Air memicu hidrolisis, ALB naik, dan mikroba tumbuh di tangki."],
          out: [["fame", "Biodiesel (FAME) siap uji"]] },
        { id: "bd-distil", name: "Distilasi ester (sebagian pabrik)",
          what: "Untuk mutu yang lebih tinggi, atau bila bahannya lebih kotor, ester disuling dalam vakum. Bagian yang ringan menguap lebih dulu, bagian yang berat dan berwarna tertinggal di dasar kolom.",
          cond: ["Vakum beberapa mbar", "±180–240 °C"],
          out: [["dfame", "Biodiesel distilat"], ["light-end", "Fraksi ringan"], ["heavy-end", "Fraksi berat (residu dasar kolom)"]] },
        { id: "bd-metanol", name: "Pemulihan metanol",
          what: "Metanol berlebih di lapisan ester dan lapisan gliserol diuapkan, dipisahkan dari air di kolom rektifikasi, lalu dikembalikan ke reaktor.",
          cond: ["Metanol kembali ±99,8%"],
          why: ["Metanol yang diumpankan sekitar dua kali kebutuhan reaksi. Tanpa didaur ulang, biaya bahan dan limbah melonjak.", "Metanol beracun dan mudah terbakar, jadi tidak boleh terbawa ke produk atau limbah."] },
        { id: "bd-gliserol", name: "Pengolahan fase gliserol",
          what: "Fase gliserol diberi asam, biasanya asam klorida. Sabun di dalamnya pecah kembali menjadi asam lemak yang mengapung dan dipisahkan sebagai fatty matter; katalis berubah menjadi garam. Setelah dinetralkan dan metanolnya diuapkan, terbentuk gliserin kasar. Sebagian pabrik memurnikannya lagi dengan distilasi vakum.",
          cond: ["Gliserin kasar ±80–88% gliserol", "Gliserin murni ≥ 99,5% bila didistilasi"],
          inp: [["hcl", "Asam klorida"]],
          out: [["fatty-matter", "Fatty matter (asam lemak + ester + gliserida)"], ["crude-glycerin", "Gliserin kasar"], ["refined-glycerin", "Gliserin murni (bila ada unit distilasi)"], ["glycerin-pitch", "Residu distilasi gliserin"]] },
        { id: "bd-qc", name: "Aditif, uji mutu & pengiriman",
          what: "Antioksidan seperti TBHQ atau BHT ditambahkan agar biodiesel tidak cepat teroksidasi. Setiap tangki diuji terhadap SNI 7182 dan standar mutu yang ditetapkan Ditjen EBTKE, lalu dikirim ke terminal badan usaha BBM untuk dicampur dengan solar sesuai program mandatori.",
          out: [["fame", "Biodiesel B100"], ["blend", "Campuran solar–biodiesel (B-xx), dibuat di terminal BBM"]] }
      ],

      mass: [
        { t: "Per 100 kg minyak (bahan ALB rendah, tanpa distilasi ester)",
          inp: [["rbdpo", "Minyak (RBDPO)", 100, "bahan"], ["methanol", "Metanol yang terpakai", 11, "penolong"], ["naome", "Katalis & asam", 1.5, "penolong"]],
          out: [["fame", "Biodiesel", 97, "utama"], ["crude-glycerin", "Gliserin kasar (±80%)", 13, "samping"], ["fatty-matter", "Fatty matter", 1, "residu"], [null, "Garam, air & kehilangan", 1.5, "antara"]],
          note: "Metanol yang diumpankan sebenarnya ±20–22 kg; sisanya dipulihkan dan dipakai lagi, sehingga yang terhitung hanya yang ikut bereaksi. Hitungan kimianya: 100 kg trigliserida + ±11 kg metanol ⇄ ±101 kg metil ester + ±10 kg gliserol murni. Dalam praktik biodiesel ±95–99 kg, bergantung pada ALB bahan dan ada tidaknya distilasi (fraksi ringan dan berat ±1–3%)." }
      ],

      mutu: [
        ["Kadar metil ester", "≥ 96,5% massa", "Seberapa tuntas reaksi di reaktor"],
        ["Monogliserida", "≤ ±0,55% (B30+)", "Reaktor bertingkat & waktu reaksi"],
        ["Gliserol bebas / total", "≤ 0,02% / ≤ 0,24%", "Pemisahan dan pencucian"],
        ["Kadar air", "≤ ±350 ppm (B30+)", "Pengering vakum, kebersihan tangki"],
        ["Angka asam", "≤ ±0,4–0,5 mg KOH/g", "ALB bahan baku, perlakuan awal, penyimpanan"],
        ["Titik nyala", "≥ 100 °C (≥ 130 °C untuk B30+)", "Pemulihan metanol"],
        ["Titik kabut", "≤ 18 °C", "Jenis bahan: sawit kaya palmitat jenuh sehingga cepat berkabut saat dingin"],
        ["Stabilitas oksidasi", "Batas minimum, cek aturan terbaru", "Antioksidan & umur simpan"]
      ],

      hs: ["fame", "dfame", "crude-fame", "glycerin-phase", "crude-glycerin", "refined-glycerin", "fatty-matter", "light-end", "heavy-end", "glycerin-pitch", "esterified-oil", "sbe", "blend"],

      faq: [
        ["Kenapa memakai metanol, bukan etanol?", "Metanol paling murah, molekulnya kecil sehingga bereaksi cepat, dan pemisahan ester–gliserolnya mudah. Etanol bisa dipakai (hasilnya etil ester, FAEE), tetapi reaksinya lebih lambat dan lebih sering membentuk emulsi."],
        ["Kenapa katalisnya natrium metoksida, bukan soda kaustik (NaOH)?", "NaOH bereaksi dengan metanol menghasilkan air. Air memicu hidrolisis dan sabun. Natrium metoksida yang dilarutkan dalam metanol tidak membawa air, sehingga hasil lebih tinggi dan sabun lebih sedikit."],
        ["Dari mana fatty matter berasal?", "Dari sabun dan sisa minyak yang terbawa ke fase gliserol. Saat fase gliserol diasamkan, sabun pecah menjadi asam lemak dan mengapung bersama sedikit ester dan gliserida. Jumlahnya naik bila ALB bahan baku tinggi. Pembahasan lengkap dan kode HS-nya ada di bab <a href=\"#fatty\">Fatty matter</a>."],
        ["Apa beda gliserin kasar dari pabrik biodiesel dan dari pabrik oleokimia?", "Gliserin kasar biodiesel membawa garam dari katalis, sisa metanol, dan MONG, sehingga lebih kotor. Gliserin dari fat splitting di pabrik oleokimia tidak memakai katalis, jadi relatif lebih bersih dan lebih mudah dimurnikan."],
        ["Kenapa titik kabut biodiesel sawit tinggi?", "Sekitar separuh asam lemak sawit jenuh, terutama palmitat. Metil palmitat mulai membeku di suhu yang relatif tinggi, sehingga biodiesel sawit tampak keruh lebih cepat ketika dingin. Di iklim tropis hal ini jarang menjadi masalah."],
        ["Apakah biodiesel dan solar sama?", "Tidak. Solar adalah campuran hidrokarbon dari minyak bumi. Biodiesel adalah metil ester yang mengandung oksigen. Keduanya bisa dicampur dan dipakai di mesin diesel, tetapi kimianya berbeda dan kode HS-nya juga berbeda (solar di Bab 27, biodiesel di 38.26)."]
      ]
    },

    /* ===================================================== OLEOKIMIA */
    oleo: {
      stations: [
        { id: "ol-terima", name: "Penerimaan bahan baku",
          what: "Bahannya bisa CPO, RBDPO, stearin, minyak inti sawit (CPKO), atau PFAD dari refinery. Pilihan bahan menentukan panjang rantai karbon produk: minyak inti yang laurik menghasilkan rantai C8–C14, minyak sawit menghasilkan rantai C16–C18.",
          inp: [["stearin", "Stearin sawit"], ["rbdpo", "RBDPO / CPO"], ["cpko", "Minyak inti sawit"], ["pfad", "PFAD"]] },
        { id: "ol-awal", name: "Pemurnian awal",
          what: "Getah, logam, dan pigmen dibuang dengan asam fosfat dan tanah pemucat, mirip refinery. Tujuannya agar asam lemak dan gliserin yang dihasilkan tidak gelap dan tidak berbau.",
          inp: [["h3po4", "Asam fosfat"], ["bleaching-earth", "Bentonit (tanah pemucat)"]],
          out: [["sbe", "Tanah pemucat bekas"]] },
        { id: "ol-split", name: "Fat splitting (hidrolisis)",
          what: "Minyak dipompa masuk dari bawah sebuah kolom tinggi, air panas masuk dari atas, sehingga keduanya bergerak berlawanan arah. Pada suhu dan tekanan tinggi air cukup larut di dalam minyak untuk memecah trigliserida tanpa katalis. Cara ini dikenal sebagai proses Colgate-Emery.",
          cond: ["±250–260 °C", "±50–60 bar agar air tetap cair", "Air ±40–60% berat minyak", "Derajat pemecahan ±98–99%"],
          why: ["Tanpa katalis, sehingga gliserin tidak tercemar sisa katalis atau garam.", "Arah berlawanan membuat minyak terus bertemu air segar, sedangkan gliserol terus terbawa keluar. Kesetimbangan bergeser ke arah asam lemak.", "Tekanan tinggi diperlukan karena pada 250 °C air akan mendidih bila tekanannya biasa."],
          out: [["split-fa", "Asam lemak kasar (keluar dari atas)"], ["glycerine-water", "Air manis: air + 10–20% gliserol (keluar dari bawah)"]] },
        { id: "ol-distil", name: "Distilasi & fraksinasi asam lemak",
          what: "Asam lemak kasar dikeringkan lalu disuling dalam vakum. Kolom fraksinasi memisahkannya menurut panjang rantai karbon, karena rantai yang lebih pendek lebih mudah menguap.",
          cond: ["Vakum ±2–10 mbar", "±200–260 °C"],
          why: ["Pada tekanan biasa asam palmitat baru mendidih di atas ±350 °C dan keburu rusak dan gelap. Vakum menurunkan titik didihnya."],
          out: [["c8c10", "Asam kaprilat–kaprat (C8–C10)"], ["lauric-acid", "Asam laurat (C12)"], ["myristic-acid", "Asam miristat (C14)"], ["palmitic-acid", "Asam palmitat (C16)"], ["stearic-acid", "Asam stearat (C18)"], ["oleic-acid", "Asam oleat (C18:1)"], ["fa-pitch", "Pitch, residu dasar kolom"]] },
        { id: "ol-hidro", name: "Hidrogenasi (bila perlu)",
          what: "Asam lemak tak jenuh seperti oleat dan linoleat direaksikan dengan gas hidrogen memakai katalis nikel sehingga ikatan rangkapnya jenuh. Hasilnya padat, titik lelehnya naik, warna dan baunya lebih stabil. Jalur ini dipakai untuk membuat asam stearat dengan angka iodium rendah.",
          cond: ["±180–220 °C", "±15–30 bar hidrogen", "Katalis nikel, disaring lagi setelah reaksi"],
          inp: [["hydrogen", "Gas hidrogen"], ["ni-cat", "Katalis nikel"]],
          out: [["stearic-acid", "Asam stearat (angka iodium rendah)"], ["hydro-pfad", "PFAD terhidrogenasi"]] },
        { id: "ol-foh", name: "Jalur alkohol lemak: metil ester lalu hidrogenolisis",
          what: "Minyak, biasanya minyak inti, ditransesterifikasi menjadi metil ester, lalu ester itu didistilasi menurut panjang rantai. Setelah itu ester direaksikan dengan hidrogen bertekanan sangat tinggi memakai katalis tembaga. Gugus ester berubah menjadi gugus alkohol, dan metanolnya lepas lalu dipakai lagi.",
          cond: ["±200–250 °C", "±200–300 bar hidrogen", "Katalis berbasis tembaga"],
          why: ["Yang direaksikan umumnya metil esternya, bukan asam lemaknya, karena asam lemak bebas bersifat asam dan merusak katalis tembaga.", "Gliserol dari tahap transesterifikasi ikut dikumpulkan dan dimurnikan di unit gliserin."],
          inp: [["methanol", "Metanol (berputar ulang)"], ["hydrogen", "Gas hidrogen"]],
          out: [["me-oleo", "Metil ester oleokimia (antara)"], ["fatty-alcohol", "Alkohol lemak C12–C18"], ["pure-foh", "Alkohol lemak murni per rantai"], ["foh-residue", "Residu alkohol lemak"]] },
        { id: "ol-gliserin", name: "Pemurnian gliserin",
          what: "Air manis dari splitting dibersihkan dari sisa lemak, dipekatkan dengan evaporasi menjadi gliserin kasar, lalu didistilasi dalam vakum dan dipucatkan dengan karbon aktif sampai menjadi gliserin murni mutu farmasi.",
          cond: ["Gliserin kasar ±80–88%", "Gliserin murni ≥ 99,5%"],
          why: ["Titik didih gliserol pada tekanan biasa ±290 °C. Bila dipanaskan sampai situ ia terurai menjadi akrolein yang berbau tajam dan beracun, karena itu distilasinya dilakukan dalam vakum."],
          out: [["crude-glycerin", "Gliserin kasar"], ["refined-glycerin", "Gliserin murni"], ["glycerin-pitch", "Residu distilasi gliserin"]] },
        { id: "ol-hilir", name: "Produk hilir & pengemasan",
          what: "Banyak kompleks oleokimia langsung mengolah lanjut. Asam lemak dinetralkan dengan soda kaustik menjadi sabun noodle. Alkohol lemak disulfatasi menjadi SLS untuk sampo dan deterjen. Gliserol direaksikan dengan asam lemak menjadi GMS, pengemulsi untuk roti dan es krim. Asam lemak padat dibuat butiran atau serpih lalu dikemas karung.",
          inp: [["naoh", "Soda kaustik"]],
          out: [["soap-noodle", "Sabun noodle"], ["sls", "SLS"], ["gms", "GMS"]] },
        { id: "ol-util", name: "Utilitas",
          what: "Pabrik oleokimia memerlukan uap bertekanan tinggi untuk splitting dan distilasi, hidrogen (dibuat di lokasi dari gas alam lewat steam reforming atau dibeli), air pendingin, sistem vakum, dan pengolahan limbah cair." }
      ],

      mass: [
        { t: "Fat splitting + distilasi, per 100 kg minyak",
          inp: [["stearin", "Minyak / lemak", 100, "bahan"], [null, "Air yang ikut bereaksi", 6, "penolong"]],
          out: [["fatty-acid", "Asam lemak distilat", 92.5, "utama"], ["refined-glycerin", "Gliserol (dalam air manis)", 10, "samping"], ["fa-pitch", "Pitch", 3, "residu"], [null, "Kotoran & kehilangan", 0.5, "antara"]],
          note: "Air yang diumpankan ±40–60 kg; hanya ±6 kg yang ikut bereaksi, sisanya keluar lagi sebagai air manis bersama gliserol. Dari ±10 kg gliserol diperoleh ±9–9,5 kg gliserin murni setelah pemurnian." },
        { t: "Hidrogenolisis, per 100 kg metil ester (contoh C12, metil laurat)",
          inp: [["me-oleo", "Metil ester", 100, "bahan"], ["hydrogen", "Hidrogen", 1.9, "penolong"]],
          out: [["fatty-alcohol", "Alkohol lemak", 86, "utama"], ["methanol", "Metanol (dipakai lagi)", 15, "samping"], ["foh-residue", "Residu & hidrokarbon", 0.9, "residu"]],
          note: "Reaksinya: RCOOCH₃ + 2 H₂ → RCH₂OH + CH₃OH. Untuk ester rantai C16 (metil palmitat) hasil alkohol lemak naik ke ±89 kg karena bagian metanolnya relatif lebih kecil." }
      ],

      mutu: [
        ["Asam lemak: angka asam & angka penyabunan", "Menunjukkan kemurnian dan panjang rantai rata-rata", "Splitting & distilasi"],
        ["Asam lemak: angka iodium", "Seberapa banyak ikatan rangkap; rendah = lebih jenuh dan stabil", "Hidrogenasi, pilihan fraksi"],
        ["Asam lemak: titer & komposisi (GC)", "Titik beku dan persentase tiap rantai C", "Fraksinasi"],
        ["Warna (Lovibond / Gardner / APHA)", "Makin pucat makin bersih", "Pemurnian awal & distilasi"],
        ["Alkohol lemak: angka hidroksil", "Banyaknya gugus OH, menandai kemurnian alkohol", "Hidrogenolisis"],
        ["Gliserin: kadar gliserol, abu, MONG", "≥ 99,5% untuk mutu farmasi; abu dan MONG rendah", "Evaporasi & distilasi gliserin"]
      ],

      hs: ["split-fa", "glycerine-water", "fatty-acid", "c8c10", "lauric-acid", "myristic-acid", "palmitic-acid", "stearic-acid", "oleic-acid", "fa-pitch", "hydro-pfad", "me-oleo", "fatty-alcohol", "pure-foh", "foh-residue", "crude-glycerin", "refined-glycerin", "glycerin-pitch", "soap-noodle", "sls", "gms"],

      faq: [
        ["Apa beda refinery dan pabrik oleokimia?", "Refinery hanya memurnikan dan memisahkan minyak (degumming, pemucatan, deodorisasi, fraksinasi). Molekul trigliseridanya tetap utuh, sehingga hasilnya tetap minyak sawit di Bab 15. Pabrik oleokimia memecah dan mengubah molekulnya menjadi asam lemak, alkohol lemak, ester, dan gliserin, yang umumnya masuk Bab 29, 34, atau 38."],
        ["Kenapa asam lemak hasil splitting tidak masuk Bab 15 lagi?", "Catatan 1 Bab 15 mengeluarkan asam lemak dari Bab 15, dan pos 38.23 menyebut asam lemak monokarboksilat industri secara tegas. Bila sudah sangat murni, Catatan Penjelasan 38.23 mengarahkannya ke Bab 29: asam oleat dengan kemurnian ≥ 85% dan asam lemak lain ≥ 90% (dihitung atas berat kering), misalnya asam stearat murni di 29.15."],
        ["Kenapa minyak inti sawit penting untuk oleokimia?", "Minyak inti kaya asam laurat (C12) dan miristat (C14). Rantai sepanjang ini paling cocok untuk surfaktan pembuat busa seperti SLS dan sabun yang mudah berbusa. Minyak sawit dari daging buah lebih banyak menghasilkan rantai C16–C18 untuk sabun batang, lilin, dan pelumas."],
        ["Apakah fat splitting sama dengan penyabunan?", "Keduanya memecah trigliserida dan melepas gliserol. Bedanya, fat splitting memakai air sehingga hasilnya asam lemak, sedangkan penyabunan memakai basa (soda kaustik) sehingga hasilnya langsung garam asam lemak, yaitu sabun."],
        ["Kenapa produk oleokimia sering disebut 'C12–C14' atau 'C16–C18'?", "Angka itu adalah jumlah atom karbon pada rantai. Pembeli memesan menurut rantai karena sifatnya berbeda: rantai pendek lebih cair dan lebih berbusa, rantai panjang lebih padat dan lebih lembut di kulit."]
      ]
    }
  };

  /* ===================================================== REFINERY */
  D.pabrik.ref = {
    stations: [
      { id: "rf-terima", name: "Penerimaan CPO & tangki",
        what: "CPO datang dari banyak PKS lewat truk tangki atau kapal. Tiap kiriman dicek ALB, kadar air dan kotoran, serta DOBI, karena DOBI rendah berarti CPO lebih sulit dipucatkan. CPO disimpan hangat (±50–55 °C) supaya tetap cair, tetapi tidak terlalu panas agar tidak cepat rusak.",
        cond: ["ALB CPO ±3–5%", "DOBI makin tinggi makin mudah dipucatkan"],
        inp: [["cpo", "CPO dari PKS"]] },
      { id: "rf-degum", name: "Degumming (pembuangan getah)",
        what: "CPO dipanaskan dan diberi sedikit asam fosfat. Getah (fosfolipid) dan logam diikat sehingga bisa ikut terbuang bersama tanah pemucat di tahap berikutnya.",
        cond: ["±90–110 °C", "Asam fosfat ±0,05–0,1% berat minyak"],
        why: ["Getah membuat minyak keruh, berbusa, dan gelap saat digoreng.", "Logam seperti besi dan tembaga mempercepat oksidasi (minyak cepat tengik)."],
        inp: [["h3po4", "Asam fosfat"]] },
      { id: "rf-bleach", name: "Pemucatan (bleaching)",
        what: "Minyak diaduk dengan bentonit dalam kondisi vakum. Permukaan bentonit yang luas dan berpori menyerap pigmen hasil oksidasi, sisa getah, logam, dan sabun. Setelah itu bentonit disaring dengan filter tekan.",
        cond: ["±95–110 °C, vakum", "Bentonit ±1–2% berat minyak", "±30–45 menit"],
        why: ["Pigmen hasil oksidasi tidak bisa dihilangkan oleh panas di tahap deodorisasi, jadi harus diserap di sini.", "Getah dan logam yang tersisa akan membuat minyak gelap ketika dipanaskan sampai 260 °C."],
        inp: [["bleaching-earth", "Bentonit (tanah pemucat)"]],
        out: [["sbe", "Tanah pemucat bekas, masih membawa ±20–40% minyak"]] },
      { id: "rf-deo", name: "Deodorisasi & deasidifikasi",
        what: "Minyak dipanaskan tinggi dalam vakum sambil dialiri uap air. ALB, zat penyebab bau, dan sisa senyawa mudah menguap terbawa uap lalu diembunkan kembali sebagai PFAD. Karoten rusak oleh panas, sehingga warna merah hilang. Inilah rafinasi fisik, cara yang umum untuk sawit.",
        cond: ["±240–265 °C", "Vakum ±2–5 mbar", "Uap air sebagai pembawa"],
        why: ["Sawit ber-ALB tinggi. Bila ALB dinetralkan dengan soda kaustik (rafinasi kimia), sebagian minyak netral ikut terbuang dalam soapstock. Menguapkan ALB jauh lebih hemat.", "Suhu tinggi juga dapat membentuk ester 3-MCPD dan glisidil ester. Karena itu banyak refinery mencuci CPO lebih dulu dan menurunkan suhu deodorisasi untuk memenuhi batas pasar ekspor."],
        out: [["rbdpo", "RBDPO: kuning pucat, hambar, ALB ≤ 0,1%"], ["pfad", "PFAD: ALB ±80–90%"]] },
      { id: "rf-kimia", name: "Rafinasi kimia (jalur alternatif)",
        what: "Sebagian refinery, terutama untuk bahan ber-ALB rendah atau untuk mutu tertentu, menetralkan ALB dengan soda kaustik sebelum pemucatan. ALB berubah menjadi sabun dan dipisahkan sebagai soapstock. Soapstock lalu diasamkan menjadi acid oil.",
        inp: [["naoh", "Soda kaustik"]],
        out: [["npo", "Minyak sawit ternetralisasi"], ["soapstock", "Soapstock"], ["acid-oil", "Acid oil (dari soapstock)"]] },
      { id: "rf-fraksi", name: "Fraksinasi kering",
        what: "RBDPO didinginkan perlahan berjam-jam di tangki kristalisasi. Trigliserida yang lebih jenuh membeku lebih dulu menjadi kristal, lalu dipisahkan dengan filter tekan membran. Bagian cair adalah olein, bagian padat stearin. Fraksinasi bisa diulang untuk hasil yang lebih spesifik.",
        cond: ["Didinginkan ke ±18–24 °C", "Olein ±70–80%, stearin ±20–30%", "Tanpa bahan kimia"],
        why: ["Pendinginan yang terlalu cepat menghasilkan kristal kecil yang sulit disaring, sehingga olein banyak terperangkap dalam stearin."],
        out: [["olein", "Olein (cair)"], ["stearin", "Stearin (padat)"], ["super-olein", "Super olein (fraksinasi ulang)"], ["pmf", "Fraksi tengah (PMF)"]] },
      { id: "rf-kemas", name: "Minyak goreng & pengemasan",
        what: "Olein diberi vitamin A, karena minyak goreng sawit yang beredar di Indonesia wajib memenuhi SNI 7709 yang mensyaratkan fortifikasi vitamin A. Setelah itu minyak dikemas dalam jeriken, botol, atau pouch, atau dikirim curah.",
        out: [["cooking-oil", "Minyak goreng sawit"]] },
      { id: "rf-samping", name: "Penanganan produk samping",
        what: "PFAD dijual ke pabrik oleokimia, biodiesel, atau pakan. Tanah pemucat bekas mudah terbakar sendiri, jadi disimpan dan dikelola sebagai limbah; minyaknya bisa diekstrak dengan pelarut, dan sisa tanahnya dimanfaatkan lagi.",
        out: [["sbe-oil", "Minyak dari tanah pemucat bekas"], ["de-oiled-be", "Tanah pemucat bebas minyak"]] }
    ],
    mass: [
      { t: "Rafinasi fisik, per 100 kg CPO (ALB 4%)",
        inp: [["cpo", "CPO", 100, "bahan"], ["bleaching-earth", "Bentonit", 1.2, "penolong"], ["h3po4", "Asam fosfat", 0.1, "penolong"]],
        out: [["rbdpo", "RBDPO", 93.5, "utama"], ["pfad", "PFAD", 4.5, "samping"], ["sbe", "Tanah pemucat bekas", 1.8, "residu"], [null, "Air, getah & kehilangan", 1.5, "antara"]],
        note: "Hasil RBDPO kira-kira 100 dikurangi (ALB × 1,1–1,3) dikurangi kotoran dan kehilangan. Makin tinggi ALB CPO, makin sedikit RBDPO dan makin banyak PFAD." },
      { t: "Fraksinasi kering satu tahap, per 100 kg RBDPO",
        inp: [["rbdpo", "RBDPO", 100, "bahan"]],
        out: [["olein", "Olein", 75, "utama"], ["stearin", "Stearin", 25, "samping"]],
        note: "Kisaran khas olein ±70–80%. Fraksinasi kedua dari olein menghasilkan super olein dan fraksi tengah (PMF) untuk lemak pengganti kakao." }
    ],
    mutu: [
      ["RBDPO: ALB", "≤ 0,1%", "Deodorisasi"],
      ["RBDPO: air & kotoran", "≤ 0,1%", "Penyaringan & pengeringan"],
      ["RBDPO: warna", "≤ 3 merah (Lovibond 5¼″)", "Pemucatan & panas deodorisasi"],
      ["RBDPO: titik leleh", "±33–39 °C", "Sifat bawaan sawit"],
      ["Olein: angka iodium / titik kabut", "≥ 56 / ≤ 10 °C", "Fraksinasi"],
      ["Stearin: angka iodium / titik leleh", "≤ 48 / ≥ 44 °C", "Fraksinasi"],
      ["Minyak goreng: vitamin A", "Wajib sesuai SNI 7709", "Fortifikasi sebelum dikemas"]
    ],
    mutuHead: ["Parameter", "Batas khas", "Dikendalikan di tahap"],
    mutuNote: "Batas khas mengacu pada spesifikasi dagang PORAM untuk RBDPO, olein, dan stearin, serta SNI 7709 untuk minyak goreng sawit.",
    hs: ["rbdpo", "olein", "stearin", "super-olein", "pmf", "cooking-oil", "pfad", "npo", "soapstock", "acid-oil", "sbe", "sbe-oil", "de-oiled-be"],
    faq: [
      ["Kenapa RBDPO, olein, dan stearin tetap masuk pos 15.11?", "Pemurnian dan fraksinasi hanya membuang pengotor dan memisahkan trigliserida menurut titik lelehnya. Molekulnya tidak diubah, jadi barangnya tetap minyak sawit dan fraksinya. Bedanya ada di subpos: 1511.10 untuk yang kasar, 1511.90 untuk yang sudah dimurnikan atau difraksinasi."],
      ["Kenapa PFAD tidak ikut masuk 15.11?", "PFAD sebagian besar berupa asam lemak bebas, bukan trigliserida. Catatan Bab 15 mengeluarkan asam lemak, dan pos 38.23 menyebut asam lemak monokarboksilat industri. Karena itu PFAD masuk 38.23."],
      ["Kenapa CPO merah tetapi minyak goreng kuning pucat?", "Warna merah berasal dari karoten. Pada deodorisasi bersuhu ±260 °C karoten terurai, sehingga warnanya hilang. Ada juga minyak sawit merah yang sengaja dimurnikan pada suhu lebih rendah agar karotennya tetap ada."],
      ["Kenapa minyak goreng sawit bisa keruh atau membeku di ruangan dingin?", "Olein masih mengandung sedikit trigliserida jenuh yang mengkristal saat dingin. Minyaknya tidak rusak; bila dihangatkan akan jernih lagi. Super olein lebih tahan dingin karena fraksi jenuhnya sudah dikurangi lagi."],
      ["Apa itu 3-MCPD dan kenapa dipersoalkan?", "Ester 3-MCPD dan glisidil ester terbentuk dari minyak yang dipanaskan sangat tinggi, terutama bila mengandung klorida dan digliserida. Uni Eropa dan negara lain menetapkan batasnya untuk minyak pangan, sehingga refinery yang mengekspor harus mengendalikan suhu dan mutu CPO-nya."]
    ]
  };

  /* ===================================================== KCP (pabrik minyak inti) */
  D.pabrik.kcp = {
    stations: [
      { id: "kc-terima", name: "Penerimaan & penyimpanan inti",
        what: "Inti sawit dari banyak PKS ditimbang, dicek kadar air, kotoran, dan banyaknya inti pecah, lalu disimpan di silo. Inti yang terlalu basah cepat berjamur dan ALB minyaknya naik.",
        cond: ["Kadar air inti ±7%", "Minyak dalam inti ±45–50%"],
        inp: [["pk", "Inti sawit dari PKS"]] },
      { id: "kc-bersih", name: "Pembersihan & pengecilan ukuran",
        what: "Batu, logam, dan cangkang yang terbawa disisihkan dengan ayakan dan magnet. Inti lalu dipecah atau digiling agar sel-sel minyaknya lebih mudah pecah saat dipres.",
        why: ["Logam dan batu merusak screw press.", "Cangkang yang ikut dipres menurunkan mutu bungkil dan mempercepat aus mesin."] },
      { id: "kc-kondisi", name: "Pengkondisian (pemanasan)",
        what: "Inti yang sudah halus dipanaskan dan diatur kadar airnya di tangki pemanas bertingkat. Minyak menjadi lebih encer dan protein menggumpal sehingga minyak lebih mudah keluar.",
        cond: ["±90–110 °C"] },
      { id: "kc-press", name: "Pengempaan (screw press)",
        what: "Inti dipres dengan screw press, biasanya dua tahap. Minyak keluar lewat celah-celah tabung, sedangkan ampasnya keluar sebagai bungkil (PKE) yang masih mengandung sedikit minyak.",
        cond: ["Sisa minyak di bungkil ±7–10%"],
        out: [["pke", "Bungkil inti sawit (PKE)"]] },
      { id: "kc-ekstrak", name: "Ekstraksi pelarut (sebagian pabrik)",
        what: "Bungkil hasil pres direndam dan dialiri heksana yang melarutkan sisa minyak. Heksana lalu diuapkan dan dipakai lagi, minyaknya tertinggal. Bungkil yang hampir bebas minyak ini disebut PKM.",
        cond: ["Sisa minyak di bungkil < ±2%", "Heksana dipulihkan dan dipakai ulang"],
        why: ["Pres saja masih meninggalkan ±7–10% minyak di bungkil. Ekstraksi mengambil hampir semuanya, sehingga hasil minyak naik ±5–7 kg per 100 kg inti."],
        out: [["pkm", "Bungkil hasil ekstraksi (PKM)"]] },
      { id: "kc-jernih", name: "Penjernihan minyak",
        what: "Minyak kasar dari pres masih membawa serpihan halus. Minyak diendapkan dan disaring dengan filter tekan; serpihan yang tertahan dikembalikan ke pres.",
        out: [["cpko", "Minyak inti sawit kasar (CPKO)"]] },
      { id: "kc-kirim", name: "Pengiriman",
        what: "CPKO dikirim ke refinery atau pabrik oleokimia. Bungkil dijual curah atau dipelet sebagai bahan pakan ternak, baik di dalam negeri maupun untuk ekspor.",
        out: [["cpko", "CPKO → refinery / oleokimia"], ["pke", "PKE → pakan ternak"]] }
    ],
    mass: [
      { t: "Pengempaan saja, per 100 kg inti",
        inp: [["pk", "Inti sawit", 100, "bahan"]],
        out: [["cpko", "CPKO", 44.5, "utama"], ["pke", "Bungkil (PKE)", 53, "samping"], [null, "Air menguap & kehilangan", 2.5, "antara"]],
        note: "Bungkil PKE masih membawa ±4 kg minyak (±8%). Jumlah minyak total ±48,5 kg, sesuai kadar minyak inti ±45–50%." },
      { t: "Pres + ekstraksi pelarut, per 100 kg inti",
        inp: [["pk", "Inti sawit", 100, "bahan"]],
        out: [["cpko", "CPKO", 47.5, "utama"], ["pkm", "Bungkil (PKM)", 50.5, "samping"], [null, "Air menguap & kehilangan", 2, "antara"]],
        note: "Heksana berputar di dalam pabrik dan hanya sangat sedikit yang hilang, sehingga tidak dihitung sebagai bahan masuk." }
    ],
    mutu: [
      ["CPKO: ALB", "≤ 5% (khas dagang)", "Mutu & umur inti"],
      ["CPKO: air & kotoran", "≤ 0,5%", "Penjernihan"],
      ["PKE: minyak", "±7–10% (PKM < 2%)", "Pres / ekstraksi"],
      ["PKE: protein kasar", "±14–18%", "Bawaan inti"],
      ["PKE: air", "≤ ±10–12%", "Penyimpanan"],
      ["PKE: aflatoksin", "Batas pakan berlaku", "Kadar air & penyimpanan inti"]
    ],
    mutuHead: ["Parameter", "Kisaran / batas khas", "Dipengaruhi oleh"],
    hs: ["pk", "cpko", "pke", "pkm"],
    faq: [
      ["Kenapa inti tidak dipres bersama daging buah di PKS?", "Minyaknya berbeda jenis. Minyak inti kaya asam laurat dan mirip minyak kelapa, sedangkan CPO kaya palmitat dan oleat. Keduanya dijual terpisah dengan harga dan kegunaan berbeda. Inti juga keras dan kering, sehingga butuh mesin yang lain."],
      ["Apa beda PKE dan PKM?", "PKE (expeller) adalah bungkil hasil pres dengan sisa minyak ±7–10%. PKM (meal) adalah bungkil hasil ekstraksi pelarut dengan sisa minyak di bawah ±2%. Keduanya pakan ternak dan sama-sama masuk subpos 2306.60."],
      ["Kenapa bungkil masuk Bab 23, bukan Bab 12 atau 15?", "Pos 23.06 secara tegas menyebut bungkil dan residu padat lain hasil ekstraksi lemak atau minyak nabati, dan subpos 2306.60 khusus untuk biji atau inti kelapa sawit. Bungkil bukan lagi biji (Bab 12) dan bukan minyak (Bab 15)."],
      ["Kenapa cangkang tidak ikut ke KCP?", "Cangkang sudah dipisahkan di stasiun inti PKS (ripple mill dan hidrosiklon) dan dibakar di boiler atau dijual sebagai bahan bakar biomassa."]
    ]
  };

  /* ===================================================== peta semua pabrik */
  D.pabrikPeta = [
    { n: "Pabrik kelapa sawit (PKS)", d: "TBS → CPO, inti, tandan kosong, serat, cangkang, limbah cair.", h: "#pks", ch: true },
    { n: "Pabrik minyak inti (KCP)", d: "Inti → minyak inti kasar (CPKO) dan bungkil (PKE).", h: "#pabrikkcp", ch: true },
    { n: "Refinery & fraksinasi", d: "CPO → RBDPO, olein, stearin, PFAD; minyak goreng.", h: "#pabrikref", ch: true },
    { n: "Pabrik biodiesel", d: "Minyak + metanol → biodiesel, gliserin kasar, fatty matter.", h: "#pabrikbio", ch: true },
    { n: "Pabrik oleokimia", d: "Minyak → asam lemak, alkohol lemak, metil ester, gliserin.", h: "#pabrikoleo", ch: true },
    { n: "Pabrik pangan & lemak khusus", d: "Margarin, shortening, lemak roti, pengganti lemak kakao, krimer.", h: "#klaster/pangan" },
    { n: "Pabrik sabun, surfaktan & kosmetik", d: "Sabun noodle dan batang, SLS, deterjen, pengemulsi.", h: "#klaster/turunan" },
    { n: "Kilang bahan bakar hijau (HVO/SAF)", d: "Minyak + hidrogen → green diesel, bioavtur; berbeda kimia dari biodiesel.", h: "#klaster/energi" },
    { n: "Unit biogas & pembangkit", d: "Limbah cair (POME) → biogas → listrik atau bio-CNG.", h: "#klaster/energi" },
    { n: "Pabrik biomassa", d: "Tandan kosong, cangkang, batang → pelet, arang, karbon aktif, papan, kompos.", h: "#klaster/biomassa" },
    { n: "Pabrik fitonutrien", d: "Karoten, vitamin E, skualen, fitosterol dari CPO dan PFAD.", h: "#klaster/fito" },
    { n: "Pabrik pakan ternak", d: "Memakai bungkil inti, PFAD, dan lemak bypass sebagai bahan pakan.", h: "#klaster/inti" }
  ];
})();
