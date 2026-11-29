# GEO_CH08_MASTER_PLAN.md — GEOMETRY ch.8 'Ruler-and-Compass Constructions' (RUN 137)

Lane: maths (job 555200, Mon/Wed/Fri nights). Book: geometry (book #5, 12 chapters, ch.1–7
shipped). This chapter is the FOUR-lesson whole-chapter close:

| # | id | title | seat | palette | quiz key |
|---|----|----|------|---------|----------|
| 8.1 | geo-the-compass-and-straightedge-discipline | The Compass-and-Straightedge Discipline | geo801 | c81 deep pine | 24013 |
| 8.2 | geo-bisectors-perpendiculars-and-standard-triangles | Bisectors, Perpendiculars and Standard Triangles | geo802 | c82 deep plum | 41230 |
| 8.3 | geo-tangents-and-similar-figures-by-construction | Tangents and Similar Figures by Construction | geo803 | c83 deep burnt-orange | 30124 |
| 8.4 | geo-inscribed-circumscribed-and-the-regular-polygons | Inscribed, Circumscribed and the Regular Polygons | geo804 | c84 deep teal | 12403 |

No unit-review seat (the ch.5–7 precedent; plannedLessons has exactly 4 lines).
Quiz keys 24013|41230|30124|12403 are pairwise distinct and disjoint from ALL 31 keys
shipped in ch.1–7 (extracted census; two legacy intra-book dup pairs ch-02/ch-03 '13021'
and ch-04/ch-07 '13042' pre-exist — recorded honestly, not our scope).

## Reference ground (v9.2 amendment 9 — books AND internet, ≥2 independent, ≥1 real book)

1. **NCERT class X Mathematics ch. 11 'Constructions' (REAL BOOK, downloaded 2026-11-30,
   `temporary-references/ncert10-constructions.pdf` → .txt, 7 pp):** Construction 11.1
   division of a line segment in ratio m:n (ray AX + m+n equal steps + parallel through
   step-m, justified BY the Basic Proportionality Theorem; the alternative two-ray method),
   Construction 11.2 similar triangle per scale factor (both scale < 1 and scale > 1
   situations), Construction 11.3 tangents from an external point to a circle
   (perpendicular-bisector of OP → circle on diameter → contact points), with the explicit
   "give the mathematical reasoning / justification" framing.
2. **NCERT class IX Mathematics ch. 11 'Constructions' exercise register (REAL BOOK
   exercises; the chapter PDF times out from the sandbox, the solutions register banked at
   `temporary-references/ncert9-constructions-sol.pdf` → .txt):** 90° construction
   (60°-walk + half-angle: OB=BC=OC equilateral → ∠BOC=60°, the C-and-D equilateral pair,
   SSS congruence → CPCT → 30° half), 45° = bisect the constructed 90°, with
   justifications written as congruence arguments.
3. **Euclid's Elements, the internet canon (Clark University edition, fetched 2026-11-30):**
   Book I props 9 (bisect an angle), 10 (bisect a segment), 11 (erect a perpendicular),
   12 (drop a perpendicular); Book III prop 17 (tangent from a point — draw perpendicular
   to the radius through the contact); Book IV full register (fetched): IV.4 incircle of a
   triangle, IV.5 circumcircle, IV.2/IV.6 inscribed equilateral/square, IV.11–14 the
   pentagon family, IV.15 hexagon (+ corollary: side of the inscribed regular hexagon =
   the radius), IV.16 the regular 15-gon.
4. **Sibling books of the library (in-repo):** geometry ch.3 congruence criteria
   (geo-the-congruence-criteria-sas-asa-aas-sss-rhs — SSS justifies every two-arc
   intersection), ch.4 similarity arc (similar figures, AA/SAS/SSS, BPT — the justification
   engine for the ratio division and scale-factor constructions), ch.7 circle arc (tangents
   + alternate segment, power of a point — the tangent-length engine), foundation-mathematics
   (the ruler-usage ground).
5. **Internet canon:** Gauss (1796, age 19) regular 17-gon; Wantzel (1837) trisection +
   doubling-the-cube impossibility via cubic-field degrees; Lindemann (1882) π transcendental
   → squaring-the-circle impossible; the Fermat-prime constructible-polygon criterion
   (n = 2^a·(distinct Fermat primes 3,5,17,257,65537)); the Delian altar problem.

Study-never-reproduce absolute: every construction script, witness, figure, exercise and
quiz item below is OUR OWN; the references inform the arc and verify the classical facts.

## Pinned witnesses (scripts/pin_check_geo137.py, run green BEFORE prose)

- 8.1: equilateral on side 6 → arcs r=6 meet at the apex (√(6²−3²)=√27=3√3=5.1961524 apex
  height); hexagon compass walk 6×60°=360°; the pentagon φ=(1+√5)/2=1.6180340 and the
  √5-segment ground (diagonal = φ·side); constructible-angle ladder 30/45/60/75/90/105/120
  (all from bisects + sums of the 60°-walk and the semicircle 90°); the impossible trio:
  cos(20°) cubic 8x³−6x−1 (trisection of 60°), ∛2 (cube doubling, Delian), π transcendental
  (squaring); Fermat-prime n-gon criterion with the honest list (3,4,5,6,8,10,12,15,16,17,20
  yes; 7,9,11,13,14,18,19 no).
