import { Suspense } from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import { buttonClass } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { getCategories } from '@/lib/data/catalog'
import { CategoryChips } from '@/components/shop/category-chips'
import { EmptyShelf } from '@/components/shop/empty-shelf'
import { SearchForm } from '@/components/shop/site-header'

async function Categories() {
  const [categories, locale] = await Promise.all([getCategories(), getLocale()])
  return <CategoryChips categories={categories} locale={locale} className="justify-center" />
}

export default async function ShopNotFound() {
  const t = await getTranslations('shop.notFound')
  return (
    <div className="mx-auto grid max-w-2xl justify-items-center gap-6 px-4 pt-10 pb-4 text-center sm:pt-16">
      <EmptyShelf className="max-w-xs" />
      <div className="grid gap-3">
        <p className="price text-sm font-bold text-muted">404</p>
        <h1 className="text-4xl sm:text-5xl">{t('title')}</h1>
        <p className="mx-auto max-w-lg text-lg text-muted">{t('text')}</p>
      </div>
      <SearchForm className="w-full max-w-md" />
      <Link href="/" className={buttonClass({ variant: 'secondary' })}>{t('home')}</Link>
      <section aria-labelledby="nf-cats" className="mt-4 grid gap-3">
        <h2 id="nf-cats" className="font-sans text-base font-bold text-muted">{t('categories')}</h2>
        <Suspense>
          <Categories />
        </Suspense>
      </section>
    </div>
  )
}
