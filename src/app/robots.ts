import type { MetadataRoute } from 'next'
import { siteUrl } from '@/components/shop/lib'

// Private and per-visitor pages stay out of search; everything else is crawlable.
export default function robots(): MetadataRoute.Robots {
  const privatePaths = ['/sepet', '/odeme', '/hesap', '/giris', '/kayit', '/sifremi-unuttum', '/ara', '/admin']
  return {
    rules: { userAgent: '*', allow: '/', disallow: [...privatePaths, ...privatePaths.map((p) => `/en${p}`)] },
    sitemap: new URL('/sitemap.xml', siteUrl).toString(),
  }
}
