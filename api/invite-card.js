/* global Buffer */
/**
 * GET /api/invite-card?ref=CODE: the 1200x630 picture iMessage, Instagram and WhatsApp show for an invite
 * link (Dec 15, Ameera: "can it be their pfp, like {name} is inviting you to your new one-stop shop for
 * women's health, or something cuter"). Her Community photo in a pink sticker ring, "Maya invited you to
 * ayna". No profile or no photo: her initial, or a generic card. Brand colors only.
 */
import React from 'react';
import { ImageResponse } from '@vercel/og';
import { codeFromQuery, findInviter } from './_inviteProfile.js';

const ESP = '#3e2723';
const BUT = '#ffedac';
const PINK = '#f7badd';
const h = React.createElement;

async function font(origin, file) {
  const r = await fetch(`${origin}/og/fonts/${file}`);
  if (!r.ok) throw new Error(`font ${file} ${r.status}`);
  return r.arrayBuffer();
}

const spark = (style) => h('svg', { width: 34, height: 34, viewBox: '0 0 24 24', style: { position: 'absolute', ...style } },
  h('path', { d: 'M12 1c.8 5.6 2.4 7.2 8 8-5.6.8-7.2 2.4-8 8-.8-5.6-2.4-7.2-8-8 5.6-.8 7.2-2.4 8-8z', fill: BUT }));

export function inviteCardTree({ name = '', avatar = '' } = {}) {
  const who = name || 'Your friend';
  const initial = (name.replace(/^@/, '')[0] || 'a').toUpperCase();
  const face = avatar
    ? h('img', { src: avatar, width: 280, height: 280, style: { width: 280, height: 280, borderRadius: 140, objectFit: 'cover' } })
    : name
      ? h('div', { style: { width: 280, height: 280, borderRadius: 140, background: PINK, color: ESP, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 150, fontFamily: 'ayna' } }, initial)
      : h('div', { style: { width: 280, height: 280, borderRadius: 140, background: PINK, display: 'flex', alignItems: 'center', justifyContent: 'center' } },
        h('svg', { width: 150, height: 138, viewBox: '0 0 100 92' }, h('path', { d: 'M50 90S4 62 4 30C4 14 16 3 30 3c9 0 16 5 20 12C54 8 61 3 70 3c14 0 26 11 26 27 0 32-46 60-46 60z', fill: BUT, stroke: ESP, strokeWidth: 5 })));
  return h('div', { style: { width: 1200, height: 630, display: 'flex', background: ESP, position: 'relative', fontFamily: 'Figtree' } },
    // left: her photo as a sticker
    h('div', { style: { width: 470, height: 630, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' } },
      h('div', { style: { width: 340, height: 340, borderRadius: 170, background: PINK, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-4deg)', boxShadow: `10px 10px 0 ${BUT}` } },
        h('div', { style: { width: 300, height: 300, borderRadius: 150, background: BUT, display: 'flex', alignItems: 'center', justifyContent: 'center' } }, face)),
      h('div', { style: { position: 'absolute', right: 70, top: 120, padding: '10px 22px', borderRadius: 999, background: BUT, color: ESP, fontSize: 30, fontWeight: 800, transform: 'rotate(8deg)', display: 'flex' } }, 'hi bestie'),
      spark({ left: 60, top: 110 }), spark({ left: 90, bottom: 120, width: 24, height: 24 }), spark({ right: 60, bottom: 150, width: 26, height: 26 })),
    // right: the words
    h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingRight: 70 } },
      h('div', { style: { color: PINK, fontSize: 40, fontFamily: 'ayna', marginBottom: 18, display: 'flex' } }, 'ayna'),
      h('div', { style: { color: BUT, fontSize: who.length <= 6 ? 74 : who.length <= 9 ? 64 : who.length <= 12 ? 54 : 46, fontFamily: 'ayna', lineHeight: 1.05, display: 'flex' } }, `${who} invited you`),
      h('div', { style: { color: PINK, fontSize: 74, fontFamily: 'ayna', lineHeight: 1.05, marginBottom: 26, display: 'flex' } }, 'to ayna'),
      h('div', { style: { color: BUT, fontSize: 32, fontWeight: 500, lineHeight: 1.3, maxWidth: 620, marginBottom: 30, display: 'flex' } }, 'Your new one-stop spot for women’s health products, matched to you.'),
      h('div', { style: { alignSelf: 'flex-start', padding: '14px 30px', borderRadius: 999, background: PINK, color: ESP, fontSize: 30, fontWeight: 800, boxShadow: `5px 5px 0 ${BUT}`, display: 'flex' } }, 'Take the free 1-minute quiz')),
    // pink wave along the bottom
    h('svg', { width: 1200, height: 40, viewBox: '0 0 1200 40', style: { position: 'absolute', left: 0, bottom: 0 } },
      h('path', { d: 'M0 22 Q 75 2 150 22 T 300 22 T 450 22 T 600 22 T 750 22 T 900 22 T 1050 22 T 1200 22 V40 H0 Z', fill: PINK })));
}

export default async function handler(req, res) {
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const origin = `${proto}://${req.headers.host}`;
  const code = codeFromQuery(new URL(req.url, origin).searchParams.get('ref'));
  try {
    const inviter = await findInviter(code);
    const [display, fig5, fig8] = await Promise.all([font(origin, 'ayna-display-700.ttf'), font(origin, 'figtree-500.ttf'), font(origin, 'figtree-800.ttf')]);
    const img = new ImageResponse(inviteCardTree(inviter || {}), {
      width: 1200, height: 630,
      fonts: [{ name: 'ayna', data: display, weight: 700 }, { name: 'Figtree', data: fig5, weight: 500 }, { name: 'Figtree', data: fig8, weight: 800 }],
    });
    const buf = Buffer.from(await img.arrayBuffer());
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
    return res.status(200).send(buf);
  } catch (e) {
    console.error('[invite-card]', e?.message);
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.redirect(302, '/og/ayna-share.png');
  }
}
