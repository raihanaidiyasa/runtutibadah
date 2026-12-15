import type { TopikInput } from "@/lib/schema";
import ayat from "./ayat.json";

const NU_RUKUN = "https://islam.nu.or.id/syariah/mengenal-rukun-wudhu-joVg6";
const NU_TATA_CARA = "https://islam.nu.or.id/thaharah/tata-cara-wudhu-lengkap-niat-teknis-dan-doanya-ghUvt";
const NU_PEMBATAL = "https://islam.nu.or.id/syariah/empat-hal-yang-membatalkan-wudhu-M48tV";

export const wudhu: TopikInput = {
  materi: "thaharah",
  slug: "wudhu",
  judul: "Wudhu",
  deskripsi:
    "Panduan wudhu menurut mazhab Syafi'i: enam rukun, urutan langkah, niat, doa setelah wudhu, sunnah, dan hal yang membatalkan wudhu.",
  jawabanSingkat:
    "Wudhu menurut mazhab Syafi'i memiliki enam rukun: niat bersamaan dengan membasuh wajah, membasuh wajah, membasuh kedua tangan hingga siku, mengusap sebagian kepala, membasuh kedua kaki hingga mata kaki, dan tertib. Lakukan berurutan, lalu jaga agar tidak terjadi pembatal, seperti keluarnya sesuatu dari qubul atau dubur, hilangnya akal, atau persentuhan kulit dengan lawan jenis yang bukan mahram.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Yazid Muttaqin: Mengenal Rukun Wudhu (13 September 2017)",
      keterangan: "Enam rukun wudhu dan penjelasan Syekh Nawawi Banten; mengutip Safinatun Najah hlm. 18.",
      url: NU_RUKUN,
    },
    {
      sumber: "NU Online, Alhafiz Kurniawan: Tata Cara Wudhu Lengkap: Niat, Teknis dan Doanya (9 Agustus 2021)",
      keterangan: "Urutan rukun dan sunnah, lafal niat, dan doa setelah wudhu; mengutip Busyral Karim juz I hlm. 53-66.",
      url: NU_TATA_CARA,
    },
    {
      sumber: "NU Online, Yazid Muttaqin: Empat Hal yang Membatalkan Wudhu (14 Oktober 2017)",
      keterangan: "Empat pembatal wudhu menurut Safinatun Najah.",
      url: NU_PEMBATAL,
    },
    {
      sumber: "Qur'an Kemenag (terjemah) melalui dataset quran-json",
      keterangan: "Teks dan terjemah QS. Al-Ma'idah ayat 6; belum dicocokkan langsung dengan situs Qur'an Kemenag.",
    },
  ],
  dalil: [
    {
      jenis: "quran",
      rujukan: "QS. Al-Ma'idah [5]: 6",
      arab: ayat.arab,
      terjemah: ayat.terjemah,
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "hadis",
      rujukan: "HR. Muslim (dikutip NU Online; nomor hadis belum dicocokkan)",
      arab: "لَا يَقْبَلُ اللَّهُ صَلَاةً بِغَيْرِ طَهُورٍ",
      terjemah: "Allah tidak menerima shalat tanpa bersuci.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "hadis",
      rujukan: "HR. Bukhari dan Muslim (dikutip NU Online; nomor hadis belum dicocokkan)",
      arab: "لَا يَقْبَلُ اللَّهُ صَلَاةَ أَحَدِكُمْ إذَا أَحْدَثَ حَتَّى يَتَوَضَّأَ",
      terjemah: "Allah tidak menerima shalat salah seorang kamu bila berhadats sampai ia berwudhu.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "kitab",
      rujukan: "Salim bin Sumair al-Hadhrami, Safinatun Najah, hlm. 18 (dikutip NU Online)",
      terjemah:
        "Fardhu wudhu ada enam: (1) niat, (2) membasuh muka, (3) membasuh kedua tangan beserta kedua siku, (4) mengusap sebagian kepala, (5) membasuh kedua kaki beserta kedua mata kaki, dan (6) tertib.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Siapkan diri: bersiwak dan membaca basmalah",
      uraian: "Keduanya sunnah. Bersiwak atau menggosok gigi, lalu membaca basmalah sebelum memulai.",
    },
    {
      judul: "Basuh kedua telapak tangan, berkumur, dan menghirup air ke hidung",
      uraian:
        "Sunnah: membasuh kedua tangan, berkumur tiga kali, dan menghirup air ke dalam hidung (istinsyaq) tiga kali.",
    },
    {
      judul: "Niat dalam hati bersamaan dengan membasuh wajah",
      uraian:
        "Niat adalah rukun pertama dan dipasang dalam hati tepat saat pertama kali air mengenai wajah. Melafalkannya sebelum membasuh wajah hukumnya sunnah. Lafal yang dikutip NU Online ada empat; salah satunya ditampilkan di bawah.",
      rukun: true,
      bacaan: {
        judul: "Lafal niat (sunnah dilafalkan)",
        arab: "نَوَيْتُ رَفْعَ الحَدَثِ لِلهِ تَعَالَى",
        latin: "Nawaytu raf‘al hadatsi lillāhi ta’ālā.",
        arti: "Aku berniat menghilangkan hadats karena Allah Ta'ala.",
      },
    },
    {
      judul: "Basuh wajah",
      uraian:
        "Batas wajah: dari tempat tumbuh rambut hingga bawah ujung kedua rahang (panjang), dan antara kedua telinga (lebar). Alis, bulu mata, kumis, jenggot, dan godek termasuk wajah. Sunnah membasuh tiga kali.",
      rukun: true,
    },
    {
      judul: "Basuh kedua tangan hingga siku",
      uraian: "Kedua siku ikut dibasuh. Mulai dari tangan kanan (sunnah mendahulukan kanan). Sunnah tiga kali.",
      rukun: true,
    },
    {
      judul: "Usap sebagian kepala, lalu usap kedua telinga",
      uraian:
        "Yang wajib cukup mengusap sebagian kecil kepala, misalnya sebagian rambut yang tidak melewati batas kepala. Mengusap kedua telinga hukumnya sunnah.",
      rukun: true,
    },
    {
      judul: "Basuh kedua kaki hingga mata kaki",
      uraian:
        "Telapak kaki dan kedua mata kaki ikut dibasuh; tidak wajib sampai betis. Seluruh rukun harus berurutan seperti di atas (tertib): wajah, tangan, kepala, kaki. Sunnah membasuh tiga kali.",
      rukun: true,
    },
    {
      judul: "Menghadap kiblat dan membaca doa setelah wudhu",
      uraian: "Keduanya sunnah setelah selesai berwudhu.",
      bacaan: {
        judul: "Doa setelah wudhu",
        arab: "أَشْهَدُ أَنْ لَا إلَهَ إلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ، وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنْ التَّوَّابِينَ، وَاجْعَلْنِي مِنْ الْمُتَطَهِّرِينَ، سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ أَشْهَدُ أَنْ لَا إلَهَ إلَّا أَنْتَ أَسْتَغْفِرُكَ، وَأَتُوبُ إلَيْكَ",
        latin:
          "Asyhadu an lā ilāha illallāhu wahdahū lā syarīka lahū, wa asyhadu anna Muhammadan abduhū wa rasūluhū. Allāhummaj’alnī minat tawwābīna, waj’alnī minal mutathahhirīna. Subhānakallāhumma wa bi hamdika asyhadu an lā ilāha illā anta, astaghfiruka, wa atūbu ilayka.",
        arti: "Aku bersaksi bahwa tiada tuhan selain Allah semata, tiada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya. Ya Allah, jadikanlah aku termasuk orang-orang yang bertobat dan orang-orang yang bersuci. Mahasuci Engkau, ya Allah, dan dengan memuji-Mu aku bersaksi bahwa tiada tuhan selain Engkau; aku memohon ampun dan bertobat kepada-Mu.",
      },
    },
  ],
  checklist: [
    {
      judul: "Checklist sunnah wudhu",
      items: [
        "Bersiwak",
        "Membaca basmalah",
        "Membasuh kedua tangan di awal",
        "Berkumur tiga kali",
        "Menghirup air ke hidung (istinsyaq) tiga kali",
        "Melafalkan niat",
        "Membasuh anggota wudhu tiga kali",
        "Mengusap kedua telinga",
        "Menghadap kiblat",
        "Membaca doa setelah wudhu",
      ],
    },
  ],
  kuis: [
    {
      tanya: "Berapa rukun wudhu menurut mazhab Syafi'i?",
      pilihan: ["Empat", "Lima", "Enam", "Tujuh"],
      benar: 2,
      pembahasan: "Safinatun Najah menyebut enam rukun: niat, wajah, tangan hingga siku, sebagian kepala, kaki hingga mata kaki, dan tertib.",
    },
    {
      tanya: "Kapan niat wudhu dipasang dalam hati?",
      pilihan: [
        "Sebelum masuk tempat wudhu",
        "Bersamaan saat pertama kali membasuh wajah",
        "Setelah selesai membasuh tangan",
        "Di akhir wudhu",
      ],
      benar: 1,
      pembahasan: "Niat dilakukan berbarengan dengan pertama kali membasuh bagian wajah. Melafalkannya sebelum itu sunnah.",
    },
    {
      tanya: "Manakah yang BUKAN rukun wudhu?",
      pilihan: ["Berkumur", "Mengusap sebagian kepala", "Membasuh kaki hingga mata kaki", "Tertib"],
      benar: 0,
      pembahasan: "Berkumur termasuk sunnah, bukan rukun.",
    },
    {
      tanya: "Menurut mazhab Syafi'i, bagaimana wudhu suami yang kulitnya bersentuhan langsung dengan kulit istrinya?",
      pilihan: [
        "Batal, karena istri bukan mahram",
        "Tidak batal, karena sudah menikah",
        "Batal hanya jika disertai syahwat",
        "Tidak batal selama di rumah",
      ],
      benar: 0,
      pembahasan: "Istri boleh dinikahi sehingga bukan mahram. Persentuhan kulit tanpa penghalang membatalkan wudhu menurut penjelasan NU Online atas Safinatun Najah.",
    },
    {
      tanya: "Seseorang tidur sambil duduk dengan pantat menetap di tempat duduknya. Bagaimana wudhunya?",
      pilihan: ["Tidak batal", "Batal", "Batal jika lebih dari lima menit", "Batal jika bermimpi"],
      benar: 0,
      pembahasan: "Tidur dengan pantat menetap sehingga tidak mungkin keluar angin tanpa mengubah posisi tidak membatalkan wudhu.",
    },
    {
      tanya: "Menyentuh kemaluan sendiri dengan punggung telapak tangan. Bagaimana wudhunya?",
      pilihan: ["Batal", "Tidak batal", "Batal jika disengaja", "Batal jika tanpa penghalang"],
      benar: 1,
      pembahasan: "Yang membatalkan adalah menyentuh dengan bagian dalam telapak tangan atau bagian dalam jari. Selain itu, atau dengan penghalang, tidak membatalkan.",
    },
  ],
  terkait: [],
};
