import { Suspense } from 'react'
import { BBCoin } from '@/components/brand/bb-coin'
import { Wordmark } from '@/components/brand/wordmark'
import { getLocale, getTranslations } from 'next-intl/server'
import { GlobeIcon, SearchIcon, UserIcon } from '@/components/icons'
import { Badge, buttonClass, cn } from '@/components/ui'
import { controlBox } from '@/components/ui/field'
import { Link, getPathname } from '@/i18n/navigation'
import type { Category, SiteSettings } from '@/lib/types'
import { CartButton } from './cart-button'
import { LanguageMenu, MobileMenu, PhoneSearchSlot } from './header-client'
import { HideOnHome } from './home-nav-slot'
import { loc } from './lib'

/** Plain GET form, so search works before (and without) JavaScript. */
export async function SearchForm({ defaultValue, className, autoFocus }: { defaultValue?: string; className?: string; autoFocus?: boolean }) {
  const t = await getTranslations('shop.header')
  const locale = await getLocale()
  return (
    <form role="search" action={getPathname({ href: '/ara', locale })} className={className}>
      <div className={cn(controlBox(), 'gap-1 ps-4 pe-1')}>
        <SearchIcon size={22} className="shrink-0 text-muted" />
        <input
          type="search"
          name="q"
          defaultValue={defaultValue}
          autoFocus={autoFocus}
          aria-label={t('search')}
          placeholder={t('searchPlaceholder')}
          enterKeyHint="search"
          autoComplete="off"
          className="h-12 min-w-0 flex-1 bg-transparent ps-2 outline-none"
        />
        <button type="submit" className={buttonClass({ variant: 'ghost', size: 'sm', className: 'h-10 px-3 text-brand' })}>
          {t('searchSubmit')}
        </button>
      </div>
    </form>
  )
}

export async function BbStrip({ settings }: { settings: SiteSettings }) {
  if (!settings.bb_enabled) return null
  const t = await getTranslations('shop.bb')
  const locale = await getLocale()
  return (
    <aside aria-label={t('alt')} className="bg-gold-soft text-gold-ink">
      <Link href="/bb" className="mx-auto flex min-h-11 max-w-7xl items-center justify-center gap-2.5 px-4 py-1.5 text-sm leading-snug font-bold no-underline hover:underline">
        <BBCoin size={26} />
        <span className="min-w-0 text-balance">{loc(settings.bb_text, locale)}</span>
        <Badge tone="gold" className="bg-gold! text-ink!">{t('soon')}</Badge>
      </Link>
    </aside>
  )
}

/** `coin` is the BB coin link, passed only while BB is enabled. */
export async function SiteHeader({ categories, coin }: { categories: Category[]; coin?: React.ReactNode }) {
  const t = await getTranslations('shop')
  const tc = await getTranslations('common')
  const locale = await getLocale()
  const nav = categories.map((c) => ({ href: `/kategori/${c.slug}`, label: loc(c.name, locale) }))
  const help = [
    { href: '/sss', label: t('footer.faq') },
    { href: '/iletisim', label: t('footer.contactPage') },
    { href: '/yasal/iade', label: t('footer.returns') },
  ]
  const phoneSearch = <SearchForm className="mx-auto w-full max-w-7xl px-4 pb-2 sm:px-6 md:hidden" />
  const categoryNav = (
    <nav aria-label={t('header.categoriesNav')} className="hidden lg:block">
      <ul className="scrollbar-none mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 pb-2 lg:px-6">
        {nav.map((c) => (
          <li key={c.href} className="shrink-0">
            <Link href={c.href} className="inline-flex h-10 items-center rounded-md px-3 font-semibold text-ink/85 no-underline transition-colors hover:bg-sunken hover:text-ink">
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
  return (
    <>
      <a href="#icerik" className="sr-only z-50 rounded-md bg-brand px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:start-3 focus:top-3">
        {tc('nav.skipToContent')}
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md supports-[backdrop-filter]:bg-bg/80">
        {/* Phones: one compact row (menu, wordmark, language, cart) with search on its own row below, both sticky. */}
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-1 px-4 sm:h-18 sm:gap-3 sm:px-6 lg:px-8">
          <MobileMenu categories={nav} help={help} />
          <Link href="/" aria-label={t('header.home')} className="me-auto ms-1 shrink-0 rounded-sm no-underline sm:ms-0 md:me-0">
            <Wordmark alt="" />
          </Link>
          <SearchForm className="mx-auto hidden w-full max-w-xl md:block" />
          {coin}
          {/* The menu reads the pathname; the fallback is the same button, not yet openable. */}
          <Suspense
            fallback={
              <span aria-hidden className={buttonClass({ variant: 'ghost', className: 'gap-1! px-2.5! sm:gap-1.5! sm:px-3!' })}>
                <GlobeIcon size={20} />
                <span className="text-sm uppercase">{locale}</span>
              </span>
            }
          >
            <LanguageMenu />
          </Suspense>
          <Link href="/hesap" aria-label={t('header.account')} className={buttonClass({ variant: 'ghost', square: true, className: 'max-sm:hidden' })}>
            <UserIcon size={26} />
          </Link>
          {/* Tucked into the gutter so the bag's ink lines up with the content edge. */}
          <div className="-me-2">
            <CartButton />
          </div>
        </div>
        {/* Reads the pathname, so it streams in its own Suspense boundary; the fallback is the field itself, so browsing pages never shift. */}
        <Suspense fallback={phoneSearch}>
          <PhoneSearchSlot>{phoneSearch}</PhoneSearchSlot>
        </Suspense>
        {/* Left out on the homepage; reads the pathname like the search row above. */}
        <Suspense fallback={categoryNav}>
          <HideOnHome>{categoryNav}</HideOnHome>
        </Suspense>
      </header>
    </>
  )
}
