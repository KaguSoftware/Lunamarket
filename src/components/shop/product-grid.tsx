'use client'

import { useTranslations } from 'next-intl'
import { Carousel } from '@/components/ui'
import type { CardProduct } from './lib'
import { ProductCard } from './product-card'

/** Horizontal row of cards; the next card peeks in so it's clear there is more. */
export function ProductRow({ products, label }: { products: CardProduct[]; label: string }) {
  const t = useTranslations('shop.product')
  return (
    <Carousel
      variant="below"
      label={label}
      labels={{ prev: t('prevItems'), next: t('nextItems'), slide: (index, total) => t('itemOf', { index, total }) }}
      slideClassName="basis-[64%] min-[30rem]:basis-[44%] md:basis-[31%] xl:basis-[23.5%]"
      trackClassName="gap-3 py-2 -my-2 px-1 -mx-1 sm:gap-4"
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </Carousel>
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
