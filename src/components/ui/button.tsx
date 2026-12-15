import type { ComponentProps } from "react";
import { cn } from "./cn";
import { Spinner } from "./spinner";

export type ButtonVariant = "primary" | "confirm" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-action text-white hover:bg-action-hover",
  confirm: "border-transparent bg-confirm text-white hover:bg-confirm-hover", // save / confirm
  secondary: "border-line-strong bg-surface text-ink hover:border-ink",
  ghost: "border-transparent text-ink hover:bg-sunken",
  danger: "border-transparent bg-danger text-white hover:bg-danger-hover",
};
const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-4 text-sm",
  md: "h-12 px-5 text-base",
  lg: "h-14 px-7 text-lg",
};
const squares: Record<ButtonSize, string> = { sm: "size-11", md: "size-12", lg: "size-14" };

/** Button look as a class string, for links that should look like buttons (e.g. <Link className={buttonClass()}>). */
export function buttonClass({
  variant = "primary",
  size = "md",
  square = false,
  round = false,
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; square?: boolean; round?: boolean; className?: string } = {}) {
  return cn(
    "relative inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap border-[1.5px] font-bold no-underline",
    // will-change keeps the button on its own layer so icons scale as one bitmap instead of re-snapping strokes mid-press.
    "transition-[background-color,border-color,color,scale] duration-(--duration-fast) will-change-[scale] active:scale-[0.97]",
    "disabled:pointer-events-none disabled:opacity-55 aria-disabled:opacity-55",
    round ? "rounded-full" : "rounded-md",
    square ? squares[size] : sizes[size],
    variants[variant],
    className,
  );
}

export type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Keeps the button's width, overlays a spinner and blocks clicks. */
  loading?: boolean;
};

export function Button({ variant, size, loading = false, disabled, className, children, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass({ variant, size, className })}
      {...props}
    >
      <span className={cn("inline-flex items-center gap-2", loading && "opacity-0")}>{children}</span>
      {loading ? <Spinner className="absolute inset-0 m-auto" /> : null}
    </button>
  );
}

export type IconButtonProps = Omit<ComponentProps<"button">, "aria-label"> & {
  /** Required: icon-only buttons need a spoken name. */
  "aria-label": string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  round?: boolean;
};

export function IconButton({ variant = "ghost", size = "md", round, className, type = "button", ...props }: IconButtonProps) {
  return <button type={type} className={buttonClass({ variant, size, round, square: true, className })} {...props} />;
}
