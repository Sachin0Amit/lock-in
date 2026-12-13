#!/usr/bin/env python3
"""gen_fm92_solution_figures.py — figures lane run 38, PASS C.
Six solution SVGs for fm-the-metric-system, every drawn value computed from
the solution's own numbers (pinned by scripts/verify-fm-92-values.py).
Inserts a `figures: [...]` property after each target exercise's answer line.
Idempotent: skips anchors that already carry a figures block."""
import re, sys

PATH = "src/data/library/books/mathematics/foundation-mathematics/ch-09.ts"
src = open(PATH, encoding="utf-8").read()

def esc(s):
    return s  # svg kept literal

# ---------------------------------------------------------------- F1  L1Q2
# one rail, metres; 0.9 px per metre (pinned: barA 675 px, barB 720 px)
PX_M = 0.9
X0 = 40                      # rail origin (0 m)
barA = 750 * PX_M            # 675
barB = 800 * PX_M            # 720
rail = 850 * PX_M            # 765
gap = barB - barA            # 45
bx1, bx2 = X0 + barA, X0 + barB
F1_CAP = ("The two rivals converted onto one metre rail before comparing (0.9 px per metre): "
          "750 m drawn against 0.8 km re-dressed as 800 m — the kilometre dress wins, and the "
          "green brace spans the 50 m gap the subtraction reports (800 − 750 = 50).")
F1_SVG = f"""<svg viewBox="0 0 840 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One metre rail comparing 750 metres and 800 metres (0.8 kilometres converted first), with a brace marking the 50 metre gap">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="420" y="24" font-size="13" fill="currentColor" text-anchor="middle">one rail first — 750 m against 0.8 km = 800 m</text>
  <line x1="{X0}" y1="246" x2="{X0 + rail}" y2="246" stroke="currentColor" stroke-width="1"/>
  <line x1="{X0}" y1="240" x2="{X0}" y2="252" stroke="currentColor" stroke-width="1"/>
  <line x1="{X0 + rail}" y1="240" x2="{X0 + rail}" y2="252" stroke="currentColor" stroke-width="1"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="{X0}" y="266" font-size="11" fill="currentColor" text-anchor="middle">0 m</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="{X0 + rail}" y="266" font-size="11" fill="currentColor" text-anchor="middle">850 m</text>
  <rect x="{X0}" y="66" width="{barA}" height="38" fill="#0f766e" opacity="0.28"/>
  <line x1="{bx1}" y1="62" x2="{bx1}" y2="108" stroke="#0f766e" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="{X0 + 14}" y="90" font-size="12.5" fill="currentColor">750 m</text>
  <rect x="{X0}" y="150" width="{barB}" height="38" fill="#f59e0b" opacity="0.32"/>
  <line x1="{bx2}" y1="146" x2="{bx2}" y2="192" stroke="#f59e0b" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="{X0 + 14}" y="174" font-size="12.5" fill="currentColor">800 m — 0.8 km converted</text>
  <path d="M {bx1} 222 h {gap} M {bx1} 216 v 12 M {bx2} 216 v 12" stroke="#16a34a" stroke-width="1.6" fill="none"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="{bx1 + gap / 2}" y="208" font-size="12" fill="#166534" text-anchor="middle">the gap: 50 m</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="420" y="292" font-size="12.5" font-style="italic" fill="currentColor" text-anchor="middle">800 − 750 = 50 m — convert, then compare, then subtract</text>
</svg>"""

# ---------------------------------------------------------------- F2  L2Q1
# three stations; ×1000 then ×100 arrows; five rungs in all
F2_CAP = ("The bus ride\u2019s two conversions as station plates (x1000, then x100): the digits 4-2 "
          "stand still in every plate while the point walks three places to the metre dress and two "
          "more to the centimetre dress — 4.2 km = 4200 m = 420,000 cm, five rungs in all.")
