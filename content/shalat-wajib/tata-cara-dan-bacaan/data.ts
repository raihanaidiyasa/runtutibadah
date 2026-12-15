import type { TopikInput } from "@/lib/schema";
import fatihah from "./ayat.json";

export const tataCaraShalat: TopikInput = {
  materi: "shalat-wajib",
  slug: "tata-cara-dan-bacaan",
  judul: "Tata Cara dan Bacaan Shalat Fardhu",
  deskripsi:
    "Tata cara shalat lima waktu dari takbiratul ihram sampai salam menurut mazhab Syafi'i, lengkap dengan niat, bacaan, jumlah rakaat, dan waktunya.",
  jawabanSingkat:
    "Shalat fardhu dimulai dengan takbiratul ihram dan niat, berdiri membaca al-Fatihah, ruku', i'tidal, dua sujud dengan duduk di antaranya, tasyahud (awal pada shalat lebih dari dua rakaat), tasyahud akhir dengan shalawat, lalu salam. Kelima shalat sama caranya; bedanya pada niat, jumlah rakaat, dan waktu: Subuh 2, Zuhur 4, Ashar 4, Maghrib 3, Isya 4.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, Ahmad Dirgahayu Hidayat: Tata Cara Pelaksanaan Shalat Fardhu Lima Waktu (21 Juli 2021)",
      keterangan: "Urutan shalat, dzikir tiap rukun, niat, waktu, jumlah rakaat, dan qunut Subuh.",
      url: "https://islam.nu.or.id/syariah/tata-cara-pelaksanaan-shalat-fardhu-lima-waktu-HiNmU",
    },
    {
      sumber: "NU Online Jabar, Agung Gumelar: Tuntunan Shalat Lengkap dengan Bacaannya dari Takbir Sampai Salam (14 September 2022)",
      keterangan: "Teks Arab, Latin, dan arti bacaan; beberapa bacaan belum ditampilkan Arabnya karena teks sumber memuat salah ketik.",
      url: "https://jabar.nu.or.id/keislaman/tuntunan-salat-lengkap-dengan-bacaannya-dari-takbir-sampai-salam-mFPjA",
    },
    {
      sumber: "Qur'an Kemenag (terjemah) melalui dataset quran-json",
      keterangan: "Teks dan terjemah al-Fatihah; belum dicocokkan langsung dengan situs Qur'an Kemenag.",
    },
  ],
  dalil: [
    {
      jenis: "quran",
      rujukan: "QS. Al-Fatihah [1]: 1-7",
      arab: fatihah.arab,
      terjemah: fatihah.terjemah,
      verifikasi: "perlu-verifikasi",
    },
    {
      jenis: "quran",
      rujukan: "QS. Al-Baqarah [2]: 43 (dikutip NU Online Jabar)",
      arab: "وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ وَٱرْكَعُوا۟ مَعَ ٱلرَّٰكِعِينَ",
      terjemah: "Dan dirikanlah shalat, tunaikanlah zakat, dan ruku'lah beserta orang-orang yang ruku'.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Penuhi syarat, lalu takbiratul ihram dengan niat",
      uraian:
        "Pastikan syarat wajib dan syarat sah terpenuhi. Ucapkan Allahu Akbar sambil memasang niat dalam hati. Lafal niat: 'Ushalli fardha ... lillahi ta'ala'; makmum menambah 'ma'muman' dan imam menambah 'imaman' sebelum 'lillahi ta'ala'.",
      rukun: true,
      bacaan: {
        judul: "Takbiratul ihram",
        arab: "أَللهُ أَكْبَر",
        latin: "Allāhu akbar.",
        arti: "Allah Maha Besar.",
      },
    },
    {
      judul: "Baca doa iftitah (sunnah)",
      uraian: "Dibaca setelah takbiratul ihram sebelum al-Fatihah.",
      bacaan: {
        judul: "Doa iftitah",
        latin:
          "Allāhu akbar kabīrā wal-ḥamdu lillāhi katsīrā, wa subḥānallāhi bukratan wa aṣīlā. Innī wajjahtu wajhiya lilladzī faṭaras-samāwāti wal-arḍa ḥanīfan musliman wa mā ana minal-musyrikīn. Inna ṣalātī wa nusukī wa maḥyāya wa mamātī lillāhi rabbil-'ālamīn. Lā syarīka lahū wa bidzālika umirtu wa ana minal-muslimīn.",
        arti: "Allah Maha Besar, sebesar-besarnya. Segala puji bagi Allah, pujian yang banyak. Mahasuci Allah di waktu pagi dan petang. Kuhadapkan wajahku kepada Zat yang menciptakan langit dan bumi dengan lurus dan pasrah, dan aku bukan termasuk orang musyrik. Sesungguhnya shalatku, ibadahku, hidupku, dan matiku untuk Allah, Tuhan seluruh alam. Tidak ada sekutu bagi-Nya, dan dengan itulah aku diperintahkan, dan aku termasuk orang-orang muslim.",
      },
    },
    {
      judul: "Berdiri membaca al-Fatihah di setiap rakaat",
      uraian: "Rukun yang wajib dibaca pada tiap rakaat. Bila tidak mampu, lihat ketentuan pengganti di topik Syarat dan Rukun Shalat.",
      rukun: true,
      bacaan: {
        judul: "Surat al-Fatihah",
        arab: fatihah.arab,
        latin:
          "Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-'ālamīn. Ar-raḥmānir-raḥīm. Māliki yaumid-dīn. Iyyāka na'budu wa iyyāka nasta'īn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭallażīna an'amta 'alaihim gairil-magḍụbi 'alaihim wa laḍ-ḍāllīn.",
        arti: fatihah.terjemah,
      },
    },
    {
      judul: "Ruku' dengan thuma'ninah",
      uraian: "Dzikir ruku' dibaca tiga kali.",
      rukun: true,
      bacaan: {
        judul: "Bacaan ruku'",
        arab: "سُبْحَانَ رَبِّىَ الْعَظِيْمِ وَبِحَمْدِهِ",
        latin: "Subḥāna rabbiyal-'aẓīmi wa biḥamdihi.",
        arti: "Mahasuci Tuhanku Yang Mahaagung dengan segala pujian-Nya.",
      },
    },
    {
      judul: "I'tidal dengan thuma'ninah",
      uraian: "Berdiri tegak sambil membaca dzikir i'tidal, dilanjutkan pujian.",
      rukun: true,
      bacaan: {
        judul: "Bacaan i'tidal",
        arab: "سَمِعَ اللهُ لِمَنْ حَمِدَهُ",
        latin: "Sami'allāhu liman ḥamidah. Rabbanā lakal-ḥamdu mil'ussamāwāti wa mil'ul-arḍi wa mil'u mā syi'ta min syai'in ba'du.",
        arti: "Allah mendengar orang yang memuji-Nya. Wahai Tuhan kami, bagi-Mu segala puji, sepenuh langit dan bumi dan sepenuh apa yang Engkau kehendaki sesudah itu.",
      },
    },
    {
      judul: "Sujud dengan thuma'ninah",
      uraian: "Dzikir sujud dibaca tiga kali.",
      rukun: true,
      bacaan: {
        judul: "Bacaan sujud",
        arab: "سُبْحَانَ رَبِّىَ الأَعْلَى وَبِحَمْدِهِ",
        latin: "Subḥāna rabbiyal-a'lā wa biḥamdihi.",
        arti: "Mahasuci Tuhanku Yang Mahatinggi dengan segala pujian-Nya.",
      },
    },
    {
      judul: "Duduk di antara dua sujud dengan thuma'ninah",
      uraian: "Lalu sujud kedua dengan bacaan yang sama. Rakaat pertama dan kedua dilakukan dengan cara yang sama.",
      rukun: true,
      bacaan: {
        judul: "Bacaan duduk di antara dua sujud",
        latin: "Rabbighfirlī warḥamnī wajburnī warfa'nī warzuqnī wahdinī wa'āfinī wa'fu 'annī.",
        arti: "Ya Tuhan, ampunilah aku, sayangilah aku, perbaikilah aku, angkatlah derajatku, berilah aku rezeki dan petunjuk, kesehatan, dan maafkanlah aku.",
      },
    },
    {
      judul: "Tasyahud awal (pada shalat tiga atau empat rakaat)",
      uraian: "Duduk setelah rakaat kedua pada shalat Maghrib, Zuhur, Ashar, dan Isya, lalu bangkit untuk rakaat berikutnya.",
      bacaan: {
        judul: "Tasyahud awal",
        arab: "التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ السَّلَامُ عَلَيْك أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ, أَشْهَدُ أَنْ لَا إلَهَ إلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ, اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ ،",
        latin: "Attaḥiyyātul mubārakātuṣ ṣalawātuṭ ṭayyibātu lillāh. Assalāmu 'alaika ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh. Assalāmu 'alainā wa 'alā 'ibādillāhiṣ-ṣāliḥīn. Asyhadu allā ilāha illallāh, wa asyhadu anna Muḥammadar rasūlullāh. Allāhumma ṣalli 'alā sayyidinā Muḥammad.",
        arti: "Segala penghormatan, keberkahan, shalawat, dan kebaikan milik Allah. Keselamatan atasmu wahai Nabi, juga rahmat Allah dan berkah-Nya. Keselamatan atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi tiada tuhan selain Allah, dan aku bersaksi Muhammad utusan Allah. Ya Allah, limpahkanlah shalawat atas Muhammad.",
      },
    },
    {
      judul: "Tasyahud akhir, shalawat, lalu salam",
      uraian:
        "Pada rakaat terakhir, duduk membaca tasyahud akhir, yaitu tasyahud yang sama ditambah shalawat atas Nabi dan keluarganya, lalu mengucap salam. Menurut sumber, bacaan tasyahud akhir yang paling pendek mencakup salam atas Nabi dan hamba-hamba Allah yang saleh.",
      rukun: true,
      bacaan: {
        judul: "Shalawat tambahan pada tasyahud akhir",
        latin: "Wa 'alā āli sayyidinā Muḥammad. Kamā ṣallaita 'alā sayyidinā Ibrāhīm wa 'alā āli sayyidinā Ibrāhīm, wa bārik 'alā sayyidinā Muḥammad wa 'alā āli sayyidinā Muḥammad, kamā bārakta 'alā sayyidinā Ibrāhīm wa 'alā āli sayyidinā Ibrāhīm, fil-'ālamīna innaka ḥamīdum majīd.",
        arti: "Dan atas keluarga Muhammad. Sebagaimana Engkau limpahkan shalawat atas Ibrahim dan keluarganya, dan berkahilah Muhammad dan keluarganya sebagaimana Engkau berkahi Ibrahim dan keluarganya, di seluruh alam. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.",
      },
    },
    {
      judul: "Khusus Subuh: qunut pada i'tidal rakaat kedua (sunnah ab'ad)",
      uraian:
        "Qunut Subuh sunnah ab'ad menurut ulama Syafi'iyah. Bila lupa, disunnahkan menggantinya dengan sujud sahwi.",
      bacaan: {
        judul: "Doa qunut",
        arab: "اَللّٰهُمَّ اهْدِنِيْ فِيْمَنْ هَدَيْتَ، وَعَافِنِيْ فِيْمَنْ عَافَيْتَ، وَتَوَلَّنِيْ فِيْمَنْ تَوَلَّيْتَ، وَبَارِكْ لِيْ فِيْمَا أَعْطَيْتَ، وَقِنِيْ شَرَّمَا قَضَيْتَ، فَإِ نَّكَ تَقْضِيْ وَلاَ يُقْضَى عَلَيْكَ وَإِنَّهُ لاَ يَذِلُّ مَنْ وَالَيْتَ، وَلاَ يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ، فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ، وَأَسْتَغْفِرُكَ وَاَتُوْبُ إِلَيْكَ، وَصَلَّى اللهُ عَلَى سَيِّدَنَا مُحَمَّدِ ࣙالنَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ",
        latin:
          "Allāhummahdinī fī man hadait, wa 'āfinī fī man 'āfait, wa tawallanī fī man tawallait, wa bāriklī fī mā a'thait, wa qinī syarra mā qadhait, fa innaka taqḍī wa lā yuqḍā 'alaik, wa innahū lā yazillu man wālait, wa lā ya'izzu man 'ādait, tabārakta rabbanā wa ta'ālait, fa lakal ḥamdu 'alā mā qadhait, wa astagfiruka wa atūbu ilaik, wa shallallāhu 'alā sayyidinā Muḥammadin-nabiyyil ummiyyi wa 'alā ālihī wa shaḥbihī wa sallam.",
        arti: "Ya Allah, tunjukilah aku sebagaimana mereka yang telah Engkau beri petunjuk. Berilah kesehatan sebagaimana mereka yang telah Engkau beri kesehatan. Lindungilah aku sebagaimana mereka yang telah Engkau lindungi. Berkahilah apa yang Engkau berikan kepadaku. Selamatkan aku dari keburukan yang Engkau tetapkan. Engkaulah yang menghukum dan tidak dihukum. Tidak hina orang yang Engkau bela, tidak mulia orang yang Engkau musuhi. Mahasuci Engkau, Tuhan kami, dan Mahatinggi. Bagi-Mu segala pujian atas apa yang Engkau tetapkan. Aku memohon ampun dan bertobat kepada-Mu. Semoga Allah melimpahkan shalawat atas Nabi Muhammad, keluarga, dan para sahabatnya.",
      },
    },
  ],
  kuis: [
    {
      tanya: "Berapa rakaat shalat Maghrib?",
      pilihan: ["Dua", "Tiga", "Empat", "Lima"],
      benar: 1,
      pembahasan: "Maghrib tiga rakaat. Subuh dua rakaat; Zuhur, Ashar, dan Isya empat rakaat.",
    },
    {
      tanya: "Kapan niat shalat dipasang?",
      pilihan: ["Sebelum wudhu", "Bersamaan dengan takbiratul ihram", "Setelah al-Fatihah", "Setelah salam"],
      benar: 1,
      pembahasan: "Niat dipasang bersamaan dengan takbiratul ihram.",
    },
    {
      tanya: "Tambahan lafal niat bagi makmum?",
      pilihan: ["Imaman", "Ma'muman", "Munfaridan", "Qashran"],
      benar: 1,
      pembahasan: "Makmum menambah 'ma'muman' dan imam menambah 'imaman' sebelum 'lillahi ta'ala'.",
    },
    {
      tanya: "Dzikir ruku' yang dikutip NU Online?",
      pilihan: [
        "Subhana rabbiyal 'adhimi wa bihamdihi",
        "Subhana rabbiyal a'la wa bihamdihi",
        "Sami'allahu liman hamidah",
        "Rabbighfirli",
      ],
      benar: 0,
      pembahasan: "Dzikir ruku' dibaca tiga kali; 'a'la' adalah dzikir sujud.",
    },
    {
      tanya: "Apa yang disunnahkan bila lupa membaca qunut Subuh?",
      pilihan: ["Mengulang shalat", "Sujud sahwi", "Tidak perlu apa-apa", "Menambah rakaat"],
      benar: 1,
      pembahasan: "Qunut termasuk sunnah ab'ad, sehingga bila terlewat disunnahkan sujud sahwi.",
    },
  ],
  terkait: [
    { materi: "shalat-wajib", slug: "syarat-dan-rukun" },
    { materi: "shalat-wajib", slug: "sujud-sahwi" },
  ],
};
