import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { DAFTAR_MATERI, getMateri } from "@/lib/materi";
import { materiBolehDiindeks, semuaTopik } from "@/lib/content";
import { buatMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

export const dynamicParams = false;

export function generateStaticParams() {
  return DAFTAR_MATERI.map((m) => ({ materi: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ materi: string }> }): Promise<Metadata> {
  const m = getMateri((await params).materi);
  if (!m) return {};
  return buatMetadata({
    judul: `${m.judul}: Tata Cara dan Panduan Praktik`,
    deskripsi: m.ringkas,
    path: `/${m.slug}`,
    noindex: !materiBolehDiindeks(m.slug),
  });
}

export default async function HalamanMateri({ params }: { params: Promise<{ materi: string }> }) {
  const m = getMateri((await params).materi);
  if (!m) notFound();
  const ada = new Map(semuaTopik.filter((t) => t.materi === m.slug).map((t) => [t.slug, t.status]));

  return (
    <>
      <Breadcrumb items={[{ nama: "Beranda", path: "/" }, { nama: m.judul, path: `/${m.slug}` }]} />
      <h1 className="mt-4 text-3xl font-bold text-primary">{m.judul}</h1>
      <p className="mt-2 text-muted">{m.ringkas}</p>
      <ul className="mt-6 space-y-2">
        {m.topik.map((t) => (
          <li key={t.slug} className="rounded-lg border border-line bg-surface px-4 py-3">
            {ada.has(t.slug) ? (
              <Link href={`/${m.slug}/${t.slug}`} className="font-medium text-primary hover:underline">
                {t.judul}
                {ada.get(t.slug) === "draf" && <em className="ml-2 text-sm text-muted">(draf)</em>}
              </Link>
            ) : (
              <span className="text-muted">
                {t.judul} <em className="text-sm">(segera hadir)</em>
              </span>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
