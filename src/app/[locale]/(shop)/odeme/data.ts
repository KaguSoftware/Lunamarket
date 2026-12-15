import 'server-only'
import { mockProducts } from '@/lib/data/mock'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { Product, ProductImage, SiteSettings } from '@/lib/types'

// Active products by id, for the summary and the shipping estimate. Prices here are display only:
// create_pending_order re-prices everything inside the database.
export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  if (!ids.length) return []
  if (!hasSupabase) return mockProducts.filter((p) => p.active && ids.includes(p.id))
  const { data, error } = await (await createServerSupabase())
    .from('products').select('*, images:product_images(*)').in('id', ids).eq('active', true)
  if (error) throw error
  return (data as (Product & { images: ProductImage[] | null })[]).map((p) => ({
    ...p, images: [...(p.images ?? [])].sort((a, b) => a.position - b.position),
  }))
}

// Mirrors the rule inside create_pending_order exactly (it rejects any other value with shipping_mismatch).
export const shippingFor = (subtotal: number, s: Pick<SiteSettings, 'shipping_flat_kurus' | 'free_shipping_over_kurus'>) =>
  s.free_shipping_over_kurus > 0 && subtotal >= s.free_shipping_over_kurus ? 0 : s.shipping_flat_kurus

// Signed-in customers' and guests' last order number, so /odeme/sonuc only reveals an order to whoever placed it.
export const ORDER_COOKIE = 'lm_last_order'

// Localized result URL (Turkish has no prefix, see localePrefix 'as-needed').
export const resultPath = (locale: string, number: string) =>
  `${locale === 'tr' ? '' : `/${locale}`}/odeme/sonuc?no=${encodeURIComponent(number)}`
