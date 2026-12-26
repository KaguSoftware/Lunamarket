"use client";

import { useCallback, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { buttonClass, type ButtonSize, type ButtonVariant } from "./button";
import { cn } from "./cn";
import { isPrintable, matchTypeahead, nextEnabled, popoverPanel, useAnchoredPopover, useTypeahead } from "./popover";

export type MenuItem = { label: string; onSelect: () => void; icon?: ReactNode; danger?: boolean; disabled?: boolean; /** Language of the label, when it differs from the page's. */ lang?: string };

export type MenuProps = {
  items: MenuItem[];
  /** Trigger content (text and/or icon). */
  children: ReactNode;
  /** Required when the trigger is icon-only. */
  "aria-label"?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Square trigger for an icon-only button. */
  square?: boolean;
  /** Which edge of the trigger the menu lines up with. */
  align?: "start" | "end";
  className?: string;
};

/** APG menu button. Real focus moves into the menu; arrows, Home/End and type-ahead navigate; Escape returns to the trigger. */
export function Menu({ items, children, variant = "secondary", size = "md", square, align = "start", className, ...rest }: MenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const typeahead = useTypeahead();

  const close = useCallback(() => setOpen(false), []);
  useAnchoredPopover(open, trigger, menu, { onDismiss: close, matchWidth: false, align });

  const focusItem = (i: number) =>
    requestAnimationFrame(() => (menu.current?.querySelectorAll<HTMLElement>("[role=menuitem]")[i])?.focus());
  const openAt = (i: number) => {
    setOpen(true);
    focusItem(i);
  };
  const shut = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const first = nextEnabled(items, -1, 1);
  const last = nextEnabled(items, items.length, -1);

  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") openAt(first);
    else if (e.key === "ArrowUp") openAt(last);
    else if (e.key === "Escape" && open) setOpen(false);
    else return;
    e.preventDefault();
  };

  const onMenuKey = (e: KeyboardEvent) => {
    const current = [...(menu.current?.querySelectorAll("[role=menuitem]") ?? [])].indexOf(document.activeElement!);
    if (e.key === "ArrowDown") focusItem(nextEnabled(items, current, 1, true));
    else if (e.key === "ArrowUp") focusItem(nextEnabled(items, current, -1, true));
    else if (e.key === "Home") focusItem(first);
    else if (e.key === "End") focusItem(last);
    else if (e.key === "Escape") shut();
    else if (e.key === "Tab") return setOpen(false);
    else if (isPrintable(e)) {
      const j = matchTypeahead(items, current, typeahead(e.key));
      if (j >= 0) focusItem(j);
    } else return;
    e.preventDefault();
  };

  return (
    <>
      <button
        ref={trigger}
        id={`${id}-trigger`}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        aria-label={rest["aria-label"]}
        onClick={(e) => (open ? setOpen(false) : e.detail === 0 ? openAt(first) : setOpen(true))}
        onKeyDown={onTriggerKey}
        className={buttonClass({ variant, size, square, className })}
      >
        {children}
      </button>
      <div
        ref={menu}
        id={`${id}-menu`}
        role="menu"
        popover="manual"
        aria-labelledby={`${id}-trigger`}
        onKeyDown={onMenuKey}
        className={cn(popoverPanel, "min-w-56")}
      >
        {items.map((item, i) => (
          <button
            key={i}
            type="button"
            role="menuitem"
            tabIndex={-1}
            disabled={item.disabled}
            onClick={() => {
              shut();
              item.onSelect();
            }}
            onPointerMove={(e) => e.currentTarget.focus()}
            className={cn(
              "flex min-h-11 w-full items-center gap-3 rounded-sm px-3 text-start text-base font-semibold",
              "outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand disabled:opacity-50",
              item.danger ? "text-danger focus:bg-danger-soft" : "text-ink focus:bg-brand-soft",
            )}
          >
            {item.icon ? <span className="shrink-0 [&>svg]:size-5">{item.icon}</span> : null}
            <span lang={item.lang}>{item.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
