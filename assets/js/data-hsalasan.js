/* =========================================================
   KAJIAN HS: kenapa kode ini, dan kenapa bukan kode lain.
   Analisis penyusun untuk belajar, ditelusuri dari BTKI 2022, KUMHS,
   Catatan Bab, dan Catatan Penjelasan (EN) WCO. Kode yang mengikat
   ditetapkan DJBC berdasarkan BTKI yang berlaku.

   pos[NN.NN]  w = alasan pos ini cocok, n = [pos lain, kenapa bukan], cek = yang perlu dibuktikan
   item[id]    w = alasan tambahan khusus produk, n = kenapa bukan (khusus), b = [kondisi, kode, alasan]
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA;

  const pos = {
    "12.07": {
      w: ["Pos 12.07 mencakup biji dan buah yang dipakai terutama untuk diambil minyaknya. Buah dan inti sawit termasuk di sini karena nilai utamanya adalah minyak yang dikandungnya.",
          "Barangnya masih utuh sebagai buah atau biji. Belum ada minyak yang dipisahkan, jadi belum masuk Bab 15."],
      n: [["08", "Bab 8 untuk buah yang dimakan sebagai buah. Buah sawit tidak dikonsumsi sebagai buah segar; ia diolah untuk minyak, sehingga tergolong buah mengandung minyak di Bab 12."],
          ["15.11", "Bab 15 baru berlaku setelah minyaknya dikeluarkan. TBS dan inti sawit masih berupa bahan mentahnya."],
          ["23.06", "Pos 23.06 untuk bungkil, yaitu sisa setelah minyak diambil. Inti sawit utuh justru masih mengandung minyak sekitar 45–50%."]],
      cek: "Bentuk barang (utuh, dipecah, atau sudah diekstraksi) dan peruntukannya (untuk ditanam atau diolah) yang membedakan digit ke-7 dan ke-8." },
    "13.02": {
      w: ["Pos 13.02 mencakup sari dan ekstrak nabati, termasuk yang dipekatkan. Fenolik sawit adalah ekstrak larut air dari cairan buah sawit, jadi sesuai uraian pos ini.",
          "Ekstraknya masih berupa campuran banyak senyawa alami, bukan satu senyawa kimia yang terdefinisi."],
      n: [["15", "Bab 15 untuk lemak dan minyak. Fenolik sawit justru bagian yang larut air, bukan minyaknya."],
          ["29", "Bab 29 hanya untuk senyawa tunggal yang ditentukan secara kimia (Catatan 1 Bab 29). Ekstrak ini campuran."],
          ["21.06", "Bila sudah diformulasikan dan dikemas sebagai suplemen siap konsumsi, barangnya bergeser ke olahan pangan 21.06. Ekstrak curah tetap 13.02."]],
      cek: "Apakah masih ekstrak curah atau sudah diformulasi sebagai suplemen, dan apakah ada bahan tambahan." },
    "14.04": {
      w: ["Pos 14.04 adalah tempat produk nabati yang tidak disebut di pos lain mana pun. Cangkang, tandan kosong, serat, dan pelepah sawit adalah bahan nabati yang tidak punya pos khusus di Bab 6 sampai 13.",
          "BTKI bahkan membuat pos tarif khusus untuk cangkang (1404.90.91) dan tandan kosong (1404.90.92). Pos yang menyebut barangnya secara khusus didahulukan (KUMHS 1 dan 6)."],
      n: [["44.01", "Bab 44 untuk kayu. Pohon sawit adalah tumbuhan monokotil; cangkang, serat buah, dan tandan kosong bukan kayu. Pos 44.01 hanya untuk kayu bakar, serpih kayu, dan limbah kayu."],
          ["23.06", "Pos 23.06 untuk sisa padat setelah minyak diekstraksi (bungkil). Cangkang dan tandan kosong dipisahkan secara mekanis sebelum atau tanpa ekstraksi minyak, jadi bukan bungkil."],
          ["12.07", "Bab 12 untuk biji atau buah yang masih diambil minyaknya. Cangkang dan tandan kosong sudah tidak berisi minyak yang bernilai."]],
      cek: "Apakah barang sudah diolah menjadi barang pos lain (misalnya arang 44.02, pelet, kompos 31.01, atau pulp 47.06)." },
    "15.11": {
      w: ["Uraian pos 15.11: minyak kelapa sawit dan fraksinya, dimurnikan maupun tidak, tetapi tidak dimodifikasi secara kimia. Barang ini minyak dari daging buah sawit (mesokarp).",
          "Pemurnian (degumming, pemucatan, netralisasi, deodorisasi) dan fraksinasi hanya membuang kotoran atau memisahkan bagian cair dan padat. Molekul trigliseridanya tidak diubah, jadi barang tetap di 15.11.",
          "Di tingkat subpos (KUMHS 6) pilihannya hanya dua: 1511.10 minyak kasar, atau 1511.90 lain-lain (minyak dimurnikan dan semua fraksi). Digit ke-7 dan ke-8 BTKI membedakan dimurnikan atau kasar, stearin atau olein, angka yodium, dan kemasan."],
      n: [["15.13", "Pos 15.13 untuk minyak dari INTI sawit (minyak laurik). Minyak daging buah dan minyak inti punya pos berbeda walaupun dari buah yang sama."],
          ["15.16", "Pos 15.16 untuk lemak yang dihidrogenasi, diinteresterifikasi, atau direesterifikasi. Selama hanya dimurnikan atau difraksinasi, minyak tidak masuk 15.16."],
          ["15.17", "Pos 15.17 untuk campuran fraksi dari minyak yang BERBEDA jenis, atau olahan lemak pangan (margarin, shortening). Campuran olein dan stearin dari minyak sawit yang sama tetap 15.11."],
          ["15.18", "Pos 15.18 menuntut modifikasi kimia (dioksidasi, dipolimerisasi, dan sebagainya) atau campuran tak dapat dimakan dari minyak yang berbeda. Status 'tidak untuk dimakan' saja tidak cukup."],
          ["38.23", "Bila asam lemak bebas lebih dominan daripada trigliserida, karakter utamanya berubah menjadi asam lemak industri atau acid oil (KUMHS 3b), dan Catatan 1 Bab 15 mengeluarkannya dari Bab 15."]],
      cek: "Tingkat pemurnian (kasar atau dimurnikan), jenis fraksi, angka yodium, kemasan (≤ 25 kg atau curah), dan untuk barang dari aliran limbah: kadar ALB dibanding trigliserida." },
    "15.13": {
      w: ["Uraian pos 15.13: minyak kelapa (kopra), minyak inti sawit, atau minyak babassu dan fraksinya, dimurnikan maupun tidak, tetapi tidak dimodifikasi secara kimia. Barang ini berasal dari inti (kernel) sawit.",
          "Subpos 1513.21 untuk minyak inti sawit atau babassu yang kasar, 1513.29 untuk yang dimurnikan dan fraksinya. Digit ke-7 dan ke-8 membedakan minyak, stearin, dan olein, kasar atau dimurnikan."],
      n: [["15.11", "Pos 15.11 untuk minyak daging buah sawit. Minyak inti berbeda komposisinya (kaya laurat C12) dan punya pos sendiri."],
          ["15.16", "Hanya bila sudah dihidrogenasi atau diinteresterifikasi."],
          ["15.17", "Hanya bila dicampur dengan lemak jenis lain atau diolah menjadi olahan pangan."],
          ["38.23", "Bila asam lemak bebas yang dominan (misalnya PKFAD), barang keluar dari Bab 15 ke 38.23."]],
      cek: "Kasar atau dimurnikan, jenis fraksi, dan asal (inti sawit, bukan kelapa)." },
    "15.16": {
      w: ["Uraian pos 15.16: lemak dan minyak serta fraksinya yang dihidrogenasi sebagian atau seluruhnya, diinteresterifikasi, direesterifikasi, atau dielaidinisasi, dimurnikan maupun tidak, tetapi tidak diolah lebih lanjut.",
          "Proses-proses itu mengubah susunan atau tingkat kejenuhan trigliserida, jadi barang tidak lagi 'tidak dimodifikasi secara kimia' seperti syarat pos 15.11 dan 15.13. Pos 15.16 menyebut proses ini secara tegas.",
          "Barang tetap berupa trigliserida (lemak), jadi tetap di Bab 15. Digit ke-7 dan ke-8 BTKI dibedakan jenis proses, asal minyak (buah atau inti sawit), dan bentuk barang (serpih atau bentuk lain untuk lemak terhidrogenasi).",
          "Catatan Penjelasan 15.16 membatasi pos ini pada modifikasi yang melibatkan satu jenis lemak atau minyak. Bila hidrogenasi atau interesterifikasi melibatkan lebih dari satu jenis, barang masuk 15.17 (dapat dimakan) atau 15.18."],
      n: [["15.11 / 15.13", "Kedua pos itu mensyaratkan minyak tidak dimodifikasi secara kimia. Hidrogenasi dan interesterifikasi termasuk modifikasi."],
          ["15.17", "Bila lemak terhidrogenasi dicampur dengan lemak lain atau diolah lebih lanjut (diemulsikan, ditekstur), barang menjadi olahan lemak pangan 15.17. Pos 15.16 hanya untuk yang 'tidak diolah lebih lanjut'."],
          ["15.18", "Uraian pos 15.18 secara tegas mengecualikan proses pos 15.16."],
          ["38.23", "Hidrogenasi asam lemak (bukan trigliserida) tetap asam lemak 38.23. Pos 15.16 hanya untuk lemak dan minyak."]],
      cek: "Proses apa yang dipakai (hidrogenasi, interesterifikasi, re-esterifikasi), asal minyak, dan apakah ada campuran atau olahan lanjut." },
    "15.17": {
      w: ["Uraian pos 15.17: margarin; campuran atau olahan pangan dari lemak atau minyak (atau fraksinya) dari BERBAGAI jenis, selain pos 15.16.",
          "Barang ini campuran lemak berbeda jenis (misalnya sawit dengan inti sawit atau lemak terhidrogenasi) atau sudah diolah sebagai lemak pangan (diemulsikan dengan air, ditekstur, ditambah pengemulsi). Karakter utamanya tetap lemak, sehingga masih di Bab 15.",
          "Subpos 1517.10 khusus margarin padat; 1517.90 untuk lainnya (ghee tiruan, margarin cair, shortening, campuran lain)."],
      n: [["15.11", "Campuran fraksi dari minyak sawit yang SAMA (misalnya olein dengan stearin sawit) tidak disebut di 15.17 dan tetap 15.11. Pos 15.17 butuh lemak yang berbeda jenis atau olahan."],
          ["15.16", "Satu lemak terhidrogenasi atau terinteresterifikasi tanpa campuran dan tanpa olahan lanjut tetap 15.16. Sebaliknya, lemak yang dimodifikasi bersama dari lebih dari satu jenis minyak justru masuk 15.17 menurut Catatan Penjelasan."],
          ["21.06", "Pos 21.06 untuk olahan pangan yang karakternya bukan lagi lemak (misalnya krimer). Bila lemak masih komponen utama dan fungsinya sebagai lemak, barang tetap 15.17."],
          ["18.06", "Bila mengandung kakao dan berfungsi sebagai cokelat, barang pindah ke 18.06."]],
      cek: "Komposisi lemak (satu jenis atau campuran), kadar air (emulsi), bentuk (padat atau cair), dan bahan tambahan." },
    "15.18": {
      w: ["Uraian pos 15.18 punya dua bagian: (1) lemak dan minyak yang direbus, dioksidasi, didehidrasi, disulfurisasi, ditiup, dipolimerisasi dengan panas, atau dimodifikasi kimia dengan cara lain, kecuali proses pos 15.16; (2) campuran atau olahan TIDAK DAPAT DIMAKAN dari lemak atau minyak yang berbeda.",
          "Barang ini memenuhi salah satu bagian itu: minyaknya sudah berubah secara kimia (teroksidasi, terepoksidasi, termetatesis) atau berupa campuran minyak berbeda yang tidak layak dimakan."],
      n: [["15.11", "Pos 15.11 hanya untuk minyak sawit yang tidak dimodifikasi kimia dan tidak bercampur minyak lain."],
          ["15.16", "Hidrogenasi, interesterifikasi, re-esterifikasi, dan elaidinisasi punya pos sendiri (15.16) dan dikecualikan dari 15.18."],
          ["15.22", "Pos 15.22 untuk residu pengolahan (soapstock, pitch). Barang di 15.18 masih berupa minyak, bukan sisa proses."],
          ["38.24 / 39.07", "Bila sudah bukan minyak lagi (misalnya poliol polimer), barang pindah ke Bab 38 atau 39."]],
      cek: "Bukti modifikasi kimia (angka peroksida, angka oksiran, polimer) atau bukti campuran minyak berbeda jenis yang tidak dapat dimakan." },
    "15.20": {
      w: ["Uraian pos 15.20: gliserol kasar; air gliserol dan lindi gliserol. Gliserol yang kemurniannya di bawah 95% (dihitung atas berat kering) tetap di sini.",
          "Pos ini ada di Bab 15 karena gliserol adalah hasil pemisahan lemak (dari splitting, penyabunan, atau transesterifikasi)."],
      n: [["29.05", "Subpos 2905.45 (gliserol) hanya untuk gliserol dengan kemurnian 95% atau lebih atas berat kering. Di bawah itu tetap 15.20."],
          ["15.22", "Glycerol pitch, yaitu residu gelap dasar kolom distilasi gliserin, disebut tegas di 15.22, bukan 15.20."],
          ["38.24", "Gliserol kasar disebut tegas di 15.20, jadi pos sisa 38.24 tidak dipakai."]],
      cek: "Kadar gliserol atas berat kering, kadar air, abu (garam), dan MONG." },
    "15.22": {
      w: ["Uraian pos 15.22: degras; residu hasil pengolahan zat lemak atau malam hewani atau nabati. Catatan Penjelasan menyebut contohnya: soapstock, oil foots and dregs, stearin pitch (fatty acid pitch), dan glycerol pitch.",
          "Barang ini sisa proses pemurnian atau distilasi lemak yang karakter utamanya residu (gliserida, polimer, sabun, kotoran), bukan minyak yang layak jual dan bukan asam lemak murni.",
          "Kode 1522.00.90 'lain-lain' dipakai karena barang bukan degras (lemak bulu domba). Tanda 'ex' berarti hanya sebagian barang di pos tarif itu."],
      n: [["38.23", "Bila asam lemak bebas yang dominan, karakter utamanya asam lemak industri atau acid oil (38.23), dan Catatan 1 Bab 15 mengeluarkannya dari Bab 15."],
          ["15.11", "Bila ternyata masih minyak sawit yang bersih dengan trigliserida dominan dan sifat residunya kecil, barang tetap 15.11."],
          ["23.06", "Pos 23.06 untuk sisa PADAT ekstraksi minyak (bungkil). Residu di 15.22 berasal dari pengolahan lemak, bukan dari ekstraksi biji."],
          ["38.24", "Pos sisa; tidak dipakai selama residu itu masih zat lemak yang disebut di 15.22. Bila komponen utamanya metil ester, barang pindah ke 38.24."]],
      cek: "Komposisi: ALB, gliserida, bahan tak tersabunkan, metil ester, sabun, dan kadar minyak; serta dari tahap proses mana barang berasal." },
    "17.02": {
      w: ["Pos 17.02 mencakup gula lain seperti glukosa dan xilosa, murni secara kimia maupun tidak, serta sirupnya. Gula dari selulosa tandan kosong tetap gula, apa pun bahan bakunya."],
      n: [["29.40", "Pos 29.40 untuk gula yang murni secara kimia selain glukosa, fruktosa, sukrosa, laktosa, dan maltosa. Glukosa selalu tinggal di 17.02; xilosa murni pindah ke 29.40."],
          ["38.24", "Gula disebut tegas di 17.02, jadi pos sisa tidak dipakai."]],
      cek: "Jenis gula, kemurnian, dan bentuk (sirup atau padat)." },
    "18.06": {
      w: ["Pos 18.06 mencakup cokelat dan olahan pangan lain yang mengandung kakao. Catatan Penjelasan menegaskan olahan yang lemak kakaonya diganti lemak lain tetap di sini selama mengandung kakao.",
          "Cokelat compound memakai lemak sawit atau inti sawit sebagai pengganti cocoa butter, tetapi tetap berisi bubuk kakao."],
      n: [["15.17", "Lemak coating tanpa kakao tetap olahan lemak 15.17. Begitu ada kakao dan barangnya berfungsi sebagai cokelat, pindah ke 18.06."],
          ["17.04", "Kembang gula tanpa kakao ada di 17.04; dengan kakao masuk 18.06."]],
      cek: "Ada tidaknya kakao, bentuk dan berat kemasan (curah > 2 kg atau eceran)." },
    "19.01": {
      w: ["Pos 19.01 mencakup olahan pangan dari produk susu pos 04.01–04.04. Susu bubuk yang lemak susunya diganti lemak nabati tidak lagi memenuhi definisi produk susu Bab 4, sehingga menjadi olahan pangan 19.01."],
      n: [["04.02", "Bab 4 hanya untuk susu yang komponennya alami dari susu. Penggantian lemak susu dengan lemak sawit mengeluarkannya dari Bab 4."],
          ["21.06", "Krimer tanpa basis produk susu yang dominan masuk 21.06; bila basisnya susu, 19.01 lebih spesifik."]],
      cek: "Kadar padatan susu, jenis lemak, dan formulasi." },
    "21.06": {
      w: ["Pos 21.06 adalah olahan makanan yang tidak dirinci di pos lain. Krimer nabati adalah olahan pangan (lemak, sirup glukosa, protein, pengemulsi, dikeringkan semprot) yang fungsinya pemutih minuman, bukan lagi lemak.",
          "BTKI punya pos tarif khusus krimer non-susu (2106.90.30)."],
      n: [["15.17", "Bila barang masih berupa lemak dengan fungsi lemak, tempatnya 15.17. Krimer sudah menjadi olahan dengan karakter berbeda."],
          ["19.01", "Bila basisnya produk susu, 19.01 lebih spesifik."]],
      cek: "Komposisi (kadar lemak, protein susu), bentuk, dan fungsi." },
    "22.07": {
      w: ["Pos 22.07 mencakup etil alkohol tidak didenaturasi dengan kadar 80% volume atau lebih, serta etil alkohol dan alkohol lain yang didenaturasi. Etanol diklasifikasikan menurut kadar dan denaturasinya, bukan bahan bakunya."],
      n: [["27.10", "Etanol bukan minyak bumi."],
          ["38.26", "Pos 38.26 hanya untuk biodiesel (ester asam lemak). Etanol bahan bakar tidak termasuk."],
          ["29.05", "Catatan Bab 29 mengecualikan etil alkohol, yang ditempatkan di 22.07."]],
      cek: "Kadar etanol (% vol) dan apakah didenaturasi." },
    "23.06": {
      w: ["Uraian pos 23.06: bungkil dan residu padat lain hasil ekstraksi lemak atau minyak nabati. Barang ini sisa padat setelah minyak dikeluarkan.",
          "Catatan Penjelasan menyebut bungkil dari pengempaan, ekstraksi pelarut, atau sentrifugasi, jadi cara ekstraksi tidak mengubah pos. Subpos 2306.60 khusus untuk bungkil dari biji atau inti sawit."],
      n: [["12.07", "Inti sawit utuh yang belum diambil minyaknya masih 12.07."],
          ["23.09", "Bila sudah diformulasikan menjadi pakan (ditambah vitamin, mineral, atau bahan lain), barang menjadi olahan pakan 23.09."],
          ["15.22", "Pos 15.22 untuk residu pengolahan LEMAK (soapstock, pitch). Bungkil adalah residu ekstraksi biji."],
          ["31.01", "Bila sudah dikomposkan atau diolah menjadi pupuk, barang pindah ke 31.01."]],
      cek: "Asal (inti sawit atau bukan), kadar minyak dan protein sisa, serta ada tidaknya bahan tambahan." },
    "23.09": {
      w: ["Pos 23.09 mencakup olahan yang dipakai untuk makanan hewan. Barang yang diformulasikan dan dikemas khusus sebagai pakan (misalnya ditambah vitamin, mineral, atau dilapisi) termasuk di sini."],
      n: [["38.23", "Prill asam lemak tanpa formulasi pakan tetap asam lemak industri."],
          ["38.24 / 29.15", "Sabun kalsium asam lemak tanpa formulasi pakan adalah produk kimia; bila dari asam tunggal ≥ 90% bisa ke 29.15."],
          ["34.01", "Sabun logam selain logam alkali yang tidak larut air dikecualikan dari 34.01 (Catatan Penjelasan 34.01)."]],
      cek: "Formulasi (bahan tambahan pakan), label dan kemasan, serta komposisi asam lemak." },
    "26.21": {
      w: ["Pos 26.21 mencakup terak dan abu lain. Abu tandan dan abu boiler adalah sisa pembakaran biomassa, jadi termasuk 'abu lainnya'."],
      n: [["31.04", "Pos 31.04 hanya untuk pupuk kalium yang dirinci. Abu tandan yang kaya kalium tetapi tidak diolah menjadi pupuk tetap 26.21."],
          ["38.25", "Abu dari pembakaran biomassa pabrik bukan limbah kota atau residu industri kimia yang dimaksud 38.25."]],
      cek: "Asal abu dan apakah sudah diolah atau dicampur menjadi pupuk." },
    "27.10": {
      w: ["Uraian pos 27.10: minyak bumi (selain minyak mentah) dan olahan yang mengandung minyak bumi 70% berat atau lebih sebagai unsur utama.",
          "Untuk campuran biodiesel dengan solar, batas 70% inilah penentunya: minyak bumi ≥ 70% → 2710.20. Untuk HVO dan SAF yang bukan dari minyak bumi, HS 2022 belum punya pos khusus; banyak negara memakai 27.10 karena molekulnya hidrokarbon sejenis dengan fraksi minyak bumi."],
      n: [["38.26", "Pos 38.26 untuk biodiesel, yaitu mono-alkil ester (Catatan 7 Bab 38). HVO bukan ester. Campuran biodiesel dengan minyak bumi < 70% tetap 38.26."],
          ["38.24", "Sebagian negara memakai 38.24 untuk HVO karena bukan berasal dari minyak bumi. Praktiknya belum seragam."]],
      cek: "Asal molekul (minyak bumi atau nabati), kadar minyak bumi dalam campuran, dan spesifikasi bahan bakar." },
    "27.11": {
      w: ["Pos 27.11 mencakup gas minyak bumi dan hidrokarbon gas lainnya. Biogas dan bio-CNG yang sebagian besar metana termasuk 'hidrokarbon gas lainnya' (2711.29) bila diperdagangkan."],
      n: [["28.04 / 28.11", "Pos kimia anorganik hanya untuk unsur atau senyawa anorganik murni. Metana adalah hidrokarbon."]],
      cek: "Kadar metana dan bentuk (gas atau dicairkan)." },
    "28.04": {
      w: ["Pos 28.04 mencakup hidrogen, gas mulia, dan unsur bukan logam lain. Hidrogen disebut tegas di subpos 2804.10."],
      n: [["27.11", "Hidrogen bukan hidrokarbon."]], cek: "Kemurnian dan bentuk." },
    "28.06": {
      w: ["Pos 28.06 mencakup hidrogen klorida (asam klorida). Disebut tegas di subpos 2806.10."],
      n: [["38.24", "Senyawa anorganik yang terdefinisi disebut tegas di Bab 28, jadi pos sisa tidak dipakai."]], cek: "Konsentrasi." },
    "28.07": {
      w: ["Pos 28.07 mencakup asam sulfat dan oleum, disebut tegas."],
      n: [["38.24", "Senyawa terdefinisi di Bab 28 didahulukan dari pos sisa."]], cek: "Konsentrasi." },
    "28.09": {
      w: ["Pos 28.09 mencakup asam fosfat dan asam polifosfat. Asam fosfat dipakai di degumming."],
      n: [["31.03", "Pos pupuk fosfat untuk pupuk; asam fosfat sebagai bahan kimia tetap 28.09."]], cek: "Mutu (teknis atau pangan) yang membedakan digit ke-7 dan ke-8." },
    "28.15": {
      w: ["Pos 28.15 mencakup natrium hidroksida (soda kaustik). Subpos membedakan padat (2815.11) dan larutan (2815.12)."],
      n: [["38.24", "Senyawa terdefinisi di Bab 28 didahulukan."]], cek: "Bentuk: padat atau larutan." },
    "29.01": {
      w: ["Pos 29.01 mencakup hidrokarbon asiklik. Subpos 2901.10 untuk yang jenuh, 2901.2x untuk yang tak jenuh.",
          "Barang di sini berupa senyawa tunggal yang ditentukan secara kimia (Catatan 1 Bab 29)."],
      n: [["27.10", "Campuran hidrokarbon (bukan senyawa tunggal) cenderung ke 27.10 atau 38.24."],
          ["38.24", "Hanya untuk campuran yang tidak disebut di pos lain."]],
      cek: "Kemurnian senyawa tunggal." },
    "29.05": {
      w: ["Pos 29.05 mencakup alkohol asiklik dan turunannya. Barang di sini senyawa tunggal yang ditentukan secara kimia (Catatan 1 Bab 29), atau alkoholat logam yang mengikuti pos alkoholnya.",
          "Untuk gliserol, subpos 2905.45 berlaku bila kemurniannya 95% atau lebih dihitung atas berat kering. Untuk alkohol lemak, kemurnian 90% atau lebih membuatnya senyawa tunggal di Bab 29."],
      n: [["15.20", "Gliserol di bawah 95% (berat kering) tetap gliserol kasar 15.20."],
          ["38.23", "Alkohol lemak campuran (di bawah 90%) adalah alkohol lemak industri 3823.70."],
          ["22.07", "Etil alkohol dikecualikan dari Bab 29 dan masuk 22.07."]],
      cek: "Kemurnian atas berat kering (gliserol ≥ 95%, alkohol lemak ≥ 90%)." },
    "29.06": {
      w: ["Pos 29.06 mencakup alkohol siklik; sterol disebut di subpos 2906.13. Fitosterol yang dimurnikan termasuk di sini."],
      n: [["38.24", "Campuran sterol yang tidak dimurnikan bisa ke 38.24."],
          ["21.06", "Bila diformulasi sebagai suplemen pangan, ke 21.06."]],
      cek: "Kemurnian dan bentuk (bahan baku atau suplemen)." },
    "29.10": {
      w: ["Pos 29.10 mencakup epoksida dengan cincin tiga anggota. Epiklorohidrin disebut namanya di subpos 2910.30. Asal bahan (dari gliserin nabati) tidak mengubah pos."],
      n: [["38.24", "Senyawa tunggal yang disebut namanya didahulukan dari pos sisa."]], cek: "Kemurnian." },
    "29.15": {
      w: ["Pos 29.15 mencakup asam monokarboksilat asiklik JENUH beserta garam dan esternya. Subpos 2915.70 menyebut asam palmitat, asam stearat, garam dan esternya.",
          "Syaratnya senyawa tunggal yang ditentukan secara kimia (Catatan 1 Bab 29). Catatan Penjelasan 38.23 memakai batas kemurnian 90% (berat kering) untuk asam lemak."],
      n: [["38.23", "Asam lemak komersial biasanya campuran beberapa rantai; di bawah 90% kemurnian tetap asam lemak industri 38.23."],
          ["29.16", "Asam oleat dan esternya tak jenuh, jadi masuk 29.16, bukan 29.15."],
          ["38.24", "Campuran ester atau mono/di-gliserida yang bukan senyawa tunggal masuk 38.24."],
          ["34.01", "Sabun logam selain logam alkali yang tidak larut air dikecualikan dari 34.01."]],
      cek: "Kemurnian senyawa tunggal (kromatografi) atas berat kering." },
    "29.16": {
      w: ["Pos 29.16 mencakup asam monokarboksilat asiklik TAK JENUH beserta turunannya. Subpos 2916.15 menyebut asam oleat, linoleat, linolenat, garam dan esternya."],
      n: [["29.15", "Pos 29.15 khusus asam jenuh."],
          ["38.23", "Asam oleat mutu industri (kemurnian di bawah 85%) tetap 3823.12."],
          ["38.24", "Campuran ester atau gliserida bukan senyawa tunggal masuk 38.24."]],
      cek: "Kemurnian senyawa tunggal." },
    "29.17": {
      w: ["Pos 29.17 mencakup asam polikarboksilat (punya dua gugus –COOH atau lebih). Asam azelat disebut di subpos 2917.13."],
      n: [["29.15", "Asam pelargonat yang hanya satu gugus –COOH dan jenuh masuk 29.15, bukan 29.17."]], cek: "Kemurnian." },
    "29.21": {
      w: ["Pos 29.21 mencakup senyawa berfungsi amina. Amina lemak yang ditentukan secara kimia termasuk di sini."],
      n: [["34.02", "Bila sudah memenuhi definisi zat aktif permukaan (Catatan 3 Bab 34), barang pindah ke 34.02."]],
      cek: "Kemurnian dan hasil uji zat aktif permukaan." },
    "29.32": {
      w: ["Pos 29.32 mencakup senyawa heterosiklik dengan atom oksigen saja. Furfural disebut di subpos 2932.12."],
      n: [["38.24", "Senyawa tunggal yang disebut namanya didahulukan."]], cek: "Kemurnian." },
    "29.36": {
      w: ["Pos 29.36 mencakup provitamin dan vitamin, termasuk konsentrat alaminya. Uraian pos menyebut '(termasuk konsentrat alami)', jadi konsentrat tokotrienol sawit tetap di sini walaupun berupa campuran."],
      n: [["21.06", "Bila sudah diformulasi dan dikemas sebagai suplemen, ke 21.06."],
          ["15.11", "Konsentrat vitamin E bukan lagi minyak."]],
      cek: "Kadar vitamin E dan bentuk barang." },
    "31.01": {
      w: ["Pos 31.01 mencakup pupuk hewani atau nabati, dicampur maupun tidak, diolah secara kimia maupun tidak. Kompos dari tandan kosong dan limbah sawit termasuk di sini."],
      n: [["14.04", "Tandan kosong yang belum dikomposkan tetap 14.04."],
          ["31.05", "Pupuk yang ditambah unsur hara kimia dalam jumlah yang mengubah karakternya bisa pindah ke 31.05."]],
      cek: "Proses pengomposan dan ada tidaknya tambahan pupuk kimia." },
    "32.03": {
      w: ["Pos 32.03 mencakup zat warna asal nabati, termasuk konsentrat karotenoid alami yang dipakai sebagai pewarna."],
      n: [["29.36", "Karoten yang dipakai sebagai provitamin dan memenuhi uraian vitamin bisa ke 29.36. Fungsi pewarna mengarahkannya ke 32.03."],
          ["21.06", "Bila diformulasi sebagai suplemen, ke 21.06."]],
      cek: "Fungsi (pewarna atau vitamin) dan kadar karoten." },
    "33.04": {
      w: ["Pos 33.04 mencakup olahan kecantikan dan perawatan kulit. Catatan 3 Bab 33: produk yang dikemas untuk eceran sebagai kosmetik termasuk di sini."],
      n: [["34.01", "Sabun dan pembersih kulit masuk 34.01."], ["15.17 / 38.24", "Bahan baku curah (lemak, ester) belum menjadi olahan kosmetik."]],
      cek: "Kemasan eceran dan fungsi." },
    "34.01": {
      w: ["Pos 34.01 mencakup sabun dan olahan aktif permukaan untuk dipakai sebagai sabun. Sabun adalah garam logam ALKALI (natrium, kalium) dari asam lemak.",
          "Subpos membedakan bentuk: batangan untuk toilet (3401.11), batangan lain (3401.19), bentuk lain termasuk soap noodle (3401.20), dan pembersih kulit cair (3401.30)."],
      n: [["34.02", "Pos 34.02 untuk zat aktif permukaan selain sabun dan olahan pencuci (deterjen)."],
          ["29.15 / 38.24", "Sabun logam non-alkali (kalsium, seng, magnesium) yang tidak larut air dikecualikan dari 34.01."]],
      cek: "Jenis logam (alkali atau bukan), bentuk, dan peruntukan." },
    "34.02": {
      w: ["Pos 34.02 mencakup zat aktif permukaan organik (selain sabun) dan olahan pencuci. Catatan 3 Bab 34 memberi uji: larutan 0,5% pada 20 °C harus menurunkan tegangan permukaan air hingga 4,5 × 10⁻² N/m atau kurang.",
          "Subpos HS 2022 membedakan muatan: anionik (3402.31 khusus LAS, sisanya 3402.39), kationik (3402.41), non-ionik (3402.42), lainnya termasuk amfoterik (3402.49); lalu olahan pencuci eceran (3402.50) dan lainnya (3402.90)."],
      n: [["34.01", "Sabun (garam alkali asam lemak) punya pos sendiri."],
          ["29", "Senyawa yang memenuhi definisi zat aktif permukaan Catatan 3 Bab 34 masuk 34.02 walaupun terdefinisi secara kimia."],
          ["38.24", "Bila tidak lolos uji zat aktif permukaan, ester atau turunan lemak tetap produk kimia 38.24."]],
      cek: "Hasil uji tegangan permukaan (Catatan 3 Bab 34), jenis muatan, dan kemasan." },
    "34.06": {
      w: ["Pos 34.06 mencakup lilin batang dan sejenisnya. Ini barang jadi (sudah bersumbu), jadi bahan bakunya tidak berpengaruh."],
      n: [["15.16 / 34.04", "Bahan lilin curah (stearin terhidrogenasi, lilin buatan) belum menjadi barang jadi."]], cek: "Bentuk barang jadi." },
    "35.07": {
      w: ["Pos 35.07 mencakup enzim dan olahan enzim. Lipase termasuk 'enzim lainnya' (3507.90)."],
      n: [["38.24", "Enzim disebut tegas di 35.07."]], cek: "Bentuk dan formulasi." },
    "38.02": {
      w: ["Pos 38.02 mencakup karbon aktif dan produk mineral alami yang diaktifkan. Tanah pemucat yang diaktifkan dengan asam termasuk 3802.90; karbon aktif disebut di 3802.10."],
      n: [["25.08", "Lempung yang tidak diaktifkan tetap di Bab 25."],
          ["44.02", "Arang biasa yang belum diaktifkan tetap arang 44.02."]],
      cek: "Bukti aktivasi (asam atau uap)." },
    "38.04": {
      w: ["Pos 38.04 mencakup lindi sisa pembuatan pulp, termasuk lignin sulfonat."],
      n: [["39.13", "Lignin hasil fraksionasi lain bisa dipandang sebagai polimer alam 39.13."]], cek: "Asal dan proses lignin." },
    "38.15": {
      w: ["Pos 38.15 mencakup inisiator reaksi dan katalis. Subpos 3815.11 khusus katalis berpenyangga dengan nikel sebagai bahan aktif."],
      n: [["75", "Bab 75 untuk nikel sebagai logam, bukan katalis."]], cek: "Bahan aktif dan penyangga." },
    "38.23": {
      w: ["Uraian pos 38.23: asam lemak monokarboksilat industri; minyak asam (acid oil) dari pemurnian; alkohol lemak industri. Pos ini menyebut barangnya secara khusus (KUMHS 1).",
          "Catatan 1 Bab 15 mengeluarkan asam lemak industri dan acid oil dari Bab 15, jadi walaupun asalnya minyak sawit, barang yang karakter utamanya asam lemak bebas tidak lagi 'minyak'.",
          "Di tingkat subpos (KUMHS 6): asam stearat 3823.11, asam oleat 3823.12, asam lemak tall oil 3823.13, lainnya 3823.19, alkohol lemak 3823.70. BTKI memberi pos tarif khusus untuk acid oil (3823.19.11 asal kelapa, 3823.19.19 lainnya), PFAD (3823.19.20), dan PKFAD (3823.19.30)."],
      n: [["15.11 / 15.13", "Bila trigliserida masih dominan, barang tetap minyak di Bab 15 (KUMHS 3b)."],
          ["29.15 / 29.16 / 29.05", "Bila kemurnian satu senyawa 90% atau lebih (asam oleat 85%) atas berat kering, barang menjadi senyawa tunggal di Bab 29."],
          ["15.22", "Residu yang didominasi gliserida, polimer, atau sabun masuk 15.22; yang didominasi asam lemak bebas masuk 38.23 karena disebut lebih khusus."],
          ["38.24", "Pos sisa; tidak dipakai selama barang memenuhi uraian 38.23."]],
      cek: "Kadar ALB (angka asam), kemurnian rantai tunggal, kadar gliserida, dan asal (distilat deodorisasi, splitting, atau asidulasi)." },
    "38.24": {
      w: ["Pos 38.24 mencakup produk dan olahan kimia, termasuk campuran produk alami, yang TIDAK dirinci di pos lain. Pos ini dipakai setelah pos yang lebih spesifik terbukti tidak cocok (KUMHS 1 dan 3a).",
          "Campuran metil ester, campuran mono- dan digliserida, dan sabun logam teknis tidak punya pos khusus: bukan minyak (Bab 15), bukan asam lemak atau alkohol lemak (38.23), bukan senyawa tunggal (Bab 29), dan bukan biodiesel berjenis bahan bakar (38.26)."],
      n: [["38.26", "Hanya bila barang berupa mono-alkil ester yang berjenis dipakai sebagai bahan bakar (Catatan 7 Bab 38)."],
          ["38.23", "Hanya untuk asam lemak, acid oil, dan alkohol lemak; ester tidak termasuk."],
          ["29.15 / 29.16", "Hanya bila satu senyawa tunggal dengan kemurnian tinggi."],
          ["15.22", "Bila yang dominan justru gliserida, polimer, atau residu, barang adalah residu zat lemak 15.22."]],
      cek: "Komposisi lengkap (metil ester, ALB, gliserida), kemurnian, dan sifat bahan bakar bila ada klaim." },
    "38.26": {
      w: ["Uraian pos 38.26: biodiesel dan campurannya, tidak mengandung atau mengandung minyak bumi kurang dari 70% berat. Catatan 7 Bab 38 mendefinisikan biodiesel sebagai mono-alkil ester asam lemak dari lemak dan minyak hewani atau nabati, yang berjenis dipakai sebagai bahan bakar.",
          "Barang ini metil ester asam lemak sawit dengan sifat bahan bakar (memenuhi SNI 7182). Pos yang menyebut barangnya secara khusus (38.26) didahulukan dari pos sisa 38.24 (KUMHS 3a).",
          "BTKI membagi 8 digit: metil ester kelapa (3826.00.10), metil ester sawit dengan kadar metil ester 96,5–98% (3826.00.21) atau di atas 98% (3826.00.22), metil ester sawit lainnya (3826.00.29), dan biodiesel lain (3826.00.30); semuanya tanpa minyak bumi. Campuran dengan solar yang minyak buminya kurang dari 70% berat masuk 3826.00.90."],
      n: [["38.24", "Metil ester yang tidak berjenis bahan bakar (misalnya untuk oleokimia, atau campuran dengan banyak pengotor) tidak memenuhi definisi biodiesel dan masuk 38.24."],
          ["27.10", "Campuran yang mengandung minyak bumi 70% berat atau lebih masuk 2710.20."],
          ["29.15 / 29.16", "Ester tunggal murni untuk keperluan kimia masuk Bab 29; biodiesel adalah campuran ester berjenis bahan bakar."]],
      cek: "Kadar metil ester, parameter SNI 7182 (titik nyala, angka setana, kekentalan, gliserol total), dan kadar minyak bumi bila berupa campuran." },
    "39.07": {
      w: ["Pos 39.07 mencakup poliester, resin alkid, polieter, dan resin epoksi dalam bentuk primer (Catatan 6 Bab 39: cairan, pasta, bubuk, butiran, dan sejenisnya). Resin alkid disebut di subpos 3907.50."],
      n: [["15.18", "Minyak yang hanya dimodifikasi kimia (misalnya diepoksidasi) masih minyak 15.18; setelah menjadi polimer, pindah ke Bab 39."],
          ["32.08", "Bila sudah diformulasi menjadi cat atau pernis, pindah ke Bab 32."]],
      cek: "Jenis polimer dan bentuk (primer atau barang jadi)." },
    "39.12": {
      w: ["Pos 39.12 mencakup selulosa dan turunan kimianya dalam bentuk primer. Selulosa mikrokristal berbentuk bubuk termasuk bentuk primer (Catatan 6 Bab 39)."],
      n: [["47.06", "Pulp masih berupa serat untuk kertas; MCC sudah diolah menjadi bubuk selulosa murni."]], cek: "Bentuk dan kemurnian." },
    "44.02": {
      w: ["Pos 44.02 mencakup arang kayu, termasuk arang tempurung atau biji. Subpos 4402.20 menyebut tegas arang dari tempurung atau biji, sehingga arang cangkang sawit tepat di sini."],
      n: [["38.02", "Bila sudah diaktifkan, menjadi karbon aktif 3802.10."],
          ["14.04", "Cangkang yang belum dikarbonisasi tetap 14.04."]],
      cek: "Proses karbonisasi dan ada tidaknya aktivasi." },
    "44.03": {
      w: ["Pos 44.03 mencakup kayu gelondongan. Praktik umum memperlakukan batang sawit utuh sebagai 'kayu gelondongan lainnya' (4403.99) karena bentuk dan pemakaiannya mirip kayu."],
      n: [["14.04", "Secara botani batang sawit bukan kayu sejati (monokotil). Cacahan untuk energi atau kompos bisa diperlakukan sebagai produk nabati 14.04. Belum ada keputusan WCO khusus."]],
      cek: "Bentuk (gelondongan utuh atau cacahan) dan pemakaian." },
    "44.11": {
      w: ["Pos 44.11 (papan serat) dan 44.10 (papan partikel) menyebut tegas 'dari kayu atau bahan berkayu lainnya'. Serat dan batang sawit termasuk bahan berkayu, jadi panelnya masuk di sini."],
      n: [["44.12", "Pos 44.12 untuk kayu lapis dan panel venir, bukan papan serat atau partikel."]], cek: "Jenis panel dan kerapatan." },
    "44.12": {
      w: ["Pos 44.12 mencakup kayu lapis, panel venir, dan kayu berlapis sejenis. Panel dari venir batang sawit termasuk di sini; subpos ditentukan jenis lapisan luarnya."],
      n: [["44.11 / 44.10", "Papan serat dan papan partikel punya pos sendiri."]], cek: "Susunan lapisan dan jenis lapisan luar." },
    "47.06": {
      w: ["Pos 47.06 mencakup pulp dari bahan berserat selulosa selain kayu. Tandan kosong adalah bahan berserat bukan kayu; subpos membedakan proses kimia (4706.92) dan kombinasi mekanis-kimia (4706.93)."],
      n: [["47.03 / 47.04", "Pos itu khusus pulp kayu."], ["14.04", "Serat tandan kosong yang belum dibuat pulp tetap 14.04."]],
      cek: "Proses pembuatan pulp." }
  };
  // pos 44.10 memakai alasan yang sama dengan 44.11
  pos["44.10"] = pos["44.11"];

  /* ---------- alasan khusus produk & cabang kondisi ---------- */
  const item = {
    tbs: { w: ["BTKI memberi pos tarif tersendiri untuk tandan buah segar (1207.99.50), yang juga dipakai PMK tentang bea keluar. Subpos 1207.10 tidak dipakai karena hanya untuk biji dan inti."] },
    pk: { w: ["Subpos 1207.10 menyebut tegas biji dan inti kelapa sawit."] },
    cpo: { w: ["CPO belum mengalami pemurnian apa pun, jadi masuk subpos 1511.10 'minyak kasar'."] },
    rbdpo: { w: ["Sudah dimurnikan penuh (degumming, pemucatan, deodorisasi) tetapi belum difraksinasi, jadi masuk 1511.90.20 'minyak dimurnikan'."] },
    "inedible-rbdpo": { n: [["15.18", "Pos 15.18 bagian kedua menuntut campuran dari minyak yang BERBEDA. RBDPO non-pangan adalah satu jenis minyak, jadi syaratnya tidak terpenuhi. Denaturasi juga tidak memindahkan pos (Catatan Bab 15)."]] },
    olein: { w: ["Olein adalah fraksi cair minyak dimurnikan. Digit ke-8 dibedakan kemasan (≤ 25 kg di .36) dan angka yodium."] },
    stearin: { w: ["Stearin adalah fraksi padat minyak dimurnikan, pos tarif .31 atau .32 menurut angka yodium."] },
    dpmo: { w: ["Lampiran Permenperin 32/2024 (II.07) mencantumkan PMO tanpa getah di 1511.10.00, dengan syarat warna tetap merah pekat dan break test negatif. Catatan Penjelasan Subpos 1511.10 merujuk definisi 'mentah' di 1507.10, yang menilai antara lain apakah warna, bau, dan rasa minyak berubah."] },
    dbpo: { w: ["Catatan Penjelasan Subpos 1507.10, yang dirujuk subpos 1511.10, mengecualikan penyaringan dengan adsorpsi dari arti 'mentah'. Pemucatan dengan tanah pemucat adalah penyaringan adsorpsi, sehingga minyak masuk 1511.90.20."] },
    npo: { w: ["Netralisasi dengan soda hanya membuang asam lemak bebas sebagai sabun; trigliseridanya tidak berubah, jadi tetap 'tidak dimodifikasi secara kimia'."] },
    "frying-fat": { b: [["Hanya campuran fraksi minyak sawit (olein + stearin)", "1511.90.3x", "Campuran fraksi dari minyak yang SAMA tidak disebut di 15.17, jadi tetap pos minyak asalnya."],
                        ["Dicampur minyak lain atau lemak terhidrogenasi", "1517.90.90", "Sudah campuran lemak berbeda jenis, sesuai uraian 15.17."]] },
    "pome-oil": {
      w: ["Nama dan asalnya (limbah cair) tidak menentukan kode. Yang menentukan komponen paling banyak menurut hasil uji (KUMHS 3b)."],
      n: [["23.06", "Pos 23.06 untuk residu PADAT ekstraksi (bungkil). POME oil berupa minyak."], ["15.22", "Selama masih minyak dengan trigliserida atau ALB dominan, pos yang lebih spesifik (15.11 atau 38.23) didahulukan."]],
      b: [["Trigliserida dominan", "1511.10.00", "Secara kimia masih minyak sawit kasar yang tidak dimodifikasi; asal dari aliran limbah tidak mengubah sifat itu."],
          ["Asam lemak bebas dominan", "3823.19.90", "Karakter utama asam lemak industri atau acid oil; Catatan 1 Bab 15 mengeluarkannya dari Bab 15."],
          ["Trigliserida dan ALB seimbang", "3823.19.90", "KUMHS 3(c): bila tidak bisa ditentukan dengan 3(a) atau 3(b), dipilih pos yang urutannya paling akhir di antara yang sama layak."]] },
    hapor: { w: ["HAPOR adalah POME oil dengan ALB tinggi. Kodenya ditentukan uji komposisi, sama seperti POME oil."],
      b: [["ALB dominan", "3823.19.90", "Karakter utama asam lemak industri (KUMHS 3b); keluar dari Bab 15 menurut Catatan 1 Bab 15."],
          ["Gliserida masih dominan", "1511.10.00", "Masih minyak sawit kasar."]] },
    "efb-oil": { b: [["Gliserida dominan", "1511.10.00", "Masih minyak sawit kasar; diperas dari tandan kosong tidak mengubah sifat minyaknya."],
                     ["ALB dominan", "3823.19.90", "Karakter utama asam lemak industri (KUMHS 3b)."]] },
    "sbe-oil": { b: [["Minyak sawit tunggal, tidak teroksidasi berat", "1511.10.00", "Minyak yang diekstraksi kembali dari tanah pemucat tetap minyak sawit yang tidak dimodifikasi."],
                     ["ALB dominan", "3823.19.90", "Karakter utama asam lemak (KUMHS 3b)."],
                     ["Teroksidasi atau terpolimerisasi berat, atau campuran minyak berbeda", "1518.00", "Memenuhi uraian 15.18 (dimodifikasi kimia atau campuran tak dapat dimakan dari minyak berbeda)."]] },
    "ha-palm-oil": { w: ["Klaim 'minyak brondolan' atau 'asam tinggi' tidak menentukan kode. Penentunya rasio ALB terhadap trigliserida dari uji lab."],
      b: [["Trigliserida dominan", "1511.10.00", "Masih minyak sawit kasar, walaupun ALB-nya tinggi."], ["ALB dominan", "3823.19.90", "Karakter utama asam lemak industri atau acid oil (KUMHS 3b)."]] },
    "refined-tech-oil": { b: [["100% minyak sawit, tidak teroksidasi", "1511.90.20", "Minyak sawit yang dimurnikan tanpa modifikasi kimia."],
                              ["Campuran minyak berbeda (misalnya dengan jelantah) atau teroksidasi", "1518.00", "Memenuhi uraian 15.18."]] },
    ivo: { b: [["Sudah degum dan bleach", "1511.90.20", "Dimurnikan sebagian; subpos 1511.90."], ["Hanya degum", "1511.10.00", "Sejalan dengan lampiran Permenperin 32/2024 untuk PMO tanpa getah (II.07): warna tetap pekat dan break test negatif."]] },
    rpo: { b: [["Masih mentah", "1511.10.00", "Belum dimurnikan."], ["Sudah dimurnikan (walau tanpa pemucatan)", "1511.90.20", "Sudah keluar dari status kasar."], ["Berupa olein dimurnikan", "1511.90.3x", "Fraksi cair minyak dimurnikan."]] },
    ilo: { b: [["Kasar", "1513.21.10", "Minyak inti sawit kasar."], ["Dimurnikan", "1513.29.95", "Minyak inti sawit dimurnikan."]] },
    hydrofat: { w: ["Hidrogenasi menjenuhkan ikatan rangkap trigliserida. Itu disebut tegas di uraian pos 15.16."] },
    mct: { b: [["Campuran trigliserida C8/C10", "1516.20.2x", "Dibuat dengan re-esterifikasi gliserol dan asam lemak, disebut tegas di 15.16."], ["Satu senyawa murni (misalnya trikaprilin)", "2915.90", "Senyawa tunggal di Bab 29."]] },
    cbs: { b: [["PK stearin terhidrogenasi", "1516.20.35", "Lemak terhidrogenasi asal inti sawit."], ["PK stearin tanpa modifikasi", "1513.29.91", "Fraksi minyak inti sawit dimurnikan."], ["Campuran beberapa lemak", "1517.90.90", "Campuran lemak berbeda jenis."]] },
    cbr: { b: [["Satu lemak terhidrogenasi", "1516.20.34", "Disebut tegas di 15.16."], ["Campuran beberapa lemak", "1517.90.90", "Campuran lemak berbeda jenis."]] },
    cbe: { b: [["Campuran lemak berbeda", "1517.90.50", "Uraian 15.17."], ["100% fraksi sawit tanpa olahan", "1511.90.3x", "Fraksi padat minyak sawit dimurnikan tetap 15.11: .31 bila angka yodium 30 sampai < 40, .32 lainnya."], ["Hasil interesterifikasi satu jenis minyak", "1516.20.54", "Disebut tegas di 15.16."]] },
    "coating-fat": { b: [["Campuran beberapa lemak", "1517.90.90", "Uraian 15.17."], ["Satu lemak terhidrogenasi", "1516.20.35", "Uraian 15.16."], ["Satu fraksi inti sawit tanpa modifikasi", "1513.29.91", "Uraian 15.13."]] },
    "bakery-fat": { b: [["Campuran lemak berbeda atau sudah diolah (emulsi, ditekstur)", "1517.90.90", "Uraian 15.17 dan Catatan Penjelasan (lemak yang ditekstur)."], ["Berbentuk margarin pastry", "1517.10", "Margarin padat disebut di subpos 1517.10."], ["Satu fraksi sawit tanpa olahan", "1511.90.31", "Tetap pos minyak asalnya."]] },
    "functional-fat": { b: [["Campuran atau olahan lemak pangan", "1517.90.90", "Uraian 15.17."], ["Hanya satu fraksi sawit tanpa olahan lain", "1511.90.3x", "Tetap 15.11; digit ke-8 menurut jenis fraksi dan angka yodium."]] },
    "palm-wax": { b: [["Trigliserida terhidrogenasi", "1516.20.34", "Lemak terhidrogenasi."], ["Basis asam lemak", "3823.11.00", "Asam lemak industri."], ["Lilin buatan atau campuran kimia", "3404.90", "Lilin buatan; Catatan 5 Bab 34 mengecualikan produk 15.16 dan 38.23 dari 34.04."]] },
    uco: { w: ["Minyak jelantah sudah dipanaskan berulang (teroksidasi dan terpolimerisasi sebagian) dan biasanya campuran berbagai minyak, jadi memenuhi kedua bagian uraian 15.18."] },
    "crude-glycerin": { w: ["Kemurnian gliserin kasar biasanya 80–88%, di bawah batas 95% subpos 2905.45."] },
    "yellow-glycerin": { b: [["Kemurnian < 95% (berat kering)", "1520.00.10", "Gliserol kasar."], ["Kemurnian ≥ 95% (berat kering)", "2905.45.00", "Gliserol di Bab 29; warna kuning tidak menentukan."]] },
    "refined-glycerin": { w: ["Kemurnian ≥ 95% dihitung atas berat kering, jadi memenuhi subpos 2905.45. Air tidak dihitung."] },
    soapstock: { w: ["Catatan Penjelasan pos 15.22 menyebut soapstock secara tegas."] },
    "glycerin-pitch": { w: ["Catatan Penjelasan pos 15.22 menyebut glycerol pitch secara tegas."] },
    "fa-pitch": { w: ["Catatan Penjelasan pos 15.22 menyebut stearin pitch (fatty acid pitch) secara tegas."] },
    sbe: { n: [["38.02", "Tanah pemucat bekas yang masih berminyak 20–40% tidak lagi berkarakter mineral aktif; minyaknya menjadikannya residu pengolahan lemak."]] },
    "de-oiled-be": { b: [["Masih berminyak (residu)", "1522.00.90", "Residu pengolahan zat lemak."], ["Minyak sangat rendah, karakter tanah aktif", "3802.90", "Produk mineral alami yang diaktifkan (KUMHS 3b)."]] },
    bfad: { w: ["BFAD adalah dasar kolom deodorizer. Komposisinya beragam, jadi kodenya bergantung uji lab."],
      b: [["Gliserida + bahan tak tersabunkan dominan", "1522.00.90", "Residu pengolahan zat lemak; Catatan Penjelasan 15.22 memasukkan stearin pitch."],
          ["ALB dominan (di atas ±50%)", "3823.19.90", "Asam lemak industri; Catatan 1 Bab 15 mengecualikan asam lemak."],
          ["Hanya fraksi lemak sawit tanpa sifat residu", "1511.90.41", "Masih fraksi minyak sawit."]] },
    "heavy-end": {
      w: ["Heavy end adalah sisa di dasar kolom distilasi FAME. Isinya bisa didominasi gliserida dan ester terpolimerisasi, atau masih banyak FAME. Kodenya mengikuti komponen terbanyak (KUMHS 3b)."],
      b: [["Gliserida, polimer, sterol, sabun dominan", "1522.00.90", "Residu pengolahan zat lemak. Catatan Penjelasan 15.22 memasukkan residu distilasi lemak."],
          ["Metil ester (FAME) dominan", "3824.99.99", "Ester bukan minyak (Bab 15), bukan asam lemak (38.23), bukan senyawa tunggal (Bab 29), dan sebagai residu tidak berjenis bahan bakar (38.26). Tersisa pos 38.24."]] },
    "light-end": {
      w: ["Light end adalah fraksi teratas distilasi FAME: metil ester rantai pendek-menengah (C8–C14) ditambah sedikit asam lemak. Nama 'fatty matter' tidak menentukan kode; yang menentukan komponen terbanyak (KUMHS 3b) dan, untuk ester, apakah barangnya berjenis bahan bakar."],
      n: [["15.22", "Pos 15.22 untuk residu ZAT LEMAK (gliserida, pitch, soapstock). Light end didominasi metil ester, yaitu produk kimia, bukan zat lemak."]],
      b: [["Metil ester dominan, sifatnya bukan bahan bakar", "3824.99.99", "Catatan 7 Bab 38 mensyaratkan biodiesel berjenis dipakai sebagai bahan bakar. Light end yang rantainya pendek, titik nyalanya rendah, dan banyak pengotor tidak memenuhi syarat itu. Ester juga bukan asam lemak (38.23) dan bukan senyawa tunggal (Bab 29). Tersisa pos 38.24."],
          ["Metil ester dominan dan jelas berjenis bahan bakar", "3826.00.29", "Memenuhi definisi biodiesel Catatan 7 Bab 38. Karena tidak memenuhi uraian kadar ester 96,5–98% atau > 98% untuk metil ester sawit, masuk 3826.00.29 'lain-lain'."],
          ["Asam lemak bebas dominan", "3823.19.90", "Asam lemak industri; Catatan 1 Bab 15 mengeluarkannya dari Bab 15. Bukan PFAD atau PKFAD, jadi 'lain-lain'."]] },
    "fatty-matter": {
      w: ["Fatty matter dari fasa gliserin terbentuk saat sabun dalam fasa gliserin diasamkan (asidulasi). Sabun berubah kembali menjadi asam lemak bebas, sehingga biasanya asam lemaklah yang dominan."],
      n: [["15.22", "Lampiran Permenperin mencantumkannya di 15.22. Namun bila asam lemak bebas yang dominan, pos 38.23 menyebut barangnya lebih khusus, dan Catatan 1 Bab 15 mengeluarkan asam lemak dari Bab 15."]],
      b: [["Asam lemak bebas dominan", "3823.19.90", "Sejenis acid oil: asam lemak industri yang bukan stearat, oleat, PFAD, atau PKFAD."],
          ["FAME dominan, bukan berjenis bahan bakar", "3824.99.99", "Campuran ester tanpa pos khusus."],
          ["FAME dominan dan berjenis bahan bakar", "3826.00.29", "Memenuhi definisi biodiesel Catatan 7 Bab 38; metil ester sawit yang kadarnya di bawah 96,5% masuk 'lain-lain' di bawah metil ester sawit."],
          ["Gliserida atau residu dominan", "1522.00.90", "Residu pengolahan zat lemak."]] },
    "split-fa": { b: [["Asam lemak dominan (splitting tuntas)", "3823.19.90", "Asam lemak industri."], ["Hidrolisis parsial, gliserida masih dominan", "1511.10.00", "Masih minyak (15.11 untuk sawit, 15.13 untuk inti)."]] },
    "foh-residue": { b: [["Alkohol lemak dominan", "3823.70", "Alkohol lemak industri."], ["Campuran lain", "3824.99.99", "Tidak ada pos khusus; pos 15.22 hanya untuk residu ZAT LEMAK."]] },
    pfad: { w: ["PFAD adalah distilat asam lemak dari deodorisasi minyak sawit. BTKI menyebutnya tegas di 3823.19.20 (KUMHS 1 dan 6)."] },
    pkfad: { w: ["Distilat asam lemak inti sawit punya pos tarif tersendiri 3823.19.30."] },
    "acid-oil": { w: ["Uraian pos 38.23 menyebut 'acid oils from refining' secara tegas; BTKI memberi pos tarif 3823.19.11 untuk minyak asam kelapa dan 3823.19.19 untuk lainnya, termasuk acid oil sawit."] },
    "fatty-acid": { b: [["Asam stearat mutu industri", "3823.11.00", "Disebut tegas di subpos."], ["Asam oleat mutu industri", "3823.12.00", "Disebut tegas di subpos."], ["Asam lemak campuran lain", "3823.19.90", "Lain-lain."], ["Satu asam ≥ 90% (oleat ≥ 85%) berat kering", "2915.70", "Senyawa tunggal di Bab 29 (2916.15 untuk oleat)."]] },
    "oleic-acid": { b: [["Mutu industri (< 85%)", "3823.12.00", "Asam oleat industri."], ["Kemurnian ≥ 85% berat kering", "2916.15.00", "Asam monokarboksilat tak jenuh di Bab 29; bukan 29.15 yang khusus asam jenuh."]] },
    "stearic-acid": { b: [["Komersial (campuran stearat-palmitat)", "3823.11.00", "Asam stearat industri."], ["Murni ≥ 90%", "2915.70.20", "Senyawa tunggal."]] },
    "fatty-alcohol": { b: [["Campuran alkohol lemak industri", "3823.70", "Disebut tegas di subpos."], ["Satu alkohol ≥ 90%", "2905.17.00", "Senyawa tunggal di Bab 29."]] },
    "me-oleo": { b: [["Campuran metil ester untuk oleokimia", "3824.99.99", "Bukan biodiesel berjenis bahan bakar, bukan senyawa tunggal."], ["Ester tunggal murni (metil palmitat/stearat)", "2915.70", "Senyawa tunggal di Bab 29."], ["Metil oleat murni", "2916.15", "Ester asam tak jenuh."], ["Berjenis bahan bakar", "3826.00.21", "Biodiesel menurut Catatan 7 Bab 38."]] },
    fame: { w: ["FAME sawit memenuhi definisi biodiesel Catatan 7 Bab 38. Digit ke-8 ditentukan kadar metil ester: 96,5–98% di .21, di atas 98% di .22."],
      b: [["Kadar metil ester 96,5–98%", "3826.00.21", "Uraian pos tarif."], ["Kadar metil ester > 98%", "3826.00.22", "Uraian pos tarif."], ["Metil ester sawit, kadar di bawah 96,5%", "3826.00.29", "Lain-lain di bawah metil ester sawit."], ["Biodiesel bukan sawit/kelapa", "3826.00.30", "Biodiesel lain tanpa minyak bumi."]] },
    dfame: { w: ["Distilasi hanya memurnikan; barang tetap biodiesel."] },
    blend: { w: ["Batas 70% minyak bumi menentukan pos. B40 dan B50 berisi solar 60% dan 50%, jadi tetap di 38.26."],
      b: [["Minyak bumi < 70% berat (B40, B50)", "3826.00.90", "Uraian pos 38.26: campuran biodiesel dengan minyak bumi kurang dari 70%."], ["Minyak bumi ≥ 70% berat (B5–B30)", "2710.20", "Uraian subpos 2710.20: minyak bumi yang mengandung biodiesel."]] },
    "crude-fame": { b: [["Memenuhi spesifikasi bahan bakar", "3826.00.29", "Biodiesel menurut Catatan 7 Bab 38; metil ester sawit dengan kadar di bawah 96,5%."], ["Tidak memenuhi", "3824.99.99", "Campuran ester tanpa pos khusus."]] },
    "esterified-oil": { b: [["Gliserida dominan", "1516.20.2x", "Lemak re-esterifikasi."], ["Metil ester dominan", "3824.99.99", "Campuran ester."], ["Asam lemak dominan", "3823.19.90", "Asam lemak industri."]] },
    emulsifier: { b: [["Campuran mono- dan digliserida", "3824.99.99", "Catatan Penjelasan 38.24 menyebut campuran ini."], ["Sudah olahan pangan", "2106.90", "Olahan makanan."], ["Monogliserida tunggal ≥ 90%", "2915.70.30", "Senyawa tunggal."]] },
    gms: { b: [["Monoester tunggal (distilasi)", "2915.70.30", "Ester asam stearat."], ["Campuran mono/di", "3824.99.99", "Campuran."]] },
    gml: { b: [["Monoester tunggal", "2915.90", "Ester asam laurat."], ["Campuran", "3824.99.99", "Campuran."]] },
    gmo: { b: [["Monoester tunggal", "2916.15", "Ester asam oleat."], ["Campuran", "3824.99.99", "Campuran."]] },
    egds: { b: [["Senyawa tunggal", "2915.70.30", "Ester asam stearat."], ["Campuran komersial", "3824.99.99", "Campuran."]] },
    "calcium-stearate": { b: [["Dari asam stearat ≥ 90%", "2915.70.30", "Garam asam stearat, senyawa tunggal."], ["Dari asam stearat/palmitat teknis", "3824.99.99", "Produk kimia campuran; bukan sabun 34.01 karena kalsium bukan logam alkali."], ["Reaksi tidak tuntas, asam lemak bebas dominan", "3823.1x", "Karakter utamanya asam lemak industri, bukan sabun logam."]] },
    "metallic-soap": { b: [["Dari asam stearat/palmitat ≥ 90%", "2915.70.30", "Garam asam stearat."], ["Dari campuran asam lemak teknis", "3824.99.99", "Produk kimia campuran; bukan sabun 34.01 karena logamnya bukan alkali."]] },
    "lauric-acid": { b: [["Murni ≥ 90%", "2915.90", "Senyawa tunggal."], ["Campuran laurik komersial", "3823.19.90", "Asam lemak industri."]] },
    "myristic-acid": { b: [["Murni ≥ 90%", "2915.90", "Senyawa tunggal."], ["Di bawah 90%", "3823.19.90", "Asam lemak industri."]] },
    c8c10: { b: [["Campuran C8 + C10", "3823.19.90", "Asam lemak industri."], ["Satu asam ≥ 90%", "2915.90", "Senyawa tunggal."]] },
    "hydro-pfad": { n: [["15.16", "Pos 15.16 untuk LEMAK dan MINYAK (trigliserida) yang dihidrogenasi. PFAD adalah asam lemak, jadi tetap 38.23 walaupun dihidrogenasi."]] },
    sorbitan: { b: [["Lolos uji zat aktif permukaan (umumnya Tween)", "3402.42", "Non-ionik."], ["Tidak lolos (Span sangat lipofilik)", "3824.99.99", "Produk kimia."]] },
    "fatty-amine": { b: [["Senyawa tunggal, tidak lolos uji surfaktan", "2921.19", "Amina di Bab 29."], ["Lolos uji zat aktif permukaan", "3402.41", "Kationik."]] },
    "biomass-pellet": { b: [["Pelet tankos/cangkang/serat (bukan kayu)", "1404.90.99", "Produk nabati lain; 4401.31 khusus pelet KAYU."], ["Praktik sebagian importir", "4401.39", "Belum seragam; perlu kepastian dari DJBC."]] },
    biochar: { b: [["Arang dari tandan atau serat", "4402.90", "Analogi arang kayu (KUMHS 4)."], ["Sudah diformulasi sebagai pembenah tanah", "3824.99", "Olahan kimia."]] },
    opt: { b: [["Gelondongan utuh", "4403.99", "Praktik umum kayu bulat."], ["Cacahan untuk energi atau kompos", "1404.90.99", "Produk nabati lain."]] },
    "green-diesel": { w: ["HVO adalah hidrokarbon murni hasil hidrogenasi minyak nabati, tanpa oksigen dan tanpa gugus ester."],
      b: [["Praktik banyak negara", "2710.19", "Molekulnya hidrokarbon sejenis dengan fraksi diesel minyak bumi."], ["Pendekatan 'bukan minyak bumi'", "3824.99.99", "Uraian 27.10 menyebut minyak bumi; HVO tidak berasal dari minyak bumi."]],
      n: [["38.26", "Bukan biodiesel karena bukan mono-alkil ester (Catatan 7 Bab 38)."]] },
    saf: { n: [["38.26", "Bukan ester."]],
      b: [["Praktik banyak negara", "2710.19", "Molekulnya hidrokarbon sejenis dengan avtur dari minyak bumi."], ["Pendekatan 'bukan minyak bumi'", "3824.99.99", "Uraian 27.10 menyebut minyak bumi; SAF nabati tidak berasal dari minyak bumi."]] },
    "green-gasoline": { b: [["Fraksi bensin (campuran hidrokarbon)", "2710.12", "Praktik; sifatnya setara bensin."], ["Benzena, toluena, atau xilena tunggal", "2902", "Hidrokarbon siklik tunggal di Bab 29."], ["Campuran aromatik kaya BTX", "2707", "Uraian pos 27.07 (aromatik lebih banyak dari nonaromatik)."]] },
    bioethanol: { b: [["Tidak didenaturasi, ≥ 80% vol", "2207.10", "Uraian subpos."], ["Didenaturasi", "2207.20", "Uraian subpos."]] },
    alkane: { b: [["Campuran alkana", "3824.99.99", "Tidak ada pos khusus (atau 27.10 menurut praktik HVO)."], ["Alkana tunggal", "2901.10", "Senyawa tunggal jenuh."]] },
    "bypass-fat": { b: [["Diformulasi dan dikemas sebagai pakan", "2309.90", "Olahan pakan."], ["Sabun kalsium tanpa tambahan", "3824.99.99", "Produk kimia."], ["Prill asam lemak", "3823.19.90", "Asam lemak industri."]] },
    lignin: { b: [["Lindi atau lignin sulfonat sisa pulp", "3804.00", "Uraian pos 38.04."], ["Lignin hasil fraksionasi lain", "3913.90", "Polimer alam."]] },
    bioplastic: { b: [["Poliester (PHA, PLA) bentuk primer", "3907", "Uraian pos 39.07."], ["Polimer alam dimodifikasi", "3913.90", "Uraian pos 39.13."]] },
    carotene: { b: [["Konsentrat sebagai pewarna", "3203.00", "Zat warna nabati."], ["Diformulasi sebagai suplemen", "2106.90", "Olahan pangan."]] },
    xylose: { b: [["Larutan atau konsentrat", "1702.90", "Gula lain."], ["Xilosa murni secara kimia", "2940.00", "Gula murni secara kimia."]] },
    naoh: { b: [["Padat", "2815.11", "Uraian subpos."], ["Larutan", "2815.12", "Uraian subpos."]] },
    "liquid-soap": { b: [["Pembersih kulit cair, eceran", "3401.30", "Uraian subpos."], ["Sampo", "3305.10", "Olahan rambut."]] },
    detergent: { b: [["Kemasan eceran", "3402.50", "Uraian subpos HS 2022."], ["Curah", "3402.90", "Lainnya."]] }
  };

  D.hsAlasan = { pos, item };

  /* ---------- penyusun tampilan ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const DICT = () => D.hsDict || {};
  const firstCode = (s) => { const m = String(s || "").match(/\d{4}(?:\.\d{2}(?:\.[0-9x]{2})?)?/); return m ? m[0] : null; };
  const headOf = (c) => c && c.length >= 4 ? c.slice(0, 2) + "." + c.slice(2, 4) : null;
  const link = (code) => {
    const k = code.replace(/\s/g, "");
    return DICT()[k] ? `<button type="button" class="hs-link" data-hs="${esc(k)}">${esc(code)}</button>` : `<span class="mono">${esc(code)}</span>`;
  };
  const codeText = (s) => esc(s).replace(/(\d{4}(?:\.\d{2}(?:\.[0-9x]{2})?)?|\b\d{2}\.\d{2}\b)/g, (m) => {
    const k = /^\d{2}\.\d{2}$/.test(m) ? m : m;
    return DICT()[k] ? `<button type="button" class="hs-link" data-hs="${k}">${m}</button>` : m;
  });
  const CONF = {
    tinggi: "Teks pos dan subposnya menyebut barang ini dengan jelas; risiko salah kode kecil.",
    sedang: "Pos 4 digitnya jelas, tetapi digit ke-7–8 atau batas dengan pos tetangga perlu dicek pada dokumen dan spesifikasi barang.",
    uji: "Kodenya bergantung komposisi atau sifat barang. Tanpa hasil uji laboratorium, kode tidak bisa dipastikan."
  };


  /* ---------- bagian uraian yang dipakai ----------
     USE[kode] = frasa (atau daftar frasa) dalam uraian yang berlaku.
     "bab|pos" = khusus bila pos itu yang dipakai. UI[produk][kode] menimpa.
     Bagian uraian yang dipisah ";" dan tidak memuat frasa itu ditampilkan pudar. */
  const USE = {
    "12": "Biji dan buah mengandung minyak", "12.07": "buah mengandung minyak", "1207.10": "inti kelapa sawit",
    "13": "sari dan ekstrak nabati lainnya", "13.02": "ekstrak nabati",
    "14": "produk nabati tidak dirinci atau termasuk di tempat lain",
    "15": ["Lemak dan minyak", "nabati"], "15|15.17": "lemak olahan yang dapat dimakan", "15|15.20": ["nabati", "produk pemisahannya"],
    "15|15.22": ["Lemak dan minyak", "nabati"],
    "15.11": ["Minyak kelapa sawit", "tidak dimodifikasi secara kimia"], "1511.90": "minyak dimurnikan",
    "15.13": ["minyak inti sawit", "tidak dimodifikasi secara kimia"], "1513.21": "Minyak inti sawit", "1513.29": "minyak inti sawit/kelapa dimurnikan",
    "15.16": "dihidrogenasi sebagian atau seluruhnya", "1516.20": ["nabati", "dihidrogenasi"],
    "1516.20.34": "asal buah kelapa sawit", "1516.20.35": "asal inti sawit",
    "15.17": "campuran atau olahan pangan dari lemak/minyak", "1517.10": "Margarin",
    "15.18": "dimodifikasi kimia lainnya",
    "15.20": "Gliserol, kasar", "1520.00": "Gliserol kasar", "1520.00.90": "air gliserol",
    "15.22": "residu hasil pengolahan zat lemak", "1522.00": "residu hasil pengolahan zat lemak", "1522.00.90": "residu pengolahan zat lemak",
    "17": "Gula", "17.02": "Gula lain", "1702.30": "sirup glukosa",
    "18": "olahan kakao", "18.06": "Cokelat", "1806.20": "blok/batang > 2 kg",
    "19": "susu", "19.01": "olahan pangan dari produk pos 04.01–04.04",
    "22": "alkohol", "22.07": "Etil alkohol tidak didenaturasi ≥ 80% vol",
    "23": "Residu dan sisa dari industri makanan", "23|23.09": "makanan hewan olahan", "23.06": "Bungkil", "2306.60": "inti kelapa sawit",
    "2306.90": "residu padat lainnya",
    "26": "abu", "26.21": "abu lainnya",
    "27": "Bahan bakar mineral, minyak mineral dan produk distilasinya", "27.10": null,
    "2710.12": "bensin", "2710.19": "minyak sedang & berat (termasuk solar/minyak diesel)",
    "28": "Bahan kimia anorganik", "28.06": "Hidrogen klorida (asam klorida)", "28.07": "Asam sulfat", "2807.00.10": "Asam sulfat",
    "28.09": "asam fosfat", "2809.20": "Asam fosfat",
    "29.05": "Alkohol asiklik", "2905.19.00": "alkoholat logam, mis. natrium metoksida",
    "29.10": "Epoksida", "29.15": "Asam monokarboksilat asiklik JENUH", "2915.70": "Asam palmitat", "2915.70.10": "Asam palmitat",
    "2915.70.30": "ester asam stearat", "2915.90": "asam laurat",
    "29.16": "Asam monokarboksilat asiklik TAK JENUH", "2916.15": ["Asam oleat", "esternya"],
    "29.17": "Asam polikarboksilat", "2917.13": "Asam azelat",
    "29.36": ["vitamin, alami atau sintetis", "konsentrat alami"], "2906.13": "Sterol",
    "31.01": "nabati", "32": "pewarna", "32.03": "nabati", "3203.00": "konsentrat karotenoid alami",
    "33": "kosmetik atau olahan perawatan diri", "33.04": "perawatan kulit",
    "34": "zat aktif permukaan organik", "34|34.01": "Sabun", "34.01": "Sabun",
    "3401.11": "batangan", "3401.20": "soap noodles", "3401.30": "cair atau krim",
    "34.02": "Zat aktif permukaan organik (selain sabun)", "3402.49": "amfoterik",
    "35": "enzim",
    "38.02": "Karbon aktif", "3802.90": "tanah liat yang diaktifkan",
    "38.23": "Asam lemak monokarboksilat industri", "3823.19": "asam lemak industri lainnya",
    "38.24": "produk & olahan kimia dari industri kimia (termasuk campuran produk alami), tidak dirinci di pos lain",
    "38.26": "Biodiesel", "3826.00": "Biodiesel", "3826.00.90": "campuran biodiesel dengan solar", "3826.00.29": "lain-lain", "3826.00.30": "Biodiesel lain",
    "39": "Plastik", "39.07": "poliester", "39.12": "Selulosa",
    "44": "arang kayu", "44.02": "arang tempurung atau biji", "4402.20": "tempurung",
    "47": "bahan berserat selulosa lainnya", "47.06": "bahan berserat selulosa lainnya"
  };
  // catatan singkat kenapa bagian itu yang dipakai
  const USE_NOTE = {
    "15|15.22": "Residu 15.22 masuk Bab 15 sebagai sisa pengolahan lemak dan minyak nabati.",
    "15.18": "Minyak sudah diubah secara kimia (epoksidasi, metatesis, oksidasi, atau polimerisasi karena panas), di luar proses yang disebut pos 15.16.",
    "15.17": "Campuran beberapa jenis lemak/minyak atau fraksinya yang diolah untuk pangan.",
    "27.10": "Bukan minyak bumi, tetapi molekulnya hidrokarbon yang sejenis dengan fraksi minyak bumi; banyak negara memakai pos ini (lihat bagian kenapa bukan pos lain).",
    "29.15": "Catatan 5 Bab 29: ester ikut pos senyawa pembentuknya yang nomornya paling akhir, yaitu asamnya (29.15) bila alkoholnya dari 29.05; garam dengan basa anorganik juga ikut pos asamnya.",
    "29.16": "Catatan 5 Bab 29: ester ikut pos senyawa pembentuknya yang nomornya paling akhir, yaitu asamnya (29.16) bila alkoholnya dari 29.05.",
    "38.24": "Bagian pertama (pengikat cetakan/inti tuang untuk pengecoran logam) tidak berlaku. Barang ini masuk bagian kedua: produk kimia atau campuran yang tidak disebut di pos lain mana pun.",
    "3824.99": "Sisa di pos 38.24: bukan pengikat cetakan (3824.10), karbida logam (3824.30), aditif semen (3824.40), mortar (3824.50), sorbitol (3824.60), atau campuran zat tertentu (3824.81 s.d. 3824.92). Campuran turunan halogen metana, etana, atau propana sejak HS 2022 dipindah ke pos 38.27.",
    "38.26": "Biodiesel menurut Catatan 7 Bab 38: mono-alkil ester asam lemak, berjenis dipakai sebagai bahan bakar."
  };
  const UI = {};
  const setU = (ids, map) => ids.split(" ").forEach((id) => { UI[id] = Object.assign(UI[id] || {}, map); });
  setU("tbs", { "12.07": "buah mengandung minyak" });
  setU("pk", { "12.07": "Biji" });
  setU("olein stearin super-olein pmf super-hard-stearin cooking-oil red-edible-oil frying-fat", { "15.11": ["fraksinya", "tidak dimodifikasi secara kimia"], "1511.90": "fraksi minyak dimurnikan" });
  setU("crude-olein crude-stearin", { "15.11": ["fraksinya", "tidak dimodifikasi secara kimia"], "1511.90": "fraksi minyak kasar" });
  setU("crude-pk-olein crude-pk-stearin pk-olein pk-stearin super-pk-olein pk-mid", { "15.13": ["minyak inti sawit", "fraksinya"], "1513.29": "fraksinya" });
  setU("interesterified opo", { "15.16": "diinteresterifikasi", "1516.20": ["nabati", "diinteresterifikasi"] });
  setU("re-esterified mct", { "15.16": "direesterifikasi", "1516.20": ["nabati", "direesterifikasi"] });
  setU("margarine", { "15.17": "Margarin" });
  setU("uco", { "15.18": ["direbus", "dioksidasi", "dipolimerisasi dengan panas", "campuran/olahan tidak dapat dimakan dari lemak/minyak yang berbeda"] });
  setU("glycerine-water", { "15.20": "air gliserol", "1520.00": "air gliserol" });
  setU("glucose", { "17.02": "glukosa" });
  setU("decanter-solid", { "23.06": "residu padat lainnya" });
  setU("pke pkm", { "23.06": "Bungkil" });
  setU("green-gasoline", { "2710.12": "bensin" });
  setU("saf", { "2710.19": "minyak sedang" });
  setU("gms egds", { "2915.70": ["asam stearat", "esternya"], "2915.70.30": "ester asam stearat" });
  setU("metallic-soap", { "2915.70": ["asam stearat", "garam"], "2915.70.30": "Garam" });
  setU("gml", { "2915.90": ["asam laurat", "esternya"] });
  setU("myristic-acid", { "2915.90": "miristat" });
  setU("alkyl-ester", { "2915.90": ["miristat", "esternya"] });
  setU("acid-oil", { "38.23": "acid oil dari pemurnian", "3823.19": "acid oil dari pemurnian" });
  setU("fatty-alcohol foh-residue", { "38.23": "alkohol lemak industri" });
  setU("blend", { "38.26": "campurannya", "3826.00": "campurannya" });
  setU("alkyd", { "39.07": "resin alkid" });
  setU("bleaching-earth", { "38.02": "produk mineral alami yang diaktifkan" });
  setU("opt", { "44": "Kayu" });
  setU("palm-plywood fibreboard", { "44": "barang dari kayu" });
  setU("biochar", { "44.02": "Arang kayu" });
  setU("liquid-soap", { "34.01": "produk & olahan aktif permukaan organik untuk dipakai sebagai sabun" });
  setU("soap-noodle soap-bar", { "34": "Sabun" });
  setU("detergent", { "34": "olahan pencuci", "34.02": "olahan aktif permukaan & pencuci" });
  setU("candle", { "34": null });

  const ESC_RE = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // pecah uraian di ";" yang tidak berada di dalam kurung
  const parts = (t) => { const out = []; let dep = 0, cur = ""; for (const ch of t) { if (ch === "(") dep++; if (ch === ")") dep--; if (ch === ";" && dep === 0) { out.push(cur.trim()); cur = ""; } else cur += ch; } out.push(cur.trim()); return out.filter(Boolean); };
  function useOf(id, key, hd) {
    const o = UI[id] || {};
    for (const k of [key + "|" + hd, key]) if (k in o) return o[k];
    for (const k of [key + "|" + hd, key]) if (k in USE) return USE[k];
    return undefined;
  }
  function noteOf(key, hd, desc) {
    return USE_NOTE[key + "|" + hd] || USE_NOTE[key] || (/^Lain-lain/.test(desc) ? "Uraian sisa: barang tidak disebut di subpos atau pos tarif lain pada tingkat yang sama, jadi masuk 'lain-lain'." : "");
  }
  function markDesc(desc, ph) {
    const list = ph == null ? [] : [].concat(ph);
    const segs = parts(desc);
    if (!list.length) return { html: esc(desc), cut: false };
    // tiap frasa hanya menandai bagian uraian pertama yang memuatnya
    const own = segs.map(() => []);
    list.forEach((p) => { const i = segs.findIndex((seg) => seg.toLowerCase().includes(p.toLowerCase())); if (i >= 0) own[i].push(p); });
    if (!own.some((o) => o.length)) return { html: esc(desc), cut: false };
    const html = segs.map((seg, i) => {
      if (!own[i].length) return `<span class="hk-off">${esc(seg)}</span>`;
      let h = esc(seg);
      own[i].forEach((p) => { h = h.replace(new RegExp(ESC_RE(esc(p)), "i"), (m) => `<mark class="hk-use">${m}</mark>`); });
      return `<span class="hk-on">${h}</span>`;
    }).join("; ");
    return { html, cut: own.some((o) => !o.length) };
  }

  function steps(code) {
    const d = DICT(), out = [];
    const ch = code.slice(0, 2), hd = headOf(code), sub = code.length >= 7 ? code.slice(0, 7) : null, full = code.length >= 10 ? code : null;
    if (d[ch]) out.push(["Bab " + ch, d[ch].desc, "Bagian dan Bab dipilih dari sifat dasar barang. Judul Bab hanya petunjuk; yang mengikat teks pos dan Catatan Bab (KUMHS 1).", ch]);
    const hdD = (hd && d[hd]) || d[code.slice(0, 4)];
    if (hdD) out.push(["Pos " + hd, hdD.desc, "KUMHS 1: barang cocok dengan uraian pos ini.", hd]);
    if (sub && d[sub] && sub !== hd) out.push(["Subpos " + sub, d[sub].desc, "KUMHS 6: subpos dibandingkan dengan subpos lain di tingkat yang sama dalam pos itu.", sub]);
    if (full && d[full]) out.push(["Pos tarif " + full, d[full].desc, "Digit ke-7 dan ke-8 mengikuti uraian BTKI (AHTN) untuk Indonesia.", full]);
    return out;
  }

  function kajian(id) {
    const it = D.items[id]; if (!it) return "";
    const code = firstCode(it.hs), hd = headOf(code);
    const P = (hd && pos[hd]) || {}, X = item[id] || {};
    const why = [...(X.w || []), ...(P.w || [])];
    const nots = [...(X.n || []), ...(P.n || []).filter((n) => !(X.n || []).some((x) => x[0] === n[0]))];
    const st = code ? steps(code) : [];
    const multi = /\/|·| atau |;/.test(it.hs || "");
    const br = X.b || [];
    if (!code) {
      return `<div class="hk"><p>${esc(it.hsNote || "Barang ini umumnya tidak diperdagangkan dalam bentuk ini.")}</p>${br.length ? branches(br) : ""}</div>`;
    }
    return `<div class="hk">
      ${st.length ? stepList(id, st, hd) : ""}
      ${why.length ? `<h5>Kenapa ${esc(hd ? "pos " + hd : "kode ini")} yang dipilih</h5><ul class="hk-why">${why.map((w) => `<li>${codeText(w)}</li>`).join("")}</ul>` : ""}
      ${it.basis ? `<p class="hk-basis"><b>Dasar hukum:</b> ${codeText(it.basis)}</p>` : ""}
      ${br.length ? branches(br) : multi ? `<h5>Bila kondisinya berbeda</h5><p>${codeText(it.hsNote)}</p>` : ""}
      ${nots.length ? `<h5>Kenapa bukan pos lain</h5><dl class="hk-not">${nots.map(([c, r]) => `<dt>${codeText(c)}</dt><dd>${codeText(r)}</dd>`).join("")}</dl>` : ""}
      <h5>Tingkat keyakinan & yang perlu dibuktikan</h5>
      <p class="hk-conf"><i class="dot ${esc(it.conf)}"></i>${esc(CONF[it.conf] || "")}</p>
      ${P.cek ? `<p class="hk-cek"><b>Cek:</b> ${esc(P.cek)}</p>` : ""}
      ${deep(id, code, hd)}
    </div>`;
  }
  /* ---------- catatan Bab yang relevan (ringkasan, bukan teks resmi) ---------- */
  const CHN = {
    "15": [["Catatan 1(c)", "Olahan pangan yang mengandung lebih dari 15% menurut berat produk pos 04.05 (lemak susu) tidak masuk Bab 15."],
           ["Catatan 1(d)", "Bungkil dan residu ekstraksi minyak nabati (pos 23.04 sampai 23.06) tidak masuk Bab 15."],
           ["Catatan 1(e)", "Asam lemak, malam olahan, sabun, kosmetik, minyak tersulfonasi, dan barang lain dari Bagian VI (industri kimia) tidak masuk Bab 15."],
           ["Catatan 3", "Pos 15.18 tidak mencakup lemak atau minyak yang hanya didenaturasi; barang itu tetap di pos minyak asalnya."],
           ["Catatan 4", "Soapstock, oil foots and dregs, stearin pitch, glycerol pitch, dan residu lemak wol masuk pos 15.22."],
           ["Catatan Penjelasan 15.16 dan 15.17", "Lemak yang dihidrogenasi, diinteresterifikasi, direesterifikasi, atau dielaidinisasi tetap 15.16 hanya bila modifikasinya melibatkan satu jenis lemak atau minyak. Bila lebih dari satu jenis, masuk 15.17 (dapat dimakan) atau 15.18. Lemak yang ditekstur untuk pangan juga masuk 15.17."],
           ["SEN 2022 (1516.20.34, .35, .46, .47)", "Lemak sawit terhidrogenasi masuk pos tarif ini bila angka yodium (Wijs) maksimum: minyak sawit 46, olein 50, stearin 25, minyak inti sawit 15, olein inti 15, stearin inti 3."]],
    "23": [["Catatan 1", "Pos 23.09 mencakup produk untuk makanan hewan dari pengolahan bahan nabati atau hewani yang sudah kehilangan ciri asalnya, selain sisa yang disebut di pos lain."]],
    "27": [["Catatan 2", "'Minyak bumi' di pos 27.10 mencakup juga minyak serupa yang diperoleh dengan proses apa pun, asalkan bagian non-aromatiknya lebih berat dari bagian aromatiknya. Ketentuan ini sering dipakai sebagai dasar memasukkan HVO ke 27.10."],
           ["Uraian pos", "Olahan masuk 27.10 bila minyak bumi 70% atau lebih menurut berat sebagai unsur utama. Subpos 2710.20 untuk yang mengandung biodiesel."]],
    "29": [["Catatan 1", "Bab 29 hanya untuk senyawa organik tunggal yang ditentukan secara kimia, termasuk yang mengandung pengotor dan larutannya dalam air."],
           ["Catatan 5", "Ester ikut pos senyawa pembentuknya yang nomor posnya paling akhir; garam dengan basa anorganik ikut pos asamnya."],
           ["Catatan Penjelasan", "Ambang atas berat kering: asam lemak tunggal 90% atau lebih (asam oleat 85% atau lebih) dan alkohol lemak 90% atau lebih masuk Bab 29; gliserol 95% atau lebih masuk 2905.45."]],
    "33": [["Catatan 3", "Pos 33.03 sampai 33.07 berlaku untuk barang yang cocok dipakai untuk keperluan pos itu dan dikemas untuk penjualan eceran."]],
    "34": [["Catatan 2", "Di pos 34.01, 'sabun' hanya sabun yang larut air. Sabun logam yang tidak larut (kalsium, seng, magnesium stearat) tidak masuk 34.01."],
           ["Catatan 3", "Zat aktif permukaan di pos 34.02: larutan 0,5% pada 20 °C, didiamkan satu jam, membentuk cairan bening atau emulsi stabil tanpa pemisahan, dan menurunkan tegangan permukaan air menjadi 45 dyne/cm atau kurang."]],
    "38": [["Catatan 7", "Biodiesel di pos 38.26 adalah mono-alkil ester asam lemak yang berjenis dipakai sebagai bahan bakar, dari lemak atau minyak hewani, nabati, atau mikroba, bekas pakai atau tidak."],
           ["Catatan Penjelasan 38.23", "Pos 38.23 untuk asam lemak monokarboksilat industri (campuran), acid oil dari pemurnian, dan alkohol lemak industri. Yang kemurniannya melewati ambang Bab 29 dikeluarkan."],
           ["Uraian 38.24", "Pos sisa untuk produk dan olahan kimia yang tidak disebut di pos lain; dipakai hanya bila pos yang lebih khusus tidak cocok."]],
    "39": [["Catatan 6", "'Bentuk primer' adalah cairan, pasta, larutan, bubuk, granul, butiran, serpih, dan massa tak beraturan sejenisnya."]],
    "44": [["Uraian 44.10 dan 44.11", "Papan partikel dan papan serat mencakup papan dari kayu atau bahan berkayu lain, sehingga biomassa sawit yang dipres dengan perekat dapat masuk ke sini."]]
  };
  // pos/subpos sejajar dalam induk yang sama, sejauh ada di kamus situs
  function siblings(code) {
    const d = DICT();
    let re, label;
    if (/^\d{4}\.\d{2}$/.test(code)) { re = new RegExp("^" + code.slice(0, 4) + "\\.\\d{2}$"); label = "Subpos lain di pos " + code.slice(0, 2) + "." + code.slice(2, 4); }
    else if (/^\d{4}\.\d{2}\.[0-9x]{2}$/.test(code)) { re = new RegExp("^" + code.slice(0, 7).replace(".", "\\.") + "\\.[0-9x]{2}$"); label = "Pos tarif lain di subpos " + code.slice(0, 7); }
    else return null;
    const ks = Object.keys(d).filter((k) => re.test(k)).sort();
    return ks.length > 1 ? { label, ks } : null;
  }
  const DOCS = {
    tinggi: ["Faktur dan spesifikasi produk yang menyebut nama dagang dan bentuk barang."],
    sedang: ["Spesifikasi teknis lengkap (termasuk angka yodium, bentuk, dan berat kemasan bila menentukan digit ke-7 dan ke-8).", "Uraian proses singkat: dari bahan apa, diolah dengan cara apa."],
    uji: ["Sertifikat analisis yang mewakili barang yang dikirim, menyebut metode uji, laboratorium, dan tanggal.", "Komposisi utama (misalnya asam lemak bebas, gliserida, metil ester, air dan pengotor) yang menentukan karakter barang.", "Uraian proses dan peruntukan barang (bahan bakar, pangan, pakan, bahan kimia)."]
  };
  function deep(id, code, hd) {
    const ch = code.slice(0, 2), notes = CHN[ch] || [];
    const lv = [code.length >= 7 ? code.slice(0, 7) : null, code.length >= 10 ? code : null].filter(Boolean);
    const sib = lv.map((c) => ({ c, s: siblings(c) })).filter((x) => x.s);
    const it = D.items[id] || {};
    const docs = DOCS[it.conf] || DOCS.sedang;
    return (notes.length ? `<h5>Catatan Bab ${esc(ch)} yang relevan</h5><dl class="hk-not hk-notes">${notes.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${codeText(v)}</dd>`).join("")}</dl><p class="small muted">Ringkasan penyusun; teks resmi ada di BTKI dan nomenklatur HS.</p>` : "")
      + sib.map(({ c, s }) => `<h5>${esc(s.label)} (yang ada di kamus situs)</h5><ul class="hk-sib">${s.ks.map((k) => `<li class="${k === c ? "on" : ""}"><button type="button" class="hs-link" data-hs="${esc(k)}">${esc(k)}</button> ${esc(DICT()[k].desc)}${k === c ? ` <b class="hk-pick">dipilih</b>` : ""}</li>`).join("")}</ul>`).join("")
      + `<h5>Dokumen yang biasanya diperlukan untuk mendukung kode ini</h5><ul class="tight">${docs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  }

  function stepList(id, st, hd) {
    let cut = false;
    const li = st.map(([lab, desc, rule, key]) => {
      const m = markDesc(desc, useOf(id, key, hd)); cut = cut || m.cut;
      const nt = noteOf(key, hd, desc);
      return `<li><b>${codeText(lab)}</b> <span class="hk-desc">${m.html}</span>${nt ? `<span class="hk-unote">${codeText(nt)}</span>` : ""}<em>${esc(rule)}</em></li>`;
    }).join("");
    return `<h5>Penelusuran langkah demi langkah</h5>${cut ? `<p class="hk-legend"><mark class="hk-use">bertanda</mark> bagian uraian yang dipakai barang ini · <span class="hk-off">pudar</span> bagian uraian untuk barang lain</p>` : ""}<ol class="hk-steps">${li}</ol>`;
  }
  function branches(br) {
    return `<h5>Bila kondisinya berbeda, kodenya ikut berbeda</h5><table class="hk-br"><thead><tr><th>Kondisi barang</th><th>Kode</th><th>Kenapa</th></tr></thead><tbody>${br.map(([k, c, r]) => `<tr><td data-l="Kondisi">${esc(k)}</td><td data-l="Kode">${link(c)}</td><td data-l="Kenapa">${codeText(r)}</td></tr>`).join("")}</tbody></table>`;
  }

  window.HSKAJIAN = (id, open) => `<details class="proc-deep hs-kaj"${open ? " open" : ""}><summary>Kajian HS: kenapa kode ini, dan kenapa bukan kode lain</summary>${kajian(id)}</details>`;
  window.HSKAJIAN.body = kajian;
  window.HSKAJIAN._use = { USE, UI, useOf, parts, steps, firstCode, headOf };
})();
