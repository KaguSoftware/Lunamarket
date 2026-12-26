import 'server-only'
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

// Minimal iyzico client (no SDK). Auth is IYZWSv2, per https://docs.iyzico.com/en/getting-started/preliminaries/authentication/hmacsha256-auth
const apiKey = process.env.IYZICO_API_KEY ?? ''
const secretKey = process.env.IYZICO_SECRET_KEY ?? ''
const baseUrl = process.env.IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com'
export const iyzicoSandbox = baseUrl.includes('sandbox')
// Sandbox keys on the production deployment would record fake "paid" orders, so they count as missing
// unless IYZICO_ALLOW_SANDBOX=1 (e.g. a demo on the production URL before the merchant account is live).
export const hasIyzico = Boolean(apiKey && secretKey) &&
  !(process.env.VERCEL_ENV === 'production' && iyzicoSandbox && process.env.IYZICO_ALLOW_SANDBOX !== '1')

// signature = hex(HMAC-SHA256(randomKey + uriPath + body, secretKey)); header = "IYZWSv2 " + base64("apiKey:..&randomKey:..&signature:..")
export function iyzicoAuthorization(key: string, secret: string, randomKey: string, path: string, body: string) {
  const signature = createHmac('sha256', secret).update(randomKey + path + body, 'utf8').digest('hex')
  return 'IYZWSv2 ' + Buffer.from(`apiKey:${key}&randomKey:${randomKey}&signature:${signature}`, 'utf8').toString('base64')
}

// Self-check against a vector computed independently with `openssl dgst -sha256 -hmac` (the docs publish no secret key).
console.assert(
  iyzicoAuthorization('sandbox-api-key', 'sandbox-secret-key', '123456789', '/payment/bin/check', '{"binNumber":"589004"}') ===
    'IYZWSv2 YXBpS2V5OnNhbmRib3gtYXBpLWtleSZyYW5kb21LZXk6MTIzNDU2Nzg5JnNpZ25hdHVyZToyZGU2ZjUzMGEzN2FmMmRhNTkyYjg4MzJlNTFmMzJmMjg3MDdjMjJlZjE3ZjcyMTBiODkzMjgxMTgzZmVhOTY3',
  'iyzico IYZWSv2 signature self-check failed',
)

type IyzicoError = { status: 'success' | 'failure'; errorCode?: string; errorMessage?: string; conversationId?: string }

async function post<T>(path: string, payload: object): Promise<T & IyzicoError> {
  if (!hasIyzico) throw new Error('iyzico is not configured')
  const body = JSON.stringify(payload) // signed and sent as the exact same bytes
  const randomKey = `${Date.now()}${randomBytes(6).toString('hex')}`
  const res = await fetch(baseUrl + path, {
    method: 'POST',
    headers: {
      Authorization: iyzicoAuthorization(apiKey, secretKey, randomKey, path, body),
      'x-iyzi-rnd': randomKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body,
    cache: 'no-store',
    signal: AbortSignal.timeout(20_000),
  })
  return (await res.json()) as T & IyzicoError // 4xx bodies carry status: 'failure' + errorCode
}

/** iyzico's pages and messages exist in Turkish and English only. */
export const iyzicoLocale = (locale: string) => (locale === 'tr' ? 'tr' : 'en')

// Amounts go to iyzico as decimal TRY strings; we keep kuruş everywhere else.
export const toTRY = (kurus: number) => (kurus / 100).toFixed(2)

type Address = { contactName: string; city: string; country: string; address: string; zipCode?: string }
export type CheckoutFormInit = {
  locale: 'tr' | 'en'
  conversationId: string
  price: string // must equal the sum of basketItems[].price
  paidPrice: string
  currency: 'TRY'
  basketId: string
  paymentGroup: 'PRODUCT'
  callbackUrl: string
  buyer: {
    id: string; name: string; surname: string; identityNumber: string; email: string; gsmNumber: string
    registrationAddress: string; city: string; country: string; zipCode?: string; ip?: string
  }
  shippingAddress: Address
  billingAddress: Address
  basketItems: { id: string; name: string; category1: string; itemType: 'PHYSICAL' | 'VIRTUAL'; price: string }[]
}

export const initializeCheckoutForm = (params: CheckoutFormInit) =>
  post<{ token?: string; paymentPageUrl?: string; checkoutFormContent?: string; tokenExpireTime?: number }>(
    '/payment/iyzipos/checkoutform/initialize/auth/ecom', params)

// conversationId is deliberately not sent, so the one in the reply is iyzico's stored value, not an echo.
export const retrieveCheckoutForm = (token: string, locale: string = 'tr') =>
  post<{
    token?: string; paymentStatus?: string; paymentId?: string; paidPrice?: number; price?: number
    currency?: string; basketId?: string; fraudStatus?: number
  }>('/payment/iyzipos/checkoutform/auth/ecom/detail', { locale: iyzicoLocale(locale), token })

// Webhook X-IYZ-SIGNATURE-V3 for HPP/Checkout Form, per https://docs.iyzico.com/en/advanced/webhook:
// hex(HMAC-SHA256(secretKey + iyziEventType + iyziPaymentId + token + paymentConversationId + status, secretKey)).
export type IyzicoWebhook = {
  iyziEventType?: string; iyziPaymentId?: string | number; token?: string; paymentConversationId?: string; status?: string
}
export function webhookSignature(p: IyzicoWebhook, secret = secretKey) {
  const data = secret + (p.iyziEventType ?? '') + (p.iyziPaymentId ?? '') + (p.token ?? '') + (p.paymentConversationId ?? '') + (p.status ?? '')
  return createHmac('sha256', secret).update(data, 'utf8').digest('hex')
}
export function verifyWebhook(p: IyzicoWebhook, header: string | null) {
  if (!secretKey || !header) return false
  const a = Buffer.from(webhookSignature(p)), b = Buffer.from(header.trim().toLowerCase())
  return a.length === b.length && timingSafeEqual(a, b)
}

// Self-check against `printf 'sCHECKOUT_FORM_AUTH1t2c3SUCCESS' | openssl dgst -sha256 -hmac s`.
console.assert(
  webhookSignature({ iyziEventType: 'CHECKOUT_FORM_AUTH', iyziPaymentId: 1, token: 't2', paymentConversationId: 'c3', status: 'SUCCESS' }, 's') ===
    '1f014ccddcc3b6c9add744d0332cd6ada11e2c56fc7ad0e8cecfeadb2b769454',
  'iyzico webhook signature self-check failed',
)
