#!/usr/bin/env python3
"""Generate the five Pass-C solution SVGs for fm-rounding-and-estimating.
Every coordinate is computed from the solution's own verified numbers.
Prints a JSON file with {key: {caption, svg}} for the TS insertion step."""
import json

ACC = "#ea580c"      # orange accent
AMB = "#f59e0b"      # amber
GRN = "#16a34a"      # green
GRD = "#166534"      # dark green
TEA = "#0f766e"      # teal
RED = "#dc2626"      # failure witness only
FILL_AMB = "#fef3c7"
FILL_ORG = "#ffedd5"

out = {}

# ---------------------------------------------------------------- S1: L1Q1
# Rounding ladder for 6,749 -> three rows (ten / hundred / thousand).
# digits = [6,7,4,9]; kept tile + deciding tile per row; result digits.
digits = ["6", "7", "4", "9"]
rows = [
    # (place label, kept index, deciding index, result digits, changed result idx, move label, direction label)
    ("nearest ten",     2, 3, ["6", "7", "5", "0"], 2, "moves up by 1",       "rounds up"),
    ("nearest hundred", 1, 2, ["6", "7", "0", "0"], None, "stays (down 49)",   "rounds down"),
    ("nearest thousand",0, 1, ["7", "0", "0", "0"], 0, "steps up by 251",     "rounds up"),
]
W, H = 860, 322
TILE, GAP, TY = 46, 8, 0
x0_src = 210   # left edge of the four source tiles
x_arr_s = 452  # arrow start
x_arr_e = 502  # arrow end
x0_res = 512   # left edge of the four result tiles
x_ann = 842    # annotation column (right-anchored), clear of the 720 tile edge
parts = [f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" role="img" '
         'aria-label="Rounding ladder for 6,749: to the nearest ten the deciding digit 9 steps the tens up to 6,750; '
         'to the nearest hundred the deciding digit 4 keeps 6,700; to the nearest thousand the deciding digit 7 steps 6 up to 7,000.">',
         '<defs><marker id="lad-arrow" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">'
         f'<path d="M0,0 L7,3.5 L0,7 Z" fill="{ACC}"/></marker></defs>']
for i, (label, kept, dec, res, chg, movelab, dirlab) in enumerate(rows):
    y = 38 + i * 96            # row top
    cy = y + TILE / 2 + 4      # vertical center of tiles
    # row label
    parts.append(f'<text x="120" y="{cy - 3}" font-size="14" fill="currentColor" text-anchor="middle" opacity="0.85">to the</text>')
    parts.append(f'<text x="120" y="{cy + 16}" font-size="15" font-weight="700" fill="currentColor" text-anchor="middle">{label}</text>')
    # source tiles
    for j, d in enumerate(digits):
        tx = x0_src + j * (TILE + GAP)
        if j == kept:
            fill, stroke, fw = FILL_AMB, AMB, "700"
        elif j == dec:
            fill, stroke, fw = FILL_ORG, ACC, "700"
        else:
            fill, stroke, fw = "none", "currentColor", "400"
        so = ' stroke-opacity="0.55"' if fill == "none" else ""
        parts.append(f'<rect x="{tx}" y="{y}" width="{TILE}" height="{TILE}" rx="8" fill="{fill}" stroke="{stroke}" stroke-width="1.6"{so}/>')
        parts.append(f'<text x="{tx + TILE/2}" y="{cy + 5}" font-size="19" font-weight="{fw}" fill="currentColor" text-anchor="middle">{d}</text>')
    # arrow
    parts.append(f'<line x1="{x_arr_s}" y1="{cy}" x2="{x_arr_e}" y2="{cy}" stroke="{ACC}" stroke-width="2" marker-end="url(#lad-arrow)"/>')
    # result tiles
    for j, d in enumerate(res):
        tx = x0_res + j * (TILE + GAP)
        if j == chg:
            fill, stroke, fw = "#dcfce7", GRN, "700"
        elif j == kept:
            fill, stroke, fw = FILL_AMB, AMB, "700"
        else:
            fill, stroke, fw = "none", "currentColor", "400"
        so = ' stroke-opacity="0.45"' if fill == "none" else ""
        parts.append(f'<rect x="{tx}" y="{y}" width="{TILE}" height="{TILE}" rx="8" fill="{fill}" stroke="{stroke}" stroke-width="1.6"{so}/>')
        parts.append(f'<text x="{tx + TILE/2}" y="{cy + 5}" font-size="19" font-weight="{fw}" fill="currentColor" text-anchor="middle">{d}</text>')
    # move + direction annotations
    parts.append(f'<text x="{x_ann}" y="{cy - 2}" font-size="13" font-weight="700" fill="{GRD}" text-anchor="end">{movelab}</text>')
    parts.append(f'<text x="{x_ann}" y="{cy + 17}" font-size="12.5" fill="{ACC}" text-anchor="end">{dirlab}</text>')
