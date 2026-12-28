# SPEC tom801 — seat 8.1 'Two-Plane Correction of Rotating Masses'

You are one authoring agent of the ENG RUN 50 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch08-wip/part-tom801.ts`
(TypesScript, default export `lessonTom801`). You see nothing else — this spec is your
whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Author in the ELI5 voice of docs/project/ELI5_PEDAGOGY.md: tiny sentences (aim ≤ 15
words, cap ~25), ONE idea per sentence; home-first analogies (toys, seesaws, cookie
trays, bicycle wheels, washing machines) BEFORE each technical name; name-and-gloss
(every technical word bolded at first use with a one-line plain gloss right beside it);
warm coach voice (direct "you", tiny questions, steady encouragement); show-then-tell
(a tiny concrete scene before every formal statement). KEEP the Cengage anchors:
formal definition callouts open with the official sentence ("A rotor is said to be
statically balanced if …") and gain an ELI5 gloss line INSIDE the same callout
("In five-year-old words: …"); exercise solutions keep the staircase connectives
(Sol. inline, then Now, / So, / Hence, and the terminal ∴ line, NO step numbers).
Math stays math: $...$ KaTeX spans keep exact LaTeX.

## 1. The laws (absolute)
- NO caret `^` ANYWHERE in the file (amendment 15): powers are Unicode superscripts
  (ω², cos²θ, s⁻¹, kg·m², m·s⁻², θ²) or $...$ KaTeX. This includes SVG text, aria-labels,
  captions, quiz options, explains, table cells.
- No bare `$` outside $...$ pairs; no `**` markdown; lesson ids/titles EXACTLY as given.
- Every `<svg` carries `aria-label=`. Amendment 16 numbering visibility: any circled
  badge ≥ 10.5 units with dark digit on a light disc; pill labels ≥ 9.5 units with the
  pill width computed from the label; no white-on-white self-halo text (use the halo
  helper with a DARK fill on light stroke halo, or light ink on dark plate).
- Figures dark-mode safe: never hardcode a near-white background rect as the canvas;
  label plates use the panel color; every figure is referenced by the prose near it.
- Every number you write is in this spec's registers — quote the 6-decimal values
  EXACTLY as printed; mark the EXACT ones proudly ("1.0 EXACT", "1.04 EXACT").
- STUDY-NEVER-REPRODUCE: the registers, exposition, figures and exercises are OUR OWN;
  no book figure, example or number list is copied.

## 2. The lesson contract (exact)
```ts
import type { Block, Lesson } from '../../../types'
// ...helper family tomX (ONLY this seat uses tomX names, palette c409, font f409)...
// ...six body-figure builders tomXF1..tomXF6 + two solution-figure builders tomXS1, tomXS2...
export const lessonTom801: Lesson = {
  id: 'tom-two-plane-correction',
  number: '8.1',
  title: 'Two-Plane Correction of Rotating Masses',
  concepts: [6-8 short chips, e.g. 'static balance', 'dynamic balance', 'the force polygon',
    'the couple polygon', 'the reference plane', 'two-plane correction', 'the lever rule',
    'the wide-plane law'],
  objectives: [4 items, imperative, e.g. 'tell static from dynamic unbalance and price each',
    'close the force polygon for the static correction', 'run the two-plane craft: couple
    polygon first, force polygon second', 'split a single unbalance by the lever rule'],
  prerequisites: ['tom-sensitiveness-stability-hunting'],
  sources: ['eng-tm-ch08-rotating-masses-ground', 'eng-tm-ch08-reciprocating-ground',
    'gate-2026-me-syllabus'],
  blocks: [ ...see §4... ],
}
export default lessonTom801
```
Block kinds you may use: para, heading, figure {caption, svg}, callout {tone, title, text}
(tones: insight | theorem | definition | caution), example {title, steps, figures?, answer?},
terms {items:[{term, def}]}, quiz {title, items:[{q, options[5], answer, explain}]},
exercises {title, sets:[{level:'L1'..'L6', questions:[{q, figures?, solution:[...], answer}]}]}.

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm8.py, g = 9.81)
**Rotor R1, N = 600 rpm (ω = 62.831853 rad/s, ω² = 3947.841760):**
m₁ = 7 kg @ r₁ = 0.20 m (m·r = 1.4 kg·m) at 0°, plane 0.30 m from L; m₂ = 8 kg @ 0.10 m
(0.8 kg·m) at 90°, plane 0.75 m; m₃ = 4 kg @ 0.20 m (0.8 kg·m) at 180°, plane 1.20 m;
correction planes L at 0 m, R at 1.50 m.
- Static resultant: components (0.6, 0.8) → magnitude 1.0 kg·m EXACT at 53.130102°.
- Couple sum about L: components (−0.54, 0.60) → magnitude 0.807217 kg·m² at 131.987212°.
- R correction (couple closure): m_R·r_R = 0.538145 kg·m at 311.987212° — components
  (0.36, −0.4) EXACT. L correction (force closure): m_L·r_L = 1.04 kg·m EXACT at
  202.619865° — components (−0.96, −0.4) EXACT. Both polygons close EXACTLY.
- Forces at 600 rpm: unbalance resultant 3947.841760 N @ 53.130102°; F_L = 4105.755431 N;
  F_R = 2124.511154 N; F₁ = 5526.978464 N; F₂ = F₃ = 3158.273408 N.
- Real correction masses at r = 0.20 m: m_L = 5.2 kg EXACT; m_R = 2.690725 kg.
**Lever rule R2:** single unbalance 2.0 kg·m at 90° in a plane 0.60 m from L, planes
L(0)/R(1.20): m_R·r_R = 1.0 kg·m EXACT at 270° and m_L·r_L = 1.0 kg·m EXACT at 270°
(equal, both opposite the unbalance). Unbalance force 7895.683521 N; each correction
3947.841760 N at 600 rpm.
**Static-vs-dynamic witness C1b:** two 1.0 kg·m masses at 0° and 180° in planes 0.5 m
and 1.1 m (mid 0.8 m): force sum 0 EXACT; couple about mid −0.6 kg·m² EXACT →
2368.705056 N·m at 600 rpm; bearing reactions on a 2.0 m span 1184.352528 N opposite pair.
**Wide-plane variants:** R-plane at 1.8 m: m_R·r_R = 0.448454 (components (0.3, −0.333333)),
m_L·r_L = 1.013794 at 207.431704°. R-plane at 2.4 m: m_R·r_R = 0.336341, m_L·r_L = 0.991527
— wider planes shrink BOTH corrections (the design law).

## 4. Block-by-block plan (~38-42 blocks; word floor ≥ 6500 counted words)
1. para — ELI5 opening: the bicycle wheel with a coin taped to the rim; spin it slow, it
   wobbles; spin it fast, the whole fork shakes. Machines hate this. Name the seat's job:
   arrange iron so the spin's own forces cancel.
2. figure F1 (tomXF1) — the rotor in polar view: the three masses (1.4 @ 0°, 0.8 @ 90°,
   0.8 @ 180° kg·m) as vectors on one circle, radii labeled, planes tabbed.
3. heading 'Static and dynamic unbalance' — paras: static balance = the center of mass on
   the axis ("the see-saw with equal kids on both ends"); dynamic balance needs ALSO zero
   couple. The C1b witness walked through: two equal masses opposite in DIFFERENT planes —
   statically perfect, dynamically a spinning seesaw; numbers 0 EXACT / −0.6 kg·m² EXACT /
   2368.705056 N·m / reactions 1184.352528 N.
4. figure F2 (tomXF2) — side view of the C1b witness: two masses, the couple arrows, the
   bearings pushing opposite (1184.352528 N each way on the 2.0 m span).
5. callout (definition) — 'Static vs dynamic balance, formally and in five-year-old words':
   official sentence (ΣF = 0 static; ΣF = 0 AND ΣM = 0 dynamic) + gloss ("static: the
   wobble is gone. dynamic: the wobble AND the twist are gone").
6. heading 'The force polygon' — paras: single-plane correction; add the three vectors
   (1.4, 0.8i, −0.8) → (0.6, 0.8); the resultant 1.0 EXACT at 53.130102°; the correction is
   the SAME size pointing the OTHER way (233.130102°); at 600 rpm it carries
   3947.841760 N of push.
7. figure F3 (tomXF3) — the force polygon: three vectors head-to-tail + the closing
   correction vector drawn dashed, angle 53.130102° labeled, 1.0 EXACT badge.
8. heading 'Why one plane cannot do both jobs' — paras: the couple ledger 0.807217 kg·m²
   at 131.987212°; a mass in ONE plane can be sized for the couple (0.807217/1.5 =
   0.538145 kg·m) OR for the force (1.0 EXACT) — different sizes AND different angles;
   one mass cannot be two things at once; hence TWO planes.
9. figure F4 (tomXF4) — the couple polygon about L: vectors 0.42 @ 0°, 0.60 @ 90°,
   0.96 @ 180° (kg·m²), closing vector 0.807217 @ 311.987212° dashed.
10. heading 'The two-plane craft' — paras: the recipe (couple polygon FIRST at the far
    plane → m_R·r_R = 0.538145 at 311.987212°, components (0.36, −0.4) EXACT; then the
    force polygon closes → m_L·r_L = 1.04 EXACT at 202.619865°, components (−0.96, −0.4)
    EXACT); real masses 5.2 kg and 2.690725 kg at r = 0.20 m; the force check:
    corrections carry 4105.755431 N and 2124.511154 N against the unbalance's
    3947.841760 N; both polygons close EXACTLY — the shaft runs quiet.
11. figure F5 (tomXF5) — the assembled rotor side-view: disturbance planes + both
    correction planes with their masses/angles labeled; the quiet-shaft promise.
12. callout (theorem) — 'The reference-plane recipe': couple polygon first at the far
    plane, force polygon second at the near plane; + gloss ("pay the twist first, then
    the push").
13. heading 'The lever rule' — paras: the special case of ONE unbalance BETWEEN the two
    planes; the correction splits like kids on a see-saw: m_R·r_R = (m·r)·L_u/L_R,
    m_L·r_L = (m·r)·(L_R−L_u)/L_R; R2 numbers: 2.0 kg·m at 0.60 m between planes 1.20 m
    apart → 1.0 EXACT and 1.0 EXACT, both at 270° (opposite the unbalance); forces
    7895.683521 N vs 3947.841760 N each.
14. figure F6 (tomXF6) — the lever-rule diagram: the unbalance vector up (90°), two
    correction vectors down (270°), the see-saw split labeled 1.0/1.0 EXACT.
15. heading 'The wide-plane law' — paras: move R out to 1.8 m → corrections 0.448454 and
    1.013794; out to 2.4 m → 0.336341 and 0.991527; the design law: wider planes, smaller
    correction masses (a longer arm buys a lighter hammer) — and the honest cost (a longer
   , heavier rotor).
16. terms (8 items, defs carry the pinned numbers) — static balance; dynamic balance; the
    force polygon; the couple polygon; the reference plane; two-plane correction; the
    lever rule; the wide-plane law.
17. quiz — title 'Check yourself — seat 8.1', FIVE items, FIVE options each, answers in
    EXACT order [4, 3, 0, 0, 2] (index 0-based), explain ≥ 60 chars each naming why each
    wrong option fails. Cover: the static resultant (1.0 EXACT @ 53.130102°), the C1b
    couple (0.6 kg·m² → why dynamic fails), which plane closes first (couple, at the far
    plane), the L correction (1.04 EXACT @ 202.619865°), the lever-rule split (1.0/1.0).
18. exercises — title 'Exercises — seat 8.1', sets L1..L6 census 3/3/3/3/2/1 = 15
    questions; EVERY question: q + solution (≥ 3 staircase lines: Sol./Now,/So,/Hence,/
    ∴) + answer string; L4+ questions ride solution figures (below).

## 5. The figures (SVG quality bar)
- Helper family `tomX`: copy the pattern of a small namespace: tomXSvg(w,h,label,body),
  tomXTxt, tomXLine, tomXCirc, tomXDot, tomXArrow (with arrowhead), tomXHalo
  (paint-order stroke halo #ffffff width 3), tomXPoly, tomXRect, tomXPill (computed
  width), tomXBadge (r 11, dark digit on light disc). Palette c409 = { ink:'#1f2937',
  mid:'#6b7280', teal:'#0d9488', tealInk:'#315f5c', amber:'#b45309', orange:'#6d28d9',
  red:'#b91c1c', green:'#1d4ed8', panel:'#dbe3ea', sep:'#94a3b8', white:'#ffffff' },
  font f409 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Six BODY figures F1..F6 per §4 (each 700-800 × 380-480 viewBox; title strip via
  tomXTxt 11.5; axis ticks ≥ 9.5 units; halo text for anything over a line; every number
  printed must be a register value at 6 dp or EXACT).
- Two SOLUTION figures inside exercise solutions:
  - tomXS1 (ride it on an L3 or L4 question) — the closing force polygon WITH both
    corrections: three unbalance vectors (1.4 @ 0°, 0.8 @ 90°, 0.8 @ 180°) + the R
    correction 0.538145 @ 311.987212° + the L correction 1.04 EXACT @ 202.619865°,
    head-to-tail, closing back to the origin; caption states the EXACT closure.
  - tomXS2 (ride it on an L4 or L5 question) — the wide-plane law chart: correction
    sizes vs R-plane distance (1.5 m: 0.538145/1.04; 1.8 m: 0.448454/1.013794; 2.4 m:
    0.336341/0.991527) as two falling curves with labeled points.
- Every figure: one aria-label sentence describing what it teaches; NO `^`; no text
  overlap (halo everything that crosses a line); badges ≥ 10.5 units.

## 6. Exercise sketch (all 15 carry worked solutions; invent OUR OWN variants around
   the registers — no book examples):
L1 (3): (a) price the static resultant of R1 from components (0.6, 0.8) → 1.0 EXACT @
53.130102°; (b) m·r products for two new masses (m = 9 kg @ 0.15 m → 1.35 kg·m; m = 5 kg
@ 0.12 m → 0.6 kg·m) and a resultant read; (c) the C1b read: why the witness is
statically fine and dynamically not (couple 0.6 kg·m² EXACT, 2368.705056 N·m).
L2 (3): (a) the R correction from the couple ledger (0.807217/1.5 = 0.538145 at
311.987212°); (b) the L correction from force closure ((−0.96, −0.4) → 1.04 EXACT @
202.619865°) [S1 figure]; (c) the forces at 600 rpm (3947.841760 / 4105.755431 /
2124.511154 N) and the real masses (5.2 kg / 2.690725 kg).
L3 (3): (a) why one plane cannot serve both ledgers (0.538145 ≠ 1.0, angles differ);
(b) the lever-rule split for R2 (1.0/1.0 EXACT at 270°) [S2 may ride L4 instead];
(c) re-price the C1b bearing reactions at 1200 rpm (ω² ×4 → 9474.820225 N·m couple,
reactions 4737.410113 N).
L4 (3): (a) the R-plane at 1.8 m variant (0.448454 + 1.013794 @ 207.431704°, polygons
still close) [S1 or S2 here]; (b) the R-plane at 2.4 m variant (0.336341 + 0.991527) +
the wide-plane law sentence; (c) a single unbalance 3.0 kg·m at 45° in a plane 0.75 m
from L, planes L(0)/R(1.5): lever split 1.5/1.5 EXACT both at 225°.
L5 (2): (a) design essay: where would you put the correction planes for a given rotor
and why (wider = lighter corrections but a longer shaft; ride S2); (b) the shaft runs at
N = 1200 rpm instead: re-price the unbalance resultant force (1.0 kg·m × ω² with ω²
×4 = 15791.367042 N) and say why the polygons (kg·m and kg·m² ledgers) do NOT change.
L6 (1): (a) the seat's ledger closed: state the R1 recipe with every pinned number and
hand off to 8.2 (the piston's forces cannot be polygoned away the same way — next seat).

## 7. Self-check before you return
- File parses mentally as TypeScript; single default export; ONLY tomX/c409/f409 names.
- Every quiz answer index matches [4,3,0,0,2] in order; 5 options each; explains ≥ 60 chars.
- Exercise census exactly [3,3,3,3,2,1]; every question has solution array + answer.
- ≥ 6 body figures + 2 solution figures; every `<svg` has aria-label; zero `^` characters.
- Word floor: ≥ 6500 counted words (paras + headings + callouts + terms + quiz + exercises
  all count). Write fat, not thin — the chapter verifier gates the floor.
Return: the file path, your counted-word estimate, the figure inventory (F1..F6, S1, S2),
and any register number you were unsure about.
