'use client'

import { useSyncExternalStore } from 'react'
import { useTranslations } from 'next-intl'
import { CloseIcon } from '@/components/icons'
import { BBCoin } from '@/components/brand/bb-coin'
import { Link } from '@/i18n/navigation'

const KEY = 'lm_bb_float_hidden'
const listeners = new Set<() => void>()
const subscribe = (l: () => void) => (listeners.add(l), () => void listeners.delete(l))
const hidden = () => {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/** Small spinning BB coin on the inline-end edge, linking to the BB section. Dismissed for the session with ×. */
export function BbFloat() {
  const t = useTranslations('shop.bb')
  // Hidden on the server and until hydration, so a dismissed coin never flashes.
  const isHidden = useSyncExternalStore(subscribe, hidden, () => true)
  if (isHidden) return null
  const dismiss = () => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {}
    listeners.forEach((l) => l())
  }
  return (
    // Top-end corner just under the sticky header (4.5rem; 7.5rem on lg where the category row shows).
    <div className="group fixed end-4 top-[calc(4.5rem+0.75rem)] z-30 animate-toast-in sm:end-6 lg:end-8 lg:top-[calc(7.5rem+1rem)]">
      <Link href="/#bb" aria-label={t('note')} className="relative grid place-items-center rounded-full no-underline transition-transform hover:scale-105">
        <BBCoin size={56} speed={6} />
        {/* Static floor shadow sells the float without repainting a filter every frame. */}
        <span aria-hidden className="pointer-events-none absolute -bottom-2.5 h-2 w-10 rounded-full bg-ink/20 blur-[3px]" />
      </Link>
      <button
        type="button"
        onClick={dismiss}
        aria-label={t('hide')}
        className="absolute -end-2 -top-2 grid size-5 place-items-center rounded-full bg-surface text-muted shadow-sm ring-1 ring-line transition-opacity before:absolute before:-inset-3 before:content-[''] hover:text-ink lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
      >
        <CloseIcon size={12} strokeWidth={3} />
      </button>
    </div>
  )
}
