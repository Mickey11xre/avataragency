#!/usr/bin/env python3
"""Deployed-preview checks for the Schreiner portal branch: anonymous GETs only (never a code, a cookie or a body).

  python3 scripts/schreiner-portal-deployed-check.py [--env /path/to/cf-access-preview.env] [--host schreiner-portal-v2.avataragency.pages.dev]
                                                    [--thriving-host schreiner-portal-v2.thrivingincollege.pages.dev] [--json out.json]

The preview sits behind Cloudflare Access, so the two service-token headers are read from the env file (CF_ACCESS_CLIENT_ID,
CF_ACCESS_CLIENT_SECRET) and sent on every request; they are never printed. The token only gets the request past Access: the pages and
APIs still treat the visitor as anonymous (no review code, no cookie).

Prints one line per path (status after following up to 3 same-host redirects) and exits 1 when any expectation fails.
Expectations (Michael 2026-12-12, Deming R3-1): private drafts, source folders, build scripts, code folders and dotfiles answer 404;
the list of an intake's uploaded files and the boards of the portal (no code) answer 401; repeated-slash paths redirect (301) and then hold the same gates; pages that must keep working answer 200.
"""
import argparse, json, sys, urllib.request, urllib.error, urllib.parse

ap = argparse.ArgumentParser()
ap.add_argument("--env", default="/workspace/secrets/cf-access-preview.env")
ap.add_argument("--host", default="schreiner-portal-v2.avataragency.pages.dev")
ap.add_argument("--thriving-host", default="schreiner-portal-v2.thrivingincollege.pages.dev")
ap.add_argument("--json", default=None)
a = ap.parse_args()

env = {}
for line in open(a.env, encoding="utf-8"):
    if "=" in line:
        k, v = line.strip().split("=", 1); env[k] = v.strip().strip('"')
HEAD = {"CF-Access-Client-Id": env["CF_ACCESS_CLIENT_ID"], "CF-Access-Client-Secret": env["CF_ACCESS_CLIENT_SECRET"], "User-Agent": "schreiner-portal-deployed-check/1"}

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kw): return None
opener = urllib.request.build_opener(NoRedirect)

def get(host, path):
    url = "https://" + host + path
    for _ in range(4):
        try:
            r = opener.open(urllib.request.Request(url, headers=HEAD, method="GET"), timeout=40); body = r.read(300)
            return r.status, (r.headers.get("content-type") or "")[:30], len(body)
        except urllib.error.HTTPError as e:
            if e.code in (301, 302, 307, 308) and e.headers.get("location"):
                nxt = urllib.parse.urljoin(url, e.headers["location"])
                if urllib.parse.urlparse(nxt).netloc != host or "/cdn-cgi/access" in nxt: return e.code, "redirect-out", 0
                url = nxt; continue
            return e.code, (e.headers.get("content-type") or "")[:30], 0
        except Exception as ex:
            return "ERR", str(ex)[:40], 0
    return "LOOP", "", 0

A = "avataragency"
SRC = ["/thrivingincollege/_src/", "/thrivingincollege/_src/pages/", "/thrivingincollege/_src/pages/review/intake-41ea092747/", "/thrivingincollege/_src/pages/review/reach-752cdf956f/",
       "/thrivingincollege/_src/pages/review/reach-752cdf956f/index.html", "/thrivingincollege/_src/redirects.txt", "/thrivingincollege/_src/data/site.json", "/thrivingincollege/_src/data/prices.json",
       "/thrivingincollege/_src/original-site/README.md", "/thrivingincollege/_src/functions/api/contact.js", "/thrivingincollege/_src/functions/api/checkout.js", "/thrivingincollege/_src/files/permissions-request.pdf",
       "/thrivingincollege/_src/original-site/edits-2026-09-19/Website%20List%20of%20Edits_Sept%202026.docx", "/thrivingincollege/%5Fsrc/pages/", "/thrivingincollege//_src/pages/",
       "/thriveproject/_src/", "/thriveproject/_src/README.md", "/thriveproject/_src/build.js", "/thriveproject/%5Fsrc/README.md",
       "/thrivingincollege/build.js", "/thrivingincollege/check-served.js", "/thrivingincollege/sync-prices.js", "/thrivingincollege/strip-comments.js"]
