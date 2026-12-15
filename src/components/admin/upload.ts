'use client'

import { createBrowserSupabase } from '@/lib/supabase/client'
import { hasSupabase } from '@/lib/supabase/env'

/** Shrinks a photo so its longest side is at most `max` px and re-encodes it as WebP. */
async function toWebp(file: File, max: number, quality: number) {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', quality))
  if (!blob) throw new Error('encode_failed')
  return blob
}

/**
 * Uploads one photo to the public 'product-images' bucket (admins only, enforced by storage policies) and
 * returns its public URL. folder: 'products' | 'categories' | 'brands'.
 */
export async function uploadImage(file: File, folder: string) {
  if (!hasSupabase) {
    // shortcut: no storage without keys, so mock mode keeps a small data URL in memory instead.
    const blob = await toWebp(file, 600, 0.6)
    if (blob.size > 300_000) throw new Error('too_large')
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(String(reader.result))
      reader.onerror = reject
      reader.readAsDataURL(blob)
    })
  }
  const blob = await toWebp(file, 1600, 0.85)
  const bucket = createBrowserSupabase().storage.from('product-images')
  const path = `${folder}/${crypto.randomUUID()}.webp`
  const { error } = await bucket.upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' })
  if (error) throw error
  return bucket.getPublicUrl(path).data.publicUrl
}
