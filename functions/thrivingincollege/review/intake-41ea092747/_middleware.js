/**
 * Gate for the private Smart Order Intake draft (Deming R2-3, Michael 2026-12-12). Owner, Laurie and (Michael 2026-12-23) Stephanie; see _lib/draft-gate.js.
 * The portal adds ?review=<code> to the draft link only for a signed-in Laurie or owner; the address itself is not in the
 * page source that anonymous visitors receive.
 */
import { draftGate } from "../../../_lib/draft-gate.js";

export const onRequest = draftGate({ slug: "intake-41ea092747", cookie: "aa_rv_schreiner_draft", staff: true });
