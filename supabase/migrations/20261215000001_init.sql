-- Lunamarket initial schema. Postgres 15+, Supabase. Money is integer kuruş.
-- Apply to the cloud project only (supabase db push, or paste into the SQL editor). Never run locally.

-- ---------------------------------------------------------------- enums / sequences
create type public.order_status as enum
  ('pending_payment', 'paid', 'preparing', 'shipped', 'delivered', 'cancelled', 'failed');

create sequence public.order_number_seq start 10001;

-- ---------------------------------------------------------------- helpers
-- Turkish-aware slug: transliterate before lower() because lower('İ') is locale dependent.
create function public.slugify(txt text) returns text
language sql immutable set search_path = '' as $$
  select coalesce(nullif(
    trim(both '-' from regexp_replace(
      lower(translate(coalesce(txt, ''), 'ğĞüÜşŞıİöÖçÇ', 'gGuUsSiIoOcC')),
      '[^a-z0-9]+', '-', 'g')),
    ''), 'item')
$$;

-- Generic slug trigger for brands, categories and products.
-- Choice: the slug is set on insert, and on update ONLY when the name changed,
-- so URLs stay stable unless the owner renames the item. Clients can never set a slug.
create function public.set_slug() returns trigger
language plpgsql set search_path = '' as $$
declare
  nm jsonb := to_jsonb(new) -> 'name';
  base text;
  candidate text;
  n int := 1;
  taken boolean;
begin
  if tg_op = 'UPDATE' then
    if nm is not distinct from (to_jsonb(old) -> 'name') then
      new.slug := old.slug;
      return new;
    end if;
  end if;
  base := public.slugify(case when jsonb_typeof(nm) = 'string' then nm #>> '{}' else nm ->> 'tr' end);
  candidate := base;
  loop
    execute format('select exists(select 1 from %I.%I where slug = $1 and id <> $2)', tg_table_schema, tg_table_name)
      into taken using candidate, new.id;
    exit when not taken;
    n := n + 1;
    candidate := base || '-' || n;
  end loop;
  new.slug := candidate; -- the unique constraint still backstops a concurrent race
  return new;
end $$;

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- ---------------------------------------------------------------- tables
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create table public.brands (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null check (length(trim(name)) > 0),
  logo_url text
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name jsonb not null check (name ? 'tr'),
  image_url text,
  position int not null default 0
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name jsonb not null check (name ? 'tr'),
  description jsonb not null default '{"tr": ""}' check (description ? 'tr'),
  price_kurus int not null check (price_kurus > 0),
  compare_at_kurus int check (compare_at_kurus is null or compare_at_kurus > price_kurus),
  stock int not null default 0 check (stock >= 0),
  active boolean not null default true,
  brand_id uuid references public.brands (id) on delete set null,
  category_id uuid references public.categories (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  url text not null, -- public URL or /mock path
  position int not null default 0,
  alt text
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  label text,
  full_name text not null,
  phone text not null,
  city text not null,
  district text not null,
  line text not null,
  postal_code text,
  is_default boolean not null default false
);
-- at most one default address per user
create unique index addresses_one_default_idx on public.addresses (user_id) where is_default;

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  number text not null unique default 'LM-' || nextval('public.order_number_seq'),
  user_id uuid references auth.users (id) on delete set null, -- null for guest checkout
  email text not null,
  status public.order_status not null default 'pending_payment',
  subtotal_kurus int not null check (subtotal_kurus >= 0),
  shipping_kurus int not null check (shipping_kurus >= 0),
  total_kurus int not null check (total_kurus = subtotal_kurus + shipping_kurus),
  address jsonb not null,
  iyzico_token text,
  iyzico_payment_id text,
  created_at timestamptz not null default now()
);

-- product_id is nullable so deleting a product keeps the order history intact.
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid references public.products (id) on delete set null,
  name text not null,
  price_kurus int not null check (price_kurus > 0),
  qty int not null check (qty > 0),
  image_url text
);

create table public.site_settings (
  id int primary key default 1 check (id = 1),
  bb_enabled boolean not null default false,
  bb_discount_percent int not null default 0 check (bb_discount_percent between 0 and 100),
  bb_text jsonb not null default '{"tr": ""}',
  contact_phone text not null default '',
  contact_email text not null default '',
  shipping_flat_kurus int not null default 0 check (shipping_flat_kurus >= 0),
  free_shipping_over_kurus int not null default 0 check (free_shipping_over_kurus >= 0)
);

