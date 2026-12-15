'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useState, useTransition } from 'react'
import { setOrderStatus } from '@/app/admin/(panel)/siparisler/actions'
import { CheckIcon, ReceiptIcon } from '@/components/icons'
import { Button, ConfirmDialog, toast } from '@/components/ui'
import type { OrderStatus } from '@/lib/types'

const next = { paid: ['preparing', 'toPreparing'], preparing: ['shipped', 'toShipped'], shipped: ['delivered', 'toDelivered'] } as const

/** ONE big button for the next step, plus a quieter cancel (with confirmation). */
export function OrderControls({ id, number, status }: { id: string; number: string; status: OrderStatus }) {
  const t = useTranslations('admin.orders')
  const tc = useTranslations('admin.common')
  const router = useRouter()
  const [pending, start] = useTransition()
  const [confirmCancel, setConfirmCancel] = useState(false)
  const step = status in next ? next[status as keyof typeof next] : null
  const canCancel = status === 'paid' || status === 'preparing'

  const change = (to: 'preparing' | 'shipped' | 'delivered' | 'cancelled') =>
    start(async () => {
      const res = await setOrderStatus(id, to).catch(() => null)
      setConfirmCancel(false)
      if (res?.ok) toast({ tone: 'success', message: t('statusChanged', { status: t(`status.${to}`) }) })
      else toast({ tone: 'error', message: tc('error') })
      router.refresh() // also picks up a change made elsewhere ("stale")
    })

  return (
    <div className="grid gap-3">
      {/* Below lg the next step pins to the bottom, above the tab bar, so it's always one thumb-tap away. */}
      {step ? (
        <div
          data-action-bar
          className="max-lg:fixed max-lg:inset-x-0 max-lg:flex max-lg:justify-center max-lg:bottom-(--tabbar) max-lg:z-30 max-lg:border-t-[1.5px] max-lg:border-line max-lg:bg-surface max-lg:px-5 max-lg:py-3 max-lg:shadow-[0_-8px_24px_-16px_rgb(31_37_50/0.35)] print:hidden"
        >
          <Button variant="confirm" size="lg" className="h-16 w-full text-xl max-lg:max-w-xl" loading={pending} onClick={() => change(step[0])}>
            <CheckIcon size={26} strokeWidth={2.5} />
            {t(step[1])}
          </Button>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => window.print()}>
          <ReceiptIcon />
          {t('print')}
        </Button>
        {canCancel ? (
          <Button variant="ghost" className="text-danger! hover:bg-danger-soft!" onClick={() => setConfirmCancel(true)}>
            {t('cancel')}
          </Button>
        ) : null}
      </div>
      <ConfirmDialog
        open={confirmCancel}
        onClose={() => setConfirmCancel(false)}
        title={t('cancelTitle', { number })}
        description={t('cancelText')}
        closeLabel={tc('close')}
        cancelLabel={t('keep')}
        confirmLabel={t('cancelConfirm')}
        loading={pending}
        onConfirm={() => change('cancelled')}
      />
    </div>
  )
}

/** Plain text you can see and select, with a button that copies it. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const t = useTranslations('admin.orders')
  const [copied, setCopied] = useState(false)
  return (
    <Button
      variant="secondary"
      size="sm"
      className="min-w-32 print:hidden"
      onClick={() =>
        navigator.clipboard.writeText(text).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        })
      }
    >
      <span aria-live="polite">{copied ? t('copied') : label}</span>
    </Button>
  )
}
