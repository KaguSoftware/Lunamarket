import { useTranslations } from 'next-intl'

// Placeholder; the admin agent replaces it.
export default function AdminLoginPage() {
  const t = useTranslations('common')
  return (
    <main>
      <h1>{t('nav.login')}</h1>
    </main>
  )
}
