#!/usr/bin/env python3
"""For the 6 ambiguous tracked-dirty files: find whether the working-tree blob
matches ANY historical commit blob (=> stale echo, safe to take origin), or is
genuinely uncommitted novel content."""
import json, subprocess

REPO = "/home/z/my-project"
FILES = [
    "docs/project/ENG_AUTHORING_POINTER.json",
    "docs/project/EXAM_GAP_POINTER.json",
    "docs/project/PROGRESS.json",
    "docs/project/WORK_INVENTORY.json",
    "src/data/library/books/chemistry/quantum-chemistry/book.ts",
    "src/data/library/books/engineering/theory-of-machines/book.ts",
]

def sh(args):
    return subprocess.run(args, cwd=REPO, capture_output=True, text=True)

for path in FILES:
    wt = sh(["git", "hash-object", "--", path]).stdout.strip()
    commits = sh(["git", "log", "--all", "--format=%H", "--", path]).stdout.split()
    match = None
    for c in commits[:400]:
        b = sh(["git", "rev-parse", f"{c}:{path}"]).stdout.strip()
        if b == wt:
            match = c
            break
    if match:
        meta = sh(["git", "log", "-1", "--format=%h %ad %s", "--date=iso", match]).stdout.strip()
        print(f"[STALE-ECHO] {path}\n  wt blob {wt} == historical {meta[:110]}")
    else:
        print(f"[NOVEL?] {path}  wt blob {wt} matches NO historical blob")
        # show wt-only sample lines for manual judgement
        og = sh(["git", "show", f"origin/main:{path}"]).stdout.splitlines()
        wt_lines = open(f"{REPO}/{path}", encoding="utf-8", errors="replace").read().splitlines()
        wt_only = [l for l in wt_lines if l not in set(og)]
        print(f"  wt-only lines ({len(wt_only)}), first 12:")
        for l in wt_only[:12]:
            print("   |", l[:150])
