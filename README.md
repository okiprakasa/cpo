# Peta Produk Sawit: dari buah, CPO, sampai produk turunan dan kode HS

Situs edukasi interaktif (bahasa Indonesia, untuk orang awam) tentang kelapa sawit dari kebun sampai ratusan produk turunannya, beserta proses, produk samping, dan analisis kode HS (BTKI 2022).

## Cara membaca situs ini

- **Satu bab per layar.** Menu kiri adalah alur belajar berurutan; bab yang sudah dibuka diberi ✓. Di ponsel, menu ada di tombol ☰.
- **Istilah bisa disentuh.** Semua istilah glosarium, nama produk, nama proses, dan kode HS di dalam teks otomatis bergaris titik-titik. Arahkan kursor (atau ketuk) untuk melihat artinya; istilah di dalam penjelasan itu bisa dibuka lagi (bertingkat; label L1, L2, … menunjukkan tingkatnya). Tiap kartu punya tombol salin, tombol sematkan (kartu tetap terbuka dan bisa digeser; hanya di layar komputer), dan tautan ke entri glosariumnya (`#istilah-…`). Di ponsel kartunya muncul dari bawah.
- **Pencarian** (tombol `/`) mencari bab, produk, istilah, proses, dan kode HS sekaligus.
- **Mind map** menyajikan seluruh topik dalam empat susunan: gambaran besar, produk per klaster, proses → produk, dan produk per Bab HS.

## Isi

| Bagian | Bab |
|---|---|
| Overview | Starter guide · Mind map |
| A · Bahan & pabrik | 1 Mengenal buah & CPO (termasuk mutu CPO Indonesia) · 2 Peta pabrik sawit (siapa memasok siapa, 12 jenis pabrik) · 3 Di pabrik kelapa sawit (8 stasiun, neraca 100 kg TBS, OER vs efisiensi, POME) · 4 Di pabrik minyak inti (KCP) · 5 Di refinery · 6 Di pabrik biodiesel · 7 Di pabrik oleokimia (tiap pabrik: stasiun, bahan masuk/keluar, neraca massa, mutu, produk & kode HS, tanya-jawab) |
| B · Pengolahan & produk | Kimia minyak & lemak (asam lemak, trigliserida, ester, ikatan kimia & polar/nonpolar, struktur Lewis, katalog 18 reaksi dengan rumus dan rumus struktur, 28 molekul 3D yang bisa dibandingkan berdampingan) · Pohon industri & proses (9 klaster, ±170 produk, 33 proses; tiap klaster bisa dibuka langsung dari menu) |
| C · Kode HS | Dasar kode HS & KUMHS · Kamus HS · Tabel produk → HS |
| D · Pendalaman | Biodiesel/FAME (reaksi tiga tahap bolak-balik, profil asam lemak, bagan, animasi, mandatori B40 ke B50) · Fatty matter (kenapa 3824.99.99, 3826.00.90 atau 3823.19.90, dan kapan wajib uji lab) · Minyak residu PKS (POME oil, HAPOR, EFB oil, uji kewajaran volume) · Olein & RBDPO (ekspor terbesar) · Lemak interesterifikasi (yang berubah dan tidak, cara kimia dan enzimatik, parameter spesifikasi dan metode, cara membuktikan, nilai lampiran Permenperin, cabang kode HS) |
| E · Latihan | Bank lebih dari 1.000 soal (pilihan ganda, benar/salah, menjodohkan, mengurutkan, hitungan) per produk, per kode HS, per bab, per klaster; soal yang belum pernah dijawab dan yang terakhir salah didahulukan |
| Tools | Fokus produk · Kalkulator (rantai produk maju dan mundur dengan kisaran rendemen, neraca biodiesel, campuran B-xx) · Uji laboratorium · Glosarium |
| Appendix | Sumber & batasan · Catatan penyusun: Permenperin 32/2024 · Ketentuan & penafian |

Nomor bab dihitung otomatis dari urutan `<section class="page">` di `index.html` untuk bagian berhuruf (A, B, C, D, …). Memindah, menambah, atau menghapus satu bab akan menggeser nomor sesudahnya dengan sendirinya, baik di menu maupun di label atas judul (`<p class="eyebrow" data-auto-eb>`).

