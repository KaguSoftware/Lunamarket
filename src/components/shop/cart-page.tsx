'use client'

import { useLocale, useTranslations } from 'next-intl'
import { buttonClass, cn } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { formatTRY } from '@/lib/money'
import { CartLines, CartSummary, useCartView } from './cart-view'

/** /sepet: same lines and summary as the drawer, side by side on wide screens. On phones the total and checkout button stick to the bottom. */
export function CartPageView() {
  const view = useCartView()
  const t = useTranslations('shop.cart')
  const locale = useLocale()
  const hasRows = view.rows.length > 0
  return (
    // At least a screen tall before and after the cart is read, so the footer never jumps on screen.
    <div className={cn('min-h-svh', hasRows && 'pb-24 lg:pb-0')}>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
        <div className="rounded-xl bg-surface p-4 shadow-card sm:p-7">
          <CartLines view={view} />
        </div>
        {hasRows ? (
          <div className="rounded-xl bg-surface p-4 shadow-card sm:p-7 lg:sticky lg:top-36">
            <CartSummary view={view} stickyCta />
          </div>
        ) : null}
      </div>
      {hasRows ? (
        <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-4 border-t border-line bg-surface px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] shadow-sheet lg:hidden">
          <p className="grid min-w-0 leading-tight">
            <span className="text-sm text-muted">{t('subtotal')}</span>
            <span className="price text-price-sm tabular">{formatTRY(view.subtotal, locale)}</span>
          </p>
          <Link href="/odeme" className={buttonClass({ size: 'lg', className: 'ms-auto flex-1 sm:max-w-xs' })}>{t('checkout')}</Link>
        </div>
      ) : null}
    </div>
  )
}
