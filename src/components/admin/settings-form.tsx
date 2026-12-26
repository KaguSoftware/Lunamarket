'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useState, useTransition, type ReactNode } from 'react'
import { saveSettings, setAdminLocale } from '@/app/admin/(panel)/ayarlar/actions'
import { Badge, Button, Input, NumberStepper, RadioGroup, Switch, Textarea, toast } from '@/components/ui'
import type { SiteSettings } from '@/lib/types'
import { parseTL, toTL } from './tl'

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const t = useTranslations('admin.settings')
  const tc = useTranslations('admin.common')
  const tb = useTranslations('bb')
  const locale = useLocale()
  const router = useRouter()
  const [s, setS] = useState(settings)
  const [flat, setFlat] = useState(toTL(settings.shipping_flat_kurus))
  const [freeOver, setFreeOver] = useState(toTL(settings.free_shipping_over_kurus))
  const [tried, setTried] = useState(false)
  const [pending, start] = useTransition()
  const [langPending, startLang] = useTransition()

  const flatKurus = parseTL(flat || '0')
  const freeKurus = parseTL(freeOver || '0')
  const emailOk = !s.contact_email.trim() || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.contact_email.trim())

  const save = () => {
    setTried(true)
    if (flatKurus === null || freeKurus === null || !emailOk) return toast({ tone: 'error', message: t('errAmount') })
    start(async () => {
      const res = await saveSettings({ ...s, contact_email: s.contact_email.trim(), shipping_flat_kurus: flatKurus, free_shipping_over_kurus: freeKurus }).catch(() => null)
      toast(res?.ok ? { tone: 'success', message: t('saved') } : { tone: 'error', message: tc('error') })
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
          <Input label={t('shippingFlat')} hint={t('shippingFlatHint')} inputMode="decimal" suffix="₺" value={flat} onChange={(e) => setFlat(e.target.value)} error={tried && flatKurus === null ? t('errAmount') : undefined} className="tabular" />
          <Input label={t('freeOver')} hint={t('freeOverHint')} inputMode="decimal" suffix="₺" value={freeOver} onChange={(e) => setFreeOver(e.target.value)} error={tried && freeKurus === null ? t('errAmount') : undefined} className="tabular" />
        </div>
      </Section>

      <Section title={t('contactTitle')}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label={t('phone')} type="tel" autoComplete="off" maxLength={40} value={s.contact_phone} onChange={(e) => setS({ ...s, contact_phone: e.target.value })} />
          <Input label={t('email')} type="email" autoComplete="off" maxLength={254} value={s.contact_email} onChange={(e) => setS({ ...s, contact_email: e.target.value })} error={tried && !emailOk ? t('errEmail') : undefined} />
        </div>
        <Textarea label={t('bankInfo')} hint={t('bankInfoHint')} rows={4} maxLength={500} autoComplete="off" spellCheck={false} dir="ltr" value={s.bank_info} onChange={(e) => setS({ ...s, bank_info: e.target.value })} />
      </Section>

      <div data-action-bar className="sticky bottom-[var(--tabbar,0px)] z-10 -mx-5 border-t-[1.5px] border-line bg-bg/95 px-5 py-4 backdrop-blur-md sm:mx-0 sm:rounded-xl sm:border-[1.5px] sm:px-6">
        <Button variant="confirm" size="lg" className="w-full sm:w-fit sm:min-w-56" loading={pending} onClick={save}>
          {t('save')}
        </Button>
      </div>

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
