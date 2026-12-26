"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useLocale } from "next-intl";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { latinDigits, localDigits } from "@/lib/fold";
import { buttonClass } from "./button";
import { cn } from "./cn";
import { controlBox, describedBy, Field, type FieldText } from "./field";

export type NumberStepperProps = FieldText & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Spoken names for the − and + buttons, e.g. { decrease: "Bir azalt", increase: "Bir artır" }. */
  labels: { decrease: string; increase: string };
  /** Unit shown after the number, e.g. "adet". */
  unit?: string;
  name?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
};

const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);

/**
 * Big − / + buttons around a typed number (role="spinbutton").
 * Holding a button repeats, speeding up after a moment. Keyboard: ↑/↓ step, PageUp/PageDown ×10, Home/End min/max.
 */
export function NumberStepper({
  label,
  hint,
  error,
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  step = 1,
  labels,
  unit,
  name,
  disabled,
  id,
  className,
}: NumberStepperProps) {
  const locale = useLocale();
  const autoId = useId();
  const inputId = id ?? autoId;
  const [inner, setInner] = useState(() => clamp(defaultValue ?? min, min, max));
  const current = value ?? inner;
  const [draft, setDraft] = useState<string | null>(null);
  const latest = useRef(current);
  useEffect(() => {
    latest.current = current;
  }, [current]);
  const timer = useRef<number | undefined>(undefined);

  const set = (n: number) => {
    const next = clamp(n, min, max);
    const prev = latest.current; // not `current`: during a long press this closure is stale
    latest.current = next;
    if (value === undefined) setInner(next);
    if (next !== prev) onValueChange?.(next);
    return next;
  };

  const stop = () => clearTimeout(timer.current);
  useEffect(() => stop, []);

  // First step at once, repeat after 400ms, then speed up from 90ms to 40ms.
  const hold = (dir: 1 | -1) => (e: PointerEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    let count = 0;
    const tick = () => {
      const before = latest.current;
      if (set(before + dir * step) === before) return stop();
      count++;
      timer.current = window.setTimeout(tick, count === 1 ? 400 : count < 10 ? 90 : 40);
    };
    tick();
  };

  const commitDraft = () => {
    if (draft === null) return;
    const n = Number.parseInt(draft, 10);
    set(Number.isNaN(n) ? current : n);
    setDraft(null);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowUp") set(current + step);
    else if (k === "ArrowDown") set(current - step);
    else if (k === "PageUp") set(current + step * 10);
    else if (k === "PageDown") set(current - step * 10);
    else if (k === "Home" && min > Number.MIN_SAFE_INTEGER) set(min);
    else if (k === "End" && max < Number.MAX_SAFE_INTEGER) set(max);
    else if (k === "Enter") commitDraft();
    else return;
    if (k !== "Enter") setDraft(null);
    e.preventDefault();
  };

  const stepButton = (dir: 1 | -1) => (
    <button
      type="button"
      tabIndex={-1}
      aria-label={dir > 0 ? labels.increase : labels.decrease}
      aria-controls={inputId}
      disabled={disabled || (dir > 0 ? current >= max : current <= min)}
      onPointerDown={hold(dir)}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => e.detail === 0 && set(current + dir * step)}
      className={buttonClass({ variant: "secondary", square: true, className: "touch-manipulation" })}
    >
      {dir > 0 ? <PlusIcon /> : <MinusIcon />}
    </button>
  );

  return (
    <Field id={inputId} label={label} hint={hint} error={error} className={className}>
      <div className="flex w-full max-w-72 items-center gap-2">
        {stepButton(-1)}
        <div className={cn(controlBox(!!error), "flex-1 justify-center gap-1.5 px-2")}>
          <input
            id={inputId}
            type="text"
            inputMode="numeric"
            role="spinbutton"
            autoComplete="off"
            aria-valuenow={current}
            aria-valuemin={min > Number.MIN_SAFE_INTEGER ? min : undefined}
            aria-valuemax={max < Number.MAX_SAFE_INTEGER ? max : undefined}
            aria-valuetext={unit ? `${localDigits(current, locale)} ${unit}` : undefined}
            aria-describedby={describedBy(inputId, hint, error)}
            aria-invalid={error ? true : undefined}
            disabled={disabled}
            value={draft ?? localDigits(current, locale)}
            onChange={(e) => setDraft(latinDigits(e.target.value).replace(min < 0 ? /[^\d-]/g : /\D/g, ""))}
            onBlur={commitDraft}
            onKeyDown={onKeyDown}
            onFocus={(e) => e.target.select()}
            style={{ width: `${Math.max(String(draft ?? current).length, 1) + 1}ch` }}
            className="tabular h-12 min-w-[3ch] bg-transparent text-center text-xl font-bold outline-none"
          />
          {unit ? <span className="text-muted">{unit}</span> : null}
        </div>
        {stepButton(1)}
      </div>
      {name ? <input type="hidden" name={name} value={current} /> : null}
    </Field>
  );
}
