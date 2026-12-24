# SPEC tom203 — seat 2.3 'Turbo Machinery — Reciprocating And Rotary Pumps; Pelton Wheel, Kaplan And' (ENG RUN 39)

You are ONE authoring agent of the LockIn engineering swarm. Your SINGLE deliverable:
the complete TypeScript lesson part file

`/home/z/my-project/lock-in/docs/research/tm-ch02-wip/part-tom203.ts`

Do NOT touch any other file. Do NOT run git. Write the file to disk EARLY and OFTEN
(staged: (1) header + helper family + figure functions; (2) body blocks; (3) quiz +
exercises) so a partial stage still parses as TypeScript. Finish all three stages.

## THE LESSON IDENTITY (verbatim)
- export const lessonTom203: Lesson = { ... }  (also `export default lessonTom203`)
- import type { Block, Lesson } from '../../../src/data/library/types'
- id: 'tom-turbo-machinery-pumps-pelton-kaplan'  (kebab-case, stable forever)
- number: '2.3'
- title: 'Turbo Machinery — Reciprocating And Rotary Pumps; Pelton Wheel, Kaplan And'
  (EXACTLY this title — the registry roster verbatim, trailing 'And' included; it
  quotes the GATE 2026 ME syllabus line the chapter rides)
- concepts: 6-8 chips (velocity triangle, bucket frame, Pelton impulse register,
  Kaplan propeller register, specific speed, reciprocating pump discharge, slip)
