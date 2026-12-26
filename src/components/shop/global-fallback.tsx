'use client'

import Link from 'next/link'
import { useEffect, useSyncExternalStore } from 'react'
import { buttonClass } from '@/components/ui'
import { dirOf } from '@/i18n/config'
import { GlobalPage } from './global-page'

export type GlobalTexts = Record<'tr' | 'en' | 'fr' | 'fa', { title: string; text?: string; home: string }>

const never = () => () => {}
const prefix = () => (/^\/(fr|fa)(\/|$)/.exec(location.pathname)?.[1] ?? 'tr') as 'tr' | 'fr' | 'fa'

/**
 * global-not-found and global-error have no locale, so it comes from the address. Turkish and English addresses get
 * Turkish with English below (as the server renders it); /fr and /fa get their own language with English below.
 */
export function GlobalFallback({ tone, code, texts, retry }: { tone: 'missing' | 'error'; code?: string; texts: GlobalTexts; retry?: { texts: Record<keyof GlobalTexts, string>; run: () => void } }) {
  const locale = useSyncExternalStore(never, prefix, () => 'tr' as const)
  // The not-found document is rendered on the server, so its <html> is corrected here.
  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dirOf(locale)
  }, [locale])
  const main = texts[locale]
  const home = locale === 'tr' ? '/' : `/${locale}`
  return (
    <GlobalPage
      tone={tone}
      code={code}
      homeHref={home}
      tr={main}
      en={texts.en}
      actions={
        retry ? (
          <>
            <button type="button" onClick={retry.run} className={buttonClass({ size: 'lg' })}>{retry.texts[locale]}</button>
            <Link href={home} className={buttonClass({ size: 'lg', variant: 'secondary' })}>{main.home}</Link>
          </>
        ) : (
          <>
            <Link href={home} className={buttonClass({ size: 'lg' })}>{main.home}</Link>
            <Link href="/en" lang="en" className={buttonClass({ size: 'lg', variant: 'secondary' })}>{texts.en.home}</Link>
          </>
        )
      }
    />
  )
}
