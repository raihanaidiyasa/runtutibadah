import Link from "next/link";
import { DAFTAR_MATERI } from "@/lib/materi";
import { SITE } from "@/lib/site";
import { buatMetadata } from "@/lib/seo";

export const metadata = buatMetadata({
  judul: `${SITE.name} — ${SITE.tagline}`,
  deskripsi: SITE.description,
  path: "/",
});

export default function Beranda() {
  return (
    <>
      <h1 className="text-3xl font-bold text-primary">{SITE.name}</h1>
      <p className="mt-2 text-lg text-muted">{SITE.tagline}</p>
      <p className="mt-4">{SITE.description}</p>
      <h2 className="mt-8 text-xl font-semibold">Pilih materi</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {DAFTAR_MATERI.map((m) => (
          <li key={m.slug} className="rounded-xl border border-line bg-surface p-4">
            <h3 className="text-lg font-semibold text-primary">
              <Link href={`/${m.slug}`} className="hover:underline">
                {m.judul}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-muted">{m.ringkas}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
