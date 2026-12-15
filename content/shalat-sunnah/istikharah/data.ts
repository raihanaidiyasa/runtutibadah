import type { TopikInput } from "@/lib/schema";

export const istikharah: TopikInput = {
  materi: "shalat-sunnah",
  slug: "istikharah",
  judul: "Shalat Istikharah",
  deskripsi:
    "Cara shalat istikharah menurut NU Online: dua rakaat dengan Al-Kafirun dan Al-Ikhlas, lalu doa istikharah, dan bagaimana memahami hasilnya.",
  jawabanSingkat:
    "Istikharah adalah shalat dua rakaat untuk memohon pilihan terbaik pada urusan yang boleh dipilih. Rakaat pertama Al-Fatihah dan Al-Kafirun, rakaat kedua Al-Fatihah dan Al-Ikhlas, lalu berdoa setelah salam. Urusan wajib dan haram tidak perlu diistikharahi.",
  status: "draf",
  diperbarui: "2026-12-15",
  rujukan: [
    {
      sumber: "NU Online, mengutip KH MA Sahal Mahfudh: Tata Cara dan Doa Shalat Istikharah (diunggah ulang)",
      keterangan: "Niat, surat, doa, dan hasil istikharah; mengutip al-Adzkar Imam an-Nawawi dan HR. al-Bukhari dari Jabir.",
      url: "https://islam.nu.or.id/shalat/tata-cara-dan-doa-shalat-istikharah-yctCt",
    },
  ],
  dalil: [
    {
      jenis: "hadis",
      rujukan: "HR. al-Bukhari, dari Jabir bin Abdillah (dikutip NU Online; nomor hadis belum dicocokkan)",
      arab: "اذا هم أحد كم بالأمر فليركع ركعتين ثم ليقل",
      terjemah: "Jika di antara kalian hendak melakukan suatu perkara, hendaklah shalat dua rakaat, kemudian berdoa...",
      verifikasi: "perlu-verifikasi",
    },
  ],
  langkah: [
    {
      judul: "Pastikan urusannya boleh dipilih",
      uraian:
        "Perkara wajib dan haram tidak perlu diistikharahi karena tidak ada pilihan. Contoh yang boleh: pilihan pekerjaan.",
    },
    {
      judul: "Niat shalat istikharah dua rakaat",
      uraian: "Niat dalam hati bersamaan takbiratul ihram.",
      bacaan: {
        judul: "Niat istikharah",
        arab: "أُصَلِّيْ سُنَّةَ الْاِسْتِخَارَةِ رَكْعَتَيْنِ لِلّٰهِ تَعَالَى",
        latin: "Ushalli sunnatal istikharati rak'ataini lillahi ta'ala.",
        arti: "Aku berniat shalat istikharah dua rakaat karena Allah ta'ala.",
      },
    },
    {
      judul: "Baca surat",
      uraian: "Rakaat pertama setelah Al-Fatihah membaca Al-Kafirun; rakaat kedua setelah Al-Fatihah membaca Al-Ikhlas.",
    },
    {
      judul: "Berdoa setelah salam",
      uraian:
        "Baca doa istikharah (dari hadis Jabir, riwayat al-Bukhari), sebutkan urusan yang dimaksud pada bagian yang ditunjuk doa itu.",
    },
    {
      judul: "Perhatikan hasilnya",
      uraian:
        "Menurut artikel ini, biasanya timbul rasa tenang dan mantap pada salah satu pilihan; bisa juga lewat mimpi. Bila masih ragu, istikharah dapat diulang dua atau tiga kali.",
    },
  ],
  kuis: [
    {
      tanya: "Surat pada rakaat pertama istikharah menurut artikel ini?",
      pilihan: ["Al-Ikhlas", "Al-Kafirun", "An-Nas", "Al-Falaq"],
      benar: 1,
      pembahasan: "Rakaat pertama Al-Kafirun, rakaat kedua Al-Ikhlas.",
    },
    {
      tanya: "Urusan mana yang tidak perlu diistikharahi?",
      pilihan: ["Memilih pekerjaan", "Shalat atau tidak shalat", "Memilih tempat tinggal", "Memilih usaha"],
      benar: 1,
      pembahasan: "Yang wajib harus dilakukan dan yang haram harus ditinggalkan, jadi tidak ada pilihan.",
    },
    {
      tanya: "Bila masih ragu setelah istikharah, apa yang disebut artikel ini?",
      pilihan: ["Meninggalkan urusannya", "Diulang dua atau tiga kali", "Membayar kafarat", "Tidak boleh diulang"],
      benar: 1,
      pembahasan: "Istikharah dapat diulang dua atau tiga kali.",
    },
  ],
  terkait: [{ materi: "shalat-sunnah", slug: "dhuha" }],
};
