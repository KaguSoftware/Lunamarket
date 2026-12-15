import type { Metadata } from 'next'
import type { Localized, ProductWithRelations } from '@/lib/types'
import { getPathname } from '@/i18n/navigation'
import { locales } from '@/i18n/config'

export const loc = (value: Localized | null | undefined, locale: string) =>
  (value?.[locale as keyof Localized] || value?.tr) ?? ''

/** The safe, serialisable fields a product card needs on the client. */
export type CardProduct = {
  id: string
  slug: string
  name: string
  brand: string | null
  price: number
  compareAt: number | null
  stock: number
  images: { url: string; alt: string }[]
}

export const toCard = (p: ProductWithRelations, locale: string): CardProduct => {
  const name = loc(p.name, locale)
  return {
    id: p.id,
    slug: p.slug,
    name,
    brand: p.brand?.name ?? null,
    price: p.price_kurus,
    compareAt: p.compare_at_kurus,
    stock: p.stock,
    images: p.images.map((i) => ({ url: i.url, alt: i.alt || name })),
  }
}

/** Whole-percent saving, or 0 when there is no real compare-at price. */
export const discountPercent = (price: number, compareAt: number | null) =>
  compareAt && compareAt > price ? Math.round(((compareAt - price) / compareAt) * 100) : 0

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

/** Canonical + hreflang alternates for a shop path such as "/kategori/bal". */
export function alternates(href: string, locale: string): Metadata['alternates'] {
  const languages = Object.fromEntries(locales.map((l) => [l, getPathname({ href, locale: l })]))
  return { canonical: getPathname({ href, locale }), languages: { ...languages, 'x-default': languages.tr } }
}
