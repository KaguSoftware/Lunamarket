'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useState, type ReactNode } from 'react'
import { signOut } from '@/app/admin/giris/actions'
import { BoxIcon, GlobeIcon, GridIcon, HomeIcon, LogoutIcon, MenuIcon, ReceiptIcon, SettingsIcon } from '@/components/icons'
import { cn, Drawer, IconButton } from '@/components/ui'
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

function Nav({ onNavigate }: { onNavigate?: () => void }) {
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
                  onClick={onNavigate}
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

/** Sidebar on desktop; a top bar with a menu drawer on phones and tablets. */
export function AdminShell({ children }: { children: ReactNode }) {
  const t = useTranslations('admin.nav')
  const [open, setOpen] = useState(false)
  return (
    <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col gap-8 overflow-y-auto border-e-[1.5px] border-line bg-surface px-4 py-6 lg:flex print:hidden">
        <Link href="/" className="px-4 no-underline">
          <Wordmark />
        </Link>
        <Nav />
      </aside>
      <header className="flex h-18 items-center justify-between gap-3 border-b-[1.5px] border-line bg-surface ps-5 pe-3 lg:hidden print:hidden">
        <Link href="/" className="no-underline">
          <Wordmark />
        </Link>
        <IconButton aria-label={t('menu')} aria-expanded={open} size="lg" variant="secondary" onClick={() => setOpen(true)}>
          <MenuIcon size={28} />
        </IconButton>
      </header>
      <Drawer side="start" open={open} onClose={() => setOpen(false)} title={<Wordmark />} closeLabel={t('close')}>
        <div className="flex min-h-full flex-col">
          <Nav onNavigate={() => setOpen(false)} />
        </div>
      </Drawer>
      <div className="min-w-0">{children}</div>
    </div>
  )
}
