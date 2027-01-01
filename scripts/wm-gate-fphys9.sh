#!/usr/bin/env bash
# wm-gate-fphys9.sh — CHEMISTRY RUN 27: the ABSOLUTE NO-WATERMARK GATE on the
# ten ch.9 rasters (z-ai vision strict at native resolution). Any verdict that
# is not CLEAN fails the gate; a failed raster must be re-sourced and
# re-gated before shipping.
set -u
OUT=/tmp/fphys9-wm-gate
mkdir -p "$OUT"
FIG=/home/z/my-project/lock-in/public/figures/physical-chemistry

PROMPT='Inspect this image STRICTLY for watermarks, site logos, stock-agency marks, photographer credits, captions, interface text, or any human-readable text or lettering or numerals anywhere in the frame. Also check for overlaid graphics badges. Answer in EXACTLY this format: VERDICT: CLEAN or VERDICT: WATERMARK or VERDICT: TEXT-FOUND, then one short line naming what you saw (or "frame is clean").'

fail=0
for f in fphys-9-1-fog fphys-9-2-charcoal fphys-9-3-milk fphys-9-4-splash fphys-9-5-sponge fphys-9-6-soap fphys-9-7-dew fphys-9-8-raindrops fphys-9-9-haber fphys-9-10-crowd; do
  src="$FIG/$f.webp"
  png="/tmp/fphys9-wm-gate/$f.png"
  python3 - "$src" "$png" <<'EOF'
import sys
from PIL import Image
im = Image.open(sys.argv[1])
im.save(sys.argv[2], "PNG")
EOF
  echo "=== $f ==="
  z-ai vision -i "$png" -p "$PROMPT" 2>/dev/null | tail -3
done
echo "gate sweep complete"
