#!/usr/bin/env python3
"""
Generate the liquid-glass displacement map PNG for feDisplacementMap.

Physics (per kube.io's Snell-Descartes derivation, simplified for a web
approximation of Apple's Liquid Glass):

- The glass element is modelled as a convex lens with an Apple-squircle
  bezel: profile f(s) = (1 - (1-s)^4)^(1/4) where s in [0,1] runs from
  the inner boundary of the bezel (0) to the outer edge (1).
- Only a ring near the edge displaces; the centre stays neutral (128).
- Displacement direction: radially OUTWARD from the element centre, so
  content seen through the bezel bends the way real glass bends it.
- Channel encoding (feDisplacementMap): 128 = neutral; R drives x,
  G drives y. R = 128 + 127 * ux * m, G = 128 + 127 * uy * m.

The map is square; feImage stretches it to each element's box, so the
ring thickness scales with element size (matches how the effect scales
in Apple's implementation).
"""
import struct
import zlib
import math

S = 256
cx = cy = S / 2.0
hx = hy = S / 2.0
BEZEL = 0.165          # fraction of half-size that bends
GAMMA = 1.9            # edge strength curve — stronger at the outer rim
OUT = []  # raw RGBA rows

def superellipse_norm(px, py, n=4.0):
    # |p|^n + |q|^n = 1 norm -> 1.0 at the squircle edge
    ax = abs(px) ** n
    ay = abs(py) ** n
    return (ax + ay) ** (1.0 / n)

for y in range(S):
    row = bytearray()
    for x in range(S):
        px = (x + 0.5 - cx) / hx
        py = (y + 0.5 - cy) / hy
        d = superellipse_norm(px, py)
        t = 1.0 - d                      # distance inward from the edge
        if t <= 0 or t >= BEZEL:
            r, g = 128, 128
        else:
            s = 1.0 - t / BEZEL          # 0 at inner ring, 1 at outer edge
            # squircle bezel profile — smooth ramp, steepest at the rim
            m = (1.0 - (1.0 - s) ** 4) ** 0.25
            m = m ** GAMMA
            # radial unit vector (capped so corners keep direction)
            L = math.hypot(px, py)
            if L < 1e-6:
                ux = uy = 0.0
            else:
                ux = px / L
                uy = py / L
            r = int(round(128 + 127 * ux * m))
            g = int(round(128 + 127 * uy * m))
            r = max(0, min(255, r))
            g = max(0, min(255, g))
        row += bytes((r, g, 128, 255))
    OUT.append(bytes(row))

def png_chunk(tag, data):
    c = struct.pack(">I", len(data)) + tag + data
    return c + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

raw = b"".join(b"\x00" + row for row in OUT)
png = b"\x89PNG\r\n\x1a\n"
png += png_chunk(b"IHDR", struct.pack(">IIBBBBB", S, S, 8, 6, 0, 0, 0))
png += png_chunk(b"IDAT", zlib.compress(raw, 9))
png += png_chunk(b"IEND", b"")

import base64
b64 = base64.b64encode(png).decode()
with open("/tmp/lg-displacement.b64", "w") as f:
    f.write(b64)
print(f"PNG {len(png)} bytes -> base64 {len(b64)} chars")
print(b64[:80] + "...")
