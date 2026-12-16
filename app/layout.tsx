import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/lib/site";
import { DAFTAR_MATERI } from "@/lib/materi";
import { JsonLd } from "@/components/JsonLd";
import { jsonLdOrganisasi } from "@/lib/seo";
import { semuaTopik } from "@/lib/content";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const sans = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans-app",
  display: "swap",
});
const serif = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-wght-normal.woff2", style: "normal" },
    { path: "./fonts/playfair-display-latin-wght-italic.woff2", style: "italic" },
  ],
  weight: "400 900",
  variable: "--font-serif-app",
  display: "swap",
});
const arab = localFont({
  src: [
    { path: "./fonts/amiri-arabic-400-normal.woff2", weight: "400" },
    { path: "./fonts/amiri-arabic-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-arab-app",
  display: "swap",
  preload: false, // hanya dipakai pada halaman yang memuat teks Arab
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, locale: SITE.locale, type: "website" },
};

export const viewport: Viewport = { themeColor: "#07141a", width: "device-width", initialScale: 1 };

// Indeks pencarian sisi klien: hanya judul topik, materi, dan alamat.
const indeks = semuaTopik.map((t) => ({
  materi: DAFTAR_MATERI.find((m) => m.slug === t.materi)?.judul ?? t.materi,
  judul: t.judul,
  url: `/${t.materi}/${t.slug}`,
}));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable} ${arab.variable}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-emerald focus:px-3 focus:py-2 focus:text-white"
        >
          Lewati ke konten
        </a>
        <Navbar nama={SITE.name} materi={DAFTAR_MATERI.map((m) => ({ slug: m.slug, judul: m.judul }))} indeks={indeks} />
        <main id="konten">{children}</main>
        <Footer />
        <JsonLd data={jsonLdOrganisasi()} />
      </body>
    </html>
  );
}
