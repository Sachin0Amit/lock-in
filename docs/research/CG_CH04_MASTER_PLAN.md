# COORDINATE GEOMETRY — CHAPTER 4 MASTER PLAN (RUN 157 staging, maths lane)

The Circle (slug `the-circle`), the FOURTH chapter of book 6 of the Mathematics
shelf. FIVE planned lessons (book.ts plannedLessons — the ch.1/ch.2/ch.3
precedent: NO separate unit-review seat; the last lesson carries the chapter
synthesis). Whole-chapter swarm at RUN 157, one authoring agent per lesson,
staged per the v9.1 law (helpers file first, body file second; write-early-often).

## Reference ground (reference-scan-first, v9.2 amendment 9 — TWO independent references, one a real book)

1. **Cengage M3 'Coordinate Geometry' :: 4. Circle (REAL BOOK)** — Drive id
   `1T3kPyP7pRDQGYnbBWMX8vUpZLPn8iL5B`, downloaded this run to
   `temporary-references/m3-04/m3-04.pdf` (64 MB scan); printed 4.N = PDF N+2
   (calibrated at four anchors). Method shapes extracted (Tesseract OCR of
   100-DPI renders — the subagent-vision fallback per the RUN 155 precedent):
   `docs/research/cg-ch04-wip/ref-m3-04.txt` (496 lines) + `REF_EXTRACT.md`.
   Covers everything through family-of-circles INCLUDING the orthogonal
   condition (printed 4.30); honest gap: coaxal systems NOT in the module.
2. **Internet ground for the coaxal half:** Wolfram MathWorld 'Coaxal Circles'
   (mathworld.wolfram.com/CoaxalCircles.html, fetched this run) — the canonical
   register: centers collinear + one shared radical line; the two zero-radius
   point circles are the LIMITING POINTS (real or imaginary); not every
   same-radical-line family is coaxal (lines of centers may differ); the two
   coaxal types can be combined orthogonally. Plus the JEE limiting-point
   register (Allen/sarthaks Q&A confirmations, search-snippet level).

STUDY-NEVER-REPRODUCE absolute: the module informed METHOD SHAPES and formula
registers only; every roster, witness, figure, Illustration and quiz item we
ship is OUR OWN arithmetic pinned by scripts/pin_check_cg4.py (170/170 GREEN).

## Lesson map (ids, numbers, titles, quiz keys — keys probed FREE vs the LIVE census)

| # | id | number | title | quiz key | tuple |
|---|----|--------|-------|----------|-------|
| 4.1 | cg-circle-equation-all-forms | 4.1 | The Equation of a Circle in All Its Forms | 42123 | [4,2,1,2,3] |
| 4.2 | cg-position-intersection-tangent-length | 4.2 | Position, Intersection and the Length of a Tangent | 41221 | [4,1,2,2,1] |
| 4.3 | cg-tangents-normals-chord-of-contact | 4.3 | Tangents, Normals, Chord of Contact | 40412 | [4,0,4,1,2] |
| 4.4 | cg-two-circles-radical-axis-contact | 4.4 | Two Circles: the Radical Axis and Contact Cases | 43310 | [4,3,3,1,0] |
| 4.5 | cg-orthogonal-coaxal-systems | 4.5 | Orthogonal and Coaxal Systems of Circles | 41433 | [4,1,4,3,3] |

Seats 1-3 take the last three FREE distinct-digit keys of the library census
(scripts/cg4_key_census.ts: only 42123/41221/40412 remained — the pool-exhaustion
precedent of RUN 155); seats 4-5 take the honest repeated-digit fallback class
(43310/41433), all probed FREE vs the whole shipped library this run.

## The workhorse circle C: x² + y² − 4x + 2y − 20 = 0 (centre (2,−1), r = 5)

Every seat leans on ONE shared workhorse circle so the chapter reads as one
argument; its census: centre (2,−1), r = 5, g = −2, f = 1, c = −20.
Partner circles: C2 (6,7) r=3 (disjoint), C3 (4,1) r=√5, C4 (10,−1) r=3
(external touch), C5 (6,−1) r=9 (internal touch), C6 (5,2) r=4 (intersecting),
C7 (3,1) r=1 (contained), unit-style circle x²+y²=25 and the canonical coaxal
families x²+y²+2λx+9=0 / x²+y²+2λx+16=0.

## PINS (scripts/pin_check_cg4.py — 170/170 ALL GREEN; every number below is engine-verified)

