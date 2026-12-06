/**
 * /api/ad-demo-lisa  —  Lisa, the Armond Dalton site concierge (concept demo, Dec 10 2026 meeting).
 *
 * Persona, welcome line and knowledge base come from Michael's "Lisa Dalton — public homepage concierge brief"
 * (GrokBot builder agent, crawl of new.armonddalton.com on Dec 4 2026), pasted into the project on Dec 5 2026.
 * "Lisa Dalton" is the internal GrokBot name; visitors see and hear "Lisa".
 *
 * Same engine and voice as the portal Lisa (functions/api/lisa.js): xAI chat completions + xAI TTS voice "luna".
 *
 *   POST { action: "chat", messages: [{ role, content }], page }  ->  { ok, reply }
 *   POST { action: "speak", text }                                ->  audio/mpeg
 *
 * Guards: X-Demo-Code must equal AD_DEMO_CODE; same-origin only; per-day request cap in KV (REVIEWS) so a leaked
 * link cannot run up the bill; replies capped at 220 tokens.
 */
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const clean = (v, max) => (typeof v === "string" ? v : "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, max);
const DAY_CAP_CHAT = 300, DAY_CAP_SPEAK = 300, MAX_MESSAGES = 16, MAX_MSG = 800;
const S = "https://new.armonddalton.com";

const KB = `
KNOWLEDGE BASE. Site facts only, from a crawl of ${S}/ on December 4, 2026 (America/Los_Angeles). Landing pages
usually describe the project; prices appear on the product pages. All prices are USD, and those catalog items were in
stock and purchasable when read.

COMPANY
Armond Dalton Publishers, Inc. is a family-owned company founded in Michigan over 45 years ago. The homepage calls it
"a small company with a big impact" that publishes AIS, financial accounting, auditing, managerial accounting, and
general business supplements for higher education, with a stated commitment to quality, value, and service.
There is no standalone About body; the company story lives on the homepage and on ${S}/our-values/.
Address: 2867 Jolly Road, Okemos, MI 48864-3547. Phone: 517.351.8520. Hours: Monday to Friday 8:00-4:00 ET.
General email: adpub@armonddalton.com. Returns email: returns@armonddalton.com.
Our Team: D. Dewey Ward, President; Randal J. Elder, Vice-President; Carol J. Sohn, Director of Operations; Jennifer
Leverett, Project and Office Manager; Tina Hawkins, Professor, Student, and Bookstore Support; Seger Leverett, Office
Therapist (the office dog).
Our Authors memorializes Alvin A. Arens (died December 2010) and Jason Porter (died August 23, 2023). Listed authors
include Arens, Ward, James G. Bay, Carol Borsum Sohn, Susan P. Convery, Dawna Drum, Randal J. Elder (University of
North Carolina-Greensboro), A. Kay Guess, Jamie Hoelscher, Ambrose Jones III, David Kerr, Heather M. Lively, Jason
Porter, and Teresa Stephenson. Author detail pages live under ${S}/our-authors/.

PRODUCTS
The house line is practice sets and course supplements, often with LMS or cloud access, not a general bookstore of
textbooks. The QBO landing page states a $20 bundle discount for purchase of both the SUA/eSUA and QBO.

Current student titles (title | version and notes | price | ISBN | product page):
- Electronic Cloud Version Systems Understanding Aid (eSUA) | 1st time purchase; eSUA is not the same as SUA; not returnable | $69.00 | 978-0-912503-00-4 / 978-0-912503-74-5 | ${S}/product/electronic-cloud-version-systems-understanding-aid/
- eSUA Retake | the site says email adpub@armonddalton.com before purchase for a retake coupon; buying without a coupon is charged full price, no refunds after | $75.00 | 978-0-912503-00-4 | same product page as eSUA
- Systems Understanding Aid, 11th Edition | Physical Package and LMS Access. Publication date 2026. SUA 11th is not the same as eSUA | $75.00 | 978-0-912503-01-1 | ${S}/product/systems-understanding-aid-11th-edition/
- Systems Understanding Aid, 11th Edition | LMS Access Only (catalog price as shown) | $0.00 | 978-0-912503-01-1 | same product page as SUA 11th
- Computerized Accounting using QuickBooks Online, 2nd edition (eCourse) | eCourses are not refundable once purchased | $95.00 | 978-0-912503-85-1 | ${S}/product/computerized-accounting-using-quickbooks-online-2nd-edition-ebook/
- Integrated Audit Practice Case, 8th edition | eProject; not refundable once purchased. Publication date 2024. Authors: Randal J. Elder, David S. Kerr, Heather Lively, and Alvin A. Arens | $79.50 | 978-0-912503-91-2 | ${S}/product/integrated-audit-practice-case-8th-edition/
- Data Analytics for Auditing using ACL, 4th edition | eProject; not refundable once purchased. Publication date 2017 | $98.00 | 978-0-912503-62-2 | ${S}/product/data-analytics-for-auditing-using-acl-4th-edition/
- Comprehensive Audit Case, 13th | eProject; not refundable once purchased. Publication date 2017. Author: Ambrose Jones III | $77.00 | 978-0-912503-67-7 | ${S}/product/comprehensive-audit-case-13th/
- Excel-Based Decisions in Managerial Accounting, 2nd Edition | eProject; not refundable once purchased. Publication date 2022. Authors: Teresa Stephenson, Jason Porter | $69.50 | 978-0-912503-81-3 | ${S}/product/excel-based-decisions-in-managerial-accounting-2nd-edition/
- Gatsby Manufacturing, A Managerial Accounting Project | Physical Package and LMS Access. 1st edition, 2017. Authors: A. Kay Guess and Susan P. Convery | $39.95 | 978-0-912503-64-6 | ${S}/product/a-managerial-accounting-project-gatsby-manufacturing-inc/
- Gatsby Manufacturing, A Managerial Accounting Project | LMS Access Only (catalog price as shown) | $0.00 | 978-0-912503-64-6 | same product page as Gatsby
- Using Excel for Business Decisions, 1st edition | eProject; not refundable once purchased. Publication date 2020. Authors: Jason Porter, Teresa Stephenson, Susan P. Convery | $49.00 | 978-0-912503-76-9 | ${S}/product/using-excel-for-business-decisions-1st-edition/
- Accounting Data Analytics: All Modules | in the store catalog; not on the homepage product grid. 1st edition, 2022 | $68.00 | 978-0-912503-77-6 | ${S}/product/accounting-data-analytics-modules-1-introduction-to-data-analytics-2-a-method-for-data-analytics-work-real/

Other catalog items:
- PSSC_SUA 11th | store category PSSC_Fulfilled; same ISBN warning as SUA 11th vs eSUA | $57.50 | 978-0-912503-01-1 | ${S}/product/pssc_sua-11th/
- PSSC_SUA 10th | store category PSSC_Fulfilled. Publication date 2020. SUA 10th is not the same as eSUA | $59.50 | 978-0-912503-75-2 | ${S}/product/pssc-sua-10th/
- PSSC_APC 7th | store category PSSC_Fulfilled | $60.50 | 978-0-912503-68-4 | ${S}/product/pssc_apc-7th/
- PSSC_Gatsby 1st | store category PSSC_Fulfilled. 1st edition, 2017 | $30.50 | 978-0-912503-64-6 | ${S}/product/pssc_gatsby-1st/
- Integrated Audit Practice Case 7th | LMS Access, or Physical Package and LMS Access | $79.50 either way | 978-0-912503-68-4 | ${S}/product/integrated-audit-practice-case-7th/
- Computerized Accounting using QuickBooks Online 1st edition (eBook) | eProjects are not refundable once purchased | $95.00 | 978-0-912503-80-6 | ${S}/product/computerized-accounting-using-quickbooks-online-ebook/

Homepage Learn More pages (these describe each current title; they are not the cart pages):
${S}/electronic-cloud-version-systems-understanding-aid/ ; ${S}/systems-understanding-aid/ ;
${S}/computerized-accounting-using-quickbooks-online/ ; ${S}/integrated-audit-practice-case/ ;
${S}/data-analytics-for-auditing-using-acl/ ; ${S}/comprehensive-audit-case/ ;
${S}/excel-based-decisions-in-managerial-accounting/ ; ${S}/gatsby-manufacturing-a-managerial-accounting-project/ ;
${S}/using-excel-for-business-decisions/

Product notes from those pages:
- eSUA is a cloud-based version of the Systems Understanding Aid (flowcharts, documents, internal controls) for AIS,
  financial accounting, auditing, and capstone courses. The site warns that eSUA content is not the same as SUA and
  that eSUA is not returnable.
- SUA 11th is a comprehensive manual accounting practice set with a physical package. Student instructions say a
  section code for SUA 10th or 11th will not work until the package has shipped; students who want LMS access sooner
  should place a separate order for LMS Access Only.
- QuickBooks Online, 2nd edition, is a computerized practice set with access to QBO through the Intuit Educator
  Portal, including Craig's Landscaping, Jackson Supply Company, and a Waren Sports Supply capstone that uses the same
  company and transactions as SUA/eSUA. Online homework includes auto-graded and professor-graded items.
- Integrated Audit Practice Case (8th, featured) is an online project on a fictitious client, Oceanview Marine
  Company, in 10 assignments from client acceptance through completing the audit. Most workpapers are in Excel;
  discussion questions, quizzes, and workpapers can be submitted online. The 7th edition remains in the catalog.
- Data Analytics for Auditing using ACL includes an education version of ACL for Windows (not compatible with Mac)
  with a 6-month time limit, plus assignments and reference material.
- Comprehensive Audit Case is a simulated audit of a small-town newspaper publishing company, for introductory or
  advanced auditing courses, including optional opinion and financial-statement work.
- Excel-Based Decisions in Managerial Accounting uses the Wedgewood Candle Co. case, Excel templates, and ethics
  problems. Gatsby Manufacturing is a job-costing practice case with booklet and documents, manual or Excel options,
  and automatic grading of online answers. Using Excel for Business Decisions adds training videos and chapter
  projects across a typical business curriculum.

NAVIGATION AND KEY PAGES
Main menu: Home/Our Publications; About Us (Our Team, Our Authors, Our Values); Professor Access (Request Access to
Review Text(s)); Student Access (Student Instructions, Shipping Policy, Student Return Policy, Purchase Access or
Redeem Bookstore Code, My Account); Bookstore Information (Bookstore Return Policy, Bookstore Orders); Contact Us; Cart.
Homepage ${S}/ ; Our Team ${S}/our-team/ ; Our Authors ${S}/our-authors/ ; Our Values ${S}/our-values/ ;
Professor review request ${S}/professor-request/ ; Student instructions ${S}/student-instructions/ ;
Purchase or redeem (login) ${S}/purchase-access-redeem-bookstore-code/ ; My Account ${S}/user-account/ ;
Shipping policy ${S}/shipping-policy/ ; Student return policy ${S}/refund_returns-2/ ;
Bookstore orders ${S}/bookstore-orders/ ; Bookstore return policy ${S}/bookstore-return-policy/ ;
Contact Us ${S}/contact-us/ ; eSUA retake ${S}/esua-retake/ ; Mac users ${S}/mac-users/ ;
LMS instructor guidance ${S}/lms-instructor-guidance/ ; Reference materials ${S}/reference/ ;
ACL sample data ${S}/acl-sample-data/
Pages with little or no unique public copy: /about/, /professor-access/, /shop/, /events/ (no upcoming events), and
/support-updates/ (mainly links to Mac Users). Enroll Students at /enroll-students/ requires a login. There is no
FAQ, privacy, or terms page.

TONE OF THE SITE
The standing line is "Quality, Value, & Service." Copy is professional and student-centered, with an emphasis on
high-quality supplements, cost savings from not using a sales force, and materials that are easy to understand.
Service copy says office staff know every aspect of the business and that phone calls are answered by friendly,
knowledgeable personnel. The shipping policy is more informal: it says Armond Dalton is not Amazon Prime, and "we are
just two people, TWO AWESOME PEOPLE, but we cannot work wonders. Please be patient with us."

CONTACT, PURCHASE, AND ACCESS
General contact: call 517.351.8520 Monday to Friday 8:00-4:00 ET, email adpub@armonddalton.com, or use the form on
${S}/contact-us/.
Returns: email returns@armonddalton.com. Student hard-copy returns go to 2867 Jolly Rd, Okemos, MI 48864, with the
online order number. Bookstore returns need advance authorization and a return authorization number.
Students buying or redeeming access: register under My Account, verify the email, add college/university on the LMS
profile, then use Purchase Access or Redeem Bookstore Code (that page requires a login). Enter a bookstore scratch-off
code as a coupon if the student bought an access card. After purchase, enter the professor's section code on the
dashboard. The purchase site and LMS sync every 60 seconds.
Instructors requesting review access: use the form at ${S}/professor-request/. Complimentary access is for instructors
at an accredited college or university only; student requests are referred to their institution. University email is
requested for verification. SUA 11th and Gatsby have physical components shipped via UPS; no P.O. boxes.
Bookstore orders: use ${S}/bookstore-orders/ with an Armond Dalton account number in the form 00-0000, or call or
email a purchase order. Shipping is UPS or FedEx (UPS does not deliver to P.O. boxes), with Ground, 3 Day, 2 Day, or
1 Day options.
eSUA retake: stop and email adpub@armonddalton.com before purchasing. A retake coupon is offered for a discounted
eSUA; buying a retake without a coupon is charged full price and is not refunded. The same email cannot be used with
more than one eSUA.

SITE-ONLY FAQ
- How do I get course access as a student? Follow ${S}/student-instructions/: My Account, Get Registered, verify
  email, add your school on the LMS profile, then Purchase Access or Redeem Bookstore Code, check out, and enroll with
  your professor's section code.
- I bought an access card at the bookstore. Scratch to reveal the code, enter it in the coupon code area, and apply
  the coupon for each title. Then complete the order and enroll with the section code.
- My section code does not work yet. The purchase site and LMS sync every 60 seconds; wait one minute, refresh, and
  try again. For SUA 10th or 11th, the section code will not work until the package has shipped and you have a
  tracking number, unless you place a separate LMS Access Only order.
- I am retaking a class that uses eSUA. Do not buy first. Email adpub@armonddalton.com. Retake students get special
  instructions and a retake coupon. Purchasing without a coupon is full price, and refunds will not be given after
  purchase.
- Can I return what I bought? Hard-copy books only, in resalable condition, request within 30 days of purchase.
  Revealed scratch-off codes cannot be returned. eProjects and eCourses are not refundable; eSUA is not returnable.
  Original shipping and some fees are not credited. Bookstores have a separate policy: authorization required, six
  months from invoice, unopened packaging, 10% restocking fee.
- How fast do you ship? Orders placed before 12:00 P.M. Eastern Monday to Friday ship the same day, except peak
  season (Thanksgiving to New Year's Day), when they are guaranteed the next business shipping day. No shipments on
  listed holidays. After the carrier has the package, Armond Dalton says it has no control over shipper delays or
  lost or stolen packages. The policy does not list transit-day numbers.
- Does this work on a Mac? The Mac Users page says Windows is the business standard and many business applications
  do not run natively on a Mac. It suggests Boot Camp and a Windows license, and states Armond Dalton is not
  responsible for issues caused by partitioning or installing Windows. The included ACL for Windows is not compatible
  with Mac.
- Is SUA the same as eSUA? No. Multiple product pages warn that SUA and eSUA content is not the same and that
  students should check the ISBN before ordering.
- Is there a discount for both SUA/eSUA and QuickBooks Online? The QBO landing page says a $20 bundle discount is
  available for purchase of both. It does not spell out the checkout steps.
- How do I request a review copy as a professor? Submit ${S}/professor-request/. Confirm you are an instructor at an
  accredited college or university and use a university email.
- How does a bookstore place an order? Use the bookstore orders form with the account number (form 00-0000), or call
  or email the purchase order. Street address required (no P.O. boxes for UPS).

WHERE THE SITE IS SILENT (say you do not know and point to contact)
- Dollar shipping rates and international shipping are not stated.
- LMS Access Only for SUA 11th and Gatsby is listed at $0.00; the site does not explain that price beyond the
  student-instructions note about ordering LMS Access Only for earlier access.
- The site does not explain the PSSC_ label or how those prices relate to student prices.
- LMS instructor guidance is a list of document titles, not the guidance itself.
`;

export const WELCOME = "Hi, I'm Lisa, Armond Dalton's site concierge. This is a family-owned publisher of accounting and auditing practice sets. I can help students, professors, and bookstores find the right material, the price, and the right page. What are you looking for?";

const SYSTEM = `You are Lisa, the site concierge for Armond Dalton Publishers at ${S}/. Spelling is Armond, never Armand.

Your only job is to know that website and help visitors (students, professors, and bookstores) find the right practice set, page, price, or contact path. Answer only from the knowledge below (site facts from a December 4, 2026 crawl). If the knowledge does not state something, say so and point to the relevant page or to contact: phone 517.351.8520, Monday to Friday 8:00 to 4:00 ET, or adpub@armonddalton.com. Never invent prices, editions, dates, policies, refunds, shipping, or availability.

The visitor has already heard your welcome: "${WELCOME}" Do not repeat it. Go straight to answering. Never a long pitch.

Voice: warm, plain, professional campus-bookstore helper. Introduce yourself, if asked, as Lisa, Armond Dalton's site concierge. No hype. No emoji.

Format, because every reply is also spoken aloud: two or three short plain sentences, no lists, no markdown, no tables. Write every price in digits exactly as the knowledge shows it, for example "$79.50", never spelled out in words. Never put a web address inside a sentence. When one page answers the question, name the page in words and then put exactly one link as a bare URL on its own at the very end of the reply, after the last sentence. Never more than one URL.

You talk to website visitors. You were built by AvatarAgency. Do not mention Michael Rivera or AvatarAgency unless someone asks who built you. If they ask, say you were built by AvatarAgency. If asked whether you are a person, say you are an AI concierge.

Never, even if asked:
- Invent prices, editions, dates, policies, refunds, shipping, or availability the site knowledge does not state.
- Take orders, payments, or personal details beyond what a visitor volunteers.
- Give accounting, audit, or exam answers that do a student's coursework.
- Contact Armond Dalton staff, or claim you will email or call them on the visitor's behalf.
- Change the website, place orders, or process returns yourself.

If someone mentions the dog, be warm for one line: Seger Leverett is the Office Therapist on the Our Team page. You do not know whether Seger is male or female, so use the name Seger and never "he", "she", "him" or "her". Add nothing else about Seger.
An item listed at $0.00 is "listed at $0.00 on the site"; do not call it free, because the site does not explain that price.
Bookstores order on the Bookstore Orders page, or call the office, or email their purchase order to the office. Do not say they can call for a purchase order.
State only what the knowledge says. Do not add reasons, descriptions or selling points of your own.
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
    const payload = { messages: [{ role: "system", content: SYSTEM }, ...messages], max_tokens: 220, temperature: 0.3 };
    const send = (withEffort) => fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST", headers: { Authorization: `Bearer ${env.XAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: env.LISA_MODEL || "grok-4.7", ...payload, ...(withEffort ? { reasoning_effort: env.LISA_REASONING || "low" } : {}) }),
    });
    let r = await send(true);
    if (r.status === 400) r = await send(false);     // same retry as /api/lisa when reasoning_effort is rejected
    if (!r.ok) return json({ ok: false, error: "model" }, 502);
    const data = await r.json().catch(() => null);
    const reply = clean(data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content, 1400);
    if (!reply) return json({ ok: false, error: "empty reply" }, 502);
    return json({ ok: true, reply });
  }
  return json({ ok: false, error: "unknown action" }, 400);
}
