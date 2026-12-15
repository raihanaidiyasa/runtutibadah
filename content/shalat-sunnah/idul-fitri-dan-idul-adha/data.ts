import type { TopikInput } from "@/lib/schema";

export const idulFitriDanAdha: TopikInput = {
  materi: "shalat-sunnah",
  slug: "idul-fitri-dan-idul-adha",
  judul: "Shalat Idul Fitri dan Idul Adha",
  deskripsi:
    "Tata cara shalat id menurut mazhab Syafi'i: dua rakaat tanpa azan, takbir tambahan tujuh dan lima kali, bacaan surat, serta khutbah setelah shalat.",
  jawabanSingkat:
    "Shalat id sunnah muakkadah, dua rakaat, tanpa azan dan iqamah, dikerjakan sejak matahari terbit hingga masuk waktu Zuhur. Setelah iftitah ada tujuh takbir di rakaat pertama; di rakaat kedua lima takbir sebelum Al-Fatihah. Khutbah dilakukan setelah shalat.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online: Tata Cara Shalat Idul Adha (mengutip Fashalatan, KHR Asnawi)",
      keterangan: "Hukum, waktu, niat, takbir 7 dan 5, surat Al-A'la dan Al-Ghasyiyah.",
      url: "https://islam.nu.or.id/shalat/tata-cara-shalat-idul-adha-P2YTw",
    },
    {
      sumber: "NU Online, Muhamad Abror: Tata Cara Sholat Idul Fitri, Lengkap dengan Niat dan Artinya (26 April 2022)",
      keterangan: "Hukum sunnah muakkadah dan anjuran mengakhirkan waktu shalat Idul Fitri.",
      url: "https://www.nu.or.id/nasional/tata-cara-sholat-idul-fitri-lengkap-dengan-niat-dan-artinya-YnBoy",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Tentukan waktu",
      uraian:
        "Sejak matahari terbit hingga masuk Zuhur. Idul Adha dianjurkan lebih awal supaya kurban punya waktu luas; Idul Fitri disunnahkan agak lambat supaya orang sempat berzakat fitrah.",
    },
    {
      judul: "Niat",
      uraian:
        "Niat dalam hati bersamaan takbiratul ihram. Lafal Idul Adha ditambah imâman bagi imam dan makmûman bagi makmum; sendirian tanpa tambahan. Untuk Idul Fitri, ganti nama hari raya (lafal belum kami salin dari sumber).",
      bacaan: {
        judul: "Niat Idul Adha",
        latin: "Ushallî sunnatan li ‘îdil adlhâ rak'ataini lillâhi ta‘âlâ.",
        arti: "Aku berniat shalat sunnah Idul Adha dua rakaat karena Allah ta'ala (tambah imam atau makmum bila berjamaah).",
      },
    },
    {
      judul: "Takbiratul ihram, iftitah, lalu tujuh takbir",
      uraian: "Takbir tujuh kali sambil mengangkat tangan. Di antara takbir dibaca dzikir.",
      bacaan: {
        judul: "Dzikir di antara takbir",
        arab: "اللهُ أَكْبَرُ كَبِيْراً وَالْحَمْدُ لِلَّهِ كَثِيْراً وَسُبْحَانَ اللهِ بُكْرَةً وَأَصِيْلًا",
        latin: "Allāhu akbar kabīrā, wal-ḥamdu lillāhi katsīrā, wa subḥānallāhi bukratan wa aṣīlā.",
        arti: "Allah Mahabesar dengan segala kebesaran, segala puji bagi Allah dengan pujian yang banyak, Mahasuci Allah, baik waktu pagi dan petang.",
      },
    },
    {
      judul: "Al-Fatihah dan surat Al-A'la, lalu selesaikan rakaat pertama",
      uraian: "Setelah Al-Fatihah dianjurkan membaca Al-A'la. Lanjut rukuk, sujud, dan seterusnya.",
    },
    {
      judul: "Rakaat kedua: lima takbir",
      uraian: "Setelah berdiri, takbir lima kali mengangkat tangan, lalu Al-Fatihah dan Al-Ghasyiyah. Lanjutkan sampai salam.",
    },
    {
      judul: "Dengarkan khutbah",
      uraian: "Khutbah setelah shalat berjamaah. Yang shalat sendirian tidak perlu khutbah.",
    },
  ],
  kuis: [
    {
      tanya: "Apakah shalat id didahului azan dan iqamah?",
      pilihan: ["Ya, keduanya", "Hanya azan", "Tidak ada keduanya", "Hanya iqamah"],
      benar: 2,
      pembahasan: "Shalat id tidak didahului azan maupun iqamah.",
    },
    {
      tanya: "Berapa kali takbir tambahan di rakaat pertama?",
      pilihan: ["Lima", "Enam", "Tujuh", "Sembilan"],
      benar: 2,
      pembahasan: "Tujuh takbir di rakaat pertama, lima di rakaat kedua.",
    },
    {
      tanya: "Surat yang dianjurkan di rakaat pertama dan kedua?",
      pilihan: ["Al-Ikhlas dan An-Nas", "Al-A'la dan Al-Ghasyiyah", "Al-Kafirun dan Al-Ikhlas", "Asy-Syams dan Ad-Dhuha"],
      benar: 1,
      pembahasan: "Al-A'la di rakaat pertama, Al-Ghasyiyah di rakaat kedua.",
    },
  ],
  terkait: [
    { materi: "shalat-sunnah", slug: "istisqa" },
    { materi: "shalat-sunnah", slug: "gerhana" },
  ],
};
