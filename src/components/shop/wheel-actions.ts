'use server'

import { randomInt } from 'node:crypto'
import { cookies } from 'next/headers'
import { z } from 'zod'
import { getSettings } from '@/lib/data/settings'
import { pickSlice, wheelAvailable, type Prize } from '@/lib/wheel'

const COOKIE = 'lm_wheel_prize'
const text = z.string().max(40)
const prizeSchema = z.object({
  index: z.int().min(0),
  label: z.object({ tr: text, en: text.optional(), fr: text.optional(), fa: text.optional() }),
})

function readPrize(raw: string | undefined): Prize | null {
  try {
    return prizeSchema.parse(JSON.parse(raw ?? ''))
  } catch {
    return null
  }
}

/** One spin per visitor. The server picks; index is -1 when the won prize is no longer on the wheel. */
export async function spinWheel(): Promise<({ ok: true } & Prize) | { ok: false }> {
  const settings = await getSettings()
  if (!wheelAvailable(settings)) return { ok: false }
  const slices = settings.wheel_slices
  const jar = await cookies()
  const won = readPrize(jar.get(COOKIE)?.value)
  if (won) {
    // The owner may have edited the slices since: find the prize again by its Turkish text.
    const index = slices[won.index]?.label.tr === won.label.tr ? won.index : slices.findIndex((s) => s.label.tr === won.label.tr)
    return { ok: true, index, label: won.label }
  }
  const index = pickSlice(slices, randomInt)
  const prize = { index, label: slices[index].label }
  jar.set(COOKIE, JSON.stringify(prize), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  })
  return { ok: true, ...prize }
}
