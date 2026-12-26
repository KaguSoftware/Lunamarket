# Luna architecture contract

Every agent reads this before writing code. It fixes names and ownership so that agents working in parallel never collide. If something here is wrong, flag it in your final report rather than silently diverging.

## Routing
- There is **no `src/app/layout.tsx`**. There are two root layouts:
  - `src/app/[locale]/layout.tsx` is the storefront (`<html lang dir>`).
  - `src/app/admin/layout.tsx` is the admin (`<html lang="tr">`).
- `src/proxy.ts` (Next 16 name for middleware; check the docs):
  - If the host starts with `admin.` (including `admin.localhost`), rewrite to `/admin/<path>`. Unauthenticated users go to `/admin/giris` (the login page).
  - On the shop host, requests to `/admin` or `/admin/*` get a 404. Everything else goes through next-intl locale handling.
  - Refresh the Supabase session cookie (the standard @supabase/ssr pattern) only when Supabase env vars exist.
- Shop locales come from `src/i18n/config.ts`: `locales = ['tr','en','fr','fa'] as const`, `defaultLocale = 'tr'`, `localePrefix: 'as-needed'` (Turkish has no prefix, the others use `/en`, `/fr` and `/fa`). `dirOf(locale)` returns `'rtl'` for Farsi. Missing texts fall back to English, then Turkish (`loc()` in `src/components/shop/lib.ts`).
- The admin locale comes from the `admin_locale` cookie (default `tr`). The admin is Turkish/English only, so there is no `admin.json` for French or Farsi.

## Messages (i18n)
- Messages are split by namespace, one file per namespace per locale: `messages/<locale>/{common,shop,account,checkout,bb,wheel}.json`, plus `admin.json` for tr and en. They are merged in `src/i18n/request.ts`.
- **Each agent edits only the namespace it owns.** `common` is owned by infra (nav, footer, generic buttons, errors).
- No hardcoded user-facing strings in components.

## Supabase access
- `src/lib/supabase/env.ts`: `export const hasSupabase: boolean` (true when `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set).
- `src/lib/supabase/server.ts`: `createServerSupabase()`, cookie-bound, for Server Components, Server Actions and Route Handlers.
- `src/lib/supabase/client.ts`: `createBrowserSupabase()`.
- `src/lib/supabase/admin.ts`: `createServiceSupabase()`, using the service role key. It is server-only (`import 'server-only'`) and used only by payment callbacks and trusted admin actions.
- **No Docker, ever.** Migrations live in `supabase/migrations/*.sql` and are applied to the cloud project later.

## Data layer
- `src/lib/types.ts` holds the domain types below. It is the single source of truth.
- `src/lib/data/*.ts` holds server-only read functions such as `getProducts(filter)`, `getProductBySlug`, `getCategories`, `getBrands`, `getSettings` and `getOrders`. When `!hasSupabase` they return data from `src/lib/data/mock.ts`, so the whole UI runs with no keys.
- Writes go through Server Actions placed next to the feature that uses them (for example `src/app/admin/urunler/actions.ts`). Validate input with zod.
- Money is stored as **integer kuruş**. Format it with `formatTRY(kurus, locale)` from `src/lib/money.ts`.

```ts
type Locale = 'tr' | 'en' | 'fr' | 'fa'
type Localized = { tr: string; en?: string; fr?: string; fa?: string }
type Brand = { id: string; slug: string; name: string; logo_url: string | null }
type Category = { id: string; slug: string; name: Localized; image_url: string | null; position: number }
type ProductImage = { id: string; url: string; position: number; alt: string | null }
type Product = {
  id: string; slug: string; name: Localized; description: Localized
  price_kurus: number; compare_at_kurus: number | null; stock: number; active: boolean
  brand_id: string | null; category_id: string | null; images: ProductImage[]; created_at: string
  options?: Localized[]   // types the buyer must choose; identified by the Turkish label, sharing price and stock
}
type OrderStatus = 'pending_payment' | 'paid' | 'preparing' | 'shipped' | 'delivered' | 'cancelled' | 'failed'
type Address = { full_name: string; phone: string; city: string; district: string; line: string; postal_code?: string }
type OrderItem = { product_id: string; name: string; option?: string | null; price_kurus: number; qty: number; image_url: string | null }
type Order = {
  id: string; number: string; user_id: string | null; email: string; status: OrderStatus
  subtotal_kurus: number; shipping_kurus: number; total_kurus: number
  address: Address; items: OrderItem[]; iyzico_token: string | null; iyzico_payment_id: string | null; created_at: string
}
type Profile = { id: string; full_name: string | null; phone: string | null; role: 'customer' | 'admin' }
type SiteSettings = {
  bb_enabled: boolean; bb_discount_percent: number; bb_text: Localized
  contact_phone: string; contact_email: string; shipping_flat_kurus: number; free_shipping_over_kurus: number
  bb_popup_seconds: number; bank_info: string
  wheel_enabled: boolean; wheel_slices: { label: Localized; chance: 'low' | 'normal' | 'high' }[]
}
```
Slugs are generated from the Turkish name in a DB trigger (handling ğ, ü, ş, ı, ö and ç), with uniqueness suffixes. The UI never shows them.

## Design system (owned by the design agent)
- Tokens live in `src/app/globals.css` (Tailwind 4 `@theme`). Light only: eggshell `--color-bg #f7f3ea`, surface `#fffdf8`, navy brand `#23408e`, action red `#d9363c`, BB gold for the token only.
- `src/styles/fonts.ts` exports next/font instances plus a `fontClassName`. Both root layouts import it.
- `src/components/ui/*`: Button, IconButton, Input, Textarea, Select, Combobox, Menu (dropdown), Checkbox, Radio, Switch, NumberStepper, ImageUploader (drag reorder), Dialog/ConfirmDialog, Drawer, Toast (with undo action), Tabs, Carousel, Badge, Skeleton, EmptyState. **No browser-default controls anywhere.**
- `src/components/icons/*`: custom SVG icons as components with `size` and optical-nudge props. No icon libraries.
- RTL-ready: logical properties only.
- Popups that open by themselves go through `claimPopup`/`releasePopup` in `src/components/shop/popup-gate.ts`, so two never overlap.

## Feature ownership (Phase 2)
| Area | Owns |
|---|---|
| Storefront | `src/app/[locale]/(shop)/**` except `hesap`, `giris` and `odeme`; `src/components/shop/**`; `messages/*/shop.json` |
| Accounts | `src/app/[locale]/(shop)/{giris,kayit,sifremi-unuttum,hesap}/**`; `src/components/account/**`; `messages/*/account.json` |
| Checkout | `src/app/[locale]/(shop)/odeme/**`, `src/app/api/iyzico/**`, `src/lib/iyzico.ts`; `messages/*/checkout.json` |
| Admin | `src/app/admin/**`; `src/components/admin/**`; `messages/*/admin.json` |

The cart lives in `src/lib/cart.ts`, client-side with localStorage. It is owned by the storefront, and checkout only reads it.

## Dev hosts
- Shop: `http://localhost:3000`. Admin: `http://admin.localhost:3000`.
