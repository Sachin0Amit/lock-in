# COMMON SPEC — algorithms ch.8 'Greedy and Randomized' (CS RUN 78)

READ THIS FILE FIRST, then your seat spec (spec-alg8X.md). You are ONE authoring
agent for the LockIn Library. Your spec is your full contract; this file carries
the shared laws. Everything you write is TypeScript data for the lesson reader.

## BORN-ELI5 LAW (protocol amendment 17) — the voice of every paragraph

Tiny sentences (aim <=15 words, hard cap ~25). One idea per sentence. Home-first:
every idea opens inside a child's world (cookies, toy boxes, line-ups, guessing
games, coin flips) BEFORE the technical name arrives. Name-and-gloss at first use
of every term. Warm coach voice (you, tiny questions, steady encouragement).
Show-then-tell. Math, quiz keys, answers, pinned facts stay exact — only the
words simplify. Cengage anchors kept: formal definitions open `definition`
callouts, followed by an "In five-year-old words: ..." gloss line INSIDE the same
callout text; example steps keep the Sol./Now,/So,/Hence staircase with a
terminal Hence-line; no step numbers.

## Your three output files (staged, written in order)

- `docs/research/algo-ch08-wip/part-alg8X-a.ts` -> `export const blocks8Xa: Block[]`
- `docs/research/algo-ch08-wip/part-alg8X-b.ts` -> `export const blocks8Xb: Block[]`
- `docs/research/algo-ch08-wip/part-alg8X-c.ts` -> `export const blocks8Xc: Block[]`
(X = seat number 1..4.) First line of EVERY part file, exactly:
`import type { Block } from '../../../src/data/library/types'`
NEVER import anything else. SVG builders are module-private (never exported).
Write part-a FIRST, then part-b, then part-c (staged-seats law).

## Block contract (the library's Block union)

- `para` — prose; inline math `$...$`; `**bold**`, `*italic*`.
- `heading` — Title Case section heads.
- `callout` — tone EXACTLY one of `'key'|'warning'|'note'|'honesty'|'definition'|'theorem'|'historical'|'exam'`.
- `terms` — 4-6 items `{term, def}` per lesson.
- `equation` — `{latex (BARE LaTeX, no $), note}`.
- `derivation` — `{title, steps:[{label, formula?, explanation}]}` one move per step,
  connective-led (Now, / So, / Hence), words in explanation, math in `$...$`.
- `example` — `{title, steps:[string], answer}` the worked Illustration with the
  solution-chain connectives and terminal "Hence ..." answer.
- `figure` — `{caption, svg}`; svg from a module-private builder; caption teaches.
- `table` — `{head, rows}`.
- `list` — `{items}`, `marker:'roman'` for (i)(ii)(iii) runs.
- `formula` — `{name, latex (BARE), note}` for EVERY must-recall formula.
- `quiz` — EXACTLY 5 items, EXACTLY 5 options each, `answer` = your pinned key's
  digit, `explain >= 60 chars` saying why the right option wins and what each
  wrong option confuses.
- `exercises` — 12 questions across sets L1/L2/L3 4/4/4; each `{q, solution:[3-5
  full-sentence steps], answer, figures?:[{caption, svg}]}`; at least 2 questions
  carry SOLUTION figures.

## SVG law

Precise code-computed SVG. Sanctioned palette ONLY: `#1e293b #334155 #64748b
#94a3b8 #e2e8f0 #ffffff #2563eb #059669 #7c3aed #dc2626`. Every `<svg>` carries
`aria-label`. `<` inside SVG text MUST be written `&lt;`. NO caret `^` anywhere
(powers are Unicode superscripts: 2ⁿ, 10⁻³, e⁻ᵏⁿ/ᵐ written as KaTeX $...$ in
prose; inside SVG text use Unicode superscripts only). Badge digits >= 10.5
units dark-on-light; chip labels >= 9.5 units; pill width computed from label;
no white-on-white self-halo text. Timeline/curve/tree figures must be true to
the pinned register. Dark-mode safe (no near-white text on near-white).

## Word floor

7,000 counted words ACROSS YOUR THREE PARTS (counted words exclude SVG markup
and math). Full paragraphs, 3-6 ELI5 sentences each. No filler, no
throat-clearing, no streak/gamification language.

## THE PINNED REGISTERS (the engine's output, pin_check_alg8.py 90/90 ALL GREEN)

