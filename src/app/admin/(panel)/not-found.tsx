import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { ProblemView } from '@/components/admin/page'
import { buttonClass } from '@/components/ui'

export default async function AdminNotFound() {
  const t = await getTranslations('admin.errors')
  return (
    <ProblemView title={t('notFoundTitle')} text={t('notFoundText')}>
      <Link href="/" className={buttonClass({ size: 'lg' })}>
        {t('home')}
      </Link>
    </ProblemView>
  )
}
