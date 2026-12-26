'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Button, cn, Dialog, Spinner } from '@/components/ui'
import { usePathname } from '@/i18n/navigation'
import type { Localized } from '@/lib/types'
import { claimPopup, releasePopup } from './popup-gate'
import { loc } from './lib'
import { spinWheel } from './wheel-actions'
import { landingAngle, WheelSvg } from './wheel-svg'

const KEY = 'lm_wheel' // 'seen' once it has opened, 'won' once the prize has been shown
const GATE = 'wheel'
const SPIN_MS = 4600
const NEVER = ['/odeme', '/giris', '/kayit']
const useAllowed = () => {
  const path = usePathname()
  return !NEVER.some((p) => path === p || path.startsWith(`${p}/`))
}

const listeners = new Set<() => void>()
const subscribe = (l: () => void) => (listeners.add(l), () => void listeners.delete(l))
let memory: string | null = null // fallback when storage is blocked
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? memory
  } catch {
    return memory
  }
}
const remember = (value: 'seen' | 'won') => {
  if (read() === 'won') return
  memory = value
  try {
    localStorage.setItem(KEY, value)
  } catch {}
  listeners.forEach((l) => l())
}

// The reopen buttons live in the page (home band, footer); the dialog lives in the layout.
let openFrom: ((opener: HTMLElement) => void) | null = null

// Runs while the HTML is parsed, so someone who has already spun never sees the server-rendered buttons (no shift).
const HIDE_IF_WON = `try{if(localStorage.getItem('${KEY}')==='won'){var s=document.createElement('style');s.textContent='[data-wheel-entry]{display:none!important}';document.head.appendChild(s)}}catch(e){}`

/** A way back to the wheel until the spin is used: the home page band, or a text button in the footer's help column. */
export function WheelEntry({ place }: { place: 'home' | 'footer' }) {
  const t = useTranslations('wheel')
  const allowed = useAllowed()
  const stored = useSyncExternalStore(subscribe, read, () => null)
  if (!allowed || stored === 'won') return null
  const open = (e: { currentTarget: HTMLElement }) => openFrom?.(e.currentTarget)
  return (
    <>
      {/* next/dist/docs, "preventing flash before hydration": text/plain on the client keeps React quiet. */}
      <script type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HIDE_IF_WON }} />
      {place === 'footer' ? (
        <li data-wheel-entry>
          <button type="button" aria-haspopup="dialog" onClick={open} className="inline-flex min-h-11 items-center py-1 text-start leading-snug text-ink/80 hover:text-ink hover:underline active:text-brand md:min-h-9 pointer-coarse:min-h-11">
            {t('title')}
          </button>
        </li>
      ) : (
        <section data-wheel-entry aria-label={t('title')} className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 rounded-xl bg-brand-soft px-4 py-3 shadow-card sm:gap-4 sm:px-5">
            <WheelSvg labels={blank} className="w-12! shrink-0 sm:w-14!" />
            <h2 className="min-w-0 flex-1 text-lg leading-tight sm:text-xl">{t('title')}</h2>
            <Button aria-haspopup="dialog" onClick={open}>
              {t('spin')}
            </Button>
          </div>
        </section>
      )}
    </>
  )
}
const blank = Array<string>(6).fill('')

type Phase = 'idle' | 'asking' | 'spinning' | 'done' | 'error'

