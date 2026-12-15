'use client'

import { useLocale, useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { ToastProvider } from '@/components/ui'

/** Toasts for the whole admin, plus the right `lang` for the chosen panel language (<html> is fixed to tr). */
export function AdminRoot({ children }: { children: ReactNode }) {
  const t = useTranslations('admin.toasts')
  return (
    <div lang={useLocale()}>
      <ToastProvider labels={{ region: t('region'), dismiss: t('dismiss') }}>{children}</ToastProvider>
    </div>
  )
}
