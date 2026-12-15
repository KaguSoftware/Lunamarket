import { getTranslations } from 'next-intl/server'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons'
import { cn } from '@/components/ui'
import { Link } from '@/i18n/navigation'

/**
 * Home › … › current page. The last item is plain text with aria-current.
 * Phones show only the parent as a back link (‹ Temizlik): the current page is the h1 right below.
 */
export async function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const t = await getTranslations('shop.product')
  const all = [{ label: t('home'), href: '/' }, ...items]
  return (
    <nav aria-label={t('breadcrumb')} className="mb-2 text-sm sm:mb-4">
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-0.5 text-muted">
        {all.map((item, i) => (
          <li key={i} className={cn('flex min-w-0 items-center gap-1', i !== all.length - 2 && 'max-sm:hidden')}>
            {i > 0 ? <ChevronRightIcon size={16} className="shrink-0 opacity-60 max-sm:hidden rtl:-scale-x-100" /> : null}
            {i === all.length - 2 ? <ChevronLeftIcon size={18} className="-ms-1 shrink-0 sm:hidden rtl:-scale-x-100" /> : null}
            {item.href && i < all.length - 1 ? (
              <Link href={item.href} className="inline-flex min-h-11 items-center no-underline hover:text-ink hover:underline">{item.label}</Link>
            ) : (
              <span aria-current="page" className="line-clamp-1 font-semibold text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
