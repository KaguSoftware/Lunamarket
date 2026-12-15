import { AdminShell } from '@/components/admin/shell'
import { requireAdmin } from '../_lib/guard'

// Every panel page also calls requireAdmin(): a shared layout isn't re-rendered on client navigation.
export default async function PanelLayout({ children }: LayoutProps<'/admin'>) {
  await requireAdmin()
  return <AdminShell>{children}</AdminShell>
}
