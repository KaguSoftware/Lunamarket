import Image from 'next/image'
import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import { ProductFilters } from '@/components/admin/product-filters'
import { AdminPage } from '@/components/admin/page'
import { BoxIcon, ChevronLeftIcon, ChevronRightIcon, ImageIcon, PlusIcon } from '@/components/icons'
import { Badge, buttonClass, cn, EmptyState } from '@/components/ui'
import { getCategories } from '@/lib/data/catalog'
import { getAllProductsAdmin } from '@/lib/data/products'
import { formatTRY } from '@/lib/money'
import { requireAdmin } from '../../_lib/guard'

const PER_PAGE = 50
const LOW = 5 // same "low stock" line as getDashboardStats

export default async function ProductsPage({ searchParams }: PageProps<'/admin/urunler'>) {
  await requireAdmin()
  const sp = await searchParams
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''
  const q = one(sp.ara)
  const category = one(sp.kategori)
  const lowOnly = one(sp.stok) === 'az'
  const [t, locale, categories, all] = await Promise.all([
    getTranslations('admin.products'),
    getLocale(),
    getCategories(),
    getAllProductsAdmin({ q, categorySlug: category || undefined }),
  ])
  const list = lowOnly ? all.filter((p) => p.active && p.stock <= LOW) : all
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE))
  const page = Math.min(Math.max(1, Number.parseInt(one(sp.sayfa), 10) || 1), pages)
  const shown = list.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const pageHref = (n: number) => `/urunler?${new URLSearchParams({ ...(q && { ara: q }), ...(category && { kategori: category }), ...(lowOnly && { stok: 'az' }), sayfa: String(n) })}`
  const label = (name: { tr: string; en?: string }) => (locale === 'en' && name.en) || name.tr

  return (
    <AdminPage
      title={t('title')}
      actions={
        <Link href="/urunler/yeni" className={buttonClass({ size: 'lg' })}>
          <PlusIcon size={26} strokeWidth={2.5} />
          {t('new')}
        </Link>
      }
    >
      <div className="grid gap-4">
        <ProductFilters
          q={q}
          category={category}
          categories={categories.map((c) => ({ value: c.slug, label: label(c.name) }))}
        />
        {lowOnly ? (
          <p className="flex flex-wrap items-center gap-3 rounded-lg bg-danger-soft px-4 py-3 font-bold text-danger">
            {t('lowStockOnly')}
            <Link href="/urunler" className="text-brand underline">
              {t('showAll')}
            </Link>
          </p>
        ) : null}
        <p className="text-muted">{t('count', { count: list.length })}</p>
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon={<BoxIcon />}
          title={t('emptyTitle')}
          description={t('emptyText')}
          action={
            <Link href="/urunler/yeni" className={buttonClass({ size: 'lg' })}>
              <PlusIcon />
              {t('new')}
            </Link>
          }
        />
      ) : (
        <ul className="grid gap-3">
          {shown.map((p) => {
            const cover = p.images[0]?.url
            const low = p.stock <= LOW
            return (
              <li key={p.id}>
                <Link
                  href={`/urunler/${p.id}`}
                  className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-2 rounded-xl border-[1.5px] border-line bg-surface p-3 pe-5 no-underline shadow-sm transition-[border-color,scale] hover:border-brand active:scale-[0.99] sm:grid-cols-[5rem_minmax(0,1fr)_auto_auto_auto] sm:gap-x-6"
                >
                  <span className="row-span-2 grid aspect-square place-items-center overflow-hidden rounded-md bg-sunken text-muted sm:row-span-1">
                    {cover ? (
                      <Image src={cover} alt="" width={80} height={80} className="size-full object-cover" unoptimized={!cover.startsWith('http')} />
                    ) : (
                      <ImageIcon size={28} title={t('noPhoto')} />
                    )}
                  </span>
                  <span className="grid min-w-0 gap-0.5">
                    <span className="text-lg leading-snug font-bold [overflow-wrap:anywhere]">{p.name.tr}</span>
                    {p.category ? <span className="truncate text-sm text-muted">{label(p.category.name)}</span> : null}
                  </span>
                  <span className="col-start-2 flex flex-wrap items-center gap-x-5 gap-y-1 sm:contents">
                    <span className="price text-xl font-extrabold sm:text-end">{formatTRY(p.price_kurus, locale)}</span>
                    <span className={cn('tabular font-bold sm:w-24 sm:text-end', low ? 'text-danger' : 'text-ink')}>
                      {p.stock === 0 ? t('outOfStock') : t('stockCount', { count: p.stock })}
                    </span>
                    <span className="sm:w-24 sm:justify-self-end">
                      <Badge tone={p.active ? 'success' : 'neutral'} className="text-sm">
                        {p.active ? t('visible') : t('hidden')}
                      </Badge>
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}

      {pages > 1 ? (
        <nav className="flex items-center justify-center gap-4" aria-label={t('page', { page, total: pages })}>
          {page > 1 ? (
            <Link href={pageHref(page - 1)} className={buttonClass({ variant: 'secondary', size: 'lg' })}>
              <ChevronLeftIcon />
              {t('prev')}
            </Link>
          ) : null}
          <span className="tabular font-bold">{t('page', { page, total: pages })}</span>
          {page < pages ? (
            <Link href={pageHref(page + 1)} className={buttonClass({ variant: 'secondary', size: 'lg' })}>
              {t('next')}
              <ChevronRightIcon />
            </Link>
          ) : null}
        </nav>
      ) : null}
    </AdminPage>
  )
}
