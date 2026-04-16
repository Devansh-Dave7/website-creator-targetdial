"use client";
import { useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { FieldLabel } from "./FieldLabel";

export function ImageField({
  path,
  label,
  projectId
}: {
  path: string;
  label: string;
  projectId: string;
}) {
  const { control } = useFormContext();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  return (
    <Controller
      control={control}
      name={path}
      render={({ field }) => {
        const url = typeof field.value === "string" ? field.value : "";

        async function onFile(file: File) {
          setErr(null);
          setUploading(true);
          try {
            const fd = new FormData();
            fd.append("file", file);
            fd.append("projectId", projectId);
            fd.append("field", path);
            const res = await fetch("/api/uploads", { method: "POST", body: fd });
            if (!res.ok) {
              const body = await res.json().catch(() => ({}));
              throw new Error(body.error ?? `Upload failed (${res.status})`);
            }
            const { url: publicUrl } = await res.json();
            field.onChange(publicUrl);
          } catch (e) {
            setErr((e as Error).message);
          } finally {
            setUploading(false);
          }
        }

        return (
          <div>
            <FieldLabel>{label}</FieldLabel>
            <div className="flex gap-2 items-start">
              <div
                className="w-14 h-14 border border-[var(--ink-hair)]/40 bg-[var(--paper-light)] shrink-0 overflow-hidden grid place-items-center"
                title={url || "no image"}
              >
                {url ? (
                  <img src={url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-soft)]">
                    None
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <input
                  {...field}
                  value={url}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder="https://…"
                  className="w-full bg-[var(--paper-light)] border border-[var(--ink-hair)]/30 px-3 py-2 text-xs font-mono outline-none focus:border-[var(--ink)] truncate"
                />
                <div className="flex gap-2 mt-1.5">
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={uploading}
                    className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink)] underline decoration-[var(--ink-hair)] underline-offset-4 hover:decoration-[var(--sienna)] hover:text-[var(--sienna)] disabled:opacity-50"
                  >
                    {uploading ? "Uploading…" : "Upload"}
                  </button>
                  {url && (
                    <button
                      type="button"
                      onClick={() => field.onChange("")}
                      className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)] hover:text-[var(--sienna)]"
                    >
                      Clear
                    </button>
                  )}
                </div>
                {err && (
                  <p className="text-[10px] font-mono mt-1" style={{ color: "var(--sienna)" }}>
                    {err}
                  </p>
                )}
              </div>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onFile(f);
                  e.target.value = "";
                }}
              />
            </div>
          </div>
        );
      }}
    />
  );
}
