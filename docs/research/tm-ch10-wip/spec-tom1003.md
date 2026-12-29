# SPEC tom1003 — seat 10.3 'Isolation and Transmissibility'

You are one authoring agent of the ENG RUN 53 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch10-wip/part-tom1003.ts`
(TypeScript, default export `lessonTom1003`). You see nothing else — this spec is
your whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Author in the ELI5 voice of docs/project/ELI5_PEDAGOGY.md: tiny sentences (aim ≤ 15
words, cap ~25), ONE idea per sentence; home-first analogies (a washing machine
walking across the floor on spin; the washing machine sitting on rubber feet that
stay still instead; pushing a swing in rhythm; a parent pushing a swing at the wrong
moment) BEFORE each technical name; name-and-gloss (bold the technical word at first
use with a one-line plain gloss); warm coach voice (direct "you", tiny questions);
show-then-tell. KEEP the Cengage anchors: formal definition callouts open with the
official sentence and gain an ELI5 gloss line INSIDE the same callout ("In
five-year-old words: …"); exercise solutions keep the staircase (Sol. inline, then
Now, / So, / Hence, and the terminal ∴ line, NO step numbers). Math stays math:
$...$ KaTeX spans keep exact LaTeX.

## 1. The laws (absolute)
- NO caret `^` ANYWHERE (amendment 15): Unicode superscripts (ωₙ, r², rad·s⁻¹,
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
// ...helper family tomF (ONLY this seat uses tomF names, palette c514, font f514)...
// ...tomFF1..tomFF6 body figures + tomFS1, tomFS2 solution figures...
export const lessonTom1003: Lesson = {
  id: 'tom-isolation-transmissibility',
  number: '10.3',
  title: 'Isolation and Transmissibility',
  concepts: [6-8 chips: 'the forced oscillator', 'the dynamic magnifier', 'resonance',
    'the frequency ratio r', 'the transmissibility T', 'the corner law at r = √2',
    'the vibration-isolation mounts', 'the damping penalty at high r'],
  objectives: [4 imperative items ending with "...you can"],
  prerequisites: ['tom-damping-three-regimes'],
  sources: ['eng-tm-ch10-feynman-resonance', 'eng-tm-ch10-univphys-periodic', 'eng-tm-ch10-isolation-web', 'gate-2026-me-syllabus'],
  blocks: [ ...see §4... ],
}
export default lessonTom1003
```
Block kinds: para, heading, figure, callout (tones: insight | theorem | definition |
caution), example {title, steps, figures?, answer?}, terms, quiz, exercises.

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm10.py, g = 9.81)
**The compressor register R10c:** m = 50 kg, k = 20,000 N·m⁻¹ → **ωₙ = 20 EXACT
rad·s⁻¹**; static squash δ_st = 0.024525 m. Mount damping ζ = 0.1 → c = 200 EXACT
N·s·m⁻¹. Run speed 1450 rpm → **ω = 151.843645 rad·s⁻¹**; **frequency ratio
r = ω/ωₙ = 7.592182**; r² = 57.641239.
**The magnifier M(r) = 1/√((1−r²)² + (2ζr)²)** — steady-state amplitude X =
(F₀/k)·M. At r = 1: M ≈ 1/(2ζ) = 5 EXACT; the true peak M_peak = 1/(2ζ√(1−ζ²)) =
5.025189 at r_peak = √(1−2ζ²) = 0.989949 (a hair BELOW 1 — the peak leans low with
damping on). At the run speed: M = 0.017649 (far-field ~ 1/r²).
**Transmissibility T = √(1+(2ζr)²)/√((1−r²)² + (2ζr)²)** (force to the floor ÷
shaking force). **Undamped T = 1/(r²−1) = 0.017655.** Damped at the register:
2ζr = 1.518436; numerator 1.818144; denominator 56.661581 → **T = 0.032088 —
96.791% isolated**.
**The corner law:** T = 1 EXACT at r = √2 for EVERY ζ (engine-verified at
ζ ∈ {0, 0.1, 0.25, 0.5}) — below the corner mounts amplify, above it they isolate;
the corner speed for this mount: ω = 20√2 = 28.284271 rad·s⁻¹ → **270.094895 rpm**.
**At r = 1 (resonance):** T_res = √(1+4ζ²)/(2ζ) = √1.04/0.2 = 5.099020 — mounts
AMPLIFY 5.1× at resonance; that is why the machine must PAST the corner on its way
up, briskly.
**The honest damping penalty:** with F₀ = 400 N the floor feels 12.835 N damped vs
7.062 N undamped — at high r, damping HURTS isolation (it only saves you at the
corner and below).
**The softer-mounts law:** k = 5000 N·m⁻¹ → ωₙ = 10 EXACT; δ_st = 0.098100 m;
r = 15.184365; T_und = 0.004356 — halving ωₙ ≈ quarters the far-field share
(squash buys isolation; δ_st is the design dial).
Derivation spine: m·ẍ + c·ẋ + k·x = F₀·cos(ωt); steady state x = X·cos(ωt − φ);
X = (F₀/k)/√((1−r²)² + (2ζr)²); the force to the floor passes through the spring
and the dashpot, k·x and c·ẋ, which peak √((kX)² + (cXω)²) → divide by F₀ → T;
below the corner the spring hands the force through; above it the mass's laziness
(its inertia) cancels the push before it reaches the floor.

