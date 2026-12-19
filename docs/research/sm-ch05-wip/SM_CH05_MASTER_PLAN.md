# SM_CH05_MASTER_PLAN — strength-of-materials ch.5 'Shear Force and Bending Moment Diagrams' (ENG RUN 27)

Banked 2026-12-20 BEFORE any prose (the bank-first law). The registry
(src/data/library/books/engineering/strength-of-materials/book.ts) plans
THREE lessons for ch.5 — no unit-review line — so the whole-chapter swarm
is three seats. Lesson-id prefix `som-` (registry's own; ch.1-4 ids live).
Exports lessonSom501..503. Quiz keys probed FREE vs the LIVE all-books
census (dump_quiz_census.ts -> sm-ch05-wip/quiz_census.json, 688 distinct
keys, 1012 lessons, dumpedAt 2026-12-19T20:10:34Z): 5.1 [2,3,2,3,0],
5.2 [3,1,4,1,0], 5.3 [1,4,3,0,0] — spread >= 4 vs the som bank (14 keys),
pairwise spreads 4/4/4, zero collisions. Reference ground SOURCE_LOG
eng-sm-ch05-ground: Beer & Johnston 7e ch.5 'Analysis and Design of Beams
for Bending' (Introduction; Shear and Bending-Moment Diagrams; the
sample-problem arc — web re-confirmed 2026-12-20), Gere & Goodno 9e ch.4
'Shear Forces and Bending Moments' (4.1/4.2/4.3 — WebAssign enhanced-9e
TOC LIVE 2026-12-20), MIT OCW 2.001 Fall 2006 LEC 5-6 'Shear Force and
Bending Moment Diagrams' (LIVE), MIT 1.050 'Internal Forces and Moments'
companion, NPTEL poles (K. Ramesh IITM 112106319; S.P. Harsha 112107147
lec25 'BMD and SFD' LIVE on digimat), GATE 2026 ME Section 2 line. Two
real books + two MIT course poles + two NPTEL poles + one syllabus = six
independent legs.

## The chapter register (ours — engine truth pin_check_sm5.py 116 GREEN)

CONVENTION (fixed for the whole chapter): x runs A -> B; V(x) = sum of
UPWARD forces to the LEFT of the cut; M(x) sag-positive. Point forces
jump V by the force; couples jump M by the couple; V is continuous
through a couple and M continuous through a point force.

WS1 THE POINT-LOAD WITNESS: simply supported, L 6 m, P 12 kN down at
midspan x 3: R_A = R_B = 6 kN; V +6 on [0,3) then -6 on (3,6]; M(x) = 6x
on [0,3]: M ladder x 1/2/3/4/5 = 6/12/18/12/6 kN·m, Mmax 18 = P·L/4 both
roads (at the midspan); dM/dx = V = 6; area under V on [0,3] = 18 = M(3).
CANTILEVER COMPARATOR: same P 12 at the free end of L 6: M_wall = 72
kN·m — the cantilever/ss max-M ratio exactly 4 (the fixed-end lever arm
story). SMALL CANTILEVER (E1): L 4, P 6: M_wall 24 kN·m.
WS4 THE OVERHANG WITNESS: pin A x 0, roller B x 6, overhang to C x 8;
P 8 kN at x 3; w 2 kN/m on [6,8]: R_B 8.6666667 kN (52/6), R_A
3.3333333 kN; V 3.3333333 on [0,3), -4.6666667 on (3,6), jump +8.6666667
at B to the right limit 4.0, then 4 - 2(x-6): V(6.5) = 3.0, V(8) = 0 at
the free end (closure); M 10 at x 3, -4 at B (the cantilever read
-w·a²/2 with a 2 both roads), M(7) = -1, M(8) = 0; contraflexure (M = 0)
at x 5.1428571; |M|max 10 governs at x 3 (vs |-4| at B).

## Seat 5.2 — som502 'Load, Shear and Moment: the Differential Relations'
id 'som-load-shear-moment-differential-relations', number '5.2', export
lessonSom502. Quiz key [3,1,4,1,0]. Exercise census 3/3/2/2/2/1 (L1..L6).
prerequisites: ['som-diagrams-fluent-craft'] (5.1). sources:
['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'].

