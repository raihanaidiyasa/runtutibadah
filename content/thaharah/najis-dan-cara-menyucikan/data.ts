import type { TopikInput } from "@/lib/schema";

export const najis: TopikInput = {
  materi: "thaharah",
  slug: "najis-dan-cara-menyucikan",
  judul: "Najis dan Cara Menyucikannya",
  deskripsi:
    "Tiga macam najis menurut mazhab Syafi'i (mughalladhah, mukhaffafah, mutawassithah) dan cara menyucikannya, termasuk najis anjing dengan tujuh kali basuhan.",
  jawabanSingkat:
    "Najis dibagi tiga. Najis mughalladhah (anjing, babi, dan keturunannya) disucikan dengan tujuh basuhan air, salah satunya dicampur debu, setelah wujud najisnya dihilangkan. Najis mukhaffafah (kencing bayi laki-laki yang hanya minum ASI dan belum dua tahun) cukup dipercik air. Najis mutawassithah (selainnya) disucikan dengan menghilangkan wujudnya lalu menyiram air suci.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Yazid Muttaqin: Tiga Macam Najis dan Cara Menyucikannya (25 Oktober 2017)",
      keterangan: "Pembagian najis dan tata cara menyucikan setiap macamnya.",
      url: "https://islam.nu.or.id/thaharah/tiga-macam-najis-dan-cara-menyucikannya-yJf72",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Kenali jenis najisnya",
      uraian:
        "Mughalladhah: najis anjing, babi, dan anakan salah satunya. Mukhaffafah: kencing bayi laki-laki yang belum makan selain ASI dan belum dua tahun. Mutawassithah: najis lainnya.",
    },
    {
      judul: "Hilangkan wujud najis ('ainiyah)",
      uraian:
        "Singkirkan lebih dulu najis yang masih tampak, sampai tidak ada lagi warna, bau, dan rasanya. Yang tersisa disebut najis hukmiyah: wujudnya tiada tetapi secara hukum masih najis sampai dibasuh.",
    },
    {
      judul: "Najis mutawassithah: siram dengan air suci",
      uraian:
        "Setelah wujudnya hilang dan tempatnya yakin bersih, siram dengan air yang suci dan menyucikan. Cukup di area yang terkena, dan tetap dianggap suci meski air menggenang atau meresap.",
    },
    {
      judul: "Najis mukhaffafah: percikkan air",
      uraian:
        "Percikkan air dengan kuat sampai mengenai seluruh tempat yang terkena, dan air yang dipercikkan lebih banyak daripada kencingnya. Setelah itu diperas atau dikeringkan. Air tidak harus mengalir.",
    },
    {
      judul: "Najis mughalladhah: tujuh basuhan, satu dengan debu",
      uraian:
        "Basuh tujuh kali dengan air, salah satunya dicampur debu. Cara yang lebih utama: campurkan air dan debu lebih dulu, lalu letakkan di tempat najis. Dua cara lain: debu dulu lalu air, atau air dulu lalu debu, kemudian dicampur dan dibasuh.",
    },
  ],
  kuis: [
    {
      tanya: "Kencing bayi laki-laki yang hanya minum ASI dan belum dua tahun termasuk najis apa?",
      pilihan: ["Mughalladhah", "Mukhaffafah", "Mutawassithah", "Bukan najis"],
      benar: 1,
      pembahasan: "Itu najis mukhaffafah dan cukup disucikan dengan memercikkan air.",
    },
    {
      tanya: "Berapa kali basuhan untuk najis mughalladhah?",
      pilihan: ["Satu", "Tiga", "Tujuh, salah satunya dengan debu", "Tujuh, semuanya dengan debu"],
      benar: 2,
      pembahasan: "Tujuh basuhan dengan air, salah satunya dicampur debu.",
    },
    {
      tanya: "Langkah pertama menyucikan najis mutawassithah?",
      pilihan: [
        "Langsung menyiram air",
        "Menghilangkan wujud najis sampai warna, bau, dan rasanya hilang",
        "Menaburkan debu",
        "Mengeringkan di bawah matahari",
      ],
      benar: 1,
      pembahasan: "Wujud najis ('ainiyah) dihilangkan lebih dulu, baru disiram air.",
    },
    {
      tanya: "Apa yang dimaksud najis hukmiyah?",
      pilihan: [
        "Najis yang masih berwarna dan berbau",
        "Najis yang wujudnya sudah tidak ada tetapi secara hukum masih najis",
        "Najis yang dimaafkan",
        "Najis kencing bayi",
      ],
      benar: 1,
      pembahasan: "Najis hukmiyah tidak lagi punya warna, bau, dan rasa, tetapi tetap dihukumi najis sampai dibasuh.",
    },
  ],
  terkait: [
    { materi: "thaharah", slug: "istinja" },
  ],
};
