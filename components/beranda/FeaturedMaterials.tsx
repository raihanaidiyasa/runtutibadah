import { DAFTAR_MATERI } from "@/lib/materi";
import { getTopik } from "@/lib/content";
import { MaterialCard } from "./MaterialCard";

// Topik unggulan dipilih dari data nyata; yang belum ada dilewati.
const UNGGULAN: [string, string][] = [
  ["thaharah", "wudhu"],
  ["shalat-wajib", "tata-cara-dan-bacaan"],
  ["zakat", "kalkulator"],
  ["haji", "syarat-rukun-wajib"],
  ["pengurusan-jenazah", "menyalatkan"],
  ["penyembelihan-hewan", "kurban"],
];

export function FeaturedMaterials() {
  const daftar = UNGGULAN.flatMap(([m, s]) => {
    const t = getTopik(m, s);
    const materi = DAFTAR_MATERI.find((x) => x.slug === m);
    return t && materi ? [{ t, materi }] : [];
  });

  return (
    <section aria-labelledby="judul-unggulan" className="bg-paper px-4 pb-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">Materi Pilihan</p>
        <h2 id="judul-unggulan" className="mt-2 max-w-xl text-3xl font-semibold text-ink sm:text-4xl">
          Mulai Perjalanan Belajar Ibadah
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {daftar.map(({ t, materi }) => (
            <li key={`${t.materi}/${t.slug}`}>
              <MaterialCard
                materiSlug={t.materi}
                materi={materi.judul}
                slug={t.slug}
                judul={t.judul}
                deskripsi={t.jawabanSingkat.length > 150 ? `${t.jawabanSingkat.slice(0, 147).trimEnd()}…` : t.jawabanSingkat}
                langkah={t.langkah.length}
                kuis={t.kuis.length}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
