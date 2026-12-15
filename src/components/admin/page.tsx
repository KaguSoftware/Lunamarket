import Link from 'next/link'
import type { ReactNode } from 'react'
import { AlertIcon, ChevronRightIcon } from '@/components/icons'
import { cn } from '@/components/ui'

/** Page frame: a big title (and optional breadcrumb and actions), then the content. */
export function AdminPage({
  title,
  crumb,
  actions,
  children,
  className,
}: {
  title: ReactNode
  /** Parent page, shown above the title as "Parent ›". */
  crumb?: { href: string; label: string }
  actions?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <main className={cn('mx-auto grid w-full max-w-6xl grid-cols-1 content-start gap-8 px-5 py-8 sm:px-8 lg:py-10', className)}>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-1">
          {crumb ? (
            <Link href={crumb.href} className="flex w-fit items-center gap-1 text-lg font-bold text-brand no-underline hover:underline">
              {crumb.label}
              <ChevronRightIcon size={20} />
            </Link>
          ) : null}
          <h1 className="text-4xl">{title}</h1>
        </div>
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </header>
      {children}
    </main>
  )
}

/** Friendly full-width message for 404s and errors: what happened, then one or two big ways out. */
export function ProblemView({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <main className="mx-auto grid min-h-[70dvh] w-full max-w-xl content-center justify-items-center gap-5 px-6 py-16 text-center">
      <span className="grid size-20 place-items-center rounded-full bg-brand-soft text-brand">
        <AlertIcon size={40} strokeWidth={1.75} />
      </span>
      <h1 className="text-4xl">{title}</h1>
      <p className="text-lg text-muted">{text}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div>
    </main>
  )
}
