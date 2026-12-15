'use server'

import { z } from 'zod'
import * as store from '@/lib/data/admin-mock-store'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { OrderStatus } from '@/lib/types'
import { assertAdmin, refreshShop, type ActionResult } from '../../_lib/guard'

// The only moves the owner can make, and the statuses each one may start from.
const allowedFrom: Record<string, OrderStatus[]> = {
  preparing: ['paid'],
  shipped: ['preparing'],
  delivered: ['shipped'],
  cancelled: ['paid', 'preparing'],
}

export async function setOrderStatus(id: string, to: 'preparing' | 'shipped' | 'delivered' | 'cancelled'): Promise<ActionResult> {
  await assertAdmin()
  const parsed = z.object({ id: z.guid(), to: z.enum(['preparing', 'shipped', 'delivered', 'cancelled']) }).safeParse({ id, to })
  if (!parsed.success) return { ok: false, error: 'invalid' }
  const from = allowedFrom[parsed.data.to]
  let changed: boolean
  if (parsed.data.to === 'cancelled') {
    // Cancelling also puts the items back in stock, in one database transaction (public.cancel_order).
    if (!hasSupabase) changed = store.cancelOrder(parsed.data.id)
    else {
      const { data, error } = await (await createServerSupabase()).rpc('cancel_order', { p_order_id: parsed.data.id })
      if (error) return { ok: false, error: 'db' }
      changed = data === true
    }
  } else if (!hasSupabase) changed = store.setOrderStatus(parsed.data.id, parsed.data.to, from)
  else {
    // The status filter makes this safe against double clicks and two open tabs: only a valid move updates a row.
    const { data, error } = await (await createServerSupabase())
      .from('orders').update({ status: parsed.data.to }).eq('id', parsed.data.id).in('status', from).select('id')
    if (error) return { ok: false, error: 'db' }
    changed = data.length > 0
  }
  // Cancelling does not refund; the owner refunds in iyzico (the dialog says so).
  refreshShop('orders', 'products')
  return changed ? { ok: true, data: undefined } : { ok: false, error: 'stale' }
}
