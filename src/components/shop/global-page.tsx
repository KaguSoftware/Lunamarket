import Link from 'next/link'
import type { ReactNode } from 'react'
import { EmptyShelf } from './empty-shelf'

/**
 * Body for the two pages that render outside every layout (global-not-found, global-error):
 * no locale is known there, so Turkish leads and English follows. No hooks, so it works on server and client.
 */
export function GlobalPage({
  tone,
  code,
  tr,
  en,
  actions,
}: {
  tone: 'missing' | 'error'
  code?: string
  tr: { title: string; text?: string }
  en: { title: string; text?: string }
  actions: ReactNode
}) {
  return (
    <main className="mx-auto grid min-h-svh max-w-2xl content-center justify-items-center gap-7 px-4 py-12 text-center">
      <Link href="/" className="font-display text-[1.625rem] leading-none font-extrabold tracking-[-0.035em] text-brand no-underline">
        Lunamarket
      </Link>
      <EmptyShelf tone={tone} className="max-w-xs" />
      <div className="grid gap-3">
        {code ? <p className="price text-sm font-bold text-muted">{code}</p> : null}
        <h1 className="text-4xl sm:text-5xl">{tr.title}</h1>
        {tr.text ? <p className="mx-auto max-w-lg text-lg text-muted">{tr.text}</p> : null}
      </div>
      <div className="flex flex-wrap justify-center gap-3">{actions}</div>
      <div lang="en" className="grid max-w-lg gap-1 border-t border-line pt-6">
        <p className="font-display text-xl font-bold">{en.title}</p>
        {en.text ? <p className="text-muted">{en.text}</p> : null}
      </div>
    </main>
  )
}
