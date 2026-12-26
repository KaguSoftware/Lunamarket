"use client";

import { Children, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { IconButton } from "./button";
import { cn } from "./cn";
import { isRtl } from "./popover";

export type CarouselProps = {
  /** Each child is one slide. */
  children: ReactNode;
  /** Names the carousel, e.g. the product name + "fotoğrafları". */
  label: string;
  labels: { prev: string; next: string; /** e.g. (i, n) => `${i} / ${n}` */ slide: (index: number, total: number) => string };
  /**
   * "overlay": photo gallery, arrows and white dots over the image (arrows only with a mouse).
   * "below": a row of cards, arrows and dots under the track.
   * "row": a dense row of cards; no dots, mouse arrows just above its end (in line with a section heading).
   */
  variant?: "overlay" | "below" | "row";
  /** Slide width, e.g. "basis-full" (default) or "basis-[78%] sm:basis-1/3". */
  slideClassName?: string;
  /** Track extras, e.g. "gap-4". */
  trackClassName?: string;
  className?: string;
};

/**
 * Native scroll-snap track: swipe and trackpad scrolling come from the browser.
 * Buttons, dots and ←/→ (direction-aware) scroll one slide; smooth unless reduced motion is on.
 */
export function Carousel({ children, label, labels, variant = "overlay", slideClassName = "basis-full", trackClassName, className }: CarouselProps) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean[]>(() => slides.map((_, i) => i === 0));
  const first = Math.max(visible.indexOf(true), 0);
  const lastVisible = visible.lastIndexOf(true);
  const atStart = first === 0;
  const atEnd = lastVisible === -1 ? n <= 1 : lastVisible === n - 1;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =>
        setVisible((prev) => {
          const next = [...prev];
          for (const e of entries) next[Number((e.target as HTMLElement).dataset.index)] = e.intersectionRatio > 0.6;
          return next;
        }),
      { root: el, threshold: [0, 0.6, 1] },
    );
    for (const child of el.children) io.observe(child);
    return () => io.disconnect();
  }, [n]);

  const go = (i: number) => {
    const el = track.current;
    const target = el?.children[Math.min(Math.max(i, 0), n - 1)] as HTMLElement | undefined;
    if (!el || !target) return;
    const t = target.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const delta = isRtl(el) ? t.right - r.right : t.left - r.left;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: delta, behavior: reduce ? "auto" : "smooth" });
  };
  const step = Math.max(visible.filter(Boolean).length, 1);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const forward = isRtl(e.currentTarget) ? "ArrowLeft" : "ArrowRight";
    if (e.key === forward) go(first + step);
    else if (e.key === (forward === "ArrowRight" ? "ArrowLeft" : "ArrowRight")) go(first - step);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(n - 1);
    else return;
    e.preventDefault();
  };

  const overlay = variant === "overlay";
  // Rows: fade whichever edge still has cards beyond it, so it reads as scrollable. Mask (not an overlay) so any background works.
  const [rtl, setRtl] = useState(false);
  useEffect(() => setRtl(!!track.current && isRtl(track.current)), []);
  const edge = (more: boolean) => (more ? "transparent" : "#000");
  const row = variant === "row";
  const fade = overlay || row || n < 2 ? undefined : `linear-gradient(to ${rtl ? "left" : "right"}, ${edge(!atStart)}, #000 4rem, #000 calc(100% - 4rem), ${edge(!atEnd)})`;
  const arrow = (dir: "prev" | "next") => {
    const btn = (
    <IconButton
      aria-label={labels[dir]}
      aria-controls={`${id}-track`}
      round
      variant="secondary"
      size="sm"
      disabled={dir === "prev" ? atStart : atEnd}
      onClick={() => go(dir === "prev" ? first - step : first + step)}
      className={cn(overlay && "border-transparent! bg-surface/90 shadow-pop disabled:opacity-0")}
    >
      {dir === "prev" ? <ChevronLeftIcon /> : <ChevronRightIcon />}
    </IconButton>
    );
    // The button's base class is position:relative, so the overlay position lives on a wrapper.
    return overlay ? (
      <div className={cn("absolute top-1/2 -translate-y-1/2 pointer-coarse:hidden", dir === "prev" ? "start-3" : "end-3")}>{btn}</div>
    ) : (
      btn
    );
  };

  const dots =
    n > 1 ? (
      <div className={cn("flex justify-center", overlay && "pointer-events-none absolute inset-x-0 bottom-2")}>
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={labels.slide(i + 1, n)}
            aria-current={i === first || undefined}
            aria-controls={`${id}-track`}
            onClick={() => go(i)}
            className="group pointer-events-auto grid size-6 place-items-center rounded-full"
          >
            <span
              className={cn(
                "h-2 rounded-full transition-[width,background-color] duration-(--duration-base)",
                i === first ? "w-5" : "w-2",
                overlay
                  ? i === first ? "bg-white shadow-sm" : "bg-white/60 shadow-sm"
                  : i === first ? "bg-brand" : "bg-line-strong/60 group-hover:bg-line-strong",
              )}
            />
          </button>
        ))}
      </div>
    ) : null;

  return (
    <section aria-roledescription="carousel" aria-label={label} className={cn("relative", className)}>
      <div
        ref={track}
        id={`${id}-track`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        style={fade ? { maskImage: fade, WebkitMaskImage: fade } : undefined}
        className={cn(
          "scrollbar-none flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:-outline-offset-3",
          trackClassName,
        )}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            data-index={i}
            role="group"
            aria-roledescription="slide"
            aria-label={labels.slide(i + 1, n)}
            className={cn("min-w-0 shrink-0 snap-start", slideClassName)}
          >
            {slide}
          </div>
        ))}
      </div>
      {row ? (
        atStart && atEnd ? null : (
          <div className="absolute end-0 bottom-full mb-1 flex gap-2 pointer-coarse:hidden">
            {arrow("prev")}
            {arrow("next")}
          </div>
        )
      ) : overlay ? (
        <>
          {n > 1 ? arrow("prev") : null}
          {n > 1 ? arrow("next") : null}
          {dots}
        </>
      ) : n > 1 ? (
        <div className="mt-3 flex items-center justify-between gap-3 pointer-coarse:justify-center">
          {dots}
          {/* Touch screens swipe; arrows there are just two more things to mis-tap. */}
          <div className="flex gap-2 pointer-coarse:hidden">
            {arrow("prev")}
            {arrow("next")}
          </div>
        </div>
      ) : null}
    </section>
  );
}
