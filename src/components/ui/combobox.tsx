"use client";

import { useCallback, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDownIcon, SearchIcon } from "@/components/icons";
import { cn } from "./cn";
import { controlBox, describedBy, Field, type FieldText } from "./field";
import { fold, popoverPanel, useAnchoredPopover } from "./popover";
import { Option, type SelectOption } from "./select";

export type ComboboxProps = FieldText & {
  options: SelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** Shown in the list when the search matches nothing, e.g. "Sonuç yok". */
  emptyText: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
};

/**
 * APG editable combobox with list autocomplete, for long lists (categories, brands).
 * Matching ignores case and Turkish accents, so "cicek" finds "Çiçek Balı".
 */
export function Combobox({
  label,
  hint,
  error,
  options,
  value,
  defaultValue = null,
  onValueChange,
  placeholder,
  emptyText,
  name,
  required,
  disabled,
  id,
  className,
}: ComboboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const listId = `${inputId}-list`;
  const [inner, setInner] = useState(defaultValue);
  const selected = value !== undefined ? value : inner;
  const selectedOption = options.find((o) => o.value === selected);
  const [query, setQuery] = useState<string | null>(null); // null = not typing, show everything
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const shown = useMemo(() => {
    if (!query) return options;
    const q = fold(query.trim());
    return options.filter((o) => fold(o.label).includes(q));
  }, [options, query]);

  const reset = useCallback(() => {
    setOpen(false);
    setQuery(null);
  }, []);
  useAnchoredPopover(open, box, list, { onDismiss: reset });

  const move = (i: number) => {
    setOpen(true);
    setActive(i);
    requestAnimationFrame(() => list.current?.children[i]?.scrollIntoView({ block: "nearest" }));
  };
  const choose = (o: SelectOption | undefined) => {
    if (!o || o.disabled) return;
    if (value === undefined) setInner(o.value);
    onValueChange?.(o.value);
    reset();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const n = shown.length;
    if (e.key === "ArrowDown") {
      if (!open) move(Math.max(shown.indexOf(selectedOption!), 0));
      else if (n) move((active + 1) % n);
    } else if (e.key === "ArrowUp") {
      if (!open) move(n - 1);
      else if (n) move((active - 1 + n) % n);
    } else if (e.key === "Enter" && open) {
      choose(shown[active]);
    } else if (e.key === "Escape") {
      if (open || query !== null) reset();
      else return;
    } else return;
    e.preventDefault();
  };

  return (
    <Field id={inputId} label={label} hint={hint} error={error} required={required} className={className}>
      <div
        ref={box}
        className={cn(controlBox(!!error), "cursor-text gap-2 ps-4 pe-2")}
        onPointerDown={(e) => {
          if (e.target === input.current || disabled) return;
          e.preventDefault(); // keep focus in the input so blur doesn't close the list first
          input.current?.focus();
          if (open) reset();
          else move(Math.max(shown.indexOf(selectedOption!), 0));
        }}
      >
        <SearchIcon size={20} className="shrink-0 text-muted" />
        <input
          ref={input}
          id={inputId}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && active >= 0 && active < shown.length ? `${listId}-${active}` : undefined}
          aria-describedby={describedBy(inputId, hint, error)}
          aria-invalid={error ? true : undefined}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          value={query ?? selectedOption?.label ?? ""}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onClick={() => (open ? reset() : move(Math.max(shown.indexOf(selectedOption!), 0)))}
          onBlur={reset}
          onKeyDown={onKeyDown}
          className="h-12 min-w-0 flex-1 bg-transparent outline-none"
        />
        <ChevronDownIcon
          size={22}
          className={cn("shrink-0 text-muted transition-transform duration-(--duration-base)", open && "rotate-180")}
        />
      </div>
      {name ? <input type="hidden" name={name} value={selected ?? ""} /> : null}
      <ul ref={list} id={listId} role="listbox" popover="manual" aria-labelledby={`${inputId}-label`} className={popoverPanel}>
        {shown.map((o, i) => (
          <Option
            key={o.value}
            id={`${listId}-${i}`}
            label={o.label}
            selected={o.value === selected}
            active={i === active}
            disabled={o.disabled}
            onPick={() => choose(o)}
            onHover={() => setActive(i)}
          />
        ))}
        {shown.length === 0 ? (
          <li role="presentation" className="px-3 py-3 text-muted">
            {emptyText}
          </li>
        ) : null}
      </ul>
    </Field>
  );
}
