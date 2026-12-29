#!/usr/bin/env python3
"""Pick skills for a request from the whole installed catalog.
  route.py "the user's request"   -> categories, skills to invoke, and extra matches
  route.py --check                -> skills that no category covers, and names that are not installed"""
import json, math, os, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
CAT = json.loads((HERE / "catalog.json").read_text())
ROOTS = [HERE.parent, Path.home() / ".claude/plugins/cache"]
BUILT_IN = {"dataviz"}                      # ships with Claude Code, has no folder here
OVERLAY = {"caveman", "i-have-adhd", "skill-router"}
STOP = set("the a an and or to of for in on with my me i it is are this that be do make please can you all so also use using when user asks from as at by if want wants need add just now then".split())
def words(t): return {w[:-1] if w.endswith("s") and len(w) > 4 else w for w in re.findall(r"[a-z][a-z0-9+#.]{2,}", t.lower())} - STOP
def installed():
    out = {}
    for f in ROOTS[0].glob("*/SKILL.md"): out[f.parent.name] = f
    for f in ROOTS[1].glob("*/*/*/skills/*/SKILL.md"):
        try: plugin = json.loads((f.parents[2] / ".claude-plugin/plugin.json").read_text())["name"]
        except (OSError, ValueError, KeyError): continue
        out.setdefault(f.parent.name if plugin == f.parent.name else f"{plugin}:{f.parent.name}", f)
    return out
def about(f):
    m = re.search(r"^description:\s*(.*?)(?=\n[a-zA-Z_-]+:|\n---)", f.read_text(errors="replace")[:4000], re.S | re.M)
    return m[1] if m else ""
def main():
    have = installed(); listed = {s for v in CAT.values() for s in v["lead"] + v["more"]}
    if "--check" in sys.argv:
        local = {f.parent.name for f in ROOTS[0].glob("*/SKILL.md")}
        a, b = sorted(local - listed - OVERLAY), sorted(listed - set(have) - BUILT_IN)
        print(f"{len(local)} skills installed, {len(listed)} in {len(CAT)} categories"); print("not in any category:", ", ".join(a) or "none"); print("listed but not installed:", ", ".join(b) or "none"); sys.exit(bool(a or b))
    text = " ".join(sys.argv[1:]); low = text.lower(); q = words(text)
    docs = {n: words(n.replace("-", " ") + " " + about(f)) for n, f in have.items() if n not in OVERLAY}
    df = {w: sum(w in d for d in docs.values()) for w in q}
    def score(n):
        d = docs.get(n, set()); name = words(n.replace("-", " "))
        return sum(math.log(1 + len(docs) / (1 + df[w])) * (2 if w in name else 1) for w in q & d)
    hits = sorted(((len(set(m.group(0) for m in re.finditer(v["match"], low))), k) for k, v in CAT.items()), key=lambda x: -x[0])
    hits = [k for n, k in hits if n][:4]; ok = lambda s: s in have or s in BUILT_IN
    invoke, extra = [], []
    for k in hits:
        lead = [s for s in CAT[k]["lead"] if ok(s)]; more = sorted((s for s in CAT[k]["more"] if ok(s)), key=score, reverse=True)
        print(f"{k}: {CAT[k]['about']}\n  lead: {', '.join(lead)}\n  also: {', '.join(more)}")
        invoke += [s for s in lead if s not in invoke]; extra += [s for s in more if score(s) >= 5 and s not in extra]
    top = [n for n in sorted(docs, key=score, reverse=True)[:8] if score(n) >= 5]
    print("INVOKE:", ", ".join(invoke) or "none"); print("ADD IF THEY FIT:", ", ".join(dict.fromkeys(x for x in extra[:6] + top if x not in invoke)) or "none")
if __name__ == "__main__": main()
