import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { revalidateTag } from 'next/cache'
import { cookies } from 'next/headers'
import { after } from 'next/server'
import { Suspense } from 'react'
import { ClearCart } from '@/components/checkout/clear-cart'
import { AlertIcon, CheckIcon, InfoIcon, PhoneIcon } from '@/components/icons'
import { Badge, buttonClass, cn, Skeleton } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { mockOrders } from '@/lib/data/mock'
import { getSettings } from '@/lib/data/settings'
import { hasIyzico } from '@/lib/iyzico'
import { formatTRY } from '@/lib/money'
import { reconcileByToken } from '@/lib/payments/reconcile'
import { createServiceSupabase } from '@/lib/supabase/admin'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { Order } from '@/lib/types'
import { ORDER_COOKIE } from '../data'

export async function generateMetadata({ params }: PageProps<'/[locale]/odeme/sonuc'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'checkout' })
  return { title: t('meta.resultTitle'), robots: { index: false, follow: false } }
}

export default function ResultPage({ params, searchParams }: PageProps<'/[locale]/odeme/sonuc'>) {
  return (
    <main id="main" className="mx-auto grid w-full max-w-2xl px-4 py-10 sm:py-16">
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <Result params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  )
}

type SafeOrder = Pick<Order, 'number' | 'status' | 'total_kurus' | 'user_id' | 'iyzico_payment_id' | 'iyzico_token'> & {
  items: Pick<Order['items'][number], 'name' | 'qty' | 'option'>[]
}
const PAID: Order['status'][] = ['paid', 'preparing', 'shipped', 'delivered']

// Service client because guests have no RLS access; only these safe columns are ever read.
async function findOrder(no: string): Promise<SafeOrder | null> {
  if (!/^LM-\d{1,12}$/.test(no)) return null
  if (!hasSupabase) return mockOrders.find((o) => o.number === no) ?? null
  const { data, error } = await createServiceSupabase().from('orders')
    .select('number, status, total_kurus, user_id, iyzico_payment_id, iyzico_token, items:order_items(name, qty, option)').eq('number', no).maybeSingle()
  if (error) throw error
  return data
}

