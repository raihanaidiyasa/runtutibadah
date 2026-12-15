# Daftar Tinjauan Isi

Semua topik berstatus `draf` (tidak diindeks, tidak masuk sitemap). Untuk meluncurkan sebuah topik, ubah `status` menjadi `ditinjau` di `content/<materi>/<topik>/data.ts` setelah Anda meninjaunya.

Keputusan pemilik proyek: Safinatun Najah tidak dicantumkan sebagai rujukan.

## Berlaku untuk semua topik (tahap 2-3)

- Sumber utama adalah artikel NU Online (dan situs NU wilayah) yang mengutip kitab-kitab Syafi'iyah. Kitabnya sendiri belum dibuka.
- Semua dalil bertanda `perlu-verifikasi`: Arab dan terjemah disalin dari artikel NU Online (Arab disalin persis lewat skrip), tetapi nomor hadis dan perawi belum dicocokkan ke sunnah.com (tidak dapat dijangkau dari mesin ini).
- Ayat Al-Qur'an dari dataset `quran-json` (terjemah Kemenag melalui quranenc.com) belum dicocokkan ke situs Qur'an Kemenag. Ayat yang dikutip artikel NU disalin dari artikel itu.
- Terjemah Indonesia lafal niat, doa, dan dzikir yang tidak disertakan sumber adalah terjemahan sendiri dari teks Arab. Mohon diperiksa.
- Transliterasi Latin bacaan shalat disesuaikan dari teks sumber (NU Online Jabar dan NU Online); belum diperiksa oleh ahli tajwid.

## Topik yang paling perlu perhatian peninjau

