import { revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'
import { hasIyzico, verifyWebhook, type IyzicoWebhook } from '@/lib/iyzico'
import { reconcileByToken } from '@/lib/payments/reconcile'
import { hasSupabase } from '@/lib/supabase/env'

// iyzico's server-to-server notification (set the URL in the merchant panel; the V3 signature must be
// enabled by iyzico). The payload is only a hint: reconcileByToken re-asks iyzico before changing anything.
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as IyzicoWebhook | null
  if (!body || !verifyWebhook(body, request.headers.get('x-iyz-signature-v3'))) {
    return Response.json({ error: 'bad signature' }, { status: 401 })
  }
  // Other event types (e.g. pay-with-iyzico) carry no checkout token of ours: acknowledge so iyzico stops retrying.
  if (typeof body.token !== 'string' || !/^[\w-]{1,200}$/.test(body.token) || !hasSupabase || !hasIyzico) {
    return Response.json({ ok: true })
  }
  try {
    const r = await reconcileByToken(body.token)
    if (r?.paidNow) revalidateTag('products', { expire: 0 })
    return Response.json({ ok: true })
  } catch (e) {
    console.error('[iyzico] webhook error', e)
    return Response.json({ error: 'retry' }, { status: 500 }) // non-2xx: iyzico retries later
  }
}
