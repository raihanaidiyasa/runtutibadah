import type { TopikInput } from "@/lib/schema";

export const penghasilan: TopikInput = {
  materi: "zakat",
  slug: "penghasilan",
  judul: "Zakat Penghasilan (Profesi)",
  deskripsi:
    "Zakat gaji dan penghasilan profesi menurut mazhab Syafi'i: tidak wajib kecuali mencapai nishab dan genap satu tahun, serta pendapat lain yang berbeda.",
  jawabanSingkat:
    "Menurut empat mazhab termasuk Syafi'i, harta penghasilan (gaji, honor) tidak wajib dizakati kecuali telah mencapai satu nishab dan sempurna satu tahun (haul). Jika gaji disimpan dan mencapai nishab emas (77,5 gram) selama satu tahun, zakatnya 2,5 persen sebagai zakat mal. Ada pendapat kontemporer lain tanpa syarat haul.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online (Bahtsul Masail): Kedudukan Zakat Profesi PNS (16 Januari 2018)",
      keterangan: "Kesepakatan empat mazhab (kutipan Wahbah az-Zuhaili, al-Fiqhul Islami juz III hlm. 1949) bahwa harta penghasilan tidak dizakati kecuali mencapai nishab dan haul.",
      url: "https://nu.or.id/bahtsul-masail/kedudukan-zakat-profesi-pns-ffTYD",
    },
    {
      sumber: "NU Online (Bahtsul Masail): Fasal Zakat Profesi (5 Mei 2014)",
      keterangan: "Pendapat al-Ghazali dan Yusuf al-Qaradhawi: gaji wajib dizakati 2,5 persen tanpa haul, nishab setara 85 gram emas.",
      url: "https://nu.or.id/bahtsul-masail/fasal-zakat-profesi-EgtJw",
    },
    {
      sumber: "NU Online, Muhammad Syamsudin: Uang Simpanan, Apakah Kena Kewajiban Zakat? (13 Juni 2018)",
      keterangan: "Zakat mal berlaku pada harta simpanan emas dan perak yang telah disimpan sekitar satu tahun; kadar 2,5 persen.",
      url: "https://islam.nu.or.id/syariah/uang-simpanan-apakah-kena-kewajiban-zakat-iaIKR",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Kumpulkan penghasilan yang tersisa",
      uraian: "Menurut pendapat yang diikuti situs ini, gaji tidak dizakati per bulan. Yang dihitung adalah harta yang tersimpan.",
    },
    {
      judul: "Cek nishab",
      uraian: "Total harta (tabungan, emas, dan sejenisnya) mencapai nilai 77,5 gram emas.",
    },
    {
      judul: "Cek haul",
      uraian: "Nishab itu dimiliki genap satu tahun hijriah.",
    },
    {
      judul: "Keluarkan 2,5 persen",
      uraian: "Gunakan topik Kalkulator Zakat untuk menghitungnya.",
    },
  ],
  kuis: [
    {
      tanya: "Menurut kesepakatan empat mazhab, kapan harta penghasilan wajib dizakati?",
      pilihan: ["Setiap menerima gaji", "Mencapai nishab dan genap satu tahun", "Setiap bulan Ramadhan", "Tidak pernah"],
      benar: 1,
      pembahasan: "Wahbah az-Zuhaili: tidak ada zakat atas harta penghasilan sampai mencapai nishab dan sempurna haul.",
    },
    {
      tanya: "Nishab emas yang dipakai situs ini?",
      pilihan: ["77,5 gram", "85 gram", "100 gram", "200 gram"],
      benar: 0,
      pembahasan: "Menurut tabel NU Online untuk Syafi'i, Maliki, dan Hanbali.",
    },
    {
      tanya: "Bagaimana pendapat al-Qaradhawi tentang haul pada gaji?",
      pilihan: ["Wajib haul", "Tidak disyaratkan haul", "Wajib dua haul", "Tidak wajib zakat"],
      benar: 1,
      pembahasan: "Menurut kutipan di NU Online, zakat gaji ditunaikan saat diterima sebesar 2,5 persen tanpa haul.",
    },
  ],
  terkait: [
    { materi: "zakat", slug: "emas-dan-perak" },
    { materi: "zakat", slug: "kalkulator" },
  ],
};
