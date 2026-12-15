import type { Bacaan } from "@/lib/schema";

export function BacaanArab({ bacaan }: { bacaan: Bacaan }) {
  return (
    <figure className="rounded-xl border border-line bg-surface p-4">
      <figcaption className="mb-2 text-sm font-semibold text-primary">{bacaan.judul}</figcaption>
      {bacaan.arab && (
        <p lang="ar" dir="rtl" className="font-arab text-3xl leading-loose">
          {bacaan.arab}
        </p>
      )}
      <p className="mt-2 italic">{bacaan.latin}</p>
      <p className="mt-1 text-muted">Artinya: {bacaan.arti}</p>
    </figure>
  );
}
