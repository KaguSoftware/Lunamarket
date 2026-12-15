import { getTranslations } from 'next-intl/server'
import { ChevronRightIcon } from '@/components/icons'
import { Link } from '@/i18n/navigation'

/** Home › … › current page. The last item is plain text with aria-current. */
export async function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const t = await getTranslations('shop.product')
  const all = [{ label: t('home'), href: '/' }, ...items]
  return (
    <nav aria-label={t('breadcrumb')} className="mb-4 text-sm">
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-0.5 text-muted">
        {all.map((item, i) => (
          <li key={i} className="flex min-w-0 items-center gap-1">
            {i > 0 ? <ChevronRightIcon size={16} className="shrink-0 opacity-60" /> : null}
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
