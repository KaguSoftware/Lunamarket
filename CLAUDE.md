@AGENTS.md

# Luna (repo: Lunamarket)

**Read `docs/PROGRESS.md` first**: what the client asked for, what is done and what is waiting. Update it with every piece of work.

An online shop for a Turkish trading company. The visible name is only "Luna", never "Lunamarket". Its brands are Luna Trading, Blue Bubble (detergents), Bepurna (canned food) and BioPaw (pet food), and it also sells whey protein, baby products and honey. There is an admin panel for the owner. He is 57 and not technical, so the admin must stay **insanely simple**.

## Git rules
- Commit whenever it makes sense: small, clear commits.
- Don't push often. Push once everything that was asked for is done.
- **Never add an AI co-author** or any Claude/AI attribution to commits or PRs. No `Co-Authored-By` lines and no "Generated with" footers.
- **The repo is public.** Client files, chats and wholesale prices live in the git-ignored `private/` folder. Never commit them, nor anything they can be worked out from.
- Remote: https://github.com/KaguSoftware/Lunamarket.git

## Machine rules
- **Never run Docker.** That includes `supabase start`, local Postgres and any container. It's too heavy for this machine. Write migrations as SQL in `supabase/migrations/` and apply them to the cloud project only.
- Until Supabase keys exist, the data layer falls back to typed mocks (`src/lib/data/mock.ts`).

## Stack
- Next.js 16 (App Router, `src/`, Cache Components on), TypeScript, Tailwind CSS 4. **Read `node_modules/next/dist/docs/` before using a Next API.** This version differs from what models were trained on.
- Supabase: Postgres, Auth and Storage, accessed through `@supabase/ssr`.
- iyzico Checkout Form for payments (TRY), handled server-side only.
- next-intl for i18n. Locales are `tr` (default), `en`, `fr` and `fa` (right-to-left). The admin is `tr`/`en` only.
- Hosting is Vercel. The domain comes from GoDaddy (env `NEXT_PUBLIC_SITE_DOMAIN`).

## Domains
- `<domain>`: the storefront.
- `admin.<domain>`: the admin. The proxy/middleware rewrites the admin host to the `src/app/admin/` routes, and `/admin` on the shop host returns 404. Admin requires `profiles.role = 'admin'`, checked on the server.
- In dev: `localhost:3000` and `admin.localhost:3000`.

## Design rules
- **Light mode only.** The background is eggshell `#f7f3ea` and surfaces are `#fffdf8`. Navy `#23408e` is the brand colour and Luna red `#d9363c` is for primary actions. BB gold is used only for the token teaser. There is no dark theme.
- **Never ship browser-default UI.** Every dropdown, select, checkbox, radio, switch, number input, file input, dialog and toast comes from `src/components/ui/`. Every icon comes from `src/components/icons/` (custom SVG, no icon libraries).
- **Align by eye, not by pixels.** Nudge play icons right, chevrons toward the way they point, and centre icons on cap height.
- Respect hierarchy. On a product card the price is the largest element. Cards have photo carousels.
- RTL-ready: use only logical properties (`ms-`/`me-`/`ps-`/`pe-`/`start`/`end`, never `left`/`right`/`ml`/`mr`). Set `dir` from the locale config. No hardcoded user-facing strings: everything goes through `messages/<locale>/<namespace>.json`.
- Skills: frontend-design, impeccable, apple-design, insta-ui and parsa:bespoke-ui while building; small-ui and break-ui when reviewing.

## Admin UX rules (the client is 57 and not technical)
- Turkish labels and plain words, with no jargon. **Never ask for slugs**, SEO fields or codes; generate them.
- Every edit screen shows a sticky "Düzenleniyor: <name>" bar and a breadcrumb.
- Use 48px targets, steppers for numbers and step-by-step forms with a live preview.
- Autosave drafts. Deletes ask for confirmation and can be undone from a toast.

## Code style
- Follow `docs/ponytail.md`: the least code that is correct. Reuse what exists before adding anything, and add no speculative abstractions. Never cut validation at trust boundaries, security or accessibility.
- Don't add dependencies without a real reason. Preinstalled: next-intl, @supabase/ssr, @supabase/supabase-js, zod.
- Server Components by default. Use `"use client"` only for interactivity.
- Card data never touches our server. Payment success is confirmed server-side with iyzico before an order counts as paid.

## Assets
- `assets/brand/`: original client logos and the BB token. `public/brand/`: optimised copies.
- `docs/explainer/`: the approved visual blueprint (artifact). `private/`: client files, on this computer only.
