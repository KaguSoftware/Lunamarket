import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { ToastProvider } from '@/components/ui'
import { getBrands, getCategories } from '@/lib/data/catalog'
import { getSettings } from '@/lib/data/settings'
import { siteUrl } from '@/components/shop/lib'
import { BbStrip, SiteHeader } from '@/components/shop/site-header'
import { hasSupabase } from '@/lib/supabase/env'
import { BbCoinChip, BbCoinLink } from '@/components/shop/bb-float'
import { BbPopup } from '@/components/shop/bb-popup'
import { SiteFooter } from '@/components/shop/site-footer'
import { Wheel } from '@/components/shop/wheel-mount'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('shop.meta')
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('title'), template: '%s · Luna' },
    description: t('description'),
    openGraph: { siteName: 'Luna', type: 'website' },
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

// No Suspense around the header: its data is cached, and a fallback that guessed its height made the page jump.
// Whatever in it reads the pathname has its own boundary.
async function Header() {
  const [categories, settings] = await Promise.all([getCategories(), getSettings()])
  return (
    <>
      <BbStrip settings={settings} />
      <SiteHeader categories={categories} coin={settings.bb_enabled ? <Suspense fallback={<BbCoinChip />}><BbCoinLink /></Suspense> : null} />
      {settings.bb_enabled ? (
        <Suspense>
          <BbPopup percent={settings.bb_discount_percent} seconds={settings.bb_popup_seconds} />
        </Suspense>
      ) : null}
    </>
  )
}

async function Footer() {
  const [categories, brands, settings] = await Promise.all([getCategories(), getBrands(), getSettings()])
  return <SiteFooter categories={categories} brands={brands} settings={settings} />
}

export default async function ShopLayout({ children }: LayoutProps<'/[locale]'>) {
  const t = await getTranslations('shop.toast')
  const td = await getTranslations('shop.demo')
  return (
    // touch-manipulation: no double-tap-zoom wait on controls. On the product page (phones) the fixed buy bar needs room
    // below the footer, and toasts lift above the bar while it is showing.
    <div className="flex min-h-svh flex-col [&_:is(a,button,summary,label,[role=button])]:touch-manipulation has-[[data-buybar]]:max-lg:pb-[calc(5rem+env(safe-area-inset-bottom))] has-[[data-buybar]:not([inert])]:max-lg:[--toast-offset:calc(5.5rem+env(safe-area-inset-bottom))]">
      <ToastProvider labels={{ region: t('region'), dismiss: t('dismiss') }}>
        {/* Outside Suspense and in normal flow: it never shifts the header in, and scrolls away with the page. */}
        {hasSupabase ? null : <p className="bg-sunken px-4 py-1 text-center text-xs leading-snug text-muted">{td('note')}</p>}
        <Header />
        <main id="icerik" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Suspense>
          <Footer />
        </Suspense>
        <Suspense>
          <Wheel />
        </Suspense>
      </ToastProvider>
    </div>
  )
}
