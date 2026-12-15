import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { getBrandBySlug, getCategories } from '@/lib/data/catalog'
import { getProducts } from '@/lib/data/products'
import { Breadcrumbs } from '@/components/shop/breadcrumbs'
import { alternates, loc } from '@/components/shop/lib'
import { Listing, ListingSkeleton, parseQuery, withParam, type Query } from '@/components/shop/listing'
import { BrandLogo } from '@/components/shop/site-footer'

type Props = PageProps<'/[locale]/marka/[slug]'>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const brand = await getBrandBySlug(slug)
  if (!brand) return {}
  const t = await getTranslations({ locale, namespace: 'shop.listing' })
  return {
    title: t('brandTitle', { name: brand.name }),
    description: t('brandDescription', { name: brand.name }),
    alternates: alternates(`/marka/${slug}`, locale),
  }
}

export default function BrandPage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <BrandListing params={params} searchParams={searchParams} />
    </Suspense>
  )
}

async function BrandListing({ params, searchParams }: Pick<Props, 'params' | 'searchParams'>) {
  const [{ locale, slug }, query] = await Promise.all([params, searchParams as Promise<Query>])
  const brand = await getBrandBySlug(slug)
  if (!brand) notFound()
  const t = await getTranslations({ locale, namespace: 'shop.listing' })
  const category = typeof query.kategori === 'string' ? query.kategori : undefined
  const [all, categories] = await Promise.all([getProducts({ brandSlug: slug }), getCategories()])
  const products = await getProducts({ brandSlug: slug, categorySlug: category, ...parseQuery(query) })
  const path = `/marka/${slug}`
  const present = categories.filter((c) => all.some((p) => p.category_id === c.id))
  return (
    <Listing
      title={t('brandTitle', { name: brand.name })}
      intro={<BrandLogo brand={brand} className="mt-3 aspect-3/2 w-40 shadow-card ring-1 ring-line" />}
      path={path}
      query={query}
      products={products}
      breadcrumb={<Breadcrumbs items={[{ label: brand.name }]} />}
      chipsLabel={t('filterCategory')}
      chips={present.length > 1 ? [
        { label: t('allCategories'), href: withParam(path, query, 'kategori', undefined), active: !category },
        ...present.map((c) => ({ label: loc(c.name, locale), href: withParam(path, query, 'kategori', c.slug), active: category === c.slug })),
      ] : undefined}
    />
  )
}
