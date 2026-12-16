import type { ReactNode } from "react";

// Ikon garis konsisten (24x24). Satu per materi.
const IKON: Record<string, ReactNode> = {
  haji: (
    <>
      <path d="M5 21V9l7-4 7 4v12" />
      <path d="M5 21h14M9 21v-6h6v6" />
      <path d="M12 5V2M10 2h4" />
    </>
  ),
  khutbah: (
    <>
      <path d="M6 21v-9a6 6 0 0 1 12 0v9" />
      <path d="M4 21h16M9 21v-5h6v5M12 6V3" />
      <path d="M9 12h6" />
    </>
  ),
  "pengurusan-jenazah": (
    <>
      <path d="M12 3c-3 3-5 5-5 8a5 5 0 0 0 10 0c0-3-2-5-5-8Z" />
      <path d="M12 21v-4M8 21h8" />
    </>
  ),
  "penyembelihan-hewan": (
    <>
      <path d="M4 18c1-5 4-9 9-10l7-2-2 7c-1 5-5 8-11 7" />
      <path d="M9 13l4 4M4 20l3-3" />
    </>
  ),
  "shalat-sunnah": (
    <>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      <path d="M17 5v3M15.5 6.5h3" />
    </>
  ),
  "shalat-wajib": (
    <>
      <path d="M12 3 4 8v1h16V8l-8-5Z" />
      <path d="M6 9v8M10 9v8M14 9v8M18 9v8M4 21h16M4 17h16" />
    </>
  ),
  thaharah: (
    <>
      <path d="M12 3c3.5 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2.5-6 6-10Z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  zakat: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M9.5 9.5h4a1.8 1.8 0 0 1 0 3.5h-3a1.8 1.8 0 0 0 0 3.5h4" />
    </>
  ),
};

export function IkonMateri({ slug, className = "size-6" }: { slug: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {IKON[slug] ?? <circle cx="12" cy="12" r="9" />}
    </svg>
  );
}