- 8.2: perpendicular bisector witness A(0,0)–B(8,0), arcs r=5 → C(4,3), D(4,−3), rhombus
  ACBD (sides 5), CD vertical ⊥ AB, M=(4,0) midpoint; angle-bisector witness 60° at O,
  marks P,Q at r=3 on the sides, PQ=3 (equilateral), rhombus OPWQ → the diagonal bisects;
  I.11 walk (60°-60° marks on the arc → the two equilateral pair → CPCT half-angle 30° +
  60° = 90°); I.12 witness P(3,4) → foot (3,0), the two equal-arc points equidistant, PM=4;
  SSS triangle base BC=6, AB=5, AC=4 → apex at intersection of circles B(r=5), C(r=4):
  coordinates B(0,0), C(6,0), apex (25/12? compute: x=(a²+c²−b²)/2c from B: (36+25−16)/12
  = 45/12 = 3.75, h=√(25−14.0625)=√10.9375≈3.3071890) — both apexes mirror; the
  triangle-inequality gates |b−c|<a<b+c; SAS/ASA/RHS registers; RHS 3-4-5 (hyp 5, side 3
  → other leg 4); 105° = 90°+15°, 15° = half of 30°; the perimeter-and-angles classic
  (perimeter 12, 60°-40°-80° → build the 12-aisle double triangle, bisect at the base ends).
- 8.3: tangent engine √(d²−r²): r=3, d=5 → 4 (3-4-5); the circle-on-OP-as-diameter method:
  O(0,0), r=3, P(5,0) → diameter circle centre (2.5,0) r=2.5, contact x=9/5=1.8,
  y=±12/5=±2.4, tangent length 4 exactly; contact angle: half-angle at P = arcsin(3/5)
  = 36.8698976°, full 73.7397953°, = 180° − central 106.2602047° (the ch.7 pin agreeing);
  point-on-circle tangent (III.17) = perpendicular to the radius at the contact; ratio
  division AB=10, 3:2 → AC=6 (BPT); scale factors: 3-4-5 × 3/2 → 4.5-6-7.5 (SSS similar,
  area ratio 9/4), × 3/5 → 1.8-2.4-3 (the scale<1 case built on the SMALLER side);
  the two-tangent angle 180−106.26=73.74.
- 8.4: 3-4-5 triangle A(0,0) B(4,0) C(0,3): s=6, K=6, inradius r=K/s=1, incenter (1,1);
  circumcentre = hypotenuse midpoint (2,1.5), R=2.5; Euler OI²=R²−2Rr=6.25−5=1.25,
  OI=√1.25≈1.1180340 — verified against the coordinates; equilateral in r=5: side 5√3
  ≈ 8.6602540, central 120°, height 7.5, area (25√3/4)·? (side² √3/4 = 75√3/4 ≈ 32.4759526);
  hexagon side=r=5, area (3√3/2)·25 ≈ 64.9519070; square side 5√2≈7.0710678; pentagon side
  2·5·sin36° ≈ 5.8778525; 15-gon arc trick 60°−36°=24°=360°/15; constructible census;
  Descartes' circle theorem NOT needed (out of scope — honest deferral).
- Chapter: 4 lessons geo801–804, ids/titles verbatim from book.ts plannedLessons; keys
  24013|41230|30124|12403 distinct from all 31; word floors ≥ 8,000 each, chapter > 30,000.

## Figure plan (amendments 10–11: body + solution figures, code-computed SVG)

- 8.1: the two-tools plate (unmarked straightedge + collapsing compass); equilateral I.1
  two-arc construction; the 60°-walk hexagon register; the 90° (60+30) and 45° ladder;
  constructible-angle dial; the three impossibles plate (trisection/squaring/Delian) as
  labelled SVG with no text inside rasters (all SVG, no rasters needed).
- 8.2: perpendicular-bisector rhombus witness; angle-bisector rhombus; I.11/I.12 setups;
  SSS two-arc intersection (both mirror apexes); SAS/ASA/RHS step plates; the
  perimeter-and-angles double-triangle trick.
- 8.3: tangent-from-external-point (both contact points, the kite OATB, right angles at
  contact); the circle-on-diameter method panel; the ratio-division ray ladder (3:2);
  similar-triangle scale panel (3/2 and 3/5).
- 8.4: incircle + circumcircle of the 3-4-5 (incenter (1,1), circumcentre (2,1.5));
  the compass-walk hexagon; inscribed square/triangle/pentagon side table figure; the
  15-gon arc-trick dial; the constructible-n census table.
- SOLUTIONS carry figures too: construction step-plates inside the worked solutions where
  they aid (≥3 per lesson), every figure palette-checked, aria-labelled, dark-safe.

## Assembly + gates (RUN 137)

scripts/assemble_run137.py (the assemble_run133.py pattern): build ch-08.ts from the four
wip parts, build scripts/verify-book5-ch08.ts (four v-harnesses wrapped + CLOSED 4-of-4 Z
census, keys pinned, Z19-style book census chapters 1–8 complete / 9–12 planned), swap
book.ts (import chapter8, swap the planned object, refresh the STATUS comment), update the
five older verifiers' Z19 census lines (slice(7)→slice(8), label run-137 close), then:
pin engine green → bun run lint → tsc --noEmit lane-scoped → the six+1 verifiers ALL GREEN
→ lib:pack + verify → routes 200 → E2E pairs (live-DOM-calibrated) → VLM light+dark sweep
→ commit on ALL GREEN → ledgers → PAT push → ls-remote verify.

Riders (debt-first, run EARLY, parallel with the seats): (a) the eaten-TeX audit
(scripts/audit-escape-eaten-latex.py) against the cs/eng/hss lanes' shipped ch-*.ts sources;
(b) the dark-mode HTML caption strip contrast note rides the platform lane (recorded, no
code touch). temporary-references working copies stay until the BOOK completes (honest
note; the sandbox recycles them — provenance lives in SOURCE_LOG + this file).
