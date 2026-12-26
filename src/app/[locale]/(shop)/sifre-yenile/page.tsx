import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { AuthShell } from '@/components/account/auth-shell'
import { ResetForm } from '@/components/account/auth-forms'

// The email link signs the user in (via /api/auth/confirm) and lands here; updatePassword checks the session.
export async function generateMetadata({ params }: PageProps<'/[locale]/sifre-yenile'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'account.auth' })
  return { title: t('reset.title') }
}

export default async function ResetPage({ params }: PageProps<'/[locale]/sifre-yenile'>) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'account.auth' })
  return (
    <AuthShell title={t('reset.title')} subtitle={t('reset.subtitle')}>
      <ResetForm />
    </AuthShell>
  )
}
