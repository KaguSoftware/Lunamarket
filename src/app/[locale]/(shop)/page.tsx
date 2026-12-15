import { useTranslations } from 'next-intl'

// Placeholder so routing can be verified; the storefront agent replaces it.
export default function HomePage() {
  const t = useTranslations('common')
  return (
    <main>
      <h1>{t('brand')}</h1>
      <p>{t('nav.home')}</p>
    </main>
  )
}
