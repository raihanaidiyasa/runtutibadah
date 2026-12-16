import { expect, test } from "@playwright/test";

test("beranda: delapan kategori dan satu h1", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("#materi li")).toHaveCount(8);
});

test("menu ponsel: buka, pilih materi, menutup", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buka menu" }).click();
  await page.getByRole("navigation", { name: "Menu ponsel" }).getByRole("link", { name: "Zakat" }).click();
  await expect(page).toHaveURL(/\/zakat$/);
  await expect(page.getByRole("navigation", { name: "Menu ponsel" })).toHaveCount(0);
});

test("dropdown desktop: buka, Esc menutup, tautan bekerja", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const tombol = page.getByRole("button", { name: "Materi Ibadah" });
  await tombol.click();
  await expect(tombol).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(tombol).toHaveAttribute("aria-expanded", "false");
  await tombol.click();
  await page.locator("#menu-materi").getByRole("link", { name: "Haji dan Umrah" }).click();
  await expect(page).toHaveURL(/\/haji$/);
});

test("pencarian: temukan topik dan buka dengan Enter", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Cari materi" }).click();
  await page.getByLabel("Cari materi atau topik").fill("zakat fitrah");
  await expect(page.getByRole("link", { name: /Zakat Fitrah/ })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/zakat\/zakat-fitrah$/);
});

test("pencarian: tanpa hasil", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Cari materi" }).click();
  await page.getByLabel("Cari materi atau topik").fill("qwertyuiop");
  await expect(page.getByText(/Tidak ada topik yang cocok/)).toBeVisible();
});
