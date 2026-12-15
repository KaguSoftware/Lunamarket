import type { ReactNode } from "react";
import { cn } from "./cn";

export type BadgeTone = "neutral" | "brand" | "action" | "success" | "warning" | "danger" | "gold";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-sunken text-ink",
  brand: "bg-brand-soft text-brand",
  action: "bg-action text-white", // discounts ("−15%")
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  gold: "bg-gold-soft text-gold-ink", // BB token teaser only
};

/** Short status or tag. Icons go before the text and scale with it. */
export function Badge({ tone = "neutral", className, children }: { tone?: BadgeTone; className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap [&>svg]:size-[1.15em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Placeholder with the final element's size (pass size classes). Hidden from screen readers; mark the loading region aria-busy. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-shimmer rounded-md bg-sunken", className)} />;
}

/** For empty lists and first runs: what's missing and the one thing to do next. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto grid max-w-md justify-items-center gap-3 px-4 py-12 text-center", className)}>
      {icon ? <div className="mb-1 grid size-16 place-items-center rounded-full bg-brand-soft text-brand [&>svg]:size-8">{icon}</div> : null}
      <h2 className="text-2xl">{title}</h2>
      {description ? <p className="text-muted">{description}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