WS2 THE UDL WITNESS: simply supported, L 6 m, w 4 kN/m over the whole
span: R_A = R_B = 12 kN; V = 12 - 4x: ladder x 0..6 = 12/8/4/0/-4/-8/-12
(V(6-) = -12 = -R_B, the closure read); M = 12x - 2x²: ladder
x 1..5 = 10/16/18/16/10, Mmax 18 = wL²/8 both roads AT x 3 where V
crosses zero (the parabola vertex law); dV/dx = -4 = -w per metre;
dM/dx = V (central difference 7.998 ≈ 8 = V(1)); dV across the span
-24 = -area under load (4·6 = 24).
WS3 THE MIXED-LOAD WITNESS (the differential-relations star): simply
supported L 8 m, P 10 kN at x 2, w 3 kN/m on [4,8]: total 22 kN, R_B
11.5 (92/8), R_A 10.5; V 10.5 on [0,2), 0.5 on (2,4), 0.5 - 3(x-4) on
(4,8): V(6) = -5.5, V zero at x 4.1666667, V(8-) = -11.5 = -R_B;
M 21 at x 2, 22 at x 4, Mmax 22.0416667 at x 4.1666667, M(8) = 0
(closure); dV/dx = -3 = -w on [4,8]; dV on [4,8] = -12 = -area under
load; area under V on [0,2] = 21 = M(2); area on [2,4] = 1 = M(4)-M(2);
dM on [4,8] = -22 = area under V (positive sliver 0.0416667 at x 4 to
4.1666667 — 0.5·0.5·0.1666667 — and negative triangle -22.0416667).
WS5 THE COUPLE WITNESS: simply supported L 5 m, sag-positive couple
M0 15 kN·m at x 2, no other loads: R_A 3 kN DOWN (=-15/5), R_B 3 kN up;
V = -3 constant (a couple NEVER jumps V — the jump is 0); M = -3x: M(2-)
= -6, jumps +15 to M(2+) = +9, then 9 - 3(x-2): M(5) = 0 (closure);
slope = V = -3 on both stretches.

Witnesses (all numbers ride pin_check_sm5.py 116 GREEN at the pinned
precision exactly):
- W1 THE TWO RELATIONS: dV/dx = -w and dM/dx = V priced on WS2 (-4 per
  metre; 7.998 ≈ 8) and on WS3 (-3 on the loaded stretch) — the pair
  every diagram is checked by.
- W2 THE AREA LAWS: ΔV = -area under the load curve; ΔM = area under
  the V diagram — walked on WS3 ([4,8]: -12 and -22; [0,2]: 21; [2,4]: 1)
  and on WS2 (-24 across the span).
- W3 THE VERTEX LAW: Mmax sits where V crosses zero (WS2: x 3, M 18;
  WS3: x 4.1666667, M 22.0416667) — the draftsman's locating rule.
- W4 THE CLOSURE DISCIPLINE: every diagram ends at the known values
  (WS2 V(6-) = -12 = -R_B; WS3 V(8-) = -11.5 = -R_B, M(8) = 0; WS5
  M(5) = 0) — the free answer-check.
- W5 THE COUPLE LAW: V continuous through a couple (WS5: jump 0), M
  jumps BY the couple (M0 15: -6 -> +9) — the exam discriminator.
- W6 THE RELATION CARD: q -> V -> M ladder (load to shear to moment:
  two integrations; slope tells shape, area tells change) — the card the
  seat leaves the reader with.
- Figure plan (6 body + 2 solution; family somP, palette c502, font
  f502 — stems disjoint from somA..somN): F1 dV/dx = -w on WS2 (the V
  ladder slope); F2 dM/dx = V + the WS2 parabola vertex at V = 0;
  F3 WS3's full load path (the beam, the V-diagram three-stretch, the
  M-diagram); F4 the signed-area walk on WS3 (the sliver + the big
  triangle closing M to 0); F5 the WS5 couple witness (V flat, M jumps
  +15 at x 2); F6 the relation card (q-V-M ladder with the area/slope
  annotations). S1: E4's ΔV bar (-12); S2: E10's signed-area walk bars
  (21 / 1 / 0.0416667 / -22.0416667).
