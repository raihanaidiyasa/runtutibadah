import Link from "next/link";

export function CallToAction() {
  return (
    <section aria-labelledby="judul-cta" className="bg-paper px-4 py-20">
      <div className="gelap pola-islami relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-[#0e3a2e] via-charcoal to-night px-6 py-16 text-center text-ivory sm:px-12">
        <div aria-hidden="true" className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <h2 id="judul-cta" className="mx-auto max-w-2xl text-3xl font-semibold sm:text-4xl">
          Perdalam Pemahaman, <span className="block italic text-gold">Sempurnakan Ibadah.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-mist">
          Mulailah dari yang paling dasar: bersuci. Setiap langkah dapat Anda centang dan lanjutkan kapan saja.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/thaharah/wudhu" className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-night transition hover:bg-ivory">
            Mulai dari Wudhu
          </Link>
          <Link href="/rujukan" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold transition hover:border-gold hover:text-gold">
            Lihat Rujukan
          </Link>
        </div>
      </div>
    </section>
  );
}
