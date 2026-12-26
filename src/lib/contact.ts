import { z } from 'zod'

// One rule for the admin form and its Server Action. Both fields may be left empty.
export function phoneOk(value: string) {
  const v = value.trim()
  const digits = v.replace(/\D/g, '').length
  return !v || (/^[0-9 +()-]+$/.test(v) && digits >= 10 && digits <= 15)
}

export function emailOk(value: string) {
  const v = value.trim()
  return !v || (v.length <= 254 && z.regexes.email.test(v))
}
