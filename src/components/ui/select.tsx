"use client";

import { useCallback, useId, useRef, useState, type KeyboardEvent } from "react";
import { CheckIcon, ChevronDownIcon } from "@/components/icons";
import { cn } from "./cn";
import { controlBox, describedBy, Field, type FieldText } from "./field";
import { isPrintable, matchTypeahead, nextEnabled, popoverPanel, useAnchoredPopover, useTypeahead } from "./popover";

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = FieldText & {
  options: SelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  /** Shown when nothing is chosen. */
  placeholder?: string;
  /** Adds a hidden input so the value posts with a <form>. */
  name?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
};

/** APG "select-only combobox": a button that opens a listbox. Focus stays on the button; options use aria-activedescendant. */
export function Select({
  label,
  hint,
  error,
  options,
  value,
  defaultValue = null,
  onValueChange,
  placeholder,
  name,
  required,
  disabled,
  id,
  className,
}: SelectProps) {
  const autoId = useId();
  const triggerId = id ?? autoId;
  const listId = `${triggerId}-list`;
  const [inner, setInner] = useState(defaultValue);
  const selected = value !== undefined ? value : inner;
  const selectedIndex = options.findIndex((o) => o.value === selected);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typeahead = useTypeahead();

  const close = useCallback(() => setOpen(false), []);
  useAnchoredPopover(open, trigger, list, { onDismiss: close });

  const show = (index: number) => {
    setOpen(true);
    setActive(index);
    requestAnimationFrame(() => list.current?.children[index]?.scrollIntoView({ block: "nearest" }));
  };
  const move = (index: number) => show(index);
  const choose = (index: number) => {
    const o = options[index];
    if (!o || o.disabled) return;
    if (value === undefined) setInner(o.value);
    onValueChange?.(o.value);
    setOpen(false);
  };
  const first = nextEnabled(options, -1, 1);
  const last = nextEnabled(options, options.length, -1);
  const from = selectedIndex >= 0 ? selectedIndex : first;

  const onKeyDown = (e: KeyboardEvent) => {
    const k = e.key;
    if (!open) {
      if (k === "ArrowDown" || k === "Enter" || k === " ") show(from);
      else if (k === "ArrowUp") show(selectedIndex >= 0 ? selectedIndex : last);
      else if (k === "Home") show(first);
      else if (k === "End") show(last);
      else if (isPrintable(e)) {
        const j = matchTypeahead(options, from, typeahead(e.key));
        show(j >= 0 ? j : from);
      } else return;
      e.preventDefault();
      return;
    }
    if (k === "ArrowDown") move(nextEnabled(options, active, 1));
    else if (k === "ArrowUp") move(nextEnabled(options, active, -1));
    else if (k === "Home") move(first);
    else if (k === "End") move(last);
    else if (k === "PageDown") move(Math.min(active + 10, last));
    else if (k === "PageUp") move(Math.max(active - 10, first));
    else if (k === "Enter" || k === " ") choose(active);
    else if (k === "Escape") setOpen(false);
    else if (k === "Tab") {
      choose(active);
      return; // let focus move on
    } else if (isPrintable(e)) {
      const j = matchTypeahead(options, active, typeahead(e.key));
      if (j >= 0) move(j);
    } else return;
    e.preventDefault();
  };

  return (
    <Field id={triggerId} label={label} hint={hint} error={error} required={required} className={className}>
      <button
        ref={trigger}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        aria-labelledby={`${triggerId}-label ${triggerId}`}
        aria-describedby={describedBy(triggerId, hint, error)}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show(from))}
        onKeyDown={onKeyDown}
        className={cn(controlBox(!!error), "justify-between gap-3 px-4 text-start outline-none disabled:cursor-not-allowed")}
      >
        <span className={cn("truncate", selectedIndex < 0 && "text-muted")}>
          {selectedIndex >= 0 ? options[selectedIndex].label : placeholder}
        </span>
        <ChevronDownIcon className={cn("shrink-0 text-muted transition-transform duration-(--duration-base)", open && "rotate-180")} />
      </button>
      {name ? <input type="hidden" name={name} value={selected ?? ""} /> : null}
      <ul ref={list} id={listId} role="listbox" popover="manual" aria-labelledby={`${triggerId}-label`} tabIndex={-1} className={popoverPanel}>
        {options.map((o, i) => (
          <Option
            key={o.value}
            id={`${listId}-${i}`}
            label={o.label}
            selected={i === selectedIndex}
            active={i === active}
            disabled={o.disabled}
            onPick={() => choose(i)}
            onHover={() => setActive(i)}
          />
        ))}
      </ul>
    </Field>
  );
}

/** One listbox row; shared with Combobox. pointerdown is cancelled so focus never leaves the trigger/input. */
export function Option({
  id,
  label,
  selected,
  active,
  disabled,
  onPick,
  onHover,
}: {
  id: string;
  label: string;
  selected: boolean;
  active: boolean;
  disabled?: boolean;
  onPick: () => void;
  onHover: () => void;
}) {
  return (
    <li
      id={id}
      role="option"
      aria-selected={selected}
      aria-disabled={disabled || undefined}
      onPointerDown={(e) => e.preventDefault()}
      onPointerMove={disabled ? undefined : onHover}
      onClick={onPick}
      className={cn(
        "flex min-h-11 cursor-pointer select-none items-center justify-between gap-3 rounded-sm px-3 py-2 text-base",
        active && "bg-brand-soft",
        selected && "font-bold text-brand",
        disabled && "cursor-not-allowed opacity-50",
      )}
    >
      <span>{label}</span>
      <CheckIcon size={20} className={cn("shrink-0", !selected && "invisible")} />
    </li>
  );
}
