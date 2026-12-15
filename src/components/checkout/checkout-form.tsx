'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, useTransition } from 'react'
import { quoteCart, startCheckout } from '@/app/[locale]/(shop)/odeme/actions'
import { AlertIcon, BagIcon, CheckIcon, ShieldCheckIcon, TruckIcon } from '@/components/icons'
import { Button, buttonClass, Checkbox, cn, EmptyState, Input, RadioGroup, Skeleton } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import { useCart } from '@/lib/cart'
import { formatTRY } from '@/lib/money'
import { contactSchema, fieldErrors, type ContactField, type ContactInput, type Quote } from './schema'

const STEPS = ['contact', 'delivery', 'payment'] as const
const FIELDS: { name: ContactField; auto: string; mode?: 'email' | 'tel' | 'numeric'; wide?: boolean }[] = [
  { name: 'email', auto: 'email', mode: 'email', wide: true },
  { name: 'full_name', auto: 'name', wide: true },
  { name: 'phone', auto: 'tel', mode: 'tel', wide: true },
  { name: 'city', auto: 'address-level1' },
  { name: 'district', auto: 'address-level2' },
  { name: 'line', auto: 'street-address', wide: true },
  { name: 'postal_code', auto: 'postal-code', mode: 'numeric' },
]
const HINTS: Partial<Record<ContactField, true>> = { email: true, full_name: true, phone: true, line: true }

