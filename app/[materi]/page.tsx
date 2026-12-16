import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { DAFTAR_MATERI, getMateri } from "@/lib/materi";
import { materiBolehDiindeks, semuaTopik } from "@/lib/content";
import { buatMetadata } from "@/lib/seo";
import { KepalaHalaman, Kontainer } from "@/components/KepalaHalaman";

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

  const tersedia = m.topik.filter((t) => ada.has(t.slug)).length;

  return (
    <>
      <KepalaHalaman
        label="Materi Ibadah"
        judul={m.judul}
        ikon={m.slug}
        breadcrumb={[{ nama: "Beranda", path: "/" }, { nama: m.judul, path: `/${m.slug}` }]}
        ringkas={`${m.ringkas} ${tersedia} dari ${m.topik.length} topik sudah tersedia.`}
      />
      <Kontainer>
        <ol className="grid gap-3 sm:grid-cols-2">
          {m.topik.map((t, i) => (
            <li key={t.slug}>
              {ada.has(t.slug) ? (
                <Link
                  href={`/${m.slug}/${t.slug}`}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-gold hover:shadow-lg"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-night text-gold transition group-hover:bg-emerald group-hover:text-white">
                    {i + 1}
                  </span>
                  <span className="font-medium text-ink">
                    {t.judul}
                    {ada.get(t.slug) === "draf" && <em className="ml-2 text-xs not-italic text-gold-deep">draf</em>}
                  </span>
                </Link>
              ) : (
                <div className="flex h-full items-center gap-4 rounded-2xl border border-dashed border-line bg-white/50 p-4 text-muted">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line">{i + 1}</span>
                  <span>
                    {t.judul} <em className="text-xs">(segera hadir)</em>
                  </span>
                </div>
              )}
            </li>
          ))}
        </ol>
      </Kontainer>
    </>
  );
}
