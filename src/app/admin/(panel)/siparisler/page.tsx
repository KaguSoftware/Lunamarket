import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import { AdminPage } from '@/components/admin/page'
import { filters, isTestPayment, needsAction, orderState, stateTone } from '@/components/admin/order-status'
import { ReceiptIcon } from '@/components/icons'
import { Badge, cn, EmptyState } from '@/components/ui'
import { getNeedsActionOrders, getOrdersAdmin } from '@/lib/data/orders'
import { formatTRY } from '@/lib/money'
import { requireAdmin } from '../../_lib/guard'

export default async function OrdersPage({ searchParams }: PageProps<'/admin/siparisler'>) {
  await requireAdmin()
  const durum = (await searchParams).durum
  const [t, locale, recent, stuckOrders] = await Promise.all([
    getTranslations('admin.orders'),
    getLocale(),
    getOrdersAdmin(), // shortcut: newest 200 filtered here; add server-side filters and paging when orders pile up
    getNeedsActionOrders(), // fetched on their own so the 200 limit never hides a customer who paid
  ])
  const seen = new Set(recent.map((o) => o.id))
  const all = [...recent, ...stuckOrders.filter((o) => !seen.has(o.id))].sort((a, b) => b.created_at.localeCompare(a.created_at))
  const key = typeof durum === 'string' && (durum in filters || durum === 'islem') ? durum : ''
  // "Tümü" hides unfinished checkouts and failed payments; paid-but-stuck orders always show.
  const visible = all.filter((o) => (o.status !== 'pending_payment' || needsAction(o)) && o.status !== 'failed')
  const list = key === 'islem' ? all.filter(needsAction) : key ? all.filter((o) => o.status === filters[key as keyof typeof filters]) : visible
  const stuck = all.filter(needsAction).length
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Istanbul' })

  const chips = [
    ['', t('all'), visible.length],
    ...(stuck ? [['islem', t('chip.islem'), stuck] as const] : []),
    ...Object.entries(filters).map(([k, status]) => [k, t(`chip.${k as keyof typeof filters}`), all.filter((o) => o.status === status).length] as const),
  ] as const

  return (
    <AdminPage title={t('title')}>
      {/* Phones: one swipeable row; the fade at the far edge says there's more. The extra end padding lets the last chip clear it. */}
      <nav
        aria-label={t('filters')}
        className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto overscroll-x-contain px-5 pe-14 [mask-image:linear-gradient(to_right,#000_calc(100%-3.5rem),transparent)] rtl:[mask-image:linear-gradient(to_left,#000_calc(100%-3.5rem),transparent)] sm:mx-0 sm:flex-wrap sm:px-0 sm:[mask-image:none]"
      >
        {chips.map(([k, label, count]) => (
          <Link
            key={k}
            href={k ? `/siparisler?durum=${k}` : '/siparisler'}
            aria-current={k === key ? 'page' : undefined}
            className={cn(
              'inline-flex h-12 shrink-0 items-center gap-2 rounded-full border-[1.5px] px-5 text-lg font-bold no-underline transition-colors',
              k === key ? 'border-brand bg-brand text-white' : k === 'islem' ? 'border-danger bg-danger-soft text-danger' : 'border-line-strong bg-surface hover:border-ink',
            )}
          >
            {label}
            <span className={cn('tabular rounded-full px-2 text-base', k === key ? 'bg-white/20' : 'bg-sunken')}>{count}</span>
          </Link>
        ))}
      </nav>

      {list.length === 0 ? (
        <EmptyState icon={<ReceiptIcon />} title={t('emptyTitle')} description={t('emptyText')} />
      ) : (
        <ul className="grid gap-3">
          {list.map((o) => {
            const state = orderState(o)
            return (
              <li key={o.id}>
                <Link
                  href={`/siparisler/${o.number}`}
                  className={cn(
                    'grid gap-x-6 gap-y-2 rounded-xl border-[1.5px] bg-surface p-4 no-underline shadow-sm transition-[border-color,scale] hover:border-brand active:scale-[0.99] sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center sm:p-5',
                    state === 'needsAction' ? 'border-danger' : 'border-line',
                  )}
                >
                  <span className="grid min-w-0 gap-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="tabular text-xl font-bold">{o.number}</span>
                      <Badge tone={stateTone[state]} className="text-sm">
                        {state === 'needsAction' ? t('needsAction') : t(`status.${state}`)}
                      </Badge>
                      {isTestPayment(o) ? <Badge tone="warning" className="text-sm">TEST</Badge> : null}
                    </span>
                    <span className="truncate text-lg">{o.address.full_name}</span>
                    <span className="text-muted">
                      {date.format(new Date(o.created_at))} · {t('items', { count: o.items.reduce((s, i) => s + i.qty, 0) })}
                    </span>
                  </span>
                  <span className="price text-2xl font-extrabold sm:col-span-2 sm:text-end">{formatTRY(o.total_kurus, locale)}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </AdminPage>
  )
}