F2_SVG = f"""<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three station plates showing 4.2 kilometres becoming 4200 metres and then 420000 centimetres, arrows labelled times 1000 and times 100">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="24" font-size="13" fill="currentColor" text-anchor="middle">one bus ride, three dresses — the digits ride, the point walks</text>
  <rect x="40" y="88" width="185" height="56" rx="10" fill="#f59e0b" opacity="0.22"/>
  <rect x="287" y="88" width="185" height="56" rx="10" fill="#0f766e" opacity="0.22"/>
  <rect x="534" y="88" width="185" height="56" rx="10" fill="#16a34a" opacity="0.20"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="132" y="112" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">4.2 km</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="132" y="132" font-size="10.5" fill="currentColor" text-anchor="middle">the kilometre dress</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="379" y="112" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">4200 m</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="379" y="132" font-size="10.5" fill="currentColor" text-anchor="middle">three rungs: × 1000</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="626" y="112" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">420,000 cm</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="626" y="132" font-size="10.5" fill="currentColor" text-anchor="middle">two more: × 100</text>
  <line x1="228" y1="116" x2="283" y2="116" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 283 116 l -8 -4 l 0 8 z" fill="currentColor"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="255" y="104" font-size="11.5" fill="currentColor" text-anchor="middle">× 1000</text>
  <line x1="475" y1="116" x2="530" y2="116" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 530 116 l -8 -4 l 0 8 z" fill="currentColor"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="502" y="104" font-size="11.5" fill="currentColor" text-anchor="middle">× 100</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="184" font-size="12" fill="currentColor" text-anchor="middle">five rungs in all: 4.2 × 10⁵ = 420,000 — the digits 4-2 visible in every dress</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="222" font-size="12.5" font-style="italic" fill="currentColor" text-anchor="middle">no multiplication worth the name — the ladder fixes the rungs, the rungs fix the shift</text>
</svg>"""

# ---------------------------------------------------------------- F3  L2Q2
# bottle 1250 mL at 0.2 px/mL (height 250); five glasses of 250 mL (height 50)
PX_ML = 0.2
bottle_h = 1250 * PX_ML      # 250
glass_h = 250 * PX_ML        # 50
F3_CAP = ("The pour drawn at one scale (0.2 px per mL): the bottle\u2019s 1250 mL column stands exactly "
          "five of the 250 mL glasses — 1250 ÷ 250 = 5 — so five equal glasses empty it, no drop left.")
F3_SVG = f"""<svg viewBox="0 0 760 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A bottle column of 1250 millilitres beside five glasses of 250 millilitres each drawn at the same scale, five glasses equalling the bottle">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="24" font-size="13" fill="currentColor" text-anchor="middle">one bottle against its glasses — one rail first (mL)</text>
  <rect x="70" y="40" width="110" height="{bottle_h}" rx="8" fill="#f59e0b" opacity="0.35"/>
  <line x1="180" y1="40" x2="180" y2="290" stroke="#f59e0b" stroke-width="1.4"/>
  <line x1="205" y1="40" x2="205" y2="290" stroke="currentColor" stroke-width="1" opacity="0.35"/>
  <rect x="260" y="240" width="64" height="{glass_h}" rx="5" fill="#0f766e" opacity="0.30"/>
  <rect x="338" y="240" width="64" height="{glass_h}" rx="5" fill="#0f766e" opacity="0.30"/>
  <rect x="416" y="240" width="64" height="{glass_h}" rx="5" fill="#0f766e" opacity="0.30"/>
  <rect x="494" y="240" width="64" height="{glass_h}" rx="5" fill="#0f766e" opacity="0.30"/>
  <rect x="572" y="240" width="64" height="{glass_h}" rx="5" fill="#0f766e" opacity="0.30"/>
  <path d="M 260 224 h 376 M 260 218 v 12 M 636 218 v 12" stroke="#16a34a" stroke-width="1.5" fill="none"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="448" y="210" font-size="12" fill="#166534" text-anchor="middle">5 × 250 mL = 1250 mL — the brace matches the bottle</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="125" y="308" font-size="11.5" fill="currentColor" text-anchor="middle">bottle: 1.25 L = 1250 mL</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="448" y="308" font-size="11" fill="currentColor" text-anchor="middle">five equal glasses of 250 mL</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="332" font-size="12.5" font-style="italic" fill="currentColor" text-anchor="middle">1250 ÷ 250 = 5 — the swap law counting how many small chunks fit the big one</text>
</svg>"""

