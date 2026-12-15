import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import type { ReactNode } from 'react'
import { AlertIcon, BoxIcon, ChevronRightIcon, GridIcon, PlusIcon, ReceiptIcon, TruckIcon } from '@/components/icons'
import { cn } from '@/components/ui'
import { getDashboardStats } from '@/lib/data/orders'
import { formatTRY } from '@/lib/money'
import { requireAdmin } from '../_lib/guard'

export default async function AdminHomePage() {
  await requireAdmin()
  const [t, locale, stats] = await Promise.all([getTranslations('admin.home'), getLocale(), getDashboardStats()])
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Europe/Istanbul' }).format(new Date()))
  const greeting = hour < 12 ? t('morning') : hour < 18 ? t('day') : t('evening')

  return (
    <main className="@container mx-auto grid w-full max-w-6xl grid-cols-1 content-start gap-10 px-5 py-8 sm:px-8 lg:py-12">
      <header className="grid gap-2">
        <h1 className="text-5xl">{greeting}</h1>
        <p className="text-xl text-muted">{t('intro')}</p>
      </header>

      {stats.needsAction ? (
        <Link
          href="/siparisler?durum=islem"
          className="flex items-center justify-between gap-4 rounded-xl border-[1.5px] border-danger bg-danger-soft p-5 no-underline shadow-card sm:p-6"
        >
          <span className="grid gap-1">
            <span className="text-2xl font-bold text-danger">{t('needsAction')}</span>
            <span className="text-lg text-ink">{t('needsActionHint')}</span>
          </span>
          <span className="price shrink-0 text-5xl font-extrabold text-danger">{stats.needsAction}</span>
        </Link>
      ) : null}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 @min-[60rem]:grid-cols-4">
        <Figure href="/siparisler" label={t('ordersToday')} value={stats.ordersToday} icon={<ReceiptIcon />} see={t('see')} />
        <Figure href="/siparisler" label={t('revenueToday')} value={formatTRY(stats.revenueTodayKurus, locale)} icon={<TruckIcon />} see={t('see')} />
        <Figure
          href="/siparisler?durum=yeni"
          label={t('toPrepare')}
          value={stats.pendingOrders}
          icon={<BoxIcon />}
          see={t('see')}
          tone={stats.pendingOrders ? 'brand' : undefined}
        />
        <Figure
          href="/urunler?stok=az"
          label={t('lowStock')}
          hint={t('lowStockHint')}
          value={stats.lowStock}
          icon={<AlertIcon />}
          see={t('see')}
          tone={stats.lowStock ? 'danger' : undefined}
        />
      </section>

      <section className="grid gap-4">
        <h2 className="text-2xl">{t('quick')}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Quick href="/urunler/yeni" icon={<PlusIcon size={34} strokeWidth={2.5} />} primary>
            {t('addProduct')}
          </Quick>
          <Quick href="/siparisler" icon={<ReceiptIcon size={34} strokeWidth={1.75} />}>
            {t('seeOrders')}
          </Quick>
          <Quick href="/kategoriler" icon={<GridIcon size={34} strokeWidth={1.75} />}>
            {t('editCategories')}
          </Quick>
        </div>
      </section>
    </main>
  )
}

function Figure({
  href,
  label,
  hint,
  value,
  icon,
  see,
  tone,
}: {
  href: string
  label: string
  hint?: string
  value: string | number
  icon: ReactNode
  see: string
  tone?: 'brand' | 'danger'
}) {
  return (
    <Link
      href={href}
      className="group @container grid min-w-0 content-between gap-6 rounded-xl border-[1.5px] border-line bg-surface p-6 no-underline shadow-card transition-colors hover:border-brand"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="grid min-w-0 gap-0.5">
          <span className="text-lg font-bold">{label}</span>
          {hint ? <span className="text-sm text-muted">{hint}</span> : null}
        </div>
        <span
          className={cn(
            'grid size-11 shrink-0 place-items-center rounded-full',
            tone === 'danger' ? 'bg-danger-soft text-danger' : tone === 'brand' ? 'bg-brand text-white' : 'bg-brand-soft text-brand',
          )}
        >
          {icon}
        </span>
      </div>
      <div className="grid gap-2">
        {/* shrinks to fit the card: ~0.6em per character of this display face */}
        <span
          className={cn('price whitespace-nowrap leading-none font-extrabold', tone === 'danger' && 'text-danger')}
          style={{ fontSize: `min(3rem, ${(100 / (String(value).length * 0.6)).toFixed(1)}cqi)` }}
        >
          {value}
        </span>
        <span className="flex items-center gap-1 font-bold text-brand group-hover:underline">
          {see}
          <ChevronRightIcon size={20} />
        </span>
      </div>
    </Link>
  )
}

function Quick({ href, icon, primary, children }: { href: string; icon: ReactNode; primary?: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        'flex min-h-28 items-center gap-4 rounded-xl border-[1.5px] p-6 text-2xl font-bold no-underline shadow-card transition-[background-color,border-color,scale] active:scale-[0.98]',
        primary ? 'border-action bg-action text-white hover:bg-action-hover' : 'border-line bg-surface text-ink hover:border-brand',
      )}
    >
      <span className={cn('grid size-16 shrink-0 place-items-center rounded-full', primary ? 'bg-white/18' : 'bg-brand-soft text-brand')}>
        {icon}
      </span>
      {children}
    </Link>
  )
}
