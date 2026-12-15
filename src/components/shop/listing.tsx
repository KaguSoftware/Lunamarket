import { getLocale, getTranslations } from 'next-intl/server'
import { SearchIcon } from '@/components/icons'
import { EmptyState, Skeleton, buttonClass, cn } from '@/components/ui'
import { Link } from '@/i18n/navigation'
import type { ProductFilter, ProductWithRelations } from '@/lib/types'
import { ListingControls } from './listing-controls'
import { toCard } from './lib'
import { ProductGrid } from './product-grid'

export type Query = Record<string, string | string[] | undefined>
const SORTS = ['new', 'price_asc', 'price_desc'] as const
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

/** Reads the shared listing params (?sirala=&stok=1) into a ProductFilter. */
export function parseQuery(q: Query): Pick<ProductFilter, 'sort' | 'inStock'> {
  const sort = one(q.sirala)
  return { sort: SORTS.find((s) => s === sort) ?? 'new', inStock: one(q.stok) === '1' }
}

/** Builds an href for `path` that keeps the current query but sets (or, with undefined, drops) `key`. */
export function withParam(path: string, q: Query, key: string, value: string | undefined) {
  const params = new URLSearchParams()
  for (const [k, v] of Object.entries(q)) if (k !== key && one(v)) params.set(k, one(v)!)
  if (value) params.set(key, value)
  const s = params.toString()
  return s ? `${path}?${s}` : path
}

export type Chip = { label: string; href: string; active: boolean }

/** Title, filter chips, sort and in-stock controls, then the grid or an empty state. */
export async function Listing({
  title,
  intro,
  path,
  query,
  chips,
  chipsLabel,
  products,
  breadcrumb,
}: {
  title: string
  intro?: React.ReactNode
  path: string
  query: Query
  chips?: Chip[]
  chipsLabel?: string
  products: ProductWithRelations[]
  breadcrumb?: React.ReactNode
}) {
  const t = await getTranslations('shop.listing')
  const locale = await getLocale()
  const { sort, inStock } = parseQuery(query)
  const filtered = Object.keys(query).some((k) => k !== 'sirala' && one(query[k]))
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
      {breadcrumb}
      <div className="grid gap-2">
        <h1 className="text-4xl [overflow-wrap:anywhere] sm:text-5xl">{title}</h1>
        {intro}
      </div>

      {chips?.length ? (
        <nav aria-label={chipsLabel} className="-mx-4 mt-5 sm:mx-0 sm:mt-6">
          {/* Phones: one swipeable line whose end edge fades, so it reads as "more this way". */}
          <ul className="scrollbar-none flex gap-2 overflow-x-auto px-4 py-1 max-sm:[mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] max-sm:rtl:[mask-image:linear-gradient(to_left,#000_calc(100%-2.5rem),transparent)] sm:flex-wrap sm:px-0">
            {chips.map((c) => (
              <li key={c.href} className="shrink-0">
                <Link
                  href={c.href}
                  scroll={false}
                  aria-current={c.active ? 'page' : undefined}
                  className={cn(
                    'inline-flex h-11 items-center rounded-full border-[1.5px] px-4 font-bold no-underline transition-colors',
                    c.active ? 'border-brand bg-brand text-white' : 'border-line-strong bg-surface text-ink hover:border-ink',
                  )}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div className="mt-5 mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line pb-4 sm:mt-6">
        <p className="tabular font-bold text-muted" aria-live="polite">{t('count', { count: products.length })}</p>
        <ListingControls sort={sort ?? 'new'} inStock={!!inStock} count={products.length} />
      </div>

      {products.length ? (
        <ProductGrid products={products.map((p) => toCard(p, locale))} />
      ) : (
        <EmptyState
          icon={<SearchIcon />}
          title={t('emptyTitle')}
          description={t('emptyText')}
          action={filtered ? <Link href={path} className={buttonClass({ variant: 'secondary' })}>{t('clear')}</Link> : null}
        />
      )}
    </div>
  )
}

export function ListingSkeleton() {
  return (
    <div aria-busy className="mx-auto grid max-w-7xl gap-6 px-4 pt-10 sm:px-6 lg:px-8">
      <Skeleton className="h-12 w-72" />
      <Skeleton className="h-11 w-full max-w-lg rounded-full" />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="aspect-3/5 rounded-xl" />)}
      </div>
    </div>
  )
}
