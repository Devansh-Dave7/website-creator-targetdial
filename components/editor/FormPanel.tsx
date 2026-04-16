"use client";
import { useState } from "react";
import type { FieldGroup } from "@/lib/templates/positively-clean/schema";
import { FieldRenderer } from "./fields/FieldRenderer";

export function FormPanel({
  groups,
  projectId
}: {
  groups: FieldGroup[];
  projectId: string;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((g, i) => [g.id, i === 0]))
  );

  return (
    <div className="h-full overflow-y-auto">
      <div className="px-4 py-3 border-b border-[var(--ink-hair)]/40 bg-[var(--paper-light)] sticky top-0 z-10">
        <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          Composition · {groups.length} Sections
        </p>
      </div>
      {groups.map((group) => {
        const isOpen = open[group.id];
        return (
          <section key={group.id} className="border-b border-[var(--ink-hair)]/30">
            <button
              type="button"
              onClick={() => setOpen((s) => ({ ...s, [group.id]: !s[group.id] }))}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-[var(--paper-light)] transition-colors"
            >
              <span className="flex items-center gap-3">
                <span
                  className="text-[var(--ink-soft)] font-mono text-[10px] w-3"
                  aria-hidden
                >
                  {isOpen ? "▾" : "▸"}
                </span>
                <span className="font-display text-lg" style={{ lineHeight: 1 }}>
                  {group.title}
                </span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                {group.fields.length} fields
              </span>
            </button>
            {isOpen && (
              <div className="px-4 pb-5 pt-1 flex flex-col gap-3.5">
                {group.fields.map((f, i) => (
                  <FieldRenderer
                    key={`${group.id}-${i}`}
                    field={f}
                    projectId={projectId}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
