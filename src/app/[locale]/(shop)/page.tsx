import type { Metadata } from 'next'
import { BBCoin } from '@/components/brand/bb-coin'
import { Suspense } from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import { ShieldCheckIcon, TruckIcon, UndoIcon } from '@/components/icons'
import { Badge, Skeleton, buttonClass } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { getBrands, getCategories } from '@/lib/data/catalog'
import { getProducts } from '@/lib/data/products'
import { getSettings } from '@/lib/data/settings'
import { alternates, loc, toCard } from '@/components/shop/lib'
import { ProductImage } from '@/components/shop/product-image'
import { ProductRow } from '@/components/shop/product-grid'
import { BrandLogo } from '@/components/shop/site-footer'
import { Section } from '@/components/shop/section'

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
    getTranslations('shop'),
    getLocale(),
    getCategories(),
    getBrands(),
    getProducts({ sort: 'new' }),
    getSettings(),
  ])
  const cards = products.map((p) => toCard(p, locale))
  // One product per category for the hero shelf, so every part of the range is on show.
  const shelf = categories.flatMap((c) => {
    const p = products.find((x) => x.category_id === c.id && x.images.length)
    return p ? [p] : []
  }).slice(0, 5)

  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pt-6 pb-4 sm:gap-10 sm:px-6 md:pt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:px-8 lg:pt-16">
        <div className="grid max-w-xl justify-items-start gap-5">
          <h1 className="text-4xl leading-[1.02] font-extrabold sm:text-5xl lg:text-[3.75rem]">{t('home.heroTitle')}</h1>
          <p className="text-muted sm:text-xl sm:leading-relaxed">{t('home.heroText')}</p>
          {/* Phones: the two buttons share one row at the md size instead of stacking as two giant slabs. */}
          <div className="mt-2 flex w-full flex-wrap gap-3 sm:w-auto">
            <Link href="#kategoriler" className={buttonClass({ size: 'lg', className: 'max-sm:h-12 max-sm:flex-1 max-sm:px-4 max-sm:text-base' })}>{t('home.heroCta')}</Link>
            <Link href="#yeni" className={buttonClass({ size: 'lg', variant: 'secondary', className: 'max-sm:h-12 max-sm:flex-1 max-sm:px-4 max-sm:text-base' })}>{t('home.heroSecondary')}</Link>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-xl bg-bg px-4 pt-8 ring-1 ring-line sm:px-8 sm:pt-12">
            <ul className="grid grid-cols-3 items-end gap-2 sm:grid-cols-5 sm:gap-3">
              {shelf.map((p, i) => (
                <li key={p.id} className={i > 2 ? 'max-sm:hidden' : undefined}>
                  <Link
                    href={`/urun/${p.slug}`}
                    className="group relative block aspect-3/4 rounded-md motion-safe:transition-transform motion-safe:duration-(--duration-slow) motion-safe:hover:-translate-y-1.5"
                  >
                    <span className="sr-only">{loc(p.name, locale)}</span>
                    <ProductImage src={p.images[0]?.url} alt="" sizes="(min-width: 1024px) 140px, 30vw" priority className="bg-transparent! object-bottom mix-blend-multiply" />
                  </Link>
                </li>
              ))}
            </ul>
            {/* The shelf: a navy plank the products stand on. */}
            <div aria-hidden className="-mx-4 h-3 rounded-b-xl bg-brand shadow-[0_10px_24px_-10px_rgb(35_64_142/0.55)] sm:-mx-8" />
          </div>
        </div>
      </section>

      <Section id="kategoriler" title={t('home.categoriesTitle')}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categories.map((c) => {
            const count = products.filter((p) => p.category_id === c.id).length
            return (
              <li key={c.id}>
                <Link href={`/kategori/${c.slug}`} className="group grid gap-3 rounded-xl bg-surface p-2.5 pb-3.5 no-underline shadow-card transition-[box-shadow,scale] duration-(--duration-fast) hover:shadow-pop active:scale-[0.98] sm:p-3 sm:pb-4">
                  <span className="relative block aspect-square overflow-hidden rounded-lg">
                    <ProductImage src={c.image_url ?? undefined} alt="" sizes="(min-width: 1024px) 180px, 45vw" className="transition-transform duration-(--duration-slow) motion-safe:group-hover:scale-[1.04]" />
                  </span>
                  <span className="grid gap-0.5 px-1">
                    <span className="font-display text-base leading-tight font-bold [overflow-wrap:anywhere] sm:text-lg">{loc(c.name, locale)}</span>
                    <span className="text-sm text-muted">{t('home.categoryCount', { count })}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section title={t('home.brandsTitle')} lead={t('home.brandsText')}>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {brands.map((b) => (
            <li key={b.id}>
              <Link href={`/marka/${b.slug}`} className="block rounded-xl no-underline shadow-card ring-1 ring-line transition-shadow hover:shadow-pop">
                <BrandLogo brand={b} className="aspect-3/2 rounded-xl!" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="yeni" title={t('home.newTitle')}>
        <ProductRow products={cards.slice(0, 8)} label={t('home.newTitle')} />
      </Section>

      {settings.bb_enabled ? (
        <section id="bb" aria-labelledby="bb-title" className="mx-auto mt-14 max-w-7xl scroll-mt-36 px-4 sm:mt-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 rounded-xl bg-gold-soft p-6 text-gold-ink sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-10">
            <BBCoin size={160} label={t('bb.alt')} className="max-sm:size-28!" />
            <div className="grid justify-items-start gap-3">
              <Badge tone="gold" className="bg-gold! text-ink!">{t('bb.soon')}</Badge>
              <h2 id="bb-title" className="text-2xl text-ink sm:text-3xl">{loc(settings.bb_text, locale) || t('bb.title')}</h2>
              <p className="max-w-2xl sm:text-lg">{t('bb.text')}</p>
            </div>
          </div>
        </section>
      ) : null}

      <Section title={t('home.trustTitle')}>
        <ul className="grid gap-px overflow-hidden rounded-xl bg-line shadow-card md:grid-cols-3">
          {([['shipping', TruckIcon], ['payment', ShieldCheckIcon], ['returns', UndoIcon]] as const).map(([key, Icon]) => (
            <li key={key} className="flex gap-4 bg-surface p-5 sm:p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
                <Icon size={26} />
              </span>
              <span className="grid gap-1">
                <span className="font-display text-lg font-bold sm:text-xl">{t(`home.trust.${key}.title`)}</span>
                <span className="text-muted">{t(`home.trust.${key}.text`)}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}

function HomeSkeleton() {
  return (
    <div aria-busy className="mx-auto grid max-w-7xl gap-10 px-4 pt-10 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div className="grid content-start gap-4">
        <Skeleton className="h-14 w-4/5" />
        <Skeleton className="h-14 w-3/5" />
        <Skeleton className="h-20 w-full" />
      </div>
      <Skeleton className="aspect-16/10 rounded-xl" />
    </div>
  )
}
