/**
 * Shared code for the avatar dashboard (/dashboard/ + /api/dash/* + /api/dash-auth): the avatar registry, who may
 * sign in, sessions, KV helpers, the Napster conversation reader and the lead <-> conversation matching.
 *
 * No onRequest export here, so Pages gives this file no route; the dashboard functions import it.
 *
 * Design law, kept from the LiveBrand concept: the person reading the dashboard never sees Napster or any other
 * engine concept. They see their avatar, their leads, their conversations.
 *
 * Bindings: AISO_KV. Secrets: NAPSTER_API_KEY (already set for /api/ava-nv2-token), RESEND_API_KEY.
 */
export const NAPSTER = "https://companion-api.napster.com/public";

// Each avatar a dashboard can show. Engine IDs stay server-side; publicAvatar() is what the browser gets.
export const AVATARS = {
  ava: {
    id: "ava",
    name: "Ava",
    business: "AvatarAgency",
    role: "Website assistant",
    status: "live",
    photo: "/home-next/media/ava-poster.jpg",
    stageUrl: "https://avataragency.ai/#ava-stage",
    site: "avataragency.ai",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",         // "Request a change" goes here
    // Every face agent 5d72dc62 has used: the Seedance twin (live since 2026-10-02) and the HeyGen twin (10-01 to 10-02).
    companionIds: ["93d5c657-a813-44d5-8c5d-6afe809e9274", "b1df8c54-d4b4-4468-b4a5-0695d087145b"],
    // Only these agents' conversations count (2026-11-30). The Boardsi profile Ava shares the Seedance face, so without
    // this her conversations showed up here too. 1b0d0cb1 = "Talk to Ava" since 2026-10-05; 5d72dc62 = before that.
    agentIds: ["1b0d0cb1-231a-48fe-8f31-5cbaa317417d", "5d72dc62-ab7d-43b5-b781-0dc91e9a690b"],
    knowledgeBaseId: "2c1980f2-b8e9-40f0-91c9-28032e26dc60",
    leadAlerts: ["michael@avataragency.ai"],
    // bookingTags: only bookings made on the homepage (no page tag). /profile/ and Ethica's page tag theirs.
    leads: { bookingPrefix: "booking:ava:", bookingTags: [""], agentLeadSources: ["ava"], portfolio: true },
    // Insights > "What visitors ask about": keyword groups, checked against what visitors say.
    topics: [
      ["Talking avatars & digital twins", "avatar|digital twin|\\btwins?\\b|clone|talking"],
      ["AI video & commercials", "video|film|commercial|\\bads?\\b|movie|promo"],
      ["Websites", "website|web site|landing page|\\bsite\\b"],
      ["Pricing", "price|pricing|cost|how much|budget|afford|\\$\\s?\\d"],
      ["Real estate", "real estate|realtor|listing|propert|broker"],
      ["AI referral optimization", "referral|\\baro\\b|\\bseo\\b|chatgpt|search engine|show up in"],
      ["Coaching & training", "coach|training|teach|course|workshop"],
      ["Social media & marketing", "social media|instagram|tiktok|facebook|linkedin|marketing"],
      ["Speaking & events", "speak|keynote|\\bthrive\\b|conference"],
      ["Booking a call", "\\bbook|schedule|appointment|meeting|consultation"],
    ],
  },
  // The Boardsi profile Ava (avataragency.ai/profile/, agent 7eeaa7da, built 2026-10-08). Same face as the homepage
  // Ava, her own agent, her own visitor cookie (aa_avap_vid). Her knowledge base is detached (facts live in her
  // instructions), so the Knowledge tab shows none.
  "ava-profile": {
    id: "ava-profile",
    name: "Ava",
    business: "Michael Rivera profile",
    role: "Profile assistant",
    status: "live",
    photo: "/home-next/media/ava-poster.jpg",
    stageUrl: "https://avataragency.ai/profile/",
    site: "avataragency.ai/profile",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["93d5c657-a813-44d5-8c5d-6afe809e9274"],
    agentIds: ["7eeaa7da-3f26-4760-9c71-21c82a68d008"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: "booking:ava:", bookingTags: [" (Boardsi profile)"], agentLeadSources: ["Boardsi profile"], portfolio: false },
    topics: [
      ["Boards & governance", "\\bboards?\\b|governance|director|advisory|committee|fiduciar"],
      ["AI strategy", "\\bai\\b|artificial intelligence|strategy|transformation|automation"],
      ["Career & background", "career|background|experience|activision|college|degree|resume"],
      ["Marketing & brands", "marketing|brand|advertis|campaign"],
      ["Avatar Agency", "avatar agency|avatar|digital twin"],
      ["Booking a call", "\\bbook|schedule|appointment|meeting|intro call|consultation"],
    ],
  },
  // Priority: Santa (/santa/) then Ethica Thrive NV2 (/ethica/thrive/new/). /ethica/ is HeyGen LiveAvatar, not Napster.
  santa: {
    id: "santa",
    name: "Santa",
    business: "AvatarAgency holiday greeting",
    role: "Holiday greeting host",
    status: "live",
    photo: "/santa/assets/santa-poster.jpg",
    stageUrl: "https://avataragency.ai/santa/",
    site: "avataragency.ai/santa",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["6502bb51-402a-45e7-9e36-bf99860f4b53"],
    agentIds: ["9ee63614-d4e3-4109-92e4-353b648b47fd"],
    knowledgeBaseId: "d6cff400-0497-4717-94ca-2783a9b0990d",
    leadAlerts: ["michael@avataragency.ai", "stephanie@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: ["santa-page"], portfolio: false },
    topics: [
      ["Gifts & wishes", "gift|present|wish|list"],
      ["Christmas", "christmas|holiday|santa|north pole"],
      ["AvatarAgency & avatars", "avatar|digital twin|avatar ?agency"],
      ["Booking a call", "book|schedule|consultation|strategy call"],
      ["Contact Michael", "contact|reach out|call me|email"],
    ],
  },
  "ethica-thrive-new": {
    id: "ethica-thrive-new",
    name: "Ethica",
    business: "Ethica",
    role: "Fraud-fighting hero (Napster NV2 preview)",
    status: "live",
    photo: "/ethica/thrive/new/media/ethica-stage-poster.jpg",
    stageUrl: "https://avataragency.ai/ethica/thrive/new/",
    site: "avataragency.ai/ethica/thrive/new",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["e6777190-1ad7-44f9-9498-cf9d764f11ae"],
    agentIds: ["c7578eeb-5d6c-4211-9e27-6e44889650d8"],
    knowledgeBaseId: "09ffa041-b184-4b0e-a0f9-8296fa1271d0",
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: "booking:ava:", bookingTags: [" (Ethica page)"], agentLeadSources: ["ethica-panel"], portfolio: false },
    topics: [
      ["Fraud & scams", "fraud|scam|phishing|imposter"],
      ["Detecting lies", "lie|liar|lying|deception|truth"],
      ["Pricing & plans", "price|pricing|plan|subscribe|cost"],
      ["Merchandise", "tee|shirt|hoodie|merch"],
      ["Booking a demo", "book|demo|schedule|meeting"],
    ],
  },
  "ethica-thrive": {
    id: "ethica-thrive",
    name: "Ethica",
    business: "Ethica (original Thrive page)",
    role: "Fraud-fighting hero",
    status: "live",
    photo: "/ethica/thrive/ethica-talk-placeholder.jpg",
    stageUrl: "https://avataragency.ai/ethica/thrive/",
    site: "avataragency.ai/ethica/thrive",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["dcd08cde-93f4-442c-80ee-864ab85bc836"],
    agentIds: ["f60bbfa3-a27f-4f48-9789-aae8c2b84c30"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    // The original Thrive page does not post Ethica panel or booking leads; those belong to /ethica/thrive/new/.
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Fraud & scams", "fraud|scam|phishing|imposter"],
      ["Detecting lies", "lie|liar|lying|deception|truth"],
      ["Pricing & plans", "price|pricing|plan|subscribe|cost"],
      ["Merchandise", "tee|shirt|hoodie|merch"],
      ["Booking a demo", "book|demo|schedule|meeting"],
    ],
  },
  linda: {
    id: "linda",
    name: "Linda",
    business: "HomeHaul (Atlas)",
    role: "HomeHaul assistant",
    status: "live",
    photo: "/homehaul/linda-intro-poster.jpg",
    stageUrl: "https://avataragency.ai/homehaul/",
    site: "avataragency.ai/homehaul",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["dc4d64f0-feff-40c2-9e25-9683d0fde995"],
    agentIds: ["61d60cf9-6b37-4620-b308-6d374ae81791"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Price estimate", "estimate|price|cost|quote"],
      ["Walkthrough & filming", "walkthrough|film|video|camera"],
      ["Scout visit", "scout"],
      ["Movers & moving", "mover|moving|move"],
      ["Estate sale & donate", "estate sale|donat|recycl|haul"],
    ],
  },
  "hig-harrison": {
    id: "hig-harrison",
    name: "Harvard Investment Group Harrison",
    business: "Harvard Investment Group",
    role: "Harvard Investment Group assistant",
    status: "live",
    photo: "/clients/harvard/assets/video/harrison-poster.jpg",
    stageUrl: "https://harvardinvestmentgroup.com/",
    site: "harvardinvestmentgroup.com",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["db4a8897-ed1c-4ebc-94ba-f92b9a53d24e"],
    agentIds: ["51acf130-ee2a-4cf2-a576-69c99b82edf5"],
    knowledgeBaseId: "89a96d05-b675-49a6-ad05-657da1c1f671",
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Properties & listings", "propert|listing|home|house|real estate"],
      ["Investing", "invest|portfolio|return|capital"],
      ["The team", "sterling|whitmore|hale|harrison|team|office"],
      ["Contact the office", "contact|call|email|reach"],
    ],
  },
  "hig-sterling": {
    id: "hig-sterling",
    name: "Sterling",
    business: "Harvard Investment Group",
    role: "Office",
    status: "live",
    photo: "/clients/harvard/assets/img/staff-office-poster.jpg",
    stageUrl: "https://avataragency.ai/clients/harvard/?staff=1",
    site: "avataragency.ai/clients/harvard",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["9b9300df-2640-4748-9aa9-c66bf312356b"],
    agentIds: ["9495aae6-6138-4e6c-a525-315831d4ba2d"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Office & scheduling", "office|schedule|appointment|visit"],
      ["Contact", "contact|call|email|reach"],
      ["Harvard Investment Group", "harvard|investment|harrison"],
    ],
  },
  "hig-whitmore": {
    id: "hig-whitmore",
    name: "Whitmore",
    business: "Harvard Investment Group",
    role: "Research",
    status: "live",
    photo: "/clients/harvard/assets/img/staff-research-poster.jpg",
    stageUrl: "https://avataragency.ai/clients/harvard/?staff=1",
    site: "avataragency.ai/clients/harvard",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    // Stock face as of Nov 11, plus the r2 twin if that swap landed.
    companionIds: ["67fe225a-5533-4c43-985c-81c9ccf2bc75", "3c95f2db-5c39-4785-8a8a-d4a4eef5ed2e"],
    agentIds: ["34d10ece-9d09-414d-a71e-41a51b094ecb"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Research", "research|report|market|data"],
      ["Investing", "invest|portfolio|return"],
      ["Harvard Investment Group", "harvard|investment|harrison"],
    ],
  },
  "hig-hale": {
    id: "hig-hale",
    name: "Hale",
    business: "Harvard Investment Group",
    role: "Properties",
    status: "live",
    photo: "/clients/harvard/assets/img/staff-properties-poster.jpg",
    stageUrl: "https://avataragency.ai/clients/harvard/?staff=1",
    site: "avataragency.ai/clients/harvard",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["a771d0f4-7489-49b3-98d6-e824c1f8f8a1"],
    agentIds: ["9720460a-4792-44e0-b659-47a588d3e9de"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Properties", "propert|listing|home|house"],
      ["Locations", "indiana|kokomo|newport|corona|bayside"],
      ["Harvard Investment Group", "harvard|investment|harrison"],
    ],
  },
  "thrive-michael": {
    id: "thrive-michael",
    name: "Special Agent Rivera",
    business: "THRIVE",
    role: "THRIVE speaking twin",
    status: "live",
    photo: "/assets/michael-twin.jpg",
    stageUrl: "https://avataragency.ai/thrive/",
    site: "avataragency.ai/thrive",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    // Shared with the prospecting twin on /meet/; agentIds keep the two dashboards apart.
    companionIds: ["2cd98f55-d102-4df7-920d-c81c1920565a"],
    agentIds: ["4250be63-f988-4749-b771-929ef35a84ac"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["THRIVE talks", "thrive|speak|keynote|talk|event"],
      ["AI", "\\bai\\b|artificial intelligence|agent"],
      ["Booking", "book|schedule|event|conference"],
    ],
  },
  ladybelle: {
    id: "ladybelle",
    name: "Lady Belle",
    business: "Tales of Lady Belle (Adele Harrison)",
    role: "Storybook puppy",
    status: "live",
    photo: "/ladybelle/lady-belle-still.jpg",
    stageUrl: "https://avataragency.ai/ladybelle/",
    site: "avataragency.ai/ladybelle",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["b77a0156-8bf2-4817-8028-6bcf16e22380"],
    agentIds: ["8ef4a703-b5f7-4e70-bb18-55fd1ff15364"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Kindness & fruit of the Spirit", "kind|love|joy|peace|fruit|spirit"],
      ["Stories & books", "story|book|tale|read"],
      ["Lady Belle", "belle|puppy|snoodle|dog"],
    ],
  },
  seger: {
    id: "seger",
    name: "Seger",
    business: "Armond Dalton",
    role: "Office therapist",
    status: "live",
    photo: "/clients/armonddalton/assets/seger-stage.jpg",
    stageUrl: "https://avataragency.ai/clients/armonddalton/our-team.html#seger",
    site: "avataragency.ai/clients/armonddalton",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["1ecf67e6-f68f-4f93-9591-cae5f71f108b"],
    agentIds: ["298293f3-5bb7-406a-b263-74b41acac079"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["The firm", "armond|dalton|firm|office|team"],
      ["Seger", "seger|dog|therapist|puppy"],
    ],
  },
  meet: {
    id: "meet",
    name: "Michael Rivera (Digital)",
    business: "AvatarAgency prospecting",
    role: "Prospecting twin",
    status: "live",
    photo: "/meet/twin-poster.jpg",
    stageUrl: "https://avataragency.ai/meet/",
    site: "avataragency.ai/meet",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["2cd98f55-d102-4df7-920d-c81c1920565a"],
    agentIds: ["93f77e95-e94b-48ad-8b29-ec36fe94d25c"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["AvatarAgency", "avatar|agency|twin|digital"],
      ["The prospect's business", "business|company|team|customer"],
      ["Next step", "meet|call|demo|follow"],
    ],
  },
  laurie: {
    id: "laurie",
    name: "Dr. Laurie Schreiner",
    business: "Thriving project",
    role: "Thriving twin",
    status: "live",
    photo: "/thriving-twin/laurie-poster.jpg",
    stageUrl: "https://avataragency.ai/thriving-twin/",
    site: "avataragency.ai/thriving-twin",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["ce705f38-fe95-43b2-be27-c16ff15a22b8"],
    agentIds: ["2b15ea74-ccf8-4950-b11e-1e2d5bdad8b8"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: "booking:laurie:", bookingTags: null, agentLeadSources: [], portfolio: false },
    topics: [
      ["Thriving", "thriv|college|student|purpose"],
      ["Research", "research|study|survey"],
      ["Booking", "book|schedule|call|meeting"],
    ],
  },
  "accu-ava": {
    id: "accu-ava",
    name: "Ava",
    business: "America's Christian Credit Union (ACCU)",
    role: "Member assistant",
    status: "live",
    photo: "/clients/accu/media/accu-ava-poster.jpg",
    stageUrl: "https://avataragency.ai/clients/accu/",
    site: "avataragency.ai/clients/accu",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["d0bf8c0f-9243-4a49-8762-0dbeb37bb7a2"],
    agentIds: ["0f7ffaaa-ed52-4302-b2c3-ddd888c0ac8d"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Loans", "loan|borrow|mortgage|auto"],
      ["Rates", "rate|apr|interest"],
      ["Membership", "member|join|eligib"],
      ["Accounts", "account|saving|checking"],
    ],
  },
  maya: {
    id: "maya",
    name: "Maya",
    business: "Dental Arts San Diego",
    role: "Dental practice assistant",
    status: "live",
    photo: "/avatarstages/media/maya-poster.jpg",
    stageUrl: "https://avataragency.ai/clients/dental-arts/maya/",
    site: "avataragency.ai/clients/dental-arts/maya",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["b9fcbd95-c2a7-4ae6-895d-f14317f3d800"],
    agentIds: ["aae923b9-a326-4b8f-be80-f33c654d8fa7"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Appointments", "appoint|book|schedule|visit"],
      ["Treatments", "clean|implant|veneer|invisalign|whiten"],
      ["Insurance & cost", "insur|cost|price|afford"],
    ],
  },
  "ava-real-estate": {
    id: "ava-real-estate",
    name: "Ava",
    business: "AvatarAgency Real Estate",
    role: "Real estate assistant",
    status: "live",
    photo: "/home-next/media/ava-poster.jpg",
    stageUrl: "https://avataragency.ai/real-estate",
    site: "avataragency.ai/real-estate",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["844c94bb-cfde-4b72-a4a5-ddf1a500b09a"],
    agentIds: ["ab48656c-4120-4ec1-8247-310c4e219dd8", "9b0dbd2b-b552-4558-a618-67d2c83d093d"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Listings", "listing|home|house|propert"],
      ["Real estate video", "video|film|reel|listing"],
      ["AvatarAgency", "avatar|agency|twin"],
    ],
  },
  "thrive-stephanie": {
    id: "thrive-stephanie",
    name: "Dr. Stephanie Geter",
    business: "THRIVE",
    role: "Speaking & THRIVE digital twin",
    status: "live",
    photo: "/assets/stephanie-twin.jpg",
    stageUrl: "https://avataragency.ai/thrive/",
    site: "avataragency.ai/thrive",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    // Shared with the THRIVE DOCTOR marketing twin; agentIds keep the two dashboards apart.
    companionIds: ["3397252f-5731-4f37-9740-51fd60a39597"],
    agentIds: ["de8a2f1e-2ef4-4cf7-ad86-a1b47867c04e"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["THRIVE talks", "thrive|speak|keynote|talk|event"],
      ["AI", "\\bai\\b|artificial intelligence"],
      ["Booking", "book|schedule|event|conference"],
    ],
  },
  "thrivedoctor-stephanie": {
    id: "thrivedoctor-stephanie",
    name: "Dr. Stephanie Geter",
    business: "THRIVE DOCTOR",
    role: "Branded digital twins advisor",
    status: "live",
    photo: "/assets/stephanie-twin.jpg",
    stageUrl: "https://avataragency.ai/thrivedoctor/",
    site: "avataragency.ai/thrivedoctor",
    timezone: "America/Los_Angeles",
    contact: "michael@avataragency.ai",
    companionIds: ["3397252f-5731-4f37-9740-51fd60a39597"],
    agentIds: ["0a5acfb0-6e07-496f-bdc0-16445097f039"],
    knowledgeBaseId: null,
    leadAlerts: ["michael@avataragency.ai"],
    leads: { bookingPrefix: null, bookingTags: [], agentLeadSources: [], portfolio: false },
    topics: [
      ["Digital twins", "twin|avatar|clone|digital"],
      ["AvatarAgency", "avatar agency|avataragency"],
      ["Getting a twin", "build|make|create|own"],
    ],
  },
};