### SEAT 8.1 the greedy idea and its proof duty
W1 roster (the earliest-start trap): A[0,10], B[1,2], C[3,4], D[5,6], E[7,8].
Exact max compatible size = 4 (brute-forced over all 2^5 = 32 subsets); the
unique optimum = {B,C,D,E}; earliest-START greedy picks only {A} -> 1 (the trap);
earliest-FINISH greedy picks {B,C,D,E} = 4 = the optimum; shortest-first also 4.
Greedy first pick has the minimal finish f* = 2 (activity B); B is compatible
with every other optimum member (the swap lemma's engine witness).
W2 roster (the shortest-first trap): A[0,4], B[3,5], C[4,6]. Exact max = 2 =
{A,C} (A ends 4, C starts 4, half-open [s,f) compatible); shortest-first picks
only {B} -> 1 (the trap); earliest-finish picks {A,C} = 2 = optimal.
Fractional knapsack witness: capacity 10; items A(w5,v30,d6.0) B(w3,v21,d7.0)
C(w8,v24,d3.0). Density order B,A,C; greedy takes B 3, A 5, C 2 -> value 57.0
(the fractional optimum). 0/1 brute force optimum = 51 = {A,B} (w 8; {A,C} is
infeasible at w 13 > 10). Gap 57 - 51 = 6. Moral: greedy right for fractional
(exchange proof), wrong for 0/1 (ch.7 DP's ground).

### SEAT 8.2 Huffman coding derived
Roster (ours): S 320, T 190, A 150, N 110, E 80, O 60, I 50, X 40 (total 1000).
Merge count = n - 1 = 7. Merge outputs in order [90, 140, 200, 290, 390, 610,
1000]; first merge = the two rarest X(40) + I(50) -> 90; root = 1000.
Code lengths S,T,A,N,O,E,X,I = [2, 2, 3, 3, 4, 4, 4, 4]; X and I are siblings
(the bottom leaf pair), O and E the other sibling pair; exactly two leaf-sibling
pairs. Weighted cost = 2720 bits per 1000 letters; Huffman cost EQUALS the sum
of all merge outputs (90+140+200+290+390+610+1000 = 2720, the identity);
fixed 3-bit code = 3000 bits; savings 280 = 9.33%; average length 2.72
bits/letter. Kraft sum = 1 EXACTLY (full binary tree).

### SEAT 8.3 randomized algorithms: the hiring analysis
P(hire on day i) = 1/i: i=1..8 -> [1, 0.5, 0.333333, 0.25, 0.2, 0.166667,
0.142857, 0.125]. Expected hires H_n = sum 1/i: H_1 = 1; H_8 = 761/280 =
2.717857; H_10 = 7381/2520 = 2.928968; H_100 = 5.187378. Cost model ci=1, ch=4:
expected total cost n=8 -> 8 + 4xH_8 = 18.871429; n=10 -> 21.715873; worst case
(all-increasing ranks) n hires -> 40; best case 1 hire -> 12; P(worst order) =
1/8! = 1/40320 = 0.000025. Simulation (seed 778899, 100k trials of n=8):
histogram {1: 12628, 2: 32432, 3: 32545, 4: 16699, 5: 4891, 6: 733, 7: 71,
8: 1}, mean 2.712810 vs theory 2.717857. Day 1 ALWAYS hires (the best-so-far law).

### SEAT 8.4 Bloom filters and the birthday paradox
Birthday paradox d=365: P(collision) n=5 -> 0.027136, n=10 -> 0.116948,
n=20 -> 0.411438, n=23 -> 0.507297 (the crossover: first n with P > 1/2),
n=30 -> 0.706316, n=50 -> 0.970374, n=70 -> 0.999160, n=100 -> 0.9999997.
P(collision) n=22 < 1/2 < n=23 — 23 people is the famous threshold.
Bloom filter witness: m=100 bits, k=3 hashes, n=10 keys. P(one bit stays 0) =
(1-1/m)^(kn) = 0.99^30 = 0.739700; one bit set with probability 0.260300;
expected set bits = 26.03 of 100; exact FP = (1 - 0.99^30)^3 = 0.017637;
approx FP = (1 - e^(-0.3))^3 = 0.017411 (within 2% of exact). Optimal
k* = (m/n)ln2 = 6.931472 -> 7; FP sweep k=1..10: k=3 0.017411, k=5 0.009431,
k=6 0.008436, k=7 0.008194 (the minimum), k=8 0.008455, k=10 0.010186;
k=3 is ~2.1x worse than k=7. Simulation (seed 424242): 27 of 100 bits set.
The honesty: Bloom filters NEVER give false negatives — a present key always
finds its bits set. Birthday and Bloom are cousins: both price collisions under
randomness; the birthday table prices WHY ~10 bits/key gives ~1% FP.

## YOUR SEAT'S QUIZ KEY (verbatim, verify with the orchestrator's verifier)

- seat 8.1: [3, 1, 0, 4, 2]
- seat 8.2: [3, 1, 2, 0, 4]
- seat 8.3: [0, 1, 4, 0, 2]
- seat 8.4: [0, 1, 4, 3, 3]

Seated FREE vs the 819-key live bank (probe: pairwise distinct, every key
>= 4 distinct digits).

## Lesson skeleton (each seat)

1. `heading`-less opening paras — the home-first hook.
2. The idea paras + `terms`.
3. The formal `definition` callout + ELI5 gloss.
4. The witness walk: figures + tables + derivations/examples on the pinned register.
5. The craft/caveat paras + `warning`/`honesty` callouts.
6. `exam` callout mapping to GATE/app-exam uses.
7. `formula` blocks for must-recall results.
8. `quiz` (keyed, pinned).
9. `exercises` (12, 4/4/4, solutions, >=2 solution figures).

## Reference ground (study-never-reproduce; sources in SOURCE_LOG)

CLRS 3e ch.16 (16.1 activity selection, 16.2 the greedy elements: greedy-choice
property + optimal substructure, 16.3 Huffman) and ch.5 (5.1 the hiring problem,
5.4.1 the birthday paradox) — extracts banked at
`docs/research/algo-ch08-wip/clrs3e-ch16-ref.txt` and `clrs3e-ch05-ref.txt`.
The GATE CSE greedy+randomized web pole (Huffman/activity/MST/Dijkstra register)
and the Bloom-filter FP formula ground. EVERY number you write comes from the
pinned register above (OUR OWN engine output) — the books inform structure and
voice, never supply copied exercises.