- Exercises (13): L1 x3, L2 x3, L3 x2, L4 x2, L5 x2, L6 x1. Pinned
  variants: E1 WS2's V(1) 8; E2 WS2's M(2) 16; E3 the dV/dx = -w read
  (-4); E4 (L2) WS3's ΔV on [4,8] = -12; E5 (L2) WS3's V(6) -5.5; E6
  (L2) WS2's Mmax 18 = wL²/8; E7 (L3) WS3's V-zero x 4.1666667; E8
  (L3) WS3's Mmax 22.0416667; E9 (L4) the WS5 couple ladder (-6 / +9 /
  0); E10 (L4) the signed-area walk on WS3 ([0,2] 21 = M(2)); E11 (L5)
  the relations essay (what each relation tells the draftsman); E12
  (L5) the jump/extreme essay (where diagrams jump; why Mmax sits at
  V = 0); E13 (L6) the WS3 synthesis walked by the relations ONLY
  (reactions -> V stretches -> area walk -> M landmarks -> closures).

## Seat 5.3 — som503 'Singularity Functions for Beam Bookkeeping'
id 'som-singularity-functions-beam-bookkeeping', number '5.3', export
lessonSom503. Quiz key [1,4,3,0,0]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-load-shear-moment-differential-relations'].
sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials',
'mit-2001-multiaxial-stress'].

Witnesses:
- W1 THE EVALUATION RULE: <x-a>^0 = 0 for x < a and 1 for x >= a
  (evaluate AT a as 1); powers grow normally once open (<x-4>^1 at 6
  reads 2; <x-4>^2 at 7 reads 9).
- W2 THE DEGREE LADDER: each integration raises the degree by one —
  q^-1 -> V^0 -> M^1 (two integrations from the load line to the moment
  line; integration constants folded into the reaction terms).
- W3 WS6 = WS3 IN BRACKETS: V = 10.5<x>^0 - 10<x-2>^0 - 3<x-4>^1 and
  M = 10.5<x>^1 - 10<x-2>^1 - 1.5<x-4>^2 — the bracket road
  brute-forced EQUAL to the piecewise road on a 33-point lattice
  (max |diff| 0.000 both roads), M(8) = 0 and V(8-) = -11.5 closures.
- W4 THE EARLIER WITNESSES IN BRACKETS: WS1 V = 6<x>^0 - 12<x-3>^0 +
  6<x-6>^0, M = 6<x>^1 - 12<x-3>^1 (V(4) -6, M(5) 6, M(3) 18, M(6) 0);
  WS2 V = 12<x>^0 - 4<x>^1, M = 12<x>^1 - 2<x>^2 (V(2) 4, M(3) 18,
  M(6) 0); WS4 V = 3.3333333<x>^0 - 8<x-3>^0 + 8.6666667<x-6>^0 -
  2<x-6>^1, M = 3.3333333<x>^1 - 8<x-3>^1 + 8.6666667<x-6>^1 - <x-6>^2
  (V(7) 2, M(3) 10, M(6) -4, M(7) -1, M(8) 0 — the E13 synthesis);
  WS5 V = -3<x>^0, M = -3<x>^1 + 15<x-2>^0 (M(3) 6, M(5) 0, the jump
  15 — the couple rides the degree-0 bracket).
- W5 THE ONE-LINE DISCIPLINE: brackets stay OFF before a and switch ON
  at a — the two beginner errors named (forgetting the switch; dropping
  the reaction/integration constants) and the closure check that
  catches both.
- W6 THE WORKFLOW: reactions -> the q line in brackets -> integrate
  (degrees rise) -> the V and M lines -> evaluate at any x, or read
  extremes and closures — the seat's craft summary.
- Figure plan (6 body + 2 solution; family somQ, palette c503, font
  f503 — stems disjoint from somA..somN + somO/somP): F1 the bracket
  evaluation census (closed/open at a); F2 the degree ladder (q^-1 ->
  V^0 -> M^1, integrate arrows); F3 WS6's one-line V and M vs the
  piecewise three-stretch (the same picture twice); F4 the bracket
  beam map of WS4 (four terms, stations 0/3/6); F5 the closure
  bookkeeping table (M(8) = 0 rows for WS1/WS2/WS3/WS4); F6 the
  workflow card. S1: E5's WS6 M(5) = 21 bracket-vs-piecewise two-road
  table; S2: E10's WS3 bracket M(7) = 10 read.
