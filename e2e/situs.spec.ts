import { expect, test } from "@playwright/test";

const HALAMAN = [
  "/",
  "/tentang",
  "/rujukan",
  "/thaharah",
  "/thaharah/wudhu",
  "/shalat-wajib/tata-cara-dan-bacaan",
  "/shalat-sunnah/rawatib",
  "/zakat/kalkulator",
  "/haji/syarat-rukun-wajib",
  "/khutbah/syarat-dan-rukun",
];

for (const url of HALAMAN) {
  test(`360px tanpa gulir horizontal: ${url}`, async ({ page }) => {
    await page.goto(url);
    const lebih = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(lebih).toBeLessThanOrEqual(0);
  });
}

test("JSON-LD valid dan lengkap di halaman topik", async ({ page }) => {
  await page.goto("/thaharah/wudhu");
  const blok = await page.locator('script[type="application/ld+json"]').allTextContents();
  const tipe = blok.map((b) => JSON.parse(b)).flatMap((j) => (Array.isArray(j) ? j : [j])).map((j) => j["@type"]);
  expect(tipe).toEqual(expect.arrayContaining(["Organization", "BreadcrumbList", "Article"]));
});

test("topik draf: noindex dan canonical", async ({ page }) => {
  await page.goto("/thaharah/wudhu");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/thaharah\/wudhu$/);
});

test("navigasi keyboard: skip link pertama, fokus terlihat", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const fokus = page.locator(":focus");
  await expect(fokus).toContainText(/langsung ke isi|lewati/i);
  await expect(fokus).toBeVisible();
});

test("panduan langkah: centang tersimpan setelah muat ulang", async ({ page }) => {
  await page.goto("/thaharah/wudhu");
  const kotak = page.locator('section[aria-labelledby="judul-langkah"] input[type="checkbox"]').first();
  await kotak.check();
  await page.reload();
  await expect(page.locator('section[aria-labelledby="judul-langkah"] input[type="checkbox"]').first()).toBeChecked();
});

test("kuis: skor tampil setelah semua soal dijawab", async ({ page }) => {
  await page.goto("/shalat-wajib/sujud-sahwi");
  const soal = page.locator('section[aria-labelledby="judul-kuis"] fieldset');
  const n = await soal.count();
  for (let i = 0; i < n; i++) await soal.nth(i).locator('input[type="radio"]').first().check();
  await expect(page.getByText(new RegExp(`Skor Anda: \\d+ dari ${n}`))).toBeVisible();
  await page.getByRole("button", { name: "Ulangi kuis" }).click();
  await expect(page.getByText(`0 dari ${n} soal terjawab`)).toBeVisible();
});

test("kalkulator zakat mal: di bawah, tepat, dan di atas nishab", async ({ page }) => {
  await page.goto("/zakat/kalkulator");
  await page.getByLabel("Harga emas per gram (Rp)").fill("1000000");
  const harta = page.getByLabel("Total harta yang dizakati (Rp)");
  await harta.fill("77499999");
  await expect(page.getByText("Belum mencapai nishab")).toBeVisible();
  await harta.fill("77500000");
  await expect(page.getByText(/Zakat wajib: .*1\.937\.500/)).toBeVisible();
  await harta.fill("100000000");
  await expect(page.getByText(/Zakat wajib: .*2\.500\.000/)).toBeVisible();
  await page.getByLabel(/genap satu tahun/).uncheck();
  await expect(page.getByText(/belum haul/)).toBeVisible();
});

test("kalkulator zakat fitrah", async ({ page }) => {
  await page.goto("/zakat/kalkulator");
  await page.getByLabel("Jumlah jiwa").fill("4");
  await page.getByLabel(/Harga beras per kg/).fill("15000");
  await expect(page.getByText("Total beras: 10 kg")).toBeVisible();
  await expect(page.getByText(/150\.000/)).toBeVisible();
});

test("sitemap hanya memuat halaman yang boleh diindeks", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).not.toContain("/thaharah/wudhu");
  expect(xml).toContain("<loc>");
});
