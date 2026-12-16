-- Free product: also post 1 thing in the ayna Community (Ameera, Dec 14).
-- Run once in the Supabase SQL Editor. Safe to re-run.
--   * reward_campaigns.posts_required (0 = off). The live campaign gets 1.
--   * campaign_progress counts her own Community posts (not hidden by the team)
--     made since launch, and returns campaign.postsRequired and postsDone.
-- Everything else in campaign_progress is unchanged from 20261015120000.

alter table public.reward_campaigns
  add column if not exists posts_required integer not null default 0
  check (posts_required between 0 and 10);

update public.reward_campaigns set posts_required = 1 where id = 'free-product-2026';

create or replace function public.campaign_progress(p_campaign text, p_user uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  c public.reward_campaigns;
  v_verified boolean;
  v_feedback jsonb;
  v_feedback_ok integer;
  v_referrals jsonb;
  v_referrals_ok integer;
  v_posts_ok integer;
  v_claim uuid;
  v_requirements_met boolean;
  v_live boolean;
  v_inventory boolean;
  v_spins integer;
  v_last_spin uuid;
  v_landed jsonb;
  v_landed_available boolean;
  v_can_spin boolean;
begin
  select * into c from public.reward_campaigns where id = p_campaign;
  if not found then
    return jsonb_build_object('campaign', null);
  end if;

  v_live := c.is_active
    and c.starts_at is not null and c.starts_at <= now()
    and (c.ends_at is null or c.ends_at > now());

  v_verified := public.campaign_user_is_verified(p_user);

  select coalesce(jsonb_agg(jsonb_build_object(
      'key', f.question_key,
      'response', f.response,
      'charCount', f.char_count,
      'complete', f.is_complete and char_length(btrim(f.response)) >= c.feedback_min_chars,
      'updatedAt', f.updated_at
    ) order by f.question_key), '[]'::jsonb)
  into v_feedback
  from public.campaign_feedback f
  where f.campaign_id = p_campaign and f.user_id = p_user;

  -- Distinct answers only: the same text pasted twice counts once.
  select count(distinct lower(regexp_replace(btrim(f.response), '\s+', ' ', 'g')))
  into v_feedback_ok
  from public.campaign_feedback f
  where f.campaign_id = p_campaign and f.user_id = p_user
    and f.is_complete
    and char_length(btrim(f.response)) >= c.feedback_min_chars;

  select
    coalesce(jsonb_agg(jsonb_build_object(
      'label', r.label, 'joinedAt', r.joined_at, 'status', r.status, 'counts', r.counts
    )), '[]'::jsonb),
    count(*) filter (where r.counts)
  into v_referrals, v_referrals_ok
  from public.campaign_referral_rows(p_campaign, p_user) r;

  -- Community posts she wrote (any kind, not hidden by the team), from launch on.
  select count(*) into v_posts_ok
  from public.community_posts p
  where p.author_id = p_user
    -- hidden_at only exists once community_topic_privacy_2026-10-25.sql has run; read it softly.
    and (to_jsonb(p) ->> 'hidden_at') is null
    and (c.starts_at is null or p.created_at >= c.starts_at);

  select id into v_claim from public.reward_claims where campaign_id = p_campaign and user_id = p_user;

  v_requirements_met := v_verified
    and v_feedback_ok >= c.feedback_required
    and v_referrals_ok >= c.referrals_required
    and v_posts_ok >= c.posts_required;

  v_inventory := exists (select 1 from public.campaign_available_products(p_campaign));

  select count(*), (array_agg(s.id order by s.seq desc))[1]
  into v_spins, v_last_spin
  from public.reward_spins s
  where s.campaign_id = p_campaign and s.user_id = p_user;

  -- Every product she has landed on (newest first), and whether it can still be claimed.
  select
    coalesce(jsonb_agg(jsonb_build_object(
      'spinId', l.spin_id,
      'product', public.campaign_product_json(l.reward_product_id),
      'available', l.available
    ) order by l.seq desc), '[]'::jsonb),
    coalesce(bool_or(l.available), false)
  into v_landed, v_landed_available
  from (
    select distinct on (s.reward_product_id) s.reward_product_id, s.id as spin_id, s.seq,
      exists (select 1 from public.campaign_available_products(p_campaign) a where a.id = s.reward_product_id) as available
    from public.reward_spins s
    where s.campaign_id = p_campaign and s.user_id = p_user
    order by s.reward_product_id, s.seq desc
  ) l;

  -- Spins run out at max_spins, unless everything she landed on is gone.
  v_can_spin := v_inventory and (v_spins < c.max_spins or not v_landed_available);

  return jsonb_build_object(
    'campaign', jsonb_build_object(
      'id', c.id,
      'name', c.name,
      'live', v_live,
      'launched', c.starts_at is not null,
      'ended', c.ends_at is not null and c.ends_at <= now(),
      'startsAt', c.starts_at,
      'endsAt', c.ends_at,
      'feedbackRequired', c.feedback_required,
      'feedbackMinChars', c.feedback_min_chars,
      'referralsRequired', c.referrals_required,
      'postsRequired', c.posts_required,
      'maxSpins', c.max_spins
    ),
    'verified', v_verified,
    'feedback', v_feedback,
    'feedbackComplete', least(v_feedback_ok, c.feedback_required),
    'referrals', v_referrals,
    'referralsVerified', v_referrals_ok,
    'postsDone', least(v_posts_ok, c.posts_required),
    'requirementsMet', v_requirements_met,
    'eligible', v_requirements_met and v_live and v_claim is null,
    'inventoryAvailable', v_inventory,
    'spins', v_spins,
    'spinsLeft', greatest(c.max_spins - v_spins, 0),
    'canSpin', v_requirements_met and v_live and v_claim is null and v_can_spin,
    'landed', case when v_claim is null then v_landed else '[]'::jsonb end,
    'lastSpin', case when v_last_spin is null or v_claim is not null then null else jsonb_build_object(
      'spinId', v_last_spin,
      'product', (select public.campaign_product_json(s.reward_product_id) from public.reward_spins s where s.id = v_last_spin)
    ) end,
    'claim', case when v_claim is null then null else public.campaign_claim_json(v_claim) end
  );
end
$$;
