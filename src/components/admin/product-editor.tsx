'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, useTransition, type ReactNode } from 'react'
import { deleteProduct, saveProduct, type ProductForm } from '@/app/admin/(panel)/urunler/actions'
import { CheckIcon, ChevronRightIcon, ImageIcon, TrashIcon } from '@/components/icons'
import {
  Badge,
  Button,
  cn,
  ConfirmDialog,
  Input,
  NumberStepper,
  Select,
  Spinner,
  Switch,
  Tabs,
  Textarea,
  toast,
  type SelectOption,
  type UploadItem,
} from '@/components/ui'
import { formatTRY } from '@/lib/money'
import type { Product } from '@/lib/types'
import { Photos } from './photos'
import { productPath, shopUrl } from './shop-url'
import { parseTL, toTL } from './tl'

type Draft = {
  nameTr: string; nameEn: string; descTr: string; descEn: string
  price: string; oldPrice: string; stock: number; categoryId: string; brandId: string; active: boolean
  images: string[]
}

const fromProduct = (p: Product | null): Draft => ({
  nameTr: p?.name.tr ?? '', nameEn: p?.name.en ?? '', descTr: p?.description.tr ?? '', descEn: p?.description.en ?? '',
  price: toTL(p?.price_kurus), oldPrice: toTL(p?.compare_at_kurus), stock: p?.stock ?? 0,
  categoryId: p?.category_id ?? '', brandId: p?.brand_id ?? '', active: p?.active ?? true,
  images: p?.images.map((i) => i.url) ?? [],
})

const toPayload = (d: Draft): ProductForm => ({
  name: { tr: d.nameTr, en: d.nameEn },
  description: { tr: d.descTr, en: d.descEn },
  price_kurus: parseTL(d.price) ?? 0,
  compare_at_kurus: d.oldPrice.trim() ? parseTL(d.oldPrice) : null,
  stock: d.stock,
  active: d.active,
  brand_id: d.brandId || null,
  category_id: d.categoryId || null,
  images: d.images,
})

type Errors = Partial<Record<'name' | 'price' | 'oldPrice', string>>

