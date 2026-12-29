# SPEC tom903 — seat 9.3 'Gyroscopic Stability Priced'

You are one authoring agent of the ENG RUN 52 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch09-wip/part-tom903.ts`
(TypeScript, default export `lessonTom903`). You see nothing else — this spec is
your whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Same chapter voice (docs/project/ELI5_PEDAGOGY.md): tiny sentences (aim ≤ 15 words,
cap ~25), ONE idea per sentence; home-first analogies (a spinning top on the table;
the toy gyroscope that would rather slide sideways than fall; a cyclist leaning into
a corner) BEFORE each technical name; name-and-gloss; warm coach; show-then-tell.
KEEP the Cengage anchors: formal definition callouts open with the official sentence
and gain "In five-year-old words: …" INSIDE the same callout; solutions keep the
staircase (Sol. inline, Now, / So, / Hence, terminal ∴, NO step numbers). Math stays
math: $...$ KaTeX spans exact.

## 1. The laws (absolute)
- NO caret `^` ANYWHERE (amendment 15): Unicode superscripts (ω², rad·s⁻¹, kg·m²,
  N·m) or $...$ KaTeX everywhere — SVG text, aria-labels, captions, quiz, exercises.
- No bare `$` outside pairs; no markdown in strings; ids/titles EXACTLY as given.
- Every `<svg` carries `aria-label=`. Amendment 16: badges ≥ 10.5 units; pills ≥ 9.5,
  width from label; labels ≥ 9.5 px; NOTHING outside the viewBox; no crowded stacks.
- Dark-mode safe; every figure referenced by nearby prose.
- Numbers EXACTLY at 6 dp from §3; EXACT ones marked proudly.
- STUDY-NEVER-REPRODUCE absolute: our registers only.

## 2. The lesson contract (exact)
```ts
import type { Block, Lesson } from '../../../types'
// ...helper family tomC (ONLY this seat, palette c511, font f511)...
// ...tomCF1..tomCF6 body figures + tomCS1, tomCS2 solution figures...
export const lessonTom903: Lesson = {
  id: 'tom-gyroscopic-stability-priced',
  number: '9.3',
  title: 'Gyroscopic Stability Priced',
  concepts: [6-8 chips: 'the disc on an arm', 'the gravity couple', 'the precession
    rate', 'the spin-doubling law', 'the forged-rotor law', 'the two-wheeler lean',
    'the gyro share', 'the nutation honesty'],
  objectives: [4 imperative items],
  prerequisites: ['tom-ships-aircraft-turning-vehicles'],
  sources: ['eng-tm-ch09-gyro-ground', 'feynman-vol1-ch20-gyro', 'eng-tm-ch09-vehicle-register'],
  blocks: [ ...see §4... ],
}
export default lessonTom903
```

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm9.py, g = 9.81 m·s⁻²)
**The disc on an arm R9b:** m = 6 kg, r = 0.15 m → I = 0.0675 EXACT kg·m². Arm l =
0.35 m → the gravity couple C = m·g·l = 20.601 EXACT N·m (the top-heavy ask). N =
900 rpm → ω = 94.247780 rad·s⁻¹ (= 30π EXACT). L = 6.361725 kg·m²·s⁻¹ (= 2.025π
EXACT). **ω_p = C/(I·ω) = 3.238273 rad·s⁻¹** — the toy walks its circle at that
rate. Small-precession law: ω_p/ω = 0.034359 < 0.05 (the formula's honesty demand).
Precession period T = 2π/ω_p = 1.940289 s. **Spin-doubling law:** N = 1800 rpm
(ω = 188.495559) → ω_p = 1.619136 rad·s⁻¹ — EXACTLY half (fixed couple, doubled L,
half the walk rate). **Forged-rotor law:** same mass at r = 0.20 m → I = 0.12 EXACT
kg·m² (the ratio 16/9 = 1.777778× the thin-disc I) → ω_p = 1.821528 rad·s⁻¹ =
ω_p × (9/16) EXACT — heavier rim, slower walk.
**The two-wheeler R9f:** m = 200 kg (machine + rider), CG height h = 0.7 m, I_w =
0.8 kg·m² per wheel (×2), r_w = 0.30 m, engine rotor I_E = 0.4 kg·m² on a 2:1
driveline spinning the SAME sense as the wheels, v = 10 m·s⁻¹ (36 km/h), R = 40 m.
ω_p = 0.25 EXACT rad·s⁻¹. ω_w = 33.333333 rad·s⁻¹ (= 100/3 EXACT). C_wheels =
13.333333 N·m; ω_E = 66.666667 rad·s⁻¹ (= 200/3 EXACT); C_engine = 6.666667 N·m;
**C_g = 20 EXACT N·m** (same sense → the two ADD). F_c = m·v²/R = 500 EXACT N;
F_c·h = 350 EXACT N·m. W·h = 1373.4 EXACT N·m. **Textbook small-angle:** tan θ =
v²/(gR) + C_g/(W·h) = 0.269404 → **θ_textbook = 15.077764°**. **Exact solve**
W·h·sin θ = F_c·h·cos θ + C_g → **θ_exact = 15.105601°** (the cos-correction costs
0.027837°). **Gyro share** of the lean demand = C_g/(F_c·h + C_g) = 20/370 = 2/37
EXACT = 0.054054 (5.4%).
**The stabilizer price (S3c):** the same 6000 N·m ask priced on two rotors — the
ship rotor (I = 290.4 kg·m², ω = 125.663706 rad·s⁻¹) walks at ω_p = 0.164416
rad·s⁻¹; the aircraft rotor (I = 12 kg·m², ω = 314.159265 rad·s⁻¹) walks at ω_p =
1.591550 rad·s⁻¹ — the ratio is EXACTLY (I_ship·ω_ship)/(I_aircraft·ω_aircraft):
big L buys a lazy, gentle walk.
**The nutation honesty (Feynman):** uniform precession is A solution of the motion
equations, not the whole motion; real rotors WOBBLE about the mean precession — that
wobble is called nutation; the formula prices the mean, the wobble rides on top. No
number pinned — stated honestly.

## 4. The blocks (order FIXED)
1. para — the hook: the spinning top that will not fall; it slides SIDEWAYS instead.
   Name the mystery (seat 9.1's law at work), promise the prices: what sets the walk
   rate, what a rim is worth, what a cyclist's lean is made of.
2. heading 'The toy gyroscope' + paras: the disc-on-arm register R9b — the arm, the
   disc, the gravity couple C = 20.601 EXACT N·m trying to tip it, the spin L =
   6.361725 refusing, the compromise: the axis WALKS about the vertical at ω_p =
   3.238273 rad·s⁻¹. Callout (definition): "The precessional angular velocity ω_p =
   C/(I·ω) — the rate at which a steady couple C walks the spin axis of a rotor of
   inertia I spinning at ω. In five-year-old words: …".
3. figure tomCF1 — the disc-on-arm register: the pivot, the arm 0.35 m, the disc
   (m = 6, r = 0.15), the gravity-couple arrow, the ω_p walk arrow about the vertical.
4. heading 'What the walk rate obeys' + paras: ω_p = C/(I·ω): slower walk for faster
   spin, denser rim, shorter arm; the register priced: 900 rpm → 3.238273; the ratio
   ω_p/ω = 0.034359 < 0.05 — the small-precession law the formula assumes; the
   period T = 1.940289 s per lap.
5. figure tomCF2 — the hyperbola ω_p vs spin speed with the two register points
   (900 rpm → 3.238273; 1800 rpm → 1.619136, exactly half).
6. heading 'The spin-doubling law' + para: fixed C, doubled ω → ω_p halved EXACTLY;
   why real gyroscope rotors spin as fast as the bearings forgive.
7. heading 'The forged-rotor law' + paras: same 6 kg moved to r = 0.20 → I = 0.12
   EXACT (16/9 = 1.777778×) → ω_p = 1.821528 = ×(9/16) EXACT; the design lesson:
   inertia is bought at the rim; a heavier rim is a lazier walk.
8. figure tomCF3 — the two rotors side by side (same mass, different radii) with
   their I and ω_p values and the 9/16 tag.
9. heading 'The two-wheeler lean' + paras: the R9f register; the three couples in
   the lean balance — the centrifugal F_c·h = 350 EXACT tipping OUT, the gyro C_g =
   20 EXACT (same sense, adds), the righting W·h·sin θ; the textbook small-angle
   formula tan θ = v²/(gR) + C_g/(W·h) = 0.269404 → θ_textbook = 15.077764°; the
   exact solve W·h·sin θ = F_c·h·cos θ + C_g → θ_exact = 15.105601°; the honesty:
   the cos-correction costs 0.027837° at this lean. Callout (theorem): the formal
   lean-balance statement + the five-year-old gloss.
10. figure tomCF4 — the leaning bike: the three couple arrows drawn about the contact
    line with their values (350 / 20 / righting), θ_exact marked.
11. heading 'The gyro share' + para: C_g/(F_c·h + C_g) = 20/370 = 2/37 EXACT =
    0.054054 — the lean is mostly centrifugal; the gyroscopic couple is the quiet 5.4%
    rider; countersteering named as the fast-input cousin (qualitative, honest).
12. figure tomCF5 — the lean-demand split bar (350 vs 20, the 2/37 tag) with the
    textbook-vs-exact θ pair beside it.
13. heading 'The stabilizer price' + paras: the same 6000 N·m ask on two rotors —
    ship 0.164416 vs aircraft 1.591550 rad·s⁻¹; the ratio EXACTLY (I·ω) ship over
    aircraft; big L buys a lazy walk; connect back to 9.2's registers.
14. figure tomCF6 — the two-rotor price comparison (bars of ω_p with the I·ω labels).
15. heading 'The nutation honesty' + para: Feynman's caution — uniform precession is
    A solution, not the whole story; the real top WOBBLES about the mean walk
    (nutation); the formula prices the mean; the wobble rides on top; the engineer's
    takeaway: design for the mean, damp the wobble.
16. terms — 7 entries (the gravity couple, the precessional angular velocity, the
    small-precession law, the spin-doubling law, the lean balance, the gyro share,
    nutation).
17. quiz — 'Check yourself — seat 9.3', 5 × 5, key EXACTLY [1, 4, 0, 3, 3], explains
    ≥ 60 chars.
18. exercises — census 3/3/3/3/2/1 across L1..L6, step-array solutions on the
    staircase, register numbers + engine-pinned variants only (new arm lengths → new
    C → new ω_p; new spin speeds via the doubling law; new r pairs via the 9/16 law;
    new v/R pairs through the lean solve; the 2/37-share inversions). Solution
    figures tomCS1 (the exact-vs-textbook lean solve panel: the two curves crossing
    at θ_exact) and tomCS2 (the two-rotor stabilizer price panel) attached to
    suitable questions.

## 5. Self-check before writing the file
- Counted words ≥ 6000. Key === "[1,4,0,3,3]". No `^`; no bare $; aria parity; no
  out-of-viewBox text; tiny sentences everywhere but the formal anchors.
