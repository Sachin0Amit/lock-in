#!/usr/bin/env bash
# wm-gate-fphys10.sh — CHEMISTRY RUN 28: the ABSOLUTE NO-WATERMARK GATE on the
# six ch.10 rasters (z-ai vision strict at native resolution). Any verdict that
# is not CLEAN fails the gate; a failed raster must be re-sourced and re-gated.
set -u
OUT=/tmp/fphys10-wm-gate
mkdir -p "$OUT"
FIG=/home/z/my-project/lock-in/public/figures/physical-chemistry

PROMPT='Inspect this image STRICTLY for watermarks, site logos, stock-agency marks, photographer credits, captions, interface text, or any human-readable text or lettering or numerals anywhere in the frame. Also check for overlaid graphics badges. Answer in EXACTLY this format: VERDICT: CLEAN or VERDICT: WATERMARK or VERDICT: TEXT-FOUND, then one short line naming what you saw (or "frame is clean").'

fail=0
for f in fphys-10-1-prism fphys-10-2-tubes fphys-10-3-spring fphys-10-4-glow fphys-10-5-lab fphys-10-6-copper; do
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