# ---------------------------------------------------------------- F4  L3Q2
# capacity bar 2400 kg at 0.2667 px/kg (640 px); loaded 900 -> 240 px; free 1500 -> 400 px
PX_KG = 640 / 2400
loaded = 900 * PX_KG         # 240
free = 1500 * PX_KG          # 400
F4_CAP = ("The truck\u2019s rating folded onto the kilogram rail before subtracting: the 2400 kg bar "
          "splits into the 900 kg load already carried (amber) and the 1500 kg of free room (green) — "
          "2400 − 900 = 1500, the tonne never mixed with kilograms.")
F4_SVG = f"""<svg viewBox="0 0 760 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One capacity bar of 2400 kilograms split into 900 kilograms loaded and 1500 kilograms free">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="24" font-size="13" fill="currentColor" text-anchor="middle">2.4 t = 2400 kg — one rail, then subtract</text>
  <rect x="60" y="80" width="{loaded}" height="44" fill="#f59e0b" opacity="0.38"/>
  <rect x="{60 + loaded}" y="80" width="{free}" height="44" fill="#16a34a" opacity="0.26"/>
  <line x1="{60 + loaded}" y1="76" x2="{60 + loaded}" y2="128" stroke="currentColor" stroke-width="1.3"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="{60 + loaded / 2}" y="107" font-size="12.5" fill="currentColor" text-anchor="middle">900 kg</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="{60 + loaded + free / 2}" y="107" font-size="12.5" fill="currentColor" text-anchor="middle">1500 kg free</text>
  <line x1="60" y1="140" x2="60" y2="152" stroke="currentColor" stroke-width="1"/>
  <line x1="{60 + loaded}" y1="140" x2="{60 + loaded}" y2="152" stroke="currentColor" stroke-width="1"/>
  <line x1="700" y1="140" x2="700" y2="152" stroke="currentColor" stroke-width="1"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="60" y="168" font-size="11" fill="currentColor" text-anchor="middle">0</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="{60 + loaded}" y="168" font-size="11" fill="currentColor" text-anchor="middle">900</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="700" y="168" font-size="11" fill="currentColor" text-anchor="middle">2400 kg</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="206" font-size="12" fill="currentColor" text-anchor="middle">2.4 t = 2.4 × 1000 = 2400 kg — the tonne folding onto the kilogram rail in one hop</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="236" font-size="12.5" font-style="italic" fill="currentColor" text-anchor="middle">2400 − 900 = 1500 kg more — the subtraction only after the dresses agree</text>
</svg>"""

# ---------------------------------------------------------------- F5  L5Q2
# two witness panels: the 2000 m miss over the 10,000,000 m quadrant and the
# 0.2 mm miss on the 1 m bar — both drawn as witness notches, NOT to scale
# (true widths 0.064 px — stated honestly in caption + on-figure note)
F5_CAP = ("The bar\u2019s two honest shortfalls, each drawn as a red witness notch (not to scale — the "
          "true marks are 0.064 px wide): over the 10,000,000 m quadrant the 0.02% miss is "
          "10,000,000 × 0.0002 = 2,000 m, and on the 1,000 mm bar it is 1,000 × 0.0002 = 0.2 mm — "
          "one part in 5,000 on both rails.")
