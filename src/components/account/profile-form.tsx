'use client'

import { useActionState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Button, Input } from '@/components/ui'
import { updateProfile } from './account-actions'
import { FormMessage, HiddenFields, useFocusFirstError } from './form-bits'
import type { FormState } from './shared'

export function ProfileForm({ email, fullName, phone }: { email: string; fullName: string; phone: string }) {
  const t = useTranslations('account.profile')
  const locale = useLocale()
  const [s, action, pending] = useActionState<FormState, FormData>(updateProfile, {})
  const formRef = useFocusFirstError(s)
  return (
    <form ref={formRef} action={action} noValidate className="grid max-w-xl gap-5">
      <HiddenFields locale={locale} />
      <FormMessage state={s} />
      <Input label={t('email')} hint={t('emailHint')} value={email} readOnly disabled />
      <Input name="fullName" label={t('fullName')} autoComplete="name" autoCapitalize="words" enterKeyHint="next" defaultValue={s.values?.fullName ?? fullName} error={s.errors?.fullName} required />
      <Input name="phone" type="tel" label={t('phone')} autoComplete="tel" inputMode="tel" enterKeyHint="done" defaultValue={s.values?.phone ?? phone} error={s.errors?.phone} />
      <Button type="submit" size="lg" loading={pending} className="max-sm:w-full sm:w-fit">{t('save')}</Button>
    </form>
  )
}
