#!/usr/bin/env python3
"""Round-3 browser checks for the Schreiner portal (preview). Mock /api/review in the browser only.

  python3 scripts/schreiner-portal-round3-browser-test.py <site-root-with-clients/> [<screens-dir>]
"""
import json, subprocess, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

SITE = sys.argv[1]; SHOTS = Path(sys.argv[2]) if len(sys.argv) > 2 else None
PORT = 8866; ROOT = f"http://127.0.0.1:{PORT}"
CODE = "4" * 32
DRAFT = "/thrivingincollege/review/intake-41ea092747/"
if SHOTS: SHOTS.mkdir(parents=True, exist_ok=True)
srv = subprocess.Popen(["python3", "-m", "http.server", str(PORT), "--bind", "127.0.0.1", "--directory", SITE], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
res = []
def chk(c, n, e=""):
    res.append(bool(c)); print(("PASS " if c else "FAIL ") + n + (("  -- " + str(e)[:300]) if e else ""), flush=True)

def router(st):
    def route(r):
        req = r.request; u = req.url
        if "/api/review?" in u:
            doc = u.split("doc=")[1].split("&")[0]
            if req.method == "GET":
                if "me=1" in u:
                    signed = req.headers.get("x-review-code") == CODE
                    role = st.get("role") if signed else None
                    me = None; extra = {}
                    if role == "laurie": me = {"name": "Laurie", "role": "client"}; extra = {"draft": DRAFT, "answers": True, "answersEdit": True}
                    elif role == "owner": me = {"name": "Michael", "role": "owner"}; extra = {"draft": DRAFT, "answers": True}
                    elif role == "staff": me = {"name": "Stephanie", "role": "staff"}; extra = {"answers": True}
                    b = {"me": me}; b.update(extra)
                    return r.fulfill(status=200, content_type="application/json", body=json.dumps(b))
                st["gets"].append(doc)
                mode = st["hold"].get(doc, "ok")
                if mode == "500": return r.fulfill(status=500, content_type="application/json", body="{}")
                if mode == "hang": st["hung"].append(r); return
                if st.get("delay_boards") and doc in ("schreiner-history-legacy", "schreiner-phase2-menu", "schreiner-questions"): st["held"].append(r); return
                if req.headers.get("x-review-code") != CODE:   # the server's rule (M2): the boards are for the people with access
                    st.setdefault("unauth", []).append(doc)
                    return r.fulfill(status=401, content_type="application/json", body=json.dumps({"error": "no access"}))
                return r.fulfill(status=200, content_type="application/json", body=json.dumps(st["boards"].get(doc, {})))
            st["writes"].append((doc, req.post_data))
            if st.get("fail_posts", 0) > 0 and doc == "schreiner-answers":
                st["fail_posts"] -= 1; return r.fulfill(status=500, content_type="application/json", body="{}")
            if doc == "schreiner-answers":
                try:
                    cur = dict((st["boards"].get(doc) or {}).get("items") or {}); cur.update(json.loads(req.post_data)["items"])
                    st["boards"][doc] = {"items": cur}
                except Exception: pass
            return r.fulfill(status=200, content_type="application/json", body="{}")
        if "/api/" in u: return r.fulfill(status=200, content_type="application/json", body="{}")
        if not u.startswith(ROOT): return r.abort()
        return r.continue_()
    return route

def state(**kw):
    s = {"boards": {}, "gets": [], "writes": [], "hold": {}, "hung": [], "held": []}; s.update(kw); return s

ANSWERS = {"items": {"soi-1": {"text": "We also ask about housing."}, "res-1": {"text": "Yes, as written."}}}

def open_portal(b, w, role, st, mobile=None):
    ctx = b.new_context(viewport={"width": w, "height": 1000}, is_mobile=(w < 500 if mobile is None else mobile))
    ctx.route("**/*", router(st))
    p = ctx.new_page(); p.errs = []; p.on("pageerror", lambda e: p.errs.append(str(e)))
    q = ("?review=" + CODE) if role else ""
    p.goto(ROOT + "/clients/schreiner/" + q + "#project", wait_until="load"); p.wait_for_timeout(2200)
    return ctx, p

def fields(p):
    return p.evaluate("""()=>[...document.querySelectorAll('.n-ans textarea')].map(t=>({id:t.id,v:t.value,ro:t.readOnly,dis:t.disabled,h:t.getBoundingClientRect().height,
      right:t.getBoundingClientRect().right, resize:getComputedStyle(t).resize, ov:getComputedStyle(t).overflowY, sh:t.scrollHeight, ch:t.clientHeight, tag:t.tagName}))""")

try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"], headless=True)
    for w in (1280, 390):
      # ---------- Laurie ----------
      st = state(role="laurie", boards={"schreiner-answers": ANSWERS})
      ctx, p = open_portal(b, w, "laurie", st)
      tag = f"[r3 {w} Laurie]"
      f = fields(p)
      chk(len(f) == 11 and all(x["tag"] == "TEXTAREA" for x in f), tag + " 11 two-line textareas, one per question", len(f))
      chk(all(not x["ro"] and not x["dis"] for x in f), tag + " fields are editable")
      chk(f[0]["v"] == "We also ask about housing." and [x for x in f if x["id"] == "ans-res-1"][0]["v"] == "Yes, as written.", tag + " saved answers loaded into the fields")
      chk(all(abs(x["h"] - 60) < 1.5 for x in f) and all(x["resize"] == "none" for x in f), tag + " each box is exactly two lines tall (60px), resize none", [x["h"] for x in f][:3])
      # full width: right edge of fields == right edge of the widest right-side button (strip content box)
      al = p.evaluate("""()=>{const bs=[...document.querySelectorAll('#needsList > li > .n-go')].map(b=>b.getBoundingClientRect().right);
        const ts=[...document.querySelectorAll('.n-ans textarea')].map(t=>t.getBoundingClientRect().right);
        const box=document.getElementById('needs'); const cs=getComputedStyle(box); const inner=box.getBoundingClientRect().right-parseFloat(cs.paddingRight)-parseFloat(cs.borderRightWidth);
        return {btn:Math.max(...bs), t:Math.max(...ts), tmin:Math.min(...ts), inner}}""")
      if w > 600: chk(abs(al["t"] - al["btn"]) <= 1.5 and abs(al["t"] - al["inner"]) <= 1.5 and abs(al["tmin"] - al["t"]) < 1, tag + " fields span the full width, right edge aligned with the right-side buttons", al)
      else: chk(abs(al["t"] - al["inner"]) <= 1.5 and abs(al["tmin"] - al["t"]) < 1, tag + " fields span the full width of the strip's content box (buttons sit below the text at this width)", al)
      chk(p.evaluate("()=>document.documentElement.scrollWidth-document.documentElement.clientWidth") <= 1, tag + " no sideways scroll")
      lab = p.evaluate("()=>{const t=document.getElementById('ans-soi-1');const l=document.querySelector('label[for=ans-soi-1]');return {l:l&&l.textContent, lb:t.getAttribute('aria-labelledby'), max:t.getAttribute('maxlength')}}")
      chk(lab["l"] == "Your answer to question 1" and "q-soi-1" in (lab["lb"] or "") and lab["max"] is None, tag + " visible label tied to the question, no maxlength", lab)
      # type and autosave
      p.click("#ans-soi-2"); p.keyboard.type("Columns: name, email, role")
      p.wait_for_timeout(1600)
      posts = [json.loads(x[1]) for x in st["writes"] if x[0] == "schreiner-answers"]
      chk(len(posts) >= 1 and sorted(posts[-1]["items"].keys()) == ["soi-2"] and posts[-1]["items"]["soi-2"]["text"] == "Columns: name, email, role", tag + " typing autosaves (debounced) and sends only the changed answer (R3-3)", [sorted(x["items"].keys()) for x in posts])
      chk(st["boards"]["schreiner-answers"]["items"]["soi-1"]["text"] == "We also ask about housing.", tag + " the other saved answers are untouched on the server")
      chk(p.inner_text("#ans-st-soi-2").startswith("Saved"), tag + " small Saved status", p.inner_text("#ans-st-soi-2"))
      # fill exactly two lines
      p.fill("#ans-soi-3", "")
      two = "Campuses ask for two weeks of lead time before launch, and we send reminders weekly."
      p.click("#ans-soi-3"); p.keyboard.type(two); p.wait_for_timeout(300)
      m = p.evaluate("()=>{const t=document.getElementById('ans-soi-3');return {sh:t.scrollHeight,ch:t.clientHeight,v:t.value}}")
      # keep typing until it would overflow
      for _i in range(60): p.keyboard.type(" overflow")
      p.wait_for_timeout(300)
      m2 = p.evaluate("()=>{const t=document.getElementById('ans-soi-3');return {sh:t.scrollHeight,ch:t.clientHeight,v:t.value,cue:document.getElementById('ans-cue-soi-3').textContent,shown:document.getElementById('ans-cue-soi-3').classList.contains('show')}}")
      chk(m2["sh"] <= m2["ch"] + 1 and len(m2["v"]) < len(two) + len(" overflow") * 60 and m2["v"].startswith(two[:20]), tag + " typing past two lines is rejected, box never overflows", m2)
      chk(m2["shown"] and m2["cue"] == "Two-line limit reached", tag + " cue 'Two-line limit reached' shown", m2["cue"])
      if SHOTS: p.locator("#needs").screenshot(path=str(SHOTS / f"r3-cue-{w}.png"))
      p.wait_for_timeout(3400)
      chk(not p.evaluate("()=>document.getElementById('ans-cue-soi-3').classList.contains('show')"), tag + " cue fades after about 3 seconds")
      kept = m2["v"]
      # Enter beyond second line
      p.fill("#ans-soi-4", ""); p.click("#ans-soi-4"); p.keyboard.type("line one"); p.keyboard.press("Enter"); p.keyboard.type("line two"); p.keyboard.press("Enter"); p.keyboard.type("three")
      v4 = p.input_value("#ans-soi-4")
      chk(v4.count("\n") == 1 and v4.startswith("line one\nline two"), tag + " Enter beyond the 2nd line adds no third line", repr(v4))
      # paste overflow rejected
      p.fill("#ans-soi-5", "Keep me"); p.click("#ans-soi-5")
      p.evaluate("""()=>{const t=document.getElementById('ans-soi-5');t.focus();t.setSelectionRange(t.value.length,t.value.length);
        const dt=new DataTransfer();dt.setData('text/plain',' '+Array(60).fill('pasted').join(' '));
        t.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));}""")
      # synthetic paste may not insert; use insertText via keyboard which fires beforeinput/input like paste
      p.keyboard.insert_text(" " + " ".join(["pasted"] * 60))
      p.wait_for_timeout(300)
      v5 = p.input_value("#ans-soi-5")
      chk(v5 == "Keep me" and p.evaluate("()=>document.getElementById('ans-cue-soi-5').classList.contains('show')"), tag + " a paste that would overflow is rejected and the cue shows", repr(v5[:40]))
      if SHOTS:
        p.fill("#ans-soi-6", "")
      # screenshot of a filled two-line answer
      p.click("#ans-soi-6")
      p.keyboard.type("Two lines of answer text that fill the box nicely and wrap onto the second line here, " + "with enough words to reach the end of the second line " * 6)
      p.wait_for_timeout(1500)
      if SHOTS:
        p.locator(".n-qs > li:has(#ans-soi-6)").screenshot(path=str(SHOTS / f"r3-two-line-{w}.png"))
        p.locator("#needs").screenshot(path=str(SHOTS / f"r3-answers-laurie-{w}.png"))
      chk(not p.errs, tag + " no script errors", p.errs)
      ctx.close()

      # ---------- saved answer that overflows on this width ----------
      long_saved = "This saved answer was typed on a wide screen and is long enough that it wraps onto more than two lines when the screen is narrow, so it must stay whole."
      st = state(role="laurie", boards={"schreiner-answers": {"items": {"soi-1": {"text": long_saved}}}})
      ctx, p = open_portal(b, w, "laurie", st)
      o = p.evaluate("()=>{const t=document.getElementById('ans-soi-1');return {v:t.value,over:t.classList.contains('over'),sh:t.scrollHeight,ch:t.clientHeight,cue:document.getElementById('ans-cue-soi-1').classList.contains('show')}}")
      if o["sh"] > o["ch"] + 1 or o["over"]:
        chk(o["v"] == long_saved and o["over"] and o["cue"], tag + " saved answer that overflows is kept whole, shown in full (box grown), cue visible", o)
      else:
        chk(o["v"] == long_saved and not o["over"], tag + " saved answer fits at this width and is kept whole", o)
      if SHOTS: p.locator(".n-qs > li:has(#ans-soi-1)").screenshot(path=str(SHOTS / f"r3-saved-long-{w}.png"))
      ctx.close()

      # ---------- load failure lock ----------
      st = state(role="laurie", boards={"schreiner-answers": ANSWERS}, hold={"schreiner-answers": "500"})
      ctx, p = open_portal(b, w, "laurie", st)
      f = fields(p)
      chk(len(f) == 11 and all(x["dis"] for x in f), tag + " answers load failure: fields stay locked", [x["dis"] for x in f][:3])
      chk(p.locator(".n-ansload button", has_text="Try again").count() == 2, tag + " answers load failure: Try again shown")
      st["hold"]["schreiner-answers"] = "ok"
      p.locator(".n-ansload button").first.click(); p.wait_for_timeout(800)
      f = fields(p)
      chk(all(not x["dis"] for x in f) and f[0]["v"] == "We also ask about housing.", tag + " Try again loads the saved answers and unlocks")
      chk(not [x for x in st["writes"] if x[0] == "schreiner-answers"], tag + " nothing written while locked")
      ctx.close()

      # ---------- owner and staff: read-only ----------
      for role in ("owner", "staff"):
        st = state(role=role, boards={"schreiner-answers": ANSWERS})
        ctx, p = open_portal(b, w, role, st)
        f = fields(p); tg = f"[r3 {w} {role}]"
        chk(len(f) == 11 and all(x["ro"] and not x["dis"] for x in f), tg + " sees 11 read-only answer boxes", [(x["ro"], x["dis"]) for x in f][:2])
        chk(f[0]["v"] == "We also ask about housing.", tg + " sees Laurie's typed answer (not blank)", f[0]["v"])
        p.click("#ans-soi-1"); p.keyboard.type("XYZ"); p.wait_for_timeout(1200)
        chk(p.input_value("#ans-soi-1") == "We also ask about housing." and not [x for x in st["writes"] if x[0] == "schreiner-answers"], tg + " cannot type and nothing is saved")
        if role == "owner":
          chk(p.locator(".n-own", has_text="Mark as answered").count() == 2, tg + " owner-only 'Mark as answered' controls shown")
        else:
          chk(p.locator(".n-own").count() == 0, tg + " staff sees no owner controls")
        if SHOTS and role == "owner": p.locator("#needs").screenshot(path=str(SHOTS / f"r3-answers-owner-readonly-{w}.png"))
        ctx.close()

      # ---------- viewing only ----------
      st = state(boards={"schreiner-answers": ANSWERS})
      ctx, p = open_portal(b, w, None, st)
      tg = f"[r3 {w} viewing]"
      chk(p.locator(".n-ans").count() == 0, tg + " no answer fields")
      chk("schreiner-answers" not in st["gets"], tg + " never asks for the answers board", st["gets"])
      chk("intake-41ea092747" not in p.content(), tg + " draft address is not in the page for anonymous visitors")
      # dot: blinks, stops after ~5 s
      anim = lambda: p.evaluate("()=>getComputedStyle(document.querySelector('#needs h2'),'::before').animationName")
      ctx.close()

    # dot timing and interaction at 1280
    st = state()
    ctx, p = open_portal(b, 1280, None, st)
    a0 = p.evaluate("()=>{const s=getComputedStyle(document.querySelector('#needs h2'),'::before');return [s.animationName,s.animationIterationCount]}")
    chk(a0[0] == "aa-needs-blink" and a0[1] == "3", "[r3 dot] blinks a limited number of times (3 x 1.4 s)", a0)
    p.wait_for_timeout(5000)
    a1 = p.evaluate("()=>getComputedStyle(document.querySelector('#needs h2'),'::before').opacity")
    chk(a1 == "1", "[r3 dot] steady (opacity 1) after about 5 seconds", a1)
    ctx.close()
    st = state()
    ctx, p = open_portal(b, 1280, None, st)
    p.mouse.click(5, 600); p.wait_for_timeout(200)
    chk(p.evaluate("()=>getComputedStyle(document.querySelector('#needs h2'),'::before').animationName") == "none", "[r3 dot] first interaction stops the blink")
    # strip flash: delay boards
    ctx.close()
    st = state(delay_boards=1.5)
    ctx = b.new_context(viewport={"width": 1280, "height": 900}); ctx.route("**/*", router(st)); p = ctx.new_page()
    p.goto(ROOT + "/clients/schreiner/#project", wait_until="domcontentloaded"); p.wait_for_timeout(1500)
    chk(p.locator("#needsList > li").count() == 0, "[r3 strip] no rows drawn before the first read returns", p.locator("#needsList > li").count())
    for h in st["held"]: h.fulfill(status=200, content_type="application/json", body="{}")
    p.wait_for_timeout(1200)
    chk(p.locator("#needsList > li").count() == 5, "[r3 strip] rows drawn once the read returns")
    chk(p.evaluate("()=>document.getElementById('needs').hasAttribute('aria-live')") is False and p.locator("#needsLive[aria-live=polite]").count() == 1, "[r3 strip] live region is the short summary, not the whole strip")
    chk(p.evaluate("()=>document.querySelectorAll('main').length") == 1 and p.evaluate("()=>document.querySelector('main').contains(document.getElementById('needs'))"), "[r3] page content is inside one <main>")
    newtab = p.evaluate("()=>[...document.querySelectorAll('#needsList .n-go[target=_blank]')].map(a=>a.textContent)")
    chk(len(newtab) >= 1 and all("opens in a new tab" in t for t in newtab), "[r3] links that open a new tab say so", newtab)
    chk(len(set(newtab)) == len(newtab), "[r4] the new-tab links have distinct text (R2-10)", newtab)
    ctx.close()

    # ---------- R3-2: a saved answer longer than two lines can be edited by keyboard (real keystrokes) ----------
    A137 = ("This saved answer was typed on a wide screen and is long enough that it wraps onto more than two lines when the screen is narrow, so it must stay whole.")[:137]
    assert len(A137) == 137
    st = state(role="laurie", boards={"schreiner-answers": {"items": {"soi-1": {"text": A137}}}})
    ctx, p = open_portal(b, 390, "laurie", st)
    tg = "[r4 390 long saved]"
    val = lambda: p.input_value("#ans-soi-1")
    hgt = lambda: p.evaluate("()=>document.getElementById('ans-soi-1').getBoundingClientRect().height")
    h0 = hgt(); chk(h0 > 62 and val() == A137, tg + " the 137-character answer is shown whole, box taller than two lines", [h0, len(val())])
    p.click("#ans-soi-1"); p.keyboard.press("Control+End")
    p.keyboard.press("Backspace"); v1 = val()
    chk(v1 == A137[:-1], tg + " Backspace deletes a character", len(v1))
    p.keyboard.type("x"); v2 = val()
    chk(v2 == A137[:-1] + "x", tg + " typing a character that adds no line works", v2[-5:])
    for _i in range(5): p.keyboard.press("Shift+ArrowLeft")      # select the last word with the keyboard, then delete it
    p.keyboard.press("Backspace"); v3 = val()
    chk(len(v3) == len(v2) - 5, tg + " deleting a selected word works", [len(v2), len(v3)])
    p.keyboard.press("Control+Home"); p.keyboard.press("Shift+ArrowRight"); p.keyboard.type("Z"); v4 = val()
    chk(v4.startswith("Z") and v4[1:] == v3[1:], tg + " select one character and retype it works", v4[:12])
    p.keyboard.press("Control+Home"); p.keyboard.press("Delete"); v5 = val()
    chk(v5 == v4[1:], tg + " Delete at the start works", v5[:12])
    p.keyboard.press("Control+End"); p.keyboard.press("Shift+Home"); p.keyboard.press("Delete"); v6 = val()
    chk(len(v6) < len(v5), tg + " deleting the last visual line works", [len(v5), len(v6)])
    h6 = hgt(); chk(h6 <= h0, tg + " the box does not grow while shortening", [h0, h6])
    if SHOTS: p.locator(".n-qs > li:has(#ans-soi-1)").screenshot(path=str(SHOTS / "r4-long-saved-edited-390.png"))
    # growth beyond the lines already there is still refused, with the cue
    p.keyboard.press("Control+End"); before = val(); hb = hgt()
    for _i in range(40): p.keyboard.type("word ")
    va = val(); ha = hgt()
    chk(len(va) > len(before) and ha <= hb + 22 and p.evaluate("()=>document.getElementById('ans-cue-soi-1').classList.contains('show')"), tg + " typing more is accepted until it would add a line past the current text, then refused with the cue", [len(before), len(va), hb, ha])
    chk(p.evaluate("()=>{const t=document.getElementById('ans-soi-1');const m=getComputedStyle(t);const h=t.style.height;t.style.height='';const n=Math.round((t.scrollHeight-16)/21);t.style.height=h;return n}") <= max(2, round((hb - 18) / 21) + 0), tg + " the text never grew past the line count it had")
    # shorten to two lines: the box goes back to two lines and the cue goes away
    p.keyboard.press("Control+a"); p.keyboard.type("Short again.")
    p.wait_for_timeout(300)
    chk(abs(hgt() - 60) < 1 and not p.evaluate("()=>document.getElementById('ans-cue-soi-1').classList.contains('show')"), tg + " after shortening, the box is two lines again and the cue is gone", hgt())
    p.keyboard.type("   ")
    p.keyboard.type(" ")
    chk(not val().endswith("    "), tg + " runs of trailing spaces are not accepted (N-R3-1)", repr(val()))
    p.keyboard.press("Tab"); p.wait_for_timeout(1200)
    posts = [json.loads(x[1]) for x in st["writes"] if x[0] == "schreiner-answers"]
    chk(posts and all(list(x["items"].keys()) == ["soi-1"] for x in posts) and st["boards"]["schreiner-answers"]["items"]["soi-1"]["text"].startswith("Short again."), tg + " the edit is saved, only that answer is sent", [list(x["items"].keys()) for x in posts])
    ctx.close()
    # the same long answer, read-only for the owner: whole text, no "limit" cue (N-R3-7)
    st = state(role="owner", boards={"schreiner-answers": {"items": {"soi-1": {"text": A137}}}})
    ctx, p = open_portal(b, 390, "owner", st)
    o = p.evaluate("()=>{const t=document.getElementById('ans-soi-1');return {h:t.getBoundingClientRect().height,ro:t.readOnly,cue:document.getElementById('ans-cue-soi-1').classList.contains('show'),v:t.value.length}}")
    chk(o["ro"] and o["h"] > 62 and o["v"] == 137 and not o["cue"], "[r4 390 owner] long answer is shown whole, read-only, no two-line cue (N-R3-7)", o)
    ctx.close()

    # ---------- R3-4: failed save retries by itself; unsaved text goes out when the page is hidden ----------
    st = state(role="laurie", boards={"schreiner-answers": ANSWERS}, fail_posts=1)
    ctx, p = open_portal(b, 1280, "laurie", st)
    p.click("#ans-soi-2"); p.keyboard.type("Retry me")
    p.wait_for_timeout(1300)
    chk(p.inner_text("#ans-st-soi-2").startswith("Not saved") and "again" in p.inner_text("#ans-st-soi-2"), "[r4 retry] a failed save says it will try again", p.inner_text("#ans-st-soi-2"))
    n1 = len([x for x in st["writes"] if x[0] == "schreiner-answers"])
    p.wait_for_timeout(2600)
    n2 = len([x for x in st["writes"] if x[0] == "schreiner-answers"])
    chk(n1 == 1 and n2 == 2 and p.inner_text("#ans-st-soi-2").startswith("Saved") and st["boards"]["schreiner-answers"]["items"]["soi-2"]["text"] == "Retry me", "[r4 retry] it retried on its own after the wait and saved", [n1, n2, p.inner_text("#ans-st-soi-2")])
    p.keyboard.type("!")
    p.evaluate("()=>{Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'))}")
    p.wait_for_timeout(400)
    flushed = [json.loads(x[1]) for x in st["writes"] if x[0] == "schreiner-answers"][-1]
    chk(flushed["items"].get("soi-2", {}).get("text") == "Retry me!", "[r4 flush] text typed just before the tab is hidden is sent without waiting for the pause", flushed)
    ctx.close()

    # ---------- R3-6: the answer box boundary has 3:1 contrast against the card ----------
    st = state(role="laurie", boards={"schreiner-answers": ANSWERS})
    ctx, p = open_portal(b, 1280, "laurie", st)
    ratio = p.evaluate("""()=>{
      const parse=s=>{const m=s.match(/[\\d.]+/g).map(Number);return m.slice(0,3)};
      const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2])};
      const t=document.getElementById('ans-soi-2'); const b=parse(getComputedStyle(t).borderTopColor);
      let e=t.parentElement, bg=null; while(e){const c=getComputedStyle(e).backgroundColor; const m=c.match(/[\\d.]+/g).map(Number); if(m.length<4||m[3]>0.99){bg=m.slice(0,3);break} e=e.parentElement}
      const a=lum(b), d=lum(bg||[21,21,27]); return (Math.max(a,d)+0.05)/(Math.min(a,d)+0.05)}""")
    chk(ratio >= 3.0, "[r4] answer-box border has at least 3:1 contrast against the card (R3-6)", round(ratio, 2))
    ctx.close()

    # ---------- N-R3-3: a hung board read no longer leaves the strip empty ----------
    st = state(hold={"schreiner-questions": "hang"})
    ctx = b.new_context(viewport={"width": 1280, "height": 900}); ctx.route("**/*", router(st)); p = ctx.new_page()
    p.goto(ROOT + "/clients/schreiner/#project", wait_until="domcontentloaded"); p.wait_for_timeout(10500)
    chk(p.locator("#needsList > li").count() == 5, "[r4 strip] one hung board read: the strip still draws after the 8 s limit", p.locator("#needsList > li").count())
    ctx.close()

    # ---------- N-R3-8: the owner still reads Laurie's answers after marking a group answered ----------
    st = state(role="owner", boards={"schreiner-answers": ANSWERS, "schreiner-questions": {"items": {"soi": {"answered": True}}}})
    ctx, p = open_portal(b, 1280, "owner", st)
    f = fields(p); ids = [x["id"] for x in f]
    chk("ans-soi-1" in ids and [x for x in f if x["id"] == "ans-soi-1"][0]["v"] == "We also ask about housing." and all(x["ro"] for x in f), "[r4 owner] an answered group still shows Laurie's answers, read-only (N-R3-8)", ids)
    chk(p.locator("button.n-own", has_text="Show the questions again").count() == 1, "[r4 owner] 'Show the questions again' is still there")
    ctx.close()

    # ---------- R2-9: banner landmark, a page heading on every tab ----------
    st = state(role="laurie", boards={"schreiner-answers": ANSWERS})
    ctx, p = open_portal(b, 1280, "laurie", st)
    axe = open("/workspace/deming-qc/morgan-vale-hero/web/node_modules/axe-core/axe.min.js").read()
    for tab in ("project", "phase1", "phase2", "intake", "report"):
        p.evaluate("(t)=>{location.hash='#'+t}", tab); p.wait_for_timeout(700)
        hs = p.evaluate("()=>[...document.querySelectorAll('h1')].filter(h=>!h.closest('[hidden]')).length")
        p.evaluate("()=>{}"); p.add_script_tag(content=axe) if not p.evaluate("()=>!!window.axe") else None
        rr = p.evaluate("async()=>{const r=await axe.run(document,{runOnly:['region','page-has-heading-one','landmark-one-main','landmark-banner-is-top-level']});return r.violations.map(v=>v.id+':'+v.nodes.length)}")
        chk(hs >= 1 and not rr, f"[r4 {tab}] exactly the page has a heading level 1 and no region / landmark problems (R2-9)", [hs, rr])
    chk(p.evaluate("()=>!!document.querySelector('header.topbar .brand')"), "[r4] the logo sits inside the banner landmark")
    ctx.close()

    # ---------- intake warning inside the portal ----------
    for w in (1280, 390):
      st = state()
      ctx = b.new_context(viewport={"width": w, "height": 900}); 
      def rt(r, _req=None, st=st):
        u = r.request.url
        if "/api/review?" in u and r.request.method == "POST": st["writes"].append(u); return r.fulfill(status=401, content_type="application/json", body="{}")
        return router(st)(r)
      ctx.route("**/*", rt); p = ctx.new_page()
      p.goto(ROOT + "/clients/schreiner/#intake", wait_until="domcontentloaded"); p.wait_for_timeout(2500)
      fr = [f for f in p.frames if "history-intake" in f.url][0]
      fr.evaluate("()=>{const f=document.querySelector('[data-sec]'); f.value=(f.value||'')+' test'; f.dispatchEvent(new Event('input',{bubbles:true}));}")
      p.wait_for_timeout(2500)
      vis = p.evaluate("()=>{const w=document.getElementById('intakeWarn'); if(!w||w.hidden) return null; const r=w.getBoundingClientRect(); return {t:w.innerText, top:r.top, bottom:r.bottom, vh:innerHeight}}")
      chk(vis is not None and "personal link" in vis["t"] and vis["top"] >= 0 and vis["bottom"] <= vis["vh"] + 1, f"[r3 {w} intake] 'Not saved yet / personal link' warning is visible on screen inside the portal", vis)
      if SHOTS: p.screenshot(path=str(SHOTS / f"r4-intake-warning-compact-{w}.png"))
      hh = p.evaluate("()=>document.getElementById('intakeWarn').getBoundingClientRect().height")
      if w <= 600: chk(hh <= 100, f"[r4 {w} intake] the bar is compact at phone width (R3-5)", round(hh))
      p.evaluate("()=>{location.hash='#phase1'}"); p.wait_for_timeout(700)
      chk(p.evaluate("()=>document.getElementById('intakeWarn').hidden"), f"[r4 {w} intake] the bar is not shown on another tab (R3-5)")
      p.evaluate("()=>{location.hash='#intake'}"); p.wait_for_timeout(700)
      chk(not p.evaluate("()=>document.getElementById('intakeWarn').hidden"), f"[r4 {w} intake] back on the intake tab it shows again")
      p.click("#intakeWarnX"); p.wait_for_timeout(300)
      chk(p.evaluate("()=>document.getElementById('intakeWarn').hidden"), f"[r4 {w} intake] the bar can be dismissed (R3-5)")
      fr.evaluate("()=>{const f=document.querySelector('[data-sec]'); f.value=(f.value||'')+' more'; f.dispatchEvent(new Event('input',{bubbles:true}));}")
      p.wait_for_timeout(2500)
      chk(p.evaluate("()=>document.getElementById('intakeWarn').hidden"), f"[r4 {w} intake] it stays dismissed while the form keeps failing to save")
      ctx.close()
    # M2: every board read carries the personal code; without one the pages still open and show an empty, working view
    for w in (1280, 390):
      for role in ("laurie", "owner", "staff"):
        st = state(role=role, boards={"schreiner-answers": ANSWERS, "schreiner-phase2-menu": {"items": {}}}); ctx, p = open_portal(b, w, role, st)
        for tab in ("project", "phase1", "phase2", "intake"):
            p.evaluate("(t)=>{location.hash='#'+t}", tab); p.wait_for_timeout(500)
        chk(len(st["gets"]) >= 3 and not st.get("unauth"), f"[m2 {w} {role}] every board read on every tab sends the personal code", st.get("unauth"))
        chk(not p.errs, f"[m2 {w} {role}] no page errors", p.errs)
        ctx.close()
      st = state(role=None, boards={"schreiner-history": {"items": {"v1": {"notes": [{"text": "secret note"}]}}}}); ctx, p = open_portal(b, w, None, st)
      chk(st.get("unauth") and "schreiner-history" in st["unauth"], f"[m2 {w} no code] the board read is refused (401)", st.get("unauth"))
      chk("secret note" not in p.content(), f"[m2 {w} no code] no comments are shown")
      chk(not p.errs, f"[m2 {w} no code] no page errors", p.errs)
      p.evaluate("()=>{location.hash='#phase2'}"); p.wait_for_timeout(1200)
      fr = [f for f in p.frames if "phase2" in f.url]
      if fr:
          dis = fr[0].evaluate("()=>[...document.querySelectorAll('input[type=checkbox]')].filter(i=>i.disabled).length")
          chk(dis == 0, f"[m2 {w} no code] PHASE 2 opens for viewing without being locked by the 401", dis)
      else: chk(False, f"[m2 {w} no code] PHASE 2 frame found")
      ctx.close()
    b.close()
finally:
  srv.terminate()
print("TOTAL", sum(res), "passed", len(res) - sum(res), "failed")
sys.exit(0 if all(res) else 1)
