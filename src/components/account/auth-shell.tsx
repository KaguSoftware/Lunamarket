import type { ReactNode } from 'react'

/** Centred card used by every sign-in style page. */
export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle?: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-lg grid-cols-[minmax(0,1fr)] gap-6 px-4 py-6 sm:py-16">
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl">{title}</h1>
        {subtitle ? <p className="text-lg text-muted">{subtitle}</p> : null}
      </div>
      <div className="rounded-xl bg-surface p-5 shadow-card sm:p-8">{children}</div>
      {footer ? <p className="text-center text-base text-muted sm:text-lg">{footer}</p> : null}
    </div>
  )
}