insert into public.site_settings default values; -- the single settings row; seed.sql overwrites its values

-- ---------------------------------------------------------------- indexes (foreign keys and hot queries)
create index products_active_category_idx on public.products (active, category_id);
create index products_brand_idx on public.products (brand_id);
create index product_images_product_idx on public.product_images (product_id, position);
create index addresses_user_idx on public.addresses (user_id);
create index orders_user_created_idx on public.orders (user_id, created_at desc);
create index orders_status_created_idx on public.orders (status, created_at desc);
create index orders_iyzico_token_idx on public.orders (iyzico_token) where iyzico_token is not null;
create index order_items_order_idx on public.order_items (order_id);
create index order_items_product_idx on public.order_items (product_id);

-- ---------------------------------------------------------------- triggers
create trigger brands_slug before insert or update on public.brands
  for each row execute function public.set_slug();
create trigger categories_slug before insert or update on public.categories
  for each row execute function public.set_slug();
create trigger products_slug before insert or update on public.products
  for each row execute function public.set_slug();
create trigger products_updated_at before update on public.products
  for each row execute function public.touch_updated_at();

-- Profile row for every new auth user (security definer: auth.users inserts run without table rights on profiles).
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Used by RLS policies. Security definer so the check itself does not hit profiles RLS (no recursion).
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin')
$$;

-- ---------------------------------------------------------------- RLS
alter table public.profiles enable row level security;
alter table public.brands enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.site_settings enable row level security;

-- Admins: full access everywhere.
create policy profiles_admin_all on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy brands_admin_all on public.brands for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy categories_admin_all on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy products_admin_all on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy product_images_admin_all on public.product_images for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy addresses_admin_all on public.addresses for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy orders_admin_all on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy order_items_admin_all on public.order_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy site_settings_admin_all on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Public (anon + signed-in) reads.
create policy brands_public_read on public.brands for select to anon, authenticated using (true);
create policy categories_public_read on public.categories for select to anon, authenticated using (true);
create policy site_settings_public_read on public.site_settings for select to anon, authenticated using (true);
create policy products_public_read on public.products for select to anon, authenticated using (active);
create policy product_images_public_read on public.product_images for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id and p.active));

-- Own data.
create policy profiles_own_read on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy profiles_own_update on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy addresses_own_all on public.addresses for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy orders_own_read on public.orders for select to authenticated using (user_id = (select auth.uid()));
create policy order_items_own_read on public.order_items for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = (select auth.uid())));

-- No insert policy exists on orders/order_items: clients cannot create orders, only create_pending_order can.
-- Users may change only name and phone on their profile; role is not updatable by any client (admins are promoted via SQL/service role).
revoke update on public.profiles from anon, authenticated;
grant update (full_name, phone) on public.profiles to authenticated;

