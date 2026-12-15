import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { AccountNav } from '@/components/account/account-nav'
import { Skeleton } from '@/components/ui'

// Each page guards itself with requireUser (server side); the Suspense lets this shell render instantly.
export default async function AccountLayout({ children, params }: LayoutProps<'/[locale]/hesap'>) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'account' })
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-6 px-4 py-8 sm:py-12">
      <h1 className="text-3xl">{t('title')}</h1>
      <AccountNav />
      <Suspense fallback={<div aria-busy className="grid gap-4"><Skeleton className="h-28" /><Skeleton className="h-28" /></div>}>
        {children}
      </Suspense>
    </div>
  )
}
