import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { AccountNav } from '@/components/account/account-nav'
import { Skeleton } from '@/components/ui'

// Each page guards itself with requireUser (server side); the Suspense lets this shell render instantly.
export async function generateMetadata({ params }: LayoutProps<'/[locale]/hesap'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'account' })
  return { title: t('title') }
}

export default async function AccountLayout({ children, params }: LayoutProps<'/[locale]/hesap'>) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'account' })
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-5 px-4 py-6 sm:gap-6 sm:py-12">
      <h1 className="text-2xl sm:text-3xl">{t('title')}</h1>
      {/* AccountNav reads usePathname(), which is request data: it must stream inside Suspense under Cache Components. */}
      <Suspense fallback={<Skeleton className="h-12" />}>
        <AccountNav />
      </Suspense>
      <Suspense fallback={<div aria-busy className="grid gap-4"><Skeleton className="h-28" /><Skeleton className="h-28" /></div>}>
        {children}
      </Suspense>
    </div>
  )
}
