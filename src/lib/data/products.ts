import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { fold } from '@/lib/fold'
import { hasSupabase } from '@/lib/supabase/env'
import { createPublicSupabase } from '@/lib/supabase/public'
import { createServerSupabase } from '@/lib/supabase/server'
import type { Brand, Category, Product, ProductFilter, ProductImage, ProductWithRelations } from '@/lib/types'
import { mockBrands, mockCategories, mockProducts } from './mock'
import { searchWords, wordForms } from './util'

type Row = Omit<ProductWithRelations, 'images'> & { images: ProductImage[] | null }
const toProduct = (r: Row): ProductWithRelations => ({ ...r, images: [...(r.images ?? [])].sort((a, b) => a.position - b.position) })
const withRelations = (p: Product): ProductWithRelations => ({
  ...p,
  brand: mockBrands.find((b) => b.id === p.brand_id) ?? null,
  category: mockCategories.find((c) => c.id === p.category_id) ?? null,
})

function mockList(f: ProductFilter, includeInactive: boolean) {
  const words = searchWords(f.q).map((w) => wordForms(w).map(fold))
  // Name, brand and category in every language.
  const matches = (p: ProductWithRelations) => {
    const text = fold([...Object.values(p.name), p.brand?.name, ...Object.values(p.category?.name ?? {})].join(' '))
    return words.every((forms) => forms.some((form) => text.includes(form)))
  }
  const list = mockProducts
    .map(withRelations)
    .filter((p) => (includeInactive || p.active) && (!f.inStock || p.stock > 0))
    .filter((p) => !f.categorySlug || p.category?.slug === f.categorySlug)
    .filter((p) => !f.brandSlug || p.brand?.slug === f.brandSlug)
    .filter(matches)
  const by = f.sort === 'price_asc' ? (a: Product, b: Product) => a.price_kurus - b.price_kurus
    : f.sort === 'price_desc' ? (a: Product, b: Product) => b.price_kurus - a.price_kurus
    : (a: Product, b: Product) => b.created_at.localeCompare(a.created_at)
  return list.sort(by)
}

const SELECT = '*, images:product_images(*), brand:brands(*), category:categories(*)'

// Public reads are cached and keyed by their (serializable) arguments. Admin writes call
// refreshShop('products' | 'categories' | 'brands'), which updateTag()s these entries; lists embed
// brand and category rows, so they carry those tags too. 'hours' is only the fallback lifetime.
function tagCatalog() {
  cacheTag('products', 'categories', 'brands')
  cacheLife('hours')
}

// The public (cookie-less) client for cached shop reads, the session client for admin reads so RLS sees the admin.
async function dbList(f: ProductFilter, includeInactive: boolean) {
  const sb = includeInactive ? await createServerSupabase() : createPublicSupabase()
  // !inner makes the slug filters below drop non-matching products instead of nulling the relation.
  const select = `*, images:product_images(*), brand:brands${f.brandSlug ? '!inner' : ''}(*), category:categories${f.categorySlug ? '!inner' : ''}(*)`
  let query = sb.from('products').select(select)
  if (!includeInactive) query = query.eq('active', true)
  if (f.inStock) query = query.gt('stock', 0)
  if (f.categorySlug) query = query.eq('category.slug', f.categorySlug)
  if (f.brandSlug) query = query.eq('brand.slug', f.brandSlug)
  const words = searchWords(f.q)
  if (words.length) {
    // PostgREST can't OR a product's columns with its brand's and category's, so their ids are matched here first.
    const [brands, categories] = await Promise.all([sb.from('brands').select('id, name'), sb.from('categories').select('id, name')])
    if (brands.error || categories.error) throw brands.error ?? categories.error
    // One or() per word; PostgREST ANDs them.
    for (const word of words) {
      const forms = wordForms(word)
      const found = (name: string) => forms.some((form) => fold(name).includes(fold(form)))
      const brandIds = (brands.data as Pick<Brand, 'id' | 'name'>[]).filter((b) => found(b.name)).map((b) => b.id)
      const categoryIds = (categories.data as Pick<Category, 'id' | 'name'>[]).filter((c) => found(Object.values(c.name).join(' '))).map((c) => c.id)
      query = query.or([
        ...forms.flatMap((form) => {
          // Postgres doesn't pair Turkish İ/ı with I/i, so those letters match any one character. Persian is stored with ی and ک.
          const latin = form.replace(/[ıİI]/g, '_')
          const persian = form.replace(/[يى]/g, 'ی').replace(/ك/g, 'ک')
          return [`name->>tr.ilike.%${latin}%`, `name->>en.ilike.%${latin}%`, `name->>fr.ilike.%${form}%`, `name->>fa.ilike.%${persian}%`]
        }),
        ...(brandIds.length ? [`brand_id.in.(${brandIds.join(',')})`] : []),
        ...(categoryIds.length ? [`category_id.in.(${categoryIds.join(',')})`] : []),
      ].join(','))
    }
  }
  query = f.sort === 'price_asc' ? query.order('price_kurus') : f.sort === 'price_desc' ? query.order('price_kurus', { ascending: false }) : query.order('created_at', { ascending: false })
  const { data, error } = await query
  if (error) throw error
  return (data as unknown as Row[]).map(toProduct)
}

export async function getProducts(filter: ProductFilter = {}): Promise<ProductWithRelations[]> {
  'use cache'
  tagCatalog()
  return hasSupabase ? dbList(filter, false) : mockList(filter, false)
}

export async function getProductBySlug(slug: string): Promise<ProductWithRelations | null> {
  'use cache'
  tagCatalog()
  if (!hasSupabase) return mockList({}, false).find((p) => p.slug === slug) ?? null
  const { data, error } = await createPublicSupabase()
    .from('products').select(SELECT)
    .eq('slug', slug).eq('active', true).maybeSingle()
  if (error) throw error
  return data ? toProduct(data as unknown as Row) : null
}

// Admin variants include inactive products. Row-level security still applies, so they only return
// inactive rows to a signed-in admin; the admin pages must also guard access on the server.
export async function getAllProductsAdmin(filter: ProductFilter = {}): Promise<ProductWithRelations[]> {
  return hasSupabase ? dbList(filter, true) : mockList(filter, true)
}

export async function getProductByIdAdmin(id: string): Promise<ProductWithRelations | null> {
  if (!hasSupabase) return mockList({}, true).find((p) => p.id === id) ?? null
  const { data, error } = await (await createServerSupabase())
    .from('products').select(SELECT)
    .eq('id', id).maybeSingle()
  if (error) throw error
  return data ? toProduct(data as unknown as Row) : null
}
