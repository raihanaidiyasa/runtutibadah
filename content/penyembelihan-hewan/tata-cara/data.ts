import type { TopikInput } from "@/lib/schema";

export const tataCaraMenyembelih: TopikInput = {
  materi: "penyembelihan-hewan",
  slug: "tata-cara",
  judul: "Tata Cara Menyembelih Hewan Kurban",
  deskripsi:
    "Tata cara menyembelih hewan kurban menurut LBM NU Lampung dengan rujukan Tausyikh ala Ibni Qasim: pisau tajam, kiblat, basmalah, takbir, dan memotong hulqum serta mari'.",
  jawabanSingkat:
    "Siapkan pisau tajam dan hadapkan hewan ke kiblat. Baca basmalah, shalawat, takbir tiga kali, dan doa kurban. Potong leher dengan menggesek cepat, mengenai hulqum (saluran napas) dan mari' (saluran makanan), sebaiknya sekali gesek.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online Lampung, Agus Mahfudz (LBM NU Lampung): Cara Menyembelih Hewan Kurban (27 Agustus 2017)",
      keterangan: "Urutan penyembelihan; mengutip Syekh Nawawi Banten, Tausyikh ala Ibni Qasim hlm. 427.",
      url: "https://lampung.nu.or.id/warta/cara-menyembelih-hewan-kurban-5PEPd",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Siapkan pisau tajam dan arahkan ke kiblat",
      uraian: "Pisau tajam agar tidak menyakiti hewan. Hewan dihadapkan ke arah kiblat.",
    },
    {
      judul: "Baca basmalah, shalawat, takbir tiga kali, dan doa kurban",
      uraian: "Contohnya dari Tausyikh ala Ibni Qasim. Bila menyembelih kurban orang lain, doanya memakai 'min fulan' (sebut nama).",
    },
    {
      judul: "Potong leher dengan gesekan cepat",
      uraian: "Digesek, bukan dibacokkan. Fokus pada hulqum (saluran napas) dan mari' (saluran makanan).",
    },
    {
      judul: "Usahakan sekali gesek",
      uraian:
        "Jika pisau terangkat, tumpul lalu diganti, jatuh, atau dibalik, sisa potongan harus segera dilanjutkan agar hewan halal. Jika jeda lama, disyaratkan hewan masih memiliki hayatun mustaqirrah saat memulai potongan kedua.",
    },
  ],
  kuis: [
    {
      tanya: "Bagian mana yang dipotong saat menyembelih?",
      pilihan: ["Hulqum dan mari'", "Tulang leher", "Seluruh kepala", "Kaki depan"],
      benar: 0,
      pembahasan: "Hulqum (saluran napas) dan mari' (saluran makanan).",
    },
    {
      tanya: "Cara memotong yang benar?",
      pilihan: ["Dibacokkan", "Digesek cepat", "Ditusuk", "Dipukul"],
      benar: 1,
      pembahasan: "Digesek dengan cepat, bukan dibacokkan.",
    },
    {
      tanya: "Apa itu hayatun mustaqirrah?",
      pilihan: [
        "Kehidupan stabil: pandangan, suara, dan gerakan yang wajar",
        "Nama pisau",
        "Doa kurban",
        "Umur hewan",
      ],
      benar: 0,
      pembahasan: "Sebagian ulama menjelaskannya sebagai hewan yang jika dibiarkan akan bertahan hidup satu atau dua hari.",
    },
  ],
  terkait: [{ materi: "penyembelihan-hewan", slug: "kurban" }],
};
