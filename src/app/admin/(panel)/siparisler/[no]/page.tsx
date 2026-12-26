import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import type { ReactNode } from 'react'
import { Wordmark } from '@/components/brand/wordmark'
import { CopyButton, OrderControls } from '@/components/admin/order-controls'
import { isTestPayment, orderState, stateTone } from '@/components/admin/order-status'
import { AdminPage } from '@/components/admin/page'
import { AlertIcon, CheckIcon, ImageIcon, MailIcon, MapPinIcon, PhoneIcon } from '@/components/icons'
import { Badge, cn } from '@/components/ui'
import { getOrderByNumber } from '@/lib/data/orders'
import { formatTRY } from '@/lib/money'
import type { Order } from '@/lib/types'
import { requireAdmin } from '../../../_lib/guard'

const STEPS = ['paid', 'preparing', 'shipped', 'delivered'] as const

export default async function OrderPage({ params }: PageProps<'/admin/siparisler/[no]'>) {
  await requireAdmin()
  const { no } = await params
  const number = decodeURIComponent(no)
  const order = /^[A-Z]{2}-\d{1,12}$/.test(number) ? await getOrderByNumber(number) : null
  if (!order) notFound()
  const [t, locale] = await Promise.all([getTranslations('admin.orders'), getLocale()])
  const tl = (k: number) => formatTRY(k, locale)
  const state = orderState(order)
  const a = order.address
  const addressText = [a.full_name, a.line, `${a.district} / ${a.city}${a.postal_code ? ` ${a.postal_code}` : ''}`, a.phone].join('\n')
  const placed = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Istanbul' }).format(new Date(order.created_at))
  const stepIndex = STEPS.indexOf(order.status as (typeof STEPS)[number])

  const note =
    state === 'needsAction' ? t('needsActionText')
    : order.status === 'pending_payment' ? t('waitingPayment')
    : order.status === 'failed' ? t('failedPayment')
    : order.status === 'delivered' ? t('doneDelivered')
    : order.status === 'cancelled' ? t('doneCancelled')
    : null

  return (
    <>
      <AdminPage
        className="print:hidden max-lg:has-[[data-action-bar]]:pb-32"
        crumb={{ href: '/siparisler', label: t('back') }}
        title={
          <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="tabular">{t('detailTitle', { number: order.number })}</span>
            <Badge tone={stateTone[state]} className="text-base">
              {state === 'needsAction' ? t('needsAction') : t(`status.${state}`)}
            </Badge>
            {isTestPayment(order) ? <Badge tone="warning" className="text-base">TEST</Badge> : null}
          </span>
        }
      >
        <p className="-mt-4 text-lg text-muted">{t('placedAt', { date: placed })}</p>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="grid gap-6">
            <Panel title={t('nextStep')}>
              {stepIndex >= 0 ? (
                <ol aria-label={t('steps')} className="grid gap-2 sm:grid-cols-4">
                  {STEPS.map((s, i) => (
                    <li key={s} aria-current={i === stepIndex ? 'step' : undefined} className="flex items-center gap-3 sm:grid sm:justify-items-center sm:gap-2 sm:text-center">
                      <span
                        className={cn(
                          'grid size-10 shrink-0 place-items-center rounded-full border-2 font-bold',
                          i < stepIndex ? 'border-success bg-success text-white' : i === stepIndex ? 'border-brand bg-brand text-white' : 'border-line-strong text-muted',
                        )}
                      >
                        {i < stepIndex ? <CheckIcon size={22} strokeWidth={3} /> : i + 1}
                      </span>
                      <span className={cn('font-bold leading-tight max-sm:text-lg sm:text-sm', i === stepIndex ? 'text-brand' : 'text-muted')}>{t(`status.${s}`)}</span>
                    </li>
                  ))}
                </ol>
              ) : null}
              {note ? (
                <p className={cn('flex items-start gap-3 rounded-lg p-4 text-lg', state === 'needsAction' ? 'bg-danger-soft font-bold text-danger' : 'bg-sunken')}>
                  {state === 'needsAction' ? <AlertIcon className="mt-1 shrink-0" /> : null}
                  {note}
                </p>
              ) : null}
              <OrderControls id={order.id} number={order.number} status={order.status} />
            </Panel>

            <Panel title={`${t('products')} (${t('items', { count: order.items.reduce((s, i) => s + i.qty, 0) })})`}>
              <ul className="grid divide-y divide-line">
                {order.items.map((item, i) => (
                  <li key={i} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[4.5rem_minmax(0,1fr)_auto]">
                    <span className="row-span-2 grid aspect-square w-full shrink-0 place-items-center overflow-hidden rounded-md bg-sunken text-muted">
                      {item.image_url ? (
                        <Image src={item.image_url} alt="" width={72} height={72} className="size-full object-cover" unoptimized={!item.image_url.startsWith('http')} />
                      ) : (
                        <ImageIcon />
                      )}
                    </span>
                    <span className="grid min-w-0 gap-0.5 self-end sm:row-span-2 sm:self-center">
                      <span className="text-lg leading-snug font-bold [overflow-wrap:anywhere]">{item.name}</span>
                      {item.option ? (
                        <span className="w-fit max-w-full rounded-md bg-brand px-3 py-1 text-xl font-bold text-white [overflow-wrap:anywhere]">
                          {t('option')}: {item.option}
                        </span>
                      ) : null}
                      <span className="tabular text-muted">{t('qtyPrice', { qty: item.qty, price: tl(item.price_kurus) })}</span>
                    </span>
                    <span className="price self-start text-xl font-bold sm:row-span-2 sm:self-center">{tl(item.price_kurus * item.qty)}</span>
                  </li>
                ))}
              </ul>
              <Totals order={order} tl={tl} labels={{ subtotal: t('subtotal'), shipping: t('shipping'), free: t('free'), total: t('grandTotal') }} />
            </Panel>
          </div>

          <div className="grid gap-6">
            <Panel title={t('contact')}>
              <Contact icon={<PhoneIcon />} label={t('phone')} value={a.phone} copy={<CopyButton text={a.phone} label={t('copy')} />} href={`tel:${a.phone.replace(/\s/g, '')}`} />
              <Contact icon={<MailIcon />} label={t('email')} value={order.email} copy={<CopyButton text={order.email} label={t('copy')} />} href={`mailto:${order.email}`} />
            </Panel>
            <Panel title={t('address')}>
              <div className="flex items-start gap-3">
                <MapPinIcon className="mt-1 shrink-0 text-brand" />
                <address className="text-lg whitespace-pre-line not-italic select-all">{addressText}</address>
              </div>
              <CopyButton text={addressText} label={t('copyAddress')} />
            </Panel>
          </div>
        </div>
      </AdminPage>

      {/* Packing slip: only this prints. */}
      <section className="hidden p-8 text-[12pt] text-black print:grid print:gap-6">
        <header className="flex items-center justify-between border-b-2 border-black pb-3">
          <div className="flex items-center gap-4">
            <Wordmark className="h-14 sm:h-14" />
            <h1 className="text-[20pt]">{t('slipTitle')}</h1>
          </div>
          <span className="tabular text-[16pt] font-bold">{order.number}</span>
        </header>
        <div>
          <h2 className="mb-2 text-[13pt]">{t('slipTo')}</h2>
          <p className="text-[15pt] whitespace-pre-line">{addressText}</p>
        </div>
        <div>
          <h2 className="mb-2 text-[13pt]">{t('slipItems')}</h2>
          <table className="w-full border-collapse">
            <tbody>
              {order.items.map((item, i) => (
                <tr key={i} className="border-b border-black/30">
                  <td className="py-2 pe-4 text-[15pt] font-bold whitespace-nowrap tabular">{item.qty} ×</td>
                  <td className="w-full py-2 [overflow-wrap:anywhere]">
                    {item.name}
                    {item.option ? <span className="block text-[17pt] font-bold">{t('option')}: {item.option}</span> : null}
                  </td>
                  <td className="py-2 ps-4 text-end">☐</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{placed}</p>
      </section>
    </>
  )
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 rounded-xl border-[1.5px] border-line bg-surface p-5 shadow-sm sm:p-6">
      <h2 className="text-2xl">{title}</h2>
      {children}
    </section>
  )
}

function Contact({ icon, label, value, href, copy }: { icon: ReactNode; label: string; value: string; href: string; copy: ReactNode }) {
  return (
    // Tap the value to call or write; the copy button sits under it, so a long e-mail never squeezes either.
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3">
      <span className="col-start-2 text-sm font-bold text-muted">{label}</span>
      <span className="text-brand">{icon}</span>
      <a href={href} className="flex min-h-12 items-center text-lg font-bold text-brand underline decoration-brand/30 [overflow-wrap:anywhere] active:opacity-70">{value}</a>
      <span className="col-start-2">{copy}</span>
    </div>
  )
}

function Totals({ order, tl, labels }: { order: Order; tl: (k: number) => string; labels: { subtotal: string; shipping: string; free: string; total: string } }) {
  return (
    <dl className="grid gap-2 border-t-[1.5px] border-line pt-4 text-lg">
      <div className="flex justify-between gap-4">
        <dt className="text-muted">{labels.subtotal}</dt>
        <dd className="tabular">{tl(order.subtotal_kurus)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-muted">{labels.shipping}</dt>
        <dd className="tabular">{order.shipping_kurus ? tl(order.shipping_kurus) : labels.free}</dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 pt-1">
        <dt className="font-bold">{labels.total}</dt>
        <dd className="price text-price-lg">{tl(order.total_kurus)}</dd>
      </div>
    </dl>
  )
}
