import { AlertIcon } from '@/components/icons'

/** Highlights [BRACKETED] template placeholders so they can't be missed before launch. */
export function WithPlaceholders({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="rounded-xs bg-warning-soft px-1 font-bold text-warning">{part}</mark>
    ) : (
      part
    ),
  )
}

/** The "a lawyer must review this" banner at the top of every legal page. */
export function ReviewNote({ title, text }: { title: string; text: string }) {
  return (
    <div role="note" className="flex gap-3 rounded-lg bg-warning-soft p-4 text-warning">
      <AlertIcon size={24} className="mt-0.5 shrink-0" />
      <div className="grid gap-0.5">
        <p className="font-bold">{title}</p>
        <p className="text-sm">{text}</p>
      </div>
    </div>
  )
}
