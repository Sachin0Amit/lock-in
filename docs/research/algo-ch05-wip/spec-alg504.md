# SPEC alg504 — seat 5.4 'Hashing as a Randomized Analysis' (algorithms ch.5)

You are ONE authoring agent for the LockIn Library. Write EXACTLY three files
(staged, one Write each, as each completes):
- `docs/research/algo-ch05-wip/part-alg54-a.ts` — `export const blocks54a: Block[]` (the direct-address failure + hashing's address arithmetic)
- `docs/research/algo-ch05-wip/part-alg54-b.ts` — `export const blocks54b: Block[]` (the division/multiplicative witnesses + universal hashing + chaining's exact census)
- `docs/research/algo-ch05-wip/part-alg54-c.ts` — `export const blocks54c: Block[]` (the exercise ladder + quiz)
Each part file starts with the single import line
`import type { Block } from '../../../../src/data/library/types'`.
Word floor: 7,000 counted words ACROSS THE THREE PARTS (full paragraphs,
3-6 sentences each).

## Lesson identity
- id `alg-hashing-randomized-analysis`, lesson number '5.4', title 'Hashing as a Randomized Analysis'.
- Frame: seats 5.1-5.3 bought O(lg n) with COMPARISONS (the decision-tree floor
  ceil lg(n+1) is the law they pay). Seat 5.4 attacks the comparison itself:
  hashing computes the slot from the key's VALUE. The seat's spine is the
  RANDOMIZED ANALYSIS: expectations under the simple uniform hashing
  assumption, universal families making the assumption lawful, and the exact
  occupancy census. The Data Structures sibling book owns load-factor
  ARITHMETIC and the engineering (chaining vs probing); THIS seat owns the
  PROBABILISTIC claims. Tries + substring search get ONE forward-pointer
  paragraph (KMP rides ch.8's amortized block; the trie's comparisons are on
  characters, not keys — one honest sentence, no more).

## Pinned register (engine-verified 77/77 — copy EXACTLY)
- ARITHMETIC-PROGRESSION WITNESS REGISTER: 7, 15, 23, 31, 39, 47, 55
  (seven keys, step 8).
- DIVISION METHOD, m = 8: h(k) = k mod 8 sends EVERY key to slot 7 —
  a seven-way collision (the failure mode: keys sharing the modulus).
- DIVISION METHOD, m = 7 (prime): slots 0,1,2,3,4,5,6 — PERFECT spread,
  one key per slot (the prime-table law, priced on our register).
- MULTIPLICATIVE METHOD, m = 8, A = (sqrt(5)-1)/2 = 0.6180339887498949:
  h(k) = floor(8 * frac(A*k)) gives slots [2, 2, 1, 1, 0, 0, 7] for the
  register in order — FOUR distinct slots, pairs at slots 2, 1, 0 (the honest
  census: the golden-ratio constant does not magically cure this register;
  the cure was the prime modulus).
- UNIVERSAL FAMILY WITNESS: p = 17 (prime), m = 6, keys [2, 5, 10, 14],
  h_{a,b}(k) = ((a*k + b) mod 17) mod 6. The family has (p-1)*p = 272
  functions. Engine census over ALL 272: expected collision pairs per
  function = 12/17 = 0.705882 (<= C(4,2)/m = 1, the universal property
  verified); functions with ZERO collisions on the witness = 112 of 272;
  functions collapsing all four keys to one slot = 0.
- CHAINING'S EXACT CENSUS (n = 6 keys, m = 4 slots, ALL 4^6 = 4096 uniform
  assignments enumerated): E[unsuccessful probes] = 1 + n/m = 2.5 exactly;
  E[max chain length] = 2.818359375; E[successful probes per key] =
  1 + (n-1)/(2m) = 1.625 exactly.
- BALLS-AND-BINS EXACT: n = m = 6, all 6^6 = 46,656 assignments:
  E[max load] = 2.408179012. The asymptotic frame: E[max load] =
  Theta(lg n / lg lg n); at n = 1000 that frame reads lg 1000 / lg lg 1000 =
  9.965784/3.321928 -> 3.004472 (about 3), while the comparison floor
  lg(1001) = 9.967226 (about 10) — the census: ~3 vs ~10, the randomized
  advantage priced honestly as EXPECTATION not guarantee.
- The birthday tie-in: 23 keys against 365 slots: expected colliding pairs =
  23*22/(2*365) = 0.693151 (about 50.3% chance of at least one pair —
  quote the EXPECTED-PAIRS number only, 0.693151, since the probability
  1 - 365!/(342! * 365^23) = 0.507297 is NOT in the engine; the expected
  pairs ARE).
- THE HONEST MODEL CENSUS: hashing's O(1) is EXPECTED under the
  randomization; the comparison floor ceil lg(n+1) = 10 at n = 1000 is
  GUARANTEED. The price: a hash family and a worst-case input that defeats
  ONE fixed function (the adversarial-register warning; universal hashing is
  the randomized cure — a random a,b from the family defeats ANY fixed
  register with expected <= 1 collision pair per pair of keys).

## Figure plan (BODY, 6 builders + 2 SOLUTION SVGs; functions alg54XxxSvg)
1. `alg54AddressSpectrumSvg` — the addressing spectrum: direct addressing
   (the whole key space, m = huge), comparison search (the decision tree,
   lg(n+1) floor), hashing (the computed address, expected O(1+alpha)) —
   three lanes with their cost tags.
2. `alg54DivisionFailureSvg` — the progression register's two tables side by
   side: m = 8 (all seven keys raining into slot 7, drawn as stacked chips)
   vs m = 7 (seven slots, one key each). Label the primes law.
3. `alg54MultiplicativeSvg` — the multiplicative table on the same register
   (slots [2,2,1,1,0,0,7], pairs marked) + the A-constant note.
4. `alg54UniversalFamilySvg` — the universal family census: the 272 functions
   distributed by collision-pair count (0 pairs: 112 functions; 1 pair: the
   bulk; 2+: the tail) as a histogram; the expected-pairs line at 0.705882
   with the C(4,2)/m = 1 bound marked.
5. `alg54ChainingCensusSvg` — the exact chaining census at n=6, m=4: the
   three engine numbers as tagged chips (2.5 unsuccessful, 1.625 successful,
   2.818 max chain) over a small chain diagram (six keys in four chains,
   a representative configuration, NOT the average).
6. `alg54MaxLoadChartSvg` — the balls-and-bins census: E[max load] exact at
   n=m=6 (2.408) + the asymptotic frame curve lg n/lg lg n sampled at
   n = 1000 (3.004), 10^6 (lg 10^6 / lg lg 10^6 = 19.931568/4.321928 =
   4.610671), 10^9 (29.897353/4.896... lg 10^9 = 29.897353, lg lg = lg 29.897353
   = 4.897558 -> 6.105410) vs the comparison floor at the same n
   (10, 20, 30) — two lines, the gap honest.
- SOLUTION SVGs: one for the division-exercise (a small table walk of
  k mod m), one for the universal-exercise (the h_{a,b} evaluation strip for
  one (a,b) pair on the four keys).
- HARD SVG LAW: raw '<' escaped as &lt; in SVG text; no '^' carets (Unicode
  superscripts only: 4^6 -> 4⁶, 10^6 -> 10⁶); DLD slate palette only
  (#1e293b #334155 #64748b #94a3b8 #e2e8f0 #ffffff + #2563eb #059669 #7c3aed
  #dc2626-as-failure); every figure role="img" + full-sentence aria-label;
  viewBox 860-1060 wide; number badges >= 10.5 units. LOG-SCALE bars must be
  checked against the viewBox (the RUN 72 overflow class) — prefer LINEAR
  axes with labeled ticks for the six-figure set.

## Block kinds (the library's Block union)
para (inline math $...$), heading, callout (tone 'key'|'warning'|'note'|
'honesty'), terms (hash function, load factor alpha, simple uniform hashing,
universal family, chaining, occupancy), equation (BARE latex, NO $ wrappers),
derivation (title, steps[]), example (title, steps[], answer), figure
(caption + svg), table (head, rows), list, formula (name, latex, note), quiz,
exercises.

## THE DERIVATION SPINE (derivation blocks)
1. E[unsuccessful probes] = 1 + alpha (one comparison per chain link + the
   null check), derived from the uniform assumption; the exact n=6 m=4
   verification 2.5.
2. E[successful probes] = 1 + (n-1)/(2m) — half the chain behind the key on
   average; exact 1.625 at n=6 m=4.
3. The universal property: E[collision pairs for fixed keys X] <= C(|X|,2)/m;
   verified at 12/17 = 0.705882 <= 1 on the 272-function census.
4. The occupancy frame: E[max load] = Theta(lg n / lg lg n); exact witness
   2.408179 at n=m=6.

## Census
- Exercises: 12 = 4 L1 (mod reads, slot reads) + 4 L2 (table walks, family
  evaluations, expectation computations) + 4 L3 (the universal-bound essay,
  the adversarial-register argument, the expected-vs-guaranteed census).
  Every solution 3-5 full-sentence steps; every number pinned.
- Quiz: 5 items, key **[1,3,4,2,0]** — correct answers at exactly these
  indices; re-walk each explain letter.
- Continuity: open on 5.1-5.3's comparison floor; close the chapter honestly:
  the four seats are the search machinery — the graph block (ch.6) rides
  these structures as scaffolding.

## Hard laws
- STUDY-NEVER-REPRODUCE absolute; our registers are our own.
- Staged writes: part-a, then b, then c.
- No $ wrappers in equation/formula latex. Raw '<' escaped in SVG text.
- Return the three file paths + one-line part summaries.
