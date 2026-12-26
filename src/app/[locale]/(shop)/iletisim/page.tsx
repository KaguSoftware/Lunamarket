import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import { MailIcon, MapPinIcon, PhoneIcon, InfoIcon, WhatsAppIcon } from '@/components/icons'
import { Skeleton } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { getSettings } from '@/lib/data/settings'
import { alternates, waLink } from '@/components/shop/lib'
import { WithPlaceholders } from '@/components/shop/prose'

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations('shop.contact'), getLocale()])
  return { title: t('title'), description: t('description'), alternates: alternates('/iletisim', locale) }
}

export default async function ContactPage() {
  const t = await getTranslations('shop')
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6 lg:pt-10">
      <h1 className="text-3xl sm:text-5xl">{t('contact.title')}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">{t('contact.lead')}</p>
      <Suspense fallback={<Skeleton className="mt-8 h-64 rounded-xl" />}>
        <Details />
      </Suspense>
      <p className="mt-8">
        <Link href="/sss" className="font-bold text-brand">{t('contactPage.faqLink')}</Link>
      </p>
    </div>
  )
}

async function Details() {
  const [t, s] = await Promise.all([getTranslations('shop.contactPage'), getSettings()])
  const rows = [
    { icon: <PhoneIcon />, label: t('phone'), value: <a href={`tel:${s.contact_phone.replace(/\s/g, '')}`} dir="ltr" className="tabular inline-flex min-h-12 items-center font-bold text-brand">{s.contact_phone}</a> },
    ...(waLink(s.contact_phone) ? [{ icon: <WhatsAppIcon />, label: 'WhatsApp', value: <a href={waLink(s.contact_phone)} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center font-bold text-brand">{t('whatsapp')}</a> }] : []),
    { icon: <MailIcon />, label: t('email'), value: <a href={`mailto:${s.contact_email}`} className="font-bold text-brand [overflow-wrap:anywhere]">{s.contact_email}</a> },
    { icon: <InfoIcon />, label: t('hours'), value: t('hoursValue') },
    { icon: <MapPinIcon />, label: t('address'), value: <WithPlaceholders text={t('addressValue')} /> },
  ]
  return (
    <>
    <dl className="mt-8 grid gap-px overflow-hidden rounded-xl bg-line shadow-card sm:grid-cols-2">
      {rows.map((r) => (
        <div key={r.label} className="flex gap-4 bg-surface p-5 sm:p-6 sm:last:odd:col-span-2">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-soft text-brand [&>svg]:size-6">{r.icon}</span>
          <div className="grid content-center gap-0.5">
            <dt className="text-sm text-muted">{r.label}</dt>
            <dd className="text-lg">{r.value}</dd>
          </div>
        </div>
      ))}
    </dl>
    {s.bank_info.trim() ? (
      <section className="mt-6 rounded-xl bg-surface p-5 shadow-card sm:p-6">
        <h2 className="text-2xl">{t('bank')}</h2>
        <p dir="ltr" className="tabular mt-2 text-start text-lg whitespace-pre-line select-text [overflow-wrap:anywhere]">{s.bank_info}</p>
      </section>
    ) : null}
    </>
  )
}
