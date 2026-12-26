'use client'

import { useActionState, useState, useTransition } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { EditIcon, MapPinIcon, PlusIcon, TrashIcon } from '@/components/icons'
import { Badge, Button, ConfirmDialog, Dialog, EmptyState, Input } from '@/components/ui'
import { deleteAddress, saveAddress, setDefaultAddress } from './account-actions'
import { FormMessage, HiddenFields, useFocusFirstError } from './form-bits'
import type { AccountAddress, FormState } from './shared'

export function AddressesManager({ addresses }: { addresses: AccountAddress[] }) {
  const t = useTranslations('account.addresses')
  const locale = useLocale()
  const [editing, setEditing] = useState<AccountAddress | 'new' | null>(null)
  const [deleting, setDeleting] = useState<AccountAddress | null>(null)
  const [note, setNote] = useState<FormState>({})
  const [busy, startTransition] = useTransition()

  const run = (fn: (fd: FormData) => Promise<FormState>, id: string, done?: () => void) =>
    startTransition(async () => {
      const fd = new FormData()
      fd.set('id', id)
      fd.set('locale', locale)
      setNote(await fn(fd))
      done?.()
    })

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg text-muted">{t('intro')}</p>
        <Button onClick={() => setEditing('new')} className="max-sm:w-full"><PlusIcon />{t('add')}</Button>
      </div>
      <FormMessage state={note} />

      {addresses.length === 0 ? (
        <EmptyState
          icon={<MapPinIcon />}
          title={t('emptyTitle')}
          description={t('emptyText')}
          action={<Button onClick={() => setEditing('new')}><PlusIcon />{t('add')}</Button>}
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {addresses.map((a) => (
            <li key={a.id} className="grid content-between gap-4 rounded-xl bg-surface p-4 shadow-card sm:p-5">
              <div className="grid gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl [overflow-wrap:anywhere]">{a.label || a.full_name}</h3>
                  {a.is_default ? <Badge tone="brand">{t('default')}</Badge> : null}
                </div>
                <p className="[overflow-wrap:anywhere]">{a.full_name} · <bdi dir="ltr">{a.phone}</bdi></p>
                <p className="text-muted [overflow-wrap:anywhere]">{a.line}, {a.district} / {a.city}{a.postal_code ? ` ${a.postal_code}` : ''}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={() => setEditing(a)}><EditIcon />{t('edit')}</Button>
                {a.is_default ? null : (
                  <Button variant="secondary" size="sm" disabled={busy} onClick={() => run(setDefaultAddress, a.id)}>{t('makeDefault')}</Button>
                )}
                <Button variant="ghost" size="sm" className="text-danger" onClick={() => setDeleting(a)}><TrashIcon />{t('delete')}</Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={editing === 'new' ? t('addTitle') : t('editTitle')}
        closeLabel={t('close')}
      >
        {editing ? (
          <AddressForm
            key={editing === 'new' ? 'new' : editing.id}
            address={editing === 'new' ? null : editing}
            onCancel={() => setEditing(null)}
            onSaved={(message) => { setEditing(null); setNote({ ok: true, message }) }}
          />
        ) : null}
      </Dialog>

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title={t('deleteTitle')}
        description={t('deleteText')}
        closeLabel={t('close')}
        confirmLabel={t('deleteConfirm')}
        cancelLabel={t('cancel')}
        loading={busy}
        onConfirm={() => deleting && run(deleteAddress, deleting.id, () => setDeleting(null))}
      />
    </div>
  )
}

function AddressForm({ address, onCancel, onSaved }: { address: AccountAddress | null; onCancel: () => void; onSaved: (message: string) => void }) {
  const t = useTranslations('account.addresses')
  const locale = useLocale()
  const [s, action, pending] = useActionState<FormState, FormData>(async (prev, fd) => {
    const r = await saveAddress(prev, fd)
    if (r.ok) onSaved(r.message ?? '')
    return r
  }, {})
  const formRef = useFocusFirstError(s)
  const v = (key: string, fallback: string | null | undefined) => s.values?.[key] ?? fallback ?? ''
  return (
    <form ref={formRef} action={action} noValidate className="grid gap-4">
      <HiddenFields locale={locale} />
      {address ? <input type="hidden" name="id" value={address.id} /> : null}
      <FormMessage state={s} />
      <Input name="label" label={t('label')} hint={t('labelHint')} defaultValue={v('label', address?.label)} error={s.errors?.label} data-autofocus />
      <Input name="fullName" label={t('fullName')} autoComplete="name" autoCapitalize="words" enterKeyHint="next" defaultValue={v('fullName', address?.full_name)} error={s.errors?.fullName} required />
      <Input name="phone" type="tel" label={t('phone')} autoComplete="tel" inputMode="tel" defaultValue={v('phone', address?.phone)} error={s.errors?.phone} required />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="city" label={t('city')} autoComplete="address-level1" autoCapitalize="words" defaultValue={v('city', address?.city)} error={s.errors?.city} required />
        <Input name="district" label={t('district')} autoComplete="address-level2" autoCapitalize="words" defaultValue={v('district', address?.district)} error={s.errors?.district} required />
      </div>
      <Input name="line" label={t('line')} hint={t('lineHint')} autoComplete="address-line1" autoCapitalize="words" enterKeyHint="next" defaultValue={v('line', address?.line)} error={s.errors?.line} required />
      <Input name="postalCode" label={t('postalCode')} autoComplete="postal-code" inputMode="numeric" enterKeyHint="done" defaultValue={v('postalCode', address?.postal_code)} error={s.errors?.postalCode} />
      <div className="grid grid-cols-2 gap-3 pt-2 sm:flex sm:flex-wrap sm:justify-end">
        <Button variant="secondary" onClick={onCancel}>{t('cancel')}</Button>
        <Button type="submit" loading={pending}>{t('save')}</Button>
      </div>
    </form>
  )
}
