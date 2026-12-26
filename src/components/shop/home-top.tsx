import Image from 'next/image'
import type { ReactNode } from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import { BBCoin } from '@/components/brand/bb-coin'
import { ChevronRightIcon } from '@/components/icons'
import { Badge, Skeleton, buttonClass, cn } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { localDigits } from '@/lib/fold'
import type { Category, SiteSettings } from '@/lib/types'
import { loc } from './lib'
import { ProductImage } from './product-image'

// One grid for the whole top area, so the skeleton and the page share it.
// lg: a narrow category column plus six tracks; the bottom tile row runs under both.
const GRID = 'mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 pt-3 sm:px-6 md:grid-cols-6 lg:px-8 lg:pt-5'
const TRACKS = 'lg:grid-cols-[14.5rem_repeat(6,minmax(0,1fr))]'
const AREA = {
  nav: 'col-span-full min-w-0 lg:col-span-1',
  hero: 'col-span-full',
  pasta: 'col-span-full',
  /** Two-up below lg; a tile without its partner takes the whole line. */
  half: (paired: boolean) => (paired ? 'md:col-span-3' : 'col-span-full'),
}
// lg widths by track count. A missing tile changes how many tracks the others take, so no holes are left.
const SPAN: Record<number, string> = { 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4', 6: 'lg:col-span-6', 7: 'lg:col-span-7' }
// The row under the category list is 7 tracks wide, shared by one, two or three tiles.
const UNDER = [[7], [4, 3], [3, 2, 2]]

type Tile = (className: string) => ReactNode

export async function HomeTop({ categories, counts, live, settings }: { categories: Category[]; counts: Map<string, number>; live: Set<string>; settings: SiteSettings }) {
  const [t, locale] = await Promise.all([getTranslations('shop'), getLocale()])

  // Each tile is shown only when the page it opens exists and has something on sale.
  const hero = live.has('/marka/bepurna')
  const skin = live.has('/marka/relieve')
  const hair = live.has('/kategori/sac-bakimi')
  const pasta = live.has('/kategori/makarna')
  const cleaning = live.has('/kategori/temizlik')
  const bb = settings.bb_enabled

  const sides: Tile[] = []
  if (skin) sides.push((c) => <ArtTile key="skin" href="/marka/relieve" title={t('home.skin.title')} text={t('home.skin.text')} more={t('home.look')} className={cn(AREA.half(hair), c, 'bg-success-soft/60')} art="/products/relieve-face-moisturizer-75-ml.webp" />)
  if (hair) sides.push((c) => <ArtTile key="hair" href="/kategori/sac-bakimi" title={t('home.hair.title')} text={t('home.hair.text')} more={t('home.look')} className={cn(AREA.half(skin), c, 'bg-danger-soft/60')} art="/products/neutrevo-professional-shampoo.webp" />)

  const lower: Tile[] = []
  if (pasta)
    lower.push((c) => (
      <Link key="pasta" href="/kategori/makarna" className={cn(AREA.pasta, c, tile, '@container bg-surface')}>
        <span className="grid h-full items-center @[26rem]:grid-cols-[1fr_1.35fr]">
          <TileText title={t('home.pasta.title')} text={t('home.pasta.text')} more={t('home.look')} />
          <Image
            src="/products/bepurna-group-pasta.webp"
            alt=""
            width={1200}
            height={675}
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 55vw, 100vw"
            className="h-auto w-full max-w-120 justify-self-center mix-blend-multiply brightness-[1.03]"
          />
        </span>
      </Link>
    ))
  if (cleaning)
    lower.push((c) => <ArtTile key="cleaning" href="/kategori/temizlik" title={t('home.cleaning.title')} text={t('home.cleaning.text')} more={t('home.look')} className={cn(AREA.half(bb), c, 'bg-brand-soft')} art="/products/gian-glass-cleaner-1000-ml.webp" />)
  if (bb)
    lower.push((c) => (
      <Link key="bb" href="/bb" className={cn(AREA.half(cleaning), c, tile, '@container bg-gold-soft text-gold-ink')}>
        <span className="flex h-full flex-col-reverse justify-end gap-3 p-4 @[17rem]:flex-row @[17rem]:items-center @[17rem]:justify-between sm:p-5">
          <span className="grid justify-items-start gap-1.5">
            <h2 className="text-lg leading-tight text-ink sm:text-xl">{t('home.bbTitle')}</h2>
            <span className="text-sm">{loc(settings.bb_text, locale) || t('bb.title')}</span>
            <Badge tone="gold" className="mt-1 bg-gold! text-ink!">{t('bb.soon')}</Badge>
          </span>
          <BBCoin size={88} label={t('bb.alt')} className="shrink-0 self-center max-sm:size-20!" />
        </span>
      </Link>
    ))

  // Beside the category list: the hero and its side tiles, or the lower tiles when both are missing.
  const promoted = !hero && !sides.length
  const top = promoted ? lower : sides
  const under = promoted ? [] : lower
  const withNav = categories.length > 0
  const rows = hero && sides.length === 2 ? 2 : 1
  const hasTop = hero || top.length > 0

  return (
    <div className={cn(GRID, withNav ? TRACKS : 'lg:grid-cols-6')}>
      {withNav ? (
        <nav aria-label={t('home.categoriesTitle')} className={cn(AREA.nav, rows === 2 && 'lg:row-span-2', !hasTop && 'lg:col-span-7', 'lg:rounded-xl lg:bg-surface lg:p-2 lg:shadow-card')}>
          {/* Phones: one swipeable strip of round photos. lg: a list of rows. */}
          <ul className={cn('scrollbar-none -mx-4 flex snap-x scroll-px-4 gap-1 overflow-x-auto px-4 py-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:h-full lg:flex-col lg:gap-0 lg:overflow-visible lg:p-0', !hasTop && 'lg:grid lg:grid-cols-5')}>
            {categories.map((c) => (
              <li key={c.id} className="flex w-18 shrink-0 snap-start lg:w-auto lg:flex-1">
                <Link
                  href={`/kategori/${c.slug}`}
                  className="group flex w-full flex-col items-center gap-1.5 rounded-md py-1 text-center no-underline transition-colors hover:bg-sunken lg:min-h-11 lg:flex-row lg:gap-2.5 lg:px-1.5 lg:text-start"
                >
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-line lg:size-9 lg:rounded-sm">
                    <ProductImage src={c.image_url ?? undefined} alt="" sizes="(min-width: 1024px) 36px, 64px" className="bg-white object-cover!" />
                  </span>
                  <span className="min-w-0 text-xs leading-tight font-semibold [overflow-wrap:anywhere] lg:flex-1 lg:text-sm">{loc(c.name, locale)}</span>
                  <span className="tabular hidden text-xs text-muted lg:block">
                    <span aria-hidden>{localDigits(counts.get(c.id) ?? 0, locale)}</span>
                    <span className="sr-only">{t('home.categoryCount', { count: counts.get(c.id) ?? 0 })}</span>
                  </span>
                  <ChevronRightIcon size={16} className="hidden shrink-0 text-muted rtl:-scale-x-100 lg:block" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      {hero ? (
        <Link href="/marka/bepurna" className={cn(AREA.hero, SPAN[top.length ? 4 : 6], rows === 2 && 'lg:row-span-2', tile, 'flex flex-col bg-sunken')}>
          <span className="grid justify-items-start gap-2 p-5 pb-0 sm:p-6 sm:pb-0">
            <h1 className="text-3xl leading-[1.08] font-extrabold sm:text-4xl">{t('home.hero.title')}</h1>
            <span className="max-w-md text-ink/80">{t('home.hero.text')}</span>
            <span className={buttonClass({ className: 'mt-1.5' })}>{t('home.hero.cta')}</span>
          </span>
          <span className="flex flex-1 items-center justify-center">
            <Image
              src="/products/bepurna-group-all.webp"
              alt={t('home.hero.alt')}
              width={1200}
              height={675}
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
              preload
              fetchPriority="high"
              className="h-auto w-full max-w-136 mix-blend-multiply brightness-[1.03]"
            />
          </span>
        </Link>
      ) : (
        // The hero carries the page heading; without it the heading stays for screen readers (and takes no grid cell).
        <h1 className="sr-only">{t('meta.title')}</h1>
      )}

      {top.map((render) => render(SPAN[hero ? 2 : 6 / top.length]))}
      {under.map((render, i) => render(SPAN[withNav ? UNDER[under.length - 1][i] : 6 / under.length]))}
    </div>
  )
}

const tile = 'overflow-hidden rounded-xl no-underline shadow-card transition-shadow duration-(--duration-fast) hover:shadow-pop'

function TileText({ title, text, more }: { title: string; text: string; more: ReactNode }) {
  return (
    <span className="grid min-w-0 content-center justify-items-start gap-1.5 p-4 sm:p-5">
      <h2 className="text-lg leading-tight [overflow-wrap:anywhere]">{title}</h2>
      <span className="text-sm text-ink/80">{text}</span>
      <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-brand">
        {more}
        <ChevronRightIcon size={16} className="rtl:-scale-x-100" />
      </span>
    </span>
  )
}

/** Small tile with one white-background product photo: stacked when narrow, side by side when there is room. */
function ArtTile({ href, title, text, more, art, className }: { href: string; title: string; text: string; more: string; art: string; className: string }) {
  return (
    <Link href={href} className={cn(tile, '@container', className)}>
      <span className="flex h-full flex-col justify-between @[17rem]:flex-row @[17rem]:items-center">
        <TileText title={title} text={text} more={more} />
        {/* Capped below the photo's native width (about 230px) so it never blurs. */}
        <Image src={art} alt="" width={230} height={230} sizes="180px" className="aspect-square h-auto w-4/5 max-w-34 shrink-0 self-center object-contain mix-blend-multiply brightness-[1.03] @[17rem]:me-1 @[17rem]:w-[46%] @[17rem]:max-w-48" />
      </span>
    </Link>
  )
}

export function HomeTopSkeleton() {
  return (
    <div className={cn(GRID, TRACKS)}>
      <div className={cn(AREA.nav, 'lg:row-span-2')}>
        <Skeleton className="h-35 w-full rounded-xl lg:h-full" />
      </div>
      <Skeleton className={cn(AREA.hero, 'h-108 rounded-xl lg:col-span-4 lg:row-span-2 lg:h-134')} />
      <Skeleton className={cn(AREA.half(true), 'h-72 rounded-xl md:h-44 lg:col-span-2 lg:h-64')} />
      <Skeleton className={cn(AREA.half(true), 'h-72 rounded-xl md:h-44 lg:col-span-2 lg:h-64')} />
      <Skeleton className={cn(AREA.pasta, 'h-72 rounded-xl md:h-58 lg:col-span-3 lg:h-45')} />
      <Skeleton className={cn(AREA.half(true), 'h-64 rounded-xl md:h-44 lg:col-span-2 lg:h-45')} />
      <Skeleton className={cn(AREA.half(true), 'h-64 rounded-xl md:h-44 lg:col-span-2 lg:h-45')} />
    </div>
  )
}
