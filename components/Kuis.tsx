"use client";

import { useState } from "react";
import type { Topik } from "@/lib/schema";

export function Kuis({ soal }: { soal: Topik["kuis"] }) {
  const [jawab, setJawab] = useState<Record<number, number>>({});
  const terjawab = Object.keys(jawab).length;
  const benar = soal.filter((s, i) => jawab[i] === s.benar).length;

  return (
    <section aria-labelledby="judul-kuis" className="rounded-2xl border border-line bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="judul-kuis" className="text-2xl font-semibold text-primary">
          Uji pemahaman
        </h2>
        <button
          type="button"
          onClick={() => setJawab({})}
          className="rounded border border-line px-3 py-1 text-sm text-muted hover:bg-surface"
        >
          Ulangi kuis
        </button>
      </div>
      <p className="mt-1 text-sm text-muted" aria-live="polite">
        {terjawab === soal.length
          ? `Skor Anda: ${benar} dari ${soal.length}.`
          : `${terjawab} dari ${soal.length} soal terjawab.`}
      </p>
      <ol className="mt-4 space-y-5">
        {soal.map((s, i) => {
          const dipilih = jawab[i];
          const sudah = dipilih !== undefined;
          return (
            <li key={s.tanya}>
              <fieldset>
                <legend className="font-semibold">
                  {i + 1}. {s.tanya}
                </legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {s.pilihan.map((p, j) => {
                    const gaya = !sudah
                      ? "border-line bg-surface hover:border-gold"
                      : j === s.benar
                        ? "border-primary bg-primary/10"
                        : j === dipilih
                          ? "border-danger bg-danger/10"
                          : "border-line bg-surface opacity-70";
                    return (
                      <label
                        key={p}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 ${gaya}`}
                      >
                        <input
                          type="radio"
                          name={`soal-${i}`}
                          checked={dipilih === j}
                          disabled={sudah}
                          onChange={() => setJawab((a) => ({ ...a, [i]: j }))}
                          className="mt-1.5 size-4 accent-primary"
                        />
                        <span className="min-w-0 break-words">{p}</span>
                      </label>
                    );
                  })}
                </div>
                {sudah && (
                  <p className="mt-2 rounded-lg bg-surface p-3 text-sm" role="status">
                    <strong>{dipilih === s.benar ? "Benar. " : "Kurang tepat. "}</strong>
                    {s.pembahasan}
                  </p>
                )}
              </fieldset>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
