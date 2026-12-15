import type { TopikInput } from "@/lib/schema";

export const memandikan: TopikInput = {
  materi: "pengurusan-jenazah",
  slug: "memandikan",
  judul: "Memandikan dan Mengafani Jenazah",
  deskripsi:
    "Hukum memandikan jenazah fardhu kifayah menurut mazhab Syafi'i, siapa yang boleh memandikan jenazah perempuan, dan tingkatan kain kafan perempuan.",
  jawabanSingkat:
    "Memandikan jenazah Muslim fardhu kifayah: bila sudah ada yang melakukan, gugur bagi yang lain; bila tidak ada, semua berdosa. Jenazah harus suci sebelum dishalatkan. Jenazah perempuan dimandikan perempuan, suami, atau laki-laki mahram. Kafan perempuan minimal satu kain penutup seluruh tubuh, lebih sempurna tiga lapis, paling sempurna lima.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Muhammad Zainul Mujahid: Jenazah Sudah Tinggal Tulang, Apakah Masih Wajib Dimandikan? (27 November 2026)",
      keterangan: "Hukum memandikan dan kutipan al-Yaqutun Nafis hlm. 94 dan Fathul Mu'in.",
      url: "https://islam.nu.or.id/syariah/jenazah-sudah-tinggal-tulang-apakah-masih-wajib-dimandikan-ini-penjelasan-fiqih-RYDR3",
    },
    {
      sumber: "NU Online Lampung, Ila Fadilasari: Tata Cara Mengurus Jenazah Perempuan (13 November 2024)",
      keterangan: "Yang berhak memandikan jenazah perempuan dan tiga tingkat kafan; mengutip Syarah al-Mahalli juz I hlm. 379-380 dan Hasyiyah al-Bajuri.",
      url: "https://lampung.nu.or.id/syiar/tata-cara-mengurus-jenazah-perempuan-DMDAR",
    },
  ],
  dalil: [
    {
      jenis: "kitab",
      rujukan: "Ahmad bin Umar as-Syatiri, al-Yaqutun Nafis hlm. 94 (dikutip NU Online)",
      arab: "الذي يجب علينا كفائيا للميت المسلم الغير الشهيد خمسة أشياء: غسله, وتكفينه, وحمله, والصلاة عليه, ودفنه",
      terjemah:
        "Ada lima perkara yang wajib atas kita secara kifayah terhadap jenazah Muslim yang tidak mati syahid: memandikannya, mengkafaninya, menggotongnya, menshalatinya, dan memakamkannya.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pastikan ada yang melaksanakan",
      uraian: "Memandikan fardhu kifayah. Bila tidak ada yang melakukannya, semua yang berada di sekitar berdosa.",
    },
    {
      judul: "Tentukan siapa yang memandikan",
      uraian:
        "Jenazah perempuan hanya boleh dimandikan perempuan, suami, atau laki-laki mahram. Bila tidak ada, pendapat al-ashah: ditayamumi. Pendapat muqabilul ashah: tetap dimandikan dengan jenazah tertutup, pemandi memakai alas tangan, dan pandangan dijaga.",
    },
    {
      judul: "Mandikan sebelum dishalatkan",
      uraian: "Jenazah harus suci sebelum shalat jenazah (Fathul Mu'in, dikutip NU Online).",
    },
    {
      judul: "Kafani",
      uraian: "Untuk perempuan: minimal satu kain yang menutup seluruh tubuh; tiga lapis kain penutup seluruh tubuh; paling sempurna lima lapis.",
    },
  ],
  kuis: [
    {
      tanya: "Hukum memandikan jenazah Muslim?",
      pilihan: ["Fardhu ain", "Fardhu kifayah", "Sunnah", "Mubah"],
      benar: 1,
      pembahasan: "Bila sudah dilakukan sebagian orang, gugur bagi yang lain.",
    },
    {
      tanya: "Siapa yang boleh memandikan jenazah perempuan?",
      pilihan: [
        "Siapa saja",
        "Perempuan, suami, atau laki-laki mahram",
        "Hanya dokter",
        "Hanya anak laki-laki",
      ],
      benar: 1,
      pembahasan: "Menurut Syarah al-Mahalli yang dikutip NU Online Lampung.",
    },
    {
      tanya: "Kafan paling sempurna untuk perempuan?",
      pilihan: ["Satu lapis", "Tiga lapis", "Lima lapis", "Tujuh lapis"],
      benar: 2,
      pembahasan: "Lima lapis: dua lapis penutup seluruh tubuh dan kain-kain tambahan seperti izar.",
    },
  ],
  terkait: [{ materi: "pengurusan-jenazah", slug: "menyalatkan" }],
};
