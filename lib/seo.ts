import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

export function buatMetadata(opts: {
  judul: string;
  deskripsi: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const url = absoluteUrl(opts.path);
  return {
    title: opts.judul,
    description: opts.deskripsi,
    alternates: { canonical: url },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      url,
      title: opts.judul,
      description: opts.deskripsi,
      siteName: SITE.name,
      locale: SITE.locale,
    },
    twitter: { card: "summary_large_image", title: opts.judul, description: opts.deskripsi },
  };
}

export const jsonLdOrganisasi = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
});

export const jsonLdBreadcrumb = (items: { nama: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.nama,
    item: absoluteUrl(it.path),
  })),
});

export const jsonLdArtikel = (a: {
  judul: string;
  deskripsi: string;
  path: string;
  diperbarui: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.judul,
  description: a.deskripsi,
  inLanguage: "id",
  dateModified: a.diperbarui,
  mainEntityOfPage: absoluteUrl(a.path),
  publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
});
