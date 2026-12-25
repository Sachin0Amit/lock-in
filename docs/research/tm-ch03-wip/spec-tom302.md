# SPEC tom302 — seat 3.2 'The Coriolis Engine' (ENG RUN 41)

You are ONE authoring agent of the LockIn engineering swarm. Your SINGLE deliverable:
the complete TypeScript lesson part file

`/home/z/my-project/lock-in/docs/research/tm-ch03-wip/part-tom302.ts`

Do NOT touch any other file. Do NOT run git. Write the file to disk EARLY and OFTEN
(staged: (1) header + helper family + figure functions; (2) body blocks; (3) quiz +
exercises) so a partial stage still parses as TypeScript. Finish all three stages.

## THE LESSON IDENTITY (verbatim)
- export const lessonTom302: Lesson = { ... }  (also `export default lessonTom302`)
- import type { Block, Lesson } from '../../../src/data/library/types'
- id: 'tom-coriolis-engine'  (kebab-case, stable forever)
- number: '3.2'   title: 'The Coriolis Engine'
- concepts: 6-8 chips (Coriolis component, sliding on a rotating link, 2ωv pricing,
  direction rule, quick-return mechanism, slotted lever, inverted slider-crank)
- objectives: 5-6 reader capabilities
- prerequisites: ['tom-acceleration-polygons']
- sources: ['khurmi-gupta-theory-of-machines-ch08-ch15', 'metu-ocw-me301-acceleration']
- helper family letter **tomI** with palette const **c302** and font const **f302**
  (your file's private names; other seats use tomH/tomJ/tomK — never reuse tomA..tomG):
  const c302 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
  const f302 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
  Helper set (clone the ch.2 helper shape exactly, renaming): svg wrapper
  `tomISvg(w,h,label,body)`; `tomITxt(x,y,s,size=13,color,anchor='middle',weight='600')`;
  `tomILine`, `tomIRect`, `tomICirc`, `tomIDot`, `tomIPoly`, `tomIArrow` (arrowhead
  polygon), `tomIBadge(cx,cy,label)` = circle r 11 panel fill ink stroke + 10.5-size
  dark digit, `tomIPill(cx,cy,s,size=12)` width `ceil(len*size*0.62+24)`, `tomIHalo`
  = text with paint-order stroke white halo (whenever text crosses a line).

## TEACHING ARC (write 10-14 body sections; ≥ 6,000 counted words)
1. Opening: seat 3.1's polygon had one blind spot — every relative acceleration it
   priced lived between two PINNED points. This lesson meets the machine that
   breaks that assumption: a block SLIDING ALONG a link that is itself TURNING
   (the slotted lever of a quick-return, the shaper's ram drive). The relative
   velocity's DIRECTION now rotates, and one more acceleration term falls out.
2. The δt bookkeeping (the derivation the lesson owns): slider B moving along
   rotating link OA — at time t the slider sits at radius r with slide velocity v
   and the link at ω; at t + δt the slide velocity has grown to v + δv, the radius
   to r + δr, the link angle by δθ = ω·δt. Draw the velocity triangles at both
   instants and ledger the change: the RADIAL ledger lands dv/dt − ω²r (the
   −ω²r is the coincident point's centripetal, borrowed honestly); the TANGENTIAL
   ledger lands v·δθ/δt + ω·δr/δt + r·δω/δt → 2vω + rα. The 2vω term is NEW and
   it is the CORIOLIS COMPONENT. Derivation block with the four δ-terms named
   (two of the tangential terms each equal vω — the direction-rotation term and
   the peripheral-growth term — that is WHY the coefficient is 2).
3. The pricing law: magnitude 2ωv (ω of the rotating link, v of the slide ALONG
   it); the direction rule — rotate the relative-velocity vector v by 90° in the
   SENSE of ω. The four-case deck: ω CCW/CW × v outward/inward. Callout: the
   term VANISHES when the link does not rotate (pure straight slide — seat 3.1's
   world) and when the slide velocity is zero (the pinned-point world of seat
   3.1's polygons) — this is WHY the blind spot never showed before.
4. Where it appears: the crank-and-slotted-lever quick return, the Whitworth,
   the shaper's slotted-bar drive — the machine census. The honest scoping: the
   PHYSICS Coriolis term (rotating reference frames, weather, the engineering-
   mechanics book's turntable) is the same 2ωv mathematics read in a different
   costume; this lesson stays in the mechanism's costume.
5. WORKED REGISTER — the NEW quick-return (drawn to scale, every number pinned):
   crank centre O1 at the origin, crank 50 mm at 120 rpm (ω2 = 12.5663706 rad/s);
   slotted-lever pivot O2 100 mm directly BELOW O1; crank pin P at θ = 60° →
   P = (25, 43.3012702) mm; the slot line O2P = 145.4656456 mm. The velocity
   split: vP = ω2·0.050 = 0.6283185 m/s ⟂ OP; its component ALONG the slot
   v_slide = 0.215968 m/s (outward); its component ⟂ slot = 0.5900356 m/s; so
   ω_lever = 0.5900356/0.1454656 = 4.0561851 rad/s. BODY FIGURE of the register
   with the split drawn.
6. The Coriolis read on the register: a_Cor = 2·ω_L·v_slide = 2 × 4.0561851 ×
   0.215968 = 1.7520125 m/s², directed ⟂ slot by the rule (rotate the outward
   slide vector 90° CCW in the lever's spin sense). The honest note: this single
   component is bigger than the lever's own centripetal a^r_Q/O2 = ω_L²·O2P =
   2.3932936 would suggest relative to its size — ignore it and the polygon
   closes WRONG by tens of percent.
7. The full acceleration polygon (METU's inverted-slider equation made numeric):
   the coincident lever point Q accelerates as a_Q = a_P + a_slide-rel + a_Cor;
   the lever's own read is a^r_Q/O2 + a^t_Q/O2. Ledger: a_P = ω2²·0.050 =
   7.8956835 (P→O1, the seed); a^r_Q/O2 = 2.3932936 (Q→O2); a_Cor 1.7520125
   (known direction); the two unknowns close: the relative-slide acceleration
   5.0213123 m/s² (along the slot) and the lever tangential 4.4659466 m/s²
   (⟂ slot); α_lever = 4.4659466/0.1454656 = 30.7010399 rad/s²; |aQ| =
   5.066807. BODY FIGURE of the full polygon to scale with the Coriolis side
   colour-flagged.
8. The recipe paragraph: when the polygon meets a slide-along-rotating-link
   joint — (1) split the pin's velocity along/perp to the slot; (2) ω of the
   slotted link = perp/length; (3) price a_Cor = 2ωv_slide; (4) rotate it 90°
   in the ω sense; (5) carry it as a KNOWN side. Terms block.
9. Close with a look-ahead: next lesson compresses the whole polygon machinery
   for the ONE machine that runs this book — Klein's construction draws velocity
   AND acceleration directly on the engine's own configuration diagram.

## PINNED WITNESS NUMBERS (USE EXACTLY; every number below is engine truth
## from scripts/pin_check_tm3.py 119/119 — never round differently, never invent)
Quick-return register θ=60°: P = (25, 43.3012702) mm; O2 = (0, −100); O2P
145.4656456 mm; ω2 12.5663706 rad/s; vP 0.6283185 m/s; v_slide 0.215968 m/s;
v_perp 0.5900356 m/s; ω_lever 4.0561851 rad/s; a_Cor = 2·ω_L·v_slide 1.7520125
m/s² (vector components in the register frame: −1.7259444, +0.3011042); a_P =
ω2²·0.050 = 7.8956835 m/s²; a^r_Q/O2 = ω_L²·O2P = 2.3932936 m/s²; relative-slide
acceleration 5.0213123 m/s²; lever tangential 4.4659466 m/s²; α_lever 30.7010399
rad/s²; |aQ| 5.066807 (−4.810814, −1.5901579).
Derivation ledger (generic, no register): radial dv/dt − ω²r; tangential
2vω + rα; the two vω terms: direction-rotation + peripheral-growth.

## FIGURE CONTRACT (≥ 6 body + ≥ 2 solution figures; all code-computed SVG)
Body: (1) the δt bookkeeping figure (velocity triangles at t and t+δt with the
radial/tangential change components named and the two vω terms flagged);
(2) the 2ωv anatomy strip (two mini-panels: the direction-rotation term and the
peripheral-growth term, each drawn); (3) the four-case direction-rule deck
(rotate v 90° in the ω sense: CCW-outward, CCW-inward, CW-outward, CW-inward);
(4) the quick-return register TO SCALE at θ=60° (crank, slot line O2P, the
velocity split along/perp drawn at P); (5) the Coriolis-vector overlay on the
register (a_Cor ⟂ slot at P, colour-flagged, with the lever's centripetal shown);
(6) the full acceleration polygon TO SCALE (aP seed → a^r_Q/O2 → the two unknown
sweeps closed with the Coriolis side as a known).
Solution figures: (a) the when-does-it-appear census strip (three panels: pure
slide → no term; pinned pair → no term; slide on rotating link → 2ωv);
(b) the polygon-with-Coriolis recipe strip (the five moves as an ordered diagram).
Each figure: code-computed coordinates from the pinned numbers, role="img" +
aria-label, explicit viewBox, dark-safe, NO text overlaps (halo text when crossing
lines), NO caret ^ (Unicode superscripts; plain words inside SVG), NO raw $ in SVG
text, labels ≥ 10, badge digits ≥ 10.5 dark-on-light. Caption under every figure;
the surrounding prose must REFERENCE each figure.

## QUIZ CONTRACT (5 items; seated key [1,0,4,2,0] — item i's correct option index)
5 options each, one clearly best answer at the seated index, distractors teaching
real misreadings (the classic ωv/ω²v/2ω²v confusion, the direction-rule sign, the
when-it-appears census), explain ≥ 60 chars each. Title 'Check yourself'.
Keys: item1 answer 1, item2 answer 0, item3 answer 4, item4 answer 2,
item5 answer 0.

## EXERCISES CONTRACT (kind: 'exercises'; 6 sets L1..L6; census EXACTLY 3/3/2/2/1/1)
Levels L1-L6 (recall → design). Every question: q + solution (string[] steps, the
Cengage chain: Split/Take/Check/Now,/So,/Hence — one move per line) + answer.
≥ 2 questions carry solution figures (from the 2-figure contract). Use the carried
quick-return register plus small new registers you invent — but ANY new number
must be simple arithmetic derivable from the pinned base numbers (the velocity
split by projection, ω = perp/length, 2ωv, α = a^t/length are safe; do not invent
raw geometric reads you cannot compute).

## LAW (absolute)
- STUDY-NEVER-REPRODUCE: no book sentence/figure/example copied; your exposition
  and drawings are OUR OWN from OUR registers.
- No caret ^ anywhere outside $...$ KaTeX; no raw $ in SVG text; no Markdown
  symbols in prose; superscripts as Unicode (m s⁻², rad s⁻¹, 10²) or $...$.
- Word floor ≥ 6,000 counted words (honest prose; derivations/solutions count).
- TypeScript must compile: strict types, no any, template literals for SVG.
- Return (in your final message): the file path + word count + figure census
  (body/solution) + confirmation the quiz keys match the seated contract.
