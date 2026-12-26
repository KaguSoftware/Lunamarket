"use client";

import { useEffect, useId, useRef, useSyncExternalStore, type ReactNode } from "react";
import { CloseIcon } from "@/components/icons";
import { Button, IconButton } from "./button";
import { cn } from "./cn";

// Open modal dialogs, newest last. Everything outside the newest one is inert, so toasts have to render inside it.
let modals: HTMLDialogElement[] = [];
const listeners = new Set<() => void>();
const setModals = (next: HTMLDialogElement[]) => {
  modals = next;
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
export const useTopModal = () => useSyncExternalStore(subscribe, () => modals.at(-1) ?? null, () => null);

/**
 * Drives a native <dialog> from an `open` prop. showModal() gives the focus trap, inert background,
 * top layer and Escape; we route Escape and backdrop clicks to onClose so the parent owns the state.
 * Focus goes to the first [data-autofocus] element if there is one; the browser returns focus on close.
 */
function useModal(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const downOnBackdrop = useRef(false);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!open) {
      if (d.open) d.close();
      return;
    }
    if (!d.open) {
      d.showModal();
      d.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    }
    setModals([...modals, d]);
    return () => setModals(modals.filter((m) => m !== d));
  }, [open]);
  return {
    ref,
    // Closed without going through `open` (a browser can force it): it no longer holds the toasts.
    onClose: (e: { currentTarget: HTMLDialogElement }) => {
      const d = e.currentTarget;
      if (!d.open) setModals(modals.filter((m) => m !== d));
    },
    onCancel: (e: { preventDefault: () => void }) => {
      e.preventDefault();
      onClose();
    },
    onPointerDown: (e: { target: EventTarget; currentTarget: EventTarget }) => {
      downOnBackdrop.current = e.target === e.currentTarget;
    },
    onClick: (e: { target: EventTarget; currentTarget: EventTarget }) => {
      if (downOnBackdrop.current && e.target === e.currentTarget) onClose();
    },
  };
}

// Fade + lift in, reverse on close (allow-discrete keeps the dialog in the top layer while it animates out).
const motion =
  "transition-[opacity,translate,display,overlay] transition-discrete duration-(--duration-base) ease-out not-open:opacity-0 starting:open:opacity-0 " +
  "backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-(--duration-base) not-open:backdrop:opacity-0 starting:open:backdrop:opacity-0";

type Common = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  /** Spoken name for the × button, e.g. "Kapat". */
  closeLabel: string;
  children?: ReactNode;
  /** Buttons row; put the main action last. */
  footer?: ReactNode;
  className?: string;
};

function Header({ id, title, description, closeLabel, onClose }: Pick<Common, "title" | "description" | "closeLabel" | "onClose"> & { id: string }) {
  return (
    <header className="flex items-start gap-3 px-6 pt-5">
      <div className="grid flex-1 gap-1 pt-2">
        <h2 id={`${id}-title`} className="text-2xl">{title}</h2>
        {description ? <p id={`${id}-desc`} className="text-muted">{description}</p> : null}
      </div>
      <IconButton aria-label={closeLabel} onClick={onClose} className="-me-2">
        <CloseIcon />
      </IconButton>
    </header>
  );
}

/** Centred modal. Use only when the task needs the person's full attention. */
export function Dialog({ open, onClose, title, description, closeLabel, children, footer, className }: Common) {
  const id = useId();
  const modal = useModal(open, onClose);
  return (
    <dialog
      {...modal}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-desc` : undefined}
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] w-[min(100%-2rem,34rem)] max-w-none overflow-hidden rounded-xl bg-surface p-0 shadow-sheet",
        "translate-y-0 not-open:translate-y-3 starting:open:translate-y-3",
        motion,
        className,
      )}
    >
      <div className="flex max-h-[inherit] flex-col">
        <Header id={id} title={title} description={description} closeLabel={closeLabel} onClose={onClose} />
        <div className="overflow-y-auto px-6 py-4">{children}</div>
        {footer ? <footer className="flex flex-wrap justify-end gap-3 px-6 pt-2 pb-6">{footer}</footer> : null}
      </div>
    </dialog>
  );
}

export type ConfirmDialogProps = Omit<Common, "footer" | "children"> & {
  onConfirm: () => void;
  confirmLabel: string;
  cancelLabel: string;
  /** "danger" for deletes (red confirm), "primary" otherwise. */
  tone?: "danger" | "primary";
  loading?: boolean;
  children?: ReactNode;
};

/** Ask before acting. Focus starts on Cancel, so a stray Enter never deletes anything. */
export function ConfirmDialog({ onConfirm, confirmLabel, cancelLabel, tone = "danger", loading, ...props }: ConfirmDialogProps) {
  return (
    <Dialog
      {...props}
      footer={
        <>
          <Button variant="secondary" onClick={props.onClose} data-autofocus>
            {cancelLabel}
          </Button>
          <Button variant={tone} onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </>
      }
    />
  );
}

const sides = {
  start: "start-0 end-auto rounded-e-xl not-open:-translate-x-full starting:open:-translate-x-full rtl:not-open:translate-x-full rtl:starting:open:translate-x-full",
  end: "start-auto end-0 rounded-s-xl not-open:translate-x-full starting:open:translate-x-full rtl:not-open:-translate-x-full rtl:starting:open:-translate-x-full",
};

/** Side sheet (cart, filters, mobile menu). Slides in from and back out to the same edge. */
export function Drawer({
  side = "end",
  open,
  onClose,
  title,
  description,
  closeLabel,
  children,
  footer,
  className,
}: Common & { side?: "start" | "end" }) {
  const id = useId();
  const modal = useModal(open, onClose);
  return (
    <dialog
      {...modal}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-desc` : undefined}
      className={cn(
        "fixed inset-y-0 m-0 h-dvh max-h-none w-[min(100%-3rem,28rem)] max-w-none bg-surface p-0 shadow-sheet",
        "translate-x-0 transition-[translate,display,overlay] transition-discrete duration-(--duration-slow) ease-out",
        "backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-(--duration-slow) not-open:backdrop:opacity-0 starting:open:backdrop:opacity-0",
        sides[side],
        className,
      )}
    >
      <div className="flex h-full flex-col pb-[env(safe-area-inset-bottom)]">
        <Header id={id} title={title} description={description} closeLabel={closeLabel} onClose={onClose} />
        <div className="flex-1 overflow-y-auto px-6 py-4 [scrollbar-gutter:stable]">{children}</div>
        {footer ? <footer className="grid gap-3 border-t border-line px-6 py-4">{footer}</footer> : null}
      </div>
    </dialog>
  );
}
