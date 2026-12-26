'use server'

import { z } from 'zod'
import { getSettings } from '@/lib/data/settings'
import { getProductsByIds } from '@/app/[locale]/(shop)/odeme/data'
import { locales } from '@/i18n/config'
import { loc } from './lib'

export type CartLine = {
  id: string; slug: string; name: string; price: number; stock: number; image: string | null
  options: { value: string; label: string }[] // value = what the cart stores (Turkish label)
}

const input = z.object({ ids: z.array(z.uuid()).max(100), locale: z.enum(locales) })

/** Display data for the cart. Only public fields leave the server; prices are re-checked at checkout. */
export async function getCartLines(ids: string[], locale: string): Promise<{ lines: CartLine[]; freeOver: number }> {
  const parsed = input.parse({ ids, locale })
  const [products, settings] = await Promise.all([getProductsByIds(parsed.ids), getSettings()])
  return {
    freeOver: settings.free_shipping_over_kurus,
    lines: products.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: loc(p.name, parsed.locale),
      price: p.price_kurus,
      stock: p.stock,
      image: p.images[0]?.url ?? null,
      options: (p.options ?? []).map((o) => ({ value: o.tr, label: loc(o, parsed.locale) })),
    })),
  }
}
