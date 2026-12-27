# spec-tom703.md — seat 7.3 'Sensitiveness, Stability, Hunting' (tom703, ENG RUN 47)

SELF-CONTAINED SPEC. Output: docs/research/tm-ch07-wip/part-tom703.ts — exporting
`const lessonTom703: Lesson` (block grammar of ch-06.ts; helper family with palette
block `c408`, font `f408`, ALL helpers self-contained in the part file).

## Lesson identity
- id 'tom-sensitiveness-stability-hunting', number '7.3', title 'Sensitiveness, Stability, Hunting'
- prerequisites: ['tom-governor-family']
- sources: ['eng-tm-ch07-governor-chapter','testbook-flywheel-governors-formulas','gate-2026-me-syllabus']
- concepts (8): 'the sensitiveness ratio','isochronism','the controlling force','the stability intercept','hunting','the friction dead-band','the design tension','the chapter close'
- objectives (4): 'price a governor's sensitiveness as the range-over-mean ratio'; 'draw the controlling-force diagram and read stability from the intercept sign'; 'explain isochronism and hunting as the two faces of infinite sensitiveness'; 'price the friction dead-band and close the chapter's division of labor'

## THE REGISTERS (engine truth — pin_check_tm7.py C4-C5 + the carried ch.6 law; every number pinned)
REGISTER H (carried from 7.2): the Hartnell at m = 2 kg, a = 0.15 m, b = 0.10 m,
s = 16000 N·m⁻¹, r₁ = 0.10 m at N₁ = 300 rpm; the controlling-force line
F(r) = 3555.556·r − 158.163 N per ball — the STABLE form F = ar − b (negative
intercept); the line crosses N₁'s parabola m·ω₁²·r (slope 1973.921) at r = 0.100000
EXACT and N₂ = 330 rpm's parabola (slope 2388.444) at r₂ = 0.135517 m.
Isochronous comparator F = ar → ω² = a/m → N = 402.633696 rpm for ALL radii;
unstable comparator F = ar + b named (the intercept sign decides everything).
REGISTER F (friction dead-band): Porter sleeve friction 12 N with m+M = 24 kg:
(N₂²−N₁²)/N² = 2F/((m+M)g) = 0.101937; the mean-speed approximation
(N₂−N₁)/N ≈ F/((m+M)g) = 0.050968.
CARRIED LAW (re-pinned): ω_P = −ω_S/(2r) for the ring-fixed sun-driven planetary —
the ch.6 F4 curve, verified at r = 0.75/0.9/1/2/3.5 — used in the division-of-labor close.

## The arc (write ~6,000 words; floor ≥ 6,000)
1. Opening para: 7.2 built the family; this seat prices how WELL each governor governs —
   sensitiveness, stability, isochronism, hunting are one diagram read four ways.
2. heading 'The sensitiveness ratio' — (N₂−N₁)/N mean-speed form; our Hartnell: 30/300 =
   0.1 EXACT; the Porter companion 0.025978 carried from 7.2's h-swing; the smaller the
   ratio the more sensitive; the sleeve-lift definition (large lift per small speed
   change) beside it. fig F1 (the two governors' speed bands on one axis).
3. heading 'Isochronism' — equilibrium speed constant for ALL radii; the spring governor's
   F = ar comparator → our register's isochronous speed 402.633696 rpm; why isochronism =
   infinite sensitiveness; why it cannot hold with friction (hunting's seed).
   fig F2 (the F = ar line through the origin vs our stable line).
4. heading 'The controlling-force diagram' — F = m·ω²·r parabolas against the spring's
   line; our line F(r) = 3555.556·r − 158.163: the STABLE form F = ar − b; the intercept
   sign decides: −b stable, 0 isochronous, +b unstable — and WHY (the restoring gradient
   must exceed the centrifugal gradient). fig F3 (the diagram: the two speed parabolas
   1973.921 and 2388.444 crossing the spring line at r₁ = 0.1 and r₂ = 0.135517) +
   callout (theorem): 'stability is a slope race — the spring's reflected stiffness
   3555.556 against the centrifugal gradient 2388.444; the spring wins, the governor
   returns'.
5. heading 'Hunting' — over-sensitivity: the governor overshoots, the fuel over-corrects,
   the speed oscillates about the mean; isochronous governors hunt hardest (no unique
   equilibrium radius); the cures named honestly (dashpots, friction, spring choice).
   fig F4 (the oscillating speed trace about ω̄ with the fuel-linkage lag drawn).
6. heading 'The friction dead-band' — insensitiveness: sleeve friction holds the sleeve
   still until the ball force swings it; REGISTER F: (N₂²−N₁²)/N² = 0.101937,
   (N₂−N₁)/N ≈ 0.050968 — friction buys a dead-band and pays in sensitivity; the
   equilibrium-shift construction named (the ±F/g on the sleeve mass).
   fig F5 (the band: the two shifted equilibrium speeds about N).
7. heading 'The design tension' — sensitive ≠ stable ≠ friction-free: the three demands
   pull against each other; the Hartnell register read once more as a DESIGNED compromise
   (0.1 sensitiveness, stable margin 3555.556 > 2388.444, some dead-band accepted).
   fig F6 (the triangle: sensitiveness / stability / smoothness, our register as the
   plotted point).
8. heading 'The chapter's ledger closed' — the hand-off: 7.1's flywheel absorbed the
   cycle; 7.2's family watches the mean; 7.3 priced how well they watch — and the shelf's
   next stop (ch.8 balancing) takes the rotating masses themselves. The carried planetary
   law ω_P = −ω_S/(2r) glanced back: the same speed-ledger thinking that priced the
   planet's spin prices the governor's sleeve. Quiz (5×5, key [0,0,2,3,2]), exercises
   census 3/3/3/3/2/1 (13 questions; solution step-arrays; solution figures: S1 the
   controlling-force re-read on the L2 question (the same line crossed by a THIRD speed's
   parabola N₃ = 360 rpm, slope 2842.446067, crossing r = 0.22179409 — pinned); S2 the
   dead-band re-price on the L4 question (F = 20 N, m+M = 24 kg → the band doubles:
   0.16989467 and 0.08494733, pin)).

## Figure bar / Output contract
Same laws as spec-tom701/702 (SVG default, zero-overlap absolute, pinned numbers only,
badges ≥ 10.5, haloed pill text, labels ≥ 9.5, Unicode superscripts only, aria-labels,
dark-safe, solution figures captioned for THEIR question). Write early, enrich often.
Return: file path + word count + seated key + figure census (6 body + 2 solution). Never
touch any other file. Never change a pinned number.
