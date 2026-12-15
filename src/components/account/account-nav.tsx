'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { BoxIcon, LogoutIcon, MapPinIcon, UserIcon } from '@/components/icons'
import { cn } from '@/components/ui'
import { signOut } from './auth-actions'

const tab = 'inline-flex h-12 shrink-0 items-center gap-2 border-b-[3px] px-3 font-bold whitespace-nowrap transition-colors select-none active:bg-sunken sm:px-4'
// Scroll-shadow trick: cover layers (local) hide the edge hints (scroll) at the ends, so a hint shows only where more tabs are hidden.
const fade = 'linear-gradient(to right, var(--color-bg) 30%, transparent) left / 2rem 100% local no-repeat, linear-gradient(to left, var(--color-bg) 30%, transparent) right / 2rem 100% local no-repeat, linear-gradient(to right, color-mix(in srgb, var(--color-ink) 14%, transparent), transparent) left / 0.75rem 100% scroll no-repeat, linear-gradient(to left, color-mix(in srgb, var(--color-ink) 14%, transparent), transparent) right / 0.75rem 100% scroll no-repeat'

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
    <nav aria-label={t('label')} className="scrollbar-none flex gap-1 overflow-x-auto overscroll-x-contain border-b-[1.5px] border-line" style={{ background: fade }}>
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