# legend line
parts.append(f'<text x="{W/2}" y="{H - 12}" font-size="13" fill="currentColor" text-anchor="middle">'
             'amber tile = the kept place · orange tile = the deciding digit · green tile = the digit that stepped up</text>')
parts.append('</svg>')
out["l1q1"] = {
    "caption": "The three-way ladder for 6,749, tile by tile. Row 1: nearest ten — deciding digit 9 (orange) forces the kept tens 4 up to 5, ones zeroed: 6,750 (up by 1). Row 2: nearest hundred — deciding digit 4 is below 5, so the kept 7 stands and the tail zeros: 6,700 (down 49). Row 3: nearest thousand — deciding digit 7 steps the 6 up: 7,000 (up 251). One glance at one orange tile settles each row.",
    "svg": "\n  ".join(parts),
}

# ---------------------------------------------------------------- S2: L2Q1
# Bus capacity bracket: 55*23=1265 (short 28) vs 55*24=1320 (spare 27),
# against the requirement line 1,293. Scale zoomed 1200..1400.
W, H = 760, 246
AX0, AX1 = 130, 690           # axis pixel span
V0, V1 = 1200, 1400           # value span (zoomed, noted on the figure)
def xs(v): return AX0 + (AX1 - AX0) * (v - V0) / (V1 - V0)
x1265, x1293, x1320 = xs(1265), xs(1293), xs(1320)
row1, row2 = 78, 148          # bar center y
BH = 34
p = [f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" role="img" '
     'aria-label="Bus capacity bracket at zoomed scale: 23 buses seat 1,265 students, 28 short of the 1,293 required; '
     '24 buses seat 1,320, with 27 seats to spare. The first whole number of buses that clears the requirement line is 24.">',
     f'<line x1="{AX0}" y1="204" x2="{AX1}" y2="204" stroke="currentColor" stroke-width="2"/>']
for v, lab in ((1200, "1,200"), (1300, "1,300"), (1400, "1,400")):
    p.append(f'<line x1="{xs(v)}" y1="198" x2="{xs(v)}" y2="210" stroke="currentColor" stroke-width="2"/>')
    p.append(f'<text x="{xs(v)}" y="228" font-size="13" fill="currentColor" text-anchor="middle">{lab}</text>')
