import type { TopikInput } from "@/lib/schema";

export const shalatJumat: TopikInput = {
  materi: "shalat-wajib",
  slug: "shalat-jumat",
  judul: "Shalat Jumat",
  deskripsi:
    "Hukum, niat, dan syarat sah shalat Jumat menurut mazhab Syafi'i: waktu, tempat, jamaah 40 orang, dua khutbah, dan siapa yang wajib menjalankannya.",
  jawabanSingkat:
    "Shalat Jumat fardhu 'ain bagi muslim mukalaf yang laki-laki, merdeka, dan bermukim. Syarat sahnya: di waktu Zuhur, di area pemukiman, rakaat pertama berjamaah, jamaah yang mengesahkan (menurut pendapat kuat Syafi'i 40 orang penduduk tetap), tidak didahului atau berbarengan Jumat lain dalam satu daerah tanpa hajat, dan didahului dua khutbah.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Ahmad Dirgahayu Hidayat: Tata Cara Shalat Jumat: Niat, Waktu, Syarat dan Keutamaannya (23 Juli 2021)",
      keterangan: "Dalil, niat, syarat wajib, syarat sah, dan syarat in'iqad.",
      url: "https://islam.nu.or.id/syariah/tata-cara-shalat-jumat-niat-waktu-syarat-dan-keutamaannya-RMEnY",
    },
    {
      sumber: "NU Jatim, Syaifullah: Ini 6 Syarat Sahnya Shalat Jumat (20 Mei 2022)",
      keterangan: "Enam syarat sah beserta perbedaan pendapat tentang jumlah jamaah.",
      url: "https://jatim.nu.or.id/keislaman/ini-6-syarat-sahnya-shalat-jumat-dfG5i",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. al-Baihaqi no. 5634 kitab As-Sunan al-Kubra",
      arab: "مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَعَلَيْهِ الْجُمُعَةُ يَوْمَ الْجُمُعَةِ إِلاَّ عَلَى مَرِيضٍ، أَوْ مُسَافِرٍ، أَوْ صَبِىٍّ، أَوْ مَمْلُوكٍ وَمَنِ اسْتَغْنَى عَنْهَا بِلَهْوٍ أَوْ تِجَارَةٍ اسْتَغْنَى اللهُ عَنْهُ، وَاللهُ غِنَىٌّ حُمَيْدٌ",
      terjemah:
        "Barangsiapa yang beriman kepada Allah dan hari akhir, maka ia wajib shalat Jumat pada hari Jumat, kecuali bagi orang sakit, musafir, anak kecil, atau budak. Barangsiapa yang mengacuhkan shalat Jumat karena lalai atau sibuk urusan perniagaan, maka Allah tak akan memperhatikannya, Allah Maha Kaya lagi Maha Terpuji.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "hadis",
      rujukan: "HR. Ahmad no. 15498 dan al-Hakim no. 1049",
      arab: "من ترك ثلاث جمع تهاونا بها طبع الله على قلبه",
      terjemah: "Siapa pun yang meninggalkan shalat Jumat tiga kali karena meremehkannya, maka Allah ta'ala akan mengecap (menutup) hatinya.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "hadis",
      rujukan: "HR. Muslim no. 862",
      arab: "أَنَّ رَسُولَ اللَّهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ كَانَ يَخْطُبُ قَائِمًا ثُمَّ يَجْلِسُ ثُمَّ يَقُومُ فَيَخْطُبُ قَائِمًا",
      terjemah: "Rasulullah saw berkhutbah dengan berdiri, kemudian duduk, kemudian berdiri lagi melanjutkan khutbahnya.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pastikan Anda wajib Jumat",
      uraian:
        "Wajib bagi muslim mukalaf yang laki-laki, merdeka, dan bermukim. Tidak wajib bagi perempuan, musafir, anak kecil, hamba sahaya, dan orang sakit atau berhalangan; sebagian dari mereka tetap sah bila mengerjakannya.",
    },
    {
      judul: "Datang sebelum waktu Ashar dan ikuti dua khutbah",
      uraian:
        "Jumat dan khutbahnya dilakukan di waktu Zuhur. Dua khutbah (berdiri, duduk sebentar, berdiri lagi) harus mendahului shalat dan memenuhi syarat serta rukunnya.",
    },
    {
      judul: "Niat berjamaah, bersama takbiratul ihram",
      uraian: "Lafal niat berbeda bagi makmum dan imam.",
      rukun: true,
      bacaan: {
        judul: "Niat shalat Jumat sebagai makmum",
        arab: "أُصَلِّي فَرْضَ الْجُمْعَةِ مَأْمُومًا لِلهِ تَعَالَى",
        latin: "Ushallī farḍal jumu'ati ma'mūman lillāhi ta'ālā.",
        arti: "Saya shalat Jumat sebagai makmum karena Allah ta'ala.",
      },
    },
    {
      judul: "Shalat dua rakaat berjamaah",
      uraian:
        "Rakaat pertama wajib berjamaah. Bila masbuk menyempurnakan rakaat kedua sendirian, Jumatnya tetap sah karena terhitung berjamaah.",
    },
    {
      judul: "Bila waktu Zuhur habis di tengah shalat",
      uraian: "Sempurnakan menjadi shalat Zuhur tanpa memperbarui niat.",
    },
  ],
  checklist: [
    {
      judul: "Enam syarat sah shalat Jumat",
      items: [
        "Jumat dan dua khutbahnya dikerjakan di waktu Zuhur",
        "Dilaksanakan di area pemukiman warga",
        "Rakaat pertama dilaksanakan berjamaah",
        "Dihadiri jamaah yang mengesahkan (penduduk tetap; menurut pendapat kuat Syafi'i 40 orang termasuk imam)",
        "Tidak didahului atau berbarengan dengan Jumat lain di satu desa (kecuali ada hajat)",
        "Didahului dua khutbah",
      ],
    },
  ],
  kuis: [
    {
      tanya: "Menurut pendapat kuat mazhab Syafi'i, berapa jumlah jamaah yang mengesahkan Jumat?",
      pilihan: ["3", "12", "40", "100"],
      benar: 2,
      pembahasan: "40 orang penduduk tetap (muqim mustauthin), dihitung bersama imam. Ada pendapat lain 12 atau 4 orang, yang bagi orang awam boleh ditaklid.",
    },
    {
      tanya: "Siapa yang tidak termasuk jamaah yang mengesahkan Jumat?",
      pilihan: ["Penduduk tetap laki-laki", "Musafir", "Orang merdeka mukalaf", "Muqim mustauthin"],
      benar: 1,
      pembahasan: "Musafir, perempuan, dan yang tidak bermukim tidak termasuk jamaah pengesah, meskipun sah bila mereka melakukannya.",
    },
    {
      tanya: "Dua jamaah Jumat dalam satu desa yang sebenarnya bisa berkumpul satu tempat. Mana yang sah?",
      pilihan: ["Keduanya", "Yang pertama bertakbiratul ihram", "Yang kedua", "Tidak ada"],
      benar: 1,
      pembahasan: "Yang pertama kali bertakbiratul ihram; bila bersamaan, keduanya tidak sah. Bila ada hajat, keduanya sah.",
    },
    {
      tanya: "Masbuk menyempurnakan rakaat kedua sendirian. Jumatnya?",
      pilihan: ["Sah", "Tidak sah", "Menjadi Zuhur", "Harus diulang"],
      benar: 0,
      pembahasan: "Ia terhitung telah berjamaah sehingga Jumatnya tetap sah.",
    },
    {
      tanya: "Apa yang dilakukan bila waktu Zuhur habis saat sedang shalat Jumat?",
      pilihan: ["Dihentikan", "Disempurnakan menjadi Zuhur tanpa memperbarui niat", "Dilanjutkan sebagai Jumat", "Diulang dari awal"],
      benar: 1,
      pembahasan: "Wajib menyempurnakannya menjadi shalat Zuhur tanpa mengulang niat.",
    },
  ],
  terkait: [{ materi: "shalat-wajib", slug: "shalat-berjamaah" }],
};
