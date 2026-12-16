import Link from "next/link";
import { DAFTAR_MATERI } from "@/lib/materi";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="gelap pola-islami border-t border-white/10 bg-night text-mist">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl font-semibold text-ivory">{SITE.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">{SITE.description}</p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-mist/80">
            Rujukan utama mazhab Syafi&apos;i. Untuk kasus khusus, tanyakan kepada ustaz atau ulama setempat.
          </p>
        </div>
        <nav aria-label="Materi">
          <p className="text-xs uppercase tracking-widest text-gold">Materi Ibadah</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {DAFTAR_MATERI.map((m) => (
              <li key={m.slug}>
                <Link href={`/${m.slug}`} className="transition hover:text-gold">
                  {m.judul}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Situs">
          <p className="text-xs uppercase tracking-widest text-gold">Situs</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/" className="transition hover:text-gold">
                Beranda
              </Link>
            </li>
            <li>
              <Link href="/rujukan" className="transition hover:text-gold">
                Rujukan
              </Link>
            </li>
            <li>
              <Link href="/tentang" className="transition hover:text-gold">
                Tentang Kami
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs">
        &copy; {new Date().getFullYear()} {SITE.name}. Seluruh materi masih dalam peninjauan.
      </div>
    </footer>
  );
}
