'use client'

import { useTranslations } from 'next-intl'
import { useCart } from '@/lib/cart'
import { toast } from '@/components/ui'

const OPEN_CART = 'lm:open-cart'

/** Opens the header's cart drawer from anywhere on the page. */
export const openCart = () => window.dispatchEvent(new Event(OPEN_CART))
export const onOpenCart = (fn: () => void) => {
  window.addEventListener(OPEN_CART, fn)
  return () => window.removeEventListener(OPEN_CART, fn)
}

/** Adds to the cart and confirms with a toast that offers "Sepete git". */
export function useAddToCart() {
  const { items, add } = useCart()
  const t = useTranslations('shop.product')
  // All types of a product share its stock. `option.value` is what the cart stores, `option.label` what the visitor reads.
  return (productId: string, name: string, stock: number, qty = 1, option?: { value: string; label: string }) => {
    const left = stock - items.reduce((sum, i) => (i.productId === productId ? sum + i.qty : sum), 0)
    const action = { label: t('goToCart'), onClick: openCart, countdown: false as const }
    // One cart message at a time, and on phones at the top, clear of the type picker and the buy bar.
    const place = { key: 'cart', placement: 'top' as const }
    if (left <= 0) return void toast({ ...place, tone: 'info', message: t('allInCart', { count: stock }), description: name, action })
    add(productId, Math.min(qty, left), option?.value)
    toast({ ...place, tone: 'success', message: t('added'), description: option ? `${name} (${option.label})` : name, action })
  }
}
