import { notFound } from 'next/navigation'
import { getFormatter, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { ArrowLeftIcon } from '@/components/icons'
import { requireUser } from '@/components/account/auth'
import { StatusBadge, Thumb, Timeline } from '@/components/account/order-parts'
import { getOrderByNumber } from '@/lib/data/orders'
import { formatTRY } from '@/lib/money'

export default async function OrderPage({ params }: PageProps<'/[locale]/hesap/siparisler/[number]'>) {
  const { locale, number } = await params
  const user = await requireUser(locale, `/hesap/siparisler/${number}`)
  if (!/^LM-\d{1,12}$/.test(number)) notFound()
  const [t, tc, f, order] = await Promise.all([
    getTranslations({ locale, namespace: 'account' }),
    getTranslations({ locale, namespace: 'checkout' }),
    getFormatter({ locale }),
    getOrderByNumber(number),
  ])
  // RLS already limits real queries to the owner; this also covers mock data.
  if (!order || order.user_id !== user.id) notFound()
  const a = order.address
  const note = { cancelled: 'cancelledNote', failed: 'failedNote', pending_payment: 'pendingNote' }[order.status as string]
  return (
    <section className="grid gap-6">
      <Link href="/hesap" className="flex min-h-12 w-fit items-center gap-2 font-bold text-brand underline-offset-4 hover:underline">
        <ArrowLeftIcon />{t('order.back')}
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid min-w-0 gap-1">
          <h2 className="text-xl [overflow-wrap:anywhere] sm:text-2xl">{t('order.title', { number: order.number })}</h2>
          <p className="text-muted">{t('order.placedOn', { date: f.dateTime(new Date(order.created_at), { dateStyle: 'long' }) })}</p>
        </div>
        <StatusBadge status={order.status} locale={locale} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="grid content-start gap-6">
          <div className="rounded-xl bg-surface p-4 shadow-card sm:p-5">
            <h3 className="mb-4 text-xl">{t('order.progress')}</h3>
            {note ? <p className="text-lg">{t(`order.${note}`)}</p> : <Timeline status={order.status} locale={locale} />}
          </div>
          <div className="rounded-xl bg-surface p-4 shadow-card sm:p-5">
            <h3 className="mb-4 text-xl">{t('order.items')}</h3>
            <ul className="grid gap-4">
              {order.items.map((i, n) => (
                <li key={n} className="flex items-center gap-3 sm:gap-4">
                  <Thumb item={i} size={64} />
                  <div className="grid min-w-0 flex-1 gap-0.5">
                    <span className="font-bold [overflow-wrap:anywhere] sm:text-lg">{i.name}</span>
                    {i.option ? <span className="font-bold [overflow-wrap:anywhere]">{tc('summary.option', { option: i.option })}</span> : null}
                    <span className="text-muted">{t('order.qty', { count: i.qty })} × {formatTRY(i.price_kurus, locale)}</span>
                  </div>
                  <span className="shrink-0 font-bold whitespace-nowrap">{formatTRY(i.price_kurus * i.qty, locale)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="grid content-start gap-6">
          <div className="rounded-xl bg-surface p-4 shadow-card sm:p-5">
            <h3 className="mb-3 text-xl">{t('order.address')}</h3>
            <address className="grid gap-0.5 not-italic">
              <span className="font-bold">{a.full_name}</span>
              <span><bdi dir="ltr">{a.phone}</bdi></span>
              <span className="text-muted [overflow-wrap:anywhere]">{a.line}, {a.district} / {a.city}{a.postal_code ? ` ${a.postal_code}` : ''}</span>
            </address>
          </div>
          <dl className="grid gap-2 rounded-xl bg-surface p-4 shadow-card sm:p-5">
            <h3 className="mb-1 text-xl">{t('order.summary')}</h3>
            <div className="flex justify-between"><dt className="text-muted">{t('order.subtotal')}</dt><dd>{formatTRY(order.subtotal_kurus, locale)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">{t('order.shipping')}</dt><dd>{order.shipping_kurus ? formatTRY(order.shipping_kurus, locale) : t('order.freeShipping')}</dd></div>
            <div className="mt-2 flex justify-between border-t border-line pt-3 text-price-sm font-bold"><dt>{t('order.total')}</dt><dd>{formatTRY(order.total_kurus, locale)}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
