import type { TopikInput } from "@/lib/schema";

export const emasDanPerak: TopikInput = {
  materi: "zakat",
  slug: "emas-dan-perak",
  judul: "Zakat Emas dan Perak",
  deskripsi:
    "Nishab, haul, dan kadar 2,5 persen zakat emas dan perak menurut mazhab Syafi'i, termasuk perbedaan konversi gram dan hukum perhiasan.",
  jawabanSingkat:
    "Zakat emas dan perak wajib bila mencapai nishab dan haul (satu tahun hijriah), kadarnya 2,5 persen. Nishab emas 20 dinar dan perak 200 dirham. Menurut tabel NU Online untuk Syafi'i, Maliki, dan Hanbali: 77,50 gram emas dan 543,35 gram perak. Sebagian ulama memakai angka lain (misalnya 85 dan 595 gram).",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online: Nishab Zakat Emas dan Perak",
      keterangan: "Hikmah (Asna al-Mathalib jilid 5 hlm. 74), hadis Abu Dawud, tabel konversi, perhiasan.",
      url: "https://islam.nu.or.id/syariah/nishab-zakat-emas-dan-perak-g7Rub",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. Abu Dawud (dikutip NU Online; nomor hadis belum dicocokkan)",
      terjemah:
        "Jika engkau memiliki perak 200 dirham dan telah mencapai haul, maka darinya wajib zakat 5 dirham. Untuk emas, engkau tidak wajib menzakatinya kecuali telah mencapai 20 dinar, maka darinya wajib zakat setengah dinar, lalu dalam setiap kelebihannya dizakati sesuai prosentasenya.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Cek kepemilikan penuh dan haul",
      uraian: "Emas atau perak sudah mencapai nishab dan genap satu tahun hijriah.",
    },
    {
      judul: "Bandingkan dengan nishab",
      uraian:
        "Nishab emas murni 20 dinar atau mitsqal; perak 200 dirham. Konversi gram berbeda antar ulama; lihat tabel di bawah.",
    },
    {
      judul: "Kalikan 2,5 persen",
      uraian: "Zakat = 2,5 persen dari seluruh emas atau perak (sama dengan 5 dirham dari 200 dirham, atau setengah dinar dari 20 dinar).",
    },
  ],
  kuis: [
    {
      tanya: "Kadar zakat emas dan perak?",
      pilihan: ["2,5 persen", "5 persen", "10 persen", "20 persen"],
      benar: 0,
      pembahasan: "5 dirham dari 200 dirham dan setengah dinar dari 20 dinar adalah 2,5 persen.",
    },
    {
      tanya: "Perhiasan emas yang dipakai wanita secara halal menurut artikel ini?",
      pilihan: ["Wajib zakat menurut semua mazhab", "Tidak wajib kecuali menurut Hanafi", "Wajib setiap bulan", "Haram"],
      benar: 1,
      pembahasan: "Artikel mengutip Ibnu 'Abidin: tidak ada kewajiban zakat kecuali menurut mazhab Hanafi.",
    },
    {
      tanya: "Nishab emas menurut tabel NU Online untuk Syafi'i, Maliki, Hanbali?",
      pilihan: ["77,50 gram", "85 gram", "107,75 gram", "90,5 gram"],
      benar: 0,
      pembahasan: "Sumber tabel: konversi 20 mitsqal; 85 gram versi Wahbah Zuhaili.",
    },
  ],
  terkait: [
    { materi: "zakat", slug: "perdagangan" },
    { materi: "zakat", slug: "kalkulator" },
  ],
};