export function ProductEditor({
  product,
  categories,
  brands,
}: {
  product: Product | null
  categories: SelectOption[]
  brands: SelectOption[]
}) {
  const t = useTranslations('admin.editor')
  const tc = useTranslations('admin.common')
  const tn = useTranslations('admin.nav')
  const router = useRouter()
  const draftKey = `lunamarket-admin:urun:${product?.id ?? 'yeni'}`

  const [saved, setSaved] = useState(() => fromProduct(product))
  const [form, setForm] = useState(saved)
  const [photos, setPhotos] = useState<UploadItem[]>(() => saved.images.map((url, i) => ({ id: `p${i}`, url })))
  const [tried, setTried] = useState(false)
  const [writtenDraft, setWrittenDraft] = useState('')
  const [confirm, setConfirm] = useState<null | 'delete' | 'discard' | { leave: string }>(null)
  const [pending, startTransition] = useTransition()

  const current: Draft = { ...form, images: photos.filter((p) => !p.file).map((p) => p.url) }
  const currentJson = JSON.stringify(current)
  const dirty = currentJson !== JSON.stringify(saved)
  const uploading = photos.some((p) => p.file)
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setForm((f) => ({ ...f, [key]: value }))

  // Bring back an unsaved draft from this browser, once, when the editor opens.
  const restored = useRef(false)
  useEffect(() => {
    if (restored.current) return
    restored.current = true
    const raw = localStorage.getItem(draftKey)
    if (!raw || raw === JSON.stringify(saved)) return
    try {
      const draft = { ...saved, ...(JSON.parse(raw) as Partial<Draft>) }
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from localStorage after hydration
      setForm(draft)
      setPhotos(draft.images.map((url, i) => ({ id: `d${i}`, url })))
      setWrittenDraft(JSON.stringify(draft))
      toast({ message: t('restored') })
    } catch {
      localStorage.removeItem(draftKey)
    }
  }, [draftKey, saved, t])

  // Autosave the draft locally a moment after each change.
  useEffect(() => {
    if (!restored.current) return
    if (!dirty) {
      localStorage.removeItem(draftKey)
      return
    }
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(draftKey, currentJson)
      } catch {} // storage full (big photos in mock mode): the draft just isn't kept
      setWrittenDraft(currentJson)
    }, 700)
    return () => clearTimeout(timer)
  }, [currentJson, dirty, draftKey])

  // Warn before leaving with unsaved changes: our own dialog for links, the browser's prompt for closing the tab.
  useEffect(() => {
    if (!dirty) return
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      e.preventDefault()
      e.stopPropagation()
      setConfirm({ leave: url.pathname + url.search })
    }
    const onUnload = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('click', onClick, true)
    window.addEventListener('beforeunload', onUnload)
    return () => {
      window.removeEventListener('click', onClick, true)
      window.removeEventListener('beforeunload', onUnload)
    }
  }, [dirty])

  const price = parseTL(form.price)
  const oldPrice = form.oldPrice.trim() ? parseTL(form.oldPrice) : null
  const errors: Errors = {}
  if (!form.nameTr.trim()) errors.name = t('errName')
  if (!form.price.trim()) errors.price = t('errPrice')
  else if (!price) errors.price = t('errPriceFormat')
  if (form.oldPrice.trim() && oldPrice === null) errors.oldPrice = t('errOldPriceFormat')
  else if (oldPrice !== null && price && oldPrice <= price) errors.oldPrice = t('errOldPrice')
  const shown: Errors = tried ? errors : {}

  const revert = () => {
    setForm(saved)
    setPhotos(saved.images.map((url, i) => ({ id: `r${i}`, url })))
    localStorage.removeItem(draftKey)
  }

  const save = () => {
    if (uploading) return toast({ tone: 'error', message: t('errUploading') })
    setTried(true)
    const first = (['name', 'price', 'oldPrice'] as const).find((k) => errors[k])
    if (first) {
      document.getElementById(`field-${first}`)?.focus()
      return toast({ tone: 'error', message: t('errFix') })
    }
    const snapshot = current
    startTransition(async () => {
      const res = await saveProduct(toPayload(snapshot), product?.id).catch(() => null)
      if (!res?.ok) return void toast({ tone: 'error', message: tc('error') })
      localStorage.removeItem(draftKey)
      setSaved(snapshot)
      setTried(false)
      const slug = res.data.slug
      toast({
        tone: 'success',
        message: snapshot.active ? t('savedVisible') : t('savedHidden'),
        action: snapshot.active ? { label: t('viewOnSite'), onClick: () => window.open(shopUrl(productPath(slug)), '_blank', 'noopener') } : undefined,
      })
      if (!product) router.replace(`/urunler/${res.data.id}`)
    })
  }

  const remove = () => {
    if (!product) return
    const snapshot = toPayload(saved)
    startTransition(async () => {
      const res = await deleteProduct(product.id).catch(() => null)
      setConfirm(null)
      if (!res?.ok) return void toast({ tone: 'error', message: tc('error') })
      localStorage.removeItem(draftKey)
      router.push('/urunler')
      toast({
        message: tc('deleted', { name: saved.nameTr }),
        action: {
          label: tc('undo'),
          onClick: async () => {
            const back = await saveProduct(snapshot).catch(() => null)
            toast(back?.ok ? { tone: 'success', message: tc('restored') } : { tone: 'error', message: tc('error') })
            router.refresh()
          },
        },
      })
    })
  }

  const title = form.nameTr.trim() || t('newProduct')
  const brandName = brands.find((b) => b.value === form.brandId)?.label

  return (
    <div className="pb-16">
      {/* The bar that always says what is being edited. */}
      <div className="sticky top-0 z-20 border-b-[1.5px] border-brand/15 bg-brand-soft/95 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3 sm:px-8">
          <div className="grid min-w-0 flex-1 gap-0.5">
            <nav aria-label="breadcrumb" className="flex min-w-0 items-center gap-1 text-sm font-bold text-brand">
              <Link href="/urunler" className="no-underline hover:underline">
                {tn('products')}
              </Link>
              <ChevronRightIcon size={16} className="shrink-0" />
              <span className="truncate text-ink" aria-current="page">{title}</span>
            </nav>
            <p className="truncate font-display text-2xl font-bold">
              <span className="font-normal text-muted">{t('editing')} </span>
              {title}
            </p>
          </div>
          <SaveState state={!dirty ? 'idle' : writtenDraft === currentJson ? 'saved' : 'saving'} labels={{ saving: t('saving'), saved: t('draftSaved') }} />
          <div className="flex w-full gap-3 sm:w-auto">
            <Button variant="secondary" size="lg" className="flex-1 sm:flex-none" onClick={() => (dirty ? setConfirm('discard') : router.push('/urunler'))}>
              {t('cancel')}
            </Button>
            <Button size="lg" className="flex-1 sm:flex-none sm:min-w-36" loading={pending} onClick={save}>
              {t('save')}
            </Button>
          </div>
        </div>
      </div>

      <main className="mx-auto grid max-w-6xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="grid content-start gap-5">
          <Step n={1} title={t('step1')} done={photos.length > 0} doneLabel={t('stepDone')}>
            <Photos value={photos} onChange={setPhotos} folder="products" hint={t('step1Hint')} />
          </Step>

          <Step n={2} title={t('step2')} done={!!form.nameTr.trim()} doneLabel={t('stepDone')}>
            <Tabs
              label={tc('languageTabs')}
              items={[
                {
                  id: 'tr',
                  label: tc('turkishTab'),
                  content: (
                    <div className="grid gap-5">
                      <Input id="field-name" label={t('name')} required value={form.nameTr} onChange={(e) => set('nameTr', e.target.value)} placeholder={t('namePlaceholder')} maxLength={200} error={shown.name} />
                      <Textarea label={t('description')} hint={t('descriptionHint')} value={form.descTr} onChange={(e) => set('descTr', e.target.value)} maxLength={5000} />
                    </div>
                  ),
                },
                {
                  id: 'en',
                  label: tc('englishTab'),
                  content: (
                    <div className="grid gap-5">
                      <p className="text-muted">{t('englishHint')}</p>
                      <Input label={t('nameEn')} value={form.nameEn} onChange={(e) => set('nameEn', e.target.value)} maxLength={200} lang="en" />
                      <Textarea label={t('descriptionEn')} value={form.descEn} onChange={(e) => set('descEn', e.target.value)} maxLength={5000} lang="en" />
                    </div>
                  ),
                },
              ]}
            />
          </Step>

          <Step n={3} title={t('step3')} done={!errors.price && !errors.oldPrice} doneLabel={t('stepDone')}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input id="field-price" label={t('price')} hint={t('priceHint')} required inputMode="decimal" suffix="₺" value={form.price} onChange={(e) => set('price', e.target.value)} error={shown.price} className="tabular text-xl font-bold" />
              <Input id="field-oldPrice" label={t('oldPrice')} hint={t('oldPriceHint')} inputMode="decimal" suffix="₺" value={form.oldPrice} onChange={(e) => set('oldPrice', e.target.value)} error={shown.oldPrice} className="tabular" />
            </div>
            <NumberStepper label={t('stock')} value={form.stock} onValueChange={(v) => set('stock', v)} min={0} max={1_000_000} unit={t('stockUnit')} labels={{ decrease: t('decrease'), increase: t('increase') }} />
          </Step>

          <Step n={4} title={t('step4')} done={!!form.categoryId} doneLabel={t('stepDone')}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Select label={t('category')} placeholder={t('chooseCategory')} options={[{ value: '', label: t('none') }, ...categories]} value={form.categoryId || null} onValueChange={(v) => set('categoryId', v)} />
              <Select label={t('brand')} placeholder={t('chooseBrand')} options={[{ value: '', label: t('none') }, ...brands]} value={form.brandId || null} onValueChange={(v) => set('brandId', v)} />
            </div>
          </Step>

          <Step n={5} title={t('step5')}>
            <Switch label={t('visible')} hint={t('visibleHint')} checked={form.active} onChange={(e) => set('active', e.target.checked)} className="text-lg" />
            <Button size="lg" className="w-full sm:w-fit sm:min-w-48" loading={pending} onClick={save}>
              {t('save')}
            </Button>
          </Step>

          {product ? (
            <Button variant="ghost" className="w-fit text-danger! hover:bg-danger-soft!" onClick={() => setConfirm('delete')}>
              <TrashIcon />
              {t('delete')}
            </Button>
          ) : null}
        </div>

        <aside className="grid content-start gap-3 lg:sticky lg:top-32 lg:self-start">
          <span className="font-bold text-muted">{t('preview')}</span>
          <PreviewCard
            name={form.nameTr.trim() || t('previewName')}
            placeholder={!form.nameTr.trim()}
            brand={form.brandId ? brandName : undefined}
            image={photos[0]?.url}
            photoCount={photos.length}
            price={price}
            oldPrice={oldPrice && price && oldPrice > price ? oldPrice : null}
            soldOut={form.stock === 0 ? t('previewSoldOut') : undefined}
            hidden={form.active ? undefined : t('previewHidden')}
          />
        </aside>
      </main>

      <ConfirmDialog
        open={confirm === 'delete'}
        onClose={() => setConfirm(null)}
        title={t('deleteTitle', { name: saved.nameTr })}
        description={t('deleteText')}
        closeLabel={tc('close')}
        cancelLabel={tc('cancel')}
        confirmLabel={tc('delete')}
        loading={pending}
        onConfirm={remove}
      />
      <ConfirmDialog
        open={confirm === 'discard'}
        onClose={() => setConfirm(null)}
        title={t('discardTitle')}
        description={t('discardText')}
        closeLabel={tc('close')}
        cancelLabel={t('leaveStay')}
        confirmLabel={t('discardConfirm')}
        onConfirm={() => {
          revert()
          setConfirm(null)
          router.push('/urunler')
        }}
      />
      <ConfirmDialog
        open={typeof confirm === 'object' && confirm !== null}
        onClose={() => setConfirm(null)}
        tone="primary"
        title={t('leaveTitle')}
        description={t('leaveText')}
        closeLabel={tc('close')}
        cancelLabel={t('leaveStay')}
        confirmLabel={t('leaveGo')}
        onConfirm={() => {
          const to = typeof confirm === 'object' && confirm ? confirm.leave : '/urunler'
          setConfirm(null)
          router.push(to)
        }}
      />
    </div>
  )
}

