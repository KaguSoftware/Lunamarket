'use server'

import { z } from 'zod'
import * as store from '@/lib/data/admin-mock-store'
import { mockCategories } from '@/lib/data/mock'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { Localized } from '@/lib/types'
import { assertAdmin, refreshShop, type ActionResult } from '../../_lib/guard'
import { imageUrl } from '../../_lib/images'
import { keepTranslations } from '../../_lib/translations'

const optional = (max: number) => z.string().trim().max(max).optional().transform((v) => v || undefined)
const categorySchema = z.object({
  // fr/fa are only used when "undo delete" creates the category again; updates take them from the stored row.
  name: z.object({ tr: z.string().trim().min(1).max(100), en: optional(100), fr: optional(400), fa: optional(400) }),
  image_url: imageUrl.nullable(),
})
const brandSchema = z.object({ name: z.string().trim().min(1).max(100), logo_url: imageUrl.nullable() })
const id = z.guid()

/** Number of products still using a category or brand (deleting is blocked while it's above 0). */
async function usage(column: 'category_id' | 'brand_id', value: string) {
  const { count, error } = await (await createServerSupabase()).from('products').select('id', { count: 'exact', head: true }).eq(column, value)
  if (error) throw error
  return count ?? 0
}

export async function saveCategory(input: z.input<typeof categorySchema>, cid?: string): Promise<ActionResult> {
  await assertAdmin()
  const parsed = categorySchema.safeParse(input)
  if (!parsed.success || (cid !== undefined && !id.safeParse(cid).success)) return { ok: false, error: 'invalid' }
  const sb = hasSupabase ? await createServerSupabase() : null

  let current: Localized | undefined
  if (cid) {
    if (sb) {
      const { data, error } = await sb.from('categories').select('name').eq('id', cid).single()
      if (error) return { ok: false, error: 'db' }
      current = data.name as Localized
    } else current = mockCategories.find((c) => c.id === cid)?.name
  }
  const row = { ...parsed.data, name: keepTranslations(parsed.data.name, current ?? parsed.data.name) }

  if (!sb) store.saveCategory(row, cid)
  else {
    let error
    if (cid) ({ error } = await sb.from('categories').update(row).eq('id', cid))
    else {
      // New categories go to the end of the list.
      const { data: last } = await sb.from('categories').select('position').order('position', { ascending: false }).limit(1).maybeSingle()
      ;({ error } = await sb.from('categories').insert({ ...row, position: (last?.position ?? 0) + 1 }))
    }
    if (error) return { ok: false, error: 'db' }
  }
  refreshShop('categories', 'products')
  return { ok: true, data: undefined }
}

export async function deleteCategory(cid: string): Promise<ActionResult> {
  await assertAdmin()
  if (!id.safeParse(cid).success) return { ok: false, error: 'invalid' }
  if (!hasSupabase) {
    if (store.deleteCategory(cid)) return { ok: false, error: 'in_use' }
  } else {
    if (await usage('category_id', cid)) return { ok: false, error: 'in_use' }
    const { error } = await (await createServerSupabase()).from('categories').delete().eq('id', cid)
    if (error) return { ok: false, error: 'db' }
  }
  refreshShop('categories', 'products')
  return { ok: true, data: undefined }
}

export async function reorderCategories(ids: string[]): Promise<ActionResult> {
  await assertAdmin()
  const parsed = z.array(id).max(500).safeParse(ids)
  if (!parsed.success) return { ok: false, error: 'invalid' }
  if (!hasSupabase) store.reorderCategories(parsed.data)
  else {
    const sb = await createServerSupabase()
    const results = await Promise.all(parsed.data.map((cid, i) => sb.from('categories').update({ position: i + 1 }).eq('id', cid)))
    if (results.some((r) => r.error)) return { ok: false, error: 'db' }
  }
  refreshShop('categories')
  return { ok: true, data: undefined }
}

export async function saveBrand(input: z.input<typeof brandSchema>, bid?: string): Promise<ActionResult> {
  await assertAdmin()
  const parsed = brandSchema.safeParse(input)
  if (!parsed.success || (bid !== undefined && !id.safeParse(bid).success)) return { ok: false, error: 'invalid' }
  if (!hasSupabase) store.saveBrand(parsed.data, bid)
  else {
    const sb = await createServerSupabase()
    const { error } = bid ? await sb.from('brands').update(parsed.data).eq('id', bid) : await sb.from('brands').insert(parsed.data)
    if (error) return { ok: false, error: 'db' }
  }
  refreshShop('brands', 'products')
  return { ok: true, data: undefined }
}

export async function deleteBrand(bid: string): Promise<ActionResult> {
  await assertAdmin()
  if (!id.safeParse(bid).success) return { ok: false, error: 'invalid' }
  if (!hasSupabase) {
    if (store.deleteBrand(bid)) return { ok: false, error: 'in_use' }
  } else {
    if (await usage('brand_id', bid)) return { ok: false, error: 'in_use' }
    const { error } = await (await createServerSupabase()).from('brands').delete().eq('id', bid)
    if (error) return { ok: false, error: 'db' }
  }
  refreshShop('brands', 'products')
  return { ok: true, data: undefined }
}
