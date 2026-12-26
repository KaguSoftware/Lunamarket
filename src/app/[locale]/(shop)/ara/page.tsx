import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { SearchIcon } from '@/components/icons'
import { EmptyState } from '@/components/ui'
import { getCategories } from '@/lib/data/catalog'
import { getProducts } from '@/lib/data/products'
import { CategoryChips } from '@/components/shop/category-chips'
import { alternates, toCard } from '@/components/shop/lib'
import { ListingSkeleton } from '@/components/shop/listing'
import { ProductGrid } from '@/components/shop/product-grid'
import { SearchForm } from '@/components/shop/site-header'

type Props = PageProps<'/[locale]/ara'>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'shop.search' })
  // Result pages are endless permutations; keep them out of the index.
  return { title: t('title'), description: t('description'), alternates: alternates('/ara', locale), robots: { index: false, follow: true } }
}

export default function SearchPage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <Search params={params} searchParams={searchParams} />
    </Suspense>
  )
}

async function Search({ params, searchParams }: Pick<Props, 'params' | 'searchParams'>) {
  const [{ locale }, sp] = await Promise.all([params, searchParams])
  const q = (typeof sp.q === 'string' ? sp.q : '').trim().slice(0, 100)
  const t = await getTranslations({ locale, namespace: 'shop.search' })
  const [products, categories] = await Promise.all([q ? getProducts({ q }) : Promise.resolve([]), getCategories()])
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
      <h1 className="text-3xl [overflow-wrap:anywhere] sm:text-5xl">{q ? t('resultsFor', { q }) : t('title')}</h1>
      {/* Phones already have the search field pinned in the header right above. */}
      <SearchForm defaultValue={q} autoFocus={!q} className="mt-5 max-w-2xl max-md:hidden" />
      <div className="mt-6 md:mt-8">
        {!q ? (
          <div className="grid gap-4">
            <p className="text-lg text-muted">{t('prompt')}</p>
            <CategoryChips categories={categories} locale={locale} />
          </div>
        ) : products.length ? (
          <ProductGrid products={products.map((p) => toCard(p, locale))} />
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-2 [overflow-wrap:anywhere]">
            <EmptyState icon={<SearchIcon />} title={t('emptyTitle', { q })} description={t('emptyText')} />
            <CategoryChips categories={categories} locale={locale} className="justify-center" />
          </div>
        )}
      </div>
    </div>
  )
}
