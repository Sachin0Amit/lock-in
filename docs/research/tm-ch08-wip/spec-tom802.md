# SPEC tom802 — seat 8.2 'Reciprocating Engines: Primary and Secondary'

You are one authoring agent of the ENG RUN 50 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch08-wip/part-tom802.ts`
(TypesScript, default export `lessonTom802`). You see nothing else — this spec is your
whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Author in the ELI5 voice of docs/project/ELI5_PEDAGOGY.md: tiny sentences (aim ≤ 15
words, cap ~25), ONE idea per sentence; home-first analogies (a swing pushed once per
push vs twice; a trampoline; a jack-in-the-box; washing-machine drum thumps) BEFORE each
technical name; name-and-gloss (bold the technical word at first use with a one-line
plain gloss); warm coach voice; show-then-tell. KEEP the Cengage anchors: formal
definition callouts open with the official sentence and gain an ELI5 gloss line INSIDE
the same callout ("In five-year-old words: …"); exercise solutions keep the staircase
(Sol. inline, then Now, / So, / Hence, and the terminal ∴ line, NO step numbers).
Math stays math: $...$ KaTeX spans keep exact LaTeX.

## 1. The laws (absolute)
- NO caret `^` ANYWHERE (amendment 15): Unicode superscripts (ω², cos²θ, s⁻¹, kg·m²,
  m·s⁻²) or $...$ KaTeX. Includes SVG text, aria-labels, captions, quiz options/explains.
- No bare `$` outside $...$ pairs; no markdown; ids/titles EXACTLY as given.
- Every `<svg` carries `aria-label=`. Amendment 16: badges ≥ 10.5 units (dark digit on
  light disc); pill labels ≥ 9.5 units, pill width computed from the label; no
  white-on-white self-halo.
- Figures dark-mode safe; every figure referenced by nearby prose.
- Every number quoted from §3 EXACTLY at 6 dp; EXACT ones marked proudly.
- STUDY-NEVER-REPRODUCE: all content OUR OWN from OUR registers.

## 2. The lesson contract (exact)
```ts
import type { Block, Lesson } from '../../../types'
// ...helper family tomY (ONLY this seat uses tomY names, palette c410, font f410)...
// ...tomYF1..tomYF6 body figures + tomYS1, tomYS2 solution figures...
export const lessonTom802: Lesson = {
  id: 'tom-reciprocating-primary-secondary',
  number: '8.2',
  title: 'Reciprocating Engines: Primary and Secondary',
  concepts: [6-8 chips e.g. 'the reciprocating mass', 'the obliquity ratio',
    'the primary force', 'the secondary force', 'the shaking force', 'the inline-4 ledger',
    'the force and couple polygons', 'the speed-squared law'],
  objectives: [4 imperative items],
  prerequisites: ['tom-two-plane-correction'],
  sources: ['eng-tm-ch08-reciprocating-ground', 'eng-tm-ch08-wiki-engine-balance',
    'gate-2026-me-syllabus'],
  blocks: [ ...see §4... ],
}
export default lessonTom802
```
Block kinds: para, heading, figure, callout (tones: insight | theorem | definition |
caution), example {title, steps, figures?, answer?}, terms, quiz, exercises.

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm8.py, g = 9.81)
**Engine E8:** m = 5 kg reciprocating, r = 0.10 m, l = 0.40 m, n = l/r = 4, N = 600 rpm
(ω = 62.831853 rad/s, ω² = 3947.841760). r·ω² = 394.784176.
- Primary ceiling F = m·r·ω² = 1973.920880 N (= 200π²); F_P(θ) = F·cos θ.
- Secondary ceiling F/n = 493.480220 N (= 50π²); F_S(θ) = (F/4)·cos 2θ.
- Samples: θ=0°: F_P 1973.920880, F_S +493.480220, total 2467.401100 N; θ=60°: F_P
  986.960440, F_S −246.740110; θ=90°: F_P 0, F_S −493.480220; θ=45°: F_P 1395.772840,
  F_S 0.
- Piston acceleration a = r·ω²(cos θ + cos 2θ/n); a_max = 493.480220 m·s⁻² at θ = 0
  (= (F_P + F_S)/m EXACT).
- Speed law: 3000 rpm (ω = 314.159265, ω² ×25 EXACT) → F_P max 49348.022005 N,
  F_S max 12337.005501 N.
- Obliquity variants: n=3 → F_S max 657.973627 N, total at 0° 2631.894507 N; n=6 →
  F_S max 328.986813 N, total 2302.907694 N.
**Inline-4 I4:** 4 cylinders, spacing a = 0.12 m, m = 2 kg/cyl, r = 0.045 m (m·r = 0.09),
n = 3.4, N = 6000 rpm (ω = 628.318531, ω² = 394784.176036). Crank throws 0°/180°/180°/0°
(firing order 1-3-4-2), arms 0, 1a, 2a, 3a.
- Primary forces Σcos θ = 0 EXACT; primary couples ΣL·cos θ = 0 EXACT.
- Secondary forces Σcos 2θ = 4 EXACT: per-cylinder primary peak m·r·ω² = 35530.575843 N;
  secondary per cylinder 10450.169366 N; TOTAL secondary shaking 41800.677463 N through
  the center; secondary couples about the center 0 EXACT.
**Inline-3 I3 (exercise):** throws 0°/120°/240° equal m, arms 0/1a/2a: primary forces 0
EXACT; secondary forces 0 EXACT; primary couple magnitude √3 = 1.732051·m·r·ω²·a
(physical at I4 numbers: 7384.891510 N·m); secondary couple about center −1.5·m·r·(ω²/n)
units (physical 1881.030486 N·m).

## 4. Block-by-block plan (~38-42 blocks; word floor ≥ 6500 counted words)
1. para — ELI5 opening: seat 8.1 balanced spinning iron with polygons. The piston refuses
   polygons — it STOPS and TURNS around twice a revolution. Its push comes at crank speed
   AND at double speed. Name both.
2. figure F1 (tomYF1) — the slider-crank: crank circle r = 0.10, rod l = 0.40 to the
   piston, θ marked, the bore axis, n = 4 tabbed.
3. heading 'The piston's motion' — paras: displacement guess vs honest motion; the
   obliquity ratio n = l/r (rod length over crank radius; gloss: how LONG the rod is
   compared with how BIG the crank is); acceleration a = r·ω²(cos θ + cos 2θ/n); our
   numbers: r·ω² = 394.784176, a_max = 493.480220 m·s⁻² at θ = 0 (top dead center);
   the two pieces: the primary piece r·ω²·cos θ and the secondary piece (r·ω²/n)·cos 2θ.
4. figure F2 (tomYF2) — the acceleration ledger over 0-360°: the primary cosine curve
   (amplitude 394.784176) and the secondary curve (amplitude 98.696044) drawn separately
   plus their sum; TDC/BDC marked.
5. callout (definition) — 'The obliquity ratio, formally and in five-year-old words':
   n = l/r; the rod cannot push straight down the bore all turn, so the motion carries a
   second harmonic; gloss: "the rod is lazy — it pushes sideways a little, and that
   crooked push is where the second wobble comes from".
6. heading 'The primary force' — paras: multiply the primary acceleration by the
   reciprocating mass m = 5 kg; F_P(θ) = m·r·ω²·cos θ; the ceiling 1973.920880 N at θ = 0
   and 180°, zero at 90°, along the line of stroke ONLY; the force lives on the frame via
   the bearings — the engine block FEELS it as a shake along the bore.
7. figure F3 (tomYF3) — the primary force curve 1973.920880·cos θ with the +/− peaks
   labeled and the bore direction arrow.
8. heading 'The secondary force' — paras: the second piece F_S(θ) = (F/n)·cos 2θ;
   ceiling 493.480220 N — one QUARTER of the primary (1/n); frequency TWICE the crank;
   maxima at θ = 0°, 90°, 180° (unlike the primary!); the samples table (60° row −246.740110;
   90° row −493.480220; 45° row 0); both forces ride the SAME line (the bore).
9. figure F4 (tomYF4) — primary + secondary on one axis: the combined shake
   (2467.401100 N at θ=0), the −493.480220 N mid-turn sag visible.
10. callout (theorem) — 'The shaking force ledger': F_shake(θ) = m·r·ω²(cos θ + cos 2θ/n)
    along the bore; two frequencies, one line; + gloss ("the engine thumps its bed once
    per turn, and again twice per turn — the second thump is small but fast").
11. heading 'The speed-squared law' — paras: every term carries ω²; 600 → 3000 rpm is
    ×5 in speed and ×25 EXACT in force; F_P 1973.920880 → 49348.022005 N; F_S
    493.480220 → 12337.005501 N; why secondaries rule at speed (same 1/n ratio but the
    base grew ×25); the idle-vs-highway feel of a real engine.
12. heading 'Four cylinders at once: the inline-4 ledger' — paras: the I4 register;
    throws 0°/180°/180°/0° (cranks 1&4 up together, 2&3 down together; firing order
    1-3-4-2); run the four ledgers: primary forces Σcos θ = 0 EXACT; primary couples
    ΣL·cos θ = 0 EXACT; secondary forces Σcos 2θ = 1+1+1+1 = 4 EXACT — all four pistons
    peak their secondary TOGETHER: 4 × 10450.169366 = 41800.677463 N through the center;
    secondary couples about the center 0 EXACT; the honest sentence: the inline-4 buys
    perfect primary balance and pays in secondary shake (and the world knows it — the
    famous inline-4 hum).
13. figure F5 (tomYF5) — the inline-4 crank line diagram: four throws at 0/180/180/0 with
    arms 0/0.12/0.24/0.36 m, primary vectors canceling, the four secondary arrows all
    pointing the same way adding to 41800.677463 N.
14. figure F6 (tomYF6) — the secondary build-up chart: per-cylinder secondary peak
    10450.169366 N stacked ×4 = 41800.677463 N; the per-cylinder primary peak
    35530.575843 N shown canceled (− and + pairs).
15. callout (insight) — 'Why the polygons of seat 8.1 cannot save the piston': the
    reciprocating mass is not a rotating mass; its force changes with θ as cos θ and
    cos 2θ; no arrangement of crank throws on a SINGLE crank circle can cancel a nonzero
    Σcos 2θ while keeping the firing even; the residue is honest and structural.
16. heading 'The inline-3 glance' — paras: three throws 0°/120°/240°: primary forces 0
    EXACT and secondary forces 0 EXACT — but the primary COUPLE lives: magnitude
    1.732051·m·r·ω²·a (7384.891510 N·m at the I4 numbers) rocking the engine end-to-end;
    the secondary couple about the center −1.5 units (1881.030486 N·m); every arrangement
    trades force balance against couple balance.
17. heading 'The ledger handed on' — paras: what the seat pinned (the two ceilings, the
    four-polygon recipe, the inline-4 result); the question 8.3 answers: if you cannot
    cancel the piston's force, how much of it SHOULD you cancel — and where does the
    rest go?
18. terms (8, defs carry pinned numbers) — the reciprocating mass; the obliquity ratio;
    the primary force; the secondary force; the shaking force; the force polygon; the
    couple polygon; the inline-4 result.
19. quiz — 'Check yourself — seat 8.2', FIVE items × FIVE options, answers EXACTLY
    [3, 0, 2, 2, 1] (0-based), explains ≥ 60 chars. Cover: the secondary's frequency
    (twice the crank) and size (1/n = quarter here); where the primary peaks (θ = 0, 180);
    the inline-4's one unbalance (the secondary force 41800.677463 N, forces and couples
    otherwise EXACT zero); the speed-squared ×25; the inline-3's unbalance (the primary
    COUPLE, forces all balanced).
20. exercises — 'Exercises — seat 8.2', L1..L6 census 3/3/3/3/2/1 = 15; every question:
    q + solution (Sol./Now,/So,/Hence,/∴, ≥ 3 lines) + answer; L4+ ride solution figures.

## 5. The figures (SVG quality bar)
- Helper family `tomY` (namespace DISTINCT from tomX/tomZ): tomYSvg, tomYTxt, tomYLine,
  tomYCirc, tomYDot, tomYArrow, tomYHalo (#ffffff stroke-3 halo), tomYPoly, tomYRect,
  tomYPill (computed width), tomYBadge. Palette c410 = { ink:'#1f2937', mid:'#6b7280',
  teal:'#0d9488', tealInk:'#315f5c', amber:'#b45309', orange:'#6d28d9', red:'#b91c1c',
  green:'#1d4ed8', panel:'#dbe3ea', sep:'#94a3b8', white:'#ffffff' }, font f410 =
  "'Segoe UI', 'Helvetica Neue', Arial, sans-serif". (Shift one hue if you like — teal →
  '#0e7490' — but keep every key present.)
- Six BODY figures F1..F6 per §4 (700-800 × 380-480 viewBox; title strip; ticks ≥ 9.5;
  halo text; every printed number a register value).
- Two SOLUTION figures inside exercise solutions:
  - tomYS1 (ride on an L3/L4 question) — the inline-4 secondary build: four cylinder
    bars at 10450.169366 N each stacking to 41800.677463 N, the primary pair shown
    canceled (+35530.575843 / −35530.575843).
  - tomYS2 (ride on an L4/L5 question) — the speed-squared ladder: F_P and F_S at
    600 rpm (1973.920880 / 493.480220) vs 3000 rpm (49348.022005 / 12337.005501), the
    ×25 arrow between.

## 6. Exercise sketch (all 15 with worked solutions; OUR OWN variants):
L1 (3): (a) F_P and F_S at θ = 0 (1973.920880 / +493.480220; total 2467.401100 N);
(b) F_P at 60° (986.960440 N) and F_S at 45° (0 N — the secondary's zero crossings at
45°/135°); (c) a_max = 493.480220 m·s⁻² at TDC and why (both pieces peak together).
L2 (3): (a) the obliquity variants: n = 3 (l = 0.30 m) → F_S max 657.973627 N, total at
0° 2631.894507 N; (b) n = 6 (l = 0.60 m) → F_S max 328.986813 N, total 2302.907694 N;
(c) the design read: longer rods shrink the secondary (1/n) — and the packaging cost.
L3 (3): (a) the ×25 speed law 600 → 3000 rpm (49348.022005 / 12337.005501 N) [S2 may
ride here]; (b) why the secondary matters MORE at speed (both scale ×25 but the
secondary's relative share stays 1/n — the absolute numbers explode); (c) the shaking
force at θ = 90° and 600 rpm (F_P 0, F_S −493.480220 — the engine pushes BACKWARD
mid-turn).
L4 (3): (a) run the inline-4's four ledgers with the numbers (primary forces 0 EXACT,
primary couples 0 EXACT, secondary 4 EXACT = 41800.677463 N, secondary couples 0 about
the center) [S1 here]; (b) per-cylinder primary peak 35530.575843 N and per-cylinder
secondary 10450.169366 N — show 4 × 10450.169366 = 41800.677463 EXACT; (c) the firing
order sentence: why 1-3-4-2 with throws 0/180/180/0 gives even firing every 180° of the
720° cycle.
L5 (2): (a) the inline-3 ledger: forces 0 EXACT (primary AND secondary) but primary
couple 1.732051·m·r·ω²·a = 7384.891510 N·m and secondary couple 1881.030486 N·m — the
rocking trade; (b) essay: seat 8.1's polygons worked for rotating masses; state plainly
why the reciprocating ledger needs FOUR polygons (two frequencies × force AND couple)
and where each polygon's closing vector went in the inline-4 case (three closed EXACT,
one closed on a nonzero resultant 41800.677463 N).
L6 (1): (a) the seat's ledger closed: the two ceilings (1973.920880 / 493.480220 N), the
four-polygon recipe, the inline-4 verdict, and the hand-off to 8.3 (the fraction-c
question).

## 7. Self-check before you return
- Single default export; ONLY tomY/c410/f410 names; parses as TypeScript.
- Quiz answers EXACTLY [3,0,2,2,1] in order; 5×5; explains ≥ 60 chars.
- Exercise census exactly [3,3,3,3,2,1]; every question has solution + answer.
- ≥ 6 body + 2 solution figures; every `<svg` has aria-label; zero `^`.
- ≥ 6500 counted words.
Return: file path, counted-word estimate, figure inventory, any register number you were
unsure about.
