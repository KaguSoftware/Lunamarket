'use client'

import { useState, type ReactNode } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { CheckIcon, GlobeIcon, MenuIcon, UserIcon } from '@/components/icons'
import { Drawer, IconButton, Menu } from '@/components/ui'
import { localeNames, locales } from '@/i18n/config'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import type { Locale } from '@/lib/types'

/** Language switch that keeps the current page and query. */
export function LanguageMenu() {
  const th = useTranslations('shop.header')
  const locale = useLocale() as Locale
  const pathname = usePathname()
  const router = useRouter()
  return (
    <Menu
      variant="ghost"
      align="end"
      aria-label={th('language', { language: localeNames[locale] })}
      className="gap-1! px-2.5! sm:gap-1.5! sm:px-3!"
      items={locales.map((l) => ({
        label: localeNames[l],
        lang: l,
        icon: l === locale ? <CheckIcon /> : <span className="block size-5" />,
        onSelect: () => router.replace(pathname + window.location.search, { locale: l, scroll: false }),
      }))}
    >
      <GlobeIcon size={20} />
      <span className="text-sm uppercase">{locale === 'fa' ? 'فا' : locale}</span>
    </Menu>
  )
}

type NavLink = { href: string; label: string }

/** Phone and tablet navigation in a start-side drawer. */
export function MobileMenu({ categories, help }: { categories: NavLink[]; help: NavLink[] }) {
  const t = useTranslations('shop.header')
  const tc = useTranslations('common')
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const item = 'flex min-h-12 items-center rounded-md px-3 text-lg font-semibold no-underline transition-colors hover:bg-sunken active:bg-sunken'
  return (
    <>
      <IconButton aria-label={t('menu')} onClick={() => setOpen(true)} className="-ms-2 lg:hidden">
        <MenuIcon size={26} />
      </IconButton>
      <Drawer side="start" open={open} onClose={close} title={t('menuTitle')} closeLabel={tc('actions.close')}>
        <nav aria-label={t('categoriesNav')} className="grid gap-6">
          <ul className="grid gap-0.5">
            {categories.map((c) => (
              <li key={c.href}>
                <Link href={c.href} onClick={close} className={item}>{c.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="grid gap-0.5 border-t border-line pt-4">
            <li>
              <Link href="/hesap" onClick={close} className={`${item} gap-3`}>
                <UserIcon size={22} />
                {t('account')}
              </Link>
            </li>
            {help.map((h) => (
              <li key={h.href}>
                <Link href={h.href} onClick={close} className={`${item} text-base text-muted`}>{h.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Drawer>
    </>
  )
}

/** The phone search row; checkout puts its own sticky order summary in that spot instead. */
export function PhoneSearchSlot({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return pathname === '/odeme' || pathname.startsWith('/odeme/') ? null : children
}