- objectives: 5-6 reader capabilities
- prerequisites: ['tom-velocity-images-worked-mechanisms']
- sources: ['khurmi-gupta-theory-of-machines-ch06-ch07', 'wikipedia-specific-speed-pelton', 'thermopedia-hydraulic-turbines', 'gate-2026-me-syllabus']
- helper family letter **tomG** with palette const **c203** and font const **f203**
  (your file's private names; other seats use tomE/tomF — never reuse tomA..tomD):
  const c203 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
  const f203 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
  Helper set (clone this exact shape, renaming): svg wrapper `tomGSvg(w,h,label,body)`
  emitting `<svg xmlns viewBox="0 0 w h" role="img" aria-label="${label}">`; `tomGTxt(x,y,s,size=13,color,anchor='middle',weight='600')`; `tomGLine`, `tomGRect`, `tomGCirc`, `tomGDot`, `tomGPoly`, `tomGArrow` (arrowhead polygon), `tomGBadge(cx,cy,label)` = circle r 11 panel fill ink stroke + 10.5-size dark digit (amendment-16 badge law), `tomGPill(cx,cy,s,size=12)` with width computed `ceil(len*size*0.62+24)`, `tomGHalo(...)` = text with paint-order stroke white halo (use whenever text crosses a line).

## THE FRAMING (the no-duplication contract — write it honestly in the opening)
The GATE 2026 ME register names this fluid-machinery line INSIDE theory of
machines. The sibling book fluid-mechanics is planned (not yet written) and will
own the control-volume derivations. THIS lesson reads the machines as VELOCITY-
STORY MACHINES: the velocity triangle at a turbine bucket IS the relative-velocity
polygon of lesson 2.2 with the BLADE frame replacing the link frame (V absolute =
V relative + u blade point — the same vector subtraction); the reciprocating
pump's piston ride IS the slider-crank of ch.1 with discharge read from the piston
law; the rotary pump's displacement is the positive-displacement cousin. The
chapter's honest capstone: the same relative-velocity arithmetic, three machine
costumes. No control volumes, no Bernoulli derivations — velocity triangles and
piston kinematics only.

## TEACHING ARC (write 10-14 body sections; ≥ 6,000 counted words)
1. Opening: two graphical roads measured the four-bar and the slider-crank; now
   the same polygon arithmetic leaves the plane linkage for the machines the
   exam register names — the framing paragraph above, then the promise: one
   arithmetic, three costumes (impulse turbine, propeller turbine, pump).
2. THE VELOCITY TRIANGLE as the general polygon: at a moving bucket the water's
   absolute velocity V splits into the blade speed u (the bucket point's velocity)
   and the relative velocity Vr: V = u + Vr (vector), drawn as the classic inlet
   triangle. Derivation-style block tying it to vBA = vB − vA of lesson 2.2.
3. THE PELTON REGISTER (impulse, worked end to end — our carried register):
   head H 120 m, coefficient Cv 0.98 → jet speed V1 = Cv·√(2gH):
   √(2gH) = 48.5221599 m/s, V1 = 47.5517167 m/s; bucket speed u = 0.46·V1 =
   21.8737897 m/s (the 0.46 design choice near but below the ideal half — honest
   friction trade); inlet relative Vr1 = V1 − u = 25.6779270 m/s (the jet rides
   INTO the bucket at V1, the bucket recedes at u); outlet: friction coefficient
   k 0.85 → Vr2 = 0.85·Vr1 = 21.8262380 m/s, bucket turns the flow 15° short of
   a full u-turn → outlet whirl Vw2 = u − Vr2·cos15° = 0.7912627 m/s; the
   hydraulic efficiency η_h = 2u(V1 − Vw2)/V1² = 0.9046912; the IDEAL u-turn
   read η = 4u(V1−u)/V1² = 0.9936 — the 0.089 gap is the honest friction +
   deviation price. Water power per jet ρgQH = 176.58 kW (Q 0.15 m³/s per jet),
   TWO jets → water power both jets 351.16 kW, shaft power = η_h × 351.16 =
   319.5007293 kW. Runner diameter D = 60u/(πN) = 0.6962644 m at N 600 rpm; jet
   diameter d = √(4Q/(πV1)) = 0.0633749 m; jet ratio m = D/d = 10.9864294 (the
   efficient band). BODY FIGURES: the inlet triangle to scale (V1, u, Vr1) + the
   outlet triangle (Vr2 at 15°, the whirl read) + the η curve shape 4ρ(1−ρ) with
   ρ = u/V1 = 0.46 marked and the ideal-η point at 0.5.
4. Specific speed and the census: Ns = N√P/H^1.25 (N rpm, P kW, H m) — the
   metric census strip: Pelton/impulse < 60, Francis 60-400, propeller/Kaplan
   300-1200 (the Thermopedia bands; the textbook single-jet sub-range named as
   indicative inside the impulse band). Why impulse lives at high head/low flow
   and propeller at low head/high flow — the census is a DESIGN MAP, not a
   ranking. BODY FIGURE: the census strip.
5. THE KAPLAN REGISTER (propeller, worked end to end — our carried register):
   N 120 rpm, P 10,000 kW, H 12 m, η_o 0.90. Specific speed Ns = N√P/H^1.25:
   12^1.25 = 22.3345166, Ns = 537.2849659 — inside the propeller band 300-1200
   (the census read CONFIRMS the machine choice). Flow Q = P/(ρgHη_o) =
   94.3859252 m³/s; runner diameter from the axial-flow area with boss ratio
   0.4: D = √(Q/((π/4)(1−0.4²)·Vf)) = 5.3491408 m at Vf 5 m/s; tip speed
   u_tip = πDN/60 = 33.6096431 m/s. The INLET TRIANGLE at the tip with guide-vane
   angle α 30°: whirl Vw1 = Vf/tan30° = 8.6602540 m/s; relative whirl component
   u − Vw1 = 24.9493891; relative speed Vr1 = 25.4454714 m/s; the blade inlet
   angle β1 = asin(Vf/Vr1) = 11.3322821° — THE BLADE-TWIST STORY: the boss has a
   smaller u than the tip, so the blade must TWIST from hub to tip to keep every
   section at its own best inlet angle; that is WHY Kaplan blades are Adjustable
   and twisted. Euler work per kg u·Vw1 = 291.0680476 J/kg. BODY FIGURE: the
   Kaplan inlet triangle at the tip (Vf, Vw1, Vr1, β1, α marked).
6. THE RECIPROCATING PUMP REGISTER (the ch.1 slider-crank RE-COSTUMED): bore
   100 mm, stroke 100 mm (= 2r EXACT — the ch.1 identity with r 50), crank at
   N 40 rpm → pump ω = 4.1887902 rad/s. Area A = (π/4)d² = 0.0078540 m²;
   theoretical discharge Q_th = A·L·N/60 = 0.0005236 m³/s = 0.5235988 L/s;
   with Cd 0.97 the actual Q_act = 0.5078908 L/s; SLIP = 1 − Cd = 3% EXACT.
   The piston velocity at 90° crank: v = ωr = 0.2094395 m/s (the rod term is
   ZERO at 90° — the exact law re-read from ch.1 — the peak speed); mean piston
   speed 2LN/60 = 0.1333333 m/s; peak/mean = π/2 EXACT (the SHM identity).
   Double-acting read: rod area a = 0.0000785 m²; Q_th(DA) = (2A − a)LN/60 =
   1.0419616 L/s; the ratio 2 − a/A = 1.99 EXACT. BODY FIGURE: the piston-
   discharge deck (the slider-crank costume + the instantaneous-displacement
   read at the three stations 0°/90°/180°).
7. THE ROTARY (GEAR) PUMP register (the positive-displacement cousin):
   displacement 16 cm³/rev at 1450 rpm → Q_th = 16 × 1450/60 = 386.7 cm³/s =
   23.2 L/min; η_vol 0.95 → Q_act 22.04 L/min; the 5% volumetric loss is the
   rotary cousin's "slip" — back-leak through the clearances instead of valve
   imperfect filling. Short honest contrast paragraph: positive displacement
   (recip + rotary) vs dynamic (turbines) — the velocity story each tells.
8. The wrap-up: one arithmetic, three costumes — table comparing the three
   registers (the vector law each uses, the efficiency each reports, the band
   each lives in); the look-ahead to ch.3 (acceleration analysis) where the
   polygons grow a second ring.
9. Terms block (6-8), formula block(s) (V = u + Vr; Ns = N√P/H^1.25;
   Q_th = ALN/60; slip = 1 − Cd), quiz + exercises per contract below.

## PINNED WITNESS NUMBERS (USE EXACTLY; engine truth from pin_check_tm2.py 110/110)
Pelton: √(2gH) 48.5221599; V1 47.5517167; u 21.8737897; Vr1 25.6779270;
Vr2 21.8262380; Vw2 0.7912627; η_h 0.9046912; ideal η 0.9936; D 0.6962644 m;
d 0.0633749 m; m 10.9864294; water power per jet 176.58 kW; both jets 351.16 kW
water, shaft 319.5007293 kW; Q 0.15 m³/s per jet × 2; N 600 rpm.
Kaplan: 12^1.25 22.3345166; Ns 537.2849659; Q 94.3859252 m³/s; D 5.3491408 m;
u_tip 33.6096431; Vw1 8.6602540; u − Vw1 24.9493891; Vr1 25.4454714;
β1 11.3322821°; Euler work 291.0680476 J/kg; α 30°; boss 0.4; Vf 5.
Pump: A 0.0078540 m²; Q_th 0.0005236 m³/s = 0.5235988 L/s; Q_act 0.5078908;
slip 3% EXACT; a 0.0000785 m²; Q_th(DA) 1.0419616 L/s; 2 − a/A 1.99 EXACT;
pump ω 4.1887902; v(90°) 0.2094395; mean 0.1333333; peak/mean π/2 EXACT.
Gear pump: 16 cm³/rev × 1450 rpm → 23.2 L/min; Q_act 22.04 L/min; loss 5%.
Census bands: Pelton < 60, Francis 60-400, Kaplan/propeller 300-1200 (metric).

## FIGURE CONTRACT (≥ 6 body + ≥ 2 solution figures; all code-computed SVG)
Body: (1) Pelton inlet triangle to scale (V1, u, Vr1); (2) Pelton outlet triangle
(Vr2 at the 15° deviation, the small residual whirl labelled); (3) the η curve
shape 4ρ(1−ρ) drawn as a smooth curve with the ρ 0.46 register dot + the ideal-η
point at ρ 0.5; (4) the Kaplan inlet triangle at the tip (Vf vertical, Vw1 whirl,
Vr1 relative, β1 at the blade, α at the guide vane); (5) the specific-speed
census strip (three bands Pelton/Francis/Kaplan with our two registers' dots
placed); (6) the pump piston-discharge deck (slider-crank costume + the 0°/90°/
180° stations). Solution figures: (a) the Pelton η-honesty strip (ideal 0.9936
vs actual 0.9047 with the friction+deviation gap labelled); (b) the pump slip
ladder (Q_th → Cd → Q_act → slip% steps).
Each figure: code-computed coordinates from the pinned numbers, role="img" +
aria-label, explicit viewBox, dark-safe, NO text overlaps (generous spacing; halo
text when crossing lines), NO caret ^ (Unicode superscripts: m s⁻¹, m³/s, cm³;
inside SVG plain words fine), NO raw $ in SVG text, labels ≥ 10, badge digits
≥ 10.5 dark-on-light. Caption under every figure; prose must REFERENCE each figure.

## QUIZ CONTRACT (5 items; seated key [2,4,0,0,1] — item i's correct option index)
5 options each, one clearly best answer at the seated index, distractors teaching
real misreadings (u/V1 optimum confusion, band misplacement, slip sign errors,
double-acting arithmetic slips), explain ≥ 60 chars each. Title 'Check yourself'.
Keys: item1 answer 2, item2 answer 4, item3 answer 0, item4 answer 0, item5 answer 1.

## EXERCISES CONTRACT (kind: 'exercises'; 6 sets L1..L6; census EXACTLY 3/3/2/2/1/1)
Levels L1-L6 (recall → design). Every question: q + solution (string[] steps, the
Cengage chain: one move per line, connectives Split/Take/Check/Now,/So,/Hence) +
answer. ≥ 2 questions carry solution figures (from the 2-figure contract). Use the
three carried registers; any new exercise number must be simple arithmetic/ratio
derivable from the pinned numbers and stated honestly in the solution (scale the
head, change the speed and recompute with the same formulas — the formulas are
engine truth; do not invent raw geometric reads you cannot compute).

## LAW (absolute)
- STUDY-NEVER-REPRODUCE: no book sentence/figure/example copied; your exposition
  and drawings are OUR OWN from OUR registers (the physical laws and band numbers
  are public domain science — the exposition, registers and figures are ours).
- No caret ^ anywhere outside $...$ KaTeX; no raw $ in SVG text; no Markdown
  symbols in prose; superscripts as Unicode (m s⁻¹, m³/s, cm³) or $...$ (write
  H^1.25 as KaTeX $H^{1.25}$ or the Unicode H¹·²⁵).
- Word floor ≥ 6,000 counted words (honest prose; derivations/solutions count).
- TypeScript must compile: strict types, no any, template literals for SVG.
- Return (in your final message): the file path + word count + figure census
  (body/solution) + confirmation the quiz keys match the seated contract.
