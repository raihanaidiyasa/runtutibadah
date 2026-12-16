import type { ReactNode } from "react";
import Link from "next/link";
import { semuaTopik } from "@/lib/content";
import type { Materi } from "@/lib/materi";
import { DaftarIsi } from "./DaftarIsi";

type Rujukan = { sumber: string; url?: string };

function DaftarTopik({ materi, aktif }: { materi: Materi; aktif: string }) {
  const ada = new Set(semuaTopik.filter((t) => t.materi === materi.slug).map((t) => t.slug));
  return (
    <ul className="space-y-1 text-sm">
      {materi.topik.map((t) =>
        ada.has(t.slug) ? (
          <li key={t.slug}>
            <Link
              href={`/${materi.slug}/${t.slug}`}
              aria-current={t.slug === aktif ? "page" : undefined}
              className={`block rounded-lg px-3 py-2 transition ${
                t.slug === aktif ? "bg-emerald/10 font-semibold text-primary" : "text-ink hover:bg-white"
              }`}
            >
              {t.judul}
            </Link>
          </li>
        ) : (
          <li key={t.slug} className="px-3 py-2 text-muted/70">
            {t.judul}
          </li>
        ),
      )}
    </ul>
  );
}

const sticky = "sticky top-20 max-h-[calc(100vh-6rem)] self-start overflow-y-auto";

export function DetailMateri({
  materi,
  aktif,
  rujukan,
  children,
}: {
  materi: Materi;
  aktif: string;
  rujukan: Rujukan[];
  children: ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_240px]">
      <aside aria-label={`Daftar materi ${materi.judul}`} className="lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-y-auto">
        <details className="rounded-xl border border-line bg-white lg:hidden">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-ink">Daftar materi: {materi.judul}</summary>
          <div className="border-t border-line p-2">
            <DaftarTopik materi={materi} aktif={aktif} />
          </div>
        </details>
        <div className="hidden lg:block">
          <p className="px-3 text-xs font-semibold uppercase tracking-widest text-gold-deep">{materi.judul}</p>
          <div className="mt-2">
            <DaftarTopik materi={materi} aktif={aktif} />
          </div>
        </div>
      </aside>

      <article id="isi-materi" className="min-w-0">
        {children}
      </article>

      <aside aria-label="Di halaman ini dan rujukan" className={`hidden xl:block ${sticky}`}>
        <DaftarIsi />
        {rujukan.length > 0 && (
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Rujukan</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {rujukan.map((r) => (
                <li key={r.sumber}>
                  {r.url ? (
                    <a href={r.url} rel="noopener" className="text-primary underline-offset-2 hover:underline">
                      {r.sumber}
                    </a>
                  ) : (
                    r.sumber
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
