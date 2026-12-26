-- Settings asked for in the 17 December 2026 meeting: BB popup delay, bank details in the footer, prize wheel.
-- The wheel starts off: prizes cannot be redeemed until coupon codes exist (see docs/PROGRESS.md).
alter table public.site_settings
  add column bb_popup_seconds int not null default 30 check (bb_popup_seconds between 10 and 600),
  add column bank_info text not null default '' check (length(bank_info) <= 500),
  add column wheel_enabled boolean not null default false,
  add column wheel_slices jsonb not null default '[
    {"label": {"tr": "%5 indirim", "en": "5% off"}, "chance": "high"},
    {"label": {"tr": "Ücretsiz kargo", "en": "Free shipping"}, "chance": "normal"},
    {"label": {"tr": "Bir dahaki sefere", "en": "Next time"}, "chance": "high"}
  ]' check (jsonb_typeof(wheel_slices) = 'array' and jsonb_array_length(wheel_slices) between 3 and 10);
