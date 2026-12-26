import type { ReactNode } from 'react'
import { cn } from '@/components/ui/cn'

/** Home/page band: heading, optional lead and action, then content. */
export function Section({ id, title, lead, action, compact, children }: { id?: string; title: string; lead?: string; action?: ReactNode; /** Homepage density: tighter spacing, action beside the title. */ compact?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={cn('mx-auto max-w-7xl scroll-mt-36 px-4 sm:px-6 lg:px-8', compact ? 'mt-7 sm:mt-10' : 'mt-14 sm:mt-20')}>
      <div className={cn('flex flex-wrap gap-x-6', compact ? 'mb-3 min-h-11 items-center' : 'mb-5 items-end justify-between gap-y-2 sm:mb-6')}>
        <div className="grid gap-1.5">
          <h2 id={id ? `${id}-title` : undefined} className={compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'}>{title}</h2>
          {lead ? <p className="text-muted">{lead}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}
