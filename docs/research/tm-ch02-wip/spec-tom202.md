# SPEC tom202 — seat 2.2 'Velocity Images and Worked Mechanisms' (ENG RUN 39)

You are ONE authoring agent of the LockIn engineering swarm. Your SINGLE deliverable:
the complete TypeScript lesson part file

`/home/z/my-project/lock-in/docs/research/tm-ch02-wip/part-tom202.ts`

Do NOT touch any other file. Do NOT run git. Write the file to disk EARLY and OFTEN
(staged: (1) header + helper family + figure functions; (2) body blocks; (3) quiz +
exercises) so a partial stage still parses as TypeScript. Finish all three stages.

## THE LESSON IDENTITY (verbatim)
- export const lessonTom202: Lesson = { ... }  (also `export default lessonTom202`)
- import type { Block, Lesson } from '../../../src/data/library/types'
- id: 'tom-velocity-images-worked-mechanisms'  (kebab-case, stable forever)
- number: '2.2'   title: 'Velocity Images and Worked Mechanisms'
- concepts: 6-8 chips (relative velocity, velocity polygon, pole, Mehmke velocity
  image, image division law, angular-velocity sense, two-methods-one-answer)
- objectives: 5-6 reader capabilities
- prerequisites: ['tom-instantaneous-centre-method']
- sources: ['khurmi-gupta-theory-of-machines-ch06-ch07', 'metu-ocw-me301-velocity']
- helper family letter **tomF** with palette const **c202** and font const **f202**
  (your file's private names; another seat uses tomE/tomG — never reuse tomA..tomD):
  const c202 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
  const f202 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
  Helper set (clone this exact shape, renaming): svg wrapper `tomFSvg(w,h,label,body)`
  emitting `<svg xmlns viewBox="0 0 w h" role="img" aria-label="${label}">`; `tomFTxt(x,y,s,size=13,color,anchor='middle',weight='600')`; `tomFLine`, `tomFRect`, `tomFCirc`, `tomFDot`, `tomFPoly`, `tomFArrow` (arrowhead polygon), `tomFBadge(cx,cy,label)` = circle r 11 panel fill ink stroke + 10.5-size dark digit (amendment-16 badge law), `tomFPill(cx,cy,s,size=12)` with width computed `ceil(len*size*0.62+24)`, `tomFHalo(...)` = text with paint-order stroke white halo (use whenever text crosses a line).

## TEACHING ARC (write 10-14 body sections; ≥ 6,000 counted words)
1. Opening: last lesson measured velocity through the virtual centre; this lesson
   measures it through VECTOR SUBTRACTION — the relative-velocity method that
   works for ANY configuration (the honest scoping the IC method cannot claim).
   Promise the chapter's best witness: the SAME two machines give the SAME numbers
   by both roads — two methods, one answer.
2. Relative velocity of two points on ONE rigid link: the link is rigid so the
   distance AB never changes → no relative motion ALONG the link → vBA is ALWAYS
   ⟂ AB and vBA = ω·AB. Derivation block (rigidity ⇒ the along-link component
   vanishes) + the principle DECK figure.
3. The polygon pipeline: pole o; oa ∥ vA (absolute); through a draw the ⟂ AB
   line for vBA; through o draw the line ∥ vB's known direction; intersection b
   closes the polygon; ob = vB; ab = the velocity IMAGE of link AB;
   ω_AB = ab/AB with the SENSE read from which way the vector turns the link.
   One formula/derivation block + a construction-recipe list block.
4. THE MEHMKE VELOCITY IMAGE: the polygon triangle of a link's three points is
   SIMILAR to the link's own triangle, same lettering sense, at scale ω —
   |bc|/|BC| = |bo|/|BI| = |co|/|CI| = ω (three reads, one number). State it,
   prove it in one derivation (each side of abc is ω× the corresponding side of
   BCI), and give the image-division law for intermediate points: a point C on
   link AB divides the vector ab as C divides AB — ac/ab = AC/AB. BODY FIGURE:
   the polygon triangle b,c,o drawn beside the link triangle B,C,I13 marked
   similar (the similarity at scale ω3 for the carried four-bar).
5. WORKED EXAMPLE A — the carried workshop four-bar polygon (ground AD 150 mm,
   crank AB 60, coupler BC 120, rocker CD 100; θ = 60°; crank 120 rpm):
   ω2 = 12.5663706 rad/s; vB = 0.7539822 m/s, vector (−0.6529678, 0.3769911);
   solve the polygon: ω3 = −3.8430951 rad/s (CLOCKWISE), ω4 = +4.7249668 rad/s;
   vC = 0.4724967 m/s; |vC/B| = ω3·BC = 0.4611714 m/s. Present with the to-scale
   POLYGON BODY FIGURE (pole o, vectors ob/oc labelled with magnitudes). THE
   TWO-METHODS WITNESS called out in prose: the IC lesson read ω3 3.8430951 and
   ω4 4.7249668 — magnitudes machine-equal (sign = sense convention).
6. The coupler midpoint image: E the midpoint of BC → vE divides bc in the same
   ratio → vE = 0.5854070 m/s with the image ratio |vE−vB|/|vC−vB| = 0.5 EXACT.
   BODY FIGURE: the polygon with the midpoint construction (parallel-line read).
7. WORKED EXAMPLE B — the carried engine slider-crank polygon (r 50, l 200,
   λ 0.25, θ = 60°, ω 20 rad/s): vB vector (−0.8660254, 0.5), |vB| 1.0 EXACT;
   ba ⟂ rod; oa along the stroke line; solve: ω_rod = −2.5607376 rad/s
   (clockwise; magnitude machine-EQUAL to the IC road 2.5607376); vA = −0.9769086
   m/s (toward the inner dead centre; magnitude machine-EQUAL). POLYGON BODY
   FIGURE to scale. Callout: polygon road agrees with the IC road AND with the
   analytic piston-law road at machine precision — three roads, one answer.
8. The rod midpoint image: E the midpoint of the rod → vE = −0.9214670 x +
   0.25 y components, |vE| = 0.9547782 m/s, image ratio 0.5 EXACT. BODY FIGURE.
9. Sense-reading discipline: how to READ clockwise/anticlockwise from the polygon
   (the vector ab rotating B about A); why signs differ between the IC ratio road
   and the polygon road while magnitudes agree; a short honest callout on
   convention (our convention: anticlockwise positive).
10. The analytic third road (honest naming): loop-closure + Cramer's rule gives
    the same numbers without drawing — the book keeps the two graphical roads as
    the spine and names the analytical road as the machine's own check (one
    callout, no heavy matrices; the worked piston-law read already served it).
