import { buatMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { KepalaHalaman, Kontainer } from "@/components/KepalaHalaman";

export const metadata = buatMetadata({
  judul: "Tentang",
  deskripsi: `Tentang ${SITE.name}: tujuan, metode penyusunan, dan batasan isi panduan praktik ibadah ini.`,
  path: "/tentang",
});

export default function Tentang() {
  return (
    <>
      <KepalaHalaman label="Tentang Kami" judul={`Tentang ${SITE.name}`} breadcrumb={[{ nama: "Beranda", path: "/" }, { nama: "Tentang", path: "/tentang" }]} />
      <Kontainer>
        <div className="max-w-3xl">
        <p>
          {SITE.name} menyajikan panduan praktik ibadah secara berurutan dengan rujukan mazhab Syafi&apos;i.
          Setiap materi menyebut sumbernya dan berstatus draf sampai selesai ditinjau.
        </p>
        <p className="mt-4">
          Situs ini bukan pengganti fatwa atau bimbingan langsung. Untuk kasus khusus, tanyakan kepada
          ustaz atau ulama setempat.
        </p>
        </div>
      </Kontainer>
    </>
  );
}