async function Result({ params, searchParams }: Pick<PageProps<'/[locale]/odeme/sonuc'>, 'params' | 'searchParams'>) {
  const [{ locale }, sp, jar] = await Promise.all([params, searchParams, cookies()])
  const t = await getTranslations({ locale, namespace: 'checkout' })
  const no = typeof sp.no === 'string' ? sp.no : ''
  let order = await findOrder(no)

  // Order numbers are sequential, so only the browser that placed the order (cookie) or its signed-in owner may see it.
  let mine = Boolean(order && jar.get(ORDER_COOKIE)?.value === order.number)
  if (order && !mine && order.user_id && hasSupabase) {
    const { data: { user } } = await (await createServerSupabase()).auth.getUser()
    mine = user?.id === order.user_id
  }

  // The callback may never have arrived (tab closed, network) or ended undecided: ask iyzico once more now.
  if (order && mine && order.status === 'pending_payment' && !order.iyzico_payment_id && order.iyzico_token && hasSupabase && hasIyzico) {
    const r = await reconcileByToken(order.iyzico_token, locale).catch((e) => {
      console.error('[iyzico] result page reconcile error', e)
      return null
    })
    // Rendering can't invalidate tags; after() runs once the response is sent, where revalidateTag is allowed.
    if (r?.paidNow) after(() => revalidateTag('products', { expire: 0 }))
    if (r) order = await findOrder(no)
  }

  const state = !order || !mine ? 'unknown'
    : PAID.includes(order.status) ? 'success'
    : order.status === 'pending_payment' ? (order.iyzico_payment_id ? 'review' : 'pending')
    : 'failed'
  const settings = state === 'review' || state === 'pending' || state === 'unknown' ? await getSettings() : null

  const tone = { success: 'bg-success-soft text-success', review: 'bg-warning-soft text-warning', pending: 'bg-warning-soft text-warning', failed: 'bg-danger-soft text-danger', unknown: 'bg-brand-soft text-brand' }[state]
  const Icon = state === 'success' ? CheckIcon : state === 'failed' ? AlertIcon : InfoIcon

  return (
    <section className="grid gap-6 rounded-xl bg-surface p-5 text-center shadow-card sm:p-10" aria-labelledby="result-title">
      {state === 'success' ? <ClearCart /> : null}
      <div className={cn('mx-auto grid size-20 place-items-center rounded-full', tone)}>
        <Icon size={40} strokeWidth={state === 'success' ? 2.5 : 1.75} />
      </div>
      <div className="grid gap-2">
        <h1 id="result-title" className="text-3xl">{t(`result.${state}.title`)}</h1>
        <p className="text-lg text-muted">{t(`result.${state}.text`)}</p>
      </div>

      {order && mine ? (
        <div className="grid gap-4 rounded-lg bg-bg p-5">
          <div className="grid gap-1">
            <span className="text-sm font-bold text-muted">{t('result.number')}</span>
            <span className="font-display text-3xl font-extrabold sm:text-4xl tracking-wide tabular-nums select-all">{order.number}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <span className="text-sm text-muted">{t('result.status')}</span>
              <Badge tone={state === 'success' ? 'success' : state === 'failed' ? 'danger' : 'warning'}>{t(`statuses.${order.status}`)}</Badge>
            </span>
            {/* The stock demo order has its own total, which would not match the cart. */}
            {hasSupabase ? (
              <span className="inline-flex items-baseline gap-2">
                <span className="text-sm text-muted">{t('result.total')}</span>
                <span className="text-price-sm tabular-nums">{formatTRY(order.total_kurus, locale)}</span>
              </span>
            ) : null}
          </div>
          {/* Demo mode shows a stock order, not what was bought, so no item list there. */}
          {hasSupabase ? (
            <ul className="grid gap-2 border-t border-line pt-4 text-start">
              {order.items.map((i, n) => (
                <li key={n} className="flex items-baseline justify-between gap-4">
                  <span className="grid min-w-0 [overflow-wrap:anywhere]">
                    <span className="font-semibold">{i.name}</span>
                    {i.option ? <span className="text-sm font-bold">{t('summary.option', { option: i.option })}</span> : null}
                  </span>
                  <span className="shrink-0 text-muted">{t('summary.qty', { count: i.qty })}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {state === 'success' && (!hasSupabase || !hasIyzico) ? <p className="text-sm font-semibold text-warning">{t('result.demo')}</p> : null}
        </div>
      ) : null}

      {state === 'success' ? (
        <div className="grid gap-2 text-start">
          <h2 className="text-xl">{t('result.success.nextTitle')}</h2>
          <ol className="grid list-decimal gap-1 ps-6">
            <li>{t('result.success.next1')}</li>
            <li>{t('result.success.next2')}</li>
          </ol>
        </div>
      ) : null}

      {settings && (settings.contact_phone || settings.contact_email) ? (
        <p className="inline-flex items-center justify-center gap-2 font-semibold">
          <PhoneIcon className="shrink-0 text-brand" />
          {/* Isolated left to right, so a phone number is not reordered inside Persian text. */}
          {t('result.contact', { phone: `\u2066${settings.contact_phone}\u2069`, email: `\u2066${settings.contact_email}\u2069` })}
        </p>
      ) : null}

      <div className="grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
        {state === 'failed' || state === 'pending' ? <Link href="/odeme" className={buttonClass({ size: 'lg' })}>{t('result.failed.retry')}</Link> : null}
        {state === 'success' && order?.user_id ? <Link href="/hesap" className={buttonClass({ size: 'lg', variant: 'secondary' })}>{t('result.orders')}</Link> : null}
        <Link href="/" className={buttonClass({ size: 'lg', variant: state === 'failed' || state === 'pending' ? 'secondary' : 'primary' })}>{t('result.home')}</Link>
      </div>
    </section>
  )
}
