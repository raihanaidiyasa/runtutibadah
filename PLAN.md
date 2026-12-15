# Rencana Eksekusi: RuntutIbadah

**Status:** menunggu perintah mulai. Opus merencanakan, Sonnet mengeksekusi, pemilik proyek meninjau isi.

## Identitas
- **Nama:** RuntutIbadah. "Runtut" berarti berurutan, sesuai inti situs: panduan langkah demi langkah.
- **Tagline:** "Praktik ibadah, selangkah demi selangkah."
- **Domain utama:** `runtutibadah.id`. Registri .id tidak menemukan pendaftaran saat dicek 15 Desember 2026; pastikan lagi di registrar sebelum membeli.
- **Domain cadangan:** `tuntunibadah.id` (hasil cek sama). Versi .com belum berhasil dicek.
- **Visual:** hijau tua, krem, aksen emas; banyak ruang kosong; tanpa gambar nabi atau wajah detail.

## Keputusan teknis
- Next.js 16 App Router, TypeScript strict, Tailwind CSS 4, `@next/mdx`; semua halaman materi statis. Tanpa database, login, atau CMS.
- Narasi di MDX. Langkah, bacaan, dalil, dan kuis di file data bertipe, divalidasi Zod saat build.
- Progres di `localStorage`. Pencarian memakai indeks statis di sisi klien.
- URL situs dari `NEXT_PUBLIC_SITE_URL`, agar ganti domain tidak mengubah kode.
- Komponen interaktif saja yang menjadi Client Component. Isi lengkap tetap ada di HTML awal, termasuk langkah yang sedang tertutup.

## Struktur kode
- `app/`: beranda, `[materi]/`, `[materi]/[topik]/`, `tentang/`, `rujukan/`, `sitemap.ts`, `robots.ts`.
- `content/<materi>/<topik>/`: `isi.mdx` dan `data.ts`.
- `components/`: `PanduanLangkah`, `BacaanArab`, `Dalil`, `Checklist`, `Kuis`, `KalkulatorZakat`, `JawabanSingkat`, `JsonLd`.
- `lib/`: skema, SEO, rumus zakat (fungsi murni), `nisab.ts` (nilai, sumber, tanggal berlaku).

## Daftar halaman topik
- **thaharah:** najis-dan-cara-menyucikan, istinja, wudhu, tayamum, mandi-wajib, haid-nifas-istihadhah
- **shalat-wajib:** syarat-dan-rukun, tata-cara-dan-bacaan, sujud-sahwi, shalat-berjamaah, shalat-jumat, jamak-dan-qashar, shalat-orang-sakit
- **shalat-sunnah:** rawatib, tahajud, witir, tarawih, dhuha, istikharah, idul-fitri-dan-idul-adha, gerhana, istisqa
- **zakat:** zakat-fitrah, emas-dan-perak, perdagangan, pertanian, peternakan, penghasilan, delapan-asnaf, kalkulator
- **haji:** syarat-rukun-wajib, jenis-haji, miqat-dan-ihram, urutan-manasik, larangan-ihram-dan-dam, umrah
- **pengurusan-jenazah:** menjelang-wafat, memandikan, mengafani, menyalatkan, menguburkan, takziah
- **khutbah:** syarat-dan-rukun, khutbah-jumat, khutbah-id, penyusun-kerangka
- **penyembelihan-hewan:** syarat-dan-rukun, tata-cara, kurban, akikah

## Sumber dan aturan isi
- **Al-Qur'an:** Qur'an Kemenag (teks dan terjemahan).
- **Hadis:** sunnah.com, dengan nama kitab, nomor, dan derajat hadis.
- **Fikih Syafi'i:** NU Online (berbahasa Indonesia, merujuk kitab-kitab Syafi'iyah). Safinatun Najah tidak dicantumkan sebagai rujukan (keputusan pemilik proyek).
- **Haji:** buku manasik resmi. Edisi 2026 terbit dari Kementerian Haji dan Umrah; edisi 2024 tersedia di situs Kemenag DKI.
- **Zakat:** BAZNAS. **Penyembelihan:** Fatwa MUI No. 12 Tahun 2009.
- Buka sumber sebelum mengutip. Jangan menulis ayat, hadis, nomor, atau halaman dari ingatan. Bila sumber tidak dapat dibuka, tulis `PERLU VERIFIKASI` dan catat di `TINJAUAN.md`.
- Teks Arab disalin dari sumber, bukan diketik ulang. Tulis narasi sendiri, jangan menyalin artikel.
- Setiap topik berstatus `draf` atau `ditinjau`. Topik `draf` diberi `noindex` dan tidak masuk sitemap; hanya pemilik proyek yang mengubah status.

## Titik rawan yang wajib dijelaskan
- **Jumlah rukun shalat** berbeda antar kitab Syafi'i karena cara menghitung tuma'ninah; sebutkan kitab yang diikuti.
- **Basmalah saat menyembelih:** sunnah menurut Syafi'i; bandingkan dengan ketentuan Fatwa MUI.
- **Zakat fitrah:** makanan pokok menurut Syafi'i; pembayaran dengan uang dijelaskan sebagai pendapat lain.
- **Zakat penghasilan:** ijtihad kontemporer, bukan bab klasik Syafi'i. Nisab BAZNAS 2026 diberitakan Rp91.681.728 per tahun atau Rp7.640.144 per bulan (SK No. 15 Tahun 2026); cocokkan ke naskah SK dan cek ketetapan 2027.
- **Kalkulator:** harga emas dan beras diisi pengguna; tampilkan rumus, sumber, dan tanggal nisab.

## SEO dan GEO
- Satu niat pencarian per halaman; title, description, canonical, dan gambar Open Graph unik.
- JSON-LD `Article`, `BreadcrumbList`, `Organization`, sesuai isi yang terlihat. Nama peninjau hanya dicantumkan bila benar-benar meninjau.
- Jawaban singkat 40-60 kata di bawah H1, subjudul berbentuk pertanyaan, rujukan di dekat klaim, tanggal pembaruan terlihat.
- `robots.ts` mengizinkan crawler pencarian dan AI. Setiap topik menaut ke induk dan 2-4 topik terkait.
- Setelah rilis: Google Search Console, Bing Webmaster Tools, kirim sitemap. Peringkat tidak bisa dijamin.

## Tahapan untuk Sonnet
1. **Fondasi.** Salin rencana ini ke `PLAN.md`, buat proyek, tema, layout, skema, dan komponen SEO. Selesai bila lint, typecheck, dan build lulus.
2. **Percontohan wudhu.** Satu topik lengkap dengan semua komponen. **Berhenti, tunggu tinjauan.**
3. **Sisa thaharah dan shalat wajib.** Perbarui `TINJAUAN.md`. **Berhenti, tunggu tinjauan.**
4. **Shalat sunnah dan zakat.** Uji unit kalkulator: tepat di bawah, sama dengan, dan di atas nisab. **Berhenti, tunggu tinjauan.**
5. **Haji, jenazah, khutbah, penyembelihan.** **Berhenti, tunggu tinjauan.**
6. **Pemeriksaan akhir.** Uji E2E kuis, panduan, dan kalkulator; layar 360 px; navigasi keyboard; Lighthouse mobile minimal 90 performa dan 95 SEO serta aksesibilitas; validasi JSON-LD.
7. **Rilis.** Deploy, pembelian domain, dan pendaftaran mesin pencari hanya setelah persetujuan pemilik proyek.

## Batasan
- Jangan menambah fitur di luar rencana. Bila rencana bertentangan dengan sumber atau kondisi teknis, berhenti dan tanyakan.
