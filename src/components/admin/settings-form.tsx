'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useState, useTransition, type ReactNode } from 'react'
import { saveSettings, setAdminLocale } from '@/app/admin/(panel)/ayarlar/actions'
import { Badge, Button, Input, NumberStepper, RadioGroup, Switch, Textarea, toast } from '@/components/ui'
import { emailOk, phoneOk } from '@/lib/contact'
import type { SiteSettings } from '@/lib/types'
import { parseTL, toTL } from './tl'
import { useUnsaved } from './use-unsaved'

const DRAFT = 'lunamarket-admin:ayarlar'

// The form keeps the two amounts as typed; the wheel fields belong to the wheel screen.
function toForm(settings: SiteSettings) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- the wheel fields are dropped on purpose
  const { wheel_enabled, wheel_slices, shipping_flat_kurus, free_shipping_over_kurus, ...s } = settings
  return { ...s, flat: toTL(shipping_flat_kurus), freeOver: toTL(free_shipping_over_kurus) }
}

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const t = useTranslations('admin.settings')
  const tc = useTranslations('admin.common')
  const tb = useTranslations('bb')
  const tw = useTranslations('admin.wheel')
  const locale = useLocale()
  const router = useRouter()
  const [saved, setSaved] = useState(() => toForm(settings))
  const [s, setS] = useState(saved)
  const [tried, setTried] = useState(false)
  const [pending, start] = useTransition()
  const [langPending, startLang] = useTransition()
  const { dirty, clear, leaveDialog } = useUnsaved(DRAFT, saved, s, setS)

  const flatKurus = parseTL(s.flat || '0')
  const freeKurus = parseTL(s.freeOver || '0')
  // In page order, so the first one gets the focus.
  const errors = [
    { id: 'shipping-flat', message: flatKurus === null ? t('errAmount') : undefined },
    { id: 'free-over', message: freeKurus === null ? t('errAmount') : undefined },
    { id: 'contact-phone', message: phoneOk(s.contact_phone) ? undefined : t('errPhone') },
    { id: 'contact-email', message: emailOk(s.contact_email) ? undefined : t('errEmail') },
  ]
  const error = (id: string) => (tried ? errors.find((e) => e.id === id)?.message : undefined)

  const save = () => {
    setTried(true)
    const first = errors.find((e) => e.message)
    if (first || flatKurus === null || freeKurus === null) {
      document.getElementById(first!.id)?.focus()
      return toast({ tone: 'error', message: first!.message! })
    }
    const next = { ...s, contact_phone: s.contact_phone.trim(), contact_email: s.contact_email.trim(), bank_info: s.bank_info.trim(), flat: toTL(flatKurus), freeOver: toTL(freeKurus) }
    start(async () => {
      // The action drops the two typed amounts (unknown keys).
      const res = await saveSettings({ ...next, shipping_flat_kurus: flatKurus, free_shipping_over_kurus: freeKurus }).catch(() => null)
      if (!res?.ok) return void toast({ tone: 'error', message: tc('error') })
      clear()
      setSaved(next)
      setS(next)
      setTried(false)
      toast({ tone: 'success', message: t('saved') })
    })
  }

  return (
    <div className="grid gap-6">
      <Section title={t('bbTitle')}>
        <Switch label={t('bbEnabled')} hint={t('bbEnabledHint')} checked={s.bb_enabled} onChange={(e) => setS({ ...s, bb_enabled: e.target.checked })} className="text-lg" />
        <NumberStepper
          label={t('bbPercent')}
          value={s.bb_discount_percent}
          onValueChange={(v) => setS({ ...s, bb_discount_percent: v })}
          min={0}
          max={100}
          unit="%"
          labels={{ decrease: t('decrease'), increase: t('increase') }}
        />
        <Textarea label={t('bbText')} rows={2} maxLength={200} value={s.bb_text.tr} onChange={(e) => setS({ ...s, bb_text: { ...s.bb_text, tr: e.target.value } })} />
        <Input label={t('bbTextEn')} maxLength={200} lang="en" value={s.bb_text.en ?? ''} onChange={(e) => setS({ ...s, bb_text: { ...s.bb_text, en: e.target.value } })} />
        <RadioGroup
          legend={t('bbPopup')}
          name="bb-popup-seconds"
          inline
          value={String(s.bb_popup_seconds)}
          options={[30, 90].map((seconds) => ({ value: String(seconds), label: t('bbPopupAfter', { seconds }) }))}
          onValueChange={(v) => setS({ ...s, bb_popup_seconds: Number(v) })}
        />
        <div className="grid gap-2">
          <span className="font-bold text-muted">{t('bbPreview')}</span>
          {s.bb_enabled ? (
            <div aria-hidden className="flex items-center justify-center gap-3 rounded-lg bg-gold-soft px-4 py-3 text-gold-ink">
              <Image src="/brand/bb-token.webp" alt="" width={36} height={36} className="size-9 shrink-0 rounded-full bg-ink object-cover" />
              <span className="font-bold">{s.bb_text[locale === 'en' && s.bb_text.en ? 'en' : 'tr'] || '…'}</span>
              <Badge tone="gold" className="bg-gold! text-ink!">{tb('soon')}</Badge>
            </div>
          ) : (
            <p className="rounded-lg bg-sunken px-4 py-3 text-muted">{t('bbOff')}</p>
          )}
        </div>
      </Section>

      <Section title={t('shippingTitle')}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label={t('shippingFlat')} hint={t('shippingFlatHint')} inputMode="decimal" suffix="₺" id="shipping-flat" value={s.flat} onChange={(e) => setS({ ...s, flat: e.target.value })} error={error('shipping-flat')} className="tabular" />
          <Input label={t('freeOver')} hint={t('freeOverHint')} inputMode="decimal" suffix="₺" id="free-over" value={s.freeOver} onChange={(e) => setS({ ...s, freeOver: e.target.value })} error={error('free-over')} className="tabular" />
        </div>
      </Section>

      <Section title={t('contactTitle')}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label={t('phone')} type="tel" autoComplete="off" maxLength={40} id="contact-phone" value={s.contact_phone} onChange={(e) => setS({ ...s, contact_phone: e.target.value })} error={error('contact-phone')} />
          <Input label={t('email')} type="email" autoComplete="off" maxLength={254} id="contact-email" value={s.contact_email} onChange={(e) => setS({ ...s, contact_email: e.target.value })} error={error('contact-email')} />
        </div>
        <Textarea label={t('bankInfo')} hint={t('bankInfoHint')} rows={4} maxLength={500} autoComplete="off" spellCheck={false} dir="ltr" value={s.bank_info} onChange={(e) => setS({ ...s, bank_info: e.target.value })} />
      </Section>

      <div data-action-bar className="sticky bottom-[var(--tabbar,0px)] z-10 -mx-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t-[1.5px] border-line bg-bg/95 px-5 py-3 backdrop-blur-md sm:mx-0 sm:rounded-xl sm:border-[1.5px] sm:px-6">
        <p className="min-w-0">
          <span className="text-muted">{tw('editing')} </span>
          <strong>{t('title')}</strong>
          {dirty ? <span className="block text-sm text-warning">{tw('unsaved')}</span> : null}
        </p>
        <Button variant="confirm" size="lg" className="w-full sm:w-fit sm:min-w-56" loading={pending} onClick={save}>
          {t('save')}
        </Button>
      </div>
      {leaveDialog}

      <Section title={t('languageTitle')}>
        <RadioGroup
          legend={t('language')}
          name="admin-language"
          inline
          value={locale}
          options={[
            { value: 'tr', label: t('tr') },
            { value: 'en', label: t('en') },
          ]}
          onValueChange={(v) =>
            startLang(async () => {
              const res = await setAdminLocale(v).catch(() => null)
              if (!res?.ok) toast({ tone: 'error', message: tc('error') })
              router.refresh()
            })
          }
        />
        {langPending ? <span className="sr-only" role="status">…</span> : null}
      </Section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-5 rounded-xl border-[1.5px] border-line bg-surface p-5 shadow-sm sm:p-6">
      <h2 className="text-2xl">{title}</h2>
      {children}
    </section>
  )
}
