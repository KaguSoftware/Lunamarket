'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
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

/**
 * Small spinning BB coin in the top-end corner just under the sticky header (rendered inside it, so it follows the header
 * whether or not the BB strip above has scrolled away). Dismissed for the session with ×.
 * Below lg the gutter is too narrow to keep it clear of content, so it is smaller and slips away once the page scrolls.
 */
export function BbFloat() {
  const t = useTranslations('shop.bb')
  // Hidden on the server and until hydration, so a dismissed coin never flashes.
  const isHidden = useSyncExternalStore(subscribe, hidden, () => true)
  const [away, setAway] = useState(false)
  useEffect(() => {
    const onScroll = () => setAway(window.scrollY > 120)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (isHidden) return null
  const dismiss = () => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {}
    listeners.forEach((l) => l())
  }
  return (
    <div
      data-away={away || undefined}
      className="group pointer-events-auto absolute end-3 top-2 animate-toast-in transition-[opacity,scale,translate] duration-(--duration-slow) sm:end-5 lg:end-6 lg:top-4 max-lg:data-away:pointer-events-none max-lg:data-away:-translate-y-2 max-lg:data-away:scale-75 max-lg:data-away:opacity-0"
    >
      <Link href="/#bb" aria-label={t('note')} tabIndex={away ? -1 : undefined} className="relative grid place-items-center rounded-full no-underline transition-transform hover:scale-105 active:scale-95">
        <BBCoin size={56} speed={6} className="max-lg:size-11!" />
        {/* Static floor shadow sells the float without repainting a filter every frame. */}
        <span aria-hidden className="pointer-events-none absolute -bottom-2 h-1.5 w-8 rounded-full bg-ink/20 blur-[3px] lg:-bottom-2.5 lg:h-2 lg:w-10" />
      </Link>
      <button
        type="button"
        onClick={dismiss}
        aria-label={t('hide')}
        tabIndex={away ? -1 : undefined}
        className="absolute -end-2 -top-2 grid size-5 place-items-center rounded-full bg-surface text-muted shadow-sm ring-1 ring-line transition-opacity before:absolute before:-inset-3 before:content-[''] hover:text-ink lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
      >
        <CloseIcon size={12} strokeWidth={3} />
      </button>
    </div>
  )
}
