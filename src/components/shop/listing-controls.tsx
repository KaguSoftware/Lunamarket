'use client'

import { useTransition } from 'react'
import { useTranslations } from 'next-intl'
import { Checkbox, Select, Spinner } from '@/components/ui'
import { usePathname, useRouter } from '@/i18n/navigation'

/** Sort and in-stock controls; they write ?sirala= and ?stok=1 so the server renders the result. */
export function ListingControls({ sort, inStock }: { sort: string; inStock: boolean }) {
  const t = useTranslations('shop.listing')
  const router = useRouter()
  const pathname = usePathname()
  const [pending, start] = useTransition()

  const set = (key: string, value: string | null) => {
    const params = new URLSearchParams(window.location.search)
    if (value) params.set(key, value)
    else params.delete(key)
    const q = params.toString()
    start(() => router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false }))
  }

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <span aria-hidden className="grid size-6 place-items-center self-center">{pending ? <Spinner /> : null}</span>
      <Checkbox label={t('inStock')} checked={inStock} onChange={(e) => set('stok', e.target.checked ? '1' : null)} />
      <Select
        label={<span className="sr-only">{t('sort')}</span>}
        className="w-64 max-w-full"
        value={sort}
        onValueChange={(v) => set('sirala', v === 'new' ? null : v)}
        options={[
          { value: 'new', label: t('sortNew') },
          { value: 'price_asc', label: t('sortPriceAsc') },
          { value: 'price_desc', label: t('sortPriceDesc') },
        ]}
      />
    </div>
  )
}
