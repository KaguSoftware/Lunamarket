'use client'

import { useSyncExternalStore } from 'react'

// Client cart: product ids, chosen type and quantities only. Prices are always read on the server.
// A line is identified by product + type (`option`, the type's Turkish label).
export type CartItem = { productId: string; qty: number; option?: string }
const same = (i: CartItem, productId: string, option?: string) => i.productId === productId && i.option === option
export const cartKey = (i: Pick<CartItem, 'productId' | 'option'>) => JSON.stringify([i.productId, i.option ?? null])

const KEY = 'lm_cart'
const MAX_QTY = 99
const EMPTY: CartItem[] = []
const listeners = new Set<() => void>()
let cache: { raw: string | null; items: CartItem[] } = { raw: null, items: EMPTY }

function parse(raw: string | null): CartItem[] {
  try {
    const data: unknown = JSON.parse(raw ?? '[]')
    if (!Array.isArray(data)) return EMPTY
    return data.filter(
      (i): i is CartItem => typeof i?.productId === 'string' && Number.isInteger(i?.qty) && i.qty > 0,
    ).map((i) => ({
      productId: i.productId, qty: Math.min(i.qty, MAX_QTY),
      ...(typeof i.option === 'string' && i.option ? { option: i.option } : {}),
    }))
  } catch {
    return EMPTY
  }
}

// Same raw string → same array, so useSyncExternalStore sees a stable snapshot.
function read(): CartItem[] {
  let raw: string | null = null
  try {
    raw = localStorage.getItem(KEY)
  } catch {}
  if (raw !== cache.raw) cache = { raw, items: parse(raw) }
  return cache.items
}

function write(items: CartItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {}
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => (e.key === KEY || e.key === null) && listener()
  window.addEventListener('storage', onStorage) // other tabs
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

const clamp = (qty: number) => Math.min(Math.max(Math.trunc(qty), 0), MAX_QTY)

const actions = {
  add(productId: string, qty = 1, option?: string) {
    const items = read()
    const found = items.find((i) => same(i, productId, option))
    write(found
      ? items.map((i) => (i === found ? { ...i, qty: clamp(i.qty + qty) || 1 } : i))
      : [...items, { productId, qty: clamp(qty) || 1, ...(option ? { option } : {}) }])
  },
  setQty(productId: string, qty: number, option?: string) {
    const n = clamp(qty)
    write(n === 0 ? read().filter((i) => !same(i, productId, option)) : read().map((i) => (same(i, productId, option) ? { ...i, qty: n } : i)))
  },
  remove(productId: string, option?: string) {
    write(read().filter((i) => !same(i, productId, option)))
  },
  clear() {
    write([])
  },
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY)
  return { items, ...actions, count: items.reduce((sum, i) => sum + i.qty, 0) }
}