// A conversation belongs to an avatar only if it came through one of that avatar's agents. Records with no agent
// (per-session connections) are left out. Missing agentIds fails closed so a shared face cannot leak sessions.
export function ownsAgent(avatar, agentId) {
  if (!avatar || !Array.isArray(avatar.agentIds) || !avatar.agentIds.length) return false;
  return !!agentId && avatar.agentIds.includes(agentId);
}
export function ownsCompanion(avatar, companionId) {
  if (!companionId) return true;                         // older cached transcripts may omit it; agent check still applies
  return !!(avatar && Array.isArray(avatar.companionIds) && avatar.companionIds.includes(companionId));
}
// Contact-form / callback sources. Empty or missing prefixes match nothing.
export function matchesAgentLead(avatar, source) {
  const prefixes = avatar && avatar.leads && avatar.leads.agentLeadSources;
  if (!Array.isArray(prefixes) || !prefixes.length) return false;
  const src = String(source || "ava-panel");
  return prefixes.some((p) => src.startsWith(p));
}
// Bookings live under a KV prefix. bookingTags, when set, keeps homepage / profile / Ethica pages apart.
export function matchesBooking(avatar, record) {
  if (!avatar || !avatar.leads || !avatar.leads.bookingPrefix) return false;
  const tags = avatar.leads.bookingTags;
  if (Array.isArray(tags) && !tags.includes((record && record.tag) || "")) return false;
  return true;
}

