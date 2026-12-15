import { getTranslations } from 'next-intl/server'
import { requireUser } from '@/components/account/auth'
import { AddressesManager } from '@/components/account/addresses-manager'
import { getAddresses } from '@/components/account/data'

export default async function AddressesPage({ params }: PageProps<'/[locale]/hesap/adresler'>) {
  const { locale } = await params
  const user = await requireUser(locale, '/hesap/adresler')
  const [t, addresses] = await Promise.all([getTranslations({ locale, namespace: 'account' }), getAddresses(user.id)])
  return (
    <section className="grid gap-5">
      {user.mock ? <p className="rounded-md bg-warning-soft p-4 font-semibold text-warning">{t('demoBanner')}</p> : null}
      <h2 className="text-2xl">{t('addresses.title')}</h2>
      <AddressesManager addresses={addresses} />
    </section>
  )
}
