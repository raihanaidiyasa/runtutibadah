export function JawabanSingkat({ children }: { children: React.ReactNode }) {
  return (
    <aside
      aria-label="Jawaban singkat"
      className="rounded-xl border-l-4 border-gold bg-surface p-4 text-lg leading-relaxed"
    >
      {children}
    </aside>
  );
}
