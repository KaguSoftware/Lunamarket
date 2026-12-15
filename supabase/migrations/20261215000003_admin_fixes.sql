-- Admin fixes: cancelling restores stock, "0 = no free shipping", and no integer overflow at checkout.

-- ---------------------------------------------------------------- cancel_order
-- Admin only (via the session client). paid/preparing -> cancelled, and the items go back into stock in the same
-- transaction. Returns true when it cancelled now, false when the order was in another status (e.g. a double click).
create function public.cancel_order(p_order_id uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  r record;
begin
  if not public.is_admin() then raise exception 'forbidden'; end if;

  update public.orders set status = 'cancelled'
  where id = p_order_id and status in ('paid', 'preparing');
  if not found then return false; end if;

  -- Ordered by product to avoid deadlocks with concurrent orders.
  for r in select product_id, sum(qty) as qty from public.order_items
           where order_id = p_order_id and product_id is not null group by product_id order by product_id loop
    update public.products set stock = stock + r.qty where id = r.product_id;
  end loop;
  return true;
end $$;

revoke execute on function public.cancel_order(uuid) from public, anon;
grant execute on function public.cancel_order(uuid) to authenticated;

-- ---------------------------------------------------------------- create_pending_order
-- Same as before, except: free_shipping_over_kurus = 0 means "no free shipping", and line totals and the
-- subtotal are bigint so a huge price x quantity can't overflow (orders over 2,000,000,000 kuruş are rejected).
create or replace function public.create_pending_order(
  items jsonb, email text, address jsonb, shipping_kurus int, customer_id uuid default null
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_email text := trim(create_pending_order.email);
  v_ship int := create_pending_order.shipping_kurus;
  v_order public.orders;
  v_subtotal bigint := 0;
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
    v_subtotal := v_subtotal + r.price_kurus::bigint * r.qty::bigint;
    v_lines := v_lines || jsonb_build_object('product_id', r.product_id, 'name', r.name,
      'price_kurus', r.price_kurus, 'qty', r.qty, 'image_url', r.image_url);
  end loop;

  select shipping_flat_kurus, free_shipping_over_kurus into v_flat, v_free from public.site_settings where id = 1;
  v_expected_ship := case when v_free > 0 and v_subtotal >= v_free then 0 else v_flat end;
  if v_ship is distinct from v_expected_ship then raise exception 'shipping_mismatch'; end if;
  if v_subtotal + v_expected_ship > 2000000000 then raise exception 'invalid_quantity'; end if;

  insert into public.orders (user_id, email, subtotal_kurus, shipping_kurus, total_kurus, address)
  values (customer_id, v_email, v_subtotal::int, v_expected_ship, (v_subtotal + v_expected_ship)::int, address)
  returning * into v_order;

  insert into public.order_items (order_id, product_id, name, price_kurus, qty, image_url)
  select v_order.id, l.product_id, l.name, l.price_kurus, l.qty, l.image_url
  from jsonb_to_recordset(v_lines) as l(product_id uuid, name text, price_kurus int, qty int, image_url text);

  return jsonb_build_object('id', v_order.id, 'number', v_order.number, 'total_kurus', v_order.total_kurus);
end $$;

revoke execute on function public.create_pending_order(jsonb, text, jsonb, int, uuid) from public, anon, authenticated;
grant execute on function public.create_pending_order(jsonb, text, jsonb, int, uuid) to service_role;
