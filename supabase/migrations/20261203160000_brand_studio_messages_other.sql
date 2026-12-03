-- Brand Studio messages, Dec 3, 2026 (requested by Ameera): an "Other" message type, and editing.
-- Additive: widens the topic check and adds a nullable edited_at column. No rows change.
alter table public.brand_studio_messages drop constraint if exists brand_studio_messages_topic_check;
alter table public.brand_studio_messages add constraint brand_studio_messages_topic_check
  check (topic in ('question', 'feedback', 'product_update', 'other'));
alter table public.brand_studio_messages add column if not exists edited_at timestamptz;
