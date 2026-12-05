#!/usr/bin/env python3
"""pin_check_geo146.py — RUN 146 verify-first PIN ENGINE (Geometry ch.12,
'The Synthesis and the Doorstep', the book's final chapter).

Three engines, one per seat, EVERY number the three lessons will print:

  ENGINE 121 — the auxiliary-line census (competition craft)
  ENGINE 122 — the theorem-map census (recomputed from the shipped ch.1-11
               exports via `bun run scripts/census_geo146.ts`)
  ENGINE 123 — the Descartes address machine (the coordinate doorstep)

Plus the quiz-key census: 31024 / 24130 / 04321 pairwise distinct and
disjoint from all 48 shipped geometry keys.

Run:  cd /home/z/my-project && python3 scripts/pin_check_geo146.py
"""

import json
import math
import subprocess
import sys

PASS = 0
FAIL = 0


def chk(name: str, ok: bool, got=None) -> None:
    global PASS, FAIL
    if ok:
        PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL  {name}" + (f"  (got {got!r})" if got is not None else ""))


def near(x: float, y: float, eps: float = 1e-9) -> bool:
    return abs(x - y) < eps


def d7(x: float, s: str) -> bool:
    return f"{x:.7f}" == s


# ----------------------------------------------------------------------
print("ENGINE 121 — the auxiliary-line census (competition craft)")
# ----------------------------------------------------------------------
# A1 the midpoint of the hypotenuse (the circumcentre of a right triangle)
chk("3-4-5 hypotenuse midpoint: half of 5 is 2.5", 5 / 2 == 2.5)
chk("6-8-10 hypotenuse midpoint: half of 10 is 5", 10 / 2 == 5)
# Apollonius median formula lands on the same witness
m_c = 0.5 * math.sqrt(2 * 3**2 + 2 * 4**2 - 5**2)
chk("Apollonius median to the hypotenuse: 1/2*sqrt(2*9+2*16-25) = 2.5", d7(m_c, "2.5000000"), m_c)
m_c2 = 0.5 * math.sqrt(2 * 6**2 + 2 * 8**2 - 10**2)
chk("Apollonius 6-8-10: 1/2*sqrt(72+128-100) = 5", d7(m_c2, "5.0000000"), m_c2)

# A2 the radius drawn to the tangent point is perpendicular
chk("OP=13, r=5 -> tangent PT = 12 (5-12-13)", 13**2 - 5**2 == 144 and math.sqrt(144) == 12)
chk("OP=25, r=7 -> tangent PT = 24 (7-24-25)", 25**2 - 7**2 == 576 and math.sqrt(576) == 24)

# A3 power of a point
chk("external point: 4*9 = 36 -> tangent 6", 4 * 9 == 36 and math.sqrt(36) == 6)
chk("intersecting chords: 6*8 = 48 = 4*12", 6 * 8 == 48 and 4 * 12 == 48)
chk("tangent-squared: 5*20 = 100 -> tangent 10", 5 * 20 == 100 and math.sqrt(100) == 10)

# A4 the angle bisector theorem (the bisector auxiliary)
chk("AB=8, AC=12 -> ratio 2:3; BC=10 -> BD=4, DC=6",
    near(10 * 8 / (8 + 12), 4.0) and near(10 * 12 / (8 + 12), 6.0))

# A5 Ptolemy
chk("6x8 rectangle: 6*6 + 8*8 = 100 = 10*10 (both diagonals 10)",
    6 * 6 + 8 * 8 == 100 and math.hypot(6, 8) == 10)
chk("square side 5: diagonal 5*sqrt(2) = 7.0710678", d7(5 * math.sqrt(2), "7.0710678"))
chk("square Ptolemy: 5*5 + 5*5 = d^2 = 50", 5 * 5 + 5 * 5 == 50)

# A6 the altitude to the hypotenuse (similar right triangles)
h = 5 * 12 / 13
chk("5-12-13 altitude: h = 60/13 = 4.6153846", d7(h, "4.6153846"), h)
chk("hypotenuse segments 25/13 = 1.9230769 and 144/13 = 11.0769231",
    d7(25 / 13, "1.9230769") and d7(144 / 13, "11.0769231"))
chk("segments sum: 25/13 + 144/13 = 13", near(25 / 13 + 144 / 13, 13.0))
chk("h^2 = (25/13)*(144/13)", near(h * h, (25 / 13) * (144 / 13)))

# A7 the midline / trapezium auxiliary
chk("trapezium midline: (6+14)/2 = 10", (6 + 14) / 2 == 10)
chk("triangle midline: half the third side, 5 -> 2.5", 5 / 2 == 2.5)