- **shalat-wajib/tata-cara-dan-bacaan:** Arab doa iftitah, bacaan duduk di antara dua sujud, dan shalawat tasyahud akhir sengaja tidak ditampilkan karena teks sumber memuat salah ketik. Perlu ditambahkan dari sumber yang bersih. Tasyahud awal dan qunut disalin persis dari sumber. Bacaan salam belum ditampilkan.
- **shalat-wajib/syarat-dan-rukun:** NU Online menghitung 15 rukun (thuma'ninah dihitung terpisah); sebagian penghitungan lain 13. Daftar langkah di halaman ini memadatkan 15 itu menjadi 11 langkah. Mohon dipastikan cara menghitung yang Anda pegang.
- **shalat-wajib/shalat-jumat:** Jumlah jamaah 40 mengikuti pendapat kuat Syafi'i; pendapat 12 dan 4 hanya disebut sebagai bahan taklid. Isu Jumat di kantor, sekolah, atau hotel tanpa penduduk setempat sengaja belum dimasukkan karena belum dibaca dari artikel sumbernya.
- **shalat-wajib/jamak-dan-qashar:** Ukuran dua marhalah berbeda antarsumber (80,64 km; 88,704 km; dan lain-lain). Halaman memaparkan semuanya tanpa memilih satu.
- **shalat-wajib/shalat-berjamaah:** Belum membahas makmum masbuk, mufaraqah, dan kasus imam wajib berniat.
- **shalat-wajib/shalat-orang-sakit:** Hukum orang yang tidak sadarkan diri (qadha) sengaja belum dimasukkan karena belum dibaca dari artikel sumbernya.
- **thaharah/haid-nifas-istihadhah:** Aturan darah melebihi 15 hari memiliki perincian (mubtadi'ah, mu'tadah, mumayyizah) yang belum dibahas; halaman hanya memberi aturan dasar dan menyarankan bertanya. Pernyataan "mandi wajib setelah darah berhenti" di topik mandi-wajib hanya disebut umum.
- **thaharah/wudhu:** persentuhan kulit suami istri membatalkan wudhu (mengikuti NU Online); mohon dipastikan sesuai pegangan Anda.
- **thaharah/najis-dan-cara-menyucikan:** perbedaan pendapat soal pengganti debu pada najis anjing hanya disinggung.

## Tahap 4: shalat sunnah dan zakat (17 topik baru, semua `draf`)

Keputusan pemilik: topik `thaharah/macam-air` dihapus karena sumbernya sulit diverifikasi.

Berlaku untuk semua topik tahap 4: sumber utama artikel NU Online; kitab belum dibuka; dalil `perlu-verifikasi`; terjemah doa dan niat yang tidak ada di sumber adalah terjemahan sendiri.

### Shalat sunnah

- **Teks Arab sengaja tidak ditampilkan** (tidak cocok dengan teks sumber): niat dhuha, niat Idul Adha, hadis wasiat Abu Hurairah (dhuha), hadis gerhana. Perlu ditambah dari sumber bersih.
- **Doa dhuha dan doa istikharah** belum disalin; hanya dijelaskan ada pada artikel sumber.
- **Niat Idul Fitri** belum disalin dari sumber.
- **rawatib:** jumlah total rawatib berbeda antar sumber NU (17, 18, 20 rakaat); halaman hanya memuat 10 rakaat muakkad dan dua daftar ghairu muakkad yang dikutip.
- **tahajud dan dhuha:** batas maksimal rakaat berbeda antar sumber NU (tahajud: tidak ada batas vs 12; dhuha: 8 vs 12). Hanya yang dibaca langsung dimuat.
- **gerhana:** hanya gerhana matahari yang dibaca; gerhana bulan hanya disinggung.
- **istisqa:** anjuran puasa tiga hari dan pilihan surat tidak dimuat karena beda antar sumber.
- **tarawih:** status hadis 20 rakaat (dha'if menurut sebagian artikel NU, diperkuat ijma sahabat) belum dimuat.

### Zakat

- **Nishab emas dan perak:** tabel NU Online memberi 77,50 g dan 543,35 g (Syafi'i, Maliki, Hanbali) dan 85 g dan 595 g (Wahbah Zuhaili). Kalkulator memakai 77,5 g (default) dan 85 g (opsi). Mohon tetapkan mana yang menjadi pegangan situs.
- **Zakat fitrah:** satu sha' = 2,5 kg (artikel yang dibaca) vs sekitar 2,7 kg (LBM PBNU menurut hasil pencarian). Fitrah dengan uang belum dibahas.
- **Perdagangan:** nishab disamakan emas (85 g mayoritas kontemporer menurut artikel); pengurangan utang dan penambahan piutang belum dimuat.
- **Pertanian:** konversi kg beda antar sumber (gabah 1.631,516 kg vs sumber lain); pengairan campuran dan tanaman perkebunan belum dimuat.
- **Peternakan:** hanya tabel nishab; syarat haul dan sa'imah belum dibaca dari sumber.
- **Penghasilan (profesi):** hanya gambaran dan peringatan; sumber NU saling berbeda soal nishab, haul, kotor atau bersih, dan satu artikel menisbatkan ke Imam Syafi'i bahwa gaji tidak wajib dizakati. Perlu keputusan Anda.
- **Delapan asnaf:** ringkasan makna tiap golongan dari beberapa artikel hasil pencarian yang belum dibaca penuh.
- **Kalkulator:** `lib/zakat.ts` diuji unit (`npm test`, 9 tes: tepat di bawah, tepat di, dan di atas nishab; belum haul; standar 85 g; fitrah). Komponen belum diuji di browser.

## Keputusan pemilik setelah tahap 4 (sudah diterapkan)

- Nishab emas memakai 77,5 g (kalkulator tidak lagi menyediakan opsi 85 g). Angka 85 g hanya disebut sebagai pendapat lain.
- Zakat penghasilan mengikuti Imam Syafi'i dan empat mazhab: tidak wajib kecuali mencapai nishab dan haul; pendapat al-Ghazali dan al-Qaradhawi (tanpa haul, 85 g) dicantumkan sebagai pendapat lain.
- Teks Arab yang tidak cocok dengan sumber tidak dimasukkan.
- Perselisihan pendapat lain dicantumkan sebagai "beberapa pendapat" pada halaman (rawatib, tahajud, dhuha, zakat fitrah, pertanian, dan lainnya). Catatan: angka konversi pertanian (sekitar 653 kg gabah, sekitar 1.650 kg untuk sepuluh wasaq) berasal dari ringkasan pencarian, belum dari artikelnya.

## Tahap 5: haji, jenazah, khutbah, penyembelihan (6 topik baru, semua `draf`)

Topik pada daftar materi yang belum ditulis tetap berstatus "segera hadir": haji (jenis-haji, miqat-dan-ihram, urutan-manasik, larangan-ihram-dan-dam, umrah), pengurusan jenazah (menjelang-wafat, mengafani [kafan perempuan sudah ada di topik memandikan], menguburkan, takziah), khutbah (khutbah-jumat, khutbah-id, penyusun-kerangka), penyembelihan (syarat-dan-rukun, akikah).

- **haji/syarat-rukun-wajib:** halaman memakai 6 rukun (keputusan pemilik, mengikuti MUI; dokumen MUI belum dicantumkan sebagai rujukan). Syarat wajib haji belum dibaca. Rukun keenam (tertib) menurut Sayyid Utsman hanya dari ringkasan pencarian.
- **pengurusan-jenazah/memandikan:** hanya hukum, siapa yang memandikan jenazah perempuan, dan kafan perempuan. Siraman, jumlah, dan kasus khusus belum dibaca.
- **pengurusan-jenazah/menyalatkan:** niat, jumlah takbir, dan bacaan tiap takbir belum disalin dari sumber. Pendapat asy-Sya'bi dan ath-Thabari dicatat sebagai perbedaan pendapat.
- **khutbah/syarat-dan-rukun:** enam dari dua belas syarat khutbah dimuat. Rukun keempat dan kelima (ayat dan doa): khut3 menyebut "salah satu dari dua khutbah"; ringkasan pencarian menyebut doa di khutbah terakhir. Mohon dicek.
- **penyembelihan-hewan/kurban:** perbedaan umur domba antar sumber dicantumkan. Pembagian daging belum dibahas.
- **penyembelihan-hewan/tata-cara:** doa kurban belum disalin dari sumber; syarat penyembelih dan rukun sembelihan belum dibaca penuh.

## Tahap 6: pemeriksaan akhir (hasil)

- `npm run typecheck`, `npm run lint`, `npm test` (8 tes unit kalkulator), `npm run build` (53 halaman): lulus.
- `npm run e2e` (Playwright dengan Microsoft Edge, layar 360 px, 18 tes): lulus. Mencakup tanpa gulir horizontal pada 10 halaman, JSON-LD (Organization, BreadcrumbList, Article), noindex dan canonical, fokus keyboard pada skip link, centang panduan yang tersimpan, skor kuis, kalkulator (di bawah, tepat di, di atas nishab, dan belum haul), dan sitemap.
- Lighthouse mobile (Edge, build produksi lokal): Beranda dan Kalkulator: performa 93, aksesibilitas 100, best practices 100. SEO: Beranda 100; topik draf 66 karena sengaja `noindex` (satu-satunya audit gagal adalah "is-crawlable"). Skor SEO topik akan 100 setelah status `ditinjau`.
- Belum dilakukan: validator JSON-LD resmi (Rich Results Test, butuh akses web), pengujian di browser lain (hanya Edge), pembacaan layar, dan Lighthouse pada situs yang sudah di-deploy.
- Yang diperbaiki pada tahap ini: favicon (`app/icon.svg`) dan urutan heading kalkulator.
