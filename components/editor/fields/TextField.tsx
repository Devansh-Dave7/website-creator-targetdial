"use client";
import { useFormContext } from "react-hook-form";
import { FieldLabel } from "./FieldLabel";

export function TextField({
  path,
  label,
  placeholder,
  multiline
}: {
  path: string;
  label: string;
  placeholder?: string;
  multiline?: boolean;
}) {
  const { register } = useFormContext();
  const classes =
    "w-full bg-[var(--paper-light)] border border-[var(--ink-hair)]/30 px-3 py-2 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--ink)] placeholder:text-[var(--ink-soft)]";
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      {multiline ? (
        <textarea
          {...register(path)}
          placeholder={placeholder}
          rows={3}
          className={`${classes} resize-y min-h-[72px] leading-snug`}
        />
      ) : (
        <input
          {...register(path)}
          placeholder={placeholder}
          className={classes}
        />
      )}
    </div>
  );
}
