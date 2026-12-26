import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import { BBCoin } from '@/components/brand/bb-coin'
import { Breadcrumbs } from '@/components/shop/breadcrumbs'
import { alternates } from '@/components/shop/lib'
import { ChevronDownIcon, InfoIcon } from '@/components/icons'
import { Badge, buttonClass } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { localDigits } from '@/lib/fold'
import { getSettings } from '@/lib/data/settings'

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations('bb.meta'), getLocale()])
  return { title: t('title'), description: t('description'), alternates: alternates('/bb', locale) }
}

export default async function BbPage() {
  const [t, settings, locale] = await Promise.all([getTranslations('bb'), getSettings(), getLocale()])
  if (!settings.bb_enabled) notFound()
  const percent = settings.bb_discount_percent
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6 lg:pt-10">
      <Breadcrumbs items={[{ label: t('page.title') }]} />

      <section className="grid items-center gap-x-8 gap-y-2 overflow-hidden rounded-xl bg-gold-soft p-5 sm:grid-cols-[minmax(0,1fr)_15rem] sm:p-8">
        {/* The coin on a bridge: the one picture of the name "Blue Bridge". */}
        <div aria-hidden className="grid justify-items-center sm:order-2">
          <BBCoin size={132} speed={7} className="max-sm:size-26!" />
          <svg viewBox="0 0 240 56" className="-mt-1 h-auto w-48 text-brand sm:w-60" fill="none" stroke="currentColor" strokeLinecap="round">
            <path d="M8 46C56 4 184 4 232 46" strokeWidth="4" />
            <path d="M4 48h232" strokeWidth="4" />
            <path d="M48 23v25M84 17v31M120 15v33M156 17v31M192 23v25" strokeWidth="2" />
          </svg>
        </div>
        <div className="grid justify-items-start gap-3">
          <Badge tone="gold" className="bg-gold! text-ink! text-sm!">{t('soon')}</Badge>
          <h1 className="text-4xl font-extrabold text-brand sm:text-5xl">
            {t('page.title')}
            <span className="mt-1 block text-xl font-bold tracking-normal text-gold-ink">{t('page.subtitle')}</span>
          </h1>
          <p className="max-w-[48ch] text-lg text-ink">{t('page.intro')}</p>
        </div>
      </section>

      {/* A coupon that can't be used yet: dashed edge, same idea as the line at checkout. */}
      <div className="mt-4 rounded-xl border-2 border-dashed border-gold bg-surface p-5 text-center sm:p-6">
        <p className="font-display text-2xl font-extrabold text-balance sm:text-3xl">
          {percent > 0 ? t('page.benefit', { percent }) : t('page.benefitNoPercent')}
        </p>
        <p className="mt-1 text-muted">{t('page.benefitNote')}</p>
      </div>

      <div role="note" className="mt-4 flex gap-3 rounded-lg bg-brand-soft p-5 text-ink">
        <InfoIcon size={24} className="mt-0.5 shrink-0 text-brand" />
        <div className="grid gap-1">
          <h2 className="text-lg text-brand">{t('page.statusTitle')}</h2>
          <p>{t('page.status1')}</p>
          <p>{t('page.status2')}</p>
          <p>{t('page.status3')}</p>
        </div>
      </div>

      <section className="mt-12" aria-labelledby="bb-steps">
        <h2 id="bb-steps" className="text-2xl sm:text-3xl">{t('page.stepsTitle')}</h2>
        <ol className="mt-6 grid sm:grid-cols-3">
          {([1, 2, 3] as const).map((n) => (
            // The line through the numbers: down the side on phones, across from sm.
            <li
              key={n}
              className="relative flex gap-4 pb-6 last:pb-0 sm:flex-col sm:pe-5 sm:pb-0 not-last:before:absolute not-last:before:start-5 not-last:before:top-10 not-last:before:bottom-0 not-last:before:w-0.5 not-last:before:bg-brand/25 sm:not-last:before:start-10 sm:not-last:before:end-0 sm:not-last:before:top-5 sm:not-last:before:bottom-auto sm:not-last:before:h-0.5 sm:not-last:before:w-auto"
            >
              <span className="tabular grid size-10 shrink-0 place-items-center rounded-full bg-brand font-display text-lg font-extrabold text-white">{localDigits(n, locale)}</span>
              <div className="grid content-start gap-1 max-sm:pt-1.5">
                <h3 className="text-lg leading-tight">{t(`page.step${n}Title`)}</h3>
                <p className="text-muted">{t(`page.step${n}Text`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" aria-labelledby="bb-faq">
        <h2 id="bb-faq" className="text-2xl sm:text-3xl">{t('page.faqTitle')}</h2>
        <div className="mt-4 grid gap-3">
          {([1, 2, 3] as const).map((n) => (
            <details key={n} name="bb" className="group rounded-lg bg-surface shadow-card open:shadow-pop">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 rounded-lg px-5 py-3 text-base font-bold select-none active:bg-sunken sm:text-lg">
                {t(`page.q${n}`)}
                <ChevronDownIcon className="shrink-0 text-muted transition-transform duration-(--duration-base) group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink/90">{t(`page.a${n}`)}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-10">
        <Link href="/" className={buttonClass({ variant: 'secondary', className: 'w-full sm:w-auto' })}>{t('page.back')}</Link>
      </div>
    </div>
  )
}
