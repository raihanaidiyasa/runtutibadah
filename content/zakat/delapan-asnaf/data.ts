import type { TopikInput } from "@/lib/schema";

export const delapanAsnaf: TopikInput = {
  materi: "zakat",
  slug: "delapan-asnaf",
  judul: "Delapan Asnaf Penerima Zakat",
  deskripsi:
    "Delapan golongan yang berhak menerima zakat menurut QS At-Taubah ayat 60: fakir, miskin, amil, mualaf, riqab, gharim, fi sabilillah, dan ibnu sabil.",
  jawabanSingkat:
    "Penerima zakat (mustahik) ada delapan golongan: fakir, miskin, amil zakat, mualaf, memerdekakan hamba sahaya (riqab), orang berutang (gharim), fi sabilillah, dan ibnu sabil (musafir). Menurut artikel NU Online, mazhab Syafi'i mewajibkan pembagian kepada semua golongan yang ada; tiga mazhab lain tidak mewajibkan pemerataan.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Muhammad Tholhah al Fayyadl: Haruskah Kita Membayarkan Zakat ke Mustahik Secara Merata?",
      keterangan: "Delapan golongan dan perbedaan mazhab soal pemerataan.",
      url: "https://islam.nu.or.id/bahtsul-masail/haruskah-kita-membayarkan-zakat-ke-mustahik-secara-merata-bvf4R",
    },
  ],
  dalil: [
    {
      jenis: "quran",
      rujukan: "QS At-Taubah [9]: 60 (dikutip NU Online)",
      arab: "إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاء وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللّهِ وَابْنِ السَّبِيلِ فَرِيضَةً مِّنَ اللّهِ وَاللّهُ عَلِيمٌ حَكِيمٌ",
      terjemah:
        "Sesungguhnya zakat itu hanyalah untuk orang fakir, orang miskin, petugas amil zakat, orang yang baru masuk Islam (mualaf), memerdekakan hamba sahaya, membebaskan orang yang berutang, berjuang di jalan Allah (fi sabilillah), dan orang yang sedang dalam perjalanan (ibnu sabil), sebagai kewajiban dari Allah. Allah Maha Mengetahui, Mahabijaksana.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Kenali delapan golongan",
      uraian: "Fakir, miskin, amil, mualaf, riqab, gharim, fi sabilillah, ibnu sabil.",
    },
    {
      judul: "Salurkan hanya kepada golongan tersebut",
      uraian: "Menyalurkan zakat kepada selain delapan golongan itu tidak sah.",
    },
    {
      judul: "Bila membagi sendiri, bagi ke golongan yang ada",
      uraian: "Menurut mazhab Syafi'i (artikel NU Online) zakat dibagikan kepada seluruh golongan yang ada. Bisa juga melalui amil.",
    },
  ],
  kuis: [
    {
      tanya: "Berapa golongan penerima zakat?",
      pilihan: ["Lima", "Tujuh", "Delapan", "Sepuluh"],
      benar: 2,
      pembahasan: "QS At-Taubah ayat 60 menyebut delapan golongan.",
    },
    {
      tanya: "Siapa ibnu sabil?",
      pilihan: ["Orang berutang", "Musafir yang kesulitan", "Petugas zakat", "Hamba sahaya"],
      benar: 1,
      pembahasan: "Orang yang sedang dalam perjalanan.",
    },
    {
      tanya: "Pendapat tiga mazhab selain Syafi'i tentang pemerataan?",
      pilihan: ["Wajib merata", "Tidak wajib merata", "Haram merata", "Harus satu golongan"],
      benar: 1,
      pembahasan: "Hanafi, Maliki, dan Hanbali tidak mewajibkan pembagian merata ke delapan golongan.",
    },
  ],
  terkait: [{ materi: "zakat", slug: "zakat-fitrah" }],
};
