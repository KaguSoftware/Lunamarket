'use server'

import { z } from 'zod'
import * as store from '@/lib/data/admin-mock-store'
import { mockProducts } from '@/lib/data/mock'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { Product } from '@/lib/types'
import { assertAdmin, refreshShop, type ActionResult } from '../../_lib/guard'
import { imageUrl } from '../../_lib/images'
import { keepTranslations } from '../../_lib/translations'

const text = (max: number) => z.string().trim().max(max)
const optionalText = (max: number) => text(max).optional().transform((v) => v || undefined)

// fr/fa are only used when a product is created again by "undo delete"; updates take them from the stored row.
const localized = (tr: z.ZodString, max: number) => z.object({ tr, en: optionalText(max), fr: optionalText(max * 4), fa: optionalText(max * 4) })

const productSchema = z
  .object({
    name: localized(text(200).min(1), 200),
    description: localized(text(5000), 5000),
    // A type is identified by its Turkish label, so no two may be the same.
    options: z.array(localized(text(100).min(1), 100)).max(20)
      .refine((list) => new Set(list.map((o) => o.tr.toLocaleLowerCase('tr-TR'))).size === list.length),
    price_kurus: z.int().min(1).max(10_000_000),
    compare_at_kurus: z.int().min(1).max(10_000_000).nullable(),
    stock: z.int().min(0).max(1_000_000),
    active: z.boolean(),
    brand_id: z.guid().nullable(),
    category_id: z.guid().nullable(),
    images: z.array(imageUrl).max(12),
  })
  .refine((p) => p.compare_at_kurus === null || p.compare_at_kurus > p.price_kurus)

export type ProductForm = z.input<typeof productSchema>
type Stored = Pick<Product, 'name' | 'description' | 'options'>

/** Creates (no id) or updates a product. The id only says which product; slugs are made by the database. */
export async function saveProduct(input: ProductForm, id?: string): Promise<ActionResult<{ id: string; slug: string }>> {
  await assertAdmin()
  const parsed = productSchema.safeParse(input)
  const pid = id === undefined ? undefined : z.guid().safeParse(id).data
  if (!parsed.success || (id !== undefined && !pid)) return { ok: false, error: 'invalid' }
  const { images, ...fields } = parsed.data
  const sb = hasSupabase ? await createServerSupabase() : null

  let current: Stored | undefined
  if (pid) {
    if (sb) {
      const { data, error } = await sb.from('products').select('name, description, options').eq('id', pid).single()
      if (error) return { ok: false, error: 'db' }
      current = data as Stored
    } else current = mockProducts.find((p) => p.id === pid)
  }
  const row = {
    ...fields,
    name: keepTranslations(fields.name, current ? current.name : fields.name),
    description: keepTranslations(fields.description, current ? current.description : fields.description),
    options: fields.options.map((o) => keepTranslations(o, current ? current.options?.find((x) => x.tr.trim() === o.tr) : o)),
  }

  let saved: { id: string; slug: string }
  if (!sb) {
    saved = store.saveProduct({ ...row, images }, pid)
  } else {
    const query = pid ? sb.from('products').update(row).eq('id', pid) : sb.from('products').insert(row)
    const { data, error } = await query.select('id, slug').single()
    if (error || !data) return { ok: false, error: 'db' }
    saved = data
    // shortcut: photos are replaced in two calls, not one transaction; a failure in between leaves the product without
    // photos (the editor still holds them, so saving again fixes it). Move into an RPC if this ever bites.
    const del = await sb.from('product_images').delete().eq('product_id', saved.id)
    const ins = images.length
      ? await sb.from('product_images').insert(images.map((url, position) => ({ product_id: saved.id, url, position, alt: row.name.tr })))
      : { error: null }
    if (del.error || ins.error) return { ok: false, error: 'db' }
  }
  refreshShop('products', 'categories', 'brands')
  return { ok: true, data: saved }
}

// Undo re-creates the product through saveProduct (new id), so the client never chooses an id.
// shortcut: storage files of deleted products are kept (that is what makes undo possible); add a cleanup job if storage grows.
// Returns the stored texts, so undo can put back the French and Persian the editor never sees.
export async function deleteProduct(id: string): Promise<ActionResult<Stored | undefined>> {
  await assertAdmin()
  const pid = z.guid().safeParse(id).data
  if (!pid) return { ok: false, error: 'invalid' }
  let stored: Stored | undefined
  if (!hasSupabase) {
    const p = mockProducts.find((x) => x.id === pid)
    stored = p && { name: p.name, description: p.description, options: p.options ?? [] }
    store.deleteProduct(pid)
  } else {
    const { data, error } = await (await createServerSupabase()).from('products').delete().eq('id', pid).select('name, description, options').maybeSingle()
    if (error) return { ok: false, error: 'db' }
    stored = (data as Stored | null) ?? undefined
  }
  refreshShop('products', 'categories', 'brands')
  return { ok: true, data: stored }
}
