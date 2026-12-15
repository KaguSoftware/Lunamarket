'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'
import { Button, buttonClass } from '@/components/ui'
import { ProblemView } from './page'

/** Body of every admin error.tsx: plain words, "Tekrar dene" and "Ana sayfaya dön". */
export function ErrorView({ error, retry }: { error: unknown; retry: () => void }) {
  const t = useTranslations('admin.errors')
  useEffect(() => console.error(error), [error])
  return (
    <ProblemView title={t('errorTitle')} text={t('errorText')}>
      <Button size="lg" onClick={() => retry()}>
        {t('retry')}
      </Button>
      <Link href="/" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
        {t('home')}
      </Link>
    </ProblemView>
  )
}
