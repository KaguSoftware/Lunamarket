import 'server-only'
import type { Localized } from '@/lib/types'

/**
 * The admin only edits Turkish and English. French and Persian are carried over from `stored`,
 * unless the Turkish text changed: then they are stale and dropped, so the shop falls back.
 */
export function keepTranslations({ tr, en }: Localized, stored?: Localized | null): Localized {
  const same = stored?.tr.trim() === tr
  return { tr, ...(en ? { en } : {}), ...(same && stored.fr ? { fr: stored.fr } : {}), ...(same && stored.fa ? { fa: stored.fa } : {}) }
}
