import type { TopikInput } from "@/lib/schema";

export const kurban: TopikInput = {
  materi: "penyembelihan-hewan",
  slug: "kurban",
  judul: "Hukum dan Syarat Hewan Kurban",
  deskripsi:
    "Hukum kurban sunnah muakkad menurut mazhab Syafi'i, waktu penyembelihan, umur dan jenis hewan yang sah, hewan yang cacat, dan kurban patungan tujuh orang.",
  jawabanSingkat:
    "Kurban sunnah muakkad bagi Muslim yang baligh, berakal, dan mampu; wajib bila dinazari. Waktunya 10 Dzulhijjah dan hari tasyriq (11-13). Hewan sah: domba 1 tahun (atau berganti gigi), kambing 2 tahun, sapi 2 tahun, unta 5 tahun. Kambing untuk satu orang; unta atau sapi untuk tujuh orang.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online Jatim, Syaifullah: Berikut Ketentuan dalam Berkurban (26 Juni 2021)",
      keterangan: "Hukum, hewan yang sah, hewan cacat, dan waktu penyembelihan.",
      url: "https://jatim.nu.or.id/keislaman/berikut-ketentuan-dalam-berkurban-mjDOn",
    },
    {
      sumber: "NU Online Lampung, Ila Fadilasari: Berikut Syarat dan Ketentuan Hewan Kurban (4 Juni 2024)",
      keterangan: "Perbedaan pendapat tentang hewan yang paling utama, umur hewan, dan hadis Jabir tentang tujuh orang.",
      url: "https://lampung.nu.or.id/syiar/berikut-syarat-dan-ketentuan-hewan-kurban-kElK7",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. Muslim dan lainnya, dari Jabir bin Abdillah (dikutip NU Online; nomor hadis belum dicocokkan)",
      terjemah: "Kami menyembelih kurban bersama Rasulullah SAW pada tahun Hudaibiyah, seekor unta untuk tujuh orang dan seekor sapi untuk tujuh orang.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pastikan mampu",
      uraian: "Mampu berarti punya kelebihan dari kebutuhan hidup diri dan yang wajib dinafkahi pada hari raya dan hari tasyriq.",
    },
    {
      judul: "Pilih hewan yang memenuhi umur",
      uraian: "Domba 1 tahun sempurna (atau sudah berganti gigi); kambing 2 tahun; sapi atau kerbau 2 tahun; unta 5 tahun.",
    },
    {
      judul: "Periksa cacat",
      uraian: "Tidak sah: buta sebelah, pincang, sakit jelas, sangat kurus, telinga terputus, ekor terputus. Tanduk patah atau tanpa tanduk tetap sah.",
    },
    {
      judul: "Sembelih pada waktunya",
      uraian: "Setelah lewat waktu cukup untuk shalat dua rakaat dan dua khutbah ringan dari terbit matahari 10 Dzulhijjah sampai matahari terbenam pada 13 Dzulhijjah. Waktu utama saat matahari setinggi satu tombak.",
    },
  ],
  kuis: [
    {
      tanya: "Hukum kurban menurut mazhab Syafi'i?",
      pilihan: ["Wajib", "Sunnah muakkad", "Mubah", "Makruh"],
      benar: 1,
      pembahasan: "Sunnah muakkad bagi yang mampu; menjadi wajib bila dinazari.",
    },
    {
      tanya: "Seekor sapi mencukupi kurban berapa orang?",
      pilihan: ["Satu", "Tiga", "Tujuh", "Sepuluh"],
      benar: 2,
      pembahasan: "Hadis Jabir: seekor sapi untuk tujuh orang.",
    },
    {
      tanya: "Hewan yang tidak sah dikurbankan?",
      pilihan: ["Bertanduk patah", "Buta sebelah", "Tanpa tanduk", "Berumur dua tahun"],
      benar: 1,
      pembahasan: "Buta sebelah termasuk cacat yang tidak sah; tanduk patah tetap sah.",
    },
  ],
  terkait: [{ materi: "penyembelihan-hewan", slug: "tata-cara" }],
};
