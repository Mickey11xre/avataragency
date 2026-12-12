/**
 * Gate for the private "reach" review page (Deming R3-1, Michael 2026-12-12). Owner and Laurie only, same as the intake draft;
 * everyone else gets a 404. See _lib/draft-gate.js.
 */
import { draftGate } from "../../../_lib/draft-gate.js";

export const onRequest = draftGate({ slug: "reach-752cdf956f", cookie: "aa_rv_schreiner_reach" });
