import Link from 'next/link'
import type { Metadata, Viewport } from 'next'
import { buttonClass } from '@/components/ui'
import { GlobalPage } from '@/components/shop/global-page'
import { fontClassName } from '@/styles/fonts'
import tr from '../../messages/tr/shop.json'
import en from '../../messages/en/shop.json'
import './globals.css'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#f7f3ea', colorScheme: 'light' }

export const metadata: Metadata = { title: `${tr.notFound.title} · Lunamarket`, robots: { index: false } }

// Unmatched URLs on both hosts land here, outside any locale, so it shows Turkish with English below.
export default function GlobalNotFound() {
  return (
    <html lang="tr" className={fontClassName}>
      <body>
        <GlobalPage
          tone="missing"
          code="404"
          tr={{ title: tr.notFound.title, text: tr.notFound.text }}
          en={{ title: en.notFound.title, text: en.notFound.text }}
          actions={
            <>
              <Link href="/" className={buttonClass({ size: 'lg' })}>{tr.notFound.home}</Link>
              <Link href="/en" lang="en" className={buttonClass({ size: 'lg', variant: 'secondary' })}>{en.notFound.home}</Link>
            </>
          }
        />
      </body>
    </html>
  )
}
