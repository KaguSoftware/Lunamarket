'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { BBCoin } from '@/components/brand/bb-coin'
import { Badge, Button, buttonClass, Dialog } from '@/components/ui'
import { Link, usePathname } from '@/i18n/navigation'
import { claimPopup, releasePopup } from './popup-gate'

const BROWSED = 'lm_bb_browsed' // sessionStorage: ms spent browsing with the tab visible
const SHOWN = 'lm_bb_popup_shown' // sessionStorage: already shown (or /bb read) in this session
const CLOSED = 'lm_bb_popup_closed' // localStorage: when it was last closed
const QUIET_MS = 7 * 24 * 60 * 60 * 1000
const GATE = 'bb'
const NEVER = ['/odeme', '/giris', '/kayit', '/bb']

const memory: Record<string, string> = {} // fallback when storage is blocked
const get = (store: 'session' | 'local', key: string) => {
  try {
    return window[`${store}Storage`].getItem(key) ?? memory[key] ?? null
  } catch {
    return memory[key] ?? null
  }
}
const set = (store: 'session' | 'local', key: string, value: string) => {
  memory[key] = value
  try {
    window[`${store}Storage`].setItem(key, value)
  } catch {}
}
const done = () => get('session', SHOWN) === '1' || Date.now() - Number(get('local', CLOSED) ?? 0) < QUIET_MS

/** "A discount with BB is planned": once per session, after `seconds` of actual browsing, never on arrival. */
export function BbPopup({ percent, seconds }: { percent: number; seconds: number }) {
  const t = useTranslations('bb')
  const path = usePathname()
  const allowed = !NEVER.some((p) => path === p || path.startsWith(`${p}/`))
  const [open, setOpen] = useState(false)
  const shown = open && allowed

  useEffect(() => {
    if (path === '/bb') set('session', SHOWN, '1') // they are reading about it already
    if (!allowed || open || done()) return
    let last = Date.now()
    const timer = window.setInterval(() => {
      const now = Date.now()
      // Capped so time asleep or throttled in a hidden tab never counts.
      const step = document.visibilityState === 'visible' ? Math.min(now - last, 1500) : 0
      last = now
      const browsed = Number(get('session', BROWSED) ?? 0) + step
      set('session', BROWSED, String(browsed))
      if (!step || browsed < seconds * 1000 || done()) return
      // Busy (typing, another popup, a drawer, or just after the wheel): try again next tick.
      if (document.activeElement?.matches('input, textarea, [contenteditable="true"]') || !claimPopup(GATE)) return
      set('session', SHOWN, '1')
      setOpen(true)
    }, 1000)
    return () => clearInterval(timer)
  }, [allowed, open, path, seconds])

  useEffect(() => {
    if (!shown) return
    return () => releasePopup(GATE)
  }, [shown])

  const close = () => {
    set('local', CLOSED, String(Date.now()))
    setOpen(false)
  }

  return (
    <Dialog
      open={shown}
      onClose={close}
      closeLabel={t('popup.close')}
      className="w-[min(100%-1.5rem,26rem)]"
      title={
        <span className="grid justify-items-start gap-3">
          <BBCoin size={72} speed={6} />
          <span className="text-balance">{percent > 0 ? t('popup.title', { percent }) : t('popup.titleNoPercent')}</span>
        </span>
      }
      footer={
        <>
          <Button variant="secondary" onClick={close} data-autofocus>
            {t('popup.close')}
          </Button>
          <Link href="/bb" onClick={close} className={buttonClass()}>
            {t('popup.more')}
          </Link>
        </>
      }
    >
      <div className="grid justify-items-start gap-2">
        <Badge tone="gold" className="bg-gold! text-ink! text-sm!">{t('soon')}</Badge>
        <p>{t('popup.text')}</p>
      </div>
    </Dialog>
  )
}
