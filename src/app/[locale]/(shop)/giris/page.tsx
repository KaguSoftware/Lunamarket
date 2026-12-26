import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { Link, redirect } from '@/i18n/navigation'
import { AuthShell } from '@/components/account/auth-shell'
import { LoginForm } from '@/components/account/auth-forms'
import { getSessionUser } from '@/components/account/auth'
import { safeNext } from '@/components/account/shared'

export async function generateMetadata({ params }: PageProps<'/[locale]/giris'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'account.auth' })
  return { title: t('login.title') }
}

export default function LoginPage({ params, searchParams }: PageProps<'/[locale]/giris'>) {
  return (
    // A screen tall while it streams and after, so the footer never jumps.
    <div className="min-h-svh">
      <Suspense>
        <Login params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  )
}

async function Login({ params, searchParams }: Pick<PageProps<'/[locale]/giris'>, 'params' | 'searchParams'>) {
  const [{ locale }, sp] = await Promise.all([params, searchParams])
  const next = safeNext(sp.next)
  const user = await getSessionUser()
  if (user && !user.mock) redirect({ href: next, locale })
  const t = await getTranslations({ locale, namespace: 'account.auth' })
  return (
    <AuthShell
      title={t('login.title')}
      subtitle={sp.error === 'link' ? t('linkProblem') : t('login.subtitle')}
      footer={
        <>
          {t('login.noAccount')}{' '}
          <Link href={next === '/hesap' ? '/kayit' : `/kayit?next=${encodeURIComponent(next)}`} className="font-bold text-brand underline-offset-4 hover:underline">
            {t('login.register')}
          </Link>
        </>
      }
    >
      <LoginForm next={next} />
    </AuthShell>
  )
}
