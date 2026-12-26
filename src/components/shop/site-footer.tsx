import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import { ChevronDownIcon, MailIcon, PhoneIcon, ShieldCheckIcon, WhatsAppIcon } from '@/components/icons'
import { Link } from '@/i18n/navigation'
import type { Brand, Category, SiteSettings } from '@/lib/types'
import { Wordmark } from '@/components/brand/wordmark'
import { wheelAvailable } from '@/lib/wheel'
import { loc, waLink } from './lib'
import { WheelEntry } from './prize-wheel'

export const LEGAL_SLUGS = ['mesafeli-satis', 'on-bilgilendirme', 'kvkk', 'iade', 'gizlilik', 'cerez'] as const

// Module scope: reading the clock during render would block prerendering. Refreshes on each deploy.
const YEAR = new Date().getFullYear()
const link = 'inline-flex min-h-11 items-center py-1 leading-snug text-ink/80 no-underline hover:text-ink hover:underline active:text-brand md:min-h-9'

/** Phones: a tap-to-open row (the footer would otherwise be a screen and a half of links). md+: a plain column. */
function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <details className="group border-b border-line md:hidden">
        <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 font-bold select-none active:text-brand">
          {title}
          <ChevronDownIcon size={22} className="shrink-0 text-muted transition-transform duration-(--duration-base) group-open:rotate-180" />
        </summary>
        <ul className="grid pb-3">{children}</ul>
      </details>
      <div className="grid content-start gap-2 max-md:hidden">
        <h2 className="font-sans text-base font-bold">{title}</h2>
        <ul className="grid">{children}</ul>
      </div>
    </>
  )
}

/** Brand logos on white tiles: the client files have white backgrounds, so the tile makes them read as intended. */
export function BrandLogo({ brand, className }: { brand: Brand; className?: string }) {
  return (
    <span className={`relative block overflow-hidden rounded-lg bg-white ${className ?? ''}`}>
      {brand.logo_url ? (
        <Image src={brand.logo_url} alt={brand.name} fill sizes="200px" className="object-contain p-[12%]" />
      ) : (
        <span className="grid size-full min-h-[inherit] place-items-center px-4 py-2 text-center font-display font-bold text-brand [overflow-wrap:anywhere]">{brand.name}</span>
      )}
    </span>
  )
}

export async function SiteFooter({ categories, brands, settings }: { categories: Category[]; brands: Brand[]; settings: SiteSettings }) {
  const t = await getTranslations('shop')
  const tc = await getTranslations('common')
  const locale = await getLocale()
  return (
    <footer className="mt-16 border-t border-line bg-surface sm:mt-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:gap-12 md:py-14 lg:grid-cols-[1fr_2.4fr] lg:px-8">
        <div className="grid content-start gap-5">
          <Wordmark className="h-14 justify-self-start sm:h-16" />
          <p className="max-w-sm text-muted">{t('footer.tagline')}</p>
          <div>
            <h2 className="sr-only">{t('footer.brands')}</h2>
            <ul className="grid max-w-sm grid-cols-4 gap-2">
              {brands.filter((b) => b.logo_url).map((b) => (
                <li key={b.id}>
                  <Link href={`/marka/${b.slug}`} className="block rounded-lg ring-1 ring-line transition-shadow hover:shadow-card">
                    <BrandLogo brand={b} className="aspect-4/3" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {settings.bank_info.trim() ? (
            <div className="grid max-w-sm gap-1 rounded-lg border border-line bg-bg p-4">
              <h2 className="font-sans text-base font-bold">{t('footer.bank')}</h2>
              <p dir="ltr" className="tabular text-start whitespace-pre-line text-ink/80 [overflow-wrap:anywhere]">{settings.bank_info}</p>
            </div>
          ) : null}
        </div>
        <div className="grid border-t border-line md:grid-cols-[repeat(3,minmax(0,1fr))_auto] md:gap-x-6 md:gap-y-10 md:border-t-0">
          <Column title={t('footer.categories')}>
            {categories.map((c) => (
              <li key={c.id}><Link href={`/kategori/${c.slug}`} className={link}>{loc(c.name, locale)}</Link></li>
            ))}
          </Column>
          <Column title={t('footer.help')}>
            <li><Link href="/sss" className={link}>{t('footer.faq')}</Link></li>
            <li><Link href="/yasal/iade" className={link}>{t('footer.returns')}</Link></li>
            <li><Link href="/iletisim" className={link}>{t('footer.contactPage')}</Link></li>
            <li><Link href="/hesap" className={link}>{tc('nav.account')}</Link></li>
            {wheelAvailable(settings) ? <WheelEntry place="footer" /> : null}
          </Column>
          <Column title={t('footer.legal')}>
            {LEGAL_SLUGS.map((s) => (
              <li key={s}><Link href={`/yasal/${s}`} className={link}>{t(`legalNav.${s}`)}</Link></li>
            ))}
          </Column>
          {settings.contact_phone || settings.contact_email ? (
            <Column title={t('footer.contact')}>
              {settings.contact_phone ? <li>
                <a href={`tel:${settings.contact_phone.replace(/\s/g, '')}`} className={`${link} tabular gap-2 whitespace-nowrap`} dir="ltr">
                  <PhoneIcon size={18} className="shrink-0" />
                  {settings.contact_phone}
                </a>
              </li> : null}
              {waLink(settings.contact_phone) ? (
                <li>
                  <a href={waLink(settings.contact_phone)} target="_blank" rel="noopener" className={`${link} gap-2`}>
                    <WhatsAppIcon size={18} className="shrink-0" />
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {settings.contact_email ? <li>
                <a href={`mailto:${settings.contact_email}`} className={`${link} gap-2 [overflow-wrap:anywhere]`}>
                  <MailIcon size={18} className="shrink-0" />
                  {settings.contact_email}
                </a>
              </li> : null}
            </Column>
          ) : null}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="flex items-center gap-2 font-bold text-ink">
            <ShieldCheckIcon size={22} className="shrink-0 text-success" />
            {t('footer.secured')}
            <span className="sr-only">. {t('footer.securedText')}</span>
          </p>
          <p>{tc('footer.rights', { year: YEAR })}</p>
        </div>
      </div>
    </footer>
  )
}
