import { getTranslations, getFormatter } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { BagIcon } from '@/components/icons'
import { buttonClass, EmptyState } from '@/components/ui'
import { requireUser } from '@/components/account/auth'
import { StatusBadge, Thumb } from '@/components/account/order-parts'
import { getOrdersForUser } from '@/lib/data/orders'
import { formatTRY } from '@/lib/money'

// Orders list (the first tab).
export default async function OrdersPage({ params }: PageProps<'/[locale]/hesap'>) {
  const { locale } = await params
  const user = await requireUser(locale, '/hesap')
  const [t, f, orders] = await Promise.all([
    getTranslations({ locale, namespace: 'account' }),
    getFormatter({ locale }),
    getOrdersForUser(user.id),
  ])
  return (
    <section className="grid gap-5">
      {user.mock ? <p className="rounded-md bg-warning-soft p-4 font-semibold text-warning">{t('demoBanner')}</p> : null}
      <h2 className="text-2xl">{t('orders.title')}</h2>
      {orders.length === 0 ? (
        <EmptyState
          icon={<BagIcon />}
          title={t('orders.emptyTitle')}
          description={t('orders.emptyText')}
          action={<Link href="/urunler" className={buttonClass({ size: 'lg' })}>{t('orders.shop')}</Link>}
        />
      ) : (
        <ul className="grid gap-4">
          {orders.map((o) => (
            <li key={o.id}>
              <Link href={`/hesap/siparisler/${o.number}`} className="grid gap-4 rounded-xl bg-surface p-4 shadow-card transition-shadow active:bg-sunken hover:shadow-pop sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="grid">
                    <span className="text-xl font-bold">{o.number}</span>
                    <span className="text-muted">{f.dateTime(new Date(o.created_at), { dateStyle: 'long' })}</span>
                  </div>
                  <StatusBadge status={o.status} locale={locale} />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    {o.items.slice(0, 4).map((i, n) => <Thumb key={n} item={i} />)}
                    {o.items.length > 4 ? <span className="font-bold text-muted">{t('orders.moreItems', { count: o.items.length - 4 })}</span> : null}
                  </div>
                  <span className="text-price-sm font-bold whitespace-nowrap">{formatTRY(o.total_kurus, locale)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
