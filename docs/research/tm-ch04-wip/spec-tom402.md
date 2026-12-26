# SPEC tom402 — seat 4.2 'Constructing the Cam Profile' (ENG RUN 44)

You are ONE authoring agent of the LockIn engineering swarm. Your SINGLE deliverable:
the complete TypeScript lesson part file

`/home/z/my-project/lock-in/docs/research/tm-ch04-wip/part-tom402.ts`

Do NOT touch any other file. Do NOT run git. Write the file to disk EARLY and OFTEN
(staged: (1) header + helper family + figure functions; (2) body blocks; (3) quiz +
exercises) so a partial stage still parses as TypeScript. Finish all three stages.

## THE LESSON IDENTITY (verbatim)
- export const lessonTom402: Lesson = { ... }  (also `export default lessonTom402`)
- import type { Block, Lesson } from '../../../src/data/library/types'
- id: 'tom-cam-profile-construction'  (kebab-case, stable forever)
- number: '4.2'   title: 'Constructing the Cam Profile'
- concepts: 6-8 chips (inversion of the cam train, pitch curve, working profile,
  roller envelope, prime circle, base circle, trace point, knife-edge and flat-face
  variants)
- objectives: 5-6 reader capabilities
- prerequisites: ['tom-cam-displacement-diagrams']
- sources: ['khurmi-gupta-theory-of-machines-ch20-cams', 'metu-ocw-me301-cam-size']
- helper family letter **tomM** with palette const **c402** and font const **f402**
  (your file's private names; other seats use tomL/tomN — never reuse tomA..tomK):
  const c402 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
  const f402 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
  Helper set (clone the ch.3 helper shape exactly, renaming): svg wrapper
  `tomMSvg(w,h,label,body)`; `tomMTxt(x,y,s,size=13,color,anchor='middle',weight='600')`;
  `tomMLine`, `tomMRect`, `tomMCirc`, `tomMDot`, `tomMPoly`, `tomMArrow`, `tomMBadge`,
  `tomMPill` (width `ceil(len*size*0.62+24)`), `tomMHalo` (white paint-order halo).

## TEACHING ARC (write 10-14 body sections; ≥ 6,000 counted words)
1. Opening: seat 4.1 wrote the contract (the program); this lesson draws the machine
   that HONOURS it. The central idea is INVERSION — kinematics' oldest trick (the
   book inverted slider-cranks in ch.1 and quick-returns in ch.3): fix the cam,
   rotate the follower axis backwards by the cam angle, and the drawing becomes a
   static construction.
2. The inversion arithmetic: at cam angle φ the follower axis has rotated −φ; the
   roller centre (the TRACE POINT) sits along that axis at r(φ) = prime + s(φ).
   For OUR central follower the axis passes through the cam centre, so the trace
   point is simply at polar (r(φ), φ) — the pitch curve is a polar plot of the
   displacement diagram. (The offset variant is named and DEFERRED to 4.3's lever
   work — one paragraph, honest.)
3. THE PITCH CURVE ON THE REGISTER: the carried program (SHM rise 120°, dwell 30°,
   uarm return 120°, dwell 90°) at every 15° station — the full radius table
   (C2a: 55.0 / 56.1418070 / 59.3933983 / 64.2597485 / 70.0 / 75.7402515 /
   80.6066017 / 83.8581930 / 85.0 / 85.0 / 85.0 / 84.0625 / 81.25 / 76.5625 /
   70.0 / 63.4375 / 58.75 / 55.9375 / 55.0 ...) — max 85 EXACT at the dwell
   shelf, min 55 EXACT. BODY FIGURE: the pitch curve drawn to scale with the
   prime circle (55) and the max ring (85) named.
4. THE ROLLER ENVELOPE: the working profile is the curve the roller touches —
   every roller circle must sit INSIDE the profile touching it. The construction:
   from each pitch point step INWARD along the pitch-curve NORMAL by the roller
   radius 15 mm. The normal direction from the polar tangent (the engine's
   recipe: tangent (r′cos φ − r sin φ, r′ sin φ + r cos φ), normal ⟂ tangent,
   inward = toward the centre side). BODY FIGURE: three roller circles at three
   stations with the inward normals drawn and one offset step legible.
