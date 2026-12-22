import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.3 'Linear-Time Sorting:       */
/*  Counting, Radix, Bucket' — part A: the part-A SVG builder (DLD     */
/*  slate palette, ABSOLUTE COORDINATES) + the first third of the      */
/*  lesson blocks (the model shift named, the counting-sort walk on    */
/*  the witness, the 13-touch census, stability defined, the terms).   */
/* ------------------------------------------------------------------ */

/* Body figure — the counting register: the input row, the count row,
   the prefix row, the placement row, and the 13-touch census box. */
function alg43CountingRegisterSvg(): string {
  const input = [4, 1, 3, 4, 2, 1, 0, 4]
  const counts = [1, 2, 1, 1, 3]
  const prefix = [1, 3, 4, 5, 8]
  const result = [0, 1, 1, 2, 3, 4, 4, 4]
  let art = ''
  // the input register — 8 cells
  for (let i = 0; i < 8; i++) {
    const x = 300 + i * 64
    art += `<rect x="${x}" y="52" width="56" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="${x + 28}" y="69" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${input[i]}</text>`
    art += `<text x="${x + 28}" y="85" text-anchor="middle" font-size="10.5" fill="#64748b">[${i}]</text>`
  }
  art += `<text x="24" y="66" font-size="12" font-weight="700" fill="#334155">the input register</text>`
  art += `<text x="24" y="84" font-size="10.5" fill="#64748b">one scan, 8 keys</text>`
  // the count row — 5 cells
  for (let v = 0; v < 5; v++) {
    const x = 396 + v * 64
    art += `<rect x="${x}" y="130" width="56" height="40" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>`
    art += `<text x="${x + 28}" y="147" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">${counts[v]}</text>`
    art += `<text x="${x + 28}" y="163" text-anchor="middle" font-size="10.5" fill="#64748b">v = ${v}</text>`
  }
  art += `<text x="24" y="144" font-size="12" font-weight="700" fill="#334155">the count row</text>`
  art += `<text x="24" y="162" font-size="10.5" fill="#64748b">8 bumps on 5 cells</text>`
  // the prefix row — 5 cells
  for (let v = 0; v < 5; v++) {
    const x = 396 + v * 64
    art += `<rect x="${x}" y="210" width="56" height="40" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>`
    art += `<text x="${x + 28}" y="227" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">${prefix[v]}</text>`
    art += `<text x="${x + 28}" y="243" text-anchor="middle" font-size="10.5" fill="#64748b">keys ≤ ${v}</text>`
  }
  art += `<text x="24" y="224" font-size="12" font-weight="700" fill="#334155">the prefix row</text>`
  art += `<text x="24" y="242" font-size="10.5" fill="#64748b">C[v] = keys ≤ v</text>`
  // the result row — 8 cells
  for (let i = 0; i < 8; i++) {
    const x = 300 + i * 64
    art += `<rect x="${x}" y="290" width="56" height="40" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.4"/>`
    art += `<text x="${x + 28}" y="307" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">${result[i]}</text>`
    art += `<text x="${x + 28}" y="323" text-anchor="middle" font-size="10.5" fill="#64748b">out[${i}]</text>`
  }
  art += `<text x="24" y="304" font-size="12" font-weight="700" fill="#334155">the result row</text>`
  art += `<text x="24" y="322" font-size="10.5" fill="#64748b">8 writes, right-to-left</text>`
  // the three flow arrows with their phase labels
  const arrow = (y1: number, y2: number, label: string, color: string): string => {
    let a = `<line x1="552" y1="${y1}" x2="552" y2="${y2 - 7}" stroke="${color}" stroke-width="1.6"/>`
    a += `<path d="M ${552 - 5} ${y2 - 12} L 552 ${y2} L ${552 + 5} ${y2 - 12} Z" fill="${color}"/>`
    a += `<text x="566" y="${(y1 + y2) / 2 + 4}" font-size="11.5" fill="#334155">${label}</text>`
    return a
  }
  art += arrow(98, 126, 'scan — one bump per key (8 bumps land on 5 cells)', '#2563eb')
  art += arrow(178, 206, 'sweep — running sums turn counts into slot bounds', '#059669')
  art += arrow(258, 286, 'place — decrement C[v], write the key (right-to-left)', '#7c3aed')
  // the census box
  art += `<rect x="300" y="352" width="704" height="64" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>`
  art += `<text x="320" y="378" font-size="12.5" font-weight="700" fill="#1e293b">THE CENSUS — 5 prefix cells + 8 placement writes = 13 cell touches on the 8-key / 5-cell register</text>`
  art += `<text x="320" y="400" font-size="11.5" fill="#64748b">grouped as n + (k + 1) = 8 + 5 — the Θ(n + k) reading: linear in the keys plus the value range</text>`
  art += `<circle cx="946" cy="384" r="23" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
  art += `<text x="946" y="390" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">13</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 440" role="img" aria-label="The counting register on the witness 4, 1, 3, 4, 2, 1, 0, 4 with k = 4. The input row of 8 keys scans once into the count row of 5 cells holding 1, 2, 1, 1, 3; the prefix sweep turns the counts into slot bounds 1, 3, 4, 5, 8; the placement walk writes right-to-left into the result row 0, 1, 1, 2, 3, 4, 4, 4. The census box prices the register work: 5 prefix cells plus 8 placement writes equals 13 cell touches, grouped as n plus k plus 1 equals 8 plus 5, the Theta of n plus k reading." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE COUNTING REGISTER — [4, 1, 3, 4, 2, 1, 0, 4] with k = 4 — read, not compared</text>
  ${art}
</svg>`
}

export const blocks43a: Block[] = [
  {
    kind: 'heading',
    text: 'The escape named: the bound binds a model, not the world',
  },
  {
    kind: 'para',
    text: 'Chapter 4 began with a wall. Seat 4.1 built the decision tree of comparison sorting — every method that sorts by asking "is $a$ less than $b$?" grows a tree with $n!$ leaves, one per input order, and the tree\'s height is $\\lg(n!)$: the bound that forces roughly $n \\lg n$ comparisons on every comparison-based sort. Seat 4.2 then priced the two champions against that wall — mergesort\'s exact $n \\lg n - n + 1$ comparisons, quicksort\'s expected $2(n+1)H_n - 4n$ — and both bills sit honestly a constant factor above the bound. The wall is real. But notice what the wall is made of: every method priced so far sorts by COMPARING — two keys in, one ordering out, nothing else ever learned. The bound of seat 4.1 binds that model, and the model is narrower than the world.',
  },
  {
    kind: 'para',
    text: 'This seat names the escape. A key is not only an orderable thing; it is often an ADDRESSABLE thing — a value small enough to index an array cell, a digit string short enough to read column by column, a point in a range fine enough to drop into a bucket. The three families of this seat sort by reading the key\'s structure directly instead of comparing keys against each other, and each pays a different price for the privilege: counting sort pays a count row of $k + 1$ cells when the values live in $0..k$; radix sort pays $d$ passes, one per digit; bucket sort pays an assumption about how the keys spread. The bound of seat 4.1 does not vanish — it simply stops applying, because a method that reads digits never builds a comparison tree. That is the model shift, and it is the spine of everything this seat walks.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The model shift, stated once',
    text: 'The decision-tree bound $\\lg(n!)$ binds the COMPARISON model: methods whose every decision is an ordering question between two keys. Linear-time sorting escapes by leaving the model — the key\'s value or digits are read directly and used as addresses. The escape is never free: counting pays the value range $k$, radix pays the digit count $d$ times a counting pass, bucket pays the uniformity assumption. Each family buys its linearity honestly, and each fails when its price explodes — the seat prices all three.',
  },
  {
    kind: 'heading',
    text: 'Counting sort: the register that reads values instead of comparing keys',
  },
  {
    kind: 'para',
    text: 'Counting sort is the shift in its purest form. The witness register is $[4, 1, 3, 4, 2, 1, 0, 4]$ — eight keys, and every value lives in $0..4$, so $k = 4$. The method never compares two keys. It reads a key\'s value and uses the value itself as an index: key 4 means cell 4. That is direct address — the value IS the address — and it turns sorting into bookkeeping. Three phases do the work: a count pass bumps one cell per key, a prefix pass turns counts into slot bounds, and a placement walk writes each key into the slot its value earned. The result comes out $[0, 1, 1, 2, 3, 4, 4, 4]$ — sorted, with zero comparisons spent.',
  },
  {
    kind: 'algorithm',
    title: 'Counting sort on the witness — the three phases',
    lines: [
      { code: 'C[0..k] ← 0', note: 'the count row: k + 1 = 5 cells, all zero' },
      { code: 'for each key x in the input: C[x] ← C[x] + 1', note: 'the count pass — 8 bumps, no comparisons' },
      { code: 'for v ← 1 to k: C[v] ← C[v] + C[v − 1]', note: 'the prefix pass — C[v] becomes the count of keys ≤ v' },
      { code: 'for each key x, reading the input right-to-left:', note: 'the placement walk — the direction carries stability' },
      { code: '  C[x] ← C[x] − 1;  out[C[x]] ← x', note: 'decrement, then write x into the slot it earned' },
    ],
    note: 'The walk touches n keys on the way in, k + 1 cells on the sweep, and writes n keys on the way out — the census prices it at 13 cell touches on this register, the Θ(n + k) class in general.',
  },
  {
    kind: 'para',
    text: 'The count pass is one scan. Reading the witness left to right — 4, 1, 3, 4, 2, 1, 0, 4 — each key lands a bump on its own cell: $C[4]$ takes three bumps, $C[1]$ two, and $C[0]$, $C[2]$, $C[3]$ one each. After the scan the count row reads $1, 2, 1, 1, 3$ — and notice what it already knows: the register contains one 0, two 1s, one 2, one 3, three 4s. Eight bumps on five cells, and the multiset of the whole register is captured with no comparisons at all. A comparison sort would have to spend mergesort\'s seventeen comparisons — its exact bill at eight keys, seat 4.2\'s census — to learn what five bump counters now hold outright.',
  },
  {
    kind: 'table',
    caption: 'The counting census on the witness — the count row, the prefix row, and the slot ranges they certify. After the sweep, the prefix $C[v]$ counts keys $\\le v$, so value $v$ owns the slot range $C[v-1] .. C[v] - 1$, and the placement walk fills each range right-to-left.',
    head: ['value v', 'the count', 'the prefix C[v]', 'the slot range', 'the placement'],
    rows: [
      ['0', '1', '1', '0 .. 0', 'out[0] ← 0'],
      ['1', '2', '3', '1 .. 2', 'out[1] ← 1, out[2] ← 1'],
      ['2', '1', '4', '3 .. 3', 'out[3] ← 2'],
      ['3', '1', '5', '4 .. 4', 'out[4] ← 3'],
      ['4', '3', '8', '5 .. 7', 'out[5] ← 4, out[6] ← 4, out[7] ← 4'],
    ],
  },
  {
    kind: 'para',
    text: 'The prefix pass sweeps the five cells once, left to right, replacing each count with the running total: $1, 3, 4, 5, 8$. The meaning changes under the reader\'s feet — after the sweep, $C[v]$ no longer asks "how many keys equal $v$?" but answers "how many keys are $\\le v$?", and that answer is exactly a slot bound. Value 4 owns slots 5 through 7 (eight keys in all, three of them 4s, so the top three cells of the result row); value 1 owns slots 1 and 2; value 0 owns slot 0 alone. Five cells swept once — the $(k+1)$ term of the census — and the entire output layout is decided.',
  },
  {
    kind: 'para',
    text: 'The placement walk now writes the result. It reads the input right-to-left — the direction matters, and the stability section below says why — decrementing the key\'s prefix cell and writing the key into the slot the cell names. The first 4 the walk meets (the input\'s last key) takes $C[4] = 8$, decremented to 7, and lands in out[7]; the 0 takes slot 0; the first 1 takes slot 2 and the second takes slot 1; the remaining 4s fill slots 6 and 5. When the walk ends, the result row reads $[0, 1, 1, 2, 3, 4, 4, 4]$ — the pinned result, every key in the slot its value earned, eight writes on the row.',
  },
  {
    kind: 'figure',
    caption: 'The counting register on [4, 1, 3, 4, 2, 1, 0, 4]: the input row scans once into the count row (1, 2, 1, 1, 3), the prefix sweep turns the counts into slot bounds (1, 3, 4, 5, 8), and the placement walk writes right-to-left into the result row [0, 1, 1, 2, 3, 4, 4, 4]. The census box prices the register work: 5 prefix cells + 8 placement writes = 13 cell touches, the Θ(n + k) reading.',
    svg: alg43CountingRegisterSvg(),
  },
  {
    kind: 'para',
    text: 'Now price the register. The census counts what the method touches on its own cells: the $n = 8$ keys — each charged once across its bump-and-write round trip — plus the $(k + 1) = 5$ prefix cells the sweep pays: $n + (k+1) = 8 + 5 = 13$ cell touches on the 8-key/5-cell register. Read the grouping either way — $(k+1)$ prefix cells + $n$ writes, or $n$ touches + $(k+1)$ cells — the census lands on 13, and a stricter ledger that charges every read and every write separately prices the all-in bill at 21 without leaving the linear class. The general reading stands beside the census: $\\Theta(n + k)$ — linear in the keys plus the value range, no $\\lg$ anywhere, provided the range stays comparable to $n$.',
  },
  {
    kind: 'equation',
    latex: 'n + (k+1) \\;=\\; 8 + 5 \\;=\\; 13 \\quad \\text{cell touches}, \\qquad \\text{the class: } \\Theta(n + k)',
    note: 'The witness census beside its general reading: 13 touches on the 8-key/5-cell register; in general n keys plus k + 1 prefix cells — linear in n + k, and linear all-in (21) even when reads and writes are charged separately.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The full counting walk on the witness, each of the 13 touches counted',
    steps: [
      'Take the register: $[4, 1, 3, 4, 2, 1, 0, 4]$ with $k = 4$ — every value lives in $0..4$, so the count row holds $k + 1 = 5$ cells, $C[0]$ through $C[4]$.',
      'The count pass, touches 1–8, one bump per key: touch 1 — key 4 bumps $C[4]$ to 1; touch 2 — key 1 bumps $C[1]$ to 1; touch 3 — key 3 bumps $C[3]$ to 1; touch 4 — key 4 bumps $C[4]$ to 2; touch 5 — key 2 bumps $C[2]$ to 1; touch 6 — key 1 bumps $C[1]$ to 2; touch 7 — key 0 bumps $C[0]$ to 1; touch 8 — key 4 bumps $C[4]$ to 3.',
      'So, the count row reads $1, 2, 1, 1, 3$ — eight bumps absorbed by five cells, the register\'s whole multiset captured without one comparison.',
      'Now, the prefix pass, touches 9–13, the sweep: touch 9 — $C[0]$ stays 1; touch 10 — $C[1] = 1 + 2 = 3$; touch 11 — $C[2] = 3 + 1 = 4$; touch 12 — $C[3] = 4 + 1 = 5$; touch 13 — $C[4] = 5 + 3 = 8$. The row reads $1, 3, 4, 5, 8$ — slot bounds now, not counts.',
      'The placement walk lands the writes (each key\'s round trip, charged inside touches 1–8), reading the input right-to-left: key 4 takes out[7] as $C[4]$ falls 8 → 7; key 0 takes out[0]; key 1 takes out[2]; key 2 takes out[3]; key 4 takes out[6]; key 3 takes out[4]; key 1 takes out[1]; key 4 takes out[5].',
      'Check the result row: $[0, 1, 1, 2, 3, 4, 4, 4]$ — the pinned register, sorted; and check the census: 8 bumps + 5 prefix cells = 13 cell touches, with the 8 writes the round trips\' second half — all-in 21, the same linear class.',
      'Hence the reading: no comparison anywhere in the walk — the keys were read as values, addressed as indices, and sorted inside a bill that never leaves $\\Theta(n + k)$.',
    ],
    answer: 'Touches 1–8 bump the count row to 1, 2, 1, 1, 3; touches 9–13 sweep it to 1, 3, 4, 5, 8; the placement writes land [0, 1, 1, 2, 3, 4, 4, 4] — 13 cell touches, Θ(n + k).',
  },
  {
    kind: 'heading',
    text: 'Stability: the property the next walk stands on',
  },
  {
    kind: 'para',
    text: 'One property of the walk deserves a name before the seat widens the trick, because the next section stands on it. The placement walk ran right-to-left, and that direction is not cosmetic: among the three 4s, the input\'s LAST 4 was placed first, into out[7], and the input\'s FIRST 4 was placed last, into out[5]. Equal keys therefore leave the register in the same order they entered it — first in, first out — and a sort that preserves the input order of equal keys is called stable. Counting sort is stable by construction, and the construction is one line: walk the input backwards. Reverse the walk and equal keys come out reversed; the sort still sorts, but the hinge it hands to radix sort snaps.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Stability, defined — the hinge radix swings on',
    text: 'A sort is **stable** when keys that compare equal keep their input order in the output. Counting sort earns stability from the right-to-left placement: a later equal key is written at a later slot, because the prefix cell was decremented for earlier equals first. Stability sounds like a nicety — until the keys carry payloads. Sort students by score, stable, and equal scores keep their alphabetical order; sort the register by score after having sorted it by name, and the whole thing emerges ordered by name within score. That second fact is the hinge: a stable minor-key sort composes with an earlier major-key sort, and radix sort is nothing but that composition iterated $d$ times — one stable pass per digit, low digits first, each pass preserving the previous pass\'s work.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the escape costs: k is the fine print',
    text: 'The model shift bought linearity; the count row is what it charges. The census reads $n + (k + 1)$ — superb when the value range $k$ is comparable to $n$ (scores in $0..100$, bytes in $0..255$, ages in $0..120$), ruinous when the range dwarfs the register: sorting eight keys whose values spread over $0..10^9$ would need a billion count cells to save a handful of comparisons. Direct address is a trade — memory for comparisons — and the honest statement of the whole seat is exactly that trade priced three ways. Radix sort is the fix for wide ranges: it never allocates the full range, only $0..9$ per digit pass. Bucket sort is the fix for continuous keys: it replaces the count row with n buckets and an assumption. Both walks follow in this seat.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'the comparison model', def: 'The seat 4.1 world: a sort may learn about its keys only by asking ordering questions between two keys at a time. Every such method grows a decision tree with n! leaves and pays at least lg(n!) comparisons — the wall the linear families walk around, not through.' },
      { term: 'direct address', def: 'Reading a key\'s VALUE as an index instead of comparing: value v means count cell C[v]. Counting sort\'s entire trick — the key is the address, so no two keys ever need to meet.' },
      { term: 'stability', def: 'Equal keys keep their input order in the output. Counting sort is stable by the right-to-left placement walk; stability is the property that lets one pass\'s work survive into the next pass — the hinge radix sort swings on.' },
      { term: 'the prefix census', def: 'The counting census on the witness: n keys, each charged once across its bump-and-write round trip, plus the k + 1 prefix cells — 8 + 5 = 13 cell touches on the 8-key/5-cell register, the Θ(n + k) class.' },
      { term: 'the digit pass', def: 'One stable counting sort over a single digit position — the unit radix sort executes. Radix sort is d digit passes back to back, low digit first, each pass a 0..9 counting sort.' },
    ],
  },
  {
    kind: 'para',
    text: 'The seat now has its spine and its first walk. The spine: a bound that binds a model, and three families that leave the model and pay real prices for it. The walk: counting sort, census 13, stable by construction. What counting cannot do is survive a wide value range — its count row IS the range. The next section widens the trick: keep the stable counting pass, but run it on one digit at a time, low digits first, and let stability carry each pass\'s order into the next. That is radix sort — the same register walked three times over, and the 457-before-657 argument that makes it work.',
  },
]
