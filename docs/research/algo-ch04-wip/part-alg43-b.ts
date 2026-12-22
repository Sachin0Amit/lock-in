import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.3 — part B: the part-B SVG    */
/*  builder (DLD slate palette, ABSOLUTE COORDINATES) + the middle     */
/*  third of the lesson blocks (the radix walk: three stable passes    */
/*  on our digit family, the stability argument from the register,     */
/*  the d-pass theorem by induction, the bill priced).                 */
/* ------------------------------------------------------------------ */

/* Body figure — the three radix passes: three lanes of the same 7
   keys re-ordering, the active digit column highlighted per pass,
   the stability hand-offs noted between lanes. */
function alg43RadixPassesSvg(): string {
  const lanes = [
    { y: 70, vals: [329, 457, 657, 839, 436, 720, 355], pos: 0, name: 'pass 1 — the ones digit', sub: 'ones: 9, 7, 7, 9, 6, 0, 5', stroke: '#334155' },
    { y: 200, vals: [720, 355, 436, 457, 657, 329, 839], pos: 1, name: 'pass 2 — the tens digit', sub: 'tens: 2, 5, 3, 5, 5, 2, 3', stroke: '#334155' },
    { y: 330, vals: [720, 329, 436, 839, 355, 457, 657], pos: 2, name: 'pass 3 — the hundreds digit', sub: 'hundreds: 7, 3, 4, 8, 3, 4, 6', stroke: '#059669' },
  ]
  const digitNames = ['ones', 'tens', 'hundreds']
  // highlight the digit the pass reads: pos 0 = ones, 1 = tens, 2 = hundreds
  const hi = (val: number, pos: number): string => {
    const s = String(val)
    const idx = 2 - pos
    return s.slice(0, idx) + '<tspan fill="#2563eb">' + s[idx] + '</tspan>' + s.slice(idx + 1)
  }
  let art = ''
  for (const lane of lanes) {
    for (let i = 0; i < 7; i++) {
      const x = 300 + i * 96
      art += `<rect x="${x}" y="${lane.y}" width="84" height="48" rx="6" fill="#e2e8f0" stroke="${lane.stroke}" stroke-width="1.4"/>`
      art += `<text x="${x + 42}" y="${lane.y + 22}" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${hi(lane.vals[i], lane.pos)}</text>`
      art += `<text x="${x + 42}" y="${lane.y + 40}" text-anchor="middle" font-size="10.5" fill="#64748b">${digitNames[lane.pos]} ${String(lane.vals[i])[2 - lane.pos]}</text>`
    }
    art += `<text x="24" y="${lane.y + 20}" font-size="12" font-weight="700" fill="#334155">${lane.name}</text>`
    art += `<text x="24" y="${lane.y + 38}" font-size="10.5" fill="#64748b">${lane.sub}</text>`
  }
  const handoff = (y1: number, y2: number, main: string, sub: string): string => {
    let a = `<line x1="552" y1="${y1}" x2="552" y2="${y2 - 7}" stroke="#94a3b8" stroke-width="1.6"/>`
    a += `<path d="M 547 ${y2 - 12} L 552 ${y2} L 557 ${y2 - 12} Z" fill="#94a3b8"/>`
    a += `<text x="566" y="${(y1 + y2) / 2 - 4}" font-size="11.5" font-weight="700" fill="#334155">${main}</text>`
    a += `<text x="566" y="${(y1 + y2) / 2 + 14}" font-size="10.5" fill="#64748b">${sub}</text>`
    return a
  }
  art += handoff(126, 196, 'stable hand-off — 457 stays ahead of 657', 'equal digit keys keep their arrival order')
  art += handoff(256, 326, 'stable hand-off — the last-two-digits order rides forward', 'pass 3 consumes it: hundreds 4 before 6')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 460" role="img" aria-label="The three radix passes on the witness 329, 457, 657, 839, 436, 720, 355. Lane one, the ones digit: the register re-orders to 720, 355, 436, 457, 657, 329, 839 — sorted by ones only. Lane two, the tens digit: 720, 329, 436, 839, 355, 457, 657 — sorted by the last two digits. Lane three, the hundreds digit: 329, 355, 436, 457, 657, 720, 839 — sorted. The active digit column is highlighted in each lane, and stability arrows between lanes note that 457 stays ahead of 657 because equal digit keys keep their arrival order." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE PASSES — [329, 457, 657, 839, 436, 720, 355] through LSD radix, base 10</text>
  <text x="520" y="46" text-anchor="middle" font-size="11.5" fill="#64748b">the blue digit is the column the pass reads — every pass a stable counting sort, low digit first</text>
  ${art}
  <text x="520" y="424" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">three stable counting sorts, one digit each — the register re-orders, never re-compares</text>
  <text x="520" y="442" text-anchor="middle" font-size="11" fill="#64748b">the class bill d·(n + k): linear in the keys, the digit range, and the digit count</text>
</svg>`
}

export const blocks43b: Block[] = [
  {
    kind: 'heading',
    text: 'Radix sort: d stable passes, the low digit first',
  },
  {
    kind: 'para',
    text: 'Counting sort\'s census hides a hostage: the count row IS the value range. Sort the eight-key witness and five cells suffice; sort a million keys spread over a billion values and the count row alone costs a billion cells — the escape\'s bill would dwarf the comparison floor it dodged. Radix sort refuses to pay for the whole range at once. It reads the key column by column — digit by digit, the low digit first — and runs one small stable counting sort per column. Each pass\'s range is the digit\'s range: ten values, ten cells, no matter how large the keys are. A three-digit key costs three passes, a nine-digit key costs nine, and the count row never grows with the magnitude of the keys, only with their length.',
  },
  {
    kind: 'para',
    text: 'The witness is $[329, 457, 657, 839, 436, 720, 355]$ — seven three-digit keys, the digit family this seat walks. Every key carries $d = 3$ digits, so the method promises three passes: pass 1 a stable counting sort on the ones digit, pass 2 on the tens, pass 3 on the hundreds. The promise looks backwards to first-time eyes — sorting by the LEAST significant digit first reads like sorting by noise — and the three registers the passes produce are pinned here so the strangeness can be watched dissolving: pass 1 ends at $[720, 355, 436, 457, 657, 329, 839]$, pass 2 at $[720, 329, 436, 839, 355, 457, 657]$, pass 3 at $[329, 355, 436, 457, 657, 720, 839]$ — sorted.',
  },
  {
    kind: 'algorithm',
    title: 'RADIX-SORT — the LSD loop over the digit family',
    lines: [
      { code: 'for p ← 1 to d:', note: 'p names the digit: 1 = ones, 2 = tens, 3 = hundreds — low digit first' },
      { code: '  digit(x) ← the p-th digit of x', note: 'a value in 0..9 — the pass\'s entire range' },
      { code: '  stable counting sort of the register on digit(x)', note: 'part A\'s machine on one column: bumps, sweep, right-to-left walk' },
      { code: 'return the register', note: 'sorted after d passes — the derivation below proves why' },
    ],
    note: 'Each pass pays n key touches plus the digit\'s ten cells; d passes give the class bill d·(n + k). The stability of every pass is load-bearing — one unstable pass corrupts the method.',
  },
  {
    kind: 'table',
    caption: 'The three-pass register on the witness [329, 457, 657, 839, 436, 720, 355]: each pass a stable counting sort on one digit, low digits first. The middle column shows the digit each pass reads, in the arrival order of the register it inherits.',
    head: ['pass', 'the digit read (arrival order)', 'the register after the pass', 'what the pass certifies'],
    rows: [
      ['1 (ones)', '9, 7, 7, 9, 6, 0, 5', '[720, 355, 436, 457, 657, 329, 839]', 'sorted by the ones digit alone'],
      ['2 (tens)', '2, 5, 3, 5, 5, 2, 3', '[720, 329, 436, 839, 355, 457, 657]', 'sorted by the last two digits'],
      ['3 (hundreds)', '7, 3, 4, 8, 3, 4, 6', '[329, 355, 436, 457, 657, 720, 839]', 'sorted by all three digits — sorted'],
    ],
  },
  {
    kind: 'para',
    text: 'Pass 1 reads the ones digit and runs the whole counting machine of the seat\'s first walk on it: ten digit cells, seven bumps, one prefix sweep, one placement walk right-to-left. The ones digits of the witness — 9, 7, 7, 9, 6, 0, 5 — sort into the groups 0 (720), 5 (355), 6 (436), 7 (457 then 657), 9 (329 then 839), and the register comes out $[720, 355, 436, 457, 657, 329, 839]$. Notice what this register is NOT: sorted. It is sorted by ones ONLY — 839 sits at the far right on the strength of its 9, and 720 leads on the strength of its 0. One digit of order has been earned; two remain.',
  },
  {
    kind: 'para',
    text: 'Pass 2 reads the tens digit of the NEW register — 2, 5, 3, 5, 5, 2, 3 — and stable-sorts on it. The tens-2 cell receives 720 then 329 (arrival order), the tens-3 cell receives 436 then 839, the tens-5 cell receives 355, 457, 657, and the register comes out $[720, 329, 436, 839, 355, 457, 657]$ — which looks WORSE than sorted, the largest-looking key now leading. But the pass certifies something subtler: the register is sorted by the last two digits. 720 leads because its last two digits, 20, precede every other pair in the register — 29, 36, 39, 55, 57, 57. The eye wants value order; the register holds suffix order. One pass remains, and it reads the only column the eye was watching.',
  },
  {
    kind: 'para',
    text: 'Pass 3 reads the hundreds digit of the pass-2 register — 7, 3, 4, 8, 3, 4, 6 — and stable-sorts on it. The hundreds-3 cell releases 329 then 355 (their last-two-digits order, carried through untouched), the hundreds-4 cell releases 436 then 457, and 657, 720, 839 follow from the cells at 6, 7, 8. The register comes out $[329, 355, 436, 457, 657, 720, 839]$ — sorted, full stop. Three passes, each a small stable counting sort on a ten-value column, and the comparison floor never engaged: no key was ever held up against another.',
  },
  {
    kind: 'figure',
    caption: 'The three radix passes as three lanes of the same register re-ordering: pass 1 (ones) ends at [720, 355, 436, 457, 657, 329, 839], pass 2 (tens) at [720, 329, 436, 839, 355, 457, 657], pass 3 (hundreds) at [329, 355, 436, 457, 657, 720, 839] — sorted. The active digit column is highlighted per pass, and the stability arrows between lanes carry the 457-before-657 note.',
    svg: alg43RadixPassesSvg(),
  },
  {
    kind: 'para',
    text: 'The panel is worth a slow read as one register, not three. The same seven keys ride down the page, re-ordering themselves lane by lane; nothing is ever removed or re-keyed. The blue digit in each lane is the column that pass reads — the only thing the pass sees — and the hand-off arrows between lanes are where the method\'s whole correctness lives: whatever order a lane inherits, a stable pass preserves among keys it cannot distinguish. Read the two 57s down the page — 457 ahead of 657 in every lane — and the next paragraph\'s argument is already visible.',
  },
  {
    kind: 'para',
    text: 'The proof that the passes compose lives in one pair. Watch 457 and 657 across the walk. Pass 1 reads ones: both read 7, so both land in the ones-7 cell, and stability releases them in arrival order — 457 first, exactly the input\'s order. Pass 2 reads tens: both read 5, so both land in the tens-5 cell, and stability releases them in arrival order again — 457 first, the ones-order surviving untouched. Pass 3 reads hundreds: 457 reads 4, 657 reads 6, and the pass separates them — 457 into the hundreds-4 cell, 657 into the hundreds-6 cell — in precisely the order stability had guarded. Nothing ever compared 457 against 657; their order was carried from pass to pass by the stable hand-off and consumed by the one pass that could tell them apart.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Stability is the hinge — and this witness flatters it',
    text: 'An honesty note the walk itself teaches. On THIS witness no two keys share their top two digits — 329 and 355 split on tens, 436 and 457 split on tens — so even a corrupted order would have been repaired by a later pass. The witness self-heals, which is why it teaches gently. The theorem does not rely on luck. Give radix the twin keys 453 and 457 — equal hundreds, equal tens, differing ones — and pass 1 banks the ones-order, 453 first; an UNSTABLE pass 2 could emit 457 before 453, and pass 3, whose hundreds both read 4, would freeze the corruption forever. One unstable pass among d is enough to ruin the method, which is why the derivation below promotes stability to a lemma — and why the seat\'s counting sort pays for stability up front, in its right-to-left walk.',
  },
  {
    kind: 'derivation',
    title: 'The d-pass theorem: why low-digits-first sorts',
    statement: 'Claim: after pass j of LSD radix sort, the register is sorted by the low j digits — keys that agree in those digits keep their input order. After pass d, "sorted by the low d digits" is "sorted" without remainder.',
    steps: [
      {
        label: 'Base: pass 1',
        formula: 'j = 1: \\text{the register is sorted by the ones digit}',
        explanation:
          'One stable counting sort on the ones digit delivers exactly that: every key with a smaller ones digit precedes every key with a larger one, and equal keys keep their arrival order. The claim is one digit deep, and one pass buys it.',
      },
      {
        label: 'The stability lemma',
        formula: 'd_{j+1}(x) = d_{j+1}(y) \\; \\Rightarrow \\; \\text{arrival order preserved}',
        explanation:
          'The lemma that does the work: a stable counting sort on digit j + 1 re-orders only keys whose (j + 1)-th digit differs. Keys sharing that digit pass through in arrival order — the previous pass\'s ordering survives untouched. Stability is not decoration; it is the only mechanism by which earlier work survives a later pass.',
      },
      {
        label: 'Inductive step: pass j + 1',
        formula: 'd_{j+1}(x) < d_{j+1}(y) \\Rightarrow x \\text{ first}; \\quad d_{j+1}(x) = d_{j+1}(y) \\Rightarrow \\text{low-} j \\text{ order first}',
        explanation:
          'After pass j + 1, take any pair x, y. If their digit j + 1 differs, the pass placed them in digit order — correct at the top of the low j + 1 digits. If it agrees, stability hands them through in arrival order, and the inductive hypothesis certifies that arrival order is sorted by the low j digits. Either way the pair sits correctly by the low j + 1 digits.',
      },
      {
        label: 'Terminate at j = d',
        formula: '\\text{sorted by digits } 1..d \\; \\Rightarrow \\; \\text{sorted}',
        explanation:
          'Two d-digit keys are equal exactly when all d digits agree, so sorting by the low d digits leaves no pair unordered. The witness shows the induction landing: pass 3\'s register [329, 355, 436, 457, 657, 720, 839] is the sorted order, and the lemma is why three passes were enough.',
      },
    ],
    result:
      'LSD radix sort sorts d-digit keys in exactly d stable counting passes — the stability lemma carries each pass\'s order past the next, and d·(n + k) cell touches buy a fully sorted register with no comparison anywhere.',
  },
  {
    kind: 'equation',
    latex: 'T(n, k, d) \\;=\\; d \\cdot (n + k) \\;=\\; \\Theta\\bigl(d\\,(n + k)\\bigr)',
    note: 'The radix bill: d stable passes, each a counting sort on one digit. At the witness: 7 keys + 10 digit cells = 17 touches per pass, 3 × 17 = 51 census touches — the class d·(n + k) with k the digit range, linear in all three of n, k, d.',
  },
  {
    kind: 'para',
    text: 'Price the family honestly. Each pass is a full counting sort on a ten-value digit: seven bumps, ten digit cells, seven placement writes — $n + k = 17$ touches per pass at this register, and $d = 3$ passes give $d \\cdot (n + k) = 3 \\times 17 = 51$ census touches, the class $\\Theta(d(n+k))$. Beside it stands the comparison world at seven keys: mergesort\'s exact bill is 14 comparisons and the decision-tree floor is $\\lg(7!) \\approx 12.3$ — at THIS register the radix census loses, and the seat says so. The families cross as registers grow: hold the keys at d digits and the radix bill scales linearly in $n$, while the comparison floor climbs as $n \\lg n$. And a third family pays neither $k$ nor $d \\cdot (n+k)$ — it pays an assumption. Bucket sort walks next.',
  },
]
