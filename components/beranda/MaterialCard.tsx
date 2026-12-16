import Link from "next/link";
import { IkonMateri } from "../IkonMateri";

export function MaterialCard({
  materiSlug,
  materi,
  slug,
  judul,
  deskripsi,
  langkah,
  kuis,
}: {
  materiSlug: string;
  materi: string;
  slug: string;
  judul: string;
  deskripsi: string;
  langkah: number;
  kuis: number;
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="gelap pola-islami relative grid h-32 place-items-center bg-gradient-to-br from-charcoal to-night">
        <span className="grid size-14 place-items-center rounded-full border border-gold/50 bg-night/60 text-gold transition group-hover:scale-110">
          <IkonMateri slug={materiSlug} className="size-7" />
        </span>
        <span className="absolute left-4 top-4 rounded-full bg-emerald px-3 py-1 text-xs font-medium text-white">{materi}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold text-ink">{judul}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{deskripsi}</p>
        <p className="mt-4 text-xs text-muted">
          {langkah > 0 ? `${langkah} langkah` : "Panduan"} {kuis > 0 && `· ${kuis} soal kuis`}
        </p>
        <Link
          href={`/${materiSlug}/${slug}`}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary after:absolute after:inset-0 hover:text-gold-deep"
        >
          Pelajari Selengkapnya <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
