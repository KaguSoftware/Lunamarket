'use client'

import { useLocale, useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { cn, ToastProvider } from '@/components/ui'

/**
 * Toasts for the whole admin, plus the right `lang` for the chosen panel language (<html> is fixed to tr).
 * Phone layer for every admin page:
 * - --tabbar: height of the bottom tab bar (only below lg, only when it's on the page).
 * - --toast-offset: lifts toasts above the tab bar and any bottom action bar ([data-action-bar]).
 * - taps fire at once (touch-action) and controls don't select their label on long-press.
 * - a focused field scrolls clear of the sticky bars and the keyboard (scroll-margin).
 */
const phone = cn(
  'max-lg:has-[[data-tabbar]]:[--tabbar:calc(4.5rem+env(safe-area-inset-bottom,0px))]',
  'max-lg:has-[[data-tabbar]]:[--toast-offset:calc(var(--tabbar)+0.75rem)]',
  'max-lg:[&:has([data-tabbar]):has([data-action-bar])]:[--toast-offset:calc(var(--tabbar)+6rem)]',
  'lg:has-[[data-action-bar]]:[--toast-offset:6rem]',
  '[&_:is(a,button,summary,label,[role=button],[role=tab],[role=option])]:touch-manipulation',
  '[&_:is(button,[role=button],[role=tab])]:[-webkit-touch-callout:none]',
  '[&_:is(input,textarea,[role=combobox])]:scroll-mt-40 [&_:is(input,textarea,[role=combobox])]:scroll-mb-[calc(var(--tabbar,0px)+7rem)]',
)

export function AdminRoot({ children }: { children: ReactNode }) {
  const t = useTranslations('admin.toasts')
  return (
    <div lang={useLocale()} className={phone}>
      <ToastProvider labels={{ region: t('region'), dismiss: t('dismiss') }}>{children}</ToastProvider>
    </div>
  )
}
