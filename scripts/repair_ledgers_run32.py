#!/usr/bin/env python3
"""repair_ledgers_run32.py — ENG RUN 32 step-0 ledger-debt repair.

The ENG RUN 31 push record flagged the cs lane's unresolved merge markers in
docs/project/PROGRESS.json as riding to RUN 32's step-0. This repairs:

1. docs/project/PROGRESS.json — TWO conflict blocks. NEVER-FORK union by
   RECONSTRUCTION: the HEAD-side document parses cleanly (292 top keys) and
   already carries every record EXCEPT langRun5 (OTHER1) and examGapRun43
   (OTHER2) — those two records are grafted from their sides as balanced-
   brace slices; overlapping records get a field-union (HEAD value wins on
   scalar conflicts — it is the newer rendering; absent fields are added).
2. WORKLOG.md + docs/project/WORKLOG.md — ONE real marker block each:
   both sides' content kept, the three marker lines dropped.

Run: cd /home/z/my-project/lock-in && python3 scripts/repair_ledgers_run32.py
"""
import json
import os
import re
import sys

ROOT = "/home/z/my-project/lock-in"
PROG = os.path.join(ROOT, "docs/project/PROGRESS.json")
WL_ROOT = os.path.join(ROOT, "WORKLOG.md")
WL_PROJ = os.path.join(ROOT, "docs/project/WORKLOG.md")


def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def write(p, s):
    with open(p, "w", encoding="utf-8") as f:
        f.write(s)


def split_blocks(lines):
    blocks = []
    for s in [n for n, l in enumerate(lines) if l.strip().startswith("<<<<<<< ")]:
        mid = next(n for n in range(s + 1, len(lines)) if lines[n].rstrip() == "=======")
        end = next(n for n in range(mid + 1, len(lines)) if lines[n].strip().startswith(">>>>>>> "))
        blocks.append((s, mid, end))
    return blocks


def reconstruct(lines, blocks, keep):
    out, skip = [], -1
    for n, l in enumerate(lines):
        if n <= skip:
            continue
        hit = next(((s, e) for (s, m, e) in blocks if s == n), None)
        if hit:
            s, e = hit
            m = next(mm for (a, mm, b) in blocks if a == s)
            out.extend(lines[s + 1:m] if keep == "head" else lines[m + 1:e])
            skip = e
            continue
        out.append(l)
    return "\n".join(out)


def extract_records(seg):
    """Every `"Name": { ... }` record whose key matches the run-record shape,
    extracted as a balanced-brace slice and parsed."""
    recs = {}
    for m in re.finditer(r'"(\w*Run\d+)":\s*\{', seg):
        name, start = m.group(1), m.start()
        depth = 0
        i = seg.index("{", m.start())
        instr, esc = False, False
        end = None
        while i < len(seg):
            ch = seg[i]
            if instr:
                if esc:
                    esc = False
                elif ch == "\\":
                    esc = True
                elif ch == '"':
                    instr = False
            else:
                if ch == '"':
                    instr = True
                elif ch == "{":
                    depth += 1
                elif ch == "}":
                    depth -= 1
                    if depth == 0:
                        end = i + 1
                        break
            i += 1
        if end is None:
            continue
        blob = seg[start:end]
        try:
            recs[name] = json.loads(blob[len(f'"{name}":'):].strip().rstrip(","))
        except json.JSONDecodeError:
            recs[name] = blob  # unparsable fragment — kept as text, flagged
    return recs


def union_field(base, extra, path="$"):
    notes = []
    if isinstance(base, dict) and isinstance(extra, dict):
        merged = dict(base)
        for k, v in extra.items():
            if k not in merged:
                merged[k] = v
                notes.append(f"ADD {path}.{k}")
            else:
                merged[k], n2 = union_field(merged[k], v, f"{path}.{k}")
                notes.extend(n2)
        return merged, notes
    if isinstance(base, list) and isinstance(extra, list):
        merged = list(base)
        for item in extra:
            if item not in merged:
                merged.append(item)
                notes.append(f"APPEND {path}[+1]")
        return merged, notes
    bs, es = json.dumps(base, ensure_ascii=False), json.dumps(extra, ensure_ascii=False)
    if bs == es:
        return base, notes
    return base, [f"KEPT-HEAD {path} (head {len(bs)}c vs other {len(es)}c)"]


def repair_progress():
    raw = read(PROG)
    lines = raw.split("\n")
    blocks = split_blocks(lines)
    if blocks:
        head_doc = reconstruct(lines, blocks, "head")
        base = json.loads(head_doc)
        other1 = "\n".join(lines[blocks[0][1] + 1:blocks[0][2]])  # mid+1..end
        other2 = "\n".join(lines[blocks[1][1] + 1:blocks[1][2]])
    else:
        # already marker-free (idempotent re-run): the repaired base is live,
        # but the OTHER-side grafts come from git's last-committed conflicted copy
        import subprocess
        raw_git = subprocess.run(["git", "-C", ROOT, "show", "HEAD:docs/project/PROGRESS.json"],
                                 capture_output=True, text=True).stdout
        glines = raw_git.split("\n")
        gblocks = split_blocks(glines)
        assert len(gblocks) == 2, "git HEAD copy: expected 2 conflict blocks"
        base = json.loads(raw)  # the live repaired file
        other1 = "\n".join(glines[gblocks[0][1] + 1:gblocks[0][2]])
        other2 = "\n".join(glines[gblocks[1][1] + 1:gblocks[1][2]])
    n_before = len(base)
    notes = []
    for name, seg in (("OTHER1", other1), ("OTHER2", other2)):
        for rname, val in extract_records(seg).items():
            if rname in base:
                merged, n2 = union_field(base[rname], val, rname)
                base[rname] = merged
                notes.extend([f"[{name}] " + x for x in n2 if x.startswith("ADD")])
            else:
                base[rname] = val
                notes.append(f"[{name}] ADD record {rname}")
    write(PROG, json.dumps(base, ensure_ascii=False, indent=2) + "\n")
    print(f"PROGRESS: rewritten valid — {n_before} -> {len(base)} top keys")
    for n in notes:
        print("  -", n)


def repair_worklog(path):
    txt = read(path)
    lines = txt.split("\n")
    marks = [n for n, l in enumerate(lines)
             if l.strip().startswith("<<<<<<< ") or l.rstrip() == "=======" or l.strip().startswith(">>>>>>> ")]
    if not marks:
        print(f"{os.path.relpath(path, ROOT)}: no markers")
        return
    keep = [l for n, l in enumerate(lines) if n not in set(marks)]
    write(path, "\n".join(keep))
    print(f"{os.path.relpath(path, ROOT)}: dropped {len(marks)} marker lines "
          f"(at {', '.join(str(m + 1) for m in marks)}), both sides' content kept")


def main():
    repair_progress()
    repair_worklog(WL_ROOT)
    repair_worklog(WL_PROJ)
    json.loads(read(PROG))
    print("PROGRESS.json re-validated OK")
    pat = re.compile(r"^<<<<<<< |^>>>>>>> |^=======$", re.M)
    for p in (WL_ROOT, WL_PROJ):
        t = read(p)
        hits = pat.findall(t)
        assert not hits, f"{p}: {len(hits)} line-anchored markers remain"
        # mid-line quotes of old debris inside historical push records are the
        # documented legitimate trap — only line-anchored markers count
    print("WORKLOGs marker-free OK (line-anchored check; mid-line historical quotes are legitimate)")


if __name__ == "__main__":
    sys.exit(main())
