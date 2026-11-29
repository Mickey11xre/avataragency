// Renders the front desk knowledge base as markdown for Michael's text approval.
// Usage: node scripts/frontdesk-kb-render.mjs > kb.md
import { KB, KB_VERSION, KB_STATUS, KB_UPDATED } from "../functions/_lib/frontdesk-kb.js";
const out = [`# AvatarAgency front desk: public knowledge base v${KB_VERSION}`, "",
  `Status: **${KB_STATUS.toUpperCase()}**. Updated ${KB_UPDATED}. ${KB.length} entries.`, "",
  "Every entry is served word for word by the front desk (/agent, /agent/ask), with its source URLs. Nothing else is answered.",
  "Pricing follows Michael's Nov 29 decision (full llms.txt rate card), except Claude Coaching, which has no price (case by case).", ""];
let sec = "";
for (const e of KB) {
  if (e.section !== sec) { sec = e.section; out.push("## " + sec, ""); }
  out.push(`### ${e.title}  \`${e.id}\``, "", e.text, "", "Sources: " + e.sources.join(" · "), "");
}
console.log(out.join("\n"));
