// Domain types: single source of truth (see docs/ARCHITECTURE.md). Money is integer kuruş.
export type Locale = 'tr' | 'en' | 'fr' | 'fa'
export type Localized = { tr: string; en?: string; fr?: string; fa?: string }
export type Brand = { id: string; slug: string; name: string; logo_url: string | null }
export type Category = { id: string; slug: string; name: Localized; image_url: string | null; position: number }
export type ProductImage = { id: string; url: string; position: number; alt: string | null }
export type Product = {
  id: string; slug: string; name: Localized; description: Localized
  price_kurus: number; compare_at_kurus: number | null; stock: number; active: boolean
  brand_id: string | null; category_id: string | null; images: ProductImage[]; created_at: string
  // Types the buyer must pick from (scent, number...). They share the price and the stock. A type is identified by its Turkish label.
  options?: Localized[]
}
export type OrderStatus = 'pending_payment' | 'paid' | 'preparing' | 'shipped' | 'delivered' | 'cancelled' | 'failed'
export type Address = { full_name: string; phone: string; city: string; district: string; line: string; postal_code?: string }
export type OrderItem = { product_id: string; name: string; price_kurus: number; qty: number; image_url: string | null; option?: string | null /* chosen type, Turkish label */ }
export type Order = {
  id: string; number: string; user_id: string | null; email: string; status: OrderStatus
  subtotal_kurus: number; shipping_kurus: number; total_kurus: number
  address: Address; items: OrderItem[]; iyzico_token: string | null; iyzico_payment_id: string | null; created_at: string
}
export type Profile = { id: string; full_name: string | null; phone: string | null; role: 'customer' | 'admin' }
export type SiteSettings = {
  bb_enabled: boolean; bb_discount_percent: number; bb_text: Localized
  contact_phone: string; contact_email: string; shipping_flat_kurus: number; free_shipping_over_kurus: number
  bb_popup_seconds: number // browsing time before the BB popup
  bank_info: string // shown in the footer when filled
  wheel_enabled: boolean; wheel_slices: WheelSlice[] // 3 to 10 slices
}
export type WheelSlice = { label: Localized; chance: 'low' | 'normal' | 'high' }

// Added by the data layer.
export type ProductFilter = {
  categorySlug?: string; brandSlug?: string
  q?: string // matches the name in any language, case-insensitive
  sort?: 'new' | 'price_asc' | 'price_desc'
  inStock?: boolean
}
export type ProductWithRelations = Product & { brand: Brand | null; category: Category | null }
export type OrderFilter = { status?: OrderStatus; q?: string /* order number or email */; limit?: number }
// pendingOrders = paid or preparing, i.e. orders the owner still has to ship. needsAction = paid in iyzico but the order is still pending.
export type DashboardStats = { ordersToday: number; revenueTodayKurus: number; lowStock: number; pendingOrders: number; needsAction: number }
