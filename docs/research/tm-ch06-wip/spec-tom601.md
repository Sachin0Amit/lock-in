# spec-tom601.md — seat 6.1 'The Epicyclic Craft' (tom601, ENG RUN 46)

SELF-CONTAINED SPEC (the subagent sees this + BOOK_FORMAT excerpt only).
Output: docs/research/tm-ch06-wip/part-tom601.ts — a TS module exporting
`const lessonTom601: Lesson` (verbatim block grammar of ch-05.ts; helper
family `tomU`, palette `c404`, font `f404`, prefix names tomUSvg/tomUTxt/
tomULine/tomUCirc/tomUDot/tomUArrow/tomUHalo/tomUPoly/tomURect/tomUPill/
tomUBadge — all defined in the part file itself, self-contained).

## Lesson identity
- id 'tom-epicyclic-craft', number '6.1', title 'The Epicyclic Craft'
- prerequisites: ['tom-velocity-ratio-bookkeeping']
- sources: ['khurmi-gupta-theory-of-machines-ch13','roymech-epicyclic-gears','wikipedia-epicyclic-gearing','gate-2026-me-syllabus']
- concepts (8): 'simple and compound trains recapped','the epicyclic difference','the tabular method','the ring-fixed solve','the Willis equation','the three fixed-member arrangements','the planet spin','the assembly law'
- objectives (4): 'run the tabular ledger on a planetary set and read the ring-fixed solve'; 'derive the Willis equation and cross-check it against the tabular rows'; 'price the planetary, star and solar arrangements from one arm-fixed row'; 'read the planet spin and the assembly law from the same ledger'

## THE REGISTER (engine truth — scripts/pin_check_tm6.py 50/50 GREEN; every number below is pinned)
sun TS 30, planet TP 27, ring TR 84, module m 4 mm; pitch radii 60/54/168 mm; both centre
distances 114 mm (TR = TS + 2·TP = 84 EXACT — the assembly law). ω_S = 20 rad s⁻¹ input,
RING FIXED. Tabular row 1 (arm fixed, sun +1 rev): planet −10/9 rev (external flip),
ring −5/14 rev (internal, no flip). Ring-fixed solve: y = 5/14; sun 19/14; carrier/sun =
5/19 → reduction 19:5 = 3.8 EXACT = 1 + TR/TS. ω_C = 100/19 = 5.263157895 rad s⁻¹.
ω_P = −100/9 = −11.111111 rad s⁻¹ (the planet's backwards spin). Willis cross-check:
(ω_S−ω_C)/(ω_R−ω_C) = −TR/TS = −3.8; sun→ring arm-fixed = −TS/TR = −5/14.
Arrangement B (sun fixed, ring input 20): ring→carrier 14/19; ω_C = 280/19 =
14.7368421 rad s⁻¹ (the overdrive). Arrangement C (carrier fixed, star): ring→sun −5/14,
|ratio| 2.8 reverse reduction; planet spins (27/84)·20 = 45/7 = 6.428571 rad s⁻¹.

## The arc (write ~6,300 words; floor ≥ 6,000 enforced by the verifier)
1. Opening para: ch.5's arithmetic was fixed axes; here one gear's axis MOVES — the moment
   that breaks compound multiplication, and the craft that replaces it. No heading yet.
2. fig F1 (the planetary anatomy to scale) + para: name the four members on the drawing
   (sun 60, planet 54, ring 168 pitch circles; the carrier arm; the two 114 mm centre
   distances; the assembly identity the drawing itself proves).
3. heading 'The compound recap and where it breaks' — one honest paragraph of recall
   (5.3's ledger: compound multiplies, idlers flip direction only) + WHY it breaks when an
   axis moves (the ratio law assumes fixed centres; the planet's centre rides the carrier).
4. heading 'The tabular craft' — paras developing the method: (a) freeze the arm, turn the
   sun +1, walk the mesh (flip at the external pair, none at the internal pair) → row 1;
   (b) add y to every member → row 2; (c) impose the fixed member, solve y → row 3. The
   PLANETARY-SET numbers carried exactly (−10/9, −5/14; y = 5/14; carrier/sun = 5/19;
   reduction 19:5 = 3.8). fig F2 (the tabular ledger strip) + a callout (theorem tone):
   'the tabular ledger is a coordinate change — every row is the same train seen from a
   different frame'.
5. heading 'The Willis equation' — derive (ω_S−ω_C)/(ω_R−ω_C) = −TR/TS from the arm frame,
   cross-check −3.8 against the rows; then solve the same ring-fixed case algebraically and
   land 1 + TR/TS. fig F6 (the derivation strip, three panels: arm frame / subtraction /
   solve). A callout (insight): the equation is the tabular ledger compressed to one line.
6. heading 'The three arrangements' — price planetary (19:5 reduction), star (−5:14 reverse
   reduction), solar (14:19 overdrive, ω_C = 280/19 at ring 20 rad s⁻¹) from the SAME row 1.
   fig F3 (the three arrangements compared). Para: one geometry, three gearboxes — why
   automatic gearboxes park clutches on exactly these members.
7. heading 'The planet's own spin' — ω_P = −100/9 rad s⁻¹ (the ledger's free gift: the
   fastest internal speed belongs to the smallest member); the planet as a reversed
   overdrive idler; the fleet note (why planets carry fatigue, not torque). fig F4 (the
   planet-spin graph: ω_P vs TP/TS at our ω_S/ω_C — our point −100/9 marked).
8. heading 'The assembly law' — TR = TS + 2TP from the tangency identity (both centre
   distances 114); the even-planet placement glance (why 84 with planets at 120° spacing
   is honest); the design constraint restated. fig F5 (the assembly-law geometry).
9. Closing para: hand-off to 6.2 — the kinematics is priced; the TORQUES that ride it
   (the balance and the 14/19 housing share) are the next seat's ledger.
10. terms block (6-8 items), quiz (5×5, key [3,0,3,2,1] — the seated contract), exercises
    census 3/3/3/3/2/1 (L1 3, L2 3, L3 3, L4 3, L5 2, L6 1 — 13 questions; solutions as
    step arrays; 2 solution figures: S1 a second planetary solved by tabular (S 36, P 24,
    R 84 → ratio 1 + 84/36 = 10/3 EXACT, ω_C = 6 rad s⁻¹, ω_P = −15 rad s⁻¹ at sun 20) wired on the L2
    question; S2 the star-arrangement panel on the L4 question).

## Figure bar (amendments 10-12: three instruments, SVG default)
All figures code-computed SVG in the tomU family — the planetary-set geometry is graphs/
diagrams territory (amendment-12a always-instrument). Rules: viewBox ~800×H; title text at
y 13-24; every label ≥ 9.5, badges ≥ 10.5 dark-on-light; halo = paint-order stroke white,
dark fill; NO caret powers (true Unicode superscripts or $...$ KaTeX only); aria-label on
every svg; every drawn number from THIS spec's pinned ledger (S1's second register numbers
derive: TS 36, TP 24, TR 84 EXACT, ratio 10/3, ω_C = 6 rad s⁻¹, ω_P = −15 rad s⁻¹); no text
overlap (labels ≥ 3px clear of curves/circles); dark-mode safe (light fills, mid-stroke
text). Zero-overlap law absolute.

## Output contract
Write the part file EARLY (the write-early-often law), then keep enriching. Return:
the file path + word count + the seated key + the figure census (6 body + 2 solution).
Never touch any other file. Never change a pinned number.
