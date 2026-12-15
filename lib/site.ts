export const SITE = {
  name: "RuntutIbadah",
  tagline: "Praktik ibadah, selangkah demi selangkah.",
  description:
    "Panduan praktik ibadah berurutan dan interaktif menurut mazhab Syafi'i: thaharah, shalat, zakat, haji, jenazah, khutbah, dan penyembelihan hewan.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "id_ID",
} as const;

export const absoluteUrl = (path = "/") => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
