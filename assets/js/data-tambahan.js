/*
 * DATA TAMBAHAN: produk turunan & proses lanjutan
 * ------------------------------------------------------------
 * Dimuat setelah data-proses.js. Format produk sama dengan data-turunan.js
 * (n, a, k, g, s, an, w, u, pr, hs, hn, b, cf, pm, cm, why, dk, dc).
 * Kolom pm berisi pembanding Permenperin 32/2024 bila produknya tercantum.
 */
(function () {
  const D = window.FAME_DATA;
  const AOCS = "Lai, Tan & Akoh (eds.), Palm Oil: Production, Processing, Characterization, and Uses (AOCS Press, 2012)";
  const NT = "– (tidak tercantum)";

  /* ================= PRODUK BARU ================= */
  const NEW = {
    /* ---------- RAFINASI ---------- */
    dbpo: { n: "Minyak Sawit Degummed & Bleached (DBPO)", a: "Degummed Bleached Palm Oil · bleached palm oil", k: "antara", g: "rafinasi", s: "DBPO",
      an: "CPO yang sudah 'dijernihkan', tetapi belum 'dihilangkan baunya'.",
      w: "Minyak hasil degumming + pemucatan, tepat sebelum masuk deodorizer. Getah, logam, sabun, dan sebagian pigmen sudah tersaring, tetapi ALB (±3–5%), bau, dan karoten yang belum terurai panas masih ada. Umumnya langsung diumpankan ke deodorizer; bila dijual sebagai bahan bakar dikenal sebagai IVO.",
      u: "Umpan deodorisasi (→ RBDPO + PFAD); bahan baku HVO/SAF dan oleokimia.", pr: "degum",
      hs: "1511.90.20 (umumnya) / 1511.10.00", hn: "Sudah dipucatkan → bukan lagi minyak mentah, masuk 1511.90.20, satu-satunya pos tarif di 1511.90 untuk minyak utuh yang bukan fraksi. ALB yang masih tinggi tidak membuatnya mentah. Bila hanya di-degum tanpa pemucatan, lihat PMO tanpa getah (II.07), yang di lampiran Permenperin 32/2024 tercantum di 1511.10.00.",
      b: "KUMHS 1 & 6. Catatan Penjelasan Subpos 1511.10 merujuk Catatan Penjelasan Subpos 1507.10, yang mengecualikan penyaringan dengan adsorpsi dari arti 'mentah'. Pemucatan dengan tanah pemucat adalah penyaringan adsorpsi dan mengubah warna.", cf: "sedang",
      pm: NT, cm: "na", dk: [], dc: ["1511.90.20", "1511.10.00"] },
    npo: { n: "Minyak Sawit Netral (NPO / NBDPO)", a: "Neutralised Palm Oil · Neutralised Bleached Deodorised Palm Oil", k: "antara", g: "rafinasi", s: "NPO / NBDPO",
      an: "Minyak yang ALB-nya 'disabunkan' dengan soda lalu dibuang: jalur rafinasi kimia.",
      w: "Hasil rafinasi KIMIA: ALB dinetralkan NaOH dan dipisah sebagai soap stock, lalu minyak netral (NPO) dicuci, dipucatkan, dan dideodorisasi pada suhu lebih rendah → NBDPO. Mutu akhirnya setara RBDPO.",
      u: "Minyak goreng & bahan pangan bila CPO bermutu khusus atau pembeli meminta rafinasi kimia; bahan lemak bayi (suhu deodorisasi lebih rendah → 3-MCPD/GE lebih rendah).", pr: "neutral",
      hs: "1511.90.20", hn: "Minyak sawit yang dimurnikan (cara kimia atau fisik tidak membedakan pos).", b: "KUMHS 1 & 6: teks pos 15.11 'dimurnikan maupun tidak, tetapi tidak dimodifikasi secara kimia'. Netralisasi hanya membuang ALB; trigliseridanya tidak diubah.", cf: "tinggi",
      pm: NT, cm: "na", dk: ["1511.90.20"] },

    /* ---------- INTI ---------- */
    pkm: { n: "Bungkil Inti Sawit Ekstraksi Pelarut (PKM)", a: "Palm Kernel Meal (solvent extracted)", k: "samping", g: "inti", s: "PKM",
      an: "Ampas inti sawit yang minyaknya sudah 'dicuci habis' dengan pelarut.",
      w: "Bungkil hasil ekstraksi heksana atas PKE atau inti yang sudah dipres. Sisa minyak tinggal ±1–2% (PKE expeller ±8–10%), protein sedikit lebih tinggi.",
      u: "Pakan ternak (ruminansia, unggas dalam porsi terbatas), bahan bakar biomassa.", pr: "kernel",
      hs: "2306.60.10 / .90", hn: "Bungkil & residu PADAT ekstraksi minyak inti sawit, sama dengan PKE; cara ekstraksi tidak mengubah pos.", b: "KUMHS 1 & 6: teks pos 23.06; EN 23.06 mencakup bungkil hasil pengempaan, ekstraksi pelarut, atau sentrifugasi.", cf: "tinggi",
      pm: "ex 2306.60.10 (PKE/PKM)", cm: "sama", dk: ["2306.60"] },

    /* ---------- PANGAN ---------- */
    "bakery-fat": { n: "Lemak Roti & Pastry (Bakery / Puff Pastry Fat)", a: "Bakery fat, pastry margarine, roll-in fat", k: "utama", g: "pangan", s: "Lemak roti",
      an: "Lemak 'lentur' yang bisa dilipat-lipat di adonan croissant tanpa meleleh.",
      w: "Campuran stearin, PMF, olein, dan/atau lemak IE/terhidrogenasi dengan kurva leleh khusus (padat & plastis pada suhu kerja, meleleh di mulut). Bisa 100% lemak (shortening roti) atau emulsi seperti margarin (pastry margarine).",
      u: "Roti, kue, croissant, puff pastry, biskuit, krim isian.", pr: "blend",
      hs: "1517.90.90 / 1517.90.4x · 1517.10", hn: "Campuran fraksi/lemak BERBEDA jenis atau olahan (emulsi, ditekstur) → 15.17. Bentuk margarin pastry → 1517.10. Bila hanya SATU fraksi sawit tanpa olahan apa pun → tetap 1511.90.",
      b: "Teks pos 15.17 & EN 15.17: campuran/olahan lemak pangan, termasuk lemak yang ditekstur (texturised). Campuran fraksi dari minyak yang SAMA tidak disebut 15.17 → tetap pos minyak asalnya.", cf: "sedang",
      pm: "ex 1517.90.90 (Functional Fats: Bakery Fat)", cm: "sebagian", why: "Sejalan untuk produk campuran/olahan. Tetapi lemak roti berupa satu fraksi sawit saja (mis. stearin lunak) tanpa olahan seharusnya tetap 1511.90.",
      dk: ["1517.90.90"], dc: ["1517.90.4x", "1517.10"] },
    "frying-fat": { n: "Lemak Goreng Industri (Frying Fat)", a: "Industrial frying fat / frying oil", k: "utama", g: "pangan", s: "Lemak goreng",
      an: "Minyak 'tahan banting' untuk menggoreng mi instan & keripik ribuan kali.",
      w: "Biasanya olein + stearin sawit (atau RBDPO) dengan titik leleh ±33–40 °C, sering ditambah antioksidan (TBHQ) dan antibusa. Stabil terhadap oksidasi karena lemak jenuh tinggi.",
      u: "Penggorengan mi instan, keripik, makanan ringan, restoran cepat saji.", pr: "blend",
      hs: "1511.90.3x / 1511.90.20 · 1517.90.90", hn: "Bila hanya campuran fraksi minyak sawit (olein + stearin) → tetap 1511.90 (fraksi minyak yang SAMA). Bila dicampur minyak lain/lemak terhidrogenasi → 1517.90.",
      b: "Teks pos 15.17 hanya menyebut campuran 'fraksi lemak/minyak yang BERBEDA'. Bahan tambahan sedikit (antioksidan) tidak mengubah karakter minyak, KUMHS 3(b).", cf: "sedang",
      pm: "ex 1517.90.90 (Functional Fats: Frying Fat)", cm: "beda", why: "Lemak goreng berbasis sawit umumnya hanya campuran olein + stearin sawit. Menurut teks pos 15.17, campuran fraksi dari minyak yang SAMA tidak masuk 15.17: tetap 1511.90.",
      dk: [], dc: ["1511.90.20", "1517.90.90"] },
    "coating-fat": { n: "Lemak Coating, Filling & Es Krim (berbasis inti sawit)", a: "Lauric coating fat, filling fat, ice cream fat", k: "utama", g: "pangan", s: "Lemak coating",
      an: "Lemak yang keras-renyah di suhu ruang tetapi langsung lumer di mulut, rahasia lapisan cokelat es krim.",
      w: "Lemak laurik (PKO, PK stearin, terhidrogenasi/IE) atau campurannya dengan kurva leleh curam (titik leleh ±30–37 °C). Untuk lapisan cokelat, isian wafer/biskuit, es krim, dan whipping cream nabati.",
      u: "Coating cokelat compound, isian biskuit & wafer, es krim nabati (frozen dessert), krim kocok.", pr: "blend",
      hs: "1517.90.90 · 1516.20.35 / .47 · 1513.29.91", hn: "Campuran beberapa lemak (mis. PK stearin + PKO terhidrogenasi) → 1517.90. Satu lemak terhidrogenasi saja → 1516.20. Satu fraksi inti sawit tanpa modifikasi → 1513.29.",
      b: "Teks pos 15.13, 15.16 & 15.17; EN 15.16 (lemak terhidrogenasi tetap 15.16 selama tidak diolah lebih lanjut, mis. ditekstur).", cf: "sedang",
      pm: "ex 1517.90.90 (PKO-based Functional Fats)", cm: "sebagian", why: "Sejalan untuk campuran. Bila berupa satu lemak terhidrogenasi atau satu fraksi PKO saja, pos yang tepat 1516.20 atau 1513.29.",
      dk: ["1517.90.90"], dc: ["1516.20.35", "1513.29.91"] },
    opo: { n: "Lipid Terstruktur OPO (lemak susu formula bayi)", a: "1,3-dioleoil-2-palmitoil gliserol · sn-2 palmitate", k: "utama", g: "pangan", s: "OPO",
      an: "Lemak sawit 'ditata ulang' supaya susunannya meniru lemak ASI.",
      w: "Trigliserida dengan asam palmitat di posisi tengah (sn-2) dan asam oleat di kedua ujung, seperti lemak air susu ibu. Dibuat dari stearin sawit kaya tripalmitin + asam oleat dengan lipase spesifik posisi 1,3 (asidolisis enzimatis), lalu dimurnikan.",
      u: "Susu formula bayi (penyerapan lemak & kalsium lebih baik, feses lebih lunak).", pr: "interest",
      hs: "1516.20.54", hn: "Lemak yang diinteresterifikasi/re-esterifikasi secara enzimatis → 1516.20.", b: "EN 15.16: lemak yang diinteresterifikasi atau direesterifikasi, dimurnikan maupun tidak, tetapi tidak diolah lebih lanjut.", cf: "tinggi",
      pm: "ex 1516.20.54 (Inter-esterified Oil and Fats)", cm: "sama", dk: ["1516.20"] },
    "filled-milk": { n: "Susu Bubuk Berlemak Nabati (Fat-Filled Milk Powder)", a: "Fat-filled milk powder (FFMP)", k: "utama", g: "pangan", s: "Susu berlemak nabati",
      an: "Susu skim yang lemak susunya diganti minyak sawit, lalu dikeringkan.",
      w: "Susu skim + olein sawit (±26–28% lemak) yang dihomogenisasi lalu dikeringkan semprot. Lebih murah daripada susu bubuk penuh dan lebih tahan simpan.",
      u: "Susu bubuk rumah tangga, bahan roti & minuman, bantuan pangan.", pr: "blend",
      hs: "1901.90", hn: "Olahan pangan dari produk susu yang lemak susunya diganti lemak lain.", b: "EN 04.02 & 19.01: susu yang lemak susunya diganti lemak nabati bukan lagi produk Bab 4 → olahan pangan 19.01.", cf: "sedang",
      pm: NT, cm: "na", dk: ["1901.90"] },
    "compound-choc": { n: "Cokelat Compound", a: "Compound chocolate / compound coating", k: "utama", g: "pangan", s: "Cokelat compound",
      an: "'Cokelat' yang lemak kakaonya diganti lemak inti sawit, tidak perlu tempering.",
      w: "Campuran CBS/CBR, bubuk kakao, gula, susu bubuk, dan emulsifier (lesitin) yang digiling halus lalu di-conching. Tidak perlu tempering seperti cokelat asli, sehingga cocok untuk pelapis industri.",
      u: "Pelapis biskuit, wafer, es krim, kue; cokelat batangan ekonomis.", pr: "formula",
      hs: "1806.20 / 1806.90", hn: "Olahan pangan mengandung kakao. Curah > 2 kg (blok, cair) → 1806.20; batangan/eceran → 1806.3x/1806.90.", b: "Teks pos 18.06 & EN 18.06: cokelat dan olahan pangan lain yang mengandung kakao, termasuk yang lemak kakaonya diganti lemak lain.", cf: "tinggi",
      pm: NT, cm: "na", dk: ["1806.20", "1806.90"] },

    /* ---------- OLEOKIMIA DASAR ---------- */
    "myristic-acid": { n: "Asam Miristat (C14)", a: "Myristic acid · tetradecanoic acid", k: "utama", g: "oleo", s: "Asam miristat",
      an: "Asam lemak 'tengah' dari minyak inti sawit: sumber busa lembut di sabun & sampo.",
      w: "Fraksi C14 hasil fraksinasi asam lemak inti sawit (PKO mengandung ±15–17% C14). Dijual murni ≥ 95–99%.",
      u: "Sabun & pembersih wajah, IPM (isopropil miristat), kosmetik, perisa.", pr: "fadist",
      hs: "2915.90 / 3823.19.90", hn: "Kemurnian ≥ 90% (berat kering) → asam monokarboksilat jenuh lain 2915.90. Di bawah itu → asam lemak industri 3823.19.90.",
      b: "EN 38.23: asam lemak dengan kemurnian ≥ 90% dikecualikan dari 38.23 → Bab 29. Teks subpos 2915.90.", cf: "tinggi",
      pm: "ex 2915.90.20 (Lauric-based Fatty Acid)", cm: "sama", dk: [], dc: ["2915.90", "3823.19.90"] },
    ech: { n: "Epiklorohidrin Bio (dari Gliserin)", a: "Bio-epichlorohydrin · 1-kloro-2,3-epoksipropana", k: "utama", g: "oleo", s: "Epiklorohidrin",
      an: "Gliserin diubah menjadi bahan baku resin epoksi, dulu hanya dibuat dari propilena minyak bumi.",
      w: "Dibuat dengan proses GTE (glycerol-to-epichlorohydrin): gliserin + HCl → diklorohidrin, lalu ditutup cincinnya dengan NaOH. Secara kimia identik dengan epiklorohidrin fosil.",
      u: "Resin epoksi (cat, perekat, komposit), resin penukar ion, bahan kimia kertas.", pr: "glyderiv",
      hs: "2910.30", hn: "Senyawa tunggal yang tersebut namanya di subpos.", b: "KUMHS 1 & 6: teks subpos 2910.30 '1-kloro-2,3-epoksipropana (epiklorohidrin)'; asal bahan tidak berpengaruh.", cf: "tinggi",
      pm: NT, cm: "na", why: "Tidak tercantum; Permenperin hanya punya kelompok umum 'Bio Fine Chemical' (ex 3824.99.99), padahal epiklorohidrin adalah senyawa tunggal Bab 29.", dk: ["2910.30"] },
    "bio-pg": { n: "Propilena Glikol Bio (1,2-Propanadiol)", a: "Bio-propylene glycol · MPG", k: "utama", g: "oleo", s: "Propilena glikol",
      an: "Gliserin 'dilepas' satu oksigennya dengan hidrogen → cairan pelarut serbaguna.",
      w: "Hasil hidrogenolisis gliserin dengan katalis tembaga. Identik dengan propilena glikol dari minyak bumi; mutu USP untuk pangan & farmasi.",
      u: "Pelarut perisa & obat, humektan kosmetik, cairan antibeku, resin poliester tak jenuh.", pr: "glyderiv",
      hs: "2905.32", hn: "Senyawa tunggal: propilena glikol (propana-1,2-diol).", b: "Teks subpos 2905.32; Catatan 1 Bab 29 (senyawa tunggal yang ditentukan secara kimia).", cf: "tinggi",
      pm: NT, cm: "na", dk: ["2905.32"] },
    triacetin: { n: "Triasetin (Gliserol Triasetat)", a: "Triacetin · glyceryl triacetate", k: "utama", g: "oleo", s: "Triasetin",
      an: "Gliserin yang ketiga 'tangannya' memegang asam asetat (cuka).",
      w: "Ester gliserol dengan asam asetat (asetilasi). Cair bening, larut air sebagian.",
      u: "Plastisizer filter rokok, pelarut perisa pangan, humektan, aditif bahan bakar.", pr: "glyderiv",
      hs: "2915.39", hn: "Ester asam asetat lainnya.", b: "Teks subpos 2915.39 (ester asam asetat selain yang dirinci); Catatan 1 Bab 29.", cf: "tinggi",
      pm: NT, cm: "na", dk: ["2915.39"] },

    /* ---------- OLEOKIMIA TURUNAN ---------- */
    azelaic: { n: "Asam Azelat & Asam Pelargonat", a: "Azelaic acid (C9 diasam) · pelargonic/nonanoic acid", k: "utama", g: "turunan", s: "Asam azelat",
      an: "Asam oleat 'digunting' tepat di tengah menjadi dua potongan C9.",
      w: "Hasil ozonolisis asam oleat: asam azelat (asam dikarboksilat 9 karbon) dan asam pelargonat (asam monokarboksilat 9 karbon).",
      u: "Azelat: poliamida/nilon khusus, plastisizer, pelumas, obat jerawat. Pelargonat: herbisida bio, ester pelumas, perisa.", pr: "ozon",
      hs: "2917.13 · 2915.90", hn: "Asam azelat, garam & esternya → 2917.13. Asam pelargonat → 2915.90.", b: "Teks subpos 2917.13 (asam azelat, asam sebasat, garam & esternya); Catatan 1 Bab 29.", cf: "tinggi",
      pm: NT, cm: "na", dk: ["2917.13"], dc: ["2915.90"] },
    sles: { n: "SLES (Natrium Lauril Eter Sulfat)", a: "Sodium laureth sulfate · AES", k: "utama", g: "turunan", s: "SLES",
      an: "SLS yang 'dilembutkan' dengan rantai etilena oksida: busa melimpah tapi lebih ramah kulit.",
      w: "Alkohol lemak C12–14 dietoksilasi (2–3 mol EO) lalu disulfasi SO₃ dan dinetralkan NaOH. Dijual sebagai pasta ±70% atau larutan ±28%.",
      u: "Sampo, sabun cair, sabun cuci piring, deterjen cair.", pr: "surfak",
      hs: "3402.39", hn: "Zat aktif permukaan organik anionik selain LAS.", b: "Catatan 3 Bab 34 (definisi zat aktif permukaan); teks subpos 3402.39 (HS 2022: 3402.31 khusus LAS).", cf: "tinggi",
      pm: "3402.39.90 (Biosurfactant)", cm: "sama", dk: ["3402.39"] },
    apg: { n: "Alkil Poliglukosida (APG)", a: "Alkyl polyglucoside · decyl/lauryl glucoside", k: "utama", g: "turunan", s: "APG",
      an: "Surfaktan '100% nabati': ekor dari alkohol lemak sawit, kepala dari gula.",
      w: "Alkohol lemak C8–C16 direaksikan dengan glukosa (katalis asam) → glikosida. Surfaktan non-ionik yang sangat lembut dan mudah terurai.",
      u: "Sampo bayi, pembersih wajah, sabun cuci piring ramah lingkungan, agrokimia.", pr: "surfak",
      hs: "3402.42", hn: "Zat aktif permukaan organik non-ionik.", b: "Catatan 3 Bab 34; teks subpos 3402.42.", cf: "tinggi",
      pm: "3402.42.90 (Biosurfactant)", cm: "sama", dk: ["3402.42"] },
    esterquat: { n: "Esterquat (Pelembut Kain Kationik)", a: "TEA-esterquat · dialkil ester ammonium", k: "utama", g: "turunan", s: "Esterquat",
      an: "Surfaktan bermuatan positif yang 'menempel' di serat kain dan membuatnya lembut.",
      w: "Asam lemak (stearin/PFAD terdistilasi) diesterifikasi dengan trietanolamina, lalu dikuaternisasi dengan dimetil sulfat. Gugus ester membuatnya mudah terurai di lingkungan.",
      u: "Pelembut & pewangi pakaian, kondisioner rambut.", pr: "amina",
      hs: "3402.41", hn: "Zat aktif permukaan organik kationik.", b: "Catatan 3 Bab 34; teks subpos 3402.41.", cf: "tinggi",
      pm: "3402.41.00 (Biosurfactant)", cm: "sama", dk: ["3402.41"] },
    capb: { n: "Betain Amfoterik (CAPB / LAPB)", a: "Cocamidopropyl / lauramidopropyl betaine", k: "utama", g: "turunan", s: "Betain (CAPB)",
      an: "Surfaktan 'dua muatan' yang menenangkan iritasi dari surfaktan lain.",
      w: "Asam laurat/asam lemak inti sawit + DMAPA → amidoamina, lalu direaksikan dengan natrium monokloroasetat → betain. Dijual sebagai larutan ±30%.",
      u: "Sampo, sabun mandi cair, pasta gigi, sebagai surfaktan sekunder pengental & pelembut.", pr: "amina",
      hs: "3402.49", hn: "Zat aktif permukaan organik lain (amfoterik).", b: "Catatan 3 Bab 34; teks subpos 3402.49.", cf: "tinggi",
      pm: "3402.49.90 (Biosurfactant)", cm: "sama", dk: ["3402.49"] },
    sorbitan: { n: "Ester Sorbitan & Polisorbat (Span / Tween)", a: "Sorbitan monostearate/oleate · polysorbate 60/80", k: "utama", g: "turunan", s: "Span / Tween",
      an: "Pengemulsi 'pasangan': Span suka minyak, Tween suka air, dicampur agar emulsi stabil.",
      w: "Asam lemak (stearat, oleat, laurat) diesterifikasi dengan sorbitol → ester sorbitan (Span). Bila dietoksilasi lagi → polisorbat (Tween).",
      u: "Emulsifier pangan (es krim, roti), kosmetik, farmasi, agrokimia.", pr: "ester",
      hs: "3402.42 / 3824.99.99", hn: "Bila memenuhi uji zat aktif permukaan Catatan 3 Bab 34 (umumnya Tween) → non-ionik 3402.42. Span yang sangat lipofilik bisa tidak lolos uji → 3824.99.",
      b: "Catatan 3 Bab 34 menetapkan uji: larutan 0,5% pada 20 °C harus membentuk larutan/emulsi stabil dan menurunkan tegangan permukaan air hingga ≤ 4,5 × 10⁻² N/m.", cf: "uji",
      pm: NT, cm: "na", dk: [], dc: ["3402.42", "3824.99.99"] },
    "metallic-soap": { n: "Sabun Logam (Kalsium, Seng, Magnesium Stearat)", a: "Metallic stearates", k: "utama", g: "turunan", s: "Sabun logam",
      an: "'Sabun' yang tidak berbusa dan tidak larut air, dipakai sebagai pelicin bubuk.",
      w: "Garam asam stearat/palmitat dengan logam selain natrium/kalium (Ca, Zn, Mg, Al). Berupa bubuk putih halus, licin, tidak larut air.",
      u: "Pelumas & penstabil PVC, pelepas cetakan karet, pelicin tablet farmasi, aditif kosmetik bedak, kedap air beton.", pr: "logam",
      hs: "2915.70.30 / 3824.99.99", hn: "Dari asam stearat/palmitat murni (≥ 90%) → garam asam palmitat/stearat 2915.70. Dari campuran asam lemak teknis → produk kimia 3824.99. BUKAN sabun 34.01.",
      b: "EN 34.01 mengecualikan sabun logam (selain logam alkali) yang tidak larut air → Bab 29 atau 38.24. Catatan 1 Bab 29: harus senyawa tunggal.", cf: "uji",
      pm: NT, cm: "na", dk: [], dc: ["2915.70.30", "3824.99.99"] },
    "calcium-stearate": { n: "Kalsium Stearat", a: "Calcium stearate · Ca stearate · E470a", k: "utama", g: "turunan", s: "Kalsium stearat",
      an: "Bedak licin dari asam stearat yang 'diikat' kapur: tidak larut air dan tidak berbusa.",
      w: "Garam kalsium asam stearat, Ca(C₁₇H₃₅COO)₂. Dari sawit, bahannya asam stearat hasil pemecahan (splitting) stearin atau PFAD yang sudah dihidrogenasi, lalu didistilasi. Asam stearat itu direaksikan dengan kapur (CaO atau Ca(OH)₂) secara fusi, atau sabun natriumnya diendapkan dengan kalsium klorida. Bubuk putih halus, kalsium ±6,6%, meleleh ±150 °C. Asam stearat sawit komersial umumnya campuran C16 dan C18, jadi produknya sebenarnya campuran kalsium stearat dan kalsium palmitat.",
      u: "Pelumas dan penangkap asam pada PVC dan plastik poliolefin, pelepas cetakan karet, pelicin tablet farmasi, antikempal pangan (E470a), pelapis kertas, kedap air beton, gemuk (grease).", pr: "logam",
      hs: "2915.70.30 / 3824.99.99", hn: "Dari asam stearat ≥ 90% → garam asam stearat 2915.70.30. Dari asam stearat/palmitat teknis (campuran) → 3824.99.99. Bukan sabun 34.01, karena kalsium bukan logam alkali. Kedua kode tidak tercantum di lampiran bea keluar (PMK 68/2025) maupun pungutan ekspor (PMK 9/2026).",
      b: "EN 34.01 mengecualikan sabun logam non-alkali yang tidak larut air; EN 29.15 mencakup garam asam stearat bila senyawa tunggal; campuran masuk 38.24.", cf: "uji",
      pm: NT, cm: "na", dk: [], dc: ["2915.70.30", "3824.99.99"] },
    "bypass-fat": { n: "Lemak Bypass Rumen (Kalsium Sabun Sawit / Prill Palmitat)", a: "Rumen bypass fat · calcium salts of palm fatty acids (CSPFA)", k: "utama", g: "turunan", s: "Lemak bypass",
      an: "Lemak 'berbaju besi' yang lolos dari perut pertama sapi lalu dicerna di usus.",
      w: "Dua jenis: (1) sabun kalsium dari PFAD (lemak ±82–85%, Ca ±8–9%); (2) prill asam palmitat atau lemak terhidrogenasi (C16 tinggi, titik leleh ±58–62 °C). Tidak larut di rumen sehingga tidak mengganggu bakteri pencerna serat.",
      u: "Pakan sapi perah & potong: menaikkan energi, produksi & lemak susu.", pr: "logam",
      hs: "2309.90 / 3824.99.99 / 3823.19.90", hn: "Diformulasikan & dikemas khusus pakan (mis. ditambah vitamin/mineral) → olahan pakan 2309.90. Sabun kalsium asam lemak tanpa tambahan → produk kimia 3824.99. Prill asam lemak/asam palmitat → 3823.1x atau 2915.70 bila ≥ 90%.",
      b: "EN 23.09 (olahan untuk makanan hewan); EN 34.01 (sabun logam non-alkali dikecualikan); Catatan 1(e) Bab 15 (asam lemak keluar dari Bab 15).", cf: "uji",
      pm: NT, cm: "na", dk: [], dc: ["2309.90", "3824.99.99", "3823.19.90"] },
    alkyd: { n: "Resin Alkid (berbasis asam lemak sawit)", a: "Alkyd resin · oil-modified polyester", k: "utama", g: "turunan", s: "Resin alkid",
      an: "'Lem' pengikat cat yang dirakit dari gliserin, asam lemak, dan anhidrida ftalat.",
      w: "Poliester termodifikasi minyak: gliserin/pentaeritritol + anhidrida ftalat + asam lemak (atau minyak lewat alkoholisis). Asam lemak sawit menghasilkan alkid non-pengering untuk cat oven & plastisizer.",
      u: "Cat oven/enamel industri, tinta cetak, pernis, plastisizer.", pr: "ester",
      hs: "3907.50", hn: "Resin alkid dalam bentuk primer (cairan, larutan, pasta).", b: "Teks subpos 3907.50; Catatan 6 Bab 39 (bentuk primer).", cf: "tinggi",
      pm: NT, cm: "na", dk: ["3907.50"] },
    candle: { n: "Lilin Sawit (Candle)", a: "Palm wax candle · pillar/container candle", k: "utama", g: "turunan", s: "Lilin batang",
      an: "Lilin yang dibuat dari stearin sawit terhidrogenasi, bukan parafin minyak bumi.",
      w: "Stearin/lilin sawit (palm wax) dicampur aditif, dilelehkan, lalu dicetak atau dituang ke wadah dengan sumbu. Membentuk kristal 'feathering' yang khas.",
      u: "Lilin hias, aromaterapi, keagamaan, penerangan darurat.", pr: "formula",
      hs: "3406.00", hn: "Lilin batang, lilin kecil dan sejenisnya.", b: "Teks pos 34.06: barang jadi (lilin bersumbu), bahan bakunya tidak berpengaruh.", cf: "tinggi",
      pm: NT, cm: "na", dk: ["3406.00"] },
    "liquid-soap": { n: "Sabun Mandi Cair & Sampo", a: "Liquid soap, body wash, shampoo", k: "utama", g: "turunan", s: "Sabun cair",
      an: "Campuran surfaktan sawit + pelembut + pewangi dalam botol.",
      w: "Larutan surfaktan (SLES, CAPB, APG, sabun kalium) dengan gliserin, pengental, pewangi, pengawet. Sampo serupa tetapi diformulasikan untuk rambut.",
      u: "Mandi, cuci tangan, keramas.", pr: "formula",
      hs: "3401.30 / 3305.10", hn: "Produk/olahan aktif permukaan untuk mencuci KULIT, cair atau krim, kemasan eceran → 3401.30. Sampo → 3305.10.", b: "Teks subpos 3401.30 & 3305.10; Catatan 3 Bab 33 (produk dalam kemasan eceran untuk pemakaian tersebut).", cf: "tinggi",
      pm: NT, cm: "na", dk: ["3401.30"], dc: ["3305.10"] },
    detergent: { n: "Deterjen (bubuk & cair)", a: "Laundry/dishwashing detergent", k: "utama", g: "turunan", s: "Deterjen",
      an: "Surfaktan + 'pembantu' (builder, enzim, pewangi) untuk mencuci baju & piring.",
      w: "Campuran surfaktan (MES, LAS, SLES, etoksilat, sabun) dengan builder (zeolit, soda abu, silikat), enzim, pemutih optik, dan pewangi. Bubuk dibuat dengan semprot-kering; cair dengan pencampuran.",
      u: "Cuci pakaian, cuci piring, pembersih rumah tangga & industri.", pr: "formula",
      hs: "3402.50 / 3402.90", hn: "Olahan pencuci dalam kemasan eceran → 3402.50; curah/lainnya → 3402.90.", b: "Teks pos 34.02 (HS 2022: 3402.50 eceran, 3402.90 lainnya); EN 34.02 (olahan pencuci berbasis surfaktan).", cf: "tinggi",
      pm: NT, cm: "na", dk: ["3402.50"], dc: ["3402.90"] },
    cosmetic: { n: "Krim & Losion Kosmetik", a: "Cream, lotion, lip balm", k: "utama", g: "turunan", s: "Krim kosmetik",
      an: "Emulsi minyak-dalam-air yang 'diresepkan' dari alkohol lemak, ester, gliserin, dan emulsifier sawit.",
      w: "Fasa minyak (setil/stearil alkohol, IPM/IPP, GMS, asam stearat, vitamin E) + fasa air (gliserin) diemulsikan panas lalu didinginkan. Banyak bahan kosmetik modern berbasis sawit.",
      u: "Pelembap, tabir surya, lipstik, krim rambut.", pr: "formula",
      hs: "3304.99", hn: "Olahan kecantikan/perawatan kulit lainnya.", b: "Teks pos 33.04; Catatan 3 Bab 33 (produk yang dikemas untuk eceran sebagai kosmetik).", cf: "tinggi",
      pm: NT, cm: "na", dk: ["3304.99"] },

    /* ---------- ENERGI ---------- */
    bioethanol: { n: "Bioetanol Generasi-2 (dari Tandan Kosong)", a: "Cellulosic ethanol · 2G ethanol", k: "utama", g: "energi", s: "Bioetanol 2G",
      an: "Alkohol bahan bakar dari 'gula' yang terkunci di serat tankos.",
      w: "Glukosa (dan xilosa) hasil hidrolisis selulosa tankos difermentasi ragi menjadi etanol, lalu didistilasi dan didehidrasi menjadi etanol bahan bakar ≥ 99,5%.",
      u: "Campuran bensin (E5–E10), pelarut, bahan kimia (etilena bio).", pr: "lignosel",
      hs: "2207.10 / 2207.20", hn: "Etanol tidak didenaturasi ≥ 80% vol → 2207.10. Didenaturasi (umum untuk bahan bakar) → 2207.20.", b: "Teks pos 22.07: etanol diklasifikasikan menurut kadar & denaturasi, bukan asal bahan bakunya.", cf: "tinggi",
      pm: NT, cm: "na", dk: ["2207.10", "2207.20"] },

    /* ---------- BIOMASSA ---------- */
    opt: { n: "Batang Sawit (Oil Palm Trunk/OPT)", a: "Oil palm trunk · OPT", k: "bahan", g: "biomassa", s: "Batang sawit",
      an: "'Kayu' dari pohon sawit tua yang ditebang saat peremajaan (±25 tahun).",
      w: "Batang setinggi ±10–15 m dari peremajaan kebun. Bagian luar lebih padat, bagian dalam lunak & sangat basah (kadar air dapat > 300% basis kering), kaya pati dan nira.",
      u: "Kayu lapis, papan, mebel, MDF, nira/gula & etanol, kompos/mulsa di kebun.", pr: "kayu",
      hs: "4403.99 / 1404.90 (uji)", hn: "Batang utuh/gelondong → praktik umum 'kayu bulat' 4403.99. Cacahan/serpih untuk energi/kompos → bisa diperlakukan sebagai produk nabati lain 1404.90. Belum ada keputusan WCO khusus batang sawit.",
      b: "EN Bab 44 (kayu & bahan berkayu); EN 14.04 (produk nabati tidak dirinci di tempat lain). Batang sawit adalah monokotil, bukan kayu sejati secara botani.", cf: "uji",
      pm: NT, cm: "na", dk: [], dc: ["4403.99", "1404.90"] },
    "palm-plywood": { n: "Kayu Lapis & Panel Batang Sawit", a: "Oil palm plywood · OPT veneer · laminated lumber", k: "utama", g: "biomassa", s: "Kayu lapis sawit",
      an: "Lembaran tipis batang sawit yang direkatkan berlapis seperti kayu lapis biasa.",
      w: "Venir hasil kupasan batang sawit, dikeringkan, diberi perekat, dikempa panas. Bisa juga dikombinasikan dengan venir kayu keras di lapisan luar.",
      u: "Panel bangunan, bekisting, mebel, kemasan.", pr: "kayu",
      hs: "4412 (subpos menurut jenis lapisan)", hn: "Kayu lapis, panel venir, dan kayu berlapis sejenis.", b: "Teks pos 44.12; Catatan subpos Bab 44 untuk jenis kayu lapisan luar.", cf: "sedang",
      pm: NT, cm: "na", dk: ["4412"] },
    fibreboard: { n: "Papan Serat (MDF) & Papan Partikel dari Biomassa Sawit", a: "MDF, particleboard from EFB/OPT fibre", k: "utama", g: "biomassa", s: "MDF / papan partikel",
      an: "Serat tankos/batang 'dilem' dan dipres menjadi papan seperti MDF kayu.",
      w: "Serat tandan kosong, pelepah, atau batang dimasak uap, digiling menjadi serat (atau dicacah menjadi partikel), dicampur resin, lalu dikempa panas.",
      u: "Mebel, panel dinding, pintu, lantai.", pr: "kayu",
      hs: "4411 / 4410", hn: "Papan serat → 44.11; papan partikel → 44.10. Kedua pos tegas mencakup 'bahan berkayu lainnya': serat sawit termasuk.", b: "Teks pos 44.10 & 44.11 ('dari kayu atau bahan berkayu lainnya').", cf: "tinggi",
      pm: NT, cm: "na", dk: ["4411", "4410"] },
    "efb-pulp": { n: "Pulp Tandan Kosong", a: "EFB pulp · non-wood pulp", k: "utama", g: "biomassa", s: "Pulp tankos",
      an: "Serat tankos 'dimasak' sampai tinggal selulosanya: bahan kertas & kemasan cetak.",
      w: "Serat tankos dimasak dengan soda/kraft untuk melarutkan lignin, dicuci, dan (opsional) diputihkan. Seratnya pendek, cocok untuk kertas tulis & kemasan cetak (molded pulp).",
      u: "Kertas, karton, kemasan cetak (wadah telur, nampan), bahan MCC.", pr: "lignosel",
      hs: "4706.92 / 4706.93", hn: "Pulp dari bahan berserat selulosa lain (bukan kayu): proses kimia → 4706.92; kombinasi mekanis-kimia → 4706.93.", b: "Teks pos 47.06 (pulp dari serat kertas daur ulang atau bahan berserat selulosa lainnya).", cf: "tinggi",
      pm: NT, cm: "na", dk: ["4706.92", "4706.93"] },
    mcc: { n: "Selulosa Mikrokristal (MCC) & Nanoselulosa", a: "Microcrystalline cellulose · cellulose nanofibre", k: "utama", g: "biomassa", s: "MCC",
      an: "Selulosa tankos yang 'dipotong' halus menjadi bubuk kristal putih.",
      w: "Pulp tankos dihidrolisis asam terkendali sehingga bagian amorf larut dan tersisa kristal selulosa; dikeringkan semprot menjadi bubuk. Nanoselulosa dibuat dengan penggilingan/oksidasi lebih lanjut.",
      u: "Pengisi tablet farmasi, pengental pangan, kosmetik, komposit.", pr: "lignosel",
      hs: "3912.90", hn: "Selulosa dalam bentuk primer, lainnya.", b: "Teks pos 39.12 & Catatan 6 Bab 39 (bentuk primer termasuk bubuk).", cf: "sedang",
      pm: NT, cm: "na", dk: ["3912.90"] },
    furfural: { n: "Furfural", a: "2-furaldehida", k: "utama", g: "biomassa", s: "Furfural",
      an: "Bahan kimia beraroma almond dari gula xilosa tankos.",
      w: "Xilosa (pentosa) dari hemiselulosa didehidrasi dengan asam pada suhu tinggi, lalu furfural dipisahkan dengan distilasi uap.",
      u: "Pelarut pemurnian pelumas, resin furan (cetakan pengecoran), bahan furfuril alkohol.", pr: "lignosel",
      hs: "2932.12", hn: "Senyawa tunggal: 2-furaldehida.", b: "Teks subpos 2932.12; Catatan 1 Bab 29.", cf: "tinggi",
      pm: NT, cm: "na", dk: ["2932.12"] },
    xylitol: { n: "Xilitol", a: "Xylitol", k: "utama", g: "biomassa", s: "Xilitol",
      an: "Pemanis 'ramah gigi' dari gula kayu tankos.",
      w: "Xilosa dihidrogenasi (katalis Ni/Ru) menjadi gula alkohol xilitol, lalu dikristalkan.",
      u: "Permen karet bebas gula, pasta gigi, pemanis diabetes.", pr: "lignosel",
      hs: "2905.49", hn: "Alkohol polihidrat lainnya (selain gliserol, sorbitol, manitol).", b: "Teks subpos 2905.49; Catatan 1 Bab 29.", cf: "tinggi",
      pm: NT, cm: "na", dk: ["2905.49"] },
    biochar: { n: "Biochar (Arang Hayati Tandan Kosong/Serat)", a: "Biochar", k: "samping", g: "biomassa", s: "Biochar",
      an: "Arang berpori dari tankos untuk 'menyuburkan' tanah dan menyimpan karbon.",
      w: "Tankos/serat dipirolisis lambat (±350–600 °C, minim oksigen). Berpori, kaya karbon stabil dan kalium.",
      u: "Pembenah tanah, campuran pupuk, penyimpan karbon (kredit karbon), bahan bakar.", pr: "biomassa",
      hs: "4402.90 / 3824.99 / 1404.90 (uji)", hn: "Pos 44.02 menyebut arang KAYU termasuk arang tempurung/biji. Tankos bukan kayu, sehingga sebagian negara memakai 44.02 secara analogi, sebagian lain pos lain. Belum seragam.",
      b: "EN 44.02 (arang kayu, termasuk arang tempurung & biji); KUMHS 4 (barang paling mirip) bila tidak ada pos yang tepat.", cf: "uji",
      pm: NT, cm: "na", dk: [], dc: ["4402.90", "1404.90"] },
    "biomass-pellet": { n: "Pelet Biomassa (Tankos/Cangkang/Serat)", a: "EFB pellet · PKS pellet", k: "samping", g: "biomassa", s: "Pelet biomassa",
      an: "Tankos dicacah, dikeringkan, lalu dipadatkan menjadi pelet seperti pelet kayu.",
      w: "Biomassa sawit dikeringkan (kadar air ≤ 10–12%), digiling, lalu dipres menjadi pelet berdiameter ±6–8 mm. Kadar kalium/klorin tinggi sehingga mutu bakarnya di bawah pelet kayu.",
      u: "Bahan bakar boiler & PLTU (co-firing), ekspor ke Jepang/Korea.", pr: "biomassa",
      hs: "ex 1404.90 (praktik) / 4401.39 (uji)", hn: "Pelet KAYU masuk 4401.31. Pelet dari bahan nabati bukan kayu umumnya diperlakukan sebagai produk nabati lain 1404.90. Sebagian importir memakai 4401.39.",
      b: "Teks subpos 4401.31 (pelet kayu); EN 14.04; Permenperin mendefinisikan cangkang 'belum diproses menjadi pelet': pelet diperlakukan berbeda.", cf: "uji",
      pm: NT, cm: "na", dk: [], dc: ["1404.90"] },
    "bunch-ash": { n: "Abu Tandan & Abu Boiler", a: "Bunch ash · boiler ash", k: "residu", g: "biomassa", s: "Abu tandan",
      an: "Abu sisa pembakaran tankos/serat, kaya kalium seperti pupuk KCl alami.",
      w: "Abu dari insinerator tankos atau boiler PKS. Kaya K₂O (abu tandan bisa ±30–40%) dan bersifat basa.",
      u: "Pupuk kalium & pengapuran di kebun, bahan semen/beton.", pr: "biomassa",
      hs: "2621.90", hn: "Terak & abu lainnya.", b: "Teks pos 26.21 (terak & abu lain, termasuk abu rumput laut). Pos 31.04 hanya mencakup pupuk kalium yang dirinci.", cf: "sedang",
      pm: NT, cm: "na", dk: ["2621.90"] },

    /* ---------- FITONUTRIEN ---------- */
    "palm-phenolics": { n: "Fenolik Sawit (Oil Palm Phenolics)", a: "Oil palm phenolics (OPP) · palm fruit juice", k: "utama", g: "fito", s: "Fenolik sawit",
      an: "'Jus' antioksidan dari cairan rebusan buah sawit yang dulu ikut terbuang.",
      w: "Ekstrak larut air dari cairan vegetasi PKS (vegetation liquor), kaya asam fenolat (hidroksitirosol, asam p-hidroksibenzoat, protokatekuat). Dipekatkan dengan membran/evaporasi.",
      u: "Suplemen antioksidan, minuman fungsional, kosmetik.", pr: "fito",
      hs: "1302.19", hn: "Sari & ekstrak nabati lainnya.", b: "Teks pos 13.02 & EN 13.02 (getah & ekstrak nabati, termasuk ekstrak yang dipekatkan).", cf: "sedang",
      pm: NT, cm: "na", dk: ["1302.19"] }
  };

  Object.entries(NEW).forEach(([id, x]) => {
    D.items[id] = {
      name: x.n, alias: x.a, cat: x.k, cluster: x.g, short: x.s, analogy: x.an, what: x.w, use: x.u, proc: x.pr,
      hs: x.hs, hsNote: x.hn, basis: x.b, conf: x.cf, perm: x.pm || "–", cmp: x.cm || "na", why: x.why, dk: x.dk || [], dc: x.dc || []
    };
  });
  // penyesuaian produk lama
  Object.assign(D.items["fatty-amine"], { proc: "amina" });
  ["glucose", "xylose", "lignin"].forEach((id) => { if (D.items[id]) D.items[id].proc = "lignosel"; });

  /* ================= PROSES BARU ================= */
  Object.assign(D.processes, {
    ozon: { name: "Ozonolisis Asam Oleat", glyph: "reactor", cluster: "turunan",
      an: "Ozon 'menggunting' asam oleat tepat di ikatan rangkapnya menjadi dua potongan 9 karbon.",
      what: "Asam oleat direaksikan dengan ozon; ozonida yang terbentuk dioksidasi lanjut dengan oksigen sehingga terbelah menjadi asam azelat (diasam C9) dan asam pelargonat (C9). Keduanya dipisah dengan distilasi dan ekstraksi air panas.",
      steps: ["Ozonolisis asam oleat", "Pembelahan oksidatif ozonida", "Distilasi asam pelargonat", "Ekstraksi & kristalisasi asam azelat"],
      cond: ["Ozonolisis ±20–40 °C", "Pembelahan oksidatif ±70–110 °C dengan O₂"],
      eq: "Asam oleat (C18:1) + O₃ + ½O₂ → asam azelat (C9, 2 gugus –COOH) + asam pelargonat (C9)",
      ins: ["oleic-acid"], outs: ["azelaic"], src: AOCS + ", Bab 20; literatur ozonolisis industri" },
    glyderiv: { name: "Konversi Gliserin (Kimia Hijau)", glyph: "reactor", cluster: "oleo",
      an: "Gliserin 'disulap' menjadi bahan kimia yang dulu hanya dibuat dari minyak bumi.",
      what: "Gliserin murni direaksikan lebih lanjut: hidrogenolisis (H₂ + katalis tembaga) → propilena glikol; hidroklorinasi dengan HCl lalu penutupan cincin dengan NaOH (proses GTE) → epiklorohidrin; asetilasi dengan asam asetat/anhidrida → triasetin.",
      steps: ["Hidrogenolisis → propilena glikol", "Hidroklorinasi → diklorohidrin", "Penutupan cincin (NaOH) → epiklorohidrin", "Asetilasi → triasetin", "Distilasi pemurnian"],
      cond: ["Hidrogenolisis ±180–220 °C, ±20–80 bar H₂, katalis Cu", "Hidroklorinasi ±100–120 °C, katalis asam karboksilat"],
      eq: "C₃H₅(OH)₃ + H₂ → CH₃CH(OH)CH₂OH + H₂O",
      ins: ["refined-glycerin", "hydrogen", "hcl"], outs: ["bio-pg", "ech", "triacetin"], src: AOCS + ", Bab 20; literatur konversi gliserol" },
    amina: { name: "Aminasi, Amidasi & Kuaternisasi", glyph: "reactor", cluster: "turunan",
      an: "Memasang 'kepala' bernitrogen pada asam lemak → surfaktan kationik & amfoterik yang lembut di kain dan kulit.",
      what: "Asam lemak + amonia → nitril → dihidrogenasi menjadi amina lemak. Asam lemak + DMAPA → amidoamina; + natrium monokloroasetat → betain (CAPB). Asam lemak + trietanolamina → ester, lalu dikuaternisasi (dimetil sulfat) → esterquat.",
      steps: ["Nitrilasi (NH₃) → nitril", "Hidrogenasi nitril → amina", "Amidasi dengan DMAPA → amidoamina", "Karboksimetilasi → betain", "Esterifikasi TEA + kuaternisasi → esterquat"],
      cond: ["Nitrilasi ±280–320 °C, katalis oksida logam", "Hidrogenasi nitril ±120–150 °C, ±20–40 bar, Ni", "Kuaternisasi ±60–90 °C"],
      eq: "R–COOH + NH₃ → R–CN + 2 H₂O;  R–CN + 2 H₂ → R–CH₂NH₂",
      ins: ["fatty-acid", "lauric-acid", "hydrogen"], outs: ["fatty-amine", "esterquat", "capb"], src: AOCS + ", Bab 20" },
    formula: { name: "Formulasi Produk Konsumen", glyph: "mixer", cluster: "turunan",
      an: "Tahap 'dapur akhir': bahan aktif sawit dicampur bahan pendukung menjadi barang yang dibeli konsumen.",
      what: "Surfaktan, ester, alkohol lemak, gliserin, dan lemak dicampur bahan pendukung (builder, pewangi, pengental, pengawet, gula/kakao), lalu dibentuk: dikeringkan semprot (deterjen bubuk), diemulsikan (krim), dicetak (lilin), atau digiling halus & di-conching (cokelat compound).",
      steps: ["Penimbangan bahan aktif & pendukung", "Pencampuran / emulsifikasi", "Homogenisasi; atur pH & kekentalan", "Pembentukan: semprot-kering, cetak, isi kemasan", "Uji mutu produk akhir"],
      cond: ["Emulsi kosmetik: fasa minyak & air ±70–80 °C", "Cokelat compound: partikel < ±25 µm"],
      ins: ["mes", "sls", "sles", "ethoxylate", "apg", "capb", "alkyl-ester", "pure-foh", "refined-glycerin", "gms", "palm-wax", "cbs"], outs: ["detergent", "liquid-soap", "cosmetic", "candle", "compound-choc"], src: "Praktik industri formulasi; " + AOCS + ", Bab 19 & 20" },
    logam: { name: "Sabun Logam & Lemak Bypass", glyph: "mixer", cluster: "turunan",
      an: "Asam lemak 'diikat' kalsium atau seng menjadi butiran/bubuk yang tidak larut air.",
      what: "Rute fusi: asam lemak (PFAD/asam stearat) + oksida/hidroksida logam (CaO, ZnO, Mg(OH)₂) + sedikit air; reaksi eksotermis menghasilkan sabun logam yang mengering menjadi butiran. Rute presipitasi: sabun natrium + garam logam (CaCl₂, ZnSO₄) → sabun logam mengendap. Lemak bypass prill dibuat dengan menyemprotkan asam palmitat/lemak terhidrogenasi cair ke menara pendingin.",
      steps: ["Pelelehan asam lemak", "Reaksi dengan oksida logam (fusi) atau presipitasi", "Pematangan, pengeringan & penggranulan", "(Alternatif) semprot-dingin → prill"],
      cond: ["Fusi ±100–150 °C, eksotermis", "Prill: menara semprot-dingin"],
      eq: "2 R–COOH + CaO → (R–COO)₂Ca + H₂O",
      ins: ["pfad", "stearic-acid", "palmitic-acid", "hydro-pfad"], outs: ["metallic-soap", "calcium-stearate", "bypass-fat"], src: "Praktik industri oleokimia & pakan ternak" },
    lignosel: { name: "Biorefineri Lignoselulosa (Gula, Etanol, Pulp)", glyph: "reactor", cluster: "biomassa",
      an: "Serat tankos 'dibongkar' seperti membongkar tembok: lignin (semennya) dilepas, selulosa & hemiselulosa (batanya) diurai menjadi gula.",
      what: "Tandan kosong/serat dicacah lalu diberi pra-perlakuan (basa, asam encer, atau ledakan uap). Selulosa dihidrolisis enzim selulase → glukosa → difermentasi ragi → bioetanol. Hemiselulosa → xilosa → dihidrogenasi (xilitol) atau didehidrasi asam (furfural). Pemasakan soda/kraft menghasilkan pulp; pulp dihidrolisis asam terkendali → selulosa mikrokristal. Lignin dipisahkan sebagai produk samping.",
      steps: ["Pencacahan & pencucian", "Pra-perlakuan", "Hidrolisis enzim → glukosa & xilosa", "Fermentasi → bioetanol", "Rute lain: pulp, MCC, xilitol, furfural"],
      cond: ["Hidrolisis enzim ±45–50 °C, pH ±4,8–5", "Fermentasi ±30–35 °C", "Pemasakan pulp soda ±160–170 °C"],
      eq: "(C₆H₁₀O₅)ₙ + n H₂O → n C₆H₁₂O₆;  C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂",
      ins: ["efb", "fiber-frond"], outs: ["glucose", "xylose", "lignin", "bioethanol", "efb-pulp", "mcc", "furfural", "xylitol"], src: AOCS + ", Bab 21 & 23; literatur biorefineri tankos" },
    kayu: { name: "Pengolahan Batang & Serat Sawit (Panel)", glyph: "press", cluster: "biomassa",
      an: "Batang sawit tua 'dikupas' seperti gulungan tisu menjadi lembaran tipis, lalu direkatkan berlapis.",
      what: "Batang dari peremajaan (±25 tahun) dikupas rotari menjadi venir, dikeringkan, diberi perekat, dikempa panas → kayu lapis. Serat tankos/batang dimasak uap, digiling menjadi serat (refiner) atau dicacah menjadi partikel, dicampur resin, dikempa panas → MDF atau papan partikel.",
      steps: ["Penebangan & pemotongan", "Pengupasan venir / penggilingan serat", "Pengeringan", "Pelaburan perekat/resin", "Kempa panas & pengampelasan"],
      cond: ["Kempa panas ±150–200 °C", "Kadar air batang segar dapat > 300% (basis kering) → dikeringkan ke ±8–12%"],
      ins: ["opt", "efb", "fiber-frond"], outs: ["palm-plywood", "fibreboard"], src: "Corley & Tinker, The Oil Palm; literatur pemanfaatan batang sawit" }
  });
  // proses lama: keluaran baru
  const addOut = (k, ids) => ids.forEach((i) => { if (!D.processes[k].outs.includes(i)) D.processes[k].outs.push(i); });
  const addIn = (k, ids) => ids.forEach((i) => { if (!D.processes[k].ins.includes(i)) D.processes[k].ins.push(i); });
  addOut("degum", ["dbpo"]); addOut("neutral", ["npo"]); addOut("kernel", ["pkm"]);
  addOut("blend", ["bakery-fat", "frying-fat", "coating-fat", "filled-milk"]); addOut("interest", ["opo"]); addIn("interest", ["oleic-acid"]);
  addOut("fadist", ["myristic-acid"]); addOut("surfak", ["sles", "apg"]); addIn("surfak", ["glucose", "ethoxylate"]);
  addOut("ester", ["sorbitan", "alkyd"]); addIn("ester", ["refined-glycerin", "fatty-acid"]);
  addOut("biomassa", ["biochar", "biomass-pellet", "bunch-ash"]); addOut("fito", ["palm-phenolics"]);
  D.processes.surfak.outs = D.processes.surfak.outs.filter((x) => x !== "fatty-amine");
  D.processes.surfak.name = "Sulfonasi, Sulfasi, Etoksilasi & Glikosidasi";
  D.processes.surfak.steps = ["Reaktor film jatuh SO₃ (MES, SLS)", "Netralisasi NaOH", "Etoksilasi (EO, katalis basa)", "Sulfasi etoksilat → SLES", "Glikosidasi alkohol lemak + glukosa → APG"];
  D.processes.biomassa.outs = D.processes.biomassa.outs.filter((x) => !["glucose", "xylose", "lignin"].includes(x));
  D.processes.biomassa.name = "Karbonisasi, Pembakaran, Pelet & Kompos";
  D.processes.biomassa.what = "Cangkang dikarbonisasi (pirolisis tanpa udara) menjadi arang, lalu diaktivasi uap menjadi karbon aktif. Tankos & serat dicacah lalu dikompos (dengan limbah cair POME), dipirolisis menjadi biochar, dipadatkan menjadi pelet, atau dibakar di boiler/insinerator, abunya kaya kalium.";
  D.processes.biomassa.steps = ["Pencacahan & pengeringan", "Karbonisasi (±400–600 °C) → arang / biochar", "Aktivasi uap (±800–1.000 °C) → karbon aktif", "Pemadatan → pelet", "Pengomposan tankos + POME", "Pembakaran → energi + abu"];
  D.processes.fito.what += " Fenolik sawit diambil dari cairan vegetasi (air rebusan buah) PKS dengan membran dan evaporasi.";
  D.processes.fadist.what = D.processes.fadist.what.replace("pitch asam lemak. lalu difraksinasi", "pitch asam lemak. Distilat lalu difraksinasi");

  /* ================= BAGAN: tambahan alur ================= */
  const F = D.flows;
  const rm = (k, pairs) => { F[k] = F[k].filter(([a, b]) => !pairs.some(([x, y]) => x === a && y === b)); };
  rm("rafinasi", [["@degum", "@deodor"]]);
  F.rafinasi.push(["@degum", "dbpo"], ["dbpo", "@deodor"], ["@neutral", "npo"], ["npo", "@deodor#n"], ["@deodor#n", "rbdpo"]);
  F.inti.push(["pke", "@kernel#s"], ["@kernel#s", "pkm"]);
  F.pangan.push(["stearin", "@blend"], ["@blend", "bakery-fat"], ["@blend", "frying-fat"], ["rbdpko", "@blend"], ["@blend", "coating-fat"], ["@blend", "filled-milk"],
    ["stearin", "@interest#o"], ["oleic-acid", "@interest#o"], ["@interest#o", "opo"], ["cbs", "@formula"], ["@formula", "compound-choc"]);
  F.oleo.push(["@fadist", "myristic-acid"], ["refined-glycerin", "@glyderiv"], ["@glyderiv", "bio-pg"], ["@glyderiv", "ech"], ["@glyderiv", "triacetin"]);
  rm("turunan", [["@surfak", "fatty-amine"]]);
  F.turunan.push(["@surfak", "sles"], ["glucose", "@surfak"], ["@surfak", "apg"],
    ["fatty-acid", "@amina"], ["lauric-acid", "@amina"], ["@amina", "fatty-amine"], ["@amina", "esterquat"], ["@amina", "capb"],
    ["@ester", "sorbitan"], ["refined-glycerin", "@ester"], ["@ester", "alkyd"],
    ["oleic-acid", "@ozon"], ["@ozon", "azelaic"], ["pfad", "@logam"], ["stearic-acid", "@logam"], ["@logam", "metallic-soap"], ["@logam", "calcium-stearate"], ["@logam", "bypass-fat"],
    ["mes", "@formula"], ["sles", "@formula"], ["capb", "@formula"], ["alkyl-ester", "@formula"], ["palm-wax", "@formula"],
    ["@formula", "detergent"], ["@formula", "liquid-soap"], ["@formula", "cosmetic"], ["@formula", "candle"]);
  F.energi.push(["efb", "@lignosel"], ["@lignosel", "bioethanol"], ["bfad", "@me"]);
  rm("oleo", [["bfad", "@me"]]);
  F.turunan.push(["stearic-acid", "@ester"], ["palmitic-acid", "@ester"], ["fatty-acid", "@ester"], ["pure-foh", "@formula"], ["refined-glycerin", "@formula"]);

  /* Resep: bahan yang benar-benar dipakai untuk produk tertentu dari proses multi-masukan
     (dipakai di Fokus Produk agar jalur asal-usul tidak ikut menarik bahan proses lain). */
  D.recipe = {
    "cooking-oil": ["olein", "super-olein"], margarine: ["stearin", "olein", "interesterified", "hydrofat"], shortening: ["stearin", "olein", "hydrofat", "interesterified"],
    vanaspati: ["hydrofat", "interesterified", "olein"], "functional-fat": ["stearin", "pmf", "olein", "interesterified"], "lauric-fat": ["hydro-pk", "rbdpko"],
    cbe: ["pmf", "stearin"], creamer: ["hydro-pk", "rbdpko"], "bakery-fat": ["stearin", "olein", "interesterified", "hydrofat"], "frying-fat": ["olein", "stearin"],
    "coating-fat": ["hydro-pk", "rbdpko"], "filled-milk": ["olein"],
    hydrofat: ["rbdpo", "hydrogen", "ni-cat"], "hydro-stearin": ["stearin", "hydrogen", "ni-cat"], cbr: ["stearin", "hydrogen", "ni-cat"],
    interesterified: ["stearin", "lipase"], "me-oleo": ["rbdpko", "methanol"], fame: ["rbdpo", "pfad", "methanol"], dfame: ["rbdpo", "pfad", "methanol"],
    "split-pfad": ["pfad"], "split-fa": ["rbdpo", "cpko"], mes: ["me-oleo"], sls: ["fatty-alcohol"], ethoxylate: ["fatty-alcohol"], sles: ["fatty-alcohol"], apg: ["fatty-alcohol", "glucose"],
    "alkyl-ester": ["lauric-acid", "palmitic-acid"], egds: ["stearic-acid"], biolube: ["olein"], "epoxy-polyol": ["olein"], sorbitan: ["stearic-acid", "lauric-acid"], alkyd: ["refined-glycerin", "fatty-acid"],
    capb: ["lauric-acid"], esterquat: ["fatty-acid"], "fatty-amine": ["fatty-acid"], "metallic-soap": ["stearic-acid"], "calcium-stearate": ["stearic-acid"], "bypass-fat": ["pfad"],
    detergent: ["mes", "sles"], "liquid-soap": ["sles", "capb"], cosmetic: ["alkyl-ester", "pure-foh", "refined-glycerin"], candle: ["palm-wax"],
    carotene: ["cpo"], "vit-e": ["pfad"], squalene: ["pfad"], phytosterol: ["pfad"], "palm-plywood": ["opt"], fibreboard: ["fiber-frond"],
    "lauric-acid": ["split-fa"], c8c10: ["split-fa"], "myristic-acid": ["split-fa"], "distilled-pfad": ["split-pfad"]
  };
  F.fito.push(["@pks", "@fito#f"], ["@fito#f", "palm-phenolics"]);
  F.biomassa = [["tbs", "@pks"], ["@pks", "pks-shell"], ["@pks", "efb"], ["@pks", "fiber-frond"],
    ["pks-shell", "@biomassa#k"], ["@biomassa#k", "shell-charcoal"], ["shell-charcoal", "activated-carbon"], ["@biomassa#k", "biomass-pellet"],
    ["efb", "@biomassa"], ["fiber-frond", "@biomassa"], ["@biomassa", "compost"], ["@biomassa", "biochar"], ["@biomassa", "bunch-ash"],
    ["efb", "@lignosel"], ["fiber-frond", "@lignosel"], ["@lignosel", "glucose"], ["@lignosel", "xylose"], ["@lignosel", "lignin"], ["@lignosel", "bioethanol"],
    ["@lignosel", "efb-pulp"], ["efb-pulp", "mcc"], ["xylose", "xylitol"], ["xylose", "furfural"],
    ["opt", "@kayu"], ["fiber-frond", "@kayu"], ["@kayu", "palm-plywood"], ["@kayu", "fibreboard"], ["efb", "efb-oil"]];

  /* ================= KAMUS HS: bab & kode baru ================= */
  Object.assign(D.chapters, {
    "13": { sec: "Bagian II: Produk nabati", short: "Getah & ekstrak nabati" },
    "18": { sec: "Bagian IV: Olahan pangan", short: "Kakao & olahannya" },
    "19": { sec: "Bagian IV: Olahan pangan", short: "Olahan serealia & susu" },
    "22": { sec: "Bagian IV: Olahan pangan", short: "Minuman & etanol" },
    "26": { sec: "Bagian V: Produk mineral", short: "Bijih, terak & abu" },
    "33": { sec: "Bagian VI: Produk industri kimia", short: "Kosmetik & wewangian" },
    "47": { sec: "Bagian X: Pulp & kertas", short: "Pulp" }
  });
  const H = D.hsDict;
  const add = {
    "13": { desc: "Lak; getah, damar dan getah damar serta sari dan ekstrak nabati lainnya" },
    "13.02": { desc: "Getah & ekstrak nabati; zat pektat, pektinat & pektin; agar-agar & lendir nabati" },
    "1302.19": { desc: "Lain-lain (getah & ekstrak nabati selain yang dirinci)", note: "Ekstrak fenolik sawit." },
    "18": { desc: "Kakao dan olahan kakao" }, "18.06": { desc: "Cokelat dan olahan pangan lainnya yang mengandung kakao", note: "Termasuk cokelat compound yang lemak kakaonya diganti lemak nabati." },
    "1806.20": { desc: "Olahan lain dalam blok/batang > 2 kg atau cair, pasta, bubuk, granul (curah) > 2 kg" }, "1806.90": { desc: "Lain-lain" },
    "19": { desc: "Olahan dari serealia, tepung, pati atau susu; produk kue-kue" }, "19.01": { desc: "Ekstrak malt; olahan pangan dari tepung … dan olahan pangan dari produk pos 04.01–04.04 …" },
    "1901.90": { desc: "Lain-lain", note: "Termasuk susu bubuk yang lemak susunya diganti lemak nabati (fat-filled milk)." },
    "22": { desc: "Minuman, alkohol dan cuka" }, "22.07": { desc: "Etil alkohol tidak didenaturasi ≥ 80% vol; etil alkohol & alkohol lain didenaturasi" },
    "2207.10": { desc: "Etil alkohol tidak didenaturasi, kadar ≥ 80% vol" }, "2207.20": { desc: "Etil alkohol & alkohol lain, didenaturasi, berapa pun kadarnya", note: "Bioetanol bahan bakar umumnya didenaturasi." },
    "23.09": { desc: "Olahan yang digunakan untuk makanan hewan" }, "2309.90": { desc: "Lain-lain (selain makanan anjing/kucing eceran)", note: "Termasuk lemak bypass yang diformulasikan sebagai pakan." },
    "26": { desc: "Bijih, terak dan abu" }, "26.21": { desc: "Terak dan abu lainnya, termasuk abu rumput laut; abu & residu pembakaran sampah kota" }, "2621.90": { desc: "Lain-lain", note: "Abu tandan & abu boiler PKS." },
    "2905.32": { desc: "Propilena glikol (propana-1,2-diol)" }, "2905.49": { desc: "Alkohol polihidrat lainnya", note: "Mis. xilitol." },
    "29.10": { desc: "Epoksida, epoksialkohol, epoksifenol & epoksieter dengan cincin tiga anggota" }, "2910.30": { desc: "1-kloro-2,3-epoksipropana (epiklorohidrin)" },
    "2915.39": { desc: "Ester asam asetat lainnya", note: "Mis. triasetin." },
    "29.17": { desc: "Asam polikarboksilat, anhidrida, halida, peroksida & peroksiasamnya; turunannya" }, "2917.13": { desc: "Asam azelat, asam sebasat, garam & esternya" },
    "29.32": { desc: "Senyawa heterosiklik dengan hetero-atom oksigen saja" }, "2932.12": { desc: "2-Furaldehida (furfural)" },
    "33": { desc: "Minyak atsiri & resinoid; wewangian, kosmetik atau olahan perawatan diri" }, "33.04": { desc: "Olahan kecantikan atau make-up & perawatan kulit" }, "3304.99": { desc: "Lain-lain" },
    "33.05": { desc: "Olahan untuk rambut" }, "3305.10": { desc: "Sampo" },
    "3401.30": { desc: "Produk & olahan aktif permukaan organik untuk mencuci kulit, cair atau krim, eceran" },
    "3402.49": { desc: "Zat aktif permukaan organik lainnya (amfoterik dll.)" },
    "3402.50": { desc: "Olahan pencuci/pembersih dalam kemasan eceran" }, "3402.90": { desc: "Olahan pencuci/pembersih lainnya" },
    "34.06": { desc: "Lilin batang, lilin kecil dan sejenisnya" }, "3406.00": { desc: "Satu-satunya subpos" },
    "39.07": { desc: "Poliasetal, polieter lain & resin epoksi; polikarbonat, resin alkid, poliester … bentuk primer" }, "3907.50": { desc: "Resin alkid" },
    "39.12": { desc: "Selulosa dan turunan kimianya, bentuk primer" }, "3912.90": { desc: "Lain-lain", note: "Selulosa mikrokristal (MCC)." },
    "44.01": { desc: "Kayu bakar; serpih kayu; serbuk gergaji & limbah kayu, digumpalkan (pelet, briket) maupun tidak" },
    "4401.39": { desc: "Lain-lain (serbuk gergaji & limbah kayu yang digumpalkan, selain pelet kayu)" },
    "44.03": { desc: "Kayu gelondongan, dikuliti maupun tidak" }, "4403.99": { desc: "Lain-lain (kayu gelondongan lainnya)" },
    "4402.90": { desc: "Arang kayu lainnya" },
    "4410": { desc: "Papan partikel, OSB & papan sejenis dari kayu atau bahan berkayu lainnya" },
    "4411": { desc: "Papan serat dari kayu atau bahan berkayu lainnya (termasuk MDF)" },
    "4412": { desc: "Kayu lapis, panel venir & kayu berlapis sejenis" },
    "47": { desc: "Pulp dari kayu atau bahan berserat selulosa lainnya; kertas bekas" }, "47.06": { desc: "Pulp dari serat kertas daur ulang atau bahan berserat selulosa lainnya" },
    "4706.92": { desc: "Pulp bahan berserat selulosa lain, kimia" }, "4706.93": { desc: "Pulp bahan berserat selulosa lain, kombinasi mekanis & kimia" },
    "1404.90": { desc: "Lain-lain (produk nabati tidak dirinci)" }
  };
  Object.entries(add).forEach(([k, v]) => { if (v && !H[k]) H[k] = Object.assign({ p: [], c: [] }, v); });
  Object.keys(NEW).forEach((id) => {
    const it = D.items[id];
    (it.dk || []).forEach((k) => { if (!H[k]) return; H[k].p = H[k].p || []; if (!H[k].p.includes(id)) H[k].p.push(id); });
    (it.dc || []).forEach((k) => { if (!H[k]) return; H[k].c = H[k].c || []; if (!H[k].c.includes(id) && !(H[k].p || []).includes(id)) H[k].c.push(id); });
  });

  /* ================= POHON KEPUTUSAN ================= */
  Object.assign(D.dtree.paths, {
    dbpo: "q7:tg", npo: "q7:tg", "frying-fat": "q7:tg", pkm: "q1",
    "bakery-fat": "qd", "coating-fat": "qd", opo: "q6",
    ech: "q3", "bio-pg": "q3", triacetin: "q3", "myristic-acid": "q3", azelaic: "q3", xylitol: "q3", furfural: "q3",
    sles: "qc", apg: "qc", esterquat: "qc", capb: "qc", sorbitan: "qc", detergent: "qc", "liquid-soap": "qc",
    opt: "qa", "biomass-pellet": "qa"
  });

  D.sources.push(
    ["Peraturan Menteri Perindustrian No. 32 Tahun 2024: Lampiran rincian produk (pembanding)", "https://jdih.kemenperin.go.id/"],
    ["WCO: Harmonized System Explanatory Notes (EN), edisi 2022 (Bab 13, 15, 18, 19, 23, 29, 33, 34, 38, 39, 44, 47)", "https://www.wcotradetools.org/en/harmonized-system"]
  );
}());
