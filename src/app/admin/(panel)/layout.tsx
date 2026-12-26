import { BundleActions } from '@/components/admin/bundle-actions'
import { AdminShell } from '@/components/admin/shell'
import { requireAdmin } from '../_lib/guard'
import { saveBrand, saveCategory } from './kategoriler/actions'
import { saveProduct } from './urunler/actions'

// Every panel page also calls requireAdmin(): a shared layout isn't re-rendered on client navigation.
export default async function PanelLayout({ children }: LayoutProps<'/admin'>) {
  await requireAdmin()
  return (
    <AdminShell>
      <BundleActions actions={[saveProduct, saveCategory, saveBrand]} />
      {children}
    </AdminShell>
  )
}
