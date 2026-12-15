"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";

/** Case- and accent-insensitive Turkish match key: "Çiçek", "CICEK" and "çiçek" all fold to "cicek". */
export function fold(text: string) {
  return text.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
}

export const isRtl = (el: Element) => getComputedStyle(el).direction === "rtl";

/** Classes for a popover="manual" panel; the hook below positions it. Starts in the top layer, so dialogs never clip it. */
export const popoverPanel =
  "m-0 inset-auto overflow-auto overscroll-contain rounded-lg border border-line bg-surface p-1.5 text-ink shadow-pop transition-[opacity,scale] duration-(--duration-fast) starting:opacity-0 starting:scale-[0.97]";

/**
 * Shows `pop` as a top-layer popover anchored under (or above, if there's no room) `anchor`.
 * Coordinates come from getBoundingClientRect, so they're physical; "start" follows the anchor's direction.
 * Calls onDismiss on a pointer-down outside both elements.
 */
export function useAnchoredPopover(
  open: boolean,
  anchor: RefObject<HTMLElement | null>,
  pop: RefObject<HTMLElement | null>,
  { onDismiss, matchWidth = true, align = "start" }: { onDismiss: () => void; matchWidth?: boolean; align?: "start" | "end" },
) {
  useLayoutEffect(() => {
    const a = anchor.current;
    const p = pop.current;
    if (!a || !p) return;
    if (!open) {
      if (p.matches(":popover-open")) p.hidePopover();
      return;
    }
    const place = () => {
      const r = a.getBoundingClientRect();
      const gap = 6;
      const edge = 8;
      const css = (prop: string, value: string) => p.style.setProperty(prop, value);
      if (matchWidth) css("min-width", `${r.width}px`);
      css("max-width", `${innerWidth - edge * 2}px`);
      const below = innerHeight - r.bottom - gap - edge;
      const above = r.top - gap - edge;
      const up = below < Math.min(p.scrollHeight, 280) && above > below;
      css("max-height", `${Math.max(up ? above : below, 160)}px`);
      css("top", up ? "auto" : `${r.bottom + gap}px`);
      css("bottom", up ? `${innerHeight - r.top + gap}px` : "auto");
      css("transform-origin", up ? "bottom" : "top");
      const w = p.offsetWidth;
      const atEnd = (align === "end") !== isRtl(a);
      const left = atEnd ? r.right - w : r.left;
      css("left", `${Math.min(Math.max(left, edge), innerWidth - w - edge)}px`);
    };
    if (!p.matches(":popover-open")) p.showPopover();
    place();
    addEventListener("resize", place);
    addEventListener("scroll", place, { capture: true, passive: true });
    return () => {
      removeEventListener("resize", place);
      removeEventListener("scroll", place, { capture: true });
    };
  }, [open, anchor, pop, matchWidth, align]);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!anchor.current?.contains(t) && !pop.current?.contains(t)) onDismiss();
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [open, anchor, pop, onDismiss]);
}

/** Next enabled index from `from` going `step` (+1/-1), wrapping or clamping. */
export function nextEnabled<T extends { disabled?: boolean }>(items: T[], from: number, step: 1 | -1, wrap = false) {
  const n = items.length;
  for (let i = 1; i <= n; i++) {
    let j = from + step * i;
    if (wrap) j = (j + n) % n;
    else if (j < 0 || j >= n) break;
    if (!items[j]?.disabled) return j;
  }
  return from;
}

/** Type-ahead: index of the next item (after `from`) whose folded label starts with the buffer. */
export function matchTypeahead<T extends { label: string; disabled?: boolean }>(items: T[], from: number, buffer: string) {
  const q = fold(buffer);
  const n = items.length;
  // Repeating one letter cycles through items starting with it.
  const start = q.length === 1 || [...q].every((c) => c === q[0]) ? from + 1 : from;
  const key = [...q].every((c) => c === q[0]) ? q[0] : q;
  for (let i = 0; i < n; i++) {
    const j = (start + i + n) % n;
    if (!items[j].disabled && fold(items[j].label).startsWith(key)) return j;
  }
  return -1;
}

/** Returns a function that collects typed characters into a buffer that clears after 500ms of quiet. */
export function useTypeahead() {
  const buffer = useRef("");
  const timer = useRef<number | undefined>(undefined);
  return (char: string) => {
    clearTimeout(timer.current);
    buffer.current += char;
    timer.current = window.setTimeout(() => (buffer.current = ""), 500);
    return buffer.current;
  };
}

/** True for a single printable key with no command modifiers (Shift is fine). */
export const isPrintable = (e: { key: string; ctrlKey: boolean; metaKey: boolean; altKey: boolean }) =>
  e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey;
