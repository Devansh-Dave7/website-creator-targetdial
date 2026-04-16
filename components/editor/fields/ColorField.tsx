"use client";
import { Controller, useFormContext } from "react-hook-form";
import { FieldLabel } from "./FieldLabel";

export function ColorField({ path, label }: { path: string; label: string }) {
  const { control } = useFormContext();
  return (
    <Controller
      control={control}
      name={path}
      render={({ field }) => {
        const value = typeof field.value === "string" && field.value ? field.value : "#000000";
        return (
          <div>
            <FieldLabel>{label}</FieldLabel>
            <div className="flex items-center gap-2">
              <label
                className="relative block w-10 h-10 border border-[var(--ink-hair)]/40 cursor-pointer"
                style={{ background: value }}
                aria-label={`${label} swatch`}
              >
                <input
                  type="color"
                  value={value}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </label>
              <input
                {...field}
                value={value}
                onChange={(e) => field.onChange(e.target.value)}
                placeholder="#000000"
                className="flex-1 font-mono text-xs uppercase bg-[var(--paper-light)] border border-[var(--ink-hair)]/30 px-3 py-2 outline-none focus:border-[var(--ink)]"
              />
            </div>
          </div>
        );
      }}
    />
  );
}