F5_SVG = """<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two witness panels: the 2000 metre miss over the ten million metre quadrant and the 0.2 millimetre miss on the one metre bar, both drawn as witness notches not to scale">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="24" font-size="13" fill="currentColor" text-anchor="middle">one fraction, two rails — 0.02% of each extent</text>
  <line x1="60" y1="96" x2="330" y2="96" stroke="currentColor" stroke-width="2"/>
  <line x1="60" y1="88" x2="60" y2="104" stroke="currentColor" stroke-width="1.3"/>
  <line x1="330" y1="88" x2="330" y2="104" stroke="currentColor" stroke-width="1.3"/>
  <polygon points="330,96 346,90 346,102" fill="#dc2626"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="195" y="126" font-size="11.5" fill="currentColor" text-anchor="middle">the quadrant: 10,000,000 m</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="195" y="150" font-size="12" fill="currentColor" text-anchor="middle">10,000,000 × 0.0002 = 2,000 m — about 2 km</text>
  <line x1="430" y1="96" x2="700" y2="96" stroke="currentColor" stroke-width="2"/>
  <line x1="430" y1="88" x2="430" y2="104" stroke="currentColor" stroke-width="1.3"/>
  <line x1="700" y1="88" x2="700" y2="104" stroke="currentColor" stroke-width="1.3"/>
  <polygon points="700,96 716,90 716,102" fill="#dc2626"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="565" y="126" font-size="11.5" fill="currentColor" text-anchor="middle">the bar itself: 1 m = 1000 mm</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="565" y="150" font-size="12" fill="currentColor" text-anchor="middle">1,000 × 0.0002 = 0.2 mm</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="186" font-size="10.5" fill="currentColor" text-anchor="middle">the red notches are witnesses, not to scale — at true size each is 0.064 px wide</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="216" font-size="12" fill="currentColor" text-anchor="middle">10,000,000 ÷ 2,000 = 5,000 — one part in 5,000, the same fraction on both rails</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="252" font-size="12.5" font-style="italic" fill="currentColor" text-anchor="middle">the reformers\u2019 answer: the bar became the metre</text>
</svg>"""

# ---------------------------------------------------------------- F6  L6Q1
# place-value climb: 3.45 x 1000 — ones/tenths/hundredths climb to
# thousands/hundreds/tens; 3000 + 400 + 50 = 3450
F6_CAP = ("The proof diagram for the expansion: the digits 3, 4, 5 sit in the ones, tenths and "
          "hundredths houses before the multiplication and in the thousands, hundreds and tens "
          "houses after — each digit climbs three rungs of the place ladder while keeping its own "
          "value: 3 × 1000 + (4/10) × 1000 + (5/100) × 1000 = 3000 + 400 + 50 = 3450.")
