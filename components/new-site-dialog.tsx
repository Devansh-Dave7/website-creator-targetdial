"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function NewSiteDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setError(null);
    start(async () => {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.error ?? "Could not create site.");
        return;
      }
      const { id } = await res.json();
      router.push(`/editor/${id}`);
    });
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn btn-filled"
        aria-label="New site"
      >
        <span aria-hidden>+</span> New Site
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3 min-w-[320px]">
      <label className="caps">Business Name</label>
      <input
        autoFocus
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Positively Clean"
        className="bg-transparent border-b border-ink outline-none px-1 py-2 font-display text-2xl placeholder:text-ink-soft"
        disabled={pending}
      />
      {error && (
        <p className="caps text-sienna" style={{ color: "var(--sienna)" }}>
          {error}
        </p>
      )}
      <div className="flex gap-2 mt-1">
        <button type="submit" className="btn btn-filled" disabled={pending || !name.trim()}>
          {pending ? "Composing…" : "Compose →"}
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setName("");
            setError(null);
          }}
          className="btn"
          disabled={pending}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
