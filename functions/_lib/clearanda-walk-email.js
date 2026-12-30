// The walkthrough link email (Michael, 2026-12-30). One email for both Lindas: a caller on the phone line who chose to film,
// and a visitor on /clearanda/ who sent the estimate form and will film it themselves.
// The button opens /clearanda/walkthrough?i=<id>. The id is random; the first name, email, space and ZIP wait in KV for 14 days,
// so nothing personal is in the link, and the page can hand the person to whichever computer runs the walkthrough.
// CLEARANDA_LINK_EMAIL (Cloudflare variable): "on" = everyone, "off" = nobody. Not set = TEST: only Michael's own test address.
// Secret: RESEND_API_KEY. Binding: AISO_KV.

const FROM = 'Linda at Clearanda <studio@avataragency.ai>', REPLY_TO = 'hello@avataragency.ai';
const SITE = 'https://avataragency.ai', KEEP = 14 * 86400;
const TEST_SHA256 = '5de8c7d39575470b09be08397d0147227564c686532e867803302f4b3638d237';   // the test address, hashed so it isn't readable here
const HOMES = new Set(['studio', '2bd', '3bd', '4bd', '5bd']);
export const EMAIL_OK = /^[^\s@<>,;"]{1,64}@[^\s@<>,;"]+\.[a-z]{2,}$/i;

// The phone call gives the size in words ("three-bedroom home"); the walkthrough needs one of its own keys. '' = Linda asks.
export function spaceFromWords(words) {
  const s = String(words || '').toLowerCase();
  if (/office/.test(s) && !/home|house|condo|apartment/.test(s)) return 'office-s';
  if (/\b(store|shop|restaurant|retail|salon)\b/.test(s)) return 'store';
  if (/\b(storage|warehouse|workshop)\b|^garage/.test(s)) return 'storage';
  if (/\b(building|units|complex)\b/.test(s)) return 'building';
  if (/\bstudio\b/.test(s)) return 'studio';
  const n = s.match(/\b(\d+|one|two|three|four|five|six|seven|eight)[\s-]*(?:bed|bd|br)/);
  if (!n) return '';
  const k = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 }[n[1]] || Number(n[1]);
  return k <= 1 ? 'studio' : k >= 5 ? '5bd' : k + 'bd';
}

// Sends the link once per key. Returns { sent, note } where note is ready for Michael's lead email.
export async function sendWalkLink(env, key, who) {
  const email = String(who.email || '').trim().toLowerCase(), mode = String(env.CLEARANDA_LINK_EMAIL || 'test').toLowerCase();
  if (!EMAIL_OK.test(email)) return { sent: false, note: 'NOT SENT: no usable email address. Send the link yourself.' };
  if (mode === 'off') return { sent: false, note: 'NOT SENT: link emails are switched off. Send the link yourself.' };
  if (mode !== 'on' && (await sha256(email)) !== TEST_SHA256) return { sent: false, note: 'NOT SENT: link emails are in test mode. Send the link yourself.' };
  try {
    const once = 'clearanda:walk-sent:' + key, daily = 'clearanda:walk-day:' + (await sha256(email)).slice(0, 32) + ':' + new Date().toISOString().slice(0, 10);
    if (await env.AISO_KV.get(once)) return { sent: true, note: 'Sent to ' + email };
    const today = parseInt((await env.AISO_KV.get(daily)) || '0', 10);
    if (today >= 3) return { sent: false, note: 'NOT SENT: this address already got 3 links today.' };
    const id = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
    await env.AISO_KV.put('clearanda:walk:' + id, JSON.stringify({ name: first(who.name), email, space: who.space || '', zip: String(who.zip || '').slice(0, 10) }), { expirationTtl: KEEP });
    const mail = walkEmail({ name: first(who.name), space: who.space || '', from: who.from, url: SITE + '/clearanda/walkthrough?i=' + id });
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [email], reply_to: REPLY_TO, subject: mail.subject, html: mail.html, text: mail.text }),
    });
    if (!r.ok) { console.error('Clearanda link email:', r.status); return { sent: false, note: 'NOT SENT: the email service refused it. Send the link yourself.' }; }
    await env.AISO_KV.put(once, '1', { expirationTtl: 604800 });
    await env.AISO_KV.put(daily, String(today + 1), { expirationTtl: 90000 });
    return { sent: true, note: 'Sent to ' + email };
  } catch (e) { console.error('Clearanda link email:', e && e.message); return { sent: false, note: 'NOT SENT: something went wrong. Send the link yourself.' }; }
}

