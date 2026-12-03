#!/usr/bin/env python3
"""vlm_adjudicate_fchem23.py — CHEMISTRY LANE RUN 7 rider-2 adjudicator.
Parses each z-ai vision batch response (/tmp/vlm-fchem23/verdicts/batch-*.txt),
extracts the JSON `content` field, splits the per-image verdict lines, and pairs
them with the crop files (/tmp/vlm-fchem23/*.png) in capture order (6 per batch).
Reports PASS/FAIL tallies, every FAIL with its defect note, and crops that never
received a verdict (UNRESOLVED). Exit 1 if any FAIL or UNRESOLVED crop remains."""
import json
import os
import re
import sys

OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/vlm-fchem23"
RES = os.path.join(OUT, "verdicts")

crops = sorted(
    os.path.basename(p)[:-4]
    for p in os.listdir(OUT)
    if p.endswith(".png")
)

BATCH = 6
fails, passed = [], 0
verdict_idx = 0
batch_reports = []

for name in sorted(os.listdir(RES)):
    if not name.endswith(".txt"):
        continue
    raw = open(os.path.join(RES, name), encoding="utf-8", errors="replace").read()
    content = raw
    # extract the message.content field from the JSON envelope if present
    m = re.search(r'"content"\s*:\s*"((?:[^"\\]|\\.)*)"', raw, re.S)
    if m:
        try:
            content = json.loads('"' + m.group(1) + '"')
        except Exception:
            content = m.group(1).replace("\\n", "\n")
    lines = content.splitlines()
    pairs = []
    for ln in lines:
        vm = re.match(r"\s*(?:image|Image)\s*(\d+)\s*[:\-]\s*(PASS|FAIL)\b[:\-\s]*(.*)", ln.strip(), re.I)
        if vm:
            pairs.append((int(vm.group(1)), vm.group(2).upper(), vm.group(3).strip()[:200]))
    batch_reports.append((name, len(pairs)))
    for j, (idx, v, note) in enumerate(pairs):
        crop = crops[verdict_idx + j] if verdict_idx + j < len(crops) else f"?{name}#{idx}"
        if v == "PASS":
            passed += 1
        else:
            fails.append((crop, note))
    verdict_idx += len(pairs)

unresolved_count = len(crops) - passed - len(fails)

print(f"crops: {len(crops)}   PASS: {passed}   FAIL: {len(fails)}   UNRESOLVED: {max(0, unresolved_count)}")
print("--- per-batch verdict counts ---")
for name, got in batch_reports:
    print(f"  {name}: {got} verdicts")
if fails:
    print("--- FAILS ---")
    for crop, note in fails:
        print(f"  FAIL {crop}: {note}")
if unresolved_count > 0:
    covered = passed + len(fails)
    print("--- UNRESOLVED (no verdict) ---")
    for crop in crops[covered:]:
        print(f"  UNRESOLVED {crop}")

sys.exit(1 if fails or unresolved_count > 0 else 0)