# requirement line
p.append(f'<line x1="{x1293}" y1="34" x2="{x1293}" y2="204" stroke="{GRD}" stroke-width="2.4" stroke-dasharray="6 4"/>')
p.append(f'<text x="{x1293 + 10:.1f}" y="44" font-size="14" font-weight="700" fill="{GRD}">the requirement: 1,293 students</text>')
# row 1: 23 buses
p.append(f'<rect x="{AX0}" y="{row1 - BH/2}" width="{x1265 - AX0:.1f}" height="{BH}" rx="7" fill="{FILL_AMB}" stroke="{AMB}" stroke-width="1.8"/>')
p.append(f'<text x="{AX0 + 10}" y="{row1 + 5}" font-size="14" font-weight="700" fill="currentColor">23 buses seat 1,265</text>')
p.append(f'<line x1="{x1265:.1f}" y1="{row1 - 24}" x2="{x1265:.1f}" y2="{row1 + 24}" stroke="{RED}" stroke-width="2"/>')
p.append(f'<path d="M{x1265:.1f},{row1 - 30} L{x1265:.1f},{row1 - 40} L{x1293:.1f},{row1 - 40} L{x1293:.1f},{row1 - 30}" fill="none" stroke="{RED}" stroke-width="1.8"/>')
p.append(f'<text x="{AX0}" y="{row1 - 46}" font-size="13.5" font-weight="700" fill="{RED}">short 28 — a failure</text>')
# row 2: 24 buses
p.append(f'<rect x="{AX0}" y="{row2 - BH/2}" width="{x1320 - AX0:.1f}" height="{BH}" rx="7" fill="#dcfce7" stroke="{GRN}" stroke-width="1.8"/>')
p.append(f'<text x="{AX0 + 10}" y="{row2 + 5}" font-size="14" font-weight="700" fill="currentColor">24 buses seat 1,320</text>')
p.append(f'<path d="M{x1293:.1f},{row2 - 30} L{x1293:.1f},{row2 - 40} L{x1320:.1f},{row2 - 40} L{x1320:.1f},{row2 - 30}" fill="none" stroke="{GRN}" stroke-width="1.8"/>')
p.append(f'<text x="{(x1293 + x1320)/2:.1f}" y="{row2 - 46}" font-size="13.5" font-weight="700" fill="{GRD}" text-anchor="middle">spare 27 — everyone seated</text>')
# axis note
p.append(f'<text x="{W/2}" y="{H - 6}" font-size="12.5" fill="currentColor" text-anchor="middle">scale zoomed to 1,200–1,400 so the 28-student shortfall stays visible; the bracket bars start at the 1,200 gridline</text>')
p.append('</svg>')
out["l2q1"] = {
    "caption": "The capacity bracket, drawn on a zoomed axis (1,200–1,400). The dashed green line is the requirement, 1,293 students. Twenty-three buses (bar 1) stop at 1,265 — the red bracket marks the 28-student shortfall, an unacceptable failure. Twenty-four buses (bar 2) clear the line to 1,320 with 27 seats spare. The first bar that reaches the dashed line is the answer: 24.",
    "svg": "\n  ".join(p),
}

# ---------------------------------------------------------------- S3: L4Q2
# Wallet ladder: exact 2,012 / nearest-grain estimate 2,040 / safe ceiling 2,100.
W, H = 760, 256
AX0, AX1, V0, V1 = 236, 700, 2000, 2150
def xs3(v): return AX0 + (AX1 - AX0) * (v - V0) / (V1 - V0)
xex, xes, xce = xs3(2012), xs3(2040), xs3(2100)
rows3 = [
    ("exact total",              2012, xex, FILL_AMB, AMB, "the bill, to the rupee"),
    ("nearest-grain estimate",   2040, xes, FILL_ORG, ACC, "clears this bill by 28 — luck of the digits"),
    ("round-everything-up",      2100, xce, "#dcfce7", GRN, "clears it by 88 — guaranteed safe"),
]
p = [f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" role="img" '
     'aria-label="Wallet ladder on a zoomed axis: the exact bill is 2,012; the nearest-grain estimate 2,040 clears it by 28 only by luck; '
     'rounding every price up gives 2,100, which is guaranteed safe by 88.">',
     f'<line x1="{xex:.1f}" y1="30" x2="{xex:.1f}" y2="206" stroke="{GRD}" stroke-width="2.2" stroke-dasharray="6 4"/>',
     f'<text x="{xex:.1f}" y="22" font-size="13.5" font-weight="700" fill="{GRD}" text-anchor="middle">the bill: ₹2,012</text>']
