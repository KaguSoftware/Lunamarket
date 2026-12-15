'use client'

import { useEffect } from 'react'
import { useCart } from '@/lib/cart'

// Rendered only on a confirmed (paid) result, so a failed payment keeps the cart for a retry.
export function ClearCart() {
  const { clear } = useCart()
  useEffect(() => {
    clear()
  }, [clear])
  return null
}
