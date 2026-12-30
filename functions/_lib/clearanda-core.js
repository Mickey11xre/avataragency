/**
 * Clearanda command center: the rules, with no storage and no network in this file.
 * The checks and merge() are GENERATED from 2ND_BRAIN/clearanda-ops/dashboard/server.mjs (the tested local server) by make-core.mjs.
 * Change them there and regenerate, so the PC and the site always agree. Not a route: files under _lib get no address.
 */
const STATUSES = ['active', 'idle', 'needs_review', 'locked', 'blocked'];
const RESULTS = ['ok', 'warning', 'failed'];
const CONF = ['high', 'medium', 'low'];
const STAGES = ['intake', 'estimate_review', 'quote', 'scheduled', 'confirmed_on_arrival', 'on_site', 'cost_review', 'closed'];
const HANDOFF = ['done', 'next', 'waiting', 'held'];
const PSTAGES = ['researched', 'draft_ready', 'approved', 'sent', 'replied', 'signed_up'];
const PAPER = ['valid', 'expiring', 'expired', 'missing', 'na'];
const ABOUT = ['ap', 'job', 'agent', 'probate', 'investor', 'partner', 'sub', 'legal', 'estimate', 'where'];
const OWNS = {
  'real-estate-search': ['leads.probate', 'leads.investors'],
  'outbound-prospecting': ['leads.partners'],
  'night-desk': ['jobs'],
  'estimate-follow-up': ['jobs'],
  'crew-dispatch': ['jobs'],
  'client-status-digest': ['jobs'],
  covered: ['partners_compliance'],
  'job-cost-reviewer': ['jobs'],
  'legal-counsel': ['compliance'],
};
// Night Desk opens jobs, so its file is merged first and the others add their fields on top.
const JOB_ORDER = ['night-desk', 'estimate-follow-up', 'crew-dispatch', 'client-status-digest', 'job-cost-reviewer'];

const PT_TIME = /^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?-0[78]:00$/;
const DAY = /^\d{4}-\d\d-\d\d$/;
const isHttp = u => typeof u === 'string' && /^https?:\/\/\S+$/i.test(u);
const str = (v, fallback = 'Not found') => (typeof v === 'string' && v.trim() ? v : fallback);
const arr = v => (Array.isArray(v) ? v : []);
const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const num = v => (typeof v === 'number' && Number.isFinite(v) ? v : null);

