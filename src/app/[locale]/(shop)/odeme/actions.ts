'use server'

import { hasLocale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { cookies, headers } from 'next/headers'
import { loc } from '@/components/shop/lib'
import { cartItemsSchema, checkoutSchema, fieldErrors, optionOk, type CheckoutInput, type CheckoutResult, type Quote } from '@/components/checkout/schema'
import { mockOrders } from '@/lib/data/mock'
import { getSettings } from '@/lib/data/settings'
import { defaultLocale, locales } from '@/i18n/config'
import { hasIyzico, initializeCheckoutForm, iyzicoLocale, toTRY } from '@/lib/iyzico'
import { createServiceSupabase } from '@/lib/supabase/admin'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { Address } from '@/lib/types'
import { getProductsByIds, ORDER_COOKIE, resultPath, shippingFor } from './data'

// Raised by create_pending_order (see supabase/migrations/*_init.sql); each has a message in checkout.errors.
const RPC_ERRORS = ['invalid_items', 'invalid_email', 'invalid_address', 'product_unavailable', 'invalid_quantity', 'insufficient_stock', 'shipping_mismatch', 'invalid_option'] as const

// The cart lives in localStorage, so the page asks the server to price it for display.
export async function quoteCart(locale: string, input: unknown): Promise<Quote | null> {
  const parsed = cartItemsSchema.safeParse(input)
  if (!parsed.success) return null
  const [products, settings] = await Promise.all([getProductsByIds(parsed.data.map((i) => i.productId)), getSettings()])
  const missing: Quote['missing'] = []
  const lines = parsed.data.flatMap((i) => {
    const p = products.find((x) => x.id === i.productId)
    if (!p || !optionOk((p.options ?? []).map((o) => o.tr), i.option)) {
      missing.push({ productId: i.productId, option: i.option })
      return []
    }
    const option = p.options?.find((o) => o.tr === i.option)
    return [{
      key: JSON.stringify([p.id, i.option ?? null]), name: loc(p.name, locale), option: option ? loc(option, locale) : null,
      image: p.images[0]?.url ?? null, price: p.price_kurus, qty: i.qty,
    }]
  })
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0)
  const shipping = shippingFor(subtotal, settings)
  return {
    lines, subtotal, shipping, total: subtotal + shipping, freeOver: settings.free_shipping_over_kurus,
    missing,
  }
}

