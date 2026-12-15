import type { TopikInput } from "@/lib/schema";

export const dhuha: TopikInput = {
  materi: "shalat-sunnah",
  slug: "dhuha",
  judul: "Shalat Dhuha",
  deskripsi:
    "Panduan shalat dhuha: waktu pelaksanaan, jumlah rakaat dari dua hingga delapan, lafal niat, surat yang dianjurkan, dan doa yang masyhur.",
  jawabanSingkat:
    "Shalat dhuha sunnah, dikerjakan setelah matahari naik hingga menjelang Zuhur. Minimal dua rakaat, dua rakaat per salam. Menurut artikel NU Online: baik 4, sempurna 6, paling utama 8 rakaat. Lebih utama setelah seperempat hari (sekitar pukul sembilan).",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online: Shalat Dhuha",
      keterangan: "Waktu, jumlah rakaat 2/4/6/8, niat, surat, doa, dan hadis Abu Hurairah dan Abu Darda'.",
      url: "https://nu.or.id/shalat/shalat-dhuha-3ynMO",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. al-Bukhari, dari Abu Hurairah (dikutip NU Online; nomor hadis belum dicocokkan)",
      terjemah:
        "Kekasihku (Rasulullah SAW) berwasiat kepadaku tiga hal: puasa tiga hari setiap bulan, dua rakaat dhuha, dan shalat witir sebelum tidur.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Masuk waktu dhuha",
      uraian:
        "Sejak matahari terbit hingga terasa panas menjelang Zuhur, kira-kira pukul tujuh sampai sebelas. Lebih baik setelah seperempat hari, sekitar pukul sembilan.",
    },
    {
      judul: "Niat dua rakaat",
      uraian: "Niat dalam hati bersamaan takbiratul ihram.",
      bacaan: {
        judul: "Niat dhuha",
        latin: "Ushalli sunnatad dhuha rak’ataini lillahi ta’ala.",
        arti: "Aku niat shalat sunnah dhuha dua rakaat karena Allah.",
      },
    },
    {
      judul: "Baca Al-Fatihah dan surat pilihan",
      uraian:
        "Rakaat pertama surat Asy-Syams, rakaat kedua surat Al-Kafirun (menurut artikel ini). Salam setiap dua rakaat meskipun boleh empat rakaat sekaligus.",
    },
    {
      judul: "Tambah rakaat sesuai kemampuan, lalu berdoa",
      uraian: "Ulangi dengan bacaan semampunya. Setelah shalat dibaca doa dhuha yang masyhur.",
    },
  ],
  kuis: [
    {
      tanya: "Jumlah rakaat minimal shalat dhuha?",
      pilihan: ["Satu", "Dua", "Empat", "Delapan"],
      benar: 1,
      pembahasan: "Minimal dua rakaat; yang paling utama delapan rakaat menurut artikel ini.",
    },
    {
      tanya: "Kapan waktu yang lebih baik untuk dhuha?",
      pilihan: ["Saat terbit", "Setelah seperempat hari", "Menjelang Maghrib", "Setelah Isya"],
      benar: 1,
      pembahasan: "Sekitar pukul sembilan, setelah seperempat hari.",
    },
    {
      tanya: "Dhuha sebaiknya dilakukan dengan?",
      pilihan: ["Satu salam per dua rakaat", "Satu salam per delapan rakaat", "Tanpa salam", "Hanya satu rakaat"],
      benar: 0,
      pembahasan: "Dua rakaat per salam, walau boleh empat rakaat sekaligus.",
    },
  ],
  terkait: [
    { materi: "shalat-sunnah", slug: "tahajud" },
    { materi: "shalat-sunnah", slug: "istikharah" },
  ],
};
