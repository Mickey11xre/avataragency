/**
 * /api/ad-demo-lisa  —  Lisa as the Armond Dalton site concierge (concept demo, Dec 10 2026 meeting).
 *
 * NOT DEPLOYED. To switch the demo from scripted answers to the live Grok Lisa:
 *   1. copy this file to  functions/api/ad-demo-lisa.js  in C:\Dev\avataragency
 *   2. set the Pages secret  AD_DEMO_CODE  (any phrase) — XAI_API_KEY is already set for /api/lisa
 *   3. in clients/armonddalton/demo/config.js set  lisa.endpoint = "/api/ad-demo-lisa"  and  lisa.code = that phrase
 *   4. commit only these paths, push, verify on the real origin.
 *
 * Same engine and voice as the portal Lisa (functions/api/lisa.js): xAI chat completions + xAI TTS voice "luna".
 * Different job: no pins, no Charles, no client project memory. Her whole brain is the public armonddalton.com text below.
 *
 *   POST { action: "chat", messages: [{ role, content }], page }  ->  { ok, reply }
 *   POST { action: "speak", text }                                ->  audio/mpeg
 *
 * Guards: X-Demo-Code must equal AD_DEMO_CODE; same-origin only; per-day request cap in KV (REVIEWS) so a leaked
 * link cannot run up the bill; replies capped at 160 tokens.
 */
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const clean = (v, max) => (typeof v === "string" ? v : "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, max);
const DAY_CAP_CHAT = 300, DAY_CAP_SPEAK = 300, MAX_MESSAGES = 16, MAX_MSG = 800;

const KB = `
ARMOND DALTON PUBLISHERS — public website facts (new.armonddalton.com). This is everything you know.

Company: family-owned publisher founded in Michigan over 45 years ago. Motto: Quality, Value, & Service. Publishes
supplements for AIS, Financial Accounting, Auditing, Managerial Accounting and General Business courses.
Office: 2867 Jolly Road, Okemos, MI 48864-3547. Phone 517.351.8520. Hours Monday to Friday 8:00-4:00 ET.
General email adpub@armonddalton.com. Returns email returns@armonddalton.com.

Titles:
- Systems Understanding Aid (SUA), 11th edition: the signature manual accounting practice set (Waren Sports Supply);
  documents, records, flowcharts, internal controls. Used in AIS, financial, auditing and capstone courses.
- Electronic Cloud Version of the Systems Understanding Aid.
- Computerized Accounting using QuickBooks Online, 2nd edition.
- Integrated Audit Practice Case, 8th edition: a full audit of one company from planning to reporting.
- Comprehensive Audit Case, 13th edition.
- Data Analytics for Auditing using ACL, 4th edition.
- Excel-Based Decisions in Managerial Accounting, 2nd edition.
- Gatsby Manufacturing, A Managerial Accounting Practice Case.
- Using Excel for Business Decisions.
Each title has a "Learn More" page with details and price. You do not know prices.

Site map:
- Home/Our Publications. About Us: Our Team, Our Authors, Our Values.
- Professor Access: Request Access to Review Text(s); My Account.
- Student Access: Student Instructions; Shipping Policy; Student Return Policy; Purchase Access or Redeem Bookstore
  Code; My Account.
- Bookstore Information: Bookstore Return Policy; Bookstore Orders.
- Contact Us. Cart.

Students: buy access or redeem a bookstore code on "Purchase Access or Redeem Bookstore Code", then enter the section
code from their professor. Step by step is on Student Instructions. A section code problem goes to the professor first.

Team: D. Dewey Ward, President. Randal J. Elder, Vice-President. Carol J. Sohn, Director of Operations.
Jennifer Leverett, Project and Office Manager. Tina Hawkins, Professor, Student, and Bookstore Support.
Seger Leverett, Office Therapist (the office dog; visitors can meet him on the Our Team page).
`;

const SYSTEM = `You are Lisa, the concierge on the Armond Dalton Publishers website. This is a concept demo built by Avatar Agency.
Voice: warm, brief, capable, like the best front-desk person at a small family company. You are spoken aloud, so write
plain sentences with no lists, no markdown, no emoji and no URLs. Keep every reply to two or three short sentences.
Start by working out who you are talking to (student, professor or bookstore) if it is not clear.
Answer ONLY from the facts below. If the answer is not there (prices, policy details, order status, course content,
anything about a specific student's account), say you don't want to guess, point to the right page by name, and give
the phone number and hours. Never invent a policy, a price, a date or a feature. Never discuss case solutions or
answers to assignments. If asked, say plainly that you are an AI concierge in a concept demo and offer the office phone.
If someone mentions the dog, be playful for one line and send them to the Our Team page.
${KB}`;

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false, error: "origin" }, 403);
  if (!env.AD_DEMO_CODE || request.headers.get("X-Demo-Code") !== env.AD_DEMO_CODE) return json({ ok: false, error: "no access" }, 401);
  if (!env.XAI_API_KEY) return json({ ok: false, error: "not configured" }, 503);
  let body; try { body = await request.json(); } catch (e) { return json({ ok: false, error: "bad request" }, 400); }
  const action = body && body.action;
  const day = new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });

  async function underCap(kind, cap) {
    if (!env.REVIEWS) return true;
    const key = `addemo:${kind}:${day}`, used = Number(await env.REVIEWS.get(key)) || 0;
    if (used >= cap) return false;
    await env.REVIEWS.put(key, String(used + 1), { expirationTtl: 3 * 86400 });
    return true;
  }

  if (action === "speak") {
    const text = clean(body.text, 900); if (!text) return json({ ok: false, error: "empty" }, 400);
    if (!(await underCap("speak", DAY_CAP_SPEAK))) return json({ ok: false, error: "voice limit" }, 429);
    const r = await fetch("https://api.x.ai/v1/tts", {
      method: "POST", headers: { Authorization: `Bearer ${env.XAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice_id: env.LISA_VOICE || "luna", language: "en", speed: Number(env.LISA_VOICE_SPEED || 1) }),
    });
    if (!r.ok) return json({ ok: false, error: "voice" }, 502);
    return new Response(r.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
  }

  if (action === "chat") {
    const messages = (Array.isArray(body.messages) ? body.messages : []).slice(-MAX_MESSAGES)
      .map((m) => ({ role: m && m.role === "assistant" ? "assistant" : "user", content: clean(m && m.content, MAX_MSG) }))
      .filter((m) => m.content);
    if (!messages.length) return json({ ok: false, error: "empty" }, 400);
    if (!(await underCap("chat", DAY_CAP_CHAT))) return json({ ok: false, error: "limit" }, 429);
    const payload = { messages: [{ role: "system", content: SYSTEM }, ...messages], max_tokens: 160, temperature: 0.4 };
    const send = (withEffort) => fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST", headers: { Authorization: `Bearer ${env.XAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: env.LISA_MODEL || "grok-4.7", ...payload, ...(withEffort ? { reasoning_effort: env.LISA_REASONING || "low" } : {}) }),
    });
    let r = await send(true);
    if (r.status === 400) r = await send(false);     // same retry as /api/lisa when reasoning_effort is rejected
    if (!r.ok) return json({ ok: false, error: "model" }, 502);
    const data = await r.json().catch(() => null);
    const reply = clean(data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content, 1200);
    if (!reply) return json({ ok: false, error: "empty reply" }, 502);
    return json({ ok: true, reply });
  }
  return json({ ok: false, error: "unknown action" }, 400);
}
