'use client'

import { useEffect } from 'react'
import { GlobalFallback } from '@/components/shop/global-fallback'
import { fontClassName } from '@/styles/fonts'
import tr from '../../messages/tr/common.json'
import en from '../../messages/en/common.json'
import fa from '../../messages/fa/common.json'
import fr from '../../messages/fr/common.json'
import './globals.css'

// Uses the small common.json (not shop.json) so this always-loaded boundary stays light.
// Replaces the root layout when it crashes, so it brings its own document, styles and every language.
const text = (m: typeof tr) => ({ title: m.errors.generic, home: m.errors.backHome })

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error])
  const digest = error instanceof Error && 'digest' in error ? String(error.digest) : undefined
  return (
    <html lang="tr" className={fontClassName}>
      <body>
        <title>{`${tr.errors.generic} · Luna`}</title>
        <GlobalFallback
          tone="error"
          code={digest}
          texts={{ tr: text(tr), en: text(en), fr: text(fr), fa: text(fa) }}
          retry={{ texts: { tr: tr.actions.retry, en: en.actions.retry, fr: fr.actions.retry, fa: fa.actions.retry }, run: () => retry() }}
        />
      </body>
    </html>
  )
}