11. Terms block (6-8), formula block(s) (vBA = ω·AB ⟂ AB; ac/ab = AC/AB;
    |bc|/|BC| = ω), quiz + exercises per contract below. Close with the
    look-ahead: lesson 2.3 carries the same relative-velocity arithmetic to
    turbine buckets and pump pistons — the velocity triangle is a polygon with
    the blade frame replacing the link frame.

## PINNED WITNESS NUMBERS (USE EXACTLY; engine truth from pin_check_tm2.py 110/110)
Four-bar polygon: vB vector (−0.6529678, 0.3769911); ω3 −3.8430951 (clockwise);
ω4 +4.7249668; vC 0.4724967; |vC/B| 0.4611714; Mehmke reads |bc|/|BC| = |bo|/|BI13|
= |co|/|CI13| = 3.8430951 (three reads, one number); midpoint vE 0.5854070 m/s,
image ratio 0.5 EXACT. IC-road agreement: ω3 3.8430951, ω4 4.7249668.
Slider-crank polygon: vB vector (−0.8660254, 0.5); ω_rod −2.5607376 (clockwise);
vA −0.9769086 (toward IDC); rod midpoint |vE| 0.9547782 m/s (components
−0.9214670 x + 0.25 y), image ratio 0.5 EXACT; IC-road agreement 2.5607376 /
0.9769086. Configuration coordinates for the machine drawings (reuse from ch.2's
banked ground): four-bar B(30, 51.9615242), C(140.1751063, 99.5161869),
I13 (128.0957029, 221.8682657); slider-crank B(25, 43.3012702), A(220.2562419, 0).

