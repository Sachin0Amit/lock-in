#!/usr/bin/env python3
"""RUN 6 push record: prepend the record entry to both WORKLOG twins."""

entry = """## 2026-12-28 — ELI5 RETROFIT RUN 6 PUSH RECORD — the ship push landed FIRST-TRY (1504f3b5..8b8a1d82 main -> main); anonymous ls-remote confirms refs/heads/main == 8b8a1d8268640d6bbd7bd8216428c23f2e91f372 == local HEAD — SYNCED, no rebase needed, no sibling landed mid-run. The PAT lived only inside the single-use HTTPS push URL (never written to any file, config, log, message or commit; never echoed). Tree ships clean: the whole re-voiced book (ch.1-8 + the re-voiced description), all three chapters' banked wip grounds + instruments, the ledgers on both twins; pointer at RUN 7 data-structures whole-book, no debt recorded. No token in any file.

"""

for path in ['WORKLOG.md', 'docs/project/WORKLOG.md']:
    cur = open(path).read()
    with open(path, 'w') as f:
        f.write(entry + cur)
print('push record prepended to both twins')