### 4.1 The Equation of a Circle in All Its Forms (seat cg401) — tags (4.1)-(4.10)
- W1 centre (3,−2) r=5: x²+y²−6x+4y−12=0; witness points (−1,1),(7,1),(3,3),(−2,−2) all on it.
- W2 both-axes touch, centre (4,4) r=4: x²+y²−8x−8y+16=0 (g²+f²−c=16); touches (0,4),(4,0).
- W3 x-axis touch only, centre (5,3) r=3: x²+y²−10x−6y+25=0 (r²=9); touch (5,0).
- W4 three-point circle (0,0),(4,0),(0,3): x²+y²−4x−3y=0 — centre (2,3/2), r=5/2, the right-angle-at-origin diameter read.
- W5 diameter endpoints (1,2),(5,6): x²+y²−6x−8y+17=0; centre (3,4), r²=8.
- W6 trichotomy: x²+y²−4x+6y+13=0 is the point circle (2,−3) (r²=0); x²+y²+2x−2y+8=0 imaginary (r²=−6).
- W7 parametric on the W1 circle: P(π/2)=(3,3); P(π)=(−2,−2); P(60°)=(11/2, −2+5√3/2) with 2.5²+(5√3/2)²=25.
- E1 through (1,0),(3,0),(2,1): x²+y²−4x−4y+3=0, centre (2,2), r²=5.
- E2 touching both axes AND through (2,1): a²−6a+5=0 → a=1 (r=1) or a=5 (r=5) — TWO circles.
- E3 x²+y²−4x+6y+k=0: real iff k<13; point circle at k=13.
- E4 centre (3,4) through origin: x²+y²−6x−8y=0; axis intercepts 6=2√(g²−c) and 8=2√(f²−c).
- E5 parametric 60° on x²+y²−6x−8y=0 (centre (3,4) r=5): (11/2, 4+5√3/2).
- E6 smallest circle through (2,3),(6,7): x²+y²−8x−10y+33=0; centre (4,5), r²=8, gap 4√2 = diameter.
- Quiz key [4,2,1,2,3].

### 4.2 Position, Intersection and the Length of a Tangent (seat cg402) — tags (4.11)-(4.20)
- W1 point (7,3) on C: S₁=16>0 outside; PC=√41≈6.4031; tangent length √S₁=4; power identity (PC−r)(PC+r)=41−25=16; max/min = √41±5 ≈ 11.4031 / 1.4031.
- W2 point (3,−1) inside: S₁=−24<0; PC=1; min distance 5−1=4.
- W3 line y=x+1 vs C: d(C,line)=4/√2=2√2≈2.828<5 → secant; substitution 2x²−17=0; chord 2√17≈8.2462.
- W4 3x+4y+k=0 tangent to x²+y²=25: |k|/5=5 → k=±25.
- W5 chord bisected at (4,2): T=S₁ (S₁=−12) → 2x+3y=14; CP²=13; chord 2√(25−13)=4√3≈6.9282; CP⊥chord ((2,3)·(3,−2)=0).
- E1 tangent length from (9,−3): S₁=28 → 2√7≈5.2915.
- E3 x−y+c₀=0 tangent to C: |3+c₀|=5√2 → c₀=−3±5√2 (≈4.071 / −10.071).
- E4 point (7,−1) ON C: S₁=0.
- E5 line 4x−3y+25=0 misses C: d=36/5=7.2>5.
- E6 chord of x+y=5: d=2√2; chord 2√17≈8.2462 (same length as W3 — the isosceles read).
- E7 point at PC=13: S₁=169−25=144 → tangent length 12 (the 5-12-13 triangle).
- Quiz key [4,1,2,2,1].