CODE = ["/scripts/", "/scripts/serve.js", "/scripts/lisa-policies-isolation-test.mjs", "/scripts/schreiner-portal-round3-server-test.mjs", "/workers/portal-quiet-notify/index.js", "/.gitignore", "/.gitattributes", "/thrive-launch/.gitkeep"]
PRIVATE = ["/thrivingincollege/review/reach-752cdf956f/", "/thrivingincollege/review/reach-752cdf956f", "/thrivingincollege/review/reach-752cdf956f/index.html", "/thrivingincollege/review/intake-41ea092747/",
           "/thrivingincollege/review/intake-41ea092747", "/thrivingincollege/review/", "/thrivingincollege/review",
           "/internal/napster-prep-0731/", "/internal/napster-prep-0731", "/internal/napster-prep-0731/index.html",
           "/reports/realestate-pricing/", "/reports/realestate-pricing", "/reports/realestate-pricing/index-with-video-spec.html", "/reports/realestate-pricing/ava-kitchen.jpg",
           "/clients/harrison/intake/review", "/clients/harrison/intake/review/", "/clients/harrison/intake/review.html",
           "/clients/anawrocki/paperwork/", "/clients/anawrocki/paperwork/invoice-AA2026090401.pdf", "/clients/anawrocki/paperwork/service-agreement-2026-07-21.pdf",
           "/clients/anawrocki/paperwork/service-agreement-aro-2026-08-17.pdf", "/clients/anawrocki/paperwork/ai-referral-audit-findings.pdf"]
OPEN = ["/", "/robots.txt", "/llms.txt", "/thrivingincollege/", "/thrivingincollege", "/thrivingincollege/instruments/", "/thrivingincollege/store/", "/thrivingincollege/packages/", "/thrivingincollege/research/",
        "/thrivingincollege/about/laurie-schreiner/", "/thrivingincollege/contact/", "/thrivingincollege/legal/terms/", "/thrivingincollege/files/permissions-request.pdf", "/thrivingincollege/llms.txt",
        "/thriveproject/", "/thriveproject/index.html", "/clients/harrison/intake/", "/clients/schreiner/", "/clients/schreiner/phase1/", "/clients/schreiner/phase2/", "/clients/schreiner/history-intake/",
        "/clients/schreiner/history-intake/review", "/clients/thrivedoctor/intake/", "/clients/aharrison/", "/claudecoaching/intake-docs/"]

rows = []
def row(host, group, path, want):
    st, ct, n = get(host, path)
    ok = (st == want) if isinstance(want, int) else (st in want)
    rows.append({"host": host.split(".")[1], "group": group, "path": path, "want": want, "status": st, "ok": ok})
    print(("PASS " if ok else "FAIL ") + str(st).ljust(4) + " " + host.split(".")[1][:6].ljust(7) + group.ljust(8) + path + ("" if ok else "   (wanted " + str(want) + ")"), flush=True)

for p in SRC: row(a.host, "source", p, 404)
for p in CODE: row(a.host, "code", p, 404)
for p in PRIVATE: row(a.host, "private", p, 404)
row(a.host, "api", "/api/intake-docs?c=harrison", 401)
row(a.host, "api", "/api/intake-docs?c=schreiner", 401)
row(a.host, "api", "/api/intake-docs?c=harrison&get=x", 403)
row(a.host, "api", "/api/flags?for=ava", 401)
for d in ("schreiner-answers", "schreiner-history", "schreiner-phase2-menu", "schreiner-questions", "schreiner-history-legacy"):
    row(a.host, "api", "/api/review?doc=" + d, 401)      # M2: the boards are for the people with access
