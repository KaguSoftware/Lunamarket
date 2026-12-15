import 'server-only'
import { createHmac, randomBytes } from 'node:crypto'

// Minimal iyzico client (no SDK). Auth is IYZWSv2, per https://docs.iyzico.com/en/getting-started/preliminaries/authentication/hmacsha256-auth
const apiKey = process.env.IYZICO_API_KEY ?? ''
const secretKey = process.env.IYZICO_SECRET_KEY ?? ''
const baseUrl = process.env.IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com'
export const hasIyzico = Boolean(apiKey && secretKey)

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
export const retrieveCheckoutForm = (token: string, locale: 'tr' | 'en' = 'tr') =>
  post<{
    token?: string; paymentStatus?: string; paymentId?: string; paidPrice?: number; price?: number
    currency?: string; basketId?: string; fraudStatus?: number
  }>('/payment/iyzipos/checkoutform/auth/ecom/detail', { locale, token })