### 4.3 Tangents, Normals, Chord of Contact (seat cg403) — tags (4.21)-(4.30)
- W1 tangent at (3,4) on x²+y²=25: 3x+4y=25; normal 4x−3y=0 (through the origin).
- W2 slope tangent m=3/4 on x²+y²=25: 3x−4y±25=0; contact points (−3,4) and (3,−4); the touch condition c₀²=a²(1+m²).
- W3 pair of tangents from (7,1) to x²+y²=9: S₁=41; SS₁=T²; angle via sin(θ/2)=3/√50 → θ≈50.21°.
- W4 chord of contact from (7,1) to x²+y²=9: 7x+y=9; distance 9/√50≈1.2728<3 cuts; contact points x=(63±3√41)/50.
- W5 on C: tangent at (5,3): 3x+4y−27=0; normal 4x−3y−11=0; perpendicular (3,4)·(4,−3)=0.
- W6 director circle of x²+y²=9: x²+y²=18 (radius 3√2≈4.2426); witness point (3,3).
- E1 tangent at (−2,2) on C: 4x−3y+14=0; normal 3x+4y−2=0.
- E2 tangents from (6,0) to x²+y²=9: m=±1/√3≈±0.5774; angle 60° (sin(θ/2)=3/6=1/2).
- E3 chord of contact from (5,12) to x²+y²=25: 5x+12y=25; tangent length 13; distance 25/13≈1.9231.
- E4 y=5 tangent to x²+y²=25 (m=0): contact (0,5); the touch condition reads 25=25(1+0).
- E5 (4,2) INSIDE C: S₁=−12 → no real tangents (honest negative).
- E6 normal to x²+y²=25 at (−3,4): 4x+3y=0.
- Quiz key [4,0,4,1,2].

### 4.4 Two Circles: the Radical Axis and Contact Cases (seat cg404) — tags (4.31)-(4.40)
- W1 C (2,−1) r=5 vs C2 (6,7) r=3: d=4√5≈8.9443>8 → disjoint, 4 common tangents; radical axis S−S₂: 8x+16y−96=0 → x+2y−12=0; RA normal (1,2) ∥ centres direction (1,2); transverse length √(80−64)=4; direct √(80−4)=2√19≈8.7178.
- W2 radical centre of C, C2, C3 (4,1) r=√5: RA(C,C3): 4x+4y−32=0 → x+y=8; with x+2y=12 → (4,4); power at (4,4) is 4 for ALL THREE.
- W2b the orthogonal circle x²+y²−8x−8y+28=0 (centre (4,4), r=2) cuts C, C2, C3 ALL orthogonally: 2g₁g₂+2f₁f₂ = c₁+c₂ verified pairwise (8/104/40 = −20+28, 76+28, 12+28).
- W3 external touch C4 (10,−1) r=3: d=8=5+3; touch (7,−1) (internal division 5:3); radical axis x=7 IS the common tangent there.
- W4 internal touch C5 (6,−1) r=9: d=4=|9−5|; touch (−3,−1) (external division); radical axis x=−3 is the single common tangent.
- W5 intersecting C6 (5,2) r=4: d=√18≈4.2426∈(1,9); RA 6x+6y−33=0 → 2x+2y−11=0; roots x=(17±√119)/4; CM=4.5/√2; chord 2√(119/8)≈7.7139.
- W6 contained C7 (3,1) r=1: d=√5≈2.2361<4=|5−1| → contained; 0 common tangents.
- E1 RA of x²+y²−9=0 and x²+y²−6x+8y−24=0: 6x−8y+15=0; equal powers −6.5 at (−0.5,1.5).
- E2 external touch pair (4,3) r=5 [x²+y²−8x−6y=0] and (13,3) r=4 [x²+y²−26x−6y+162=0]: d=9; touch (9,3).
- E3 equal-radius trio r=2 at (0,0),(6,0),(0,8): radical centre (3,4), power 21.
- E4 intersecting x²+y²=25 & x²+y²−14x−8y+40=0 (7,4) r=5: RA 14x+8y−65=0; CM=√65/2≈4.0311; chord 2√(35/4)=√35·... = 2√(25−65/4)≈5.9161.
- E5 C vs x²+y²+2x−6y+5=0 ((−1,3) r²=5): d=5∈(5−√5, 5+√5) intersecting; RA −6x+8y−25=0; equal powers 1065/64 at (3,43/8).
- Quiz key [4,3,3,1,0].

