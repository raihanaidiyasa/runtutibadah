import type { TopikInput } from "@/lib/schema";

export const tahajud: TopikInput = {
  materi: "shalat-sunnah",
  slug: "tahajud",
  judul: "Shalat Tahajud",
  deskripsi:
    "Tata cara shalat tahajud menurut mazhab Syafi'i: waktu setelah tidur dan shalat Isya, lafal niat, jumlah rakaat, dan urutan gerakannya.",
  jawabanSingkat:
    "Shalat tahajud sunnah, dikerjakan di malam hari setelah bangun tidur dan setelah shalat Isya. Niatnya dalam hati bersamaan takbiratul ihram. Dua rakaat per salam; NU Online menyebut tidak ada batas maksimal rakaat.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Muhamad Sunandar: Tata Cara Shalat Tahajud, dari Waktu hingga Doanya (22 Maret 2024)",
      keterangan: "Waktu tahajud (Hasyiyatul Bujairimi 'ala Manhajit Thullab juz I hlm. 365), niat, dan urutan shalat.",
      url: "https://islam.nu.or.id/syariah/tata-cara-shalat-tahajud-dari-waktu-hingga-doanya-eC0P3",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Tidur dahulu setelah shalat Isya, lalu bangun malam",
      uraian:
        "Menurut Syekh Sulaiman al-Bujairimi (Syafi'iyah), tahajud tidak terjadi kecuali setelah tidur dan setelah shalat Isya.",
    },
    {
      judul: "Berniat bersamaan takbiratul ihram",
      uraian: "Niat di dalam hati. Melafalkannya hanya untuk membantu memantapkan hati.",
      bacaan: {
        judul: "Lafal niat tahajud",
        arab: "أُصَلِّيْ سُنَّةَ التَهَجُّدِ رَكْعَتَيْنِ لِلّٰهِ تَعَالَى",
        latin: "Ushallî sunnatat tahajjudi rak‘ataini lillâhi ta‘âlâ.",
        arti: "Aku menyengaja shalat sunnah tahajud dua rakaat karena Allah ta'ala.",
      },
    },
    {
      judul: "Baca doa iftitah, Al-Fatihah, dan surat Al-Qur'an",
      uraian: "Lalu rukuk, i'tidal, sujud, duduk di antara dua sujud, dan sujud lagi seperti shalat sunnah biasa.",
    },
    {
      judul: "Akhiri dengan tasyahud dan salam",
      uraian: "Tambah rakaat sesuai kemampuan, dua rakaat per salam. Tidak ada batas maksimal rakaat menurut NU Online.",
    },
  ],
  kuis: [
    {
      tanya: "Kapan waktu tahajud menurut Syafi'iyah?",
      pilihan: [
        "Setelah Maghrib",
        "Setelah tidur dan setelah shalat Isya",
        "Sebelum Isya",
        "Setelah Subuh",
      ],
      benar: 1,
      pembahasan: "Syekh al-Bujairimi: tahajud tidak ada kecuali setelah tidur dan setelah shalat Isya.",
    },
    {
      tanya: "Kapan niat tahajud dipasang?",
      pilihan: ["Sebelum wudhu", "Bersamaan takbiratul ihram", "Saat sujud", "Saat salam"],
      benar: 1,
      pembahasan: "Niat dalam hati bersamaan takbiratul ihram.",
    },
    {
      tanya: "Bagaimana batas maksimal rakaat tahajud menurut artikel NU Online ini?",
      pilihan: ["Maksimal 8", "Maksimal 12", "Tidak ada batas maksimal", "Harus 11"],
      benar: 2,
      pembahasan: "Artikel ini menyebut tidak ada batas maksimal, boleh 2, 4, dan seterusnya sesuai kondisi.",
    },
  ],
  terkait: [
    { materi: "shalat-sunnah", slug: "witir" },
    { materi: "shalat-sunnah", slug: "rawatib" },
  ],
};
