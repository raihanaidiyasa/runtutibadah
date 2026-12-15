import type { TopikInput } from "@/lib/schema";

export const khutbahSyaratRukun: TopikInput = {
  materi: "khutbah",
  slug: "syarat-dan-rukun",
  judul: "Syarat dan Rukun Khutbah Jumat",
  deskripsi:
    "Lima rukun khutbah Jumat menurut mazhab Syafi'i: hamdalah, shalawat, wasiat takwa, ayat Al-Qur'an, dan doa, serta syarat khatib dan bahasa khutbah.",
  jawabanSingkat:
    "Khutbah Jumat dua kali, dipisah duduk. Lima rukunnya: memuji Allah, membaca shalawat Nabi, berwasiat takwa, membaca ayat Al-Qur'an, dan mendoakan kaum mukminin. Rukun harus berbahasa Arab, tertib, dan berkesinambungan. Isi nasihat di luar rukun boleh berbahasa Indonesia.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online Jatim, Syaifullah: Berikut 5 Rukun Khutbah Jumat dan Penjelasannya (13 Mei 2022)",
      keterangan: "Lima rukun beserta lafal hamdalah dan shalawat yang sah; mengutip al-Minhaj al-Qawim dan Hasyiyah at-Tarmasi.",
      url: "https://jatim.nu.or.id/keislaman/berikut-5-rukun-khutbah-jumat-dan-penjelasannya-pp1iC",
    },
    {
      sumber: "NU Online: Hukum Khutbah Berbahasa Indonesia (17 November 2017)",
      keterangan: "Dua khutbah, bahasa Arab pada rukun, dan bahasa non-Arab pada isi khutbah; mengutip I'anatut Thalibin dan hadis Muslim.",
      url: "https://nu.or.id/syariah/hukum-khutbah-berbahasa-indonesia-5khzq",
    },
    {
      sumber: "NU Online (4 Agustus 2018): Syarat-syarat Khutbah dan Penjelasannya (I)",
      keterangan: "Dua belas syarat khutbah; enam syarat pertama dimuat di halaman ini.",
      url: "https://nu.or.id/syariah/syarat-syarat-khutbah-dan-penjelasannya-i-tePWC",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. Muslim (dikutip NU Online; nomor hadis belum dicocokkan)",
      arab: "أَنَّ رَسُولَ اللَّهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ كَانَ يَخْطُبُ قَائِمًا ثُمَّ يَجْلِسُ ثُمَّ يَقُومُ فَيَخْطُبُ قَائِمًا",
      terjemah: "Rasulullah SAW berkhutbah berdiri, kemudian duduk, kemudian berdiri lagi melanjutkan khutbahnya.",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Memuji Allah (hamdalah)",
      uraian: "Memakai kata 'Allah' dan kata satu akar dengan 'hamdun', misalnya alhamdu lillah. 'Asy-syukru lillah' atau 'alhamdu lir-rahman' tidak mencukupi.",
      rukun: true,
    },
    {
      judul: "Shalawat kepada Nabi",
      uraian: "Memakai kata 'ash-shalatu' dan isim dhahir nama Nabi (Muhammad, Ahmad, ar-Rasul, an-Nabi, dan sebagainya); kata ganti tidak cukup menurut pendapat yang kuat.",
      rukun: true,
    },
    {
      judul: "Wasiat takwa",
      uraian: "Tidak ada lafal tertentu; yang penting nasihat untuk taat dan menjauhi maksiat.",
      rukun: true,
    },
    {
      judul: "Duduk sebentar di antara dua khutbah",
      uraian: "Khutbah dipisah dengan duduk, lalu dilanjutkan khutbah kedua.",
    },
    {
      judul: "Ayat Al-Qur'an dan doa untuk kaum mukminin",
      uraian: "Dua rukun terakhir: membaca ayat Al-Qur'an dan mendoakan kaum mukminin.",
      rukun: true,
    },
  ],
  checklist: [
    {
      judul: "Syarat khatib dan khutbah (enam dari dua belas)",
      items: [
        "Khatib laki-laki",
        "Khutbah diperdengarkan dan didengar jamaah yang mengesahkan Jumat",
        "Dibaca di kawasan bangunan rumah penduduk",
        "Khatib suci dari dua hadats",
        "Khatib suci dari najis",
        "Khatib menutup aurat",
      ],
    },
  ],
  kuis: [
    {
      tanya: "Berapa rukun khutbah Jumat dalam mazhab Syafi'i?",
      pilihan: ["Tiga", "Empat", "Lima", "Enam"],
      benar: 2,
      pembahasan: "Memuji Allah, shalawat Nabi, wasiat takwa, ayat Al-Qur'an, dan mendoakan kaum mukminin.",
    },
    {
      tanya: "Mana yang termasuk rukun khutbah?",
      pilihan: ["Membaca ayat Al-Qur'an", "Membaca doa qunut", "Membaca surat Al-Ikhlas tiga kali", "Menyebut nama khatib"],
      benar: 0,
      pembahasan: "Lima rukun: memuji Allah, shalawat Nabi, wasiat takwa, membaca ayat Al-Qur'an, dan mendoakan kaum mukminin.",
    },
    {
      tanya: "Bolehkah isi khutbah di luar rukun berbahasa Indonesia?",
      pilihan: ["Tidak boleh", "Boleh dan tidak memutus muwalah", "Boleh tapi batal", "Hanya di khutbah kedua"],
      benar: 1,
      pembahasan: "Keterangan Ibnu Qasim dalam I'anatut Thalibin: bahasa Arab terbatas pada rukun-rukunnya.",
    },
  ],
  terkait: [{ materi: "shalat-wajib", slug: "shalat-jumat" }],
};
