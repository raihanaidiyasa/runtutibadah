# RuntutIbadah

Panduan praktik ibadah berurutan dan interaktif (mazhab Syafi'i). Dibangun dengan Next.js 16, TypeScript, Tailwind CSS 4, dan MDX.

## Menjalankan

```bash
npm install
cp .env.example .env.local   # isi NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

Pemeriksaan: `npm run lint`, `npm run typecheck`, `npm run build`.

## Struktur

- `app/` — halaman (App Router), `sitemap.ts`, `robots.ts`
- `components/` — komponen UI dan SEO
- `lib/` — daftar materi, skema Zod, helper SEO, pemuat konten
- `content/<materi>/<topik>/` — `data.ts` (terstruktur) dan `isi.mdx` (narasi)
- `PLAN.md` — rencana kerja; `TINJAUAN.md` — daftar yang perlu diverifikasi

## Aturan konten

- Setiap topik berstatus `draf` atau `ditinjau`. Topik `draf` diberi `noindex` dan tidak masuk sitemap.
- Hanya pemilik proyek yang mengubah status menjadi `ditinjau`.
- Kutipan yang belum cocok dengan sumber utama ditandai `perlu-verifikasi`.
