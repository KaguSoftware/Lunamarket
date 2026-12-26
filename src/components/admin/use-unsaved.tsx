'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import { ConfirmDialog, toast } from '@/components/ui'

// Key order must not matter: the server and the form build the same object in different orders.
const stable = (value: unknown) =>
  JSON.stringify(value, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v))

/**
 * Unsaved changes on an admin screen: keeps a draft in this browser so a reload loses nothing, and asks before
 * leaving through a link (the browser's own prompt covers closing the tab). Render `leaveDialog`; call `clear` after saving.
 */
export function useUnsaved<T>(key: string, saved: T, form: T, setForm: (form: T) => void) {
  const t = useTranslations('admin.wheel')
  const tc = useTranslations('admin.common')
  const router = useRouter()
  const [leave, setLeave] = useState<string | null>(null)
  const json = stable(form)
  const base = stable(saved)
  const dirty = json !== base

  const clear = () => {
    try {
      localStorage.removeItem(key)
    } catch {}
  }

  // Bring back an unsaved draft, once.
  const restored = useRef(false)
  useEffect(() => {
    if (restored.current) return
    restored.current = true
    try {
      const raw = localStorage.getItem(key)
      if (!raw) return
      const draft = JSON.parse(raw) as { base: string; form: T }
      // A draft made on an older version of the data would undo the newer one.
      if (draft.base !== base) return localStorage.removeItem(key)
      setForm(draft.form)
      toast({ message: t('restored') })
    } catch {}
  }, [key, base, setForm, t])

  // Autosave the draft a moment after each change.
  useEffect(() => {
    if (!restored.current) return
    const timer = setTimeout(() => {
      try {
        if (dirty) localStorage.setItem(key, JSON.stringify({ base, form: JSON.parse(json) }))
        else localStorage.removeItem(key)
      } catch {}
    }, 500)
    return () => clearTimeout(timer)
  }, [key, json, base, dirty])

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

  const leaveDialog = (
    <ConfirmDialog
      open={leave !== null}
      onClose={() => setLeave(null)}
      onConfirm={() => {
        clear()
        router.push(leave!)
      }}
      title={t('leaveTitle')}
      description={t('leaveText')}
      confirmLabel={t('leaveConfirm')}
      cancelLabel={tc('cancel')}
      closeLabel={tc('close')}
    />
  )

  return { dirty, clear, leaveDialog }
}
