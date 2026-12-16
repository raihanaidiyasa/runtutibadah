import { DAFTAR_MATERI } from "@/lib/materi";
import { semuaTopik } from "@/lib/content";
import { CategoryCard } from "./CategoryCard";

export function CategoryGrid() {
  return (
    <section id="materi" aria-labelledby="judul-kategori" className="relative -mt-16 px-4 pb-20 md:-mt-24">
      <div className="mx-auto max-w-7xl">
        <h2 id="judul-kategori" className="sr-only">
          Delapan kategori materi ibadah
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DAFTAR_MATERI.map((m) => (
            <li key={m.slug}>
              <CategoryCard
                slug={m.slug}
                judul={m.judul}
                ringkas={m.ringkas}
                tersedia={semuaTopik.filter((t) => t.materi === m.slug).length}
                total={m.topik.length}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
