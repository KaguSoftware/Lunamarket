'use client'

import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useRef, useState, useTransition } from 'react'
import { saveWheel } from '@/app/admin/(panel)/cark/actions'
import { PlusIcon, TrashIcon } from '@/components/icons'
import { loc } from '@/components/shop/lib'
import { WheelSvg } from '@/components/shop/wheel-svg'
import { Button, ConfirmDialog, Input, RadioGroup, Switch, toast } from '@/components/ui'
import type { WheelSlice } from '@/lib/types'

const MIN = 3
const MAX = 10
const DRAFT = 'lunamarket-admin:cark'

// `was` is the slice as last saved: its French/Farsi texts survive as long as the Turkish one is unchanged.
type Row = { id: number; tr: string; en: string; chance: WheelSlice['chance']; was?: WheelSlice['label'] }
type Form = { enabled: boolean; rows: Row[] }

const toForm = (enabled: boolean, slices: WheelSlice[]): Form => ({
  enabled,
  rows: slices.map((s, id) => ({ id, tr: s.label.tr, en: s.label.en ?? '', chance: s.chance, was: s.label })),
})

const toSlice = (r: Row): WheelSlice => ({
  label: { ...(r.was && r.was.tr === r.tr.trim() ? r.was : {}), tr: r.tr.trim(), en: r.en.trim() || undefined },
  chance: r.chance,
})

