#!/usr/bin/env node
/**
 * Local checks for the avatar dashboard registry: every live Napster avatar is listed,
 * agent IDs isolate shared faces, and lead sources stay on the avatar that captured them.
 * No network, no KV, no secrets.
 *
 *   node scripts/dash-avatars-isolation-test.mjs
 */
import {
  AVATARS, ownsAgent, ownsCompanion, matchesAgentLead, matchesBooking, publicAvatar,
} from "../functions/_lib/dash.js";

const results = [];
function pass(name, extra) {
  results.push({ ok: true, name });
  console.log("PASS  " + name + (extra ? "  — " + extra : ""));
}
function fail(name, extra) {
  results.push({ ok: false, name });
  console.log("FAIL  " + name + "  — " + String(extra || ""));
}
function check(name, cond, extra) {
  if (cond) pass(name, extra);
  else fail(name, extra);
}

const ids = Object.keys(AVATARS);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

check("registry starts with the two existing Avas, then Santa, then Ethica Thrive NV2",
  ids[0] === "ava" && ids[1] === "ava-profile" && ids[2] === "santa" && ids[3] === "ethica-thrive-new",
  ids.slice(0, 4).join(", "));

const EXPECTED = [
  "ava", "ava-profile", "santa", "ethica-thrive-new", "ethica-thrive", "linda",
  "hig-harrison", "hig-sterling", "hig-whitmore", "hig-hale", "thrive-michael",
  "ladybelle", "seger", "meet", "laurie", "accu-ava", "maya", "ava-real-estate",
  "thrive-stephanie", "thrivedoctor-stephanie",
];
check("every confirmed live Napster avatar is in the registry",
  EXPECTED.every((id) => AVATARS[id]) && ids.length === EXPECTED.length && ids.length === 20,
  ids.join(", "));

const LEFT_OUT = ["real-estate-ava", "thrivedoctor", "ethica"];
check("HeyGen /ethica/ and unused keys stay out",
  LEFT_OUT.every((id) => !AVATARS[id]));

check("Harvard Investment Group Harrison is never shortened",
  AVATARS["hig-harrison"] && AVATARS["hig-harrison"].name === "Harvard Investment Group Harrison"
    && !JSON.stringify(AVATARS).includes("HIG Harrison"));

check("Harvard Investment Group Harrison points at the live Harvard Investment Group site",
  AVATARS["hig-harrison"].companionIds.join() === "db4a8897-ed1c-4ebc-94ba-f92b9a53d24e"
    && AVATARS["hig-harrison"].agentIds.join() === "51acf130-ee2a-4cf2-a576-69c99b82edf5"
    && AVATARS["hig-harrison"].stageUrl === "https://harvardinvestmentgroup.com/"
    && AVATARS["hig-harrison"].site === "harvardinvestmentgroup.com");

check("/ethica/ HeyGen stage is not registered",
  Object.values(AVATARS).every((a) => !/avataragency\.ai\/ethica\/?$/.test(a.stageUrl) && a.site !== "avataragency.ai/ethica"));

for (const a of Object.values(AVATARS)) {
  check(a.id + " has full companion and agent IDs",
    Array.isArray(a.companionIds) && a.companionIds.length && a.companionIds.every((id) => UUID.test(id))
      && Array.isArray(a.agentIds) && a.agentIds.length && a.agentIds.every((id) => UUID.test(id)));
  check(a.id + " keeps engine IDs off the public payload",
    !("companionIds" in publicAvatar(a)) && !("agentIds" in publicAvatar(a)) && !("knowledgeBaseId" in publicAvatar(a)));
}

const agentOwner = new Map();
let agentClash = "";
for (const a of Object.values(AVATARS)) {
  for (const id of a.agentIds) {
    if (agentOwner.has(id)) agentClash = id + " on " + agentOwner.get(id) + " and " + a.id;
    agentOwner.set(id, a.id);
  }
}
check("no agent ID is shared across dashboard avatars", !agentClash, agentClash);

const homepage = AVATARS.ava;
const profile = AVATARS["ava-profile"];
const santa = AVATARS.santa;
const ethicaNew = AVATARS["ethica-thrive-new"];
const ethicaOld = AVATARS["ethica-thrive"];
const rivera = AVATARS["thrive-michael"];
const meet = AVATARS.meet;
const harrison = AVATARS["hig-harrison"];
const sterling = AVATARS["hig-sterling"];
const stephanieThrive = AVATARS["thrive-stephanie"];
const stephanieDoctor = AVATARS["thrivedoctor-stephanie"];
const accu = AVATARS["accu-ava"];
const maya = AVATARS.maya;
const realEstate = AVATARS["ava-real-estate"];

check("homepage Ava and Boardsi Ava share a face but not an agent",
  homepage.companionIds.includes(profile.companionIds[0])
    && ownsAgent(homepage, homepage.agentIds[0]) && !ownsAgent(homepage, profile.agentIds[0])
    && ownsAgent(profile, profile.agentIds[0]) && !ownsAgent(profile, homepage.agentIds[0]));

