import type { TopikInput } from "@/lib/schema";

export const istisqa: TopikInput = {
  materi: "shalat-sunnah",
  slug: "istisqa",
  judul: "Shalat Istisqa",
  deskripsi:
    "Shalat istisqa (minta hujan) menurut mazhab Syafi'i: dua rakaat seperti shalat id, khutbah dengan istighfar sebagai pengganti takbir, dan perbanyak doa.",
  jawabanSingkat:
    "Istisqa dikerjakan dua rakaat seperti shalat id: tujuh takbir di rakaat pertama dan lima di rakaat kedua. Khutbah dua kali atau sekali; setelah shalat lebih utama. Khatib beristighfar sembilan kali sebelum khutbah pertama dan tujuh kali sebelum khutbah kedua, serta memperbanyak doa.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Alhafiz K: Tata Cara Shalat Istisqa atau Meminta Hujan",
      keterangan: "Mengutip al-Muqaddimah al-Hadhramiyyah dan Busyral Karim juz II hlm. 365-366.",
      url: "https://islam.nu.or.id/shalat/tata-cara-shalat-istisqa-atau-meminta-hujan-mL057",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Shalat dua rakaat seperti shalat id",
      uraian: "Rakaat pertama takbir tujuh kali sebelum Al-Fatihah; rakaat kedua takbir lima kali sebelum Al-Fatihah.",
    },
    {
      judul: "Khutbah dua kali atau sekali",
      uraian: "Khutbah setelah shalat lebih utama karena itu yang lebih sering dilakukan Rasulullah SAW (menurut Busyral Karim).",
    },
    {
      judul: "Istighfar sebagai pengganti takbir",
      uraian: "Sembilan kali sebelum khutbah pertama dan tujuh kali sebelum khutbah kedua.",
    },
    {
      judul: "Perbanyak doa",
      uraian: "Khatib berdoa dengan lantang; setelah lewat sepertiga khutbah kedua menghadap kiblat. Pakaian diputar menurut kitab yang dikutip.",
    },
  ],
  kuis: [
    {
      tanya: "Istisqa mirip shalat apa?",
      pilihan: ["Jumat", "Id", "Jenazah", "Tahajud"],
      benar: 1,
      pembahasan: "Dua rakaat seperti shalat id berikut takbirnya.",
    },
    {
      tanya: "Bacaan pengganti takbir dalam khutbah istisqa?",
      pilihan: ["Tasbih", "Istighfar", "Shalawat", "Tahlil"],
      benar: 1,
      pembahasan: "Khatib beristighfar sembilan kali dan tujuh kali pada awal dua khutbah.",
    },
    {
      tanya: "Berapa takbir pada rakaat kedua?",
      pilihan: ["Tiga", "Lima", "Tujuh", "Sembilan"],
      benar: 1,
      pembahasan: "Lima takbir di rakaat kedua, tujuh di rakaat pertama.",
    },
  ],
  terkait: [{ materi: "shalat-sunnah", slug: "idul-fitri-dan-idul-adha" }],
};