for i, (label, val, xend, fill, stroke, note) in enumerate(rows3):
    cy = 62 + i * 48
    BH = 30
    p.append(f'<text x="204" y="{cy - 2}" font-size="14" fill="currentColor" text-anchor="end">{label}</text>')
    p.append(f'<text x="204" y="{cy + 15}" font-size="13" fill="currentColor" text-anchor="end" font-weight="700">{val:,}</text>')
    p.append(f'<rect x="{AX0}" y="{cy - BH/2}" width="{xend - AX0:.1f}" height="{BH}" rx="7" fill="{fill}" stroke="{stroke}" stroke-width="1.8"/>')
    p.append(f'<line x1="{xend:.1f}" y1="{cy - BH/2 - 5}" x2="{xend:.1f}" y2="{cy + BH/2 + 5}" stroke="{stroke}" stroke-width="2"/>')
    p.append(f'<text x="{xend + 10:.1f}" y="{cy + 5}" font-size="13" font-weight="700" fill="currentColor">{note}</text>')
p.append(f'<text x="{W/2}" y="{H - 8}" font-size="12.5" fill="currentColor" text-anchor="middle">scale zoomed to 2,000–2,150; bars start at the 2,000 gridline — direction of the error, not its size, is what "wallet-safe" means</text>')
p.append('</svg>')
out["l4q2"] = {
    "caption": "The wallet ladder for the ₹249 + ₹375 + ₹89 + ₹1,299 bill, on a zoomed axis. The dashed green line is the exact total, 2,012. The nearest-grain estimate (2,040) happens to clear this particular bill by 28 — but only by luck of the digits, because estimates straddle the truth. Rounding every price up gives 2,100, which clears it by 88 no matter what the digits do: that is the guaranteed-safe figure.",
    "svg": "\n  ".join(p),
}

# ---------------------------------------------------------------- S4: L5Q1
# Four midpoint strips 150/250/350/450 each rounding up +50; sums 1,200 -> 1,400.
W, H = 760, 330
LX0, LX1 = 170, 560          # strip line pixel span (100 units per strip)
def x4(v0, v): return LX0 + (LX1 - LX0) * (v - v0) / 100
ties = [(100, 150), (200, 250), (300, 350), (400, 450)]
p = [f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" role="img" '
     'aria-label="Four midpoint numbers 150, 250, 350 and 450, each sitting exactly on the midpoint of its hundred and rounding up by 50 to 200, 300, 400 and 500; '
     'the exact sum 1,200 becomes 1,400 — an error of exactly 200, the guaranteed bound attained.">',
     '<defs><marker id="bd-arrow" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">'
     f'<path d="M0,0 L7,3.5 L0,7 Z" fill="{ACC}"/></marker></defs>']
for i, (lo, mid) in enumerate(ties):
    cy = 44 + i * 54
    xm = x4(lo, mid)
    p.append(f'<line x1="{LX0}" y1="{cy}" x2="{LX1}" y2="{cy}" stroke="currentColor" stroke-width="2"/>')
    p.append(f'<line x1="{LX0}" y1="{cy-7}" x2="{LX0}" y2="{cy+7}" stroke="currentColor" stroke-width="2.4"/>')
    p.append(f'<line x1="{LX1}" y1="{cy-7}" x2="{LX1}" y2="{cy+7}" stroke="currentColor" stroke-width="2.4"/>')
    p.append(f'<text x="{LX0 - 10}" y="{cy + 5}" font-size="13.5" fill="currentColor" text-anchor="end">{lo}</text>')
    p.append(f'<text x="{LX1 + 10}" y="{cy + 5}" font-size="13.5" fill="currentColor">{lo + 100}</text>')
    p.append(f'<circle cx="{xm:.0f}" cy="{cy}" r="5.5" fill="{AMB}" stroke="{AMB}" stroke-width="2"/>')
    p.append(f'<text x="{xm:.0f}" y="{cy - 12}" font-size="13.5" font-weight="700" fill="currentColor" text-anchor="middle">{mid}</text>')
    p.append(f'<line x1="{xm + 8:.0f}" y1="{cy + 14}" x2="{LX1 - 4}" y2="{cy + 14}" stroke="{ACC}" stroke-width="2" marker-end="url(#bd-arrow)"/>')
    p.append(f'<text x="{(xm + LX1)/2:.0f}" y="{cy + 32}" font-size="12.5" font-weight="700" fill="{ACC}" text-anchor="middle">+50</text>')
