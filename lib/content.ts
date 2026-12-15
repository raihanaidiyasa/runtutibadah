import { topikSchema, type Topik } from "./schema";
import { DAFTAR_MATERI } from "./materi";
import { wudhu } from "@/content/thaharah/wudhu/data";
import { najis } from "@/content/thaharah/najis-dan-cara-menyucikan/data";
import { istinja } from "@/content/thaharah/istinja/data";
import { tayamum } from "@/content/thaharah/tayamum/data";
import { mandiWajib } from "@/content/thaharah/mandi-wajib/data";
import { haid } from "@/content/thaharah/haid-nifas-istihadhah/data";
import { syaratRukunShalat } from "@/content/shalat-wajib/syarat-dan-rukun/data";
import { tataCaraShalat } from "@/content/shalat-wajib/tata-cara-dan-bacaan/data";
import { sujudSahwi } from "@/content/shalat-wajib/sujud-sahwi/data";
import { berjamaah } from "@/content/shalat-wajib/shalat-berjamaah/data";
import { shalatJumat } from "@/content/shalat-wajib/shalat-jumat/data";
import { jamakQashar } from "@/content/shalat-wajib/jamak-dan-qashar/data";
import { shalatOrangSakit } from "@/content/shalat-wajib/shalat-orang-sakit/data";
import { rawatib } from "@/content/shalat-sunnah/rawatib/data";
import { tahajud } from "@/content/shalat-sunnah/tahajud/data";
import { witir } from "@/content/shalat-sunnah/witir/data";
import { tarawih } from "@/content/shalat-sunnah/tarawih/data";
import { dhuha } from "@/content/shalat-sunnah/dhuha/data";
import { istikharah } from "@/content/shalat-sunnah/istikharah/data";
import { idulFitriDanAdha } from "@/content/shalat-sunnah/idul-fitri-dan-idul-adha/data";
import { gerhana } from "@/content/shalat-sunnah/gerhana/data";
import { istisqa } from "@/content/shalat-sunnah/istisqa/data";
import { zakatFitrah } from "@/content/zakat/zakat-fitrah/data";
import { emasDanPerak } from "@/content/zakat/emas-dan-perak/data";
import { perdagangan } from "@/content/zakat/perdagangan/data";
import { pertanian } from "@/content/zakat/pertanian/data";
import { peternakan } from "@/content/zakat/peternakan/data";
import { penghasilan } from "@/content/zakat/penghasilan/data";
import { delapanAsnaf } from "@/content/zakat/delapan-asnaf/data";
import { kalkulator } from "@/content/zakat/kalkulator/data";
import { hajiRukunWajib } from "@/content/haji/syarat-rukun-wajib/data";
import { memandikan } from "@/content/pengurusan-jenazah/memandikan/data";
import { menyalatkan } from "@/content/pengurusan-jenazah/menyalatkan/data";
import { khutbahSyaratRukun } from "@/content/khutbah/syarat-dan-rukun/data";
import { kurban } from "@/content/penyembelihan-hewan/kurban/data";
import { tataCaraMenyembelih } from "@/content/penyembelihan-hewan/tata-cara/data";

// Daftarkan data topik di sini. Semua data divalidasi saat build.
const mentah: unknown[] = [
  wudhu,
  najis,
  istinja,
  tayamum,
  mandiWajib,
  haid,
  syaratRukunShalat,
  tataCaraShalat,
  sujudSahwi,
  berjamaah,
  shalatJumat,
  jamakQashar,
  shalatOrangSakit,
  rawatib,
  tahajud,
  witir,
  tarawih,
  dhuha,
  istikharah,
  idulFitriDanAdha,
  gerhana,
  istisqa,
  zakatFitrah,
  emasDanPerak,
  perdagangan,
  pertanian,
  peternakan,
  penghasilan,
  delapanAsnaf,
  kalkulator,
  hajiRukunWajib,
  memandikan,
  menyalatkan,
  khutbahSyaratRukun,
  kurban,
  tataCaraMenyembelih,
];

export const semuaTopik: Topik[] = mentah.map((t) => topikSchema.parse(t));

export const topikDitinjau = (materi: string) =>
  semuaTopik.filter((t) => t.materi === materi && t.status === "ditinjau");

export const materiBolehDiindeks = (slug: string) => topikDitinjau(slug).length > 0;

export const slugMateri = DAFTAR_MATERI.map((m) => m.slug);

export const getTopik = (materi: string, slug: string) =>
  semuaTopik.find((t) => t.materi === materi && t.slug === slug);

// Pemeriksaan integritas: tiap topik harus terdaftar di DAFTAR_MATERI dan tiap tautan 'terkait' harus ada.
for (const t of semuaTopik) {
  const m = DAFTAR_MATERI.find((x) => x.slug === t.materi);
  if (!m || !m.topik.some((x) => x.slug === t.slug)) throw new Error(`Topik tak terdaftar: ${t.materi}/${t.slug}`);
  for (const r of t.terkait) {
    if (!semuaTopik.some((x) => x.materi === r.materi && x.slug === r.slug))
      throw new Error(`Tautan terkait tak ditemukan: ${t.materi}/${t.slug} -> ${r.materi}/${r.slug}`);
  }
}
