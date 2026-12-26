import 'server-only'
import { z } from 'zod'
import { hasSupabase, supabaseUrl } from '@/lib/supabase/env'

const storagePrefix = `${supabaseUrl}/storage/v1/object/public/product-images/`
// Photos must come from our own bucket (or the bundled sample images). In mock mode uploads arrive as small data URLs.
const isOwnImage = (url: string) =>
  url.startsWith('/mock/') || url.startsWith('/brand/') || url.startsWith('/products/') ||
  (hasSupabase ? url.startsWith(storagePrefix) : url.startsWith('data:image/webp;base64,'))

export const imageUrl = z.string().max(hasSupabase ? 1000 : 1_500_000).refine(isOwnImage)
