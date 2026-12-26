import type { Metadata } from 'next'
import { getLocale, getTranslations } from 'next-intl/server'
import { ChevronDownIcon } from '@/components/icons'
import { buttonClass } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { alternates } from '@/components/shop/lib'
import { getSettings } from '@/lib/data/settings'

type Faq = { title: string; description: string; items: { q: string; a: string }[] }

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations('shop'), getLocale()])
  const faq = t.raw('faq') as Faq
  return { title: faq.title, description: faq.description, alternates: alternates('/sss', locale) }
}

export default async function FaqPage() {
  const t = await getTranslations('shop')
  const faq = t.raw('faq') as Faq
  const s = await getSettings()
  // Isolated so a right-to-left sentence keeps the number and address in order.
  const contact = { phone: `\u2066${s.contact_phone}\u2069`, email: `\u2066${s.contact_email}\u2069` }
  // Filtered after mapping, so message indexes stay put. The BB question goes when BB is off (its page 404s).
  const items = faq.items
    .map((item, i) => ({ q: item.q, a: t(`faq.items.${i}.a` as 'faq.title', contact) }))
    .filter((item) => s.bb_enabled || !item.q.includes('BB'))
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a.replace(/[\u2066\u2069]/g, '') } })),
  }
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6 lg:pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <h1 className="text-3xl sm:text-5xl">{faq.title}</h1>
      <p className="mt-3 text-lg text-muted">{faq.description}</p>
      {/* Native <details>: keyboard and screen reader support for free, styled fully (marker hidden in globals.css). */}
      <div className="mt-8 grid gap-3">
        {items.map((item, i) => (
          <details key={i} name="sss" className="group rounded-lg bg-surface shadow-card open:shadow-pop">
            <summary className="flex min-h-16 cursor-pointer select-none active:bg-sunken items-center justify-between gap-4 rounded-lg px-5 py-3 text-base font-bold sm:text-lg">
              {item.q}
              <ChevronDownIcon className="shrink-0 text-muted transition-transform duration-(--duration-base) group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-ink/90">{item.a}</p>
          </details>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-4 rounded-lg bg-brand-soft p-5">
        <p className="flex-1 font-bold text-brand">{t('contact.lead')}</p>
        <Link href="/iletisim" className={buttonClass({ variant: 'secondary' })}>{t('footer.contactPage')}</Link>
      </div>
    </div>
  )
}
