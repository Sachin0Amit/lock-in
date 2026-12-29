# SPEC tom901 — seat 9.1 'The Couple Derived'

You are one authoring agent of the ENG RUN 52 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch09-wip/part-tom901.ts`
(TypeScript, default export `lessonTom901`). You see nothing else — this spec is
your whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Author in the ELI5 voice of docs/project/ELI5_PEDAGOGY.md: tiny sentences (aim ≤ 15
words, cap ~25), ONE idea per sentence; home-first analogies (a toy top refusing to
fall; the bicycle wheel held by its axle that steers YOUR hands instead of falling;
a playground roundabout you must lean into) BEFORE each technical name; name-and-gloss
(bold the technical word at first use with a one-line plain gloss); warm coach voice
(direct "you", tiny questions); show-then-tell. KEEP the Cengage anchors: formal
definition callouts open with the official sentence and gain an ELI5 gloss line INSIDE
the same callout ("In five-year-old words: …"); exercise solutions keep the staircase
(Sol. inline, then Now, / So, / Hence, and the terminal ∴ line, NO step numbers).
Math stays math: $...$ KaTeX spans keep exact LaTeX.

## 1. The laws (absolute)
- NO caret `^` ANYWHERE (amendment 15): Unicode superscripts (ω², rad·s⁻¹, kg·m²,
  N·m, m·s⁻², s⁻²) or $...$ KaTeX. Includes SVG text, aria-labels, captions, quiz
  options/explains, exercise solutions.
- No bare `$` outside $...$ pairs; no markdown in strings; ids/titles EXACTLY as given.
- Every `<svg` carries `aria-label=`. Amendment 16: badges ≥ 10.5 units (dark digit on
  light disc); pill labels ≥ 9.5 units, pill width computed from the label; no
  white-on-white self-halo. Labels ≥ 9.5 px, generous spread, nothing outside the
  viewBox (ch.8's audit fixed 15 out-of-box/crowded labels — do not repeat).
- Figures dark-mode safe (no pure black strokes/fills, no white-on-white); every
  figure referenced by nearby prose.
- Every number quoted from §3 EXACTLY at 6 dp; EXACT ones marked proudly.
- STUDY-NEVER-REPRODUCE: all content OUR OWN from OUR registers.

## 2. The lesson contract (exact)
```ts
import type { Block, Lesson } from '../../../types'
// ...helper family tomA (ONLY this seat uses tomA names, palette c509, font f509)...
// ...tomAF1..tomAF6 body figures + tomAS1, tomAS2 solution figures...
export const lessonTom901: Lesson = {
  id: 'tom-gyroscopic-couple-derived',
  number: '9.1',
  title: 'The Couple Derived',
  concepts: [6-8 chips: 'the axis of spin', 'the axis of precession', 'the gyroscopic
    acceleration', 'the gyroscopic couple', 'the active couple', 'the reactive
    couple', 'the direction rules', 'the fat-spin law'],
  objectives: [4 imperative items ending with "...you can"],
  prerequisites: ['tom-partial-balancing-honest-residue'],
  sources: ['eng-tm-ch09-gyro-ground', 'feynman-vol1-ch20-gyro', 'gate-2026-me-syllabus'],
  blocks: [ ...see §4... ],
}
export default lessonTom901
```
Block kinds: para, heading, figure, callout (tones: insight | theorem | definition |
caution), example {title, steps, figures?, answer?}, terms, quiz, exercises.

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm9.py, g = 9.81)
**The spun disc R9a:** m = 8 kg, r = 0.20 m → I = ½·m·r² = 0.16 kg·m² EXACT.
N = 3000 rpm → ω = 314.159265 rad·s⁻¹ (= 100π EXACT). L = I·ω = 50.265482
kg·m²·s⁻¹ (= 16π EXACT). Precession ω_p = 2 EXACT rad·s⁻¹ — the axis walks a full
circle in T = π = 3.141593 s. **G = I·ω·ω_p = 100.530965 N·m (= 32π EXACT)**.
Gyroscopic acceleration α_c = ω·ω_p = 628.318531 rad·s⁻². In δt = 0.01 s the axis
turns δθ = 0.02 rad EXACT and |ΔL| = L·δθ = 1.005310 kg·m²·s⁻¹ = G·δt EXACT.
**The direction table (engine cross products):** spin +Y (left), precession +Z (up)
→ active couple −X·G; spin +X (forward), precession +Z → active +Y·G; spin +Z, 
precession +X → active −Y·G. The reactive gyroscopic couple = −active ALWAYS (same
magnitude I·ω·ω_p, opposite sense) and acts on the FRAME through the bearings. The
couple axis is perpendicular to BOTH the spin axis and the precession axis. Parallel
spin and precession → G = 0 EXACT.
**The fat-spin law:** the same G = 100.530965 N·m from ω = 628.318531 rad·s⁻¹
(6000 rpm) needs ω_p = 1 EXACT rad·s⁻¹ (doubled spin HALVES the needed precession);
I = 0.32 kg·m² (doubled inertia) at ω = 314.159265 needs ω_p = 1 EXACT likewise.
Derivation spine (the vector walk): L = I·ω along the spin axis; precession turns the
axis by δθ = ω_p·δt; the change |ΔL| = L·δθ; the couple C = |ΔL|/δt = I·ω·ω_p; the
vector ΔL points ⟂ to L, which fixes the couple axis; the right-hand screw rule names
the sense; the frame feels the opposite (reactive) couple through the bearings.

## 4. The blocks (order FIXED)
1. para — the toy-top / bicycle-wheel-axle hook: hold a spinning wheel by its axle,
   try to tip it left, it turns your hands instead. Name the mystery; promise the
   chapter prices it. Introduce the register rotor R9a and its two warm numbers
   (ω = 314.159265, L = 50.265482).
2. figure tomAF1 — the disc with its three axes: OX the axis of spin (ω vector), OY
   the axis of precession (ω_p vector), OZ the axis of the couple; the horizontal
   plane of precession, the plane of spinning; labels ≥ 10 px, everything inside.
3. heading 'The two angular velocities' + para: spin ω = 314.159265 vs precession
   ω_p = 2 EXACT; the full circle in π = 3.141593 s; name-and-gloss both axes.
4. heading 'The gyroscopic acceleration' + para: the α_t = dω/dt = 0 vs α_c = ω·ω_p
   = 628.318531 rad·s⁻² decomposition (the direction change IS the acceleration);
   callout (definition): "Gyroscopic acceleration is said to be α_c = ω·ω_p — the
   acceleration of the spin axis's direction change when the spin SPEED stays
   constant. In five-year-old words: …".
5. heading 'The couple derived' + paras: the vector walk (L turns by δθ; |ΔL| =
   L·δθ = 1.005310 over δt = 0.01 s; divide by δt → C = I·ω·ω_p). Then callout
   (theorem): the formal law "The gyroscopic couple C = I·ω·ω_p, where I is the mass
   moment of inertia about the spin axis, ω the spin angular velocity and ω_p the
   precessional angular velocity; its vector lies along the axis perpendicular to
   both, by the right-hand screw rule. In five-year-old words: …".
6. figure tomAF2 — the angular-momentum walk: L vector, the δθ = 0.02 arc, the ΔL
   chord, the couple arrow it fixes (engine truth).
7. heading 'Active and reactive' + paras: the couple WE apply to the disc to make it
   precess = the active gyroscopic couple; the disc pushes the FRAME back through the
   bearings with the same size and opposite sense = the reactive gyroscopic couple.
   Callout (definition) with the "X is said to be… / In five-year-old words" pair.
   The direction table: spin +Y & precession +Z → active −X; spin +X & +Z → active
   +Y; spin +Z & +X → active −Y; reactive −active always; the couple axis ⟂ both.
8. figure tomAF3 — the direction table: three mini-cases with axes and couple arrows,
   each labelled with its vector identity.
9. heading 'The fat-spin law' + paras: same couple, faster spin → smaller needed
   precession: ω = 628.318531 → ω_p = 1 EXACT; I = 0.32 → ω_p = 1 EXACT. Why real
   gyroscopes spin fast and dense. The δL arithmetic as the share-out.
10. figure tomAF4 — the needed-precession hyperbola ω_p = G/(I·ω) with the two
    register points (314.159265 → 2 EXACT; 628.318531 → 1 EXACT).
11. figure tomAF5 — the linear price map G = (I·ω)·ω_p for the register rotor: the
    line of slope 50.265482, the marked point (2, 100.530965).
12. example {title: 'The disc asks for its couple', steps: the staircase pricing the
    register: I → ω → ω_p → G = 100.530965 N·m (= 32π EXACT), with the ΔL witness
    1.005310 over 0.01 s} + answer.
13. figure tomAF6 — the frame view: disc + axle + bearings + frame; the active couple
    arrow on the disc and the equal-opposite reactive couple arrow on the frame.
14. heading 'Where the couple lives' + para: the reactive couple rides the bearings;
    the bearings hand it to whatever holds the shaft — the bridge to 9.2's ships,
    aircraft and vehicles.
15. terms — 7 entries (axis of spin, axis of precession, gyroscopic acceleration,
    gyroscopic couple, active gyroscopic couple, reactive gyroscopic couple, plane of
    precession) — official names, one-line ELI5 defs.
16. quiz — title 'Check yourself — seat 9.1', 5 items × 5 options, key EXACTLY
    [4, 0, 3, 1, 1], every explain ≥ 60 chars, each explain carries its fact.
17. exercises — title 'Exercises — seat 9.1', census 3/3/3/3/2/1 across L1..L6, every
    question a step-array solution (Sol./Now,/So,/Hence/∴, no step numbers), answers
    after each. Use ONLY register numbers + derived variants the engine pins (I from
    new m·r pairs, G at new ω_p, α_c, δθ/ΔL share-outs, the direction table cases,
    the fat-spin law inversions). Two solution figures tomAS1 (the ΔL = G·δt witness
    panel) and tomAS2 (the fat-spin inversion panel) attached to suitable questions.

## 5. Self-check before writing the file
- Word count (counted words in all prose fields) ≥ 6000.
- Key JSON.stringify(items.map(i => i.answer)) === "[4,0,3,1,1]".
- No `^` anywhere; no bare $ outside pairs; every svg has aria-label; no text outside
  the viewBox; tiny sentences everywhere except the formal anchors.
