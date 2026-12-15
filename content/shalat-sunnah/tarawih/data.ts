import type { TopikInput } from "@/lib/schema";

export const tarawih: TopikInput = {
  materi: "shalat-sunnah",
  slug: "tarawih",
  judul: "Shalat Tarawih",
  deskripsi:
    "Tata cara shalat tarawih menurut mazhab Syafi'i: 20 rakaat, salam setiap dua rakaat, lafal niat untuk imam, makmum, dan sendiri.",
  jawabanSingkat:
    "Shalat tarawih sunnah, dikerjakan malam Ramadhan setelah Isya dan sebelum witir, 20 rakaat dengan salam setiap dua rakaat. Empat rakaat satu salam tidak sah. Niat harus menyebut tarawih; niat shalat mutlak tidak cukup.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online: Tata Cara Shalat Tarawih Sendiri",
      keterangan: "20 rakaat, salam tiap dua rakaat, niat wajib menyebut tarawih; mengutip Nihayatuz Zain hlm. 112.",
      url: "https://islam.nu.or.id/ramadhan/tata-cara-shalat-tarawih-sendiri-3sAZ5",
    },
    {
      sumber: "NU Online, Sunnatullah: Tata Cara Shalat Tarawih: Hukum, Keutamaan, dan Teknisnya",
      keterangan: "Hukum sunnah, waktu antara Isya dan witir, niat imam dan makmum; mengutip Syarh Muslim dan Fathul Bari.",
      url: "https://www.nu.or.id/syariah/tata-cara-shalat-tarawih-hukum-keutamaan-dan-teknisnya-GjR3v",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "Muttafaq 'alaih (dikutip NU Online; nomor hadis belum dicocokkan)",
      arab: "مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
      terjemah:
        "Barang siapa melakukan shalat (tarawih) pada Ramadhan dengan iman dan ikhlas karena Allah, diampuni dosa-dosanya yang telah lalu.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Tunggu setelah shalat Isya, sebelum witir",
      uraian: "Tarawih dikerjakan pada malam Ramadhan setelah Isya dan sebelum witir.",
    },
    {
      judul: "Niatkan tarawih dua rakaat",
      uraian:
        "Niat dalam hati bersamaan takbiratul ihram. Niat harus menyebut tarawih (atau shalat malam Ramadhan); niat shalat mutlak tidak sah. Imam dan makmum menyesuaikan lafal.",
      bacaan: {
        judul: "Niat tarawih sendiri",
        arab: "اُصَلِّى سُنَّةَ التَّرَاوِيْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلهِ تَعَالَى",
        latin: "Ushalli sunnatat Tarāwīhi rak‘atayni mustaqbilal qiblati adā’an lillāhi ta‘ālā.",
        arti: "Aku menyengaja sembahyang sunnah Tarawih dua rakaat dengan menghadap kiblat, tunai karena Allah SWT.",
      },
    },
    {
      judul: "Kerjakan dua rakaat lalu salam",
      uraian:
        "Setelah Al-Fatihah, baca surat pendek atau panjang sesuai kemampuan. Salam setiap dua rakaat; empat rakaat satu salam tidak sah.",
    },
    {
      judul: "Ulangi sampai 20 rakaat",
      uraian: "Sepuluh kali salam untuk 20 rakaat. Dianjurkan beristighfar dan membaca doa kamilin setelah selesai.",
    },
  ],
  kuis: [
    {
      tanya: "Berapa rakaat tarawih menurut kutipan Nihayatuz Zain di NU Online?",
      pilihan: ["8", "11", "20", "36"],
      benar: 2,
      pembahasan: "Tarawih berjumlah 20 rakaat yang disepakati kesunnahannya.",
    },
    {
      tanya: "Berapa rakaat tarawih per salam?",
      pilihan: ["Dua", "Empat", "Delapan", "Sepuluh"],
      benar: 0,
      pembahasan: "Salam setiap dua rakaat. Empat rakaat satu salam tidak sah.",
    },
    {
      tanya: "Apakah niat shalat mutlak (tanpa menyebut tarawih) sah?",
      pilihan: ["Sah", "Tidak sah", "Sah bila berjamaah", "Sah bila sendiri"],
      benar: 1,
      pembahasan: "Harus meniatkan tarawih, shalat malam Ramadhan, atau sunnah tarawih.",
    },
  ],
  terkait: [
    { materi: "shalat-sunnah", slug: "witir" },
    { materi: "shalat-wajib", slug: "shalat-berjamaah" },
  ],
};
