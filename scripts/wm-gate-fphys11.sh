#!/usr/bin/env bash
# wm-gate-fphys11.sh — CHEMISTRY RUN 30: the ABSOLUTE NO-WATERMARK GATE on the
# five ch.11 rasters (z-ai vision strict at native resolution). Any verdict that
# is not CLEAN fails the gate; a failed raster must be re-sourced and re-gated.
set -u
OUT=/tmp/fphys11-wm-gate
mkdir -p "$OUT"
FIG=/home/z/my-project/lock-in/public/figures/physical-chemistry

PROMPT='Inspect this image STRICTLY for watermarks, site logos, stock-agency marks, photographer credits, captions, interface text, or any human-readable text or lettering or numerals anywhere in the frame. Also check for overlaid graphics badges. Answer in EXACTLY this format: VERDICT: CLEAN or VERDICT: WATERMARK or VERDICT: TEXT-FOUND, then one short line naming what you saw (or "frame is clean").'

for f in fphys-11-1-flask fphys-11-2-counter fphys-11-3-glowstairs fphys-11-4-sky fphys-11-5-eye; do
  src="$FIG/$f.webp"
  png="$OUT/$f.png"
  python3 - "$src" "$png" <<'PYEOF'
import sys
from PIL import Image
im = Image.open(sys.argv[1])
im.save(sys.argv[2], "PNG")
PYEOF
  echo "=== $f ==="
  z-ai vision -i "$png" -p "$PROMPT" 2>/dev/null | tail -3
done
echo "gate sweep complete"