export function publicAvatar(a) {
  const kinds = [];
  if (a.leads.bookingPrefix) kinds.push("booking");
  if (Array.isArray(a.leads.agentLeadSources) && a.leads.agentLeadSources.length) kinds.push("contact", "callback");
  if (a.leads.portfolio) kinds.push("portfolio");
  return { id: a.id, name: a.name, business: a.business, role: a.role, status: a.status, photo: a.photo,
    stageUrl: a.stageUrl, site: a.site, timezone: a.timezone, contact: a.contact, leadAlerts: a.leadAlerts, leadKinds: kinds };
}

// Dashboard owners who see every avatar. More can be added with the DASH_ADMINS env var (comma-separated).
// Client logins (later) live in KV: dash:user:<email> -> { avatars: ["maya"], name?: "..." }.
export const ADMINS = ["michael@avataragency.ai"];

export const SITE_ORIGINS = ["https://avataragency.ai", "https://www.avataragency.ai"];
export const RETENTION_DAYS = 365;          // conversations shown for 12 months (Michael, 2026-10-05)
export const SESSION_DAYS = 30;             // a sign-in lasts 30 days on that browser
export const LEAD_STATUSES = ["new", "contacted", "won", "lost"];

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });
}
export const clip = (s, n) => String(s == null ? "" : s).trim().slice(0, n);
export const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export function randomHex(bytes) {
  const a = new Uint8Array(bytes); crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
}
export async function sha256(s) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
}
export function cookie(request, name) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return m ? m[1] : "";
}
// Same-origin check for anything that changes data (SameSite=Lax already keeps the cookie off cross-site POSTs).
export function sameOrigin(request) {
  const origin = request.headers.get("Origin") || "";
  return SITE_ORIGINS.includes(origin) || origin === new URL(request.url).origin;
}

