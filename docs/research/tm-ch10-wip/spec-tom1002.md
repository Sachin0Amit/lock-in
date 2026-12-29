# SPEC tom1002 — seat 10.2 'Damping: the Three Regimes'

You are one authoring agent of the ENG RUN 53 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch10-wip/part-tom1002.ts`
(TypeScript, default export `lessonTom1002`). You see nothing else — this spec is
your whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Author in the ELI5 voice of docs/project/ELI5_PEDAGOGY.md: tiny sentences (aim ≤ 15
words, cap ~25), ONE idea per sentence; home-first analogies (a door closer that
shuts the door gently; honey on a spoon; a swing that dies when you stop pumping;
a car's shock absorber stopping the bobbing) BEFORE each technical name; name-and-gloss
(bold the technical word at first use with a one-line plain gloss); warm coach voice
(direct "you", tiny questions); show-then-tell. KEEP the Cengage anchors: formal
definition callouts open with the official sentence and gain an ELI5 gloss line
INSIDE the same callout ("In five-year-old words: …"); exercise solutions keep the
staircase (Sol. inline, then Now, / So, / Hence, and the terminal ∴ line, NO step
numbers). Math stays math: $...$ KaTeX spans keep exact LaTeX.

## 1. The laws (absolute)
- NO caret `^` ANYWHERE (amendment 15): Unicode superscripts (ωₙ, ω_d, e⁻⁵, rad·s⁻¹,
  N·s·m⁻¹) or $...$ KaTeX. Includes SVG text, aria-labels, captions, quiz
  options/explains, exercise solutions.
- No bare `$` outside $...$ pairs; no markdown in strings; ids/titles EXACTLY as given.
- Every `<svg` carries `aria-label=`. Amendment 16: badges ≥ 10.5 units (dark digit on
  light disc); pill labels ≥ 9.5 units, pill width computed from the label; no
  white-on-white self-halo. Labels ≥ 9.5 px, generous spread, NOTHING outside the
  viewBox (ch.9's audit fixed 27 crowded/out-of-box labels — do not repeat).
- Figures dark-mode safe (no pure black strokes/fills, no white-on-white); every
  figure referenced by nearby prose.
- Every number quoted from §3 EXACTLY at 6 dp; EXACT ones marked proudly.
- STUDY-NEVER-REPRODUCE: all content OUR OWN from OUR registers.

## 2. The lesson contract (exact)
```ts
import type { Block, Lesson } from '../../../types'
// ...helper family tomE (ONLY this seat uses tomE names, palette c513, font f513)...
// ...tomEF1..tomEF6 body figures + tomES1, tomES2 solution figures...
export const lessonTom1002: Lesson = {
  id: 'tom-damping-three-regimes',
  number: '10.2',
  title: 'Damping: the Three Regimes',
  concepts: [6-8 chips: 'the dashpot', 'the damping coefficient c', 'the damping ratio ζ',
    'critical damping c_c', 'the underdamped regime', 'the critically damped regime',
    'the overdamped regime', 'the logarithmic decrement'],
  objectives: [4 imperative items ending with "...you can"],
  prerequisites: ['tom-natural-frequency-three-engines'],
  sources: ['eng-tm-ch10-feynman-oscillator', 'eng-tm-ch10-univphys-periodic', 'eng-tm-ch10-feynman-transients', 'gate-2026-me-syllabus'],
  blocks: [ ...see §4... ],
}
export default lessonTom1002
```
Block kinds: para, heading, figure, callout (tones: insight | theorem | definition |
caution), example {title, steps, figures?, answer?}, terms, quiz, exercises.

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm10.py, g = 9.81)
**The damped register R10b (the seat 10.1 oscillator grown a dashpot):** m = 2 kg,
k = 800 N·m⁻¹ → ωₙ = 20 EXACT rad·s⁻¹. **Critical damping c_c = 2m·ωₙ = 80 EXACT
N·s·m⁻¹.** Damping ratio ζ = c/c_c.
**Underdamped ζ = 0.25 (c = 20 EXACT):** damped frequency **ω_d = ωₙ·√(1−ζ²) =
20·√0.9375 = 19.364917 rad·s⁻¹**; damped period **T_d = 0.324462 s**; the envelope
A·e^(−ζωₙt). Log decrement δ = ζ·ωₙ·T_d = **1.622311**; per-cycle amplitude ratio
e^−δ = **0.197442** (each lap keeps ~20% of the last); per-cycle ENERGY ratio
0.038983 (each lap keeps ~4% of the energy); envelope at t = 1 s: e^(−5) = 0.006738
(0.67% left). Q = 1/(2ζ) = 2 EXACT. First zero crossing at T_d/4 = 0.081116 s.
ζ = 0.05 → c = 4 EXACT; ω_d = 19.974984 rad·s⁻¹ (within 0.13% of ωₙ — light damping
barely retunes the pace, it only eats the height). ζ = 0.5 → ω_d = 10√3 = 17.320508.
ζ = 0.9 → ω_d = 8.717798, T_d = 0.720731 s.
**Critical ζ = 1 (c = 80 EXACT):** the return x(t) = x₀(1+ωₙt)e^(−ωₙt) for a release
from x₀ = 0.05 at rest — the FASTEST return with no overshoot; at t = 1 s the motion
is 0.05·21·e⁻²⁰ = 4.27×10⁻⁸ m (gone). Callout the honest comparison: the underdamped
ζ = 0.25 sister is still swinging (first zero crossing at 0.081116 s), the overdamped
brother is still far from home (0.003695 m left at t = 0.5 s).
**Overdamped ζ = 2 (c = 160 EXACT):** the two roots s = −ωₙ(ζ±√(ζ²−1)): fast root
−74.641016 s⁻¹, slow root −5.358984 s⁻¹; the SLOW root runs the show (time constant
0.186603 s); release from 0.05 at rest → x(0.5 s) = 0.003695 m (7.4% left — sluggish;
no crossing, no swing).
**The critical family:** m = 8 kg, k = 800 → c_c = 160 EXACT (heavier heads need
fatter dashpots).
Derivation spine: m·ẍ + c·ẋ + k·x = 0; try x = e^(λt); the quadratic
m·λ² + c·λ + k = 0 → λ = −ζωₙ ± ωₙ√(ζ²−1); ζ < 1 → complex roots → decaying swing;
ζ = 1 → the double root −ωₙ → the fastest clean return; ζ > 1 → two real roots →
two die-away exponentials, the slow one wins.

## 4. The blocks (order FIXED)
1. para — the door-closer hook: a door with a closer never slams and never hangs —
   it glides home once. Push a raw swing instead and it loops and loops. Name the
   mystery force (damping); promise the three regimes. Introduce the register: the
   seat 10.1 oscillator plus a dashpot, ωₙ = 20 EXACT, c_c = 80 EXACT.
2. figure tomEF1 — the SDOF with its dashpot: wall, spring, mass, the piston-cylinder
   dashpot c, the three arrows (spring pull k·x, dashpot drag c·ẋ, inertia). Labels
   ≥ 10 px, everything inside.
3. heading 'The drag force and the damping ratio' + para: the drag is proportional to
   the speed (c·ẋ); the equation m·ẍ + c·ẋ + k·x = 0; the trial x = e^(λt); the
   quadratic; callout (definition): "The damping ratio is said to be ζ = c/c_c where
   c_c = 2m·ωₙ = 2√(km) is the critical damping coefficient — the damping that
   divides the swinging world from the gliding world. In five-year-old words: …".
4. heading 'The underdamped regime (ζ < 1)' + para: complex roots → the swing
   survives under the envelope; ω_d = ωₙ√(1−ζ²) = 19.364917 at ζ = 0.25; T_d =
   0.324462 s; callout (theorem): the formal law "For ζ < 1 the motion is
   x(t) = e^(−ζωₙt)·(A·cos(ω_d t) + B·sin(ω_d t)) with ω_d = ωₙ√(1−ζ²) — a swing
   whose pace is ω_d under a shrinking envelope of time constant 1/(ζωₙ).
   In five-year-old words: …".
5. figure tomEF2 — the decaying swing: x(t) for ζ = 0.25 with the e^(−ζωₙt)
   envelope curves drawn, the laps marked, the 0.197442 per-cycle ratio annotated.
6. heading 'Measuring the decay' + para: the log decrement δ = ζ·ωₙ·T_d = 1.622311;
   two successive peaks 0.197442 apart; the energy share 0.038983 per lap; the
   Q = 2 EXACT reading; the e^(−5) = 0.006738 one-second witness; ζ = 0.05 sister
   (ω_d = 19.974984 — retunes nothing, eats everything).
7. figure tomEF3 — the ζ-sweep of ω_d: the bar/curve family at ζ ∈ {0.05, 0.25,
   0.5, 0.9} (19.974984 / 19.364917 / 17.320508 / 8.717798), the ωₙ = 20 line.
8. heading 'The critically damped regime (ζ = 1)' + para: the double root; the return
   x₀(1+ωₙt)e^(−ωₙt); the 4.27×10⁻⁸ m one-second witness; no overshoot, fastest
   home; why door closers and meter needles live here. Callout (definition): the
   formal critical-damping sentence + ELI5 gloss.
9. figure tomEF4 — the three-regime race: release-from-0.05 curves for ζ = 0.25 /
   1 / 2 on one axis, each crossing or landing annotated (0.081116 s crossing /
   monotone fast / 0.003695 m left at 0.5 s).
10. heading 'The overdamped regime (ζ > 1)' + para: two real roots; the slow root
    −5.358984 s⁻¹ runs the show (time constant 0.186603 s); the 0.003695 m witness
    at t = 0.5 s; why ζ = 2 is SLOWER than ζ = 1 (more drag, less hurry).
11. figure tomEF5 — the regime map: ζ on one axis, the three bands drawn with the
    register's c values (20 / 80 EXACT / 160 N·s·m⁻¹) and the family witness
    (m = 8 → c_c = 160 EXACT).
12. example {title: 'One oscillator, three dashpots', steps: the staircase pricing
    ζ = 0.25 / 1 / 2 for the register (c = 20 / 80 / 160 EXACT) with the regime
    witnesses} + answer.
13. figure tomEF6 — the Q and the decrement panel: how Q = 1/(2ζ) and δ = 2πζ/√(1−ζ²)
    both read ζ off a decay picture (the two-peak ruler).
14. heading 'Which regime should a machine want?' + para: isolation mounts stay
    underdamped (small ζ, seat 10.3 will price why), meter needles and door closers
    go critical, heavy safety dampers go over; the bridge to seat 10.3 — now push
    the system with a force and watch the magnifier.
15. terms — 7 entries (dashpot, damping coefficient c, critical damping c_c, damping
    ratio ζ, damped frequency ω_d, logarithmic decrement, quality factor Q) —
    official names, one-line ELI5 defs.
16. quiz — title 'Check yourself — seat 10.2', 5 items × 5 options, key EXACTLY
    [2, 0, 0, 4, 3], every explain ≥ 60 chars, each explain carries its fact.
17. exercises — title 'Exercises — seat 10.2', census 3/3/3/3/2/1 across L1..L6, every
    question a step-array solution (Sol./Now,/So,/Hence/∴, no step numbers), answers
    after each. Use ONLY register numbers + derived variants the engine pins
    (c at new ζ, ω_d at new ζ, decrement/energy share-outs, the critical-family
    inversions, the overdamped-root read-outs). Two solution figures tomES1 (the
    three-regime race panel) and tomES2 (the decrement ruler panel) attached to
    suitable questions.

## 5. Self-check before writing the file
- Word count (counted words in all prose fields) ≥ 6000.
- Key JSON.stringify(items.map(i => i.answer)) === "[2,0,0,4,3]".
- No `^` anywhere; no bare $ outside pairs; every svg has aria-label; no text outside
  the viewBox; tiny sentences everywhere except the formal anchors.
