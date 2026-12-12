#!/usr/bin/env bash
# audit_vlm_thermo2.sh — EXAM-GAP LANE RUN 16: adjudicate every crop collected
# by sweep_vlm_thermo2.sh with the z-ai vision strict pass (the audit_vlm_stat2
# pattern: per-crop strict verdicts, FAILs printed for the fix pass).
set -u
OUT=/tmp/vlm-thermo-ch2
FAILS=0; TOTAL=0

for PNG in "$OUT"/*-vlmfig*.png "$OUT"/*-vlmsol*.png "$OUT"/21-fig*.png; do
  [ -f "$PNG" ] || continue
  TOTAL=$((TOTAL+1))
  V=$(z-ai vision -p "This is one teaching figure from an engineering thermodynamics lesson (SVG on a paper plate; may be the DARK theme — dark background is correct there, not a defect). Answer strictly: (1) Is ANY text or shape clipped at the image edges? (2) Does any line strike through any label? (3) Does any text overlap other text or shapes? (4) Is everything legible at this size (labels, axis ticks, badges)? (5) Any garbled or placeholder-looking glyphs? End with exactly one line: VERDICT: CLEAN or VERDICT: DEFECT - <one short sentence>." -i "$PNG" 2>/dev/null | grep -o "VERDICT: [A-Z]*[^\"]*" | head -1)
  if echo "$V" | grep -q "VERDICT: CLEAN"; then
    echo "PASS $(basename "$PNG")"
  else
    FAILS=$((FAILS+1))
    echo "FAIL $(basename "$PNG") — ${V:-NO-VERDICT}"
  fi
done
echo "audit_vlm_thermo2: $((TOTAL-FAILS))/$TOTAL CLEAN, $FAILS defects"
