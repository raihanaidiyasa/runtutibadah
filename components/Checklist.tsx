"use client";

import { useProgres } from "@/lib/useProgres";

export function Checklist({ id, judul, items }: { id: string; judul: string; items: string[] }) {
  const { selesai, toggle } = useProgres(`checklist:${id}`);
  return (
    <fieldset className="rounded-xl border border-line bg-surface p-4">
      <legend className="px-2 font-semibold text-primary">{judul}</legend>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={it}>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={selesai.has(i)}
                onChange={() => toggle(i)}
                className="mt-1.5 size-5 accent-primary"
              />
              <span>{it}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
