/**
 * Who is visiting a portal, from a password sign-in (2026-12-12, Michael: "we know who's on the portal pages ... marked as the
 * person that has logged in"). Used by /api/review (and the private Schreiner draft gate) next to the personal review codes.
 *
 * The signed-in session is authoritative on the server and maps onto the same identity a review code gives:
 *   account role "admin"  -> { role: "owner",  name: "Michael" }   on every portal ("*")
 *   account role "staff"  -> { role: "staff",  name: <review name> } only on the slugs in the account
 *   account role "client" -> { role: "client", name: <review name> } only on the slugs in the account
 * <review name> is the account's review_name (else the first word of its name), e.g. "Laurie", "Adele", "Stephanie", so comments,
 * pins, approvals, ticks and answers are stamped with exactly the names the review codes use, and per-name rules (only Laurie
 * may write the schreiner-answers board) hold whichever way the person signed in.
 * Accounts with a temporary password (must_change), disabled accounts, ended sessions and old password versions give null.
 */
import { configured, getClientSession, reviewNameOf, canAccess } from "./client-auth.js";

export async function sessionIdentity(env, request, site) {
  if (!configured(env) || !site) return null;
  const s = await getClientSession(env, request, { deep: true });
  if (!s || s.mc || !s.user) return null;
  if (s.r === "admin") return { role: "owner", name: reviewNameOf(s.user) || "Michael", email: s.e, via: "login" };
  if (!canAccess(s, site)) return null;   // the slugs on the account, or their child (PARENT_SLUG)
  const name = reviewNameOf(s.user);
  if (!name) return null;
  return { role: s.r === "staff" ? "staff" : "client", name, email: s.e, via: "login" };
}
