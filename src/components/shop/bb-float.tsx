'use client'

import { useTranslations } from 'next-intl'
import { BBCoin } from '@/components/brand/bb-coin'
import { Link, usePathname } from '@/i18n/navigation'

/**
 * The spinning BB coin with what it means, docked in the sticky header so it covers no content.
 * Not on the home page (it has its own BB tile) or below lg (no room: the strip above carries the coin there).
 */
export function BbCoinLink() {
  return usePathname() === '/' ? null : <BbCoinChip />
}

/** Also the Suspense fallback of the link above, so the header never moves. */
export function BbCoinChip() {
  const t = useTranslations('bb')
  return (
    <Link href="/bb" aria-label={t('coinAria')} className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full pe-3 ps-1.5 no-underline transition-colors hover:bg-gold-soft max-lg:hidden">
      <BBCoin size={32} speed={6} />
      <span className="grid text-xs leading-tight whitespace-nowrap">
        <span className="font-extrabold">BB Token</span>
        <span className="font-semibold text-gold-ink">{t('soon')}</span>
      </span>
    </Link>
  )
}