function SaveState({ state, labels }: { state: 'idle' | 'saving' | 'saved'; labels: { saving: string; saved: string } }) {
  // The slot keeps its width so the buttons never shift when the text changes.
  return (
    <p role="status" className="flex min-h-12 min-w-52 items-center gap-2 font-bold">
      {state === 'saving' ? (
        <span className="flex items-center gap-2 text-muted">
          <Spinner />
          {labels.saving}
        </span>
      ) : state === 'saved' ? (
        <span className="flex items-center gap-2 text-success">
          <CheckIcon strokeWidth={2.5} />
          {labels.saved}
        </span>
      ) : null}
    </p>
  )
}

function Step({ n, title, done, doneLabel, children }: { n: number; title: string; done?: boolean; doneLabel?: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={`step-${n}`}
      className="grid gap-5 rounded-xl border-[1.5px] border-line bg-surface p-5 shadow-sm transition-[border-color,box-shadow] focus-within:border-brand focus-within:shadow-[0_0_0_4px_var(--color-brand-soft)] sm:p-6"
    >
      <h2 id={`step-${n}`} className="flex items-center gap-3 text-2xl">
        <span
          className={cn(
            'grid size-10 shrink-0 place-items-center rounded-full font-sans text-lg font-bold',
            done ? 'bg-success text-white' : 'bg-brand-soft text-brand',
          )}
        >
          {done ? <CheckIcon size={22} strokeWidth={3} title={doneLabel} /> : n}
        </span>
        <span>
          {done ? <span className="sr-only">{n}. </span> : null}
          {title}
        </span>
      </h2>
      {children}
    </section>
  )
}

