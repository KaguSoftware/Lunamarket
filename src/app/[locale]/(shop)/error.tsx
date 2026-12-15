'use client'

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { Button, buttonClass } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { EmptyShelf } from '@/components/shop/empty-shelf'

export default function ShopError({ error, retry }: { error: unknown; retry: () => void }) {
  const t = useTranslations('shop.error')
  const digest = error instanceof Error && 'digest' in error ? String(error.digest) : null
  useEffect(() => console.error(error), [error])
  return (
    <div role="alert" className="mx-auto grid max-w-xl justify-items-center gap-6 px-4 pt-10 pb-4 text-center sm:pt-16">
      <EmptyShelf tone="error" className="max-w-xs" />
      <div className="grid gap-3">
        <h1 className="text-4xl sm:text-5xl">{t('title')}</h1>
        <p className="text-lg text-muted">{t('text')}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={() => retry()}>{t('retry')}</Button>
        <Link href="/" className={buttonClass({ size: 'lg', variant: 'secondary' })}>{t('home')}</Link>
      </div>
      {digest ? <p className="tabular text-sm text-muted">{t('code', { digest })}</p> : null}
    </div>
  )
}
