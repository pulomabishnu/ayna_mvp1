-- Gift box: "don't have it" + the winner picks a replacement.
--
-- When the team doesn't have something a winner picked, an admin marks it
-- "don't have it" on /admin/gift (or the hourly sweep does it when the item
-- sold out on a resale platform: Reselling HQ status "Sold"). That takes the
-- item off the order and emails the winner a link (/gift/swap/<token>) where
-- they either pick something else with the room left under their limit, or
-- say "I'm ok" and we ship the rest as is.
--
-- Run AFTER 20261030120000_gift_box.sql and 20261123120000_giftbox_order_tracking.sql.
-- Idempotent: safe to re-run. NOT applied automatically; run it once in the
-- Supabase SQL editor.
--
-- Design
--   * Same as checkout: prices come from giftbox_products, never the browser,
--     and every change happens in one transaction with a row lock on the order,
--     so a double click can't add twice or go over the limit.
--   * Room to spend on a winner order = limit - what's still in the box (so it
--     includes anything they hadn't spent the first time). Admin orders have no
--     limit, so their room is the value of what was taken out.
--   * Something taken out can't be picked again as its own replacement.
--   * The swap link works once per removal round: after "pick" or "I'm ok" it
--     locks; if another item is taken out later, the same link opens again.

alter table public.giftbox_products add column if not exists hq_id text;

alter table public.giftbox_orders add column if not exists removed_items jsonb not null default '[]'::jsonb;
alter table public.giftbox_orders add column if not exists swap_token text;
alter table public.giftbox_orders add column if not exists swap_credit_cents integer not null default 0;
alter table public.giftbox_orders add column if not exists swap_status text not null default 'none';
alter table public.giftbox_orders add column if not exists swap_emailed_at timestamptz;
alter table public.giftbox_orders add column if not exists swap_done_at timestamptz;

create unique index if not exists giftbox_orders_swap_token_uniq on public.giftbox_orders (swap_token) where swap_token is not null;

alter table public.giftbox_orders drop constraint if exists giftbox_orders_swap_check;
alter table public.giftbox_orders add constraint giftbox_orders_swap_check
  check (swap_status in ('none', 'waiting', 'picked', 'kept')
     and (swap_token is null or swap_token ~ '^[A-Za-z0-9_-]{20,64}$')
     and swap_credit_cents >= 0
     and jsonb_typeof(removed_items) = 'array');

-- ── Take an item off an order ────────────────────────────────────────────────
-- p_token: a fresh random token from the API, used only if the order has none yet.
-- p_reason: 'manual' (admin clicked) or 'sold_out' (hourly sweep).

