import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './gift-box.css';
import { cartTotal, loadSwap, money, swapCheckout } from './giftBoxClient';
import { Sheet, Tile } from './GiftBoxParts.jsx';

/**
 * /gift/swap/<link>: something the winner picked ran out (an admin marked it
 * "don't have it", or it sold out). They pick something else with the room
 * left under their limit, or say "I'm ok" and we ship the rest as is.
 * ?ok=1 (the email's "I'm ok" button) opens that confirmation straight away.
 * The server re-checks prices, room and the one-answer rule (api/giftbox.js).
 */

const LINK_MESSAGES = {
  invalid_link: { title: "This link doesn't work", body: 'Check you opened the full link from your email. If it still doesn’t work, reply to that email and we’ll sort it out.' },
  already_used: { title: 'You’re all set', body: 'We already have your answer. We’ll email you when your box ships.' },
  closed: { title: 'This order is closed', body: 'It already shipped or was canceled, so nothing can change now. Reply to your email if you have questions.' },
};

const label = (it) => [it.brand, it.name].filter(Boolean).join(' · ');

export default function GiftSwapPage({ swap }) {
  const [state, setState] = useState({ status: 'loading' });
  const [cart, setCart] = useState({});
  const [category, setCategory] = useState('');
  const [detail, setDetail] = useState(null);
  const [confirm, setConfirm] = useState(() => (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('ok') === '1' ? 'keep' : null));
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [done, setDone] = useState(null);

  const load = useCallback(() => loadSwap(swap).then(
    (data) => setState({ status: 'ready', ...data }),
    (err) => setState({ status: 'link', code: LINK_MESSAGES[err.code] ? err.code : 'error' }),
  ), [swap]);
  useEffect(() => { load(); }, [load]);

  const products = useMemo(() => state.products || [], [state.products]);
  const room = state.roomCents || 0;
  const total = cartTotal(cart, products);
  const left = room - total;
  const lines = products.filter((p) => cart[p.id]);
  const count = lines.reduce((n, p) => n + cart[p.id], 0);
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];
  const shown = category ? products.filter((p) => p.category === category) : products;
  const inBox = (id) => (state.items || []).filter((it) => it.id === id).reduce((n, it) => n + (it.qty || 1), 0);

  const canAdd = (p) => inBox(p.id) + (cart[p.id] || 0) < p.maxPerOrder && p.priceCents <= left;
  const add = (p) => { if (canAdd(p)) setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 })); };
  const removeOne = (p) => setCart((c) => {
    const next = { ...c };
    if ((next[p.id] || 0) > 1) next[p.id] -= 1; else delete next[p.id];
    return next;
  });

  const submit = async (keep) => {
    setSubmitError('');
    setSubmitting(true);
    try {
      const seen = (state.removed || []).length;
      const r = await swapCheckout(swap, keep ? { keep: true, seen } : { seen, items: lines.map((p) => ({ id: p.id, qty: cart[p.id] })) });
      setDone(r);
      setConfirm(null);
      window.scrollTo?.({ top: 0 });
    } catch (err) {
      if (err.code === 'over_budget') setSubmitError(`That's over the ${money(room)} you have. Take something out and try again.`);
      else if (err.code === 'changed') { setSubmitError('Something else in your box just ran out, so we refreshed it. Take a look and answer again.'); setConfirm(null); setCart({}); load(); }
      else if (err.code === 'unavailable' || err.code === 'too_many') { setSubmitError('Something you picked was just taken off the list. Pick again.'); setCart({}); load(); }
      else if (LINK_MESSAGES[err.code]) { setConfirm(null); setState({ status: 'link', code: err.code }); }
      else setSubmitError('That didn’t go through. Check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (state.status === 'loading') return <main className="gb ay-container"><p className="ay-meta gb-pad">Loading…</p></main>;
  if (state.status === 'link') {
    const msg = LINK_MESSAGES[state.code] || { title: 'Something went wrong', body: 'Refresh the page to try again.' };
    return <main className="gb ay-container gb-pad"><h1 className="ay-h2">{msg.title}</h1><p className="ay-meta">{msg.body}</p></main>;
  }

  if (done) {
    return (
      <main className="gb">
        <header className="ay-pagehead ay-band ay-band--pink gb-head">
          <div className="ay-container">
            <h1 className="ay-h1">{done.kept ? 'Got it, we’ll ship the rest' : 'Added to your box'}</h1>
            <p>We’ll email you when it ships.</p>
          </div>
        </header>
        <div className="ay-container">
          <h2 className="gb-subhead">Your box</h2>
          <ul className="gb-lines">
            {(done.items || []).map((it) => (
              <li key={it.id}><span>{label(it)}{it.qty > 1 ? ` × ${it.qty}` : ''}</span><b className="ay-num">{money(it.priceCents * it.qty)}</b></li>
            ))}
          </ul>
        </div>
      </main>
    );
  }

  const removed = state.removed || [];
  return (
    <main className="gb">
      <header className="ay-pagehead ay-band ay-band--pink gb-head">
        <div className="ay-container">
          <h1 className="ay-h1">{state.firstName ? `${state.firstName}, pick` : 'Pick'} something else</h1>
          <p>We ran out of {removed.length === 1 ? 'one of your picks' : 'some of your picks'}. You have {money(room)} to spend, or we can ship the rest as is.</p>
        </div>
      </header>

      <div className="ay-container">
        <div className="ay-group is-padded gb-swapbox">
          <h2 className="gb-subhead">Your box</h2>
          {submitError && !confirm ? <p className="gb-swapnote" role="alert">{submitError}</p> : null}
          <ul className="gb-lines">
            {removed.map((it) => (
              <li key={`x-${it.id}`} className="gb-lines__gone"><span>{label(it)}{it.qty > 1 ? ` × ${it.qty}` : ''}</span><b className="ay-num">Ran out</b></li>
            ))}
            {(state.items || []).map((it) => (
              <li key={it.id}><span>{label(it)}{it.qty > 1 ? ` × ${it.qty}` : ''}</span><b className="ay-num">{money(it.priceCents * it.qty)}</b></li>
            ))}
          </ul>
          <div className="gb-linkrow__actions">
            <button type="button" className="ay-btn ay-btn--secondary" onClick={() => setConfirm('keep')}>I’m ok, ship the rest</button>
          </div>
        </div>

        <div className="gb-bar">
          <p className="gb-bar__status">
            <b className="ay-num">{money(left)}</b> left of {money(room)}
            {count ? <span> · {count} item{count === 1 ? '' : 's'}</span> : null}
          </p>
          <div className="gb-meter" role="progressbar" aria-label="Amount used" aria-valuemin={0} aria-valuemax={room} aria-valuenow={total}>
            <i style={{ width: `${room ? Math.min(100, (total / room) * 100) : 0}%` }} />
          </div>
          <button type="button" className="ay-btn ay-btn--primary" disabled={!count} onClick={() => setConfirm('add')}>
            Add to my box{count ? ` (${count})` : ''}
          </button>
        </div>

        {categories.length > 1 ? (
          <div className="ay-chip-row gb-chips" role="group" aria-label="Filter by category">
            <button type="button" className="ay-chip" aria-pressed={!category} onClick={() => setCategory('')}>All</button>
            {categories.map((c) => (
              <button key={c} type="button" className="ay-chip" aria-pressed={category === c} onClick={() => setCategory(category === c ? '' : c)}>{c}</button>
            ))}
          </div>
        ) : null}

        <ul className="ay-product-grid gb-grid">
          {shown.map((p) => {
            const inCart = cart[p.id] || 0;
            const blocked = !inCart && !canAdd(p);
            return (
              <li key={p.id} className="ay-product-card">
                <button type="button" className="ay-product-card__link gb-cardbtn" onClick={() => setDetail(p)}>
                  <Tile product={p} />
                  <div className="ay-product-card__body">
                    {p.brand ? <span className="ay-product-card__brand">{p.brand}</span> : null}
                    <span className="ay-product-card__name">{p.name}</span>
                    {p.notes ? <span className="gb-notes">{p.notes}</span> : null}
                    <span className="ay-product-card__price">{money(p.priceCents)}</span>
                  </div>
                </button>
                <div className="gb-add">
                  {inCart ? (
                    <div className="gb-qty" aria-label={`${p.name} picked`}>
                      <button type="button" onClick={() => removeOne(p)} aria-label={inCart > 1 ? 'One fewer' : 'Remove'}>−</button>
                      <span className="ay-num">{inCart}</span>
                      <button type="button" onClick={() => add(p)} disabled={!canAdd(p)} aria-label="One more">+</button>
                    </div>
                  ) : (
                    <button type="button" className="ay-btn ay-btn--secondary ay-btn--block" disabled={blocked} onClick={() => add(p)}>
                      {blocked ? (p.priceCents > left ? 'Over what you have' : 'Already in your box') : 'Add'}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {detail ? (
        <Sheet label={detail.brand || 'Product'} onClose={() => setDetail(null)}>
          <div className="gb-detail">
            <Tile product={detail} />
            <h2 className="ay-sheet__title">{detail.name}</h2>
            <p className="ay-sheet__sub ay-num">{money(detail.priceCents)}</p>
            {detail.notes ? <p className="gb-detail__notes">{detail.notes}</p> : null}
            {detail.productUrl ? <a className="ay-btn ay-btn--text" href={detail.productUrl} target="_blank" rel="noopener noreferrer">More about it</a> : null}
          </div>
          <div className="ay-sheet__actions">
            {cart[detail.id] ? <button type="button" className="ay-btn ay-btn--secondary" onClick={() => removeOne(detail)}>Remove one</button> : null}
            <button type="button" className="ay-btn ay-btn--primary" disabled={!canAdd(detail)} onClick={() => { add(detail); setDetail(null); }}>
              {canAdd(detail) ? 'Pick this' : (detail.priceCents > left ? 'Over what you have' : 'Already in your box')}
            </button>
          </div>
        </Sheet>
      ) : null}

      {confirm === 'add' ? (
        <Sheet label="Add to my box" onClose={() => !submitting && setConfirm(null)}>
          <h2 className="ay-sheet__title">Add these to your box?</h2>
          <ul className="gb-lines">
            {lines.map((p) => (
              <li key={p.id}>
                <span>{p.name}{cart[p.id] > 1 ? ` × ${cart[p.id]}` : ''}</span>
                <b className="ay-num">{money(p.priceCents * cart[p.id])}</b>
                <button type="button" className="ay-btn ay-btn--text" onClick={() => removeOne(p)}>Remove</button>
              </li>
            ))}
            <li className="gb-lines__total"><span>Total</span><b className="ay-num">{money(total)}</b><span className="gb-free">You pay $0</span></li>
          </ul>
          <p className="ay-sheet__note gb-once">We ship to the same address. You can answer once.</p>
          {submitError ? <p className="gb-fielderr" role="alert">{submitError}</p> : null}
          <div className="ay-sheet__actions">
            <button type="button" className="ay-btn ay-btn--primary" disabled={submitting || !lines.length} onClick={() => submit(false)}>
              {submitting ? 'Adding…' : 'Add to my box'}
            </button>
          </div>
        </Sheet>
      ) : null}

      {confirm === 'keep' ? (
        <Sheet label="Ship the rest" onClose={() => !submitting && setConfirm(null)}>
          <h2 className="ay-sheet__title">Ship the rest as is?</h2>
          <p className="ay-sheet__sub">We’ll send what’s still in your box and skip the replacement.</p>
          {submitError ? <p className="gb-fielderr" role="alert">{submitError}</p> : null}
          <div className="ay-sheet__actions">
            <button type="button" className="ay-btn ay-btn--secondary" disabled={submitting} onClick={() => setConfirm(null)}>Pick something instead</button>
            <button type="button" className="ay-btn ay-btn--primary" disabled={submitting} onClick={() => submit(true)}>
              {submitting ? 'Saving…' : 'Yes, ship the rest'}
            </button>
          </div>
        </Sheet>
      ) : null}
    </main>
  );
}
