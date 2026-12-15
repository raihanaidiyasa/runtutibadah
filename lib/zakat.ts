/** Hitungan zakat murni (tanpa efek samping) agar mudah diuji. */

export const KADAR_ZAKAT_MAL = 0.025;

/** Nishab emas 20 mitsqal = 77,50 gram menurut tabel NU Online (Syafi'i, Maliki, Hanbali); keputusan pemilik proyek. */
export const NISHAB_EMAS_GRAM = 77.5;

export type HasilZakatMal = {
  nishabRupiah: number;
  total: number;
  mencapaiNishab: boolean;
  /** Zakat wajib bila mencapai nishab dan haul. */
  wajib: boolean;
  zakat: number;
};

export function hitungNishabRupiah(hargaEmasPerGram: number): number {
  return hargaEmasPerGram * NISHAB_EMAS_GRAM;
}

/** Zakat mal 2,5 persen: wajib bila total >= nishab dan haul genap. */
export function hitungZakatMal(args: {
  total: number;
  hargaEmasPerGram: number;
  haul: boolean;
}): HasilZakatMal {
  const total = Math.max(0, args.total);
  const nishabRupiah = hitungNishabRupiah(args.hargaEmasPerGram);
  const mencapaiNishab = args.hargaEmasPerGram > 0 && total >= nishabRupiah;
  const wajib = mencapaiNishab && args.haul;
  return { nishabRupiah, total, mencapaiNishab, wajib, zakat: wajib ? total * KADAR_ZAKAT_MAL : 0 };
}

/** Zakat fitrah: jumlah jiwa x berat per jiwa; nilai uang dari harga beras per kg. */
export function hitungZakatFitrah(args: { jiwa: number; kgPerJiwa: number; hargaBerasPerKg: number }) {
  const jiwa = Math.max(0, Math.floor(args.jiwa));
  const totalKg = jiwa * args.kgPerJiwa;
  return { jiwa, totalKg, totalRupiah: totalKg * Math.max(0, args.hargaBerasPerKg) };
}
