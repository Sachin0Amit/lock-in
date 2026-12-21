#!/usr/bin/env python3
"""STEP 0 stray backup (run 42 shape): zero-loss copy of every dirty path before reset --hard."""
import os, shutil, subprocess, sys

REPO = "/home/z/my-project"
DEST = "/home/z/my-project/strays-backup-run42"

out = subprocess.run(["git", "-C", REPO, "status", "--porcelain", "-z"],
                     capture_output=True, text=True, check=True).stdout
entries = [e for e in out.split("\0") if e.strip()]
copied, failed = 0, []
for e in entries:
    status, path = e[:2], e[3:]
    if path.startswith("backup") or path.startswith("strays-backup"):
        continue  # never re-copy an old backup into the new one
    if path.endswith("/"):  # untracked directory: copy whole tree
        src = os.path.join(REPO, path.rstrip("/"))
        if os.path.isdir(src):
            shutil.copytree(src, os.path.join(DEST, path.rstrip("/")), dirs_exist_ok=True)
            copied += 1
        continue
    src = os.path.join(REPO, path)
    if os.path.isfile(src):
        dst = os.path.join(DEST, path)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(src, dst)
        copied += 1
    else:
        failed.append(path)

print(f"backup root: {DEST}")
print(f"entries copied: {copied}, missing: {len(failed)}")
if failed:
    print("MISSING:", failed[:20])
total = sum(len(f) for _, _, fs in os.walk(DEST) for f in fs)
print(f"total files under backup root: {total}")
sys.exit(0 if not failed else 1)
