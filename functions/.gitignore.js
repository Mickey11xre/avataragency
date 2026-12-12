/**
 * Repository dotfile that sits in the deployed folder and has no place on the web (Deming R3-1, 2026-12-12). It gets a 404.
 * Every tracked dotfile needs one of these; scripts/schreiner-portal-round3-server-test.mjs fails when one is missing.
 */
import { notFound } from "./_lib/draft-gate.js";

export async function onRequest() { return notFound(); }