### 4.5 Orthogonal and Coaxal Systems of Circles (seat cg405) — tags (4.41)-(4.50)
- W1 orthogonal pair x²+y²=25 & x²+y²−10x−10y+25=0 ((5,5) r=5): d²=50=25+25; condition 2g₁g₂+2f₁f₂=0=c₁+c₂; intersections (0,5),(5,0).
- W2 orthogonal family through (0,0) to x²+y²−10x−10y+25=0: c=0, g+f=−2.5; member x²+y²−5y=0 (centre (0,2.5) r=2.5) passes (0,0),(0,5).
- W3 canonical coaxal family x²+y²+2λx+9=0: centres (−λ,0) collinear; radical axis x=0 common; limiting points (±3,0) (point circles at λ=±3); orthogonal system x²+y²+2μy−9=0; condition 0=9+(−9) for ALL λ,μ.
- W4 membership: x²+y²−8x−6y+28=0 in the C,C2 system: (M−C)/(C2−C) = 1/2 constant on every coefficient → member with λ=1/2.
- W5 limiting points of the C,C2 system: point-circle members solve 80λ²−96λ+25=0 → λ=(12±√19)/20≈0.8180/0.3820; limiting points ((22±√19)/5, (19±2√19)/5) ≈ (5.2721,5.5446) and (3.5279,2.0554).
- W6 S+λL: family C+λ(x+y−8)=0; member through (0,0): λ=−5/2 → 2x²+2y²−13x−y=0.
- E1 canonical c=+16: limiting points (±4,0); the c=−16 cousin has NO real point circles (imaginary limiting points) — the two coaxal types.
- E2 circle through (1,2),(3,4) orthogonal to the unit circle: c=−1; 2g+4f=−4, 6g+8f=−24 → g=−8,f=3: x²+y²−16x+6y−1=0 (centre (8,−3), r²=74).
- E3 smallest circle cutting C (workhorse) and C7 (3,1) r=1 orthogonally: centre on h+2k=14.5; minimized at (49/10, 24/5), ρ²=341/20≈17.05, ρ≈4.1294.
- E4 NOT a member: x²+y²−6x−6y+5=0's radical axis with C is 2x+8y−25=0, normals (1,4) vs (1,2) — different directions → not coaxal with the C,C2 system (honest negative).
- E5 S₁+λS₂ family on C & C6, λ=1: 2x²+2y²−14x−2y−7=0 passes both intersection points x=(17±√119)/4.
- E6 inverse points: member λ=5 of canonical c=16: x²+y²+10x+16=0 (centre (−5,0) r=3); inverse of (4,0) is (−4,0) — the other limiting point.
- Quiz key [4,1,4,3,3].

## Figure plan (amendments 10-12: instrument chosen at AUTHORING time)

All-body-figure chapters are GEOMETRIC CONSTRUCTIONS — the precise code-computed
SVG instrument (amendment 12a) is the correct instrument for every figure; NO
AI-generated rasters and NO internet images are needed this chapter (the honest
instrument census: 0 rasters). Floors per seat: ≥6 body figures + ≥2 solution
figures inside exercises; every SVG aria-labelled + viewBox'd, dark-mode safe
(the slate palette of the cg301/cg302/cg303 helpers), caret law 0 (Unicode
superscripts x², y², ⁻ inside SVG text; powers in KaTeX only inside $...$ in
RichText), no raw $ inside SVG strings, numbering-visibility law (badges ≥10.5,
pills computed-width, no self-halo text). Suggested per-seat figure roster:
- 4.1: centre-radius anatomy; axis-touching pairs; general-form reality strip; three-point circle build; diameter form; parametric wheel.
- 4.2: S₁ sign regions (inside/on/out); max/min distance bar; line∩circle trichotomy; tangent length right triangle; T=S₁ chord; the 5-12-13 power triangle.
- 4.3: tangent at a point; slope-tangent family with contact points; pair of tangents SS₁=T²; chord of contact; director circle; tangent-normal cross on the shifted circle.
- 4.4: radical axis ⊥ line of centres; radical centre + orthogonal circle; the five contact cases (one composite, badges); tangent-length constructions (direct/transverse).
- 4.5: orthogonal pair with the right-angle mark; canonical coaxal family strip; limiting points real vs imaginary; membership ratio; inverse-point construction; the h+2k line minimization.

## Assembly + gates (the close chain, per the RUN 156 pattern)

assemble_cg4.py: part-cg40{1..5}.ts (helpers+body stitched) → ch-04.ts
(5 lessons + chapter export, tags (4.1)-(4.50)) + book.ts swap (planned ch.4 →
imported chapter4, status complete, lessons populated). Verifier
verify-book6-ch04.ts on the verify-book6-ch03 pattern: per-seat id/number/title/
key/word-floor-6000/body-figs-6/exercises-10-L1..L5/solution-figs-2 + pin spot
checks + Z census (5 lessons, chapter >25,000 words, keys distinct + FREE vs the
whole library, ch.1/ch.2/ch.3 keys untouched, ids globally unique, caret law 0
across every SVG, aria+viewBox all). Then scoped tsc, eslint, lib:pack v2 (+5),
build, prod routes, e2e + VLM as budget allows (staged law defers honestly).
