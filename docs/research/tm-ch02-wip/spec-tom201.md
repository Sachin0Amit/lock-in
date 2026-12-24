# SPEC tom201 — seat 2.1 'The Instantaneous-Centre Method' (ENG RUN 39)

You are ONE authoring agent of the LockIn engineering swarm. Your SINGLE deliverable:
the complete TypeScript lesson part file

`/home/z/my-project/lock-in/docs/research/tm-ch02-wip/part-tom201.ts`

Do NOT touch any other file. Do NOT run git. Write the file to disk EARLY and OFTEN
(staged: (1) header + helper family + figure functions; (2) body blocks; (3) quiz +
exercises) so a partial stage still parses as TypeScript. Finish all three stages.

## THE LESSON IDENTITY (verbatim)
- export const lessonTom201: Lesson = { ... }  (also `export default lessonTom201`)
- import type { Block, Lesson } from '../../../src/data/library/types'
- id: 'tom-instantaneous-centre-method'  (kebab-case, stable forever)
- number: '2.1'   title: 'The Instantaneous-Centre Method'
- concepts: 6-8 chips (instantaneous centre, virtual centre, Kennedy's theorem,
  primary/secondary centres, circle diagram, velocity read v = ω·r)
- objectives: 5-6 reader capabilities
- prerequisites: ['tom-four-bar-family-grashof-law']
- sources: ['khurmi-gupta-theory-of-machines-ch06-ch07', 'metu-ocw-me301-velocity']
- helper family letter **tomE** with palette const **c201** and font const **f201**
  (your file's private names; another seat uses tomF/tomG — never reuse tomA..tomD):
  const c201 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
  const f201 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
  Helper set (clone this exact shape, renaming): svg wrapper `tomESvg(w,h,label,body)`
  emitting `<svg xmlns viewBox="0 0 w h" role="img" aria-label="${label}">`; `tomETxt(x,y,s,size=13,color,anchor='middle',weight='600')`; `tomELine`, `tomERect`, `tomECirc`, `tomEDot`, `tomEPoly`, `tomEArrow` (arrowhead polygon), `tomEBadge(cx,cy,label)` = circle r 11 panel fill ink stroke + 10.5-size dark digit (amendment-16 badge law), `tomEPill(cx,cy,s,size=12)` with width computed `ceil(len*size*0.62+24)`, `tomEHalo(...)` = text with paint-order stroke white halo (use whenever text crosses a line).

## TEACHING ARC (write 10-14 body sections; ≥ 6,000 counted words)
1. Opening: the previous chapter classified mechanisms; this one MEASURES them —
   pose the workshop four-bar question (crank at 120 rpm, where does the rocker go
   and how fast?) and promise two independent graphical roads (IC method this
   lesson, relative-velocity method next lesson) landing on ONE answer.
2. Plane displacement as rotation: any rigid link in plane motion is, at any
   instant, rotating about SOME point — the instantaneous (virtual) centre. The
   point need not lie ON the link (it may sit outside the drawing — a teaching
   moment later). Derive the velocity read: v = ω · (distance to I), direction ⟂
   to the join, with a small derivation block (two points A, B on a rigid link;
   AI ⟂ vA, BI ⟂ vB; the intersection is I; resolution along AB gives
   vA cos α = vB cos β; Lami-style ratio AI/BI; hence vA/AI = vB/BI = ω).
3. The counting law N = n(n−1)/2 — pair-counting argument, then the census strip
   figure (n 3 → 3, n 4 → 6, n 6 → 15). TABLE of the four-bar's six centres.
4. The three centre types: FIXED (stays put every configuration — pin at frame),
   PERMANENT (rides the mechanism but stays at its pin), NEITHER (configuration-
   dependent); primary = fixed + permanent, secondary = neither. Deck figure.
5. Location rules deck: pin joint → at the pin axis; pure rolling → at the contact
   point; sliding → on the common normal at the contact, THREE cases — straight
   surface → at infinity along the normal (ALL slider points share one velocity);
   curved surface → at the centre of curvature for that configuration; circular
   path of constant radius → at the circle's centre for ALL configurations.
   This is 1 BODY FIGURE (a 6-cell rules deck).
6. Kennedy's three-centres-in-line theorem: statement + the proof WALK (read the
   shared velocity of Ibc: as a point of B it moves ⟂ Iab-Ibc, as a point of C it
   moves ⟂ Iac-Ibc; both hold only when Ibc lies ON the line Iab-Iac) as a
   derivation block + the proof deck figure.
