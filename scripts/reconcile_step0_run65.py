#!/usr/bin/env python3
"""Run-65 STEP-0 reconcile analysis: classify every dirty/untracked file as
echo-of-origin (safe to discard) vs novel (must preserve). No writes to the
working tree; read-only report first."""
import hashlib, json, subprocess, sys

REPO = "/home/z/my-project"

def sh(args):
    return subprocess.run(args, cwd=REPO, capture_output=True, text=True)

# --- origin blob universe (path -> blob hash), built once from origin/main tree
ls_tree = sh(["git", "ls-tree", "-r", "origin/main"])
origin = {}  # path -> blob sha
for line in ls_tree.stdout.splitlines():
    meta, path = line.split("\t", 1)
    _, typ, blob = meta.split()
    if typ == "blob":
        origin[path] = blob

# origin blob hash set (for content membership check independent of path)
all_origin_blobs = set(origin.values())

status = sh(["git", "status", "--porcelain", "-z", "-unormal"])
entries = status.stdout.split("\0")
dirty_tracked, untracked = [], []
for e in entries:
    if not e:
        continue
    st, path = e[:2], e[3:]
    if st == "??":
        untracked.append(path)
    elif st.strip():
        dirty_tracked.append((st, path))

def wt_blob(path):
    r = sh(["git", "hash-object", "--", path])
    return r.stdout.strip()

report = {"dirty_tracked": [], "untracked": [], "novel": []}
for st, path in dirty_tracked:
    hb = wt_blob(path)
    ob = origin.get(path)
    verdict = "echo-identical" if (ob and hb == ob) else ("novel" if not ob or hb != ob else "?")
    report["dirty_tracked"].append({"status": st, "path": path, "wt": hb, "origin": ob, "verdict": verdict})
    if verdict == "novel":
        report["novel"].append({"kind": "tracked-dirty", "path": path, "wt": hb, "origin": ob})

for path in untracked:
    hb = wt_blob(path)
    ob = origin.get(path)
    verdict = "echo-identical" if (ob and hb == ob) else ("echo-path-missing-on-origin" if not ob else "novel-content")
    report["untracked"].append({"path": path, "wt": hb, "origin": ob, "verdict": verdict})
    if verdict in ("novel-content", "echo-path-missing-on-origin"):
        report["novel"].append({"kind": "untracked", "path": path, "wt": hb, "origin": ob})

print(f"dirty tracked: {len(report['dirty_tracked'])}  untracked: {len(report['untracked'])}")
ident = sum(1 for x in report["dirty_tracked"] if x["verdict"] == "echo-identical")
print(f"dirty tracked identical to origin: {ident}")
u_ident = sum(1 for x in report["untracked"] if x["verdict"] == "echo-identical")
print(f"untracked identical to origin (same path+content): {u_ident}")
print(f"NOVEL items: {len(report['novel'])}")
for n in report["novel"][:60]:
    print("  NOVEL:", json.dumps(n))
json.dump(report, open("/tmp/run65_reconcile_report.json", "w"), indent=1)
print("full report -> /tmp/run65_reconcile_report.json")
