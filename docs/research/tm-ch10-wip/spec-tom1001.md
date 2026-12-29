# SPEC tom1001 — seat 10.1 'Natural Frequency by Three Engines'

You are one authoring agent of the ENG RUN 53 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch10-wip/part-tom1001.ts`
(TypeScript, default export `lessonTom1001`). You see nothing else — this spec is
your whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Author in the ELI5 voice of docs/project/ELI5_PEDAGOGY.md: tiny sentences (aim ≤ 15
words, cap ~25), ONE idea per sentence; home-first analogies (a ruler twanging on a
desk edge; a yo-yo on its string bouncing; a baby bouncing in a bouncer; a car's
springs bobbing after a speed bump) BEFORE each technical name; name-and-gloss (bold
the technical word at first use with a one-line plain gloss); warm coach voice
(direct "you", tiny questions); show-then-tell. KEEP the Cengage anchors: formal
definition callouts open with the official sentence and gain an ELI5 gloss line
INSIDE the same callout ("In five-year-old words: …"); exercise solutions keep the
staircase (Sol. inline, then Now, / So, / Hence, and the terminal ∴ line, NO step
numbers). Math stays math: $...$ KaTeX spans keep exact LaTeX.

## 1. The laws (absolute)
- NO caret `^` ANYWHERE (amendment 15): Unicode superscripts (ωₙ, rad·s⁻¹, N·m⁻¹,
  m·s⁻², kg·m²) or $...$ KaTeX. Includes SVG text, aria-labels, captions, quiz
  options/explains, exercise solutions. (Use ωₙ subscript glyph or $...$ KaTeX.)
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
// ...helper family tomD (ONLY this seat uses tomD names, palette c512, font f512)...
// ...tomDF1..tomDF6 body figures + tomDS1, tomDS2 solution figures...
export const lessonTom1001: Lesson = {
  id: 'tom-natural-frequency-three-engines',
  number: '10.1',
  title: 'Natural Frequency by Three Engines',
  concepts: [6-8 chips: 'the single-degree-of-freedom system', 'the stiffness engine',
    'the energy engine', 'the Rayleigh static-deflection engine', 'the natural
    frequency', 'the natural period', 'the energy swap ledger', 'the stiffness-family laws'],
  objectives: [4 imperative items ending with "...you can"],
  prerequisites: ['tom-gyroscopic-stability-priced'],
  sources: ['eng-tm-ch10-feynman-oscillator', 'eng-tm-ch10-univphys-periodic', 'gate-2026-me-syllabus'],
  blocks: [ ...see §4... ],
}
export default lessonTom1001
```
Block kinds: para, heading, figure, callout (tones: insight | theorem | definition |
caution), example {title, steps, figures?, answer?}, terms, quiz, exercises.

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm10.py, g = 9.81)
**The register oscillator R10a:** m = 2 kg, k = 800 N·m⁻¹ → **ωₙ = √(k/m) = 20 EXACT
rad·s⁻¹**. fₙ = 3.183099 Hz; **Tₙ = 2π/ωₙ = π/10 = 0.314159 s EXACT-family** (the
quarter period Tₙ/4 = 0.078540 s). Amplitude A = 0.05 m: **v_max = A·ωₙ = 1 EXACT
m·s⁻¹**, **a_max = A·ωₙ² = 20 EXACT m·s⁻²**. **The energy swap ledger: ½kA² = 1 EXACT
J = ½m·v_max².** At x = A/2: PE 0.25 J (one quarter), KE 0.75 J (three quarters).
At x = 0.03 m (the 3-4-5 phase triangle: x/A = 0.6, v/(A·ωₙ) = 0.8): **v = 0.8 EXACT
m·s⁻¹**, KE 0.64 J + PE 0.36 J = 1 J EXACT. At t = Tₙ/8: x = A/√2 = 0.035355 m.
**The Rayleigh engine:** δ_st = m·g/k = 0.024525 m; g/δ_st = 400 EXACT →
√(g/δ_st) = 20 EXACT — the third engine lands on the SAME frequency.
**The stiffness-family law S10b:** m = 8 kg, k = 800 → ωₙ = 10 EXACT (4× the mass
HALVES the frequency); k = 200, m = 2 → 10 EXACT; k = 3200, m = 2 → 40 EXACT (4× the
stiffness DOUBLES it); k = 1600 OR m = 1 → ωₙ = 20√2 = 28.284271 (halving the mass
and doubling the stiffness give the SAME frequency — the √ ratio law).
**The compressor preview:** m = 50 kg, k = 20000 N·m⁻¹ → δ_st = 0.024525 m (the same
spring squash!) and ωₙ = 20 EXACT (seat 10.3's machine).
Derivation spine (the equation of motion): spring pulls with force k·x toward rest;
mass obeys m·ẍ = −k·x; try x = A·cos(ωₙt): −m·ωₙ²·cos(ωₙt) = −k·cos(ωₙt) →
ωₙ² = k/m; general motion x(t) = A·cos(ωₙt) + B·sin(ωₙt) — any size, any start
phase, but ALWAYS this pace: the pace is the system's own (the natural frequency),
not the push that started it.

## 4. The blocks (order FIXED)
1. para — the twanging-ruler hook: press a ruler against the desk edge and let it
   go. It swings at its OWN pace — press hard or soft, the pace never changes. Name
   the mystery; promise the three engines that all price it. Introduce the register
   oscillator R10a and its two warm numbers (ωₙ = 20 EXACT, Tₙ = 0.314159).
2. figure tomDF1 — the mass-spring SDOF picture: the wall, the spring k = 800 N·m⁻¹,
   the mass m = 2 kg, the x arrow, the rest line; the A = 0.05 m swing marked both
   sides. Labels ≥ 10 px, everything inside.
3. heading 'The equation of motion' + para: the pull-back force k·x, the mass's
   m·ẍ = −k·x; callout (definition): "A single-degree-of-freedom system is said to
   be a system whose whole motion is carried by ONE coordinate — here x, the slide
   of the mass — so one number tells the whole story. In five-year-old words: …".
   Then the cos-solution walk and ωₙ² = k/m; callout (theorem): the formal law
   "The natural circular frequency ωₙ = √(k/m) rad·s⁻¹, with fₙ = ωₙ/2π Hz and
   Tₙ = 2π/ωₙ s; it depends on the system (k and m) and never on the size of the
   motion. In five-year-old words: …".
4. heading 'Engine one: the stiffness route' + para: ωₙ = √(k/m) = √400 = 20 EXACT;
   fₙ = 3.183099 Hz; Tₙ = 0.314159 s; the quarter-period walk 0.078540 s.
5. figure tomDF2 — the cosine walk: x(t) = A·cos(ωₙt) for two periods, A = 0.05 m
   marked, Tₙ = 0.314159 s marked, v_max and a_max spots annotated.
6. heading 'Engine two: the energy route' + para: the swap ledger — all energy
   potential at the ends (½kA² = 1 J EXACT), all kinetic at the middle
   (½m·v_max² = 1 J EXACT), so v_max = A·ωₙ = 1 EXACT m·s⁻¹; the half-way split
   (PE ¼, KE ¾); the 3-4-5 triangle at x = 0.03 m with v = 0.8 EXACT m·s⁻¹ and the
   ledger closing at 1 J EXACT.
7. figure tomDF3 — the energy swap: the potential well, the swap bar chart
   (end/middle/half-way/3-4-5 point) with the 1 J EXACT total line.
8. heading 'Engine three: the Rayleigh route' + para: the mass squashes the spring a
   static δ_st = m·g/k = 0.024525 m; the honest claim ωₙ = √(g/δ_st):
   g/δ_st = 400 EXACT → 20 EXACT. Callout (definition): "The Rayleigh method is said
   to price a natural frequency from the static deflection δ_st of the system under
   its own weight as ωₙ = √(g/δ_st) — one ruler measurement, no spring constant
   needed. In five-year-old words: …". The compressor preview: m = 50 kg, k = 20000
   → δ_st = 0.024525 m, ωₙ = 20 EXACT — the same squash, the same pace.
9. figure tomDF4 — the three engines side by side: stiffness √400 / energy ledger /
   √(g/δ_st) panels, all landing on 20 EXACT.
10. heading 'The stiffness-family laws' + para: 4× mass halves (10 EXACT); 4× k
    doubles (40 EXACT); halving mass and doubling k agree at 28.284271 — the √ law;
    why soft springs and heavy heads are slow, stiff springs and light heads are fast.
11. figure tomDF5 — the family map: ωₙ vs k and vs m on log-ish axes (or a table
    figure), the register points marked EXACT.
12. example {title: 'The register oscillator, priced three ways', steps: the
    staircase pricing ωₙ by all three engines, with the energy ledger and the
    v_max/a_max witnesses} + answer.
13. figure tomDF6 — the SDOF gallery: four tiny sketches (the bouncer, the ruler,
    the car on its springs, the beam-disc) each captioned with what plays the spring
    and what plays the mass — one coordinate each.
14. heading 'Where the frequency comes from' + para: the two-ingredient law (no
    spring, no swing; no mass, no pace); the bridge to seat 10.2 — the real world
    adds the third force (damping) and the three regimes.
15. terms — 7 entries (single-degree-of-freedom system, stiffness k, natural
    circular frequency ωₙ, natural frequency fₙ, natural period Tₙ, static
    deflection δ_st, Rayleigh method) — official names, one-line ELI5 defs.
16. quiz — title 'Check yourself — seat 10.1', 5 items × 5 options, key EXACTLY
    [1, 2, 1, 3, 4], every explain ≥ 60 chars, each explain carries its fact.
17. exercises — title 'Exercises — seat 10.1', census 3/3/3/3/2/1 across L1..L6, every
    question a step-array solution (Sol./Now,/So,/Hence/∴, no step numbers), answers
    after each. Use ONLY register numbers + derived variants the engine pins
    (families at 10/40/28.284271 EXACT, the energy splits, the 3-4-5 walk, Rayleigh
    inversions like "what δ_st gives 10 EXACT?"). Two solution figures tomDS1 (the
    three-engine cross-check panel) and tomDS2 (the family-law panel) attached to
    suitable questions.

## 5. Self-check before writing the file
- Word count (counted words in all prose fields) ≥ 6000.
- Key JSON.stringify(items.map(i => i.answer)) === "[1,2,1,3,4]".
- No `^` anywhere; no bare $ outside pairs; every svg has aria-label; no text outside
  the viewBox; tiny sentences everywhere except the formal anchors.
