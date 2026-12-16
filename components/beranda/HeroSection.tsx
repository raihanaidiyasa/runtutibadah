import Link from "next/link";
import { IlustrasiHero } from "./IlustrasiHero";

export function HeroSection({ jumlahTopik, jumlahMateri }: { jumlahTopik: number; jumlahMateri: number }) {
  return (
    <section className="gelap pola-islami relative overflow-hidden bg-night pb-28 pt-12 text-ivory md:pb-36 md:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 size-[28rem] rounded-full bg-emerald/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-[1.15fr_0.85fr]">
        <div className="muncul">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-gold">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            Platform Pembelajaran Ibadah Islam
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.12] sm:text-5xl lg:text-6xl">
            Panduan Lengkap Menjalankan <span className="italic text-emerald-glow">Ibadah</span> dengan{" "}
            <span className="italic text-gold">Benar</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            Pelajari berbagai tuntunan ibadah Islam melalui materi yang terstruktur, mudah dipahami, dan berlandaskan
            sumber-sumber Islam yang terpercaya.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#materi"
              className="rounded-full bg-emerald px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald/20 transition hover:bg-emerald-glow hover:text-night"
            >
              Jelajahi Materi
            </Link>
            <Link
              href="/tentang"
              className="rounded-full border border-gold/50 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-night"
            >
              Pelajari Lebih Lanjut
            </Link>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6 text-sm">
            <div>
              <dt className="text-mist">Kategori ibadah</dt>
              <dd className="font-serif text-3xl text-ivory">{jumlahMateri}</dd>
            </div>
            <div>
              <dt className="text-mist">Topik tersedia</dt>
              <dd className="font-serif text-3xl text-ivory">{jumlahTopik}</dd>
            </div>
            <div>
              <dt className="text-mist">Rujukan mazhab</dt>
              <dd className="font-serif text-3xl text-ivory">Syafi&apos;i</dd>
            </div>
          </dl>
        </div>
        <div className="muncul mx-auto w-full max-w-sm [animation-delay:150ms] md:max-w-md">
          <IlustrasiHero className="h-auto w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]" />
        </div>
      </div>
    </section>
  );
}
