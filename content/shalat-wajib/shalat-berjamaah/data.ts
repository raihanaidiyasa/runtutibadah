import type { TopikInput } from "@/lib/schema";

export const berjamaah: TopikInput = {
  materi: "shalat-wajib",
  slug: "shalat-berjamaah",
  judul: "Shalat Berjamaah",
  deskripsi:
    "Keutamaan shalat berjamaah dan sebelas syarat menjadi makmum menurut mazhab Syafi'i: niat, posisi, jarak, mengikuti imam, dan syarat imam.",
  jawabanSingkat:
    "Shalat berjamaah lebih utama 27 derajat dibanding shalat sendirian. Makmum harus berniat mengikuti imam, tidak berdiri di depan imam, mengetahui gerak imam, berkumpul dengan imam di satu masjid atau dalam jarak sekitar 300 hasta, urutan shalatnya sama, dan mengikuti imam. Imam tidak boleh seorang makmum dan tidak boleh ummi.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online Lampung, Yudi Prayoga: Syarat Menjadi Makmum Shalat yang Baik (13 November 2022)",
      keterangan: "Keutamaan jamaah dan sebelas syarat makmum beserta penjelasannya.",
      url: "https://lampung.nu.or.id/syiar/syarat-menjadi-makmum-shalat-yang-baik-qLTFY",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. Bukhari no. 645 dan Muslim no. 650",
      arab: "صلاة الجماعة أفضل من صلاة الفذ بسبع وعشرين درجة",
      terjemah: "Shalat berjamaah lebih utama 27 derajat dibanding shalat sendirian.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Niat mengikuti imam",
      uraian: "Makmum wajib berniat mengikuti imam atau berniat berjamaah. Dalam lafal niat, tambahkan 'ma'muman' sebelum 'lillahi ta'ala'.",
      rukun: true,
    },
    {
      judul: "Berdiri di tempat yang benar",
      uraian: "Makmum tidak boleh lebih ke depan daripada imam dalam hal tempat.",
    },
    {
      judul: "Berkumpul dengan imam",
      uraian: "Imam dan makmum berada dalam satu masjid, atau bila di luar masjid dalam jarak kira-kira 300 hasta.",
    },
    {
      judul: "Ketahui perpindahan gerakan imam",
      uraian: "Makmum harus mengetahui rangkaian perbuatan imam.",
    },
    {
      judul: "Ikuti imam dan samakan urutan shalat",
      uraian:
        "Shalat imam dan makmum harus sama urutannya, makmum tidak boleh meninggalkan sunnah imam yang tampak buruk bila tidak diikuti, dan harus mengikuti imam.",
    },
  ],
  checklist: [
    {
      judul: "Checklist syarat menjadi makmum",
      items: [
        "Tidak mengetahui bahwa shalat imam batal karena hadats atau lainnya",
        "Tidak meyakini shalat imam wajib diulang",
        "Imam bukan seorang makmum",
        "Imam bukan ummi (bacaannya baik)",
        "Makmum tidak berada di depan imam dalam tempat",
        "Makmum mengetahui perpindahan gerakan imam",
        "Berkumpul di satu masjid atau dalam jarak sekitar 300 hasta",
        "Makmum berniat mengikuti imam atau berjamaah",
        "Urutan shalat imam dan makmum sama",
        "Tidak meninggalkan sunnah imam yang tampak buruk bila ditinggalkan",
        "Mengikuti imam",
      ],
    },
  ],
  kuis: [
    {
      tanya: "Berapa derajat keutamaan shalat berjamaah dibanding sendirian menurut hadis yang dikutip?",
      pilihan: ["7", "17", "27", "37"],
      benar: 2,
      pembahasan: "Hadis menyebut 27 derajat.",
    },
    {
      tanya: "Boleh makmum berdiri di depan imam?",
      pilihan: ["Boleh", "Tidak boleh", "Boleh bila sempit", "Boleh pada Subuh"],
      benar: 1,
      pembahasan: "Salah satu syarat makmum: tidak melebihi tempat berdiri imam.",
    },
    {
      tanya: "Seseorang tidak tahu dua orang yang shalat mana imam dan mana makmum. Apa yang dilakukan?",
      pilihan: ["Mengikuti salah satunya", "Berijtihad menentukan imam lebih dulu", "Menunggu", "Shalat tanpa makmum"],
      benar: 1,
      pembahasan: "Dilarang mengikuti salah satunya tanpa berijtihad, karena imam tidak boleh seorang makmum.",
    },
    {
      tanya: "Di luar masjid, jarak imam dan makmum maksimal?",
      pilihan: ["Satu shaf", "Sekitar 300 hasta", "Sekitar 3 km", "Tidak terbatas"],
      benar: 1,
      pembahasan: "Syaratnya: berkumpul di satu masjid atau dalam jarak kira-kira 300 hasta.",
    },
  ],
  terkait: [
    { materi: "shalat-wajib", slug: "shalat-jumat" },
    { materi: "shalat-wajib", slug: "tata-cara-dan-bacaan" },
  ],
};
