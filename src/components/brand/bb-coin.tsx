import Image from 'next/image'
import type { CSSProperties } from 'react'
import { cn } from '@/components/ui/cn'

type Props = {
  /** Diameter in px. */
  size?: number
  /** Accessible name. Leave empty when the coin is decorative next to text that already says "BB Token". */
  label?: string
  /** Seconds per full turn. */
  speed?: number
  spin?: boolean
  className?: string
}

const EDGE = [1, 2, 3, 4, 5] // stacked discs give the coin a visible gold rim when it turns edge-on

/** The Blue Bridge BB token as a 3D coin spinning on its vertical axis. Static under prefers-reduced-motion. */
export function BBCoin({ size = 48, label, speed = 4.5, spin = true, className }: Props) {
  const depth = Math.max(2, Math.round(size / 24)) // rim thickness scales with the coin
  const face = 'absolute inset-0 overflow-hidden rounded-full [backface-visibility:hidden]'
  // The source image is a square with black corners and the coin filling ~87.5% of it: scale up and clip to the rim.
  const img = <Image src="/brand/bb-token.webp" alt="" fill sizes={`${size * 2}px`} draggable={false} className="scale-[1.143] object-cover" />
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('inline-block shrink-0 [perspective:600px]', className)}
      style={{ width: size, height: size }}
    >
      <span
        className={cn('relative block size-full [transform-style:preserve-3d]', spin && 'animate-coin-spin motion-reduce:animate-none')}
        style={{ animationDuration: `${speed}s` } as CSSProperties}
      >
        {EDGE.map((i) => (
          <span
            key={i}
            className="absolute inset-0 rounded-full bg-[#a77b1c]"
            style={{ transform: `translateZ(${((i / (EDGE.length + 1)) - 0.5) * depth}px)` }}
          />
        ))}
        <span className={face} style={{ transform: `translateZ(${depth / 2}px)` }}>{img}</span>
        <span className={face} style={{ transform: `rotateY(180deg) translateZ(${depth / 2}px)` }}>{img}</span>
      </span>
    </span>
  )
}
