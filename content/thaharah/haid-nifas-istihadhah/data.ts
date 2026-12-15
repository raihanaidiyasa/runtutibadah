import type { TopikInput } from "@/lib/schema";

export const haid: TopikInput = {
  materi: "thaharah",
  slug: "haid-nifas-istihadhah",
  judul: "Haid, Nifas, dan Istihadhah",
  deskripsi:
    "Batas haid (24 jam sampai 15 hari), nifas (maksimal 60 hari), dan istihadhah menurut mazhab Syafi'i, larangan saat haid dan nifas, serta shalat wanita istihadhah.",
  jawabanSingkat:
    "Menurut mazhab Syafi'i, haid minimal 24 jam dan maksimal 15 hari 15 malam; darah di luar batas itu dihukumi istihadhah. Nifas: darah setelah persalinan, minimal sesaat, maksimal 60 hari, umumnya 40 hari. Haid dan nifas mengharamkan shalat, puasa, dan thawaf; istihadhah tidak, sehingga tetap wajib shalat dan puasa.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Nur Ashriyati: Pengertian dan Cara Menghitung Waktu Haid (20 Maret 2024)",
      keterangan: "Definisi dan batas minimal, umum, dan maksimal haid serta masa suci; mengutip Al-Ibanah wal Ifadhah hlm. 12 dan 34-35.",
      url: "https://islam.nu.or.id/syariah/pengertian-dan-cara-menghitung-waktu-haid-Ih8wm",
    },
    {
      sumber: "NU Online, Alhafiz Kurniawan: Masa Nifas dalam Mazhab Syafi'i (10 Oktober 2022)",
      keterangan: "Batas nifas; mengutip Kifayatul Akhyar juz I hlm. 62.",
      url: "https://islam.nu.or.id/syariah/masa-nifas-dalam-mazhab-syafi-i-r3Gwk",
    },
    {
      sumber: "NU Online, Sunnatullah: Tata Cara Shalat bagi Wanita Istihadhah (31 Oktober 2022)",
      keterangan: "Larangan haid dan nifas, ketentuan istihadhah, dan lima hal sebelum shalat; mengutip Al-Ibanah wal Ifadhah hlm. 55-56.",
      url: "https://islam.nu.or.id/syariah/tata-cara-shalat-bagi-wanita-istihadhah-7DbZa",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. Abu Dawud no. 311 dan at-Tirmidzi no. 139",
      arab: "كانت النفساء على عهد رسول الله صلى الله عليه وسلم تقعد بعد نفاسها أربعين يوما",
      terjemah: "Perempuan nifas di masa Rasulullah berdiam setelah nifas 40 hari.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Catat kapan darah mulai keluar dan kapan berhenti",
      uraian:
        "Catat tanggal pertama darah keluar dan tanggal ia berhenti. Pastikan masa suci di antara dua darah telah mencapai batas minimal suci, yaitu 15 hari 15 malam.",
    },
    {
      judul: "Hitung lamanya darah",
      uraian:
        "Kurang dari 24 jam: bukan haid, tetapi istihadhah. Antara 24 jam sampai 15 hari 15 malam: haid (umumnya 6 atau 7 hari). Melebihi 15 hari: kelebihannya tidak dihukumi haid melainkan istihadhah. Kasus darah berkepanjangan atau tidak teratur memiliki perincian tersendiri; tanyakan kepada ustazah atau guru fikih.",
    },
    {
      judul: "Bila darah keluar setelah persalinan: nifas",
      uraian:
        "Darah setelah melahirkan, baik bayi hidup atau meninggal, adalah nifas. Minimal sesaat, umumnya 40 hari, maksimal 60 hari. Darah melewati 60 hari tidak lagi disebut nifas, tetapi istihadhah atau haid.",
    },
    {
      judul: "Saat haid atau nifas: jauhi larangannya",
      uraian: "Haram: shalat, puasa, thawaf (saat haji), membaca dan membawa Al-Qur'an, serta berhubungan suami istri.",
    },
    {
      judul: "Saat istihadhah: tetap shalat dengan lima persiapan",
      uraian:
        "Wajib shalat dan puasa. Setiap hendak shalat: (1) basuh kemaluan, (2) sumbat dengan kapas bila perlu, (3) balut, (4) berwudhu setelah masuk waktu shalat, dan (5) segera shalat tanpa jeda panjang. Menyumbat disyaratkan tidak menimbulkan sakit parah, tidak sedang puasa fardhu, dan dilakukan bila dibutuhkan.",
    },
  ],
  kuis: [
    {
      tanya: "Berapa batas minimal haid?",
      pilihan: ["Sesaat", "Satu hari satu malam (24 jam)", "Tiga hari", "Enam hari"],
      benar: 1,
      pembahasan: "Darah yang kurang dari 24 jam tidak dihukumi haid, melainkan istihadhah.",
    },
    {
      tanya: "Berapa batas maksimal haid?",
      pilihan: ["7 hari", "10 hari", "15 hari 15 malam", "40 hari"],
      benar: 2,
      pembahasan: "Paling lama 15 hari 15 malam; lebih dari itu bukan haid.",
    },
    {
      tanya: "Berapa batas maksimal nifas dalam mazhab Syafi'i?",
      pilihan: ["40 hari", "60 hari", "30 hari", "15 hari"],
      benar: 1,
      pembahasan: "Paling lama 60 hari, umumnya 40 hari, paling sedikit sesaat.",
    },
    {
      tanya: "Wanita yang sedang istihadhah, apakah wajib shalat?",
      pilihan: ["Tidak, seperti haid", "Wajib, dengan lima persiapan", "Hanya wajib Subuh", "Wajib mengqadha saja"],
      benar: 1,
      pembahasan: "Istihadhah bukan haid atau nifas, jadi shalat dan puasa tetap wajib.",
    },
    {
      tanya: "Wudhu wanita istihadhah dilakukan kapan?",
      pilihan: ["Sebelum masuk waktu", "Setelah masuk waktu shalat", "Sekali untuk sehari", "Tidak perlu wudhu"],
      benar: 1,
      pembahasan: "Wudhunya termasuk bersuci darurat, sehingga baru boleh setelah masuk waktu shalat.",
    },
  ],
  terkait: [
    { materi: "thaharah", slug: "mandi-wajib" },
    { materi: "thaharah", slug: "wudhu" },
  ],
};
