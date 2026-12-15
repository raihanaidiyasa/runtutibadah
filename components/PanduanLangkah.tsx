"use client";

import type { Langkah } from "@/lib/schema";
import { useProgres } from "@/lib/useProgres";
import { BacaanArab } from "./BacaanArab";

export function PanduanLangkah({ id, langkah }: { id: string; langkah: Langkah[] }) {
  const { selesai, toggle, reset } = useProgres(`langkah:${id}`);
  const jumlah = selesai.size;
  const berikutnya = langkah.findIndex((_, i) => !selesai.has(i));

  return (
    <section aria-labelledby="judul-langkah">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="judul-langkah" className="text-2xl font-semibold text-primary">
          Tata cara langkah demi langkah
        </h2>
        <button
          type="button"
          onClick={reset}
          className="rounded border border-line px-3 py-1 text-sm text-muted hover:bg-surface"
        >
          Ulangi dari awal
        </button>
      </div>
      <p className="mt-1 text-sm text-muted" aria-live="polite">
        {jumlah} dari {langkah.length} langkah ditandai selesai. Centang hanya membantu latihan dan
        tersimpan di perangkat ini.
      </p>
      <progress
        className="mt-2 h-2 w-full accent-primary"
        value={jumlah}
        max={langkah.length}
        aria-label="Progres langkah"
      />
      <ol className="mt-4 space-y-3">
        {langkah.map((l, i) => {
          const sudah = selesai.has(i);
          return (
            <li
              key={l.judul}
              className={`rounded-xl border p-4 ${
                i === berikutnya ? "border-gold bg-surface" : "border-line bg-surface/60"
              }`}
            >
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={sudah}
                  onChange={() => toggle(i)}
                  className="mt-1.5 size-5 accent-primary"
                />
                <span className="font-semibold">
                  {i + 1}. {l.judul}
                  {l.rukun && (
                    <span className="ml-2 rounded bg-primary px-2 py-0.5 text-xs font-medium text-white">
                      Rukun
                    </span>
                  )}
                </span>
              </label>
              <p className="mt-2 pl-8">{l.uraian}</p>
              {l.bacaan && (
                <div className="mt-3 pl-8">
                  <BacaanArab bacaan={l.bacaan} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
