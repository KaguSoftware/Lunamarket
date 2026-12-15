-- Payment fixes: a 'failed' checkout can still turn out paid (iyzico reports success later, found by the
-- reconcile cron / result page / webhook), and a later success wins. Only the accepted source statuses
-- change; everything else is identical to 20261215000001_init.sql.

-- Idempotent pending/failed -> paid. Stock is decremented in the same transaction;
-- any shortage raises, which rolls everything back and leaves the order as it was (caller must refund/handle).
-- Returns true when it transitioned now, false when the order was already paid or further along.
create or replace function public.mark_order_paid(p_order_id uuid, p_payment_id text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  v_status public.order_status;
  r record;
begin
  select status into v_status from public.orders where id = p_order_id for update;
  if not found then raise exception 'order_not_found'; end if;
  if v_status in ('paid', 'preparing', 'shipped', 'delivered') then return false; end if;
  if v_status not in ('pending_payment', 'failed') then raise exception 'order_not_payable'; end if;

  -- Ordered by product to avoid deadlocks between concurrent orders.
  for r in select product_id, qty from public.order_items
           where order_id = p_order_id and product_id is not null order by product_id loop
    update public.products set stock = stock - r.qty where id = r.product_id and stock >= r.qty;
    if not found then raise exception 'insufficient_stock'; end if;
  end loop;

  update public.orders set status = 'paid', iyzico_payment_id = p_payment_id where id = p_order_id;
  return true;
end $$;

-- Re-applied after the replace: only the server's service_role key may change money/stock state.
revoke execute on function public.mark_order_paid(uuid, text) from public, anon, authenticated;
grant execute on function public.mark_order_paid(uuid, text) to service_role;
