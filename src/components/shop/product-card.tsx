'use client'

import { useLocale, useTranslations } from 'next-intl'
import { BagIcon } from '@/components/icons'
import { Badge, Button, Carousel, buttonClass, cn } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { formatTRY } from '@/lib/money'
import { discountPercent, type CardProduct } from './lib'
import { ProductImage } from './product-image'
import { useAddToCart } from './use-add-to-cart'

const SIZES = '(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw'

/** Hierarchy: photo, then price (largest), then name, then brand (smallest). */
export function ProductCard({ product: p, priority }: { product: CardProduct; priority?: boolean }) {
  const t = useTranslations('shop.product')
  const locale = useLocale()
  const addToCart = useAddToCart()
  const href = `/urun/${p.slug}`
  const percent = discountPercent(p.price, p.compareAt)
  const soldOut = p.stock <= 0

  const photo = (img: CardProduct['images'][number] | undefined, i: number) => (
    <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-square">
      <ProductImage src={img?.url} alt="" sizes={SIZES} priority={priority && i === 0} noImageLabel={t('noImage')} />
    </Link>
  )

  return (
    <article className="@container relative flex w-full min-w-0 flex-col overflow-hidden rounded-xl bg-surface shadow-card">
      <div className={cn('relative', soldOut && 'opacity-55 grayscale-[60%]')}>
        {p.images.length > 1 ? (
          <Carousel
            label={t('photos', { name: p.name })}
            labels={{ prev: t('prevPhoto'), next: t('nextPhoto'), slide: (index, total) => t('photoOf', { index, total }) }}
          >
            {p.images.map((img, i) => (
              <div key={img.url + i}>{photo(img, i)}</div>
            ))}
          </Carousel>
        ) : (
          photo(p.images[0], 0)
        )}
      </div>
      {percent > 0 || soldOut ? (
        <div className="pointer-events-none absolute start-0 top-0 m-3 flex flex-col items-start gap-1.5">
          {soldOut ? <Badge tone="neutral">{t('soldOut')}</Badge> : <Badge tone="action">{t('discountShort', { percent })}</Badge>}
        </div>
      ) : null}

      {/* Narrow cards (two-up on a phone) tighten their padding so the button label never clips. */}
      <div className="flex flex-1 flex-col gap-1 p-3 pt-3 @[13rem]:p-4 @[13rem]:pt-3.5">
        {p.brand ? <p className="truncate text-xs font-bold text-muted">{p.brand}</p> : null}
        <h3 className="line-clamp-2 min-h-[2lh] font-sans text-base leading-snug font-semibold [overflow-wrap:anywhere] @max-[11rem]:line-clamp-3 @max-[11rem]:min-h-[3lh] @max-[11rem]:text-sm">
          <Link href={href} className="no-underline decoration-2 hover:underline">
            {p.name}
          </Link>
        </h3>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <p className="price text-price-sm text-ink [overflow-wrap:anywhere] @[13rem]:text-price">{formatTRY(p.price, locale)}</p>
          {percent > 0 ? (
            <s className="price text-price-old text-muted">
              <span className="sr-only">{t('oldPrice')}: </span>
              {formatTRY(p.compareAt!, locale)}
            </s>
          ) : null}
        </div>
        <p className={cn('min-h-[1lh] text-xs font-bold', soldOut ? 'text-muted' : 'text-warning')}>
          {!soldOut && p.stock <= 5 ? t('lowStock', { count: p.stock }) : null}
        </p>
        {p.hasOptions && !soldOut ? (
          <Link href={href} className={buttonClass({ className: 'mt-auto w-full @max-[13rem]:px-2! @max-[11rem]:text-center @max-[11rem]:text-sm @max-[11rem]:leading-tight @max-[11rem]:whitespace-normal' })} aria-label={`${t('chooseOption')}: ${p.name}`}>
            {t('chooseOption')}
          </Link>
        ) : (
          <Button
            className="mt-auto w-full @max-[13rem]:px-2! @max-[11rem]:text-sm @max-[11rem]:leading-tight @max-[11rem]:whitespace-normal"
            disabled={soldOut}
            onClick={() => addToCart(p.id, p.name, p.stock)}
            aria-label={soldOut ? undefined : `${t('addToCart')}: ${p.name}`}
          >
            {soldOut ? t('soldOut') : (
              <>
                <BagIcon size={20} className="@max-[11rem]:hidden" />
                {t('addToCart')}
              </>
            )}
          </Button>
        )}
      </div>
    </article>
  )
}
