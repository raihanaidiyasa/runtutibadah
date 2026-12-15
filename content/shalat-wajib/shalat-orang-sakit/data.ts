import type { TopikInput } from "@/lib/schema";

export const shalatOrangSakit: TopikInput = {
  materi: "shalat-wajib",
  slug: "shalat-orang-sakit",
  judul: "Shalat bagi Orang Sakit",
  deskripsi:
    "Tata cara shalat orang sakit menurut mazhab Syafi'i: berdiri, duduk (termasuk di kursi), berbaring, isyarat kepala dan mata, dan kewajiban selama akal sehat.",
  jawabanSingkat:
    "Orang sakit tetap wajib shalat selama akalnya sehat. Urutannya: berdiri; bila tidak mampu karena kesulitan berat, duduk (iftirasy lebih utama); bila tidak mampu, berbaring miring menghadap kiblat; bila tidak mampu, terlentang. Ruku' dan sujud dilakukan sesuai kemampuan, lalu dengan isyarat kepala (sujud lebih rendah), isyarat mata, hingga di dalam hati.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online: Tata Cara Shalat dengan Posisi Duduk di Kursi (16 April 2020)",
      keterangan: "Batas kesulitan berat dan ketentuan shalat duduk di kursi; mengutip Busyra al-Karim hlm. 200.",
      url: "https://islam.nu.or.id/syariah/tata-cara-shalat-dengan-posisi-duduk-di-kursi-FF2PM",
    },
    {
      sumber: "NU Online, Zainuddin Lubis: Apakah Orang Sakit Lumpuh Tetap Wajib Shalat? (20 Desember 2023)",
      keterangan: "Kewajiban selama berakal, urutan posisi, dan isyarat; mengutip al-Majmu' Syarah al-Muhadzdzab jil. 4 hlm. 201 dan 206.",
      url: "https://islam.nu.or.id/syariah/apakah-orang-sakit-lumpuh-tetap-wajib-shalat-V4VYX",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. Bukhari, dari Imran bin Hushain (dikutip NU Online; nomor hadis belum dicocokkan)",
      arab: "صَلِّ قَائِمًا فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ",
      terjemah: "Shalatlah dengan berdiri; bila tidak mampu maka dengan duduk; dan bila tidak mampu maka dengan tidur miring.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "quran",
      rujukan: "QS. Al-Baqarah [2]: 286 (dikutip NU Online)",
      arab: "لا يُكَلِّفُ اللَّهُ نَفْسًا إِلا وُسْعَهَا",
      terjemah: "Allah tidak membebani seseorang kecuali sesuai batas kemampuannya.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Mulai dengan berdiri bila mampu",
      uraian: "Selama masih mampu berdiri tanpa kesulitan berat, berdirilah. Tidak cukup kesulitan ringan.",
    },
    {
      judul: "Duduk bila berdiri menimbulkan kesulitan berat",
      uraian:
        "Kesulitan berat ialah yang pada umumnya tidak tertahankan, walau belum sampai batas uzur tayamum, misalnya kepala berputar atau khawatir penyakit bertambah atau lambat sembuh. Posisi duduk bebas, iftirasy (seperti tasyahud awal) lebih utama. Duduk di kursi diperbolehkan.",
    },
    {
      judul: "Ruku' dan sujud sesuai kemampuan",
      uraian:
        "Bila mampu ruku' dan sujud sempurna, wajib dilakukan; tidak cukup membungkuk di kursi. Bila tidak mampu turun dari kursi tetapi mampu sujud di lantai, wajib duduk di lantai. Bila tidak mampu, ruku' cukup dengan menundukkan kepala, sujud sedikit lebih rendah.",
    },
    {
      judul: "Berbaring bila tidak mampu duduk",
      uraian:
        "Berbaring miring menghadap kiblat dengan wajah dan bagian depan tubuh; bila sulit, terlentang dengan kepala ditopang bantal menghadap kiblat. Ruku' dan sujud sesuai kemampuan.",
    },
    {
      judul: "Gunakan isyarat bila perlu",
      uraian:
        "Isyarat kepala (sujud lebih rendah dari ruku'); bila tidak mampu, isyarat mata; bila tidak mampu sama sekali, rukun dan sunnah dilakukan dalam hati, dengan dzikir lisan bila bisa.",
    },
  ],
  kuis: [
    {
      tanya: "Apakah orang sakit yang masih sadar tetap wajib shalat?",
      pilihan: ["Tidak, gugur", "Ya, selama akalnya sehat", "Hanya Subuh", "Hanya bila sembuh"],
      benar: 1,
      pembahasan: "Shalat tidak gugur selama akal masih ada, meskipun hanya dijalankan di dalam hati.",
    },
    {
      tanya: "Posisi duduk yang lebih utama bagi yang shalat sambil duduk?",
      pilihan: ["Tawarruk", "Iftirasy", "Bersila", "Berlutut"],
      benar: 1,
      pembahasan: "Ulama tidak membatasi posisi duduk, tetapi iftirasy (seperti tasyahud awal) lebih utama.",
    },
    {
      tanya: "Orang di kursi masih mampu ruku' dan sujud sempurna. Apa yang wajib dilakukan?",
      pilihan: ["Cukup membungkuk", "Ruku' dan sujud sempurna", "Cukup isyarat mata", "Meninggalkan shalat"],
      benar: 1,
      pembahasan: "Ruku' dan sujud tidak cukup dengan isyarat bila masih mampu melakukannya sebagaimana mestinya.",
    },
    {
      tanya: "Dalam isyarat, bagaimana posisi sujud dibanding ruku'?",
      pilihan: ["Sama", "Sedikit lebih rendah", "Lebih tinggi", "Tidak ada bedanya"],
      benar: 1,
      pembahasan: "Isyarat sujud dibuat sedikit lebih rendah daripada isyarat ruku'.",
    },
  ],
  terkait: [{ materi: "shalat-wajib", slug: "syarat-dan-rukun" }],
};
