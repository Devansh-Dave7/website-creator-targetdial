"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function DeleteProjectButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [err, setErr] = useState<string | null>(null);

  function onDelete() {
    if (!window.confirm(`Delete "${name}"?\nThis permanently removes the project and cannot be undone.`)) {
      return;
    }
    setErr(null);
    start(async () => {
      try {
        const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error ?? `Delete failed (${res.status})`);
        }
        router.refresh();
      } catch (e) {
        setErr((e as Error).message);
        window.alert(`Delete failed: ${(e as Error).message}`);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={pending}
      title={err ?? `Delete ${name}`}
      aria-label={`Delete ${name}`}
      className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-soft)] hover:text-[var(--sienna)] disabled:opacity-40 transition-colors"
    >
      {pending ? "…" : "Delete"}
    </button>
  );
}
