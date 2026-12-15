import type { TopikInput } from "@/lib/schema";

export const perdagangan: TopikInput = {
  materi: "zakat",
  slug: "perdagangan",
  judul: "Zakat Perdagangan",
  deskripsi:
    "Zakat perdagangan: objek yang dizakati, penilaian barang dagangan dengan harga pasar, penggabungan dengan kas, nishab setara emas, dan kadar 2,5 persen.",
  jawabanSingkat:
    "Yang dizakati adalah persediaan barang dagangan ('urudh at-tijarah) yang dinilai dengan harga pasar saat zakat dikeluarkan, digabung dengan kas dan saldo bank. Peralatan usaha tidak dizakati. Nishab disamakan dengan emas (77,5 gram menurut tabel Syafi'i; ulama kontemporer ada yang memakai 85 gram), kadarnya 2,5 persen.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Abdul Wahid Al-Faizin: Zakat Perdagangan dan Cara Menghitungnya",
      keterangan: "Objek, penilaian, penggabungan kas (al-Fiqh al-Manhaji, al-Mughni, al-Bujairimi), nishab.",
      url: "https://islam.nu.or.id/zakat/zakat-perdagangan-dan-cara-menghitungnya-djA4T",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Data harta dagang di akhir haul",
      uraian: "Hitung persediaan barang dagangan dan kas serta saldo bank usaha.",
    },
    {
      judul: "Nilai persediaan dengan harga pasar (grosir)",
      uraian: "Penilaian berdasarkan harga pasar saat zakat dikeluarkan; al-Qardhawi memaknai harga pasar sebagai harga grosir.",
    },
    {
      judul: "Jangan masukkan peralatan usaha",
      uraian: "Perabot dan alat yang dipakai membantu usaha, bukan untuk dijual, tidak dizakati.",
    },
    {
      judul: "Bandingkan nishab, lalu kalikan 2,5 persen",
      uraian: "Jika total mencapai nishab setara 77,5 gram emas (pendapat yang dipakai situs ini), zakatnya 2,5 persen.",
    },
  ],
  kuis: [
    {
      tanya: "Apa yang tidak termasuk objek zakat perdagangan?",
      pilihan: ["Persediaan barang dagangan", "Kas usaha", "Peralatan usaha yang tidak dijual", "Saldo bank usaha"],
      benar: 2,
      pembahasan: "Perabot dan peralatan penunjang tidak dizakati, seberapa pun nilainya.",
    },
    {
      tanya: "Barang dagangan dinilai dengan?",
      pilihan: ["Harga beli", "Harga pasar saat zakat dikeluarkan", "Harga jual eceran tertinggi", "Harga tahun lalu"],
      benar: 1,
      pembahasan: "Berdasarkan harga pasar saat zakat dikeluarkan.",
    },
    {
      tanya: "Kadar zakat perdagangan?",
      pilihan: ["2,5 persen", "5 persen", "10 persen", "1 persen"],
      benar: 0,
      pembahasan: "Sama dengan zakat emas dan perak, 2,5 persen dari total.",
    },
  ],
  terkait: [
    { materi: "zakat", slug: "emas-dan-perak" },
    { materi: "zakat", slug: "kalkulator" },
  ],
};
