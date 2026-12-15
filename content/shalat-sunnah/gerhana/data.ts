import type { TopikInput } from "@/lib/schema";

export const gerhana: TopikInput = {
  materi: "shalat-sunnah",
  slug: "gerhana",
  judul: "Shalat Gerhana",
  deskripsi:
    "Shalat gerhana matahari menurut mazhab Syafi'i: hukum sunnah muakkad, waktu, niat, tiga cara pelaksanaan, dan khutbah setelah shalat berjamaah.",
  jawabanSingkat:
    "Shalat gerhana sunnah muakkad bagi laki-laki dan perempuan, mukim maupun musafir. Dua rakaat, tanpa azan dan iqamah, hanya seruan ash-shalatu jami'ah. Cara paling utama: tiap rakaat dua kali berdiri dan dua kali rukuk dengan bacaan panjang. Setelah shalat berjamaah ada khutbah.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Sunnatullah: Tata Cara Lengkap Shalat Gerhana Matahari",
      keterangan: "Dalil, hukum, waktu (Taqriratus Sadidah hlm. 347), tiga cara menurut Syarah Yaqutun Nafis, dan niat.",
      url: "https://islam.nu.or.id/shalat/tata-cara-lengkap-shalat-gerhana-matahari-fJ6Xh",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. al-Bukhari (dikutip NU Online; nomor hadis belum dicocokkan)",
      terjemah:
        "Matahari dan bulan merupakan dua tanda kekuasaan Allah. Gerhana bukan karena matinya seseorang dan bukan pula karena hidupnya. Maka ketika kalian melihatnya, berdoalah dan shalatlah sampai gerhana itu hilang.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pastikan masih dalam waktunya",
      uraian:
        "Mulai dari awal gerhana sampai matahari terang kembali atau terbenam. Jika gerhana sudah hilang atau matahari sudah terbenam, waktunya habis.",
    },
    {
      judul: "Serukan ash-shalatu jami'ah",
      uraian: "Tidak ada azan dan iqamah. Yang disunnahkan hanya seruan ash-shalâtu jâmi‘ah.",
    },
    {
      judul: "Niat dua rakaat",
      uraian: "Niat dalam hati bersamaan takbiratul ihram.",
      bacaan: {
        judul: "Niat gerhana matahari",
        arab: "أُصَلِّيْ سُنَّةً لِكُسُوْفِ الشَّمْسِ رَكْعَتَيْنِ لِلّٰهِ تَعَالَى",
        latin: "Ushallî sunnatan likusûfisy syamsi rak’ataini lillâhi ta’âlâ.",
        arti: "Saya niat shalat sunnah gerhana matahari dua rakaat karena Allah ta'ala.",
      },
    },
    {
      judul: "Pilih salah satu dari tiga cara",
      uraian:
        "Cara paling ringan: dua rakaat seperti tahiyatul masjid dengan bacaan diperpendek. Cara kedua: dua kali berdiri dan dua kali rukuk per rakaat tanpa memanjangkan bacaan. Cara paling utama: dua kali berdiri dan dua kali rukuk per rakaat dengan bacaan panjang.",
    },
    {
      judul: "Akhiri dengan tasyahud, shalawat, dan salam",
      uraian: "Disambung khutbah bagi yang berjamaah. Shalat sendirian tidak perlu khutbah.",
    },
  ],
  kuis: [
    {
      tanya: "Apakah shalat gerhana didahului azan?",
      pilihan: ["Ya", "Tidak, hanya ash-shalatu jami'ah", "Hanya iqamah", "Hanya bagi musafir"],
      benar: 1,
      pembahasan: "Tanpa azan dan iqamah; disunnahkan seruan ash-shalâtu jâmi‘ah.",
    },
    {
      tanya: "Cara pelaksanaan paling utama?",
      pilihan: [
        "Dua rakaat ringan",
        "Dua rakaat dengan dua rukuk per rakaat dan bacaan panjang",
        "Empat rakaat satu salam",
        "Satu rakaat",
      ],
      benar: 1,
      pembahasan: "Syarah Yaqutun Nafis (dikutip NU Online): dua kali berdiri dan rukuk per rakaat dengan bacaan panjang.",
    },
    {
      tanya: "Kapan waktu shalat gerhana matahari berakhir?",
      pilihan: [
        "Saat gerhana mulai",
        "Saat matahari terang kembali atau terbenam",
        "Setelah Zuhur",
        "Setelah Isya",
      ],
      benar: 1,
      pembahasan: "Jika matahari kembali normal, atau masih gerhana namun sudah terbenam, waktunya sudah tidak ada.",
    },
  ],
  terkait: [{ materi: "shalat-sunnah", slug: "istisqa" }],
};
