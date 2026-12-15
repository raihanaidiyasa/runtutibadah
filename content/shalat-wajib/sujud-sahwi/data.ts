import type { TopikInput } from "@/lib/schema";

export const sujudSahwi: TopikInput = {
  materi: "shalat-wajib",
  slug: "sujud-sahwi",
  judul: "Sujud Sahwi",
  deskripsi:
    "Kapan sujud sahwi dilakukan, bagaimana tata caranya menurut mazhab Syafi'i, dan apa yang dilakukan saat lupa atau ragu jumlah rakaat shalat.",
  jawabanSingkat:
    "Sujud sahwi dilakukan sebelum salam dengan dua kali sujud, dengan duduk iftirasy di antara keduanya dan duduk tawarruk setelah sujud kedua hingga salam. Bila ragu jumlah rakaat, tetapkan bilangan yang terkecil, sempurnakan shalat, lalu sujud sahwi. Sunnah ab'ad yang terlewat, seperti qunut Subuh, juga diganti dengan sujud sahwi.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online Jabar: Lupa Jumlah Rakaat saat Shalat? Ini Panduan Lengkap dan Tata Cara Sujud Sahwi (29 November 2025)",
      keterangan: "Ragu jumlah rakaat dan tata cara sujud sahwi; mengutip Fathul Qarib hlm. 16 dan Raudhatut Thalibin juz I hlm. 315.",
      url: "https://jabar.nu.or.id/ubudiyah/lupa-jumlah-rakaat-saat-shalat-ini-panduan-lengkap-dan-tata-cara-sujud-sahwi-J72vX",
    },
    {
      sumber: "NU Online, Ahmad Dirgahayu Hidayat: Tata Cara Pelaksanaan Shalat Fardhu Lima Waktu (21 Juli 2021)",
      keterangan: "Qunut Subuh sebagai sunnah ab'ad yang diganti sujud sahwi bila lupa.",
      url: "https://islam.nu.or.id/syariah/tata-cara-pelaksanaan-shalat-fardhu-lima-waktu-HiNmU",
    },
  ],
  dalil: [],
  langkah: [
    {
      judul: "Tetapkan bilangan terkecil bila ragu rakaat",
      uraian:
        "Contoh: ragu apakah sudah tiga atau empat rakaat pada shalat Zuhur, tetapkan tiga rakaat lalu sempurnakan menjadi empat.",
    },
    {
      judul: "Selesaikan shalat sampai tasyahud akhir, jangan salam dulu",
      uraian: "Sujud sahwi dilakukan sebelum salam.",
    },
    {
      judul: "Sujud dua kali",
      uraian:
        "Di antara dua sujud, duduk iftirasy (seperti duduk tasyahud awal: telapak kaki kanan ditegakkan, telapak kaki kiri dibaringkan).",
      bacaan: {
        judul: "Bacaan khusus (sebagian riwayat)",
        arab: "سُبْحَانَ مَنْ لَا يَنَامُ وَلَا يَسْهُو",
        latin: "Subḥāna man lā yanāmu wa lā yashu.",
        arti: "Mahasuci Allah Zat yang tidak tidur dan tidak lupa.",
      },
    },
    {
      judul: "Duduk tawarruk sampai salam",
      uraian:
        "Setelah sujud kedua hingga salam, duduk seperti tasyahud akhir: telapak kaki kiri diselipkan ke bawah kaki kanan, telapak kaki kanan ditegakkan. Ulama Syafi'iyah tidak menetapkan bacaan khusus, jadi dzikir sama seperti sujud shalat pada umumnya.",
    },
  ],
  kuis: [
    {
      tanya: "Kapan sujud sahwi dilakukan?",
      pilihan: ["Setelah salam", "Sebelum salam", "Sebelum takbiratul ihram", "Setelah wirid"],
      benar: 1,
      pembahasan: "Menurut Imam an-Nawawi yang dikutip NU Online, sujud sahwi dilakukan sebelum salam dengan dua sujud.",
    },
    {
      tanya: "Ragu apakah sudah tiga atau empat rakaat. Apa yang ditetapkan?",
      pilihan: ["Tiga rakaat", "Empat rakaat", "Ulang shalat", "Batal"],
      benar: 0,
      pembahasan: "Tetapkan bilangan terkecil (tiga), sempurnakan menjadi empat rakaat, lalu sujud sahwi sebelum salam.",
    },
    {
      tanya: "Duduk di antara dua sujud sahwi dilakukan dengan cara?",
      pilihan: ["Iftirasy", "Tawarruk", "Bersila", "Berdiri"],
      benar: 0,
      pembahasan: "Iftirasy di antara dua sujud; setelah sujud kedua sampai salam, tawarruk.",
    },
    {
      tanya: "Bila lupa membaca qunut Subuh, apa yang disunnahkan?",
      pilihan: ["Mengulang shalat", "Sujud sahwi", "Mengqadha", "Tidak ada"],
      benar: 1,
      pembahasan: "Qunut Subuh sunnah ab'ad menurut ulama Syafi'iyah; bila terlewat diganti sujud sahwi.",
    },
  ],
  terkait: [{ materi: "shalat-wajib", slug: "tata-cara-dan-bacaan" }],
};
