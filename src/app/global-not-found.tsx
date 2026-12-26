import type { Metadata, Viewport } from 'next'
import { GlobalFallback } from '@/components/shop/global-fallback'
import { fontClassName } from '@/styles/fonts'
import tr from '../../messages/tr/shop.json'
import en from '../../messages/en/shop.json'
import fa from '../../messages/fa/shop.json'
import fr from '../../messages/fr/shop.json'
import './globals.css'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#f7f3ea', colorScheme: 'light' }

// The tab title is in GlobalFallback, which knows the language.
export const metadata: Metadata = { robots: { index: false } }

// Unmatched URLs on both hosts land here, outside any locale (see GlobalFallback for the language).
export default function GlobalNotFound() {
  return (
    <html lang="tr" className={fontClassName}>
      <body>
        <GlobalFallback tone="missing" code="404" texts={{ tr: tr.notFound, en: en.notFound, fr: fr.notFound, fa: fa.notFound }} />
      </body>
    </html>
  )
}
