/**
 * Guard for everything served under /thrivingincollege/ (Deming R3-1, Michael 2026-12-12).
 *
 * This site is built from thrivingincollege/_src into this folder, and the folder is deployed as it is, so the whole source
 * tree (_src: private review pages, original-site notes, Pages Function source, price data) and the build scripts were
 * downloadable by anyone. They are not part of the site, so they get a 404 here.
 *
 * The private review pages under /thrivingincollege/review/ are gated by their own middleware (owner and Laurie only).
 * This file makes sure nothing under review/ is reachable another way: only the exact gated addresses go on to those gates;
 * the review folder itself, other slugs, and any spelling of the address that would skip a gate (upper case, percent
 * encoding, doubled slashes) get a 404.
 */
import { notFound } from "../_lib/draft-gate.js";
import { isBlocked } from "../_lib/thriving-guard.js";

export async function onRequest(context) {
  if (isBlocked(new URL(context.request.url).pathname)) return notFound();
  return context.next();
}
