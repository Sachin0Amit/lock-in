#!/usr/bin/env python3
"""STEP-0 classifier: untracked files vs origin/main (novel-work safety check).
For every untracked file in the working tree:
  - tracked at origin/main? -> hash-compare tree copy vs origin blob
  - untracked-only (not on origin)? -> candidate novel wip
Prints: N=identical-to-origin, D=differs-from-origin (needs inspection), O=only-local.
"""
import subprocess, sys, os

def sh(cmd):
    return subprocess.run(cmd, shell=True, capture_output=True, text=True, cwd="/home/z/my-project").stdout

os.makedirs("/tmp/step0", exist_ok=True)

# untracked files (handle renamed/quoted? keep simple - none seen)
untracked = []
for line in sh("git status --porcelain | grep '^??' | sed 's/^?? //'").splitlines():
    p = line.strip().strip('"')
    if p:
        untracked.append(p)

# origin tree file -> blob hash
origin_tree = {}
out = sh("git ls-tree -r origin/main")
for line in out.splitlines():
    parts = line.split("\t", 1)
    if len(parts) == 2:
        meta, path = parts
        blob = meta.split()[2]
        origin_tree[path] = blob

identical, differs, only_local = [], [], []
for path in untracked:
    if not os.path.isfile(path):
        only_local.append((path, "NOT-A-FILE(gitlink?)"))
        continue
    if path not in origin_tree:
        only_local.append((path, ""))
        continue
    local_blob = sh(f'git hash-object "{path}"').strip()
    if local_blob == origin_tree[path]:
        identical.append(path)
    else:
        differs.append(path)

print(f"untracked total: {len(untracked)}")
print(f"identical to origin/main: {len(identical)}")
print(f"DIFFERS from origin/main: {len(differs)}")
for p in differs:
    print(f"  D {p}")
print(f"only-local (not on origin): {len(only_local)}")
with open("/tmp/step0/only_local.txt", "w") as f:
    for p, note in only_local:
        f.write(p + ("\t" + note if note else "") + "\n")
for p, note in only_local[:40]:
    print(f"  O {p} {note}")
