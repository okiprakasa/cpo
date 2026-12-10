/* =========================================================
   POHON KEPUTUSAN HS: pertanyaan tambahan, catatan & pengecualian
   per pertanyaan, dan daftar hal yang disederhanakan.
   Dimuat setelah data-tambahan.js.
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA, T = D.dtree, Q = T.questions;
  const at = (id) => Q.findIndex((x) => x.id === id);
  const ins = (afterId, q) => Q.splice(afterId ? at(afterId) + 1 : 0, 0, q);

  /* ---------- pertanyaan tambahan ---------- */
  ins(null, { id: "q0", q: "Apakah masih berupa buah atau biji utuh yang belum diambil minyaknya (TBS, inti sawit)?",
    hint: "Dipecah atau tidak, selama minyaknya belum dipisahkan.",
    yes: { code: "12.07", label: "Pos 12.07: biji & buah mengandung minyak" } });
  ins("qa", { id: "qe", q: "Apakah biomassa yang sudah diolah menjadi barang lain (arang, karbon aktif, pulp, kompos/pupuk)?",
    hint: "Pengolahan yang mengubah sifat barang memindahkan pos. Pelet yang hanya dipadatkan tetap 14.04.",
    yes: { code: "44.02", label: "44.02 arang · 38.02 karbon aktif · 47.06 pulp · 31.01 pupuk" } });
  ins("qd", { id: "qf", q: "Apakah olahan pangan yang lemaknya hanya salah satu bahan (krimer, cokelat compound, susu bubuk berlemak nabati)?",
    hint: "Karakter barang ditentukan resep pangan secara keseluruhan, bukan lemaknya.",
    yes: { code: "21.06", label: "21.06 olahan makanan · 18.06 cokelat · 19.01 olahan susu" } });
  // pos 15.16 dan 15.18 dipisah supaya jalurnya tidak tercampur
  const q6 = Q[at("q6")];
  q6.q = "Apakah lemak/minyak yang dihidrogenasi, diinteresterifikasi, direesterifikasi, atau dielaidinisasi?";
  q6.hint = "Proses yang mengubah susunan atau kejenuhan trigliserida, tanpa mengubah jenis barangnya menjadi olahan lain.";
  q6.yes = { code: "15.16", label: "Pos 15.16: lemak & minyak dimodifikasi" };
  ins("q6", { id: "q6b", q: "Apakah minyak yang direbus, dioksidasi, ditiup, dipolimerisasi panas, atau dimodifikasi kimia lain; atau campuran tak dapat dimakan dari minyak yang berbeda?",
    hint: "Minyak terepoksidasi, MTAG, minyak jelantah. Status 'tidak untuk dimakan' saja belum cukup.",
    yes: { code: "15.18", label: "Pos 15.18: minyak dimodifikasi kimia lain / campuran non-pangan" } });

  Object.assign(T.paths, {
    tbs: "q0", pk: "q0",
    "shell-charcoal": "qe", "activated-carbon": "qe", biochar: "qe", "efb-pulp": "qe", compost: "qe",
    creamer: "qf", "compound-choc": "qf", "filled-milk": "qf",
    mtag: "q6b", uco: "q6b", "epoxy-polyol": "q6b"
  });
  Object.keys(T.paths).forEach((k) => { if (!D.items[k]) delete T.paths[k]; });

  /* ---------- catatan & pengecualian per pertanyaan ---------- */
  const EX = {
    q0: [
      "Biji atau buah untuk ditanam (benih) tetap di Bab 12, tetapi pos tarif 8 digitnya berbeda dari yang untuk diolah.",
      "Begitu minyaknya dikeluarkan, minyak masuk Bab 15 dan ampasnya ke 23.06. TBS yang sudah direbus atau dibrondol tetap dianggap buah selama minyaknya belum dipisahkan.",
      "Buah sawit tidak masuk Bab 8 (buah yang dimakan) karena tidak diperdagangkan untuk dimakan sebagai buah."
    ],
    q1: [
      "Catatan 1(d) Bab 15 mengeluarkan bungkil dan residu padat ekstraksi minyak dari Bab 15; tempatnya di 23.04 sampai 23.06.",
      "Bungkil yang sudah dicampur menjadi pakan jadi (ada vitamin, mineral, bahan lain) pindah ke 23.09.",
      "Residu yang masih berupa zat lemak (soapstock, pitch, tanah pemucat berminyak) bukan bungkil; tempatnya 15.22.",
      "Solid decanter dari PKS diperlakukan sebagai residu padat lainnya (2306.90) bila masih bermakna sebagai residu ekstraksi; bila dipakai sebagai pupuk dan sudah diolah, bisa pindah ke Bab 31."
    ],
    qa: [
      "Bab 44 hanya untuk kayu. Cangkang, serat, dan tandan kosong bukan kayu, jadi tidak masuk 44.01 walaupun dipakai sebagai bahan bakar.",
      "Batang sawit (OPT) dibahas sebagai kayu gelondongan 44.03 karena diperdagangkan dalam bentuk batang; ini praktik yang perlu dicek per kasus.",
      "Biomassa yang dicampur perekat lalu dipres menjadi papan masuk Bab 44 (44.10 atau 44.11), bukan 14.04."
    ],
    qe: [
      "Arang dari cangkang masuk 4402.20 karena uraiannya menyebut tegas arang tempurung atau biji.",
      "Karbon aktif (38.02) berbeda dari arang (44.02): karbon aktif sudah diaktifkan dengan uap atau bahan kimia sehingga pori dan luas permukaannya jauh lebih besar.",
      "Kompos dan pupuk organik masuk 31.01 hanya bila asal hewani atau nabati; bila ditambah unsur hara kimia sehingga menjadi pupuk campuran, bisa pindah ke 31.05."
    ],
    q2: [
      "Catatan 7 Bab 38: biodiesel adalah mono-alkil ester asam lemak yang berjenis dipakai sebagai bahan bakar. Metil ester untuk oleokimia (pelarut, bahan surfaktan) bukan biodiesel.",
      "Batas 70% minyak bumi menurut berat menentukan arah campuran: minyak bumi kurang dari 70% tetap 38.26; 70% atau lebih masuk 27.10 (subpos 2710.20 untuk yang mengandung biodiesel).",
      "Metil ester tunggal dengan kemurnian tinggi (misalnya metil palmitat murni) masuk Bab 29 bila tidak berjenis bahan bakar.",
      "Di tingkat 8 digit BTKI, metil ester sawit dibedakan menurut kadar metil ester; yang tidak memenuhi uraian kadar masuk 'lain-lain'."
    ],
    qb: [
      "HVO, bioavtur, dan bensin hijau adalah hidrokarbon tanpa gugus ester, jadi tidak memenuhi definisi biodiesel Catatan 7 Bab 38.",
      "HS 2022 belum punya pos khusus untuk hidrokarbon terbarukan. Banyak negara memakai 27.10 karena molekulnya hidrokarbon sejenis dengan fraksi minyak bumi; sebagian memakai 38.24. Praktiknya belum seragam.",
      "Bila dicampur dengan bahan bakar fosil, komposisi campuran menentukan subposnya."
    ],
    qc: [
      "Catatan 3 Bab 34: zat aktif permukaan harus lolos uji, yaitu larutan 0,5% pada 20 °C yang didiamkan satu jam membentuk cairan bening atau emulsi stabil tanpa pemisahan zat tak larut, dan menurunkan tegangan permukaan air menjadi 4,5 × 10⁻² N/m (45 dyne/cm) atau kurang.",
      "Sabun logam yang tidak larut air (kalsium, seng, magnesium stearat) bukan sabun 34.01; tempatnya Bab 29 (garam asam lemak) atau 38.24 bila campuran.",
      "Sediaan pembersih kulit eceran berbentuk cair atau krim masuk 3401.30; yang berupa kosmetik perawatan (krim, losion) masuk 33.04.",
      "Sabun dalam bentuk mi (soap noodle) tetap 3401.20 walaupun masih bahan setengah jadi untuk pabrik sabun."
    ],
    q3: [
      "Catatan 1 Bab 29: hanya senyawa organik tunggal yang ditentukan secara kimia, termasuk yang mengandung pengotor; campuran isomer tertentu juga diperbolehkan.",
      "Ambang dihitung atas berat kering: asam lemak tunggal 90% atau lebih (asam oleat 85% atau lebih) keluar dari 38.23 ke Bab 29; alkohol lemak tunggal 90% atau lebih ke 29.05.",
      "Gliserol dengan kemurnian 95% atau lebih (berat kering) masuk 2905.45; di bawahnya tetap 15.20.",
      "Catatan 5 Bab 29: ester ikut pos senyawa pembentuknya yang nomor posnya paling akhir; untuk ester gliserol (29.05) dengan asam lemak (29.15 atau 29.16), itu pos asamnya. Garam dengan basa anorganik ikut pos asamnya. Monogliserida tunggal (misalnya GMS murni) karena itu masuk 29.15.",
      "Larutan senyawa tunggal dalam air tetap di Bab 29; tetapi larutan dalam pelarut lain atau penambahan bahan untuk keperluan khusus bisa memindahkannya."
    ],
    q4: [
      "Gliserol yang dimurnikan sampai 95% atau lebih (berat kering) keluar dari 15.20 ke 2905.45.",
      "Glycerol pitch (residu distilasi gliserin) bukan gliserol kasar; Catatan 4 Bab 15 menyebutnya di 15.22.",
      "Gliserin yang diencerkan dengan air tetap mengikuti kemurniannya atas berat kering, bukan kadar dalam larutan."
    ],
    q5: [
      "Catatan 4 Bab 15 menyebut tegas soapstock, oil foots and dregs, stearin pitch, glycerol pitch, dan residu lemak wol sebagai barang 15.22.",
      "Residu yang komponen utamanya sudah bukan zat lemak (misalnya didominasi metil ester atau asam lemak bebas) keluar dari 15.22; asam lemak ke 38.23, metil ester ke 38.24 atau 38.26.",
      "Lampiran Permenperin 32/2024 mencantumkan beberapa residu di 15.22. Pendapat penyusun tentang produk yang dikodekan berbeda ada di Lampiran."
    ],
    q6: [
      "Pos 15.16 mencakup lemak yang dimodifikasi sebagian atau seluruhnya, dimurnikan atau tidak, tetapi belum diolah lebih lanjut. Begitu dicampur dengan lemak lain atau bahan pangan lain menjadi olahan pangan, barang pindah ke 15.17. Catatan Penjelasan 15.16 juga mengeluarkan lemak yang dimodifikasi bersama dari lebih dari satu jenis minyak (ke 15.17 atau 15.18).",
      "Interesterifikasi kimia (katalis natrium metoksida) dan enzimatik (lipase) sama-sama masuk 15.16, karena uraiannya tidak membedakan cara.",
      "Hidrogenasi asam lemak (bukan trigliserida) tidak memindahkan barang ke 15.16; asam lemak terhidrogenasi tetap 38.23.",
      "Untuk membuktikan interesterifikasi, yang dilihat adalah perubahan susunan trigliserida dan profil lelehnya dibanding bahan awal, bukan sekadar perubahan titik leleh karena pencampuran."
    ],
    q6b: [
      "Catatan 3 Bab 15: minyak yang hanya didenaturasi atau dinyatakan tidak layak pangan tetap di pos minyak asalnya, bukan 15.18.",
      "Pos 15.18 mengecualikan proses yang sudah disebut di 15.16 (hidrogenasi, interesterifikasi, reesterifikasi, elaidinisasi).",
      "Campuran tak dapat dimakan di bagian kedua uraian harus dari minyak yang BERBEDA. Satu jenis minyak yang tidak untuk dimakan tidak memenuhi syarat ini.",
      "Minyak jelantah memenuhi bagian pertama (sudah dipanaskan berulang dan teroksidasi sebagian) dan biasanya juga bagian kedua (campuran berbagai minyak)."
    ],
    qd: [
      "Catatan 1(c) Bab 15: olahan pangan yang mengandung lebih dari 15% menurut berat produk pos 04.05 (lemak susu) keluar ke Bab 21.",
      "Campuran fraksi dari minyak yang SAMA (misalnya olein dan stearin sawit) tidak disebut di 15.17, jadi tetap pos minyak asalnya.",
      "Margarin cair tidak masuk 1517.10 (margarin padat), tetapi ke 1517.90.",
      "CBE yang hanya terdiri dari fraksi sawit tanpa modifikasi kimia bisa tetap 15.11; yang dicampur dengan lemak lain masuk 15.17; yang dihidrogenasi atau diinteresterifikasi masuk 15.16 bila hanya dari minyak sawit."
    ],
    qf: [
      "Krimer nabati masuk 21.06 karena resepnya (lemak, sirup glukosa, protein, pengemulsi) menjadikannya olahan makanan, bukan lemak.",
      "Susu bubuk yang lemak susunya diganti lemak nabati tidak lagi di Bab 4; tempatnya 19.01.",
      "Cokelat compound mengandung kakao, jadi masuk 18.06; bentuk curah lebih dari 2 kg di 1806.20.",
      "Kemasan eceran dan bentuk sajian sering mengubah subpos dan pos tarif di tingkat 6 sampai 8 digit."
    ],
    q7: [
      "KUMHS 3(a) didahulukan: bila ada pos yang uraiannya lebih spesifik untuk campuran itu, pos itulah yang dipakai sebelum melihat komponen dominan.",
      "KUMHS 3(b) karakter utama tidak selalu sama dengan komponen terbanyak; untuk produk sawit, komponen terbanyak biasanya yang memberi karakter, tetapi fungsi dan pemakaian juga dipertimbangkan.",
      "Bila tidak ada yang dominan, KUMHS 3(c) memilih pos dengan nomor urut paling akhir di antara pos yang setara.",
      "Hasil uji yang dipakai harus mewakili barang yang dikirim (sampel, metode, dan sertifikat analisis yang menyebut metodenya)."
    ]
  };
  Q.forEach((q) => { if (EX[q.id]) q.ex = EX[q.id]; });
  T.final.ex = EX.q7;

  /* ---------- hal yang disederhanakan ---------- */
  T.simplified = [
    ["Urutan pertanyaan", "Pohon ini menanyakan dulu hal yang paling sering menjadi pengecualian (bungkil, biodiesel, senyawa tunggal, residu yang disebut Catatan Bab). Urutan resmi tetap KUMHS 1: teks pos dan Catatan Bagian atau Bab dibaca lebih dulu, baru KUMHS 2 sampai 6 bila perlu."],
    ["Cakupan barang", "Hanya produk sawit yang dibahas di situs ini. Barang dari minyak lain, lemak hewani, atau bahan sintetis tidak ditelusuri, walaupun posnya bisa sama."],
    ["Tingkat kedalaman", "Sebagian besar jalur berhenti di pos (4 digit) atau subpos (6 digit). Digit ke-7 dan ke-8 BTKI dibedakan oleh hal yang tidak ditanyakan di sini: angka yodium, kadar ester, bentuk, dan berat kemasan."],
    ["Ambang angka", "Ambang 90% (asam lemak dan alkohol lemak), 85% (asam oleat), 95% (gliserol), dan 70% (minyak bumi dalam campuran biodiesel) ditulis tanpa rincian cara hitungnya. Semuanya atas berat kering atau berat, menurut teks yang berlaku."],
    ["Campuran", "Hanya KUMHS 3(b) dan 3(c) yang dipakai di pertanyaan terakhir. KUMHS 3(a) (pos paling spesifik) dan penilaian karakter utama berdasarkan fungsi tidak dimodelkan."],
    ["Barang tidak lengkap, set, dan kemasan", "KUMHS 2(a) (barang belum lengkap atau belum dirakit), set eceran di KUMHS 3(b), dan KUMHS 5 (kemasan) tidak dibahas."],
    ["Pemakaian akhir", "Beberapa pos bergantung pada pemakaian (bahan bakar, pangan, pakan, kosmetik). Pohon ini menganggap pemakaian sudah jelas dari jenis barangnya; dalam praktik, bukti peruntukan bisa diminta."],
    ["Bahan bakar hidrokarbon terbarukan", "Jalur ke 27.10 mengikuti praktik banyak negara, bukan pos yang menyebut barangnya secara tegas. Penetapan bisa berbeda antarnegara."],
    ["Edisi", "Rujukan yang dipakai HS 2022 dan BTKI 2022. Edisi HS berikutnya dan perubahan BTKI dapat menggeser pos, subpos, atau pos tarif."],
    ["Kekuatan hukum", "Hasil pohon ini bukan penetapan klasifikasi. Kode yang mengikat ditetapkan DJBC; untuk kepastian sebelum impor dapat diajukan permohonan penetapan klasifikasi barang (advance ruling), dan untuk ekspor dapat ditanyakan ke kantor bea cukai. Lampiran Permenperin 32/2024 tetap berlaku untuk keperluan yang diaturnya."]
  ];
})();