export function CheckoutForm({ locale, prefill, signedIn }: { locale: 'tr' | 'en'; prefill: Partial<ContactInput>; signedIn: boolean }) {
  const t = useTranslations('checkout')
  const cart = useCart()
  const { remove } = cart
  const money = (k: number) => formatTRY(k, locale)

  // undefined = still pricing, null = nothing to pay for
  const [quote, setQuote] = useState<Quote | null | undefined>(undefined)
  const [removed, setRemoved] = useState(false)
  const [step, setStep] = useState(1)
  const [contact, setContact] = useState<ContactInput>({ email: '', full_name: '', phone: '', city: '', district: '', line: '', postal_code: '', ...prefill })
  const [errors, setErrors] = useState<Partial<Record<string, true>>>({})
  const [accepted, setAccepted] = useState(false)
  const [acceptError, setAcceptError] = useState(false)
  const [formError, setFormError] = useState('')
  const [quoteFailed, setQuoteFailed] = useState(false)
  const [pending, startTransition] = useTransition()
  const [leaving, setLeaving] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)

  const itemsKey = JSON.stringify(cart.items)
  useEffect(() => {
    const items = JSON.parse(itemsKey) as { productId: string; qty: number }[]
    if (!items.length) {
      // Deferred: during hydration the cart reads empty for one pass before localStorage kicks in.
      const id = setTimeout(() => setQuote(null))
      return () => clearTimeout(id)
    }
    let live = true
    quoteCart(locale, items).then(
      (q) => {
        if (!live) return
        if (q?.missing.length) {
          setRemoved(true)
          q.missing.forEach((id) => remove(id)) // re-quotes through itemsKey
        }
        setQuote(q && q.lines.length ? q : null)
      },
      () => live && setQuoteFailed(true),
    )
    return () => {
      live = false
    }
  }, [itemsKey, locale, remove])

  const goTo = (n: number) => {
    setStep(n)
    setFormError('')
    requestAnimationFrame(() => heading.current?.focus())
  }

  const nextFromContact = () => {
    const r = contactSchema.safeParse(contact)
    if (!r.success) {
      const errs = fieldErrors(r.error)
      setErrors(errs)
      document.getElementById(`f-${FIELDS.find((f) => errs[f.name])?.name}`)?.focus()
      return
    }
    setErrors({})
    goTo(2)
  }

  const pay = () => {
    if (!accepted) return setAcceptError(true)
    setFormError('')
    startTransition(async () => {
      const r = await startCheckout({ locale, items: cart.items, contact, shipping: 'standard', accepted: true })
      if (r.ok) {
        setLeaving(true)
        window.location.assign(r.url)
        return
      }
      setFormError(r.error)
      if (r.fields && FIELDS.some((f) => r.fields?.[f.name])) {
        setErrors(r.fields)
        goTo(1)
      }
    })
  }

  if (quote === null) {
    return (
      <EmptyState
        icon={<BagIcon />}
        title={t('empty.title')}
        description={t('empty.text')}
        action={<Link href="/" className={buttonClass({ size: 'lg' })}>{t('empty.cta')}</Link>}
      />
    )
  }

  const set = (name: ContactField) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setContact((c) => ({ ...c, [name]: e.target.value }))
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }))
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-10">
      <div className="grid gap-6">
        <Progress step={step} onPick={goTo} />

        {formError || quoteFailed ? (
          <p role="alert" className="flex items-start gap-2 rounded-lg bg-danger-soft px-4 py-3 font-semibold text-danger">
            <AlertIcon className="mt-0.5 shrink-0" />
            {formError || t('errors.generic')}
          </p>
        ) : null}

        <section className="grid gap-6 rounded-xl bg-surface p-5 shadow-card sm:p-8" aria-labelledby="step-title">
          <h2 id="step-title" ref={heading} tabIndex={-1} className="text-2xl outline-none">
            <span className="block text-sm font-bold tracking-wide text-muted uppercase">{t('steps.progress', { current: step, total: STEPS.length })}</span>
            {step === 3 ? t('review.title') : t(`steps.${STEPS[step - 1]}`)}
          </h2>

          {step === 1 ? (
            <>
              {!signedIn ? (
                <p className="rounded-lg bg-brand-soft px-4 py-3 text-ink">
                  {t('signIn.prompt')}{' '}
                  <Link href="/giris?next=/odeme" className="font-bold text-brand underline underline-offset-4">{t('signIn.link')}</Link>
                  <span className="block text-sm text-muted">{t('signIn.guest')}</span>
                </p>
              ) : null}
              <form
                noValidate
                className="grid gap-5 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  nextFromContact()
                }}
              >
                {FIELDS.map((f) => (
                  <Input
                    key={f.name}
                    id={`f-${f.name}`}
                    name={f.name}
                    label={t(`fields.${f.name}.label`)}
                    hint={HINTS[f.name] ? t(`fields.${f.name}.hint`) : undefined}
                    error={errors[f.name] ? t(`fields.${f.name}.error`) : undefined}
                    required={f.name !== 'postal_code'}
                    autoComplete={f.auto}
                    inputMode={f.mode}
                    type={f.name === 'email' ? 'email' : f.name === 'phone' ? 'tel' : 'text'}
                    maxLength={f.name === 'postal_code' ? 5 : 250}
                    value={contact[f.name] ?? ''}
                    onChange={set(f.name)}
                    fieldClassName={f.wide ? 'sm:col-span-2' : undefined}
                  />
                ))}
                <Button type="submit" size="lg" className="sm:col-span-2 sm:justify-self-end">{t('actions.next')}</Button>
              </form>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <RadioGroup
                legend={t('delivery.legend')}
                name="shipping"
                value="standard"
                options={[{
                  value: 'standard',
                  label: (
                    <span className="flex flex-wrap items-center justify-between gap-x-4 font-bold">
                      <span className="inline-flex items-center gap-2"><TruckIcon className="text-brand" />{t('delivery.standard')}</span>
                      <span>{quote ? (quote.shipping ? money(quote.shipping) : t('summary.free')) : '…'}</span>
                    </span>
                  ),
                  hint: t('delivery.standardHint'),
                }]}
              />
              <FreeShippingNote quote={quote} money={money} />
              <StepNav onBack={() => goTo(1)} onNext={() => goTo(3)} back={t('actions.back')} next={t('actions.next')} />
            </>
          ) : null}

          {step === 3 ? (
            <>
              <dl className="grid gap-4 sm:grid-cols-2">
                <Review title={t('review.contact')} edit={t('review.edit')} onEdit={() => goTo(1)}>
                  {contact.email}<br />{contact.phone}
                </Review>
                <Review title={t('review.address')} edit={t('review.edit')} onEdit={() => goTo(1)}>
                  {contact.full_name}<br />{contact.line}<br />{contact.district} / {contact.city} {contact.postal_code}
                </Review>
                <Review title={t('review.delivery')} edit={t('review.edit')} onEdit={() => goTo(2)}>
                  {t('delivery.standard')}: {quote ? (quote.shipping ? money(quote.shipping) : t('summary.free')) : '…'}
                </Review>
              </dl>

              <div className="grid gap-1">
                <Checkbox
                  checked={accepted}
                  onChange={(e) => {
                    setAccepted(e.target.checked)
                    setAcceptError(false)
                  }}
                  aria-invalid={acceptError || undefined}
                  aria-describedby={acceptError ? 'legal-error' : undefined}
                  label={t.rich('legal.accept', {
                    sales: (c) => <Link href="/yasal/mesafeli-satis" target="_blank" className="font-bold text-brand underline underline-offset-4">{c}</Link>,
                    info: (c) => <Link href="/yasal/on-bilgilendirme" target="_blank" className="font-bold text-brand underline underline-offset-4">{c}</Link>,
                  })}
                />
                {acceptError ? (
                  <p id="legal-error" className="flex items-start gap-1.5 text-sm font-semibold text-danger">
                    <AlertIcon size="1.25em" className="shrink-0" />{t('legal.error')}
                  </p>
                ) : null}
              </div>

              <div className="grid gap-4 border-t border-line pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-lg font-bold">{t('summary.total')}</span>
                  <span className="text-price-lg tabular-nums">{quote ? money(quote.total) : '…'}</span>
                </div>
                <Button size="lg" className="w-full" onClick={pay} loading={pending || leaving} disabled={!quote}>
                  {quote ? t('actions.pay', { amount: money(quote.total) }) : t('summary.loading')}
                </Button>
                <p aria-live="polite" className="min-h-[1lh] text-center text-sm text-muted">{leaving ? t('actions.paying') : ''}</p>
                <TrustCue title={t('trust.title')} text={t('trust.text')} />
                <Button variant="ghost" onClick={() => goTo(2)} className="justify-self-start">{t('actions.back')}</Button>
              </div>
            </>
          ) : null}
        </section>
      </div>

      <Summary quote={quote} money={money} removed={removed} />
    </div>
  )
}