7. The circle-diagram pipeline: n points on a circle, solid chords = known centres,
   each unknown centre completes two adjacent triangles (I13 from triangles 123 +
   341: intersection of I12-I23 produced and I14-I34 produced; I24 from 234 + 124:
   intersection of I23-I34 and I12-I14). Include the circle diagram as a figure or
   inside the worked four-bar figure (you have 6+ body figures; make it one).
8. WORKED EXAMPLE A — the carried workshop four-bar at θ = 60° (ground AD 150 mm
   along +x, crank AB 60, coupler BC 120, rocker CD 100, crank 120 rpm):
   ω2 = 12.5663706 rad/s; vB = ω2·AB = 0.7539822 m/s (⟂ AB). Locate ALL SIX centres
   (I12 at A, I14 at D, I23 at B, I34 at C fixed pins + secondary I13, I24):
   I13 = line AB × line DC = (128.0957029, 221.8682657) mm; I24 = line BC × line AD
   = (−90.3849660, 0) — BEHIND A, outside the drawing (the honest teaching moment);
   reads I13B = 196.1914059, I13C = 122.9469120; ω3 = vB/I13B = 3.8430951 rad/s;
   vC = ω3·I13C = 0.4724967 m/s; ω4 = vC/CD = 4.7249668 rad/s. Big to-scale BODY
   FIGURE with all six centres, the two Kennedy crossing lines, coordinates not to
   scale-faked but code-computed (use the exact coordinates above).
9. The I24 ratio road as a CROSS-CHECK: v(I24) = ω2·I24A = 12.5663706 × 90.3849660
   mm = 1.1358110 m/s and = ω4·I24D = 4.7249668 × 240.3849660 mm = 1.1358110 m/s —
   machine-precision AGREE; hence ω4 = ω2·I24A/I24D = 4.7249668. Present as a
   worked example or a check-table row (the two-road honesty the book prizes).
10. WORKED EXAMPLE B — the carried engine slider-crank at θ = 60° (r 50 mm,
    l 200 mm, λ 0.25, ω 20 rad/s): B = (25, 43.3012702); rod angle φ = 12.5039166°;
    piston pin A = (220.2562419, 0) on the stroke line; the straight-slider rule
    puts I14 AT INFINITY along the stroke line; I13 = crank line × vertical through
    A = (220.2562419, 381.4950017); I13B = 390.5124838, I13A = 381.4950017;
    vB = ω·r = 1.0 m/s EXACT; vA = vB·I13A/I13B = 0.9769086 m/s; ω_rod = vB/I13B =
    2.5607376 rad/s. THE TWO-ROADS WITNESS: the analytic road d(x)/dθ of the exact
    piston law × ω gives 0.9769086 m/s — machine-precision agree. BODY FIGURE of
    this read (crank + rod + piston, I14-at-infinity rays drawn as parallel
    perpendiculars, I13 on the vertical through A).
