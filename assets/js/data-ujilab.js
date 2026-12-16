/*
 * UJI LABORATORIUM
 * ------------------------------------------------------------
 * D.lab.tests : daftar pengujian. Tiap pengujian:
 *   k   : kunci, n : nama, p : yang dilaporkan (satuan/bentuk hasil),
 *   m   : metode standar (kode resmi; organisasi dibaca dari kata pertama),
 *   i   : instrumen (kunci D.lab.inst), prod : produk yang lazim diuji,
 *   re  : pola nama parameter di "parameter mutu khas" (D.specs) yang diukur dengan uji ini,
 *   d   : catatan singkat.
 * D.lab.inst : instrumen. D.lab.org : organisasi penerbit standar.
 * Kode metode wajib dicek ke edisi terbaru dari penerbitnya sebelum dipakai di kontrak atau laporan resmi.
 */
(function () {
  "use strict";
  const D = window.FAME_DATA;
  const has = (id) => !!D.items[id];
  const L = (...groups) => [...new Set([].concat(...groups))].filter(has);

  /* kelompok produk supaya daftar tidak berulang */
  const CRUDE = ["cpo", "pmo", "dpmo", "low-ffa-cpo", "rpo", "crude-olein", "crude-stearin", "cpko", "crude-pk-olein", "crude-pk-stearin", "ivo", "ilo", "dbpo", "npo"];
  const REF = ["rbdpo", "olein", "stearin", "super-olein", "pmf", "super-hard-stearin", "rbdpko", "pk-olein", "pk-stearin", "super-pk-olein", "pk-mid", "cooking-oil", "red-edible-oil", "inedible-rbdpo", "refined-tech-oil"];
  const FAT = ["hydrofat", "hydro-stearin", "hydro-pk", "interesterified", "re-esterified", "mct", "margarine", "shortening", "vanaspati", "functional-fat", "lauric-fat", "bakery-fat", "frying-fat", "coating-fat", "cbe", "cbs", "cbr", "opo"];
  const RES = ["pome-oil", "hapor", "efb-oil", "ha-palm-oil", "uco", "sbe-oil", "acid-oil", "soapstock", "fatty-matter", "light-end", "heavy-end"];
  const FA = ["pfad", "pkfad", "fatty-acid", "palmitic-acid", "stearic-acid", "oleic-acid", "lauric-acid", "myristic-acid", "c8c10", "split-fa", "split-pfad", "distilled-pfad", "hydro-pfad", "bfad"];
  const BIO = ["fame", "dfame"];
  const GLY = ["crude-glycerin", "refined-glycerin", "yellow-glycerin", "diluted-glycerin", "glycerine-water", "glycerin-pitch"];
  const SURF = ["mes", "sls", "sles", "ethoxylate", "apg", "esterquat", "capb", "fatty-amine"];
  const BIOM = ["pks-shell", "efb", "fiber-frond", "biomass-pellet", "shell-charcoal", "biochar", "opt"];
  const HC = ["green-diesel", "saf", "green-gasoline", "alkane", "bio-olefin"];

  const tests = [
    /* ---------- mutu dasar minyak & lemak ---------- */
    { k: "alb", n: "Asam lemak bebas (ALB)", p: "% massa, dihitung sebagai asam palmitat (sawit) atau asam laurat (inti sawit)",
      m: ["AOCS Ca 5a-40", "ISO 660", "MPOB p2.5", "SNI 01-2901-2006"], i: ["titrasi", "neraca"], prod: L(CRUDE, REF, FAT, RES),
      re: /\balb\b|asam lemak bebas/i, d: "Minyak dilarutkan dalam alkohol netral lalu dititrasi dengan NaOH sampai indikator berubah warna." },
    { k: "av", n: "Angka asam", p: "mg KOH/g", m: ["AOCS Cd 3d-63", "AOCS Te 1a-64", "ISO 660", "JIS K 0070", "ASTM D664", "EN 14104"], i: ["titrasi"],
      prod: L(FA, BIO, ["me-oleo", "gms", "gml", "gmo", "alkyl-ester", "egds", "biolube", "mtag", "epoxy-polyol"]), re: /angka asam/i,
      d: "Sama prinsipnya dengan ALB, tetapi hasilnya dinyatakan dalam mg KOH sehingga tidak perlu mengandaikan jenis asam lemaknya. ASTM D664 dan EN 14104 dipakai untuk biodiesel." },
    { k: "sv", n: "Angka penyabunan", p: "mg KOH/g", m: ["AOCS Cd 3-25", "AOCS Tl 1a-64", "ISO 3657", "JIS K 0070"], i: ["titrasi", "refluks"],
      prod: L(FA, ["fatty-alcohol", "pure-foh", "me-oleo", "alkyl-ester", "palm-wax", "cpko", "rbdpko"]), re: /penyabunan|derajat splitting/i,
      d: "Sampel direfluks dengan KOH beralkohol berlebih, sisa KOH dititrasi balik dengan asam. Dipakai bersama angka asam untuk menghitung splitting ratio (SR)." },
    { k: "iv", n: "Angka yodium", p: "g I₂/100 g", m: ["AOCS Cd 1d-92", "AOCS Tg 1a-64", "ISO 3961", "EN 14111", "JIS K 0070", "AOCS Cd 1c-85"], i: ["titrasi", "gcfid"],
      prod: L(CRUDE, REF, FAT, FA, BIO, ["fatty-alcohol", "soap-noodle"]), re: /yodium|iodium|^bilangan iod$/i, skip: L(["activated-carbon", "biochar", "shell-charcoal"]),
      d: "Metode Wijs: larutan iodin monoklorida ditambahkan, sisanya dititrasi dengan tiosulfat. AOCS Cd 1c-85 menghitung angka yodium dari komposisi asam lemak hasil GC." },
    { k: "air", n: "Kadar air & zat menguap", p: "% massa", m: ["AOCS Ca 2c-25", "ISO 662", "AOAC 930.15"], i: ["oven", "neraca"],
      prod: L(CRUDE, REF, RES, ["pk", "pke", "pkm", "soap-noodle", "pfad", "pkfad"]), re: /\bair\b/i, skip: L(BIOM, BIO, ["activated-carbon", "bioethanol"]),
      d: "Sampel dipanaskan pada suhu tertentu sampai beratnya tetap; kehilangan berat = air dan zat yang mudah menguap. Untuk pakan dipakai AOAC 930.15." },
    { k: "kf", n: "Kadar air metode Karl Fischer", p: "ppm atau % massa", m: ["AOCS Ca 2e-84", "ISO 8534", "ISO 760", "EN ISO 12937", "ASTM D6304"], i: ["kf"],
      prod: L(BIO, ["crude-glycerin", "refined-glycerin", "rbdpo", "olein", "cooking-oil", "green-diesel", "saf", "fatty-alcohol", "me-oleo", "blend"]),
      re: /kadar air|\bair\b/i, only: L(BIO, ["refined-glycerin", "crude-glycerin", "green-diesel", "saf"]),
      d: "Dipakai bila batas air sangat kecil (biodiesel ±350 ppm). Pereaksi KF hanya bereaksi dengan air, jadi hasilnya tidak terganggu zat menguap lain." },
    { k: "imp", n: "Kotoran tak larut", p: "% massa", m: ["AOCS Ca 3a-46", "ISO 663"], i: ["saring", "oven", "neraca"],
      prod: L(CRUDE, RES, ["pfad", "pkfad"]), re: /kotoran|impurities/i, d: "Sampel dilarutkan dalam pelarut organik, disaring, lalu sisa di saringan dikeringkan dan ditimbang." },
    { k: "dobi", n: "DOBI & karoten", p: "DOBI (rasio serapan 446/269 nm); karoten dalam ppm", m: ["ISO 17932", "MPOB p2.9", "MPOB p2.6"], i: ["uvvis", "hplc"],
      prod: L(["cpo", "low-ffa-cpo", "pmo", "dpmo", "rpo", "red-edible-oil", "carotene", "crude-olein", "rbdpo"]), re: /dobi|karoten/i,
      d: "Minyak dilarutkan dalam heksana lalu serapannya dibaca pada 446 nm dan 269 nm. Untuk konsentrat karoten, perbandingan α- dan β-karoten diukur dengan HPLC." },
    { k: "lov", n: "Warna Lovibond", p: "satuan merah (R) dan kuning (Y) pada sel 5¼ inci atau 1 inci", m: ["AOCS Cc 13e-92", "ISO 15305"], i: ["lovibond"],
      prod: L(REF, ["hydrofat", "interesterified", "pfad", "split-fa", "distilled-pfad", "cpko", "shortening"]), re: /lovibond|^warna$/i,
      d: "Warna minyak dibandingkan dengan kaca standar berwarna. Alat modern membaca otomatis tetapi tetap melaporkan dalam satuan Lovibond." },
    { k: "warna2", n: "Warna Gardner, APHA & Klett", p: "skala Gardner (1–18), APHA/Pt-Co (0–500), Klett", m: ["ASTM D1544", "ISO 4630", "AOCS Td 1a-64", "ASTM D1209", "ISO 6271"], i: ["kolorimeter"],
      prod: L(FA, GLY, ["fatty-alcohol", "pure-foh", "me-oleo", "mes", "sls", "sles", "alkane", "dfame"]), re: /gardner|apha|klett/i,
      d: "Gardner untuk asam lemak dan resin yang agak gelap, APHA (platina-kobalt) untuk cairan hampir bening seperti gliserin dan alkohol lemak, Klett untuk larutan surfaktan." },
    { k: "pv", n: "Bilangan peroksida", p: "meq O₂/kg", m: ["AOCS Cd 8b-90", "ISO 3960", "SNI 7709:2019"], i: ["titrasi"],
      prod: L(REF, FAT, ["uco", "cpo"]), re: /peroksida|\bpv\b/i, d: "Peroksida membebaskan iodin dari kalium iodida; iodin yang lepas dititrasi dengan tiosulfat." },
    { k: "anv", n: "Bilangan anisidin & TOTOX", p: "tanpa satuan; TOTOX = 2 × PV + AnV", m: ["AOCS Cd 18-90", "ISO 6885"], i: ["uvvis"],
      prod: L(["rbdpo", "olein", "stearin", "super-olein", "cooking-oil", "red-edible-oil", "cpo", "opo", "mct"]), re: /anisidin/i,
      d: "Aldehida bereaksi dengan p-anisidin membentuk warna kuning yang dibaca pada 350 nm." },
    { k: "sens", n: "Uji sensoris (bau & rasa)", p: "skor panel", m: ["AOCS Cg 2-83"], i: ["panel"],
      prod: L(["cooking-oil", "rbdpo", "olein", "red-edible-oil", "margarine"]), re: /bau & rasa/i, d: "Panelis terlatih mencicipi minyak hangat dan memberi skor menurut skala baku." },

    /* ---------- komposisi ---------- */
    { k: "fac", n: "Komposisi asam lemak (GC)", p: "% dari total asam lemak per rantai (C12:0, C16:0, C18:1, ...)", m: ["AOCS Ce 1-62", "AOCS Ce 2-66", "AOCS Ce 1h-05", "ISO 12966-2", "ISO 12966-4"], i: ["gcfid"],
      prod: L(CRUDE, REF, FAT, FA, BIO, ["me-oleo", "fatty-matter", "uco", "pome-oil", "hapor", "soap-noodle", "bypass-fat", "metallic-soap", "calcium-stearate", "fatty-alcohol", "pure-foh"]),
      re: /komposisi asam lemak|kemurnian c|kemurnian rantai|titer & komposisi|^komposisi$|tokotrienol : tokoferol/i, skip: L(["carotene", "vit-e"]),
      d: "Asam lemak diubah dulu menjadi metil ester (ISO 12966-2, AOCS Ce 2-66) lalu dipisahkan di kolom kapiler GC. Alkohol lemak diperiksa dengan cara serupa tanpa metilasi." },
    { k: "trans", n: "Asam lemak trans", p: "% dari total asam lemak", m: ["AOCS Ce 1h-05", "ISO 12966-4", "AOCS Cd 14e-09"], i: ["gcfid", "ftir"],
      prod: L(FAT, ["cooking-oil", "olein", "rbdpo", "creamer"]), re: /lemak trans/i,
      d: "GC dengan kolom kapiler sangat polar dan panjang (±100 m) agar isomer trans terpisah. FTIR dipakai sebagai cara cepat." },
    { k: "tag", n: "Komposisi trigliserida (POP, POS, SOS, ...)", p: "% per jenis trigliserida", m: ["AOCS Ce 5b-89", "AOCS Ce 5-86"], i: ["hplc", "gcfid"],
      prod: L(["pmf", "cbe", "cbs", "cbr", "coating-fat", "interesterified", "opo", "super-olein", "stearin", "super-hard-stearin", "mct", "re-esterified"]),
      re: /trigliserida simetris|komposisi trigliserida|^pop$|kompatibilitas/i, d: "HPLC fase terbalik memisahkan trigliserida menurut panjang rantai dan jumlah ikatan rangkap; GC suhu tinggi menurut jumlah karbon." },
    { k: "sn2", n: "Asam lemak pada posisi sn-2", p: "% asam palmitat (atau lainnya) di posisi tengah", m: ["ISO 6800", "AOCS Ch 3-91"], i: ["gcfid"],
      prod: L(["opo", "interesterified", "cbe"]), re: /sn-2/i, d: "Enzim lipase pankreas memotong asam lemak di posisi luar; yang tersisa (monogliserida posisi 2) dianalisis dengan GC." },
    { k: "tocol", n: "Vitamin E (tokoferol & tokotrienol)", p: "ppm atau % per jenis tokol", m: ["AOCS Ce 8-89", "ISO 9936"], i: ["hplc"],
      prod: L(["cpo", "rbdpo", "red-edible-oil", "rpo", "pfad", "vit-e", "squalene"]), re: /vitamin e|tokol|tokotrienol/i,
      d: "HPLC fase normal dengan detektor fluoresensi memisahkan α-, β-, γ-, δ-tokoferol dan tokotrienol." },
    { k: "vita", n: "Vitamin A (fortifikasi minyak goreng)", p: "IU/g atau mg RE/kg", m: ["SNI 7709:2019"], i: ["hplc", "uvvis"],
      prod: L(["cooking-oil"]), re: /vitamin a/i, d: "SNI minyak goreng sawit mewajibkan fortifikasi vitamin A; kadarnya dibuktikan dengan HPLC atau spektrofotometri." },
    { k: "unsap", n: "Bahan tak tersabunkan", p: "% massa", m: ["AOCS Ca 6a-40", "ISO 3596"], i: ["ekstraksi", "neraca"],
      prod: L(["pfad", "pkfad", "bfad", "fa-pitch", "fatty-matter", "uco", "sbe-oil", "phytosterol"]), re: /tak tersabunkan/i,
      d: "Sampel disabunkan, lalu bagian yang tidak menjadi sabun diekstrak dengan pelarut, dikeringkan, dan ditimbang." },
    { k: "sterol", n: "Fitosterol & skualen", p: "mg/kg atau %", m: ["ISO 12228-1", "AOCS Ch 6-91"], i: ["gcfid", "gcms"],
      prod: L(["pfad", "phytosterol", "squalene", "vit-e"]), re: /fitosterol|skualen/i, d: "Fraksi tak tersabunkan diturunkan (disililasi) lalu dianalisis dengan GC." },
    { k: "mono", n: "Kadar mono- & digliserida (emulsifier)", p: "% massa", m: ["AOCS Cd 11-57", "AOCS Cd 11b-91"], i: ["titrasi", "gcfid"],
      prod: L(["gms", "gml", "gmo", "emulsifier"]), re: /kadar monogliserida|komposisi gliserida/i, skip: BIO,
      d: "Cara klasik memakai asam periodat untuk monogliserida-α; GC kapiler memberi profil mono-, di-, dan trigliserida sekaligus." },

    /* ---------- sifat leleh & kristal ---------- */
    { k: "smp", n: "Titik leleh (slip melting point)", p: "°C", m: ["AOCS Cc 3-25", "ISO 6321"], i: ["kapiler"],
      prod: L(["cpo", "rbdpo", "stearin", "pmf", "super-hard-stearin", "rbdpko", "pk-stearin", "palm-wax", "candle", "stearic-acid", "bypass-fat"], FAT), re: /titik leleh|slip/i,
      d: "Lemak dibekukan dalam tabung kapiler, lalu dipanaskan perlahan dalam air; suhu saat kolom lemak mulai naik dicatat." },
    { k: "cloud", n: "Titik keruh minyak", p: "°C", m: ["AOCS Cc 6-25"], i: ["penangas"],
      prod: L(["olein", "super-olein", "cooking-oil", "crude-olein", "pk-olein", "super-pk-olein", "oleic-acid"]), re: /titik keruh|^titik kabut$/i, skip: BIO,
      d: "Minyak didinginkan perlahan sambil diamati; suhu saat kekeruhan pertama muncul dicatat." },
    { k: "sfc", n: "Kandungan lemak padat (SFC)", p: "% padatan pada 10, 20, 30, 35 °C", m: ["AOCS Cd 16b-93", "ISO 8292-1"], i: ["nmr"],
      prod: L(FAT, ["pmf", "stearin", "super-hard-stearin", "olein", "rbdpo", "creamer", "compound-choc"]), re: /sfc|lemak padat|kurva leleh/i,
      d: "Sampel ditempa (tempering) dengan pola suhu baku lalu diukur dengan NMR pulsa; sinyal padat dan cair dibedakan dari lama peluruhannya." },
    { k: "dsc", n: "Profil leleh & bentuk kristal", p: "kurva leleh (DSC); bentuk α, β', β (XRD)", m: ["AOCS Cj 1-94", "AOCS Cj 2-95"], i: ["dsc", "xrd"],
      prod: L(["margarine", "shortening", "bakery-fat", "cbe", "cbs", "coating-fat", "pmf", "compound-choc", "interesterified"]), re: /bentuk kristal/i,
      d: "DSC mencatat panas yang diserap saat lemak meleleh; difraksi sinar-X membaca jarak antarlapisan kristal yang khas untuk tiap bentuk polimorf." },
    { k: "titer", n: "Titer asam lemak", p: "°C", m: ["AOCS Cc 12-59", "ISO 935"], i: ["titerapp"],
      prod: L(["fatty-acid", "stearic-acid", "palmitic-acid", "oleic-acid", "distilled-pfad", "split-fa"]), re: /^titer/i,
      d: "Asam lemak yang dilelehkan didinginkan sambil diaduk; suhu tertinggi yang tercapai saat kristalisasi melepas panas adalah titernya." },

    /* ---------- unsur & kontaminan ---------- */
    { k: "logam", n: "Fosfor, besi & logam kelumit", p: "ppm (mg/kg)", m: ["AOCS Ca 12-55", "AOCS Ca 20-99", "AOCS Ca 17-01", "EN 14107", "EN 14538"], i: ["icp", "aas", "uvvis"],
      prod: L(["cpo", "low-ffa-cpo", "rbdpo", "dbpo", "npo", "cpko", "hydrofat", "hydro-stearin", "hydro-pk", "uco", "pome-oil"], BIO), re: /fosfor|besi|nikel|^kadar logam/i,
      d: "Cara lama mengabukan sampel lalu membaca warna kompleks fosfomolibdat; cara modern membaca langsung dengan ICP-OES. EN 14538 untuk Na, K, Ca, Mg di biodiesel." },
    { k: "xrf", n: "Sulfur, klorida & unsur (XRF dan UV-fluoresensi)", p: "mg/kg", m: ["ASTM D4294", "ISO 20884", "ASTM D5453", "EN ISO 20846", "ISO 16994"], i: ["xrf", "uvf"],
      prod: L(HC, BIO, ["uco", "pome-oil", "low-ffa-cpo", "biomass-pellet", "pks-shell"]), re: /sulfur|klorida/i, skip: L(["refined-glycerin"]),
      d: "XRF menembakkan sinar-X dan membaca sinar balik yang khas tiap unsur; cepat, tanpa merusak sampel. Untuk sulfur sangat rendah di bahan bakar dipakai UV-fluoresensi. ISO 16994 untuk klor dan sulfur di bahan bakar biomassa." },
    { k: "mcpd", n: "3-MCPD ester & glisidil ester", p: "mg/kg", m: ["AOCS Cd 29a-13", "AOCS Cd 29b-13", "AOCS Cd 29c-13", "ISO 18363-1"], i: ["gcms"],
      prod: L(["rbdpo", "olein", "stearin", "cooking-oil", "super-olein", "pmf", "margarine", "shortening", "opo", "creamer", "functional-fat", "low-ffa-cpo"]), re: /3-mcpd|glisidil/i,
      d: "Ester dipecah menjadi 3-MCPD dan glisidol bebas, diturunkan, lalu diukur dengan GC-MS memakai standar berlabel isotop." },
    { k: "stigma", n: "Stigmastadiena", p: "mg/kg", m: ["ISO 15788-1", "ISO 15788-2"], i: ["gcfid", "gcms"],
      prod: L(["cpo", "rbdpo", "dbpo", "rpo", "red-edible-oil"]), re: /stigmastadiena/i,
      d: "Hidrokarbon yang terbentuk ketika sterol kehilangan air saat minyak dipucatkan dengan tanah aktif atau dideodorisasi. Fraksi hidrokarbon dipisahkan dari minyak lalu diukur dengan GC. Minyak mentah praktis tidak mengandungnya, sehingga uji ini dipakai sebagai petunjuk bahwa minyak pernah dipucatkan. Uni Eropa memakainya untuk mendeteksi minyak zaitun dimurnikan di dalam minyak zaitun virgin." },
    { k: "afla", n: "Aflatoksin", p: "µg/kg (ppb)", m: ["AOAC 991.31"], i: ["hplc", "elisa"],
      prod: L(["pke", "pkm", "pk"]), re: /aflatoksin/i, d: "Sampel diekstrak, dimurnikan dengan kolom imunoafinitas, lalu dibaca dengan HPLC fluoresensi. Kit ELISA dipakai untuk penapisan cepat." },
    { k: "polar", n: "Senyawa polar total", p: "% massa", m: ["ISO 8420", "AOCS Cd 20-91"], i: ["kolom", "tpm"],
      prod: L(["uco", "cooking-oil", "frying-fat"]), re: /senyawa polar/i, d: "Minyak dipisah di kolom silika menjadi fraksi nonpolar dan polar lalu ditimbang; sensor genggam dipakai di dapur untuk penapisan." },
    { k: "dioksan", n: "1,4-dioksan", p: "mg/kg", m: ["GC-MS headspace (metode laboratorium tervalidasi)"], i: ["gchs", "gcms"],
      prod: L(["sles", "ethoxylate", "liquid-soap", "cosmetic"]), re: /dioksan/i, d: "Uap di atas sampel yang dipanaskan disuntikkan ke GC-MS, sehingga matriks surfaktan tidak ikut masuk kolom." },

    /* ---------- biodiesel & bahan bakar ---------- */
    { k: "ester", n: "Kadar metil ester, gliserida & gliserol bebas/total", p: "% massa", m: ["EN 14103", "EN 14105", "ASTM D6584", "SNI 7182:2015"], i: ["gcfid"],
      prod: L(BIO, ["crude-fame", "me-oleo", "esterified-oil"]), re: /metil ester|monogliserida|gliserol bebas|kadar ester/i, skip: L(["gms", "gml", "gmo", "emulsifier"]),
      d: "EN 14103 menghitung kadar ester dengan standar internal; EN 14105 dan ASTM D6584 menurunkan (sililasi) gliserol dan gliserida lalu memisahkannya di kolom GC suhu tinggi." },
    { k: "oksidasi", n: "Stabilitas oksidasi (Rancimat / OSI)", p: "waktu induksi dalam jam pada suhu uji (biodiesel 110 °C)", m: ["EN 14112", "EN 15751", "AOCS Cd 12b-92", "ISO 6886", "SNI 7182:2015"], i: ["rancimat"],
      prod: L(BIO, ["blend", "rbdpo", "olein", "cooking-oil", "frying-fat", "red-edible-oil", "biolube"]), re: /stabilitas oksidasi|rancimat/i,
      d: "Sampel dipanaskan sambil dialiri udara; uap asam hasil oksidasi ditangkap air dan daya hantar listrik air itu dipantau. Saat daya hantar melonjak, waktu induksi tercatat. EN 15751 untuk campuran biodiesel-solar." },
    { k: "fameblend", n: "Kadar FAME dalam solar (B40, B50)", p: "% volume", m: ["EN 14078", "ASTM D7371"], i: ["ftir"],
      prod: L(["blend"]), d: "Pita serapan gugus ester (±1745 cm⁻¹) dibaca dengan FTIR; dipakai untuk membuktikan persentase campuran di terminal BBM." },
    { k: "meoh", n: "Metanol sisa", p: "% massa", m: ["EN 14110"], i: ["gchs"], prod: L(BIO, ["crude-glycerin", "glycerin-phase"]), re: /^metanol/i,
      d: "Headspace GC: hanya uap metanol yang masuk kolom." },
    { k: "visc", n: "Kekentalan kinematik", p: "mm²/s pada 40 °C", m: ["ASTM D445", "ISO 3104", "JIS K 2283"], i: ["viskometer"],
      prod: L(BIO, ["blend", "green-diesel", "saf", "biolube", "epoxy-polyol", "mtag"]), re: /kekentalan/i,
      d: "Waktu alir cairan melalui pipa kapiler kaca pada suhu tetap dikalikan konstanta alat." },
    { k: "dens", n: "Massa jenis", p: "kg/m³ pada 15 °C atau 40 °C", m: ["ASTM D4052", "ISO 12185", "ASTM D1298", "JIS K 2249"], i: ["densitometer"],
      prod: L(BIO, ["blend", "green-diesel", "saf", "green-gasoline", "refined-glycerin", "crude-glycerin", "bioethanol"]), re: /massa jenis/i,
      d: "Densitometer digital mengukur frekuensi getar tabung-U berisi sampel; hidrometer kaca adalah cara manualnya." },
    { k: "flash", n: "Titik nyala", p: "°C", m: ["ASTM D93", "ISO 2719", "JIS K 2265"], i: ["pmcc"],
      prod: L(BIO, ["blend", "green-diesel", "saf", "crude-glycerin"]), re: /titik nyala/i,
      d: "Sampel dipanaskan dalam cawan tertutup Pensky-Martens; api uji dicelupkan berkala sampai uapnya menyala." },
    { k: "cetane", n: "Angka setana", p: "angka setana atau angka setana turunan (DCN)", m: ["ASTM D613", "ASTM D6890", "EN 15195"], i: ["cfr"],
      prod: L(BIO, ["blend", "green-diesel"]), re: /setana/i,
      d: "ASTM D613 memakai mesin uji satu silinder; ASTM D6890 dan EN 15195 menyemprotkan sampel ke ruang bakar panas dan mengukur jeda penyalaan." },
    { k: "cold", n: "Titik kabut & CFPP bahan bakar", p: "°C", m: ["ASTM D2500", "ISO 3015", "ASTM D6371", "EN 116"], i: ["coldflow"],
      prod: L(BIO, ["blend", "green-diesel"]), re: /titik kabut|titik keruh/i, only: L(BIO, ["blend", "green-diesel"]),
      d: "Titik kabut: suhu munculnya kristal pertama. CFPP: suhu terendah saat bahan bakar masih bisa tersedot melewati saringan baku." },
    { k: "jet", n: "Uji khusus bioavtur", p: "titik beku, aromatik, kurva distilasi", m: ["ASTM D7566", "ASTM D2386", "ASTM D1319", "ASTM D6379", "ASTM D86"], i: ["jetfreeze", "hplc", "distilasi"],
      prod: L(["saf"]), re: /titik beku|aromatik|batas campuran/i,
      d: "ASTM D7566 adalah spesifikasi SAF; tiap parameternya diukur dengan metode ASTM tersendiri seperti yang tercantum." },
    { k: "bdlain", n: "Uji lain dalam spesifikasi biodiesel", p: "korosi lempeng tembaga, residu karbon, abu tersulfatkan, air & sedimen", m: ["SNI 7182:2015", "ASTM D130", "ASTM D4530", "ASTM D874", "ASTM D2709"], i: ["korosi", "tanur", "sentrifus"],
      prod: L(BIO), d: "Bagian dari spesifikasi lengkap biodiesel; jarang dibahas tetapi wajib ada di sertifikat analisis." },
    { k: "unsur", n: "Analisis unsur (C, H, N)", p: "% massa", m: ["ASTM D5291"], i: ["chns"],
      prod: L(["green-diesel", "saf", "bio-olefin", "alkane", "biochar", "lignin"]), re: /oksigen/i,
      d: "Sampel dibakar sempurna; CO₂, H₂O, dan N₂ yang terbentuk diukur. Pada HVO dipakai untuk memastikan oksigen praktis sudah habis." },

    /* ---------- oleokimia ---------- */
    { k: "oh", n: "Angka hidroksil", p: "mg KOH/g", m: ["AOCS Cd 13-60", "ISO 14900", "JIS K 0070"], i: ["titrasi"],
      prod: L(["fatty-alcohol", "pure-foh", "epoxy-polyol", "gms", "gml", "gmo", "emulsifier", "sorbitan", "foh-residue"]), re: /hidroksil/i,
      d: "Gugus –OH diasetilasi dengan anhidrida asetat; asam asetat yang terbentuk dititrasi." },
    { k: "oksiran", n: "Angka oksiran", p: "% oksigen oksiran", m: ["AOCS Cd 9-57"], i: ["titrasi"], prod: L(["epoxy-polyol"]), re: /oksiran/i,
      d: "Cincin epoksi dibuka dengan HBr; asam yang terpakai dititrasi." },
    { k: "amina", n: "Angka amina", p: "mg KOH/g", m: ["AOCS Tf 1a-64"], i: ["titrasi"], prod: L(["fatty-amine", "esterquat", "capb"]), re: /angka amina|amina bebas/i,
      d: "Amina dititrasi dengan asam dalam pelarut bukan air." },
    { k: "gliserol", n: "Kadar gliserol", p: "% massa", m: ["ISO 2879", "USP Glycerin"], i: ["titrasi", "gcfid"],
      prod: L(GLY), re: /kadar gliserol|kemurnian gliserol|^gliserol$/i,
      d: "Metode periodat: gliserol dioksidasi natrium periodat dan asam format yang terbentuk dititrasi. Gliserin farmasi diuji menurut monografi farmakope." },
    { k: "glyabu", n: "Abu & MONG gliserin", p: "% massa", m: ["ISO 2098", "ISO 2464"], i: ["tanur", "neraca"],
      prod: L(["crude-glycerin", "yellow-glycerin", "glycerin-pitch", "glycerine-water"]), re: /mong|^abu/i, only: L(GLY),
      d: "Abu: sampel dibakar di tanur dan sisa mineralnya ditimbang. MONG dihitung sebagai 100% dikurangi gliserol, air, dan abu." },
    { k: "farmakope", n: "Uji farmakope gliserin (DEG, EG, klorida)", p: "lulus atau tidak lulus terhadap batas monografi", m: ["USP Glycerin", "Ph. Eur. Glycerol", "Farmakope Indonesia"], i: ["gcfid"],
      prod: L(["refined-glycerin"]), re: /deg & eg|^klorida$/i, only: L(["refined-glycerin"]),
      d: "Monografi farmakope mewajibkan uji identitas dan pencemar, termasuk DEG dan EG dengan GC, setelah kasus keracunan obat sirop." },
    { k: "tfm", n: "TFM, alkali bebas & klorida sabun", p: "% massa", m: ["ISO 685", "ISO 456", "ISO 457", "SNI 3532:2016"], i: ["titrasi", "ekstraksi"],
      prod: L(["soap-noodle", "soap-bar"]), re: /tfm|alkali bebas|^nacl$/i,
      d: "Sabun diasamkan; asam lemak yang terbebas diekstrak dan ditimbang (TFM). Alkali bebas dan klorida dititrasi terpisah." },
    { k: "aktif", n: "Bahan aktif surfaktan", p: "% massa", m: ["ISO 2271", "ASTM D1681", "ISO 2871-1"], i: ["titrasi"],
      prod: L(SURF, ["detergent", "liquid-soap"]), re: /bahan aktif|tak tersulfonasi|di-garam/i,
      d: "Titrasi dua fase: surfaktan anionik dititrasi dengan surfaktan kationik baku (atau sebaliknya) dengan indikator warna, atau dengan elektroda surfaktan." },
    { k: "hlb", n: "Titik kabut surfaktan nonionik", p: "°C", m: ["ISO 1065"], i: ["penangas"], prod: L(["ethoxylate", "apg", "sorbitan"]), re: /hlb/i,
      d: "Larutan surfaktan dipanaskan sampai keruh; suhunya mencerminkan keseimbangan suka air dan suka minyak." },
    { k: "ph", n: "pH larutan", p: "pH", m: ["ISO 4316"], i: ["phmeter"], prod: L(["liquid-soap", "capb", "esterquat", "cosmetic", "detergent", "apg"]), re: /^ph/i,
      d: "Diukur pada larutan dengan kadar tertentu (misalnya 1% atau 10%) agar hasil antarlaboratorium sebanding." },
    { k: "partikel", n: "Ukuran partikel", p: "µm (D50, D90)", m: ["ISO 13320"], i: ["laser"], prod: L(["compound-choc", "creamer", "mcc"]), re: /ukuran partikel/i,
      d: "Sinar laser dihamburkan partikel; pola hamburannya diubah menjadi sebaran ukuran." },

    /* ---------- pakan, biomassa & lingkungan ---------- */
    { k: "protein", n: "Protein kasar", p: "% massa (N × 6,25)", m: ["AOAC 984.13", "AOAC 990.03"], i: ["kjeldahl", "dumas"], prod: L(["pke", "pkm"]), re: /protein/i,
      d: "Kjeldahl: sampel didestruksi asam sulfat, nitrogennya didistilasi sebagai amonia lalu dititrasi. Dumas: sampel dibakar dan gas nitrogennya diukur." },
    { k: "serat", n: "Serat kasar", p: "% massa", m: ["AOAC 962.09"], i: ["fiberapp"], prod: L(["pke", "pkm"]), re: /serat kasar/i,
      d: "Sampel direbus berturut-turut dengan asam dan basa encer; sisa yang tidak larut (dikurangi abunya) adalah serat kasar." },
    { k: "minyakpadat", n: "Kadar minyak bahan padat", p: "% massa", m: ["AOCS Ba 3-38", "AOCS Am 2-93", "AOCS Ak 4-95"], i: ["soxhlet", "nmr"],
      prod: L(["pke", "pkm", "pk", "tbs", "efb", "fiber-frond", "sbe", "de-oiled-be", "decanter-solid"]), re: /sisa minyak|kadar minyak|kandungan minyak/i,
      d: "Soxhlet: minyak diekstrak berulang dengan heksana atau petroleum eter lalu ditimbang. NMR resolusi rendah memberi hasil cepat tanpa pelarut." },
    { k: "mineral", n: "Kalsium & mineral pakan", p: "% atau mg/kg", m: ["AOAC 968.08"], i: ["aas", "icp"], prod: L(["bypass-fat", "metallic-soap", "calcium-stearate", "bunch-ash", "compost"]), re: /kalsium|k₂o/i,
      d: "Sampel diabukan, dilarutkan dalam asam, lalu kadar logamnya dibaca dengan AAS atau ICP." },
    { k: "kalor", n: "Nilai kalor", p: "MJ/kg atau kkal/kg", m: ["ISO 18125", "ASTM D5865"], i: ["bomb"],
      prod: L(BIOM, ["glycerin-pitch"]), re: /nilai kalor/i, d: "Sampel dibakar dalam bom berisi oksigen bertekanan di dalam bejana air; kenaikan suhu air menunjukkan energinya." },
    { k: "proksimat", n: "Air, abu & zat terbang biomassa", p: "% massa", m: ["ISO 18134-2", "ISO 18122", "ISO 18123"], i: ["oven", "tanur"],
      prod: L(BIOM, ["activated-carbon", "bunch-ash"]), re: /\bair\b|^abu|kadar abu/i, only: L(BIOM, ["activated-carbon", "bunch-ash"]),
      d: "Analisis proksimat: pengeringan pada ±105 °C (air), pembakaran pada ±550 °C (abu), dan pemanasan tanpa udara pada ±900 °C (zat terbang)." },
    { k: "karbonaktif", n: "Bilangan iod & luas permukaan karbon aktif", p: "mg I₂/g; m²/g", m: ["ASTM D4607", "SNI 06-3730-1995", "ISO 9277"], i: ["titrasi", "bet"],
      prod: L(["activated-carbon", "biochar", "shell-charcoal"]), re: /bilangan iod|luas permukaan/i, only: L(["activated-carbon", "biochar", "shell-charcoal"]),
      d: "Bilangan iod: karbon dikocok dengan larutan iodin dan sisa iodin dititrasi. Luas permukaan BET: banyaknya gas nitrogen yang menempel pada suhu sangat dingin." },
    { k: "kompos", n: "C-organik, nitrogen, rasio C/N & kalium", p: "% massa; rasio", m: ["SNI 19-7030-2004"], i: ["chns", "kjeldahl", "aas"],
      prod: L(["compost", "bunch-ash", "efb", "biochar"]), re: /c\/n|k₂o/i, d: "Karbon dan nitrogen dengan penganalisis unsur atau Kjeldahl; kalium dengan AAS setelah destruksi." },
    { k: "limbah", n: "BOD, COD & minyak-lemak limbah cair", p: "mg/L", m: ["SNI 6989.72:2009", "SNI 6989.2:2019", "SNI 6989.10:2011", "APHA 5210 B", "APHA 5220", "APHA 5520"], i: ["bod", "cod", "ekstraksi"],
      prod: L(["pome-oil", "biogas"]), re: /bod|cod|minyak & lemak pome/i,
      d: "Untuk POME (limbah cair PKS), bukan produk. Menentukan izin pembuangan dan berapa minyak yang masih bisa dikutip." },
    { k: "formal", n: "Emisi formaldehida panel", p: "mg/L (desikator) atau mg/m³ (ruang uji)", m: ["JIS A 1460", "EN 717-1"], i: ["desikator", "uvvis"],
      prod: L(["palm-plywood", "fibreboard"]), re: /formaldehida/i, d: "Potongan papan disimpan dalam desikator berisi air; formaldehida yang terserap air dibaca dengan spektrofotometer." },
    { k: "kappa", n: "Bilangan kappa pulp", p: "angka kappa", m: ["ISO 302", "TAPPI T 236"], i: ["titrasi"], prod: L(["efb-pulp", "mcc"]), re: /kappa/i,
      d: "Pulp direaksikan dengan kalium permanganat; banyaknya yang terpakai sebanding dengan sisa lignin." },
    { k: "brix", n: "Brix (padatan terlarut)", p: "°Brix", m: ["Permenperin 32/2024 (lampiran)"], i: ["refraktometer"], prod: L(["glucose", "xylose", "lignin"]), re: /brix|konsentrasi gula/i,
      d: "Indeks bias larutan diukur dengan refraktometer dan dikonversi ke kadar padatan terlarut." },
    { k: "etanol", n: "Kadar etanol", p: "% volume", m: ["ASTM D5501", "SNI 7390:2012"], i: ["gcfid", "densitometer"], prod: L(["bioethanol"]), re: /kadar etanol/i,
      d: "GC untuk kadar tepat; massa jenis untuk pemeriksaan cepat di pabrik." },

    /* ---------- uji pembeda di lampiran Permenperin ---------- */
    { k: "break", n: "Break test (uji getah)", p: "kualitatif: positif atau negatif", m: ["Permenperin 32/2024 (lampiran)", "AOCS Ca 12-55"], i: ["pemanas"],
      prod: L(["split-fa", "split-pfad", "hydro-pfad", "hydrofat", "hydro-pk"]),
      d: "Sampel dipanaskan cepat; bila masih mengandung getah (fosfatida), terbentuk gumpalan atau endapan. Lampiran Permenperin 32/2024 memakainya untuk membedakan produk berbahan minyak mentah (positif) dari yang berbahan minyak dimurnikan (negatif). Untuk hasil yang lebih presisi, lampiran menyebut uji lanjutan dengan AOCS Ca 12-55 (kadar fosfor minyak nabati)." },
    { k: "intikadar", n: "Kadar inti dalam cangkang", p: "% massa", m: ["Permenperin 32/2024 (lampiran)"], i: ["neraca"], prod: L(["pks-shell"]), re: /kadar inti|inti terikut/i,
      d: "Contoh cangkang dipilah, inti yang terbawa dipisahkan dan ditimbang. Lampiran Permenperin menetapkan batas < 2%." }
  ];

  const inst = {
    titrasi: { n: "Buret & titrator otomatis", a: "titrator", d: "Alat untuk meneteskan larutan baku sampai reaksi tepat habis. Titrator otomatis memakai elektroda untuk menentukan titik akhir, sehingga lebih teliti dan tidak bergantung pada mata analis." },
    refluks: { n: "Perangkat refluks", a: "kondensor refluks", d: "Labu dengan pendingin tegak agar campuran bisa dididihkan lama tanpa pelarutnya habis menguap; dipakai untuk penyabunan." },
    neraca: { n: "Neraca analitik", a: "timbangan 0,1 mg", d: "Timbangan dengan ketelitian 0,1 mg. Hampir semua uji kadar dimulai dan diakhiri di sini." },
    oven: { n: "Oven pengering", a: "oven", d: "Pemanas bersuhu tetap untuk mengeringkan sampel sampai beratnya tidak berubah lagi." },
    saring: { n: "Penyaring vakum & cawan Gooch", a: "filtrasi vakum", d: "Penyaring yang dibantu isapan pompa vakum, dipakai untuk menahan kotoran yang tidak larut." },
    kf: { n: "Titrator Karl Fischer", a: "KF", d: "Titrator khusus air. Versi volumetrik untuk kadar air sedang, versi kulometrik untuk kadar ppm seperti pada biodiesel." },
    uvvis: { n: "Spektrofotometer UV-Vis", a: "UV-Vis", d: "Mengukur berapa banyak cahaya ultraungu atau tampak yang diserap larutan pada panjang gelombang tertentu. Dipakai untuk DOBI, karoten, anisidin, fosfor, dan formaldehida." },
    lovibond: { n: "Tintometer Lovibond", a: "Lovibond", d: "Pembanding warna minyak dengan kaca standar merah dan kuning; versi otomatis membaca dengan sensor tetapi tetap memakai satuan Lovibond." },
    kolorimeter: { n: "Kolorimeter warna cairan", a: "kolorimeter Gardner/APHA", d: "Spektrofotometer warna yang menghitung skala Gardner, APHA (Pt-Co), atau Klett untuk cairan bening sampai kecokelatan." },
    gcfid: { n: "Kromatografi gas dengan detektor ionisasi nyala", a: "GC-FID", d: "Memisahkan campuran yang bisa diuapkan di dalam kolom kapiler panjang, lalu membakar tiap komponen yang keluar di nyala hidrogen dan mengukur arusnya. Alat utama untuk komposisi asam lemak, kadar ester biodiesel, gliserida, dan kemurnian oleokimia." },
    gcms: { n: "Kromatografi gas dengan spektrometer massa", a: "GC-MS", d: "Seperti GC, tetapi detektornya memecah molekul dan menimbang pecahannya, sehingga identitas senyawa bisa dipastikan. Dipakai untuk kontaminan berkadar sangat kecil seperti 3-MCPD dan glisidil ester." },
    gchs: { n: "GC headspace", a: "HS-GC", d: "Hanya uap di atas sampel yang dipanaskan yang disuntikkan ke GC. Cocok untuk zat mudah menguap seperti metanol atau 1,4-dioksan di dalam matriks yang kotor." },
    hplc: { n: "Kromatografi cair kinerja tinggi", a: "HPLC", d: "Memisahkan senyawa dalam larutan yang dipompa melewati kolom bertekanan tinggi. Dengan detektor fluoresensi untuk vitamin E dan aflatoksin, UV untuk vitamin A dan karoten, RI atau ELSD untuk trigliserida." },
    nmr: { n: "NMR resolusi rendah (NMR pulsa)", a: "p-NMR", d: "Membaca sinyal inti hidrogen dalam medan magnet. Sinyal dari bagian padat cepat hilang, dari bagian cair lebih lama, sehingga persentase lemak padat (SFC) atau kadar minyak bisa diukur dalam hitungan detik." },
    dsc: { n: "Kalorimetri pemindaian diferensial", a: "DSC", d: "Mencatat panas yang diserap atau dilepas sampel saat dipanaskan dan didinginkan, sehingga kurva leleh dan kristalisasi lemak terlihat." },
    xrd: { n: "Difraktometer sinar-X", a: "XRD", d: "Membaca pola pantulan sinar-X oleh kristal. Tiap bentuk kristal lemak (α, β', β) punya pola jarak yang khas." },
    icp: { n: "Spektrometer emisi optik plasma (ICP-OES) / ICP-MS", a: "ICP-OES", d: "Sampel diuapkan ke dalam plasma bersuhu ribuan derajat; tiap unsur memancarkan cahaya dengan warna khas. Banyak unsur (P, Fe, Ni, Na, K, Ca, Mg) bisa dibaca sekaligus." },
    aas: { n: "Spektrometer serapan atom", a: "AAS", d: "Mengukur serapan cahaya oleh atom logam yang dikabutkan dalam nyala atau tungku grafit. Satu unsur per pengukuran, lebih murah daripada ICP." },
    xrf: { n: "Spektrometer fluoresensi sinar-X", a: "XRF (ED/WD)", d: "Menembakkan sinar-X ke sampel; tiap unsur memancarkan sinar-X balik dengan energi khas. Cepat dan tanpa merusak sampel; dipakai untuk sulfur, klor, dan unsur lain di bahan bakar dan biomassa." },
    uvf: { n: "Penganalisis sulfur UV-fluoresensi", a: "UVF sulfur", d: "Sampel dibakar sehingga sulfur menjadi SO₂, lalu SO₂ disinari ultraungu dan cahaya pendarnya diukur. Untuk sulfur sangat rendah di bahan bakar." },
    ftir: { n: "Spektrometer inframerah transformasi Fourier", a: "FTIR", d: "Membaca serapan sinar inframerah oleh ikatan kimia tertentu, misalnya gugus ester atau ikatan rangkap trans. Cepat, cocok untuk penapisan." },
    rancimat: { n: "Rancimat / Oxidative Stability Instrument", a: "Rancimat (OSI)", d: "Memanaskan sampel sambil mengalirkan udara, lalu memantau daya hantar listrik air penangkap uap asam. Hasilnya waktu induksi dalam jam." },
    viskometer: { n: "Viskometer kapiler & bak suhu tetap", a: "viskometer", d: "Pipa kaca berkapiler (Ubbelohde, Cannon-Fenske) yang direndam dalam bak bersuhu tetap; waktu alir sampel diukur dengan stopwatch atau sensor." },
    densitometer: { n: "Densitometer digital / hidrometer", a: "densitometer", d: "Densitometer mengukur frekuensi getar tabung-U yang berisi sampel; makin berat sampel, makin lambat getarannya. Hidrometer kaca adalah versi manual." },
    pmcc: { n: "Penguji titik nyala Pensky-Martens", a: "PMCC", d: "Cawan tertutup yang dipanaskan sambil diaduk; api kecil dicelupkan berkala sampai uap sampel menyala." },
    cfr: { n: "Mesin uji CFR / penguji angka setana turunan", a: "CFR, IQT", d: "Mesin diesel satu silinder khusus uji (ASTM D613), atau ruang bakar bervolume tetap yang mengukur jeda penyalaan (ASTM D6890)." },
    coldflow: { n: "Penguji titik kabut & CFPP", a: "penguji aliran dingin", d: "Mendinginkan bahan bakar dengan laju tertentu sambil mendeteksi kristal pertama (titik kabut) atau saat saringan baku tersumbat (CFPP)." },
    jetfreeze: { n: "Penguji titik beku bahan bakar jet", a: "freezing point tester", d: "Mendinginkan avtur sampai kristal terbentuk lalu memanaskannya lagi; suhu saat kristal terakhir hilang adalah titik bekunya." },
    distilasi: { n: "Alat distilasi atmosferik", a: "distilasi ASTM D86", d: "Memanaskan bahan bakar dan mencatat suhu setiap kali persentase tertentu sudah menguap; menghasilkan kurva distilasi." },
    kapiler: { n: "Tabung kapiler & penangas titik leleh", a: "SMP", d: "Lemak diisikan ke tabung kaca kecil, dibekukan, lalu dipanaskan perlahan dalam air untuk melihat suhu lelehnya." },
    penangas: { n: "Penangas pendingin/pemanas berpengatur", a: "penangas", d: "Bak cairan yang suhunya bisa dinaikkan atau diturunkan perlahan dan teliti, dipakai untuk titik keruh minyak dan titik kabut surfaktan." },
    titerapp: { n: "Perangkat titer", a: "tabung titer", d: "Tabung kaca berdinding ganda dengan termometer presisi untuk mengamati suhu pembekuan asam lemak." },
    tpm: { n: "Sensor senyawa polar (pengukur TPM)", a: "TPM meter", d: "Alat genggam yang mengukur sifat listrik minyak goreng panas untuk memperkirakan senyawa polar; dipakai untuk penapisan di dapur." },
    kolom: { n: "Kolom kromatografi silika", a: "kolom silika", d: "Tabung berisi silika untuk memisahkan fraksi polar dan nonpolar minyak secara gravimetri." },
    ekstraksi: { n: "Corong pisah, rotavapor & ekstraksi pelarut", a: "ekstraksi pelarut", d: "Perangkat untuk memisahkan zat dengan pelarut lalu menguapkan pelarutnya pada tekanan rendah sebelum ditimbang." },
    soxhlet: { n: "Ekstraktor Soxhlet", a: "Soxhlet", d: "Pelarut dididihkan, mengembun di atas sampel padat, dan mengalir kembali berulang-ulang sehingga minyak terekstrak habis." },
    kjeldahl: { n: "Perangkat Kjeldahl", a: "Kjeldahl", d: "Destruksi sampel dengan asam sulfat pekat, distilasi amonia, lalu titrasi. Cara baku penentuan nitrogen dan protein." },
    dumas: { n: "Penganalisis nitrogen Dumas", a: "Dumas", d: "Membakar sampel pada suhu tinggi dan mengukur gas nitrogen yang terbentuk; lebih cepat daripada Kjeldahl tanpa asam pekat." },
    fiberapp: { n: "Penganalisis serat", a: "fiber analyzer", d: "Merebus sampel dengan asam dan basa encer secara otomatis dalam kantong saring lalu menimbang sisanya." },
    elisa: { n: "Kit ELISA / uji cepat imunokimia", a: "ELISA", d: "Memakai antibodi yang hanya menempel pada racun tertentu; perubahan warna menunjukkan kadarnya. Untuk penapisan cepat aflatoksin." },
    bomb: { n: "Kalorimeter bom", a: "bomb calorimeter", d: "Sampel dibakar dalam wadah baja berisi oksigen bertekanan yang direndam air; kenaikan suhu air menunjukkan nilai kalor." },
    tanur: { n: "Tanur (muffle furnace)", a: "tanur", d: "Tungku listrik bersuhu sampai ±1.000 °C untuk mengabukan sampel atau mengukur zat terbang." },
    bet: { n: "Penganalisis adsorpsi gas (BET)", a: "BET", d: "Mengukur berapa banyak gas nitrogen menempel di permukaan pori pada suhu nitrogen cair; dari situ dihitung luas permukaan per gram." },
    chns: { n: "Penganalisis unsur CHNS", a: "CHNS analyzer", d: "Membakar sampel sempurna dan mengukur CO₂, H₂O, N₂, dan SO₂ yang terbentuk untuk menghitung kadar karbon, hidrogen, nitrogen, dan sulfur." },
    bod: { n: "Inkubator BOD & pengukur oksigen terlarut", a: "BOD", d: "Sampel air diinkubasi 5 hari pada 20 °C; penurunan oksigen terlarut menunjukkan bahan organik yang bisa diurai mikroba." },
    cod: { n: "Reaktor COD & spektrofotometer", a: "COD", d: "Sampel dipanaskan dengan dikromat kuat; dikromat yang terpakai menunjukkan seluruh bahan yang bisa dioksidasi." },
    desikator: { n: "Desikator uji emisi", a: "desikator", d: "Wadah kaca tertutup tempat potongan papan disimpan bersama air penangkap formaldehida." },
    refraktometer: { n: "Refraktometer", a: "refraktometer", d: "Mengukur pembelokan cahaya oleh larutan; makin pekat larutan gula, makin besar pembelokannya (°Brix)." },
    phmeter: { n: "pH meter", a: "pH meter", d: "Elektroda kaca yang mengukur keasaman larutan." },
    korosi: { n: "Bak uji korosi lempeng tembaga", a: "copper strip", d: "Lempeng tembaga dicelup dalam bahan bakar panas lalu warnanya dibandingkan dengan standar." },
    sentrifus: { n: "Sentrifus laboratorium", a: "sentrifus", d: "Memutar tabung sampel sangat cepat sehingga air dan sedimen mengendap dan bisa dibaca volumenya." },
    pemanas: { n: "Pemanas & tabung uji", a: "pemanas", d: "Perangkat sederhana untuk memanaskan sampel dengan cepat dan mengamati perubahan fisiknya." },
    panel: { n: "Ruang uji sensoris & panelis terlatih", a: "panel sensoris", d: "Ruang bebas bau dengan panelis yang dilatih mengenali bau dan rasa menyimpang pada minyak." },
    laser: { n: "Penganalisis ukuran partikel difraksi laser", a: "difraksi laser", d: "Mengukur pola hamburan sinar laser oleh partikel untuk menghitung sebaran ukurannya." },
    ola: { n: "Peralatan laboratorium umum (ordinary lab apparatus)", a: "OLA", d: "Perlengkapan dasar yang ada di setiap laboratorium kimia: gelas piala, labu Erlenmeyer, labu takar, pipet, gelas ukur, corong, cawan, termometer, pengaduk magnet, dan pelat pemanas. Tidak khusus untuk satu uji, tetapi hampir semua uji kimia basah (titrasi, gravimetri, ekstraksi) memerlukannya." }
  };
  // uji kimia basah dan gravimetri selalu memerlukan peralatan laboratorium umum
  const WET = ["titrasi", "refluks", "oven", "saring", "ekstraksi", "soxhlet", "kjeldahl", "kapiler", "titerapp", "pemanas", "desikator", "tanur", "bod", "cod", "fiberapp"];
  tests.forEach((t) => { if (!t.i.includes("ola") && t.i.some((k) => WET.includes(k))) t.i.push("ola"); });

  const org = {
    AOCS: { n: "American Oil Chemists' Society", d: "Official Methods and Recommended Practices: acuan utama analisis minyak, lemak, dan oleokimia; paling sering dirujuk dalam kontrak dagang minyak nabati." },
    ISO: { n: "International Organization for Standardization", d: "Standar internasional; banyak diadopsi menjadi SNI ISO. Untuk minyak dan lemak umumnya dari komite ISO/TC 34/SC 11." },
    SNI: { n: "Standar Nasional Indonesia (BSN)", d: "Spesifikasi produk dan metode uji nasional. Sebagian wajib diterapkan, misalnya minyak goreng sawit dan biodiesel." },
    ASTM: { n: "ASTM International", d: "Acuan utama untuk bahan bakar dan produk minyak bumi, termasuk biodiesel (ASTM D6751) dan bioavtur (ASTM D7566)." },
    EN: { n: "European Norm (standar Eropa, disusun CEN)", d: "Standar Eropa yang disusun Comité Européen de Normalisation (CEN). Spesifikasi biodiesel EN 14214 dan metode-metodenya (EN 14103, EN 14105, EN 14112) banyak diacu di luar Eropa." },
    JIS: { n: "Japanese Industrial Standards", d: "Standar industri Jepang. JIS K 0070 untuk angka asam, penyabunan, yodium, dan hidroksil bahan kimia; JIS K 22xx untuk minyak bumi; dipakai pembeli dari Jepang." },
    MPOB: { n: "Malaysian Palm Oil Board", d: "Kumpulan metode uji khusus sawit (seri p2.x), misalnya DOBI dan karoten. Banyak dipakai dalam perdagangan CPO di Asia." },
    AOAC: { n: "AOAC International", d: "Official Methods of Analysis untuk pangan, pakan, dan pertanian: protein, serat, mineral, mikotoksin." },
    APHA: { n: "Standard Methods (APHA, AWWA, WEF)", d: "Standard Methods for the Examination of Water and Wastewater: acuan analisis air dan limbah cair." },
    USP: { n: "United States Pharmacopeia", d: "Farmakope Amerika Serikat; monografinya menetapkan uji dan batas mutu bahan farmasi seperti gliserin." },
    "Ph.": { n: "Farmakope Eropa (Ph. Eur.)", d: "Farmakope Eropa, setara USP untuk pasar Eropa." },
    Farmakope: { n: "Farmakope Indonesia", d: "Farmakope nasional yang diterbitkan Kementerian Kesehatan; acuan mutu bahan obat di Indonesia." },
    TAPPI: { n: "Technical Association of the Pulp and Paper Industry", d: "Metode uji industri pulp dan kertas." },
    Permenperin: { n: "Lampiran Permenperin 32/2024", d: "Lampiran peraturan menetapkan parameter identifikasi teknis tiap komoditas turunan sawit; beberapa uji (break test, Brix, kadar inti) disebut langsung di sana." },
    "GC-MS": { n: "Metode laboratorium tervalidasi", d: "Belum ada satu metode baku yang dipakai luas; laboratorium memakai metode sendiri yang sudah divalidasi." }
  };
  const orgOf = (m) => { const w = m.split(/\s+/)[0]; return org[w] ? w : (w === "EN" ? "EN" : "ISO"); };

  D.lab = { tests, inst, org, orgOf };

  /* tanya-jawab khusus bagian uji lab */
  if (D.faq) D.faq.ujilab = [
    ["Kenapa satu parameter punya beberapa metode standar?", "Tiap penerbit standar (AOCS, ISO, MPOB, SNI, ASTM) menyusun metodenya sendiri untuk pasar dan industri yang berbeda. Prinsipnya sering sama, tetapi detailnya (pelarut, suhu, cara menghitung) bisa berbeda sehingga hasilnya tidak selalu identik. Karena itu kontrak dagang menyebut metode yang disepakati, dan sertifikat analisis harus mencantumkan metode yang dipakai."],
    ["Apa itu laboratorium terakreditasi dan kenapa penting?", "Laboratorium yang sudah dinilai memenuhi SNI ISO/IEC 17025 oleh Komite Akreditasi Nasional (KAN). Artinya metode, alat, kalibrasi, dan kompetensi analisnya diperiksa berkala. Hasil dari laboratorium terakreditasi lebih mudah diterima pembeli, lembaga sertifikasi, dan instansi pemerintah."],
    ["Kapan hasil uji lab menentukan kode HS?", "Ketika uraian pos atau subpos bergantung pada komposisi atau sifat yang tidak terlihat mata: angka yodium memisahkan baris olein dan stearin, kadar gliserol memisahkan gliserol kasar (15.20) dari gliserol murni (29.05), kadar FAME menentukan campuran biodiesel, dan break test di lampiran Permenperin 32/2024 membedakan produk berbahan minyak mentah dari yang dimurnikan. Bea Cukai punya laboratorium sendiri untuk menguji contoh barang bila kode yang diberitahukan diragukan."],
    ["Bagaimana mengambil contoh (sampel) yang mewakili?", "Contoh diambil dari beberapa titik dan kedalaman tangki atau beberapa karung, lalu digabung (komposit), disegel, dan diberi label. Sebagian disimpan sebagai contoh arsip untuk uji ulang bila ada sengketa. Acuan yang lazim: ISO 5555 dan AOCS C 1-47 untuk minyak dan lemak."],
    ["Apa bedanya GC-FID dan GC-MS?", "Keduanya memisahkan senyawa di kolom kromatografi gas. GC-FID membakar tiap senyawa dan mengukur jumlahnya; murah, stabil, dan cocok untuk komposisi asam lemak atau kadar ester. GC-MS menimbang pecahan molekul sehingga identitas senyawa pasti dan kadar yang sangat kecil bisa diukur; dipakai untuk kontaminan seperti 3-MCPD dan glisidil ester."],
    ["Di mana produk sawit bisa diuji?", "Di laboratorium penguji terakreditasi KAN (daftarnya bisa dicek di situs KAN), di laboratorium mutu milik pabrik dan refinery, atau di lembaga riset seperti Pusat Penelitian Kelapa Sawit (PPKS). Untuk ekspor, pembeli sering menunjuk surveyor independen yang mengambil contoh di pelabuhan dan mengujinya di laboratorium rekanan."]
  ];

  // instrumen dan organisasi ikut menjadi istilah yang bisa disentuh (kalau belum ada di glosarium)
  const known = (v) => D.glos.some((g) => g.t.toLowerCase() === v.toLowerCase() || (g.v || []).some((x) => String(x).toLowerCase() === v.toLowerCase()));
  const VAR = { xrf: ["XRF", "EDXRF", "WDXRF"], icp: ["ICP-OES", "ICP-MS", "ICP"], cfr: ["CFR", "IQT", "DCN"], uvf: ["UV-fluoresensi"], rancimat: ["OSI"], pmcc: ["Pensky-Martens"], bet: ["luas permukaan BET"], nmr: ["NMR pulsa", "p-NMR"], kolorimeter: ["skala Gardner"], bomb: ["kalorimeter bom"] };
  const generic = ["neraca", "oven", "pemanas", "penangas", "panel", "kolom", "ekstraksi", "refluks", "desikator", "sentrifus", "saring"];
  Object.entries(inst).forEach(([k, x]) => {
    if (generic.includes(k) || known(x.n) || known(x.a)) return;
    D.glos.push({ t: x.n, a: x.a, c: "mutu", v: [x.a].concat(VAR[k] || []), d: x.d });
  });
  // EN di bagian uji lab berarti European Norm, bukan Catatan Penjelasan (Explanatory Notes) HS
  const enCodes = new Set(["EN 14214", "EN 590", "EN 15940"]);
  tests.forEach((t) => t.m.forEach((m) => { if (/^EN /.test(m)) enCodes.add(m); }));
  D.glos.push({ t: "European Norm (EN, standar Eropa)", a: "European Norm", c: "mutu", v: [...enCodes].filter((x) => !known(x)),
    d: "Kode standar Eropa yang disusun Comité Européen de Normalisation (CEN) dan berlaku di seluruh negara anggotanya. Contoh: EN 14214 spesifikasi biodiesel, EN 14103 kadar ester, EN 590 solar. Jangan tertukar dengan EN di bagian kode HS, yang berarti Catatan Penjelasan (Explanatory Notes) dari WCO." });
  Object.entries(org).forEach(([k, o]) => {
    if (["Ph.", "Farmakope", "GC-MS", "Permenperin", "SNI"].includes(k) || known(k)) return;
    D.glos.push({ t: k + " (" + o.n + ")", c: "mutu", v: [k], d: o.d });
  });
})();