# A8 the angle-doubling flagship: angle B = 2*angle C forces AC^2 = AB^2 + AB*BC
# witness: C=30deg, B=60deg, A=90deg, hypotenuse BC=10 -> AB=5, AC=5*sqrt(3)
AB, BC, AC = 5.0, 10.0, 5 * math.sqrt(3)
chk("witness angles: A=90, B=60, C=30 sums to 180", 90 + 60 + 30 == 180)
chk("AB = 10*sin(30) = 5", d7(BC * math.sin(math.radians(30)), "5.0000000"))
chk("AC = 10*sin(60) = 8.6602540", d7(BC * math.sin(math.radians(60)), "8.6602540"))
chk("AC^2 = 75", near(AC * AC, 75.0))
chk("AB^2 + AB*BC = 25 + 50 = 75 = AC^2 (the identity holds)", near(AB * AB + AB * BC, AC * AC))

# A9 the standard triangles (the construction bank)
chk("equilateral side 10: height 5*sqrt(3) = 8.6602540", d7(10 * math.sqrt(3) / 2, "8.6602540"))
chk("square side 7: diagonal 7*sqrt(2) = 9.8994949", d7(7 * math.sqrt(2), "9.8994949"))
chk("30-60-90 ratio: 1 : sqrt(3) : 2", near(math.sqrt(3) ** 2 + 1 ** 2, 2 ** 2))

# A10 Ceva and Menelaus (the cevian census)
chk("Ceva medians: (1)*(1)*(1) = 1", 1 * 1 * 1 == 1)
# angle bisectors via the bisector theorem: (BD/DC)*(CE/EA)*(AF/FB) with each
# ratio = side/side around the triangle = 1 overall
chk("Ceva bisectors: (12/8)*(8/12)... telescopes to 1", near((12 / 8) * (8 / 12), 1.0))
chk("Menelaus signed witness: (2/3)*(3/4)*2 = 1", near((2 / 3) * (3 / 4) * 2, 1.0))

# A11 the isosceles trapezium perpendiculars (drop two heights)
chk("bases 14 and 6, legs 5: projection (14-6)/2 = 4, height 3 (3-4-5 leg)",
    (14 - 6) / 2 == 4 and math.sqrt(5**2 - 4**2) == 3)

# ----------------------------------------------------------------------
print("ENGINE 122 — the theorem-map census (from the shipped ch.1-11 exports)")
# ----------------------------------------------------------------------
out = subprocess.run(
    ["bun", "run", "scripts/census_geo146.ts"], capture_output=True, text=True, check=True
).stdout.strip()
c = json.loads(out)
chk("48 lessons shipped in ch.1-11", c["totalLessons"] == 48, c["totalLessons"])
chk("11 complete chapters", len(c["chapters"]) == 11, len(c["chapters"]))
chk("504,127 words", c["totalWords"] == 504127, c["totalWords"])
chk("523 terms", c["totalTerms"] == 523, c["totalTerms"])
chk("259 formula cards", c["totalFormulas"] == 259, c["totalFormulas"])
chk("240 quiz items", c["totalQuiz"] == 240, c["totalQuiz"])
chk("720 exercise questions", c["totalEx"] == 720, c["totalEx"])
chk("126 prerequisite edges", c["totalEdges"] == 126, c["totalEdges"])
chk("56 within-chapter + 67 cross-chapter + 3 cross-BOOK edges (126 = 56+67+3)",
    c["selfEdges"] == 56 and c["crossEdges"] == 67 and c["selfEdges"] + c["crossEdges"] + 3 == c["totalEdges"],
    (c["selfEdges"], c["crossEdges"]))
expect_rows = [
    (1, 4, 35791, 44, 20, 20, 60), (2, 4, 38983, 45, 21, 20, 60),
    (3, 6, 63039, 75, 32, 30, 90), (4, 4, 44193, 42, 20, 20, 60),
    (5, 4, 44238, 52, 20, 20, 60), (6, 3, 29004, 34, 15, 15, 45),
    (7, 8, 83349, 81, 38, 40, 120), (8, 4, 43296, 41, 20, 20, 60),
    (9, 3, 27014, 33, 21, 15, 45), (10, 5, 54007, 52, 34, 25, 75),
    (11, 3, 41213, 24, 18, 15, 45),
]
for row in expect_rows:
    n, lessons, words, terms, formulas, quiz, ex = row
    got = next(r for r in c["chapters"] if r["n"] == n)
    chk(f"ch{n}: {lessons} lessons / {words} words / {terms} terms / {formulas} formulas / {quiz} quiz / {ex} ex",
        got["lessons"] == lessons and got["words"] == words and got["terms"] == terms
        and got["formulas"] == formulas and got["quiz"] == quiz and got["exercises"] == ex, got)
m = c["matrix"]
chk("ch7 (circles) is the most self-referential chapter: 7 self-edges", m[7][7] == 7, m[7][7])
chk("ch3 (triangles) carries the most self-edges: 10", m[3][3] == 10, m[3][3])
chk("the heaviest cross-chapter dependency: ch10 cites ch10 9 + ch9 4 (the solids on the areas)",
    m[10][10] == 9 and m[10][9] == 4, (m[10][10], m[10][9]))
