"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "next-intl";
import { AlertIcon, CheckIcon, CloseIcon, InfoIcon } from "@/components/icons";
import { localDigits } from "@/lib/fold";
import { cn } from "./cn";
import { useTopModal } from "./dialog";

export type ToastInput = {
  message: string;
  description?: string;
  tone?: "info" | "success" | "error";
  /** e.g. { label: "Geri al", onClick: restore }. Toasts with an action stay 10s by default.
   *  The seconds left show beside the label (undo); pass countdown: false for actions like "Sepete git". */
  action?: { label: string; onClick: () => void; countdown?: false };
  /** A new toast replaces the one with the same key. */
  key?: string;
  /** Below lg, show at the top so it stays off bottom bars and the controls just used. */
  placement?: "top";
  /** Milliseconds; Infinity keeps it until dismissed. Default 5000, or 10000 with an action. */
  duration?: number;
};
type Toast = ToastInput & { id: number; duration: number };

let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const snapshot = () => toasts;
const serverSnapshot: Toast[] = [];

/** Show a toast from anywhere on the client. Returns its id. */
export function toast(input: ToastInput) {
  const id = nextId++;
  toasts = [...toasts.filter((t) => !input.key || t.key !== input.key), { ...input, id, duration: input.duration ?? (input.action ? 10_000 : 5_000) }].slice(-3);
  emit();
  return id;
}
toast.dismiss = (id: number) => {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
};

export type ToastLabels = { /** Landmark name, e.g. "Bildirimler". */ region: string; /** × button, e.g. "Kapat". */ dismiss: string };

const showPopover = (el: HTMLElement | null) => {
  if (el && !el.matches(":popover-open")) el.showPopover();
};
const atBottom = "bottom-0 pb-[var(--toast-offset,max(1rem,env(safe-area-inset-bottom)))]";

/** Mount once near the root. Renders children plus the toast stack (bottom centre on phones, bottom end on desktop).
 * An ancestor can set --toast-offset (bottom padding) to lift the stack above a bottom bar.
 * While a modal dialog is open the stack sits at its top, inside it, so it can still be pressed. Phones show the newest only. */
export function ToastProvider({ labels, children }: { labels: ToastLabels; children?: ReactNode }) {
  const items = useSyncExternalStore(subscribe, snapshot, () => serverSnapshot);
  const modal = useTopModal();
  const stack = (
    <section
      ref={modal ? showPopover : undefined}
      popover={modal ? "manual" : undefined}
      aria-label={labels.region}
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed inset-x-0 z-50 grid justify-items-center gap-2 p-4 sm:justify-items-end max-sm:[&>*:not(:last-child)]:hidden",
        // The resets undo the browser's own popover box. In a modal it starts below the header, keeping its close button free.
        modal
          ? "top-0 bottom-auto m-0 w-full max-w-full overflow-visible border-0 bg-transparent pt-[calc(5.25rem+env(safe-area-inset-top))]"
          : items.at(-1)?.placement === "top"
            ? "max-lg:top-0 max-lg:pt-[max(1rem,env(safe-area-inset-top))] lg:bottom-0 lg:pb-[var(--toast-offset,max(1rem,env(safe-area-inset-bottom)))]"
            : atBottom,
      )}
    >
      {items.map((t) => (
        <ToastCard key={t.id} toast={t} dismissLabel={labels.dismiss} />
      ))}
    </section>
  );
  return (
    <>
      {children}
      {modal ? createPortal(stack, modal) : stack}
    </>
  );
}

const icons = { info: InfoIcon, success: CheckIcon, error: AlertIcon };
const iconTone = { info: "bg-white/15", success: "bg-success", error: "bg-danger" };

function ToastCard({ toast: t, dismissLabel }: { toast: Toast; dismissLabel: string }) {
  const locale = useLocale();
  const [left, setLeft] = useState(t.duration);
  const [paused, setPaused] = useState(false);
  const last = useRef(0);
  const tone = t.tone ?? "info";
  const Icon = icons[tone];

  useEffect(() => {
    if (paused || !Number.isFinite(t.duration)) return;
    last.current = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const elapsed = now - last.current;
      last.current = now;
      setLeft((l) => l - elapsed);
    }, 200);
    return () => clearInterval(timer);
  }, [paused, t.duration]);

  useEffect(() => {
    if (left <= 0) toast.dismiss(t.id);
  }, [left, t.id]);

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="pointer-events-auto relative flex w-full max-w-md animate-toast-in items-start gap-3 overflow-hidden rounded-lg bg-ink p-3 ps-4 text-white shadow-pop"
    >
      <span className={cn("mt-1 grid size-7 shrink-0 place-items-center rounded-full", iconTone[tone])}>
        <Icon size={18} strokeWidth={2.5} />
      </span>
      {/* The action sits beside the text, or under it when that would squeeze the text (phones). */}
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2">
      <div className="grid min-w-0 flex-[1_1_10rem] gap-0.5 py-1 [overflow-wrap:anywhere]">
        <p className="font-bold">{t.message}</p>
        {t.description ? <p className="text-sm text-white/80">{t.description}</p> : null}
      </div>
      {t.action ? (
        <button
          type="button"
          onClick={() => {
            t.action!.onClick();
            toast.dismiss(t.id);
          }}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-md bg-white/12 px-3 font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-white"
        >
          {t.action.label}
          {t.action.countdown === false ? null : (
            <span className="tabular min-w-[2ch] text-white/75">{localDigits(Math.max(Math.ceil(left / 1000), 0), locale)}</span>
          )}
        </button>
      ) : null}
      </div>
      <button
        type="button"
        aria-label={dismissLabel}
        onClick={() => toast.dismiss(t.id)}
        className="grid size-11 shrink-0 place-items-center rounded-md text-white/80 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-white"
      >
        <CloseIcon size={20} />
      </button>
      {Number.isFinite(t.duration) ? (
        <span
          aria-hidden
          className="absolute bottom-0 start-0 h-1 bg-white/40 transition-[width] duration-200 ease-linear"
          style={{ width: `${(Math.max(left, 0) / t.duration) * 100}%` }}
        />
      ) : null}
    </div>
  );
}
