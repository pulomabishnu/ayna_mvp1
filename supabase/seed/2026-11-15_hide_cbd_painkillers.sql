-- Hide CBD products and painkillers (founder, Nov 15 2026: "drop CBD and NSAIDs").
-- Rows stay in the table (is_active = false), nothing is deleted.
-- Undo: update public.product_catalog set is_active = true where id in (...same ids...);
update public.product_catalog set is_active = false
where id in (
  'p-foria-awaken-arousal-oil-with-cbd-30-ml',          -- CBD
  'p-vella-pleasurewave-arousal-lotion-with-lptv1',     -- CBD
  'p-vella-pleasurewave-arousal-lotion-with-lptv1-2',   -- CBD
  'disc-excedrin-cramp-relief-tablets',                 -- acetaminophen painkiller
  'disc-pamprin-pamprin-max'                            -- acetaminophen painkiller
);
select id, is_active from public.product_catalog where id in ('p-foria-awaken-arousal-oil-with-cbd-30-ml','p-vella-pleasurewave-arousal-lotion-with-lptv1','p-vella-pleasurewave-arousal-lotion-with-lptv1-2','disc-excedrin-cramp-relief-tablets','disc-pamprin-pamprin-max');