export function walkEmail({ name, space, from, url }) {
  const home = HOMES.has(space), known = !!space, hi = esc(name || 'there');
  const last = home ? "You'll get your price estimate <b>the same day</b>, usually within a few hours."
    : known ? 'Our team reviews your video and sends you a quote.' : 'Our team reviews your video and sends your estimate or quote.';
  const thanks = from === 'phone' ? 'Thanks for calling Clearanda.' : from === 'avatar' ? 'Thanks for visiting with me on the Clearanda website.' : 'Thanks for visiting the Clearanda website.';
  const why = from === 'phone' ? 'on your call with Clearanda' : 'on the Clearanda website';
  const F = 'font-family:Helvetica,Arial,sans-serif;', step = (n, t) => `<tr><td width="42" valign="top" style="padding:8px 0"><div style="width:30px;height:30px;line-height:30px;border-radius:15px;background:#1f7366;color:#ffffff;text-align:center;${F}font-size:15px;font-weight:bold">${n}</div></td><td valign="top" style="padding:11px 0 8px;${F}font-size:16px;line-height:24px;color:#16221f">${t}</td></tr>`;
  const steps = ['Open this email on your phone and tap the button.', "Stand in the center of each room, point your camera at the door and turn slowly to the left, all the way around. I'll guide you, one room at a time.", last];
  return {
    subject: 'Your Clearanda walkthrough link',
    text: `Hi ${name || 'there'},\n\n${thanks} Here's the link to film your walkthrough. I'll be on screen to guide you.\n\n${url}\n\nOpen it on your phone.\n\n1. ${steps[0]}\n2. ${steps[1]}\n3. ${steps[2].replace(/<\/?b>/g, '')}\n\nBefore you film, put away private papers and turn off screens. Still pictures from your video go to an AI service to make your item list.\n\nCan't film it yourself? Reply to this email or call (626) 645-9140 and we'll send a Clearanda Scout. The visit is $99, credited back in full when you book your cleanout.\n\nLinda, Clearanda's AI agent\n\nYou're receiving this because you asked for a walkthrough link ${why}.\nPrivacy: ${SITE}/clearanda/privacy`,
    html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Your Clearanda walkthrough link</title>
<style>@media (max-width:620px){.pad{padding-left:22px!important;padding-right:22px!important}.h1{font-size:28px!important;line-height:34px!important}.btn a{display:block!important}}</style></head>
<body style="margin:0;padding:0;background:#f6f4ef">
<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:#f6f4ef">Open it on your phone and I'll guide you, one room at a time.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f6f4ef"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:18px;overflow:hidden">
<tr><td class="pad" style="padding:24px 40px;background:#1f7366"><img src="${SITE}/clearanda/clearanda-logo-email.png" width="195" height="36" alt="Clearanda" style="display:block;border:0;width:195px;height:36px;color:#ffffff;font-size:22px"></td></tr>
<tr><td class="pad" style="padding:30px 40px 0"><h1 class="h1" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:30px;line-height:36px;color:#16221f">Your walkthrough is ready when you are.</h1></td></tr>
<tr><td class="pad" style="padding:16px 40px 0;${F}font-size:17px;line-height:27px;color:#16221f">Hi ${hi},<br><br>${thanks} Here's the link to film your walkthrough. I'll be on screen to guide you.</td></tr>
<tr><td class="pad btn" style="padding:26px 40px 6px"><a href="${esc(url)}" style="display:inline-block;background:#1f7366;color:#ffffff;text-decoration:none;${F}font-size:18px;font-weight:bold;line-height:24px;padding:16px 32px;border-radius:999px;text-align:center">Start my walkthrough with Linda</a></td></tr>
<tr><td class="pad" style="padding:4px 40px 0;${F}font-size:14px;line-height:20px;color:#4a5a55">${home ? 'About 10 minutes for most homes. ' : ''}The link works for 14 days.</td></tr>
<tr><td class="pad" style="padding:28px 40px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#e4f0ec;border-radius:14px"><tr><td style="padding:20px 24px 4px;font-family:Georgia,'Times New Roman',serif;font-size:21px;line-height:28px;color:#175a50">How it works</td></tr><tr><td style="padding:6px 24px 14px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${steps.map((t, i) => step(i + 1, t)).join('')}</table></td></tr></table></td></tr>
<tr><td class="pad" style="padding:20px 40px 0;${F}font-size:15px;line-height:23px;color:#16221f"><b>Before you film:</b> put away private papers and turn off screens. Still pictures from your video go to an AI service to make your item list.</td></tr>
<tr><td class="pad" style="padding:20px 40px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fdebc8;border-radius:14px"><tr><td style="padding:18px 22px;${F}font-size:16px;line-height:24px;color:#16221f"><b>Can't film it yourself?</b> Reply to this email or call us, and we'll send a Clearanda Scout. The visit is $99, credited back in full when you book your cleanout.</td></tr></table></td></tr>
<tr><td class="pad" style="padding:28px 40px 26px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="middle" width="80" style="padding-right:16px"><img src="${SITE}/clearanda/linda-circle.jpg" width="64" height="64" alt="Linda" style="display:block;border:0;width:64px;height:64px;border-radius:32px"></td><td valign="middle" style="${F}font-size:16px;line-height:23px;color:#16221f">Warmly,<br><b>Linda</b>, Clearanda's AI agent<br><span style="color:#4a5a55">Questions? Call <a href="tel:+16266459140" style="color:#175a50;font-weight:bold;text-decoration:none;white-space:nowrap">(626)&nbsp;645-9140</a></span></td></tr></table></td></tr>
<tr><td class="pad" style="padding:20px 40px 28px;border-top:1px solid #e3d6cf;${F}font-size:13px;line-height:20px;color:#4a5a55">You're receiving this because you asked for a walkthrough link ${why}. If that wasn't you, you can ignore this email.<br><a href="${SITE}/clearanda/privacy" style="color:#175a50">Privacy</a> · <a href="${SITE}/clearanda/terms" style="color:#175a50">Terms</a></td></tr>
</table></td></tr></table></body></html>`,
  };
}

async function sha256(s) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join(''); }
const first = (n) => String(n || '').replace(/[\u0000-\u001f]/g, ' ').trim().split(/\s+/)[0].slice(0, 40);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
