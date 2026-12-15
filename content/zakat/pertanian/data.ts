import type { TopikInput } from "@/lib/schema";

export const pertanian: TopikInput = {
  materi: "zakat",
  slug: "pertanian",
  judul: "Zakat Pertanian",
  deskripsi:
    "Zakat pertanian: tanaman yang dizakati, syarat, nishab lima wasaq, dan kadar 5 persen untuk pengairan berbayar serta 10 persen untuk pengairan gratis.",
  jawabanSingkat:
    "Zakat pertanian khusus untuk tanaman makanan pokok yang dapat disimpan (biji-bijian) dan buah kurma serta anggur. Nishabnya lima wasaq. Kadarnya 10 persen untuk pengairan gratis (hujan) dan 5 persen untuk pengairan berbayar.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Muhammad Syamsudin: Cara Menghitung Zakat Pertanian Tanaman Pangan",
      keterangan: "Objek, syarat, nishab lima wasaq, konversi berat (Fathul Qadir fi 'Ajaibil Maqadir hlm. 20-21).",
      url: "https://islam.nu.or.id/syariah/cara-menghitung-zakat-pertanian-tanaman-pangan-yLbaF",
    },
    {
      sumber: "NU Online, Muhammad Syamsudin: Tiga Jenis Zakat Pertanian dan Cara Menunaikannya",
      keterangan: "Kadar 5 persen (pengairan berbayar) dan 10 persen (pengairan gratis).",
      url: "https://islam.nu.or.id/syariah/tiga-jenis-zakat-pertanian-dan-cara-menunaikannya-QyJ7i",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "Dikutip NU Online (perawi belum dicatat; belum dicocokkan)",
      arab: "ليس فيما دون خمسة أوسق من التمر صدقة",
      terjemah: "Tidak ada zakat untuk sesuatu yang kurang dari lima wasaq kurma.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Cek jenis tanaman",
      uraian: "Dibudidayakan manusia, makanan pokok yang bisa disimpan, dan sudah keras serta siap disimpan dalam kondisi kering.",
    },
    {
      judul: "Bandingkan hasil panen dengan lima wasaq",
      uraian: "Satu wasaq = 60 sha', satu sha' = 4 mud. Konversi berat berbeda per tanaman; contoh di bawah.",
    },
    {
      judul: "Tentukan jenis pengairan",
      uraian: "Tadah hujan atau gratis: 10 persen. Pengairan berbayar: 5 persen.",
    },
    {
      judul: "Keluarkan saat panen",
      uraian: "Zakat tanaman dikeluarkan saat hasil panen telah kering dan siap disimpan.",
    },
  ],
  kuis: [
    {
      tanya: "Nishab zakat pertanian?",
      pilihan: ["Lima wasaq", "Sepuluh wasaq", "Satu wasaq", "85 gram emas"],
      benar: 0,
      pembahasan: "Berdasarkan sabda Nabi tentang lima wasaq kurma.",
    },
    {
      tanya: "Kadar zakat tanaman yang diairi hujan?",
      pilihan: ["2,5 persen", "5 persen", "10 persen", "20 persen"],
      benar: 2,
      pembahasan: "Pengairan gratis 10 persen, pengairan berbayar 5 persen.",
    },
    {
      tanya: "Satu wasaq sama dengan berapa sha'?",
      pilihan: ["4", "30", "60", "100"],
      benar: 2,
      pembahasan: "Satu wasaq 60 sha', satu sha' 4 mud.",
    },
  ],
  terkait: [{ materi: "zakat", slug: "kalkulator" }],
};
