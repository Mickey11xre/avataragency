/**
 * Confirmation email to the person who sends the contact card on Santa's page (Dr. Geter's ask, 2026-12-18).
 * Built here, sent by functions/api/agent-lead.js. It confirms their request only: no promotion, nothing they typed
 * is repeated except a plain first name, so the form can't be used to send someone else's words from our address.
 */
const SANTA = "https://avataragency.ai/santa/";
const BOOK = "https://calendly.com/michaelrivera007/free-consultation-meeting";
const PICTURE = "https://avataragency.ai/santa/assets/share.jpg?v=2";

// A first name made only of letters (any language), with an inner apostrophe or hyphen. Anything else gets no name.
export function plainFirstName(name) {
  const first = String(name || "").trim().split(/\s+/)[0] || "";
  return /^\p{L}[\p{L}\p{M}'’-]{0,23}$/u.test(first) ? first : "";
}

export function santaConfirmation(name) {
  const first = plainFirstName(name);
  const hello = first ? `Dear ${first},` : "Hello,";
  const P = 'style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#1c2a22"';
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Michael has your details</title></head>
<body style="margin:0;padding:0;background:#f3efe6">
<div style="display:none;max-height:0;overflow:hidden">Thank you for visiting Santa. Michael Rivera will be in touch soon.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3efe6"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden">
  <tr><td style="background:#06301b"><a href="${SANTA}"><img src="${PICTURE}" width="600" alt="Merry Christmas from Dr. Stephanie D. Geter and Michael Rivera, AvatarAgency" style="display:block;width:100%;height:auto;border:0;color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:16px"></a></td></tr>
  <tr><td style="padding:30px 32px 14px">
    <p ${P}>${hello}</p>
    <p ${P}>Thank you for visiting Santa. Michael Rivera has your details and will be in touch soon about your free consultation.</p>
    <p ${P}>Would you rather pick a time now? Choose one that suits you:</p>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0 24px"><tr><td style="background:#06301b;border-radius:8px"><a href="${BOOK}" style="display:inline-block;padding:14px 26px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none">Book a strategy call</a></td></tr></table>
    <p ${P}>If you have a question, just reply to this email. It goes straight to Michael.</p>
    <p ${P}>Warm wishes,<br>Dr. Stephanie D. Geter and Michael Rivera<br><b>AvatarAgency</b></p>
  </td></tr>
  <tr><td style="border-top:1px solid #e8e1d2;padding:16px 32px 20px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#5f6a63">You received this because this address was entered on Santa&#39;s page at <a href="${SANTA}" style="color:#06301b">avataragency.ai/santa</a>. If that wasn&#39;t you, please reply and tell us.</td></tr>
</table></td></tr></table></body></html>`;
  const text = `${hello}

Thank you for visiting Santa. Michael Rivera has your details and will be in touch soon about your free consultation.

Would you rather pick a time now? Book a strategy call: ${BOOK}

If you have a question, just reply to this email. It goes straight to Michael.

Warm wishes,
Dr. Stephanie D. Geter and Michael Rivera
AvatarAgency

You received this because this address was entered on Santa's page at ${SANTA}. If that wasn't you, please reply and tell us.`;
  return { subject: "Thank you for visiting Santa. Michael has your details", html, text };
}
