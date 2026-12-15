import type { TopikInput } from "@/lib/schema";

export const hajiRukunWajib: TopikInput = {
  materi: "haji",
  slug: "syarat-rukun-wajib",
  judul: "Rukun, Wajib, dan Sunnah Haji",
  deskripsi:
    "Perbedaan rukun haji, wajib haji, dan sunnah haji dalam mazhab Syafi'i, termasuk enam rukun haji dan akibat meninggalkan masing-masing.",
  jawabanSingkat:
    "Mazhab Syafi'i membedakan rukun dan wajib haji. Rukun menentukan sah-tidaknya haji dan tidak bisa diganti dam. Situs ini memakai enam rukun (mengikuti penghitungan MUI): ihram, wukuf di Arafah, tawaf ifadhah, sa'i, tahallul (cukur), dan tertib (berurutan). Meninggalkan wajib haji dibayar dam; hajinya tetap sah.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online: Perbedaan Rukun Haji dan Wajib Haji dalam Mazhab Syafi'i (15 Agustus 2018)",
      keterangan: "Rukun haji menurut Taqrib (empat), Busyral Karim (lima), dan Fathul Mujibil Qarib hlm. 89.",
      url: "https://islam.nu.or.id/syariah/perbedaan-rukun-haji-dan-wajib-haji-dalam-mazhab-syafii-obSd9",
    },
    {
      sumber: "NU Online, Alhafiz Kurniawan: Wajib-Wajib Haji, Mulai Ihram dari Miqat Sampai Cukur (5 Juli 2022)",
      keterangan: "Wajib haji menurut Taqrib dan Sayyid Utsman bin Yahya (Manasik Haji dan Umrah hlm. 14-15); akibat meninggalkan wajib.",
      url: "https://islam.nu.or.id/syariah/wajib-wajib-haji-mulai-ihram-dari-miqat-sampai-cukur-SrKPD",
    },
    {
      sumber: "NU Online: Inilah Sunnah-sunnah Ibadah Haji (16 Agustus 2018)",
      keterangan: "Sunnah haji menurut Taqrib dan catatan Fathul Mujibil Qarib hlm. 91.",
      url: "https://nu.or.id/syariah/inilah-sunnah-sunnah-ibadah-haji-sw32M",
    },
    {
      sumber: "NU Online, Iqbal Syauqi: Inilah Rukun-rukun Haji (27 Juli 2017)",
      keterangan: "Lima rukun haji menurut Fathul Qaribil Mujib beserta waktunya (rukun keenam, tertib, dari Sayyid Utsman bin Yahya).",
      url: "https://islam.nu.or.id/syariah/inilah-rukun-rukun-haji-celAC",
    },
  ],
  dalil: [
    {
      jenis: "kitab",
      rujukan: "Abu Syuja', Taqrib (dikutip NU Online)",
      arab: "وأركان الحج أربعة الإحرام مع النية و الوقوف بعرفة والطواف و السعي بين الصفا والمروة",
      terjemah: "Rukun haji ada empat: ihram beserta niat, wukuf di Arafah, tawaf, dan sa'i antara Shafa dan Marwa.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Ihram (rukun)",
      uraian: "Berniat haji pada miqat zamani dan makani. Dianjurkan mandi, memakai wewangian, shalat dua rakaat, dan memakai pakaian ihram.",
      rukun: true,
    },
    {
      judul: "Wukuf di Arafah (rukun)",
      uraian: "Waktunya sejak zuhur 9 Dzulhijjah sampai subuh 10 Dzulhijjah. Boleh siang sampai sesudah Maghrib atau malam sampai menjelang subuh.",
      rukun: true,
    },
    {
      judul: "Tawaf ifadhah (rukun)",
      uraian: "Mengelilingi Ka'bah tujuh kali, dimulai dari arah Hajar Aswad dengan Ka'bah di sisi kiri.",
      rukun: true,
    },
    {
      judul: "Sa'i (rukun)",
      uraian: "Tujuh kali perjalanan, mulai dari Shafa dan berakhir di Marwa, dilakukan setelah tawaf rukun atau tawaf qudum.",
      rukun: true,
    },
    {
      judul: "Tahallul: cukur atau memendekkan rambut (rukun)",
      uraian: "Dilakukan setelah rangkaian haji. Dalam Taqrib dihitung wajib, dalam Busyral Karim dihitung rukun.",
      rukun: true,
    },
    {
      judul: "Tertib (rukun)",
      uraian: "Rukun-rukun dikerjakan berurutan sebagaimana disebut di atas (Sayyid Utsman bin Yahya memasukkan tertib sebagai rukun).",
      rukun: true,
    },
    {
      judul: "Jaga wajib haji",
      uraian: "Ihram dari miqat, mabit di Muzdalifah, mabit di Mina malam tasyriq, lempar jumrah aqabah, lempar tiga jumrah hari tasyriq, dan menjauhi larangan ihram (daftar Sayyid Utsman bin Yahya).",
    },
  ],
  kuis: [
    {
      tanya: "Apa akibat meninggalkan salah satu rukun haji?",
      pilihan: ["Cukup bayar dam", "Haji tidak sah", "Tidak ada akibat", "Cukup istighfar"],
      benar: 1,
      pembahasan: "Rukun menentukan keabsahan haji dan tidak dapat ditutupi dengan dam.",
    },
    {
      tanya: "Apa akibat meninggalkan salah satu wajib haji?",
      pilihan: ["Haji batal", "Bayar dam, haji tetap sah", "Mengulang haji tahun depan", "Tidak ada"],
      benar: 1,
      pembahasan: "Orang yang meninggalkan wajib haji membayar dam dan hajinya tetap sah.",
    },
    {
      tanya: "Berapa rukun haji yang dipakai situs ini (mengikuti MUI)?",
      pilihan: ["Tiga", "Empat", "Lima", "Enam"],
      benar: 3,
      pembahasan: "Ihram, wukuf, tawaf ifadhah, sa'i, tahallul (cukur), dan tertib.",
    },
  ],
  terkait: [],
};