5. THE WORKED PROFILE READS: profile radius at 15° = 41.3776986, at 30° =
   45.0716604; the DWELL-ARC IDENTITY (the lesson's cleanest witness): on both
   dwell shelves s = 0 and the pitch curve is the prime-circle arc, whose
   inward normal passes through the centre, so the profile radius = 55 − 15 =
   40 EXACT — the dwell arcs ARE the base circle (the engine pinned profile
   radius 40.0 at 0°/285°/330° and min-over-program 40.0). BODY FIGURE: the
   full working profile to scale (base circle 40, the dwell arcs seated on it,
   the nose at 70 = r_b + S, the two curves' 15 mm band visible).
6. THE TANGENCY WITNESS: distance from the roller centre (pitch point) to the
   profile point = 15 EXACT at every station (machine-checked at 30/90/180/240°
   and by construction everywhere) — the profile is the envelope, not an
   approximation. The stroke read: max profile radius 70 = r_b + S (the profile
   never exceeds prime minus roller).
7. THE VARIANTS: knife-edge (the trace point IS the contact, profile = pitch
   curve, min radius 55 — drawn honestly and rejected for wear), flat-face
   (the face tangent to the profile — the profile's slope at contact is
   constrained; named with the automobile-valve duty), offset (the axis at
   distance e — the construction gains the offset circle; deferred to 4.3
   where its pressure-angle price is paid). BODY FIGURE: the variant strip.
8. The construction recipe as the exam craft: (1) base + prime circles;
   (2) divide the cam angle at stations; (3) transfer s(φ) along each rotated
   axis; (4) draw the roller circles; (5) the profile as the inner envelope —
   each move tied to the figure.
9. The scale-and-check discipline: every drawn coordinate came from the engine;
   the drawing is the verification (the tangency witness); why hand-drawn exam
   profiles are judged on station fidelity and smoothness, not beauty.
10. Close with the look-ahead: the profile is drawn — but will the follower
    JAM? The force side enters through the PRESSURE ANGLE, next lesson's
    opening, and the same construction hands over the normals the pressure
    angle needs.

## PINNED WITNESS NUMBERS (USE EXACTLY; engine truth from pin_check_tm4.py
## 113/113 — never round differently, never invent)
Program radii (15° stations): 55.0 / 56.1418070 / 59.3933983 / 64.2597485 /
70.0 / 75.7402515 / 80.6066017 / 83.8581930 / 85.0 / 85.0 / 85.0 / 84.0625 /
81.25 / 76.5625 / 70.0 / 63.4375 / 58.75 / 55.9375 / 55.0 / 55.0 / 55.0 /
55.0 / 55.0 / 55.0; max pitch 85 EXACT, min 55 EXACT; profile radius at 15°
41.3776986, at 30° 45.0716604; profile radius at 0°/285°/330° = 40.0 (the
dwell-arc identity); min profile 40.0, max profile 70.0; tangency residual 0
EXACT at 30/90/180/240°; roller radius 15; base circle 40; prime circle 55;
knife-edge min radius 55; SHM/uarm station table from seat 4.1 (the s(φ)
values the stations transfer); N = 190.9859317 rpm; ω = 20 rad s⁻¹.

## FIGURE CONTRACT (≥ 6 body + ≥ 2 solution figures; all code-computed SVG)
Body: (1) the inversion idea (the cam fixed, the follower axis swinging −φ,
three roller poses drawn); (2) the pitch curve to scale with the prime and
max rings named; (3) the roller envelope construction (three roller circles,
the inward normals, one offset step legible); (4) the full working profile
to scale (base circle 40, dwell arcs seated, the nose 70, the pitch curve
outside it); (5) the profile-vs-pitch band strip (the 15 mm roller band
between the curves at the nose); (6) the five-move recipe strip.
Solution figures: (a) the variant comparison strip (knife-edge / roller /
flat-face on the same nose); (b) the station-fidelity deck (four stations'
drawn vs pinned reads).
Each figure: code-computed coordinates from the pinned numbers, role="img" +
aria-label, explicit viewBox, dark-safe, NO text overlaps (halo text when
crossing lines), NO caret ^ (Unicode superscripts), NO raw $ in SVG text,
labels ≥ 10, badge digits ≥ 10.5 dark-on-light. Caption under every figure;
the surrounding prose must REFERENCE each figure.

## QUIZ CONTRACT (5 items; seated key [4,3,4,0,2] — item i's correct option index)
5 options each, one clearly best answer at the seated index, distractors teaching
real misreadings (profile-vs-pitch confusion, base-vs-prime mixing, the offset
circle's role, the envelope direction), explain ≥ 60 chars each. Title
'Check yourself'.
Keys: item1 answer 3, item2 answer 4, item3 answer 0, item4 answer 2,
item5 answer 3.

## EXERCISES CONTRACT (kind: 'exercises'; 6 sets L1..L6; census EXACTLY 3/3/2/2/1/1)
Levels L1-L6 (recall → design). Every question: q + solution (string[] steps,
the Cengage chain: Split/Take/Check/Now,/So,/Hence — one move per line) + answer.
≥ 2 questions carry solution figures (from the 2-figure contract). Use the pinned
registers — ANY new number must be simple arithmetic derivable from the pinned
base numbers (station reads already pinned, radius sums/differences, the
r_b + S read, dwell-arc identities; do not invent raw geometric reads you
cannot compute — a new POSE needs the engine, so avoid it or scale honestly).

## LAW (absolute)
- STUDY-NEVER-REPRODUCE: no book sentence/figure/example copied; your exposition
  and drawings are OUR OWN from OUR registers.
- No caret ^ anywhere outside $...$ KaTeX; no raw $ in SVG text; no Markdown
  symbols in prose; superscripts as Unicode (m s⁻², rad s⁻¹, 10²) or $...$.
- Word floor ≥ 6,000 counted words (honest prose; derivations/solutions count).
- TypeScript must compile: strict types, no any, template literals for SVG.
- Return (in your final message): the file path + word count + figure census
  (body/solution) + confirmation the quiz keys match the seated contract.
