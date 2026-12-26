'use client'

import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { BagIcon, TrashIcon, TruckIcon } from '@/components/icons'
import { Button, EmptyState, IconButton, NumberStepper, Skeleton, buttonClass, cn, toast } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { optionOk } from '@/components/checkout/schema'
import { cartKey, useCart, type CartItem } from '@/lib/cart'
import { formatTRY } from '@/lib/money'
import { getCartLines, type CartLine } from './cart-actions'
import { ProductImage } from './product-image'

type Data = { key: string; lines: CartLine[]; freeOver: number }
const sellable = (line: CartLine, item: CartItem) => optionOk(line.options.map((o) => o.value), item.option)
export type CartView = ReturnType<typeof useCartView>

/** Cart items joined with server display data. Fetches only while `enabled` (e.g. the drawer is open). */
export function useCartView(enabled = true) {
  const cart = useCart()
  const { remove } = cart
  const locale = useLocale()
  const t = useTranslations('shop.cart')
  // Refetch when a line appears or goes (not on quantity changes).
  const key = cart.items.length ? JSON.stringify(cart.items.map(cartKey).sort()) : ''
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Every time the view is shown (drawer opened, page revisited), so a product deleted meanwhile is noticed.
    if (!enabled || !key) return
    let live = true
    const items = (JSON.parse(key) as string[]).map((k) => {
      const [productId, option] = JSON.parse(k) as [string, string | null]
      return { productId, qty: 1, option: option ?? undefined }
    })
    getCartLines([...new Set(items.map((i) => i.productId))], locale).then(
      (res) => {
        if (!live) return
        setData({ key, ...res })
        setFailed(null)
        // Products (or types) deactivated or deleted since they were added drop out, with a notice that stays until closed.
        const gone = items.filter((i) => !res.lines.some((l) => l.id === i.productId && sellable(l, i)))
        if (gone.length) {
          gone.forEach((i) => remove(i.productId, i.option))
          toast({ tone: 'info', message: t('unavailable'), key: 'gone', placement: 'top', duration: Infinity })
        }
      },
      () => live && setFailed(key),
    )
    return () => {
      live = false
    }
  }, [enabled, key, locale, attempt, remove, t])

  const byId = new Map(data?.lines.map((l) => [l.id, l]))
  const rows = cart.items.flatMap((item) => {
    const line = byId.get(item.productId)
    return line && sellable(line, item) ? [{ item, line }] : []
  })
  const subtotal = rows.reduce((sum, r) => sum + r.line.price * r.item.qty, 0)
  return {
    cart,
    rows,
    subtotal,
    freeOver: data?.freeOver ?? 0,
    empty: cart.items.length === 0,
    loading: !!key && data?.key !== key && failed !== key,
    failed: failed === key && !!key,
    retry: () => {
      setFailed(null)
      setAttempt((a) => a + 1)
    },
  }
}

