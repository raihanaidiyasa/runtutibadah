import type { TopikInput } from "@/lib/schema";

export const peternakan: TopikInput = {
  materi: "zakat",
  slug: "peternakan",
  judul: "Zakat Peternakan",
  deskripsi:
    "Nishab zakat unta, sapi, dan kambing menurut tabel NU Online dari Qut al-Habib al-Gharib, beserta jumlah dan umur hewan yang dikeluarkan.",
  jawabanSingkat:
    "Zakat peternakan berlaku untuk tiga jenis: unta, sapi, dan kambing. Nishab pertama unta 5 ekor, sapi 30 ekor, kambing 40 ekor. Zakat berupa hewan dengan umur tertentu, bukan uang. Tabel lengkap ada di halaman ini.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online: Nishab Zakat Binatang Ternak dan Jumlah yang Wajib Dikeluarkan (15 Februari 2018)",
      keterangan: "Tabel unta, sapi, kambing; mengutip Muhammad Nawawi ibn Umar, Qut al-Habib al-Gharib hlm. 102-104.",
      url: "https://islam.nu.or.id/syariah/nishab-zakat-binatang-ternak-dan-jumlah-yang-wajib-dikeluarkan-e8y9T",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Tentukan jenis ternak",
      uraian: "Hanya unta, sapi, dan kambing (domba termasuk dalam tabel kambing).",
    },
    {
      judul: "Cocokkan jumlah dengan tabel nishab",
      uraian: "Bandingkan dengan tabel di bawah. Jumlah di antara dua nishab tidak mengubah zakat (waqs).",
    },
    {
      judul: "Keluarkan hewan sesuai umur yang ditentukan",
      uraian: "Contoh: 30 sapi, satu sapi umur 1 tahun; 40 kambing, satu kambing umur 2 tahun atau domba 1 tahun.",
    },
  ],
  kuis: [
    {
      tanya: "Nishab pertama sapi?",
      pilihan: ["5 ekor", "30 ekor", "40 ekor", "60 ekor"],
      benar: 1,
      pembahasan: "30 ekor sapi, zakatnya satu sapi umur 1 tahun.",
    },
    {
      tanya: "Zakat 40 ekor kambing?",
      pilihan: ["Satu kambing umur 2 tahun atau domba umur 1 tahun", "Dua kambing", "Uang 2,5 persen", "Tidak wajib"],
      benar: 0,
      pembahasan: "Menurut tabel NU Online.",
    },
    {
      tanya: "Apa itu waqs?",
      pilihan: [
        "Jumlah hewan di antara dua nishab yang tidak mengubah zakat",
        "Umur hewan",
        "Nama tabel",
        "Haul",
      ],
      benar: 0,
      pembahasan: "Waqs: jumlah ternak di antara nishab; zakat tetap sampai nishab berikutnya.",
    },
  ],
  terkait: [{ materi: "zakat", slug: "kalkulator" }],
};
