/* global process */
import { createHash } from 'node:crypto';
import { verifyUser, getServiceClient, claimEcosystemBuild } from './_usageLimit.js';
import { rateLimit } from './_rateLimit.js';
import { proFeatureRules } from './_proFeatures.js';
import { verifyAppTransactions } from './_proApple.js';
import { PRO_FLOW_V2, PRO_PRICES, PRO_TRIAL_DAYS, proConfig, proStatus, proStripe, syncProSubscription } from './_pro.js';
import { PLAY_TOKEN_PATTERN, playConfigured, playTokenMetadata } from './_playExternal.js';

function isAdminUser(user) {
  const email = String(user?.email || '').trim().toLowerCase();
  if (!email) return false;
  const allowed = String(process.env.ADMIN_EMAILS || '')
    .split(',')
    .map(value => value.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(email);
}

const TRIAL_DAYS = PRO_TRIAL_DAYS; // Nov 16 (founder): 14 days, not 7. Nov 28: card on file, like the app.

// One free trial per ayna account, ever: not if she used the old no-card trial or the app's trial (pro_trials),
// or ever had a website subscription or purchase.
async function trialEligible(admin, userId) {
  const checks = await Promise.all([
    admin.from('pro_trials').select('user_id').eq('user_id', userId).maybeSingle(),
    admin.from('pro_subscriptions').select('subscription_id').eq('user_id', userId).limit(1),
    admin.from('pro_purchases').select('session_id').eq('user_id', userId).limit(1),
  ]);
  if (checks.some((c) => c.error)) return false;
  return !checks[0].data && !(checks[1].data || []).length && !(checks[2].data || []).length;
}
const money = (cents) => `$${(cents / 100).toFixed(2)}`;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method === 'GET' && req.query?.action === 'features') {
    try { return res.status(200).json(await proFeatureRules(getServiceClient())); }
    catch { return res.status(503).json({ error: 'pro_temporarily_unavailable' }); }
  }

  // Android (Dec 6): Google Play opens this link (ayna's own domain, as the external content links program
  // expects), and it forwards to that checkout. Only open checkouts started from the Android app's Play link.
  if (req.method === 'GET' && req.query?.action === 'go') {
    const sessionId = String(req.query.s || '');
    if (!/^cs_(live|test)_[A-Za-z0-9]{10,200}$/.test(sessionId)) return res.status(400).json({ error: 'invalid_link' });
    try {
      const session = await proStripe().checkout.sessions.retrieve(sessionId);
      if (session.metadata?.flow !== PRO_FLOW_V2 || session.metadata?.gp !== '1' || session.status !== 'open' || !session.url) {
        res.setHeader('Location', `${proConfig().origin}/pro`);
        return res.status(302).end();
      }
      res.setHeader('Location', session.url);
      return res.status(302).end();
    } catch { return res.status(503).json({ error: 'pro_temporarily_unavailable' }); }
  }

  if (!['GET', 'POST'].includes(req.method)) return res.status(405).json({ error: 'method_not_allowed' });

  const { user, admin, error } = await verifyUser(req);
  if (!user) return res.status(error === 'server_misconfigured' ? 503 : 401).json({ error: 'sign_in_required' });

  try {
    let config;
    try { config = proConfig(); } catch { config = { enabled: false }; }
    const legacyPremium = user?.app_metadata?.is_premium === true;
    // One retry: a single slow database reply should not lock a member out (Nov 9). A staff
    // grant on the account itself still counts if the ledger can't be read at all.
    let status;
    try { status = await proStatus(admin, user.id); }
    catch {
      try { status = await proStatus(admin, user.id); }
      catch (e) { if (!legacyPremium || req.method !== 'GET') throw e; status = { active: false, hasPurchase: false, launchAt: null, termEndsAt: null, temporaryUntil: null }; }
    }
    const isAdmin = isAdminUser(user);
    // Founder, Nov 11: team admins (ADMIN_EMAILS) always have every Pro feature.
    const active = legacyPremium || status.active || isAdmin;
    // Kept for older pages: "can she buy Pro on the website right now?"
    const offerOpen = config.enabled === true;

    if (req.method === 'GET') {
      // Which Read this week's free allowance went to (null if unused), so a
      // free account can choose its one Read knowingly instead of spending it
      // on whatever it opens first. Gates off or Pro: nothing to choose.
      let gates = true;
      let weeklyRead = null;
      try { gates = (await proFeatureRules(admin)).enabled !== false; } catch { gates = true; }
      if (gates && !active) {
        const now = new Date();
        const monday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - ((now.getUTCDay() + 6) % 7)));
        try {
          const { data } = await admin.from('pro_weekly_reads').select('read_id')
            .eq('user_id', user.id).eq('week_start', monday.toISOString().slice(0, 10)).maybeSingle();
          weeklyRead = data?.read_id || null;
        } catch { weeklyRead = null; }
      }
      // Is this month's free quiz retake still open? (Read only, nothing is claimed.) Lets the app and
      // website lock a retake before the quiz starts instead of after she answers everything.
      let quizRetakeOpen = true;
      if (gates && !active) {
        try {
          const now = new Date();
          const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
          const { count: builds } = await admin.from('user_ecosystem_builds').select('build_id', { count: 'exact', head: true }).eq('user_id', user.id);
          if (builds) {
            const { count: used } = await admin.from('user_ecosystem_builds').select('build_id', { count: 'exact', head: true })
              .eq('user_id', user.id).eq('is_initial', false).gte('created_at', monthStart);
            quizRetakeOpen = (used || 0) < 1;
          }
        } catch { quizRetakeOpen = true; }
      }
      // Has she used her free week? (Read only.) A missing table means "not offered yet".
      let trialAvailable = false;
      if (!active) {
        try { trialAvailable = await trialEligible(admin, user.id); } catch { trialAvailable = false; }
      }
      // In the website free trial right now (Nov 28)? The Pro page says when it ends and that canceling before then costs nothing.
      let trialing = false;
      try {
        const { data: t } = await admin.from('pro_subscriptions').select('subscription_id').eq('user_id', user.id).eq('status', 'trialing').limit(1);
        trialing = Boolean((t || []).length);
      } catch { trialing = false; }
      return res.status(200).json({
        ...status,
        active,
        trialing,
        gates,
        trialAvailable,
        trialDays: TRIAL_DAYS,
        weeklyRead,
        quizRetakeOpen,
        // Staff grants do not expire with a separate paid purchase.
        accessExpiresAt: legacyPremium ? null : (Math.max(Date.parse(status.termEndsAt) || 0, Date.parse(status.temporaryUntil) || 0, Date.parse(status.appleExpiresAt) || 0) || null),
        offerOpen,
        isAdmin,
        plans: Object.entries(PRO_PRICES).map(([id, plan]) => ({ id, amount: plan.amount, interval: plan.interval })),
      });
    }

    let body;
    try { body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {}); }
    catch { return res.status(400).json({ error: 'invalid_request' }); }

    if (body.action === 'read') {
      const rules = await proFeatureRules(admin);
      if (!rules.enabled) return res.status(200).json({ allowed: true });
      if (!String(body.readId || '').trim()) return res.status(400).json({ error: 'invalid_read' });
      // Free accounts may claim one Read per UTC week. Reopening that same Read
      // remains allowed for the rest of the week; Pro is unlimited. The RPC is
      // atomic, so two tabs cannot both claim a different first Read.
      const { data, error: readError } = await admin.rpc('pro_claim_read', {
        p_user_id: user.id,
        p_read_id: String(body.readId).trim(),
        p_unlimited: active,
      });
      if (readError) throw new Error('Read allowance unavailable');
      return res.status(200).json({ allowed: data === true, active });
    }

    if (body.action === 'quiz_retake') {
      // The app's quiz retake (it builds matches on the phone, so it never
      // reaches /api/llm-recommendations, which is where the website claims
      // its monthly retake). Same claim, same table: Free 1 a month, Pro
      // unlimited (claim_ecosystem_build checks pro_access_status itself).
      const rules = await proFeatureRules(admin);
      if (!rules.enabled) return res.status(200).json({ allowed: true });
      const buildId = String(body.buildId || '').trim().slice(0, 200);
      if (!buildId) return res.status(400).json({ error: 'missing_build_id' });
      const claim = await claimEcosystemBuild(admin, user.id, buildId);
      return res.status(200).json({ allowed: claim.allowed, used: claim.used, limit: claim.limit });
    }

    if (body.action === 'feature_gates_set') {
      if (!isAdmin) return res.status(403).json({ error: 'forbidden' });
      if (typeof body.enabled !== 'boolean') return res.status(400).json({ error: 'invalid_enabled' });
      const { error: rulesError } = await admin
        .from('pro_feature_rules')
        .update({ enabled: body.enabled })
        .eq('id', true);
      if (rulesError) throw new Error('Pro feature gate update failed');
      const rules = await proFeatureRules(admin);
      console.info('[pro] feature gates updated', { enabled: rules.enabled, admin: user.email });
      return res.status(200).json(rules);
    }

    // ayna Pro bought in the iPhone app (Apple in-app purchase, Nov 25). The app sends Apple's signed
    // transactions; each is verified against Apple's certificate chain before it counts.
    if (body.action === 'apple_verify') {
      const list = Array.isArray(body.transactions) ? body.transactions : [body.jws];
      const results = await verifyAppTransactions(admin, user.id, list);
      let next = status;
      try { next = await proStatus(admin, user.id); } catch { /* the save already happened; status catches up */ }
      // ok = safe for the app to finish the transaction with Apple ('trial_used': her account already had its trial).
      return res.status(200).json({ ok: results.some((r) => ['saved', 'kept', 'trial_used'].includes(r.result)), results, active: legacyPremium || next.active || isAdmin });
    }

    // Nov 16 to Nov 28: a no-card free week. Nov 28 (founder): the website's trial is now the app's, with a card
    // on file, started in checkout. Trials already running end on their own date.
    if (body.action === 'start_trial') return res.status(200).json({ started: false, reason: 'checkout' });

    if (body.action === 'focus_grant' || body.action === 'focus_revoke') {
      if (!isAdmin) return res.status(403).json({ error: 'forbidden' });
      // Focus group (Nov 11): enroll by email or account ID, for up to a week (Puloma's 1-week wearables trial).
      let userId = String(body.userId || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      if (!userId && email) {
        for (let page = 1; page <= 10 && !userId; page += 1) {
          const { data: list, error: listError } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
          if (listError) throw new Error('User lookup failed');
          const found = (list?.users || []).find((u) => String(u.email || '').toLowerCase() === email);
          if (found) userId = found.id;
          if ((list?.users || []).length < 1000) break;
        }
        if (!userId) return res.status(404).json({ error: 'user_not_found' });
      }
      if (!/^[0-9a-f-]{36}$/i.test(userId)) return res.status(400).json({ error: 'invalid_user' });
      body.userId = userId;
      const minutes = Math.min(Math.max(Number(body.minutes) || 60, 1), 7 * 24 * 60);
      const expiresAt = body.action === 'focus_revoke'
        ? new Date().toISOString()
        : new Date(Date.now() + minutes * 60000).toISOString();
      const { error: grantError } = await admin.from('pro_focus_grants').upsert({ user_id: body.userId, expires_at: expiresAt }, { onConflict: 'user_id' });
      if (grantError) throw new Error('Focus grant failed');
      return res.status(200).json({ expiresAt, userId });
    }

    if (body.action === 'cancel_renewal') {
      const { data, error: subscriptionError } = await admin.from('pro_subscriptions').select('subscription_id').eq('user_id', user.id);
      if (subscriptionError) throw new Error('Subscription unavailable');
      const stripe = proStripe();
      for (const row of data || []) {
        const sub = await stripe.subscriptions.retrieve(row.subscription_id);
        if (!['canceled', 'incomplete_expired'].includes(sub.status)) {
          await stripe.subscriptions.update(sub.id, { cancel_at_period_end: true });
        }
        await syncProSubscription(stripe, admin, sub.id);
      }
      return res.status(200).json({ canceled: true });
    }

    if (!config.enabled) return res.status(503).json({ error: 'pro_temporarily_unavailable' });
    // A running no-card trial or a staff grant doesn't block subscribing; a purchase (website or app) does.
    if (status.hasPurchase || legacyPremium) return res.status(409).json({ error: 'already_pro' });

    const limit = await rateLimit(`pro:checkout:${user.id}`, { max: 5, windowSec: 600 });
    if (!limit.ok) return res.status(429).json({ error: 'try_again_later' });
    if (!Object.hasOwn(PRO_PRICES, body.plan)) return res.status(400).json({ error: 'invalid_plan' });
    if (!/^[0-9a-f-]{36}$/i.test(body.requestId || '')) return res.status(400).json({ error: 'invalid_request_id' });
    // Android app, Google Play external content links (Dec 6): the Play token must be reportable.
    let play = null;
    if (body.playToken !== undefined) {
      if (typeof body.playToken !== 'string' || !PLAY_TOKEN_PATTERN.test(body.playToken)) return res.status(400).json({ error: 'invalid_play_token' });
      if (!playConfigured()) return res.status(503).json({ error: 'pro_temporarily_unavailable' });
      play = playTokenMetadata(body.playToken);
    }
    // A live website subscription she canceled but that hasn't ended yet still counts as Pro (active above).
    const { data: liveSubs, error: subsError } = await admin.from('pro_subscriptions').select('subscription_id')
      .eq('user_id', user.id).in('status', ['trialing', 'active', 'past_due']).limit(1);
    if (subsError) throw new Error('Subscription lookup failed');
    if ((liveSubs || []).length) return res.status(409).json({ error: 'already_pro' });

    const stripe = proStripe();
    const price = PRO_PRICES[body.plan];
    const trial = await trialEligible(admin, user.id);
    const per = body.plan === 'year' ? 'year' : 'month';
    const trialEnds = new Date(Date.now() + TRIAL_DAYS * 864e5).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{
        price_data: { currency: 'usd', product: config.product, unit_amount: price.amount, recurring: { interval: price.interval } },
        quantity: 1,
      }],
      payment_method_collection: 'always',
      client_reference_id: user.id,
      metadata: { flow: PRO_FLOW_V2, user_id: user.id, plan: body.plan, trial: trial ? '1' : '0', ...(play ? { gp: '1' } : {}) },
      subscription_data: {
        ...(trial ? { trial_period_days: TRIAL_DAYS, trial_settings: { end_behavior: { missing_payment_method: 'cancel' } } } : {}),
        metadata: { flow: PRO_FLOW_V2, user_id: user.id, plan: body.plan, ...(play || {}) },
      },
      integration_identifier: `ayna_pro_${createHash('sha256').update(body.requestId).digest().subarray(0, 8).reduce((s, b) => s + String.fromCharCode(97 + b % 26), '')}`,
      success_url: `${config.origin}/pro?checkout=success`,
      cancel_url: `${config.origin}/pro?checkout=canceled`,
      custom_text: {
        submit: {
          message: trial
            ? `${TRIAL_DAYS} days free, then ${money(price.amount)}/${per}. You won't be charged today. Renews automatically unless you cancel before ${trialEnds}. Cancel anytime in your ayna account.`
            : `Charged ${money(price.amount)} today, then every ${per} until you cancel. Cancel anytime in your ayna account.`,
        },
      },
    }, { idempotencyKey: `pro2:${user.id}:${body.plan}:${body.requestId}` });

    if (play) return res.status(200).json({ url: session.url, link: `https://www.aynahealth.co/api/pro?action=go&s=${encodeURIComponent(session.id)}` });
    return res.status(200).json({ url: session.url });
  } catch (e) {
    console.error('[pro] request failed', {
      type: e?.type || e?.name,
      code: e?.code || e?.raw?.code || null,
      statusCode: e?.statusCode || e?.raw?.statusCode || null,
      param: e?.param || e?.raw?.param || null,
      requestId: e?.requestId || e?.raw?.requestId || null,
      message: e?.message || e?.raw?.message || null,
    });
    return res.status(503).json({ error: 'pro_temporarily_unavailable' });
  }
}