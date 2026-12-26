'use client'

import Link from 'next/link'
import { useEffect, useSyncExternalStore } from 'react'
import { buttonClass } from '@/components/ui'
import { dirOf } from '@/i18n/config'
import { GlobalPage } from './global-page'

export type GlobalTexts = Record<'tr' | 'en' | 'fr' | 'fa', { title: string; text?: string; home: string }>

const never = () => () => {}
const prefix = () => (/^\/(en|fr|fa)(\/|$)/.exec(location.pathname)?.[1] ?? 'tr') as keyof GlobalTexts

/**
 * global-not-found and global-error have no locale, so it comes from the address: that language first, with English
 * below (Turkish below on English pages). The server renders the Turkish version.
 */
export function GlobalFallback({ tone, code, texts, retry }: { tone: 'missing' | 'error'; code?: string; texts: GlobalTexts; retry?: { texts: Record<keyof GlobalTexts, string>; run: () => void } }) {
  const locale = useSyncExternalStore(never, prefix, () => 'tr' as const)
  const main = texts[locale]
  const second = locale === 'en' ? 'tr' : 'en'
  // The not-found document is rendered on the server, so its <html> is corrected here.
  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dirOf(locale)
  }, [locale])
  const home = locale === 'tr' ? '/' : `/${locale}`
  return (
    <>
      <title>{`${main.title} · Luna`}</title>
      <GlobalPage
        tone={tone}
        code={code}
        homeHref={home}
        tr={main}
        en={texts[second]}
        secondLang={second}
        actions={
          retry ? (
            <>
              <button type="button" onClick={retry.run} className={buttonClass({ size: 'lg' })}>{retry.texts[locale]}</button>
              <Link href={home} className={buttonClass({ size: 'lg', variant: 'secondary' })}>{main.home}</Link>
          </>
        ) : (
          <>
            <Link href={home} className={buttonClass({ size: 'lg' })}>{main.home}</Link>
            <Link href={second === 'en' ? '/en' : '/'} lang={second} className={buttonClass({ size: 'lg', variant: 'secondary' })}>{texts[second].home}</Link>
          </>
        )
      }
    />
    </>
  )
}
