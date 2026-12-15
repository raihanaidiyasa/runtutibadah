import type { TopikInput } from "@/lib/schema";
import ayat from "./ayat.json";

export const tayamum: TopikInput = {
  materi: "thaharah",
  slug: "tayamum",
  judul: "Tayamum",
  deskripsi:
    "Tata cara tayamum menurut mazhab Syafi'i: sebab dibolehkan, empat rukun, syarat debu, langkah mengusap wajah dan tangan, niat, dan doanya.",
  jawabanSingkat:
    "Tayamum adalah pengganti wudhu dan mandi besar saat tidak ada air atau sulit memakainya. Rukunnya empat: niat, mengusap wajah, mengusap kedua tangan, dan tertib. Gunakan debu yang bersih, lembut, dan berdebu; tayamum dilakukan setelah masuk waktu shalat dan hanya berlaku untuk satu shalat fardhu.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, M. Tatam Wijaya: Sebab dan Tata Cara Bertayamum (15 Februari 2018)",
      keterangan: "Empat sebab, syarat, rukun, dan tata cara; mengutip Al-Fiqh al-Manhaji jil. 1 hlm. 94 dan Ihya' 'Ulumiddin jil. 1 hlm. 222.",
      url: "https://islam.nu.or.id/syariah/sebab-dan-tata-cara-bertayamum-iVi4h",
    },
    {
      sumber: "Qur'an Kemenag (terjemah) melalui dataset quran-json",
      keterangan: "Teks dan terjemah QS. An-Nisa' ayat 43; belum dicocokkan langsung dengan situs Qur'an Kemenag.",
    },
  ],
  dalil: [
    {
      jenis: "quran",
      rujukan: "QS. An-Nisa' [4]: 43",
      arab: ayat.arab,
      terjemah: ayat.terjemah,
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pastikan boleh bertayamum dan sudah masuk waktu",
      uraian:
        "Sebabnya: tidak ada air (setelah mencari, dan pencarian dilakukan setelah masuk waktu, atau air hanya cukup untuk minum), air jauh (di atas sekitar 2,5 km), sulit memakai air (terhalang musuh atau binatang buas, atau khawatir sakit bertambah), atau sangat dingin. Tayamum dilakukan setelah masuk waktu shalat, dan najis dihilangkan lebih dulu.",
    },
    {
      judul: "Siapkan debu yang bersih",
      uraian:
        "Debu harus suci, lembut, berdebu, tidak basah, dan tidak bercampur tepung, kapur, batu, atau kotoran. Debu yang dapat berhamburan dan melekat di wajah dan tangan, bukan debu bekas tayamum.",
    },
    {
      judul: "Hadap kiblat, baca basmalah, letakkan telapak tangan di debu",
      uraian: "Jari-jari dirapatkan. Gunakan sedikit debu: kibaskan atau tiup debu di telapak tangan.",
    },
    {
      judul: "Usap seluruh wajah dengan niat dalam hati",
      uraian:
        "Niat dipasang dalam hati bersamaan dengan mengusap wajah. Tidak disyaratkan meratakan debu ke bagian di bawah rambut wajah; satu kali menyentuh debu cukup.",
      rukun: true,
      bacaan: {
        judul: "Lafal niat (salah satu redaksi)",
        arab: "نَوَيْتُ التَّيَمُّمَ لِاسْتِبَاحَةِ الصَّلَاةِ للهِ تَعَالَى",
        latin: "Nawaytut tayammuma listibāḥatiṣ-ṣalāti lillāhi ta'ālā.",
        arti: "Aku berniat tayamum agar diperbolehkan shalat karena Allah.",
      },
    },
    {
      judul: "Letakkan lagi telapak tangan di debu, usap kedua tangan",
      uraian:
        "Jari direnggangkan dan cincin dilepas sementara. Tempelkan telapak tangan kiri pada punggung tangan kanan, usap hingga siku, balikkan telapak ke bagian dalam lengan dan usap ke pergelangan. Usap bagian dalam jempol kiri ke punggung jempol kanan, lakukan sebaliknya, lalu sela-sela jari dengan mempertemukan kedua telapak. Urutan wajah lalu tangan wajib (tertib).",
      rukun: true,
    },
    {
      judul: "Baca doa setelah tayamum",
      uraian: "Dianjurkan oleh sebagian ulama membaca doa bersuci seperti setelah wudhu.",
      bacaan: {
        judul: "Doa setelah tayamum",
        arab: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ، وَحْدَهُ لَا شَرِيْكَ لَهُ، وَ أَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ، اَللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِيْنَ، وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِيْنَ وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِيْنَ سُبْحَانَكَ اَللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوْبُ إِلَيْكَ",
        latin: "Asyhadu an lā ilāha illallāhu waḥdahū lā syarīka lahū, wa asyhadu anna Muḥammadan 'abduhū wa rasūluhū. Allāhummaj'alnī minat tawwābīna, waj'alnī minal mutaṭahhirīna, waj'alnī min 'ibādikaṣ-ṣāliḥīn. Subḥānakallāhumma wa biḥamdika asyhadu an lā ilāha illā anta, astagfiruka wa atūbu ilaik.",
        arti: "Aku bersaksi tiada tuhan selain Allah semata yang tiada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad hamba dan utusan-Nya. Ya Allah, jadikanlah aku orang yang bertobat, orang yang bersuci, dan hamba-hamba-Mu yang saleh. Mahasuci Engkau, ya Allah, dengan kebaikan-Mu aku bersaksi tiada tuhan selain Engkau; aku memohon ampun dan bertobat kepada-Mu.",
      },
    },
  ],
  kuis: [
    {
      tanya: "Berapa rukun tayamum menurut mazhab Syafi'i?",
      pilihan: ["Dua", "Tiga", "Empat", "Enam"],
      benar: 2,
      pembahasan: "Niat, mengusap wajah, mengusap kedua tangan, dan tertib.",
    },
    {
      tanya: "Kapan tayamum dilakukan?",
      pilihan: ["Sebelum masuk waktu shalat", "Setelah masuk waktu shalat", "Kapan saja", "Hanya setelah subuh"],
      benar: 1,
      pembahasan: "Tayamum harus dilakukan setelah masuk waktu shalat, termasuk pencarian air jika alasannya ketiadaan air.",
    },
    {
      tanya: "Satu kali tayamum dapat dipakai untuk berapa shalat fardhu?",
      pilihan: ["Satu", "Dua", "Semua shalat hari itu", "Tiga"],
      benar: 0,
      pembahasan: "Hanya satu shalat fardhu. Shalat sunnah, shalat jenazah, dan membaca Al-Qur'an setelahnya boleh dengan tayamum yang sama.",
    },
    {
      tanya: "Manakah debu yang sah untuk tayamum?",
      pilihan: [
        "Tanah basah berlumpur",
        "Debu bersih yang lembut dan dapat berhamburan",
        "Tanah bercampur kapur",
        "Debu bekas tayamum sebelumnya",
      ],
      benar: 1,
      pembahasan: "Debu harus suci, lembut, berdebu, dan tidak bercampur tepung, kapur, batu, atau kotoran.",
    },
    {
      tanya: "Tayamum dapat menggantikan apa?",
      pilihan: ["Wudhu dan mandi besar", "Menghilangkan najis", "Hanya wudhu", "Hanya mandi besar"],
      benar: 0,
      pembahasan: "Tayamum pengganti wudhu dan mandi besar, bukan pengganti menghilangkan najis; najis dihilangkan lebih dulu.",
    },
  ],
  terkait: [
    { materi: "thaharah", slug: "wudhu" },
    { materi: "thaharah", slug: "mandi-wajib" },
  ],
};
