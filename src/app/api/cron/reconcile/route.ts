import { timingSafeEqual } from 'node:crypto'
import { revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'
import { hasIyzico } from '@/lib/iyzico'
import { reconcileByToken } from '@/lib/payments/reconcile'
import { createServiceSupabase } from '@/lib/supabase/admin'
import { hasSupabase } from '@/lib/supabase/env'

// Vercel Cron (vercel.json: daily on Hobby; use "*/10 * * * *" on Pro) sends `Authorization: Bearer $CRON_SECRET`. Re-asks iyzico about checkouts whose
// callback never arrived or ended undecided, so a buyer who closed the tab after paying is never lost.
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET
  const given = Buffer.from(request.headers.get('authorization') ?? '')
  const expected = Buffer.from(`Bearer ${secret}`)
  if (!secret || given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return Response.json({ error: 'unauthorized' }, { status: 401 })
  }
  if (!hasSupabase || !hasIyzico) return Response.json({ checked: 0, skipped: 'not configured' })

  const now = Date.now()
  const { data: orders, error } = await createServiceSupabase().from('orders')
    .select('iyzico_token')
    .in('status', ['pending_payment', 'failed'])
    .not('iyzico_token', 'is', null)
    .is('iyzico_payment_id', null)
    .gte('created_at', new Date(now - 2 * 86_400_000).toISOString())
    .lte('created_at', new Date(now - 10 * 60_000).toISOString()) // give the live callback time first
    .order('status') // enum order puts pending_payment before failed, so undecided checkouts go first
    .order('created_at', { ascending: false })
    .limit(50) // shortcut: 50 per run, sequential; raise or paginate if checkouts ever exceed that per run
  if (error) {
    console.error('[cron] reconcile query failed', error)
    return Response.json({ error: 'query failed' }, { status: 500 })
  }

  let paid = 0, failed = 0
  for (const o of orders) {
    try {
      if ((await reconcileByToken(o.iyzico_token as string))?.paidNow) paid++
    } catch (e) {
      failed++
      console.error('[cron] reconcile error', e)
    }
  }
  if (paid) revalidateTag('products', { expire: 0 })
  return Response.json({ checked: orders.length, paid, errors: failed })
}
