import type { MetadataRoute } from 'next'
import { getPathname } from '@/i18n/navigation'
import { locales } from '@/i18n/config'
import { getBrands, getCategories } from '@/lib/data/catalog'
import { getProducts } from '@/lib/data/products'
import { siteUrl } from '@/components/shop/lib'
import { LEGAL_SLUGS } from '@/components/shop/site-footer'

// Storefront only (NEXT_PUBLIC_SITE_URL); the admin host is never listed. Turkish URL first, English as an alternate.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, brands, products] = await Promise.all([getCategories(), getBrands(), getProducts()])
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
    ...['/sss', '/iletisim', ...LEGAL_SLUGS.map((s) => `/yasal/${s}`)].map((href) => entry(href)),
  ]
}
