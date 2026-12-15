import type { TopikInput } from "@/lib/schema";

export const mandiWajib: TopikInput = {
  materi: "thaharah",
  slug: "mandi-wajib",
  judul: "Mandi Wajib (Mandi Janabah)",
  deskripsi:
    "Tata cara mandi wajib atau mandi junub menurut mazhab Syafi'i: sebab junub, dua rukun, niat, adab dan sunnahnya, serta larangan bagi orang junub.",
  jawabanSingkat:
    "Mandi janabah menghilangkan hadats besar karena junub, yaitu keluar mani atau berhubungan seksual. Rukunnya dua: niat bersamaan dengan guyuran air pertama, dan meratakan air ke seluruh bagian luar badan termasuk rambut dan bulu hingga ke kulit dalam dan pangkalnya. Selain itu sunnah, dimulai dari mencuci tangan dan berwudhu.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Mahbib: Niat, Cara, dan Adab Mandi Wajib atau Mandi Junub (12 Juni 2019)",
      keterangan: "Sebab junub, dua rukun, niat, larangan bagi orang junub, dan adab mandi menurut Bidayatul Hidayah (al-Ghazali).",
      url: "https://islam.nu.or.id/thaharah/niat-cara-dan-adab-mandi-wajib-atau-mandi-junub-Km7xi",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Cuci kedua tangan tiga kali dan bersihkan najis",
      uraian: "Sunnah: saat masuk kamar mandi, basuh tangan tiga kali, lalu bersihkan kotoran atau najis yang menempel di badan.",
    },
    {
      judul: "Berwudhu seperti wudhu untuk shalat",
      uraian: "Sunnah: berwudhu lengkap dengan doanya, lalu siram kedua kaki.",
    },
    {
      judul: "Niat bersamaan dengan guyuran air pertama",
      uraian:
        "Niat adalah rukun pertama, dipasang dalam hati dan lebih utama bila dilafalkan. Dalam mazhab Syafi'i, niat harus bersamaan dengan air pertama yang disiramkan ke tubuh. Sunnah memulai dengan mengguyur kepala tiga kali.",
      rukun: true,
      bacaan: {
        judul: "Lafal niat mandi janabah",
        arab: "نَوَيْتُ الْغُسْلَ لِرَفْعِ اْلحَدَثِ اْلأَكْبَرِ مِنَ اْلِجنَابَةِ فَرْضًا لِلهِ تَعَالَى",
        latin: "Nawaytul ghusla li raf'il ḥadatsil akbari minal janābati farḍan lillāhi ta'ālā.",
        arti: "Aku niat mandi untuk menghilangkan hadats besar dari janabah, fardhu karena Allah ta'ala.",
      },
    },
    {
      judul: "Ratakan air ke seluruh bagian luar badan",
      uraian:
        "Ini rukun kedua. Guyur seluruh bagian luar badan termasuk rambut dan bulu; air harus mengalir sampai kulit dalam dan pangkal rambut atau bulu. Tubuh diasumsikan tidak mengandung najis.",
      rukun: true,
    },
    {
      judul: "Sempurnakan dengan sunnah-sunnah",
      uraian:
        "Sunnah: mengguyur badan sebelah kanan tiga kali lalu sebelah kiri tiga kali, menggosok tubuh depan dan belakang tiga kali, menyela-nyela rambut dan jenggot, memastikan air mengalir ke lipatan kulit, dan menghindari menyentuh kemaluan (bila tersentuh, berwudhu lagi).",
    },
  ],
  checklist: [
    {
      judul: "Kenali larangan bagi orang junub",
      items: [
        "Shalat",
        "Berdiam atau duduk di masjid",
        "Thawaf",
        "Melafalkan ayat Al-Qur'an",
        "Menyentuh mushaf",
      ],
    },
  ],
  kuis: [
    {
      tanya: "Dalam mazhab Syafi'i, kapan niat mandi janabah dipasang?",
      pilihan: [
        "Sebelum masuk kamar mandi",
        "Bersamaan dengan guyuran air pertama",
        "Setelah selesai menyabuni",
        "Di akhir mandi",
      ],
      benar: 1,
      pembahasan: "Niat harus bersamaan dengan saat air pertama kali disiramkan ke tubuh.",
    },
    {
      tanya: "Berapa rukun mandi janabah?",
      pilihan: ["Satu", "Dua", "Tiga", "Lima"],
      benar: 1,
      pembahasan: "Niat dan mengguyur seluruh bagian luar badan.",
    },
    {
      tanya: "Manakah yang termasuk sebab junub?",
      pilihan: ["Keluar mani", "Berhubungan seksual walau tidak keluar mani", "Keduanya", "Tidak satu pun"],
      benar: 2,
      pembahasan: "Junub terjadi karena keluar mani, atau jimak meskipun tidak mengeluarkan mani.",
    },
    {
      tanya: "Manakah yang BUKAN termasuk hal yang wajib dalam mandi janabah?",
      pilihan: ["Niat", "Membersihkan najis bila ada", "Berwudhu sebelum mandi", "Meratakan air ke seluruh badan"],
      benar: 2,
      pembahasan: "Yang wajib hanya niat, membersihkan najis (bila ada), dan meratakan air; berwudhu sebelum mandi hukumnya sunnah.",
    },
  ],
  terkait: [
    { materi: "thaharah", slug: "wudhu" },
    { materi: "thaharah", slug: "tayamum" },
  ],
};
