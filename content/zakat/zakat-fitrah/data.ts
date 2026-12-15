import type { TopikInput } from "@/lib/schema";

export const zakatFitrah: TopikInput = {
  materi: "zakat",
  slug: "zakat-fitrah",
  judul: "Zakat Fitrah",
  deskripsi:
    "Zakat fitrah menurut mazhab Syafi'i: siapa yang wajib, ukuran satu sha' (sekitar 2,5 kg beras), waktu pembayaran, dan hukum membayar setelah shalat id.",
  jawabanSingkat:
    "Zakat fitrah wajib bagi setiap Muslim yang bertemu Ramadhan dan Syawal serta punya kelebihan rezeki untuk malam dan hari raya. Ukurannya satu sha' makanan pokok; di Indonesia artikel NU Online menyebut beras 2,5 kg. Dibayar sebelum shalat id; setelah shalat id menjadi sedekah biasa.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Ulil Hadrawi: Tentang Zakat Fitrah",
      keterangan: "Tiga syarat, tanggungan keluarga, ukuran 1 sha' atau 2,5 kg beras, waktu, dan hadis Ibnu Umar dan Ibnu Abbas.",
      url: "https://islam.nu.or.id/zakat/tentang-zakat-fitrah-RMMQm",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "Dari Ibnu Umar ra (dikutip NU Online; sumber dan nomor hadis belum dicocokkan)",
      arab: "فرض رسول الله صلى الله عليه وسلم زكاة الفطر صاعا من تمر او صاعا من شعير على العبد والحر والذكر والأنثى والصغير والكبير من المسلمين وأمر بها ان تؤدى قبل خروج الناس الى الصلاة",
      terjemah:
        "Rasulullah SAW mewajibkan zakat fitrah satu sha' kurma atau satu sha' gandum atas hamba dan orang merdeka, laki-laki dan perempuan, anak-anak dan dewasa dari kaum Muslimin, dan memerintahkan agar ditunaikan sebelum orang-orang keluar menuju shalat id.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pastikan kewajiban",
      uraian: "Muslim yang menjumpai bagian Ramadhan dan bagian Syawal, dan punya kelebihan rezeki untuk siang dan malam hari raya.",
    },
    {
      judul: "Hitung jiwa yang ditanggung",
      uraian:
        "Kepala keluarga menunaikan zakat untuk semua yang ditanggungnya (anak, istri, dan lainnya). Bayi yang lahir sebelum Maghrib hari terakhir Ramadhan wajib dizakati; yang wafat sebelum masuk Syawal tidak.",
    },
    {
      judul: "Siapkan satu sha' makanan pokok per jiwa",
      uraian:
        "Artikel NU Online menyebut di Indonesia berupa beras 2,5 kg per jiwa. Sumber NU lain menyebut ukuran lebih besar (sekitar 2,7 kg); lihat bagian perbedaan ukuran sha' di bawah.",
    },
    {
      judul: "Niatkan dan tunaikan sebelum shalat id",
      uraian: "Waktu utama sejak berakhirnya Ramadhan hingga menjelang shalat id; boleh dibayar sejak awal Ramadhan (ta'jil). Setelah shalat id menjadi sedekah biasa dan makruh.",
    },
  ],
  kuis: [
    {
      tanya: "Berapa ukuran zakat fitrah per jiwa menurut artikel NU Online ini?",
      pilihan: ["Satu sha' (2,5 kg beras)", "Setengah sha'", "Satu kuintal", "Sesuai penghasilan"],
      benar: 0,
      pembahasan: "Satu sha' makanan pokok; di Indonesia beras 2,5 kg menurut artikel ini.",
    },
    {
      tanya: "Zakat fitrah yang dibayar setelah shalat id dihukumi?",
      pilihan: ["Zakat fitrah sah", "Sedekah biasa", "Batal total", "Wajib diulang di tahun depan"],
      benar: 1,
      pembahasan: "Menurut hadis Ibnu Abbas yang dikutip, ia menjadi salah satu sedekah biasa dan makruh.",
    },
    {
      tanya: "Bayi lahir sebelum Maghrib hari terakhir Ramadhan?",
      pilihan: ["Tidak wajib", "Wajib dizakati", "Wajib bila lahir siang", "Sunnah saja"],
      benar: 1,
      pembahasan: "Ia telah bertemu Ramadhan dan akan menghadapi Syawal, jadi wajib.",
    },
  ],
  terkait: [
    { materi: "zakat", slug: "delapan-asnaf" },
    { materi: "zakat", slug: "kalkulator" },
  ],
};
