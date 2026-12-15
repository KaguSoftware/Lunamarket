import 'server-only'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { DashboardStats, Order, OrderFilter, OrderItem, OrderStatus } from '@/lib/types'
import { mockOrders, mockProducts } from './mock'
import { orderSearchTerm } from './util'

const SELECT = '*, items:order_items(*)'
const LOW_STOCK = 5 // at or below this many left counts as "low"
const REVENUE: OrderStatus[] = ['paid', 'preparing', 'shipped', 'delivered']
type Row = Omit<Order, 'items'> & { items: (Omit<OrderItem, 'product_id'> & { product_id: string | null })[] | null }
const toOrder = (r: Row): Order => ({ ...r, items: (r.items ?? []).map((i) => ({ ...i, product_id: i.product_id ?? '' })) })
const newestFirst = (a: Order, b: Order) => b.created_at.localeCompare(a.created_at)

// Turkey has been on fixed UTC+3 since 2016, so "today" starts at 00:00 +03:00.
const todayStart = () => new Date(`${new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Istanbul' })}T00:00:00+03:00`)

export async function getOrdersForUser(userId: string): Promise<Order[]> {
  if (!hasSupabase) return mockOrders.filter((o) => o.user_id === userId).sort(newestFirst)
  const { data, error } = await (await createServerSupabase()).from('orders').select(SELECT).eq('user_id', userId).order('created_at', { ascending: false })
  if (error) throw error
  return (data as unknown as Row[]).map(toOrder)
}

// Row-level security limits this to the owner (or an admin). Guests confirm via the service client instead.
export async function getOrderByNumber(number: string): Promise<Order | null> {
  if (!hasSupabase) return mockOrders.find((o) => o.number === number) ?? null
  const { data, error } = await (await createServerSupabase()).from('orders').select(SELECT).eq('number', number).maybeSingle()
  if (error) throw error
  return data ? toOrder(data as unknown as Row) : null
}

export async function getOrdersAdmin(filter: OrderFilter = {}): Promise<Order[]> {
  const limit = filter.limit ?? 200
  const q = orderSearchTerm(filter.q)
  if (!hasSupabase) {
    return mockOrders
      .filter((o) => (!filter.status || o.status === filter.status) && (!q || `${o.number} ${o.email}`.toLowerCase().includes(q.toLowerCase())))
      .sort(newestFirst).slice(0, limit)
  }
  let query = (await createServerSupabase()).from('orders').select(SELECT).order('created_at', { ascending: false }).limit(limit)
  if (filter.status) query = query.eq('status', filter.status)
  if (q) query = query.or(`number.ilike.%${q}%,email.ilike.%${q}%`)
  const { data, error } = await query
  if (error) throw error
  return (data as unknown as Row[]).map(toOrder)
}

// Paid in iyzico but still pending_payment: always fetched on their own so the 200-row limit never hides them.
export async function getNeedsActionOrders(): Promise<Order[]> {
  if (!hasSupabase) return mockOrders.filter((o) => o.status === 'pending_payment' && o.iyzico_payment_id).sort(newestFirst)
  const { data, error } = await (await createServerSupabase()).from('orders').select(SELECT)
    .eq('status', 'pending_payment').not('iyzico_payment_id', 'is', null).order('created_at', { ascending: false })
  if (error) throw error
  return (data as unknown as Row[]).map(toOrder)
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const start = todayStart()
  if (!hasSupabase) {
    const today = mockOrders.filter((o) => REVENUE.includes(o.status) && new Date(o.created_at) >= start)
    return {
      ordersToday: today.length,
      revenueTodayKurus: today.reduce((s, o) => s + o.total_kurus, 0),
      lowStock: mockProducts.filter((p) => p.active && p.stock <= LOW_STOCK).length,
      pendingOrders: mockOrders.filter((o) => o.status === 'paid' || o.status === 'preparing').length,
      needsAction: mockOrders.filter((o) => o.status === 'pending_payment' && o.iyzico_payment_id).length,
    }
  }
  const sb = await createServerSupabase()
  const [today, low, pending, stuck] = await Promise.all([
    sb.from('orders').select('total_kurus').in('status', REVENUE).gte('created_at', start.toISOString()),
    sb.from('products').select('id', { count: 'exact', head: true }).eq('active', true).lte('stock', LOW_STOCK),
    sb.from('orders').select('id', { count: 'exact', head: true }).in('status', ['paid', 'preparing']),
    sb.from('orders').select('id', { count: 'exact', head: true }).eq('status', 'pending_payment').not('iyzico_payment_id', 'is', null),
  ])
  for (const r of [today, low, pending, stuck]) if (r.error) throw r.error
  const rows = today.data as { total_kurus: number }[] // shortcut: summed in JS, fine for one day of a small shop; use an RPC if volume grows
  return {
    ordersToday: rows.length,
    revenueTodayKurus: rows.reduce((s, o) => s + o.total_kurus, 0),
    lowStock: low.count ?? 0,
    pendingOrders: pending.count ?? 0,
    needsAction: stuck.count ?? 0,
  }
}
