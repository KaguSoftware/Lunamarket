'use client'

import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useRef, useState, useTransition } from 'react'
import { deleteBrand, deleteCategory, reorderCategories, saveBrand, saveCategory } from '@/app/admin/(panel)/kategoriler/actions'
import { ChevronDownIcon, ChevronUpIcon, DragHandleIcon, EditIcon, GridIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, BoxIcon } from '@/components/icons'
import { Button, buttonClass, cn, ConfirmDialog, Dialog, EmptyState, IconButton, Input, Tabs, toast, type UploadItem } from '@/components/ui'
import type { Localized } from '@/lib/types'
import { Photos } from './photos'

export type CategoryRow = { id: string; name: Localized; image_url: string | null; count: number }
export type BrandRow = { id: string; name: string; logo_url: string | null; count: number }
type Editing = { kind: 'category'; item: CategoryRow | null } | { kind: 'brand'; item: BrandRow | null }

export function CatalogManager({ categories, brands }: { categories: CategoryRow[]; brands: BrandRow[] }) {
  const t = useTranslations('admin.categories')
  const tc = useTranslations('admin.common')
  const locale = useLocale()
  const router = useRouter()
  const [order, setOrder] = useState(categories)
  const [synced, setSynced] = useState(categories)
  // New data from the server (after a save) replaces the local order.
  if (synced !== categories) {
    setSynced(categories)
    setOrder(categories)
  }
  const [editing, setEditing] = useState<Editing | null>(null)
  const dragging = useRef<number | null>(null)
  const label = (n: Localized) => (locale === 'en' && n.en) || n.tr

  const persist = (next: CategoryRow[]) =>
    reorderCategories(next.map((c) => c.id)).then(
      (r) => r.ok || toast({ tone: 'error', message: tc('error') }),
      () => toast({ tone: 'error', message: tc('error') }),
    )
  const move = (from: number, to: number, save = true) => {
    if (to < 0 || to >= order.length || from === to) return
    const next = [...order]
    next.splice(to, 0, next.splice(from, 1)[0])
    setOrder(next)
    if (save) persist(next)
  }

  const newButton = (kind: Editing['kind']) => (
    <Button size="lg" onClick={() => setEditing({ kind, item: null })}>
      <PlusIcon strokeWidth={2.5} />
      {kind === 'category' ? t('new') : t('newBrand')}
    </Button>
  )

  return (
    <>
      <Tabs
        label={t('tabsLabel')}
        className="[&_[role=tab]]:text-lg"
        items={[
          {
            id: 'categories',
            label: t('tabCategories'),
            content: (
              <div className="grid gap-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-muted">{tc('dragHint')}</p>
                  {newButton('category')}
                </div>
                {order.length === 0 ? (
                  <EmptyState icon={<GridIcon />} title={t('emptyTitle')} description={t('emptyText')} />
                ) : (
                  <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {order.map((c, i) => (
                      <li
                        key={c.id}
                        draggable
                        onDragStart={(e) => {
                          dragging.current = i
                          e.dataTransfer.effectAllowed = 'move'
                        }}
                        onDragOver={(e) => {
                          if (dragging.current === null) return
                          e.preventDefault()
                          if (dragging.current !== i) {
                            move(dragging.current, i, false)
                            dragging.current = i
                          }
                        }}
                        onDragEnd={() => {
                          dragging.current = null
                          persist(order)
                        }}
                        className="grid overflow-hidden rounded-xl border-[1.5px] border-line bg-surface shadow-sm"
                      >
                        <div className="relative grid aspect-[16/9] cursor-grab place-items-center bg-sunken text-muted active:cursor-grabbing">
                          {c.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element -- local, uploaded and data-URL images alike
                            <img src={c.image_url} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
                          ) : (
                            <ImageIcon size={40} strokeWidth={1.5} />
                          )}
                          <span className="absolute start-3 top-3 grid size-9 place-items-center rounded-full bg-surface/90 font-bold shadow-sm tabular">{i + 1}</span>
                          <span aria-hidden className="absolute end-3 top-3 grid size-9 place-items-center rounded-full bg-surface/90 shadow-sm">
                            <DragHandleIcon size={20} />
                          </span>
                        </div>
                        <div className="grid gap-3 p-4">
                          <div className="grid gap-0.5">
                            <span className="text-xl font-bold">{label(c.name)}</span>
                            <span className="text-muted">{t('productCount', { count: c.count })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <IconButton variant="secondary" aria-label={`${tc('moveUp')}: ${label(c.name)}`} disabled={i === 0} onClick={() => move(i, i - 1)}>
                              <ChevronUpIcon />
                            </IconButton>
                            <IconButton variant="secondary" aria-label={`${tc('moveDown')}: ${label(c.name)}`} disabled={i === order.length - 1} onClick={() => move(i, i + 1)}>
                              <ChevronDownIcon />
                            </IconButton>
                            <Button variant="secondary" className="ms-auto" onClick={() => setEditing({ kind: 'category', item: c })}>
                              <EditIcon />
                              {tc('edit')}
                            </Button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ),
          },
          {
            id: 'brands',
            label: t('tabBrands'),
            content: (
              <div className="grid gap-5">
                <div className="flex justify-end">{newButton('brand')}</div>
                {brands.length === 0 ? (
                  <EmptyState icon={<BoxIcon />} title={t('emptyBrandsTitle')} description={t('emptyBrandsText')} />
                ) : (
                  <ul className="grid gap-3">
                    {brands.map((b) => (
                      <li key={b.id}>
                        {/* The whole row opens the editor: a big target on phones, where the label shrinks to the pencil. */}
                        <button
                          type="button"
                          onClick={() => setEditing({ kind: 'brand', item: b })}
                          className="flex w-full items-center gap-3 rounded-xl border-[1.5px] border-line bg-surface p-3 pe-4 text-start shadow-sm transition-[border-color,scale] hover:border-brand active:scale-[0.99] sm:gap-4"
                        >
                        <span className="grid h-14 w-20 shrink-0 sm:h-16 sm:w-24 place-items-center overflow-hidden rounded-md border border-line bg-white p-1.5 text-muted">
                          {b.logo_url ? (
                            // eslint-disable-next-line @next/next/no-img-element -- local, uploaded and data-URL images alike
                            <img src={b.logo_url} alt="" className="max-h-full max-w-full object-contain" />
                          ) : (
                            <ImageIcon size={28} strokeWidth={1.5} />
                          )}
                        </span>
                        <span className="grid min-w-0 flex-1 gap-0.5">
                          <span className="truncate text-xl font-bold">{b.name}</span>
                          <span className="text-muted">{t('productCount', { count: b.count })}</span>
                        </span>
                        <span className={buttonClass({ variant: 'secondary', className: 'max-sm:w-12 max-sm:px-0' })}>
                          <EditIcon />
                          <span className="max-sm:sr-only">{tc('edit')}</span>
                        </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ),
          },
        ]}
      />
      {editing ? <EditDialog key={editing.item?.id ?? editing.kind} editing={editing} onClose={() => setEditing(null)} onDone={() => router.refresh()} /> : null}
    </>
  )
}

/** One dialog for adding/editing a category or a brand: name(s), one photo, and delete (blocked while in use). */
function EditDialog({ editing, onClose, onDone }: { editing: Editing; onClose: () => void; onDone: () => void }) {
  const t = useTranslations('admin.categories')
  const tc = useTranslations('admin.common')
  const isCategory = editing.kind === 'category'
  const item = editing.item
  const [nameTr, setNameTr] = useState(item ? (isCategory ? (item as CategoryRow).name.tr : (item as BrandRow).name) : '')
  const [nameEn, setNameEn] = useState(isCategory && item ? ((item as CategoryRow).name.en ?? '') : '')
  const initialImage = item ? (isCategory ? (item as CategoryRow).image_url : (item as BrandRow).logo_url) : null
  const [photos, setPhotos] = useState<UploadItem[]>(initialImage ? [{ id: 'img', url: initialImage }] : [])
  const [tried, setTried] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [pending, start] = useTransition()
  const name = nameTr.trim()
  const image = photos.find((p) => !p.file)?.url ?? null

  // `stored` (undo only) brings back the French and Persian names the dialog doesn't show.
  const save = (input: { nameTr: string; nameEn: string; image: string | null; stored?: Localized }, id?: string) =>
    isCategory
      ? saveCategory({ name: { ...input.stored, tr: input.nameTr, en: input.nameEn }, image_url: input.image }, id)
      : saveBrand({ name: input.nameTr, logo_url: input.image }, id)

  const submit = () => {
    setTried(true)
    if (!name || photos.some((p) => p.file)) return
    start(async () => {
      const res = await save({ nameTr, nameEn, image }, item?.id).catch(() => null)
      if (!res?.ok) return void toast({ tone: 'error', message: tc('error') })
      toast({ tone: 'success', message: tc('saved') })
      onClose()
      onDone()
    })
  }

  const remove = () => {
    if (!item) return
    const snapshot = { nameTr: isCategory ? (item as CategoryRow).name.tr : (item as BrandRow).name, nameEn: isCategory ? ((item as CategoryRow).name.en ?? '') : '', image: initialImage, stored: isCategory ? (item as CategoryRow).name : undefined }
    start(async () => {
      const res = await (isCategory ? deleteCategory(item.id) : deleteBrand(item.id)).catch(() => null)
      setConfirmDelete(false)
      if (!res?.ok) return void toast({ tone: 'error', message: tc('error') })
      onClose()
      onDone()
      toast({
        message: tc('deleted', { name: snapshot.nameTr }),
        action: {
          label: tc('undo'),
          onClick: async () => {
            const back = await save(snapshot).catch(() => null)
            toast(back?.ok ? { tone: 'success', message: tc('restored') } : { tone: 'error', message: tc('error') })
            onDone()
          },
        },
      })
    })
  }

  const title = isCategory ? (item ? t('editTitle') : t('newTitle')) : item ? t('editBrandTitle') : t('newBrandTitle')
  const itemName = item ? (isCategory ? (item as CategoryRow).name.tr : (item as BrandRow).name) : ''
  return (
    <>
      <Dialog
        open
        onClose={onClose}
        title={item ? `${title}: ${itemName}` : title}
        closeLabel={tc('close')}
        className="w-[min(100%-2rem,40rem)] max-sm:mb-0 max-sm:max-h-[calc(100dvh-1rem)] max-sm:w-full max-sm:rounded-b-none max-sm:pb-[env(safe-area-inset-bottom,0px)] max-sm:[&_footer>*]:flex-1"
        footer={
          <>
            <Button variant="secondary" size="lg" onClick={onClose}>
              {tc('cancel')}
            </Button>
            <Button variant="confirm" size="lg" loading={pending} onClick={submit}>
              {tc('save')}
            </Button>
          </>
        }
      >
        <div className="grid gap-5">
          <Input
            label={isCategory ? t('name') : t('brandName')}
            required
            value={nameTr}
            onChange={(e) => setNameTr(e.target.value)}
            maxLength={100}
            error={tried && !name ? t('errName') : undefined}
            data-autofocus
          />
          {isCategory ? <Input label={t('nameEn')} value={nameEn} onChange={(e) => setNameEn(e.target.value)} maxLength={100} lang="en" /> : null}
          <Photos value={photos} onChange={setPhotos} folder={isCategory ? 'categories' : 'brands'} max={1} label={isCategory ? t('image') : t('logo')} />
          {item ? (
            item.count > 0 ? (
              <p className="flex items-start gap-3 rounded-lg bg-sunken p-4">
                <InfoIcon className="mt-0.5 shrink-0 text-brand" />
                {isCategory ? t('blocked', { name: itemName, count: item.count }) : t('blockedBrand', { name: itemName, count: item.count })}
              </p>
            ) : (
              <Button variant="ghost" className={cn('w-fit text-danger! hover:bg-danger-soft!')} onClick={() => setConfirmDelete(true)}>
                <TrashIcon />
                {isCategory ? t('delete') : t('deleteBrand')}
              </Button>
            )
          ) : null}
        </div>
      </Dialog>
      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title={t('deleteTitle', { name: itemName })}
        description={t('deleteText')}
        closeLabel={tc('close')}
        cancelLabel={tc('cancel')}
        confirmLabel={tc('delete')}
        loading={pending}
        onConfirm={remove}
      />
    </>
  )
}
