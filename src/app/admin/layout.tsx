import type { Metadata, Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { AdminRoot } from '@/components/admin/admin-root'
import { HtmlLang } from '@/components/admin/html-lang'
import { TranslateGuard } from '@/components/translate-guard'
import { fontClassName } from '@/styles/fonts'
import '../globals.css'

export const metadata: Metadata = { title: 'Luna Yönetim', robots: { index: false, follow: false } }

// Phones: paint under the notch (safe-area padding is in the shell), let the keyboard shrink the layout so
// bottom bars stay above it, and tint the browser bar like the admin's top bar. Zoom stays allowed.
export const viewport: Viewport = {
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#fffdf8',
  colorScheme: 'light',
}

// Defense in depth: the proxy keeps /admin off the shop host, but paths with dots skip it, so check the host here too.
async function AdminHostGate({ children }: { children: React.ReactNode }) {
  const host = ((await headers()).get('host') ?? '').toLowerCase()
  const adminHost = process.env.ADMIN_HOST?.toLowerCase()
  if (!host.startsWith('admin.') && host !== adminHost) notFound()
  return children
}

// The admin locale comes from the admin_locale cookie (see src/i18n/request.ts). Reading a cookie is
// request-time data, so with Cache Components it must sit inside a Suspense boundary.
// data-surface="admin" sets the admin base font size (globals.css).
export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    // translate="no": a browser translator rewrites the text under React and the editor crashes on the next keystroke.
    // The admin has its own Turkish/English switch in Ayarlar.
    <html lang="tr" data-surface="admin" translate="no" className={fontClassName}>
      <head>
        <TranslateGuard />
      </head>
      <body>
        <Suspense>
          <NextIntlClientProvider>
            <HtmlLang />
            <AdminHostGate>
              <AdminRoot>{children}</AdminRoot>
            </AdminHostGate>
          </NextIntlClientProvider>
        </Suspense>
      </body>
    </html>
  )
}