/** `locked`: the live site keeps the wheel closed (see lib/wheel.ts), so it can't be switched on; slices can still be edited. */
export function WheelForm({ enabled, slices, locked }: { enabled: boolean; slices: WheelSlice[]; locked: boolean }) {
  const t = useTranslations('admin.wheel')
  const tc = useTranslations('admin.common')
  const locale = useLocale()
  const router = useRouter()
  const [saved, setSaved] = useState(() => toForm(enabled, slices))
  const [form, setForm] = useState(saved)
  const [tried, setTried] = useState(false)
  const [removing, setRemoving] = useState<Row | null>(null)
  const [leave, setLeave] = useState<string | null>(null)
  const [pending, start] = useTransition()
  const json = JSON.stringify(form)
  const dirty = json !== JSON.stringify(saved)
  const { rows } = form

  const patch = (id: number, change: Partial<Row>) => setForm((f) => ({ ...f, rows: f.rows.map((r) => (r.id === id ? { ...r, ...change } : r)) }))

  // Bring back an unsaved draft from this browser, once.
  const restored = useRef(false)
  useEffect(() => {
    if (restored.current) return
    restored.current = true
    try {
      const raw = localStorage.getItem(DRAFT)
      if (!raw) return
      const draft = JSON.parse(raw) as { base: string; form: Form }
      // A draft made on an older version of the wheel would undo the newer one.
      if (draft.base !== JSON.stringify(saved)) return localStorage.removeItem(DRAFT)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from localStorage after hydration
      setForm(draft.form)
      toast({ message: t('restored') })
    } catch {}
  }, [saved, t])

  // Autosave the draft a moment after each change.
  useEffect(() => {
    if (!restored.current) return
    const timer = setTimeout(() => {
      try {
        if (dirty) localStorage.setItem(DRAFT, JSON.stringify({ base: JSON.stringify(saved), form: JSON.parse(json) }))
        else localStorage.removeItem(DRAFT)
      } catch {}
    }, 500)
    return () => clearTimeout(timer)
  }, [json, dirty, saved])

  // Warn before leaving with unsaved changes: our own dialog for links, the browser's prompt for closing the tab.
  useEffect(() => {
    if (!dirty) return
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      e.preventDefault()
      e.stopPropagation()
      setLeave(url.pathname + url.search)
    }
    const onUnload = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('click', onClick, true)
    window.addEventListener('beforeunload', onUnload)
    return () => {
      window.removeEventListener('click', onClick, true)
      window.removeEventListener('beforeunload', onUnload)
    }
  }, [dirty])

  const remove = () => {
    const row = removing!
    const at = rows.indexOf(row)
    setRemoving(null)
    setForm((f) => ({ ...f, rows: f.rows.filter((r) => r.id !== row.id) }))
    toast({
      message: tc('deleted', { name: row.tr.trim() || t('slice', { n: at + 1 }) }),
      action: {
        label: tc('undo'),
        onClick: () =>
          setForm((f) => (f.rows.length >= MAX || f.rows.some((r) => r.id === row.id) ? f : { ...f, rows: f.rows.toSpliced(at, 0, row) })),
      },
    })
  }

  const save = () => {
    setTried(true)
    const empty = rows.find((r) => !r.tr.trim())
    if (empty) {
      document.getElementById(`slice-${empty.id}`)?.focus()
      return toast({ tone: 'error', message: t('errEmpty') })
    }
    start(async () => {
      const res = await saveWheel({ wheel_enabled: form.enabled, wheel_slices: rows.map(toSlice) }).catch(() => null)
      if (!res?.ok) return void toast({ tone: 'error', message: tc('error') })
      try {
        localStorage.removeItem(DRAFT)
      } catch {}
      const next = toForm(form.enabled, rows.map(toSlice))
      setSaved(next)
      setForm(next)
      setTried(false)
      toast({ tone: 'success', message: locked ? tc('saved') : t('saved') })
      router.refresh()
    })
  }

  const preview = rows.map((r, i) => loc(toSlice(r).label, locale) || String(i + 1))

  return (
    <div className="grid gap-6">
      <p className="rounded-xl border-[1.5px] border-warning/30 bg-warning-soft px-5 py-4 font-bold text-warning">{t(locked ? 'locked' : 'demo')}</p>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid gap-4">
          <div className="rounded-xl border-[1.5px] border-line bg-surface p-5 shadow-sm">
            <Switch label={t('enabled')} hint={t(locked ? 'lockedHint' : 'enabledHint')} disabled={locked} checked={!locked && form.enabled} onChange={(e) => setForm({ ...form, enabled: e.target.checked })} className="text-lg" />
          </div>

          <p className="text-muted">{t('chanceHint')}</p>
          <ol className="grid gap-4">
            {rows.map((r, i) => (
              <li key={r.id} className="grid gap-4 rounded-xl border-[1.5px] border-line bg-surface p-5 shadow-sm">
                <h2 className="text-xl">{t('slice', { n: i + 1 })}</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input id={`slice-${r.id}`} label={t('label')} maxLength={40} value={r.tr} onChange={(e) => patch(r.id, { tr: e.target.value })} error={tried && !r.tr.trim() ? t('errLabel') : undefined} />
                  <Input label={t('labelEn')} lang="en" maxLength={40} value={r.en} onChange={(e) => patch(r.id, { en: e.target.value })} />
                </div>
                <RadioGroup
                  legend={t('chance')}
                  name={`chance-${r.id}`}
                  inline
                  value={r.chance}
                  options={(['low', 'normal', 'high'] as const).map((value) => ({ value, label: t(value) }))}
                  onValueChange={(v) => patch(r.id, { chance: v as Row['chance'] })}
                />
                <Button variant="ghost" className="justify-self-end text-danger!" disabled={rows.length <= MIN} onClick={() => setRemoving(r)}>
                  <TrashIcon />
                  {t('remove')}
                </Button>
              </li>
            ))}
          </ol>
          {rows.length <= MIN ? <p className="text-muted">{t('minHint')}</p> : null}
          <Button
            variant="secondary"
            size="lg"
            disabled={rows.length >= MAX}
            onClick={() => setForm((f) => ({ ...f, rows: [...f.rows, { id: Math.max(...f.rows.map((r) => r.id)) + 1, tr: '', en: '', chance: 'normal' }] }))}
          >
            <PlusIcon />
            {t('add')}
          </Button>
          {rows.length >= MAX ? <p className="text-muted">{t('maxHint')}</p> : null}
        </div>

        <section aria-label={t('preview')} className="grid gap-3 rounded-xl border-[1.5px] border-line bg-surface p-5 shadow-sm max-xl:row-start-1 xl:sticky xl:top-6">
          <h2 className="text-xl">{t('preview')}</h2>
          <WheelSvg labels={preview} className="mx-auto max-w-80" />
          <ul className="sr-only">
            {preview.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
          {form.enabled && !locked ? null : <p className="rounded-lg bg-sunken px-4 py-3 text-muted">{t('off')}</p>}
        </section>
      </div>

      <div data-action-bar className="sticky bottom-[var(--tabbar,0px)] z-10 -mx-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t-[1.5px] border-line bg-bg/95 px-5 py-3 backdrop-blur-md sm:mx-0 sm:rounded-xl sm:border-[1.5px] sm:px-6">
        <p className="min-w-0">
          <span className="text-muted">{t('editing')} </span>
          <strong>{t('title')}</strong>
          {dirty ? <span className="block text-sm text-warning">{t('unsaved')}</span> : null}
        </p>
        <Button variant="confirm" size="lg" className="w-full sm:w-fit sm:min-w-56" loading={pending} onClick={save}>
          {t('save')}
        </Button>
      </div>

      <ConfirmDialog
        open={removing !== null}
        onClose={() => setRemoving(null)}
        onConfirm={remove}
        title={t('removeTitle')}
        description={removing?.tr.trim() || undefined}
        confirmLabel={t('remove')}
        cancelLabel={tc('cancel')}
        closeLabel={tc('close')}
      />
      <ConfirmDialog
        open={leave !== null}
        onClose={() => setLeave(null)}
        onConfirm={() => {
          try {
            localStorage.removeItem(DRAFT)
          } catch {}
          router.push(leave!)
        }}
        title={t('leaveTitle')}
        description={t('leaveText')}
        confirmLabel={t('leaveConfirm')}
        cancelLabel={tc('cancel')}
        closeLabel={tc('close')}
      />
    </div>
  )
}
