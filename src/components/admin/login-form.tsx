'use client'

import { useTranslations } from 'next-intl'
import { useActionState, useState } from 'react'
import { signIn } from '@/app/admin/giris/actions'
import { AlertIcon, EyeIcon, EyeOffIcon } from '@/components/icons'
import { Button, IconButton, Input } from '@/components/ui'

export function LoginForm() {
  const t = useTranslations('admin.login')
  const [state, action, pending] = useActionState(signIn, undefined)
  const [show, setShow] = useState(false)
  return (
    <form action={action} noValidate className="grid gap-5">
      {state?.error ? (
        <p role="alert" className="flex items-start gap-2 rounded-md bg-danger-soft p-4 font-semibold text-danger">
          <AlertIcon className="mt-0.5 shrink-0" />
          {t(state.error)}
        </p>
      ) : null}
      <Input label={t('email')} name="email" type="email" autoComplete="username" inputMode="email" required />
      <Input
        label={t('password')}
        name="password"
        type={show ? 'text' : 'password'}
        autoComplete="current-password"
        required
        className="pe-1"
        suffix={
          <IconButton size="sm" aria-label={show ? t('hidePassword') : t('showPassword')} aria-pressed={show} onClick={() => setShow(!show)}>
            {show ? <EyeOffIcon /> : <EyeIcon />}
          </IconButton>
        }
      />
      <Button type="submit" size="lg" loading={pending}>
        {t('submit')}
      </Button>
    </form>
  )
}
