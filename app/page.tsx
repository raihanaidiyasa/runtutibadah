import { DAFTAR_MATERI } from "@/lib/materi";
import { semuaTopik } from "@/lib/content";
import { SITE } from "@/lib/site";
import { buatMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/beranda/HeroSection";
import { CategoryGrid } from "@/components/beranda/CategoryGrid";
import { FeaturedMaterials } from "@/components/beranda/FeaturedMaterials";
import { BenefitsSection } from "@/components/beranda/BenefitsSection";
import { CallToAction } from "@/components/beranda/CallToAction";

export const metadata = buatMetadata({
  judul: `${SITE.name} — ${SITE.tagline}`,
  deskripsi: SITE.description,
  path: "/",
});

export default function Beranda() {
  return (
    <div className="tema-beranda">
      <HeroSection jumlahTopik={semuaTopik.length} jumlahMateri={DAFTAR_MATERI.length} />
      <CategoryGrid />
      <FeaturedMaterials />
      <BenefitsSection />
      <CallToAction />
    </div>
  );
}
