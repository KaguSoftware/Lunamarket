import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "./cn";
import { controlBox, describedBy, Field, type FieldText } from "./field";

export type InputProps = Omit<ComponentProps<"input">, "prefix"> &
  FieldText & {
    /** Shown inside the box before/after the text, e.g. "₺" or "adet". Decorative unless it's text the label doesn't cover. */
    prefix?: ReactNode;
    suffix?: ReactNode;
    fieldClassName?: string;
  };

// Addresses, numbers and passwords are typed left to right even on a right-to-left page.
const LTR = ["email", "tel", "password", "url", "numeric", "decimal"];

export function Input({ label, hint, error, prefix, suffix, id, className, fieldClassName, required, ...props }: InputProps) {
  const autoId = useId();
  const ltr = LTR.includes(props.type ?? "") || LTR.includes(props.inputMode ?? "");
  const inputId = id ?? autoId;
  return (
    <Field id={inputId} label={label} hint={hint} error={error} required={required} className={fieldClassName}>
      <div className={cn(controlBox(!!error), "gap-2 px-4", className)}>
        {prefix ? <span className="shrink-0 font-bold text-muted">{prefix}</span> : null}
        <input
          id={inputId}
          dir={ltr ? "ltr" : undefined}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(inputId, hint, error)}
          className="h-12 min-w-0 flex-1 bg-transparent outline-none disabled:cursor-not-allowed"
          {...props}
        />
        {suffix ? <span className="shrink-0 font-bold text-muted">{suffix}</span> : null}
      </div>
    </Field>
  );
}

export type TextareaProps = ComponentProps<"textarea"> & FieldText & { fieldClassName?: string };

export function Textarea({ label, hint, error, id, className, fieldClassName, required, rows = 4, ...props }: TextareaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <Field id={inputId} label={label} hint={hint} error={error} required={required} className={fieldClassName}>
      <div className={cn(controlBox(!!error), className)}>
        <textarea
          id={inputId}
          rows={rows}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(inputId, hint, error)}
          className="field-sizing-content min-h-28 max-h-96 w-full resize-y bg-transparent px-4 py-3 outline-none"
          {...props}
        />
      </div>
    </Field>
  );
}
