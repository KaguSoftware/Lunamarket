import type { ReactNode } from 'react'

/** Home/page band: heading, optional lead and action, then content. */
export function Section({ id, title, lead, action, children }: { id?: string; title: string; lead?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="mx-auto mt-20 max-w-7xl scroll-mt-32 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="grid gap-1.5">
          <h2 id={id ? `${id}-title` : undefined} className="text-3xl">{title}</h2>
          {lead ? <p className="text-muted">{lead}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}
