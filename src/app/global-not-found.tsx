import Link from 'next/link'
import { fontClassName } from '@/styles/fonts'
import tr from '../../messages/tr/common.json'
import en from '../../messages/en/common.json'
import './globals.css'

// Unmatched URLs on both hosts land here, outside any locale, so it shows Turkish with English below.
export default function GlobalNotFound() {
  return (
    <html lang="tr" className={fontClassName}>
      <body>
        <main>
          <h1>{tr.errors.notFoundTitle}</h1>
          <p>{tr.errors.notFoundText}</p>
          <p lang="en">{en.errors.notFoundText}</p>
          <Link href="/">{tr.errors.backHome}</Link>
        </main>
      </body>
    </html>
  )
}