export async function startCheckout(input: CheckoutInput): Promise<CheckoutResult> {
  const locale = hasLocale(locales, input?.locale) ? input.locale : defaultLocale
  const t = await getTranslations({ locale, namespace: 'checkout' })
  const fail = (code: string, fields?: Partial<Record<string, true>>): CheckoutResult => ({ ok: false, error: t(`errors.${code}`), fields })

  const parsed = checkoutSchema.safeParse(input)
  if (!parsed.success) return fail('invalid_form', fieldErrors(parsed.error))
  const { items, contact } = parsed.data
  const { email, postal_code, ...rest } = contact
  const address: Address = { ...rest, ...(postal_code ? { postal_code } : {}) }

  // Display prices only, to pick the shipping fee; the RPC re-prices everything and rejects a mismatch.
  const [products, settings] = await Promise.all([getProductsByIds(items.map((i) => i.productId)), getSettings()])
  let subtotal = 0
  for (const i of items) {
    const p = products.find((x) => x.id === i.productId)
    if (!p) return fail('product_unavailable')
    if (!optionOk((p.options ?? []).map((o) => o.tr), i.option)) return fail('invalid_option')
    // All types of a product share its stock.
    if (p.stock < items.reduce((s, x) => (x.productId === i.productId ? s + x.qty : s), 0)) return fail('insufficient_stock')
    subtotal += p.price_kurus * i.qty
  }
  const shipping = shippingFor(subtotal, settings)
  const jar = await cookies()
  const remember = (number: string) =>
    jar.set(ORDER_COOKIE, number, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 7 })

  if (!hasSupabase || !hasIyzico) {
    // shortcut: demo mode without Supabase or iyzico keys. It "pays" instantly and shows a paid mock order;
    // it switches off by itself once both are configured. With a real database but no iyzico keys it refuses,
    // so a live shop can never record fake paid orders; with no database at all the whole site is a demo.
    if (hasSupabase) return fail('unavailable')
    const demo = mockOrders.find((o) => o.status === 'paid')!
    remember(demo.number)
    return { ok: true, url: resultPath(locale, demo.number) }
  }

  try {
    const sb = createServiceSupabase()
    const { data: { user } } = await (await createServerSupabase()).auth.getUser()
    const { data: created, error } = await sb.rpc('create_pending_order', {
      items: items.map((i) => ({ product_id: i.productId, option: i.option ?? null, qty: i.qty })),
      email, address, shipping_kurus: shipping, customer_id: user?.id ?? null,
    })
    if (error) {
      const code = RPC_ERRORS.find((c) => error.message.includes(c))
      if (!code) console.error('[checkout] create_pending_order failed', error)
      return fail(code ?? 'generic')
    }
    const { id, number } = created as { id: string; number: string; total_kurus: number }

    // Basket built from the DB-priced order. iyzico requires price === sum(basketItems.price) and every item price > 0.
    const { data: order, error: readError } = await sb.from('orders')
      .select('total_kurus, shipping_kurus, items:order_items(id, name, option, price_kurus, qty)').eq('id', id).single()
    if (readError) throw readError
    const basketItems = order.items.map((i) => ({
      id: i.id, name: `${i.name}${i.option ? ` (${i.option})` : ''}${i.qty > 1 ? ` x${i.qty}` : ''}`, category1: 'Genel', itemType: 'PHYSICAL' as const,
      price: toTRY(i.price_kurus * i.qty),
    }))
    if (order.shipping_kurus > 0) {
      basketItems.push({ id: 'shipping', name: t('summary.shipping'), category1: 'Kargo', itemType: 'PHYSICAL', price: toTRY(order.shipping_kurus) })
    }

    const h = await headers()
    const site = process.env.NEXT_PUBLIC_SITE_URL || `${h.get('x-forwarded-proto') ?? 'https'}://${h.get('host')}`
    const space = address.full_name.lastIndexOf(' ')
    const iyzAddress = { contactName: address.full_name, city: address.city, country: 'Turkey', address: `${address.line}, ${address.district}`, zipCode: postal_code || undefined }
    const init = await initializeCheckoutForm({
      locale: iyzicoLocale(locale), conversationId: id, basketId: id, paymentGroup: 'PRODUCT', currency: 'TRY',
      price: toTRY(order.total_kurus), paidPrice: toTRY(order.total_kurus),
      callbackUrl: `${site.replace(/\/$/, '')}/api/iyzico/callback?locale=${locale}`,
      buyer: {
        id: user?.id ?? `guest-${id}`,
        name: address.full_name.slice(0, space), surname: address.full_name.slice(space + 1),
        // shortcut: iyzico requires a TCKN; everyone gets a placeholder. Collect a real one if the merchant agreement requires it.
        identityNumber: '11111111111',
        email, gsmNumber: address.phone, registrationAddress: iyzAddress.address, city: address.city, country: 'Turkey',
        zipCode: postal_code || undefined, ip: h.get('x-forwarded-for')?.split(',')[0].trim() || undefined,
      },
      shippingAddress: iyzAddress, billingAddress: iyzAddress, basketItems,
    })
    if (init.status !== 'success' || !init.token || !init.paymentPageUrl) {
      console.error('[checkout] iyzico initialize failed', { order: number, code: init.errorCode, message: init.errorMessage })
      await sb.rpc('mark_order_failed', { p_order_id: id })
      return fail('payment_start')
    }
    const { error: tokenError } = await sb.from('orders').update({ iyzico_token: init.token }).eq('id', id)
    if (tokenError) throw tokenError // without the token the callback could never find this order
    remember(number)
    return { ok: true, url: init.paymentPageUrl }
  } catch (e) {
    console.error('[checkout] unexpected error', e)
    return fail('generic')
  }
}
