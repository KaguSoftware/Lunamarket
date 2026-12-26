'use client'

import { useTranslations } from 'next-intl'
import { BBCoin } from '@/components/brand/bb-coin'
import { ChevronDownIcon } from '@/components/icons'
import { Badge, cn } from '@/components/ui'
import { Link } from '@/i18n/navigation'

/**
 * The BB "coupon" line at checkout: visibly not usable yet, and it never touches the total.
 * Opens to an explanation; the /bb link goes to a new tab so a half-filled checkout stays put.
 * Render only when settings.bb_enabled.
 */
export function BbLine({ percent, className }: { percent: number; className?: string }) {
  const t = useTranslations('bb')
  return (
    <details className={cn('group rounded-lg border-2 border-dashed border-line-strong/60 bg-sunken/50 text-sm', className)}>
      <summary className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 select-none">
        <BBCoin size={28} spin={false} className="opacity-70 grayscale-[0.4]" />
        <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-bold text-muted">{percent > 0 ? t('line.title', { percent }) : t('line.titleNoPercent')}</span>
          <Badge tone="gold">{t('soon')}</Badge>
        </span>
        <ChevronDownIcon className="shrink-0 text-muted transition-transform duration-(--duration-base) group-open:rotate-180" />
      </summary>
      <div className="grid justify-items-start gap-1 px-3 pb-2">
        <p className="text-muted">{t('line.text')}</p>
        <Link href="/bb" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-bold text-brand">
          {t('line.more')}
        </Link>
      </div>
    </details>
  )
}
