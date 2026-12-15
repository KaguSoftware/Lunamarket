'use client'

import { useSyncExternalStore } from 'react'

// The admin runs on admin.<domain>; the shop is the same host without "admin.".
const shopOrigin = () => `${location.protocol}//${location.host.replace(/^admin\./, '')}`
const noop = () => () => {}

export const useShopOrigin = () => useSyncExternalStore(noop, shopOrigin, () => '')
export const shopUrl = (path = '/') => `${shopOrigin()}${path}`
// shortcut: assumes the storefront product page lives at /urun/<slug>; update if the shop uses another path.
export const productPath = (slug: string) => `/urun/${slug}`