function ptNow(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZoneName: 'longOffset',
  }).formatToParts(d).map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}${p.timeZoneName.replace('GMT', '') || '+00:00'}`;
}

// ---------- check and merge the agent files: texts = { "<agent-id>.json": "<file text>" } ----------
export function merge(texts) {
  const files = Object.keys(texts);
  const rank = f => { const i = JOB_ORDER.indexOf(f.slice(0, -5)); return i < 0 ? 99 : i; };
  files.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));

  const problems = [];
  const out = {
    schema: 'clearanda-ops/1', generated_at: ptNow(), example_data: false,
    agents: [], approvals: [], leads: { probate: [], investors: [], partners: [] },
    jobs: [], partners_compliance: [], compliance: [], activity: [], answers: [],
    estimates: [], linda_leads: [], arrival_records: [], where_it_went: [],
    address_checks: [], customer_rules: [], approved_partner_wording: [],
  };
  const jobs = new Map();
  const seen = { ap: new Set(), sub: new Set(), legal: new Set() };

  for (const f of files) {
    const id = f.slice(0, -5);
    const say = level => text => problems.push({ file: f, level, text });
    const rejected = say('rejected'), skipped = say('skipped'), warn = say('warning');
    // A time the page can show, or null. Flags anything without the Pacific offset.
    const time = (v, where) => {
      if (v == null) return null;
      if (typeof v === 'string' && PT_TIME.test(v) && !Number.isNaN(Date.parse(v))) return v;
      warn(`${where} "${v}" needs the Pacific offset, like 2026-12-27T05:45:00-08:00.`);
      return typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? v : null;
    };
    const day = (v, where) => {
      if (v == null || v === 'Not found') return null;
      if (typeof v === 'string' && DAY.test(v) && !Number.isNaN(Date.parse(v))) return v;
      warn(`${where} "${v}" must be a date like 2026-12-27.`);
      return null;
    };
    const source = s => (s && typeof s === 'object' && isHttp(s.url) ? { label: str(s.label, 'Source'), url: s.url } : null);

    let d;
    try { d = JSON.parse(texts[f].replace(/^\uFEFF/, '')); }
    catch (e) { rejected(`Not valid JSON: ${e.message}`); continue; }
    if (obj(d).schema !== 'clearanda-ops/1') { rejected('"schema" must be "clearanda-ops/1".'); continue; }
    const a = d.agent;
    if (!a || typeof a !== 'object') { rejected('The "agent" block is missing.'); continue; }
    if (!/^[a-z0-9-]+$/.test(id)) { rejected('The file name must be the agent id: lowercase letters, numbers and hyphens.'); continue; }
    if (a.id !== id) { rejected(`agent.id is "${a.id}" but the file is named ${f}. They must match.`); continue; }
    if (typeof a.name !== 'string' || !a.name.trim()) { rejected('agent.name is missing.'); continue; }
    if (!STATUSES.includes(a.status)) { rejected(`agent.status "${a.status}" is not allowed. Use one of: ${STATUSES.join(', ')}.`); continue; }

    const phase = a.phase == null ? null
      : (typeof a.phase === 'object' && Array.isArray(a.phase.unlock_needs)
        ? { label: str(a.phase.label), next: str(a.phase.next), unlock_needs: a.phase.unlock_needs.map(x => str(x)) }
        : (warn('agent.phase must be null or { label, next, unlock_needs: [...] }. Ignored.'), null));
    if (a.status === 'blocked' && !arr(a.blockers).length) warn('The agent is blocked but lists no blockers.');
    out.agents.push({
      id, name: a.name, role: str(a.role, ''), purpose: str(a.purpose, ''), status: a.status,
      status_note: str(a.status_note, ''), phase,
      guardrails: arr(a.guardrails).map(x => str(x)), schedule: str(a.schedule),
      last_run_at: time(a.last_run_at, 'agent.last_run_at'), next_run_at: time(a.next_run_at, 'agent.next_run_at'),
      queue: { count: num(obj(a.queue).count) ?? 0, label: str(obj(a.queue).label, '') },
      blockers: arr(a.blockers).map(b => ({ text: str(obj(b).text), since: time(obj(b).since, 'blockers.since') })),
      artifacts: arr(a.artifacts).map(x => ({ name: str(obj(x).name), note: str(obj(x).note, ''), updated_at: time(obj(x).updated_at, 'artifacts.updated_at') })),
      runs: arr(a.runs).filter(r => RESULTS.includes(obj(r).result) || (skipped(`A run has result "${obj(r).result}". Use one of: ${RESULTS.join(', ')}.`), false))
        .slice(0, 5).map(r => ({ at: time(r.at, 'runs.at'), result: r.result, summary: str(r.summary, '') })),
    });

    for (const p of arr(d.approvals)) {
      const x = obj(p), label = `Draft ${x.id || '(no id)'}`;
      if (typeof x.id !== 'string' || !/^AP-\d+$/.test(x.id)) { skipped(`${label}: the id must be "AP-" plus a number.`); continue; }
      if (seen.ap.has(x.id)) { skipped(`${label}: this id is already used by another draft. Ids are never reused.`); continue; }
      if (!CONF.includes(x.confidence)) { skipped(`${label}: confidence must be high, medium or low.`); continue; }
      if (typeof x.draft !== 'string' || !x.draft.trim() || typeof x.subject !== 'string' || !x.subject.trim()) { skipped(`${label}: "subject" and "draft" are both required.`); continue; }
      const sources = arr(x.sources).map(source);
      if (!sources.length || sources.includes(null)) { skipped(`${label}: every draft needs at least one source, and every source needs an http or https link.`); continue; }
      if (x.locked === true && (typeof x.lock_reason !== 'string' || !x.lock_reason.trim())) { skipped(`${label}: a locked draft needs a lock_reason.`); continue; }
      if (x.agent && x.agent !== id) warn(`${label}: "agent" says "${x.agent}". It was filed under ${id}.`);
      seen.ap.add(x.id);
      out.approvals.push({
        id: x.id, agent: id, type: str(x.type, 'Draft'),
        to: { name: str(obj(x.to).name), org: obj(x.to).org == null || obj(x.to).org === 'Not found' ? null : str(obj(x.to).org), channel: str(obj(x.to).channel) },
        subject: x.subject, draft: x.draft, confidence: x.confidence, sources,
        ...(typeof x.note === 'string' && x.note.trim() ? { note: x.note } : {}),
        created_at: time(x.created_at, `${label} created_at`),
        job: typeof x.job === 'string' && x.job !== 'Not found' ? x.job : null,
        locked: x.locked === true, ...(x.locked === true ? { lock_reason: x.lock_reason } : {}), ...(x.compliance_hold === true ? { compliance_hold: true, ...(typeof x.hold_reason === 'string' && x.hold_reason.trim() ? { hold_reason: x.hold_reason } : {}) } : {}),
      });
    }

    const r = obj(d.records), leads = obj(r.leads);
    const wrote = { jobs: arr(r.jobs).length, 'leads.probate': arr(leads.probate).length, 'leads.investors': arr(leads.investors).length, 'leads.partners': arr(leads.partners).length, partners_compliance: arr(r.partners_compliance).length, compliance: arr(r.compliance).length };
    if (OWNS[id]) for (const [k, n] of Object.entries(wrote)) if (n && !OWNS[id].includes(k)) warn(`This agent wrote ${n} record(s) to "${k}", which another agent owns.`);

    for (const j of arr(r.jobs)) {
      const x = obj(j);
      if (typeof x.id !== 'string' || !/^CL-\d{4}-\d{4}$/.test(x.id)) { skipped(`Job "${x.id}": the id must look like CL-MMDD-HHMM.`); continue; }
      const cur = jobs.get(x.id) || { id: x.id, _files: [] };
      for (const [k, v] of Object.entries(x)) if (v !== undefined && k !== '_files') cur[k] = v;
      cur._files.push(f);
      jobs.set(x.id, cur);
    }
    for (const p of arr(leads.probate)) {
      const x = obj(p), s = source(x.source);
      if (typeof x.case !== 'string' || !x.case.trim()) { skipped('A probate lead has no case number.'); continue; }
      if (!CONF.includes(x.confidence) || !s) { skipped(`Probate lead ${x.case}: needs a confidence (high, medium, low) and a source with a link.`); continue; }
      out.leads.probate.push({ case: x.case, filed: day(x.filed, `${x.case} filed`), hearing: day(x.hearing, `${x.case} hearing`), attorney: str(x.attorney), firm: str(x.firm), contact: str(x.contact), attorney_cases: num(x.attorney_cases) ?? 0, address: str(x.address), confidence: x.confidence, source: s });
    }
    for (const p of arr(leads.investors)) {
      const x = obj(p), s = source(x.source);
      if (typeof x.company !== 'string' || !x.company.trim()) { skipped('An investor lead has no company name.'); continue; }
      if (!CONF.includes(x.confidence) || !s) { skipped(`Investor lead ${x.company}: needs a confidence (high, medium, low) and a source with a link.`); continue; }
      out.leads.investors.push({ company: x.company, area: str(x.area), projects: num(x.projects) ?? 0, contact: str(x.contact), confidence: x.confidence, source: s });
    }
    for (const p of arr(leads.partners)) {
      const x = obj(p);
      if (typeof x.name !== 'string' || !x.name.trim()) { skipped('A referral partner has no name.'); continue; }
      if (!PSTAGES.includes(x.stage)) { skipped(`Referral partner ${x.name}: stage "${x.stage}" is not allowed. Use one of: ${PSTAGES.join(', ')}.`); continue; }
      out.leads.partners.push({ name: x.name, kind: str(x.kind), firm: str(x.firm), stage: x.stage, last_touch: day(x.last_touch, `${x.name} last_touch`), note: str(x.note, '') });
    }
    for (const p of arr(r.partners_compliance)) {
      const x = obj(p), label = `Partner paperwork "${x.id}"`;
      if (typeof x.id !== 'string' || !/^[a-z0-9-]+$/.test(x.id) || seen.sub.has(x.id)) { skipped(`${label}: needs a unique id in lowercase letters, numbers and hyphens.`); continue; }
      const paper = (o, what) => {
        const st = obj(o).status;
        if (!PAPER.includes(st)) return null;
        const exp = day(obj(o).expires, `${label} ${what} expires`);
        return ['valid', 'expiring', 'expired'].includes(st) && !exp ? null : { status: st, expires: exp };
      };
      const coi = paper(x.coi, 'insurance'), license = paper(x.license, 'license');
      if (!coi || !license) { skipped(`${label}: insurance and license each need a status (${PAPER.join(', ')}) and, unless missing or na, an expiry date.`); continue; }
      seen.sub.add(x.id);
      out.partners_compliance.push({ id: x.id, name: str(x.name), trade: str(x.trade), contact: str(x.contact), coi, license, lien_waivers_open: num(x.lien_waivers_open) ?? 0, cleared: x.cleared === true, ...(typeof x.reason === 'string' ? { reason: x.reason } : {}) });
    }
    for (const p of arr(r.compliance)) {
      const x = obj(p);
      if (typeof x.id !== 'string' || !/^LG-\d+$/.test(x.id) || seen.legal.has(x.id)) { skipped(`Legal item "${x.id}": needs a unique id like LG-01.`); continue; }
      if (!CONF.includes(x.risk)) { skipped(`Legal item ${x.id}: risk must be high, medium or low.`); continue; }
      seen.legal.add(x.id);
      out.compliance.push({ id: x.id, doc: str(x.doc), risk: x.risk, status: str(x.status), next: str(x.next), updated_at: time(x.updated_at, `${x.id} updated_at`) });
    }
    if (id === 'legal-counsel') {
      for (const w of arr(r.approved_partner_wording)) {
        if (typeof w === 'string' && w.trim() && !out.approved_partner_wording.includes(w.trim())) out.approved_partner_wording.push(w.trim());
      }
      for (const cr of arr(r.customer_rules)) {
        const x = obj(cr);
        if (typeof x.text === 'string' && x.text.trim()) out.customer_rules.push({ id: str(x.id, ''), text: x.text.trim(), state: ['done', 'not_done', 'unclear'].includes(x.state) ? x.state : 'unclear' });
      }
    }
    if (id === 'estimate-reviewer') {
      for (const e of arr(r.estimates)) { const x = obj(e); if (typeof x.id === 'string' && x.id.trim()) out.estimates.push(x); }
    }
    if (['linda', 'night-desk', 'client-status-digest'].includes(id)) {
      for (const ll of arr(r.linda_leads)) { const x = obj(ll); if (Object.keys(x).length) out.linda_leads.push(x); }
      for (const wi of arr(r.where_it_went)) { const x = obj(wi); if (typeof x.id === 'string' && x.id.trim()) out.where_it_went.push(x); }
    }
    if (id === 'crew-dispatch') {
      for (const ar of arr(r.arrival_records)) { const x = obj(ar); if (Object.keys(x).length) out.arrival_records.push(x); }
    }
    if (id === 'covered') {
      for (const ac of arr(r.address_checks)) { const x = obj(ac); if (Object.keys(x).length) out.address_checks.push(x); }
    }
    for (const p of arr(r.activity)) {
      const x = obj(p), at = time(x.at, 'activity.at');
      if (!at || typeof x.text !== 'string' || !x.text.trim()) { skipped('An activity line needs a time and text.'); continue; }
      out.activity.push({ at, agent: id, text: x.text });
    }
    for (const p of arr(d.answers)) {
      const x = obj(p), label = `Answer to ${x.question_id || '(no question_id)'}`;
      if (typeof x.question_id !== 'string' || typeof x.text !== 'string' || !x.text.trim()) { skipped(`${label}: needs a question_id and text.`); continue; }
      if (!CONF.includes(x.confidence)) { skipped(`${label}: confidence must be high, medium or low.`); continue; }
      const sources = arr(x.sources).map(source);
      if (sources.includes(null)) { skipped(`${label}: every source needs an http or https link.`); continue; }
      out.answers.push({ question_id: x.question_id, agent: id, text: x.text, confidence: x.confidence, sources, at: time(x.at, `${label} at`) });
    }
  }

  for (const j of jobs.values()) {
    const from = [...new Set(j._files)].join(', ');
    const say = level => text => problems.push({ file: from, level, text });
    const warn = say('warning');
    if (!STAGES.includes(j.stage)) { say('skipped')(`Job ${j.id}: stage "${j.stage}" is not allowed. Use one of: ${STAGES.join(', ')}.`); continue; }
    const okTime = v => (typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? v : null);
    const okDay = v => (typeof v === 'string' && DAY.test(v) && !Number.isNaN(Date.parse(v)) ? v : null);
    let cost = null;
    if (j.cost != null) {
      const c = obj(j.cost), est = obj(c.estimate), act = obj(c.actual), keys = Object.keys(est);
      if (num(c.revenue) > 0 && keys.length && keys.every(k => num(est[k]) != null)) {
        cost = { revenue: c.revenue, estimate: Object.fromEntries(keys.map(k => [k, est[k]])), actual: Object.fromEntries(keys.map(k => [k, num(act[k])])), note: str(c.note, '') };
      } else warn(`Job ${j.id}: cost needs a revenue above 0 and a number for every estimate line. Cost left out.`);
    }
    const money = obj(j.money);
    out.jobs.push({
      id: j.id, client: str(j.client), client_kind: str(j.client_kind), space: str(j.space), address: str(j.address),
      stage: j.stage, opened_at: okTime(j.opened_at), source: str(j.source),
      money: { label: str(money.label), amount: num(money.amount) },
      ...(okDay(j.quote_sent) ? { quote_sent: j.quote_sent, quiet_days: num(j.quiet_days) ?? 0, follow_ups: num(j.follow_ups) ?? 0 } : {}),
      next: str(j.next), flags: arr(j.flags).filter(x => typeof x === 'string'),
      handoffs: arr(j.handoffs).filter(h => HANDOFF.includes(obj(h).state) || (warn(`Job ${j.id}: a handoff has state "${obj(h).state}". Use one of: ${HANDOFF.join(', ')}. Left out.`), false))
        .map(h => ({ step: str(h.step), who: str(h.who), when: okDay(h.when), state: h.state })),
      partners: arr(j.partners).filter(x => typeof x === 'string'),
      updates: arr(j.updates).map(u => ({ at: okTime(obj(u).at), to: str(obj(u).to), summary: str(obj(u).summary) })).filter(u => u.at),
      cost,
    });
  }
  out.activity.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  out.approvals.sort((a, b) => Date.parse(b.created_at || 0) - Date.parse(a.created_at || 0));
  out.problems = problems;
  return out;
}

// ---------- what people have decided, asked and requested ----------
const fail = (status, message) => Object.assign(new Error(message), { status });
export const EMPTY = {
  decisions: { decisions: [], estimate_decisions: [] },
  controls: { controls: {}, stop_outbound: false },
  questions: { questions: [] },
};

const GENERIC_TO = /^(not found|unknown|tbd|none|n\/a|office|team|contact|general|info|intake|staff|admin|front desk|property owner|homeowner|owner)$/i;
const ESTIMATE_ACTIONS = [null, 'approve', 'more_filming', 'send_scout', 'ask_atlas', 'change_tier', 'send_back', 'ask_agent'];

export function draftWarnings(ap, data, files) {
  const W = [];
  const to = obj(ap.to);
  const toName = String(to.name || '').trim();
  const chan = String(to.channel || '').toLowerCase();
  const email = to.email ?? to.address;
  const contact = to.contact;
  if (!toName || GENERIC_TO.test(toName)) {
    W.push({ level: 'bad', title: 'No named recipient', text: "No named recipient: add a real person's name before approving." });
  } else if (chan.includes('email') && (email === 'Not found' || contact === 'Not found' || (typeof email === 'string' && email && !email.includes('@')))) {
    W.push({ level: 'bad', title: 'No email address', text: 'Email draft has no valid email address for the recipient.' });
  } else if (chan.includes('phone') && (to.phone === 'Not found' || contact === 'Not found')) {
    W.push({ level: 'bad', title: 'No phone number', text: 'Phone draft has no phone number for the recipient.' });
  }

  const bodyText = String(ap.subject || '') + ' ' + String(ap.draft || '');
  if (/\bHomeHaul\b/i.test(bodyText)) {
    W.push({ level: 'bad', title: 'Wrong company name', text: 'Draft names HomeHaul instead of Clearanda. Fix the company name before approving.' });
  }

  const approvedPartners = new Set(arr(data?.approved_partner_wording).map(x => String(x).toLowerCase()));
  if (/\bAtlas\s+(Waste|Environmental)\b/i.test(bodyText) && !approvedPartners.has('atlas') && !approvedPartners.has('atlas waste & environmental')) {
    W.push({ level: 'bad', title: 'Names a partner', text: 'Names a partner company, and Compliance has not approved that wording yet.' });
  }

  const so = obj(files?.controls?.phase2_signoffs);
  if (ap.locked && !(so.attorney && so.michael)) {
    W.push({ level: 'bad', title: 'Probate / estate locked', text: 'Probate and estate contacts are locked until an attorney and Michael both sign off.' });
  }
  if (ap.compliance_hold === true) {
    W.push({ level: 'bad', title: 'Compliance hold', text: str(ap.hold_reason, 'This draft is on compliance hold and cannot be approved.') });
  }
  if (/\$\s?\d[\d,]*/.test(String(ap.draft || '')) || /\b(guaranteed price|fixed price|firm quote of|total cost of)\b/i.test(String(ap.draft || ''))) {
    W.push({ level: 'bad', title: 'Price promised', text: 'Draft mentions or promises a price. Remove any price promise before approving.' });
  }
  if (files?.controls?.stop_outbound === true) {
    W.push({ level: 'bad', title: 'Outbound stopped', text: 'All outbound work is stopped. Lift Stop all outbound before approving drafts.' });
  }
  return W;
}

export function view(data, files) {
  const dec = {}, est_dec = {}, est_tier = {}, partner_dec = {}, ctl = {};
  for (const x of arr(files.decisions.partner_decisions)) partner_dec[x.partner_id] = { decision: x.decision, at: x.at, by: x.by };
  for (const x of arr(files.decisions.estimate_tiers)) est_tier[x.estimate_id] = x.tier;
  for (const x of arr(files.decisions.decisions)) dec[x.approval_id] = { status: x.status, at: x.at, note: x.note || '', by: x.by };
  for (const x of arr(files.decisions.estimate_decisions)) est_dec[x.estimate_id] = { action: x.action, at: x.at, note: x.note || '', by: x.by };
  for (const [k, v] of Object.entries(obj(files.controls.controls))) {
    const ag = data.agents.find(a => a.id === k);
    const done = v.run_requested_at && ag?.last_run_at && Date.parse(ag.last_run_at) >= Date.parse(v.run_requested_at);
    ctl[k] = { paused: !!v.paused, run: done ? null : v.run_requested_at || null, notes: arr(v.notes).map(n => ({ at: n.at, t: n.text })).reverse() };
  }
  const so = obj(files.controls.phase2_signoffs);
  return {
    state: {
      dec,
      est_dec,
      est_tier,
      partner_dec,
      ctl,
      unlock: { attorney: !!so.attorney, michael: !!so.michael },
      stop_outbound: !!files.controls.stop_outbound,
    },
    questions: arr(files.questions.questions).slice().reverse(),
  };
}

export function feed(data, files) {
  const v = view(data, files), ids = new Set(v.questions.map(q => q.id));
  for (const a of data.answers) if (!ids.has(a.question_id)) data.problems.push({ file: a.agent + '.json', level: 'warning', text: `An answer points to ${a.question_id}, which is not a question anyone asked.` });
  const approvals = arr(data.approvals).map(ap => ({ ...ap, warnings: draftWarnings(ap, data, files) }));
  return { ...data, approvals, server: true, ...v };
}

/** One change by a signed-in owner. Returns the new content of the one file it changes. Throws { status, message } when refused. */
export function change(kind, body, data, files, by, now = ptNow()) {
  if (kind === 'controls' && typeof body.stop_outbound === 'boolean') {
    const cj = { ...files.controls, controls: { ...obj(files.controls.controls) } };
    cj.stop_outbound = body.stop_outbound;
    cj.stop_outbound_at = now;
    cj.stop_outbound_by = by;
    return cj;
  }

  // A color set by hand. Kept apart from the decision, so choosing one never answers the estimate. null = back to automatic.
  if (kind === 'decisions' && body.kind === 'estimate_tier') {
    const eid = typeof body.estimate_id === 'string' ? body.estimate_id.trim() : '', tier = body.tier ?? null;
    if (!eid || eid.length > 200) throw fail(400, 'estimate_id is required.');
    if (![null, 'green', 'yellow', 'red'].includes(tier)) throw fail(400, 'tier must be green, yellow, red or null (automatic).');
    const list = arr(files.decisions.estimate_tiers).filter(x => x.estimate_id !== eid);
    if (tier) list.push({ estimate_id: eid, tier, by, at: now });
    return { ...files.decisions, estimate_tiers: list };
  }

  // Approving or declining a website application. Only recorded here: the applicant is not told. null = back to waiting.
  if (kind === 'decisions' && body.kind === 'partner') {
    const pid = typeof body.partner_id === 'string' ? body.partner_id.trim() : '', decision = body.decision ?? null;
    if (!/^f-[a-z0-9-]{1,100}$/i.test(pid)) throw fail(400, 'partner_id is required.');
    if (![null, 'approved', 'declined'].includes(decision)) throw fail(400, 'decision must be approved, declined or null (undo).');
    const list = arr(files.decisions.partner_decisions).filter(x => x.partner_id !== pid);
    if (decision) list.push({ partner_id: pid, decision, by, at: now });
    return { ...files.decisions, partner_decisions: list };
  }

  if (kind === 'decisions' && (body.kind === 'estimate' || typeof body.estimate_id === 'string')) {
    const eid = typeof body.estimate_id === 'string' ? body.estimate_id.trim() : '';
    if (!eid || eid.length > 200) throw fail(400, 'estimate_id is required.');
    const action = body.action ?? null;
    if (!ESTIMATE_ACTIONS.includes(action)) throw fail(400, 'Invalid estimate action.');
    const list = arr(files.decisions.estimate_decisions).filter(x => x.estimate_id !== eid);
    if (action) list.push({ estimate_id: eid, action, by, at: now, note: typeof body.note === 'string' ? body.note.trim().slice(0, 2000) : '' });
    return { ...files.decisions, estimate_decisions: list };
  }

  if (!data.agents.length) throw fail(409, 'No agent files yet, so there is nothing real to act on.');
  const needAgent = id => {
    if (data.agents.some(a => a.id === id)) return id;
    if (id === 'linda') {
      if (data.agents.some(a => a.id === 'night-desk')) return 'night-desk';
      if (data.agents.some(a => a.id === 'client-status-digest')) return 'client-status-digest';
    }
    throw fail(404, `No agent "${id}" is reporting.`);
  };
  const text = (v, what) => { if (typeof v !== 'string' || !v.trim()) throw fail(400, `${what} is empty.`); if (v.length > 2000) throw fail(400, `${what} is over 2,000 characters.`); return v.trim(); };

  if (kind === 'decisions') {
    const ap = data.approvals.find(a => a.id === body.approval_id);
    if (!ap) throw fail(404, `Draft ${body.approval_id} was not found in the agent files.`);
    if (![null, 'approved', 'edit', 'rejected'].includes(body.status ?? null)) throw fail(400, 'status must be approved, edit, rejected or null (undo).');
    if (body.status === 'approved') {
      const red = draftWarnings(ap, data, files).filter(w => w.level === 'bad');
      if (red.length) throw fail(400, 'Cannot approve draft: ' + red.map(w => w.text).join(' '));
    }
    const list = arr(files.decisions.decisions).filter(x => x.approval_id !== ap.id);
    if (body.status) list.push({ approval_id: ap.id, agent: ap.agent, status: body.status, by, at: now, note: typeof body.note === 'string' ? body.note.trim().slice(0, 2000) : '' });
    return { ...files.decisions, decisions: list };
  }
  if (kind === 'controls') {
    const cj = { ...files.controls, controls: { ...obj(files.controls.controls) } };
    if (body.signoff) {
      if (!['attorney', 'michael'].includes(body.signoff)) throw fail(400, 'Unknown sign-off.');
      cj.phase2_signoffs = { ...obj(cj.phase2_signoffs), [body.signoff]: body.value === true, updated_at: now };
      return cj;
    }
    const id = needAgent(body.agent);
    const c = cj.controls[id] = { paused: false, run_requested_at: null, notes: [], ...obj(cj.controls[id]) };
    if (body.act === 'run') { if (c.paused) throw fail(409, 'This agent is paused. Resume it first.'); c.run_requested_at = now; }
    else if (body.act === 'pause') c.paused = !c.paused;
    else if (body.act === 'note') c.notes = [...arr(c.notes), { at: now, text: text(body.text, 'The note') }];
    else throw fail(400, 'act must be run, pause or note.');
    return cj;
  }
  if (kind === 'questions') {
    const about = obj(body.about);
    if (!ABOUT.includes(about.kind) || typeof about.id !== 'string' || !about.id || about.id.length > 200) throw fail(400, 'The question must say which record it is about.');
    const list = arr(files.questions.questions).slice();
    const next = list.reduce((m, q) => Math.max(m, Number(String(q.id).slice(2)) || 0), 0) + 1;
    list.push({ id: 'Q-' + String(next).padStart(4, '0'), agent: needAgent(body.agent), about: { kind: about.kind, id: about.id, label: str(about.label, about.id).slice(0, 200) }, text: text(body.text, 'The question'), by, at: now });
    return { ...files.questions, questions: list };
  }
  throw fail(404, 'Not found.');
}
export { fail, ptNow };
