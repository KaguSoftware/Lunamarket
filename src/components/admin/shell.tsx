'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { signOut } from '@/app/admin/giris/actions'
import { BoxIcon, GlobeIcon, GridIcon, HomeIcon, LogoutIcon, ReceiptIcon, SettingsIcon } from '@/components/icons'
import { buttonClass, cn } from '@/components/ui'
import { useShopOrigin } from './shop-url'

const items = [
  { href: '/', key: 'home', Icon: HomeIcon },
  { href: '/urunler', key: 'products', Icon: BoxIcon },
  { href: '/kategoriler', key: 'categories', Icon: GridIcon },
  { href: '/siparisler', key: 'orders', Icon: ReceiptIcon },
  { href: '/ayarlar', key: 'settings', Icon: SettingsIcon },
] as const

export function Wordmark({ className }: { className?: string }) {
  return <span className={cn('font-display text-2xl font-extrabold tracking-tight text-brand', className)}>Lunamarket</span>
}

const row = 'flex min-h-14 items-center gap-3.5 rounded-lg px-4 text-lg font-bold no-underline transition-colors'

function Nav() {
  const t = useTranslations('admin.nav')
  const path = usePathname().replace(/^\/admin(?=\/|$)/, '') || '/'
  const shop = useShopOrigin()
  return (
    <div className="flex flex-1 flex-col gap-6">
      <nav aria-label={t('label')}>
        <ul className="grid gap-1.5">
          {items.map(({ href, key, Icon }) => {
            const active = href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)
            return (
              <li key={key}>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(row, active ? 'bg-brand text-white' : 'text-ink hover:bg-sunken')}
                >
                  <Icon size={26} />
                  {t(key)}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="mt-auto grid gap-1.5 border-t-[1.5px] border-line pt-4">
        <a href={shop || '/'} target="_blank" rel="noopener" className={cn(row, 'text-brand hover:bg-brand-soft')}>
          <GlobeIcon size={26} />
          {t('viewSite')}
          <span className="sr-only">{t('newTab')}</span>
        </a>
        <form action={signOut}>
          <button type="submit" className={cn(row, 'w-full text-muted hover:bg-sunken hover:text-ink')}>
            <LogoutIcon size={26} />
            {t('signOut')}
          </button>
        </form>
      </div>
    </div>
  )
}

/**
 * Sidebar on desktop. On phones and tablets: a slim top bar (name + shop link) and a bottom tab bar with the
 * same five places, always one tap away and within thumb reach. Sign out lives on the Settings page there.
 * The tab bar's height is --tabbar (set in AdminRoot) so sticky action bars and toasts can sit above it.
 */
export function AdminShell({ children }: { children: ReactNode }) {
  const t = useTranslations('admin.nav')
  const shop = useShopOrigin()
  return (
    <div className="pb-(--tabbar) lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] print:pb-0">
      <aside className="sticky top-0 hidden h-dvh flex-col gap-8 overflow-y-auto border-e-[1.5px] border-line bg-surface px-4 py-6 lg:flex print:hidden">
        <Link href="/" className="px-4 no-underline">
          <Wordmark />
        </Link>
        <Nav />
      </aside>
      <header className="flex min-h-16 items-center justify-between gap-3 border-b-[1.5px] border-line bg-surface ps-5 pe-3 pt-[env(safe-area-inset-top,0px)] lg:hidden print:hidden">
        <Link href="/" className="no-underline">
          <Wordmark className="text-xl" />
        </Link>
        <a href={shop || '/'} target="_blank" rel="noopener" className={buttonClass({ variant: 'ghost', size: 'md', className: 'text-brand' })}>
          <GlobeIcon />
          <span className="sm:hidden">{t('viewSiteShort')}</span>
          <span className="max-sm:hidden">{t('viewSite')}</span>
          <span className="sr-only">{t('newTab')}</span>
        </a>
      </header>
      <TabBar />
      <div className="min-w-0">{children}</div>
    </div>
  )
}

function TabBar() {
  const t = useTranslations('admin.nav')
  const path = usePathname().replace(/^\/admin(?=\/|$)/, '') || '/'
  return (
    <nav
      aria-label={t('label')}
      data-tabbar
      className="fixed inset-x-0 bottom-0 z-40 border-t-[1.5px] border-line bg-surface/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-md lg:hidden print:hidden"
    >
      <ul className="mx-auto grid h-18 max-w-xl grid-cols-5">
        {items.map(({ href, key, Icon }) => {
          const active = href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)
          return (
            <li key={key} className="grid">
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group grid select-none content-center justify-items-center gap-1 px-0.5 text-xs leading-none font-bold no-underline transition-colors active:bg-sunken',
                  active ? 'text-brand' : 'text-muted',
                )}
              >
                <span className={cn('grid h-8 w-14 place-items-center rounded-full transition-colors', active && 'bg-brand-soft')}>
                  <Icon size={24} strokeWidth={active ? 2.25 : 2} />
                </span>
                <span className="max-w-full truncate">{t(`short.${key}`)}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
