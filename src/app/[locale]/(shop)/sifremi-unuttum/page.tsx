import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { AuthShell } from '@/components/account/auth-shell'
import { ForgotForm } from '@/components/account/auth-forms'

export async function generateMetadata({ params }: PageProps<'/[locale]/sifremi-unuttum'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'account.auth' })
  return { title: t('forgot.title') }
}

export default async function ForgotPage({ params }: PageProps<'/[locale]/sifremi-unuttum'>) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'account.auth' })
  return (
    <AuthShell
      title={t('forgot.title')}
      subtitle={t('forgot.subtitle')}
      footer={<Link href="/giris" className="font-bold text-brand underline-offset-4 hover:underline">{t('forgot.back')}</Link>}
    >
      <ForgotForm />
    </AuthShell>
  )
}
