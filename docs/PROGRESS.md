# Progress: client meeting of 17 December 2026

Everything the client asked for in the meeting, and where it stands. **Read this first when picking the project up again.** Update it in the same commit as the work.

This repo is public. Pricing talks and other business details are in `private/client-notes.md`, which exists only on Parsa's computer.

**Status:** ✅ done · 🟡 demo only (works, but needs a real backend) · 🔨 in progress · ⬜ not started · ⏳ waiting on the client · ❓ needs a decision

Last updated: 26 December 2026

## Catalogue
| Item | Status | Notes |
|---|---|---|
| All 49 price-list products on the site | 🔨 | `src/lib/data/mock.ts`, `supabase/seed.sql` |
| Bepurna cans and pasta on the site | 🔨 | 14 products, photos in `public/products/` |
| Product types (Neutrevo No. 1–5, scents) can be chosen | 🔨 | `Product.options`; not asked for, but orders are unusable without it |
| Retail prices and stock | ⏳ | All prices and stock are invented for the demo |
| Better photos | ⏳ | Photos taken from the Excel are small |
| Photo for Heat Protecting (No. 40) | ⏳ | None in the Excel |
| Photo for Gian laundry detergent (No. 29) | ⏳ | The Excel shows the fabric softener there |
| Gian Aceprin (No. 26): one product or three? | ⏳ | The Excel shows three different cleaners |
| Scent names: Denlux, Nassim, Blue Bubble detergent, 4th Gian dish soap | ⏳ | Not named in the Excel |
| Product descriptions from the client | ⏳ | Short neutral texts are in place |
| BioPaw dog and cat can designs | ⏳ | Promised for 18 December; drawn placeholders for now |
| Honey and whey protein products and photos | ⏳ | Drawn placeholders for now |
| Blue Bubble and Luna catalogues | ⏳ | Client to send |

## Look and layout
| Item | Status | Notes |
|---|---|---|
| Site name is only "Luna", with his logo | 🔨 | `Wordmark` in `src/components/shop/site-header.tsx` |
| Hepsiburada principles: rich pages, promo tiles of different sizes (not a copy) | ⬜ | `src/app/[locale]/(shop)/page.tsx` |
| Category list on the left | ⬜ | Same page |
| Varied products while scrolling | ⬜ | Same page |
| Tidy the crowded category section | ⬜ | Replaced by the category list |
| Group photos on the homepage | ⬜ | |
| Keep the soft, light colours | ✅ | He liked them |
| Bank details at the bottom of the site | 🔨 | Settings field `bank_info`. ⏳ The client must send the details |

## BB Token
| Item | Status | Notes |
|---|---|---|
| Page explaining BB and its benefits | ⬜ | `/bb` |
| Make the spinning "B" coin's meaning clear | ⬜ | It should link to `/bb` |
| Popup while browsing, not on arrival, with "read more" | ⬜ | 30 or 90 seconds, `bb_popup_seconds` |
| BB line on every checkout step, marked "coming soon" | ⬜ | Never changes the total |
| Exact discount | ⏳ | He said 15–20%. The demo uses 15, `bb_discount_percent` |
| Real payment with BB | ❓ | Needs a lawyer first: Turkey restricts paying for goods with crypto |
| Token infrastructure in the admin | ⬜ | Only the switch, text, percentage and popup delay exist |

## Prize wheel
| Item | Status | Notes |
|---|---|---|
| Wheel with 3–10 slices, set in the admin | ⬜ | `wheel_slices` in the settings |
| Shown on arrival with a prize | ⬜ | |
| Linked to the customer's account, prizes usable at checkout | ⬜ | Needs accounts and coupon codes. Keep the wheel off on the live site until then |
| The real prizes | ⏳ | Example prizes for now |
| Rules on prize draws | ❓ | Ask the lawyer whether the wheel needs a permit |

## Languages
| Item | Status | Notes |
|---|---|---|
| Turkish and English | ✅ | `messages/{tr,en}` |
| French and Farsi | ⬜ | Need a native speaker's check, legal pages above all |
| German and Urdu (later phase) | ⬜ | Add to `src/i18n/config.ts` and `messages/`. Urdu is right-to-left like Farsi |
| Live AI translation (he mentioned ChatGPT) | ⬜ | Next step: translate products when the admin saves them and store the result, not on every visit |

## Accounts and payments
| Item | Status | Notes |
|---|---|---|
| iyzico payment | 🟡 | Code is ready. ⏳ The client must open the iyzico account |
| Sign-in with Google or Apple | ⬜ | Supabase Auth providers; needs his Google and Apple developer accounts |
| Email captured for campaigns | ⬜ | Needs its own optional consent box, separate from the KVKK one |
| Automatic wallet for every account | ❓ | Legal check first: holding customer wallets may need a licence |
| TronLink connection | ❓ | Parsa to ask the crypto colleague |
| Discount codes and special offers | ⬜ | Tables for codes and uses, and the discount applied inside `create_pending_order` |
| "Buy two, the third (cheapest) half price" | ⬜ | An example he liked; build it with the codes |
| Buyers outside Turkey | ❓ | Checkout is Turkey only (phone, address, lira). Needs shipping rules |

## Admin
| Item | Status | Notes |
|---|---|---|
| Roles and permissions matter more than looks | ❓ | There is one admin role. Ask which staff need what access |
| Turkish/English switch, stats, shortcuts | ✅ | |

## Later ideas from the client
| Item | Status | Notes |
|---|---|---|
| Other sellers list products and pay for ads | ⬜ | A separate project: seller accounts, payouts, moderation |
| Adverts to raise sales | ⬜ | Homepage tiles could be sold later |
| Review offers used by big shops | ⬜ | Parsa |

## Before going live
- Supabase project: apply all migrations in order, then `seed.sql` if the demo catalogue is wanted (`docs/SETUP.md`). **The two migrations dated 20261226 have never been run against a database.**
- Replace the demo prices and stock. The demo note disappears by itself once Supabase is connected.
- Legal pages: a lawyer's review and the company details.
- Contact email: still a placeholder.
