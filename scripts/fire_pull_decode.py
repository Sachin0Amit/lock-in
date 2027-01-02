#!/usr/bin/env python3
"""Fire-start pull de-conflict v3: fast-forward local main to origin/main
WITHOUT discarding any real content.

The merge blocker check is worktree-vs-INDEX (what git checkout/merge enforces):
- tracked file, worktree != index:
    - worktree == origin blob (stale duplicate of shipped work) -> git checkout --
    - worktree != origin blob -> rename .pre-merge-local, then git checkout --
- untracked & origin-tracked:
    - worktree == origin blob -> rm (origin holds the bytes)
    - else -> rename .pre-merge-local
Post-merge reconcile: sweep EVERY *.pre-merge-local* in the repo; identical to
the merged origin blob -> delete the duplicate; differing -> keep for the
record; base path free & not origin-tracked -> restore original name.
Nothing unique is ever deleted.
"""
import subprocess
import sys
from pathlib import Path

REPO = Path('/home/z/my-project')
TAG = '.pre-merge-local'

def shb(*args):
    return subprocess.run(args, cwd=REPO, capture_output=True)

def blob_at(ref, path):
    r = shb('git', 'show', f'{ref}:{path}')
    return r.stdout if r.returncode == 0 else None

def in_index(path):
    return shb('git', 'ls-files', '--error-unmatch', path).returncode == 0

def aside_path_for(f: Path) -> Path:
    aside = f.with_name(f.name + TAG)
    n = 1
    while aside.exists():
        n += 1
        aside = f.with_name(f'{f.name}{TAG}{n}')
    return aside

origin_tracked = set(shb('git', 'ls-tree', '-r', '--name-only', 'origin/main')
                     .stdout.decode('utf-8', 'replace').split())
untracked = set(shb('git', 'ls-files', '-o', '--exclude-standard')
                .stdout.decode('utf-8', 'replace').split())
wt_mods = shb('git', 'diff', '--name-only').stdout.decode('utf-8', 'replace').splitlines()

removed = setaside = restored = 0
aside_this_run = []
for p in sorted(set(wt_mods) | (untracked & origin_tracked)):
    f = REPO / p
    if not f.is_file():
        continue
    ob = blob_at('origin/main', p)
    wb = f.read_bytes()
    if ob is not None and wb == ob:
        if p in untracked:
            f.unlink()
            removed += 1
            continue
        r = shb('git', 'checkout', '--', p)
        if r.returncode == 0:
            restored += 1
            continue
        print(f'  CHECKOUT-FAILED: {p}')
    aside = aside_path_for(f)
    try:
        f.rename(aside)
    except OSError as e:
        print(f'  RENAME-FAILED keep: {p} ({e})')
        continue
    aside_this_run.append((p, aside))
    setaside += 1
    if in_index(p):
        shb('git', 'checkout', '--', p)
print(f'pass1: rm-identical-untracked={removed} checkout-restored={restored} set-aside={setaside}')
for p, a in aside_this_run:
    print(f'  SET-ASIDE: {p} -> {a.name}')

r = shb('git', 'merge', '--ff-only', 'origin/main')
out = (r.stdout + r.stderr).decode('utf-8', 'replace')
print(f'merge rc={r.returncode}')
if r.returncode != 0:
    print('MERGE STDERR HEAD:', out.strip()[:600])
    sys.exit(1)
print(out.strip()[:300])

head = shb('git', 'rev-parse', 'HEAD').stdout.decode().strip()
origin = shb('git', 'rev-parse', 'origin/main').stdout.decode().strip()
print(f'HEAD={head}\norigin/main={origin}\n{"SYNCED" if head == origin else "NOT-SYNCED"}')

dup = kept = givenback = 0
for a in sorted(REPO.rglob(f'*{TAG}*')):
    if not a.is_file():
        continue
    stem = a.name.split(TAG)[0]
    base = a.parent / stem
    rel = base.relative_to(REPO).as_posix()
    ob = blob_at('origin/main', rel)
    try:
        ab = a.read_bytes()
    except OSError:
        continue
    if base.exists():
        if ob is not None and ab == ob:
            a.unlink(); dup += 1
        else:
            kept += 1
            print(f'  REAL-DIFF-KEPT: {a.relative_to(REPO)}')
    elif rel not in origin_tracked:
        base.write_bytes(ab); a.unlink(); givenback += 1
        print(f'  RESTORED-LOCAL-ONLY: {rel}')
    else:
        kept += 1
        print(f'  ORIGIN-TRACKED-ASIDE-KEPT: {a.relative_to(REPO)}')
print(f'reconcile: dups-deleted={dup} real-diffs-kept={kept} restored-local-only={givenback}')
