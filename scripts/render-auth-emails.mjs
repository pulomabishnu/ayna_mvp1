#!/usr/bin/env node
/**
 * Supabase sends the sign-up code, password reset and email change emails itself, so their HTML lives in
 * Supabase (Authentication > Email Templates), not here. This writes them in the ayna email design
 * (api/_emailDesign.js) to emails/supabase/*.html, ready to paste. Sends nothing.
 *
 *   node scripts/render-auth-emails.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderShell, headline, lead, kicker, button, SITE } from '../api/_emailDesign.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'emails', 'supabase');
fs.mkdirSync(out, { recursive: true });

const INK = '#3e2723';
const code = (token) => `<div style="margin:0 auto 18px;display:inline-block;padding:16px 28px;border-radius:16px;background:#f7badd;font:700 34px/1 'Figtree','Helvetica Neue',Arial,sans-serif;letter-spacing:.32em;color:${INK}">${token}</div>`;
const footer = (why) => `${why}<br><a href="${SITE}/privacy-policy" style="color:${INK}">Privacy</a> · <a href="${SITE}/terms-of-use" style="color:${INK}">Terms</a> · <a href="${SITE}/contact" style="color:${INK}">Contact us</a><br>ayna, 312 West 119th St, New York, NY 10026`;
const small = (t) => `<p style="margin:16px auto 0;max-width:380px;font:400 13px/1.5 'Figtree',Arial,sans-serif;color:${INK};opacity:.7;text-align:center">${t}</p>`;

const templates = {
  // Subject in Supabase: "Your ayna code"
  'confirm-signup': {
    subject: 'Your ayna code',
    html: renderShell({
      title: 'Your ayna code', preheader: 'Enter this code to finish making your account.',
      inner: `${kicker('Almost in')}${headline('Here’s your code.')}${lead('Enter it on ayna to finish making your account.')}${code('{{ .Token }}')}${small('Didn’t try to sign up? You can ignore this email.')}`,
      footerHtml: footer('You’re getting this because this email was used to make an ayna account.'),
    }),
  },
  // Subject in Supabase: "Reset your ayna password"
  'reset-password': {
    subject: 'Reset your ayna password',
    html: renderShell({
      title: 'Reset your ayna password', preheader: 'Tap the button to pick a new password.',
      inner: `${kicker('Password reset')}${headline('Pick a new password.')}${lead('Tap below to set a new one. The link works once.')}${button('Set a new password', '{{ .ConfirmationURL }}')}${small('Didn’t ask for this? Ignore it and your password stays the same.')}`,
      footerHtml: footer('You’re getting this because someone asked to reset the password for this ayna account.'),
    }),
  },
  // Subject in Supabase: "Confirm your new email"
  'change-email': {
    subject: 'Confirm your new email',
    html: renderShell({
      title: 'Confirm your new email', preheader: 'One tap to switch your ayna email.',
      inner: `${kicker('New email')}${headline('Confirm your new email.')}${lead('Tap below to use {{ .NewEmail }} for your ayna account.')}${button('Confirm email', '{{ .ConfirmationURL }}')}${small('Didn’t ask for this? Ignore it and nothing changes.')}`,
      footerHtml: footer('You’re getting this because someone asked to change the email on an ayna account.'),
    }),
  },
};

for (const [name, t] of Object.entries(templates)) {
  fs.writeFileSync(path.join(out, `${name}.html`), t.html);
}
fs.writeFileSync(path.join(out, 'README.md'), `# Supabase auth emails\n\nPaste each file into Supabase > Authentication > Email Templates.\n\n| File | Template | Subject |\n|---|---|---|\n${Object.entries(templates).map(([n, t]) => `| ${n}.html | ${({ 'confirm-signup': 'Confirm signup', 'reset-password': 'Reset password', 'change-email': 'Change email address' })[n]} | ${t.subject} |`).join('\n')}\n\nRegenerate with \`node scripts/render-auth-emails.mjs\`.\n`);
console.log(`Wrote ${Object.keys(templates).length} templates to ${path.relative(root, out)}`);
