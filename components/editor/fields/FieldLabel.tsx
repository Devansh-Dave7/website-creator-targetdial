export function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-1.5">
      {children}
    </label>
  );
}