# sums panel
sy = 44 + 4 * 54 - 6        # 254
p.append(f'<rect x="170" y="{sy}" width="490" height="40" rx="8" fill="{FILL_AMB}" stroke="{AMB}" stroke-width="1.8"/>')
p.append(f'<text x="415" y="{sy + 25}" font-size="14.5" font-weight="700" fill="currentColor" text-anchor="middle">150+250+350+450 = 1,200 &nbsp;→&nbsp; 200+300+400+500 = 1,400</text>')
p.append(f'<text x="415" y="{sy + 62}" font-size="14" font-weight="700" fill="{GRD}" text-anchor="middle">error = 1,400 − 1,200 = 200 — the bound 4 × 50, attained exactly</text>')
p.append('</svg>')
out["l5q1"] = {
    "caption": "The worst case, lived out strip by strip. Each of 150, 250, 350 and 450 sits exactly on its midpoint (amber dot) and the ties-round-up convention sends each up by the full 50 (orange arrow): 200, 300, 400, 500. Summing, the true total 1,200 becomes 1,400 — an error of exactly 200, the guaranteed ceiling 4 × 50 reached precisely. No four hundred-rounded numbers can mislead you by more.",
    "svg": "\n  ".join(p),
}

# ---------------------------------------------------------------- S5: L6Q1
# Half-even cancellation: 15->20(+5) 25->20(-5) 35->40(+5) 45->40(-5).
W, H = 760, 330
LX0, LX1 = 170, 560
def x5(lo, v): return LX0 + (LX1 - LX0) * (v - lo) / 10   # each strip spans one ten (10 units)
ties6 = [
    (10, 15, 20, 20, +5),   # lo, tie, hi, chosen, error  (chosen 20 even -> right)
    (20, 25, 30, 20, -5),   # chosen 20 even -> left
    (30, 35, 40, 40, +5),
    (40, 45, 50, 40, -5),
]
p = [f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" role="img" '
     'aria-label="Round-half-to-even on the four midpoint ties: 15 goes right to 20 (error +5), 25 goes left to 20 (error -5), '
     '35 goes right to 40 (error +5), 45 goes left to 40 (error -5); the errors cancel in pairs and sum to zero.">',
     '<defs><marker id="he-arrow" markerWidth="9" markerHeight="7" refX="7" refY="3.5" orient="auto">'
     f'<path d="M0,0 L7,3.5 L0,7 Z" fill="{TEA}"/></marker></defs>']
