#!/usr/bin/env python3
"""Run-65 STEP-0 deep check: (1) expand untracked dirs to files, blob-hash
superset check vs ALL origin blobs; (2) for the 12 tracked-dirty differing
files, determine direction: working-tree-only lines (NOVEL) vs origin-only
lines (stale echo, origin newer)."""
import hashlib, json, subprocess

REPO = "/home/z/my-project"

def sh(args):
    return subprocess.run(args, cwd=REPO, capture_output=True, text=True)

# --- full origin blob set + path map
ls_tree = sh(["git", "ls-tree", "-r", "origin/main"])
origin = {}
for line in ls_tree.stdout.splitlines():
    meta, path = line.split("\t", 1)
    _, typ, blob = meta.split()
    if typ == "blob":
        origin[path] = blob
origin_blobs = set(origin.values())

report = json.load(open("/tmp/run65_reconcile_report.json"))

# --- expand untracked dirs to files
status = sh(["git", "status", "--porcelain", "-z", "-unormal"])
untracked_files, untracked_dirs = [], []
for e in status.stdout.split("\0"):
    if e and e[:2] == "??":
        p = e[3:]
        if p.endswith("/"):
            untracked_dirs.append(p)
        else:
            untracked_files.append(p)

ls_files = sh(["git", "ls-files", "--others", "--exclude-standard", "-z"])
all_untracked_files = [p for p in ls_files.stdout.split("\0") if p]
print(f"untracked dirs: {len(untracked_dirs)}  expanded untracked files: {len(all_untracked_files)}")

# --- blob-hash every untracked file, classify
novel_untracked, echo_untracked = [], []
for p in all_untracked_files:
    hb = sh(["git", "hash-object", "--", p]).stdout.strip()
    ob = origin.get(p)
    if ob and hb == ob:
        echo_untracked.append((p, "same-path-same-content"))
    elif hb in origin_blobs:
        echo_untracked.append((p, "content-exists-in-origin-differs-path"))
    else:
        novel_untracked.append((p, hb))

print(f"untracked echo: {len(echo_untracked)}  untracked NOVEL: {len(novel_untracked)}")
for p, hb in novel_untracked[:50]:
    print("  NOVEL-UNTRACKED:", p)

# --- direction check for tracked-dirty differing files
differing = [x for x in report["dirty_tracked"] if x["verdict"] == "novel"]
print(f"\ntracked-dirty differing: {len(differing)} — direction check:")
dir_report = []
for x in differing:
    path = x["path"]
    wt_lines = set(sh(["git", "show", f":./{path}"]).stdout.splitlines()) if False else None
    # working tree content vs origin content, line-multiset direction
    wt = open(f"{REPO}/{path}", encoding="utf-8", errors="replace").read().splitlines()
    og = sh(["git", "show", f"origin/main:{path}"]).stdout.splitlines()
    wt_set, og_set = set(wt), set(og)
    wt_only = wt_set - og_set
    og_only = og_set - wt_set
    dir_report.append({
        "path": path,
        "wt_lines": len(wt), "origin_lines": len(og),
        "wt_only_lines": len(wt_only), "origin_only_lines": len(og_only),
        "wt_only_sample": sorted(wt_only)[:8],
        "origin_only_sample": sorted(og_only)[:8],
    })
    print(f"  {path}: wt-only {len(wt_only)} lines, origin-only {len(og_only)} lines")

json.dump({
    "novel_untracked": novel_untracked,
    "echo_untracked_count": len(echo_untracked),
    "direction": dir_report,
}, open("/tmp/run65_deep_report.json", "w"), indent=1)
print("\ndeep report -> /tmp/run65_deep_report.json")
