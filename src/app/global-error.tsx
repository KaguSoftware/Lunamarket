'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { buttonClass } from '@/components/ui'
import { GlobalPage } from '@/components/shop/global-page'
import { fontClassName } from '@/styles/fonts'
import tr from '../../messages/tr/common.json'
import en from '../../messages/en/common.json'
import './globals.css'

// Uses the small common.json (not shop.json) so this always-loaded boundary stays light.
// Replaces the root layout when it crashes, so it brings its own document, styles and both languages.
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error])
  const digest = error instanceof Error && 'digest' in error ? String(error.digest) : undefined
  return (
    <html lang="tr" className={fontClassName}>
      <body>
        <title>{`${tr.errors.generic} · Lunamarket`}</title>
        <GlobalPage
          tone="error"
          code={digest}
          tr={{ title: tr.errors.generic }}
          en={{ title: en.errors.generic }}
          actions={
            <>
              <button type="button" onClick={() => retry()} className={buttonClass({ size: 'lg' })}>{tr.actions.retry}</button>
              <Link href="/" className={buttonClass({ size: 'lg', variant: 'secondary' })}>{tr.errors.backHome}</Link>
            </>
          }
        />
      </body>
    </html>
  )
}