for i, (lo, mid, hi, chosen, err) in enumerate(ties6):
    cy = 44 + i * 54
    xt = x5(lo, mid); xl = x5(lo, lo); xh = x5(lo, hi); xc = x5(lo, chosen)
    p.append(f'<line x1="{LX0}" y1="{cy}" x2="{LX1}" y2="{cy}" stroke="currentColor" stroke-width="2"/>')
    for xx, strong in ((xl, False), (xh, False)):
        p.append(f'<line x1="{xx:.0f}" y1="{cy-7}" x2="{xx:.0f}" y2="{cy+7}" stroke="currentColor" stroke-width="1.6" opacity="0.55"/>')
    # the tie
    p.append(f'<circle cx="{xt:.0f}" cy="{cy}" r="5.5" fill="{FILL_ORG}" stroke="{ACC}" stroke-width="2"/>')
    p.append(f'<text x="{xt:.0f}" y="{cy - 12}" font-size="13.5" font-weight="700" fill="currentColor" text-anchor="middle">{mid}</text>')
    # chosen tick emphasized + arrow toward it
    p.append(f'<line x1="{xc:.0f}" y1="{cy-9}" x2="{xc:.0f}" y2="{cy+9}" stroke="{TEA}" stroke-width="3"/>')
    if err > 0:
        p.append(f'<line x1="{xt + 8:.0f}" y1="{cy + 14}" x2="{xc - 4:.0f}" y2="{cy + 14}" stroke="{TEA}" stroke-width="2" marker-end="url(#he-arrow)"/>')
    else:
        p.append(f'<line x1="{xt - 8:.0f}" y1="{cy + 14}" x2="{xc + 4:.0f}" y2="{cy + 14}" stroke="{TEA}" stroke-width="2" marker-end="url(#he-arrow)"/>')
    sign = f'+{err}' if err > 0 else f'{err}'
    p.append(f'<text x="{(xt + xc)/2:.0f}" y="{cy + 32}" font-size="12.5" font-weight="700" fill="{TEA}" text-anchor="middle">{sign}</text>')
    # endpoint labels
    p.append(f'<text x="{LX0 - 10}" y="{cy + 5}" font-size="13.5" fill="currentColor" text-anchor="end">{lo}</text>')
    p.append(f'<text x="{LX1 + 10}" y="{cy + 5}" font-size="13.5" fill="currentColor">{hi}</text>')
sy = 44 + 4 * 54 - 6
p.append(f'<rect x="170" y="{sy}" width="490" height="40" rx="8" fill="#ccfbf1" stroke="{TEA}" stroke-width="1.8"/>')
p.append(f'<text x="415" y="{sy + 25}" font-size="14.5" font-weight="700" fill="currentColor" text-anchor="middle">+5 &nbsp;− 5 &nbsp;+5 &nbsp;− 5 &nbsp;=&nbsp; 0 — the midpoint drift cancels in pairs</text>')
p.append(f'<text x="415" y="{sy + 62}" font-size="13.5" fill="currentColor" text-anchor="middle">teal tick = the even neighbour the tie goes to · compare the school rule, where all four errors are +5</text>')
p.append('</svg>')
out["l6q1"] = {
    "caption": "Round-half-to-even, tie by tie. The amber dots are the midpoints 15, 25, 35, 45; the teal tick marks the even neighbour each tie must go to. So 15 and 35 step right (+5, +5) while 25 and 45 step left (−5, −5) — the errors cancel in pairs and sum to 0, where the school rule's four ties would all add +5. That cancellation is why IEEE 754 arithmetic can round billions of times without drifting upward.",
    "svg": "\n  ".join(p),
}

# geometry sanity checks (protocol: recompute, never eyeball)
assert all(out[k]["svg"].startswith("<svg") for k in out)
assert 'blue' not in str(out) and '#3b82f6' not in str(out) and 'indigo' not in str(out)
for k, v in out.items():
    assert "aria-label" in v["svg"], k
    assert "^" not in v["svg"], k
print("S1 kept/deciding tiles per row:", [(r[1], r[2]) for r in rows])
print("S2 x(1265)=%.1f x(1293)=%.1f x(1320)=%.1f gaps: %.1f / %.1f px" % (x1265, x1293, x1320, x1293-x1265, x1320-x1293))
print("S3 x(2012)=%.1f x(2040)=%.1f x(2100)=%.1f" % (xex, xes, xce))
print("S4 strip mid x:", [x4(lo, mid) for lo, mid in ties])
print("S5 tie/lo/hi/chosen x:", [(round(x5(t[0], t[1])), round(x5(t[0], t[0])), round(x5(t[0], t[2])), round(x5(t[0], t[3]))) for t in ties6])
with open("/tmp/fig/fm13-solution-figures.json", "w") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("WROTE /tmp/fig/fm13-solution-figures.json with", list(out))
