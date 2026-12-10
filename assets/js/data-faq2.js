/*
 * TANYA-JAWAB TAMBAHAN
 * Ditambahkan ke D.faq[idBab] atau ke D.pabrik[k].faq; halaman yang belum punya
 * tanya-jawab mendapat daftar baru. Dimuat setelah data-faq.js dan data-ujilab.js.
 */
(function () {
  const D = window.FAME_DATA;
  const add = {
    bahan: [
      ["Apa itu brondolan?", "Buah sawit yang lepas dari tandan, baik karena matang maupun karena jatuh saat panen. Brondolan kaya minyak dan wajib dikutip, tetapi karena kulitnya sering memar, ALB-nya naik lebih cepat daripada buah yang masih di tandan."],
      ["Kenapa CPO berwarna merah jingga?", "Karena karoten, pigmen yang sama dengan pada wortel. CPO umumnya mengandung sekitar 500 sampai 700 ppm karoten; CPO Indonesia rata-rata lebih rendah (±420 ppm menurut Hasibuan 2012). Di refinery, karoten sebagian besar rusak oleh panas deodorisasi, jadi minyak goreng berwarna kuning pucat."],
      ["Bagaimana harga TBS petani ditentukan?", "Untuk pekebun yang bermitra dengan pabrik, harga pembelian TBS ditetapkan berkala oleh tim penetapan harga di tingkat provinsi. Rumusnya memakai harga CPO dan inti sawit, rendemen menurut umur tanaman, dan indeks K yang mencerminkan bagian biaya pengolahan dan pemasaran."]
    ],
    pabrikpeta: [
      ["Apa itu tangki timbun di pelabuhan?", "Tangki besar tempat minyak dari banyak pabrik dikumpulkan, dipanaskan seperlunya, dan dicampur sesuai mutu sebelum dimuat ke kapal. Di sini contoh minyak biasanya diambil dan diuji untuk dokumen ekspor."],
      ["Kenapa pabrik sawit perlu sertifikat ISPO atau RSPO?", "ISPO adalah sertifikasi wajib di Indonesia untuk usaha perkebunan sawit. RSPO bersifat sukarela dan sering diminta pembeli internasional. Keduanya menelusuri asal TBS dan praktik pengelolaan kebun serta pabrik."],
      ["Bagaimana minyak dari banyak pabrik bisa tetap ditelusuri asalnya?", "Lewat dokumen rantai pasok: catatan penerimaan TBS, nomor kiriman, dan sistem segregasi atau mass balance. Untuk pasar seperti Uni Eropa, penelusuran ini sampai ke titik koordinat kebun."]
    ],
    pks: [
      ["Apa itu janjang kosong yang masih berbuah (USB)?", "Tandan yang buahnya tidak lepas seluruhnya saat dibanting di thresher, biasanya karena perebusan kurang. Buah yang tertinggal di tandan menjadi kehilangan minyak, jadi PKS memantau persentasenya setiap hari."],
      ["Kenapa kehilangan minyak diukur di tiap stasiun?", "Minyak bisa hilang di banyak titik: terbawa air rebusan, tertinggal di serat hasil pres, di tandan kosong, di lumpur klarifikasi, dan di cangkang. Dengan mengukur tiap titik, pabrik tahu bagian mana yang perlu diperbaiki."],
      ["Berapa banyak inti yang dihasilkan dari satu ton TBS?", "Sekitar 4 sampai 6% dari berat TBS, bergantung varietas dan cara pemisahan. Angka ini disebut KER (kernel extraction rate)."]
    ],
    kcp: [
      ["Apa yang menentukan mutu inti sawit?", "Kadar air, kadar kotoran (cangkang yang terbawa), persentase inti pecah, dan ALB minyak di dalamnya. Inti yang lembap atau pecah lebih cepat menjadi asam karena enzim dan jamur."],
      ["Berapa minyak yang masih tertinggal di bungkil?", "Pada pengepresan mekanis, bungkil (PKE) masih mengandung sekitar 8 sampai 10% minyak. Dengan ekstraksi pelarut (PKM), sisanya sekitar 1 sampai 2%."],
      ["Kenapa minyak inti sawit kasar dan dimurnikan berbeda pos tarif?", "Di tingkat 6 digit, pos 15.13 membedakan minyak kasar (1513.21) dari lain-lain (1513.29). BTKI lalu memisahkan minyak, olein, dan stearin di digit ke-7 dan ke-8."]
    ],
    ref: [
      ["Kenapa deodorisasi memakai suhu tinggi dan vakum?", "Asam lemak bebas dan senyawa bau harus diuapkan. Pada suhu sekitar 240 sampai 265 °C dan tekanan sangat rendah, keduanya menguap tanpa merusak trigliserida terlalu banyak. Uap yang terkumpul menjadi PFAD."],
      ["Apa itu tanah pemucat dan kenapa diaktifkan dengan asam?", "Tanah liat bentonit yang diolah dengan asam sehingga permukaannya luas dan aktif. Ia menyerap pigmen, logam, dan sisa getah. Setelah dipakai, tanah pemucat bekas (SBE) masih mengandung minyak dan masuk pos 15.22."],
      ["Kenapa ALB minyak yang sudah dimurnikan bisa naik lagi?", "Bila terkena air dan panas selama penyimpanan atau pengapalan, trigliserida terhidrolisis perlahan. Karena itu tangki dijaga kering dan suhunya tidak dibiarkan terlalu tinggi."]
    ],
    bio: [
      ["Kenapa pabrik biodiesel butuh unit pemulihan metanol?", "Reaksi memakai metanol berlebih, sekitar enam mol per mol trigliserida, supaya reaksi bergeser ke arah FAME. Sisa metanol diambil lagi dengan distilasi dari FAME dan dari gliserin, lalu dipakai ulang."],
      ["Kenapa kadar air biodiesel dibatasi?", "Air memicu hidrolisis ester menjadi asam lemak, mendorong pertumbuhan mikroba di tangki, dan menyebabkan korosi. Biodiesel juga lebih mudah menyerap air daripada solar."],
      ["Kenapa titik nyala biodiesel diperiksa?", "Titik nyala yang rendah menandakan sisa metanol. Spesifikasi menetapkan batas minimum titik nyala supaya biodiesel aman disimpan dan diangkut."]
    ],
    oleo: [
      ["Apa itu hidrogenasi asam lemak?", "Penjenuhan ikatan rangkap asam lemak dengan hidrogen dan katalis nikel, misalnya untuk membuat asam stearat dari asam lemak yang lebih tak jenuh. Kodenya tetap 38.23 karena yang dihidrogenasi asam lemak, bukan minyak."],
      ["Apa itu metil ester sulfonat (MES)?", "Surfaktan anionik yang dibuat dengan mereaksikan metil ester asam lemak dengan sulfur trioksida, lalu dinetralkan. Dipakai di deterjen dan masuk pos 34.02 (3402.39)."],
      ["Kenapa produk oleokimia diperdagangkan dengan spesifikasi rantai karbon?", "Sifat produk (titik leleh, busa, daya bersih) ditentukan panjang rantainya. Pembeli karena itu meminta komposisi C8 sampai C18 di sertifikat analisis, dan komposisi ini juga menentukan apakah barang masuk Bab 29 atau 38."]
    ],
    kimia: [
      ["Kenapa warna merah CPO hilang di refinery padahal tanah pemucat tidak banyak menyerap karoten?", "Karena karoten minyak sawit terutama rusak oleh panas di deodorizer, bukan diserap tanah pemucat. Tanah pemucat lebih berperan membuang hasil oksidasi, sisa getah, sabun, dan logam."],
      ["Kenapa angka peroksida rendah belum tentu berarti minyak segar?", "Hidroperoksida yang diukur angka peroksida tidak stabil dan terurai menjadi aldehida seiring waktu. Minyak yang sudah lama rusak bisa punya angka peroksida rendah tetapi angka anisidin tinggi. Karena itu keduanya dibaca bersama."],
      ["Apa itu bahan tak tersabunkan?", "Bagian minyak yang tidak berubah menjadi sabun saat direaksikan dengan basa, karena bukan ester asam lemak. Isinya antara lain karoten, tokoferol, sterol, dan skualen. Pada minyak sawit jumlahnya umumnya kurang dari 1%."],
      ["Apa gunanya struktur Lewis untuk orang yang bukan ahli kimia?", "Untuk melihat cepat atom mana yang kaya atau kurang elektron. Dari situ bisa ditebak di mana molekul diserang: karbon C=O pada ester diserang metoksida saat transesterifikasi, dan ikatan rangkap C=C diserang oksigen saat minyak menjadi tengik."],
      ["Kenapa karbon selalu punya empat ikatan?", "Karbon punya 4 elektron valensi dan perlu 4 lagi untuk genap 8. Ia mendapatkannya dengan berbagi empat pasang elektron, entah sebagai empat ikatan tunggal atau sebagian dijadikan ikatan rangkap. Jumlah garis di sekitar karbon karena itu selalu empat."],
      ["Apa bedanya muatan formal dengan muatan sebagian (δ+ dan δ−)?", "Muatan formal adalah hasil hitungan pembukuan elektron dan dipakai untuk ion, misalnya −1 pada oksigen metoksida. Muatan sebagian muncul karena elektronegativitas: pada C=O yang muatan formalnya nol, oksigen tetap agak negatif dan karbon agak positif."],
      ["Apa itu angka yodium?", "Banyaknya yodium (gram) yang dapat diikat 100 gram minyak. Makin banyak ikatan rangkap, makin tinggi angkanya. Olein sawit sekitar 56 sampai 60, stearin jauh lebih rendah."],
      ["Apa itu angka penyabunan?", "Banyaknya KOH (miligram) untuk menyabunkan 1 gram minyak. Rantai yang lebih pendek memberi angka lebih tinggi, jadi minyak inti sawit (kaya laurat) punya angka penyabunan lebih tinggi daripada CPO."],
      ["Apa beda interesterifikasi dan hidrogenasi?", "Hidrogenasi menjenuhkan ikatan rangkap sehingga angka yodium turun dan bisa terbentuk lemak trans. Interesterifikasi hanya memindahkan letak asam lemak; komposisi asam lemak dan angka yodium tetap. Lihat <a href=\"#interester\">Lemak interesterifikasi</a>."]
    ],
    pohon: [
      ["Kenapa satu proses bisa menghasilkan produk di Bab yang berbeda?", "Karena hasilnya berbeda jenis. Fat splitting misalnya menghasilkan asam lemak (38.23) dan air gliserin (15.20) sekaligus; transesterifikasi menghasilkan FAME (38.26) dan gliserin kasar (15.20)."],
      ["Bagaimana membaca warna di bagan klaster?", "Ada dua pilihan pewarnaan: menurut kategori produk (bahan baku, produk utama, samping, residu, penolong, antara) atau menurut Bab HS. Kotak bergaris miring berarti kodenya bergantung pada uji laboratorium."],
      ["Apa itu klaster di pohon industri?", "Kelompok produk menurut arah pemanfaatannya, misalnya pangan, oleokimia, energi, fitonutrien, dan biomassa. Satu produk bisa muncul di beberapa klaster bila dipakai di beberapa arah."]
    ],
    hs: [
      ["Apa itu KUMHS 2(b)?", "Aturan bahwa penyebutan suatu bahan di uraian pos mencakup juga campuran bahan itu dengan bahan lain. Bila campuran bisa masuk lebih dari satu pos, penentuannya dilanjutkan dengan KUMHS 3."],
      ["Apa beda Catatan Bab dan Catatan Penjelasan?", "Catatan Bagian dan Bab adalah bagian dari teks hukum nomenklatur dan mengikat. Catatan Penjelasan (Explanatory Notes) dari WCO adalah tafsiran resmi yang sangat berpengaruh, tetapi bukan bagian dari teks hukum."],
      ["Apakah satu barang bisa punya dua kode sekaligus?", "Tidak. Satu barang dalam satu pemberitahuan hanya punya satu kode. Yang sering terjadi, produk dengan nama sama ternyata berbeda isinya, sehingga tiap pengiriman bisa masuk kode yang berbeda."],
      ["Bagaimana bila petugas bea cukai menetapkan kode yang berbeda?", "Penetapan dapat diajukan keberatan ke DJBC, dan bila belum puas, banding ke Pengadilan Pajak. Data teknis seperti sertifikat analisis dan uraian proses menjadi bukti utama."]
    ],
    kamus: [
      ["Kenapa kamus ini tidak memuat semua kode BTKI?", "Kamus ini hanya memuat kode yang berkaitan dengan produk sawit di situs, ditambah kode pembanding yang sering muncul. Untuk kode lain, rujuk BTKI yang berlaku."],
      ["Apa arti angka bulat di sebelah kode?", "Jumlah produk sawit di situs ini yang masuk kode itu, termasuk yang ada di rincian di bawahnya. Kode tanpa angka berarti belum ada produk situs di sana."],
      ["Kenapa uraian di kamus kadang lebih pendek dari BTKI?", "Sebagian uraian diringkas supaya mudah dibaca di layar kecil. Untuk keperluan resmi, pakai teks lengkap BTKI."]
    ],
    tabel: [
      ["Kenapa sebagian kode hanya 4 atau 6 digit?", "Bila digit ke-7 dan ke-8 bergantung pada hal yang tidak tetap, seperti angka yodium, kadar ester, atau berat kemasan, tabel berhenti di tingkat yang pasti dan menjelaskan pilihannya di kajian HS produk itu."],
      ["Apa arti 'ex' di kolom Permenperin?", "Barang hanya mencakup sebagian dari pos tarif itu. Misalnya ex 1516.20.54 berarti produk tertentu yang termasuk di pos tarif tersebut, bukan semua barang di dalamnya."],
      ["Bagaimana menyaring tabel per klaster?", "Buka 'Saring per klaster' di atas tabel, lalu pilih klaster. Saringan ini bisa digabung dengan saringan kategori dan kotak pencarian."]
    ],
    peta: [
      ["Kenapa angka setana biodiesel sawit tinggi?", "Asam lemak sawit banyak yang jenuh (palmitat, stearat). Ester jenuh menyala dengan mudah di mesin diesel, jadi angka setananya tinggi. Kekurangannya, ester jenuh lebih cepat mengkristal saat dingin."],
      ["Apa itu distilled FAME?", "FAME yang didistilasi sekali lagi untuk membuang pengotor seperti monogliserida, steril glukosida, dan warna. Kodenya tetap 38.26 karena barangnya masih biodiesel."],
      ["Kenapa kenaikan campuran biodiesel memengaruhi pasokan minyak sawit?", "Setiap kenaikan persentase campuran menambah kebutuhan FAME, yang dibuat dari CPO atau olein. Minyak yang dipakai di dalam negeri untuk biodiesel tidak tersedia untuk diekspor atau untuk pangan."]
    ],
    fatty: [
      ["Uji apa yang paling menentukan kode fatty matter?", "Kadar asam lemak bebas, kadar metil ester, dan komposisi gliserida (mono-, di-, trigliserida), ditambah air dan pengotor. Komponen terbanyak menentukan arah kodenya."],
      ["Apakah satu sertifikat analisis cukup untuk semua pengiriman?", "Sebaiknya tidak. Komposisi fatty matter berubah mengikuti bahan baku dan kondisi pabrik. Sertifikat yang mewakili tiap pengiriman lebih aman."],
      ["Siapa yang memutuskan bila kodenya diperdebatkan?", "DJBC menetapkan kode untuk keperluan kepabeanan. Eksportir dapat mengajukan keberatan dan banding sesuai prosedur kepabeanan, dengan data uji sebagai bukti."]
    ],
    residu: [
      ["Apakah minyak residu boleh dipakai untuk pangan?", "Umumnya tidak. Minyak residu berasal dari limbah dan aliran sisa pabrik, mutunya rendah, dan biasanya dijual untuk bahan bakar atau keperluan teknis."],
      ["Kenapa POME disebut di aturan energi terbarukan Uni Eropa?", "Lampiran IX bagian A Renewable Energy Directive Uni Eropa menyebut limbah cair PKS dan tandan kosong sebagai bahan baku lanjutan. Bahan baku di daftar ini mendapat perlakuan khusus dalam target energi terbarukan, sehingga permintaannya tinggi dan bukti asalnya diperiksa ketat."],
      ["Kenapa sertifikasi rantai pasok penting untuk minyak residu?", "Karena nilainya bergantung pada status sebagai limbah atau residu. Pembeli meminta bukti bahwa minyak itu memang dari aliran limbah, bukan CPO yang dicampur, misalnya lewat sertifikasi keberlanjutan dan audit mass balance."]
    ],
    olahan: [
      ["Apa itu harga referensi?", "Harga acuan yang ditetapkan pemerintah secara berkala dari rata-rata harga pasar. Harga ini menjadi dasar menghitung bea keluar dan pungutan ekspor produk sawit."],
      ["Kenapa olein dalam kemasan kecil punya pos tarif sendiri?", "BTKI memisahkan olein dalam kemasan dengan berat bersih tidak lebih dari 25 kg (1511.90.36) karena kebijakan tarif dan perdagangan minyak goreng kemasan sering berbeda dari curah."],
      ["Apa beda RBD stearin dan super stearin?", "Super stearin (super hard stearin) adalah stearin yang difraksinasi lagi sehingga lebih keras, dengan angka yodium lebih rendah. Dipakai untuk lemak keras dan bahan oleokimia."]
    ],
    ujilab: [
      ["Apa itu sertifikat analisis (CoA)?", "Dokumen dari laboratorium yang memuat hasil uji, metode yang dipakai, identitas contoh, tanggal, dan tanda tangan penanggung jawab. Untuk urusan resmi, CoA yang menyebut metode jauh lebih kuat daripada yang hanya berisi angka."],
      ["Kenapa hasil dua laboratorium bisa berbeda?", "Setiap metode punya batas keterulangan dan ketertiruan. Perbedaan kecil masih wajar. Perbedaan besar biasanya berasal dari contoh yang tidak mewakili, metode yang berbeda, atau penanganan contoh."],
      ["Apa yang perlu ditulis saat meminta uji ke laboratorium?", "Nama produk, tujuan uji, parameter, dan metode yang diminta. Untuk istilah yang bisa berarti beberapa uji, misalnya GC-FID (asam lemak atau trigliserida) dan NMR (lemak padat atau posisi asam lemak), sebut jenis analisisnya dengan jelas."]
    ],
    mentah: [
      ["Apakah CPO yang sudah disaring masih mentah?", "Ya, selama penyaringannya mekanis, yaitu memisahkan kotoran padat dengan gravitasi, tekanan, atau gaya sentrifugal. Penyaringan dengan adsorben seperti tanah pemucat atau karbon aktif dikecualikan oleh Catatan Penjelasan, karena mengubah warna dan isi minyak."],
      ["Kenapa angka yodium tidak bisa membedakan CPO dan RBDPO?", "Angka yodium mengukur jumlah ikatan rangkap pada asam lemak. Pemurnian tidak menyentuh trigliserida, sehingga angkanya tetap 50 sampai 55. Lampiran Permenperin 32/2024 juga memakai rentang yang sama untuk keduanya; angka yodium hanya memastikan barangnya minyak sawit."],
      ["Bisakah minyak berwarna merah ternyata sudah dimurnikan?", "Bisa. Minyak makan merah dibuat dengan deasidifikasi dan deodorisasi suhu rendah tanpa pemucatan, sehingga karotennya tetap tinggi. Untuk minyak seperti ini, ALB yang rendah (lampiran: kurang dari 0,5%), fosfor yang rendah, dan bau yang hambar menunjukkan bahwa minyak sudah dimurnikan."],
      ["Kalau ALB RBDPO naik selama penyimpanan, apakah minyak itu kembali mentah?", "Tidak. Status mentah atau dimurnikan mengikuti proses yang sudah dilalui, dan pemucatan serta deodorisasi tidak bisa dibatalkan. Angka ALB-nya mungkin tidak lagi memenuhi batas mutu RBDPO, tetapi glisidil ester dan stigmastadiena tetap ada sebagai bukti bahwa minyak pernah dimurnikan."],
      ["Kenapa glisidil ester bisa menjadi bukti minyak pernah dimurnikan?", "Glisidil ester terbentuk dari digliserida pada suhu tinggi, terutama di atas sekitar 230 °C, yaitu suhu deodorizer. Di PKS minyak tidak pernah dipanaskan setinggi itu, sehingga CPO praktis tidak mengandungnya. Bila CPO mengandung glisidil ester dalam jumlah terukur, ada kemungkinan minyak itu pernah dideodorisasi atau tercampur minyak yang sudah dimurnikan."],
      ["Minyak yang hanya di-degum masuk 1511.10 atau 1511.90?", "Untuk keperluan Permenperin 32/2024, PMO tanpa getah (II.07) tercantum di 1511.10.00, dengan syarat warna tetap merah pekat dan break test negatif. Dari sisi teks HS, subpos 1507.10 untuk kedelai menyebut tegas 'dihilangkan getahnya maupun tidak', sedangkan 1511.10 hanya 'minyak mentah'; Catatan Penjelasan Subpos 1511.10 merujuk definisi mentah di 1507.10, yang menilai antara lain apakah warna, bau, dan rasa berubah."],
      ["Kenapa olein mentah tidak masuk 1511.10?", "Subpos 1511.10 hanya untuk minyak utuh. Fraksinasi termasuk proses yang dikecualikan dari arti 'mentah', sehingga olein dan stearin dari CPO masuk subpos 1511.90 dengan pos tarif sendiri untuk fraksi dari minyak tidak dimurnikan (1511.90.41 sampai .49)."]
    ],
    interester: [
      ["Kenapa batas ALB lemak reesterifikasi (0,3) lebih longgar dari lemak interesterifikasi (0,2)?", "Lemak reesterifikasi dibangun dari asam lemak dan gliserol lewat reaksi kesetimbangan yang tidak pernah tuntas, sehingga sisa asam lemaknya secara alami sedikit lebih tinggi. Lemak interesterifikasi dibuat dari minyak yang sudah rendah ALB."],
      ["Apakah lemak interesterifikasi bisa masuk pos 15.18?", "Tidak. Uraian pos 15.18 mengecualikan barang pos 15.16, dan interesterifikasi disebut tegas di 15.16. Pos 15.18 untuk modifikasi kimia lain seperti oksidasi, polimerisasi, atau sulfurisasi."],
      ["Kalau lebih dari satu jenis minyak diinteresterifikasi bersama, kodenya apa?", "Catatan Penjelasan HS 2022 pos 15.16 mengeluarkan lemak yang modifikasinya melibatkan lebih dari satu jenis lemak atau minyak. Yang dapat dimakan masuk 15.17, yang tidak dapat dimakan 15.18. Jadi stearin sawit yang diinteresterifikasi bersama minyak inti sawit masuk 15.17, sedangkan stearin dengan olein dari minyak sawit yang sama tetap 1516.20.54."],
      ["Kenapa 1516.20.54 juga mencakup kacang tanah dan kelapa?", "Begitulah uraian BTKI 2022: lemak interesterifikasi dari kacang tanah, kelapa sawit, atau kelapa digabung dalam satu pos tarif. Itu sebabnya lampiran Permenperin memakai tanda ex: yang diatur hanya produk sawit yang dimaksud."],
      ["Apa itu interesterifikasi?", "Proses yang memindahkan asam lemak antarposisi pada molekul trigliserida, di dalam satu molekul maupun antarmolekul. Asam lemaknya sendiri tidak berubah, tetapi susunan trigliseridanya berubah sehingga sifat lelehnya berubah."],
      ["Kenapa lemak interesterifikasi dipakai menggantikan lemak terhidrogenasi parsial?", "Hidrogenasi parsial menghasilkan lemak trans, yang dibatasi di banyak negara. Interesterifikasi bisa memberi kekerasan dan titik leleh yang dibutuhkan margarin dan shortening tanpa membentuk lemak trans baru."],
      ["Kenapa komposisi asam lemak saja tidak cukup untuk membuktikan interesterifikasi?", "Karena komposisi asam lemak sama sebelum dan sesudah proses. Bukti datang dari perubahan komposisi trigliserida, kurva kandungan lemak padat, dan titik leleh dibanding campuran fisik dari bahan yang sama."],
      ["Apa itu kurva SFC?", "Persentase lemak yang masih padat pada beberapa suhu, misalnya 10, 20, 30, 35, dan 40 °C, diukur dengan NMR pulsa. Kurva ini menunjukkan kekerasan di lemari es, daya oles pada suhu ruang, dan seberapa habis lemak meleleh di mulut."],
      ["Apa itu derajat interesterifikasi?", "Seberapa jauh reaksi sudah berjalan menuju keseimbangan. Reaksi bisa dihentikan sebelum selesai. Derajatnya dinilai dari seberapa besar komposisi trigliserida bergeser dibanding keadaan awal dan keadaan acak penuh."],
      ["Bagaimana bila hasil uji tidak berbeda dari campuran fisik?", "Berarti tidak ada bukti interesterifikasi yang berarti. Barang itu dinilai sebagai campuran biasa: 15.17 bila terdiri dari minyak berbeda jenis, atau pos minyak asalnya bila hanya fraksi dari minyak yang sama."],
      ["Kenapa ALB lemak interesterifikasi biasanya rendah?", "Setelah reaksi, lemak dideodorisasi untuk membuang hasil samping, termasuk asam lemak bebas. Pada cara kimia, bahan baku juga harus ber-ALB rendah supaya katalis tidak rusak."],
      ["Kapan lemak interesterifikasi berpindah ke pos 15.17?", "Saat diolah lebih lanjut menjadi olahan pangan, misalnya dicampur dengan lemak lain yang tidak diinteresterifikasi, ditambah air dan pengemulsi menjadi margarin, atau diformulasi menjadi shortening."]
    ],
    mulai: [
      ["Untuk siapa situs ini dibuat?", "Untuk siapa saja yang perlu memahami produk sawit dari kebun sampai kode HS: mahasiswa, staf ekspor-impor, analis laboratorium, dan pegawai yang menangani klasifikasi barang."],
      ["Dari mana sebaiknya mulai membaca?", "Bila baru mengenal sawit, mulai dari Bagian A. Bila sudah paham prosesnya dan hanya perlu kode, langsung ke Bagian C. Mind map memberi gambaran seluruh isi dalam satu layar."],
      ["Apakah kode HS di situs ini resmi?", "Tidak. Kode di situs ini adalah analisis penyusun untuk belajar. Kode yang mengikat ditetapkan DJBC, dan lampiran Permenperin 32/2024 berlaku untuk keperluan yang diaturnya."],
      ["Apakah ada pintasan papan ketik?", "Ada. Tekan / untuk mencari, < dan > untuk pindah bab, ^ untuk kembali ke atas, dan v untuk ke paling bawah halaman."]
    ],
    mindmap: [
      ["Kenapa mind map punya empat susunan?", "Satu isi dilihat dari empat arah: gambaran besar, produk per klaster, proses ke produk, dan produk per Bab HS. Pilih yang paling cocok dengan pertanyaan Anda."],
      ["Bagaimana membaca peta proses gabungan?", "Bagan ini mengalir dari kiri (TBS) ke kanan (produk paling hilir). Kotak bergaris putus-putus adalah proses; kotak berisi kode adalah produk. Warna garis mengikuti kotak asalnya, dan mengarahkan kursor ke sebuah kotak akan menyorot semua garisnya."],
      ["Kenapa sebagian kotak di peta proses bisa diketuk?", "Kotak produk membuka penjelasan produk; kotak proses membuka kartu prosesnya di Pohon industri."]
    ],
    latihan: [
      ["Bagaimana memakai latihan soal untuk belajar?", "Kerjakan per bab setelah selesai membaca bab itu, lalu ulangi soal yang salah. Penjelasan muncul setelah menjawab, jadi latihan juga berfungsi sebagai ringkasan."],
      ["Apakah kemajuan latihan tersimpan?", "Ya, di perangkat Anda sendiri (penyimpanan lokal peramban). Bila memakai peramban atau perangkat lain, kemajuan mulai dari awal."],
      ["Kenapa ada soal mengurutkan dan menjodohkan?", "Banyak pengetahuan sawit berupa urutan (tahap proses) dan pasangan (produk dengan kodenya). Bentuk soal ini melatih hal yang tidak teruji oleh pilihan ganda."]
    ],
    fokus: [
      ["Apa isi halaman fokus produk?", "Semua tentang satu produk dalam satu layar: asal-usul, proses yang dilalui, parameter mutu, kode HS beserta kajiannya, dan produk lanjutan."],
      ["Bagaimana membagikan halaman satu produk?", "Alamat halaman berubah sesuai produk yang dipilih (misalnya #fokus/cpo). Salin alamat itu untuk membagikan langsung ke produknya."],
      ["Kenapa tingkat keyakinan kode berbeda antarproduk?", "Ada produk yang disebut jelas di uraian pos, ada yang bergantung pada spesifikasi, dan ada yang baru pasti setelah uji laboratorium. Tingkat keyakinan menunjukkan mana yang berlaku."]
    ],
    hitung: [
      ["Kenapa hasil kalkulator berupa kisaran?", "Rendemen tiap tahap berbeda antarpabrik, antarbahan baku, dan antarwaktu. Kisaran menunjukkan rentang yang wajar, dan nilai tengahnya dipakai sebagai angka utama."],
      ["Dari mana angka rendemennya?", "Dari kisaran khas industri dan pustaka teknis yang disebut di bawah kalkulator. Angka ini untuk gambaran, bukan data pabrik tertentu."],
      ["Apa arti hitung maju dan mundur?", "Maju: dari jumlah bahan awal dihitung berapa produk akhir yang keluar. Mundur: dari jumlah produk akhir yang diinginkan dihitung berapa bahan awal yang dibutuhkan."],
      ["Bolehkah angka kalkulator dipakai untuk kontrak?", "Tidak disarankan. Untuk kontrak dan perencanaan produksi, pakai data neraca bahan pabrik yang bersangkutan."]
    ],
    permenperin: [
      ["Apakah Permenperin 32/2024 berlaku?", "Ya. Peraturan ini sah dan mengikat untuk keperluan yang diaturnya. Halaman ini hanya memuat pendapat pribadi penyusun tentang perbedaan kode untuk tujuan belajar."],
      ["Apa isi lampiran Permenperin 32/2024?", "Daftar komoditas turunan kelapa sawit dalam lima kelompok (I sampai V), dengan kode HS dan nilai identifikasi teknis seperti ALB, angka yodium, atau kadar tertentu."],
      ["Apakah lampiran menetapkan metode uji?", "Umumnya tidak. Lampiran menetapkan nilai, dan untuk beberapa produk menyebut acuan seperti SNI atau metode tertentu. Metode uji sebaiknya disepakati dengan instansi atau laboratorium penguji."],
      ["Kode mana yang dipakai untuk keperluan resmi?", "Untuk hal yang diatur Permenperin 32/2024, pakai lampirannya. Untuk kepabeanan, kode ditetapkan DJBC berdasarkan BTKI. Kode analisis situs ini hanya pembanding untuk belajar."],
      ["Kenapa analisis penyusun bisa berbeda dari lampiran?", "Analisis situs ini menelusuri teks pos, Catatan Bab, dan Catatan Penjelasan untuk tiap produk. Lampiran disusun untuk tujuan pengaturannya sendiri. Perbedaan itu dicatat sebagai bahan diskusi, bukan untuk mengganti ketentuan yang berlaku."]
    ],
    sumber: [
      ["Seberapa mutakhir isi situs ini?", "Isi diperbarui sampai Desember 2026. Peraturan, tarif, dan pungutan sering berubah, jadi selalu cek teks resmi terbaru."],
      ["Kenapa banyak rujukan berbahasa Inggris?", "Catatan Penjelasan WCO, metode AOCS dan ISO, dan sebagian besar pustaka teknis oleokimia terbit dalam bahasa Inggris. Istilahnya dijelaskan dalam bahasa Indonesia di glosarium."],
      ["Bagaimana memeriksa ulang sebuah angka?", "Lihat sumber yang disebut di bawah tabel atau kalkulator, lalu cocokkan dengan dokumen aslinya. Untuk kode HS, rujuk BTKI yang berlaku; untuk nilai Permenperin, rujuk lampirannya."]
    ]
  };
  Object.entries(add).forEach(([k, list]) => {
    if (D.faq && D.faq[k]) D.faq[k] = D.faq[k].concat(list);
    else if (D.pabrik && D.pabrik[k]) D.pabrik[k].faq = (D.pabrik[k].faq || []).concat(list);
    else if (D.faq) D.faq[k] = list;
  });
})();
