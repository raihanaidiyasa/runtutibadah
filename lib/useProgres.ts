"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

/** Progres centang disimpan di localStorage sebagai string "0,2,3". */
export function useProgres(key: string) {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(`progres:${key}`) ?? "",
    () => "",
  );
  const selesai = new Set(raw ? raw.split(",").map(Number) : []);

  const toggle = useCallback(
    (i: number) => {
      const next = new Set(raw ? raw.split(",").map(Number) : []);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      localStorage.setItem(`progres:${key}`, [...next].sort((a, b) => a - b).join(","));
      emit();
    },
    [key, raw],
  );

  const reset = useCallback(() => {
    localStorage.removeItem(`progres:${key}`);
    emit();
  }, [key]);

  return { selesai, toggle, reset };
}
