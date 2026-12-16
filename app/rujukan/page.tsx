import { buatMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { KepalaHalaman, Kontainer } from "@/components/KepalaHalaman";

export const metadata = buatMetadata({
  judul: "Rujukan",
  deskripsi: `Daftar sumber yang dipakai ${SITE.name}: Al-Qur'an, hadis, kitab fikih Syafi'i, BAZNAS, dan MUI.`,
  path: "/rujukan",
});

const SUMBER = [
  "Al-Qur'an dan terjemahannya: Qur'an Kemenag",
  "Hadis: sunnah.com, dengan nama kitab, nomor, dan derajat",
  "Fikih Syafi'i: artikel fikih NU Online yang merujuk kitab-kitab Syafi'iyah",
  "Haji dan umrah: buku manasik resmi Kementerian Haji dan Umrah",
  "Zakat: BAZNAS",
  "Penyembelihan: Fatwa MUI No. 12 Tahun 2009",
];

export default function Rujukan() {
  return (
    <>
      <KepalaHalaman label="Sumber" judul="Rujukan" breadcrumb={[{ nama: "Beranda", path: "/" }, { nama: "Rujukan", path: "/rujukan" }]} />
      <Kontainer>
        <div className="max-w-3xl">
        <ul className="list-disc space-y-1 pl-6">
          {SUMBER.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        </div>
      </Kontainer>
    </>
  );
}