- Exercises (13, same census). Pinned variants: E1 <x-2>^0 at 1.5/2/2.5
  (0/1/1); E2 WS2's bracket M at 3 = 18; E3 the integration ladder
  <x-a>^0 -> <x-a>^1; E4 (L2) WS1's bracket V(4) = -6; E5 (L2) WS6's
  M(5) = 21 (10.5·5 - 10·3 - 1.5·1, the piecewise road agrees); E6
  (L2) WS1's bracket M(5) = 6; E7 (L3) WS6's V(6) = -5.5; E8 (L3) the
  degree-ladder read (two integrations q -> M; the couple rides
  <x-a>^-2 in q); E9 (L4) WS5's bracket M at 3 = 6 and the jump 15;
  E10 (L4) WS6's M(7) = 10 (73.5 - 50 - 13.5); E11 (L5) the
  why-brackets essay (one line, closures automatic, the computer's
  bookkeeping); E12 (L5) the two-errors essay (the forgotten switch,
  the dropped constant — caught by the closure check); E13 (L6) the
  WS4 bracket synthesis end to end (V(7) 2, M(7) -1, M(8) 0 — the
  whole beam in two lines of brackets).

## Seat 5.1 — som501 'The Diagrams as a Fluent Craft'
id 'som-diagrams-fluent-craft', number '5.1', export lessonSom501.
Quiz key [2,3,2,3,0]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-honest-limits-noncircular-thin-walled'] (ch.4
completion — the in-book handoff). sources:
['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'].

Witnesses:
- W0 THE BEAM CENSUS (concepts, no numbers): supports (pin, roller,
  fixed), members (simply supported, overhanging, cantilever, fixed-end,
  continuous), loads (point force, UDL, couple; triangular named for
  ch.6+), and the section convention (x left to right; V = upward-force
  sum on the left; M sag-positive).
- W1 WS1 WALKED END TO END: reactions 6/6; V +6 then -6 (jump 12 = P at
  x 3); M ladder 6/12/18/12/6, Mmax 18 = P·L/4 at midspan; the diagrams
  are TWO pictures of one beam (slope/area reads carried from WS1 to
  the ladder).
- W2 THE JUMP RULES: V jumps at point FORCES by the force (WS1: 12 at
  x 3; WS4: +8.6666667 = R_B at x 6); M jumps at COUPLES by the couple
  (WS5 preview); M continuous through a point force.
- W3 THE AREA READ: area under V between stations = ΔM (WS1: 6·3 = 18
  = M(3); WS4: the [0,3] area 10 = M(3)); the draftsman's shortcut.
- W4 WS4 WALKED END TO END: reactions 3.3333333 / 8.6666667 (52/6); V
  3.3333333 / -4.6666667 / 4 - 2(x-6) with the jump at B and the free-
  end closures V(8) = 0, M(8) = 0; M 10 / -4 at B (the cantilever read
  -w·a²/2 = -4) / -1 at x 7 / 0; contraflexure at 5.1428571.
- W5 THE CANTILEVER COMPARATOR: same P 12, L 6: M_wall 72 vs the
  simply-supported 18 — ratio 4; the small cantilever (L 4, P 6)
  M_wall 24 — the fixed-end lever-arm story priced.
- W6 THE GOVERNING-SECTION CENSUS: |M|max 10 at x 3 governs WS4 (vs the
  4 at B) — the design book hands the max-magnitude read to ch.6.
- Figure plan (6 body + 2 solution; family somO, palette c501, font
  f501 — stems disjoint from somA..somN): F1 the beam census (support
  and member types); F2 WS1's beam + V-diagram + M-diagram (the full
  fluent-craft picture); F3 the sign-convention map (V up-left, M
  sag-positive); F4 WS1's area read (the V-rectangle 18 wide);
  F5 WS4's beam + V + M with the overhang closures and the
  contraflexure cross at 5.1428571; F6 the craft checklist (the six
  rules the seat leaves behind). S1: E1's small-cantilever variant
  (L 4, P 6, M_wall 24); S2: E9's cantilever-vs-ss ratio bars (72 vs
  18).
