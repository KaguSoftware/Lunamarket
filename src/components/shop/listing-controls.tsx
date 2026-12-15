'use client'

import { useState, useTransition } from 'react'
import { useTranslations } from 'next-intl'
import { FilterIcon } from '@/components/icons'
import { Button, Checkbox, Drawer, RadioGroup, Select, Spinner, Switch } from '@/components/ui'
import { usePathname, useRouter } from '@/i18n/navigation'

/**
 * Sort and in-stock controls; they write ?sirala= and ?stok=1 so the server renders the result.
 * Phones get one "Filtrele" button that opens a sheet; the result count in its footer updates live.
 */
export function ListingControls({ sort, inStock, count }: { sort: string; inStock: boolean; count: number }) {
  const t = useTranslations('shop.listing')
  const tc = useTranslations('common')
  const router = useRouter()
  const pathname = usePathname()
  const [pending, start] = useTransition()
  const [open, setOpen] = useState(false)

  const set = (key: string, value: string | null) => {
    const params = new URLSearchParams(window.location.search)
    if (value) params.set(key, value)
    else params.delete(key)
    const q = params.toString()
    start(() => router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false }))
  }

  const sorts = [
    { value: 'new', label: t('sortNew') },
    { value: 'price_asc', label: t('sortPriceAsc') },
    { value: 'price_desc', label: t('sortPriceDesc') },
  ]
  const onSort = (v: string) => set('sirala', v === 'new' ? null : v)
  const onStock = (checked: boolean) => set('stok', checked ? '1' : null)
  const active = (sort !== 'new' ? 1 : 0) + (inStock ? 1 : 0)

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 max-md:hidden">
        <Checkbox label={t('inStock')} checked={inStock} onChange={(e) => onStock(e.target.checked)} />
        <Select label={<span className="sr-only">{t('sort')}</span>} className="w-64 max-w-full" value={sort} onValueChange={onSort} options={sorts} />
        <span aria-hidden className="grid size-6 place-items-center">{pending ? <Spinner /> : null}</span>
      </div>

      <Button variant="secondary" size="sm" onClick={() => setOpen(true)} className="md:hidden" aria-haspopup="dialog">
        <FilterIcon size={20} />
        {t('filterButton')}
        {active ? (
          <span className="tabular grid size-5.5 place-items-center rounded-full bg-brand text-xs leading-none text-white">{active}</span>
        ) : null}
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title={t('filters')}
        closeLabel={tc('actions.close')}
        className="md:hidden"
        footer={
          <Button size="lg" className="w-full" loading={pending} onClick={() => setOpen(false)}>
            {t('showResults', { count })}
          </Button>
        }
      >
        <div className="grid gap-6">
          <RadioGroup legend={t('sort')} name="sirala" options={sorts} value={sort} onValueChange={onSort} />
          <Switch label={t('inStock')} checked={inStock} onChange={(e) => onStock(e.target.checked)} />
        </div>
      </Drawer>
    </>
  )
}
