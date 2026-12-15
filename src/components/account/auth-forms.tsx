'use client'

import { useActionState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Button, Checkbox, Input } from '@/components/ui'
import { requestPasswordReset, signIn, signUp, updatePassword } from './auth-actions'
import { FormMessage, HiddenFields, useFocusFirstError, PasswordInput } from './form-bits'
import type { FormState } from './shared'

const empty: FormState = {}

export function LoginForm({ next }: { next?: string }) {
  const t = useTranslations('account.auth')
  const locale = useLocale()
  const [s, action, pending] = useActionState(signIn, empty)
  const formRef = useFocusFirstError(s)
  return (
    <form ref={formRef} action={action} noValidate className="grid gap-5">
      <HiddenFields locale={locale} next={next} />
      <FormMessage state={s} />
      <Input name="email" type="email" label={t('email')} autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" defaultValue={s.values?.email} error={s.errors?.email} required />
      <PasswordInput name="password" label={t('password')} autoComplete="current-password" enterKeyHint="go" error={s.errors?.password} required />
      <Link href="/sifremi-unuttum" className="inline-flex min-h-12 w-fit items-center font-bold text-brand underline-offset-4 hover:underline">
        {t('login.forgot')}
      </Link>
      <Button type="submit" size="lg" loading={pending}>{t('login.submit')}</Button>
    </form>
  )
}

export function RegisterForm({ next }: { next?: string }) {
  const t = useTranslations('account.auth')
  const locale = useLocale()
  const [s, action, pending] = useActionState(signUp, empty)
  const formRef = useFocusFirstError(s)
  if (s.ok) return <FormMessage state={s} />
  return (
    <form ref={formRef} action={action} noValidate className="grid gap-5">
      <HiddenFields locale={locale} next={next} />
      <FormMessage state={s} />
      <Input name="fullName" label={t('register.fullName')} autoComplete="name" autoCapitalize="words" enterKeyHint="next" defaultValue={s.values?.fullName} error={s.errors?.fullName} required />
      <Input name="email" type="email" label={t('email')} autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" defaultValue={s.values?.email} error={s.errors?.email} required />
      <PasswordInput name="password" label={t('password')} hint={t('register.passwordHint')} autoComplete="new-password" enterKeyHint="next" error={s.errors?.password} required />
      <div className="grid gap-1">
        <Checkbox
          name="consent"
          aria-invalid={s.errors?.consent ? true : undefined}
          label={t.rich('register.consent', {
            link: (c) => (
              <Link href="/yasal/kvkk" target="_blank" className="font-bold text-brand underline">{c}</Link>
            ),
          })}
        />
        {s.errors?.consent ? <p role="alert" className="text-sm font-semibold text-danger">{s.errors.consent}</p> : null}
      </div>
      <Button type="submit" size="lg" loading={pending}>{t('register.submit')}</Button>
    </form>
  )
}

export function ForgotForm() {
  const t = useTranslations('account.auth')
  const locale = useLocale()
  const [s, action, pending] = useActionState(requestPasswordReset, empty)
  const formRef = useFocusFirstError(s)
  if (s.ok) return <FormMessage state={s} />
  return (
    <form ref={formRef} action={action} noValidate className="grid gap-5">
      <HiddenFields locale={locale} />
      <FormMessage state={s} />
      <Input name="email" type="email" label={t('email')} autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" defaultValue={s.values?.email} error={s.errors?.email} required />
      <Button type="submit" size="lg" loading={pending}>{t('forgot.submit')}</Button>
    </form>
  )
}

export function ResetForm() {
  const t = useTranslations('account.auth')
  const locale = useLocale()
  const [s, action, pending] = useActionState(updatePassword, empty)
  const formRef = useFocusFirstError(s)
  return (
    <form ref={formRef} action={action} noValidate className="grid gap-5">
      <HiddenFields locale={locale} />
      <FormMessage state={s} />
      <PasswordInput name="password" label={t('reset.password')} hint={t('register.passwordHint')} autoComplete="new-password" enterKeyHint="next" error={s.errors?.password} required />
      <PasswordInput name="confirm" label={t('reset.confirm')} autoComplete="new-password" enterKeyHint="go" error={s.errors?.confirm} required />
      <Button type="submit" size="lg" loading={pending}>{t('reset.submit')}</Button>
    </form>
  )
}
