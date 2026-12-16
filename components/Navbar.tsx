"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IkonMateri } from "./IkonMateri";
import { Pencarian, type ItemCari } from "./Pencarian";

type MateriNav = { slug: string; judul: string };

export function Navbar({ nama, materi, indeks }: { nama: string; materi: MateriNav[]; indeks: ItemCari[] }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  const aktifMateri = materi.some((m) => pathname === `/${m.slug}` || pathname.startsWith(`/${m.slug}/`));
  const tutupSemua = () => {
    setMenu(false);
    setDrop(false);
  };

  useEffect(() => {
    if (!drop) return;
    const klik = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDrop(false);
    };
    const tombol = (e: KeyboardEvent) => e.key === "Escape" && setDrop(false);
    document.addEventListener("mousedown", klik);
    document.addEventListener("keydown", tombol);
    return () => {
      document.removeEventListener("mousedown", klik);
      document.removeEventListener("keydown", tombol);
    };
  }, [drop]);

  const tautan = (aktif: boolean) =>
    `rounded-full px-3 py-2 text-sm transition ${aktif ? "text-gold" : "text-ivory/85 hover:text-gold"}`;

  return (
    <header className="gelap sticky top-0 z-40 border-b border-white/10 bg-night/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" onClick={tutupSemua} className="flex items-center gap-2.5 text-ivory">
          <span className="grid size-9 place-items-center rounded-lg border border-gold/50 bg-charcoal font-serif text-lg font-bold text-gold">
            R
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight">{nama}</span>
        </Link>

        <nav aria-label="Utama" className="hidden items-center gap-1 lg:flex">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={tautan(pathname === "/")}>
            Beranda
          </Link>
          <div ref={dropRef} className="relative">
            <button
              type="button"
              aria-expanded={drop}
              aria-controls="menu-materi"
              onClick={() => setDrop((v) => !v)}
              className={`${tautan(aktifMateri)} inline-flex items-center gap-1.5`}
            >
              Materi Ibadah
              <svg viewBox="0 0 12 12" className={`size-3 transition ${drop ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                <path d="m2 4 4 4 4-4" />
              </svg>
            </button>
            {drop && (
              <div
                id="menu-materi"
                className="absolute left-1/2 top-full mt-3 w-[34rem] -translate-x-1/2 rounded-2xl border border-white/10 bg-charcoal p-3 shadow-2xl"
              >
                <ul className="grid grid-cols-2 gap-1">
                  {materi.map((m) => (
                    <li key={m.slug}>
                      <Link
                        href={`/${m.slug}`}
                        onClick={tutupSemua}
                        aria-current={pathname.startsWith(`/${m.slug}`) ? "page" : undefined}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-ivory transition hover:bg-white/5 hover:text-gold"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 text-gold">
                          <IkonMateri slug={m.slug} className="size-5" />
                        </span>
                        <span className="text-sm">{m.judul}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <Link href="/rujukan" aria-current={pathname === "/rujukan" ? "page" : undefined} className={tautan(pathname === "/rujukan")}>
            Rujukan
          </Link>
          <Link href="/tentang" aria-current={pathname === "/tentang" ? "page" : undefined} className={tautan(pathname === "/tentang")}>
            Tentang Kami
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Pencarian indeks={indeks} />
          <button
            type="button"
            aria-expanded={menu}
            aria-controls="menu-ponsel"
            aria-label={menu ? "Tutup menu" : "Buka menu"}
            onClick={() => setMenu((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-white/15 text-ivory transition hover:border-gold hover:text-gold lg:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" className="size-5" aria-hidden="true">
              {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menu && (
        <nav id="menu-ponsel" aria-label="Menu ponsel" className="max-h-[80vh] overflow-y-auto border-t border-white/10 bg-night px-4 pb-5 pt-3 lg:hidden">
          <ul className="space-y-1 text-ivory">
            <li>
              <Link href="/" onClick={tutupSemua} className="block rounded-lg px-3 py-2.5 hover:bg-white/5">
                Beranda
              </Link>
            </li>
            <li className="px-3 pt-2 text-xs uppercase tracking-widest text-gold">Materi Ibadah</li>
            {materi.map((m) => (
              <li key={m.slug}>
                <Link href={`/${m.slug}`} onClick={tutupSemua} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-white/5">
                  <IkonMateri slug={m.slug} className="size-5 text-gold" />
                  {m.judul}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/rujukan" onClick={tutupSemua} className="block rounded-lg px-3 py-2.5 hover:bg-white/5">
                Rujukan
              </Link>
            </li>
            <li>
              <Link href="/tentang" onClick={tutupSemua} className="block rounded-lg px-3 py-2.5 hover:bg-white/5">
                Tentang Kami
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
