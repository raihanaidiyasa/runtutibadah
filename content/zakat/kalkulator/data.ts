import type { TopikInput } from "@/lib/schema";

export const kalkulator: TopikInput = {
  materi: "zakat",
  slug: "kalkulator",
  judul: "Kalkulator Zakat",
  deskripsi:
    "Kalkulator zakat mal 2,5 persen dengan nishab 77,5 gram emas menurut tabel Syafi'i, dan kalkulator zakat fitrah per jiwa dengan ukuran beras yang dapat diubah.",
  jawabanSingkat:
    "Zakat mal wajib bila harta mencapai nishab dan genap satu tahun, kadarnya 2,5 persen. Isi harga emas hari ini dan masukkan total harta. Kalkulator ini alat bantu, bukan fatwa.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online: Nishab Zakat Emas dan Perak",
      keterangan: "Tabel konversi nishab emas 77,50 gram, kadar 2,5 persen.",
      url: "https://islam.nu.or.id/syariah/nishab-zakat-emas-dan-perak-g7Rub",
    },
    {
      sumber: "NU Online, Ulil Hadrawi: Tentang Zakat Fitrah",
      keterangan: "Ukuran satu sha' dan beras 2,5 kg per jiwa.",
      url: "https://islam.nu.or.id/zakat/tentang-zakat-fitrah-RMMQm",
    },
  ],
  dalil: [],
  langkah: [],
  kuis: [],
  terkait: [
    { materi: "zakat", slug: "emas-dan-perak" },
    { materi: "zakat", slug: "zakat-fitrah" },
  ],
};
