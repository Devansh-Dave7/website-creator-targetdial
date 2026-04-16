"use client";
import { Controller, useFormContext } from "react-hook-form";
import { ICONS, ICON_NAMES } from "@/lib/templates/positively-clean/icons";
import { FieldLabel } from "./FieldLabel";

export function IconField({ path, label }: { path: string; label: string }) {
  const { control } = useFormContext();
  return (
    <Controller
      control={control}
      name={path}
      render={({ field }) => {
        const value = typeof field.value === "string" ? field.value : "";
        return (
          <div>
            <FieldLabel>{label}</FieldLabel>
            <div className="flex items-start gap-2">
              <div className="w-10 h-10 border border-[var(--ink-hair)]/40 bg-[var(--paper-light)] grid place-items-center shrink-0">
                {value && ICONS[value] ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    dangerouslySetInnerHTML={{ __html: ICONS[value] }}
                  />
                ) : (
                  <span className="text-[10px] font-mono uppercase text-[var(--ink-soft)]">—</span>
                )}
              </div>
              <select
                value={value}
                onChange={(e) => field.onChange(e.target.value)}
                className="flex-1 bg-[var(--paper-light)] border border-[var(--ink-hair)]/30 px-3 py-2 text-sm outline-none focus:border-[var(--ink)] font-mono text-xs"
              >
                <option value="">— none —</option>
                {ICON_NAMES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );
      }}
    />
  );
}
