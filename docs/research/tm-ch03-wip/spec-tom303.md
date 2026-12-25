# SPEC tom303 — seat 3.3 'Klein's Construction' (ENG RUN 41)

You are ONE authoring agent of the LockIn engineering swarm. Your SINGLE deliverable:
the complete TypeScript lesson part file

`/home/z/my-project/lock-in/docs/research/tm-ch03-wip/part-tom303.ts`

Do NOT touch any other file. Do NOT run git. Write the file to disk EARLY and OFTEN
(staged: (1) header + helper family + figure functions; (2) body blocks; (3) quiz +
exercises) so a partial stage still parses as TypeScript. Finish all three stages.

## THE LESSON IDENTITY (verbatim)
- export const lessonTom303: Lesson = { ... }  (also `export default lessonTom303`)
- import type { Block, Lesson } from '../../../src/data/library/types'
- id: 'tom-kleins-construction'  (kebab-case, stable forever)
- number: '3.3'   title: 'Klein\u2019s Construction'
- concepts: 6-8 chips (Klein's construction, velocity triangle OCM, acceleration
  quadrilateral CQNO, circle-diameter construction, configuration-diagram method,
  Ritterhaus and Bennett cousins, turning-moment arm)
- objectives: 5-6 reader capabilities
- prerequisites: ['tom-acceleration-polygons']
- sources: ['khurmi-gupta-theory-of-machines-ch08-ch15', 'metu-ocw-me301-acceleration']
- helper family letter **tomJ** with palette const **c303** and font const **f303**
  (your file's private names; other seats use tomH/tomI/tomK — never reuse tomA..tomG):
  const c303 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
  const f303 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
  Helper set (clone the ch.2 helper shape exactly, renaming): svg wrapper
  `tomJSvg(w,h,label,body)`; `tomJTxt(x,y,s,size=13,color,anchor='middle',weight='600')`;
  `tomJLine`, `tomJRect`, `tomJCirc`, `tomJDot`, `tomJPoly`, `tomJArrow` (arrowhead
  polygon), `tomJBadge(cx,cy,label)` = circle r 11 panel fill ink stroke + 10.5-size
  dark digit, `tomJPill(cx,cy,s,size=12)` width `ceil(len*size*0.62+24)`, `tomJHalo`
  = text with paint-order stroke white halo (whenever text crosses a line).

## TEACHING ARC (write 10-14 body sections; ≥ 6,000 counted words)
1. Opening: seat 3.1 built the acceleration polygon OFF the machine — a separate
   diagram at its own scale. Klein's insight: for the ONE machine this book keeps
   returning to (the engine slider-crank), the velocity AND acceleration diagrams
   fold DIRECTLY onto the configuration drawing itself — no separate polygon, no
   scale bookkeeping beyond one ω (velocities) and one ω² (accelerations).
2. The velocity triangle OCM: with O the crank centre, C the crank pin, P the
   piston on the stroke line OP — draw OM ⟂ OP (the perpendicular to the stroke
   line through O); it meets PC PRODUCED at M. Triangle OCM is the velocity
   triangle revolved 90°: OC ∥ the crank (carries v_C), OM ∥ the (rotated)
   stroke direction (carries v_P), CM ∥ the rod (carries v_PC) — the similarity
   ratio is exactly ω: v_C = ω·OC, v_P = ω·OM, v_PC = ω·CM. Derivation block:
   why revolving the polygon triangle by 90° maps it onto OCM (each velocity is
   ⟂ its own link; rotating the whole triangle by 90° aligns every side with its
   link).
3. WORKED VELOCITY READ — the carried engine register at θ = 60° (r 50 mm, l 200
   mm, ω 20 rad/s): C = (25, 43.3012702) mm, P = (220.2562419, 0); the vertical
   through O meets PC produced at M = (0, 48.8454297) — OM = 48.8454297 mm, CM =
   25.607376 mm. The reads: v_P = 20 × 0.0488454297 = 0.9769086 m/s (machine-
   EQUAL to ch.1's analytic road AND ch.2's two graphical roads — the THIRD
   chapter to confirm the same piston speed); v_PC = 20 × 0.025607376 =
   0.5121475 m/s (machine-equal to the polygon road). BODY FIGURE: the
   configuration with the velocity triangle OCM drawn on it, all lengths
   labelled.
4. The acceleration quadrilateral CQNO — the two-circle heart: (1) draw the
   circle centre C radius CM (the velocity-image circle); (2) draw the circle
   with CP AS DIAMETER; they intersect at K and L; (3) join KL (the chord) and
   PRODUCE it — it crosses the stroke line at N and the rod line PC at Q. The
   quadrilateral CQNO is the acceleration diagram folded onto the machine:
   a^r_CO = ω²·OC (crank-pin centripetal); a^r_PC = ω²·CQ (the rod's radial
   component, ∥ rod); a^t_PC = ω²·QN (the rod's tangential, ⟂ rod); a_P =
   ω²·NO (the piston's acceleration along the stroke); a_PC = ω²·CN (the rod's
   total relative acceleration). The similarity ratio is ω². Derivation block:
   the quadrilateral o'c'x-p' of seat 3.1's polygon (radial seed, radial of rod,
   tangential sweep, stroke closure) maps onto CQNO side-for-side — each side
   of CQNO is the polygon side scaled by 1/ω².
5. WORKED ACCELERATION READ — the same register: CP = 200 mm EXACT; the
   circle-centre gap = 100 mm; the two circles meet at K = (33.6994498,
   67.3856485) and L = (22.7023942, 17.7971781); the chord KL crosses the
   stroke line at N = (18.7555784, 0) and the rod at Q = (28.200922,
   42.5914133). The lengths: CQ = 3.2786885 mm; QN = 43.6261734 mm; NO =
   18.7555784 mm; CN = 43.7492034 mm. The ω²-scaled reads: a^r_CO = 400 ×
   0.050 = 20 m/s² EXACT (matches the polygon's seed); a^r_PC = 400 ×
   0.0032786885 = 1.3114754; a^t_PC = 400 × 0.0436261734 = 17.4504694;
   a_P = 400 × 0.0187555784 = 7.5022314 m/s²; a_PC = 400 × 0.0437492034 =
   17.4996814. THE CAPSTONE WITNESS: a_P = 7.5022314 is machine-equal to seat
   3.1's polygon AND the exact analytic law — THREE ROADS, ONE ANSWER. BODY
   FIGURE: the full Klein construction to scale (both circles, K, L, the
   chord, N, Q, the quadrilateral sides colour-flagged with the ω²-table).
6. Point D on the rod (the image machinery, on the machine): for ANY point D
   with CD/CP known — velocity: divide CM at D1 in the same ratio, v_D =
   ω·OD1; acceleration: draw DD2 ∥ stroke line meeting CN at D2, a_D =
   ω²·OD2. Worked: the rod midpoint (ratio 0.5): OD1 = 47.7389105 mm → v_D =
   0.9547782 m/s (machine-equal to ch.2's rod-midpoint velocity — the
   cross-chapter witness); OD2 = 30.7796631 mm → a_D = 400 × 0.0307796631 =
   12.3118652 m/s² (machine-equal to seat 3.1's image road). BODY FIGURE.
7. The sign paragraph: N's side of O carries the accelerate/retard verdict —
   at θ = 60° N sits at 18.7555784 mm on the ODC side and the piston is
   SPEEDING UP (a_P +7.5022314 in the direction of motion); the verdict flips
   as N crosses O. The top-speed pose: a_P = 0 when N coincides with O —
   exactly at 76.7209779° (the exact crossing from seat 3.1), slightly UNDER
   90°, the practical assumption crank ⟂ rod named honestly as an assumption.
8. The cousins paragraph: Ritterhaus (MK ∥ stroke from M, KQ ∥ MO, QN ⟂ PC —
   the same CQNO quadrilateral by straightedge alone) and Bennett (the
   right-angle-crank detour) — named honestly as algebra-free re-routings of
   the same quadrilateral; Klein's two circles are the memorable road. Terms
   block.
9. Close with a look-ahead: the OM distance Klein handed us is not just a
   velocity read — next lesson turns it into the turning-moment arm (T = F_p·OM)
   as D'Alembert's inertia forces ride the same construction into balancing.

## PINNED WITNESS NUMBERS (USE EXACTLY; every number below is engine truth
## from scripts/pin_check_tm3.py 119/119 — never round differently, never invent)
Engine register θ=60°, ω 20: C = (25, 43.3012702) mm; P = (220.2562419, 0);
M = (0, 48.8454297); OM 48.8454297 mm; CM 25.607376 mm; v_P 0.9769086 m/s;
v_PC 0.5121475 m/s; CP 200 mm EXACT; circle-centre gap 100 mm; K (33.6994498,
67.3856485); L (22.7023942, 17.7971781); N (18.7555784, 0); Q (28.200922,
42.5914133); CQ 3.2786885 mm; QN 43.6261734 mm; NO 18.7555784 mm; CN 43.7492034
mm; a^r_CO 20 EXACT; a^r_PC 1.3114754 m/s²; a^t_PC 17.4504694 m/s²; a_P
7.5022314 m/s²; a_PC 17.4996814 m/s²; OD1 47.7389105 mm → v_D 0.9547782 m/s;
OD2 30.7796631 mm → a_D 12.3118652 m/s²; exact top-speed pose 76.7209779°;
polygon/cross-check anchors from seat 3.1: |aA| 7.5022314, a^r_A/B 1.3114754,
a^t_A/B 17.4504693, |a_A/B| 17.4996814, |aD| 12.3118652; ch.2 anchors: vA
0.9769086, rod-midpoint vE 0.9547782.

## FIGURE CONTRACT (≥ 6 body + ≥ 2 solution figures; all code-computed SVG)
Body: (1) the velocity triangle OCM drawn ON the engine configuration to scale
(OM ⟂ stroke, PC produced to M, all three lengths labelled); (2) the two-circle
construction (circle C-CM + circle PC-diameter, K and L marked, the chord KL
produced); (3) the full Klein acceleration quadrilateral CQNO to scale with N, Q
named and the four sides colour-flagged; (4) the ω²-scaling table as a figure
strip (each length × 400 m/s²-map: CQ→1.3114754, QN→17.4504694, NO→7.5022314,
CN→17.4996814); (5) the D-midpoint image construction (D1 on CM, DD2 ∥ stroke to
CN, OD1/OD2 reads); (6) the three-roads-one-answer strip (polygon = Klein = exact
law all landing on 7.5022314, drawn as three converging arrows).
Solution figures: (a) the five-move construction recipe as an ordered diagram;
(b) the N-side sign deck (N left of O ↔ one verdict, right ↔ the other, N on O ↔
top speed).
Each figure: code-computed coordinates from the pinned numbers, role="img" +
aria-label, explicit viewBox, dark-safe, NO text overlaps (halo text when crossing
lines), NO caret ^ (Unicode superscripts; plain words inside SVG), NO raw $ in SVG
text, labels ≥ 10, badge digits ≥ 10.5 dark-on-light. Caption under every figure;
the surrounding prose must REFERENCE each figure.

## QUIZ CONTRACT (5 items; seated key [4,3,1,0,1] — item i's correct option index)
5 options each, one clearly best answer at the seated index, distractors teaching
real misreadings (the ω/ω² scale confusion, OM-vs-NO mixing, the similarity
direction), explain ≥ 60 chars each. Title 'Check yourself'.
Keys: item1 answer 4, item2 answer 3, item3 answer 1, item4 answer 0,
item5 answer 1.

## EXERCISES CONTRACT (kind: 'exercises'; 6 sets L1..L6; census EXACTLY 3/3/2/2/1/1)
Levels L1-L6 (recall → design). Every question: q + solution (string[] steps, the
Cengage chain: Split/Take/Check/Now,/So,/Hence — one move per line) + answer.
≥ 2 questions carry solution figures (from the 2-figure contract). Use the carried
engine register plus small new registers you invent — but ANY new number must be
simple arithmetic derivable from the pinned base numbers (ratio scaling of the
Klein lengths, the ω/ω² maps, and the v = ω·length / a = ω²·length reads are safe;
do not invent raw geometric reads you cannot compute — a new POSE needs new circle
intersections, so avoid it or scale honestly).

## LAW (absolute)
- STUDY-NEVER-REPRODUCE: no book sentence/figure/example copied; your exposition
  and drawings are OUR OWN from OUR registers.
- No caret ^ anywhere outside $...$ KaTeX; no raw $ in SVG text; no Markdown
  symbols in prose; superscripts as Unicode (m s⁻², rad s⁻¹, 10²) or $...$.
- Word floor ≥ 6,000 counted words (honest prose; derivations/solutions count).
- TypeScript must compile: strict types, no any, template literals for SVG.
- Return (in your final message): the file path + word count + figure census
  (body/solution) + confirmation the quiz keys match the seated contract.
