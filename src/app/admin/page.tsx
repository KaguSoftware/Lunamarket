import { useTranslations } from 'next-intl'

// Placeholder; the admin agent replaces it.
export default function AdminHomePage() {
  const t = useTranslations('common')
  return (
    <main>
      <h1>{t('brand')}</h1>
    </main>
  )
}