## 4. The blocks (order FIXED)
1. para — the washing-machine hook: an unbalanced washing machine on a rigid floor
   walks and thumps; on soft rubber feet it hums quietly in place. The feet are not
   magic — they are a frequency-ratio trick. Promise the corner law. Introduce the
   register compressor R10c and its warm numbers (ωₙ = 20 EXACT, r = 7.592182).
2. figure tomFF1 — the mounted machine: the mass m = 50 kg on spring mounts
   (k = 20000) + dashpots (c = 200) on the floor; the unbalance force F₀·cos(ωt)
   arrow; the force-to-the-floor arrow. Labels ≥ 10 px, everything inside.
3. heading 'The forced oscillator' + para: the push F₀·cos(ωt); the steady state at
   the DRIVE's pace, not the system's; X = (F₀/k)·M; callout (definition): "The
   dynamic magnifier is said to be M = 1/√((1−r²)² + (2ζr)²) with the frequency
   ratio r = ω/ωₙ — the factor by which the steady amplitude beats the static
   squash F₀/k. In five-year-old words: …".
4. heading 'Resonance and the magnifier peak' + para: at r = 1, M ≈ 1/(2ζ) = 5 EXACT;
   the true peak 5.025189 at r = 0.989949 (just below 1 — damping pulls the peak
   low); the Feynman honesty that the transient dies and the steady state stays;
   the M = 0.017649 far-field witness.
5. figure tomFF2 — the magnifier curves: M vs r for ζ = 0.1 (and a light ζ = 0.05
   sister), the peak marked (0.989949, 5.025189), the r = 1 line, the far-field
   tail.
6. heading 'Transmissibility: the force the floor feels' + para: the floor feels the
   spring and the dashpot, not the machine directly; the T formula; callout
   (theorem): "The transmissibility is said to be T = √(1+(2ζr)²)/√((1−r²)²+(2ζr)²),
   the ratio of the force delivered to the foundation to the applied shaking force;
   T < 1 isolates, T > 1 amplifies. In five-year-old words: …". The register
   readings: undamped 0.017655, damped 0.032088 → 96.791% isolated.
7. figure tomFF3 — the T curve: T vs r for ζ = 0.1, the corner at r = √2 marked
   (T = 1 EXACT), the amplification hill left of it (T_res = 5.099020 at r = 1),
   the isolation valley right of it (0.032088 at r = 7.592182).
8. heading 'The corner law at r = √2' + para: T = 1 EXACT for EVERY ζ at r = √2 —
   all damping curves cross at one point (engine-verified ×4); below it, more
   damping is kinder (the hill shrinks); above it, more damping is crueler (the
   valley fills); callout (caution): the corner crossing sentence + the honest
   damping penalty (12.835 vs 7.062 N with F₀ = 400).
9. figure tomFF4 — the family of T curves for ζ ∈ {0, 0.1, 0.25}: the single
   crossing point at (√2, 1) drawn clearly, the hill/valley shading.
10. heading 'Designing the mounts' + para: the design dial is the static squash:
    ωₙ = √(g/δ_st); the softer-mounts law (k = 5000 → ωₙ = 10 EXACT, δ_st =
    0.098100 m, r = 15.184365, T_und = 0.004356); the corner-speed witness
    270.094895 rpm — run the machine well past it; the 75%-style habit of aiming
    r ≥ 3–4 for real machines.
11. figure tomFF5 — the mount-squash design map: δ_st vs ωₙ (√(g/δ_st) curve), the
    register mounts (0.024525 → 20 EXACT) and the soft pair (0.098100 → 10 EXACT)
    marked, the run-speed line at 151.843645 with its r arrows.
12. example {title: 'The compressor's isolation ledger', steps: the staircase pricing
    r → M → T → the transmitted force and the percent isolated, plus the undamped
    compare} + answer.
13. figure tomFF6 — the story map: machine → mounts → floor, with the three regimes
    labelled (amplify at r < 1, the corner, isolate at r > √2) and the run point
    (7.592182, 0.032088) sitting deep in the valley.
14. heading 'Where isolation goes next' + para: the same T-curve governs the whirling
    shaft (seat 10.4) — there the machine IS the spring (the shaft) and the mass is
    the disc; resonance at the critical speed, self-centering past it; the MDOF
    glimpse named for later books.
15. terms — 7 entries (forced oscillation, dynamic magnifier, resonance, frequency
    ratio r, transmissibility, vibration isolation, isolation mounts) — official
    names, one-line ELI5 defs.
16. quiz — title 'Check yourself — seat 10.3', 5 items × 5 options, key EXACTLY
    [1, 2, 4, 4, 3], every explain ≥ 60 chars, each explain carries its fact.
17. exercises — title 'Exercises — seat 10.3', census 3/3/3/3/2/1 across L1..L6, every
    question a step-array solution (Sol./Now,/So,/Hence/∴, no step numbers), answers
    after each. Use ONLY register numbers + derived variants the engine pins (T at
    new r, the corner-speed rpm at new ωₙ, the percent isolated, the magnifier peak
    family, the softer-mounts inversions). Two solution figures tomFS1 (the corner
    crossing panel) and tomFS2 (the mount-squash inversion panel) attached to
    suitable questions.

## 5. Self-check before writing the file
- Word count (counted words in all prose fields) ≥ 6000.
- Key JSON.stringify(items.map(i => i.answer)) === "[1,2,4,4,3]".
- No `^` anywhere; no bare $ outside pairs; every svg has aria-label; no text outside
  the viewBox; tiny sentences everywhere except the formal anchors.
