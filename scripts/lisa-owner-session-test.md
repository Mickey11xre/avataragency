# Owner Lisa access with no review code

Michael can open every client portal and talk to Lisa without typing an access code. Andre and Laurie still use their own private review codes.

## How it works

`/api/lisa` and `/api/review-pins` still accept a review code in `X-Review-Code` (and, for pins, `?code=`). If that header is missing or is not a valid code for the site, the handler also accepts a signed-in **client-login admin** session:

- Cookie: `aa_cl`
- Signed with `CLIENT_SESSION_SECRET` (HMAC-SHA256, same format as `functions/_lib/client-auth.js` on the client-login branch)
- Payload role `r` must be `"admin"`
- Must-change (`mc`) must be false
- Token must be unexpired

That session is treated as owner `*` (every portal). A client-role session is not enough; those clients keep using their access codes.

The front end (`clients/_review/review.js`) no longer bails out when there is no stored review code. It calls the API with `credentials: "same-origin"` so the `aa_cl` cookie is sent. If the session is an owner, Lisa turns on even when the site flag is `preview` (no `&lisa=1` needed). Clients on a `preview` site still use `&lisa=1` once, as before.

When `CLIENT_AUTH` is bound (after client-login is merged and wired), the session id and user record are also checked, so logout, a password reset, or a disabled account take effect. When only the secret is bound (this preview, before that merge), a valid unexpired admin token is accepted so the path can be tested now.

## Local test (this preview branch, client-login not merged)

From `C:\Dev\lisa-portals`, with no production KV, no `XAI_API_KEY`, and no Resend:

```
npx wrangler pages dev . --port 8788 --ip 127.0.0.1 --kv REVIEWS --persist-to <a local folder outside the repo> --var LISA_MOCK:1 --var CLIENT_SESSION_SECRET:<a 32+ character test secret>
```

Then run:

```
node scripts/lisa-portals-preview-test.mjs --codes <path to codes.txt, not in the repo>
```

The script mints a short-lived admin token with the same test secret, and asserts:

- `GET /api/lisa?site=aneidich` and `?site=schreiner` with `Cookie: aa_cl=...` and **no** `X-Review-Code` return 200, `role: "owner"`
- A client-role token, an expired token, a bad signature, and no cookie all return 401
- Andre's code works only on `aneidich`; Laurie's code works only on `schreiner`
- No access code or session returns 401

Do not put the test secret or any access code in chat, in this file, or in the repo.

## After client-login merges

1. Bind the same `CLIENT_SESSION_SECRET` (and `CLIENT_AUTH`) the client-login app uses.
2. Sign in as the owner (admin role) on the client-login flow.
3. Open `/clients/aneidich/` and `/clients/schreiner/` with no `?review=` query. Lisa should appear. No passcode.
4. Sign out, or sign in as a client-role user: Lisa should not open without that client's access code.

## Cloudflare Pages preview of this branch

Previews historically sit behind Cloudflare Access (`*.avataragency.pages.dev`), so a raw curl from outside may 302. To test the owner path on a preview:

- Set `CLIENT_SESSION_SECRET` on the preview (a preview-only secret is fine until client-login merges). Never commit it.
- Until client-login is on the same deployment, mint a test admin token locally (`node scripts/lisa-portals-preview-test.mjs --mint --secret-env CLIENT_SESSION_SECRET`) and call `/api/lisa?site=aneidich` with `Cookie: aa_cl=...` and no review-code header, from a session that can pass Access if the hostname is gated.
- After merge, sign in as the owner and open the portal URLs with no code.

Production `main` is unchanged by this branch. Do not merge until Michael says so.
