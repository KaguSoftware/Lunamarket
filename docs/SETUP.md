# Luna: setup and go-live

The site runs in **demo mode** until Supabase keys are set. In demo mode, products, orders and settings come from `src/lib/data/mock.ts` and the images from `public/products/` and `public/mock/`. Checkout "pays" without charging anything, and the admin is open without a login. Admin edits are kept in memory only, so they reset whenever the server restarts.

## 1. Demo on Vercel (no keys)
1. In Vercel, go to **Add New → Project** and import `KaguSoftware/Lunamarket`. No environment variables are needed. Deploy.
2. Admin access: in **Settings → Domains**, add a second address (for example `lunamarket-admin.vercel.app`). Then set the env var `ADMIN_HOST=lunamarket-admin.vercel.app` and redeploy.
3. Optional: set `NEXT_PUBLIC_SITE_URL=https://<main address>`, which is used for share links and the sitemap.

> On a public demo, anyone with the admin address can edit the in-memory demo data. Remove `ADMIN_HOST` once the demo is over.

## 2. Supabase (real data)
No Docker is needed. Everything runs against the cloud project.
1. Create a project at supabase.com (region: Frankfurt, `eu-central-1`, is closest to Turkey).
2. Apply the migrations **in order**. Either paste each file into the SQL editor, or run `supabase link --project-ref <ref>` then `supabase db push`:
   - `supabase/migrations/20261215000001_init.sql`
   - `supabase/migrations/20261215000002_payment_fixes.sql`
   - `supabase/migrations/20261215000003_admin_fixes.sql`
   - `supabase/migrations/20261226000001_meeting_settings.sql`
   - `supabase/migrations/20261226000002_product_options.sql` (apply it before the shop runs on Supabase: checkout and the admin need its columns)
   - optional sample catalogue, **with invented prices and stock**: `supabase/seed.sql`
3. **Authentication → URL Configuration**:
   - Site URL: `https://<shop domain>`
   - Redirect URLs: `https://<shop domain>/api/auth/confirm**` and `http://localhost:3000/api/auth/confirm**`
4. **Authentication → Email Templates**. Use token links, so that emails opened in a different browser still work (for example a phone mail app that opens Safari):
   - Confirm signup: `{{ .SiteURL }}/api/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/hesap`
   - Reset password: `{{ .SiteURL }}/api/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/sifre-yenile`
   - Translate the template text into Turkish.
5. Owner account: sign up on the shop with the owner's email, then run in the SQL editor:
   `update public.profiles set role = 'admin' where id = (select id from auth.users where email = '<owner email>');`
6. Vercel env vars (from **Project Settings → API**): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`. As soon as these are set, the admin requires login and demo checkout switches off.

## 3. iyzico (payments)
1. Sandbox first: get keys at sandbox-merchant.iyzipay.com and set `IYZICO_API_KEY` and `IYZICO_SECRET_KEY`. `IYZICO_BASE_URL` defaults to the sandbox.
   - Production refuses sandbox keys unless `IYZICO_ALLOW_SANDBOX=1` is set, so test cards can't create real paid orders.
   - Test payments show a **TEST** badge in the admin.
2. iyzico must be able to reach `/api/iyzico/callback` over HTTPS, so test on a Vercel deployment, not on localhost.
3. Payment check job: set `CRON_SECRET` (any long random string). Vercel then calls `/api/cron/reconcile` to recover payments whose browser never came back to the site. The Hobby plan only allows daily crons, so use Pro for a 10-minute schedule.
4. Webhook (recommended): in the iyzico merchant panel, set the webhook URL to `https://<shop domain>/api/iyzico/webhook`. Ask iyzico (entegrasyon@iyzico.com) to enable V3 signatures for the account. The webhook marks orders paid even when the customer's browser never returns to the site.
5. Live: switch to the merchant's live keys and set `IYZICO_BASE_URL=https://api.iyzipay.com`.
6. During the first sandbox test, check that a successful test payment shows as **paid** in the admin, not as "action needed". If iyzico leaves out the fraud field in sandbox replies, every payment lands in "action needed", and the fraud check in `src/lib/payments/reconcile.ts` needs relaxing.

## 4. Domain (GoDaddy → Vercel)
1. In Vercel, add `<domain>`, `www.<domain>` and `admin.<domain>` to the project.
2. In GoDaddy DNS, create the records Vercel shows: an A record `@ → 76.76.21.21` and CNAMEs for `www` and `admin` → `cname.vercel-dns.com`. The admin subdomain costs nothing extra.
3. Set `NEXT_PUBLIC_SITE_DOMAIN=<domain>` and `NEXT_PUBLIC_SITE_URL=https://<domain>`, and remove `ADMIN_HOST`.

## 5. Before launch
- The legal pages under `/yasal/*` are templates. A lawyer must review them and fill in the company title, address, MERSİS and tax number.
- Replace the placeholder contact phone and email in the admin under **Ayarlar**.
- Every env var is listed in `.env.example`.
