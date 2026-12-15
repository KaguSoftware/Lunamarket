import { getTranslations } from 'next-intl/server'
import { requireUser } from '@/components/account/auth'
import { getProfile } from '@/components/account/data'
import { ProfileForm } from '@/components/account/profile-form'

export default async function ProfilePage({ params }: PageProps<'/[locale]/hesap/bilgilerim'>) {
  const { locale } = await params
  const user = await requireUser(locale, '/hesap/bilgilerim')
  const [t, profile] = await Promise.all([getTranslations({ locale, namespace: 'account' }), getProfile(user.id)])
  return (
    <section className="grid gap-5">
      {user.mock ? <p className="rounded-md bg-warning-soft p-4 font-semibold text-warning">{t('demoBanner')}</p> : null}
      <div className="grid gap-1">
        <h2 className="text-2xl">{t('profile.title')}</h2>
        <p className="text-lg text-muted">{t('profile.intro')}</p>
      </div>
      <ProfileForm email={user.email} fullName={profile.full_name ?? ''} phone={profile.phone ?? ''} />
    </section>
  )
}
