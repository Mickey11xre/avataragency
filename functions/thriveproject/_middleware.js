/**
 * /thriveproject/_src is the build source of the pitch page (template, build script, frames). The page is built into
 * /thriveproject/index.html and does not use _src at run time, so the source folder is not served (Michael 2026-12-12).
 */
import { notFound } from "../_lib/draft-gate.js";
import { hasSrcSegment } from "../_lib/path-guard.js";

export async function onRequest(context) {
  if (hasSrcSegment(new URL(context.request.url).pathname)) return notFound();
  return context.next();
}
