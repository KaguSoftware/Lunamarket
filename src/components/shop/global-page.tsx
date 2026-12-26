import Link from 'next/link'
import type { ReactNode } from 'react'
import { Wordmark } from '@/components/brand/wordmark'
import { EmptyShelf } from './empty-shelf'

/**
 * Body for the two pages that render outside every layout (global-not-found, global-error):
 * global-fallback.tsx picks the leading and the second language. No hooks, so it works on server and client.
 */
export function GlobalPage({
  tone,
  code,
  tr,
  en,
  secondLang = 'en',
  actions,
  homeHref = '/',
}: {
  tone: 'missing' | 'error'
  code?: string
  tr: { title: string; text?: string }
  en: { title: string; text?: string }
  actions: ReactNode
  secondLang?: 'tr' | 'en'
  homeHref?: string
}) {
  return (
    <main className="mx-auto grid min-h-svh max-w-2xl content-center justify-items-center gap-7 px-4 py-12 text-center">
      <Link href={homeHref} className="rounded-sm">
        <Wordmark className="h-14 sm:h-16" />
      </Link>
      <EmptyShelf tone={tone} className="max-w-xs" />
      <div className="grid gap-3">
        {code ? <p className="price text-sm font-bold text-muted">{code}</p> : null}
        <h1 className="text-4xl sm:text-5xl">{tr.title}</h1>
        {tr.text ? <p className="mx-auto max-w-lg text-lg text-muted">{tr.text}</p> : null}
      </div>
      <div className="flex flex-wrap justify-center gap-3">{actions}</div>
      <div lang={secondLang} dir="ltr" className="grid max-w-lg gap-1 border-t border-line pt-6">
        <p className="font-display text-xl font-bold">{en.title}</p>
        {en.text ? <p className="text-muted">{en.text}</p> : null}
      </div>
    </main>
  )
}
