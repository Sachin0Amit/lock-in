# SPEC tom1004 — seat 10.4 'Critical Speed and Whirling of Shafts'

You are one authoring agent of the ENG RUN 53 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch10-wip/part-tom1004.ts`
(TypeScript, default export `lessonTom1004`). You see nothing else — this spec is
your whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Author in the ELI5 voice of docs/project/ELI5_PEDAGOGY.md: tiny sentences (aim ≤ 15
words, cap ~25), ONE idea per sentence; home-first analogies (a garden hose whipping
when the water runs too fast; a jump rope spinning and bowing out; a clothes-washer drum
thumping at one exact spin speed; a coin on a gramophone record that slides outward)
BEFORE each technical name; name-and-gloss (bold the technical word at first use
with a one-line plain gloss); warm coach voice (direct "you", tiny questions);
show-then-tell. KEEP the Cengage anchors: formal definition callouts open with the
official sentence and gain an ELI5 gloss line INSIDE the same callout ("In
five-year-old words: …"); exercise solutions keep the staircase (Sol. inline, then
Now, / So, / Hence, and the terminal ∴ line, NO step numbers). Math stays math:
$...$ KaTeX spans keep exact LaTeX.

## 1. The laws (absolute)
- NO caret `^` ANYWHERE (amendment 15): Unicode superscripts (ω_c, r², rad·s⁻¹,
  N·m⁻¹) or $...$ KaTeX. Includes SVG text, aria-labels, captions, quiz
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
// ...helper family tomG (ONLY this seat uses tomG names, palette c515, font f515)...
// ...tomGF1..tomGF6 body figures + tomGS1, tomGS2 solution figures...
export const lessonTom1004: Lesson = {
  id: 'tom-critical-speed-whirling',
  number: '10.4',
  title: 'Critical Speed and Whirling of Shafts',
  concepts: [6-8 chips: 'the light shaft and the eccentric disc', 'whirl deflection y',
    'the eccentricity e', 'the critical speed ω_c', 'the sign flip at resonance',
    'self-centering', 'the Rayleigh static-deflection law', 'the 75% design rule'],
  objectives: [4 imperative items ending with "...you can"],
  prerequisites: ['tom-isolation-transmissibility'],
  sources: ['eng-tm-ch10-whirling-hannah', 'eng-tm-ch10-critical-speed-web', 'eng-tm-ch10-univphys-periodic', 'gate-2026-me-syllabus'],
  blocks: [ ...see §4... ],
}
export default lessonTom1004
```
Block kinds: para, heading, figure, callout (tones: insight | theorem | definition |
caution), example {title, steps, figures?, answer?}, terms, quiz, exercises.

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm10.py, g = 9.81)
**The shaft register R10d:** light shaft of stiffness k = 6000 N·m⁻¹ carrying a disc
m = 6 kg with eccentricity e = 0.0002 m (0.2 mm) → **critical speed ω_c = √(k/m) =
√1000 = 31.622777 rad·s⁻¹**; f_c = 5.032921 Hz; **N_c = 301.975273 rpm**.
**The Rayleigh single-mass law:** static sag δ_st = m·g/k = 0.009810 m;
g/δ_st = 1000 EXACT → √(g/δ_st) = ω_c (one ruler measurement prices the shaft).
**Whirl deflection (undamped): y = e·r²/(1−r²)** with r = ω/ω_c; magnitude
|y| = e·r²/|1−r²|:
- r = 0.5 (150.987636 rpm): **y = +e/3 = 0.000066667 m** — G swings OUTSIDE O
  (heavy side out);
- r = 0.8 (241.580218 rpm): y = +1.777778·e = 0.000355556 m;
- r = 2 (603.950545 rpm): **y = −4/3·e = −0.000266667 m** — G now sits BETWEEN O
  and S (the sign flip);
- r = 5 (1509.876363 rpm): y = −25/24·e = −0.000208333 m;
- r = 10: y = −100/99·e = −0.000202020 m → **|y| → e as r → ∞** (self-centering:
  the mass circle rides on its eccentricity, the shaft bows to a ring around G).
**Damped whirl ζ = 0.05:** at r = 1 exactly, y/e = 1/(2ζ) = 10 EXACT; the true peak
y/e = 10.012523 at r_peak = 1/√(1−2ζ²) = 1.002509 — slightly ABOVE critical (the
whirl peak leans supercritical; compare seat 10.3's magnifier peak leaning low at
0.989949 — the two peaks sit on opposite sides of 1 because the whirl's numerator
carries r²).
**The 75% design rule:** keep the working speed below 0.75·ω_c = 23.717082 rad·s⁻¹
→ **226.481454 rpm** for this shaft; above critical, pass briskly and run on the
self-centering side.
**The stiffness law:** k doubled → ω_c = 44.721360 rad·s⁻¹ (×√2), δ_st halved to
0.004905 m, g/δ_st = 2000 EXACT. **The mass law:** m doubled → ω_c = 22.360680
rad·s⁻¹ (÷√2).
Derivation spine: the disc runs its own circle of radius e·ω² about the bent shaft
axis; the outward centrifugal pull m·ω²(y + e) balances the shaft's spring pull
k·y → k·y = m·ω²·(y + e) → y(1 − r²) = e·r² → y = e·r²/(1−r²); below critical
heavy side out; at r = 1 the ledger asks y → ∞ (resonance); above critical y < 0
(the mass swings around its own G) and |y| → e; the whirl is synchronous — the bow
turns once per revolution (forward whirl).