function Progress({ step, onPick }: { step: number; onPick: (n: number) => void }) {
  const t = useTranslations('checkout')
  return (
    <ol aria-label={t('steps.label')} className="grid grid-cols-3 gap-2 sm:gap-3">
      {STEPS.map((s, i) => {
        const n = i + 1
        const done = n < step
        const body = (
          <>
            <span className={cn('h-1.5 w-full rounded-full transition-colors', n <= step ? 'bg-brand' : 'bg-line')} />
            <span className={cn('flex items-center gap-1.5 text-sm font-bold', n === step ? 'text-ink' : 'text-muted')}>
              <span className={cn('grid size-6 shrink-0 place-items-center rounded-full text-xs', n <= step ? 'bg-brand text-white' : 'bg-sunken text-muted')}>
                {done ? <CheckIcon size={14} strokeWidth={3} /> : n}
              </span>
              <span className="hidden sm:inline">{t(`steps.${s}`)}</span>
            </span>
          </>
        )
        return (
          <li key={s} aria-current={n === step ? 'step' : undefined}>
            {done ? (
              <button type="button" onClick={() => onPick(n)} className="grid min-h-12 w-full content-start gap-2 text-start" aria-label={t(`steps.${s}`)}>
                {body}
              </button>
            ) : (
              <div className="grid min-h-12 content-start gap-2">
                {body}
                <span className="sr-only sm:hidden">{t(`steps.${s}`)}</span>
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function StepNav({ onBack, onNext, back, next }: { onBack: () => void; onNext: () => void; back: string; next: string }) {
  return (
    <div className="flex flex-wrap-reverse items-center justify-between gap-3">
      <Button variant="ghost" size="lg" onClick={onBack}>{back}</Button>
      <Button size="lg" onClick={onNext}>{next}</Button>
    </div>
  )
}

function Review({ title, edit, onEdit, children }: { title: string; edit: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <div className="grid content-start gap-1 rounded-lg border border-line p-4">
      <div className="flex items-center justify-between gap-2">
        <dt className="text-sm font-bold text-muted">{title}</dt>
        <Button variant="ghost" size="sm" onClick={onEdit} aria-label={`${edit}: ${title}`}>{edit}</Button>
      </div>
      <dd className="break-words">{children}</dd>
    </div>
  )
}

function TrustCue({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-lg bg-success-soft px-4 py-3 text-ink">
      <ShieldCheckIcon size={28} strokeWidth={1.75} className="shrink-0 text-success" />
      <p className="grid gap-0.5"><strong>{title}</strong><span className="text-sm text-muted">{text}</span></p>
    </div>
  )
}

function FreeShippingNote({ quote, money }: { quote: Quote | null | undefined; money: (k: number) => string }) {
  const t = useTranslations('checkout')
  if (!quote || !quote.freeOver) return null
  return (
    <p className="text-sm text-muted">
      {quote.shipping ? t('delivery.addMore', { amount: money(quote.freeOver - quote.subtotal) }) : t('delivery.freeOver', { amount: money(quote.freeOver) })}
    </p>
  )
}

function Summary({ quote, money, removed }: { quote: Quote | null | undefined; money: (k: number) => string; removed: boolean }) {
  const t = useTranslations('checkout')
  const count = quote?.lines.reduce((s, l) => s + l.qty, 0) ?? 0
  return (
    <aside aria-labelledby="summary-title" aria-busy={quote === undefined} className="grid gap-4 rounded-xl bg-surface p-5 shadow-card sm:p-6 lg:sticky lg:top-6">
      <h2 id="summary-title" className="flex items-baseline justify-between gap-2 text-xl">
        {t('summary.title')}
        {quote ? <span className="text-sm font-normal text-muted">{t('summary.items', { count })}</span> : null}
      </h2>
      {removed ? <p className="rounded-md bg-warning-soft px-3 py-2 text-sm text-warning">{t('summary.removed')}</p> : null}
      {quote ? (
        <>
          <ul className="grid gap-3">
            {quote.lines.map((l) => (
              <li key={l.id} className="flex items-center gap-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-sm bg-sunken">
                  {l.image ? <Image src={l.image} alt="" fill sizes="64px" className="object-cover" unoptimized={l.image.endsWith('.svg')} /> : null}
                </div>
                <div className="grid min-w-0 flex-1 gap-0.5">
                  <span className="line-clamp-2 font-semibold">{l.name}</span>
                  <span className="text-sm text-muted">{t('summary.qty', { count: l.qty })}</span>
                </div>
                <span className="text-price-sm shrink-0 tabular-nums">{money(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="grid gap-2 border-t border-line pt-4">
            <div className="flex justify-between gap-4"><dt className="text-muted">{t('summary.subtotal')}</dt><dd className="tabular-nums">{money(quote.subtotal)}</dd></div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">{t('summary.shipping')}</dt>
              <dd className={cn('tabular-nums', !quote.shipping && 'font-bold text-success')}>{quote.shipping ? money(quote.shipping) : t('summary.free')}</dd>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-line pt-3">
              <dt className="text-lg font-bold">{t('summary.total')}</dt>
              <dd className="text-price-lg tabular-nums">{money(quote.total)}</dd>
            </div>
          </dl>
        </>
      ) : (
        <div className="grid gap-3">
          <span className="sr-only">{t('summary.loading')}</span>
          {[0, 1].map((i) => <Skeleton key={i} className="h-16" />)}
          <Skeleton className="h-24" />
        </div>
      )}
    </aside>
  )
}
