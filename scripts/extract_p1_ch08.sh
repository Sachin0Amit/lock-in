#!/usr/bin/env bash
# extract_p1_ch08.sh — PHYSICS RUN 8 reference scan: Cengage P1 ch.8
# 'Work, Energy and Power' (Drive file 8, 70 MB scan, 87 pp, no text layer).
# Pages 1-26 rendered 100 DPI at /tmp/p1pdf08/p-NN.jpg; VLM-extracted in
# five batches (5 pages/call, 20 s pacing per the 2026-11-17 429 lesson);
# the cleaned transcript banks at docs/research/pf-ch06-wip/p1-ch8-ref.txt.
set -u
OUT=/home/z/my-project/lock-in/docs/research/pf-ch06-wip/p1-ch8-ref.txt
SRC=/tmp/p1pdf08
: > "$OUT"

PROMPT='You are transcribing scanned pages of a physics textbook chapter on Work, Energy and Power (Cengage Physics P1, school/JEE-prep register). Transcribe the printed text of these pages faithfully and compactly: every section heading with its printed number (e.g. 8.1, 8.2), every definition, formula (in plain notation like W = F s cos theta), key derivation steps, worked ILLUSTRATIONS with their numbers and data, and the Solved Example / Concept Application Exercise structures. Preserve the printed page headers (e.g. "Work, Energy and Power 8.3") so pages can be mapped. Skip decorative matter. Do NOT solve the exercises; just capture their statements and data. Output plain text, one section per paragraph, prefixed [PDF p.N] markers where N is the printed page header number when visible.'

BATCHES=("01 02 03 04 05" "06 07 08 09 10" "11 12 13 14 15" "16 17 18 19 20" "21 22 23 24 25" "26")
for B in "${BATCHES[@]}"; do
  IMGS=""
  for N in $B; do
    [ -f "$SRC/p-$N.jpg" ] && IMGS="$IMGS -i $SRC/p-$N.jpg"
  done
  echo "=== batch $B ($(echo $IMGS | grep -o '\-i' | wc -l) pages) $(date +%H:%M:%S) ==="
  z-ai vision -p "$PROMPT" $IMGS >> "$OUT" 2>&1 || echo "[batch $B: vision call failed]" >> "$OUT"
  sleep 20
done
wc -c "$OUT"
echo "EXTRACT DONE $(date +%H:%M:%S)"
