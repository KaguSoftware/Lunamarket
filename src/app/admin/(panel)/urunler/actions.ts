'use server'

import { z } from 'zod'
import * as store from '@/lib/data/admin-mock-store'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import { assertAdmin, refreshShop, type ActionResult } from '../../_lib/guard'
import { imageUrl } from '../../_lib/images'

const text = (max: number) => z.string().trim().max(max)
const optionalText = (max: number) => text(max).optional().transform((v) => v || undefined)

const productSchema = z
  .object({
    name: z.object({ tr: text(200).min(1), en: optionalText(200) }),
    description: z.object({ tr: text(5000), en: optionalText(5000) }),
    price_kurus: z.int().min(1).max(100_000_000),
    compare_at_kurus: z.int().min(1).max(100_000_000).nullable(),
    stock: z.int().min(0).max(1_000_000),
    active: z.boolean(),
    brand_id: z.guid().nullable(),
    category_id: z.guid().nullable(),
    images: z.array(imageUrl).max(12),
  })
  .refine((p) => p.compare_at_kurus === null || p.compare_at_kurus > p.price_kurus)

export type ProductForm = z.input<typeof productSchema>

/** Creates (no id) or updates a product. The id only says which product; slugs are made by the database. */
export async function saveProduct(input: ProductForm, id?: string): Promise<ActionResult<{ id: string; slug: string }>> {
  await assertAdmin()
  const parsed = productSchema.safeParse(input)
  const pid = id === undefined ? undefined : z.guid().safeParse(id).data
  if (!parsed.success || (id !== undefined && !pid)) return { ok: false, error: 'invalid' }
  const { images, ...row } = parsed.data

  let saved: { id: string; slug: string }
  if (!hasSupabase) {
    saved = store.saveProduct(parsed.data, pid)
  } else {
    const sb = await createServerSupabase()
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
export async function deleteProduct(id: string): Promise<ActionResult> {
  await assertAdmin()
  const pid = z.guid().safeParse(id).data
  if (!pid) return { ok: false, error: 'invalid' }
  if (!hasSupabase) store.deleteProduct(pid)
  else {
    const { error } = await (await createServerSupabase()).from('products').delete().eq('id', pid)
    if (error) return { ok: false, error: 'db' }
  }
  refreshShop('products', 'categories', 'brands')
  return { ok: true, data: undefined }
}
