import { getTranslations } from 'next-intl/server'
import { AdminPage } from '@/components/admin/page'
import { SettingsForm } from '@/components/admin/settings-form'
import { getSettings } from '@/lib/data/settings'
import { requireAdmin } from '../../_lib/guard'

export default async function SettingsPage() {
  await requireAdmin()
  const [t, settings] = await Promise.all([getTranslations('admin.settings'), getSettings()])
  return (
    <AdminPage title={t('title')} className="max-w-4xl">
      <SettingsForm settings={settings} />
    </AdminPage>
  )
}
