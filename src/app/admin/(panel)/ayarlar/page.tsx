import { getTranslations } from 'next-intl/server'
import { AdminPage } from '@/components/admin/page'
import { SettingsForm } from '@/components/admin/settings-form'
import { LogoutIcon } from '@/components/icons'
import { Button } from '@/components/ui'
import { getSettings } from '@/lib/data/settings'
import { signOut } from '../../giris/actions'
import { requireAdmin } from '../../_lib/guard'

export default async function SettingsPage() {
  await requireAdmin()
  const [t, tn, settings] = await Promise.all([getTranslations('admin.settings'), getTranslations('admin.nav'), getSettings()])
  return (
    <AdminPage title={t('title')} className="max-w-4xl">
      <SettingsForm settings={settings} />
      {/* Phones and tablets have no sidebar, so sign out lives here. */}
      <form action={signOut} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border-[1.5px] border-line bg-surface p-5 shadow-sm lg:hidden">
        <p className="text-muted">{tn('signOutHint')}</p>
        <Button type="submit" variant="secondary" size="lg" className="w-full sm:w-auto">
          <LogoutIcon />
          {tn('signOut')}
        </Button>
      </form>
    </AdminPage>
  )
}