## 4. The blocks (order FIXED)
1. para — the jump-rope hook: swing a rope slowly, it hangs; spin it faster and it
   bows out into a stable arc; at one particular pace a shop fan or a lab shaft
   THUMPS. Name it (whirling); promise the one formula and the sign flip. Introduce
   the register shaft R10d and its warm numbers (ω_c = 31.622777, N_c = 301.975273).
2. figure tomGF1 — the Jeffcott register: the two bearings, the light shaft, the disc
   of m = 6 kg at mid-span, the geometric points S (shaft centre / static curve), O
   (disc centre), G (centre of mass) with the eccentricity e = 0.0002 m and the
   whirl deflection y arrow. Labels ≥ 10 px, everything inside.
3. heading 'The whirl ledger' + para: the disc's mass runs a small circle of radius
   e·ω² about the shaft axis; the pull m·ω²(y+e) vs the shaft's k·y; the balance;
   callout (definition): "Whirling is said to be the synchronous bowing of a rotating
   shaft — the deflection y rotating once per revolution with the shaft — and the
   critical speed ω_c = √(k/m) is the speed at which the ledger cannot balance.
   In five-year-old words: …". The derivation → y = e·r²/(1−r²).
4. heading 'Below the critical speed: heavy side out' + para: r = 0.5 → y = +e/3 =
   0.000066667 m; r = 0.8 → 1.777778·e = 0.000355556 m; G outside O; the bow grows
   as r climbs toward 1; the rpm ladder (150.987636 → 241.580218).
5. figure tomGF2 — the y/e curve: y/e vs r from 0 to 3 (magnitude 1/3 → 1.777778 →
   the pole at r = 1 → the flip to −4/3), the pole marked, the +/− sides shaded.
6. heading 'The pole and the sign flip' + para: at r = 1 the ledger divides by zero —
   resonance; with ζ = 0.05 the peak is y/e = 10 EXACT at r = 1 and the honest peak
   10.012523 at r = 1.002509 (a hair ABOVE 1 — compare seat 10.3's magnifier peak
   leaning low; the r² numerator flips the side); callout (theorem): the formal
   y = e·r²/(1−r²) law + the sign-flip sentence + ELI5 gloss.
7. figure tomGF3 — the three positions: below/at/above critical, the S-O-G geometry
   drawn three times (G outside O / G far out at the peak / G between O and S),
   each labelled with its r and y.
8. heading 'Above the critical speed: self-centering' + para: y < 0; r = 2 →
   −4/3·e = −0.000266667; r = 5 → −25/24·e = −0.000208333; r = 10 → −100/99·e =
   −0.000202020; |y| → e — the shaft bows a ring around G; the mass spins about its
   own centre of mass (the honest "why turbines run supercritical"); rpm ladder
   (603.950545 → 1509.876363).
9. figure tomGF4 — the self-centering asymptote: |y|/e vs r to 10 with the e
   asymptote line and the register points (2 → 1.333333, 5 → 1.041667, 10 →
   1.010101).
10. heading 'The Rayleigh ruler and the design laws' + para: measure the sag once —
    δ_st = 0.009810 m, g/δ_st = 1000 EXACT → ω_c; the 75% rule (safe at
    23.717082 rad·s⁻¹ = 226.481454 rpm); the stiffness law (k doubled → 44.721360);
    the mass law (m doubled → 22.360680); the accelerate-through honesty for
    supercritical machines.
11. figure tomGF5 — the design map: the ω_c = √(g/δ_st) ruler curve with the register
    and its stiff/heavy variants marked (44.721360 / 22.360680), the 75% safe zone
    shaded, the run bands drawn.
12. example {title: 'The register shaft's whirl ledger', steps: the staircase pricing
    ω_c → N_c → the y/e table across r → the safe-speed rule} + answer.
13. figure tomGF6 — the gallery: four real whirlers (the shop fan, the lab shaft with
    its disc, the laundry drum at thump speed, the turbomachine running
    supercritical) each captioned with which side of r = 1 it lives on.
14. heading 'The chapter's last door' + para: one coordinate, three engines, three
    regimes, one corner, one flip — the whole vibrations arc in five sentences; the
    MDOF glimpse (mode shapes, the next books' register); the book's close — from
    the four-bar to the whirl, every machine is the same few laws wearing different
    clothes.
15. terms — 7 entries (whirling, critical speed, eccentricity e, whirl deflection y,
    self-centering, synchronous (forward) whirl, Rayleigh one-mass rule) — official
    names, one-line ELI5 defs.
16. quiz — title 'Check yourself — seat 10.4', 5 items × 5 options, key EXACTLY
    [2, 1, 3, 2, 4], every explain ≥ 60 chars, each explain carries its fact.
17. exercises — title 'Exercises — seat 10.4', census 3/3/3/3/2/1 across L1..L6, every
    question a step-array solution (Sol./Now,/So,/Hence/∴, no step numbers), answers
    after each. Use ONLY register numbers + derived variants the engine pins (y at
    new r, the rpm ladder, the Rayleigh inversions, the stiffness/mass laws, the
    damped peak family). Two solution figures tomGS1 (the sign-flip geometry panel)
    and tomGS2 (the Rayleigh ruler panel) attached to suitable questions.

## 5. Self-check before writing the file
- Word count (counted words in all prose fields) ≥ 6000.
- Key JSON.stringify(items.map(i => i.answer)) === "[2,1,3,2,4]".
- No `^` anywhere; no bare $ outside pairs; every svg has aria-label; no text outside
  the viewBox; tiny sentences everywhere except the formal anchors.
