import type { TopikInput } from "@/lib/schema";

export const syaratRukunShalat: TopikInput = {
  materi: "shalat-wajib",
  slug: "syarat-dan-rukun",
  judul: "Syarat dan Rukun Shalat",
  deskripsi:
    "Syarat wajib, syarat sah, dan rukun shalat menurut mazhab Syafi'i, termasuk perbedaan cara menghitung rukun (13 atau 15) dan kedudukan thuma'ninah.",
  jawabanSingkat:
    "Syarat wajib shalat: Islam, balig, berakal, tidak sedang haid atau nifas, dan sampainya dakwah serta penglihatan dan pendengaran yang normal. Syarat sah antara lain suci dari hadats dan najis, menutup aurat, menghadap kiblat, dan masuk waktu. Rukunnya 15 bila tiap thuma'ninah dihitung satu rukun: dimulai niat dan takbiratul ihram, diakhiri salam dan tertib.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Ahmad Dirgahayu Hidayat: Panduan Shalat: Syarat Wajib, Syarat Sah, dan Rukunnya (29 Mei 2021)",
      keterangan: "Syarat wajib, 15 syarat sah, dan 15 rukun; mengutip Syarh al-Yaqut an-Nafis hlm. 140-147.",
      url: "https://islam.nu.or.id/shalat/panduan-shalat-syarat-wajib-syarat-sah-dan-rukunnya-zRWzc",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. Bukhari no. 631 (dikutip NU Online; nomor hadis belum dicocokkan)",
      terjemah: "Shalatlah sebagaimana kalian melihat aku shalat.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "hadis",
      rujukan: "HR. Bukhari no. 756 (dikutip NU Online; perawi dan nomor hadis belum dicocokkan)",
      terjemah: "Tidak sah shalat bagi yang tidak membaca surah al-Fatihah.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "quran",
      rujukan: "QS. Al-Baqarah [2]: 45 (dikutip NU Online)",
      arab: "وَاسْتَعِيْنُوْا بِالصَّبْرِ وَالصَّلٰوةِ ۗ  وَاِنَّهَا لَكَبِيْرَةٌ اِلَّا عَلَى الْخٰشِعِيْنَۙ",
      terjemah: "Dan mohonlah pertolongan (kepada Allah) dengan sabar dan shalat. Dan (shalat) itu sungguh berat, kecuali bagi orang-orang yang khusyuk.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Niat",
      uraian: "Rukun pertama; dipasang dalam hati.",
      rukun: true,
    },
    {
      judul: "Takbiratul ihram bersamaan dengan niat",
      uraian: "Mengucap Allahu Akbar; niat dipasang bersamaan dengannya. Setelah itu apa yang tadinya boleh, seperti makan dan minum, tidak boleh lagi.",
      rukun: true,
    },
    {
      judul: "Berdiri bagi yang mampu",
      uraian: "Bila tidak mampu berdiri, boleh duduk; bila tidak mampu duduk, berbaring miring; bila tidak mampu, terlentang.",
      rukun: true,
    },
    {
      judul: "Membaca al-Fatihah",
      uraian:
        "Wajib di setiap rakaat. Bila tidak mampu, bacalah ayat lain yang diketahui; bila tidak ada, berdzikir atau berdoa; bila tetap tidak mampu, diam selama waktu membaca al-Fatihah.",
      rukun: true,
    },
    {
      judul: "Ruku' dengan thuma'ninah",
      uraian: "Thuma'ninah ialah tenang, diam sejenak sampai semua anggota badan tetap.",
      rukun: true,
    },
    {
      judul: "I'tidal dengan thuma'ninah",
      uraian: "Berdiri tegak kembali setelah ruku'.",
      rukun: true,
    },
    {
      judul: "Sujud dengan thuma'ninah",
      uraian: "Dua kali sujud dalam tiap rakaat.",
      rukun: true,
    },
    {
      judul: "Duduk di antara dua sujud dengan thuma'ninah",
      uraian: "Duduk tenang di antara dua sujud.",
      rukun: true,
    },
    {
      judul: "Duduk dan membaca tasyahud akhir",
      uraian: "Duduk pada rakaat terakhir lalu membaca tasyahud akhir.",
      rukun: true,
    },
    {
      judul: "Membaca shalawat Nabi setelah tasyahud akhir",
      uraian: "Dilanjutkan dengan shalawat atas Nabi.",
      rukun: true,
    },
    {
      judul: "Salam, dan tertib",
      uraian: "Menutup shalat dengan salam. Seluruh rukun dikerjakan berurutan (tertib).",
      rukun: true,
    },
  ],
  checklist: [
    {
      judul: "Checklist syarat sah shalat (15 syarat menurut Syarh al-Yaqut an-Nafis)",
      items: [
        "Beragama Islam",
        "Mumayyiz",
        "Sudah masuk waktu shalat",
        "Mengetahui fardhu-fardhu shalat",
        "Tidak meyakini satu fardhu pun sebagai sunnah",
        "Suci dari hadats kecil dan besar",
        "Suci dari najis pada pakaian, badan, dan tempat shalat",
        "Menutup aurat bagi yang mampu",
        "Menghadap kiblat (dengan pengecualian tertentu)",
        "Tidak berbicara selain bacaan shalat",
        "Tidak banyak bergerak selain gerakan shalat",
        "Tidak sambil makan dan minum",
        "Tidak ragu apakah sudah bertakbiratul ihram",
        "Tidak berniat memutus shalat atau ragu akan memutusnya",
        "Tidak menggantungkan batalnya shalat dengan sesuatu",
      ],
    },
  ],
  kuis: [
    {
      tanya: "Berapa rukun shalat bila tiap thuma'ninah dihitung satu rukun?",
      pilihan: ["13", "14", "15", "17"],
      benar: 2,
      pembahasan: "NU Online menghitung 15 rukun dengan menghitung tiap thuma'ninah satu rukun; sebagian penghitungan lain menyebut 13. Perbedaannya pada cara menghitung, bukan pada isi shalat.",
    },
    {
      tanya: "Manakah yang termasuk syarat wajib shalat?",
      pilihan: ["Menghadap kiblat", "Berakal sehat", "Suci dari najis", "Menutup aurat"],
      benar: 1,
      pembahasan: "Berakal adalah syarat wajib. Tiga lainnya adalah syarat sah.",
    },
    {
      tanya: "Bila tidak mampu membaca al-Fatihah sama sekali dan tidak hafal ayat lain maupun dzikir, apa yang dilakukan?",
      pilihan: ["Shalat gugur", "Diam seukuran membaca al-Fatihah", "Membaca apa saja", "Menunda shalat"],
      benar: 1,
      pembahasan: "Pilihan terakhir adalah diam selama waktu membaca al-Fatihah.",
    },
    {
      tanya: "Apa arti thuma'ninah?",
      pilihan: ["Membaca pelan", "Diam sejenak sampai anggota badan tenang", "Menutup mata", "Mengangkat tangan"],
      benar: 1,
      pembahasan: "Thuma'ninah ialah tenang dan tidak bergerak sejenak.",
    },
  ],
  terkait: [
    { materi: "shalat-wajib", slug: "tata-cara-dan-bacaan" },
    { materi: "thaharah", slug: "wudhu" },
  ],
};
