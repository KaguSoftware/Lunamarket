import 'server-only'
import type { Brand, Category, Localized, OrderStatus, Product, SiteSettings } from '@/lib/types'
import { mockBrands, mockCategories, mockOrders, mockProducts, mockSettings } from './mock'

// shortcut: in mock mode (no Supabase keys) admin writes mutate the shared in-memory mock arrays, so the admin
// and the shop both show the change until the dev server restarts. Real writes go to Supabase once keys exist.

export type ProductInput = Omit<Product, 'id' | 'slug' | 'created_at' | 'images'> & { images: string[] }
export type CategoryInput = { name: Localized; image_url: string | null }
export type BrandInput = { name: string; logo_url: string | null }

// Same rules as public.slugify() in the migration, with the same uniqueness suffixes.
const slugify = (txt: string) =>
  txt.replace(/[ğĞüÜşŞıİöÖçÇ]/g, (c) => 'gGuUsSiIoOcC'['ğĞüÜşŞıİöÖçÇ'.indexOf(c)]).toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item'
function uniqueSlug(list: { id: string; slug: string }[], name: string, id: string) {
  const base = slugify(name)
  let slug = base
  for (let n = 2; list.some((x) => x.slug === slug && x.id !== id); n++) slug = `${base}-${n}`
  return slug
}

export function saveProduct(input: ProductInput, id?: string) {
  const existing = id ? mockProducts.find((p) => p.id === id) : undefined
  if (id && !existing) throw new Error('not_found')
  const pid = existing?.id ?? crypto.randomUUID()
  const slug = existing && existing.name.tr === input.name.tr ? existing.slug : uniqueSlug(mockProducts, input.name.tr, pid)
  const images = input.images.map((url, position) => ({ id: crypto.randomUUID(), url, position, alt: input.name.tr }))
  const product: Product = { ...input, id: pid, slug, images, created_at: existing?.created_at ?? new Date().toISOString() }
  if (existing) Object.assign(existing, product)
  else mockProducts.push(product)
  return { id: pid, slug }
}

export function deleteProduct(id: string) {
  const i = mockProducts.findIndex((p) => p.id === id)
  if (i >= 0) mockProducts.splice(i, 1)
}

const productCount = (key: 'category_id' | 'brand_id', id: string) => mockProducts.filter((p) => p[key] === id).length

export function saveCategory(input: CategoryInput, id?: string) {
  const existing = id ? mockCategories.find((c) => c.id === id) : undefined
  if (id && !existing) throw new Error('not_found')
  if (existing) {
    if (existing.name.tr !== input.name.tr) existing.slug = uniqueSlug(mockCategories, input.name.tr, existing.id)
    Object.assign(existing, input)
    return existing.id
  }
  const cid = crypto.randomUUID()
  const position = Math.max(0, ...mockCategories.map((c) => c.position)) + 1
  mockCategories.push({ ...input, id: cid, slug: uniqueSlug(mockCategories, input.name.tr, cid), position } satisfies Category)
  return cid
}

/** Returns the number of products still in it; deletes only when that is 0. */
export function deleteCategory(id: string) {
  const count = productCount('category_id', id)
  if (!count) {
    const i = mockCategories.findIndex((c) => c.id === id)
    if (i >= 0) mockCategories.splice(i, 1)
  }
  return count
}

export function reorderCategories(ids: string[]) {
  ids.forEach((id, i) => {
    const c = mockCategories.find((x) => x.id === id)
    if (c) c.position = i + 1
  })
}

export function saveBrand(input: BrandInput, id?: string) {
  const existing = id ? mockBrands.find((b) => b.id === id) : undefined
  if (id && !existing) throw new Error('not_found')
  if (existing) {
    if (existing.name !== input.name) existing.slug = uniqueSlug(mockBrands, input.name, existing.id)
    Object.assign(existing, input)
    return existing.id
  }
  const bid = crypto.randomUUID()
  mockBrands.push({ ...input, id: bid, slug: uniqueSlug(mockBrands, input.name, bid) } satisfies Brand)
  return bid
}

export function deleteBrand(id: string) {
  const count = productCount('brand_id', id)
  if (!count) {
    const i = mockBrands.findIndex((b) => b.id === id)
    if (i >= 0) mockBrands.splice(i, 1)
  }
  return count
}

/** Moves the order only when its current status is one of `from`. Returns whether it changed. */
export function setOrderStatus(id: string, to: OrderStatus, from: OrderStatus[]) {
  const order = mockOrders.find((o) => o.id === id)
  if (!order || !from.includes(order.status)) return false
  order.status = to
  return true
}

/** Mock twin of public.cancel_order: cancels a paid/preparing order and puts its items back in stock. */
export function cancelOrder(id: string) {
  const order = mockOrders.find((o) => o.id === id)
  if (!order || !['paid', 'preparing'].includes(order.status)) return false
  order.status = 'cancelled'
  for (const i of order.items) {
    const p = mockProducts.find((x) => x.id === i.product_id)
    if (p) p.stock += i.qty
  }
  return true
}

export function saveSettings(input: Partial<SiteSettings>) {
  Object.assign(mockSettings, input)
}