create or replace function public.giftbox_remove_item(p_order uuid, p_product uuid, p_reason text, p_by text, p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  o public.giftbox_orders;
  v_item jsonb;
  v_value integer;
  v_items jsonb;
begin
  if p_reason not in ('manual', 'sold_out') then
    return jsonb_build_object('ok', false, 'error', 'bad_reason');
  end if;

  select * into o from public.giftbox_orders where id = p_order for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if o.status not in ('new', 'preparing') then
    return jsonb_build_object('ok', false, 'error', 'not_open', 'status', o.status);
  end if;

  select i into v_item from jsonb_array_elements(o.items) i where i ->> 'id' = p_product::text limit 1;
  if v_item is null then return jsonb_build_object('ok', false, 'error', 'not_in_order'); end if;

  v_value := coalesce((v_item ->> 'priceCents')::integer, 0) * greatest(coalesce((v_item ->> 'qty')::integer, 1), 1);
  select coalesce(jsonb_agg(i), '[]'::jsonb) into v_items from jsonb_array_elements(o.items) i where i ->> 'id' <> p_product::text;

  update public.giftbox_orders
     set items = v_items,
         total_cents = greatest(o.total_cents - v_value, 0),
         removed_items = o.removed_items || jsonb_build_array(v_item || jsonb_build_object(
           'reason', p_reason, 'removedAt', now(), 'removedBy', left(coalesce(p_by, ''), 254))),
         swap_credit_cents = o.swap_credit_cents + v_value,
         swap_token = coalesce(o.swap_token, p_token),
         swap_status = 'waiting',
         updated_at = now()
   where id = o.id
   returning * into o;

  return jsonb_build_object('ok', true, 'removed', v_item, 'valueCents', v_value, 'order', to_jsonb(o),
    'roomCents', case when o.budget_cents is not null then greatest(o.budget_cents - o.total_cents, 0) else o.swap_credit_cents end);
end;
$$;

-- ── The winner's answer ──────────────────────────────────────────────────────
-- p_keep = true: "I'm ok, ship the rest". Otherwise p_items: [{ id, qty }].
-- p_seen: how many removed items the winner's page showed. If another item was
-- taken off since, the answer is refused ('changed') so the page reloads and
-- they answer with the full picture.

drop function if exists public.giftbox_swap_checkout(text, jsonb, boolean);

create or replace function public.giftbox_swap_checkout(p_token text, p_items jsonb, p_keep boolean, p_seen integer)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  o public.giftbox_orders;
  v_room integer;
  v_total integer := 0;
  v_added jsonb := '[]'::jsonb;
  v_items jsonb;
  v_count integer := 0;
  v_have integer;
  r record;
begin
  select * into o from public.giftbox_orders where swap_token = p_token for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'invalid_link'); end if;
  if o.swap_status <> 'waiting' then return jsonb_build_object('ok', false, 'error', 'already_used'); end if;
  if o.status not in ('new', 'preparing') then return jsonb_build_object('ok', false, 'error', 'closed'); end if;
  if p_seen is distinct from jsonb_array_length(o.removed_items) then return jsonb_build_object('ok', false, 'error', 'changed'); end if;

  if p_keep then
    update public.giftbox_orders set swap_status = 'kept', swap_credit_cents = 0, swap_done_at = now(), updated_at = now() where id = o.id;
    return jsonb_build_object('ok', true, 'kept', true, 'items', o.items);
  end if;

  if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) = 0 then
    return jsonb_build_object('ok', false, 'error', 'empty_cart');
  end if;

  v_room := case when o.budget_cents is not null then greatest(o.budget_cents - o.total_cents, 0) else o.swap_credit_cents end;
  v_items := o.items;

  for r in
    select p.*, (i ->> 'qty')::integer as qty
    from jsonb_array_elements(p_items) i
    join public.giftbox_products p on p.id = (i ->> 'id')::uuid
  loop
    if not r.is_active or exists (select 1 from jsonb_array_elements(o.removed_items) x where x ->> 'id' = r.id::text) then
      return jsonb_build_object('ok', false, 'error', 'unavailable', 'productId', r.id);
    end if;
    select coalesce(sum((x ->> 'qty')::integer), 0) into v_have from jsonb_array_elements(v_items) x where x ->> 'id' = r.id::text;
    if r.qty < 1 or v_have + r.qty > r.max_per_order then
      return jsonb_build_object('ok', false, 'error', 'too_many', 'productId', r.id);
    end if;
    v_count := v_count + 1;
    v_total := v_total + r.price_cents * r.qty;
    v_added := v_added || jsonb_build_array(jsonb_build_object(
      'id', r.id, 'brand', r.brand, 'name', r.name, 'qty', r.qty, 'priceCents', r.price_cents, 'imageUrl', r.image_url, 'swap', true));
    if v_have > 0 then
      select jsonb_agg(case when x ->> 'id' = r.id::text then jsonb_set(x, '{qty}', to_jsonb(v_have + r.qty)) else x end) into v_items from jsonb_array_elements(v_items) x;
    else
      v_items := v_items || jsonb_build_array(jsonb_build_object(
        'id', r.id, 'brand', r.brand, 'name', r.name, 'qty', r.qty, 'priceCents', r.price_cents, 'imageUrl', r.image_url));
    end if;
  end loop;

  if v_count <> jsonb_array_length(p_items) then
    return jsonb_build_object('ok', false, 'error', 'unavailable');
  end if;
  if v_total > v_room then
    return jsonb_build_object('ok', false, 'error', 'over_budget', 'totalCents', v_total, 'roomCents', v_room);
  end if;

  update public.giftbox_orders
     set items = v_items,
         total_cents = o.total_cents + v_total,
         swap_credit_cents = 0,
         swap_status = 'picked',
         swap_done_at = now(),
         updated_at = now()
   where id = o.id;

  return jsonb_build_object('ok', true, 'added', v_added, 'addedCents', v_total, 'items', v_items, 'totalCents', o.total_cents + v_total);
end;
$$;

revoke all on function public.giftbox_remove_item(uuid, uuid, text, text, text) from public, anon, authenticated;
revoke all on function public.giftbox_swap_checkout(text, jsonb, boolean, integer) from public, anon, authenticated;
grant execute on function public.giftbox_remove_item(uuid, uuid, text, text, text) to service_role;
grant execute on function public.giftbox_swap_checkout(text, jsonb, boolean, integer) to service_role;
