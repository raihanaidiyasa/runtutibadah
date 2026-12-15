import { describe, expect, it } from "vitest";
import { hitungNishabRupiah, hitungZakatFitrah, hitungZakatMal } from "./zakat";

const harga = 1_000_000;

describe("hitungZakatMal", () => {
  const dasar = { hargaEmasPerGram: harga, haul: true };
  const nishab = hitungNishabRupiah(harga);

  it("nishab Syafi'i = 77,5 gram", () => {
    expect(nishab).toBe(77_500_000);
  });
  it("tepat di bawah nishab: tidak wajib", () => {
    const r = hitungZakatMal({ ...dasar, total: nishab - 1 });
    expect(r.mencapaiNishab).toBe(false);
    expect(r.wajib).toBe(false);
    expect(r.zakat).toBe(0);
  });
  it("tepat di nishab: wajib 2,5 persen", () => {
    const r = hitungZakatMal({ ...dasar, total: nishab });
    expect(r.wajib).toBe(true);
    expect(r.zakat).toBe(nishab * 0.025);
  });
  it("di atas nishab: 2,5 persen dari total", () => {
    const r = hitungZakatMal({ ...dasar, total: 100_000_000 });
    expect(r.zakat).toBe(2_500_000);
  });
  it("belum haul: tidak wajib walau di atas nishab", () => {
    const r = hitungZakatMal({ ...dasar, haul: false, total: 100_000_000 });
    expect(r.mencapaiNishab).toBe(true);
    expect(r.wajib).toBe(false);
    expect(r.zakat).toBe(0);
  });
  it("harga emas 0 atau total negatif: tidak wajib", () => {
    expect(hitungZakatMal({ ...dasar, hargaEmasPerGram: 0, total: 1e9 }).wajib).toBe(false);
    expect(hitungZakatMal({ ...dasar, total: -5 }).total).toBe(0);
  });
});

describe("hitungZakatFitrah", () => {
  it("empat jiwa x 2,5 kg x Rp15.000", () => {
    expect(hitungZakatFitrah({ jiwa: 4, kgPerJiwa: 2.5, hargaBerasPerKg: 15_000 })).toEqual({
      jiwa: 4,
      totalKg: 10,
      totalRupiah: 150_000,
    });
  });
  it("jiwa negatif atau pecahan dinormalkan", () => {
    expect(hitungZakatFitrah({ jiwa: -3, kgPerJiwa: 2.5, hargaBerasPerKg: 1 }).jiwa).toBe(0);
    expect(hitungZakatFitrah({ jiwa: 2.9, kgPerJiwa: 2.5, hargaBerasPerKg: 1 }).jiwa).toBe(2);
  });
});