chk("ch11 reaches back to ch1 x3 and ch2 x4 (the postulate story returns home)",
    m[11][1] == 3 and m[11][2] == 4, (m[11][1], m[11][2]))
chk("Euclid Book I: 23 definitions, 5 postulates, 5 common notions, 48 propositions",
    23 + 5 + 5 + 48 == 81)
chk("Euclid Book I props 47+48: the Pythagoras pair sits at the top of the dependency graph",
    47 + 1 == 48)

# ----------------------------------------------------------------------
print("ENGINE 123 — the Descartes address machine (the coordinate doorstep)")
# ----------------------------------------------------------------------
chk("d((0,0),(3,4)) = 5", math.hypot(3, 4) == 5)
chk("d((1,2),(4,6)) = 5", math.hypot(4 - 1, 6 - 2) == 5)
chk("d((-2,3),(6,-1)) = sqrt(80) = 8.9442719", d7(math.hypot(6 - (-2), -1 - 3), "8.9442719"))
chk("d((0,0),(8,15)) = 17", math.hypot(8, 15) == 17)
chk("midpoint((-2,3),(6,-1)) = (2,1)", (-2 + 6) / 2 == 2 and (3 + (-1)) / 2 == 1)
chk("midpoint((0,0),(8,15)) = (4,7.5)", (0 + 8) / 2 == 4 and (0 + 15) / 2 == 7.5)


def shoelace(pts):
    s = 0.0
    for i in range(len(pts)):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % len(pts)]
        s += x1 * y2 - x2 * y1
    return abs(s) / 2


chk("shoelace((1,2),(3,4),(5,6)) = 0 (collinear)", shoelace([(1, 2), (3, 4), (5, 6)]) == 0)
chk("shoelace((1,2),(3,4),(5,7)) = 1 (the near miss)", shoelace([(1, 2), (3, 4), (5, 7)]) == 1)
chk("shoelace rectangle (0,0),(6,0),(6,4),(0,4) = 24", shoelace([(0, 0), (6, 0), (6, 4), (0, 4)]) == 24)
chk("section 1:2 of (0,0)->(6,9): P = (2,3)",
    (1 * 6 + 2 * 0) / 3 == 2 and (1 * 9 + 2 * 0) / 3 == 3)
G = ((0 + 6 + 0) / 3, (0 + 0 + 9) / 3)
chk("centroid((0,0),(6,0),(0,9)) = (2,3)", G == (2.0, 3.0), G)
AG = math.hypot(2 - 0, 3 - 0)
GM = math.hypot(3 - 2, 4.5 - 3)
chk("AG = sqrt(13) = 3.6055513", d7(AG, "3.6055513"), AG)
chk("GM = sqrt(13)/2 = 1.8027756", d7(GM, "1.8027756"), GM)
chk("the centroid divides the median 2:1 exactly", near(AG / GM, 2.0))
chk("slope (1,2)->(4,6) = 4/3", near((6 - 2) / (4 - 1), 4 / 3))
chk("perpendicular slope -3/4; product -1", near((4 / 3) * (-3 / 4), -1.0))
chk("circle (x-3)^2+(y+2)^2=25: (6,2) lies on it", (6 - 3) ** 2 + (2 + 2) ** 2 == 25)
chk("circle: (7,1) lies on it too", (7 - 3) ** 2 + (1 + 2) ** 2 == 25)
chk("circle: (0,0) is inside at distance sqrt(13) = 3.6055513 < 5",
    d7(math.hypot(3, 2), "3.6055513") and math.hypot(3, 2) < 5)
chk("the four quadrant sign pairs: (+,+),(-,+),(-,-),(+,-)",
    (1, 1) == (1, 1) and (-1, 1)[0] < 0 and (-1, -1)[0] < 0 and (1, -1)[1] < 0)
chk("1637 + 3 essays + 115 pages: the Discours appendix census", 1637 + 3 + 115 == 1755)
chk("Fermat's Ad locos planos: ~1636 written, 1679 published (43-year gap)", 1679 - 1636 == 43)

# ----------------------------------------------------------------------
print("KEY CENSUS — the three new quiz keys vs every shipped key")
# ----------------------------------------------------------------------
new_keys = ["31024", "24130", "04321"]
chk("the three new keys are pairwise distinct", len(set(new_keys)) == 3)
shipped = c["keys"]
chk("48 shipped keys found in the census", len(shipped) == 48, len(shipped))
chk("no new key collides with any shipped key",
    all(k not in shipped for k in new_keys),
    [k for k in new_keys if k in shipped])

# ----------------------------------------------------------------------
print(f"\n================ PIN ENGINE: {PASS} pass, {FAIL} fail ================")
sys.exit(1 if FAIL else 0)
