import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { ChevronRightIcon, ShieldCheckIcon, TruckIcon, UndoIcon } from '@/components/icons'
import { cn } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import type { Brand } from '@/lib/types'
import { Section } from './section'

// Promo art: white-background photos from public/products, shown at or below their native size.
const BANDS = {
  dishwasher: { href: '/marka/pink-home', tint: 'bg-success-soft/60', art: ['pink-home-dishwasher-gel-750-ml', 'pink-home-rinse-aid-260-ml', 'pink-home-dishwasher-cleaner-250-ml'] },
  shower: { href: '/kategori/kisisel-bakim', tint: 'bg-sunken', art: ['denlux-shower-gel-750-ml', 'galaxy-shower-gel-750-ml'] },
  blueBubble: { href: '/marka/blue-bubble', tint: 'bg-brand-soft', art: ['blue-bubble-laundry-detergent-4000-ml', 'blue-bubble-degreaser-stain-remover-1000-ml', 'blue-bubble-hand-soap-rosemary-400-ml'] },
} as const

export type BandKey = keyof typeof BANDS

/** Promo band between product rows: one key is full width, two keys split it. A band whose page has nothing on sale is left out. */
export async function HomeBand({ keys: all, live }: { keys: BandKey[]; live: Set<string> }) {
  const keys = all.filter((key) => live.has(BANDS[key].href))
  if (!keys.length) return null
  const t = await getTranslations('shop.home')
  return (
    <div className={cn('mx-auto mt-7 grid max-w-7xl grid-cols-1 gap-3 px-4 sm:mt-10 sm:px-6 lg:px-8', keys.length > 1 && 'md:grid-cols-2')}>
      {keys.map((key) => {
        const band = BANDS[key]
        const wide = keys.length === 1
        return (
          <Link
            key={key}
            href={band.href}
            className={cn(
              'grid grid-cols-1 content-between items-center gap-2 overflow-hidden rounded-xl p-5 no-underline shadow-card transition-shadow duration-(--duration-fast) hover:shadow-pop sm:p-7',
              wide && 'md:grid-cols-[1fr_1.4fr] md:gap-8',
              band.tint,
            )}
          >
            <span className="grid justify-items-start gap-1.5">
              <h2 className="text-xl leading-tight sm:text-2xl">{t(`${key}.title`)}</h2>
              <span className="text-ink/80">{t(`${key}.text`)}</span>
              <span className="mt-1 inline-flex items-center gap-1 font-bold text-brand">
                {t('look')}
                <ChevronRightIcon size={16} className="rtl:-scale-x-100" />
              </span>
            </span>
            <span className="flex items-end justify-center gap-2 sm:gap-6">
              {band.art.map((a) => (
                <Image key={a} src={`/products/${a}.webp`} alt="" width={180} height={180} sizes="180px" className="aspect-square h-auto min-w-0 max-w-44 flex-1 object-contain mix-blend-multiply brightness-[1.03]" />
              ))}
            </span>
          </Link>
        )
      })}
    </div>
  )
}

export async function HomeBrands({ brands }: { brands: Brand[] }) {
  const t = await getTranslations('shop.home')
  return (
    <Section compact title={t('brandsTitle')}>
      {/* Hairlines come from each cell's ring, so a part-filled last row leaves no grey blocks. */}
      <ul className="grid grid-cols-3 overflow-hidden rounded-xl bg-surface shadow-card md:grid-cols-5">
        {brands.map((b) => (
          <li key={b.id} className="ring-1 ring-line">
            <Link href={`/marka/${b.slug}`} className="relative grid h-16 place-items-center px-2 text-center font-display font-bold text-brand no-underline transition-colors hover:bg-brand-soft focus-visible:-outline-offset-3 sm:text-lg">
              {b.logo_url ? (
                <Image src={b.logo_url} alt={b.name} fill sizes="160px" className="object-contain p-2 mix-blend-multiply" />
              ) : (
                <span className="leading-tight [overflow-wrap:anywhere]">{b.name}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export async function HomeTrust() {
  const t = await getTranslations('shop.home')
  return (
    <Section compact title={t('trustTitle')}>
      <ul className="grid gap-px overflow-hidden rounded-xl bg-line shadow-card md:grid-cols-3">
        {([['shipping', TruckIcon], ['payment', ShieldCheckIcon], ['returns', UndoIcon]] as const).map(([key, Icon]) => (
          <li key={key} className="flex items-start gap-3 bg-surface p-4 sm:p-5">
            <Icon size={28} className="mt-0.5 shrink-0 text-brand" />
            <span className="grid gap-0.5">
              <span className="font-display font-bold">{t(`trust.${key}.title`)}</span>
              <span className="text-sm text-muted">{t(`trust.${key}.text`)}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
