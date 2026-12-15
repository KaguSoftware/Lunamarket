import { z } from 'zod'

// Shared by the form (per-step checks) and the Server Action (the real trust boundary).
// Each field has one translated message: checkout.fields.<name>.error.

// Accepts "0532 123 45 67", "+90 532 123 45 67", "5321234567"; stores "+905321234567" (iyzico's gsmNumber format).
const phone = z.string().transform((v, ctx) => {
  let d = v.replace(/\D/g, '')
  if (d.length === 12 && d.startsWith('90')) d = d.slice(2)
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  if (!/^[2-5]\d{9}$/.test(d)) {
    ctx.addIssue({ code: 'custom', message: 'phone' })
    return z.NEVER
  }
  return `+90${d}`
})

const text = (min: number, max: number) => z.string().trim().min(min).max(max)

export const contactSchema = z.object({
  email: z.string().trim().pipe(z.email().max(254)),
  full_name: text(3, 100).refine((v) => v.includes(' ')), // iyzico needs a name and a surname
  phone,
  city: text(2, 60),
  district: text(2, 60),
  line: text(5, 250),
  postal_code: z.string().trim().regex(/^(\d{5})?$/),
})

export const checkoutSchema = z.object({
  locale: z.enum(['tr', 'en']),
  items: z.array(z.object({ productId: z.uuid(), qty: z.number().int().min(1).max(99) })).min(1).max(50),
  contact: contactSchema,
  shipping: z.literal('standard'), // the only delivery option for now
  accepted: z.literal(true),
})

export type ContactInput = z.input<typeof contactSchema>
export type CheckoutInput = z.input<typeof checkoutSchema>
export type ContactField = keyof ContactInput

// First failing field per path, e.g. { phone: true, email: true } → the form shows fields.<name>.error.
export const fieldErrors = (error: z.ZodError) =>
  Object.fromEntries(error.issues.map((i) => [String(i.path.at(-1)), true])) as Partial<Record<string, true>>

export const cartItemsSchema = checkoutSchema.shape.items

// Display-only pricing of the cart. `missing` = ids no longer for sale, so the form can drop them from the cart.
export type Quote = {
  lines: { id: string; name: string; image: string | null; price: number; qty: number }[]
  missing: string[]; subtotal: number; shipping: number; total: number; freeOver: number
}

export type CheckoutResult =
  | { ok: true; url: string }
  | { ok: false; error: string; fields?: Partial<Record<string, true>> }
