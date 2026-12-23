// The header every HomeHaul lead alert shares (Michael, 2026-12-19): the logo top left, then where the lead came from.
// Email apps don't show SVG, so this is a PNG copy of homehaul/homehaul-logo-reversed.svg at twice its shown size.
const LOGO = 'https://avataragency.ai/homehaul/homehaul-logo-reversed.png';
export const LEAD_TITLE = { phone: 'HomeHaul phone lead', avatar: 'HomeHaul Linda avatar lead', form: 'HomeHaul form lead' };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Clearanda's alerts look the same with its own name and logo (Michael, 2026-12-22). The PNG is a copy of clearanda/clearanda-logo-on-dark.svg.
const CLEARANDA_LOGO = 'https://avataragency.ai/clearanda/clearanda-logo-email.png';
export const CLEARANDA_TITLE = { phone: 'Clearanda phone lead', avatar: 'Clearanda Linda avatar lead', form: 'Clearanda form lead' };
export function leadHeader(title, line, brand = 'HomeHaul') {
  const logo = brand === 'Clearanda' ? CLEARANDA_LOGO : LOGO;
  return `<div style="background:#1f7366;color:#ffffff;padding:20px 24px;border-radius:10px 10px 0 0"><img src="${logo}" width="173" height="32" alt="${brand}" style="display:block;width:173px;height:32px;border:0;margin:0 0 16px;color:#ffffff;font-size:20px"><div style="font-size:22px;line-height:1.3;font-weight:bold">${esc(title)}</div><div style="color:#e4f0ec">${esc(line)}</div></div>`;
}
