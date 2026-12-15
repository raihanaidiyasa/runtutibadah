import { buatMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buatMetadata({
  judul: "Rujukan",
  deskripsi: `Daftar sumber yang dipakai ${SITE.name}: Al-Qur'an, hadis, kitab fikih Syafi'i, BAZNAS, dan MUI.`,
  path: "/rujukan",
});

const SUMBER = [
  "Al-Qur'an dan terjemahannya: Qur'an Kemenag",
  "Hadis: sunnah.com, dengan nama kitab, nomor, dan derajat",
  "Fikih Syafi'i: Safinatun Najah, Fathul Qarib, Minhajuth Thalibin, al-Majmu'",
  "Haji dan umrah: buku manasik resmi Kementerian Haji dan Umrah",
  "Zakat: BAZNAS",
  "Penyembelihan: Fatwa MUI No. 12 Tahun 2009",
];

export default function Rujukan() {
  return (
    <>
      <h1 className="text-3xl font-bold text-primary">Rujukan</h1>
      <ul className="mt-4 list-disc space-y-1 pl-6">
        {SUMBER.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </>
  );
}
