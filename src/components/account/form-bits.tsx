'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import { AlertIcon, CheckIcon, EyeIcon, EyeOffIcon, InfoIcon } from '@/components/icons'
import { IconButton, Input, type InputProps } from '@/components/ui'
import type { FormState } from './shared'

/** Success, notice or error banner for a form. Announced to screen readers. */
export function FormMessage({ state }: { state: FormState }) {
  if (!state.message) return null
  const kind = state.ok ? 'ok' : state.notice ? 'notice' : 'error'
  const Icon = kind === 'ok' ? CheckIcon : kind === 'notice' ? InfoIcon : AlertIcon
  const tone = {
    ok: 'bg-success-soft text-success',
    notice: 'bg-warning-soft text-warning',
    error: 'bg-danger-soft text-danger',
  }[kind]
  return (
    <p role={kind === 'error' ? 'alert' : 'status'} className={`flex items-start gap-3 rounded-md p-4 font-semibold ${tone}`}>
      <Icon className="mt-0.5 shrink-0" />
      <span>{state.message}</span>
    </p>
  )
}

/** Kit Input with a show/hide toggle (no browser-default reveal button). */
export function PasswordInput(props: Omit<InputProps, 'type' | 'suffix'>) {
  const t = useTranslations('account.auth')
  const [shown, setShown] = useState(false)
  return (
    <Input
      {...props}
      type={shown ? 'text' : 'password'}
      suffix={
        <IconButton
          size="sm"
          aria-label={shown ? t('hidePassword') : t('showPassword')}
          aria-pressed={shown}
          onClick={() => setShown((s) => !s)}
          className="-me-3"
        >
          {shown ? <EyeOffIcon /> : <EyeIcon />}
        </IconButton>
      }
    />
  )
}

export function HiddenFields({ locale, next }: { locale: string; next?: string }) {
  return (
    <>
      <input type="hidden" name="locale" value={locale} />
      {next ? <input type="hidden" name="next" value={next} /> : null}
    </>
  )
}

export const Stack = ({ children }: { children: ReactNode }) => <div className="grid gap-5">{children}</div>

/** After a failed submit: focus the first invalid input (or the error banner) and scroll it into view. */
export function useFocusFirstError(state: FormState) {
  const ref = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (!state.errors && !state.message) return
    const el = ref.current?.querySelector<HTMLElement>('[aria-invalid=true], [role=alert]')
    if (el?.matches('input, textarea')) el.focus({ preventScroll: true })
    el?.scrollIntoView({ block: 'center' })
  }, [state])
  return ref
}
