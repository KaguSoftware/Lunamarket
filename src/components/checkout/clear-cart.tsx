'use client'

import { useEffect } from 'react'
import { useCart } from '@/lib/cart'

/** sessionStorage: the half-filled checkout form (see checkout-form). */
export const DRAFT_KEY = 'lm_checkout'

// Rendered only on a confirmed (paid) result, so a failed payment keeps the cart and the typed details for a retry.
export function ClearCart() {
  const { clear } = useCart()
  useEffect(() => {
    clear()
    try {
      sessionStorage.removeItem(DRAFT_KEY)
    } catch {}
  }, [clear])
  return null
}
