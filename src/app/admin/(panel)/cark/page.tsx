import { getTranslations } from 'next-intl/server'
import { AdminPage } from '@/components/admin/page'
import { WheelForm } from '@/components/admin/wheel-form'
import { getSettings } from '@/lib/data/settings'
import { wheelLocked } from '@/lib/wheel'
import { requireAdmin } from '../../_lib/guard'

export default async function WheelPage() {
  await requireAdmin()
  const [t, tn, settings] = await Promise.all([getTranslations('admin.wheel'), getTranslations('admin.nav'), getSettings()])
  return (
    <AdminPage title={t('title')} crumb={{ href: '/', label: tn('home') }}>
      <WheelForm enabled={settings.wheel_enabled} slices={settings.wheel_slices} locked={wheelLocked} />
    </AdminPage>
  )
}
