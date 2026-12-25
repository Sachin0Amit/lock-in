# SPEC tom301 — seat 3.1 'Acceleration Polygons' (ENG RUN 41)

You are ONE authoring agent of the LockIn engineering swarm. Your SINGLE deliverable:
the complete TypeScript lesson part file

`/home/z/my-project/lock-in/docs/research/tm-ch03-wip/part-tom301.ts`

Do NOT touch any other file. Do NOT run git. Write the file to disk EARLY and OFTEN
(staged: (1) header + helper family + figure functions; (2) body blocks; (3) quiz +
exercises) so a partial stage still parses as TypeScript. Finish all three stages.

## THE LESSON IDENTITY (verbatim)
- export const lessonTom301: Lesson = { ... }  (also `export default lessonTom301`)
- import type { Block, Lesson } from '../../../src/data/library/types'
- id: 'tom-acceleration-polygons'  (kebab-case, stable forever)
- number: '3.1'   title: 'Acceleration Polygons'
- concepts: 6-8 chips (acceleration polygon, radial/centripetal component, tangential
  component, acceleration image, angular acceleration read, two-component anatomy)
- objectives: 5-6 reader capabilities
- prerequisites: ['tom-velocity-images-worked-mechanisms']
- sources: ['khurmi-gupta-theory-of-machines-ch08-ch15', 'metu-ocw-me301-acceleration']
- helper family letter **tomH** with palette const **c301** and font const **f301**
  (your file's private names; other seats use tomI/tomJ/tomK — never reuse tomA..tomG):
  const c301 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
  const f301 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
  Helper set (clone the ch.2 helper shape exactly, renaming): svg wrapper
  `tomHSvg(w,h,label,body)` emitting `<svg xmlns viewBox="0 0 w h" role="img"
  aria-label="${label}">`; `tomHTxt(x,y,s,size=13,color,anchor='middle',weight='600')`;
  `tomHLine`, `tomHRect`, `tomHCirc`, `tomHDot`, `tomHPoly`, `tomHArrow` (arrowhead
  polygon), `tomHBadge(cx,cy,label)` = circle r 11 panel fill ink stroke + 10.5-size
  dark digit (amendment-16 badge law), `tomHPill(cx,cy,s,size=12)` with width computed
  `ceil(len*size*0.62+24)`, `tomHHalo(...)` = text with paint-order stroke white halo
  (use whenever text crosses a line).

## TEACHING ARC (write 10-14 body sections; ≥ 6,000 counted words)
1. Opening: ch.2 measured HOW FAST every point moves; this chapter asks HOW FAST
   THAT CHANGES — the acceleration field. Promise the same discipline: one seed
   (the crank pin's known centripetal acceleration), one closing condition (the
   slider's/rocker's known path), and the polygon machinery between.
2. The two-component anatomy: a point B moving on a rotating link relative to A
   carries a_BA in TWO perpendicular pieces — RADIAL (centripetal) a^r = ω²·AB =
   v_BA²/AB, directed ALONG the link toward the reference point; TANGENTIAL
   a^t = α·AB, directed ACROSS the link (⟂ it, parallel to v_BA). Derivation block:
   v_BA²/AB = ω²·AB by v = ω·r; the direction bookkeeping (radial ⟂ velocity ⟹
   parallel to the link; tangential ∥ velocity ⟹ perpendicular to the link).
   The two scoping notes (a uniform-ω point has no tangential piece; a straight-line
   point has no radial piece).
3. The acceleration image: the construction (from b' lay b'x ∥ the link for the
   radial, xa' ⟂ for the tangential; b'a' = the total a_BA), the o'-pipeline for
   a whole mechanism, and the IMAGE TRIANGLE a'b'c' ~ ABC — the ch.2 velocity
   image one derivative higher; the division law (a'image/image = the link ratio).
4. WORKED EXAMPLE A — the carried workshop four-bar at θ = 60° (ground AD 150 mm,
   crank AB 60, coupler BC 120, rocker CD 100, crank 120 rpm): velocity field
   re-derived in one paragraph (vB 0.7539822, vCB 0.4611714, vC 0.4724967, ω3
   3.8430951, ω4 4.7249668 — the ch.2 numbers re-earned), then the acceleration
   polygon: aB = ω2²·AB = 9.4748202 m/s² directed B→A; a^r_C/B = vCB²/BC =
   1.7723256 directed C→B; a^r_C/D = vC²/CD = 2.2325311 directed C→D; the 2×2
   close gives tangentials a^t_C/B 6.3056089 and a^t_C/D 9.1269719; α3 =
   52.5467408 rad/s² (the coupler SLOWING — its ω falls), α4 = 91.2697195 rad/s²
   (the rocker SPEEDING UP); |aC| = 9.396053; the coupler midpoint E's
   acceleration |aE| = 8.8489296 by the image division (0.5(aB + aC) vectors).
   Big to-scale BODY FIGURE of the whole polygon with every component labelled.
5. The sense paragraph: tangential ACCELERATION can speed up or slow the spin —
   the honest read is a^t·v: negative for the coupler (slowing), positive for the
   rocker (speeding up). The α magnitude alone never tells the story.
6. WORKED EXAMPLE B — the carried engine slider-crank at θ = 60° (r 50 mm, l 200
   mm, ω 20 rad/s): aB = ω²·r = 20 m/s² EXACT (B→O); vAB 0.5121475; a^r_A/B =
   1.3114754 (A→B); the polygon close: a^t_A/B 17.4504693, α_rod = 87.2523467
   rad/s²; |aA| = 7.5022314 m/s² (the piston SPEEDING UP at this pose — a·v
   read +7.3289943); |a_A/B| = 17.4996814; rod midpoint image |aD| = 12.3118652.
   BODY FIGURE to scale.
7. The analytic companion: the piston law differentiated — the APPROXIMATE law
   aP = ω²r(cos θ + cos 2θ/n) reads 7.5 m/s² at θ = 60° (n = l/r = 4); the EXACT
   differentiated law reads 7.5022314 — machine-EQUAL to the polygon road; the
   miss 0.0022314 m/s² (0.03 percent) is the honest price of dropping the λ³
   terms. Callout: two roads, one answer — the polygon needs no formula memorized,
   the law needs no drawing.
8. The top-speed pose: aP = 0 exactly at 76.7209779°; the approximate law
   misplaces it at 77.0121239° (0.2911461° off) — small but real; the max-speed
   crank-rod angle is slightly UNDER 90°, not at it.
9. Where α lives in the polygon: α = a^t/length for EVERY link; the recipe recap
   (seed → radials → tangential sweeps → closure → senses). Terms block.
10. Close with a look-ahead: the next lesson meets the one component this polygon
    cannot seat alone — the Coriolis term that appears when a slide rides a
    ROTATING link.

## PINNED WITNESS NUMBERS (USE EXACTLY; every number below is engine truth
## from scripts/pin_check_tm3.py 119/119 — never round differently, never invent)
Four-bar θ=60°: B(30, 51.9615242); C(140.1751063, 99.5161869); ω2 12.5663706 rad/s;
vB 0.7539822 m/s; vCB 0.4611714 m/s; vC 0.4724967 m/s; ω3 3.8430951 rad/s; ω4
4.7249668 rad/s; aB 9.4748202 m/s²; a^r_C/B 1.7723256; a^r_C/D 2.2325311;
a^t_C/B 6.3056089; a^t_C/D 9.1269719; α3 52.5467408 rad/s² (slowing); α4 91.2697195
(speeding); |aC| 9.396053 (−8.8634707, −3.1184451); |aE| 8.8489296 (−6.8004404,
−5.6619401); sense reads: rocker +4.3124639, coupler −2.9079666.
Slider-crank θ=60°, ω 20: B(25, 43.3012702); xA 220.2562419 mm; vB 1.0 EXACT;
vAB 0.5121475; ω_rod 2.5607376; aB 20 EXACT; a^r_A/B 1.3114754; a^t_A/B 17.4504693;
α_rod 87.2523467 rad/s²; |aA| 7.5022314; |a_A/B| 17.4996814; |aD| 12.3118652
(−8.7511157, −8.660254); a·v +7.3289943; approximate law 7.5; exact law 7.5022314;
miss 0.0022314; exact zero-crossing 76.7209779°; approximate 77.0121239°.

## FIGURE CONTRACT (≥ 6 body + ≥ 2 solution figures; all code-computed SVG)
Body: (1) the two-component anatomy on the coupler (radial ∥ BC / tangential ⟂ BC
drawn at C with the four-bar beneath); (2) the polygon pipeline stages strip (seed
→ radial → tangential sweep → closure, four mini-panels); (3) the four-bar
acceleration polygon TO SCALE at θ=60° with all six labelled components (scale the
9.4748202-seed polygon into a ~740-wide panel; code-computed coordinates);
(4) the acceleration-image triangle (a'b'c' ~ ABC, the midpoint division at 0.5);
(5) the slider-crank polygon TO SCALE; (6) the two-law comparison strip (bars or
bracket: 7.5 vs 7.5022314 with the 0.0022314 miss marked + the two zero-crossing
poses 76.7209779° / 77.0121239°).
Solution figures (inside exercise solutions): (a) the radial-seed recipe strip
(v²/length from the velocity field, then ω²·length when ω is known — both roads);
(b) the sense-check deck (a^t parallel vs anti-parallel to v: speeding up / slowing).
Each figure: code-computed coordinates from the pinned numbers, role="img" +
aria-label, explicit viewBox, dark-safe (the figure card stays cream in dark mode),
NO text overlaps (generous spacing; halo text when crossing lines), NO caret ^
(Unicode superscripts only; inside SVG plain words like alpha3 are fine), NO raw $
signs in SVG text, labels ≥ 10 for axis/read-outs, badge digits ≥ 10.5
dark-on-light. Caption under every figure; the surrounding prose must REFERENCE
each figure.

## QUIZ CONTRACT (5 items; seated key [2,4,1,1,0] — item i's correct option index)
5 options each, one clearly best answer at the seated index, distractors teaching
real misreadings, explain ≥ 60 chars each (name the defeated options honestly).
Title 'Check yourself'. Keys: item1 answer 2, item2 answer 4, item3 answer 1,
item4 answer 1, item5 answer 0.

## EXERCISES CONTRACT (kind: 'exercises'; 6 sets L1..L6; census EXACTLY 3/3/2/2/1/1)
Levels L1-L6 (recall → design). Every question: q + solution (string[] steps, the
Cengage chain: one move per line, connectives Split/Take/Check/Now,/So,/Hence) +
answer (the terminal result line). ≥ 2 questions carry solution figures (from the
2-figure contract). Use the carried registers (four-bar 150/60/120/100 @120 rpm,
slider-crank 50/200 @20 rad/s) plus small new registers you invent — but ANY new
number must be simple arithmetic derivable from the pinned base numbers (state the
arithmetic honestly in the solution; do not invent geometric reads you cannot
compute — scale factors, ratio laws and the a = v²/r read are safe, raw coordinate
reads are not).

## LAW (absolute)
- STUDY-NEVER-REPRODUCE: no book sentence/figure/example copied; your exposition
  and drawings are OUR OWN from OUR registers.
- No caret ^ anywhere outside $...$ KaTeX; no raw $ in SVG text; no Markdown
  symbols in prose; superscripts as Unicode (m s⁻², rad s⁻¹, 10²) or $...$.
- Word floor ≥ 6,000 counted words (honest prose; derivations/solutions count).
- TypeScript must compile: strict types, no any, template literals for SVG.
- Return (in your final message): the file path + word count + figure census
  (body/solution) + confirmation the quiz keys match the seated contract.
