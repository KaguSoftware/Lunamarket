import { z } from 'zod'
import { latinDigits } from '@/lib/fold'

// What every account Server Action returns to its form. Messages are already translated.
export type FormState = {
  ok?: boolean
  message?: string // success text or error banner
  notice?: boolean // true: the "database not connected" notice
  errors?: Record<string, string>
  values?: Record<string, string> // echoed back so a failed submit keeps what was typed (never passwords)
}

export type AccountAddress = {
  id: string
  label: string | null
  full_name: string
  phone: string
  city: string
  district: string
  line: string
  postal_code: string | null
  is_default: boolean
}

// zod messages are translation keys under account.errors
const email = z.string().trim().toLowerCase().email('emailInvalid').max(254, 'tooLong')
const password = z
  .string()
  .min(8, 'passwordRules')
  .max(72, 'passwordRules') // bcrypt silently truncates beyond 72 bytes
  .regex(/\p{L}/u, 'passwordRules')
  .regex(/\d/, 'passwordRules')
const name = z.string().trim().min(2, 'nameShort').max(80, 'tooLong')
// shortcut: loose phone check (digits plus + ( ) - and spaces, 10-15 digits); use libphonenumber if international numbers matter
const phone = z
  .string()
  .trim()
  .overwrite(latinDigits)
  .regex(/^\+?[\d\s()-]+$/, 'phoneInvalid')
  .refine((v) => v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15, 'phoneInvalid')
const text = (max: number) => z.string().trim().min(1, 'required').max(max, 'tooLong')

export const loginSchema = z.object({ email, password: z.string().min(1, 'required').max(72, 'tooLong') })
export const registerSchema = z.object({
  fullName: name,
  email,
  password,
  consent: z.literal('on', 'consentRequired'),
})
export const forgotSchema = z.object({ email })
export const resetSchema = z
  .object({ password, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { path: ['confirm'], message: 'passwordMismatch' })
export const profileSchema = z.object({
  fullName: name,
  phone: z.union([z.literal(''), phone]),
})
export const addressSchema = z.object({
  id: z.union([z.literal(''), z.uuid()]).optional(),
  label: z.string().trim().max(40, 'tooLong'),
  fullName: name,
  phone,
  city: text(60),
  district: text(60),
  line: text(250),
  postalCode: z.union([z.literal(''), z.string().overwrite(latinDigits).regex(/^\d{5}$/, 'postalInvalid')]),
})

/** FormData -> plain strings (files and missing fields become ''). */
export const fromForm = (fd: FormData) =>
  Object.fromEntries([...fd.entries()].map(([k, v]) => [k, typeof v === 'string' ? v : '']))

/** Same-site paths only: blocks //evil.com, https://evil.com, backslashes and control/whitespace tricks (URL parsing drops tabs, so "/\t/evil.com" would escape). */
export function safePath(v: unknown, fallback = '/hesap'): string {
  if (typeof v !== 'string' || !v.startsWith('/') || /[\\\u0000-\u001f\u007f\s]/.test(v)) return fallback
  const u = new URL(v, 'http://x')
  // Dot segments can collapse into "//host" ("/.//x"), and dropping a locale can expose an empty segment ("/en//x"):
  // a local path has no empty segment and no encoded slash or backslash.
  return u.origin === 'http://x' && !/\/\/|%2f|%5c/i.test(u.pathname) ? u.pathname + u.search : fallback
}
/** Like safePath but drops a leading locale segment, because next-intl re-adds it. */
export function safeNext(v: unknown, fallback = '/hesap') {
  const path = safePath(v, fallback).replace(/^\/(tr|en|fr|fa)(?=\/|$|\?)/, '')
  return path.startsWith('?') ? `/${path}` : path || fallback
}