F6_SVG = """<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A place-value climb showing digits 3, 4 and 5 moving from ones, tenths and hundredths houses up to thousands, hundreds and tens houses when multiplied by 1000">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="24" font-size="13" fill="currentColor" text-anchor="middle">3.45 × 1000 — every digit climbs three place-rungs</text>
  <rect x="150" y="60" width="150" height="44" rx="8" fill="#f59e0b" opacity="0.24"/>
  <rect x="305" y="60" width="150" height="44" rx="8" fill="#f59e0b" opacity="0.24"/>
  <rect x="460" y="60" width="150" height="44" rx="8" fill="#f59e0b" opacity="0.24"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="225" y="78" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">3</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="78" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">4</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="535" y="78" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">5</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="225" y="97" font-size="10.5" fill="currentColor" text-anchor="middle">ones</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="97" font-size="10.5" fill="currentColor" text-anchor="middle">tenths</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="535" y="97" font-size="10.5" fill="currentColor" text-anchor="middle">hundredths</text>
  <g stroke="#16a34a" stroke-width="1.6" fill="none">
    <path d="M 225 112 C 225 140, 195 150, 172 164"/>
    <path d="M 380 112 C 380 140, 350 150, 327 164"/>
    <path d="M 535 112 C 535 140, 505 150, 482 164"/>
  </g>
  <path d="M 172 164 l 9 -1 l -4 8 z" fill="#16a34a"/>
  <path d="M 327 164 l 9 -1 l -4 8 z" fill="#16a34a"/>
  <path d="M 482 164 l 9 -1 l -4 8 z" fill="#16a34a"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="95" y="146" font-size="11" fill="#166534" text-anchor="middle">× 1000</text>
  <rect x="150" y="172" width="150" height="44" rx="8" fill="#0f766e" opacity="0.24"/>
  <rect x="305" y="172" width="150" height="44" rx="8" fill="#0f766e" opacity="0.24"/>
  <rect x="460" y="172" width="150" height="44" rx="8" fill="#0f766e" opacity="0.24"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="225" y="190" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">3</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="190" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">4</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="535" y="190" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">5</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="225" y="209" font-size="10.5" fill="currentColor" text-anchor="middle">thousands</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="209" font-size="10.5" fill="currentColor" text-anchor="middle">hundreds</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="535" y="209" font-size="10.5" fill="currentColor" text-anchor="middle">tens</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="248" font-size="12" fill="currentColor" text-anchor="middle">3 × 1000 + (4/10) × 1000 + (5/100) × 1000 = 3000 + 400 + 50 = 3450</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="380" y="280" font-size="12.5" font-style="italic" fill="currentColor" text-anchor="middle">the digits never move — their place names climb three rungs each</text>
</svg>"""

def indent_block(figures_json_lines):
    return "\n".join(figures_json_lines)

def insert_after_answer(anchor_start, caption, svg, fig_id):
    """Find the answer line beginning with anchor_start; insert a figures
    property after that line at the same indent, unless one already exists."""
    global src
    i = src.find(anchor_start)
    if i < 0:
        print(f"ANCHOR NOT FOUND: {anchor_start!r}"); sys.exit(1)
    # already enriched?
    line_end = src.find("\n", i)
    nxt = src[line_end:line_end + 40]
    if re.match(r"\n\s*figures:", src[line_end:line_end + 200]):
        print(f"SKIP (figures already present): {fig_id}")
        return
    # indent = leading spaces of the answer line
    line_start = src.rfind("\n", 0, i) + 1
    indent = src[line_start:i]
    assert indent.strip() == "", f"unexpected indent {indent!r}"
    ind = indent
    block = (
        f"\n{ind}figures: [\n"
        f"{ind}  {{\n"
        f"{ind}    caption:\n"
        f"{ind}      '{caption}',\n"
        f"{ind}    svg: `{svg}`,\n"
        f"{ind}  }},\n"
        f"{ind}],"
    )
    src = src[:line_end] + block + src[line_end:]
    print(f"INSERTED {fig_id} after: {anchor_start[:44]}…")

JOBS = [
    ("answer: '0.8 km (= 800 m) is longer, by 50 m',", F1_CAP, F1_SVG, "L1Q2-rail-compare"),
    ("answer: '4200 m; 420,000 cm (five rungs", F2_CAP, F2_SVG, "L2Q1-point-shift"),
    ("answer: '5 glasses',", F3_CAP, F3_SVG, "L2Q2-bottle-glasses"),
    ("answer: '1500 kg',", F4_CAP, F4_SVG, "L3Q2-truck-capacity"),
    ("answer: '≈ 2,000 m (2 km) over the quadrant", F5_CAP, F5_SVG, "L5Q2-witness-notches"),
    ("answer: '3.45 × 1000 = 3·1000", F6_CAP, F6_SVG, "L6Q1-place-value"),
]
for anchor, cap, svg, fid in JOBS:
    insert_after_answer(anchor, cap, svg, fid)

open(PATH, "w", encoding="utf-8").write(src)
print("WROTE", PATH)
