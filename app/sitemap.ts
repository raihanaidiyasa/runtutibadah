import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { DAFTAR_MATERI } from "@/lib/materi";
import { materiBolehDiindeks, semuaTopik } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const statis = ["/", "/tentang", "/rujukan"].map((p) => ({ url: absoluteUrl(p) }));
  const materi = DAFTAR_MATERI.filter((m) => materiBolehDiindeks(m.slug)).map((m) => ({
    url: absoluteUrl(`/${m.slug}`),
  }));
  const topik = semuaTopik
    .filter((t) => t.status === "ditinjau")
    .map((t) => ({ url: absoluteUrl(`/${t.materi}/${t.slug}`), lastModified: t.diperbarui }));
  return [...statis, ...materi, ...topik];
}
