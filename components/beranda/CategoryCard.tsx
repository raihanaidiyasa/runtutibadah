import Link from "next/link";
import { IkonMateri } from "../IkonMateri";

export function CategoryCard({
  slug,
  judul,
  ringkas,
  tersedia,
  total,
}: {
  slug: string;
  judul: string;
  ringkas: string;
  tersedia: number;
  total: number;
}) {
  return (
    <Link
      href={`/${slug}`}
      className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl"
    >
      <span className="grid size-12 place-items-center rounded-xl bg-night text-gold transition group-hover:bg-emerald group-hover:text-white">
        <IkonMateri slug={slug} className="size-6" />
      </span>
      <h3 className="mt-4 text-xl font-semibold text-ink">{judul}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{ringkas}</p>
      <p className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
        <span>
          {tersedia} dari {total} topik
        </span>
        <span aria-hidden="true" className="text-gold-deep transition group-hover:translate-x-1">
          &rarr;
        </span>
      </p>
    </Link>
  );
}
