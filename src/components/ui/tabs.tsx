"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "./cn";
import { isRtl } from "./popover";

export type TabItem = { id: string; label: ReactNode; content: ReactNode };

export type TabsProps = {
  /** Names the tab list for screen readers. */
  label: string;
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  className?: string;
};

/** APG tabs with automatic activation. ←/→ follow reading direction, Home/End jump. Hidden panels stay mounted (form state survives). */
export function Tabs({ label, items, value, defaultValue, onValueChange, className }: TabsProps) {
  const base = useId();
  const [inner, setInner] = useState(defaultValue ?? items[0]?.id);
  const current = value ?? inner;
  const list = useRef<HTMLDivElement>(null);

  const select = (i: number) => {
    const item = items[(i + items.length) % items.length];
    if (value === undefined) setInner(item.id);
    onValueChange?.(item.id);
    list.current?.querySelectorAll<HTMLElement>("[role=tab]")[(i + items.length) % items.length]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const i = items.findIndex((t) => t.id === current);
    const forward = isRtl(e.currentTarget) ? "ArrowLeft" : "ArrowRight";
    const back = forward === "ArrowRight" ? "ArrowLeft" : "ArrowRight";
    if (e.key === forward) select(i + 1);
    else if (e.key === back) select(i - 1);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(items.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className={className}>
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="scrollbar-none flex gap-1 overflow-x-auto border-b-[1.5px] border-line"
      >
        {items.map((t) => {
          const on = t.id === current;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${base}-${t.id}-tab`}
              aria-selected={on}
              aria-controls={`${base}-${t.id}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(items.indexOf(t))}
              className={cn(
                "-mb-[1.5px] inline-flex h-12 shrink-0 items-center gap-2 border-b-[3px] px-4 font-bold whitespace-nowrap transition-colors focus-visible:-outline-offset-3",
                on ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink",
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {items.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-${t.id}-panel`}
          aria-labelledby={`${base}-${t.id}-tab`}
          hidden={t.id !== current}
          tabIndex={0}
          className="pt-5"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
