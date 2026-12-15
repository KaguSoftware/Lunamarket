import type { ReactNode, SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered width and height in px (or any CSS length). Default 24. */
  size?: number | string;
  /** Give the icon a name only when it stands alone with meaning; otherwise it stays hidden from screen readers. */
  title?: string;
};

/** baseClass: e.g. rtl:-scale-x-100 for icons that point along the reading direction.
 * 24×24 grid, 2 stroke (pass strokeWidth={1.75} above 28px), round caps and joins. Optical nudges live in each path, not in CSS. */
export function createIcon(name: string, paths: ReactNode, baseClass?: string) {
  function Icon({ size = 24, title, strokeWidth = 2, className, ...props }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
        className={baseClass && className ? `${baseClass} ${className}` : baseClass ?? className}
        {...props}
      >
        {title ? <title>{title}</title> : null}
        {paths}
      </svg>
    );
  }
  Icon.displayName = `${name}Icon`;
  return Icon;
}
