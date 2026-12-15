import type { Metadata, Viewport } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/lib/site";
import { DAFTAR_MATERI } from "@/lib/materi";
import { JsonLd } from "@/components/JsonLd";
import { jsonLdOrganisasi } from "@/lib/seo";

const sans = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans-app",
  display: "swap",
});
const arab = localFont({
  src: [
    { path: "./fonts/amiri-arabic-400-normal.woff2", weight: "400" },
    { path: "./fonts/amiri-arabic-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-arab-app",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, locale: SITE.locale, type: "website" },
};

export const viewport: Viewport = { themeColor: "#14532d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${sans.variable} ${arab.variable}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-white"
        >
          Lewati ke konten
        </a>
        <header className="border-b border-line bg-primary text-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="text-xl font-bold tracking-tight">
              {SITE.name}
            </Link>
            <nav aria-label="Utama" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {DAFTAR_MATERI.map((m) => (
                <Link key={m.slug} href={`/${m.slug}`} className="hover:underline">
                  {m.judul}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main id="konten" className="mx-auto max-w-3xl px-4 py-8">
          {children}
        </main>
        <footer className="border-t border-line px-4 py-6 text-center text-sm text-muted">
          <p>
            Rujukan utama: mazhab Syafi&apos;i. Untuk kasus khusus, tanyakan kepada ustaz atau ulama
            setempat.
          </p>
          <p className="mt-1">
            <Link href="/tentang" className="underline">
              Tentang
            </Link>{" "}
            ·{" "}
            <Link href="/rujukan" className="underline">
              Rujukan
            </Link>
          </p>
        </footer>
        <JsonLd data={jsonLdOrganisasi()} />
      </body>
    </html>
  );
}
