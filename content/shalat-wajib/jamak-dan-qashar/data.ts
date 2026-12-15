import type { TopikInput } from "@/lib/schema";

export const jamakQashar: TopikInput = {
  materi: "shalat-wajib",
  slug: "jamak-dan-qashar",
  judul: "Shalat Jamak dan Qashar",
  deskripsi:
    "Syarat dan tata cara shalat jamak taqdim, jamak ta'khir, dan qashar bagi musafir menurut mazhab Syafi'i, termasuk jarak dua marhalah dan lafal niatnya.",
  jawabanSingkat:
    "Qashar meringkas shalat empat rakaat (Zuhur, Ashar, Isya) menjadi dua rakaat; jamak menggabung Zuhur dengan Ashar atau Maghrib dengan Isya dalam satu waktu. Syaratnya antara lain perjalanan mubah sejauh dua marhalah (80,64 sampai sekitar 89 km menurut berbagai ukuran), sudah melewati batas desa, dan niat saat takbiratul ihram. Maghrib dan Subuh tidak diqashar.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Sunnatullah: Sejarah, Syarat, dan Hikmah Disyariatkannya Shalat Qashar (16 Juni 2021)",
      keterangan: "Pengertian, dalil, dan 11 syarat qashar; mengutip Taqrirat as-Sadidah hlm. 314-315.",
      url: "https://islam.nu.or.id/syariah/sejarah-syarat-dan-hikmah-disyariatkannya-shalat-qashar-zu6PA",
    },
    {
      sumber: "NU Jatim: Tata Cara Shalat Jamak dan Qashar dalam Perjalanan Arus Balik (5 April 2025)",
      keterangan: "Syarat dan lafal niat jamak taqdim, jamak ta'khir, serta qashar.",
      url: "https://jatim.nu.or.id/keislaman/tata-cara-shalat-jamak-dan-qashar-dalam-perjalanan-arus-balik-PDkmk",
    },
  ],
  dalil: [
    {
      jenis: "quran",
      rujukan: "QS. An-Nisa' [4]: 101 (dikutip NU Online)",
      arab: "وَإِذَا ضَرَبْتُمْ فِي الْأَرْضِ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَنْ تَقْصُرُوا مِنَ الصَّلَاةِ",
      terjemah: "Dan apabila kamu bepergian di bumi, maka tidaklah berdosa kamu meng-qashar shalat.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "quran",
      rujukan: "QS. Al-Hajj [22]: 78 (dikutip NU Online)",
      arab: "وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ",
      terjemah: "Dan Dia tidak menjadikan kesukaran untukmu dalam agama.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pastikan perjalanan memenuhi syarat",
      uraian:
        "Tujuan perjalanan jelas dan mubah (bukan maksiat), jarak minimal dua marhalah (16 farsakh), dan Anda telah melewati batas desa atau perumahan. Ukuran modern dua marhalah berbeda-beda: 80,64 km, 88,704 km (sekitar 89 km), dan lainnya. Pilihlah sesuai pegangan guru Anda.",
    },
    {
      judul: "Tentukan: qashar, jamak, atau keduanya",
      uraian:
        "Qashar hanya untuk shalat empat rakaat (Zuhur, Ashar, Isya) dan tidak untuk Subuh dan Maghrib. Jamak hanya untuk Zuhur dengan Ashar, dan Maghrib dengan Isya. Jamak taqdim dikerjakan di waktu shalat pertama; jamak ta'khir di waktu shalat kedua.",
    },
    {
      judul: "Niat qashar saat takbiratul ihram",
      uraian: "Niat qashar dipasang bersamaan dengan takbiratul ihram dan dijaga selama shalat.",
      rukun: true,
      bacaan: {
        judul: "Niat qashar Zuhur",
        arab: "أُصَلِّيْ فَرْضَ الظُّهْرِ مَقْصُوْرَةً ِللهِ تَعَالَى",
        latin: "Ushallī farḍaẓ-ẓuhri maqṣūratan lillāhi ta'ālā.",
        arti: "Saya niat shalat fardhu Zuhur dengan qashar karena Allah ta'ala.",
      },
    },
    {
      judul: "Jamak taqdim: niat di shalat pertama, lalu segera shalat kedua",
      uraian:
        "Syaratnya: tertib (mendahulukan Zuhur sebelum Ashar, atau Maghrib sebelum Isya), niat jamak di shalat pertama (antara takbir dan salam; sunnah bersamaan takbir), muwalat (shalat kedua segera setelahnya), dan masih dalam perjalanan saat shalat kedua.",
      bacaan: {
        judul: "Niat jamak taqdim Zuhur dan Ashar",
        arab: "أُصَلِّى فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مَجْمُوْعًا بِالْعَصْرِ جَمْعَ تَقْدِيْمٍ لِلهِ تَعَالَى",
        latin: "Ushallī farḍaẓ-ẓuhri arba'a raka'ātin majmū'an bil-'aṣri jam'a taqdīmin lillāhi ta'ālā.",
        arti: "Saya niat shalat fardhu Zuhur empat rakaat dijamak bersama Ashar dengan jamak taqdim karena Allah Taala.",
      },
    },
    {
      judul: "Jamak ta'khir: niat di waktu shalat pertama",
      uraian: "Niat jamak ta'khir dilakukan dalam waktu shalat pertama, dan saat mengerjakan shalat kedua masih dalam perjalanan.",
      bacaan: {
        judul: "Niat jamak ta'khir Zuhur dan Ashar",
        arab: "أُصَلِّى فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مَجْمُوْعًا بِالْعَصْرِ جَمْعَ تأخِيْرٍلِلهِ تَعَالَى",
        latin: "Ushallī farḍaẓ-ẓuhri arba'a raka'ātin majmū'an bil-'aṣri jam'a ta'khīrin lillāhi ta'ālā.",
        arti: "Saya niat shalat fardhu Zuhur empat rakaat dijamak bersama Ashar dengan jamak ta'khir karena Allah Taala.",
      },
    },
  ],
  kuis: [
    {
      tanya: "Shalat mana yang tidak boleh diqashar?",
      pilihan: ["Zuhur", "Ashar", "Isya", "Maghrib dan Subuh"],
      benar: 3,
      pembahasan: "Qashar hanya untuk shalat empat rakaat; tidak ada qashar pada Subuh dan Maghrib.",
    },
    {
      tanya: "Jamak taqdim Zuhur dan Ashar dikerjakan di waktu?",
      pilihan: ["Zuhur", "Ashar", "Maghrib", "Subuh"],
      benar: 0,
      pembahasan: "Jamak taqdim dikerjakan di waktu shalat pertama (Zuhur); jamak ta'khir di waktu shalat kedua.",
    },
    {
      tanya: "Kapan niat qashar dipasang?",
      pilihan: ["Saat berangkat", "Saat takbiratul ihram", "Setelah salam", "Saat rakaat kedua"],
      benar: 1,
      pembahasan: "Niat qashar dilakukan saat takbiratul ihram dan harus dijaga.",
    },
    {
      tanya: "Perjalanan seseorang bertujuan maksiat. Apakah boleh mengqashar?",
      pilihan: ["Boleh", "Tidak boleh", "Boleh jika jauh", "Boleh jika sendirian"],
      benar: 1,
      pembahasan: "Syarat qashar: perjalanan mubah dan bertujuan baik.",
    },
    {
      tanya: "Boleh qashar dilakukan sebelum melewati batas desa?",
      pilihan: ["Boleh", "Belum boleh; setelah melewati batas desa atau perumahan", "Boleh bila niat", "Boleh bila ada teman"],
      benar: 1,
      pembahasan: "Musafir diperkenankan mengqashar setelah melewati batas desa atau bangunan perumahan penduduk.",
    },
  ],
  terkait: [{ materi: "shalat-wajib", slug: "tata-cara-dan-bacaan" }],
};
