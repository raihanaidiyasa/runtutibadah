import type { TopikInput } from "@/lib/schema";

export const menyalatkan: TopikInput = {
  materi: "pengurusan-jenazah",
  slug: "menyalatkan",
  judul: "Menyalatkan Jenazah",
  deskripsi:
    "Hukum shalat jenazah fardhu kifayah menurut mazhab Syafi'i: syaratnya, doa setelah takbir ketiga sebagai rukun, dan kapan boleh bertayamum.",
  jawabanSingkat:
    "Shalat jenazah fardhu kifayah. Syaratnya sama dengan shalat fardhu: suci dari hadats dan najis, menutup aurat, menghadap kiblat, dan niat; jenazah juga harus sudah suci. Mendoakan jenazah setelah takbir ketiga adalah rukun yang wajib dibaca setiap orang, termasuk makmum. Tanpa air, bersuci dengan tayamum.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, M. Ryan Romadhon: Bolehkah Shalat Jenazah Tanpa Wudhu? (15 Januari 2026)",
      keterangan: "Syarat shalat jenazah dan perbedaan pendapat soal bersuci; mengutip Imam Nawawi, al-Majmu' juz V hlm. 223.",
      url: "https://islam.nu.or.id/syariah/bolehkah-shalat-jenazah-tanpa-wudhu-ini-jawaban-ulama-fiqih-DdKKy",
    },
    {
      sumber: "NU Online Lampung, Dian Ramadhan: Tidak Hafal Doa Shalat Jenazah, Ini Cara Melaksanakannya (16 Mei 2023)",
      keterangan: "Doa setelah takbir ketiga sebagai rukun; mengutip Busyral Karim dan Bulughul Maram no. 533.",
      url: "https://lampung.nu.or.id/syiar/tidak-hafal-doa-shalat-jenazah-ini-cara-melaksanakannya-reyQW",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. Abu Dawud dan Ibnu Majah, dari Abu Hurairah (dikutip NU Online; Bulughul Maram no. 533, dinilai shahih Ibnu Hibban)",
      arab: "إذَا صَلَّيْتُمْ عَلَى الْمَيِّتِ فَأَخْلِصُوا لَهُ الدُّعَاءَ",
      terjemah: "Ketika kalian menshalatkan mayit, maka khususkanlah doa untuknya.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pastikan jenazah sudah dimandikan",
      uraian: "Jenazah harus suci lebih dahulu agar shalat jenazah sah.",
    },
    {
      judul: "Pastikan syarat shalat terpenuhi",
      uraian: "Suci dari hadats dan najis, menutup aurat, menghadap kiblat, dan niat.",
    },
    {
      judul: "Berdoa untuk jenazah setelah takbir ketiga",
      uraian:
        "Doa yang berkaitan dengan akhirat adalah rukun, bahkan doa minimal seperti 'Allahummarhamhu' (Ya Allah, rahmatilah dia). Makmum tidak cukup hanya mengaminkan doa imam.",
    },
    {
      judul: "Pelankan bacaan, kecuali takbir dan salam imam",
      uraian: "Imam disunnahkan mengeraskan suara hanya pada takbir dan salam.",
    },
  ],
  kuis: [
    {
      tanya: "Apakah shalat jenazah sah tanpa bersuci menurut mazhab Syafi'i?",
      pilihan: ["Sah", "Tidak sah", "Sah jika darurat tanpa tayamum", "Sah bagi makmum"],
      benar: 1,
      pembahasan: "Imam Nawawi: menurut mazhab kami shalat jenazah tidak sah kecuali dengan bersuci.",
    },
    {
      tanya: "Kapan doa untuk jenazah dibaca?",
      pilihan: ["Setelah takbir pertama", "Setelah takbir ketiga", "Sebelum takbir", "Setelah salam"],
      benar: 1,
      pembahasan: "Mendoakan jenazah setelah takbir ketiga adalah rukun.",
    },
    {
      tanya: "Bila tidak ada air untuk wudhu, apa yang dilakukan?",
      pilihan: ["Tidak shalat", "Tayamum", "Mandi", "Shalat tanpa bersuci"],
      benar: 1,
      pembahasan: "Tayamum menggantikan wudhu menurut Imam Nawawi.",
    },
  ],
  terkait: [{ materi: "pengurusan-jenazah", slug: "memandikan" }],
};
