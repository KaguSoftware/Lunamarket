import { NextResponse, type NextRequest } from 'next/server'
import { resultPath } from '@/app/[locale]/(shop)/odeme/data'
import { hasIyzico, retrieveCheckoutForm } from '@/lib/iyzico'
import { createServiceSupabase } from '@/lib/supabase/admin'
import { hasSupabase } from '@/lib/supabase/env'

// iyzico posts the buyer's browser here (form-encoded `token`) after the payment page.
// Only the token is trusted from this request; the outcome is fetched from iyzico server-to-server.
// Idempotent: an order that has left pending_payment is never touched again.
export async function POST(request: NextRequest) {
  const locale = request.nextUrl.searchParams.get('locale') === 'en' ? 'en' : 'tr'
  const site = process.env.NEXT_PUBLIC_SITE_URL || request.nextUrl.origin
  // 303 turns iyzico's cross-site POST into a GET, on which the Lax order cookie set at checkout is sent again.
  const go = (number = '') => NextResponse.redirect(new URL(resultPath(locale, number), site), 303)

  const token = await request.formData().then((f) => f.get('token'), () => null)
  if (typeof token !== 'string' || !/^[\w-]{1,200}$/.test(token) || !hasSupabase || !hasIyzico) return go()

  try {
    const sb = createServiceSupabase()
    const { data: order, error } = await sb.from('orders')
      .select('id, number, status, total_kurus').eq('iyzico_token', token).maybeSingle()
    if (error) throw error
    if (!order) {
      console.warn('[iyzico] callback with unknown token')
      return go()
    }
    if (order.status !== 'pending_payment') return go(order.number)

    const r = await retrieveCheckoutForm(token, locale)
    if (r.status !== 'success') {
      // Could not confirm either way: leave it pending, the result page says so and the admin can check iyzico.
      console.error('[iyzico] retrieve failed', { order: order.number, code: r.errorCode, message: r.errorMessage })
      return go(order.number)
    }

    if (r.paymentStatus !== 'SUCCESS' || !r.paymentId) {
      await sb.rpc('mark_order_failed', { p_order_id: order.id })
      return go(order.number)
    }

    // Money was taken. Check it is for this order and this amount before counting it as paid.
    // price is the basket total; paidPrice can only be higher (buyer-paid installment interest), never lower.
    const kurus = (v?: number) => Math.round(Number(v) * 100)
    const matches = r.basketId === order.id && (!r.conversationId || r.conversationId === order.id) &&
      r.currency === 'TRY' && kurus(r.price) === order.total_kurus && kurus(r.paidPrice) >= order.total_kurus
    let problem = matches ? null : 'payment does not match the order'
    if (matches) {
      const { error: paidError } = await sb.rpc('mark_order_paid', { p_order_id: order.id, p_payment_id: r.paymentId })
      if (paidError) problem = paidError.message.includes('insufficient_stock') ? 'out of stock after payment' : paidError.message
    }
    if (problem) {
      // Paid but not fulfilled: keep the order pending with the payment id recorded. That pair is the
      // "needs manual refund / contact" marker the result page and admin read.
      console.error(`[iyzico] MANUAL REFUND NEEDED: order ${order.number}, payment ${r.paymentId}: ${problem}`,
        { price: r.price, paidPrice: r.paidPrice, basketId: r.basketId })
      await sb.from('orders').update({ iyzico_payment_id: r.paymentId }).eq('id', order.id).eq('status', 'pending_payment')
    }
    return go(order.number)
  } catch (e) {
    console.error('[iyzico] callback error', e)
    return go()
  }
}
