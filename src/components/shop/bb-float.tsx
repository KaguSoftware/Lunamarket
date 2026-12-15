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
    <div className="fixed end-3 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 animate-toast-in sm:end-5 lg:top-[60%] lg:bottom-auto">
      <Link
        href="/#bb"
        aria-label={t('note')}
        className="grid size-14 place-items-center rounded-full bg-surface shadow-pop ring-1 ring-gold/60 transition-transform hover:scale-105"
      >
        <BBCoin size={44} speed={6} />
      </Link>
      <button
        type="button"
        onClick={dismiss}
        aria-label={t('hide')}
        className="absolute -end-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-ink text-white shadow-sm before:absolute before:-inset-2.5 before:content-['']"
      >
        <CloseIcon size={14} strokeWidth={3} />
      </button>
    </div>
  )
}
