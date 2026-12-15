export type TopikRef = { slug: string; judul: string };
export type Materi = { slug: string; judul: string; ringkas: string; topik: TopikRef[] };

const t = (slug: string, judul: string): TopikRef => ({ slug, judul });

export const DAFTAR_MATERI: Materi[] = [
  {
    slug: "thaharah",
    judul: "Thaharah",
    ringkas: "Bersuci: air, najis, wudhu, tayamum, mandi wajib, dan haid.",
    topik: [
      t("macam-air", "Macam-macam Air"),
      t("najis-dan-cara-menyucikan", "Najis dan Cara Menyucikannya"),
      t("istinja", "Istinja"),
      t("wudhu", "Wudhu"),
      t("tayamum", "Tayamum"),
      t("mandi-wajib", "Mandi Wajib"),
      t("haid-nifas-istihadhah", "Haid, Nifas, dan Istihadhah"),
    ],
  },
  {
    slug: "shalat-wajib",
    judul: "Shalat Wajib",
    ringkas: "Syarat, rukun, tata cara, dan bacaan shalat lima waktu.",
    topik: [
      t("syarat-dan-rukun", "Syarat dan Rukun Shalat"),
      t("tata-cara-dan-bacaan", "Tata Cara dan Bacaan Shalat"),
      t("sujud-sahwi", "Sujud Sahwi"),
      t("shalat-berjamaah", "Shalat Berjamaah"),
      t("shalat-jumat", "Shalat Jumat"),
      t("jamak-dan-qashar", "Shalat Jamak dan Qashar"),
      t("shalat-orang-sakit", "Shalat bagi Orang Sakit"),
    ],
  },
  {
    slug: "shalat-sunnah",
    judul: "Shalat Sunnah",
    ringkas: "Rawatib, tahajud, witir, tarawih, dhuha, dan shalat sunnah lainnya.",
    topik: [
      t("rawatib", "Shalat Rawatib"),
      t("tahajud", "Shalat Tahajud"),
      t("witir", "Shalat Witir"),
      t("tarawih", "Shalat Tarawih"),
      t("dhuha", "Shalat Dhuha"),
      t("istikharah", "Shalat Istikharah"),
      t("idul-fitri-dan-idul-adha", "Shalat Idul Fitri dan Idul Adha"),
      t("gerhana", "Shalat Gerhana"),
      t("istisqa", "Shalat Istisqa"),
    ],
  },
  {
    slug: "zakat",
    judul: "Zakat",
    ringkas: "Zakat fitrah dan mal, nisab, delapan asnaf, serta kalkulator.",
    topik: [
      t("zakat-fitrah", "Zakat Fitrah"),
      t("emas-dan-perak", "Zakat Emas dan Perak"),
      t("perdagangan", "Zakat Perdagangan"),
      t("pertanian", "Zakat Pertanian"),
      t("peternakan", "Zakat Peternakan"),
      t("penghasilan", "Zakat Penghasilan"),
      t("delapan-asnaf", "Delapan Asnaf Penerima Zakat"),
      t("kalkulator", "Kalkulator Zakat"),
    ],
  },
  {
    slug: "haji",
    judul: "Haji dan Umrah",
    ringkas: "Syarat, rukun, wajib, miqat, ihram, urutan manasik, dan dam.",
    topik: [
      t("syarat-rukun-wajib", "Syarat, Rukun, dan Wajib Haji"),
      t("jenis-haji", "Jenis Haji: Ifrad, Tamattu', Qiran"),
      t("miqat-dan-ihram", "Miqat dan Ihram"),
      t("urutan-manasik", "Urutan Manasik Haji"),
      t("larangan-ihram-dan-dam", "Larangan Ihram dan Dam"),
      t("umrah", "Tata Cara Umrah"),
    ],
  },
  {
    slug: "pengurusan-jenazah",
    judul: "Pengurusan Jenazah",
    ringkas: "Memandikan, mengafani, menyalatkan, dan menguburkan jenazah.",
    topik: [
      t("menjelang-wafat", "Menjelang Wafat"),
      t("memandikan", "Memandikan Jenazah"),
      t("mengafani", "Mengafani Jenazah"),
      t("menyalatkan", "Menyalatkan Jenazah"),
      t("menguburkan", "Menguburkan Jenazah"),
      t("takziah", "Takziah"),
    ],
  },
  {
    slug: "khutbah",
    judul: "Khutbah",
    ringkas: "Syarat, rukun, dan susunan khutbah Jumat dan hari raya.",
    topik: [
      t("syarat-dan-rukun", "Syarat dan Rukun Khutbah"),
      t("khutbah-jumat", "Khutbah Jumat"),
      t("khutbah-id", "Khutbah Idul Fitri dan Idul Adha"),
      t("penyusun-kerangka", "Penyusun Kerangka Khutbah"),
    ],
  },
  {
    slug: "penyembelihan-hewan",
    judul: "Penyembelihan Hewan",
    ringkas: "Syarat, tata cara, kurban, dan akikah.",
    topik: [
      t("syarat-dan-rukun", "Syarat dan Rukun Penyembelihan"),
      t("tata-cara", "Tata Cara Menyembelih"),
      t("kurban", "Kurban"),
      t("akikah", "Akikah"),
    ],
  },
];

export const getMateri = (slug: string) => DAFTAR_MATERI.find((m) => m.slug === slug);
