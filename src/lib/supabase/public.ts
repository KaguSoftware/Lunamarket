import 'server-only'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { supabaseAnonKey, supabaseUrl } from './env'

// Cookie-less anon client for public catalog reads inside 'use cache' (cookies() is not allowed there).
// RLS lets anon read active products, images, categories, brands and site settings.
let client: SupabaseClient | undefined
export const createPublicSupabase = () =>
  (client ??= createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false, autoRefreshToken: false } }))
