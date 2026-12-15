"use client";

import { useState } from "react";
import { NISHAB_EMAS_GRAM, hitungZakatFitrah, hitungZakatMal } from "@/lib/zakat";

const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

function angka(v: string): number {
  const n = Number(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function Kolom({ id, label, nilai, onChange, bantuan }: { id: string; label: string; nilai: string; onChange: (v: string) => void; bantuan?: string }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        inputMode="decimal"
        value={nilai}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-neutral-400 bg-white px-3 py-2"
        aria-describedby={bantuan ? `${id}-bantuan` : undefined}
      />
      {bantuan ? (
        <p id={`${id}-bantuan`} className="text-xs text-neutral-600">
          {bantuan}
        </p>
      ) : null}
    </div>
  );
}

export function KalkulatorZakat() {
  const [harga, setHarga] = useState("");
  const [harta, setHarta] = useState("");
  const [haul, setHaul] = useState(true);
  const mal = hitungZakatMal({ total: angka(harta), hargaEmasPerGram: angka(harga), haul });

  const [jiwa, setJiwa] = useState("1");
  const [kg, setKg] = useState("2.5");
  const [beras, setBeras] = useState("");
  const fitrah = hitungZakatFitrah({ jiwa: angka(jiwa), kgPerJiwa: angka(kg), hargaBerasPerKg: angka(beras) });

  return (
    <div className="not-prose space-y-8 rounded border border-neutral-300 p-4">
      <section aria-labelledby="kal-mal" className="space-y-3">
        <h2 id="kal-mal" className="text-lg font-semibold">
          Zakat mal (emas, tabungan, dagangan)
        </h2>
        <Kolom id="harga" label="Harga emas per gram (Rp)" nilai={harga} onChange={setHarga} bantuan="Isi dengan harga emas hari ini." />
        <p className="text-sm">Nishab: {NISHAB_EMAS_GRAM} gram emas (20 mitsqal, tabel Syafi&apos;i).</p>
        <Kolom id="harta" label="Total harta yang dizakati (Rp)" nilai={harta} onChange={setHarta} bantuan="Gabungan nilai emas, tabungan, dan barang dagangan." />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={haul} onChange={(e) => setHaul(e.target.checked)} />
          Harta sudah dimiliki genap satu tahun hijriah (haul)
        </label>
        <div role="status" aria-live="polite" className="rounded bg-neutral-100 p-3 text-sm">
          <p>Nishab: {rupiah(mal.nishabRupiah)}</p>
          <p>
            {mal.wajib
              ? `Zakat wajib: ${rupiah(mal.zakat)} (2,5 persen)`
              : mal.mencapaiNishab
                ? "Sudah mencapai nishab, tetapi belum haul: belum wajib."
                : "Belum mencapai nishab: belum wajib."}
          </p>
        </div>
      </section>

      <section aria-labelledby="kal-fitrah" className="space-y-3">
        <h2 id="kal-fitrah" className="text-lg font-semibold">
          Zakat fitrah
        </h2>
        <Kolom id="jiwa" label="Jumlah jiwa" nilai={jiwa} onChange={setJiwa} />
        <Kolom id="kg" label="Beras per jiwa (kg)" nilai={kg} onChange={setKg} bantuan="Artikel NU Online memakai 2,5 kg; sumber lain menyebut sekitar 2,7 kg." />
        <Kolom id="beras" label="Harga beras per kg (Rp), untuk bayar dengan uang" nilai={beras} onChange={setBeras} />
        <div role="status" aria-live="polite" className="rounded bg-neutral-100 p-3 text-sm">
          <p>Total beras: {fitrah.totalKg} kg</p>
          <p>Setara uang: {rupiah(fitrah.totalRupiah)}</p>
        </div>
      </section>
      <p className="text-xs text-neutral-600">Kalkulator ini alat bantu, bukan fatwa. Konfirmasikan hasil ke ulama atau lembaga zakat setempat.</p>
    </div>
  );
}
