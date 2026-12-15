import type { ReactNode } from "react";
import { AlertIcon } from "@/components/icons";
import { cn } from "./cn";

export type FieldText = { label: ReactNode; hint?: ReactNode; error?: ReactNode };

/** ids a control should point at with aria-describedby. */
export function describedBy(id: string, hint?: ReactNode, error?: ReactNode) {
  return cn(hint ? `${id}-hint` : "", error ? `${id}-error` : "") || undefined;
}

/** Label above, control, then hint and error. The label's id is `${id}-label`. */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  className,
  children,
}: FieldText & { id: string; required?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <label id={`${id}-label`} htmlFor={id} className="w-fit text-sm font-bold text-ink">
        {label}
        {required ? <span aria-hidden className="ms-0.5 text-action-ink">*</span> : null}
      </label>
      {children}
      {hint ? <p id={`${id}-hint`} className="text-sm text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm font-semibold text-danger">
          <AlertIcon size="1.25em" className="shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Shared look for anything that sits in a field box. Focus ring is drawn on the box, not the inner input. */
export const controlBox = (invalid?: boolean) =>
  cn(
    "flex min-h-12 w-full items-center rounded-md border-[1.5px] bg-surface text-base text-ink transition-colors",
    "focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand has-disabled:opacity-55",
    invalid ? "border-danger" : "border-line-strong hover:border-ink",
  );
