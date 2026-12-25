# SPEC tom304 — seat 3.4 'Inertia Forces in Linkages: D'Alembert' (ENG RUN 41)

You are ONE authoring agent of the LockIn engineering swarm. Your SINGLE deliverable:
the complete TypeScript lesson part file

`/home/z/my-project/lock-in/docs/research/tm-ch03-wip/part-tom304.ts`

Do NOT touch any other file. Do NOT run git. Write the file to disk EARLY and OFTEN
(staged: (1) header + helper family + figure functions; (2) body blocks; (3) quiz +
exercises) so a partial stage still parses as TypeScript. Finish all three stages.

## THE LESSON IDENTITY (verbatim)
- export const lessonTom304: Lesson = { ... }  (also `export default lessonTom304`)
- import type { Block, Lesson } from '../../../src/data/library/types'
- id: 'tom-inertia-forces-dalembert'  (kebab-case, stable forever)
- number: '3.4'   title: 'Inertia Forces in Linkages: D\u2019Alembert'
- concepts: 6-8 chips (D'Alembert principle, inertia force, inertia torque,
  reversed effective force, offset inertia force, piston inertia, turning moment,
  dynamic statics)
- objectives: 5-6 reader capabilities
- prerequisites: ['tom-kleins-construction']
- sources: ['khurmi-gupta-theory-of-machines-ch08-ch15', 'metu-ocw-me301-acceleration']
- helper family letter **tomK** with palette const **c304** and font const **f304**
  (your file's private names; other seats use tomH/tomI/tomJ — never reuse tomA..tomG):
  const c304 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
  const f304 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
  Helper set (clone the ch.2 helper shape exactly, renaming): svg wrapper
  `tomKSvg(w,h,label,body)`; `tomKTxt(x,y,s,size=13,color,anchor='middle',weight='600')`;
  `tomKLine`, `tomKRect`, `tomKCirc`, `tomKDot`, `tomKPoly`, `tomKArrow` (arrowhead
  polygon), `tomKBadge(cx,cy,label)` = circle r 11 panel fill ink stroke + 10.5-size
  dark digit, `tomKPill(cx,cy,s,size=12)` width `ceil(len*size*0.62+24)`, `tomKHalo`
  = text with paint-order stroke white halo (whenever text crosses a line).

## TEACHING ARC (write 10-14 body sections; ≥ 6,000 counted words)
1. Opening: seats 3.1-3.3 measured the acceleration field; this lesson SPENDS it —
   every gram of accelerating mass demands force, every spinning link with angular
   acceleration demands torque. D'Alembert's move: treat −m·a as a force (the
   REVERSED EFFECTIVE force, the inertia force) and the machine becomes a problem
   of STATICS — "dynamic Statics".
2. The principle: F − m·a = 0 rewritten as F + FI = 0 with FI = −m·a — the
   imaginary force numerically equal to the accelerating force, opposite in
   direction, which brings the body to (fictitious) equilibrium. The torque
   twin: TI = −I_G·α. Derivation block: Newton's second law restated as an
   equilibrium; why the fiction pays (every static tool — force polygons,
   moment arms, pin-equilibrium — becomes legal on accelerating machinery).
3. The offset construction (the linkage machinery): a force F applied at offset
   h from the centre of mass G ≡ (i) the same force THROUGH G + (ii) the couple
   F·h. Conversely, a link carrying BOTH FI = m·a_G (through G) and TI = I_G·α
   can be replaced by ONE force FI applied at a point offset h = TI/FI from G,
   PERPENDICULAR to the a_G direction — the side chosen so the couple's sense
   matches α. This is THE move that reduces any accelerating link to one force
   with one line of action. BODY FIGURE of the construction.
4. The piston inertia on the carried engine (m_R = 1.5 kg, r 50 mm, l 200 mm,
   ω 20 rad/s, θ = 60°): a_P = 7.5022314 m/s² (seat 3.1/3.3's exact read); FI =
   m_R·a_P = 11.2533471 N, directed OPPOSITE the piston's acceleration (the
   approximate law would say 11.25 — the 0.0033471 difference is honest). The
   extremes census: at the inner dead centre a = ω²r(1 + 1/n) = 25 m/s² EXACT →
   FI = 37.5 N EXACT (the maximum, aimed at the crank); at the outer dead centre
   a = ω²r(−1 + 1/n) = −15 → FI = 22.5 N reversed; the top-speed pose where FI
   vanishes: exactly 76.7209779° (the approximate law's 77.0121239° is 0.2911461°
   late). BODY FIGURE: the extremes strip.
5. The turning-moment identity (the Klein tie-in): with the gas force zero at
   the worked pose (the honest inertia-only first model) the net piston effort
   F_p = m_R·a_P = 11.2533471 N, and the crank torque needed is T = F_p·v_P/ω =
   F_p·OM — Klein's OM distance IS the turning-moment arm. Worked: T =
   11.2533471 × 0.0488454297 = 0.5496746 N·m, cross-checked by the power road
   (machine-equal). BODY FIGURE: the OM identity drawn on the configuration.
6. The rod's inertia (the linkage capstone on the engine register): rod m = 2.5
   kg, CG at its midpoint D, I_G = 0.010 kg·m². From seat 3.1's image read: a_D
   = 12.3118652 m/s² (components −8.7511157, −8.660254) → FI_rod = 2.5 ×
   12.3118652 = 30.7796631 N at D, opposite a_D; TI_rod = 0.010 × 87.2523467 =
   0.8725235 N·m (the rod's α from seat 3.1); the offset h_rod = TI/FI =
   28.3474015 mm ⟂ a_D — the single force that carries the rod's whole inertia
   effect. BODY FIGURE: the rod with FI and the offset application point.
7. The four-bar coupler (the general-linkage proof the method works anywhere):
   coupler m3 = 3 kg, CG at midpoint E, I_G3 = 0.012 kg·m². From seat 3.1's
   four-bar reads: a_E = 8.8489296 m/s² → FI3 = 26.5467888 N at E, opposite
   a_E; TI3 = 0.012 × 52.5467408 = 0.6305609 N·m; h = TI3/FI3 = 23.7528122 mm
   ⟂ a_E. The procedure paragraph generalized: EVERY link of ANY planar
   mechanism reduces to one offset inertia force by the same three reads
   (a_G from the acceleration image, α from a^t/length, h = TI/FI).
8. Where this leads: the offset forces per link + the external loads enter the
   static free-body cascade (pin by pin, the joint-force bookkeeping), and the
   reciprocating inertia's unbalanced residue is exactly what the BALANCING
   chapter (ch.10) will cancel — the closing callout names the hand-off.
   Terms block + the D'Alembert procedure checklist (5 moves).
9. Honest scoping: the equivalent-dynamical-system refinements (two-mass rod
   models, correction couples) and the gas-load superposition ride later
   chapters; this lesson's promise is the CLEAN machinery: read the field
   (ch.3), price the inertia (this lesson), balance or carry it (ch.10).

## PINNED WITNESS NUMBERS (USE EXACTLY; every number below is engine truth
## from scripts/pin_check_tm3.py 119/119 — never round differently, never invent)
Engine register θ=60°, ω 20: a_P exact 7.5022314 m/s²; approximate 7.5; n = 4;
ω²r = 20 m/s²; IDC a = 25 m/s² EXACT → FI 37.5 N EXACT; ODC a = −15 → FI 22.5 N
reversed; exact top-speed pose 76.7209779°; approximate 77.0121239° (0.2911461°
late); m_R 1.5 kg → FI_piston 11.2533471 N exact-law (11.25 approximate); F_p =
11.2533471 N; OM 0.0488454297 m; T = F_p·OM = 0.5496746 N·m (power road
machine-equal).
Rod (m 2.5, I_G 0.010, CG at midpoint): a_D 12.3118652 m/s² (−8.7511157,
−8.660254); α_rod 87.2523467 rad/s²; FI_rod 30.7796631 N; TI_rod 0.8725235 N·m;
h_rod 28.3474015 mm.
Four-bar coupler (m3 3, I_G3 0.012, CG at midpoint E): a_E 8.8489296 m/s²
(−6.8004404, −5.6619401); α3 52.5467408 rad/s²; FI3 26.5467888 N; TI3 0.6305609
N·m; h 23.7528122 mm.

## FIGURE CONTRACT (≥ 6 body + ≥ 2 solution figures; all code-computed SVG)
Body: (1) the D'Alembert free-body idea (a block with F applied, −m·a declared,
the balance declared); (2) the offset inertia-force construction (FI through G +
couple FI·h → the single offset force at h = TI/FI, ⟂ a_G); (3) the piston
inertia extremes strip (IDC 37.5 N / top-speed zero at 76.72° / ODC 22.5 N
reversed — a three-panel ω²r(1+1/n) anatomy); (4) the engine register at θ=60°
with FI_piston drawn opposite a_P and the rod's offset inertia point marked;
(5) the T = F_p·OM identity figure (Klein's OM carrying the moment arm on the
configuration); (6) the four-bar coupler inertia read (FI3 at E opposite a_E,
the offset application point marked 23.7528122 mm ⟂ a_E).
Solution figures: (a) the D'Alembert procedure checklist as an ordered diagram
(5 moves: field → a_G → FI → TI → h); (b) the balancing-preview strip (the
unbalanced reciprocating residue sketched as the ch.10 hand-off).
Each figure: code-computed coordinates from the pinned numbers, role="img" +
aria-label, explicit viewBox, dark-safe, NO text overlaps (halo text when crossing
lines), NO caret ^ (Unicode superscripts; plain words inside SVG), NO raw $ in SVG
text, labels ≥ 10, badge digits ≥ 10.5 dark-on-light. Caption under every figure;
the surrounding prose must REFERENCE each figure.

## QUIZ CONTRACT (5 items; seated key [4,1,2,4,0] — item i's correct option index)
5 options each, one clearly best answer at the seated index, distractors teaching
real misreadings (the FI direction sign, h = TI/FI vs FI/TI, the IDC/ODC extremes
mix-up), explain ≥ 60 chars each. Title 'Check yourself'.
Keys: item1 answer 4, item2 answer 1, item3 answer 2, item4 answer 4,
item5 answer 0.

## EXERCISES CONTRACT (kind: 'exercises'; 6 sets L1..L6; census EXACTLY 3/3/2/2/1/1)
Levels L1-L6 (recall → design). Every question: q + solution (string[] steps, the
Cengage chain: Split/Take/Check/Now,/So,/Hence — one move per line) + answer.
≥ 2 questions carry solution figures (from the 2-figure contract). Use the carried
registers plus small new registers you invent — but ANY new number must be simple
arithmetic derivable from the pinned base numbers (mass scalings, the extremes
formula ω²r(1±1/n), h = TI/FI, and the power identity are safe; do not invent raw
geometric reads you cannot compute).

## LAW (absolute)
- STUDY-NEVER-REPRODUCE: no book sentence/figure/example copied; your exposition
  and drawings are OUR OWN from OUR registers.
- No caret ^ anywhere outside $...$ KaTeX; no raw $ in SVG text; no Markdown
  symbols in prose; superscripts as Unicode (m s⁻², rad s⁻¹, 10²) or $...$.
- Word floor ≥ 6,000 counted words (honest prose; derivations/solutions count).
- TypeScript must compile: strict types, no any, template literals for SVG.
- Return (in your final message): the file path + word count + figure census
  (body/solution) + confirmation the quiz keys match the seated contract.
