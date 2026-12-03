-- Hide O Positiv FLO PMS Complete Relief tablets: the label lists acetaminophen 500 mg
-- (with caffeine and pyrilamine), and painkillers are out of scope (founder, Nov 15 2026).
-- Source: https://opositiv.com/products/flo-pms-complete-relief-tablets (checked Nov 16 2026).
-- Row stays in the table (is_active = false). Undo: set is_active = true for the same id.
update public.product_catalog set is_active = false
where id = 'p-o-positiv-flo-pms-complete-relief-tablets-3-pack';
select id, is_active from public.product_catalog where id = 'p-o-positiv-flo-pms-complete-relief-tablets-3-pack';