-- ---------------------------------------------------------------- order RPCs
-- Checkout RPC. Prices, stock and shipping all come from the DB; the client only says which products and how many.
-- p_customer_id is passed by the trusted server (service role has no auth.uid()); null for guests.
-- Returns {"id", "number", "total_kurus"}.
create function public.create_pending_order(
  items jsonb, email text, address jsonb, shipping_kurus int, customer_id uuid default null
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_email text := trim(create_pending_order.email);
  v_ship int := create_pending_order.shipping_kurus;
  v_order public.orders;
  v_subtotal int := 0;
  v_expected_ship int;
  v_flat int;
  v_free int;
  v_lines jsonb := '[]';
  r record;
begin
  if jsonb_typeof(items) is distinct from 'array' or jsonb_array_length(items) not between 1 and 50 then
    raise exception 'invalid_items';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(v_email) > 254 then
    raise exception 'invalid_email';
  end if;
  if jsonb_typeof(address) is distinct from 'object'
     or coalesce(address ->> 'full_name', '') = '' or coalesce(address ->> 'phone', '') = ''
     or coalesce(address ->> 'city', '') = '' or coalesce(address ->> 'district', '') = ''
     or coalesce(address ->> 'line', '') = '' then
    raise exception 'invalid_address';
  end if;

  -- Merge duplicate lines, then price every line from the products table.
  for r in
    select x.product_id, x.qty, p.name ->> 'tr' as name, p.price_kurus, p.stock, p.active,
           (select pi.url from public.product_images pi where pi.product_id = p.id order by pi.position limit 1) as image_url
    from (select (e ->> 'product_id')::uuid as product_id, sum((e ->> 'qty')::int) as qty
          from jsonb_array_elements(items) e group by 1) x
    left join public.products p on p.id = x.product_id
  loop
    if r.name is null or not r.active then raise exception 'product_unavailable'; end if;
    if coalesce(r.qty, 0) < 1 or r.qty > 99 then raise exception 'invalid_quantity'; end if;
    if r.stock < r.qty then raise exception 'insufficient_stock'; end if;
    v_subtotal := v_subtotal + r.price_kurus * r.qty;
    v_lines := v_lines || jsonb_build_object('product_id', r.product_id, 'name', r.name,
      'price_kurus', r.price_kurus, 'qty', r.qty, 'image_url', r.image_url);
  end loop;

  select shipping_flat_kurus, free_shipping_over_kurus into v_flat, v_free from public.site_settings where id = 1;
  v_expected_ship := case when v_subtotal >= v_free then 0 else v_flat end;
  if v_ship is distinct from v_expected_ship then raise exception 'shipping_mismatch'; end if;

  insert into public.orders (user_id, email, subtotal_kurus, shipping_kurus, total_kurus, address)
  values (customer_id, v_email, v_subtotal, v_expected_ship, v_subtotal + v_expected_ship, address)
  returning * into v_order;

  insert into public.order_items (order_id, product_id, name, price_kurus, qty, image_url)
  select v_order.id, l.product_id, l.name, l.price_kurus, l.qty, l.image_url
  from jsonb_to_recordset(v_lines) as l(product_id uuid, name text, price_kurus int, qty int, image_url text);

  return jsonb_build_object('id', v_order.id, 'number', v_order.number, 'total_kurus', v_order.total_kurus);
end $$;

-- Idempotent pending -> paid. Stock is decremented in the same transaction;
-- any shortage raises, which rolls everything back and leaves the order pending (caller must refund/handle).
-- Returns true when it transitioned now, false when the order was already paid or further along.
create function public.mark_order_paid(p_order_id uuid, p_payment_id text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  v_status public.order_status;
  r record;
begin
  select status into v_status from public.orders where id = p_order_id for update;
  if not found then raise exception 'order_not_found'; end if;
  if v_status in ('paid', 'preparing', 'shipped', 'delivered') then return false; end if;
  if v_status <> 'pending_payment' then raise exception 'order_not_payable'; end if;

  -- Ordered by product to avoid deadlocks between concurrent orders.
  for r in select product_id, qty from public.order_items
           where order_id = p_order_id and product_id is not null order by product_id loop
    update public.products set stock = stock - r.qty where id = r.product_id and stock >= r.qty;
    if not found then raise exception 'insufficient_stock'; end if;
  end loop;

  update public.orders set status = 'paid', iyzico_payment_id = p_payment_id where id = p_order_id;
  return true;
end $$;

-- Idempotent pending -> failed. Returns true when it transitioned now.
create function public.mark_order_failed(p_order_id uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  update public.orders set status = 'failed' where id = p_order_id and status = 'pending_payment';
  return found;
end $$;

-- Grants: these three change money/stock state, so only the server's service_role key may call them (never anon/authenticated).
revoke execute on function public.create_pending_order(jsonb, text, jsonb, int, uuid) from public, anon, authenticated;
revoke execute on function public.mark_order_paid(uuid, text) from public, anon, authenticated;
revoke execute on function public.mark_order_failed(uuid) from public, anon, authenticated;
grant execute on function public.create_pending_order(jsonb, text, jsonb, int, uuid) to service_role;
grant execute on function public.mark_order_paid(uuid, text) to service_role;
grant execute on function public.mark_order_failed(uuid) to service_role;
-- Trigger/internal functions are never callable via the API.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.set_slug() from public, anon, authenticated;
revoke execute on function public.touch_updated_at() from public, anon, authenticated;

-- ---------------------------------------------------------------- storage
-- Public-read bucket; only admins may write. Size and type limits are enforced by the bucket itself.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy product_images_storage_read on storage.objects for select to anon, authenticated
  using (bucket_id = 'product-images');
create policy product_images_storage_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());
create policy product_images_storage_update on storage.objects for update to authenticated
  using (bucket_id = 'product-images' and public.is_admin())
  with check (bucket_id = 'product-images' and public.is_admin());
create policy product_images_storage_delete on storage.objects for delete to authenticated
  using (bucket_id = 'product-images' and public.is_admin());
