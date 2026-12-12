/**
 * Dr. Alena Nawrocki's paperwork under /clients/anawrocki/paperwork/ (invoice, service agreements, AI referral audit).
 * Michael approved gating it on 2026-12-12. Owner only (Michael's owner link or his passcode-free session): her portal has no
 * reviewer code or identity in functions/_lib/reviewers.js. Everyone else gets a 404. See _lib/draft-gate.js.
 */
import { ownerGate } from "../../../_lib/draft-gate.js";

export const onRequest = ownerGate({ folder: "/clients/anawrocki/paperwork", cookie: "aa_rv_owner_anawrocki_paperwork" });