Kode HS di situs ini adalah **analisis penyusun untuk belajar**, ditelusuri dari BTKI 2022 dan KUMHS. Kode di lampiran Permenperin 32/2024 ditampilkan berdampingan sebagai perbandingan; pendapat penyusun tentang perbedaannya ada di Lampiran. Permenperin 32/2024 tetap peraturan yang sah dan mengikat sesuai ruang lingkupnya.

Situs ini 100% statis (HTML + CSS + JavaScript murni), tanpa build step dan tanpa dependensi eksternal.

## Struktur

```
index.html                 ← kerangka: semua bab (satu tampil pada satu waktu)
assets/css/style.css       ← gaya komponen (bagan, tabel, kartu, dialog)
assets/css/shell.css       ← tampilan baru: tata letak, menu, kartu istilah, peta pikiran
assets/js/data.js          ← produk inti, tahap FAME, sumber
assets/js/data-hs.js       ← kamus HS, data bagan & pohon keputusan
assets/js/data-turunan.js  ← produk turunan & klaster
assets/js/data-proses.js   ← proses & susunan bagan per klaster
assets/js/data-tambahan.js ← produk/proses tambahan, resep bahan
assets/js/data-dtree.js   ← pohon keputusan HS: pertanyaan tambahan, catatan & pengecualian per pertanyaan, daftar hal yang disederhanakan
assets/js/data-detail.js   ← alasan & parameter proses, spesifikasi mutu, ringkasan EN
assets/js/data-glosarium.js← glosarium
assets/js/data-pks.js      ← bab PKS & minyak residu, produk & istilah tambahan, sumber tambahan
assets/js/data-dasar.js    ← ±90 istilah dasar kimia untuk pemula + variasi kata istilah lama
assets/js/data-istilah.js  ← ±130 istilah tambahan untuk orang awam (minyak vs minyak bumi, distilasi, ikatan kimia, istilah pabrik, dll.)
assets/js/data-istilah-audit.js ← istilah hasil audit: singkatan (WCO, BBM, GRK, RED, dll.), kode C16/C18:1, dan variasi kata istilah lama
assets/js/data-pabrik.js   ← bab pabrik: KCP, refinery, biodiesel, oleokimia (stasiun, neraca, mutu, kode HS, tanya-jawab) & peta pabrik
assets/js/data-faq.js      ← tanya-jawab (kenapa, apa, bagaimana, kapan, di mana) untuk bab di Bagian A sampai D (ikut masuk pencarian utama)
assets/js/data-faq2.js     ← tanya-jawab tambahan untuk semua bab, termasuk halaman yang sebelumnya belum punya tanya-jawab
assets/js/data-permno.js   ← nomor komoditas lampiran Permenperin 32/2024 (I.01 sampai V.36) per produk, untuk kolom tabel
assets/js/data-permlim.js  ← batas nilai identifikasi teknis lampiran Permenperin 32/2024 per nomor komoditas, untuk kolom terakhir tabel uji lab
assets/js/data-paramwhy.js ← penjelasan "kenapa diukur?" untuk tiap parameter mutu dan parameter proses
assets/js/data-ujilab.js   ← uji laboratorium: jenis uji, metode standar (AOCS, ISO, SNI, ASTM, EN, JIS, MPOB, AOAC, dll.), instrumen, produk
assets/js/app.js           ← dialog produk, animasi molekul, kalkulator, tabel
assets/js/app-hs.js        ← ilustrasi, bagan, anatomi kode, pohon keputusan, Kamus HS
assets/js/app-turunan.js   ← pohon industri per klaster & kartu proses
assets/js/app-fokus.js     ← Fokus Produk & glosarium
assets/js/app-ujilab.js    ← halaman Uji laboratorium (per produk, per uji, metode standar, instrumen)
assets/js/app-shell.js     ← navigasi bab, menu, pencarian, isi bab baru
assets/js/istilah.js       ← kartu istilah melayang bertingkat
assets/js/mindmap.js       ← peta pikiran
assets/js/data-hsalasan.js ← kajian HS: penelusuran Bab → pos → subpos → pos tarif, alasan per pos, kenapa bukan pos lain, cabang kondisi
assets/js/molekul3d.js     ← penampil molekul 3D (28 molekul, bisa dibandingkan berdampingan), tanpa pustaka luar
assets/js/polarumus.js     ← kalkulator pola rumus: dari kode Cn:d ke rumus, massa molar, angka penyabunan dan yodium
assets/js/dokumen.js       ← tampilan dokumentasi: jejak lokasi, daftar isi "Di halaman ini", tautan per judul, menu berkelompok berwarna
assets/js/ilustrasi.js     ← ilustrasi kimia, ikatan, struktur Lewis, alur pabrik, kode HS, KUMHS, neraca & campuran; katalog reaksi bergambar
assets/js/kuis.js          ← soal "Cek pemahaman" per bab, dikumpulkan di bab Latihan soal
assets/js/kalkulator.js    ← kalkulator rantai produk: dari bahan ke produk dan sebaliknya, dengan kisaran rendemen
assets/js/latihan.js       ← bagian Latihan: bank soal yang disusun otomatis dari data, penyaring, dan riwayat jawaban (localStorage)
.nojekyll                  ← agar GitHub Pages menyajikan file apa adanya
```

