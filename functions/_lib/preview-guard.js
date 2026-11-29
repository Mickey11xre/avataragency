/**
 * Preview-only safety: this branch may be deployed as a Pages preview that still
 * shares the production REVIEWS KV binding. Never write production keys or send
 * email unless this is the production main deployment.
 * On Cloudflare Pages, CF_PAGES_BRANCH is "main" for production and the branch
 * name for preview deployments. Local wrangler pages dev leaves it unset.
 */
export function isPreviewDeploy(env) {
  const branch = (env && env.CF_PAGES_BRANCH) || "";
  return !branch || branch !== "main";
}
export function kvKey(env, key) {
  return isPreviewDeploy(env) ? "preview:" + key : key;
}
export function allowEmail(env) {
  return !isPreviewDeploy(env);
}

/**
 * Whether to send studio review / Lisa-talk emails for this actor.
 *
 * Owner-role and owner-session events are muted by default so Michael's own
 * portal visits, pin comments, Send/box digests, and Lisa talk reports do not
 * email studio@ / Charles / michael@. Set NOTIFY_OWNER_EVENTS=1 on the Pages
 * project to turn those owner alerts back on. Any other value, or an unset
 * var, stays muted.
 *
 * Identification is only env-backed: reviewers.js role "owner" (the owner
 * access code) or ownerFromClientLogin (aa_cl admin session). A self-declared
 * name such as the "Reviewing as" dropdown on Schreiner pages is NOT used
 * here and must not be used to mute, because anyone can pick "Michael".
 *
 * Client and other reviewer roles (Laurie, Stephanie, Andre, Greg, and others)
 * still follow allowEmail() only. Spend-cap alerts are not actor-specific;
 * they keep using allowEmail() directly.
 */
export function allowActorEmail(env, actor) {
  if (!allowEmail(env)) return false;
  if (actor && actor.role === "owner" && (!env || env.NOTIFY_OWNER_EVENTS !== "1")) return false;
  return true;
}
