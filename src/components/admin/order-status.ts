import type { BadgeTone } from '@/components/ui'
import type { Order } from '@/lib/types'

// "pending_payment" with a payment id means the customer paid but the order couldn't complete (see checkout).
export const needsAction = (o: Pick<Order, 'status' | 'iyzico_payment_id'>) => o.status === 'pending_payment' && !!o.iyzico_payment_id

// Paid with iyzico test keys (see reconcile.ts): no real money moved.
export const isTestPayment = (o: Pick<Order, 'iyzico_payment_id'>) => !!o.iyzico_payment_id?.startsWith('sandbox:')

/** What the owner sees: the status, or "needsAction" for paid-but-stuck orders. */
export const orderState = (o: Pick<Order, 'status' | 'iyzico_payment_id'>) => (needsAction(o) ? 'needsAction' : o.status)

export const stateTone: Record<ReturnType<typeof orderState>, BadgeTone> = {
  needsAction: 'danger',
  pending_payment: 'neutral',
  paid: 'brand',
  preparing: 'warning',
  shipped: 'brand',
  delivered: 'success',
  cancelled: 'neutral',
  failed: 'neutral',
}

/** Address filter words (?durum=) to the statuses they show. */
export const filters = {
  yeni: 'paid',
  hazirlaniyor: 'preparing',
  kargoda: 'shipped',
  teslim: 'delivered',
  iptal: 'cancelled',
} as const
