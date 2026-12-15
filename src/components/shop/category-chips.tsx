import { cn } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import type { Category } from '@/lib/types'
import { loc } from './lib'

/** Category links as large pills, for empty states and the 404 page. */
export function CategoryChips({ categories, locale, className }: { categories: Category[]; locale: string; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {categories.map((c) => (
        <li key={c.id}>
          <Link
            href={`/kategori/${c.slug}`}
            className="inline-flex h-11 items-center rounded-full border-[1.5px] border-line-strong bg-surface px-4 font-bold no-underline transition-colors hover:border-ink"
          >
            {loc(c.name, locale)}
          </Link>
        </li>
      ))}
    </ul>
  )
}
