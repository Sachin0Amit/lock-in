import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.3 — part B: the middle third  */
/*  (the walk ledger on the six-key register, the decision tree read,  */
/*  and the loop invariant with its three legs).                       */
/* ------------------------------------------------------------------ */

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The walk ledger: every hunt on the six-key register, priced look by look',
  },
  {
    kind: 'para',
    text: 'A class verdict is a ceiling, not a census — it says no hunt exceeds three looks, not what each hunt pays. The census comes from walking the method on the actual register, one look at a time, and the walks repay the attention because they are where the method\'s *character* lives. The engine below runs the loop exactly as the pseudocode will: the live range $[\\text{lo}, \\text{hi}]$ starts at $[0, 5]$, each look reads the middle $\\text{mid} = \\lfloor (\\text{lo} + \\text{hi})/2 \\rfloor$, compares, and discards the half that cannot hold the key. Five hunts cover the register\'s whole character: three full-ceiling hits, one lucky two-look hit, and one failed hunt that pays the ceiling anyway.',
  },
  {
    kind: 'table',
    caption: 'The five-hunt census on [12, 28, 33, 47, 55, 91] — the engine\'s own walks. Every hunt begins at index 2 (33), the register\'s middle; hunting 91, 28 and 47 pays the full three-look ceiling, hunting 12 lands in two, and the absent key 50 pays three before the range empties.',
    head: ['hunt', 'the engine\'s walk (index, value)', 'looks', 'the story'],
    rows: [
      ['91', '(2, 33) → (4, 55) → (5, 91)', '3', 'always rightward — the ceiling, paid to reach the last key'],
      ['28', '(2, 33) → (0, 12) → (1, 28)', '3', 'left, then right — the ceiling, paid to sit between two probes'],
      ['47', '(2, 33) → (4, 55) → (3, 47)', '3', 'right, then left — the ceiling, paid from the other side'],
      ['12', '(2, 33) → (0, 12)', '2', 'left, immediate hit — one lucky look under the ceiling'],
      ['50 (absent)', '(2, 33) → (4, 55) → (3, 47)', '3', 'right, left, squeezed out — failure pays the ceiling too'],
    ],
  },
  {
    kind: 'para',
    text: 'Three facts in the ledger deserve to be read slowly. First, **the shared first look**: every walk on this register — all five — begins by probing index 2, the value 33, because $\\lfloor (0+5)/2 \\rfloor = 2$ and the middle of a six-key register is its third key. The first probe is not a guess; it is the register\'s center of comparison, and every outcome the register can produce branches from it. Second, **the ceiling is ordinary**: four of the five hunts pay it, and the one that does not (hunting 12) got lucky — the key sat exactly where the second probe landed. Luck lowers the bill below the ceiling; nothing raises it above. Third, **failure is not cheaper than success**: hunting the absent 50 walks (2, 33) → (4, 55) → (3, 47) — the same three looks as hunting 47 — and then finds the range squeezed empty ($\\text{lo} = 4 > \\text{hi} = 3$). The method cannot know the key is absent until it has cornered the range to a single cell and looked there; absence is discovered at full price.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Read the census against the ceiling',
    steps: [
      'Take the ceiling formula: $\\lfloor \\lg 6 \\rfloor + 1 = 2 + 1 = 3$ — no hunt on six keys can be forced past three looks.',
      'Now, the census column: hunting 91, 28 and 47 each pay exactly 3 — the ceiling is not a bound they approach, it is a bill they pay.',
      'So, hunting 12 pays 2 — one under the ceiling, the only lucky hit in the census; the register has no two-look hunt on its right side because 33\'s branch always needs a third look to separate 55 from 91.',
      'Check the failed hunt: the absent 50 also pays 3 — and its walk is *identical* to hunt-47\'s until the last comparison, where 47 hits and 50 squeezes the range empty.',
      'Hence the honest reading: on six keys the method prices 2 or 3 looks and nothing else — the ceiling $\\lfloor \\lg n \\rfloor + 1$ is exact for the worst case, and the census shows the worst case is most of the cases.',
    ],
    answer: 'Five hunts: three at the 3-look ceiling, one lucky 2, one failed 3 — the ceiling exact, the worst case ordinary.',
  },
  {
    kind: 'para',
    text: 'The census table prices the walks in numbers; the ladder below shows them in space, because the walk\'s shape is easier to trust when you can see the range die. Hunting 47 walks the register three times — and each row of the ladder is the loop\'s state between looks: the live cells bright, the dead cells faded, the probe cell white with the blue ring of the mid write. Read it once slowly and the invariant\'s three legs are all on the page at once: row one is initialization (the full range), each discard is maintenance (sortedness emptying the half), row three is termination (a one-cell range, the key found or the hunt one look from proven absence).',
  },
  {
    kind: 'figure',
    caption: 'The live-range ladder hunting 47: look 1 probes index 2 (33) — 33 < 47, the left half dies; look 2 probes index 4 (55) — 55 > 47, the right half dies; look 3 probes index 3 and finds 47. The live range halves 6 → 3 → 1, one look per halving, the ceiling ⌊lg 6⌋ + 1 = 3 kept exactly.',
    svg: alg33LiveRangeSvg(),
  },
  {
    kind: 'para',
    text: 'Two readings of the ladder are worth carrying into any exam trace you write by hand. First, **the faded cells stay dead forever**: once the left half dies on look 1, no later look ever re-enters it — the discard is permanent, which is precisely what the invariant\'s maintenance leg certifies (the key, if present, was never there). A trace that re-widens the range is a trace with a bug, and the ladder\'s monotone narrowing is the picture of the honest run. Second, **the mid cell is spent**: index 2 is probed on look 1 and never again — the ±1 writes cut mid out of both survivors, which is what makes the range strictly smaller and the loop terminable. Count the bright cells per row: six, three, one — the halving census riding the register, one look per halving, and the third look lands on a one-cell range where the method either hits or certifies absence. That is the whole method: three rows, three looks, nothing wasted.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where examinations land on this table',
    text: 'The GATE and UGC NET repeats are direct: given a sorted register and a key, trace the probes — the answer is always the mid sequence $\\lfloor (\\text{lo}+\\text{hi})/2 \\rfloor$, and the classic slip is rounding the middle *up* (the $\\lceil \\, \\rceil$ convention probes a different tree and a different count on some registers; state your convention). The second repeat is the ceiling arithmetic: $\\lfloor \\lg n \\rfloor + 1$ at $n = 15$, $16$, $17$ prices $4$, $5$, $5$ — the ceiling moves *when n crosses a power of two*, not smoothly between them, and examiners park keys on both sides of that cliff.',
  },
  {
    kind: 'heading',
    text: 'The invariant: what makes the discard lawful',
  },
  {
    kind: 'para',
    text: 'The walks are the method\'s behavior; the invariant is its *proof of honesty*. One sentence carries it: **if the key is in the register at all, it lies in the live range $[\\text{lo}, \\text{hi}]$.** Everything else — the halving, the discard, the termination — is bookkeeping done in the shadow of that sentence. The sentence is a loop invariant, and chapter 1\'s correctness reasoning already taught the three legs every invariant must stand on. Here they are, named for this loop.',
  },
  {
    kind: 'derivation',
    title: 'The three legs of the live-range invariant',
    statement:
      'Claim: at the top of every loop iteration, if the hunted key $k$ is present in the register, then $\\text{reg}[\\text{lo}] \\le k \\le \\text{reg}[\\text{hi}]$ — the live range holds the key. The loop terminates with either $\\text{reg}[\\text{mid}] = k$ (found) or an empty range (proven absent).',
    steps: [
      {
        label: 'Initialization holds',
        formula: '\\text{lo} = 0, \\; \\text{hi} = n - 1 \\; \\Rightarrow \\; [\\text{lo}, \\text{hi}] = [0, n-1] = \\text{the whole register}',
        explanation:
          'The full range trivially holds the key if the key is present — there is nowhere else for it to be. The invariant starts true before any look, which is what initialization demands.',
      },
      {
        label: 'Maintenance preserves it',
        formula: '\\text{reg[mid]} < k \\; \\Rightarrow \\; k \\in [\\text{mid}+1, \\text{hi}]; \\quad \\text{reg[mid]} > k \\; \\Rightarrow \\; k \\in [\\text{lo}, \\text{mid}-1]',
        explanation:
          'This is where sorting pays its rent. If the middle value is below the key, every element LEFT of mid is below it too — the register is sorted, so indices below mid cannot hold k, and discarding them discards nothing that could have held the key. The discard is lawful *only because* the register is sorted; on the unsorted witness register of chapter 1 the same discard would be a gamble, which is why that chapter hunted linearly. Set lo = mid + 1 (or hi = mid − 1) and the invariant stands again on the smaller range.',
      },
      {
        label: 'Termination lands the claim',
        formula: '\\text{hi} - \\text{lo} \\text{ halves each look} \\; \\Rightarrow \\; \\text{the range empties in } \\lfloor \\lg n \\rfloor + 1 \\text{ looks at most}',
        explanation:
          'Each look halves the range (a range of m cells becomes ⌊m/2⌋ cells — mid is cut out along with the dead half), and a halving range reaches zero in ⌊lg n⌋ + 1 steps — the halving census again. Termination therefore arrives with reg[mid] = k (found, at some look) or lo > hi (the range is empty; by the invariant, no position could have held the key — absence is PROVEN, not guessed).',
      },
    ],
    result:
      'The invariant makes binary search\'s speed lawful: each look discards half the register *because sorting guarantees the discarded half is empty of the key*. Without sortedness the discard is a coin flip; with it, the method is a proof machine that eliminates half the search space per comparison and certifies absence at the ceiling price.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The off-by-one cliff the invariant polices',
    text: 'The discard writes are where binary search implementations die: write $\\text{lo} = \\text{mid}$ instead of $\\text{mid} + 1$ and a two-cell range $[\\text{lo}, \\text{lo}+1]$ whose middle IS lo discards nothing — the loop spins forever, the invariant preserved but progress lost. The mid+1 / mid−1 writes are what make the range STRICTLY smaller (mid itself is excluded from both survivors), and the empty-range test lo > hi is what lets the loop certify absence. The walk ledger\'s failed hunt shows the writes at work: after (3, 47) with 47 < 50, the write lo = mid + 1 = 4 empties the range against hi = 3, and the loop exits — one step past the last real cell, exactly where an off-by-one bug would walk off the register.',
  },
]
