import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { ToastProvider } from '@/components/ui'
import { getBrands, getCategories } from '@/lib/data/catalog'
import { getSettings } from '@/lib/data/settings'
import { siteUrl } from '@/components/shop/lib'
import { BbStrip, SiteHeader, Wordmark } from '@/components/shop/site-header'
import { BbFloat } from '@/components/shop/bb-float'
import { SiteFooter } from '@/components/shop/site-footer'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('shop.meta')
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('title'), template: '%s · Lunamarket' },
    description: t('description'),
    openGraph: { siteName: 'Lunamarket', type: 'website' },
  }
}

// Edge to edge under the notch (fixed bars pad themselves with env(safe-area-inset-*)); the keyboard resizes the layout on Android.
// Zoom stays enabled: inputs are 16px, so iOS has no reason to zoom on focus.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#f7f3ea',
  colorScheme: 'light',
}

// Catalog and settings come from Supabase (request-time cookies) once keys exist, so they stream in Suspense.
async function Header() {
  const [categories, settings] = await Promise.all([getCategories(), getSettings()])
  return (
    <>
      <BbStrip settings={settings} />
      <SiteHeader categories={categories} float={settings.bb_enabled ? <BbFloat /> : null} />
    </>
  )
}

async function Footer() {
  const [categories, brands, settings] = await Promise.all([getCategories(), getBrands(), getSettings()])
  return <SiteFooter categories={categories} brands={brands} settings={settings} />
}

function HeaderFallback() {
  return (
    <div className="border-b border-line">
      <div className="mx-auto flex h-14 max-w-7xl items-center px-4 sm:h-18 sm:px-6 lg:px-8">
        <Wordmark className="ms-10 lg:ms-0" />
      </div>
      <div className="h-14 md:hidden" />
    </div>
  )
}

export default async function ShopLayout({ children }: LayoutProps<'/[locale]'>) {
  const t = await getTranslations('shop.toast')
  return (
    // touch-manipulation: no double-tap-zoom wait on controls. On the product page (phones) the fixed buy bar needs room
    // below the footer, and toasts lift above the bar while it is showing.
    <div className="flex min-h-svh flex-col [&_:is(a,button,summary,label,[role=button])]:touch-manipulation has-[[data-buybar]]:max-lg:pb-[calc(5rem+env(safe-area-inset-bottom))] has-[[data-buybar]:not([inert])]:max-lg:[--toast-offset:calc(5.5rem+env(safe-area-inset-bottom))]">
      <ToastProvider labels={{ region: t('region'), dismiss: t('dismiss') }}>
        <Suspense fallback={<HeaderFallback />}>
          <Header />
        </Suspense>
        <main id="icerik" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Suspense>
          <Footer />
        </Suspense>
      </ToastProvider>
    </div>
  )
}
