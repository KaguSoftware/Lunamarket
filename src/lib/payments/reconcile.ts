import 'server-only'
import { iyzicoSandbox, retrieveCheckoutForm } from '@/lib/iyzico'
import { createServiceSupabase } from '@/lib/supabase/admin'

export type Reconciled = { number: string; paidNow: boolean } | null

// Settles one checkout from iyzico's server-to-server answer. The callback, the result page, the cron
// and the webhook all call this, so whichever runs first wins and the rest are no-ops.
// Only the token is trusted from the caller. paidNow is true when stock was just decremented: the caller
// must then invalidate the 'products' tag with the API its context allows.
export async function reconcileByToken(token: string, locale: 'tr' | 'en' = 'tr'): Promise<Reconciled> {
  const sb = createServiceSupabase()
  const { data: order, error } = await sb.from('orders')
    .select('id, number, status, total_kurus').eq('iyzico_token', token).maybeSingle()
  if (error) throw error
  if (!order) {
    console.warn('[iyzico] unknown token')
    return null
  }
  const done = { number: order.number as string, paidNow: false }
  // 'failed' is retried too: iyzico can report success after an earlier FAILURE, and a later success wins.
  if (order.status !== 'pending_payment' && order.status !== 'failed') return done

  const r = await retrieveCheckoutForm(token, locale)
  if (r.status !== 'success') {
    // Could not confirm either way: leave it as is, the cron retries.
    console.error('[iyzico] retrieve failed', { order: order.number, code: r.errorCode, message: r.errorMessage })
    return done
  }

  // Only an explicit FAILURE (or a fraud rejection) is final. Intermediate states such as INIT_CREDIT /
  // PENDING_CREDIT stay pending, and the cron asks again.
  if (r.paymentStatus === 'FAILURE' || (r.paymentStatus === 'SUCCESS' && r.fraudStatus === -1)) {
    await sb.rpc('mark_order_failed', { p_order_id: order.id })
    return done
  }
  if (r.paymentStatus !== 'SUCCESS' || !r.paymentId) return done

  // Money was taken. Check it is for this order and this amount before counting it as paid.
  // price is the basket total; paidPrice can only be higher (buyer-paid installment interest), never lower.
  const kurus = (v?: number) => Math.round(Number(v) * 100)
  const matches = r.basketId === order.id && (!r.conversationId || r.conversationId === order.id) &&
    r.currency === 'TRY' && kurus(r.price) === order.total_kurus && kurus(r.paidPrice) >= order.total_kurus
  if (matches && r.fraudStatus === 0) {
    // iyzico's fraud check is still reviewing it ("for 0, wait for notification"). The payment id is
    // deliberately not recorded, so the order stays plain pending and the cron/webhook pick it up again.
    console.warn(`[iyzico] fraud review pending: order ${order.number}, payment ${r.paymentId}`)
    return done
  }
  // Test-mode payments are tagged so the admin can tell them apart from real money.
  const paymentId = iyzicoSandbox ? `sandbox:${r.paymentId}` : r.paymentId
  let problem = !matches ? 'payment does not match the order'
    : r.fraudStatus !== 1 ? `unexpected fraudStatus ${r.fraudStatus}` : null
  if (!problem) {
    const { data: paidNow, error: paidError } = await sb.rpc('mark_order_paid', { p_order_id: order.id, p_payment_id: paymentId })
    if (!paidError) return { ...done, paidNow: paidNow === true }
    problem = paidError.message.includes('insufficient_stock') ? 'out of stock after payment' : paidError.message
  }
  // Paid but not fulfilled: pending_payment with the payment id recorded is the "needs manual refund /
  // contact" marker the result page and admin read. A 'failed' order is moved back to pending for that.
  console.error(`[iyzico] MANUAL REFUND NEEDED: order ${order.number}, payment ${r.paymentId}: ${problem}`,
    { price: r.price, paidPrice: r.paidPrice, basketId: r.basketId, fraudStatus: r.fraudStatus })
  await sb.from('orders').update({ status: 'pending_payment', iyzico_payment_id: paymentId })
    .eq('id', order.id).in('status', ['pending_payment', 'failed'])
  return done
}
