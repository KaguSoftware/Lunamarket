import type { Metadata, Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { Suspense } from 'react'
import { AdminRoot } from '@/components/admin/admin-root'
import { fontClassName } from '@/styles/fonts'
import '../globals.css'

export const metadata: Metadata = { title: 'Lunamarket Yönetim', robots: { index: false, follow: false } }

// Phones: paint under the notch (safe-area padding is in the shell), let the keyboard shrink the layout so
// bottom bars stay above it, and tint the browser bar like the admin's top bar. Zoom stays allowed.
export const viewport: Viewport = {
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#fffdf8',
  colorScheme: 'light',
}

// The admin locale comes from the admin_locale cookie (see src/i18n/request.ts). Reading a cookie is
// request-time data, so with Cache Components it must sit inside a Suspense boundary.
// data-surface="admin" sets the admin base font size (globals.css).
export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <html lang="tr" data-surface="admin" className={fontClassName}>
      <body>
        <Suspense>
          <NextIntlClientProvider>
            <AdminRoot>{children}</AdminRoot>
          </NextIntlClientProvider>
        </Suspense>
      </body>
    </html>
  )
}
