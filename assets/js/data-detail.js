/*
 * DATA DETAIL PROSES: alasan & perubahan parameter
 * ------------------------------------------------------------
 * procDetail[proses] = {
 *   goal   : tujuan proses (satu kalimat)
 *   steps  : [[langkah, kenapa langkah ini perlu]]
 *   why    : [[pertanyaan "kenapa caranya begitu?", jawaban]]
 *   params : [[parameter, nilai MASUK, nilai KELUAR, kenapa berubah / dampaknya]]
 *   watch  : hal yang dijaga (risiko mutu, keamanan pangan, efisiensi)
 * }
 * Angka = kisaran khas dari literatur (AOCS Palm Oil 2012, PORAM/MPOB, SNI). Tiap pabrik berbeda.
 */
(function () {
  const D = window.FAME_DATA;
  D.procDetail = {
    /* ===================== HULU ===================== */
    pks: {
      goal: "Mengambil minyak dari daging buah secepat mungkin sebelum mutunya turun, sambil memisahkan inti, cangkang, serat, dan tandan kosong.",
      steps: [
        ["Penerimaan & penimbangan TBS; sortasi kematangan", "Buah mentah rendah minyak; buah terlalu matang/busuk dan buah yang lama menunggu sudah mulai terhidrolisis → ALB naik. Sortasi menentukan mutu CPO sejak awal."],
        ["Sterilisasi uap (rebusan)", "Mematikan enzim lipase (penyebab ALB naik), melepaskan buah dari tandan, melunakkan daging buah, menggumpalkan protein & getah, serta mengeringkan biji sehingga inti lepas dari cangkang."],
        ["Perontokan (thresher)", "Memisahkan buah dari tandan; tandan kosong keluar sebagai biomassa."],
        ["Pelumatan (digester) ±90–95 °C", "Mengoyak sel-sel daging buah agar minyak bebas keluar dan mengencer (lebih mudah dipres)."],
        ["Pengempaan ulir (screw press)", "Memeras cairan (minyak + air + padatan halus) dari ampas; ampas = serat + biji."],
        ["Klarifikasi: saringan getar, tangki pengendap, sentrifus", "Minyak lebih ringan dari air: diendapkan pada ±90 °C lalu dipisah. Lumpur (sludge) diproses ulang untuk mengambil sisa minyak; airnya menjadi POME."],
        ["Pengeringan vakum minyak", "Air mempercepat hidrolisis selama penyimpanan → kadar air diturunkan ke ≤ 0,2%."],
        ["Stasiun inti: pemisahan serat, pemecahan biji, pemisahan cangkang (hidrosiklon/clay bath), pengeringan inti", "Inti dikeringkan ke ±7% air agar tidak berjamur dan ALB minyak intinya tidak naik."]
      ],
      why: [
        ["Kenapa TBS harus diolah < 24 jam setelah panen?", "Begitu buah memar/lepas, enzim lipase di daging buah aktif memecah trigliserida menjadi asam lemak bebas. Makin lama menunggu, ALB CPO makin tinggi (bisa naik > 1% per hari pada buah rusak) dan DOBI turun."],
        ["Kenapa memakai uap, bukan direbus air atau dipanaskan kering?", "Uap jenuh bertekanan (±2,5–3 bar, ±140 °C) menembus tandan secara merata dan cepat; panasnya cukup untuk menonaktifkan lipase dan mengurai pektin pengikat buah tanpa melarutkan minyak ke air."],
        ["Kenapa minyak dipisah dengan pengendapan panas?", "Pada ±90 °C minyak encer dan beda massa jenis minyak (±0,89) dengan air (±1,0) cukup untuk memisah secara gravitasi, murah dan tidak merusak minyak."]
      ],
      params: [
        ["ALB (asam lemak bebas)", "Buah segar < 1%", "CPO ±2,5–5% (SNI maks. 5%)", "Naik karena lipase aktif sebelum sterilisasi & memar saat panen/angkut. ALB tinggi = rendemen rafinasi turun & PFAD naik."],
        ["Kadar air", "Daging buah ±25–35%", "CPO ≤ 0,2–0,25%", "Dibuang di klarifikasi & pengering vakum; air sisa mempercepat hidrolisis saat penyimpanan."],
        ["Kotoran (impurities)", "Tinggi (serat, pasir)", "≤ 0,02–0,05% (air+kotoran SNI ≤ 0,5%)", "Disaring & diendapkan."],
        ["Karoten (β- & α-karoten)", "Terkandung di daging buah", "CPO ±500–700 ppm", "Ikut larut dalam minyak: penyebab warna jingga-merah. Turun bila buah lewat matang atau minyak teroksidasi."],
        ["Vitamin E (tokoferol + tokotrienol)", "Terkandung di daging buah", "CPO ±600–1.000 ppm", "Antioksidan alami; ±70% berupa tokotrienol."],
        ["DOBI (indeks daya pemucatan)", "–", "CPO baik ≥ 2,5–3; buruk < 2", "Rasio karoten utuh terhadap produk oksidasi. Turun bila buah terlambat diolah, terlalu lama dipanaskan, atau teroksidasi → CPO sulit dipucatkan."],
        ["Fosfor (getah) & besi", "–", "P ±10–30 ppm; Fe ±3–10 ppm", "Getah dari membran sel; besi dari peralatan aus/karat. Keduanya mempercepat oksidasi & menyulitkan rafinasi."],
        ["Rendemen", "TBS 100%", "CPO ±20–23%, inti ±4–6%, tankos ±21–23%, cangkang ±5–7%, serat ±12–15%", "Ditentukan kematangan buah, varietas (tenera), dan kehilangan minyak di serat/lumpur/tankos."]
      ],
      watch: ["Kehilangan minyak (oil losses) di serat pres, lumpur, tankos, dan air kondensat.", "Klorida dari pupuk/air proses → prekursor 3-MCPD ester saat deodorisasi; pencucian CPO dapat menurunkannya.", "Kontaminasi solar/pelumas dari truk & mesin (MOSH/MOAH)."]
    },
    kernel: {
      goal: "Memeras minyak laurik dari inti sawit dan menghasilkan bungkil pakan.",
      steps: [
        ["Pembersihan inti (magnet, ayakan)", "Membuang logam, batu, dan cangkang yang merusak mesin pres dan menaikkan kotoran minyak."],
        ["Pengecilan ukuran & pemipihan", "Merobek dinding sel inti agar minyak mudah keluar."],
        ["Pengondisian/pemanasan ±100–110 °C", "Mengencerkan minyak, menggumpalkan protein, dan mengatur kadar air agar pengepresan efektif."],
        ["Pengempaan expeller (1–2 tahap)", "Tekanan mekanis tinggi memeras minyak; ampas keluar sebagai PKE (sisa minyak ±8–10%)."],
        ["Penyaringan minyak (filter press)", "Membuang partikel halus (foots) agar CPKO jernih."],
        ["(Opsional) ekstraksi pelarut heksana", "Menurunkan sisa minyak bungkil ke ±1–2% (PKM); heksana diuapkan & didaur ulang."]
      ],
      why: [
        ["Kenapa inti dikeringkan sebelum dipres?", "Inti basah mudah berjamur dan memicu lipase → ALB CPKO naik. Kadar air ±6–7% juga paling efektif untuk pengepresan."],
        ["Kenapa sebagian pabrik menambahkan ekstraksi pelarut?", "Pres mekanis tidak bisa mengambil semua minyak; pelarut mengambil sisa ±6–8% minyak sehingga rendemen naik, tetapi butuh investasi & keselamatan tinggi."]
      ],
      params: [
        ["Kadar minyak", "Inti ±46–50%", "PKE ±8–10% · PKM ±1–2%", "Minyak dipindahkan ke CPKO."],
        ["ALB CPKO", "–", "±2–5% (maks. 5%)", "Naik bila inti lembap/berjamur atau tersimpan lama."],
        ["Angka yodium", "–", "CPKO ±16–19", "Rendah karena didominasi asam lemak jenuh rantai sedang (laurat ±48%, miristat ±16%)."],
        ["Protein bungkil", "–", "PKE ±14–17%", "Protein tidak ikut ke minyak sehingga terkonsentrasi di bungkil."],
        ["Warna", "–", "CPKO kuning pucat", "Inti hampir tidak mengandung karoten, berbeda dengan CPO."]
      ],
      watch: ["Aflatoksin pada bungkil bila inti lembap.", "Kontaminasi cangkang (kotoran & serat tinggi di bungkil).", "Sisa heksana di PKM & keselamatan ledakan pada pabrik ekstraksi."]
    },
    pome: {
      goal: "Memulihkan sisa minyak dari limbah cair PKS dan mengolah limbahnya agar aman dibuang/dimanfaatkan, sekaligus menangkap biogas.",
      steps: [
        ["Fat pit / kolam pendingin", "Menurunkan suhu limbah (±80–90 °C) dan memberi waktu minyak mengapung."],
        ["Pengutipan minyak (deoiling)", "Minyak yang mengapung diambil (POME oil); dari kolam-kolam berikutnya diperoleh minyak yang makin rusak (HAPOR)."],
        ["Pengasaman & digester anaerob (kolam tertutup/tangki)", "Bakteri tanpa oksigen mengurai bahan organik menjadi metana + CO₂ (biogas)."],
        ["Kolam aerob / fakultatif", "Menurunkan BOD lebih lanjut sebelum dialirkan atau dipakai untuk aplikasi lahan."]
      ],
      why: [
        ["Kenapa ALB minyak POME sangat tinggi?", "Minyak tercampur air, mikroba, dan enzim selama berhari-hari di kolam yang hangat → hidrolisis berjalan terus. Makin lama di kolam, ALB makin tinggi (POME oil awal ±10–30%, HAPOR sering > 50%)."],
        ["Kenapa kolam anaerob ditutup?", "Metana adalah gas rumah kaca ±28× lebih kuat dari CO₂. Ditutup dan ditangkap, metana menjadi bahan bakar genset/boiler dan mengurangi emisi."]
      ],
      params: [
        ["Kadar minyak & lemak POME", "±0,4–1% (4.000–10.000 mg/L)", "Air buangan < 25 mg/L (baku mutu)", "Sebagian besar dikutip sebagai POME oil/HAPOR."],
        ["BOD / COD", "BOD ±25.000 mg/L · COD ±50.000 mg/L", "BOD baku mutu ±100 mg/L (badan air)", "Diurai bakteri menjadi biogas, CO₂, dan biomassa."],
        ["ALB minyak terkutip", "–", "±10–30% s.d. > 50%", "Hidrolisis oleh air & mikroba di kolam."],
        ["Biogas", "–", "±20–28 m³ per m³ POME; CH₄ ±55–65%", "Hasil penguraian anaerob."]
      ],
      watch: ["Emisi metana bila kolam terbuka.", "Pengotor tinggi (pasir, logam) pada POME oil → perlu pra-perlakuan sebelum dipakai biodiesel/HVO.", "Ketertelusuran (traceability) untuk sertifikasi limbah/residu (ISCC)."]
    },

    /* ===================== RAFINASI ===================== */
    degum: {
      goal: "Membuang getah (fosfatida), logam, sabun, dan sebagian pigmen/produk oksidasi agar minyak siap dideodorisasi.",
      steps: [
        ["Pemanasan CPO ±90–110 °C", "Menurunkan kekentalan & mempercepat reaksi asam."],
        ["Dosis asam fosfat (±0,05–0,1%) + pengadukan", "Mengubah fosfatida 'tak terhidrasi' (garam Ca/Mg) menjadi bentuk yang bisa diikat & diserap; mengkelat logam."],
        ["Dosis tanah pemucat (±0,8–2%) dalam vakum, ±30–45 menit", "Bentonit teraktivasi asam menyerap pigmen, logam, sisa getah, sabun, dan peroksida; vakum mencegah oksidasi dan membuang air."],
        ["Penyaringan (filter daun/niagara) + polishing filter", "Memisahkan tanah pemucat bekas (SBE) dari minyak; partikel halus tidak boleh lolos ke deodorizer."]
      ],
      why: [
        ["Kenapa memakai asam fosfat, bukan air saja?", "Pada CPO sebagian besar fosfatida berbentuk tidak larut air (non-hydratable). Asam fosfat 'mencabut' Ca/Mg sehingga fosfatida dan logam bisa diserap tanah pemucat."],
        ["Kenapa bleaching dilakukan dalam vakum?", "Pada ±100 °C minyak yang bersentuhan udara cepat teroksidasi; vakum menghilangkan oksigen dan uap air sehingga daya serap tanah pemucat tetap tinggi."],
        ["Apakah warna merah CPO hilang di tahap ini?", "Hanya sebagian. Karoten sawit terutama dihancurkan oleh PANAS di deodorizer (heat bleaching > 240 °C). Bleaching lebih penting untuk membuang zat yang menghalangi heat bleaching (produk oksidasi, logam)."]
      ],
      params: [
        ["Fosfor (P)", "±10–30 ppm", "< ±3–5 ppm", "Diikat asam & diserap tanah pemucat. P tinggi membuat minyak gelap & 'off-flavour' setelah deodorisasi."],
        ["Besi (Fe)", "±3–10 ppm", "< 0,2–0,5 ppm", "Dikelat asam & diserap. Besi adalah pro-oksidan kuat."],
        ["Bilangan peroksida (PV)", "±2–6 meq/kg", "≈ 0", "Peroksida terurai di permukaan tanah pemucat (berubah menjadi produk sekunder)."],
        ["Bilangan anisidin (AnV)", "rendah", "sedikit naik", "Produk oksidasi sekunder dari penguraian peroksida, dibuang kemudian di deodorizer."],
        ["Warna (Lovibond)", "CPO sangat merah", "Masih jingga-merah", "Sebagian pigmen terserap; sisanya dihancurkan panas di deodorizer."],
        ["Karoten", "±500–700 ppm", "berkurang sebagian", "Sebagian terserap/terdegradasi; mayoritas hilang di deodorisasi."],
        ["ALB", "±3–5%", "±3–5% (hampir tetap)", "Degumming & bleaching tidak membuang ALB, itu tugas deodorizer/netralisasi."],
        ["Sabun", "–", "≈ 0", "Diserap tanah pemucat (penting setelah netralisasi kimia)."]
      ],
      watch: ["Dosis asam berlebih → asam fosfat bebas ikut ke deodorizer & menggelapkan minyak.", "Tanah pemucat bekas (SBE) membawa ±20–40% minyak dan mudah terbakar sendiri.", "Klorida di tanah pemucat & air → prekursor 3-MCPD ester."]
    },
    deodor: {
      goal: "Membuang asam lemak bebas, bau, rasa, dan zat volatil, sekaligus menghancurkan karoten dengan panas, menghasilkan minyak hambar, pucat, dan stabil (RBD).",
      steps: [
        ["Deaerasi & pemanasan awal (penukar panas dengan minyak panas keluaran)", "Membuang udara terlarut (mencegah oksidasi) dan menghemat energi dengan memanfaatkan panas minyak yang keluar."],
        ["Pemanasan akhir ke ±240–265 °C (uap bertekanan tinggi/minyak termal)", "Pada suhu ini tekanan uap ALB & zat bau cukup tinggi untuk diuapkan, dan karoten terurai panas."],
        ["Stripping uap di kolom vakum (tray/packed) ±2–5 mbar, ±1–2% uap, ±60–90 menit", "Uap air menggelembung melalui minyak, 'menyeret' ALB & zat volatil keluar. Vakum menurunkan titik didih zat-zat itu dan melindungi minyak dari oksigen."],
        ["Pengembunan distilat (scrubber) → PFAD", "Uap ALB disemprot distilat dingin sehingga mengembun; ditampung sebagai PFAD (atau PKFAD)."],
        ["Pendinginan cepat ke < 60 °C, dosis asam sitrat, polishing filter", "Minyak panas sangat peka oksigen; asam sitrat mengikat sisa logam; filter membuang partikel."]
      ],
      why: [
        ["Kenapa harus vakum dalam?", "ALB C16–C18 mendidih di atas ±350 °C pada tekanan atmosfer, minyak akan rusak sebelum ALB menguap. Pada ±2–5 mbar titik didih turun drastis sehingga ALB menguap pada ±240–260 °C. Vakum juga mencegah oksidasi dan menghemat uap stripping."],
        ["Kenapa dialiri uap, bukan cukup dipanaskan?", "Uap adalah 'gas pembawa' inert: menurunkan tekanan parsial zat volatil (hukum Dalton) sehingga zat tersebut menguap jauh lebih cepat; gelembungnya juga mengaduk dan memperbarui permukaan minyak. Uap mudah diembunkan kembali dan tidak bereaksi dengan minyak."],
        ["Kenapa suhunya harus setinggi ±250 °C?", "Dua alasan: (1) laju penguapan ALB naik tajam dengan suhu; (2) karoten sawit baru terurai cepat di atas ±240 °C (heat bleaching): itu sebabnya minyak goreng menjadi kuning pucat."],
        ["Kenapa suhu tidak dinaikkan lebih tinggi lagi?", "Di atas ±250–260 °C terbentuk lemak trans (isomerisasi asam lemak tak jenuh), glisidil ester (GE) meningkat tajam, dan lebih banyak vitamin E ikut terbuang. Industri menyeimbangkan suhu, waktu, dan jumlah uap (mis. dual-temperature deodorizer)."],
        ["Kenapa rafinasi FISIK lebih umum untuk sawit?", "ALB CPO tinggi (3–5%). Jika dinetralkan dengan soda, banyak minyak netral ikut tersabunkan (kehilangan besar). Rafinasi fisik membuang ALB sebagai PFAD yang bernilai jual."]
      ],
      params: [
        ["ALB", "±3–5%", "RBDPO ≤ 0,1% (PORAM)", "Menguap & terbawa uap ke PFAD."],
        ["Karoten (β-karoten)", "±500–700 ppm (setelah bleaching sedikit lebih rendah)", "≈ 0 ppm", "Terurai panas (> 240 °C) menjadi senyawa tak berwarna; sebagian kecil terbawa ke distilat."],
        ["Warna (Lovibond 5¼\")", "Merah ±20R ke atas", "≤ 3R (RBDPO)", "Akibat penguraian karoten (heat bleaching)."],
        ["Vitamin E (tokol)", "±600–1.000 ppm", "±350–600 ppm (hilang ±30–50%)", "Sebagian menguap dan terkumpul di PFAD, itulah PFAD menjadi sumber vitamin E."],
        ["Bilangan peroksida (PV)", "±0–2 meq/kg", "≈ 0", "Peroksida terurai pada suhu tinggi; produk penguraiannya (aldehida, keton) ikut dibuang."],
        ["Bau & rasa (aldehida, keton)", "Ada", "Hambar (bland)", "Volatil: terbawa uap."],
        ["Lemak trans", "≈ 0%", "±0,2–1% (naik bila suhu/waktu berlebih)", "Isomerisasi termal asam oleat/linoleat."],
        ["3-MCPD ester & glisidil ester (GE)", "≈ 0", "Dapat terbentuk (GE naik tajam > ±230 °C)", "Dari digliserida/klorida pada suhu tinggi, diatur ketat untuk pangan bayi (UE)."],
        ["Stabilitas oksidasi", "–", "Naik", "Logam, peroksida, dan pro-oksidan terbuang."],
        ["Rendemen", "100%", "RBDPO ±94–95%; PFAD ±4–5%", "Kehilangan ≈ ALB + ±0,5% minyak netral terbawa (entrainment)."]
      ],
      watch: ["Kebocoran udara ke kolom vakum → oksidasi & warna balik (colour reversion).", "Suhu/waktu berlebih → lemak trans & GE.", "Entrainment minyak netral ke PFAD (kehilangan rendemen).", "Vakum yang buruk → ALB akhir tinggi."]
    },
    neutral: {
      goal: "Membuang ALB secara kimia (disabunkan soda): jalur rafinasi kimia.",
      steps: [
        ["Pra-perlakuan asam (asam fosfat/sitrat)", "Mengkondisikan getah agar ikut terbuang bersama sabun."],
        ["Pencampuran larutan NaOH (±12–20 °Bé, kelebihan ±10–20%) pada ±70–90 °C", "NaOH bereaksi cepat dengan ALB membentuk sabun yang larut di fasa air."],
        ["Sentrifus → minyak netral + soap stock", "Sabun (lebih berat) dipisah dari minyak."],
        ["Pencucian air panas & sentrifus kedua; pengeringan vakum", "Sisa sabun harus < ±50 ppm sebelum bleaching."],
        ["Asidulasi soap stock dengan H₂SO₄ → acid oil", "Sabun diubah kembali menjadi asam lemak agar bernilai jual."]
      ],
      why: [
        ["Kenapa jarang dipakai untuk sawit?", "Setiap 1% ALB yang dinetralkan membawa minyak netral ikut tersabunkan/terbawa (refining factor ±1,3–1,8). Dengan ALB CPO 3–5%, kehilangan minyak jauh lebih besar dibanding rafinasi fisik."],
        ["Lalu kapan rafinasi kimia dipilih?", "Untuk minyak dengan ALB rendah, minyak yang butuh deodorisasi suhu rendah (mengurangi GE/3-MCPD, mis. lemak bayi), atau bila CPO sulit di-refine secara fisik (P/Fe tinggi)."]
      ],
      params: [
        ["ALB", "±3–5%", "≤ 0,05–0,1%", "Disabunkan dan dibuang di soap stock."],
        ["Sabun dalam minyak", "–", "< 50 ppm setelah cuci", "Sisa sabun meracuni tanah pemucat & katalis."],
        ["Fosfor", "±10–30 ppm", "< ±10 ppm", "Ikut terbawa sabun."],
        ["Rendemen minyak", "100%", "lebih rendah (kehilangan ±1,3–1,8 × ALB)", "Sebagian minyak netral tersabunkan/terbawa."],
        ["Suhu deodorisasi berikutnya", "–", "Bisa lebih rendah (±220–240 °C)", "ALB sudah dibuang sehingga deodorizer hanya perlu membuang bau → GE & trans lebih rendah."]
      ],
      watch: ["Air limbah asam dari asidulasi.", "Kelebihan soda → saponifikasi trigliserida (kehilangan minyak)."]
    },
    sbeproc: {
      goal: "Memulihkan minyak yang terperangkap di tanah pemucat bekas dan membuat sisa padatnya aman dibuang/dimanfaatkan.",
      steps: [
        ["Ekstraksi pelarut (heksana) atau pemerasan dengan uap/air panas", "Minyak di pori tanah pemucat dilarutkan/didesak keluar."],
        ["Evaporasi & stripping pelarut", "Pelarut dipisahkan dan dipakai ulang; minyak tertinggal."],
        ["Pengeringan padatan (desolventizing)", "Tanah bebas minyak (DOBE) aman ditangani, tidak mudah terbakar sendiri."]
      ],
      why: [
        ["Kenapa minyak SBE bermutu rendah?", "Selama di tanah pemucat, minyak terpapar panas, udara, dan permukaan asam yang katalitik → teroksidasi & terhidrolisis (ALB tinggi, warna gelap)."],
        ["Kenapa SBE harus diolah?", "SBE berminyak dapat terbakar sendiri (oksidasi eksotermis), dikategorikan limbah B3 di banyak aturan, dan minyaknya bernilai sebagai bahan bakar/biodiesel/oleokimia."]
      ],
      params: [
        ["Kadar minyak padatan", "SBE ±20–40%", "DOBE < ±2–3%", "Dipindahkan ke minyak SBE."],
        ["ALB minyak", "–", "Sering > 10%", "Hidrolisis di permukaan tanah asam."],
        ["Warna & oksidasi", "–", "Gelap, PV/AnV tinggi", "Paparan panas & udara."]
      ],
      watch: ["Keselamatan pelarut (mudah terbakar).", "Klasifikasi limbah B3 & izin pemanfaatan."]
    },
    fraksi: {
      goal: "Memisahkan minyak menjadi bagian cair (olein) dan padat (stearin) secara fisik, berdasarkan perbedaan titik leleh trigliserida.",
      steps: [
        ["Pelelehan sempurna ±65–70 °C", "Menghapus 'memori kristal' (inti kristal sisa) agar kristalisasi baru seragam dan terkendali."],
        ["Pendinginan bertahap terprogram sambil diaduk pelan (beberapa jam) ke ±18–24 °C", "Trigliserida jenuh (PPP, PPS, POP) mengkristal lebih dulu. Pendinginan lambat menghasilkan kristal besar, kokoh, dan seragam yang mudah disaring."],
        ["Penahanan (ageing) pada suhu akhir", "Memberi waktu kristal tumbuh & mencapai keseimbangan."],
        ["Filter press membran (diperas ±6–30 bar)", "Memisahkan olein dari kristal; membran yang mengembang memeras olein yang terperangkap di kue stearin."],
        ["Pelelehan kue stearin & penampungan olein", "Stearin dilelehkan untuk disimpan/diangkut."]
      ],
      why: [
        ["Kenapa pendinginannya harus lambat?", "Pendinginan cepat menghasilkan banyak kristal kecil yang menyumbat filter dan memerangkap olein → stearin 'basah', rendemen olein turun, dan pemisahan tidak tajam."],
        ["Kenapa diperas dengan membran bertekanan?", "Kue stearin bisa mengandung ±50% olein terperangkap. Tekanan tinggi menurunkan olein terbawa sehingga stearin lebih keras dan rendemen olein naik."],
        ["Kenapa disebut fraksinasi KERING?", "Tanpa pelarut atau deterjen: hanya suhu dan waktu. Murah, tanpa limbah kimia, dan produknya tetap '100% minyak sawit' (tidak dimodifikasi kimia → tetap pos 15.11)."]
      ],
      params: [
        ["Angka yodium (IV)", "RBDPO ±50–55", "Olein ±56–59 · Stearin ±32–48", "Olein memperkaya asam lemak tak jenuh (oleat/linoleat); stearin memperkaya palmitat."],
        ["Titik leleh (slip)", "±33–39 °C", "Olein ≤ 24 °C · Stearin ≥ 44 °C (hingga ±56 °C)", "Trigliserida bertitik leleh tinggi berkumpul di stearin."],
        ["Titik keruh olein (cloud point)", "–", "±6–10 °C", "Ukuran ketahanan olein terhadap kekeruhan di suhu dingin."],
        ["Rendemen", "100%", "Olein ±70–80% · Stearin ±20–30%", "Ditentukan suhu akhir, waktu, dan efisiensi pemerasan."],
        ["ALB, warna, PV", "RBD", "Hampir sama", "Fraksinasi tidak memurnikan: hanya membagi trigliserida."],
        ["Karoten (bila dari CPO)", "±500–700 ppm", "Lebih tinggi di olein", "Karoten larut dalam fasa cair."]
      ],
      watch: ["Kristal tidak stabil (polimorf α) → filtrasi buruk.", "Kontaminasi silang antar mutu (olein vs stearin).", "Olein keruh di negara dingin bila stearin terbawa."]
    },
    fraksi2: {
      goal: "Memisahkan lebih tajam: olein super cair, fraksi tengah kaya POP (bahan CBE), dan stearin sangat keras.",
      steps: [
        ["Fraksinasi olein pada ±10–15 °C", "Mengkristalkan trigliserida 'tengah' (POP) yang masih tersisa di olein."],
        ["Filter press → super olein + PMF lunak", "Super olein lebih cair dan tahan dingin."],
        ["Fraksinasi PMF (kering atau pelarut aseton/heksana)", "Memisahkan PMF keras kaya POP (untuk CBE) dari bagian lunak."],
        ["Fraksinasi stearin pada suhu lebih tinggi", "Menghasilkan super hard stearin kaya tripalmitin (PPP)."]
      ],
      why: [
        ["Kenapa kadang memakai pelarut?", "Dalam pelarut (aseton) kekentalan turun dan kristal terbentuk lebih murni, sehingga PMF untuk CBE bisa mencapai kemurnian POP yang tinggi, sulit dicapai fraksinasi kering."],
        ["Kenapa POP penting?", "Lemak kakao didominasi trigliserida simetris POP, POS, SOS. PMF kaya POP bisa dicampur bebas dengan lemak kakao (CBE)."]
      ],
      params: [
        ["Angka yodium", "Olein ±56–59", "Super olein ±60–65 · PMF ±32–48 · Super hard stearin < ±20", "Pemisahan bertingkat menurut tingkat kejenuhan."],
        ["Titik keruh", "Olein ±6–10 °C", "Super olein ±2–5 °C", "Trigliserida bertitik leleh tinggi dibuang."],
        ["POP (trigliserida simetris)", "Olein ±25–30%", "PMF keras ±55–65%", "Terkonsentrasi di fraksi tengah."],
        ["Kurva leleh PMF (SFC)", "–", "Curam: padat di 20 °C, cair di ±35 °C", "Mirip lemak kakao: sifat 'meleleh di mulut'."]
      ],
      watch: ["Keselamatan & sisa pelarut pada fraksinasi pelarut.", "Biaya pendinginan tinggi pada suhu rendah."]
    },

    /* ===================== PANGAN ===================== */
    hidro: {
      goal: "Menjenuhkan sebagian/seluruh ikatan rangkap asam lemak sehingga lemak lebih keras, titik lelehnya naik, dan lebih tahan oksidasi.",
      steps: [
        ["Pengeringan minyak/asam lemak dalam vakum", "Air dan sabun meracuni katalis nikel."],
        ["Penambahan katalis nikel (±0,05–0,2% Ni) dan pemanasan ±150–220 °C", "Nikel adalah permukaan tempat H₂ dan ikatan rangkap bertemu."],
        ["Pengaliran H₂ (±1–5 bar) dengan pengadukan kuat sampai IV target", "Pengadukan memperbesar perpindahan H₂ dari gas ke minyak; reaksi dihentikan pada angka yodium sasaran."],
        ["Pendinginan & penyaringan katalis", "Nikel dipisah dan sebagian dipakai ulang."],
        ["Post-bleaching (tanah pemucat/asam sitrat) & deodorisasi", "Membuang sisa nikel terlarut (sabun nikel) dan bau khas hidrogenasi."]
      ],
      why: [
        ["Kenapa memakai nikel?", "Murah, aktif, dan mudah disaring. Logam mulia (Pd, Pt) lebih aktif tetapi sangat mahal."],
        ["Kenapa hidrogenasi parsial menghasilkan lemak trans, sedangkan hidrogenasi penuh tidak?", "Pada hidrogenasi parsial, ikatan rangkap yang 'setengah bereaksi' dapat lepas kembali dalam bentuk trans (lurus). Pada hidrogenasi penuh semua ikatan rangkap jenuh → tidak ada ikatan rangkap tersisa untuk menjadi trans."],
        ["Bagaimana selektivitas diatur?", "Suhu tinggi + tekanan H₂ rendah + katalis banyak terpakai = lebih selektif tetapi lebih banyak trans. Suhu rendah + tekanan tinggi = lebih sedikit trans. Karena itu industri kini memilih hidrogenasi penuh + interesterifikasi."]
      ],
      params: [
        ["Angka yodium", "RBDPO ±52 · PKO ±17", "Parsial ±35–45 · penuh < 2–5", "Ikatan rangkap diisi hidrogen."],
        ["Titik leleh", "RBDPO ±33–39 °C", "Parsial ±40–44 °C · penuh ±58–60 °C", "Asam stearat (C18:0) bertitik leleh lebih tinggi daripada oleat (C18:1)."],
        ["Lemak trans", "≈ 0%", "Parsial ±10–40% · penuh < ±2%", "Isomerisasi geometri di permukaan katalis."],
        ["Kandungan lemak padat (SFC) 20 °C", "RBDPO ±25%", "Penuh ±95–100%", "Makin jenuh makin padat."],
        ["Stabilitas oksidasi", "–", "Naik tajam", "Ikatan rangkap (titik serang oksigen) berkurang."],
        ["Karoten / vitamin E", "–", "Turun", "Ikatan rangkap karoten juga terhidrogenasi."],
        ["Sisa nikel", "–", "< 0,1–0,2 ppm setelah post-bleach", "Disaring & diserap."]
      ],
      watch: ["Batas lemak trans (WHO menargetkan penghapusan trans industri; banyak negara ≤ 2% dari total lemak).", "Keselamatan hidrogen (mudah meledak).", "Sisa nikel pada produk pangan."]
    },
    interest: {
      goal: "Menyusun ulang posisi asam lemak pada trigliserida untuk mengubah kurva leleh dan kristalisasi, tanpa mengubah komposisi asam lemak dan tanpa lemak trans.",
      steps: [
        ["Pencampuran bahan (mis. stearin keras + PKO/olein)", "Menentukan komposisi asam lemak akhir."],
        ["Pengeringan & pemurnian umpan (ALB < 0,1%, PV ≈ 0, air < 0,01%)", "Natrium metoksida rusak oleh air, ALB, dan peroksida; lipase juga lebih awet pada umpan bersih."],
        ["Reaksi: kimia (NaOMe ±0,1–0,3%, ±80–120 °C, 30–60 menit) atau enzim (lipase terimobilisasi, unggun tetap ±60–70 °C)", "Kimia: acak penuh. Enzim 1,3-spesifik: hanya posisi luar yang bertukar, posisi tengah (sn-2) dipertahankan (penting untuk OPO)."],
        ["Penghentian katalis (air/asam sitrat) & pencucian; atau keluar dari kolom enzim", "Katalis kimia dinonaktifkan dan sabun/metil ester sisa dibuang."],
        ["Bleaching & deodorisasi ulang", "Membuang sabun, metil ester, ALB, dan bau yang terbentuk."]
      ],
      why: [
        ["Kenapa tidak cukup mencampur lemak keras dan lemak cair?", "Campuran biasa cenderung berpasir (kristal β kasar) dan kurva lelehnya tidak mulus. Dengan menukar asam lemak antar molekul, terbentuk trigliserida 'campuran' baru yang membentuk kristal β' halus dan plastis."],
        ["Kenapa interesterifikasi enzim makin populer?", "Suhu rendah (lebih sedikit produk samping), tidak perlu pencucian, bisa spesifik posisi (OPO, CBE), dan dianggap lebih 'alami': tetapi enzimnya mahal."]
      ],
      params: [
        ["Komposisi asam lemak", "Campuran", "Tetap sama", "Asam lemak tidak berubah: hanya berpindah posisi."],
        ["Angka yodium", "Campuran", "Tetap sama", "Tidak ada ikatan rangkap yang dijenuhkan."],
        ["Komposisi trigliserida (mis. PPP, POP, LLL)", "Asal", "Teracak/terdistribusi ulang", "Inti dari proses."],
        ["Titik leleh & SFC", "Mis. campuran stearin:PKO 50:50 bertitik leleh tinggi", "Berubah (umumnya turun & lebih landai)", "Trigliserida bertitik leleh tinggi (PPP) berkurang."],
        ["Lemak trans", "≈ 0", "≈ 0", "Tidak ada hidrogenasi."],
        ["ALB & metil ester (kimia)", "≤ 0,1%", "Naik sedikit (±0,3–1%)", "Reaksi samping: dibuang di deodorisasi."]
      ],
      watch: ["Keracunan katalis oleh air/ALB/peroksida.", "Kehilangan minyak akibat pembentukan sabun & metil ester (kimia)."]
    },
    reester: {
      goal: "Merakit kembali gliserida dari asam lemak bebas + gliserol (kebalikan hidrolisis).",
      steps: [
        ["Pencampuran asam lemak (PFAD/C8–C10) dengan gliserol (rasio stoikiometri)", "Menentukan apakah produk utama trigliserida atau mono/digliserida."],
        ["Pemanasan ±180–240 °C dalam vakum (± katalis), atau lipase ±60–90 °C", "Reaksi esterifikasi berjalan; air hasil reaksi dibuang oleh vakum."],
        ["Netralisasi/deasidifikasi & deodorisasi", "Membuang ALB sisa, katalis, dan bau."]
      ],
      why: [
        ["Kenapa air harus terus dibuang?", "Esterifikasi adalah reaksi kesetimbangan: asam + alkohol ⇌ ester + air. Membuang air menggeser kesetimbangan ke arah ester (prinsip Le Chatelier)."],
        ["Untuk apa PFAD dibuat menjadi lemak lagi?", "Agar asam lemak yang murah bisa menjadi lemak pangan/MCT atau umpan biodiesel ber-ALB rendah."]
      ],
      params: [
        ["ALB / angka asam", "PFAD ±80–90% ALB", "±0,5–3% sebelum deodorisasi", "ALB dikonversi menjadi ester gliserol."],
        ["Komposisi gliserida", "–", "TAG dominan (atau MAG/DAG bila gliserol berlebih)", "Diatur rasio gliserol."],
        ["Air", "–", "Dibuang", "Produk samping reaksi."]
      ],
      watch: ["Pembentukan 3-MCPD/GE bila suhu tinggi & ada klorida.", "Warna gelap pada suhu tinggi."]
    },
    blend: {
      goal: "Meracik lemak-lemak sawit menjadi produk pangan jadi dengan tekstur, kurva leleh, dan stabilitas yang diinginkan.",
      steps: [
        ["Penimbangan & pencampuran fraksi/lemak termodifikasi", "Mengatur kurva lemak padat (SFC) sesuai pemakaian (roti, goreng, coating)."],
        ["Penambahan emulsifier, antioksidan, vitamin A, perisa; pembuatan fasa air (margarin)", "Emulsifier menstabilkan emulsi air-dalam-minyak; vitamin A wajib pada minyak goreng (SNI) dan margarin."],
        ["Pendinginan cepat dalam penukar panas berpengaduk (votator, A-unit)", "Menghasilkan banyak kristal kecil β' yang membuat tekstur halus dan plastis."],
        ["Pengulian (pin-worker, B-unit) & pengemasan", "Memecah jaringan kristal agar lunak dan mudah dioles/dilipat."],
        ["Tempering ±1–3 hari pada ±20–28 °C", "Kristal menstabil sehingga tekstur tidak berubah selama distribusi."],
        ["(Krimer/susu berlemak nabati) homogenisasi & pengeringan semprot", "Lemak dibungkus protein/karbohidrat menjadi bubuk."]
      ],
      why: [
        ["Kenapa harus didinginkan cepat sambil diaduk?", "Kristal lemak punya beberapa bentuk (α → β' → β). Bentuk β' kecil dan halus = tekstur lembut. Pendinginan lambat tanpa diaduk menghasilkan kristal β besar → margarin berpasir & berminyak."],
        ["Kenapa sawit cocok untuk margarin & shortening?", "Sawit secara alami cenderung membentuk dan mempertahankan kristal β', dan punya lemak padat cukup tanpa perlu dihidrogenasi."],
        ["Kenapa shortening sering diberi nitrogen?", "Gelembung N₂ (±10–20% volume) membuat shortening putih, lembut, dan membantu aerasi adonan."]
      ],
      params: [
        ["Kandungan lemak padat (SFC) 10/20/30/35 °C", "Bergantung bahan", "Disesuaikan resep (mis. margarin meja: ±30/15/5/<2%)", "Menentukan mudah dioles di kulkas, tidak meleleh di suhu ruang, dan habis meleleh di mulut."],
        ["Bentuk kristal", "–", "β' (diinginkan)", "Diatur oleh pendinginan cepat & tempering."],
        ["Kadar lemak / air", "–", "Margarin lemak ≥ 80%, air ≤ 16% (Codex)", "Definisi produk."],
        ["Vitamin A", "–", "Minyak goreng sawit ≥ 45 IU/g (SNI 7709:2019)", "Fortifikasi wajib."],
        ["Mutu minyak goreng", "–", "ALB ≤ 0,3%, peroksida ≤ 10 meq/kg (SNI 7709:2019)", "Batas mutu nasional."]
      ],
      watch: ["Kristal berubah ke β selama penyimpanan (berpasir/blooming).", "Kontaminasi mikroba pada fasa air margarin.", "Lemak trans bila memakai lemak terhidrogenasi parsial."]
    },
    glycerolysis: {
      goal: "Membuat mono- dan digliserida (emulsifier) dari lemak/asam lemak + gliserol.",
      steps: [
        ["Pencampuran lemak (atau asam lemak) dengan gliserol berlebih + katalis basa", "Gliserol berlebih mendorong terbentuknya monogliserida."],
        ["Reaksi ±220–250 °C di bawah nitrogen", "Gliserol dan lemak sulit bercampur; suhu tinggi meningkatkan kelarutan & laju reaksi. Nitrogen mencegah oksidasi."],
        ["Netralisasi katalis & pendinginan cepat", "Mencegah reaksi balik (MAG kembali menjadi DAG/TAG)."],
        ["Pemisahan gliserol berlebih", "Gliserol didaur ulang."],
        ["(Opsional) distilasi molekuler jalur pendek", "Memekatkan MAG menjadi ≥ 90% (GMS terdistilasi) pada vakum sangat dalam dan waktu tinggal singkat."]
      ],
      why: [
        ["Kenapa monogliserida bisa mengemulsi?", "Satu ekor asam lemak (suka minyak) + dua gugus –OH bebas (suka air): molekulnya berdiri di batas minyak-air."],
        ["Kenapa perlu distilasi molekuler?", "Hasil reaksi hanya ±40–60% MAG (kesetimbangan). Distilasi molekuler memisahkan MAG tanpa memanaskan lama sehingga tidak terurai."]
      ],
      params: [
        ["Kadar monogliserida", "Lemak 0%", "±40–60% (kimia) · ≥ 90% (terdistilasi)", "Hasil kesetimbangan; dipekatkan dengan distilasi."],
        ["Gliserol bebas", "–", "< 1–7%", "Gliserol berlebih dibuang."],
        ["Angka yodium", "–", "Mengikuti lemak (GMS dari lemak terhidrogenasi ≤ 3)", "Ikatan rangkap tidak berubah."]
      ],
      watch: ["Warna & bau pada suhu tinggi.", "Mutu pangan (logam berat, 3-MCPD) untuk emulsifier pangan."]
    },

    /* ===================== OLEOKIMIA ===================== */
    split: {
      goal: "Memecah trigliserida menjadi asam lemak dan gliserol dengan air bertekanan tinggi, pintu masuk industri oleokimia.",
      steps: [
        ["Deaerasi minyak & air proses", "Oksigen pada ±250 °C akan menggelapkan dan mengoksidasi asam lemak."],
        ["Kolom splitting berlawanan arah (Colgate-Emery): minyak naik dari bawah, air turun dari atas", "Air terus segar bertemu minyak sehingga gliserol terlarut terus terbawa ke bawah, reaksi bergeser ke arah produk."],
        ["Waktu tinggal ±2–3 jam pada ±250–260 °C, ±50–60 bar", "Suhu tinggi melarutkan air ke dalam minyak (±20–25%) sehingga hidrolisis berlangsung tanpa katalis; tekanan tinggi menjaga air tetap cair."],
        ["Asam lemak kasar keluar di atas → flash & pengeringan", "Air terlarut dibuang."],
        ["Sweet water keluar di bawah → ke pemurnian gliserin", "Berisi ±10–20% gliserol."]
      ],
      why: [
        ["Kenapa tekanan harus ±50–60 bar?", "Agar air tetap cair pada ±255 °C (tekanan uap air pada suhu itu ±43 bar). Air cair panas melarut ke minyak dan menghidrolisis ikatan ester."],
        ["Kenapa tidak memakai katalis?", "Pada suhu & tekanan ini reaksinya sudah cepat; tanpa katalis berarti produk lebih bersih (tidak ada sabun/garam) dan gliserin lebih mudah dimurnikan."]
      ],
      params: [
        ["Derajat splitting (SR = angka asam ÷ angka penyabunan)", "Minyak ±0–5%", "±98–99%", "Ikatan ester terhidrolisis."],
        ["Angka asam", "RBDPO ±0,2 mg KOH/g", "±200–205 mg KOH/g", "Gugus –COOH bebas terbentuk."],
        ["Gliserol", "Terikat ±10% berat minyak", "Pindah ke sweet water (±10–20%)", "Larut dalam fasa air."],
        ["Warna", "RBD pucat", "Lebih gelap", "Reaksi samping pada suhu tinggi, dibuang di distilasi."]
      ],
      watch: ["Kebocoran udara → warna gelap.", "Korosi pada suhu & tekanan tinggi (perlu baja tahan karat khusus).", "Break test negatif (umpan bebas getah) agar tidak terbentuk emulsi."]
    },
    fadist: {
      goal: "Memurnikan asam lemak kasar (membuang warna, bau, dan zat berat) dan memisahkannya menurut panjang rantai karbon.",
      steps: [
        ["Pengeringan & deaerasi asam lemak kasar", "Air & udara menyebabkan buih, korosi, dan warna gelap."],
        ["Distilasi vakum (straight distillation) ±200–250 °C, ±2–10 mbar", "Asam lemak menguap meninggalkan zat berat (polimer, gliserida, pigmen)."],
        ["Bagian bawah kolom → BFAD; residu terakhir → pitch", "Fraksi berat yang tidak menguap dikumpulkan; sebagian asam lemaknya dapat dipulihkan."],
        ["Fraksinasi di kolom bertingkat berisi packing", "Asam lemak dipisah menurut titik didihnya: C8–C10 (paling ringan) → C12 → C14 → C16 → C18."],
        ["Hidrogenasi (opsional) & kristalisasi/hidrofilisasi", "Untuk asam stearat dijenuhkan; asam oleat dipisah dari fraksi C18 padat."]
      ],
      why: [
        ["Kenapa vakum, bukan tekanan biasa?", "Asam lemak C16–C18 mendidih di atas ±350 °C pada tekanan atmosfer dan akan terurai. Vakum menurunkan titik didih ke ±200–250 °C."],
        ["Kenapa asam lemak bisa dipisah menurut rantai?", "Setiap tambahan 2 karbon menaikkan titik didih ±15–20 °C. Kolom berpacking memberi banyak 'tahap' penguapan-pengembunan sehingga perbedaan kecil itu cukup untuk memisahkan."]
      ],
      params: [
        ["Warna (Lovibond/Gardner)", "Asam lemak split gelap", "Distilat putih/kuning pucat", "Pigmen & polimer tertinggal di bottoms."],
        ["Kemurnian rantai (mis. C16)", "Campuran ±44% C16", "Asam palmitat ±90–98%", "Pemisahan berdasarkan titik didih."],
        ["Angka asam", "±195–205", "Sesuai rantai (C12 ±278–282; C16 ±217–220; C18 ±196–198)", "Rantai lebih pendek → angka asam lebih tinggi."],
        ["Titer (titik beku)", "–", "Asam stearat komersial ±54–56 °C", "Indikator komposisi rantai."],
        ["Bottoms (BFAD + pitch)", "–", "Beberapa % dari umpan", "Gliserida, polimer, bahan tak tersabunkan yang tidak menguap."]
      ],
      watch: ["Degradasi termal bila vakum buruk.", "Bau & warna produk (stabilitas panas).", "Pemanfaatan bottoms/pitch."]
    },
    gly: {
      goal: "Memurnikan gliserin dari sweet water/fasa gliserin biodiesel menjadi gliserin kasar lalu gliserin murni (mutu farmasi).",
      steps: [
        ["Asidulasi fasa gliserin biodiesel (HCl/H₂SO₄)", "Sabun diubah menjadi asam lemak (fatty matter) yang mengapung dan dipisah; katalis basa dinetralkan menjadi garam."],
        ["Pemisahan metanol (stripping)", "Metanol dipakai ulang dan berbahaya di produk."],
        ["Evaporasi → gliserin kasar ±80–88%", "Air diuapkan."],
        ["Distilasi vakum ±160–180 °C, ±5–10 mbar", "Gliserin menguap; garam, MONG, dan polimer tertinggal sebagai glycerin pitch."],
        ["Pemucatan karbon aktif / penukar ion, deodorisasi", "Membuang warna & bau sisa → gliserin murni ≥ 99,5%."]
      ],
      why: [
        ["Kenapa gliserin didistilasi di bawah vakum?", "Gliserin mendidih ±290 °C pada tekanan atmosfer dan mulai terurai (membentuk akrolein yang beracun). Vakum menurunkan titik didihnya."],
        ["Kenapa fasa gliserin biodiesel perlu diasamkan dulu?", "Fasa gliserin membawa sabun & katalis. Tanpa diasamkan, sabun membuat buih dan menyumbat evaporator."]
      ],
      params: [
        ["Kadar gliserol", "Sweet water ±10–20% · fasa gliserin ±50–60%", "Kasar ±80–88% → murni ≥ 99,5%", "Air, garam, MONG dibuang."],
        ["Abu (garam)", "Kasar ±4–7%", "Murni < 0,01%", "Garam tertinggal di pitch."],
        ["MONG (bahan organik non-gliserol)", "Kasar ±1–2%", "Murni < 0,1%", "Asam lemak/ester tertinggal di pitch."],
        ["Metanol", "Fasa gliserin ±10–20%", "Kasar ≤ 0,5% → murni tidak terdeteksi", "Distripping & didaur ulang."],
        ["Warna (APHA)", "Gelap", "≤ 10", "Karbon aktif."]
      ],
      watch: ["Kontaminasi dietilena glikol (DEG): batas ketat farmakope.", "Pembentukan akrolein pada pemanasan berlebih."]
    },
    me: {
      goal: "Mengubah minyak (dan ALB) menjadi metil ester: bahan bakar biodiesel atau bahan oleokimia, dengan gliserol sebagai produk samping.",
      steps: [
        ["Pra-esterifikasi ALB (bila ALB > ±0,5–1%) dengan metanol + H₂SO₄", "ALB akan bereaksi dengan katalis basa menjadi sabun, harus diubah dulu menjadi ester."],
        ["Transesterifikasi 2 tahap dengan metanol berlebih + NaOMe (±0,5–1%), ±60–65 °C", "Metanol berlebih (±6:1 mol, kira-kira 2× kebutuhan) mendorong kesetimbangan ke arah ester; dua tahap dengan pemisahan gliserol di antaranya membuat konversi > 98%."],
        ["Pemisahan fasa gliserin (dekantasi/sentrifus)", "Gliserol tidak larut dalam metil ester dan lebih berat."],
        ["Pemulihan metanol, pencucian air/asam, pengeringan vakum", "Membuang sabun, katalis, gliserol bebas, dan air sisa."],
        ["(Opsional) distilasi vakum → distilled FAME; light end & heavy end", "Membuang monogliserida jenuh, sterol glukosida, dan pengotor berat (mutu tinggi/ekspor)."]
      ],
      why: [
        ["Kenapa minyak tidak langsung dipakai di mesin diesel?", "Kekentalan minyak ±40 mm²/s (10× solar) → pengabutan buruk, kerak di injektor. Metil ester kekentalannya ±4–5 mm²/s, mirip solar."],
        ["Kenapa umpan harus kering & ber-ALB rendah?", "Air menghidrolisis ester menjadi ALB; ALB + NaOMe → sabun yang menghabiskan katalis, membentuk emulsi, dan menyulitkan pemisahan gliserol."],
        ["Kenapa suhunya hanya ±60–65 °C?", "Dekat titik didih metanol (±65 °C) pada tekanan atmosfer, reaksi cukup cepat tanpa perlu bejana bertekanan."]
      ],
      params: [
        ["Kekentalan kinematik (40 °C)", "Minyak ±35–45 mm²/s", "FAME 2,3–6,0 mm²/s (SNI 7182)", "Molekul trigliserida besar dipecah menjadi tiga molekul ester kecil."],
        ["Kadar ester", "–", "≥ 96,5% (SNI)", "Konversi transesterifikasi."],
        ["Monogliserida", "–", "≤ ±0,55% (spesifikasi B30 ke atas)", "Sisa reaksi tidak sempurna: monogliserida jenuh mengendap di suhu dingin dan menyumbat filter."],
        ["Gliserol bebas / total", "Terikat ±10%", "≤ 0,02% / ≤ 0,24% (SNI)", "Dipisah & dicuci."],
        ["Angka asam", "–", "≤ 0,4–0,5 mg KOH/g", "ALB diesterifikasi & dinetralkan."],
        ["Kadar air", "–", "≤ ±350 ppm (spesifikasi B30+)", "Dikeringkan vakum; air memicu pertumbuhan mikroba & korosi."],
        ["Stabilitas oksidasi (Rancimat)", "–", "Batas minimum dalam jam/menit (cek SNI/Kepdirjen EBTKE terbaru)", "Antioksidan alami sebagian hilang; aditif antioksidan sering ditambahkan."],
        ["Titik nyala", "Minyak > 250 °C", "≥ 100–130 °C", "Sisa metanol menurunkan titik nyala, harus dibuang."],
        ["Titik kabut (CP)", "–", "Sawit ±13–16 °C", "Ester jenuh (metil palmitat) mudah mengkristal; masalah di iklim dingin."]
      ],
      watch: ["Sisa metanol (keselamatan & titik nyala).", "Monogliserida jenuh & sterol glukosida → endapan filter pada campuran B40/B50.", "Kandungan air → pertumbuhan mikroba di tangki."]
    },
    foh: {
      goal: "Mengubah gugus ester/asam menjadi gugus alkohol (–CH₂OH) → alkohol lemak, bahan utama surfaktan.",
      steps: [
        ["Pemurnian & fraksinasi metil ester (C12–14, C16–18)", "Umpan harus bebas sulfur/klorida/sabun yang meracuni katalis tembaga."],
        ["Hidrogenasi fixed-bed/slurry ±200–250 °C, ±200–300 bar H₂, katalis Cu-kromit/Cu-Zn", "Ikatan C=O pada ester sulit direduksi, butuh tekanan sangat tinggi."],
        ["Pemisahan metanol & H₂ (didaur ulang)", "Metanol kembali ke unit metil ester."],
        ["Distilasi fraksinasi → potongan C12–14, C16–18, alkohol murni; residu ringan/berat", "Memisahkan alkohol menurut panjang rantai."]
      ],
      why: [
        ["Kenapa tekanannya sampai ratusan bar?", "Hidrogenasi gugus ester (bukan ikatan C=C) membutuhkan banyak hidrogen terlarut; tekanan tinggi menaikkan kelarutan H₂ dan menggeser kesetimbangan."],
        ["Kenapa memakai metil ester, bukan langsung asam lemak?", "Asam lemak bersifat korosif dan meracuni/melarutkan katalis tembaga; metil ester lebih 'ramah' terhadap katalis."]
      ],
      params: [
        ["Angka penyabunan", "Metil ester ±200–250", "< 1–2", "Gugus ester habis tereduksi."],
        ["Angka hidroksil", "≈ 0", "C12–14 ±285–295 · C16–18 ±210–220 mg KOH/g", "Gugus –OH terbentuk."],
        ["Angka yodium", "Sesuai umpan", "< 0,5–1 (jenuh)", "Ikatan rangkap ikut terhidrogenasi (kecuali katalis selektif untuk oleil alkohol)."],
        ["Kemurnian rantai", "Campuran", "Potongan murni ≥ 98%", "Distilasi fraksinasi."]
      ],
      watch: ["Keselamatan hidrogen bertekanan sangat tinggi.", "Hidrokarbon & ester lilin sebagai hasil samping (mengurangi rendemen)."]
    },
    glyderiv: {
      goal: "Mengubah gliserin (yang pasokannya melimpah dari biodiesel) menjadi bahan kimia bernilai lebih tinggi.",
      steps: [
        ["Pemurnian umpan gliserin", "Garam dan MONG meracuni katalis."],
        ["Hidrogenolisis (H₂ + Cu) → propilena glikol", "Satu gugus –OH dilepas sebagai air."],
        ["Hidroklorinasi (HCl gas + katalis asam karboksilat) → diklorohidrin", "Dua gugus –OH diganti klor."],
        ["Penutupan cincin dengan NaOH → epiklorohidrin", "Membentuk cincin epoksida beranggota tiga; garam NaCl sebagai hasil samping."],
        ["Asetilasi dengan asam asetat/anhidrida → triasetin; distilasi", "Ketiga –OH diesterkan dengan asetat."]
      ],
      why: [
        ["Kenapa jalur gliserin menarik?", "Rute fosil epiklorohidrin (dari propilena) menghasilkan banyak limbah terklorinasi; rute gliserin lebih sederhana, memakai bahan terbarukan, dan menyerap surplus gliserin biodiesel."]
      ],
      params: [
        ["Kemurnian produk", "Gliserin ≥ 99,5%", "PG/ECH/triasetin ≥ 99,5%", "Distilasi pemurnian."],
        ["Jumlah gugus –OH", "3 (gliserol)", "PG 2 · ECH 1 (+ cincin epoksida) · triasetin 0", "Gugus –OH direaksikan."]
      ],
      watch: ["Keselamatan HCl & epiklorohidrin (beracun).", "Limbah garam dari penutupan cincin."]
    },

    /* ===================== OLEOKIMIA TURUNAN ===================== */
    sabun: {
      goal: "Membuat sabun dari lemak (saponifikasi) atau asam lemak (netralisasi), lalu membentuknya menjadi noodle dan sabun batang.",
      steps: [
        ["Rute asam lemak: netralisasi asam lemak dengan NaOH (kontinu)", "Cepat, tidak ada gliserin yang harus dipisah, mutu konsisten."],
        ["Rute lemak: saponifikasi (kettle/kontinu), lalu pencucian garam untuk memisah gliserin (spent lye)", "Gliserin dipulihkan dari lindi bekas."],
        ["Pengeringan vakum (semprot) → noodle, TFM ±78–80%, air ±12–14%", "Sabun basah (±30% air) dikeringkan agar keras dan bisa digiling."],
        ["Pencampuran parfum, pewarna, aditif; penggilingan (roll mill)", "Menghomogenkan dan menghaluskan struktur kristal sabun."],
        ["Plodding (ekstrusi vakum), pemotongan, pencetakan (stamping)", "Membentuk batang padat bebas gelembung."]
      ],
      why: [
        ["Kenapa campuran stearin/PFAD dengan PKO (±80:20)?", "Asam lemak C16–C18 (stearin) memberi kekerasan & tahan aus; asam laurat (PKO) memberi busa cepat dan kelarutan. Kombinasi menyerupai resep klasik tallow:kelapa."]
      ],
      params: [
        ["TFM (total fatty matter)", "–", "Noodle ±76–80% (sabun mandi grade 1)", "Mencerminkan kandungan sabun aktif."],
        ["Kadar air", "Sabun basah ±30%", "±12–14% (noodle)", "Pengeringan vakum."],
        ["Alkali bebas", "–", "≤ ±0,05% (sebagai NaOH)", "Kelebihan soda mengiritasi kulit."],
        ["Angka yodium bahan", "–", "Rendah (≤ ±50)", "Ikatan rangkap tinggi → sabun lunak & mudah tengik."]
      ],
      watch: ["Ketengikan (DOS: dark orange spots) bila IV tinggi atau ada logam.", "Alkali bebas berlebih."]
    },
    surfak: {
      goal: "Memasang gugus 'kepala' yang suka air pada 'ekor' asam lemak/alkohol lemak → surfaktan untuk deterjen & perawatan diri.",
      steps: [
        ["Sulfonasi/sulfasi dengan gas SO₃ encer (±3–7% dalam udara kering) di reaktor film jatuh", "SO₃ sangat reaktif; dilapis tipis & diencerkan agar panas reaksi cepat terbuang dan produk tidak hangus."],
        ["Pematangan (digestion) & re-esterifikasi metanol (MES)", "Menyempurnakan reaksi dan menekan pembentukan di-garam."],
        ["Pemucatan H₂O₂ & netralisasi NaOH", "Sulfonasi menghasilkan warna gelap; netralisasi membentuk garam natrium (surfaktan aktif)."],
        ["Etoksilasi alkohol lemak dengan etilena oksida (KOH, ±150–180 °C, beberapa bar)", "Menambah rantai –(CH₂CH₂O)ₙ– yang suka air → surfaktan non-ionik; jumlah EO menentukan HLB."],
        ["Sulfasi etoksilat → SLES; glikosidasi alkohol lemak + glukosa → APG", "Variasi kepala hidrofilik untuk sifat busa/kelembutan berbeda."]
      ],
      why: [
        ["Kenapa SO₃ dipakai dalam bentuk gas encer?", "Reaksinya sangat eksotermis. SO₃ pekat akan membakar bahan organik (warna gelap, produk samping); diencerkan dengan udara kering dan direaksikan di lapisan tipis yang didinginkan."],
        ["Kenapa jumlah etilena oksida penting?", "Makin banyak EO, makin suka air (HLB naik): EO rendah → pengemulsi minyak; EO tinggi → deterjen/pelarut."]
      ],
      params: [
        ["Bahan aktif (active matter)", "–", "MES ±70–85% · SLS/SLES pasta ±70%", "Konversi ke surfaktan."],
        ["Bahan tak tersulfonasi", "–", "Rendah (< ±3–5%)", "Ukuran kesempurnaan reaksi."],
        ["Di-garam (MES)", "–", "Ditekan serendah mungkin", "Produk samping yang mengurangi daya cuci."],
        ["Warna (Klett)", "Gelap setelah sulfonasi", "Pucat setelah pemucatan", "H₂O₂ memucatkan."],
        ["1,4-dioksan (SLES)", "–", "Dijaga sangat rendah (ppm)", "Hasil samping etoksilasi/sulfasi; dibuang dengan stripping vakum."],
        ["HLB / titik kabut (etoksilat)", "–", "Diatur jumlah EO", "Menentukan fungsi produk."]
      ],
      watch: ["Keselamatan SO₃ & etilena oksida (beracun, mudah meledak).", "1,4-dioksan pada produk beretoksilasi."]
    },
    glycerolysisX: null,
    ester: {
      goal: "Membuat ester khusus (kosmetik, pelumas, emulsifier, resin) dengan memasangkan asam lemak dengan alkohol tertentu.",
      steps: [
        ["Esterifikasi asam lemak + alkohol (isopropanol, glikol, TMP, sorbitol, gliserin) dengan katalis asam/timah/enzim", "Pilihan alkohol menentukan sifat: IPM ringan & cepat meresap; TMP ester tahan panas (pelumas); sorbitan ester pengemulsi."],
        ["Pembuangan air (vakum/azeotrop)", "Menggeser kesetimbangan ke arah ester."],
        ["Netralisasi, pemucatan & deodorisasi", "Membuang asam sisa, warna, dan bau."],
        ["Epoksidasi olein (asam perasetat in situ) & pembukaan cincin → poliol", "Ikatan rangkap diubah menjadi cincin epoksida lalu gugus –OH untuk poliuretan."],
        ["Resin alkid: alkoholisis/esterifikasi gliserin + anhidrida ftalat + asam lemak", "Polikondensasi hingga kekentalan & angka asam target."]
      ],
      why: [
        ["Kenapa ester asam lemak disukai kosmetik?", "Rasanya ringan tidak berminyak, stabil, tidak berbau, dan mudah menyebar di kulit."],
        ["Kenapa ester poliol (TMP) cocok untuk pelumas?", "Tidak punya atom H pada karbon-β (beta) sehingga lebih tahan panas, dan mudah terurai di lingkungan."]
      ],
      params: [
        ["Angka asam", "Asam lemak ±200–250", "< 0,5–1", "Asam lemak terkonversi menjadi ester."],
        ["Angka penyabunan", "–", "Sesuai ester", "Identitas & kemurnian ester."],
        ["Angka oksiran (epoksi) / angka hidroksil (poliol)", "Olein IV ±56", "Epoksi ±3–4% oksigen oksiran; poliol OH ±100–200", "Ikatan rangkap dikonversi."],
        ["Warna & bau", "–", "Pucat & hambar", "Dideodorisasi."]
      ],
      watch: ["Hidrolisis balik bila ada air.", "Sisa katalis logam (timah) pada produk kosmetik."]
    },
    meta: {
      goal: "Memotong & menyambung ulang ikatan rangkap minyak untuk membuat olefin rantai pendek, ester khusus, dan bahan polimer.",
      steps: [
        ["Pemurnian umpan (racun katalis: peroksida, air, logam)", "Katalis rutenium sangat peka pengotor."],
        ["Metatesis (dengan etilena = etenolisis) memakai katalis Ru (Grubbs)", "Ikatan rangkap C=C ditukar pasangan → olefin C10 (1-dekena), ester metil 9-dekenoat, dan MTAG."],
        ["Pemisahan olefin (distilasi) & hidrogenasi/pemrosesan lanjut", "Menghasilkan bahan lilin, polimer, dan kimia khusus."]
      ],
      why: [
        ["Apa keunggulan metatesis?", "Menghasilkan molekul 'ujung rangkap' (olefin terminal) yang sangat reaktif untuk polimer, sulit didapat dari minyak dengan cara lain."]
      ],
      params: [
        ["Angka yodium", "RBDPO ±52", "Berubah (olefin dipisah)", "Ikatan rangkap diatur ulang."],
        ["Panjang rantai", "C16–C18", "Olefin C10 & ester C10 + MTAG", "Pemotongan di posisi ikatan rangkap Δ9."]
      ],
      watch: ["Biaya katalis rutenium.", "Kemurnian umpan."]
    },
    hvo: {
      goal: "Membuang oksigen dari minyak dengan hidrogen sehingga menjadi hidrokarbon parafin yang sifatnya setara solar/avtur fosil dan bisa menggantikannya langsung (drop-in), dalam batas standar masing-masing.",
      steps: [
        ["Pra-perlakuan umpan (degumming, bleaching): P, logam, Cl, N sangat rendah", "Fosfor, logam alkali, dan klor meracuni & menyumbat katalis."],
        ["Hidrodeoksigenasi (HDO) ±300–380 °C, ±30–100 bar H₂, katalis NiMo/CoMo tersulfidasi", "Oksigen dibuang sebagai H₂O (HDO) atau CO/CO₂ (dekarboksilasi/dekarbonilasi); gliserol menjadi propana."],
        ["Pemisahan gas (H₂ daur ulang, propana, CO₂, H₂S) & air", "Hidrogen sisa dipakai ulang."],
        ["Isomerisasi/hydrocracking (Pt/zeolit)", "n-Parafin lurus mudah membeku; dibuat bercabang agar titik kabut/beku turun (wajib untuk avtur)."],
        ["Fraksinasi: diesel hijau, bioavtur (SAF), nafta, propana", "Dipisah menurut titik didih."]
      ],
      why: [
        ["Apa beda HVO dengan biodiesel (FAME)?", "FAME masih ester (mengandung ±11% oksigen): sifatnya berbeda dari solar sehingga campurannya dibatasi. HVO adalah hidrokarbon tanpa oksigen yang sifatnya setara solar, sehingga bisa dipakai murni (100%) pada mesin yang sudah disetujui pabrikannya."],
        ["Kenapa butuh isomerisasi?", "n-Parafin C15–C18 dari sawit membeku di atas ±20 °C. Dengan dicabangkan, titik kabut turun; untuk avtur harus ≤ −40 °C (ASTM D7566)."],
        ["Kenapa konsumsi hidrogen besar?", "Setiap atom oksigen dan ikatan rangkap butuh hidrogen. Kira-kira ±3–4% berat umpan: biaya hidrogen menentukan ekonomi HVO."]
      ],
      params: [
        ["Oksigen", "±11% (trigliserida)", "≈ 0%", "Dibuang sebagai H₂O/CO/CO₂."],
        ["Angka setana", "FAME ±60–65", "HVO ±70–90", "Parafin lurus/bercabang terbakar sangat baik."],
        ["Massa jenis (15 °C)", "Minyak ±915 kg/m³", "±770–790 kg/m³", "Hidrokarbon lebih ringan dari ester."],
        ["Titik kabut", "–", "Diatur dengan isomerisasi (±−5 s.d. −30 °C)", "Parafin bercabang lebih sulit mengkristal."],
        ["Sulfur & aromatik", "–", "< 5 ppm · ≈ 0%", "Minyak nabati hampir tanpa sulfur & aromatik."],
        ["Hasil samping", "–", "Propana ±4–5%, air, CO₂", "Dari tulang punggung gliserol dan oksigen."]
      ],
      watch: ["Keracunan katalis oleh P, logam, klor.", "Pasokan & emisi hidrogen.", "Sertifikasi keberlanjutan & ketertelusuran umpan (residu/limbah)."]
    },
    fito: {
      goal: "Memisahkan komponen minor bernilai tinggi (karoten, vitamin E, skualen, fitosterol, fenolik) sebelum hilang atau dari produk samping rafinasi.",
      steps: [
        ["Karoten: CPO ditransesterifikasi menjadi metil ester pada suhu rendah", "Metil ester lebih mudah didistilasi daripada trigliserida, sementara karoten tetap utuh."],
        ["Distilasi molekuler jalur pendek (±0,001–0,1 mbar, ±150 °C)", "Metil ester menguap; karoten tertinggal & terkonsentrasi. Waktu tinggal sangat singkat mencegah kerusakan."],
        ["Vitamin E/skualen/sterol dari PFAD: esterifikasi ALB, distilasi, kristalisasi sterol, fraksinasi pelarut", "ALB dibuang (jadi ester), sterol dikristalkan, tokotrienol dipekatkan."],
        ["Fenolik: membran/evaporasi cairan vegetasi PKS", "Fenolik larut air: tidak ada di minyak."]
      ],
      why: [
        ["Kenapa karoten harus diambil dari CPO, bukan RBDPO?", "Karoten hancur oleh panas deodorisasi (> 240 °C). Hanya CPO (atau minyak sawit merah yang dideodorisasi suhu rendah) yang masih mengandungnya."],
        ["Kenapa PFAD kaya vitamin E?", "Tokoferol & tokotrienol cukup mudah menguap pada kondisi deodorisasi sehingga sebagian terbawa ke distilat."],
        ["Kenapa distilasi molekuler?", "Senyawa ini sangat peka panas & oksigen; jarak penguapan-pengembunan yang sangat pendek dan vakum ekstrem memungkinkan pemisahan pada suhu jauh lebih rendah."]
      ],
      params: [
        ["Karoten", "CPO ±500–700 ppm", "Konsentrat ±1–30%", "Dipekatkan di residu distilasi molekuler."],
        ["Vitamin E (tokol)", "CPO ±600–1.000 ppm; PFAD ±0,3–0,8%", "TRF ±20–50% (bahkan lebih)", "Dipekatkan dari PFAD."],
        ["Komposisi vitamin E sawit", "–", "±70% tokotrienol, ±30% tokoferol", "Ciri khas sawit (jarang di minyak lain)."],
        ["Fitosterol", "CPO ±300–600 ppm", "Kristal ≥ 90%", "Kristalisasi."]
      ],
      watch: ["Oksidasi karoten (sangat peka cahaya & oksigen).", "Sisa pelarut pada produk suplemen."]
    },

    /* ===================== TURUNAN BARU ===================== */
    ozon: {
      goal: "Membelah asam oleat di ikatan rangkapnya untuk menghasilkan asam azelat dan asam pelargonat.",
      steps: [
        ["Ozon dibuat dari oksigen kering (generator lucutan listrik)", "Ozon tidak bisa disimpan: dibuat di tempat."],
        ["Ozonolisis asam oleat pada ±20–40 °C (dalam pelarut asam pelargonat)", "Ozon menyerang ikatan C=C membentuk ozonida; suhu rendah mencegah reaksi samping."],
        ["Pembelahan oksidatif ozonida dengan O₂ pada ±70–110 °C", "Ozonida terurai menjadi dua asam karboksilat."],
        ["Distilasi (asam pelargonat) & ekstraksi air panas/kristalisasi (asam azelat)", "Asam azelat larut di air panas, asam pelargonat tidak."]
      ],
      why: [["Kenapa asam oleat cocok?", "Ikatan rangkap oleat tepat di karbon ke-9, sehingga pemotongannya menghasilkan dua potongan C9 yang seragam."]],
      params: [
        ["Panjang rantai", "C18:1", "C9 diasam + C9 monoasam", "Dipotong di posisi Δ9."],
        ["Angka yodium", "Oleat ±90", "≈ 0", "Ikatan rangkap terbelah."],
        ["Kemurnian asam azelat", "–", "±80–99% (tergantung mutu)", "Kristalisasi ulang."]
      ],
      watch: ["Ozon beracun & korosif.", "Kemurnian umpan oleat (linoleat menghasilkan hasil samping)."]
    },
    amina: {
      goal: "Membuat surfaktan bernitrogen (kationik & amfoterik) dan bahan antara amina/amida dari asam lemak.",
      steps: [
        ["Nitrilasi: asam lemak + NH₃ pada ±280–320 °C (fase cair/gas)", "Asam → amida → nitril dengan melepas air."],
        ["Hidrogenasi nitril (Ni, ±120–150 °C, ±20–40 bar) dengan NH₃", "NH₃ menekan pembentukan amina sekunder/tersier yang tidak diinginkan."],
        ["Amidasi asam laurat + DMAPA → amidoamina; karboksimetilasi dengan SMCA → betain", "Menghasilkan surfaktan amfoterik CAPB/LAPB."],
        ["Esterifikasi asam lemak + TEA → esterquat (setelah kuaternisasi dimetil sulfat)", "Gugus amonium kuaterner bermuatan positif menempel di serat bermuatan negatif."]
      ],
      why: [["Kenapa pelembut kain harus kationik?", "Serat kain (kapas) bermuatan negatif di air; surfaktan bermuatan positif tertarik dan membentuk lapisan licin."]],
      params: [
        ["Angka amina / bilangan nitrogen", "Asam lemak 0", "Amina primer ±200–215 mg KOH/g (C16–18)", "Gugus –NH₂ terbentuk."],
        ["Amina bebas & NaCl (betain)", "–", "Dijaga rendah (amidoamina bebas < ±0,3%)", "Amidoamina bebas dapat memicu iritasi/alergi kulit."],
        ["pH (larutan)", "–", "Betain ±5–7 · esterquat ±2,5–3,5", "Stabilitas produk."]
      ],
      watch: ["Keselamatan amonia, dimetil sulfat (sangat beracun).", "Sisa DMAPA/amidoamina (alergen)."]
    },
    formula: {
      goal: "Mengubah bahan kimia sawit menjadi produk jadi yang stabil, aman, dan sesuai keinginan konsumen.",
      steps: [
        ["Penimbangan bahan aktif & pendukung", "Ketepatan resep menentukan kinerja & biaya."],
        ["Pencampuran/emulsifikasi (fasa minyak & fasa air dipanaskan terpisah lalu disatukan)", "Emulsi stabil butuh kedua fasa pada suhu yang sama dan pengemulsi yang tepat (HLB)."],
        ["Homogenisasi; pengaturan pH, kekentalan (garam/pengental), pengawet", "Ukuran tetesan kecil = emulsi stabil; pH sesuai kulit/permukaan."],
        ["Pembentukan: semprot-kering (deterjen bubuk), pencetakan (lilin), penggilingan & conching (cokelat compound)", "Bentuk fisik produk akhir."],
        ["Uji mutu & stabilitas (suhu, waktu)", "Memastikan produk tidak memisah, berubah warna/bau, atau tercemar mikroba."]
      ],
      why: [
        ["Kenapa cokelat compound tidak perlu tempering?", "CBS laurik mengkristal langsung dalam bentuk stabil, berbeda dengan lemak kakao yang punya enam bentuk kristal dan harus 'diarahkan' dengan tempering."],
        ["Kenapa garam bisa mengentalkan sampo?", "Garam menekan muatan kepala surfaktan sehingga misel memanjang seperti cacing yang saling mengait → larutan mengental."]
      ],
      params: [
        ["Kekentalan", "–", "Diatur (mis. sampo ±3.000–10.000 cP)", "Garam/pengental."],
        ["pH", "–", "Sabun cair ±5,5–7 · deterjen ±9–11", "Kesesuaian kulit/daya cuci."],
        ["Ukuran partikel (cokelat compound)", "Gula/kakao kasar", "< ±25 µm", "Agar tidak terasa berpasir di lidah."],
        ["Bahan aktif", "–", "Deterjen bubuk ±10–25% surfaktan", "Kinerja cuci."]
      ],
      watch: ["Kontaminasi mikroba (produk berbasis air).", "Pemisahan emulsi selama penyimpanan.", "Klaim label & batas bahan menurut BPOM/SNI."]
    },
    logam: {
      goal: "Membuat garam asam lemak dengan logam bervalensi dua (Ca, Zn, Mg) untuk industri plastik/karet dan pakan ternak.",
      steps: [
        ["Pelelehan & pemanasan asam lemak", "Agar reaksi dengan oksida logam merata."],
        ["Rute fusi: penambahan CaO/ZnO/Mg(OH)₂ + sedikit air (reaksi eksotermis)", "Air memicu reaksi; panas reaksi menguapkan air dan mengeringkan produk."],
        ["Rute presipitasi: sabun natrium + CaCl₂/ZnSO₄ dalam air → endapan, disaring & dicuci", "Menghasilkan bubuk sangat halus & murni (mutu farmasi/kosmetik)."],
        ["Pematangan, penggilingan, pengayakan; atau semprot-dingin (prill)", "Mengatur ukuran butir & sifat alir."]
      ],
      why: [["Kenapa sabun kalsium 'lolos' rumen sapi?", "Pada pH rumen (±6–6,5) garam kalsium asam lemak tidak larut sehingga tidak mengganggu bakteri; di abomasum yang asam (pH ±2–3) garam terurai dan asam lemak diserap di usus."]],
      params: [
        ["Kadar logam", "–", "Ca stearat ±6,5–7% Ca · sabun Ca bypass ±8–9% Ca", "Stoikiometri reaksi."],
        ["Asam lemak bebas", "100%", "Rendah (±0,5–2%)", "Terkonversi menjadi garam."],
        ["Kadar air", "–", "≤ ±3–5%", "Dikeringkan oleh panas reaksi/pengering."],
        ["Total lemak (bypass)", "–", "±82–85%", "Nilai energi pakan."]
      ],
      watch: ["Debu halus mudah meledak.", "Logam berat pada mutu pangan/pakan."]
    },
    lignosel: {
      goal: "Membongkar serat tankos menjadi komponennya (selulosa, hemiselulosa, lignin) untuk gula, etanol, pulp, dan kimia.",
      steps: [
        ["Pencacahan & pencucian (membuang pasir, sisa minyak, kalium)", "Pengotor menghambat enzim & merusak alat."],
        ["Pra-perlakuan: basa (NaOH), asam encer, atau ledakan uap ±160–200 °C", "Lignin dan hemiselulosa membungkus selulosa; pra-perlakuan membuka 'pintu' agar enzim bisa masuk."],
        ["Hidrolisis enzim selulase ±45–50 °C, pH ±4,8–5 (± 48–72 jam)", "Kondisi optimum enzim; selulosa dipotong menjadi glukosa."],
        ["Fermentasi ragi ±30–35 °C → etanol; distilasi & dehidrasi (saringan molekuler)", "Etanol bahan bakar harus ≥ 99,5% (bebas air)."],
        ["Jalur lain: pemasakan soda → pulp; hidrolisis asam terkendali → MCC; xilosa → xilitol (hidrogenasi) / furfural (dehidrasi asam)", "Memaksimalkan nilai setiap fraksi (biorefineri)."]
      ],
      why: [
        ["Kenapa tankos sulit diubah menjadi gula?", "Selulosa tersusun kristal rapat dan terbungkus lignin (seperti beton bertulang). Tanpa pra-perlakuan, enzim hanya mampu mengurai sebagian kecil."],
        ["Kenapa xilosa tidak langsung jadi etanol?", "Ragi biasa (Saccharomyces) tidak memfermentasi gula C5 (xilosa); perlu ragi rekayasa atau xilosa dijadikan produk lain (xilitol, furfural)."]
      ],
      params: [
        ["Komposisi tankos (kering)", "Selulosa ±38–45% · hemiselulosa ±20–30% · lignin ±15–25%", "Dipisah per fraksi", "Biorefineri."],
        ["Kadar air tankos", "±55–65%", "Dikeringkan/dicuci", "Tankos segar sangat basah."],
        ["Konsentrasi gula hidrolisat", "–", "Glukosa ±5–10%", "Dibatasi kandungan padatan."],
        ["Kadar etanol", "Broth ±4–8%", "≥ 99,5% vol (bahan bakar)", "Distilasi + dehidrasi."],
        ["Bilangan kappa (pulp)", "–", "±15–25 (sebelum pemutihan)", "Ukuran sisa lignin."]
      ],
      watch: ["Biaya enzim & energi.", "Penghambat fermentasi (furfural, asam asetat) dari pra-perlakuan.", "Air limbah lindi hitam (pulp)."]
    },
    kayu: {
      goal: "Memanfaatkan batang sawit tua dan serat biomassa menjadi panel pengganti kayu.",
      steps: [
        ["Penebangan saat peremajaan, pemotongan gelondong", "Batang tidak boleh lama dibiarkan, cepat diserang jamur & serangga karena kaya pati."],
        ["Pengupasan rotari (venir) atau penggilingan serat (refiner)", "Bagian luar yang padat untuk venir; bagian dalam lunak untuk serat/partikel."],
        ["Pengeringan intensif", "Kadar air dapat > 300% (basis kering): harus turun ke ±8–12% agar perekat bekerja & tidak menggelembung."],
        ["Pelaburan perekat (urea/fenol formaldehida atau perekat bio)", "Mengikat lapisan/serat."],
        ["Kempa panas ±150–200 °C, pengampelasan, pemotongan", "Panas mematangkan resin; tekanan memadatkan panel."]
      ],
      why: [["Kenapa batang sawit sulit diolah seperti kayu?", "Batang sawit (monokotil) tidak punya kayu sejati: berupa ikatan pembuluh dalam jaringan lunak berpati, densitas sangat bervariasi dari luar ke dalam, dan kadar air sangat tinggi."]],
      params: [
        ["Kadar air", "> 300% (bagian dalam, basis kering)", "±8–12%", "Pengeringan."],
        ["Densitas", "±0,2–0,6 g/cm³ (bervariasi)", "Panel ±0,5–0,8 g/cm³", "Dipadatkan dengan kempa."],
        ["Emisi formaldehida", "–", "Sesuai kelas (mis. E1/F****)", "Ditentukan jenis perekat."]
      ],
      watch: ["Serangan jamur & bubuk sebelum diolah.", "Emisi formaldehida perekat."]
    },
    biomassa: {
      goal: "Mengubah biomassa padat (cangkang, tankos, serat) menjadi energi, arang/karbon aktif, pelet, kompos, dan pupuk abu.",
      steps: [
        ["Pencacahan & pengeringan", "Biomassa basah sulit dibakar/dikarbonisasi; ukuran seragam membuat proses merata."],
        ["Karbonisasi/pirolisis ±400–600 °C tanpa udara → arang/biochar", "Tanpa oksigen biomassa tidak terbakar habis; zat volatil keluar, tersisa karbon."],
        ["Aktivasi uap/CO₂ ±800–1.000 °C → karbon aktif", "Uap 'menggerus' karbon membentuk jaringan pori mikro yang sangat luas."],
        ["Pemadatan (pelet/briket)", "Menaikkan kerapatan energi & memudahkan angkut."],
        ["Pengomposan tankos + POME (±40–60 hari)", "Mikroba mengurai bahan organik; POME menambah nitrogen & kelembapan."],
        ["Pembakaran di boiler/insinerator → uap & listrik; abu", "Cangkang & serat adalah bahan bakar utama PKS."]
      ],
      why: [
        ["Kenapa cangkang menjadi bahan karbon aktif yang baik?", "Cangkang keras, padat, kadar abu rendah, menghasilkan arang kuat dengan pori mikro banyak (mirip karbon aktif tempurung kelapa)."],
        ["Kenapa pelet tankos bermutu lebih rendah dari pelet kayu?", "Kalium & klorin tinggi menyebabkan abu mudah meleleh (slagging) dan korosi di boiler."]
      ],
      params: [
        ["Nilai kalor", "Cangkang ±17–19 MJ/kg · tankos basah ±6–8 MJ/kg", "Pelet tankos ±16–18 MJ/kg · arang ±28–30 MJ/kg", "Air dibuang & karbon terkonsentrasi."],
        ["Kadar air", "Tankos ±55–65%", "Pelet ≤ 10–12%", "Pengeringan."],
        ["Bilangan iod karbon aktif", "Arang ±200–400 mg/g", "±800–1.100 mg/g", "Pori terbentuk saat aktivasi."],
        ["Luas permukaan", "–", "±800–1.200 m²/g", "Aktivasi."],
        ["Rasio C/N kompos", "Tankos ±45–60", "±15–20", "Karbon diurai mikroba; nitrogen dari POME."],
        ["K₂O abu tandan", "–", "±30–40%", "Kalium tidak menguap saat pembakaran."]
      ],
      watch: ["Emisi asap & partikel.", "Kebakaran spontan timbunan tankos/serat.", "Mutu karbon aktif (abu, kadar air)."]
    }
  };
  delete D.procDetail.glycerolysisX;

  /* ================= SPESIFIKASI / PARAMETER PRODUK =================
   * specs[id] = [[parameter, nilai, keterangan]]
   * Nilai = batas standar (PORAM, SNI, Codex, ASTM) atau kisaran khas literatur.
   */
  D.specs = {
    tbs: [["Kandungan minyak tandan (oil to bunch)", "±20–26%", "Tenera matang"], ["Kandungan inti", "±4–6%", "–"], ["Kriteria matang", "Brondolan lepas ±1–2 per kg tandan", "Praktik kebun"], ["ALB minyak buah segar", "< 1%", "Naik cepat bila memar/terlambat diolah"]],
    cpo: [["ALB (sbg palmitat)", "≤ 5% (SNI); umum 3–5%", "SNI 01-2901-2006; Permenperin juga memakai ALB"], ["Air & kotoran", "≤ 0,5%", "SNI"], ["Angka yodium", "50–55 g I₂/100 g", "Permenperin 32/2024"], ["β-karoten (total karoten)", "±500–700 ppm", "Literatur (AOCS)"], ["Vitamin E (tokol)", "±600–1.000 ppm (±70% tokotrienol)", "Literatur"], ["DOBI", "≥ 2,5 baik; < 2 buruk", "Praktik dagang"], ["Fosfor / besi", "±10–30 ppm / ±3–10 ppm", "Literatur"], ["Titik leleh", "±33–39 °C", "–"], ["Komposisi asam lemak", "Palmitat ±44%, oleat ±39%, linoleat ±10%, stearat ±4,5%, miristat ±1%", "AOCS"]],
    "low-ffa-cpo": [["ALB", "Umum ≤ 2–3% (tergantung kontrak)", "Permenperin: ALB lebih rendah dari CPO biasa"], ["DOBI", "Tinggi", "–"], ["Klorida & fosfor", "Rendah", "Untuk menekan 3-MCPD/GE"]],
    rbdpo: [["ALB", "≤ 0,1%", "PORAM"], ["Air & kotoran", "≤ 0,1%", "PORAM"], ["Angka yodium", "50–55", "PORAM"], ["Titik leleh", "33–39 °C", "PORAM"], ["Warna (5¼\" Lovibond)", "≤ 3 Merah", "PORAM"], ["Karoten", "≈ 0", "Terurai saat deodorisasi"], ["Vitamin E", "±350–600 ppm", "Sebagian terbawa ke PFAD"]],
    olein: [["ALB", "≤ 0,1%", "PORAM"], ["Angka yodium", "≥ 56", "PORAM"], ["Titik leleh", "≤ 24 °C", "PORAM"], ["Titik keruh", "≤ 10 °C", "PORAM"], ["Warna", "≤ 3 Merah", "PORAM"]],
    "super-olein": [["Angka yodium", "≥ 60 (±60–65)", "Dagang"], ["Titik keruh", "±2–6 °C", "–"]],
    stearin: [["ALB", "≤ 0,2%", "PORAM"], ["Angka yodium", "≤ 48", "PORAM"], ["Titik leleh", "≥ 44 °C", "PORAM"], ["Warna", "≤ 3 Merah", "PORAM"]],
    pmf: [["Angka yodium", "±32–48", "Menurut mutu (keras/lunak)"], ["POP", "±40–65%", "Bahan CBE"], ["Titik leleh", "±28–34 °C", "–"]],
    pfad: [["ALB (sbg palmitat)", "≥ 70% (umum 80–90%)", "PORAM"], ["Air & kotoran", "≤ 1%", "PORAM"], ["Vitamin E", "±0,3–0,8%", "Literatur"], ["Skualen & fitosterol", "Terkonsentrasi (lebih tinggi dari CPO)", "Literatur"], ["Bahan tak tersabunkan", "±1–2%", "Literatur"]],
    cpko: [["ALB (sbg laurat)", "≤ 5%", "PORAM"], ["Air & kotoran", "≤ 0,5%", "PORAM"], ["Angka yodium", "≤ 19 (±16–19)", "PORAM"], ["Komposisi", "Laurat ±48%, miristat ±16%, oleat ±15%, palmitat ±8%, kaprilat+kaprat ±7%", "AOCS"]],
    rbdpko: [["ALB", "≤ 0,1%", "PORAM"], ["Angka yodium", "≤ 19", "PORAM"], ["Titik leleh", "25–28 °C", "PORAM"], ["Warna", "≤ 1,5 Merah", "PORAM"]],
    pkfad: [["ALB (sbg laurat)", "≥ 70%", "PORAM"], ["Air & kotoran", "≤ 1%", "–"]],
    pke: [["Protein kasar", "±14–17%", "Pakan"], ["Serat kasar", "±16–20%", "–"], ["Sisa minyak", "±8–10%", "Expeller"], ["Kadar air", "≤ 10–12%", "–"]],
    pkm: [["Sisa minyak", "±1–2%", "Ekstraksi pelarut"], ["Protein kasar", "±15–18%", "–"]],
    "cooking-oil": [["ALB", "≤ 0,3%", "SNI 7709:2019"], ["Bilangan peroksida", "≤ 10 meq O₂/kg", "SNI 7709:2019"], ["Vitamin A", "≥ 45 IU/g", "SNI 7709:2019 (fortifikasi wajib)"], ["Kadar air", "≤ 0,1%", "SNI"]],
    "red-edible-oil": [["β-karoten", "±400–600 ppm (dipertahankan)", "Deodorisasi suhu rendah"], ["Vitamin E", "±600–800 ppm", "–"], ["ALB", "Rendah (mutu pangan)", "–"]],
    rpo: [["Karoten", "±500–700 ppm", "–"], ["Vitamin E", "±600–1.000 ppm", "–"]],
    hydrofat: [["Angka yodium", "Parsial ±35–45 · penuh < 2–5", "–"], ["Titik leleh", "Parsial ±40–44 °C · penuh ±58–60 °C", "–"], ["Lemak trans", "Parsial dapat ±10–40% · penuh < ±2%", "–"], ["Sisa nikel", "< 0,1–0,2 ppm", "Mutu pangan"]],
    "hydro-pk": [["Angka yodium", "< 2 (penuh)", "–"], ["Titik leleh", "±32–42 °C", "Menurut tingkat hidrogenasi"]],
    cbs: [["Titik leleh", "±32–36 °C", "Leleh cepat di mulut"], ["SFC 20 °C / 35 °C", "±80–90% / < 5%", "Kurva curam"], ["Tipe", "Laurik: tidak kompatibel dengan lemak kakao", "–"]],
    cbe: [["Trigliserida simetris (POP/POS/SOS)", "Tinggi (mirip lemak kakao)", "–"], ["Kompatibilitas", "Dapat dicampur dengan lemak kakao (UE: ≤ 5% berat cokelat)", "Direktif UE 2000/36"]],
    margarine: [["Lemak", "≥ 80%", "Codex"], ["Air", "≤ 16%", "Codex"], ["SFC (10/20/35 °C)", "Disesuaikan pemakaian", "–"]],
    shortening: [["Lemak", "±100%", "–"], ["Gas N₂", "±10–20% volume (opsional)", "–"]],
    interesterified: [["Komposisi asam lemak", "Sama dengan campuran awal", "–"], ["Lemak trans", "≈ 0", "–"]],
    fame: [["Kadar metil ester", "≥ 96,5% massa", "SNI 7182:2015"], ["Kekentalan 40 °C", "2,3–6,0 mm²/s", "SNI 7182"], ["Massa jenis 40 °C", "850–890 kg/m³", "SNI 7182"], ["Angka setana", "≥ 51", "SNI 7182"], ["Titik nyala", "≥ 100 °C (≥ 130 °C untuk B30+)", "SNI / Kepdirjen EBTKE"], ["Monogliserida", "≤ ±0,55% (B30+)", "Kepdirjen EBTKE"], ["Gliserol bebas / total", "≤ 0,02% / ≤ 0,24%", "SNI 7182"], ["Kadar air", "≤ ±350 ppm (B30+)", "Kepdirjen EBTKE"], ["Angka asam", "≤ 0,4–0,5 mg KOH/g", "SNI / B30+"], ["Stabilitas oksidasi", "Batas minimum (menit), cek aturan terbaru", "SNI / Kepdirjen EBTKE"], ["Titik kabut", "≤ 18 °C", "SNI 7182"]],
    dfame: [["Kadar metil ester", "> 98%", "Mutu tinggi/ekspor"], ["Monogliserida", "Sangat rendah", "Dibuang saat distilasi"]],
    "crude-glycerin": [["Gliserol", "±80–88%", "Dagang"], ["Air", "±8–12%", "–"], ["Abu (garam)", "±4–7%", "–"], ["MONG", "≤ ±2%", "–"], ["Metanol", "≤ 0,5%", "–"]],
    "refined-glycerin": [["Kemurnian gliserol", "≥ 99,5% (USP/EP)", "Farmakope"], ["Air", "≤ 0,5%", "–"], ["Warna APHA", "≤ 10", "–"], ["DEG & EG", "≤ 0,1% masing-masing", "USP"], ["Klorida", "≤ 10 ppm", "–"]],
    "fatty-acid": [["Angka asam", "±195–210 (C16–18)", "–"], ["Angka yodium", "Bergantung mutu (stearat < 1)", "–"], ["Titer", "Asam stearat ±54–56 °C", "–"]],
    "palmitic-acid": [["Kemurnian C16", "≥ 90% (umum 92–98%)", "≥ 90% → Bab 29"], ["Angka asam", "±217–220", "–"]],
    "stearic-acid": [["Komposisi", "Komersial: C18 ±45–70%, sisanya C16", "Triple pressed / hydrogenated"], ["Angka yodium", "< 1", "–"], ["Titer", "±54–56 °C", "–"]],
    "lauric-acid": [["Kemurnian C12", "≥ 98–99%", "–"], ["Angka asam", "±278–282", "–"]],
    "oleic-acid": [["Kemurnian C18:1", "±70–80% (teknis); ≥ 85% → Bab 29", "–"], ["Angka yodium", "±85–95", "–"], ["Titik keruh", "±5–10 °C", "–"]],
    "fatty-alcohol": [["Angka hidroksil", "C12–14 ±285–295 · C16–18 ±210–220", "–"], ["Angka yodium", "< 0,5–1", "–"], ["Angka penyabunan", "< 1–2", "–"]],
    "soap-noodle": [["TFM", "±76–80%", "SNI sabun mandi"], ["Kadar air", "±12–14%", "–"], ["Alkali bebas", "≤ 0,05–0,1%", "–"], ["NaCl", "≤ ±0,5%", "–"]],
    mes: [["Bahan aktif", "±70–85%", "–"], ["Di-garam", "Rendah", "–"], ["Warna (Klett)", "Pucat setelah pemucatan", "–"]],
    "vit-e": [["Total tokol", "TRF ±20–50% (komersial hingga 70%)", "–"], ["Tokotrienol : tokoferol", "±70 : 30", "Khas sawit"]],
    carotene: [["Karoten", "Konsentrat ±1–30%", "Bentuk suspensi/minyak"], ["Komposisi", "β-karoten ±55%, α-karoten ±35%", "AOCS"]],
    "pks-shell": [["Nilai kalor", "±17–19 MJ/kg", "–"], ["Kadar air", "±10–15%", "–"], ["Abu", "±1–3%", "–"], ["Kadar inti terikut", "< 2%", "Permenperin 32/2024"]],
    efb: [["Kadar air", "±55–65%", "Segar"], ["Sisa minyak", "±0,2–0,5% (tandan)", "–"], ["K₂O (kering)", "±2–2,5%", "Nilai pupuk"], ["Selulosa / hemiselulosa / lignin", "±38–45% / ±20–30% / ±15–25%", "Kering"]],
    "activated-carbon": [["Bilangan iod", "≥ 750 mg/g (SNI); umum 800–1.100", "SNI 06-3730"], ["Kadar abu", "≤ 10%", "–"], ["Kadar air", "≤ 15%", "–"]],
    "pome-oil": [["ALB", "±10–30% (kolam awal) s.d. > 50%", "–"], ["Kotoran", "Tinggi", "Perlu pra-perlakuan"]],
    hapor: [["ALB", "Sering > 50%", "–"], ["Bentuk", "Padat, coklat-hitam", "–"]],
    "acid-oil": [["Total asam lemak", "≥ ±95%", "–"], ["ALB", "±50–70% (bervariasi)", "–"]],
    sbe: [["Kadar minyak", "±20–40%", "–"], ["ALB minyak", "Tinggi, teroksidasi", "–"]],
    bfad: [["ALB (sbg palmitat)", "±12% (contoh 1 batch)", "Spesifikasi dagang"], ["Angka penyabunan", "±173 mg KOH/g", "–"], ["Angka yodium", "±18", "–"], ["Bahan tak tersabunkan", "±7,8%", "–"], ["Titik leleh", "±52 °C", "–"]],
    "fatty-matter": [["Komposisi", "Asam lemak bebas dominan + metil ester, gliserida, sabun", "Bervariasi: uji lab"], ["MONG/ALB", "Menentukan pos HS", "–"]],
    uco: [["ALB", "±2–10%", "–"], ["Air & kotoran", "≤ ±2–5%", "Kontrak dagang"], ["Senyawa polar", "Tinggi (minyak sudah dipakai)", "–"]],
    "green-diesel": [["Angka setana", "≥ 70", "EN 15940"], ["Massa jenis 15 °C", "765–800 kg/m³", "EN 15940"], ["Sulfur", "≤ 5–10 ppm", "–"], ["Oksigen", "≈ 0", "–"]],
    saf: [["Titik beku", "≤ −40 °C", "ASTM D7566 (HEFA-SPK)"], ["Batas campuran", "≤ 50% dengan avtur fosil", "ASTM D7566"], ["Aromatik", "≈ 0 (campuran harus ≥ 8%)", "–"]],
    "bypass-fat": [["Total lemak", "±82–85%", "Sabun kalsium"], ["Kalsium", "±8–9%", "–"], ["Kadar air", "≤ ±5%", "–"]],
    "metallic-soap": [["Kalsium (Ca stearat)", "±6,5–7%", "–"], ["Asam lemak bebas", "≤ ±0,5–2%", "–"]],
    "calcium-stearate": [["Kalsium", "±6,5–7% (teoretis 6,6%)", "–"], ["Asam lemak bebas", "≤ ±0,5–2%", "Tanda reaksi tuntas"], ["Titik leleh", "±145–160 °C", "–"], ["Kadar air", "≤ ±3%", "–"]],
    bioethanol: [["Kadar etanol", "≥ 99,5% vol", "Bahan bakar"], ["Kadar air", "≤ ±0,5–0,7%", "–"]],
    "biomass-pellet": [["Kadar air", "≤ 10–12%", "–"], ["Nilai kalor", "±16–18 MJ/kg", "–"], ["Abu", "±3–7% (tankos)", "Lebih tinggi dari pelet kayu"]],
    opo: [["Asam palmitat di posisi sn-2", "≥ ±40–70% dari total palmitat", "Menurut mutu"], ["Lemak trans", "≈ 0", "–"]],
    "bakery-fat": [["ALB", "≤ 0,2%", "Permenperin (Functional Fats)"], ["Angka yodium", "< 68", "Permenperin"]],
    "coating-fat": [["ALB (sbg laurat)", "≤ 0,2%", "Permenperin (PKO-based Functional Fats)"], ["Titik leleh", "±30–37 °C", "–"]]
  };

  /* ================= CATATAN PENJELASAN (EN) PER POS =================
   * Ringkasan (parafrase) Explanatory Notes WCO yang relevan, plus Catatan Bab/Bagian.
   * Bukan kutipan resmi: rujuk teks EN/BTKI untuk keputusan.
   */
  D.en = {
    "12.07": "EN 12.07: biji & buah mengandung minyak yang tidak punya pos sendiri, utuh atau pecah, untuk ekstraksi minyak maupun ditanam. Subpos 1207.10 menyebut 'biji dan inti kelapa sawit'.",
    "13.02": "EN 13.02: sari & ekstrak nabati (termasuk yang dipekatkan/dikeringkan) yang diperoleh dengan ekstraksi dari bahan nabati; tidak mencakup ekstrak yang sudah merupakan senyawa tunggal (Bab 29).",
    "14.04": "EN 14.04: produk nabati yang tidak dirinci atau termasuk di pos lain, 'pos sisa' untuk bahan nabati mentah atau olahan sederhana. Arang, pulp, dan bahan bakar yang sudah dibentuk khusus dapat berpindah pos.",
    "15.11": "EN 15.11: minyak dari daging buah kelapa sawit, mentah atau dimurnikan, termasuk fraksinya (diperoleh misalnya dengan kristalisasi fraksional), asalkan TIDAK dimodifikasi secara kimia. Minyak inti sawit → 15.13. Catatan 1(e) Bab 15 mengecualikan asam lemak & produk Bagian VI.",
    "15.13": "EN 15.13: minyak kelapa (kopra), minyak inti sawit, dan minyak babassu, beserta fraksinya, mentah atau dimurnikan, tidak dimodifikasi secara kimia. Minyak laurik (C12 tinggi).",
    "15.16": "EN 15.16: lemak/minyak (dan fraksinya) yang mengalami transformasi kimia spesifik, DIHIDROGENASI, DIINTERESTERIFIKASI, DIREESTERIFIKASI, atau DIELAIDINISASI, dimurnikan maupun tidak, tetapi tidak diolah lebih lanjut. Lemak re-esterifikasi (sintesis langsung gliserol + asam lemak) termasuk. Hanya bila modifikasinya melibatkan SATU jenis lemak atau minyak; bila lebih dari satu → 15.17 atau 15.18. Bila sudah ditekstur atau dicampur menjadi olahan → 15.17.",
    "15.17": "EN 15.17: margarin (termasuk margarin cair) dan campuran/olahan PANGAN dari lemak/minyak berbagai jenis atau fraksi lemak/minyak YANG BERBEDA (selain 15.16), misalnya lemak yang ditekstur, shortening, campuran minyak goreng berbeda jenis. Campuran fraksi dari minyak yang SAMA tetap di pos minyak itu. Termasuk juga lemak yang dihidrogenasi atau diinteresterifikasi bersama dari lebih dari satu jenis minyak.",
    "15.18": "EN 15.18: lemak/minyak yang direbus, dioksidasi, didehidrasi, disulfurisasi, ditiup, dipolimerisasi dengan panas atau dimodifikasi kimia lainnya (selain 15.16), serta campuran/olahan TAK DAPAT DIMAKAN dari lemak/minyak berbagai jenis. Catatan 3 Bab 15: minyak yang hanya didenaturasi tetap di pos minyak asalnya, 'tidak layak pangan' saja tidak cukup untuk 15.18.",
    "15.20": "EN 15.20: gliserol kasar (termasuk dari saponifikasi, splitting, atau biodiesel), air gliserol dan lindi gliserol. Gliserol dengan kemurnian ≥ 95% (dihitung atas berat produk kering) masuk 29.05.",
    "15.22": "Catatan 4 Bab 15 & EN 15.22: soap-stock, oil foots & dregs, stearin pitch, glycerol pitch, dan residu lemak wol masuk 15.22. EN mengecualikan acid oil hasil pemurnian (38.23) dan asam lemak industri.",
    "17.02": "EN 17.02: gula lain (glukosa, xilosa tidak murni, dll.) dan sirupnya; gula murni secara kimia selain yang disebut (mis. xilosa murni) → 29.40.",
    "18.06": "EN 18.06: cokelat & olahan pangan yang mengandung kakao, termasuk 'cokelat' yang lemak kakaonya diganti sebagian/seluruhnya dengan lemak nabati lain.",
    "19.01": "EN 19.01 & EN 04.02: olahan pangan dari produk susu; susu yang lemak susunya diganti lemak nabati (fat-filled milk) tidak lagi di Bab 4.",
    "21.06": "EN 21.06: olahan pangan tidak dirinci di tempat lain, termasuk krimer non-susu (lemak nabati + sirup glukosa/protein) yang diolah sebagai bahan pangan.",
    "22.07": "EN 22.07: etil alkohol tidak didenaturasi ≥ 80% vol dan alkohol didenaturasi, asal bahan baku (tebu, jagung, selulosa) tidak berpengaruh.",
    "23.06": "EN 23.06: bungkil dan residu PADAT lain hasil ekstraksi lemak/minyak nabati (dengan pengempaan, pelarut, atau sentrifugasi). Minyak/asam lemak (cair) tidak termasuk.",
    "23.09": "EN 23.09: olahan yang dipakai untuk makanan hewan, produk yang telah diolah/dicampur sedemikian rupa sehingga kehilangan karakter bahan asalnya dan jelas untuk pakan.",
    "26.21": "EN 26.21: terak & abu lain, termasuk abu tumbuhan (mis. abu rumput laut), yang tidak dirinci di pos lain.",
    "27.10": "EN 27.10 & Catatan 2 Bab 27: minyak bumi & olahan dengan ≥ 70% minyak bumi; subpos 2710.20 untuk yang mengandung biodiesel. Untuk hidrokarbon terbarukan (HVO/SAF) belum ada keputusan WCO yang seragam; praktik banyak negara (mis. AS, CBP H258443) memakai 2710.19.",
    "29.05": "Catatan 1 Bab 29 & EN 29.05: senyawa organik tunggal yang ditentukan secara kimia. Gliserol ≥ 95% (berat kering) → 2905.45; alkohol lemak ≥ 90% → 2905.1x; alkohol lemak industri campuran → 38.23.",
    "29.10": "EN 29.10: epoksida dengan cincin tiga anggota; epiklorohidrin disebut tegas (2910.30).",
    "29.15": "EN 29.15: asam monokarboksilat asiklik jenuh beserta garam & esternya, termasuk asam palmitat & stearat (2915.70) HANYA bila kemurniannya ≥ 90% (EN 38.23). Garam logam asam stearat (mis. Ca/Zn stearat murni) termasuk di sini.",
    "29.16": "EN 29.16: asam monokarboksilat asiklik tak jenuh; asam oleat dengan kemurnian ≥ 85% (berat kering) masuk 2916.15 (EN 38.23).",
    "29.17": "EN 29.17: asam polikarboksilat; asam azelat & sebasat (2917.13).",
    "29.32": "EN 29.32: senyawa heterosiklik dengan oksigen; furfural (2932.12).",
    "29.36": "EN 29.36: provitamin & vitamin, alami atau sintetis, termasuk KONSENTRAT alami (mis. konsentrat tokotrienol). Karotenoid sebagai zat warna dibahas di 32.03/32.04.",
    "32.03": "EN 32.03: zat warna asal nabati/hewani, termasuk ekstrak karotenoid alami yang dipakai sebagai pewarna.",
    "33.04": "Catatan 3 Bab 33 & EN 33.04: olahan kecantikan/perawatan kulit dalam kemasan eceran.",
    "34.01": "EN 34.01: sabun (garam alkali asam lemak) dan produk aktif permukaan untuk dipakai sebagai sabun; mencakup soap noodle (3401.20). EN mengecualikan sabun logam yang tidak larut air (Ca, Zn, Mg, Al) → 29.15/29.16 atau 38.24.",
    "34.02": "Catatan 3 Bab 34: zat aktif permukaan organik = larutan 0,5% pada 20 °C membentuk larutan/emulsi stabil dan menurunkan tegangan permukaan air ≤ 4,5 × 10⁻² N/m. HS 2022: 3402.31 khusus LAS; anionik lain 3402.39; kationik 3402.41; non-ionik 3402.42; lainnya 3402.49; olahan eceran 3402.50.",
    "34.04": "EN 34.04: lilin buatan & lilin olahan (termasuk lilin dari lemak terhidrogenasi yang telah diolah/dicampur menjadi lilin). Lemak terhidrogenasi saja (belum diolah) tetap 15.16.",
    "34.06": "EN 34.06: lilin batang, lilin kecil dan sejenisnya, barang jadi bersumbu.",
    "38.02": "EN 38.02: karbon aktif (diaktifkan dengan uap/kimia) dan produk mineral alami yang diaktifkan (mis. tanah liat aktif untuk pemucat).",
    "38.23": "EN 38.23: asam lemak monokarboksilat INDUSTRI (campuran, hasil saponifikasi/hidrolisis lemak), termasuk DISTILAT ASAM LEMAK yang diperoleh dari distilasi vakum minyak dengan uap sebagai bagian dari pemurnian (dicirikan ALB tinggi), acid oil dari pemurnian (dekomposisi soap-stock dengan asam mineral), dan alkohol lemak industri. Asam lemak ≥ 90% (oleat ≥ 85%) dan alkohol lemak ≥ 90% → Bab 29.",
    "38.24": "EN 38.24: produk & olahan kimia tidak dirinci di tempat lain, termasuk campuran metil ester yang bukan biodiesel, campuran mono/di/trigliserida sebagai pengemulsi, dan produk kimia campuran lain.",
    "38.26": "Catatan 7 Bab 38 & EN 38.26: biodiesel = mono-alkil ester asam lemak yang dipakai sebagai BAHAN BAKAR, dari lemak/minyak nabati/hewani (baru maupun bekas). Campuran dengan minyak bumi < 70% berat tetap 38.26; ≥ 70% → 27.10.",
    "39.07": "Catatan 6 Bab 39: 'bentuk primer' = cairan, pasta, larutan, bubuk, granul, serpih. Resin alkid → 3907.50.",
    "39.12": "EN 39.12: selulosa & turunan kimianya dalam bentuk primer (termasuk MCC bubuk).",
    "44.01": "EN 44.01: kayu bakar, serpih kayu, serbuk gergaji & limbah KAYU, digumpalkan (pelet/briket) maupun tidak; 4401.31 khusus pelet kayu.",
    "44.02": "EN 44.02: arang kayu, termasuk arang tempurung atau biji (nut charcoal), digumpalkan maupun tidak.",
    "44.03": "EN 44.03: kayu dalam keadaan alami setelah ditebang (gelondongan).",
    "44.10": "EN 44.10: papan partikel & sejenisnya dari kayu ATAU BAHAN BERKAYU LAIN (mis. ampas tebu, bambu, serat tanaman lain).",
    "44.11": "EN 44.11: papan serat dari kayu ATAU BAHAN BERKAYU LAIN, diikat resin atau tidak.",
    "44.12": "EN 44.12: kayu lapis, panel venir, dan kayu berlapis sejenis.",
    "47.06": "EN 47.06: pulp dari serat kertas daur ulang atau dari bahan berserat selulosa lain selain kayu (mis. bambu, ampas tebu, jerami, serat sawit)."
  };
  // penjelasan EN khusus per produk (melengkapi catatan per pos)
  D.enItem = {
    cpo: "Menurut EN 15.11, CPO tetap 15.11 walau ALB-nya tinggi selama masih didominasi trigliserida. Subpos 1511.10 'minyak kasar' = belum dimurnikan.",
    rbdpo: "Rafinasi (degumming, bleaching, deodorisasi) hanya memurnikan, trigliserida tidak dimodifikasi kimia (EN 15.11) → tetap 15.11, subpos 'lain-lain' 1511.90.",
    olein: "EN 15.11 tegas memasukkan fraksi yang diperoleh dengan kristalisasi fraksional. Olein tidak dimodifikasi kimia → 15.11.",
    stearin: "Sama dengan olein: fraksi fisik → 15.11 (EN 15.11).",
    pfad: "EN 38.23 secara tegas menyebut distilat asam lemak dari distilasi vakum dengan uap sebagai bagian pemurnian minyak, dicirikan ALB tinggi → 38.23 (BTKI: 3823.19.20). Catatan 1(e) Bab 15 mengeluarkan asam lemak dari Bab 15.",
    "acid-oil": "EN 38.23 menyebut acid oil dari pemurnian = hasil penguraian soap-stock dengan asam mineral → 3823.19 (BTKI 3823.19.19). Bukan 15.22: EN 15.22 mengecualikannya.",
    soapstock: "Catatan 4 Bab 15 menyebut soap-stock secara tegas di 15.22.",
    "glycerin-pitch": "Catatan 4 Bab 15: glycerol pitch → 15.22.",
    "fa-pitch": "Catatan 4 Bab 15: stearin pitch (pitch asam lemak) → 15.22.",
    bfad: "Tidak disebut tegas dalam EN. Bila karakter utamanya residu (gliserida + bahan tak tersabunkan) → analog 'residu pengolahan zat lemak' 15.22 (Catatan 4 Bab 15). Bila ALB dominan → EN 38.23 (asam lemak industri). Penentu: uji lab (KUMHS 3(b)).",
    "crude-glycerin": "EN 15.20: gliserol kasar dari biodiesel/splitting tetap 15.20 bila kemurniannya < 95% (berat kering).",
    "refined-glycerin": "EN 15.20 & 29.05: gliserol ≥ 95% (berat kering) → 2905.45.",
    fame: "Catatan 7 Bab 38 & EN 38.26: metil ester asam lemak yang dipakai sebagai bahan bakar = biodiesel → 38.26, apa pun bahan minyaknya.",
    "me-oleo": "Metil ester yang BUKAN untuk bahan bakar tidak memenuhi definisi biodiesel (Catatan 7 Bab 38). Campuran → 38.24; senyawa tunggal murni → Bab 29.",
    "fatty-matter": "Tidak disebut tegas dalam Catatan Bab 15/EN 15.22. Bila asam lemak dominan → EN 38.23 (asam lemak industri). Bila residu non-lemak dominan → 15.22. Penentu: uji lab.",
    hydrofat: "EN 15.16: lemak yang dihidrogenasi (penuh atau parsial) tetap 15.16 selama tidak diolah lebih lanjut (mis. ditekstur atau dicampur menjadi olahan 15.17).",
    "hydro-pfad": "PFAD adalah asam lemak (38.23). Hidrogenasi asam lemak TIDAK memindahkannya ke 15.16 karena 15.16 hanya untuk LEMAK/MINYAK (trigliserida): Catatan 1(e) Bab 15 mengeluarkan asam lemak. Tetap 38.23 (mis. 3823.11 bila menjadi asam stearat industri).",
    interesterified: "EN 15.16 menyebut lemak yang diinteresterifikasi, selama modifikasinya melibatkan satu jenis lemak atau minyak. Interesterifikasi bersama dari lebih dari satu jenis (misalnya stearin sawit dengan minyak inti sawit) masuk 15.17 menurut EN 15.16 dan 15.17.",
    "re-esterified": "EN 15.16 menyebut lemak re-esterifikasi (sintesis langsung gliserol + asam lemak).",
    mct: "MCT adalah trigliserida hasil esterifikasi gliserol + asam C8–C10 → analog lemak re-esterifikasi (EN 15.16). Bila dianggap senyawa tunggal (mis. trikaprilin murni) → Bab 29.",
    margarine: "EN 15.17 menyebut margarin (termasuk margarin cair) secara tegas.",
    ivo: "Catatan 3 Bab 15: minyak yang hanya tidak layak pangan/didenaturasi tetap di pos minyak asalnya. IVO = minyak sawit yang dimurnikan sebagian → 15.11, bukan 15.18.",
    uco: "Minyak jelantah teroksidasi/terpolimerisasi selama penggorengan dan sering campuran berbagai minyak → 15.18 (dimodifikasi kimia oleh panas / campuran tak dapat dimakan).",
    "green-diesel": "Bukan ester → tidak memenuhi definisi biodiesel (Catatan 7 Bab 38). Hidrokarbon parafin yang setara solar; praktik umum 2710.19, walau Catatan 2 Bab 27 tentang 'minyak bumi' masih diperdebatkan untuk bahan non-fosil.",
    pke: "EN 23.06: bungkil hasil pengempaan/ekstraksi inti sawit → 2306.60.",
    "pome-oil": "Pos 23.06 hanya untuk residu PADAT (EN 23.06). POME oil berupa minyak → 15.11 bila trigliserida dominan, 38.23 bila ALB dominan.",
    "soap-noodle": "EN 34.01: sabun dalam bentuk serpih, butiran, noodle → 3401.20.",
    mes: "Catatan 3 Bab 34 (uji zat aktif permukaan). MES adalah anionik, bukan LAS → 3402.39 (HS 2022).",
    "fatty-alcohol": "EN 38.23: alkohol lemak industri (campuran) → 3823.70. Kemurnian ≥ 90% → 2905.1x.",
    "stearic-acid": "EN 38.23: asam stearat komersial (campuran C16/C18) → 3823.11. Kemurnian ≥ 90% → 2915.70.",
    "palmitic-acid": "EN 38.23: asam palmitat ≥ 90% → 2915.70 (Bab 29).",
    "oleic-acid": "EN 38.23: asam oleat industri → 3823.12; kemurnian ≥ 85% → 2916.15.",
    carotene: "Karotenoid sebagai pewarna → EN 32.03 (zat warna nabati). Bila dipasarkan sebagai provitamin A (konsentrat) dapat dipertimbangkan 29.36: Permenperin memakai 2936.21.",
    "vit-e": "EN 29.36 mencakup konsentrat alami vitamin → 2936.28 (vitamin E & turunannya).",
    "palm-wax": "Stearin terhidrogenasi saja → 15.16 (EN 15.16). Bila sudah diolah/dicampur menjadi lilin olahan → 34.04 (EN 34.04). Bukan lilin nabati alami 15.21.",
    "pks-shell": "Cangkang mentah → produk nabati 14.04 (BTKI 1404.90.91). Setelah dikarbonisasi → arang 44.02.",
    "shell-charcoal": "EN 44.02 menyebut tegas arang tempurung/biji (nut charcoal) → 4402.20.",
    "activated-carbon": "EN 38.02: karbon yang diaktifkan → 3802.10.",
    sbe: "Tanah pemucat bekas berminyak = residu pengolahan zat lemak (Catatan 4 Bab 15, EN 15.22) selama minyak masih bermakna.",
    blend: "Catatan 7 Bab 38: campuran biodiesel dengan solar < 70% minyak bumi tetap 38.26; ≥ 70% → 2710.20."
  };
}());
