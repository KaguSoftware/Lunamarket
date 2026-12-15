'use client'

import { CartLines, CartSummary, useCartView } from './cart-view'

/** /sepet: same lines and summary as the drawer, side by side on wide screens. */
export function CartPageView() {
  const view = useCartView()
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
      <div className="rounded-xl bg-surface p-5 shadow-card sm:p-7">
        <CartLines view={view} />
      </div>
      {view.rows.length ? (
        <div className="rounded-xl bg-surface p-5 shadow-card sm:p-7 lg:sticky lg:top-36">
          <CartSummary view={view} />
        </div>
      ) : null}
    </div>
  )
}
