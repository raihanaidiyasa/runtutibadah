import type { TopikInput } from "@/lib/schema";

export const istinja: TopikInput = {
  materi: "thaharah",
  slug: "istinja",
  judul: "Istinja",
  deskripsi:
    "Tata cara istinja menurut mazhab Syafi'i: hukum, alat (air atau batu), syarat istinja dengan batu, dan urutan yang paling utama.",
  jawabanSingkat:
    "Istinja, yaitu membersihkan sisa kotoran dari qubul atau dubur setelah buang hajat, hukumnya wajib. Alatnya air, atau batu dan benda sejenis yang padat, suci, dan dapat membersihkan. Cara terbaik: batu dulu lalu air; bila memilih satu, air lebih utama daripada batu. Istinja dengan batu memerlukan minimal tiga usapan dan beberapa syarat.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Ahmad Dirgahayu Hidayat: Istinja: Pengertian, Hukum, dan Tata Caranya (26 Agustus 2021)",
      keterangan: "Hukum, alat, dalil, pilihan cara, dan syarat istinja dengan batu; mengutip at-Tausyih 'ala Ibni Qasim hlm. 19.",
      url: "https://islam.nu.or.id/thaharah/istinja-pengertian-hukum-dan-tata-caranya-L1KH6",
    },
  ],
  dalil: [
    {
      jenis: "quran",
      rujukan: "QS. At-Taubah [9]: 108 (dikutip NU Online)",
      arab: "فِيْهِ رِجَالٌ يُحِبُّوْنَ أَنْ يَتَطَهَّرُوْا وَاللهُ يُحِبُّ الْمُطَّهِّرِيْنَ",
      terjemah: "Di dalam masjid itu terdapat penduduk Quba yang bersuci dan membersihkan dirinya, Allah sangat cinta kepada hamba-Nya yang bersuci.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "hadis",
      rujukan: "HR. Bukhari dan Muslim, dari Anas bin Malik (dikutip NU Online; nomor hadis belum dicocokkan)",
      arab: "كَانَ رَسُوْلُ الله صَلىَّ الله عليه وسَلَّمَ يَدْخُلُ الْخَلاَءَ فَأَحْمِلُ أَنَا وَغُلَامٌ نَحْوِي إِدَاوَةً مِنْ مَاءٍ وعَنَزَةً فَيَسْتَنْجِي بِالْمَاءِ",
      terjemah:
        "Bilamana Rasulullah saw masuk ke kamar kecil untuk buang hajat, maka saya (Anas) dan seorang anak seusia saya membawakan wadah berisi air dan satu tombak pendek, lalu beliau istinja dengan air tersebut.",
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "hadis",
      rujukan: "HR. Bukhari, dari Abdullah bin Mas'ud (dikutip NU Online; nomor hadis belum dicocokkan)",
      arab: "أَتَى النَّبِيُّ صَلَّى اللهُ عَلَيْهِ وسَلَّمَ الْغَائِطَ فَأَمَرَنِي أَنْ آتِيَهُ بِثَلَاثَةِ أَحْجَارٍ، فَوَجَدْتُ حَجَرَيْنِ ولَمْ أَجِدْ ثَالِثًا. فَأَتَيْتُهُ بِرَوْثَةٍ، فَأَخَذَهُمَا وَأَلْقَى الرَّوْثَةَ، وَقَالَ: إِنَّهَا رِجْسٌ",
      terjemah:
        "Nabi saw buang air besar, lalu memerintahkan saya membawakan tiga batu. Saya hanya menemukan dua batu, lalu saya membawa kotoran binatang yang kering. Beliau mengambil kedua batu itu dan membuang kotoran binatang tersebut, seraya bersabda, 'Sesungguhnya kotoran binatang itu najis.'",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pilih cara istinja",
      uraian:
        "Ada tiga pilihan: (1) batu terlebih dahulu lalu air, ini yang terbaik; (2) air saja; (3) batu saja. Antara air saja dan batu saja, air lebih utama.",
    },
    {
      judul: "Bila memakai batu, pastikan syaratnya terpenuhi",
      uraian:
        "Pakai minimal tiga batu, atau satu batu bertiga sisi. Najis belum kering, tidak melewati batas dubur (shafhah) atau pucuk zakar (hasyafah), tidak berpindah ke selangkangan atau paha, dan tidak terkena air atau najis lain. Benda pengganti batu harus padat, suci, dapat membersihkan, dan bukan benda yang dimuliakan seperti buku atau roti.",
    },
    {
      judul: "Usap sampai bersih",
      uraian: "Usapan minimal tiga kali. Bila tempat keluar kotoran belum bersih, tambah usapan sampai bersih.",
    },
    {
      judul: "Bilas dengan air",
      uraian: "Setelah batu, bilas dengan air. Jika syarat batu tidak terpenuhi, istinja wajib memakai air.",
    },
  ],
  kuis: [
    {
      tanya: "Cara istinja yang paling baik menurut penjelasan ini?",
      pilihan: ["Air saja", "Batu saja", "Batu lalu air", "Tisu saja"],
      benar: 2,
      pembahasan: "Batu dahulu lalu air adalah cara terbaik; antara air saja dan batu saja, air lebih utama.",
    },
    {
      tanya: "Minimal berapa usapan atau batu untuk istinja dengan batu?",
      pilihan: ["Satu", "Dua", "Tiga", "Lima"],
      benar: 2,
      pembahasan: "Minimal tiga batu, atau satu batu bertiga sisi, dan ditambah bila belum bersih.",
    },
    {
      tanya: "Najis sudah berpindah ke paha. Apakah cukup dengan batu?",
      pilihan: ["Cukup", "Tidak, wajib dengan air", "Cukup bila batu lima", "Cukup bila sudah kering"],
      benar: 1,
      pembahasan: "Jika syarat istinja dengan batu tidak terpenuhi, seseorang harus memakai air.",
    },
    {
      tanya: "Manakah yang tidak boleh dipakai sebagai pengganti batu?",
      pilihan: ["Benda padat yang suci", "Benda padat yang dapat membersihkan", "Roti", "Batu bertiga sisi"],
      benar: 2,
      pembahasan: "Benda yang dimuliakan, seperti buku dan roti, tidak boleh dipakai.",
    },
  ],
  terkait: [{ materi: "thaharah", slug: "najis-dan-cara-menyucikan" }],
};
