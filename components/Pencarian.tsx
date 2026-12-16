"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export type ItemCari = { materi: string; judul: string; url: string };

const normal = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s]/g, " ");

export function Pencarian({ indeks }: { indeks: ItemCari[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [q, setQ] = useState("");

  const kata = normal(q).split(/\s+/).filter(Boolean);
  const hasil = kata.length
    ? indeks.filter((i) => kata.every((k) => normal(`${i.judul} ${i.materi}`).includes(k))).slice(0, 8)
    : [];

  const tutup = () => {
    dialog.current?.close();
    setQ("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          dialog.current?.showModal();
          input.current?.focus();
        }}
        aria-label="Cari materi"
        className="grid size-10 place-items-center rounded-full border border-white/15 text-ivory transition hover:border-gold hover:text-gold"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" className="size-5" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        aria-label="Pencarian materi"
        onClick={(e) => e.target === dialog.current && tutup()}
        onClose={() => setQ("")}
        className="gelap m-auto mt-[12vh] w-[min(92vw,34rem)] rounded-2xl border border-white/10 bg-charcoal p-0 text-ivory shadow-2xl backdrop:bg-night/80"
      >
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (hasil[0]) {
              router.push(hasil[0].url);
              tutup();
            }
          }}
          className="p-4"
        >
          <label htmlFor="cari" className="sr-only">
            Cari materi atau topik
          </label>
          <input
            id="cari"
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari topik, misalnya wudhu atau zakat fitrah"
            autoComplete="off"
            className="w-full rounded-lg border border-white/15 bg-night px-4 py-3 text-ivory placeholder:text-mist focus:border-gold focus:outline-none"
          />
          <div aria-live="polite" className="mt-3 min-h-16 text-sm">
            {kata.length === 0 ? (
              <p className="text-mist">Ketik untuk mencari di seluruh materi.</p>
            ) : hasil.length === 0 ? (
              <p className="text-mist">Tidak ada topik yang cocok dengan &ldquo;{q}&rdquo;.</p>
            ) : (
              <ul className="space-y-1">
                {hasil.map((h) => (
                  <li key={h.url}>
                    <a
                      href={h.url}
                      onClick={(e) => {
                        e.preventDefault();
                        router.push(h.url);
                        tutup();
                      }}
                      className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 transition hover:bg-white/5"
                    >
                      <span>{h.judul}</span>
                      <span className="shrink-0 text-xs text-gold">{h.materi}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="mt-2 flex justify-between text-xs text-mist">
            <span>Enter membuka hasil pertama</span>
            <button type="button" onClick={tutup} className="rounded px-2 py-1 hover:text-gold">
              Tutup (Esc)
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
