import type { TopikInput } from "@/lib/schema";

export const rawatib: TopikInput = {
  materi: "shalat-sunnah",
  slug: "rawatib",
  judul: "Shalat Rawatib",
  deskripsi:
    "Shalat sunnah pengiring shalat fardhu menurut mazhab Syafi'i: 10 rakaat muakkad, rakaat ghairu muakkad, dan hikmahnya menyempurnakan shalat wajib.",
  jawabanSingkat:
    "Shalat rawatib adalah shalat sunnah yang mengiringi shalat fardhu. Yang muakkad (sangat ditekankan) ada 10 rakaat: 2 sebelum Subuh, 2 sebelum Zuhur, 2 sesudah Zuhur, 2 sesudah Maghrib, dan 2 sesudah Isya. Sisanya ghairu muakkad. Rawatib tidak dianjurkan berjamaah.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online: Ini Perbedaan Shalat Sunah Muakkad dan Ghairu Muakkad (17 Februari 2018)",
      keterangan: "Daftar rawatib dari Fathul Mu'in hlm. 158-159 dan 10 rakaat muakkad; hadis Ibnu Umar riwayat al-Bukhari.",
      url: "https://islam.nu.or.id/shalat/ini-perbedaan-shalat-sunah-muakkad-dan-ghairu-muakkad-vhrJS",
    },
    {
      sumber: "NU Online, M. Tatam Wijaya: Keutamaan Shalat Sunnah Rawatib (26 Maret 2020)",
      keterangan: "Pembagian muakkad dan ghairu muakkad; mengutip Asnal Mathalib juz 1 hlm. 202.",
      url: "https://nu.or.id/shalat/keutamaan-shalat-sunnah-rawatib-nhU1V",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. al-Bukhari, dari Ibnu Umar (dikutip NU Online; nomor hadis belum dicocokkan)",
      arab: "حفظت من النبي صلى الله عليه و سلم عشر ركعات ركعتين قبل الظهر وركعتين بعدها وركعتين بعد المغرب في بيته وركعتين بعد العشاء في بيته وركعتين قبل صلاة الصبح",
      terjemah:
        "Aku menghafal dari Nabi SAW sepuluh rakaat: dua rakaat sebelum Zuhur, dua rakaat sesudahnya, dua rakaat sesudah Maghrib di rumahnya, dua rakaat sesudah Isya di rumahnya, dan dua rakaat sebelum Subuh.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pilih rawatib sesuai waktu shalat fardhu",
      uraian:
        "Muakkad: 2 sebelum Subuh, 2 sebelum Zuhur, 2 sesudah Zuhur, 2 sesudah Maghrib, 2 sesudah Isya. Total 10 rakaat.",
    },
    {
      judul: "Niatkan sebagai rawatib qabliyah atau ba'diyah",
      uraian:
        "Niat dalam hati bersamaan takbiratul ihram, misalnya sunnah qabliyah Subuh dua rakaat karena Allah. Kerjakan dua rakaat dengan satu salam.",
    },
    {
      judul: "Kerjakan sendiri, bukan berjamaah",
      uraian: "Menurut NU Online, shalat rawatib adalah shalat sunnah yang tidak dianjurkan berjamaah.",
    },
    {
      judul: "Tambahkan yang ghairu muakkad bila sempat",
      uraian:
        "Contohnya tambahan 2 rakaat sebelum dan sesudah Zuhur, 4 rakaat sebelum Ashar, 2 rakaat sebelum Maghrib, dan 2 rakaat sebelum Isya (Asnal Mathalib). Fathul Mu'in menyebut 4 rakaat sebelum Ashar, 4 sebelum dan sesudah Zuhur, 2 sesudah Maghrib, 2 sebelum dan sesudah Isya, dan 2 sebelum Subuh.",
    },
  ],
  kuis: [
    {
      tanya: "Berapa jumlah rakaat rawatib muakkad?",
      pilihan: ["8 rakaat", "10 rakaat", "12 rakaat", "20 rakaat"],
      benar: 1,
      pembahasan: "NU Online mengutip Fathul Mu'in dan Asnal Mathalib: rawatib muakkad berjumlah 10 rakaat.",
    },
    {
      tanya: "Rawatib muakkad yang termasuk shalat Ashar adalah?",
      pilihan: ["2 rakaat sebelum Ashar", "4 rakaat sebelum Ashar", "Tidak ada", "2 rakaat sesudah Ashar"],
      benar: 2,
      pembahasan: "Dalam daftar 10 rakaat muakkad tidak ada rawatib Ashar; 4 rakaat sebelum Ashar termasuk ghairu muakkad.",
    },
    {
      tanya: "Bagaimana hukum berjamaah untuk shalat rawatib?",
      pilihan: ["Wajib", "Tidak dianjurkan", "Sunnah muakkad", "Makruh tahrim"],
      benar: 1,
      pembahasan: "NU Online menyebut rawatib sebagai shalat sunnah yang tidak dianjurkan berjamaah.",
    },
  ],
  terkait: [
    { materi: "shalat-wajib", slug: "tata-cara-dan-bacaan" },
    { materi: "shalat-sunnah", slug: "tahajud" },
  ],
};
