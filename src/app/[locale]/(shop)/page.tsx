import type { Metadata } from 'next'
import { Fragment, Suspense } from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import { Skeleton } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { getBrands, getCategories } from '@/lib/data/catalog'
import { getProducts } from '@/lib/data/products'
import { getSettings } from '@/lib/data/settings'
import type { Category, ProductWithRelations } from '@/lib/types'
import { wheelAvailable } from '@/lib/wheel'
import { HomeBand, HomeBrands, HomeTrust, type BandKey } from '@/components/shop/home-bands'
import { HomeTop, HomeTopSkeleton } from '@/components/shop/home-top'
import { WheelEntry } from '@/components/shop/prize-wheel'
import { alternates, discountPercent, loc, toCard } from '@/components/shop/lib'
import { ProductRow } from '@/components/shop/product-grid'
import { Section } from '@/components/shop/section'

// Row order: neighbours differ in kind (care, food, home, baby…). Categories not listed follow in the owner's order,
// and honey stays last: it, whey and pet food still have drawn placeholder photos.
const ORDER = ['cilt-bakimi', 'konserve-gida', 'temizlik', 'sac-bakimi', 'makarna', 'bebek-urunleri', 'kisisel-bakim']
const LAST = ['bal']
// The offers row sits after this many category rows, so the page opens with real products.
const OFFERS_AFTER = 7
// Below md this row is a 2x2 grid, to break up the run of carousels.
const GRID_ROW = 2
// Promo bands, keyed by the number of category rows above them.
const BANDS: Record<number, BandKey[]> = { 2: ['dishwasher', 'shower'], 5: ['blueBubble'] }

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: alternates('/', await getLocale()) }
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <Home />
    </Suspense>
  )
}

async function Home() {
  const [t, locale, categories, brands, products, settings] = await Promise.all([
    getTranslations('shop.home'),
    getLocale(),
    getCategories(),
    getBrands(),
    getProducts({ sort: 'new' }),
    getSettings(),
  ])
  // Products with a photo lead their row.
  const sorted = [...products].sort((a, b) => Number(!a.images.length) - Number(!b.images.length))
  const inCategory = new Map(categories.map((c) => [c.id, sorted.filter((p) => p.category_id === c.id)]))
  const counts = new Map([...inCategory].map(([id, list]) => [id, list.length]))
  // Category and brand pages with something on sale: the promo tiles and bands link only to these.
  const onSale = new Set(products.map((p) => p.brand_id))
  const live = new Set([
    ...categories.filter((c) => counts.get(c.id)).map((c) => `/kategori/${c.slug}`),
    ...brands.filter((b) => onSale.has(b.id)).map((b) => `/marka/${b.slug}`),
  ])

  const rank = (c: Category) => (LAST.includes(c.slug) ? ORDER.length + 2 : ORDER.indexOf(c.slug) + 1 || ORDER.length + 1)
  const ordered = [...categories].sort((a, b) => rank(a) - rank(b))
  const rows = ordered.filter((c) => counts.get(c.id)! >= 3).map((c) => ({ categories: [c], products: inCategory.get(c.id)!.slice(0, 8) }))
  // Categories too small for a row of their own share the last one.
  const small = ordered.filter((c) => counts.get(c.id)! > 0 && counts.get(c.id)! < 3)
  if (small.length) rows.push({ categories: small, products: small.flatMap((c) => inCategory.get(c.id)!) })

  // Only real compare-at prices; fewer than three is not a row.
  const offers = sorted.filter((p) => p.stock > 0 && discountPercent(p.price_kurus, p.compare_at_kurus) > 0)
  const cards = (list: ProductWithRelations[]) => list.map((p) => toCard(p, locale))
  const and = new Intl.ListFormat(locale, { type: 'conjunction' })
  const sections = rows.map((row) => ({
    key: row.categories[0].id,
    title: and.format(row.categories.map((c) => loc(c.name, locale))),
    categories: row.categories,
    products: row.products,
  }))
  if (offers.length >= 3) sections.splice(OFFERS_AFTER, 0, { key: 'offers', title: t('offersTitle'), categories: [], products: offers })

  return (
    <>
      <HomeTop categories={categories} counts={counts} live={live} settings={settings} />
      {wheelAvailable(settings) ? <WheelEntry place="home" /> : null}

      {sections.map(({ key, title, categories: links, products: list }, i) => (
        <Fragment key={key}>
          {BANDS[i] ? <HomeBand keys={BANDS[i]} live={live} /> : null}
          <Section
            compact
            title={title}
            action={
              links.length ? (
                <span className="flex flex-wrap gap-x-4">
                  {links.map((c) => (
                    <Link key={c.id} href={`/kategori/${c.slug}`} className="inline-flex min-h-11 items-center font-bold text-brand">
                      {links.length > 1 ? t('seeAllIn', { name: loc(c.name, locale) }) : t('seeAll')}
                      {links.length > 1 ? null : <span className="sr-only">: {title}</span>}
                    </Link>
                  ))}
                </span>
              ) : null
            }
          >
            <ProductRow dense gridOnPhones={i === GRID_ROW} products={cards(list)} label={title} />
          </Section>
        </Fragment>
      ))}

      <HomeBrands brands={brands} />
      <HomeTrust />
    </>
  )
}

function HomeSkeleton() {
  return (
    <div aria-busy>
      <HomeTopSkeleton />
      <div className="mx-auto mt-7 grid max-w-7xl gap-3 px-4 sm:mt-10 sm:px-6 lg:px-8">
        <Skeleton className="h-11 w-48" />
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
    </div>
  )
}
