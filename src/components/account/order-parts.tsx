import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { CheckIcon } from '@/components/icons'
import { Badge, cn, type BadgeTone } from '@/components/ui'
import type { OrderItem, OrderStatus } from '@/lib/types'

const tones: Record<OrderStatus, BadgeTone> = {
  pending_payment: 'warning', paid: 'brand', preparing: 'brand', shipped: 'brand', delivered: 'success', cancelled: 'neutral', failed: 'danger',
}

export async function StatusBadge({ status, locale }: { status: OrderStatus; locale: string }) {
  const t = await getTranslations({ locale, namespace: 'account.status' })
  return <Badge tone={tones[status]} className="px-3 py-1 text-sm">{t(status)}</Badge>
}

export function Thumb({ item, size = 56 }: { item: Pick<OrderItem, 'image_url' | 'name'>; size?: number }) {
  return (
    <span className="relative shrink-0 overflow-hidden rounded-sm bg-sunken" style={{ width: size, height: size }}>
      {item.image_url ? <Image src={item.image_url} alt="" fill sizes={`${size}px`} unoptimized className="object-cover" /> : null}
    </span>
  )
}

const steps = ['paid', 'preparing', 'shipped', 'delivered'] as const

/** paid → preparing → shipped → delivered. Other statuses get a one-line note instead (handled by the caller). */
export async function Timeline({ status, locale }: { status: OrderStatus; locale: string }) {
  const t = await getTranslations({ locale, namespace: 'account.status' })
  const current = steps.indexOf(status as (typeof steps)[number])
  return (
    <ol className="grid gap-0">
      {steps.map((s, i) => {
        const done = i <= current
        return (
          <li key={s} aria-current={i === current ? 'step' : undefined} className="relative flex items-center gap-4 pb-6 last:pb-0">
            {i < steps.length - 1 ? (
              <span aria-hidden className={cn('absolute start-[1.125rem] top-9 h-[calc(100%-2.25rem)] w-0.5', i < current ? 'bg-brand' : 'bg-line')} />
            ) : null}
            <span className={cn('grid size-9 shrink-0 place-items-center rounded-full border-2', done ? 'border-brand bg-brand text-white' : 'border-line-strong bg-surface text-transparent')}>
              <CheckIcon size={18} strokeWidth={3} />
            </span>
            <span className={cn('text-lg', i === current ? 'font-bold text-ink' : done ? 'text-ink' : 'text-muted')}>{t(s)}</span>
          </li>
        )
      })}
    </ol>
  )
}
