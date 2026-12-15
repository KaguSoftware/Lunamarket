import 'server-only'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { Brand, Category } from '@/lib/types'
import { mockBrands, mockCategories } from './mock'

export async function getCategories(): Promise<Category[]> {
  if (!hasSupabase) return [...mockCategories].sort((a, b) => a.position - b.position)
  const { data, error } = await (await createServerSupabase()).from('categories').select('*').order('position')
  if (error) throw error
  return data as Category[]
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  if (!hasSupabase) return mockCategories.find((c) => c.slug === slug) ?? null
  const { data, error } = await (await createServerSupabase()).from('categories').select('*').eq('slug', slug).maybeSingle()
  if (error) throw error
  return data as Category | null
}

export async function getBrands(): Promise<Brand[]> {
  if (!hasSupabase) return [...mockBrands].sort((a, b) => a.name.localeCompare(b.name))
  const { data, error } = await (await createServerSupabase()).from('brands').select('*').order('name')
  if (error) throw error
  return data as Brand[]
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  if (!hasSupabase) return mockBrands.find((b) => b.slug === slug) ?? null
  const { data, error } = await (await createServerSupabase()).from('brands').select('*').eq('slug', slug).maybeSingle()
  if (error) throw error
  return data as Brand | null
}
