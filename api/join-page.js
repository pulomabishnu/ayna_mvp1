/**
 * GET /join?ref=CODE (vercel.json rewrite): the normal app page, with link-preview tags that name the
 * friend who sent it (Dec 15, Ameera). iMessage, Instagram and WhatsApp read these tags; people get the
 * same page as before (JoinHandoff: open the app, or get it from the App Store).
 */
import { codeFromQuery, findInviter } from './_inviteProfile.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function withInviteTags(html, { name = '', code = '', origin = 'https://www.aynahealth.co' } = {}) {
  const title = `${name || 'Your friend'} invited you to ayna`;
  const desc = 'Your new one-stop spot for women’s health products, matched to you. Take the free 1-minute quiz.';
  const image = `${origin}/api/invite-card?ref=${code}`;
  const set = (h, prop, val) => h.replace(new RegExp(`(<meta (?:property|name)="${prop}" content=")[^"]*(")`), `$1${esc(val)}$2`);
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  out = set(out, 'og:title', title);
  out = set(out, 'og:description', desc);
  out = set(out, 'description', desc);
  out = set(out, 'og:image', image);
  out = set(out, 'twitter:image', image);
  out = set(out, 'og:image:alt', title);
  return out;
}

export default async function handler(req, res) {
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const origin = `${proto}://${req.headers.host}`;
  const code = codeFromQuery(new URL(req.url, origin).searchParams.get('ref'));
  let html = '';
  try {
    const r = await fetch(`${origin}/index.html`);
    html = await r.text();
  } catch { return res.redirect(302, `/?ref=${code}`); }
  if (code) {
    const inviter = await findInviter(code);
    html = withInviteTags(html, { name: inviter?.name || '', code, origin });
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600');
  res.setHeader('X-Robots-Tag', 'noindex');
  return res.status(200).send(html);
}
