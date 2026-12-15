import type { Dalil as DalilT } from "@/lib/schema";

export function Dalil({ dalil }: { dalil: DalilT }) {
  return (
    <blockquote className="rounded-xl border border-line bg-surface p-4">
      {dalil.arab && (
        <p lang="ar" dir="rtl" className="font-arab text-2xl leading-loose">
          {dalil.arab}
        </p>
      )}
      <p className="mt-2">{dalil.terjemah}</p>
      <footer className="mt-2 text-sm text-muted">
        {dalil.rujukan}
        {dalil.derajat ? ` · ${dalil.derajat}` : ""}
        {dalil.verifikasi === "perlu-verifikasi" && (
          <strong className="ml-2 text-danger">PERLU VERIFIKASI</strong>
        )}
      </footer>
    </blockquote>
  );
}
