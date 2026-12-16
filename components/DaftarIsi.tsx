"use client";

import { useEffect, useState } from "react";

type Butir = { id: string; teks: string };

const slug = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "bagian";

// Daftar isi dari heading h2 yang benar-benar ada di #isi-materi.
export function DaftarIsi() {
  const [butir, setButir] = useState<Butir[]>([]);
  const [aktif, setAktif] = useState("");

  useEffect(() => {
    const heads = Array.from(document.querySelectorAll<HTMLElement>("#isi-materi h2"));
    const dipakai = new Set<string>();
    const daftar = heads.map((h) => {
      if (!h.id) {
        let id = slug(h.textContent ?? "");
        while (dipakai.has(id) || document.getElementById(id)) id += "-x";
        h.id = id;
      }
      dipakai.add(h.id);
      return { id: h.id, teks: h.textContent ?? "" };
    });
    const dapatkan = (m: Butir[]) => {
      setButir(m);
      setAktif(m[0]?.id ?? "");
    };
    queueMicrotask(() => dapatkan(daftar));

    const obs = new IntersectionObserver(
      (entri) => {
        const terlihat = entri.filter((e) => e.isIntersecting);
        if (terlihat.length) setAktif(terlihat[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    heads.forEach((h) => obs.observe(h));
    return () => obs.disconnect();
  }, []);

  if (butir.length === 0) return null;
  return (
    <nav aria-label="Di halaman ini">
      <p className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Di halaman ini</p>
      <ul className="mt-3 space-y-1 border-l border-line text-sm">
        {butir.map((b) => (
          <li key={b.id}>
            <a
              href={`#${b.id}`}
              aria-current={aktif === b.id ? "true" : undefined}
              className={`-ml-px block border-l-2 py-1 pl-3 transition ${
                aktif === b.id ? "border-emerald font-medium text-primary" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {b.teks}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
