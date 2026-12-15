import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { Suspense } from 'react'
import { fontClassName } from '@/styles/fonts'
import '../globals.css'

export const metadata: Metadata = { robots: { index: false, follow: false } }

// The admin locale comes from the admin_locale cookie (see src/i18n/request.ts). Reading a cookie is
// request-time data, so with Cache Components it must sit inside a Suspense boundary.
export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <html lang="tr" className={fontClassName}>
      <body>
        <Suspense>
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </Suspense>
      </body>
    </html>
  )
}