Tautan langsung: `#pks`, `#pabrikbio`, `#pabrikoleo`, `#residu`, `#klaster/oleo`, `#fokus/pfad`, dll.

## Cara upload & menayangkan di GitHub Pages

1. Buat repository baru di GitHub (mis. `sawit-biodiesel-hs`), boleh publik.
2. Upload seluruh isi folder ini (termasuk folder `assets` dan file `.nojekyll`) lewat **Add file → Upload files**, atau dengan git:
   ```bash
   git init
   git add .
   git commit -m "Situs edukasi sawit & kode HS"
   git branch -M main
   git remote add origin https://github.com/USERNAME/sawit-biodiesel-hs.git
   git push -u origin main
   ```
3. Buka **Settings → Pages**, pada *Build and deployment* pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Setelah 1–2 menit situs tayang di `https://USERNAME.github.io/sawit-biodiesel-hs/`.

Untuk melihat secara lokal cukup buka `index.html` di browser (atau jalankan `python3 -m http.server` lalu buka `http://localhost:8000`).

## Cara memperbarui kode HS

Kode produk FAME ada di `assets/js/data.js`; produk turunan lain di `assets/js/data-turunan.js` (format ringkas, diubah otomatis ke objek `items` yang sama). Setiap produk punya:

| Field  | Isi |
|--------|-----|
| `hs`   | Kode hasil analisis penyusun |
| `hsNote` | Penjelasan singkat kode |
| `basis` | Dasar klasifikasi (KUMHS / Catatan Bab / Catatan Penjelasan) |
| `conf` | `tinggi`, `sedang`, atau `uji` (bergantung uji lab) |
| `perm` | Kode di Permenperin 32/2024 (pembanding); sesuaikan dengan teks resmi yang berlaku |
| `cmp`  | `sama`, `sebagian`, `beda`, atau `na` |

Tabel, kartu, dialog detail, dan daftar perbedaan otomatis mengikuti data ini.

Untuk menambah **proses** atau mengubah **bagan klaster**, sunting `assets/js/data-proses.js`: objek `processes` (penjelasan proses) dan `flows` (daftar panah `[asal, tujuan]` per klaster; `"@id"` = kotak proses). Posisi kotak dihitung otomatis.

Penjelasan mendalam proses ada di `assets/js/data-detail.js` → `procDetail[idProses]` dengan `goal`, `steps` (`[langkah, alasan]`), `why` (`[pertanyaan, jawaban]`), `params` (`[parameter, masuk, keluar, alasan]`) dan `watch`. Spesifikasi mutu produk di `specs[idProduk]` (`[parameter, nilai, sumber]`); ringkasan EN di `en["15.22"]` dan `enItem[idProduk]`. Istilah glosarium di `assets/js/data-glosarium.js` (`t` istilah, `a` alias, `c` kategori, `d` definisi, `x` angka/contoh, `r` id produk/proses terkait). Untuk bagan Fokus Produk, bila satu proses punya beberapa bahan masuk, `recipe[idProduk]` di `data-tambahan.js` menentukan bahan mana yang benar-benar dipakai produk itu.