check("Special Agent Rivera and /meet/ share a face but not sessions",
  rivera.companionIds[0] === meet.companionIds[0]
    && ownsCompanion(rivera, meet.companionIds[0]) && ownsCompanion(meet, rivera.companionIds[0])
    && ownsAgent(rivera, rivera.agentIds[0]) && !ownsAgent(rivera, meet.agentIds[0])
    && ownsAgent(meet, meet.agentIds[0]) && !ownsAgent(meet, rivera.agentIds[0]));

check("Harvard Investment Group Harrison does not own staff agents",
  ownsAgent(harrison, harrison.agentIds[0]) && !ownsAgent(harrison, sterling.agentIds[0])
    && ownsAgent(sterling, sterling.agentIds[0]) && !ownsAgent(sterling, harrison.agentIds[0]));

check("Stephanie's /thrive/ and /thrivedoctor/ agents share a face but not sessions",
  stephanieThrive.companionIds[0] === "3397252f-5731-4f37-9740-51fd60a39597"
    && stephanieDoctor.companionIds[0] === stephanieThrive.companionIds[0]
    && ownsCompanion(stephanieThrive, stephanieDoctor.companionIds[0])
    && ownsCompanion(stephanieDoctor, stephanieThrive.companionIds[0])
    && ownsAgent(stephanieThrive, stephanieThrive.agentIds[0])
    && !ownsAgent(stephanieThrive, stephanieDoctor.agentIds[0])
    && ownsAgent(stephanieDoctor, stephanieDoctor.agentIds[0])
    && !ownsAgent(stephanieDoctor, stephanieThrive.agentIds[0]));

check("newly added avatars keep empty lead capture and the requested engine IDs",
  accu.companionIds[0] === "d0bf8c0f-9243-4a49-8762-0dbeb37bb7a2"
    && accu.agentIds[0] === "0f7ffaaa-ed52-4302-b2c3-ddd888c0ac8d"
    && maya.companionIds[0] === "b9fcbd95-c2a7-4ae6-895d-f14317f3d800"
    && maya.agentIds[0] === "aae923b9-a326-4b8f-be80-f33c654d8fa7"
    && realEstate.companionIds[0] === "844c94bb-cfde-4b72-a4a5-ddf1a500b09a"
    && realEstate.agentIds.includes("ab48656c-4120-4ec1-8247-310c4e219dd8")
    && realEstate.agentIds.includes("9b0dbd2b-b552-4558-a618-67d2c83d093d")
    && [accu, maya, realEstate, stephanieThrive, stephanieDoctor].every((a) =>
      a.knowledgeBaseId == null && a.leads.bookingPrefix == null
      && a.leads.agentLeadSources.length === 0 && a.leads.portfolio === false
      && publicAvatar(a).leadKinds.length === 0));

check("missing agentIds fails closed",
  ownsAgent({ companionIds: homepage.companionIds }, homepage.agentIds[0]) === false
    && ownsAgent({ agentIds: [] }, homepage.agentIds[0]) === false);

check("Santa leads stay on Santa",
  matchesAgentLead(santa, "santa-page")
    && !matchesAgentLead(homepage, "santa-page")
    && !matchesAgentLead(profile, "santa-page")
    && !matchesAgentLead(ethicaNew, "santa-page"));

check("Ethica panel and Ethica-page bookings stay on Ethica Thrive NV2",
  matchesAgentLead(ethicaNew, "ethica-panel")
    && matchesBooking(ethicaNew, { tag: " (Ethica page)" })
    && !matchesAgentLead(homepage, "ethica-panel")
    && !matchesBooking(homepage, { tag: " (Ethica page)" })
    && !matchesAgentLead(ethicaOld, "ethica-panel")
    && !matchesBooking(ethicaOld, { tag: " (Ethica page)" })
    && !matchesBooking(profile, { tag: " (Ethica page)" }));

check("homepage and Boardsi bookings stay on their own dashboards",
  matchesBooking(homepage, { tag: "" })
    && !matchesBooking(homepage, { tag: " (Boardsi profile)" })
    && matchesBooking(profile, { tag: " (Boardsi profile)" })
    && !matchesBooking(profile, { tag: "" })
    && matchesAgentLead(homepage, "ava-panel")
    && !matchesAgentLead(homepage, "Boardsi profile")
    && matchesAgentLead(profile, "Boardsi profile"));

check("avatars with no lead capture match no contact or booking records",
  !matchesAgentLead(ethicaOld, "ethica-panel")
    && !matchesAgentLead(harrison, "santa-page")
    && !matchesAgentLead(accu, "ava-panel")
    && !matchesAgentLead(maya, "santa-page")
    && !matchesBooking(harrison, { tag: "" })
    && publicAvatar(harrison).leadKinds.length === 0
    && publicAvatar(santa).leadKinds.includes("contact")
    && publicAvatar(ethicaNew).leadKinds.includes("booking"));

check("Laurie bookings use her own KV prefix",
  AVATARS.laurie.leads.bookingPrefix === "booking:laurie:"
    && homepage.leads.bookingPrefix === "booking:ava:"
    && matchesBooking(AVATARS.laurie, {})
    && AVATARS.laurie.leads.bookingPrefix !== homepage.leads.bookingPrefix);

const failed = results.filter((r) => !r.ok);
console.log("\n" + (results.length - failed.length) + "/" + results.length + " passed");
if (failed.length) process.exit(1);
