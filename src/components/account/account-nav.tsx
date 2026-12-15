'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { BoxIcon, LogoutIcon, MapPinIcon, UserIcon } from '@/components/icons'
import { cn } from '@/components/ui'
import { signOut } from './auth-actions'

const tab = 'inline-flex h-12 shrink-0 items-center gap-2 border-b-[3px] px-4 font-bold whitespace-nowrap transition-colors'

export function AccountNav() {
  const t = useTranslations('account.nav')
  const locale = useLocale()
  const path = usePathname()
  const items = [
    { href: '/hesap', label: t('orders'), icon: <BoxIcon />, on: path === '/hesap' || path.startsWith('/hesap/siparisler') },
    { href: '/hesap/adresler', label: t('addresses'), icon: <MapPinIcon />, on: path.startsWith('/hesap/adresler') },
    { href: '/hesap/bilgilerim', label: t('profile'), icon: <UserIcon />, on: path.startsWith('/hesap/bilgilerim') },
  ]
  return (
    <nav aria-label={t('label')} className="scrollbar-none flex gap-1 overflow-x-auto border-b-[1.5px] border-line">
      {items.map((i) => (
        <Link
          key={i.href}
          href={i.href}
          aria-current={i.on ? 'page' : undefined}
          className={cn(tab, '-mb-[1.5px]', i.on ? 'border-brand text-brand' : 'border-transparent text-muted hover:text-ink')}
        >
          {i.icon}
          {i.label}
        </Link>
      ))}
      <form action={signOut} className="ms-auto">
        <input type="hidden" name="locale" value={locale} />
        <button type="submit" className={cn(tab, 'border-transparent text-muted hover:text-danger')}>
          <LogoutIcon />
          {t('logout')}
        </button>
      </form>
    </nav>
  )
}