/** Line items, or the empty / loading / error state. */
export function CartLines({ view, onNavigate, className }: { view: CartView; onNavigate?: () => void; className?: string }) {
  const t = useTranslations('shop.cart')
  const tp = useTranslations('shop.product')
  const locale = useLocale()

  if (view.empty)
    return (
      <EmptyState
        icon={<BagIcon />}
        title={t('empty')}
        description={t('emptyText')}
        action={<Link href="/" onClick={onNavigate} className={buttonClass({ variant: 'secondary' })}>{t('startShopping')}</Link>}
      />
    )
  if (view.failed)
    return (
      <div role="alert" className="grid justify-items-start gap-3 py-6">
        <p>{t('error')}</p>
        <Button variant="secondary" onClick={view.retry}>{t('retry')}</Button>
      </div>
    )
  if (view.loading && view.rows.length === 0)
    return (
      <div aria-busy aria-label={t('loading')} className="grid gap-5">
        {view.cart.items.map((i) => <Skeleton key={cartKey(i)} className="h-28" />)}
      </div>
    )

  const removeLine = (item: CartItem, name: string) => {
    view.cart.remove(item.productId, item.option)
    toast({ message: t('removed', { name }), action: { label: t('undo'), onClick: () => view.cart.add(item.productId, item.qty, item.option) } })
  }

  return (
    <ul className={cn('grid divide-y divide-line', className)}>
      {view.rows.map(({ item, line }) => {
        const option = line.options.find((o) => o.value === item.option)?.label
        const name = option ? `${line.name} (${option})` : line.name
        // All types of a product share its stock.
        const others = view.cart.items.reduce((sum, i) => (i.productId === item.productId && i.option !== item.option ? sum + i.qty : sum), 0)
        return (
        // Narrow (drawer, phones): the price sits under the name and the controls take the full width, so nothing collides.
        <li key={cartKey(item)} className="@container py-4 first:pt-0">
          <div className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-3 gap-y-2 @sm:grid-cols-[5rem_minmax(0,1fr)] @sm:gap-x-4">
            <Link href={`/urun/${line.slug}`} onClick={onNavigate} tabIndex={-1} aria-hidden className="relative size-16 overflow-hidden rounded-sm @sm:row-span-2 @sm:size-20">
              <ProductImage src={line.image ?? undefined} alt="" sizes="80px" />
            </Link>
            <div className="grid min-w-0 content-start gap-1 @sm:grid-cols-[minmax(0,1fr)_auto] @sm:gap-x-3">
              <div className="grid min-w-0 content-start gap-1">
                <Link href={`/urun/${line.slug}`} onClick={onNavigate} className="line-clamp-2 font-semibold leading-snug no-underline [overflow-wrap:anywhere] hover:underline">
                  {line.name}
                </Link>
                {option ? <p className="text-sm font-bold text-muted [overflow-wrap:anywhere]">{t('option', { option })}</p> : null}
              </div>
              <p className="price text-price-sm [overflow-wrap:anywhere]">{formatTRY(line.price * item.qty, locale)}</p>
            </div>
            <div className="col-span-2 flex items-center justify-between gap-2 @sm:col-span-1 @sm:col-start-2">
              <NumberStepper
                label={<span className="sr-only">{tp('quantity')}</span>}
                value={item.qty}
                min={1}
                max={Math.max(1, Math.min(line.stock - others, 99))}
                onValueChange={(n) => view.cart.setQty(item.productId, n, item.option)}
                labels={{ decrease: tp('decrease'), increase: tp('increase') }}
                className="w-40 @sm:w-44"
              />
              <IconButton aria-label={t('remove', { name })} onClick={() => removeLine(item, name)} className="shrink-0 text-muted hover:text-danger">
                <TrashIcon />
              </IconButton>
            </div>
          </div>
        </li>
        )
      })}
    </ul>
  )
}

/** Free-shipping progress, subtotal and the checkout button. */
export function CartSummary({ view, onNavigate, showViewCart, stickyCta }: { view: CartView; onNavigate?: () => void; showViewCart?: boolean; stickyCta?: boolean }) {
  const t = useTranslations('shop.cart')
  const locale = useLocale()
  if (view.empty || view.rows.length === 0) return null
  const left = Math.max(view.freeOver - view.subtotal, 0)
  const progress = view.freeOver ? Math.min(view.subtotal / view.freeOver, 1) : 0
  return (
    <div className="grid gap-4">
      {view.freeOver ? <div className="grid gap-2">
        <p className={cn('flex items-center gap-2 text-sm font-bold', left ? 'text-ink' : 'text-success')}>
          <TruckIcon size={20} className="shrink-0" />
          {left ? t('freeLeft', { amount: formatTRY(left, locale) }) : t('freeReached')}
        </p>
        <div aria-hidden className="h-2 overflow-hidden rounded-full bg-sunken">
          <div
            className={cn('h-full origin-left rounded-full transition-[scale] duration-(--duration-slow) rtl:origin-right', left ? 'bg-brand' : 'bg-success')}
            style={{ scale: `${progress} 1` }}
          />
        </div>
      </div> : null}
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-bold">{t('subtotal')}</span>
        <span className="price text-price-sm tabular" aria-live="polite">{formatTRY(view.subtotal, locale)}</span>
      </div>
      <p className="-mt-2 text-sm text-muted">{t('shippingNote')}</p>
      <Link href="/odeme" onClick={onNavigate} className={buttonClass({ size: 'lg', className: cn('w-full', stickyCta && 'max-lg:hidden') })}>
        {t('checkout')}
      </Link>
      {showViewCart ? (
        <Link href="/sepet" onClick={onNavigate} className={buttonClass({ variant: 'ghost', className: 'w-full' })}>
          {t('viewCart')}
        </Link>
      ) : null}
    </div>
  )
}