## FIGURE CONTRACT (≥ 6 body + ≥ 2 solution figures; all code-computed SVG)
Body: (1) the four-bar velocity polygon to scale (pole o, ob/oc with magnitudes
labelled, the closure construction lines dashed); (2) the vBA ⟂ AB principle deck
(three mini-panels: rigid link, the along-link cancellation, the ⟂ read);
(3) the Mehmke image triangle deck (polygon b,c,o ~ link B,C,I13, similarity
marked, scale ω3 read three ways); (4) the image-division read for the midpoint
(the parallel-line construction); (5) the slider-crank polygon to scale (ob = 1.0
m/s ⟂ crank, ba ⟂ rod, oa along stroke, vA on the stroke line); (6) the rod
midpoint image deck (the components + the ratio 0.5 read).
Solution figures: (a) the two-methods-one-answer strip (IC vs polygon columns
landing on the same ω3/ω4 numbers); (b) the polygon-construction recipe strip
(pole → absolute vector → ⟂ lines → closure → read sense).
Each figure: code-computed coordinates, role="img" + aria-label, explicit viewBox,
dark-safe, NO text overlaps (generous spacing; halo when crossing lines), NO caret
^ (Unicode superscripts only; inside SVG plain words like omega3 fine), NO raw $
in SVG text, labels ≥ 10, badge digits ≥ 10.5 dark-on-light. Caption under every
figure; surrounding prose must REFERENCE each figure.

## QUIZ CONTRACT (5 items; seated key [4,4,2,3,1] — item i's correct option index)
5 options each, one clearly best answer at the seated index, distractors teaching
real misreadings (along-link component myth, similar-triangle sense flip, pole
convention mix-ups, magnitude-vs-sense confusion), explain ≥ 60 chars each.
Title 'Check yourself'. Keys: item1 answer 4, item2 answer 4, item3 answer 2,
item4 answer 3, item5 answer 1.

## EXERCISES CONTRACT (kind: 'exercises'; 6 sets L1..L6; census EXACTLY 3/3/2/2/1/1)
Levels L1-L6 (recall → design). Every question: q + solution (string[] steps, the
Cengage chain: one move per line, connectives Split/Take/Check/Now,/So,/Hence) +
answer. ≥ 2 questions carry solution figures (from the 2-figure contract). Use the
carried registers (four-bar 150/60/120/100 @120 rpm at θ 60°; slider-crank 50/200
@20 rad/s at θ 60°) plus small new registers you invent — any new number must be
simple arithmetic/ratio derivable from the pinned numbers stated honestly in the
solution (ratio laws, midpoint divisions, scale factors are safe; do not invent
raw geometric reads you cannot compute).

## LAW (absolute)
- STUDY-NEVER-REPRODUCE: no book sentence/figure/example copied; your exposition
  and drawings are OUR OWN from OUR registers (Mehmke's name and the theorem are
  public domain mathematics — the EXPOSITION is ours).
- No caret ^ anywhere outside $...$ KaTeX; no raw $ in SVG text; no Markdown
  symbols in prose; superscripts as Unicode (m s⁻¹, rad/s, 10²) or $...$.
- Word floor ≥ 6,000 counted words (honest prose; derivations/solutions count).
- TypeScript must compile: strict types, no any, template literals for SVG.
- Return (in your final message): the file path + word count + figure census
  (body/solution) + confirmation the quiz keys match the seated contract.
