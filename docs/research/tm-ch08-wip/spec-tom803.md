# SPEC tom803 — seat 8.3 'Partial Balancing and the Honest Residue'

You are one authoring agent of the ENG RUN 50 swarm. Write ONE lesson file:
`/home/z/my-project/lock-in/docs/research/tm-ch08-wip/part-tom803.ts`
(TypesScript, default export `lessonTom803`). You see nothing else — this spec is your
whole world. Do NOT modify any other file. Return a summary + the file path.

## 0. The voice (amendment 17 — BORN ELI5, binding)
Author in the ELI5 voice of docs/project/ELI5_PEDAGOGY.md: tiny sentences (aim ≤ 15
words, cap ~25), ONE idea per sentence; home-first analogies (a see-saw you cannot
level, only choose WHICH WAY it tips; carrying one heavy bag vs two half-bags; a
merry-go-round; jump-rope) BEFORE each technical name; name-and-gloss (bold technical
words at first use with a one-line plain gloss); warm coach voice; show-then-tell. KEEP
the Cengage anchors: formal definition callouts open with the official sentence and gain
an ELI5 gloss line INSIDE the same callout ("In five-year-old words: …"); exercise
solutions keep the staircase (Sol. inline, then Now, / So, / Hence, and the terminal ∴
line, NO step numbers). Math stays math: $...$ KaTeX spans keep exact LaTeX. This seat
CLOSES chapter 8 — its final heading is the chapter's ledger and hands the book on to
chapter 9 (the gyroscopic couple).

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
// ...helper family tomZ (ONLY this seat uses tomZ names, palette c411, font f411)...
// ...tomZF1..tomZF6 body figures + tomZS1, tomZS2 solution figures...
export const lessonTom803: Lesson = {
  id: 'tom-partial-balancing-honest-residue',
  number: '8.3',
  title: 'Partial Balancing and the Honest Residue',
  concepts: [6-8 chips e.g. 'the balance fraction c', 'the constant residue',
    'the min-max choice', 'the hammer blow', 'the V-twin glance', 'the radial glance',
    'the Lanchester shafts', 'the honest residue'],
  objectives: [4 imperative items],
  prerequisites: ['tom-reciprocating-primary-secondary'],
  sources: ['eng-tm-ch08-reciprocating-ground', 'eng-tm-ch08-wiki-engine-balance',
    'gate-2026-me-syllabus'],
  blocks: [ ...see §4... ],
}
export default lessonTom803
```
Block kinds: para, heading, figure, callout (tones: insight | theorem | definition |
caution), example {title, steps, figures?, answer?}, terms, quiz, exercises.

## 3. THE REGISTERS (quote exactly; engine scripts/pin_check_tm8.py, g = 9.81)
**Base engine E8 (carried from 8.2):** m = 5 kg reciprocating, r = 0.10 m, N = 600 rpm,
primary ceiling F = m·r·ω² = 1973.920880 N (ω² = 3947.841760), secondary ceiling
F/n = 493.480220 N at n = 4.
**Partial balance B8:** balance mass c·m opposite the crank (m_B·r_B = c·m·r).
- Residual along bore: (1−c)·F·cos θ; perpendicular (into the frame): c·F·sin θ.
- Resultant magnitude F·√((1−c)²cos²θ + c²sin²θ); max over θ = F·max(c, 1−c)
  (verified in the engine for c ∈ {1/3, 1/2, 2/3, 3/4}).
- c = ½: bore residue 986.960440·cos θ, perpendicular 986.960440·sin θ; the resultant is
  a CONSTANT-magnitude rotating vector of F/2 = 986.960440 N at EVERY angle (the min-max
  optimum: ½ < ⅔ = ⅓-maxes 1315.947253 < ¾-max 1480.440660); m_B = 2.5 kg @ 0.10 m
  (m_B·r_B = 0.25 kg·m EXACT).
- c = ⅔: bore residue peak 657.973627 N, perpendicular peak 1315.947253 N.
- Hammer-blow glance: the vertical component c·F·sin θ peaks at 986.960440 N (c = ½) —
  the rail-load variation of a locomotive.
**V-90 twin glance (V90):** bores along x̂ and ŷ, ONE shared crank: F_net = F·(cos θ,
sin θ) — magnitude F = 1973.920880 N CONSTANT at every θ (verified at 0/30/45/60/90/137°);
fully balanceable by ONE counter-mass m_B·r_B = m·r = 0.5 kg·m opposite the crank;
residue = secondary (F/4)·cos 2θ along the diagonal (x̂ − ŷ), peak (F/4)·√2 =
697.886420 N.
**Radial-5 glance (R5):** 5 cylinders at 72° spacing, equal m, one crank plane: resultant
= (n/2)·F·e^{iθ} = 2.5·F rotating = 4934.802201 N (verified EXACT at θ = 0/30/45°); fully
balanceable by m_B·r_B = (n/2)·m·r = 1.25 kg·m opposite the crank.
**Lanchester shafts (on the inline-4 I4 of 8.2):** two counter-rotating shafts at twice
engine speed (12000 rpm = 1256.637061 rad/s for N = 6000), each carrying m_b·r_b =
m·r/(2n) = 0.09/6.8 = 0.013235 kg·m (0.264706 kg @ 0.05 m); cancellation
2·m_b·r_b·(2ω)² = 41800.677463 N EXACT — the inline-4's secondary shaking force killed
by machinery, not geometry.

## 4. Block-by-block plan (~38-42 blocks; word floor ≥ 6500 counted words)
1. para — ELI5 opening: seat 8.2 left the piston's push alive — 41800.677463 N of
   secondary shake on the inline-4, 1973.920880 N of primary on our single. You cannot
   cancel a reciprocating force with geometry alone. But you can CHOOSE where it lives.
   That choice has a dial. The dial is called c.
2. figure F1 (tomZF1) — the mechanism: the crank at θ, the balance mass c·m opposite at
   radius r, the two residue arrows ((1−c)·F·cos θ along the bore, c·F·sin θ
   perpendicular) drawn on one frame.
3. heading 'The fraction c' — paras: put a rotating balance mass of c·m opposite the
   crank; its rotating push has a piece ALONG the bore (c·F·cos θ, pointing against the
   primary's bore piece) and a piece ACROSS it (c·F·sin θ); along the bore the balance
   mass cancels c of the primary: residue (1−c)·F·cos θ; across the bore it ADDS a new
   push c·F·sin θ (the primary had none there); the trade in one sentence: balance the
   bore, buy the cross.
4. figure F2 (tomZF2) — the resultant-vs-θ chart for c = ½ (the CONSTANT circle
   986.960440 N) against c = ⅔ (the varying curve 657.973627 → 1315.947253 N).
5. para — the c = ½ miracle walked slowly: (1−c) = c = ½; the bore piece 986.960440·cos θ
   and the cross piece 986.960440·sin θ; resultant √((½cos θ)² + (½sin θ)²)·F = F/2
   CONSTANT — the residue stops being a thump and becomes a smooth rotating push of
   986.960440 N; a rotating push can be canceled by ANOTHER rotating mass (the seat-8.1
   craft!) — and here it already is, the balance mass itself; the residue IS the rotating
   push of the balance mass. Say it twice, it deserves it.
6. callout (definition) — 'Partial balancing, formally and in five-year-old words': the
   official sentence (a fraction c of the reciprocating mass is balanced by a rotating
   mass opposite the crank; the residual system is a rotating unbalance of magnitude
   F·√((1−c)²cos²θ + c²sin²θ)) + gloss ("you cannot level the see-saw, but you can pick
   WHICH way it leans — half is the lean that never changes").
7. heading 'The min-max choice' — paras: the worst-case resultant over a revolution is
   F·max(c, 1−c); scan the candidates: c = ⅓ → 1315.947253 N; c = ½ → 986.960440 N (the
   minimum); c = ⅔ → 1315.947253 N; c = ¾ → 1480.440660 N; the V-shape bottoms at ½;
   the design law: if the worst-case total force is what you fear, balance HALF.
8. figure F3 (tomZF3) — max-res resultant vs c from 0 to 1: the V with the minimum
   986.960440 N at c = ½, the candidate points 1315.947253 / 1315.947253 / 1480.440660
   plotted.
9. heading 'The hammer blow' — paras: the locomotive's twist on the trade; the cross
   push c·F·sin θ acts vertically (it HAMMERS the rails); at c = ½ the peak is
   986.960440 N per wheel set; the engineer's dial: more c (quieter bore, harder
   hammering) or less c (the reverse); the honest sentence: the residue never vanishes,
   it moves.
10. heading 'The V-twin glance' — paras: two bores at 90° sharing ONE crank: cylinder 1
    pushes F·cos θ along x̂, cylinder 2 pushes F·cos(θ−90°) = F·sin θ along ŷ; the sum
    F·(cos θ, sin θ) is a CONSTANT-magnitude ROTATING vector — magnitude F =
    1973.920880 N at every angle (verified at 0/30/45/60/90/137°); a rotating unbalance
    is the EASIEST thing to balance: ONE counter-mass m_B·r_B = m·r = 0.5 kg·m opposite
    the crank kills the primary ENTIRELY; the residue is the secondary (F/4)·cos 2θ along
    the diagonal, peak 697.886420 N; the V-90's famous smoothness, priced.
11. figure F4 (tomZF4) — the V-90: two bores at 90°, the shared crank, the resultant
    arrow rotating (drawn at 3-4 θ snapshots, same length F), the counter-mass opposing.
12. heading 'The radial glance' — paras: five cylinders at 72° spacing, one crank plane,
    equal masses: each cylinder's primary piece m·r·ω²·cos(θ−φ_k) along ITS bore; the
    vector sum collapses to (n/2)·F·e^{iθ} — a pure rotating push of 2.5·F = 4934.802201 N
    (EXACT at θ = 0/30/45° — the engine itself verifies it); balanceable by ONE
    counter-mass m_B·r_B = 1.25 kg·m opposite the crank; the radial aero-engine's
    secret: many pistons, one rotating residue, one counterweight.
13. figure F5 (tomZF5) — the radial-5 star: five bores at 72°, the five primary vectors
    at θ = 0 drawn head-to-tail collapsing into the single 2.5·F rotating resultant.
14. heading 'The Lanchester shafts' — paras: the inline-4's 41800.677463 N secondary
    cannot be cranked away (seat 8.2's verdict) — so give it MACHINERY instead: two
    counter-rotating shafts at TWICE engine speed (12000 rpm at N = 6000), each carrying
    m_b·r_b = 0.013235 kg·m (0.264706 kg @ 0.05 m); each shaft's push = m_b·r_b·(2ω)²;
    the pair's cross-pushes cancel each other, their bore-pushes ADD to
    2·m_b·r_b·(2ω)² = 41800.677463 N EXACT — the same size as the enemy, always
    opposite, always at 2θ; named for Frederick Lanchester; the balance-shaft hum-free
    four you have ridden in.
15. figure F6 (tomZF6) — the two counter-rotating shafts at 2ω: arrows at +2θ and −2θ,
    cross-components dashed canceling, bore-components bold adding to 41800.677463 N
    against the engine's shake.
16. callout (insight) — 'The honest residue': every scheme above leaves something; the
    craft is choosing WHICH something: c = ½ trades the bore thump for a constant
    rotating push; the V-90 leaves a diagonal secondary (697.886420 N); the radial-5
    leaves nothing primary but pays in couples and mechanics; the Lanchester pair kills
    the inline-4's secondary at the price of two fast shafts; a design is honest when it
    NAMES its residue.
17. heading 'The chapter's ledger closed' — paras (2): the whole chapter in one walk:
    8.1 arranged rotating iron by two planes (the polygons closed EXACTLY: 1.04 EXACT @
    202.619865° and 0.538145 @ 311.987212° against 1.0 EXACT @ 53.130102° and 0.807217 @
    131.987212°); 8.2 priced the piston (1973.920880 N primary, 493.480220 N secondary,
    the inline-4's lone 41800.677463 N); 8.3 chose the residue (986.960440 N constant at
    c = ½; the V-90 and radial glances; the Lanchester kill). The balancing arc ends:
    forces before speeds — chapter 9 spins a new top: the gyroscopic couple, the push
    a spinning wheel gives when you TURN it.
18. terms (8, defs carry pinned numbers) — the balance fraction c; the constant residue;
    the min-max choice; the hammer blow; the rotating-residue equivalence; the V-90
    primary balance; the radial (n/2) law; the Lanchester shafts.
19. quiz — 'Check yourself — seat 8.3', FIVE items × FIVE options, answers EXACTLY
    [0, 2, 0, 4, 1] (0-based), explains ≥ 60 chars. Cover: the c = ½ constant-residue
    result (986.960440 N at every angle); the min-max law (F·max(c, 1−c), bottoms at ½);
    where the balance mass's cross-push goes (c·F·sin θ across the bore); the V-90's
    primary (rotating, fully balanceable by one mass) vs its residue (the diagonal
    secondary 697.886420 N); the Lanchester pair (2ω speed, 0.013235 kg·m each,
    41800.677463 N cancellation).
20. exercises — 'Exercises — seat 8.3', L1..L6 census 3/3/3/3/2/1 = 15; every question:
    q + solution (Sol./Now,/So,/Hence,/∴, ≥ 3 lines) + answer; L4+ ride solution figures.

## 5. The figures (SVG quality bar)
- Helper family `tomZ` (namespace DISTINCT from tomX/tomY): tomZSvg, tomZTxt, tomZLine,
  tomZCirc, tomZDot, tomZArrow, tomZHalo (#ffffff stroke-3 halo), tomZPoly, tomZRect,
  tomZPill (computed width), tomZBadge. Palette c411 = { ink:'#1f2937', mid:'#6b7280',
  teal:'#0d9488', tealInk:'#315f5c', amber:'#b45309', orange:'#6d28d9', red:'#b91c1c',
  green:'#1d4ed8', panel:'#dbe3ea', sep:'#94a3b8', white:'#ffffff' }, font f411 =
  "'Segoe UI', 'Helvetica Neue', Arial, sans-serif". (Shift one hue if you like — teal →
  '#15803d' — but keep every key present.)
- Six BODY figures F1..F6 per §4 (700-800 × 380-480 viewBox; title strip; ticks ≥ 9.5;
  halo text; every printed number a register value at 6 dp or EXACT).
- Two SOLUTION figures inside exercise solutions:
  - tomZS1 (ride on an L2/L3 question) — the c = ⅔ re-price: bore residue 657.973627·cos θ
    and cross residue 1315.947253·sin θ drawn against the c = ½ constant circle
    986.960440 N; the max marker 1315.947253 N.
  - tomZS2 (ride on an L4/L5 question) — the Lanchester cancellation: the engine's
    secondary 41800.677463 N at 2θ vs the pair's sum −41800.677463 N, the cross
    components canceling, net 0 EXACT.

## 6. Exercise sketch (all 15 with worked solutions; OUR OWN variants):
L1 (3): (a) the c = ½ residue pieces (986.960440·cos θ along, 986.960440·sin θ across)
and the resultant 986.960440 N constant; (b) the balance mass (m_B = 2.5 kg @ 0.10 m,
m_B·r_B = 0.25 kg·m EXACT); (c) the c = 0 read (no balance mass: the full 1973.920880·cos θ
thump along the bore, nothing across — the honest baseline).
L2 (3): (a) the c = ⅔ re-price (657.973627 / 1315.947253; resultant range and max
1315.947253 N) [S1 here]; (b) the min-max law F·max(c, 1−c) evaluated at c = ⅓, ½, ¾
(1315.947253 / 986.960440 / 1480.440660 N) and why ½ wins; (c) the c = ¾ design (bore
residue 493.480220·cos θ — half of the ½ case! — but cross 1480.440660·sin θ) — read it
as a trade, not a win.
L3 (3): (a) the hammer-blow price at c = ½ (peak 986.960440 N vertical) and at c = ⅓
(peak 657.973627 N) — quieter rails vs stronger bore thump; (b) the V-90 primary:
magnitude 1973.920880 N CONSTANT (verified at the six sample angles) and the one-mass
kill m_B·r_B = 0.5 kg·m EXACT; (c) the V-90 residue (the diagonal secondary, peak
697.886420 N) — why the V still hums a little.
L4 (3): (a) the radial-5 collapse: verify Σ = (2.5, 0) EXACT at θ = 0 by listing the five
bore pieces (1, 0.095492, 0.654508, 0.654508, 0.095492 along x̂ — the engine check);
(b) the radial-5 balance (m_B·r_B = 1.25 kg·m EXACT, e.g. 12.5 kg @ 0.10 m) and the
resultant 4934.802201 N; (c) the Lanchester sizing on the I4 numbers: m_b·r_b = 0.013235
kg·m each, shaft speed 12000 rpm, cancellation 41800.677463 N EXACT [S2 here].
L5 (2): (a) the shaft-radius variant: m_b per shaft at r_b = 0.06 m → 0.220588 kg (same
0.013235 kg·m) and at r_b = 0.04 m → 0.330882 kg — the mr-product is the design, the
radius is the packaging; (b) essay: pick c for a hand-held grinder (fear the cross push
in your wrist) vs a marine single (fear the bore shake in the hull) — reason from the
min-max law and the hammer-blow ledger, no new numbers.
L6 (1): (a) the chapter's ledger closed: state the three seats' witnesses (8.1's EXACT
closures, 8.2's two ceilings + the inline-4 verdict, 8.3's chosen residue) and hand the
book to chapter 9 (the gyroscopic couple).

## 7. Self-check before you return
- Single default export; ONLY tomZ/c411/f411 names; parses as TypeScript.
- Quiz answers EXACTLY [0,2,0,4,1] in order; 5×5; explains ≥ 60 chars.
- Exercise census exactly [3,3,3,3,2,1]; every question has solution + answer.
- ≥ 6 body + 2 solution figures; every `<svg` has aria-label; zero `^`.
- ≥ 6500 counted words.
Return: file path, counted-word estimate, figure inventory, any register number you were
unsure about.
