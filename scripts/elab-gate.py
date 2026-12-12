#!/usr/bin/env python3
"""elab-gate.py — the elaboration-pass per-chapter gate (RUN_PROTOCOL 17b).

Asserts that an elaborated chapter file changed ONLY what the pass is allowed
to change, against the HEAD version of the same file:

  PROTECTED blocks (byte-identical, same order, same count):
    quiz, exercises, example, figure, image, equation, derivation,
    formula, terms, table, algorithm
  ALLOWED blocks (may be added or lightly rewritten):
    para, list, callout, heading
  PROTECTED lesson-level fields (outside blocks): id, number, title —
    the lesson header sequence must be identical.

Usage: python3 elab-gate.py <path-relative-to-repo> [<path2> ...]
Exit 0 = PASS, 1 = FAIL (details printed).
"""
import re
import subprocess
import sys

REPO = "/home/z/my-project/lock-in"
PROTECTED = {"quiz", "exercises", "example", "figure", "image", "equation",
             "derivation", "formula", "terms", "table", "algorithm"}
ALLOWED = {"para", "list", "callout", "heading"}

BLOCK_START = re.compile(r"\{\s*kind: '([a-z]+)'")


def parse_blocks(src):
    """Return ordered list of (kind, exact_text) of content blocks, using a
    string-aware brace balance from each block's opening brace."""
    blocks = []
    i = 0
    n = len(src)
    while i < n:
        m = BLOCK_START.search(src, i)
        if not m:
            break
        start = m.start()
        kind = m.group(1)
        # brace-balance from the opening brace
        depth = 0
        j = start
        in_str = None  # current string quote char or None
        while j < n:
            c = src[j]
            if in_str:
                if c == "\\":
                    j += 2
                    continue
                if c == in_str:
                    in_str = None
                j += 1
                continue
            if c in ("'", '"', "`"):
                in_str = c
                j += 1
                continue
            if c == "{" or c == "(":
                depth += 1
            elif c == "}" or c == ")":
                depth -= 1
                if depth == 0:
                    break
            j += 1
        if j >= n:
            raise ValueError(f"unbalanced block at offset {start} (kind {kind})")
        blocks.append((kind, src[start:j + 1]))
        i = j + 1
    return blocks


def lesson_headers(src):
    """ordered (id, number, title) of lessons in the file."""
    out = []
    for m in re.finditer(
            r"id: '([a-z0-9-]+)',\s*\n\s*number: '([^']+)',\s*\n\s*title: '([^']*)',",
            src):
        out.append((m.group(1), m.group(2), m.group(3)))
    return out


def head_version(path):
    r = subprocess.run(["git", "-C", REPO, "show", f"HEAD:{path}"],
                       capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(f"cannot read HEAD:{path} — {r.stderr[:200]}")
    return r.stdout


def gate(path):
    head = head_version(path)
    work = open(f"{REPO}/{path}", encoding="utf-8").read()
    hb, wb = parse_blocks(head), parse_blocks(work)
    errors = []

    hp = [(k, t) for (k, t) in hb if k in PROTECTED]
    wp = [(k, t) for (k, t) in wb if k in PROTECTED]
    if hp != wp:
        # locate first difference for the report
        for idx, (a, b) in enumerate(zip(hp, wp)):
            if a != b:
                errors.append(f"protected block #{idx} ({a[0]}) differs from HEAD")
                break
        else:
            errors.append(f"protected block count differs: HEAD {len(hp)} vs work {len(wp)}")

    hl, wl = lesson_headers(head), lesson_headers(work)
    if hl != wl:
        errors.append(f"lesson headers differ: HEAD {len(hl)} vs work {len(wl)}")

    added = {}
    modified = {}
    head_allowed = {k: [] for k in ALLOWED}
    for (k, t) in hb:
        if k in ALLOWED:
            head_allowed[k].append(t)
    work_allowed = {k: [] for k in ALLOWED}
    for (k, t) in wb:
        if k in ALLOWED:
            work_allowed[k].append(t)
    for k in ALLOWED:
        hset = head_allowed[k]
        wset = work_allowed[k]
        hcount = {}
        for t in hset:
            hcount[t] = hcount.get(t, 0) + 1
        wcount = {}
        for t in wset:
            wcount[t] = wcount.get(t, 0) + 1
        n_added = sum(max(0, wcount.get(t, 0) - hcount.get(t, 0)) for t in wcount)
        n_modified = sum(hcount.get(t, 0) for t in hcount if t not in wcount)
        if n_added:
            added[k] = n_added
        if n_modified:
            modified[k] = n_modified
    unknown = [k for (k, t) in wb if k not in PROTECTED and k not in ALLOWED]
    if unknown:
        errors.append(f"unknown block kinds present: {sorted(set(unknown))}")

    status = "PASS" if not errors else "FAIL"
    print(f"[elab-gate] {path}: {status}")
    print(f"  protected blocks identical: {len(wp)}/{len(hp)} "
          f"({'yes' if hp == wp else 'NO'})")
    print(f"  lesson headers identical: {'yes' if hl == wl else 'NO'} "
          f"({len(wl)} lessons)")
    if added:
        print("  added allowed blocks: " +
              ", ".join(f"{k} +{v}" for k, v in sorted(added.items())))
    if modified:
        print("  rewritten allowed blocks: " +
              ", ".join(f"{k} ~{v}" for k, v in sorted(modified.items())))
    for e in errors:
        print(f"  ERROR: {e}")
    return not errors


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    ok = True
    for path in sys.argv[1:]:
        ok = gate(path) and ok
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
