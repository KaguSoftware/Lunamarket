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
  const { add } = useCart()
  const t = useTranslations('shop.product')
  return (productId: string, name: string, qty = 1) => {
    add(productId, qty)
    toast({ tone: 'success', message: t('added'), description: name, action: { label: t('goToCart'), onClick: openCart } })
  }
}
