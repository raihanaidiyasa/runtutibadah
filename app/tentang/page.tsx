import { buatMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buatMetadata({
  judul: "Tentang",
  deskripsi: `Tentang ${SITE.name}: tujuan, metode penyusunan, dan batasan isi panduan praktik ibadah ini.`,
  path: "/tentang",
});

export default function Tentang() {
  return (
    <>
      <h1 className="text-3xl font-bold text-primary">Tentang {SITE.name}</h1>
      <p className="mt-4">
        {SITE.name} menyajikan panduan praktik ibadah secara berurutan dengan rujukan mazhab Syafi&apos;i.
        Setiap materi menyebut sumbernya dan berstatus draf sampai selesai ditinjau.
      </p>
      <p className="mt-4">
        Situs ini bukan pengganti fatwa atau bimbingan langsung. Untuk kasus khusus, tanyakan kepada
        ustaz atau ulama setempat.
      </p>
    </>
  );
}
