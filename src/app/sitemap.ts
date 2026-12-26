import type { MetadataRoute } from 'next'
import { getPathname } from '@/i18n/navigation'
import { locales } from '@/i18n/config'
import { getBrands, getCategories } from '@/lib/data/catalog'
import { getProducts } from '@/lib/data/products'
import { getSettings } from '@/lib/data/settings'
import { siteUrl } from '@/components/shop/lib'
import { LEGAL_SLUGS } from '@/components/shop/site-footer'

// Storefront only (NEXT_PUBLIC_SITE_URL); the admin host is never listed. Turkish URL first, the other languages as alternates.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, brands, products, settings] = await Promise.all([getCategories(), getBrands(), getProducts(), getSettings()])
  const abs = (href: string, locale: string) => new URL(getPathname({ href, locale }), siteUrl).toString()
  const entry = (href: string, lastModified?: string) => ({
    url: abs(href, 'tr'),
    ...(lastModified ? { lastModified } : {}),
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, abs(href, l)])) },
  })
  return [
    entry('/'),
    ...categories.map((c) => entry(`/kategori/${c.slug}`)),
    ...brands.map((b) => entry(`/marka/${b.slug}`)),
    ...products.map((p) => entry(`/urun/${p.slug}`, p.created_at)),
    ...['/sss', '/iletisim', ...(settings.bb_enabled ? ['/bb'] : []), ...LEGAL_SLUGS.map((s) => `/yasal/${s}`)].map((href) => entry(href)),
  ]
}
