import { topikSchema, type Topik } from "./schema";
import { DAFTAR_MATERI } from "./materi";
import { wudhu } from "@/content/thaharah/wudhu/data";

// Tahap 2+: daftarkan data topik di sini. Semua data divalidasi saat build.
const mentah: unknown[] = [wudhu];

export const semuaTopik: Topik[] = mentah.map((t) => topikSchema.parse(t));

export const topikDitinjau = (materi: string) =>
  semuaTopik.filter((t) => t.materi === materi && t.status === "ditinjau");

export const materiBolehDiindeks = (slug: string) => topikDitinjau(slug).length > 0;

export const slugMateri = DAFTAR_MATERI.map((m) => m.slug);

export const getTopik = (materi: string, slug: string) =>
  semuaTopik.find((t) => t.materi === materi && t.slug === slug);
