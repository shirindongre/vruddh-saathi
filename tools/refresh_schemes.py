"""Check whether the official pages behind each scheme have changed.

Usage (needs only Python 3, no extra packages):
    python tools/refresh_schemes.py check      # fetch every source page, report what changed
    python tools/refresh_schemes.py approve ID # after a person has read the change, mark scheme ID as re-verified today

It never rewrites scheme text by itself. It only (1) compares a fingerprint of each official page with
the one saved last time, (2) lists what changed so a person can review it, and (3) on 'approve' updates
the 'lastVerified' date in js/data/schemes.js. The app shows "Needs re-check" for anything older than 90 days.
"""
import hashlib, json, re, sys, datetime, urllib.request, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "js" / "data" / "schemes.js"
STATE = ROOT / "data" / "source-fingerprints.json"
PREFIX = "window.SCHEMES_DATA = "

def load():
    txt = DATA.read_text(encoding="utf-8")
    body = txt[txt.index(PREFIX) + len(PREFIX):].rstrip().rstrip(";")
    return txt[:txt.index(PREFIX)], json.loads(body)

def save(head, obj):
    DATA.write_text(head + PREFIX + json.dumps(obj, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")

def fingerprint(url):
    req = urllib.request.Request(url, headers={"User-Agent": "VruddhSaathi-refresh/1.0"})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    text = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", html, flags=re.S | re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"\s+", " ", text).strip().lower()
    return hashlib.sha256(text.encode()).hexdigest()

def check():
    head, obj = load()
    old = json.loads(STATE.read_text()) if STATE.exists() else {}
    new, changed, failed = {}, [], []
    for s in obj["schemes"]:
        for src in s["sources"]:
            try:
                fp = fingerprint(src["url"]); new[src["url"]] = fp
                if old.get(src["url"]) not in (None, fp): changed.append((s["id"], src["url"]))
                elif src["url"] not in old: print("first fingerprint saved:", s["id"])
            except Exception as e:
                failed.append((s["id"], src["url"], str(e)))
    STATE.parent.mkdir(exist_ok=True); STATE.write_text(json.dumps({**old, **new}, indent=1))
    obj["meta"]["generatedAt"] = datetime.date.today().isoformat(); save(head, obj)
    print("\nCHANGED (a person should read these and edit js/data/schemes.js if needed):")
    for c in changed: print("  ", *c)
    print("\nCOULD NOT FETCH:"); [print("  ", *f) for f in failed]
    if not changed and not failed: print("  nothing changed")

def approve(sid):
    head, obj = load()
    for s in obj["schemes"]:
        if s["id"] == sid:
            s["lastVerified"] = datetime.date.today().isoformat(); s["needsRecheck"] = False; save(head, obj); print("approved", sid); return
    print("no such scheme id")

if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["check"]: check()
    elif a[:1] == ["approve"] and len(a) == 2: approve(a[1])
    else: print(__doc__)
