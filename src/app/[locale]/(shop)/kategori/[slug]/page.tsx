import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { getBrands, getCategoryBySlug } from '@/lib/data/catalog'
import { getProducts } from '@/lib/data/products'
import { Breadcrumbs } from '@/components/shop/breadcrumbs'
import { alternates, loc } from '@/components/shop/lib'
import { Listing, ListingSkeleton, parseQuery, withParam, type Query } from '@/components/shop/listing'

type Props = PageProps<'/[locale]/kategori/[slug]'>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) return {}
  const t = await getTranslations({ locale, namespace: 'shop.listing' })
  const name = loc(category.name, locale)
  return { title: name, description: t('categoryDescription', { name }), alternates: alternates(`/kategori/${slug}`, locale) }
}

export default function CategoryPage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <Category params={params} searchParams={searchParams} />
    </Suspense>
  )
}

async function Category({ params, searchParams }: Pick<Props, 'params' | 'searchParams'>) {
  const [{ locale, slug }, query] = await Promise.all([params, searchParams as Promise<Query>])
  const category = await getCategoryBySlug(slug)
  if (!category) notFound()
  const t = await getTranslations({ locale, namespace: 'shop.listing' })
  const brand = typeof query.marka === 'string' ? query.marka : undefined
  const [all, brands] = await Promise.all([getProducts({ categorySlug: slug }), getBrands()])
  const products = await getProducts({ categorySlug: slug, brandSlug: brand, ...parseQuery(query) })
  const path = `/kategori/${slug}`
  // Only brands that actually have products here.
  const present = brands.filter((b) => all.some((p) => p.brand_id === b.id))
  const name = loc(category.name, locale)
  return (
    <Listing
      title={name}
      path={path}
      query={query}
      products={products}
      breadcrumb={<Breadcrumbs items={[{ label: name }]} />}
      chipsLabel={t('filterBrand')}
      chips={present.length > 1 ? [
        { label: t('allBrands'), href: withParam(path, query, 'marka', undefined), active: !brand },
        ...present.map((b) => ({ label: b.name, href: withParam(path, query, 'marka', b.slug), active: brand === b.slug })),
      ] : undefined}
    />
  )
}