/** Mirrors the shop's product card hierarchy: photo, brand, name, then the price as the largest element. */
function PreviewCard({
  name,
  placeholder,
  brand,
  image,
  photoCount,
  price,
  oldPrice,
  soldOut,
  hidden,
}: {
  name: string
  placeholder: boolean
  brand?: string
  image?: string
  photoCount: number
  price: number | null
  oldPrice: number | null
  soldOut?: string
  hidden?: string
}) {
  const discount = oldPrice && price ? Math.round((1 - price / oldPrice) * 100) : 0
  return (
    <div aria-hidden className={cn('overflow-hidden rounded-xl bg-surface shadow-card', hidden && 'opacity-70')}>
      <div className="relative grid aspect-square place-items-center bg-sunken text-muted">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- preview of local and just-uploaded photos
          <img src={image} alt="" className="size-full object-cover" />
        ) : (
          <ImageIcon size={48} strokeWidth={1.5} />
        )}
        <div className="absolute start-3 top-3 flex flex-col items-start gap-1.5">
          {discount > 0 ? <Badge tone="action" className="text-sm">−%{discount}</Badge> : null}
          {soldOut ? <Badge tone="neutral" className="text-sm">{soldOut}</Badge> : null}
          {hidden ? <Badge tone="warning" className="text-sm">{hidden}</Badge> : null}
        </div>
        {photoCount > 1 ? (
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {Array.from({ length: Math.min(photoCount, 6) }, (_, i) => (
              <span key={i} className={cn('size-2 rounded-full', i === 0 ? 'bg-ink' : 'bg-ink/30')} />
            ))}
          </div>
        ) : null}
      </div>
      <div className="grid gap-1.5 p-4">
        {brand ? <span className="text-sm font-bold text-muted">{brand}</span> : null}
        <span className={cn('line-clamp-2 font-bold', placeholder && 'text-muted')}>{name}</span>
        <div className="flex flex-wrap items-baseline gap-x-2.5">
          <span className="price text-price text-ink">{price ? formatTRY(price, 'tr') : '₺—'}</span>
          {oldPrice ? <s className="price text-price-old text-muted">{formatTRY(oldPrice, 'tr')}</s> : null}
        </div>
      </div>
    </div>
  )
}
