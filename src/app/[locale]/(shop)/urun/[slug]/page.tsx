import type { Metadata } from 'next'
import { BBCoin } from '@/components/brand/bb-coin'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { CheckIcon, ShieldCheckIcon, TruckIcon, UndoIcon } from '@/components/icons'
import { Badge, Skeleton } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { getProductBySlug, getProducts } from '@/lib/data/products'
import { getSettings } from '@/lib/data/settings'
import { formatTRY } from '@/lib/money'
import { Breadcrumbs } from '@/components/shop/breadcrumbs'
import { alternates, discountPercent, loc, siteUrl, toCard } from '@/components/shop/lib'
import { BuyBox, Gallery } from '@/components/shop/product-detail'
import { ProductRow } from '@/components/shop/product-grid'
import { Section } from '@/components/shop/section'
import { BrandLogo } from '@/components/shop/site-footer'

type Props = PageProps<'/[locale]/urun/[slug]'>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const p = await getProductBySlug(slug)
  if (!p) return {}
  const name = loc(p.name, locale)
  const description = loc(p.description, locale).slice(0, 160)
  return {
    title: name,
    description,
    alternates: alternates(`/urun/${slug}`, locale),
    openGraph: { title: name, description, images: p.images.slice(0, 1).map((i) => ({ url: i.url })) },
  }
}

// No generateStaticParams: with Supabase the catalog read needs request cookies, so pages render on demand.
export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <Product params={params} />
    </Suspense>
  )
}

async function Product({ params }: Pick<Props, 'params'>) {
  const { locale, slug } = await params
  const p = await getProductBySlug(slug)
  if (!p) notFound()
  const [t, settings, related] = await Promise.all([
    getTranslations({ locale, namespace: 'shop' }),
    getSettings(),
    p.category ? getProducts({ categorySlug: p.category.slug }) : Promise.resolve([]),
  ])
  const card = toCard(p, locale)
  const percent = discountPercent(p.price_kurus, p.compare_at_kurus)
  const soldOut = p.stock <= 0
  const categoryName = p.category ? loc(p.category.name, locale) : null
  const others = related.filter((r) => r.id !== p.id).slice(0, 8).map((r) => toCard(r, locale))
  const url = (path: string) => new URL(path, siteUrl).toString()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: card.name,
    description: loc(p.description, locale),
    image: p.images.map((i) => url(i.url)),
    sku: p.id,
    ...(p.brand ? { brand: { '@type': 'Brand', name: p.brand.name } } : {}),
    offers: {
      '@type': 'Offer',
      url: url(`${locale === 'tr' ? '' : `/${locale}`}/urun/${p.slug}`),
      priceCurrency: 'TRY',
      price: (p.price_kurus / 100).toFixed(2),
      availability: soldOut ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
        <Breadcrumbs items={[...(p.category ? [{ label: categoryName!, href: `/kategori/${p.category.slug}` }] : []), { label: card.name }]} />
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <Gallery name={card.name} images={card.images} dim={soldOut} />

          <div className="grid content-start gap-5 sm:gap-6">
            <div className="grid gap-3">
              {p.brand ? (
                <Link href={`/marka/${p.brand.slug}`} aria-label={t('product.brandLink', { brand: p.brand.name })} className="w-fit rounded-lg ring-1 ring-line transition-shadow hover:shadow-card">
                  {/* A logo keeps its 3:2 box; a name without one gets a box that grows with it. */}
                  <BrandLogo brand={p.brand} className={p.brand.logo_url ? 'aspect-3/2 w-20 sm:w-24' : 'min-h-13 min-w-20 max-w-full sm:min-h-16 sm:min-w-24'} />
                </Link>
              ) : null}
              <h1 className="text-3xl [overflow-wrap:anywhere] sm:text-4xl">{card.name}</h1>
            </div>

            <div className="grid gap-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="price text-price-lg [overflow-wrap:anywhere]">{formatTRY(p.price_kurus, locale)}</p>
                {percent > 0 ? (
                  <>
                    <s className="price text-price-old text-muted">
                      <span className="sr-only">{t('product.oldPrice')}: </span>
                      {formatTRY(p.compare_at_kurus!, locale)}
                    </s>
                    <Badge tone="action">{t('product.discountShort', { percent })}</Badge>
                  </>
                ) : null}
              </div>
              <p className={soldOut ? 'font-bold text-muted' : p.stock <= 5 ? 'font-bold text-warning' : 'flex items-center gap-1.5 font-bold text-success'}>
                {soldOut ? t('product.soldOut') : p.stock <= 5 ? t('product.lowStock', { count: p.stock }) : <><CheckIcon size={18} />{t('product.inStock')}</>}
              </p>
            </div>

            {settings.bb_enabled ? (
              <Link href="/bb" className="flex min-h-12 items-center gap-3 rounded-lg bg-gold-soft px-4 py-3 text-sm font-bold text-gold-ink no-underline hover:underline">
                <BBCoin size={28} speed={8} />
                <span className="flex-1">{t('bb.note')}</span>
                <Badge tone="gold" className="bg-gold! text-ink!">{t('bb.soon')}</Badge>
              </Link>
            ) : null}

            <BuyBox
              id={p.id}
              name={card.name}
              stock={p.stock}
              price={p.price_kurus}
              options={(p.options ?? []).map((o) => ({ value: o.tr, label: loc(o, locale) }))}
            />

            <ul className="grid gap-px overflow-hidden rounded-lg bg-line ring-1 ring-line">
              <Info icon={<TruckIcon />} title={t('product.delivery')} text={t('product.deliveryText', { threshold: formatTRY(settings.free_shipping_over_kurus, locale) })} />
              <Info
                icon={<UndoIcon />}
                title={t('product.returns')}
                text={<>{t('product.returnsText')} <Link href="/yasal/iade" className="font-bold text-brand">{t('product.returnsLink')}</Link></>}
              />
              <Info icon={<ShieldCheckIcon />} title={t('footer.secured')} text={t('footer.securedText')} />
            </ul>
          </div>
        </div>

        <section aria-labelledby="aciklama" className="mt-10 max-w-3xl sm:mt-14">
          <h2 id="aciklama" className="mb-3 text-2xl">{t('product.description')}</h2>
          <p className="text-lg leading-relaxed whitespace-pre-line">{loc(p.description, locale)}</p>
        </section>
      </div>

      {others.length ? (
        <Section title={t('product.related')} action={p.category ? <Link href={`/kategori/${p.category.slug}`} className="font-bold text-brand">{categoryName}</Link> : null}>
          <ProductRow products={others} label={t('product.related')} />
        </Section>
      ) : null}
    </>
  )
}

function Info({ icon, title, text }: { icon: React.ReactNode; title: string; text: React.ReactNode }) {
  return (
    <li className="flex gap-3.5 bg-surface p-4">
      <span className="mt-0.5 shrink-0 text-brand [&>svg]:size-6">{icon}</span>
      <span className="grid gap-0.5">
        <span className="font-bold">{title}</span>
        <span className="text-sm text-muted">{text}</span>
      </span>
    </li>
  )
}

function ProductSkeleton() {
  return (
    <div aria-busy className="mx-auto grid max-w-7xl gap-8 px-4 pt-10 sm:px-6 lg:grid-cols-2 lg:px-8">
      <Skeleton className="aspect-square rounded-xl" />
      <div className="grid content-start gap-4">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-12 w-40" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    </div>
  )
}
