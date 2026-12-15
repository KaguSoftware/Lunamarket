'use client'

import { useTranslations } from 'next-intl'
import { useRef, type Dispatch, type SetStateAction } from 'react'
import { ImageUploader, Spinner, toast, type UploadItem } from '@/components/ui'
import { uploadImage } from './upload'

/** Kit ImageUploader that uploads each photo as soon as it is added. Items still carrying a `file` are uploading. */
export function Photos({
  value,
  onChange,
  folder,
  max,
  label,
  hint,
  error,
}: {
  value: UploadItem[]
  onChange: Dispatch<SetStateAction<UploadItem[]>>
  folder: 'products' | 'categories' | 'brands'
  max?: number
  label?: string
  hint?: string
  error?: string
}) {
  const t = useTranslations('admin.photos')
  const tc = useTranslations('admin.common')
  const started = useRef(new Set<string>())

  const handle = (next: UploadItem[]) => {
    onChange(next)
    for (const item of next) {
      if (!item.file || started.current.has(item.id)) continue
      started.current.add(item.id)
      uploadImage(item.file, folder).then(
        (url) => {
          URL.revokeObjectURL(item.url)
          onChange((list) => list.map((i) => (i.id === item.id ? { id: i.id, url } : i)))
        },
        () => {
          onChange((list) => list.filter((i) => i.id !== item.id))
          toast({ tone: 'error', message: tc('uploadFailed') })
        },
      )
    }
  }

  return (
    <div className="grid gap-2">
      <ImageUploader
        value={value}
        onChange={handle}
        max={max}
        accept="image/jpeg,image/png,image/webp,image/avif,image/heic"
        label={label}
        hint={hint}
        error={error}
        labels={{
          add: t('add'),
          addHint: t('addHint'),
          cover: t('cover'),
          remove: t('remove'),
          moveEarlier: t('moveEarlier'),
          moveLater: t('moveLater'),
          item: (i, n) => t('item', { i, n }),
          moved: (i, n) => t('moved', { i, n }),
        }}
      />
      {value.some((i) => i.file) ? (
        <p role="status" className="flex items-center gap-2 font-bold text-brand">
          <Spinner />
          {tc('uploading')}
        </p>
      ) : null}
    </div>
  )
}