- Exercises (13, same census). Pinned variants: E1 (L1) the small
  cantilever L 4 P 6: M_wall 24, V 6 constant; E2 (L1) WS1's R_A 6 and
  the V-stretch read 6; E3 (L1) WS1's M(2) 12; E4 (L2) WS2's V(2) 4
  (preview of 5.2's witness); E5 (L2) WS4's free-end closures (V(8) 0,
  M(8) 0) and M at B -4; E6 (L2) WS1's Mmax 18 both roads; E7 (L3)
  WS4's R_B 8.6666667 from the moment equation (52/6); E8 (L3) WS4's
  contraflexure x 5.1428571; E9 (L4) the cantilever-vs-ss ratio 4
  (72 vs 18) argued; E10 (L4) WS4's governing-section census (|M|max
  10 at x 3); E11 (L5) the sign-convention essay; E12 (L5) the
  jump-rules essay; E13 (L6) the WS4 synthesis walked end to end from
  the reactions (all values above).

## Assembly + gates (the RUN 25/26 recipe, exact)
- Parts banked as docs/research/sm-ch05-wip/part-som50{1,2,3}.ts,
  staged s1-s3 saves per seat; assemble_sm5.py (the assemble_sm4.py
  pattern) -> ch-05.ts (byte-pass-through, WIP import strip, seat
  banners, chapter5 export on the registry's own summary), book.ts
  chapter5 swap (import + slot 5, chapter status complete,
  plannedLessons folded to [], STATUS refreshed to the 5/9 census,
  lessons seated 5.1 -> 5.2 -> 5.3).
- scripts/verify-sm-ch05.ts on the verify-sm-ch04.ts pattern: the pin
  engine subprocess (116), per-seat censuses + key seating
  ([2,3,2,3,0]/[3,1,4,1,0]/[1,4,3,0,0]), disjointness vs the live
  all-books census + the banked som keys (14), figure floors 6+2, word
  floors 6,000, prereq resolution against ALL live ids, id uniqueness,
  the caret law, the DLD palette census, assembly integration census.
- Scoped tsc (tsconfig.sm-ch05.json on the sm-ch04 pattern); scoped
  eslint on the lane's files; lib:pack (THE PACK LAW — kill servers
  first on the 4GB box; a dead mid-write pack leaves book-TOC stubs
  without lesson rows and every lesson route 404s while the book page
  200s; repair = clean full repack with servers killed, pack idempotent);
  build (kill the next-server zombie BEFORE build); prod-standalone
  routes 200; e2e-sm5.sh per lesson (the e2e-sm4.sh pattern, PROD
  STANDALONE, e2e-sm1.page.js reused, keys above); the amendment-16 SVG
  audit to 0 (two at-source rounds if needed, fixes in the WIP parts
  then re-assemble + re-pack + rebuild before re-audit).
- Ledger close: WORKLOG run-27 block (root + project), PROGRESS
  engRun27, DETAILED_LOG run-27 block, SOURCE_LOG eng-sm-ch05-ground +
  consumption note, WORK_INVENTORY regenerated, pointer -> ENG RUN 28
  (ch.6 'Bending Stresses in Beams' — the registry plans FOUR lessons:
  'The Flexure Formula Earned', 'Section Modulus and Beam Design',
  'Shearing Stresses and Shear Flow', 'The Shear Centre' — verified this
  run), commit + one-time-URL push + ls-remote verify. No token anywhere.
- SWARM DISCIPLINE: the wave (three parallel authoring agents, one per
  seat) -> solo-relaunch (smaller spec, fast tier) -> ORCHESTRATOR-WRITES
  after any empty death; staged saves s1-s3; bank each landed seat
  commit+push IMMEDIATELY (the recycle law). The sm5 chain scripts are
  WHITELISTED in .gitignore and committed so the recipe survives.
- THE CARET LAW (amendment 15) and THE NUMBERING-VISIBILITY LAW
  (amendment 16) hold AT AUTHORING TIME: powers as Unicode superscripts
  in plain text (m⁴, kN·m, s⁻¹), fractional/unusual exponents as $...$
  KaTeX, SVG labels reworded — never a visible ^ outside $...$ KaTeX and
  latex:/formula: fields; badge digits >= 10.5 units dark-on-light-disc,
  pill widths computed from their labels, no self-halo text.
