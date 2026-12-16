import React from 'react';
import './devCommunityCss.js';

/* Dev-only: sample Community posts in the real post markup (same classes as CommunityScreen renderPost), to design
   the feed without live data. */
const POSTS = [
  { id: 1, who: 'Maya', handle: 'maya_k', time: '2h', title: 'The heating pad changed my first day.', body: 'I used to just lie there. Now I put it on before the cramps peak and I can actually work from bed. Anyone else use it with the TENS pod?', helpful: 12, replies: 4, topic: 'Period pain' },
  { id: 2, who: 'Priya', handle: 'priya.s', time: '5h', title: 'My new cup setup', body: 'Took three cycles to get the fold right but worth it.', photos: ['/products/catalog/p-saalt-cup.webp'], helpful: 31, replies: 9, topic: 'Periods' },
  { id: 3, who: 'Anonymous', anon: true, time: '1d', kind: 'question', title: 'Is it normal to sleep worse the week before your period?', body: 'My watch says I lose almost an hour. Does anything help?', helpful: 7, replies: 0, topic: 'Sleep' },
  { id: 4, who: 'Jess', handle: 'jessruns', time: '2d', title: 'Restock haul', body: 'All three for under $40.', photos: ['/products/catalog/p-thermacare.webp', '/products/catalog/p-flo-gummies.webp', '/products/catalog/p-cora-disc.webp'], helpful: 18, replies: 2, topic: 'Shopping' },
];
const Icon = ({ d }) => <svg className="am-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const HEART = 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z';
const COMMENT = 'M4 5h16v11H8l-4 4z';
const SHARE = 'M12 15V4M8 8l4-4 4 4M6 12v7h12v-7';
const SAVE = 'M7 4h10v16l-5-4-5 4z';

export default function DevCommunity() {
  return (
    <div className="ayna-mobile" style={{ minHeight: '100dvh' }}>
      <div className="am-screen"><div className="am-scroll"><div className="am-feed">
        {POSTS.map((p, i) => (
          <article key={p.id} className={`am-note ay-postcard is-${p.kind || 'post'}`} style={{ '--i': i }} data-kind={p.kind || 'post'}>
            <div className="am-note-head">
              <span className={`am-avatar am-face is-${p.anon ? 'anon' : 'rose'}`} aria-hidden="true"><b style={{ display: 'grid', placeItems: 'center', width: '100%', height: '100%', fontWeight: 800 }}>{p.who[0]}</b></span>
              <div className="am-note-who">
                <span className="am-author-line">{p.anon ? <strong>{p.who}</strong> : <button type="button">{p.who}</button>}{p.handle && <span className="am-handle">@{p.handle}</span>}</span>
                <small><time>{p.time}</time></small>
              </div>
              <div className="am-post-menu-wrap"><button type="button" className="am-post-more" aria-label="More"><Icon d="M5 12h.01M12 12h.01M19 12h.01" /></button></div>
            </div>
            <div className="ay-postcard__tags">
              {p.kind === 'question' && <span className="ay-postcard__pill is-question">Question</span>}
              <span className="ay-postcard__topic">{p.topic}</span>
              {p.kind === 'question' && <span className="ay-postcard__status is-open">Needs answers</span>}
            </div>
            <h3 className="ay-postcard__title"><button type="button">{p.title}</button></h3>
            <button type="button" className={`am-note-body${p.body.length > 80 ? ' is-clamped' : ''}`}>{p.body}</button>{p.body.length > 80 && <button type="button" className="am-readmore">Read more</button>}
            {p.photos && <div className={`am-polaroids n-${Math.min(p.photos.length, 4)}`}>{p.photos.map((src, k) => <button type="button" key={src} className="am-polaroid" aria-label={`Photo ${k + 1}`}><img src={src} alt="" /></button>)}</div>}
            <div className="am-note-actions">
              <button type="button" className="am-act-like" aria-pressed={i === 1}><Icon d={HEART} /><span>Helpful<b>{p.helpful}</b></span></button>
              <button type="button"><Icon d={COMMENT} /><span>{p.kind === 'question' ? 'Answer' : 'Reply'}{p.replies ? <b>{p.replies}</b> : null}</span></button>
              <button type="button" aria-label="Share"><Icon d={SHARE} /></button>
              <button type="button" className="am-act-save" aria-label="Save"><Icon d={SAVE} /></button>
            </div>
          </article>
        ))}
      </div></div></div>
    </div>
  );
}
