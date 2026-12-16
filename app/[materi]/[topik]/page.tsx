import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getMateri } from "@/lib/materi";
import { getTopik, semuaTopik } from "@/lib/content";
import { buatMetadata, jsonLdArtikel } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { KepalaHalaman } from "@/components/KepalaHalaman";
import { DetailMateri } from "@/components/DetailMateri";
import { JsonLd } from "@/components/JsonLd";
import { JawabanSingkat } from "@/components/JawabanSingkat";
import { PanduanLangkah } from "@/components/PanduanLangkah";
import { Checklist } from "@/components/Checklist";
import { Dalil } from "@/components/Dalil";
import { Kuis } from "@/components/Kuis";

export const dynamicParams = false;

type Props = { params: Promise<{ materi: string; topik: string }> };

export function generateStaticParams() {
  return semuaTopik.map((t) => ({ materi: t.materi, topik: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { materi, topik } = await params;
  const t = getTopik(materi, topik);
  if (!t) return {};
  return buatMetadata({
    judul: `${t.judul}: Panduan Praktik Menurut Mazhab Syafi'i`,
    deskripsi: t.deskripsi,
    path: `/${t.materi}/${t.slug}`,
    noindex: t.status !== "ditinjau",
  });
}

export default async function HalamanTopik({ params }: Props) {
  const { materi, topik } = await params;
  const t = getTopik(materi, topik);
  const m = getMateri(materi);
  if (!t || !m) notFound();

  const { default: Isi } = await import(`../../../content/${t.materi}/${t.slug}/isi.mdx`);
  const path = `/${t.materi}/${t.slug}`;
  const tanggal = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(new Date(t.diperbarui));

  return (
    <>
      <JsonLd data={jsonLdArtikel({ judul: t.judul, deskripsi: t.deskripsi, path, diperbarui: t.diperbarui })} />
      <KepalaHalaman
        label={m.judul}
        judul={t.judul}
        ikon={m.slug}
        breadcrumb={[
          { nama: "Beranda", path: "/" },
          { nama: m.judul, path: `/${m.slug}` },
          { nama: t.judul, path },
        ]}
        ringkas={`Diperbarui ${tanggal} · Rujukan: mazhab Syafi'i · ${SITE.name}`}
      />
      <DetailMateri materi={m} aktif={t.slug} rujukan={t.rujukan}>
      {t.status === "draf" && (
        <p role="note" className="rounded-lg border border-gold bg-surface p-3 text-sm">
          <strong>Draf.</strong> Materi ini belum ditinjau oleh pengelola dan tidak diindeks mesin pencari.
          Jangan dijadikan satu-satunya pegangan.
        </p>
      )}

      <div className="mt-6">
        <JawabanSingkat>{t.jawabanSingkat}</JawabanSingkat>
      </div>

      {t.langkah.length > 0 && (
        <div className="mt-8">
          <PanduanLangkah id={`${t.materi}/${t.slug}`} langkah={t.langkah} />
        </div>
      )}

      {t.checklist.map((c) => (
        <div key={c.judul} className="mt-6">
          <Checklist id={`${t.materi}/${t.slug}/${c.judul}`} judul={c.judul} items={c.items} />
        </div>
      ))}

      <div className="mt-8">
        <Isi />
      </div>

      {t.dalil.length > 0 && (
        <section className="mt-10" aria-labelledby="judul-dalil">
          <h2 id="judul-dalil" className="text-2xl font-semibold text-primary">
            Dalil
          </h2>
          <div className="mt-3 space-y-4">
            {t.dalil.map((d) => (
              <Dalil key={d.rujukan} dalil={d} />
            ))}
          </div>
        </section>
      )}

      {t.kuis.length > 0 && (
        <div className="mt-10">
          <Kuis soal={t.kuis} />
        </div>
      )}

      <section className="mt-10" aria-labelledby="judul-rujukan">
        <h2 id="judul-rujukan" className="text-2xl font-semibold text-primary">
          Sumber
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-sm">
          {t.rujukan.map((r) => (
            <li key={r.sumber}>
              {r.url ? (
                <a href={r.url} rel="noopener" className="text-primary underline">
                  {r.sumber}
                </a>
              ) : (
                r.sumber
              )}
              . {r.keterangan}
            </li>
          ))}
        </ul>
      </section>

      {t.terkait.length > 0 && (
        <nav className="mt-8" aria-label="Topik terkait">
          <h2 className="text-xl font-semibold">Topik terkait</h2>
          <ul className="mt-2 list-disc pl-6">
            {t.terkait.map((r) => (
              <li key={`${r.materi}/${r.slug}`}>
                <Link href={`/${r.materi}/${r.slug}`} className="text-primary underline">
                  {r.slug}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      </DetailMateri>
    </>
  );
}
