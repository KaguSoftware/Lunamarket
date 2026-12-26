import { z } from 'zod'

// Shared by the settings and wheel actions ('use server' files may export only async functions).
const optional = (max: number) => z.string().trim().max(max).optional().transform((v) => v || undefined)
export const localized = (max: number) => z.object({ tr: z.string().trim().max(max), en: optional(max), fr: optional(max), fa: optional(max) })

export const wheelSchema = z.object({
  wheel_enabled: z.boolean(),
  wheel_slices: z.array(z.object({ label: localized(40).refine((l) => l.tr.length > 0), chance: z.enum(['low', 'normal', 'high']) })).min(3).max(10),
})
