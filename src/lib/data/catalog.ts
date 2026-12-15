import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { hasSupabase } from '@/lib/supabase/env'
import { createPublicSupabase } from '@/lib/supabase/public'
import type { Brand, Category } from '@/lib/types'
import { mockBrands, mockCategories } from './mock'

// Cached public reads; admin writes updateTag() these via refreshShop(). 'hours' is only the fallback lifetime.
function tag(t: 'categories' | 'brands') {
  cacheTag(t)
  cacheLife('hours')
}

export async function getCategories(): Promise<Category[]> {
  'use cache'
  tag('categories')
  if (!hasSupabase) return [...mockCategories].sort((a, b) => a.position - b.position)
  const { data, error } = await createPublicSupabase().from('categories').select('*').order('position')
  if (error) throw error
  return data as Category[]
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  'use cache'
  tag('categories')
  if (!hasSupabase) return mockCategories.find((c) => c.slug === slug) ?? null
  const { data, error } = await createPublicSupabase().from('categories').select('*').eq('slug', slug).maybeSingle()
  if (error) throw error
  return data as Category | null
}

export async function getBrands(): Promise<Brand[]> {
  'use cache'
  tag('brands')
  if (!hasSupabase) return [...mockBrands].sort((a, b) => a.name.localeCompare(b.name))
  const { data, error } = await createPublicSupabase().from('brands').select('*').order('name')
  if (error) throw error
  return data as Brand[]
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  'use cache'
  tag('brands')
  if (!hasSupabase) return mockBrands.find((b) => b.slug === slug) ?? null
  const { data, error } = await createPublicSupabase().from('brands').select('*').eq('slug', slug).maybeSingle()
  if (error) throw error
  return data as Brand | null
}
