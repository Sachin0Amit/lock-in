# SPEC tom403 — seat 4.3 'Pressure Angle and Undercutting' (ENG RUN 44)

You are ONE authoring agent of the LockIn engineering swarm. Your SINGLE deliverable:
the complete TypeScript lesson part file

`/home/z/my-project/lock-in/docs/research/tm-ch04-wip/part-tom403.ts`

Do NOT touch any other file. Do NOT run git. Write the file to disk EARLY and OFTEN
(staged: (1) header + helper family + figure functions; (2) body blocks; (3) quiz +
exercises) so a partial stage still parses as TypeScript. Finish all three stages.

## THE LESSON IDENTITY (verbatim)
- export const lessonTom403: Lesson = { ... }  (also `export default lessonTom403`)
- import type { Block, Lesson } from '../../../src/data/library/types'
- id: 'tom-pressure-angle-undercutting'  (kebab-case, stable forever)
- number: '4.3'   title: 'Pressure Angle and Undercutting'
- concepts: 6-8 chips (pressure angle, side thrust, force transmission, base-circle
  sizing, follower offset, radius of curvature, undercutting, cam profile quality)
- objectives: 5-6 reader capabilities
- prerequisites: ['tom-cam-profile-construction']
- sources: ['khurmi-gupta-theory-of-machines-ch20-cams', 'metu-ocw-me301-cam-size']
- helper family letter **tomN** with palette const **c403** and font const **f403**
  (your file's private names; other seats use tomL/tomM — never reuse tomA..tomK):
  const c403 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
  const f403 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
  Helper set (clone the ch.3 helper shape exactly, renaming): svg wrapper
  `tomNSvg(w,h,label,body)`; `tomNTxt(x,y,s,size=13,color,anchor='middle',weight='600')`;
  `tomNLine`, `tomNRect`, `tomNCirc`, `tomNDot`, `tomNPoly`, `tomNArrow`, `tomNBadge`,
  `tomNPill` (width `ceil(len*size*0.62+24)`), `tomNHalo` (white paint-order halo).

## TEACHING ARC (write 10-14 body sections; ≥ 6,000 counted words)
1. Opening: seat 4.2 drew a profile that honours the program — but a cam must
   also PUSH the follower without jamming it. The pressure angle α (the angle
   between the follower's motion direction and the normal to the pitch curve)
   is the force-transmission dial: the useful axial component of the contact
   force rides cos α, the side thrust that bends the follower in its guides
   rides sin α. Too large α and a reciprocating follower jams in its bearings.
2. The inline law, derived: for a central follower, tan α = |ds/dφ| / r with
   r = prime + s — derived from the polar tangent geometry (the normal leans
   off the radial line by ψ with tan ψ = r/r′; the complement is α). THE
   ENGINE'S TWO-ROAD WITNESS: the analytic α and the α measured from the
   CONSTRUCTED normals of seat 4.2's profile are machine-close at every
   checked pose (14.9959402 / 17.8188889 / 11.1653624° on the SHM rise;
   0.3218562 / 9.9982065 / 22.2571049 / 13.7020608° on the uarm return).
   BODY FIGURE: the pressure-angle anatomy (the normal, the axis, α drawn).
3. THE α CENSUS ON THE REGISTER: SHM rise α_max = 17.8188889° at mid-leg
   (the slope 22.5 mm rad⁻¹ peaks on the radius 70); uarm return α_max =
   22.2571049° at mid-leg (the slope peak 28.6478898 mm rad⁻¹ on the radius
   70); uniform velocity worst AT THE LEG START (14.5975786° — constant
   slope meets the smallest radius); cycloidal α_max = 22.2571049° (the same
   peak slope as uarm, but a smoother path to it); the whole-program scan
   max = 22.2571049°. BODY FIGURE: α(φ) for the SHM rise and uarm return on
   one frame with the mid-leg peaks named.
4. THE 30° BAR AND THE SIZING LEVER: practice limits α_max ≈ 30° for
   translating roller followers (35°+ where guides are generous); the lever
   is the base circle. Required prime for the uarm leg at α ≤ 30°:
   28.6478898/tan 30° = 49.6196006 mm → base ≥ 34.6196006 mm (our 40 mm
   passes with margin). The STRESSED VARIANT: prime 45 seats atan(28.6478898/45)
   = 32.4816366° — VIOLATES; the honest sizing story. BODY FIGURE: α_max vs
   prime radius (the requirement and the violation on one curve).
5. THE OFFSET LEVER, PRICED HONESTLY: placing the axis at e = 15 mm on the
   rise-helpful side: d₀ = √(55² − 15²) = 52.9150262 mm; tan α_rise =
   (ds/dφ − e)/(d₀ + s): the rise α_max DROPS to 6.3488562° (from
   17.8188889°); the geometric cross-check machine-close (6.3007481 at 60°).
   THE HONEST COST: the return pays — tan α_return = (|ds/dφ| + e)/(d₀ + s):
   return α_max RISES to 32.7281997° (from 22.2571049°). The offset is a
   trade, not a free lunch — engine-pinned both sides. BODY FIGURE: the
   offset trade strip.
6. THE CURVATURE DIAL: the profile must also be RIDEABLE — the roller needs
   the pitch curve's radius of curvature to exceed its own radius.
   ρ_pitch = (r² + r′²)^(3/2)/(r² + 2r′² − r·r″) with ANALYTIC derivatives;
   the working profile's curvature = ρ_pitch − r_r; UNDERCUTTING when
   ρ_pitch < r_r (the roller cannot ride the curve without gouging the
   profile — the drawn profile self-intersects at the nose). BODY FIGURE:
   the curvature census (ρ(φ) over the program with the roller-15 bar).
7. THE PROGRAM'S CURVATURE CENSUS: ρ at 0° = 142.3529412 (r′ = 0, r″ = 33.75
   EXACT), at 60° = 67.2315360 (r″ = 0 mid-leg), at 120° = 60.8421053; the
   program ρ_min = 51.1669797 mm at 210° (the uarm mid-leg) — vs the roller
   15: SAFE with a 36.1669797 mm margin. The mitigations named (smaller
   roller — contact-stress limited; larger cam; internal cam).
8. THE STRESSED VARIANT THAT ACTUALLY UNDERCUTS: prime 35 (base 20), lift
   45, 90° SHM leg: r″(0) = π²S/(2β²) = 90 EXACT mm rad⁻²; ρ(0) = r²/(r−r″)
   = 1225/(−55) = −22.2727273 — NEGATIVE (a cusp); the ρ denominator crosses
   zero at x = 0.1956065 of the rise (the pitch curve's inflection);
   19.70075 percent of the leg undercuts. The FIX, quantified: the scan
   seats the minimum safe prime at 90.5 mm. BODY FIGURE: the stressed
   failure (the cusp, the zero crossing, the shaded undercut region).
9. The design loop assembled: choose the law (4.1) → size the base circle
   against α (this lesson's lever) → check ρ against the roller (the
   undercutting bar) → iterate; the three dials read together.
10. Close with the chapter hand-off: the kinematics of the cam is complete —
    the program (4.1), the shape (4.2), the force-geometry and the
    rideability bar (this lesson); ch.5 hands the machine to the gearing
    chapters where tooth profiles take the same 'trace-point vs envelope'
    logic one mesh further.

## PINNED WITNESS NUMBERS (USE EXACTLY; engine truth from pin_check_tm4.py
## 113/113 — never round differently, never invent)
Inline α: SHM rise at 30/60/90° = 14.9959402 / 17.8188889 / 11.1653624°;
SHM α_max 17.8188889° (slope 22.5 mm rad⁻¹ on radius 70); uarm return at
151/180/210/240° = 0.3218562 / 9.9982065 / 22.2571049 / 13.7020608°; uarm
α_max 22.2571049° (slope 28.6478898 mm rad⁻¹ on radius 70); uniform
velocity α at leg start 14.5975786° (slope 14.3239449); cycloidal α_max
22.2571049°; program scan max 22.2571049°; required prime 49.6196006 mm,
required base 34.6196006 mm; stressed α at prime 45 = 32.4816366°; offset:
d₀ 52.9150262 mm, rise α at 60° 6.3017597°, rise α_max 6.3488562°,
geometric 6.3007481, return α at 195° 26.0998472°, return α_max
32.7281997°; curvature: ρ(0°) 142.3529412 (r″ 33.75 EXACT), ρ(60°)
67.2315360, ρ(120°) 60.8421053, ρ_min 51.1669797 mm at 210°, margin
36.1669797; stressed: r″(0) 90 EXACT, ρ(0) −22.2727273, denominator zero
x = 0.1956065, undercut fraction 0.1970075 (19.70075 percent), fix prime
90.5 mm; roller radius 15; base 40; prime 55; ω = 20 rad s⁻¹.

## FIGURE CONTRACT (≥ 6 body + ≥ 2 solution figures; all code-computed SVG)
Body: (1) the pressure-angle anatomy (the contact normal, the follower
axis, α drawn at one pose, the axial/side-thrust split); (2) the α(φ)
census (SHM rise + uarm return, the mid-leg peaks named); (3) the
base-circle lever (α_max vs prime radius, the 49.62 requirement and the
32.48 violation marked); (4) the offset trade strip (rise 6.35° vs return
32.73°); (5) the curvature census (ρ(φ) over the program, ρ_min 51.17 at
210°, the roller-15 bar); (6) the stressed failure figure (the cusp, the
zero crossing, the shaded undercut region).
Solution figures: (a) the α-check recipe strip (the two-road check on one
pose); (b) the undercut-margin deck (safe / stressed / fix on one strip).
Each figure: code-computed coordinates from the pinned numbers, role="img"
+ aria-label, explicit viewBox, dark-safe, NO text overlaps (halo text when
crossing lines), NO caret ^ (Unicode superscripts), NO raw $ in SVG text,
labels ≥ 10, badge digits ≥ 10.5 dark-on-light. Caption under every figure;
the surrounding prose must REFERENCE each figure.

## QUIZ CONTRACT (5 items; seated key [0,4,2,1,4] — item i's correct option index)
5 options each, one clearly best answer at the seated index, distractors teaching
real misreadings (the tan-α numerator/denominator swap, the offset as a free
lunch, ρ vs r_r direction, the fix-levyer confusion), explain ≥ 60 chars each.
Title 'Check yourself'.
Keys: item1 answer 0, item2 answer 4, item3 answer 2, item4 answer 1,
item5 answer 4.

## EXERCISES CONTRACT (kind: 'exercises'; 6 sets L1..L6; census EXACTLY 3/3/2/2/1/1)
Levels L1-L6 (recall → design). Every question: q + solution (string[] steps,
the Cengage chain: Split/Take/Check/Now,/So,/Hence — one move per line) + answer.
≥ 2 questions carry solution figures (from the 2-figure contract). Use the
pinned registers — ANY new number must be simple arithmetic derivable from the
pinned base numbers (the α ratios at the pinned stations, the sizing-levier
division, the ρ margin sums, the offset trade arithmetic already pinned; do
not invent raw geometric reads you cannot compute).

## LAW (absolute)
- STUDY-NEVER-REPRODUCE: no book sentence/figure/example copied; your exposition
  and drawings are OUR OWN from OUR registers.
- No caret ^ anywhere outside $...$ KaTeX; no raw $ in SVG text; no Markdown
  symbols in prose; superscripts as Unicode (m s⁻², rad s⁻¹, 10²) or $...$.
- Word floor ≥ 6,000 counted words (honest prose; derivations/solutions count).
- TypeScript must compile: strict types, no any, template literals for SVG.
- Return (in your final message): the file path + word count + figure census
  (body/solution) + confirmation the quiz keys match the seated contract.
