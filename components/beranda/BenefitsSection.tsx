const MANFAAT = [
  {
    judul: "Materi Terstruktur",
    isi: "Setiap topik disusun berurutan: jawaban singkat, langkah praktik, dalil, lalu kuis.",
    ikon: <path d="M5 5h14M5 12h14M5 19h9" />,
  },
  {
    judul: "Mudah Dipahami",
    isi: "Bahasa Indonesia yang lugas, bacaan Arab dengan latin dan arti, tanpa istilah yang tidak dijelaskan.",
    ikon: <path d="M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3ZM9.5 20.5h5" />,
  },
  {
    judul: "Praktis dan Interaktif",
    isi: "Centang langkah, simpan progres di perangkat Anda, uji pemahaman, dan hitung zakat langsung.",
    ikon: <path d="m5 12 4.5 4.5L19 7" />,
  },
  {
    judul: "Rujukan yang Jelas",
    isi: "Sumber dicantumkan di setiap topik. Dalil yang belum diperiksa ditandai terbuka.",
    ikon: <path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4ZM8 20a3 3 0 0 1-3-3" />,
  },
];

export function BenefitsSection() {
  return (
    <section aria-labelledby="judul-manfaat" className="gelap pola-islami bg-night px-4 py-20 text-ivory">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Mengapa RuntutIbadah?</p>
        <h2 id="judul-manfaat" className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Belajar ibadah yang runtut, jelas, dan bisa dipraktikkan
        </h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {MANFAAT.map((m) => (
            <li key={m.judul} className="bg-charcoal p-6">
              <span className="grid size-11 place-items-center rounded-full border border-gold/40 text-gold">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  {m.ikon}
                </svg>
              </span>
              <h3 className="mt-5 text-xl font-semibold">{m.judul}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{m.isi}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