Uraian kode untuk **Kamus HS** ada di `assets/js/data-hs.js`, objek `hsDict`. Kuncinya adalah kode (`"38"`, `"38.26"`, `"3826.00"`, `"3826.00.21"`), isinya `desc` (uraian), `note` (catatan), `ex` (contoh), `p` (id produk yang langsung masuk) dan `c` (id produk yang masuk bersyarat, mis. bergantung uji lab). Istilah baru cukup ditambahkan ke `glos` (misalnya di `data-dasar.js`); kartu istilahnya otomatis muncul di seluruh situs. Field opsional `v` berisi variasi kata (mis. "terhidrolisis") yang ikut dikenali di teks tanpa ditampilkan sebagai nama lain. Setelah mengubah file JS/CSS, naikkan angka `?v=` di `index.html` agar browser tidak memakai versi lama dari cache.

## Hak cipta & penafian

© 2026 Penyusun. **Hak cipta dilindungi; repositori ini tidak berlisensi terbuka** (lihat [LICENSE](LICENSE)). Isi boleh dibaca dan dikutip sebagian kecil untuk pendidikan dengan menyebut sumber, tetapi tidak boleh disalin, diubah, diterbitkan ulang, atau dipakai secara komersial tanpa izin tertulis.

Materi ini edukasi umum, bukan nasihat atau penetapan resmi, dan disajikan apa adanya tanpa jaminan. Penggunaan isinya menjadi tanggung jawab masing-masing pengguna. Ketentuan lengkap ada di halaman **Ketentuan & penafian** (`#ketentuan`).

## Batasan

Materi edukasi, **bukan** penetapan klasifikasi resmi. Uraian 8 digit di Kamus HS dan ringkasan Catatan Penjelasan (EN) adalah parafrase untuk awam. Angka parameter proses & spesifikasi adalah nilai khas/kira-kira dari literatur dan standar (SNI, PORAM, dll.), berbeda antar pabrik. Pos tarif 8 digit 1516.20.xx (hydrofat, lemak IE) disusun dari pola BTKI dan ditandai "cek BTKI"; klasifikasi HVO/SAF masih diperdebatkan secara internasional (praktik umum 2710.19). Kode 8 digit wajib dicocokkan dengan BTKI 2022 resmi (PMK 26/2022) atau portal INSW. Penetapan klasifikasi merupakan kewenangan DJBC; untuk kepastian, ajukan permohonan penetapan klasifikasi sebelum ekspor/impor dengan melampirkan hasil uji laboratorium.

## Sumber utama

- WCO, Nomenklatur HS 2022 & Catatan Penjelasan (Explanatory Notes) HS 2022, diringkas/diparafrasekan; cek teks resmi.
- Lampiran Permenperin No. 32 Tahun 2024 tentang Klasifikasi Komoditas Turunan Kelapa Sawit (hanya pembanding).
- Sutartib & Purwana (2025), *Potensi Penerimaan Ekspor dan Klasifikasi Produk Sampingan/Limbah Pabrik Minyak Sawit berupa POME Oil dan Produk Sejenis*, Jurnal Perspektif Bea dan Cukai 9(1).
- Uraian AHTN pada portal dagang nasional ASEAN (Myanmar Trade Portal, Philippine NTR).
- PMK No. 38 Tahun 2024 (Bea Keluar): daftar pos tarif 8 digit kelapa sawit & turunannya.
- Lai, Tan & Akoh (eds.), *Palm Oil: Production, Processing, Characterization, and Uses*, AOCS Press 2012: kondisi proses & produk.
- Corley & Tinker, *The Oil Palm* (Wiley-Blackwell).
- Hasibuan, H.A. (2012), *Kajian Mutu dan Karakteristik Minyak Sawit Indonesia serta Produk Fraksinasinya*, Jurnal Standardisasi 14(1): 13–21.
- Ahmad, Ismail & Bhatia (2003), *Water recycling from palm oil mill effluent (POME) using membrane technology*, Desalination 157: 87–95.
- Hong Wai Onn, *A Chemical Engineer in the Palm Oil Milling Industry* (proses PKS, neraca massa & OER, pemanfaatan limbah).
- U.S. CBP Ruling H258443: klasifikasi renewable diesel (HVO).
