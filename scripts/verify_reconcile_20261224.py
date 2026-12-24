#!/usr/bin/env python3
"""Step-0 reconcile verification: is each locally-modified file an OLDER snapshot
whose content is fully contained in the remote (FETCH_HEAD) version?"""
import subprocess, json

files = open('/tmp/really_diff.txt').read().split()
results = {}
for f in files:
    wt = open(f, 'rb').read()
    remote = subprocess.run(['git', 'cat-file', '-p', f'FETCH_HEAD:{f}'],
                            capture_output=True).stdout
    # For append-only ledgers: check the local-vs-HEAD delta lines are in remote
    head = subprocess.run(['git', 'cat-file', '-p', f'HEAD:{f}'],
                          capture_output=True).stdout
    # local unique bytes vs HEAD (rough line-level check)
    wt_lines = set(wt.decode('utf-8', 'replace').splitlines())
    head_lines = set(head.decode('utf-8', 'replace').splitlines())
    remote_lines = set(remote.decode('utf-8', 'replace').splitlines())
    local_extra = wt_lines - head_lines          # lines local added vs HEAD
    missing_in_remote = local_extra - remote_lines  # local-extra lines NOT on remote
    results[f] = {
        'local_vs_head_extra_lines': len(local_extra),
        'of_those_missing_on_remote': len(missing_in_remote),
        'sample_missing': sorted(missing_in_remote)[:5],
    }
for f, r in results.items():
    verdict = 'OLDER-SNAPSHOT (remote covers local)' if r['of_those_missing_on_remote'] == 0 \
        else 'NOVEL CONTENT PRESENT'
    print(f"{verdict}: {f} (+{r['local_vs_head_extra_lines']} vs HEAD, "
          f"{r['of_those_missing_on_remote']} missing on remote)")
    for s in r['sample_missing'][:3]:
        print(f"    {s[:120]}")