11. Angular-velocity ratio theorem paragraph: ωx/ωy = (distance of Ixy from the
    centres of x and y) — the general read behind step 9's ratio road; one formula
    block. Honest scoping callout: the IC method is FAST but needs the
    configuration drawn to scale (the reference book's own honest note, re-worded);
    the relative-velocity method of the next lesson works for any configuration.
12. Terms block (6-8 terms), formula block(s) (N = n(n−1)/2; v = ω·r; the ratio
    theorem), quiz + exercises per contract below. Close with a look-ahead: next
    lesson the same numbers fall out of velocity polygons + the Mehmke image.

## PINNED WITNESS NUMBERS (USE EXACTLY; every number below is engine truth
## from scripts/pin_check_tm2.py 110/110 — never round differently, never invent)
Four-bar θ=60°: B(30, 51.9615242); C(140.1751063, 99.5161869); BD 130.7669683;
I13 (128.0957029, 221.8682657); I24 (−90.3849660, 0); I13B 196.1914059;
I13C 122.9469120; I24A 90.3849660; I24D 240.3849660; ω2 12.5663706 rad/s;
vB 0.7539822 m/s; ω3 3.8430951 rad/s; vC 0.4724967 m/s; ω4 4.7249668 rad/s;
v(I24) 1.1358110 m/s (both roads agree).
Slider-crank θ=60°, ω 20: B(25, 43.3012702); φ 12.5039166°; xA 220.2562419 mm;
I13 (220.2562419, 381.4950017); I13B 390.5124838; I13A 381.4950017; vB 1.0 EXACT;
vA 0.9769086 m/s; ω_rod 2.5607376 rad/s; analytic road 0.9769086.
Census: n 3 → 3, n 4 → 6, n 6 → 15; four-bar 6 centres = 4 primary (I12, I14,
I23, I34) + 2 secondary (I13, I24).

## FIGURE CONTRACT (≥ 6 body + ≥ 2 solution figures; all code-computed SVG)
Body: (1) four-bar to scale at θ=60° with ALL SIX centres + the two Kennedy lines;
(2) the N = n(n−1)/2 counting strip (three panels n3/n4/n6);
(3) the three-centre-types deck (fixed/permanent/neither, primary vs secondary);
(4) the location-rules deck (pin/rolling/sliding × 3 incl. the infinity case);
(5) the Kennedy proof deck (three bodies, the two perpendicularity demands);
(6) the slider-crank IC read (I14 at infinity — parallel rays; I13 on the vertical).
Solution figures (inside exercise solutions): (a) a circle-diagram deck (the two
triangle completions); (b) the I24 ratio-road strip (the two readings agreeing).
Each figure: code-computed coordinates from the pinned numbers, role="img" +
aria-label, explicit viewBox, dark-safe (the figure card stays cream in dark mode),
NO text overlaps (generous spacing; halo text when crossing lines), NO caret ^
(Unicode superscripts only; inside SVG plain words like omega3 are fine), NO raw $
signs in SVG text, labels ≥ 10 for axis/read-outs, badge digits ≥ 10.5
dark-on-light. Caption under every figure; the surrounding prose must REFERENCE
each figure.

## QUIZ CONTRACT (5 items; seated key [3,1,4,3,2] — item i's correct option index)
5 options each, one clearly best answer at the seated index, distractors teaching
real misreadings, explain ≥ 60 chars each (name the defeated options honestly).
Title 'Check yourself'. Keys: item1 answer 3, item2 answer 1, item3 answer 4,
item4 answer 3, item5 answer 2.

## EXERCISES CONTRACT (kind: 'exercises'; 6 sets L1..L6; census EXACTLY 3/3/2/2/1/1)
Levels L1-L6 (recall → design). Every question: q + solution (string[] steps, the
Cengage chain: one move per line, connectives Split/Take/Check/Now,/So,/Hence) +
answer (the terminal result line). ≥ 2 questions carry solution figures (from the
2-figure contract). Use the carried registers (four-bar 150/60/120/100 @120 rpm,
slider-crank 50/200 @20 rad/s) plus small new registers you invent — but ANY new
number must be simple arithmetic derivable from the pinned base numbers (state the
arithmetic honestly in the solution; do not invent geometric reads you cannot
compute — scale factors and ratio laws are safe, raw coordinate reads are not).

## LAW (absolute)
- STUDY-NEVER-REPRODUCE: no book sentence/figure/example copied; your exposition
  and drawings are OUR OWN from OUR registers.
- No caret ^ anywhere outside $...$ KaTeX; no raw $ in SVG text; no Markdown
  symbols in prose; superscripts as Unicode (m s⁻¹, cm³, 10²) or $...$.
- Word floor ≥ 6,000 counted words (honest prose; derivations/solutions count).
- TypeScript must compile: strict types, no any, template literals for SVG.
- Return (in your final message): the file path + word count + figure census
  (body/solution) + confirmation the quiz keys match the seated contract.
