"use client";
import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import type { FieldDef } from "@/lib/templates/positively-clean/schema";
import { FieldRenderer } from "./FieldRenderer";

type RepeaterDef = Extract<FieldDef, { kind: "repeater" }>;

export function RepeaterField({
  field,
  prefix,
  projectId
}: {
  field: RepeaterDef;
  prefix?: string;
  projectId: string;
}) {
  const { control } = useFormContext();
  const name = prefix ? `${prefix}.${field.path}` : field.path;
  const { fields, append, remove, move } = useFieldArray({ control, name });
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const atMax = typeof field.max === "number" && fields.length >= field.max;
  const atMin = typeof field.min === "number" && fields.length <= field.min;

  function makeDefault() {
    const seed: Record<string, unknown> = {};
    for (const sub of field.itemFields) {
      if (sub.kind === "repeater") continue;
      seed[sub.path] = "";
    }
    return seed;
  }

  return (
    <div className="border border-[var(--ink-hair)]/30 bg-[var(--paper-light)]/60">
      <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--ink-hair)]/25">
        <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          {field.label} · {fields.length}
        </span>
        <button
          type="button"
          disabled={atMax}
          onClick={() => append(makeDefault())}
          className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink)] underline decoration-[var(--ink-hair)] underline-offset-4 hover:decoration-[var(--sienna)] hover:text-[var(--sienna)] disabled:opacity-40 disabled:no-underline"
        >
          + Add
        </button>
      </div>
      <ul>
        {fields.map((item, index) => {
          const itemKey = item.id;
          const isOpen = open[itemKey] ?? index === 0;
          const itemPrefix = `${name}.${index}`;
          return (
            <li
              key={itemKey}
              className="border-b last:border-b-0 border-[var(--ink-hair)]/20"
            >
              <div className="flex items-center justify-between px-3 py-2">
                <button
                  type="button"
                  onClick={() => setOpen((s) => ({ ...s, [itemKey]: !isOpen }))}
                  className="flex items-center gap-2 text-xs font-medium text-[var(--ink)]"
                >
                  <span
                    className="text-[var(--ink-soft)] font-mono text-[10px]"
                    aria-hidden
                  >
                    {isOpen ? "▾" : "▸"}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {field.itemLabel} {index + 1}
                  </span>
                </button>
                <div className="flex items-center gap-1">
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => move(index, index - 1)}
                      className="text-[10px] font-mono text-[var(--ink-muted)] hover:text-[var(--ink)] px-1"
                      aria-label="Move up"
                    >
                      ↑
                    </button>
                  )}
                  {index < fields.length - 1 && (
                    <button
                      type="button"
                      onClick={() => move(index, index + 1)}
                      className="text-[10px] font-mono text-[var(--ink-muted)] hover:text-[var(--ink)] px-1"
                      aria-label="Move down"
                    >
                      ↓
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={atMin}
                    onClick={() => remove(index)}
                    className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)] hover:text-[var(--sienna)] ml-2 disabled:opacity-30"
                  >
                    Remove
                  </button>
                </div>
              </div>
              {isOpen && (
                <div className="px-3 pb-3 pt-1 flex flex-col gap-3 bg-[var(--paper)]/50">
                  {field.itemFields.map((sub, i) => (
                    <FieldRenderer
                      key={`${itemPrefix}-${i}`}
                      field={sub}
                      prefix={itemPrefix}
                      projectId={projectId}
                    />
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
