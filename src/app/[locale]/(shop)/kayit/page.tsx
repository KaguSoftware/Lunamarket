import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { AuthShell } from '@/components/account/auth-shell'
import { RegisterForm } from '@/components/account/auth-forms'
import { safeNext } from '@/components/account/shared'

export default function RegisterPage({ params, searchParams }: PageProps<'/[locale]/kayit'>) {
  return (
    <Suspense>
      <Register params={params} searchParams={searchParams} />
    </Suspense>
  )
}

async function Register({ params, searchParams }: Pick<PageProps<'/[locale]/kayit'>, 'params' | 'searchParams'>) {
  const [{ locale }, sp] = await Promise.all([params, searchParams])
  const next = safeNext(sp.next)
  const t = await getTranslations({ locale, namespace: 'account.auth' })
  return (
    <AuthShell
      title={t('register.title')}
      subtitle={t('register.subtitle')}
      footer={
        <>
          {t('register.haveAccount')}{' '}
          <Link href={next === '/hesap' ? '/giris' : `/giris?next=${encodeURIComponent(next)}`} className="font-bold text-brand underline-offset-4 hover:underline">
            {t('register.login')}
          </Link>
        </>
      }
    >
      <RegisterForm next={next} />
    </AuthShell>
  )
}
