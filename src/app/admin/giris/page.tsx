import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { LoginForm } from '@/components/admin/login-form'
import { Wordmark } from '@/components/brand/wordmark'
import { InfoIcon, LogoutIcon } from '@/components/icons'
import { Button, buttonClass } from '@/components/ui'
import { hasSupabase } from '@/lib/supabase/env'
import { getAdminState } from '../_lib/guard'
import { signOut } from './actions'

export default async function AdminLoginPage() {
  const t = await getTranslations('admin.login')
  const tNav = await getTranslations('admin.nav')
  const state = await getAdminState()
  if (state === 'ok' && hasSupabase) redirect('/')

  return (
    <main className="grid min-h-dvh place-items-center px-5 py-10">
      <div className="grid w-full max-w-md gap-8">
        <Wordmark className="h-20 justify-self-center sm:h-24" />
        <section className="grid gap-6 rounded-xl bg-surface p-6 shadow-card sm:p-8">
          {!hasSupabase ? (
            <>
              <span className="grid size-14 place-items-center rounded-full bg-brand-soft text-brand">
                <InfoIcon size={30} />
              </span>
              <h1 className="text-3xl">{t('mockTitle')}</h1>
              <p className="text-muted">{t('mockText')}</p>
              <Link href="/" className={buttonClass({ size: 'lg' })}>
                {t('mockEnter')}
              </Link>
            </>
          ) : state === 'forbidden' ? (
            <>
              <h1 className="text-3xl">{t('noAccessTitle')}</h1>
              <p className="text-muted">{t('noAccessText')}</p>
              <form action={signOut}>
                <Button type="submit" size="lg" variant="secondary" className="w-full">
                  <LogoutIcon />
                  {tNav('signOut')}
                </Button>
              </form>
            </>
          ) : (
            <>
              <div className="grid gap-2">
                <h1 className="text-3xl">{t('title')}</h1>
                <p className="text-muted">{t('text')}</p>
              </div>
              <LoginForm />
            </>
          )}
        </section>
      </div>
    </main>
  )
}
