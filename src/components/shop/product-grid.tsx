'use client'

import { useTranslations } from 'next-intl'
import { Carousel } from '@/components/ui'
import type { CardProduct } from './lib'
import { ProductCard } from './product-card'

/**
 * Horizontal row of cards; the next card peeks in so it's clear there is more.
 * `dense` (homepage): about 2.2 cards on a phone and 5 on desktop. `gridOnPhones` shows four as a 2x2 grid below md instead.
 */
export function ProductRow({ products, label, dense, gridOnPhones }: { products: CardProduct[]; label: string; dense?: boolean; gridOnPhones?: boolean }) {
  const t = useTranslations('shop.product')
  const row = (
    <Carousel
      variant={dense ? 'row' : 'below'}
      label={label}
      labels={{ prev: t('prevItems'), next: t('nextItems'), slide: (index, total) => t('itemOf', { index, total }) }}
      slideClassName={
        dense
          ? 'basis-[43%] sm:basis-[31%] md:basis-[23.5%] lg:basis-[22.5%] xl:basis-[calc((100%-4rem)/5)]'
          : 'basis-[64%] min-[30rem]:basis-[44%] md:basis-[31%] xl:basis-[23.5%]'
      }
      trackClassName="gap-3 py-2 -my-2 px-1 -mx-1 sm:gap-4"
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </Carousel>
  )
  if (!gridOnPhones) return row
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:hidden">
        {products.slice(0, 4).map((p) => (
          <li key={p.id} className="flex">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
      <div className="max-md:hidden">{row}</div>
    </>
  )
}

export function ProductGrid({ products }: { products: CardProduct[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.id} className="flex">
          <ProductCard product={p} priority={i < 4} />
        </li>
      ))}
    </ul>
  )
}
