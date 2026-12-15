import 'server-only'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { AccountAddress } from './shared'

// Needs addresses.is_default (boolean, one true per user): see the SQL in the accounts report; not in the init migration yet.
const COLS = 'id, label, full_name, phone, city, district, line, postal_code, is_default'

// shortcut: mock data for the UI review only; mutations are disabled in mock mode
const mockAddresses: AccountAddress[] = [
  { id: '00000000-0000-4000-8000-0000000000b1', label: 'Ev', full_name: 'Ayşe Yılmaz', phone: '+90 532 000 00 00', city: 'İstanbul', district: 'Kadıköy', line: 'Örnek Mah. Deneme Sok. No: 1 D: 2', postal_code: '34710', is_default: true },
  { id: '00000000-0000-4000-8000-0000000000b2', label: 'İş', full_name: 'Ayşe Yılmaz', phone: '+90 532 000 00 00', city: 'Ankara', district: 'Çankaya', line: 'Kızılay Mah. Ofis Cad. No: 12 Kat: 3', postal_code: null, is_default: false },
]

export async function getAddresses(userId: string): Promise<AccountAddress[]> {
  if (!hasSupabase) return mockAddresses
  const { data, error } = await (await createServerSupabase())
    .from('addresses').select(COLS).eq('user_id', userId).order('is_default', { ascending: false }).order('id')
  if (error) throw error
  return data as AccountAddress[]
}

export async function getProfile(userId: string): Promise<{ full_name: string | null; phone: string | null }> {
  if (!hasSupabase) return { full_name: 'Ayşe Yılmaz', phone: '+90 532 000 00 00' }
  const { data, error } = await (await createServerSupabase()).from('profiles').select('full_name, phone').eq('id', userId).single()
  if (error) throw error
  return data
}
