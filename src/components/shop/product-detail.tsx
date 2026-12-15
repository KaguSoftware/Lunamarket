'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { BagIcon } from '@/components/icons'
import { Button, Carousel, NumberStepper, cn } from '@/components/ui'
import { ProductImage } from './product-image'
import { useAddToCart } from './use-add-to-cart'

const SIZES = '(min-width: 1024px) 640px, 100vw'

/** Large swipeable photo plus a thumbnail strip that jumps to a photo. */
export function Gallery({ name, images, dim }: { name: string; images: { url: string; alt: string }[]; dim?: boolean }) {
  const t = useTranslations('shop.product')
  const id = useId()
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const slides = root.current?.querySelectorAll<HTMLElement>('[data-photo]')
    if (!slides?.length) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.intersectionRatio > 0.6 && setActive(Number((e.target as HTMLElement).dataset.photo))),
      { threshold: [0.6] },
    )
    slides.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [images.length])

  const show = (i: number) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`${id}-${i}`)?.scrollIntoView({ block: 'nearest', inline: 'start', behavior: reduce ? 'auto' : 'smooth' })
    setActive(i)
  }

  const photo = (img: { url: string; alt: string } | undefined, i: number) => (
    <div id={`${id}-${i}`} data-photo={i} className="relative aspect-square">
      <ProductImage src={img?.url} alt={img?.alt ?? ''} sizes={SIZES} priority={i === 0} noImageLabel={t('noImage')} />
    </div>
  )

  return (
    <div ref={root} className="grid gap-3">
      <div className={cn('overflow-hidden rounded-xl bg-sunken shadow-card', dim && 'opacity-60 grayscale-[60%]')}>
        {images.length > 1 ? (
          <Carousel
            label={t('photos', { name })}
            labels={{ prev: t('prevPhoto'), next: t('nextPhoto'), slide: (index, total) => t('photoOf', { index, total }) }}
          >
            {images.map((img, i) => <div key={img.url + i}>{photo(img, i)}</div>)}
          </Carousel>
        ) : (
          photo(images[0], 0)
        )}
      </div>
      {images.length > 1 ? (
        <ul aria-label={t('thumbs')} className="scrollbar-none flex gap-2 overflow-x-auto p-1">
          {images.map((img, i) => (
            <li key={img.url + i} className="shrink-0">
              <button
                type="button"
                onClick={() => show(i)}
                aria-label={t('photoOf', { index: i + 1, total: images.length })}
                aria-current={i === active || undefined}
                className={cn(
                  'relative block size-18 overflow-hidden rounded-sm ring-offset-2 ring-offset-bg transition-shadow sm:size-20',
                  i === active ? 'ring-2 ring-brand' : 'ring-1 ring-line hover:ring-line-strong',
                )}
              >
                <ProductImage src={img.url} alt="" sizes="80px" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

/** Quantity and add to cart. Quantity is capped at the stock on hand. */
export function BuyBox({ id, name, stock }: { id: string; name: string; stock: number }) {
  const t = useTranslations('shop.product')
  const addToCart = useAddToCart()
  const [qty, setQty] = useState(1)
  const max = Math.max(1, Math.min(stock, 99))
  if (stock <= 0)
    return (
      <Button size="lg" disabled className="w-full sm:w-auto">
        {t('soldOut')}
      </Button>
    )
  return (
    <div className="flex flex-wrap items-end gap-3">
      <NumberStepper
        label={t('quantity')}
        hint={stock <= 5 ? t('maxStock', { count: stock }) : undefined}
        value={qty}
        min={1}
        max={max}
        onValueChange={setQty}
        labels={{ decrease: t('decrease'), increase: t('increase') }}
        className="w-48"
      />
      <Button size="lg" className="min-w-0 flex-1 sm:flex-none sm:px-10" onClick={() => addToCart(id, name, qty)}>
        <BagIcon size={22} />
        {t('addToCart')}
      </Button>
    </div>
  )
}
