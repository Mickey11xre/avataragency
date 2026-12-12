/**
 * Internal meeting prep page (Deming R3-1, 2026-12-12).
 * Owner only (Michael's owner link or his passcode-free session); everyone else gets a 404. See _lib/draft-gate.js.
 */
import { ownerGate } from "../../_lib/draft-gate.js";

export const onRequest = ownerGate({ folder: "/internal/napster-prep-0731", cookie: "aa_rv_owner_napster" });
