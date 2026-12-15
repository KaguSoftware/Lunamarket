"use client";

import { useId, type ReactNode } from "react";
import { AlertIcon } from "@/components/icons";
import { cn } from "./cn";

export type RadioOption = { value: string; label: ReactNode; hint?: ReactNode; disabled?: boolean };

export type RadioGroupProps = {
  legend: ReactNode;
  name: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  /** Lay options side by side from the sm breakpoint. */
  inline?: boolean;
  className?: string;
};

/**
 * Native radios in a fieldset: arrow keys, one tab stop and form posting come from the browser.
 * Each option is a big card row, so the whole card is the target.
 */
export function RadioGroup({ legend, name, options, value, defaultValue, onValueChange, hint, error, required, inline, className }: RadioGroupProps) {
  const id = useId();
  return (
    <fieldset
      aria-describedby={cn(hint ? `${id}-hint` : "", error ? `${id}-error` : "") || undefined}
      className={cn("grid min-w-0 gap-2", className)}
    >
      <legend className="mb-1.5 text-sm font-bold text-ink">{legend}</legend>
      {hint ? <p id={`${id}-hint`} className="-mt-1 text-sm text-muted">{hint}</p> : null}
      <div className={cn("grid gap-2", inline && "sm:grid-flow-col sm:auto-cols-fr")}>
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "flex min-h-12 cursor-pointer items-start gap-3 rounded-md border-[1.5px] bg-surface px-4 py-3 transition-colors",
              "hover:border-ink has-checked:border-brand has-checked:bg-brand-soft has-disabled:cursor-not-allowed has-disabled:opacity-55",
              "has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand",
              error ? "border-danger" : "border-line-strong",
            )}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              required={required}
              disabled={o.disabled}
              {...(value !== undefined ? { checked: value === o.value } : { defaultChecked: defaultValue === o.value })}
              onChange={() => onValueChange?.(o.value)}
              className={cn(
                "mt-[calc((1lh-1.5rem)/2)] size-6 shrink-0 cursor-[inherit] appearance-none rounded-full border-2 border-line-strong bg-surface outline-none transition-[background-color,border-color,box-shadow]",
                "checked:border-brand checked:bg-brand checked:shadow-[inset_0_0_0_4px_var(--color-surface)]",
              )}
            />
            <span className="grid gap-0.5">
              <span className="text-base font-semibold text-ink">{o.label}</span>
              {o.hint ? <span className="text-sm text-muted">{o.hint}</span> : null}
            </span>
          </label>
        ))}
      </div>
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm font-semibold text-danger">
          <AlertIcon size="1.25em" className="shrink-0" />
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
