import type { Metadata } from 'next'
import { getLocale, getTranslations } from 'next-intl/server'
import { alternates } from '@/components/shop/lib'
import { CartPageView } from '@/components/shop/cart-page'

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations('shop.cart'), getLocale()])
  return { title: t('title'), description: t('description'), alternates: alternates('/sepet', locale), robots: { index: false } }
}

export default async function CartPage() {
  const t = await getTranslations('shop.cart')
  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
      <h1 className="mb-5 text-3xl sm:mb-8 sm:text-5xl">{t('title')}</h1>
      <CartPageView />
    </div>
  )
}
