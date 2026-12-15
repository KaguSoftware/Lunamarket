import type { ReactNode } from 'react'

/** Centred card used by every sign-in style page. */
export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle?: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-lg gap-6 px-4 py-10 sm:py-16">
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl">{title}</h1>
        {subtitle ? <p className="text-lg text-muted">{subtitle}</p> : null}
      </div>
      <div className="rounded-xl bg-surface p-6 shadow-card sm:p-8">{children}</div>
      {footer ? <p className="text-center text-lg text-muted">{footer}</p> : null}
    </div>
  )
}
