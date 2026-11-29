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
