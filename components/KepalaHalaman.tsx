import type { ReactNode } from "react";
import { Breadcrumb } from "./Breadcrumb";
import { IkonMateri } from "./IkonMateri";

type Props = {
  judul: string;
  /** Teks pendek di atas judul, mis. nama materi. */
  label?: string;
  ringkas?: ReactNode;
  breadcrumb?: { nama: string; path: string }[];
  ikon?: string;
};

// Pita gelap di atas halaman dalam, senada dengan beranda.
export function KepalaHalaman({ judul, label, ringkas, breadcrumb, ikon }: Props) {
  return (
    <div className="gelap pola-islami border-b border-white/10 bg-night text-ivory">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:pb-12">
        {breadcrumb && <Breadcrumb items={breadcrumb} gelap />}
        <div className="mt-6 flex items-start gap-4">
          {ikon && (
            <span className="hidden size-14 shrink-0 place-items-center rounded-2xl border border-gold/40 bg-charcoal text-gold sm:grid">
              <IkonMateri slug={ikon} className="size-7" />
            </span>
          )}
          <div>
            {label && <p className="text-xs uppercase tracking-[0.2em] text-gold">{label}</p>}
            <h1 className="mt-1 text-3xl leading-tight sm:text-4xl">{judul}</h1>
            {ringkas && <div className="mt-3 text-sm text-mist sm:text-base">{ringkas}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Kontainer({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-7xl px-4 py-10">{children}</div>;
}
