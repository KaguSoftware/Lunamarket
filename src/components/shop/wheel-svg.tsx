import type { CSSProperties } from 'react'
import { cn } from '@/components/ui'

// Disc geometry in a 200×200 box. Text runs along the radius, between INNER and OUTER.
const C = 100
const R = 94
const INNER = 27
const OUTER = 89
const MIN_SIZE = 7 // about 11px on a phone; longer labels are cut with an ellipsis instead of shrinking

const navy = { fill: 'var(--color-brand)', ink: 'var(--color-white)' }
const red = { fill: 'var(--color-action)', ink: 'var(--color-white)' }
const cream = { fill: 'var(--color-bg)', ink: 'var(--color-ink)' }
const cycle = [navy, cream, red, cream]

// The last slice touches the first one, so it must not repeat its colour (or its other neighbour's).
function colour(i: number, n: number) {
  const c = cycle[i % 4]
  if (i !== n - 1 || (c !== cycle[0] && c !== cycle[(n - 2) % 4])) return c
  return [red, cream, navy].find((x) => x !== cycle[0] && x !== cycle[(n - 2) % 4])!
}

// Rounded: Node and the browser differ in the last digits of sin/cos, which breaks hydration.
const round = (v: number) => Math.round(v * 1000) / 1000
const point = (deg: number, r: number) => [round(C + r * Math.sin((deg * Math.PI) / 180)), round(C - r * Math.cos((deg * Math.PI) / 180))]

/** Greedy wrap at `width` characters; a word longer than that is cut. */
function wrap(label: string, width: number) {
  const lines: string[] = []
  for (const word of label.split(/\s+/).filter(Boolean)) {
    for (let w = word; w; w = w.slice(width)) {
      const last = lines.at(-1)
      if (w === word && last !== undefined && `${last} ${w}`.length <= width) lines[lines.length - 1] = `${last} ${w}`
      else lines.push(w.slice(0, width))
    }
  }
  return lines
}

/** The line breaks (at most 3) that allow the biggest type in a slice of an n-slice wheel. */
function fit(label: string, n: number) {
  const height = 2 * 48 * Math.sin(Math.PI / n) * 0.92
  let best = { lines: [label], size: 0 }
  // Never cut a word to get bigger type: only words too long for any line (over 18 letters) are broken.
  const word = Math.min(18, Math.max(...label.split(/\s+/).map((w) => w.length)))
  for (let width = word; width <= 40; width++) {
    const lines = wrap(label, width)
    if (lines.length > 3 || !lines.length) continue
    const longest = Math.max(...lines.map((l) => l.length))
    const size = Math.min(11, (OUTER - INNER) / (longest * 0.6), height / (lines.length * 1.12))
    if (size > best.size) best = { lines, size }
  }
  if (best.size >= MIN_SIZE) return { lines: best.lines, size: round(best.size), cut: false }
  // Too long to read: cut it at the smallest size. Narrow slices (9 or 10) have room for two lines.
  const all = wrap(label, Math.floor((OUTER - INNER) / (MIN_SIZE * 0.6)))
  const lines = all.slice(0, n > 8 ? 2 : 3)
  const cut = all.length > lines.length
  if (cut) lines.push(`${lines.pop()!.slice(0, 13).trimEnd()}…`)
  return { lines, size: MIN_SIZE, cut }
}

/** Whether the wheel has to shorten this label (the list and the result always show it whole). */
export const labelCut = (label: string, slices: number) => !!label.trim() && fit(label.trim(), slices).cut

/**
 * The wheel: equal slices, slice 0 starting at 12 o'clock and going clockwise, with a fixed pointer at the top.
 * `angle` turns the disc clockwise in degrees. Decorative: callers list the prizes in text for screen readers.
 */
export function WheelSvg({ labels, angle = 0, style, className }: { labels: string[]; angle?: number; style?: CSSProperties; className?: string }) {
  const n = labels.length
  const step = 360 / n
  return (
    <div aria-hidden dir="ltr" className={cn('relative aspect-square w-full select-none', className)}>
      <div data-wheel-disc className="size-full" style={{ transform: `rotate(${angle}deg)`, ...style }}>
        <svg viewBox="0 0 200 200" className="size-full">
          <circle cx={C} cy={C} r={99} fill="var(--color-brand)" />
          {labels.map((label, i) => {
            const c = colour(i, n)
            const { lines, size } = fit(label, n)
            return (
              <g key={i} data-slice={i}>
                <path d={`M${C} ${C}L${point(i * step, R).join(' ')}A${R} ${R} 0 0 1 ${point((i + 1) * step, R).join(' ')}Z`} fill={c.fill} stroke="var(--color-surface)" strokeWidth={0.75} />
                <g transform={`rotate(${(i + 0.5) * step - 90} ${C} ${C})`}>
                  <text fill={c.ink} fontSize={size} fontWeight={700} textAnchor="middle" style={{ unicodeBidi: 'plaintext' }}>
                    {lines.map((line, j) => (
                      <tspan key={j} x={C + (INNER + OUTER) / 2} y={C + (j - (lines.length - 1) / 2) * size * 1.12 + size * 0.35}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              </g>
            )
          })}
          {labels.map((_, i) => {
            const [x, y] = point(i * step, 96.5)
            return <circle key={i} cx={x} cy={y} r={1.6} fill="var(--color-gold)" />
          })}
        </svg>
      </div>
      <svg viewBox="0 0 200 200" className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <circle cx={C} cy={C} r={17} fill="var(--color-surface)" stroke="var(--color-brand)" strokeWidth={4} />
        <circle cx={C} cy={C} r={5} fill="var(--color-gold)" />
        <path d="M89 -1h22L100 20Z" fill="var(--color-action)" stroke="var(--color-surface)" strokeWidth={2.5} strokeLinejoin="round" />
      </svg>
    </div>
  )
}

/** Disc angle that brings slice `index` under the pointer after `turns` full turns. `off` is -0.5..0.5 of a slice. */
export const landingAngle = (index: number, count: number, turns = 6, off = 0) => turns * 360 + 360 - (index + 0.5 + off) * (360 / count)
