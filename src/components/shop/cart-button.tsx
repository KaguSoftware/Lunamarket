'use client'

import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { BagIcon } from '@/components/icons'
import { Drawer, IconButton } from '@/components/ui'
import { useCart } from '@/lib/cart'
import { localDigits } from '@/lib/fold'
import { CartLines, CartSummary, useCartView } from './cart-view'
import { onOpenCart } from './use-add-to-cart'

/** Header cart button with a count badge; opens the cart drawer. */
export function CartButton() {
  const t = useTranslations('shop')
  const tc = useTranslations('common')
  const locale = useLocale()
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const view = useCartView(open)
  const close = () => setOpen(false)
  useEffect(() => onOpenCart(() => setOpen(true)), [])

  return (
    <>
      <span className="relative inline-flex">
        <IconButton aria-label={t('header.cartCount', { count })} onClick={() => setOpen(true)}>
          <BagIcon size={26} />
        </IconButton>
        {count > 0 ? (
          <span
            aria-hidden
            className="tabular pointer-events-none absolute end-0.5 top-0.5 grid h-5.5 min-w-5.5 place-items-center rounded-full bg-action px-1 text-xs leading-none font-bold text-white ring-2 ring-bg"
          >
            {count > 99 ? `${localDigits(99, locale)}+` : localDigits(count, locale)}
          </span>
        ) : null}
      </span>
      <Drawer
        open={open}
        onClose={close}
        title={t('cart.title')}
        description={count ? t('cart.items', { count }) : undefined}
        closeLabel={tc('actions.close')}
        footer={view.rows.length ? <CartSummary view={view} onNavigate={close} showViewCart /> : undefined}
      >
        <CartLines view={view} onNavigate={close} />
      </Drawer>
    </>
  )
}
