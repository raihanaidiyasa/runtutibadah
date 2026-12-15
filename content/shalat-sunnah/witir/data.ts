import type { TopikInput } from "@/lib/schema";

export const witir: TopikInput = {
  materi: "shalat-sunnah",
  slug: "witir",
  judul: "Shalat Witir",
  deskripsi:
    "Tata cara shalat witir menurut mazhab Syafi'i: cara washal dan fashal, lafal niat, serta surat yang dianjurkan pada witir tiga rakaat.",
  jawabanSingkat:
    "Witir berjumlah rakaat ganjil. Ada dua cara: washal (disambung) dan fashal (dipisah dengan dua salam, misalnya 2 rakaat lalu 1 rakaat). Cara fashal lebih utama. Pada witir tiga rakaat dianjurkan membaca Al-A'la, Al-Kafirun, lalu Al-Ikhlas, Al-Falaq, dan An-Nas.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Abdul Kadir Jailani: Tata Cara Shalat Witir dan Ketentuannya (15 Maret 2024)",
      keterangan: "Washal dan fashal, niat, dan surat; mengutip Taqriratus Sadidah hlm. 287 dan Zainuddin al-Malibari.",
      url: "https://islam.nu.or.id/ramadhan/tata-cara-shalat-witir-dan-ketentuannya-j6Wpb",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Pilih cara: fashal (dipisah) atau washal (disambung)",
      uraian:
        "Fashal: dua rakaat salam, lalu satu rakaat salam. Washal: tiga rakaat bersambung, satu tasyahud di rakaat terakhir atau dua tasyahud seperti Maghrib. Fashal lebih utama.",
    },
    {
      judul: "Niatkan sesuai cara yang dipilih",
      uraian: "Fashal: niat dua rakaat dulu, lalu niat satu rakaat. Washal: niat tiga rakaat.",
      bacaan: {
        judul: "Niat witir fashal, dua rakaat pertama",
        arab: "أُصَلِّيْ سُنَّةً مِنَ الْوِتْرِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى",
        latin: "Ushalli sunnatam minal witri rak’ataini lillahi ta’ala.",
        arti: "Aku niat shalat sunnah dari bagian shalat witir dengan dua rakaat karena Allah ta'ala.",
      },
    },
    {
      judul: "Niat satu rakaat penutup",
      uraian: "Setelah salam dari dua rakaat, berdiri untuk satu rakaat.",
      bacaan: {
        judul: "Niat witir satu rakaat",
        arab: "أُصَلِّيْ سُنَّةً مِنَ الْوِتْرِ رَكْعَةً لِلَّهِ تَعَالَى",
        latin: "Ushalli sunnatal witri rak’atal lillahi ta’ala.",
        arti: "Aku niat shalat sunnah witir satu rakaat karena Allah ta'ala.",
      },
    },
    {
      judul: "Baca surat yang dianjurkan pada witir tiga rakaat",
      uraian:
        "Rakaat pertama Al-A'la, rakaat kedua Al-Kafirun, rakaat ketiga Al-Ikhlas, Al-Falaq, dan An-Nas (Zainuddin al-Malibari, dikutip NU Online).",
    },
  ],
  kuis: [
    {
      tanya: "Cara witir mana yang lebih utama?",
      pilihan: ["Washal", "Fashal", "Sama saja", "Tidak ada yang utama"],
      benar: 1,
      pembahasan: "Taqriratus Sadidah (dikutip NU Online): fashal lebih utama daripada washal.",
    },
    {
      tanya: "Witir tiga rakaat dengan fashal dikerjakan dengan?",
      pilihan: ["Satu salam", "Dua kali salam", "Tiga kali salam", "Tanpa salam"],
      benar: 1,
      pembahasan: "Dua rakaat dengan salam, lalu satu rakaat dengan salam.",
    },
    {
      tanya: "Surat pada rakaat pertama witir tiga rakaat?",
      pilihan: ["Al-Ikhlas", "Al-Kafirun", "Al-A'la", "An-Nas"],
      benar: 2,
      pembahasan: "Rakaat pertama Al-A'la, kedua Al-Kafirun, ketiga Al-Ikhlas, Al-Falaq, An-Nas.",
    },
  ],
  terkait: [
    { materi: "shalat-sunnah", slug: "tahajud" },
    { materi: "shalat-sunnah", slug: "tarawih" },
  ],
};
