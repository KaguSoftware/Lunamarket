'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { BagIcon } from '@/components/icons'
import { Button, Carousel, NumberStepper, RadioGroup, cn } from '@/components/ui'
import { useCart } from '@/lib/cart'
import { localDigits } from '@/lib/fold'
import { formatTRY } from '@/lib/money'
import { ProductImage } from './product-image'
import { useAddToCart } from './use-add-to-cart'

const SIZES = '(min-width: 1024px) 640px, (min-width: 768px) 50vw, 100vw'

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
    <div ref={root} className="grid content-start gap-3">
      {/* Phones: full-bleed, edge to edge like a native product page. */}
      <div className={cn('overflow-hidden bg-sunken max-sm:-mx-4 sm:rounded-xl sm:shadow-card', dim && 'opacity-60 grayscale-[60%]')}>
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
        <ul aria-label={t('thumbs')} className="scrollbar-none flex gap-2 overflow-x-auto p-1 max-sm:hidden">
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

/**
 * Quantity and add to cart. Quantity is capped at the stock on hand.
 * Below lg a bar pinned to the bottom (price, chosen quantity, add button) takes over whenever this box is off screen,
 * so the main action is always under the thumb.
 */
export function BuyBox({ id, name, stock, price, options }: { id: string; name: string; stock: number; price: number; options: { value: string; label: string }[] }) {
  const t = useTranslations('shop.product')
  const locale = useLocale()
  const addToCart = useAddToCart()
  const [qty, setQty] = useState(1)
  const [choice, setChoice] = useState<string>() // nothing preselected
  const [missing, setMissing] = useState(false)
  const picker = useRef<HTMLDivElement>(null)
  const { items } = useCart()
  const box = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const inCart = items.reduce((sum, i) => (i.productId === id ? sum + i.qty : sum), 0)
  const max = Math.max(1, Math.min(stock - inCart, 99))
  const count = Math.min(qty, max)
  if (stock <= 0)
    return (
      <Button size="lg" disabled className="w-full sm:w-auto">
        {t('soldOut')}
      </Button>
    )
  const add = () => {
    const option = options.find((o) => o.value === choice)
    if (options.length && !option) {
      setMissing(true)
      picker.current?.scrollIntoView({ block: 'center' })
      picker.current?.querySelector('input')?.focus({ preventScroll: true })
      return
    }
    addToCart(id, name, stock, count, option)
  }
  return (
    <>
      {options.length ? (
        <div ref={picker}>
          <RadioGroup
            legend={t('optionLegend')}
            name={`option-${id}`}
            options={options.map((o) => ({ value: o.value, label: <span className="[overflow-wrap:anywhere]">{o.label}</span> }))}
            value={choice ?? ''}
            onValueChange={(v) => {
              setChoice(v)
              setMissing(false)
            }}
            error={missing ? t('optionError') : undefined}
            className="sm:[&>div]:grid-cols-2"
          />
        </div>
      ) : null}
      <div ref={box} className="flex flex-wrap items-end gap-3">
        <NumberStepper
          label={t('quantity')}
          hint={stock <= 5 ? t('maxStock', { count: stock }) : undefined}
          value={count}
          min={1}
          max={max}
          onValueChange={setQty}
          labels={{ decrease: t('decrease'), increase: t('increase') }}
          className="w-44 sm:w-48"
        />
        <Button size="lg" className="flex-1 max-sm:px-3! sm:flex-none sm:px-10" onClick={add}>
          <BagIcon size={22} className="shrink-0" />
          {t('addToCart')}
        </Button>
      </div>
      <div
        data-buybar
        inert={inView}
        className={cn(
          'fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface shadow-sheet transition-[translate,opacity] duration-(--duration-slow) ease-out lg:hidden',
          inView && 'pointer-events-none translate-y-full opacity-0',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-6">
          <div className="grid min-w-0 flex-1 leading-none">
            <span className="price truncate text-price-sm">{formatTRY(price * count, locale)}</span>
            <span className="mt-1 truncate text-xs font-bold text-muted">
              {localDigits(count, locale)} {t('unit')}
              {count > 1 ? <span className="tabular font-normal"> × {formatTRY(price, locale)}</span> : null}
            </span>
          </div>
          <Button className="shrink-0 px-6!" onClick={add}>
            <BagIcon size={20} className="shrink-0" />
            {t('addToCart')}
          </Button>
        </div>
      </div>
    </>
  )
}
