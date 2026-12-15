import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";

export function Breadcrumb({ items }: { items: { nama: string; path: string }[] }) {
  return (
    <>
      <JsonLd data={jsonLdBreadcrumb(items)} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-x-2">
          {items.map((it, i) => (
            <li key={it.path} className="flex gap-x-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i === items.length - 1 ? (
                <span aria-current="page">{it.nama}</span>
              ) : (
                <Link href={it.path} className="underline-offset-2 hover:underline">
                  {it.nama}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