// --- who may sign in -------------------------------------------------------------------------------------------
export function adminList(env) {
  const extra = String(env.DASH_ADMINS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  return [...new Set([...ADMINS, ...extra])];
}
export async function userFor(env, email) {
  const e = String(email || "").trim().toLowerCase();
  if (!e) return null;
  if (adminList(env).includes(e)) return { email: e, role: "admin", avatars: Object.keys(AVATARS) };
  const u = await env.AISO_KV.get("dash:user:" + e, "json");
  const avatars = u && Array.isArray(u.avatars) ? u.avatars.filter((a) => AVATARS[a]) : [];
  return avatars.length ? { email: e, role: "client", avatars } : null;
}
// The signed-in person for this request, re-checked against the access list every time, so removing someone's
// access takes effect at once instead of when their 30-day cookie runs out.
export async function getSession(env, request) {
  const sid = cookie(request, "aa_dash");
  if (!sid || !/^[a-f0-9]{64}$/.test(sid) || !env.AISO_KV) return null;
  const s = await env.AISO_KV.get("dash:sess:" + sid, "json");
  if (!s || !s.email) return null;
  const user = await userFor(env, s.email);
  return user ? { ...user, sid, since: s.createdAt || null } : null;
}
export function canSee(session, avatarId) {
  return !!(session && AVATARS[avatarId] && (session.avatars || []).includes(avatarId));
}
export function avatarFrom(context) {
  const id = new URL(context.request.url).searchParams.get("avatar") || "";
  return canSee(context.data.session, id) ? AVATARS[id] : null;
}

// --- time ------------------------------------------------------------------------------------------------------
// Napster sends unix SECONDS; our KV records hold ISO strings. Everything inside the dashboard is milliseconds.
export function ms(v) {
  if (v == null || v === "") return null;
  if (typeof v === "number") return v < 1e12 ? v * 1000 : v;
  const n = Number(v);
  if (!isNaN(n) && String(v).trim() !== "") return n < 1e12 ? n * 1000 : n;
  const p = Date.parse(v);
  return isNaN(p) ? null : p;
}
export function rangeFrom(context, fallbackDays = 30) {
  const d = parseInt(new URL(context.request.url).searchParams.get("days") || fallbackDays, 10);
  const days = [7, 30, 90, 365].includes(d) ? d : fallbackDays;
  const end = Date.now();
  return { days, start: end - days * 86400000, end, prevStart: end - 2 * days * 86400000 };
}
const fmtCache = new Map();
function fmt(tz, opts) {
  const k = tz + JSON.stringify(opts);
  if (!fmtCache.has(k)) fmtCache.set(k, new Intl.DateTimeFormat("en-US", { timeZone: tz, ...opts }));
  return fmtCache.get(k);
}
// Calendar day in the avatar's own time zone, as YYYY-MM-DD.
export function dayKey(t, tz) {
  const p = Object.fromEntries(fmt(tz, { year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}`;
}
// [weekday 0=Sun..6, hour 0..23] in the avatar's own time zone.
export function weekHour(t, tz) {
  const p = Object.fromEntries(fmt(tz, { weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return [["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), parseInt(p.hour, 10) % 24];
}

// --- KV --------------------------------------------------------------------------------------------------------
export async function listJson(kv, prefix, max = 3000) {
  const keys = [];
  let cursor;
  do {
    const r = await kv.list({ prefix, cursor, limit: 1000 });
    for (const k of r.keys) keys.push(k.name);
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor && keys.length < max);
  const out = [];
  for (let i = 0; i < keys.length; i += 25) {
    const batch = await Promise.all(keys.slice(i, i + 25).map((k) =>
      kv.get(k, "json").then((v) => (v ? { key: k, v } : null)).catch(() => null)));
    for (const b of batch) if (b) out.push(b);
  }
  return out;
}
// Short-lived memo inside one worker instance. It saves KV and Napster calls while someone clicks around; it is
// never the source of truth, so losing it costs nothing.
const memo = new Map();
export async function remember(key, ttlMs, fn) {
  const hit = memo.get(key);
  if (hit && hit.at > Date.now() - ttlMs) return hit.v;
  const v = await fn();
  memo.set(key, { at: Date.now(), v });
  if (memo.size > 400) memo.delete(memo.keys().next().value);
  return v;
}
export function forget(prefix) { for (const k of [...memo.keys()]) if (k.startsWith(prefix)) memo.delete(k); }

// --- Napster conversations -------------------------------------------------------------------------------------
export async function napster(env, path) {
  if (!env.NAPSTER_API_KEY) throw new Error("napster key missing");
  const r = await fetch(NAPSTER + path, { headers: { "X-Api-Key": env.NAPSTER_API_KEY } });
  if (!r.ok) throw new Error("napster " + r.status + " " + path.split("?")[0]);
  return r.json();
}
export function summarize(s) {
  const start = ms(s.startedAt) || ms(s.createdAt);
  const end = ms(s.closedAt);
  const status = String(s.status || "");
  return {
    id: String(s.id),
    startedAt: start,
    endedAt: end,
    durationSec: start && end ? Math.max(0, Math.round((end - start) / 1000)) : null,
    visitor: s.externalClientId ? String(s.externalClientId) : null,
    agentId: (s.agent && s.agent.id) || s.agentId || null,
    failed: status === "failed",                        // the visitor's video never connected
    live: !!status && !["closed", "failed", "ended", "expired"].includes(status),
  };
}
// Every conversation the avatar has had in the last 12 months, newest first.
export async function listSessions(env, avatar) {
  return remember("sessions:" + avatar.id, 60000, async () => {
    const seen = new Map();
    for (const cid of avatar.companionIds) {
      for (let p = 0; p < 12; p++) {
        let r;
        try { r = await napster(env, `/sessions?companionId=${cid}&pageIndex=${p}&pageSize=25`); }
        catch (e) { if (p === 0 && cid === avatar.companionIds[0]) throw e; break; }
        const items = Array.isArray(r) ? r : (r.items || []);
        let added = 0;
        for (const s of items) if (s && s.id && !seen.has(s.id)) {
          added++;                                     // counts every new record, so paging still stops correctly
          const sum = summarize(s);
          if (ownsAgent(avatar, sum.agentId)) seen.set(s.id, sum); else seen.set(s.id, null);
        }
        const total = Array.isArray(r) ? null : r.totalCount;
        if (Array.isArray(r) || items.length < 25 || !added || (total != null && (p + 1) * 25 >= total)) break;
      }
    }
    const floor = Date.now() - RETENTION_DAYS * 86400000;
    return [...seen.values()].filter((s) => s && s.startedAt && s.startedAt >= floor).sort((a, b) => b.startedAt - a.startedAt);
  });
}
// One conversation with its transcript. A closed conversation never changes, so it is kept in KV for 12 months.
export async function sessionDetail(env, id) {
  const ck = "dash:conv:" + id;
  const hit = await env.AISO_KV.get(ck, "json");
  if (hit) return hit;
  const s = await napster(env, "/sessions/" + encodeURIComponent(id));
  const d = {
    ...summarize(s),
    companionId: s.companionId || (s.companion && s.companion.id) || null,
    messages: ((s.conversation && s.conversation.items) || [])
      .map((m) => ({ who: /assistant|agent|companion/i.test(m.role || "") ? "avatar" : "visitor", text: String(m.text || "").trim(), at: ms(m.timestamp) }))
      .filter((m) => m.text),
  };
  if (!d.live) await env.AISO_KV.put(ck, JSON.stringify(d), { expirationTtl: RETENTION_DAYS * 86400 });
  return d;
}
// Transcripts for many conversations, a few at a time. `cap` limits fresh Napster fetches per request (a Worker
// may make only so many outbound calls); everything fetched once is cached, so the next load fills the rest.
export async function detailsFor(env, sessions, cap = 35) {
  const out = new Map();
  let fetched = 0, missing = 0;
  const queue = sessions.filter((s) => !s.failed);
  async function worker() {
    while (queue.length) {
      const s = queue.shift();
      const cached = await env.AISO_KV.get("dash:conv:" + s.id, "json");
      if (cached) { out.set(s.id, cached); continue; }
      if (fetched >= cap) { missing++; continue; }
      fetched++;
      try { out.set(s.id, await sessionDetail(env, s.id)); } catch (e) { missing++; }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  return { map: out, missing };
}

// --- leads -----------------------------------------------------------------------------------------------------
// One inbox from four sources: strategy-call bookings, the contact form, callback requests, portfolio requests.
async function leadRecords(env, avatar) {
  return remember("leads:" + avatar.id, 15000, async () => {
    const kv = env.AISO_KV;
    const L = [];
    if (avatar.leads.bookingPrefix) {
      for (const { key, v } of await listJson(kv, avatar.leads.bookingPrefix)) {
        if (!matchesBooking(avatar, v)) continue;   // another page's booking
        L.push({
          id: key, kind: "booking", name: v.name || "", email: v.email || "", phone: v.phone || "",
          detail: v.notes || "", callAt: v.start_time || null, callLabel: v.whenPT || v.when || "",
          createdAt: v.createdAt || null, booked: v.status === "booked" || (!v.status && !!(v.when || v.start_time)),
          problem: v.status === "failed" ? "The calendar did not accept this booking. Contact them to set a time." : "",
          sessionId: v.sessionId || "", reschedule: (v.calendly && v.calendly.reschedule_url) || "",
        });
      }
    }
    if (Array.isArray(avatar.leads.agentLeadSources) && avatar.leads.agentLeadSources.length) {
      for (const { key, v } of await listJson(kv, "lead:agent:")) {
        if (!matchesAgentLead(avatar, v.source)) continue;
        L.push({
          id: key, kind: v.callback ? "callback" : "contact", name: v.name || "", email: v.email || "", phone: v.phone || "",
          detail: v.need || "", createdAt: v.createdAt || null, sessionId: "",
        });
      }
    }
    if (avatar.leads.portfolio) {
      const byEmail = new Map();
      const merge = (email, f) => {
        if (!email) return;
        const cur = byEmail.get(email) || { email };
        cur.name = cur.name || f.name || "";
        cur.company = cur.company || f.company || "";
        if (f.requestedAt && (!cur.requestedAt || f.requestedAt < cur.requestedAt)) cur.requestedAt = f.requestedAt;
        if (f.openedAt && (!cur.openedAt || f.openedAt < cur.openedAt)) cur.openedAt = f.openedAt;
        byEmail.set(email, cur);
      };
      // pf:req (permanent, since 2026-10-05) + pf:confirm (7-day link) + pf:lead (written when the link is opened).
      for (const { v } of await listJson(kv, "pf:req:")) merge(v.email, { name: v.name, company: v.company, requestedAt: v.createdAt });
      for (const { v } of await listJson(kv, "pf:confirm:")) merge(v.email, { name: v.name, company: v.company, requestedAt: v.createdAt, openedAt: v.confirmedAt });
      for (const { v } of await listJson(kv, "pf:lead:")) merge(v.email, { name: v.name, company: v.company, openedAt: v.confirmedAt });
      // Requests from before pf:req existed survive only as their consent record (when the box was ticked).
      for (const { key, v } of await listJson(kv, "consent:email:")) {
        if (v.form === "portfolio") merge(key.slice("consent:email:".length), { name: v.name, requestedAt: v.at });
      }
      for (const p of byEmail.values()) {
        L.push({
          id: "pf:" + p.email, kind: "portfolio", name: p.name || "", email: p.email, phone: "",
          detail: p.company ? "Company: " + p.company : "", createdAt: p.requestedAt || p.openedAt || null,
          openedAt: p.openedAt || null, sessionId: "",
        });
      }
    }
    return L.filter((l) => l.createdAt).sort((a, b) => ms(b.createdAt) - ms(a.createdAt));
  });
}
// Lead status (New / Contacted / Won / Lost) and the owner's note, kept for each avatar in one KV record.
export async function leadStates(env, avatar) {
  return (await env.AISO_KV.get("dash:leadstate:" + avatar.id, "json")) || {};
}
export async function collectLeads(env, avatar) {
  const [recs, states] = await Promise.all([leadRecords(env, avatar), leadStates(env, avatar)]);
  return recs.map((r) => {
    const s = states[r.id];
    return { ...r, status: (s && s.status) || "new", note: (s && s.note) || "", statusAt: (s && s.at) || null };
  });
}
export async function leadExists(env, avatar, id) {
  if ((await leadRecords(env, avatar)).some((l) => l.id === id)) return true;
  forget("leads:" + avatar.id);                              // maybe newer than this instance's memo
  return (await leadRecords(env, avatar)).some((l) => l.id === id);
}
export function forgetLeads(avatar) { forget("leads:" + avatar.id); }
// What the browser gets for one lead.
export function leadOut(l) {
  return {
    id: l.id, kind: l.kind, name: l.name, email: l.email, phone: l.phone, detail: l.detail,
    createdAt: ms(l.createdAt), callAt: ms(l.callAt), callLabel: l.callLabel || "", booked: !!l.booked,
    problem: l.problem || "", reschedule: l.reschedule || "", openedAt: ms(l.openedAt),
    status: l.status, note: l.note, statusAt: ms(l.statusAt), sessionId: l.sessionId || "",
  };
}

// Tie each lead to the conversation it came from. Bookings carry their session id. A form filled in during or just
// after a conversation is matched by time (the visitor had the panel open while talking, or right after).
export function matchLeads(sessions, leads) {
  const live = sessions.filter((s) => !s.failed);
  const byId = new Map(live.map((s) => [s.id, s]));
  for (const l of leads) {
    if (l.sessionId && byId.has(l.sessionId)) continue;
    const t = ms(l.createdAt);
    let best = null, bestGap = Infinity;
    for (const s of live) {
      const end = s.endedAt || s.startedAt;
      if (t < s.startedAt - 60000 || t > end + 20 * 60000) continue;
      const gap = t <= end ? 0 : t - end;
      if (gap < bestGap) { best = s; bestGap = gap; }
    }
    l.sessionId = best ? best.id : "";
  }
  const outcomes = new Map();
  for (const l of leads) {
    if (!l.sessionId) continue;
    const o = outcomes.get(l.sessionId) || { kinds: [], leads: [] };
    if (!o.kinds.includes(l.kind)) o.kinds.push(l.kind);
    o.leads.push({ id: l.id, name: l.name, kind: l.kind });
    outcomes.set(l.sessionId, o);
  }
  return outcomes;
}
// A visitor id seen in an earlier conversation = a returning visitor.
export function markReturning(sessions) {
  const seen = new Set();
  for (const s of [...sessions].sort((a, b) => a.startedAt - b.startedAt)) {
    if (!s.visitor || s.failed) continue;
    s.returning = seen.has(s.visitor);
    seen.add(s.visitor);
  }
  return sessions;
}

// --- reading transcripts ---------------------------------------------------------------------------------------
// The avatar saying she could not help: the knowledge gaps worth filling.
const UNSURE = /\b(?:i (?:don['’]t|do not) (?:have|know)|i['’]?m not (?:sure|certain)|i am not (?:sure|certain)|i can['’]?t (?:help with|answer|say for sure|confirm)|i (?:wasn['’]t|was not) able to find|(?:don['’]t|do not) have (?:that|those|any|specific|detailed|exact) (?:info|information|details|numbers)|outside (?:of )?what i (?:know|cover)|beyond what i (?:know|can)|i['’]?d (?:recommend|suggest) (?:reaching out|contacting|asking))/i;
const FILLER = /^(?:hi|hello|hey|yes|yeah|yep|no|nope|ok|okay|sure|thanks|thank you|great|cool|bye|goodbye|hmm+|um+|uh+)[\s.!?,]*$/i;

export function couldNotAnswer(text) { return UNSURE.test(text || ""); }
export function substantive(text) {
  const t = String(text || "").trim();
  return t.split(/\s+/).length >= 3 && !FILLER.test(t);
}
export function firstQuestion(d) {
  const m = (d.messages || []).find((x) => x.who === "visitor" && substantive(x.text));
  return m ? m.text : "";
}
export function previewOf(d) {
  const q = firstQuestion(d);
  if (q) return q;
  const v = (d.messages || []).find((x) => x.who === "visitor");
  return v ? v.text : "";
}
