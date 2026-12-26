import { hasSupabase } from '@/lib/supabase/env'
import type { Localized, SiteSettings, WheelSlice } from '@/lib/types'

// The one place that decides whether the wheel runs at all. Demo only: on a live site prizes can't be redeemed until
// coupon codes exist (docs/PROGRESS.md, "Prize wheel"), so with Supabase connected it is neither shown nor spun.
export const wheelLocked = hasSupabase
export const wheelAvailable = (s: Pick<SiteSettings, 'wheel_enabled' | 'wheel_slices'>) =>
  !wheelLocked && s.wheel_enabled && s.wheel_slices.length >= 3

const weights: Record<WheelSlice['chance'], number> = { low: 1, normal: 3, high: 6 }

/** Weighted draw. `randomInt(n)` returns 0..n-1; the server passes node:crypto's. */
export function pickSlice(slices: WheelSlice[], randomInt: (max: number) => number): number {
  let r = randomInt(slices.reduce((sum, s) => sum + weights[s.chance], 0))
  return slices.findIndex((s) => (r -= weights[s.chance]) < 0)
}

export type Prize = { index: number; label: Localized }
