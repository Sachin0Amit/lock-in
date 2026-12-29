# SPEC tom902 — seat 9.2 'Ships, Aircraft and Turning Vehicles'

You are one authoring agent of the ENG RUN 52 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch09-wip/part-tom902.ts`
(TypeScript, default export `lessonTom902`). You see nothing else — this spec is
your whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Same voice as the whole chapter (docs/project/ELI5_PEDAGOGY.md): tiny sentences (aim
≤ 15 words, cap ~25), ONE idea per sentence; home-first analogies (a boat rocking in
the bath; the spinning bicycle wheel that steers your hands; a shopping trolley
loading one side) BEFORE each technical name; name-and-gloss; warm coach voice;
show-then-tell. KEEP the Cengage anchors: formal definition callouts open with the
official sentence and gain "In five-year-old words: …" INSIDE the same callout;
solutions keep the staircase (Sol. inline, Now, / So, / Hence, terminal ∴, NO step
numbers). Math stays math: $...$ KaTeX spans exact.

## 1. The laws (absolute)
- NO caret `^` ANYWHERE (amendment 15): Unicode superscripts (ω², rad·s⁻¹, kg·m²,
  N·m, kg·m²·s⁻¹) or $...$ KaTeX — SVG text, aria-labels, captions, quiz, exercises
  included.
- No bare `$` outside pairs; no markdown in strings; ids/titles EXACTLY as given.
- Every `<svg` carries `aria-label=`. Amendment 16: badges ≥ 10.5 units; pills ≥ 9.5,
  width from label; labels ≥ 9.5 px; NOTHING outside the viewBox; no crowded stacks.
- Dark-mode safe figures; every figure referenced by nearby prose.
- Numbers EXACTLY at 6 dp from §3; EXACT ones marked proudly.
- STUDY-NEVER-REPRODUCE absolute: our registers only.

## 2. The lesson contract (exact)
```ts
import type { Block, Lesson } from '../../../types'
// ...helper family tomB (ONLY this seat, palette c510, font f510)...
// ...tomBF1..tomBF6 body figures + tomBS1, tomBS2 solution figures...
export const lessonTom902: Lesson = {
  id: 'tom-ships-aircraft-turning-vehicles',
  number: '9.2',
  title: 'Ships, Aircraft and Turning Vehicles',
  concepts: [6-8 chips: 'the ship register', 'the roll-zero law', 'the pitching couple',
    'the aircraft register', 'the gyroscopic couple of the wheels', 'the engine-sense
    cancellation', 'the inner and outer wheel loads', 'the tip-limit speed'],
  objectives: [4 imperative items],
  prerequisites: ['tom-gyroscopic-couple-derived'],
  sources: ['eng-tm-ch09-gyro-ground', 'eng-tm-ch09-vehicle-register', 'gate-2026-me-syllabus'],
  blocks: [ ...see §4... ],
}
export default lessonTom902
```

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm9.py, g = 9.81)
**The ship/aircraft axis law (S2e):** a rotor spinning fore-aft (X): ROLLING
(precession ∥ X) → G = 0 EXACT (parallel vectors never couple); PITCHING (precession
about the transverse Y) → couple about the vertical Z, magnitude I·ω·ω_p (yawing the
ship); STEERING (precession about the vertical Z) → couple about the transverse Y,
magnitude I·ω·ω_p (pitching the ship). The aircraft propeller: PITCH-UP → a yaw
couple; YAW → a pitch couple; same law, same cross products.
**The ship stabilizer R9c:** rotor m = 480 kg, r = 1.10 m → I = 290.4 EXACT kg·m².
N = 1200 rpm → ω = 125.663706 rad·s⁻¹ (= 40π EXACT). L = 36492.740264 kg·m²·s⁻¹.
Gimbal precession ω_p = 0.15 rad·s⁻¹ → **G = 5473.911040 N·m (= 1742.4π EXACT)**.
A 6000 N·m wave couple asks ω_p = 0.164416 rad·s⁻¹ (an easy gimbal ask, < 0.2).
**The aircraft R9d:** rotor I = 12 kg·m², ω = 314.159265 rad·s⁻¹ (3000 rpm), pitch
rate ω_p = 0.6 rad·s⁻¹ → **G = 2261.946710 N·m**; at ω_p = 1.2 → G = 4523.893419
N·m (EXACTLY double).
**The four-wheel vehicle R9e:** m = 1200 kg, I_w = 0.9 kg·m² per wheel (×4), r_w =
0.30 m, track b = 1.5 m, CG height h = 0.6 m, engine rotor I_E = 2.0 kg·m² on a 2:1
driveline spinning OPPOSITE the wheels, v = 15 m·s⁻¹ (54 km/h), R = 40 m. ω_p = v/R
= 0.375 EXACT rad·s⁻¹. ω_w = v/r_w = 50 EXACT rad·s⁻¹. **C_w = 4·I_w·ω_w·ω_p = 67.5
EXACT N·m.** ω_E = 100 EXACT rad·s⁻¹. **C_E = 75 EXACT N·m.** Net reactive couple in
the wheels' press-outer direction: C_w − C_E = **−7.5 EXACT N·m** — the engine sense
WINS, so the NET gyroscopic couple presses the INNER wheels. F_c = m·v²/R = 6750
EXACT N; the centrifugal couple F_c·h = 4050 EXACT N·m presses the OUTER wheels.
W = 11772 EXACT N; static per wheel = 2943 EXACT N. Per-wheel transfers: gyro
|−7.5|/(2b) = 2.5 EXACT N, centrifugal 4050/(2b) = 1350 EXACT N. **Outer wheel load =
4290.5 N; inner wheel load = 1595.5 N** (sum = W/2 EXACT; inner still grounded). The
gyro share of the transfer = 2.5/1350 = 0.001852 (0.185%). Tip-limit speed: v²_tip =
g·b·R/(2h) = 490.5 EXACT m²·s⁻² → **v_tip = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹**.
**The direction identity (engine cross products):** forward-rolling LEFT turn: L
along +Y (left), ω_p along +Z (up) → active couple on the wheel −X (rearward); the
reactive couple on the frame +X (forward); rotation about +X maps +Y (left) toward
+Z (up), so the LEFT/INNER side RISES and the RIGHT/OUTER side is PRESSED. cross(X,Y)
= Z (the identity the prose may name).

## 4. The blocks (order FIXED)
1. para — the hook: a ship in a storm, a plane nosing up, a car leaning into a curve;
   one law prices all three. Recall seat 9.1's G = I·ω·ω_p and the reactive couple on
   the frame. Promise the registers.
2. heading 'The ship register' + paras: the rotor spins fore-aft; walk the three
   motions. ROLL → G = 0 EXACT (the axis precesses about ITSELF — nothing to change).
   PITCH (bow rises/falls; precession about the transverse axis) → the reactive couple
   yaws the ship. STEER (precession about the vertical) → the reactive couple pitches
   the ship. Callout (theorem) with the formal axis law + the five-year-old gloss.
3. figure tomBF1 — the ship with its three motions: roll/pitch/steer arrows and the
   resulting couple axes each one wakes (roll's arrow dashed with '0 EXACT').
4. heading 'The stabilizer priced' + paras: the R9c rotor (I = 290.4 EXACT, ω =
   125.663706, L = 36492.740264); the gimbal precession ω_p = 0.15 → G = 5473.911040
   N·m (= 1742.4π EXACT); the wave ask 6000 N·m → ω_p = 0.164416. The stabilizer
   idea: the SHIP'S roll precesses the rotor and the reactive couple fights the roll.
5. figure tomBF2 — the stabilizer rotor in its gimbal frame with the register numbers.
6. heading 'The aircraft register' + paras: the propeller spins fore-aft; pitch-up →
   yaw couple; yaw → pitch couple; R9d priced: G = 2261.946710 N·m at ω_p = 0.6;
   doubled pitch rate → 4523.893419 N·m (EXACTLY double). Why pilots feel the nose
   swing on pitch inputs.
7. figure tomBF3 — the aircraft with the pitch input and the yaw couple answer.
8. heading 'The four-wheel vehicle' + paras: the R9e setup (wheels spin transverse;
   the turn precesses them about the vertical; the couple acts about the LONGITUDINAL
   axis → inner/outer load transfer, not front/rear). C_w = 67.5 EXACT; the engine on
   its 2:1 driveline opposite the wheels: C_E = 75 EXACT; net C_w − C_E = −7.5 EXACT
   (engine sense wins → presses the inner wheels). The direction identity in prose
   (the cross-product chain + the +X rotation mapping left toward up).
9. figure tomBF4 — the plan view of the left turn: R = 40, the wheel couple and the
   engine couple arrows, the net −7.5 N·m callout.
10. heading 'The load ledger' + paras: centrifugal F_c = 6750 EXACT N, couple F_c·h =
    4050 EXACT N·m pressing OUTER; per-wheel transfers gyro 2.5 EXACT vs centrifugal
    1350 EXACT; the ledger: outer 2943 + 1350 − 2.5 = 4290.5 N; inner 2943 − 1350 +
    2.5 = 1595.5 N; sum = W/2 EXACT; inner still grounded; the honest smallness:
    0.001852 (0.185%) — gyroscopics rarely decides car handling, it decides ships and
    aircraft.
11. figure tomBF5 — the wheel-load ledger: stacked bars per wheel (static, ±
    centrifugal, ∓ gyro) with the 4290.5 / 1595.5 tops.
12. heading 'The tip-limit speed' + para: the balance W·b/2 = F_c·h → v²_tip =
    g·b·R/(2h) = 490.5 EXACT → v_tip = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹ — our car
    at 54 km/h sits inside the line; the inner wheel at 1595.5 N is the drama.
13. figure tomBF6 — the v-vs-R map with the tip-limit curve for this car and the
    register point (15 m·s⁻¹, 40 m) safely inside.
14. example {title: 'Pricing the four-wheel ledger', steps: the full staircase from
    ω_p = 0.375 EXACT through both couples to the 4290.5/1595.5 ledger} + answer.
15. terms — 7 entries (the ship register, the roll-zero law, the stabilizer couple,
    the yaw-on-pitch law, the gyroscopic couple of the wheels, the engine-sense
    cancellation, the tip-limit speed).
16. quiz — 'Check yourself — seat 9.2', 5 × 5, key EXACTLY [3, 1, 3, 4, 2], explains
    ≥ 60 chars.
17. exercises — census 3/3/3/3/2/1 across L1..L6, step-array solutions on the
    staircase, register numbers + engine-pinned variants only (new I·ω products for
    the stabilizer family, new v/R pairs, the doubled-pitch-rate law, the axis-law
    table cases, the per-wheel transfers). Solution figures tomBS1 (the direction
    identity panel: L +Y, ω_p +Z, active −X, reactive +X → outer pressed) and tomBS2
    (the engine-sense cancellation panel: 67.5 − 75 = −7.5 drawn as opposing bars)
    attached to suitable questions.

## 5. Self-check before writing the file
- Counted words ≥ 6000. Key === "[3,1,3,4,2]". No `^`; no bare $; aria parity; no
  out-of-viewBox text; tiny sentences everywhere but the formal anchors.