export function PrizeWheel({ slices }: { slices: Localized[] }) {
  const t = useTranslations('wheel')
  const locale = useLocale()
  const allowed = useAllowed()
  // 'server' until hydration, so nothing flashes for someone who has already played.
  const stored = useSyncExternalStore(subscribe, read, () => 'server')
  const [open, setOpen] = useState(false)
  const [phase, setPhase] = useState<Phase>('idle')
  const [angle, setAngle] = useState(0)
  const [prize, setPrize] = useState<Localized | null>(null)
  const labels = slices.map((s) => loc(s, locale))
  const shown = open && allowed
  const opener = useRef<HTMLElement | null>(null)

  useEffect(() => {
    openFrom = (from) => {
      if (!claimPopup(GATE, true)) return
      opener.current = from
      remember('seen')
      setOpen(true)
    }
    return () => {
      openFrom = null
    }
  }, [])

  // First visit: open once, after about 4 seconds. If something else is on screen or the visitor is typing, wait.
  useEffect(() => {
    if (!allowed || stored !== null) return
    let timer = window.setTimeout(function attempt() {
      if (document.activeElement?.matches('input, textarea') || !claimPopup(GATE)) {
        timer = window.setTimeout(attempt, 3000)
        return
      }
      remember('seen')
      setOpen(true)
    }, 4000)
    return () => clearTimeout(timer)
  }, [allowed, stored])

  useEffect(() => {
    if (!shown) return
    return () => releasePopup(GATE)
  }, [shown])

  // Back to the button that opened it; once the spin is used that button is gone, so to the page content.
  // In an effect body: it runs after the Dialog's own effect has closed the modal.
  useEffect(() => {
    const from = opener.current
    if (shown || !from) return
    opener.current = null
    ;(from.isConnected ? from : document.getElementById('icerik'))?.focus({ preventScroll: true })
  }, [shown])

  // Reveal when the disc stops. Closing mid-spin clears the timer; spinning again returns the same prize.
  useEffect(() => {
    if (phase !== 'spinning' || !shown) return
    const timer = window.setTimeout(() => {
      setPhase('done')
      remember('won')
    }, SPIN_MS + 100)
    return () => clearTimeout(timer)
  }, [phase, shown])

  const close = () => {
    setOpen(false)
    if (phase === 'spinning') {
      setPhase('idle')
      setAngle(0)
    }
  }

  // The Spin button is replaced by the result: move keyboard focus to Close instead of losing it.
  const closeButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (phase === 'done' && shown) closeButton.current?.focus()
  }, [phase, shown])

  // aria-disabled, not disabled: a disabled button drops focus to the page behind.
  const busy = phase === 'asking' || phase === 'spinning'
  const spin = async () => {
    if (busy) return
    setPhase('asking')
    const result = await spinWheel().catch(() => null)
    if (!result?.ok) return setPhase('error')
    setPrize(result.label)
    // This page may be older than the owner's last edit: land on the matching slice, or don't spin at all.
    const index = slices[result.index]?.tr === result.label.tr ? result.index : slices.findIndex((s) => s.tr === result.label.tr)
    const still = index < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (index >= 0) setAngle(landingAngle(index, slices.length, still ? 0 : 6, (Math.random() - 0.5) * 0.6))
    if (still) {
      setPhase('done')
      remember('won')
    } else setPhase('spinning')
  }

  if (stored === 'server') return null

  return (
    <Dialog open={shown} onClose={close} title={t('title')} description={phase === 'done' ? undefined : t('intro')} closeLabel={t('close')} className="w-[min(100%-1.5rem,28rem)]">
      <div className="grid justify-items-center gap-4 pb-2">
        <WheelSvg
          labels={labels}
          angle={angle}
          style={phase === 'spinning' ? { transition: `transform ${SPIN_MS}ms cubic-bezier(0.12, 0.62, 0.08, 1)` } : undefined}
          className="max-w-[min(22rem,48dvh)]"
        />
        <ul className="sr-only" aria-label={t('prizes')}>
          {labels.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
        <div className="grid min-h-36 w-full content-center justify-items-center gap-2 text-center">
          <div role="status" className="grid gap-2">
            {phase === 'done' && prize ? (
              <>
                <p className="text-muted">{t('result')}</p>
                <p data-wheel-prize className="font-display text-2xl font-extrabold break-words text-brand">
                  {loc(prize, locale)}
                </p>
                <p className="rounded-lg bg-sunken px-4 py-2 text-sm">{t('demo')}</p>
              </>
            ) : null}
            {phase === 'error' ? <p className="font-bold text-danger">{t('error')}</p> : null}
          </div>
          {phase === 'done' ? (
            <Button ref={closeButton} variant="secondary" size="lg" className="w-full" onClick={close}>
              {t('close')}
            </Button>
          ) : (
            <>
              <Button size="lg" className="w-full" data-autofocus aria-disabled={busy} aria-busy={phase === 'asking'} onClick={spin}>
                <span className={cn(phase === 'asking' && 'opacity-0')}>{phase === 'spinning' ? t('spinning') : t('spin')}</span>
                {phase === 'asking' ? <Spinner className="absolute inset-0 m-auto" /> : null}
              </Button>
              <p className="text-xs text-muted">{t('odds')}</p>
            </>
          )}
        </div>
      </div>
    </Dialog>
  )
}
