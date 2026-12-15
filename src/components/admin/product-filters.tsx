'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { SearchIcon } from '@/components/icons'
import { Button, Input, Select, type SelectOption } from '@/components/ui'

/** Search box + category picker. Both just change the address, so the list page stays a Server Component. */
export function ProductFilters({ q, category, categories }: { q: string; category: string; categories: SelectOption[] }) {
  const t = useTranslations('admin.products')
  const router = useRouter()
  const [text, setText] = useState(q)
  const go = (ara: string, kategori: string) =>
    router.push(`/urunler?${new URLSearchParams({ ...(ara.trim() && { ara: ara.trim() }), ...(kategori && { kategori }) })}`)

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        go(text, category)
      }}
      className="grid items-end gap-3 md:grid-cols-[minmax(0,1fr)_16rem_auto]"
    >
      <Input
        label={t('search')}
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={t('searchPlaceholder')}
        prefix={<SearchIcon />}
      />
      <Select
        label={t('category')}
        options={[{ value: '', label: t('allCategories') }, ...categories]}
        value={category}
        onValueChange={(v) => go(text, v)}
      />
      <Button type="submit" variant="secondary">
        {t('searchButton')}
      </Button>
    </form>
  )
}