row(a.host, "api", "/api/review?doc=schreiner-history&me=1", 200)
for p in OPEN: row(a.host, "open", p, 200)
# repeated slashes: the root middleware answers 301 with the collapsed path, so every gate above holds for "//" and "///" too
def first_hop(host, path):
    try:
        r = opener.open(urllib.request.Request("https://" + host + path, headers=HEAD, method="GET"), timeout=40); return r.status, ""
    except urllib.error.HTTPError as e: return e.code, e.headers.get("location") or ""
    except Exception as ex: return "ERR", str(ex)[:30]
for p in SRC + CODE + PRIVATE:
    row(a.host, "slash2", "/" + p, 404)
    row(a.host, "slash3", "//" + p, 404)
for p in ["/thrivingincollege/_src/pages/", "/thrivingincollege/review/reach-752cdf956f/", "/internal/napster-prep-0731/", "/.gitignore", "/scripts/serve.js", "/clients//schreiner/"]:
    st, loc = first_hop(a.host, "//" + p)
    ok = st == 301 and "//" not in loc
    rows.append({"host": "avatar", "group": "hop", "path": "//" + p, "want": 301, "status": st, "ok": ok}); print(("PASS " if ok else "FAIL ") + str(st).ljust(4) + " first hop   //" + p + " -> " + loc, flush=True)
row(a.host, "slash", "//clients/schreiner/", 200); row(a.host, "slash", "///clients/schreiner/phase2/", 200); row(a.host, "slash", "/clients//schreiner/", 200)
# N2: encoded slashes (%2F, %2f, %5C, %5c) at every slash position, mixed with // and letter encodings; the final status after the
# root middleware's redirect must be the gate's answer. Double-encoded slashes (%252F) must be 404.
def slash_positions(p):
    return [i for i, ch in enumerate(p) if ch == "/" and i > 0]
def swap(p, i, rep):
    return p[:i] + rep + p[i+1:]
for p in SRC + CODE + PRIVATE:
    pos = slash_positions(p)
    for i in pos:
        for rep in ("%2F", "%2f", "%5C", "%5c"):
            row(a.host, "encslash", swap(p, i, rep), 404)
    if pos:
        row(a.host, "encslash", swap(p, pos[0], "%2F%2F"), 404)          # encoded slash plus a real slash
        row(a.host, "encslash", "/" + swap(p, pos[0], "%2F")[1:], 404)    # leading // plus encoded slash
        v = swap(p, pos[0], "%2F")
        j = next((n for n, ch in enumerate(v) if ch.isalpha()), None)
        if j is not None:
            row(a.host, "encslash", v[:j] + "%{:02X}".format(ord(v[j])) + v[j+1:], 404)   # encoded slash plus an encoded letter
        row(a.host, "dblenc", swap(p, pos[0], "%252F"), 404)
        row(a.host, "dblenc", swap(p, pos[-1], "%255C"), 404)
for p in ["/clients/schreiner/", "/thrivingincollege/", "/clients/aharrison/"]:
    row(a.host, "encslash", p.replace("/", "%2F", 1) if False else "/" + p[1:].replace("/", "%2F"), 200)
# the thrivingincollege Pages project (root = the launch build): the source and review folders are not part of it
for p in ["/_src/", "/_src/pages/review/intake-41ea092747/", "/thrivingincollege/_src/", "/thrivingincollege/_src/pages/review/reach-752cdf956f/", "/review/reach-752cdf956f/", "/review/intake-41ea092747/", "/thrivingincollege/review/reach-752cdf956f/", "/build.js", "/.gitignore"]:
    row(a.thriving_host, "source", p, 404)
for p in ["/", "/instruments/", "/store/", "/packages/", "/research/", "/about/laurie-schreiner/", "/contact/", "/legal/terms/", "/robots.txt", "/sitemap.xml", "/llms.txt"]:
    row(a.thriving_host, "open", p, 200)

bad = [r for r in rows if not r["ok"]]
print("TOTAL %d passed %d failed" % (len(rows) - len(bad), len(bad)))
if a.json: json.dump(rows, open(a.json, "w"), indent=1)
sys.exit(1 if bad else 0)
