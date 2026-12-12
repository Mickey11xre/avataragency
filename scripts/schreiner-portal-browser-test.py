#!/usr/bin/env python3
"""Browser checks for the Schreiner portal (preview). Mocks /api/review in the browser; never touches a real server or KV.

  python3 scripts/schreiner-portal-browser-test.py <site-root-with-clients/> [<screens-dir>]

Covers: PHASE 2 page-load lock (locked while loading, locked + Try again on failure and on a 10 s timeout, no POST without
loaded state), the "What we need from you" strip (question groups, red dot, refresh on tab clicks), the intake Send message
when the personal link is missing, and axe color-contrast on the portal. Needs python playwright and Chrome.
"""
import json, subprocess, sys, time, os
from pathlib import Path
from playwright.sync_api import sync_playwright

SITE = sys.argv[1]; SHOTS = Path(sys.argv[2]) if len(sys.argv) > 2 else None
AXE = os.environ.get("AXE_JS", "")
PORT = 8833; ROOT = f"http://127.0.0.1:{PORT}"
FAKE = "3" * 32
DRAFT = "/thrivingincollege/review/intake-41ea092747/"
if SHOTS: SHOTS.mkdir(parents=True, exist_ok=True)
srv = subprocess.Popen(["python3", "-m", "http.server", str(PORT), "--bind", "127.0.0.1", "--directory", SITE], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
res = []
def chk(c, n, e=""):
    res.append(bool(c)); print(("PASS " if c else "FAIL ") + n + (("  -- " + str(e)[:300]) if e else ""), flush=True)

def make_router(st):
    """st: dict with 'boards' (doc -> json), 'gets' (list), 'writes' (list), 'hold' (doc -> mode), 'role' (laurie|owner|staff|none)."""
    def route(r):
        req = r.request; u = req.url
        if "/api/review?" in u:
            doc = u.split("doc=")[1].split("&")[0]
            if req.method == "GET":
                if "me=1" in u:
                    signed = req.headers.get("x-review-code") == FAKE
                    role = st.get("role", "owner")
                    me = None; extra = {}
                    if signed and role == "laurie": me = {"name": "Laurie", "role": "client"}; extra = {"draft": DRAFT, "answers": True, "answersEdit": True}
                    elif signed and role == "owner": me = {"name": "Michael", "role": "owner"}; extra = {"draft": DRAFT, "answers": True}
                    elif signed and role == "staff": me = {"name": "Stephanie", "role": "staff"}; extra = {"answers": True}
                    body = {"me": me}; body.update(extra)
                    return r.fulfill(status=200, content_type="application/json", body=json.dumps(body))
                st["gets"].append(doc)
                mode = st["hold"].get(doc, "ok")
                if mode == "500": return r.fulfill(status=500, content_type="application/json", body="{}")
                if mode == "hang": st["hung"].append(r); return
                return r.fulfill(status=200, content_type="application/json", body=json.dumps(st["boards"].get(doc, {})))
            st["writes"].append((req.method, doc, req.post_data))
            if st.get("post401"): return r.fulfill(status=401, content_type="application/json", body="{}")
            return r.fulfill(status=200, content_type="application/json", body="{}")
        if "/api/" in u: return r.fulfill(status=200, content_type="application/json", body="{}")
        if not u.startswith(ROOT): return r.abort()
        return r.continue_()
    return route

def new_state(**kw):
    s = {"boards": {}, "gets": [], "writes": [], "hold": {}, "hung": []}; s.update(kw); return s

try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"], headless=True)

    # ---------------- PHASE 2: page-load lock ----------------
    def p2page(st, ctx=None):
        ctx = ctx or b.new_context(viewport={"width": 1000, "height": 900})
        ctx.route("**/*", make_router(st))
        p = ctx.new_page(); p.errs = []; p.on("pageerror", lambda e: p.errs.append(str(e)))
        return ctx, p
    boxes_state = lambda p: p.evaluate("()=>{const b=[...document.querySelectorAll('.opt input[type=checkbox]')];return {n:b.length,disabled:b.filter(x=>x.disabled).length,checked:b.filter(x=>x.checked).length}}")
    SAVED = {"items": {}}
    # pick two real ids
    ctx0 = b.new_context(); p0 = ctx0.new_page(); p0.goto(ROOT + "/clients/schreiner/phase2/", wait_until="load"); ids = p0.evaluate("()=>[...document.querySelectorAll('.opt input[type=checkbox]')].map(x=>x.id)"); ctx0.close()
    SAVED["items"] = {ids[0]: {"checked": True}, ids[3]: {"checked": True}}
    # (1) locked while the GET is in flight, unlocks with saved choices applied
    st = new_state(boards={"schreiner-phase2-menu": SAVED}, hold={"schreiner-phase2-menu": "hang"})
    ctx, p = p2page(st); p.goto(ROOT + "/clients/schreiner/phase2/", wait_until="load"); p.wait_for_timeout(700)
    s = boxes_state(p); chk(s["n"] >= 20 and s["disabled"] == s["n"], "[phase2] every box is disabled while the saved choices load", s)
    chk(p.evaluate("()=>(document.querySelector('main')||document.body).getAttribute('aria-busy')") == "true" and "Loading your saved choices" in p.inner_text("#save"), "[phase2] loading note shown and aria-busy=true while loading", p.inner_text("#save"))
    chk(p.evaluate("()=>[...document.querySelectorAll('.opt input')].every(x=>x.getAttribute('aria-describedby')==='save')"), "[phase2] boxes are described by the loading note")
    for r in st["hung"]: r.fulfill(status=200, content_type="application/json", body=json.dumps(SAVED))
    p.wait_for_timeout(600); s = boxes_state(p)
    chk(s["disabled"] == 0 and s["checked"] == 2 and p.evaluate("()=>(document.querySelector('main')||document.body).getAttribute('aria-busy')") == "false", "[phase2] boxes unlock with the 2 saved ticks applied", s)
    chk(not st["writes"] and not p.errs, "[phase2] nothing written on load", (st["writes"], p.errs)); ctx.close()
    # (2) GET fails: stays locked + Try again; clicking a box does nothing; no POST; retry works and the POST keeps the saved ticks
    st = new_state(boards={"schreiner-phase2-menu": SAVED}, hold={"schreiner-phase2-menu": "500"})
    ctx, p = p2page(st); p.goto(ROOT + "/clients/schreiner/phase2/", wait_until="load"); p.wait_for_timeout(800)
    s = boxes_state(p); chk(s["disabled"] == s["n"], "[phase2] load failure: every box stays locked", s)
    chk(p.locator("#retryLoad").count() == 1 and "could not load" in p.inner_text("#save").lower(), "[phase2] load failure: message and Try again button shown", p.inner_text("#save"))
    if SHOTS: p.screenshot(path=str(SHOTS / "phase2-lock-failure.png"), clip={"x": 0, "y": 0, "width": 1000, "height": 520})
    p.click("#toggleAll"); p.evaluate("()=>document.querySelector('.opt input').click()"); p.wait_for_timeout(900)
    chk(not st["writes"] and boxes_state(p)["checked"] == 0, "[phase2] load failure: ticking is impossible and nothing is POSTed", st["writes"])
    st["hold"]["schreiner-phase2-menu"] = "ok"; p.click("#retryLoad"); p.wait_for_timeout(700)
    s = boxes_state(p); chk(s["disabled"] == 0 and s["checked"] == 2 and p.locator("#retryLoad").count() == 0, "[phase2] Try again re-GETs, unlocks, applies the saved ticks", s)
    p.evaluate("()=>document.querySelectorAll('.opt input')[5].click()"); p.wait_for_timeout(1200)
    posted = [json.loads(w[2])["items"] for w in st["writes"]]
    chk(len(posted) == 1 and posted[0].get(ids[0], {}).get("checked") is True and posted[0].get(ids[3], {}).get("checked") is True and posted[0].get(ids[5], {}).get("checked") is True, "[phase2] after retry the POST carries the saved ticks plus the new one", [sorted(k for k, v in x.items() if v.get("checked")) for x in posted])
    ctx.close()
    # (3) GET hangs: after ~10 s stays locked with Try again
    st = new_state(boards={"schreiner-phase2-menu": SAVED}, hold={"schreiner-phase2-menu": "hang"})
    ctx, p = p2page(st); p.goto(ROOT + "/clients/schreiner/phase2/", wait_until="load"); p.wait_for_timeout(9000)
    chk(p.locator("#retryLoad").count() == 0 and boxes_state(p)["disabled"] == boxes_state(p)["n"], "[phase2] still loading and locked at 9 s")
    p.wait_for_timeout(2200); s = boxes_state(p)
    chk(p.locator("#retryLoad").count() == 1 and s["disabled"] == s["n"] and not st["writes"], "[phase2] timeout (10 s): stays locked, Try again shown, nothing POSTed", s)
    st["hold"]["schreiner-phase2-menu"] = "ok"; p.click("#retryLoad"); p.wait_for_timeout(700)
    chk(boxes_state(p)["disabled"] == 0 and boxes_state(p)["checked"] == 2, "[phase2] after a timeout, Try again recovers", boxes_state(p)); ctx.close()

    # ---------------- Intake: Send without a personal link ----------------
    st = new_state(post401=True)
    ctx = b.new_context(viewport={"width": 1000, "height": 900}); ctx.route("**/*", make_router(st)); p = ctx.new_page(); errs = []; p.on("pageerror", lambda e: errs.append(str(e)))
    p.goto(ROOT + "/clients/schreiner/history-intake/", wait_until="load"); p.wait_for_timeout(800)
    p.evaluate("()=>{const d=document.getElementById('btnDone'); d.disabled=false; d.click();}"); p.wait_for_timeout(1200)
    msg = p.inner_text("#saveTxt") if p.locator("#saveTxt").count() else p.inner_text("body")
    chk("personal link" in msg and "connection" not in msg, "[intake] Send with no personal link shows the personal-link message, not 'check your connection'", msg)
    chk(not errs, "[intake] no script errors", errs); ctx.close()
    st = new_state(); st["hold"] = {}
    ctx = b.new_context(viewport={"width": 1000, "height": 900})
    def failing(r):
        u = r.request.url
        if "/api/review?" in u and r.request.method == "POST": return r.abort()
        return make_router(st)(r)
    ctx.route("**/*", failing); p = ctx.new_page(); p.goto(ROOT + "/clients/schreiner/history-intake/", wait_until="load"); p.wait_for_timeout(800)
    p.evaluate("()=>{const d=document.getElementById('btnDone'); d.disabled=false; d.click();}"); p.wait_for_timeout(1200)
    msg = p.inner_text("#saveTxt")
    chk("connection" in msg, "[intake] a real network failure still says to check the connection", msg); ctx.close()

    # ---------------- Portal: needs strip ----------------
    ANS = {"schreiner-questions": {"items": {"soi": {"answered": True}}}}
    for w, mob in ((1280, False), (390, True)):
      for who in ("viewing", "signed"):
        st = new_state(boards={"schreiner-history-legacy": {}, "schreiner-phase2-menu": {}}, role="laurie")
        ctx = b.new_context(viewport={"width": w, "height": 1000}, is_mobile=mob); ctx.route("**/*", make_router(st))
        p = ctx.new_page(); errs = []; p.on("pageerror", lambda e: errs.append(str(e)))
        q = ("?review=" + FAKE) if who == "signed" else ""
        p.goto(ROOT + "/clients/schreiner/" + q + "#project", wait_until="load"); p.wait_for_timeout(2200)
        tag = f"[portal {w} {who}]"
        rows = p.evaluate("()=>[...document.querySelectorAll('#needsList > li')].map(li=>({t:li.querySelector('.n-t').childNodes[0].textContent,qs:[...li.querySelectorAll('.n-qs li')].map(x=>x.textContent),go:li.querySelector('.n-go').textContent,href:li.querySelector('.n-go').getAttribute('href')}))")
        chk(len(rows) == 5, tag + " five open items in the strip", [r["t"] for r in rows])
        soi = [r for r in rows if r["t"].startswith("Smart Order Intake")]; rw = [r for r in rows if r["t"].startswith("Online Researcher")]
        chk(len(soi) == 1 and len(soi[0]["qs"]) == 7 and len(rw) == 1 and len(rw[0]["qs"]) == 4, tag + " 7 + 4 questions grouped under the two in-review items", [len(r["qs"]) for r in rows])
        txt = p.inner_text("#needs")
        chk("$" not in txt and "250" not in txt, tag + " no prices in the strip")
        chk("info@thrivingincollege.org" in txt and "student ID consent" in txt, tag + " question wording present")
        if who == "signed": chk(soi[0]["go"].startswith("Review the draft") and "intake-41ea092747" in soi[0]["href"], tag + " Smart Order Intake button opens the draft", soi[0]["go"])
        else: chk(soi[0]["go"].startswith("Book a call"), tag + " viewing only: Book a call (no draft link)", soi[0]["go"])
        chk(rw[0]["go"].startswith("Book a call"), tag + " researcher group button is Book a call")
        dot = p.evaluate("()=>{const s=getComputedStyle(document.querySelector('#needs h2'),'::before');return {bg:s.backgroundColor,anim:s.animationName,w:s.width,c:s.content}}")
        chk(dot["bg"] == "rgb(255, 122, 107)" and dot["anim"] == "aa-needs-blink" and dot["w"] == "8px", tag + " red blinking dot before WHAT", dot)
        chk(p.evaluate("()=>document.documentElement.scrollWidth-document.documentElement.clientWidth") <= 1 and not errs, tag + " no sideways scroll, no script errors", errs)
        if SHOTS: p.locator("#needs").screenshot(path=str(SHOTS / f"needs-{who}-{w}.png"))
        if SHOTS and who == "viewing": p.screenshot(path=str(SHOTS / f"active-projects-{who}-{w}.png"))
        if SHOTS and who == "signed": p.screenshot(path=str(SHOTS / f"active-projects-{who}-{w}.png"))
        if w == 1280:
            # reduced motion: the dot stays on but does not blink
            ctx2 = b.new_context(viewport={"width": 1280, "height": 900}, reduced_motion="reduce"); ctx2.route("**/*", make_router(new_state()))
            p2 = ctx2.new_page(); p2.goto(ROOT + "/clients/schreiner/" + q + "#project", wait_until="load"); p2.wait_for_timeout(1500)
            d2 = p2.evaluate("()=>{const s=getComputedStyle(document.querySelector('#needs h2'),'::before');return {bg:s.backgroundColor,anim:s.animationName}}")
            chk(d2["anim"] == "none" and d2["bg"] == "rgb(255, 122, 107)", tag + " reduced motion: dot is steady, not blinking", d2); ctx2.close()
            # M3: tab clicks refresh the strip
            g0 = st["gets"].count("schreiner-history-legacy")
            p.click("#tab-phase1"); p.wait_for_timeout(400); g1 = st["gets"].count("schreiner-history-legacy")
            st["boards"]["schreiner-history-legacy"] = {"done": True}
            p.click("#tab-project"); p.wait_for_timeout(900); g2 = st["gets"].count("schreiner-history-legacy")
            names = p.evaluate("()=>[...document.querySelectorAll('#needsList > li .n-t')].map(x=>x.childNodes[0].textContent)")
            chk(g1 == g0 and g2 == g1 + 1, tag + " clicking the Active Projects tab refreshes the strip once", (g0, g1, g2))
            chk(not any("History Intake" in n for n in names) and len(names) == 4, tag + " the strip updated after the tab click without a reload", names)
            st["boards"].update(ANS); p.click("#tab-phase1"); p.wait_for_timeout(300); p.click("#tab-project"); p.wait_for_timeout(900)
            names = p.evaluate("()=>[...document.querySelectorAll('#needsList > li .n-t')].map(x=>x.childNodes[0].textContent)")
            chk(not any(n.startswith("Smart Order Intake") for n in names) and any(n.startswith("Online Researcher") for n in names), tag + " a group marked answered drops off; the other stays", names)
            st["boards"]["schreiner-questions"] = {"items": {"soi": {"answered": True}, "researcher": {"answered": True}}}
            st["boards"]["schreiner-phase2-menu"] = {"items": {"x": {"checked": True}}}
            p.click("#tab-phase1"); p.wait_for_timeout(300); p.click("#tab-project"); p.wait_for_timeout(900)
            names = p.evaluate("()=>[...document.querySelectorAll('#needsList > li .n-t')].map(x=>x.childNodes[0].textContent)")
            chk(names == ["Watch and approve the History of Thriving video"] and p.evaluate("()=>document.getElementById('needs').classList.contains('has-open')") is True, tag + " both groups answered and PHASE 2 picked: only the video approval is left, dot still on", names)
        if AXE and os.path.exists(AXE):
            p.goto(ROOT + "/clients/schreiner/" + q + "#project", wait_until="load"); p.wait_for_timeout(1500)
            p.add_script_tag(path=AXE)
            ax = p.evaluate("async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa']});return r.violations.map(v=>({id:v.id,n:v.nodes.length,t:v.nodes.slice(0,3).map(n=>n.target.join(' '))}))}")
            chk(not ax, tag + " axe (WCAG A/AA, incl. contrast): no violations on the portal shell", ax)
        ctx.close()
    b.close()
finally:
  srv.terminate()
print("TOTAL", sum(res), "passed", len(res) - sum(res), "failed")
sys.exit(0 if all(res) else 1)
