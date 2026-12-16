-- Nov 25 (founder): notification categories she can turn off in Settings, all on by default; ayna's sounds on/off;
-- discreet previews (no health details on the Lock Screen), on by default. Categories: src/utils/notifyCategories.js.
-- Idempotent; drops nothing.
alter table public.notification_preferences add column if not exists categories jsonb not null default '{}'::jsonb;
alter table public.notification_preferences add column if not exists sounds_enabled boolean not null default true;
alter table public.notification_preferences add column if not exists discreet_enabled boolean not null default true;
