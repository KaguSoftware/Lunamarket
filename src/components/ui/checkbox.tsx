import { useId, type ComponentProps, type ReactNode } from "react";
import { CheckIcon } from "@/components/icons";
import { cn } from "./cn";

type ToggleProps = Omit<ComponentProps<"input">, "type"> & { label: ReactNode; hint?: ReactNode };

/** Native checkbox (forms, keyboard, screen readers) with the browser look removed. The whole row is the target. */
export function Checkbox({ label, hint, id, className, ...props }: ToggleProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <label htmlFor={inputId} className={cn("flex min-h-11 cursor-pointer items-start gap-3 py-2 has-disabled:cursor-not-allowed has-disabled:opacity-55", className)}>
      <span className="relative mt-[calc((1lh-1.5rem)/2)] grid size-6 shrink-0 place-items-center">
        <input
          id={inputId}
          type="checkbox"
          aria-describedby={hint ? `${inputId}-hint` : undefined}
          className={cn(
            "peer size-6 cursor-[inherit] appearance-none rounded-xs border-2 border-line-strong bg-surface transition-colors",
            "hover:border-ink checked:border-brand checked:bg-brand aria-invalid:border-danger",
          )}
          {...props}
        />
        <CheckIcon size={18} strokeWidth={3} className="pointer-events-none absolute scale-50 text-white opacity-0 transition-[opacity,scale] duration-(--duration-fast) peer-checked:scale-100 peer-checked:opacity-100" />
      </span>
      <ToggleText id={inputId} label={label} hint={hint} />
    </label>
  );
}

/** Native checkbox with role="switch". Use for settings that take effect immediately (e.g. "BB token açık"). */
export function Switch({ label, hint, id, className, ...props }: ToggleProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <label htmlFor={inputId} className={cn("flex min-h-11 cursor-pointer items-start justify-between gap-4 py-2 has-disabled:cursor-not-allowed has-disabled:opacity-55", className)}>
      <ToggleText id={inputId} label={label} hint={hint} />
      <span className="relative mt-[calc((1lh-2rem)/2)] inline-flex shrink-0">
        <input
          id={inputId}
          type="checkbox"
          role="switch"
          aria-describedby={hint ? `${inputId}-hint` : undefined}
          className="peer h-8 w-14 cursor-[inherit] appearance-none rounded-full bg-line-strong transition-colors checked:bg-success"
          {...props}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute start-1 top-1 size-6 rounded-full bg-white shadow-sm transition-transform duration-(--duration-base) peer-checked:translate-x-6 rtl:peer-checked:-translate-x-6"
        />
      </span>
    </label>
  );
}

function ToggleText({ id, label, hint }: { id: string; label: ReactNode; hint?: ReactNode }) {
  return (
    <span className="grid gap-0.5">
      <span className="text-base text-ink">{label}</span>
      {hint ? <span id={`${id}-hint`} className="text-sm text-muted">{hint}</span> : null}
    </span>
  );
}
