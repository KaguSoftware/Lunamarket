import type { Metadata } from 'next'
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

// Catalog and settings come from Supabase (request-time cookies) once keys exist, so they stream in Suspense.
async function Header() {
  const [categories, settings] = await Promise.all([getCategories(), getSettings()])
  return (
    <>
      <BbStrip settings={settings} />
      <SiteHeader categories={categories} />
      {settings.bb_enabled ? <BbFloat /> : null}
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
      <div className="mx-auto flex h-18 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <Wordmark className="ms-10 lg:ms-0" />
      </div>
    </div>
  )
}

export default async function ShopLayout({ children }: LayoutProps<'/[locale]'>) {
  const t = await getTranslations('shop.toast')
  return (
    <ToastProvider labels={{ region: t('region'), dismiss: t('dismiss') }}>
      <div className="flex min-h-svh flex-col">
        <Suspense fallback={<HeaderFallback />}>
          <Header />
        </Suspense>
        <main id="icerik" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Suspense>
          <Footer />
        </Suspense>
      </div>
    </ToastProvider>
  )
}
