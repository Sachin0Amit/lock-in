
// ---------------------------------------------------------------------------
// seat 43 part part-alg43-a.ts
// ---------------------------------------------------------------------------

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
  art += `<text x="320" y="378" font-size="12.5" font-weight="700" fill="#1e293b">THE CENSUS — 5 prefix cells + 8 placement writes = 13 cell touches</text>`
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

// ---------------------------------------------------------------------------
// seat 43 part part-alg43-b.ts
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// seat 43 part part-alg43-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.3 — part C: the four part-C   */
/*  SVG builders (DLD slate palette, ABSOLUTE COORDINATES) + the last  */
/*  third of the lesson blocks (bucket sort, the honesty census, the   */
/*  model-shift panel, the pinned quiz, and the twelve exercises with  */
/*  their two solution figures).                                       */
/* ------------------------------------------------------------------ */

/* Body figure — the bucket panel: 8 keys under uniformity (spread)
   beside the degenerate lane (all one bucket), censuses beside each. */
function alg43BucketUniformitySvg(): string {
  const leftLoads = [1, 1, 2, 1, 0, 1, 2, 0]
  const rightLoads = [0, 0, 8, 0, 0, 0, 0, 0]
  const disc = (cx: number, cy: number, color: string): string =>
    `<circle cx="${cx}" cy="${cy}" r="8" fill="${color}" opacity="0.85"/>`
  let art = ''
  // left panel — the spread
  for (let b = 0; b < 8; b++) {
    const x = 70 + b * 50
    art += `<rect x="${x}" y="80" width="44" height="170" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    for (let j = 0; j < leftLoads[b]; j++) art += disc(x + 22, 236 - j * 19, '#2563eb')
    art += `<text x="${x + 22}" y="268" text-anchor="middle" font-size="10.5" fill="#64748b">b${b}</text>`
  }
  art += `<text x="267" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">UNDER UNIFORMITY — the spread</text>`
  art += `<rect x="70" y="290" width="394" height="52" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.4"/>`
  art += `<text x="86" y="312" font-size="12" font-weight="700" fill="#1e293b">expected extra insertion work: 7/8 = 0.875</text>`
  art += `<text x="86" y="332" font-size="11.5" fill="#64748b">expected collisions (n − 1)/2 = 3.5 — the census stays Θ(n)</text>`
  // right panel — the degenerate lane
  for (let b = 0; b < 8; b++) {
    const x = 590 + b * 50
    const stroke = b === 2 ? '#dc2626' : '#334155'
    art += `<rect x="${x}" y="80" width="44" height="170" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.3"/>`
    for (let j = 0; j < rightLoads[b]; j++) art += disc(x + 22, 236 - j * 19, '#dc2626')
    art += `<text x="${x + 22}" y="268" text-anchor="middle" font-size="10.5" fill="#64748b">b${b}</text>`
  }
  art += `<text x="787" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">THE DEGENERATE LANE — all one bucket</text>`
  art += `<rect x="590" y="290" width="394" height="52" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>`
  art += `<text x="606" y="312" font-size="12" font-weight="700" fill="#1e293b">all eight in bucket b2: n(n − 1)/2 = 28 comparisons</text>`
  art += `<text x="606" y="332" font-size="11.5" fill="#64748b">insertion sort's quadratic — the assumption's failure priced</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 400" role="img" aria-label="The bucket panel: eight uniform keys scattered into eight buckets on the left, loads 1, 1, 2, 1, 0, 1, 2, 0, with expected extra insertion work 7/8 equals 0.875 and expected collisions 3.5 — the census stays linear. On the right, the degenerate lane: all eight keys in bucket b2, and insertion sort pays its quadratic n times n minus 1 over 2 equals 28 comparisons. Same code, same n — the difference between 0.875 and 28 is where the keys fell." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BUCKET PANEL — 8 keys into 8 buckets: the spread and the degenerate lane</text>
  ${art}
  <text x="520" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Θ(n) expected against Θ(n²) worst — the assumption named is the price tag</text>
</svg>`
}

/* Body figure — the model-shift panel: the decision tree world vs the
   direct-address row, the honesty census as the bottom band. */
function alg43ModelShiftSvg(): string {
  const node = (cx: number, y: number, w: number, h: number, label: string, stroke: string, fill: string, ink: string, fs: number): string =>
    `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>` +
    `<text x="${cx}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${ink}">${label}</text>`
  let art = ''
  // left panel — the comparison world
  art += `<text x="270" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">THE COMPARISON WORLD</text>`
  art += `<text x="270" y="74" text-anchor="middle" font-size="10.5" fill="#64748b">every verdict a comparison — the tree of n! leaves</text>`
  art += `<line x1="270" y1="124" x2="170" y2="160" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="270" y1="124" x2="370" y2="160" stroke="#94a3b8" stroke-width="1.2"/>`
  art += node(270, 90, 140, 34, 'compare a, b', '#2563eb', '#ffffff', '#1e293b', 12)
  art += node(170, 160, 120, 32, 'left half', '#334155', '#e2e8f0', '#1e293b', 11)
  art += node(370, 160, 120, 32, 'right half', '#334155', '#e2e8f0', '#1e293b', 11)
  art += `<line x1="170" y1="192" x2="120" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="170" y1="192" x2="220" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="370" y1="192" x2="320" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += `<line x1="370" y1="192" x2="420" y2="220" stroke="#94a3b8" stroke-width="1.2"/>`
  art += node(120, 220, 80, 30, 'perm 1', '#334155', '#e2e8f0', '#334155', 10.5)
  art += node(220, 220, 80, 30, 'perm 2', '#334155', '#e2e8f0', '#334155', 10.5)
  art += node(320, 220, 80, 30, 'perm 3', '#334155', '#e2e8f0', '#334155', 10.5)
  art += node(420, 220, 80, 30, 'perm 4', '#334155', '#e2e8f0', '#334155', 10.5)
  art += `<text x="270" y="276" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the floor: lg(n!) ≈ n lg n − n lg e comparisons</text>`
  // right panel — the direct-address row
  art += `<text x="787" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">THE DIRECT-ADDRESS ROW</text>`
  art += `<text x="787" y="74" text-anchor="middle" font-size="10.5" fill="#64748b">the value is the address — no question asked</text>`
  for (let v = 0; v < 5; v++) {
    const x = 612 + v * 72
    art += `<rect x="${x}" y="170" width="64" height="44" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.3"/>`
    art += `<text x="${x + 32}" y="190" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${v}</text>`
    art += `<text x="${x + 32}" y="206" text-anchor="middle" font-size="10.5" fill="#64748b">cell ${v}</text>`
  }
  art += `<circle cx="860" cy="124" r="16" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>`
  art += `<text x="860" y="129" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">3</text>`
  art += `<line x1="860" y1="142" x2="860" y2="164" stroke="#2563eb" stroke-width="1.5"/>`
  art += `<path d="M 855 160 L 860 170 L 865 160 Z" fill="#2563eb"/>`
  art += `<text x="787" y="240" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the bill: n keys + the value range — Θ(n + k)</text>`
  art += `<text x="787" y="258" text-anchor="middle" font-size="10.5" fill="#64748b">counting, radix, bucket — three pricings of this row</text>`
  // the honesty census band
  art += `<rect x="40" y="300" width="960" height="88" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`
  art += `<text x="520" y="326" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE HONESTY CENSUS — the model shift priced at scale</text>`
  art += `<text x="520" y="350" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">lg(10⁶!) ≈ 18,488,885 comparisons in the tree vs 1,000,000 cell touches in the row</text>`
  art += `<text x="520" y="372" text-anchor="middle" font-size="11" fill="#64748b">at n = 10⁴ the same gap: lg(10⁴!) = 118,458 comparisons vs 10,000 touches — the bound binds the left world only</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 430" role="img" aria-label="The model-shift panel. Left, the comparison world: a decision tree of compare nodes and permutation leaves, floored at lg of n factorial, about n lg n minus n lg e comparisons. Right, the direct-address row: the key 3 drops straight into cell 3, the value is the address, the bill n keys plus the value range. The bottom band is the honesty census: lg of 10 to the sixth factorial is about 18,488,885 comparisons in the tree versus 1,000,000 cell touches in the row, and at 10 to the fourth the same gap reads 118,458 comparisons versus 10,000 touches — the bound binds the left world only." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MODEL SHIFT — the decision tree vs the direct-address row</text>
  ${art}
</svg>`
}

/* Solution figure — the placement walk strip: the witness read
   right-to-left, each key's arrow landing on its earned slot. */
function alg43PlacementStripSvg(): string {
  const input = [4, 1, 3, 4, 2, 1, 0, 4]
  const dest = [5, 1, 4, 6, 3, 2, 0, 7]
  const colors: Record<number, string> = { 0: '#059669', 1: '#7c3aed', 2: '#d97706', 3: '#dc2626', 4: '#2563eb' }
  let art = ''
  for (let i = 0; i < 8; i++) {
    const x = 220 + i * 80
    art += `<rect x="${x}" y="58" width="68" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="${x + 34}" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${input[i]}</text>`
    art += `<text x="${x + 34}" y="92" text-anchor="middle" font-size="10.5" fill="#64748b">in[${i}]</text>`
    const dx = 220 + dest[i] * 80 + 34
    art += `<line x1="${x + 34}" y1="98" x2="${dx}" y2="186" stroke="${colors[input[i]]}" stroke-width="1.5" opacity="0.8"/>`
    art += `<circle cx="${dx}" cy="189" r="3.5" fill="${colors[input[i]]}"/>`
    art += `<rect x="${220 + dest[i] * 80}" y="190" width="68" height="40" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.3"/>`
    art += `<text x="${dx}" y="208" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">${input[i]}</text>`
    art += `<text x="${dx}" y="224" text-anchor="middle" font-size="10.5" fill="#64748b">out[${dest[i]}]</text>`
  }
  art += `<line x1="848" y1="44" x2="236" y2="44" stroke="#94a3b8" stroke-width="1.4"/>`
  art += `<path d="M 242 39 L 230 44 L 242 49 Z" fill="#94a3b8"/>`
  art += `<text x="520" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the walk reads the witness backwards</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 300" role="img" aria-label="The placement walk strip on the witness 4, 1, 3, 4, 2, 1, 0, 4. The walk reads the input right-to-left; each key's arrow lands on the slot its decremented prefix cell names: the last 4 takes out 7, the 0 takes out 0, the first 1 takes out 2, the 2 takes out 3, the middle 4 takes out 6, the 3 takes out 4, the second 1 takes out 1, and the first 4 takes out 5. The three 4s land at slots 5, 6, 7 in input order — that is stability." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE PLACEMENT WALK — right-to-left, slot by slot</text>
  ${art}
  <text x="520" y="262" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the three 4s land at slots 5, 6, 7 in input order — that is stability, and it is why radix leans on this sort</text>
  <text x="520" y="280" text-anchor="middle" font-size="10.5" fill="#64748b">8 writes, one per key — each the second half of a round trip the census charged once</text>
</svg>`
}

/* Solution figure — the digit table: the 7 keys × 3 digit columns with
   the three pass registers as lanes beneath. */
function alg43DigitTableSvg(): string {
  const rows = [
    [329, 9, 2, 3], [457, 7, 5, 4], [657, 7, 5, 6], [839, 9, 3, 8],
    [436, 6, 3, 4], [720, 0, 2, 7], [355, 5, 5, 3],
  ]
  const lanes = [
    { y: 296, vals: [720, 355, 436, 457, 657, 329, 839], name: 'pass 1 (ones)', stroke: '#334155', ink: '#2563eb' },
    { y: 336, vals: [720, 329, 436, 839, 355, 457, 657], name: 'pass 2 (tens)', stroke: '#334155', ink: '#7c3aed' },
    { y: 376, vals: [329, 355, 436, 457, 657, 720, 839], name: 'pass 3 (hundreds)', stroke: '#059669', ink: '#059669' },
  ]
  let art = ''
  // the digit grid
  const head = [['the key', 105, '#334155'], ['ones', 245, '#2563eb'], ['tens', 345, '#7c3aed'], ['hundreds', 445, '#059669']]
  for (const [label, cx, color] of head) {
    art += `<text x="${cx}" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="${color}">${label}</text>`
  }
  for (let i = 0; i < 7; i++) {
    const y = 56 + i * 30
    art += `<rect x="60" y="${y}" width="90" height="26" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>`
    art += `<text x="105" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${rows[i][0]}</text>`
    for (let c = 1; c <= 3; c++) {
      const x = 100 + c * 100
      art += `<rect x="${x}" y="${y}" width="90" height="26" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>`
      art += `<text x="${x + 45}" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="${head[c][2]}">${rows[i][c]}</text>`
    }
  }
  // the pass lanes
  for (const lane of lanes) {
    art += `<text x="24" y="${lane.y + 21}" font-size="11.5" font-weight="700" fill="${lane.ink}">${lane.name}</text>`
    for (let i = 0; i < 7; i++) {
      const x = 340 + i * 62
      art += `<rect x="${x}" y="${lane.y}" width="56" height="32" rx="5" fill="#e2e8f0" stroke="${lane.stroke}" stroke-width="1.3"/>`
      art += `<text x="${x + 28}" y="${lane.y + 21}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${lane.vals[i]}</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 440" role="img" aria-label="The digit table for the radix exercise: the seven keys 329, 457, 657, 839, 436, 720, 355 against their ones, tens and hundreds columns, with the three pass registers below — pass 1 gives 720, 355, 436, 457, 657, 329, 839; pass 2 gives 720, 329, 436, 839, 355, 457, 657; pass 3 gives 329, 355, 436, 457, 657, 720, 839, the sorted register. Each lane is a stable counting sort on one digit column." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="22" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE DIGIT TABLE — seven keys, three digit columns, three pass registers</text>
  ${art}
  <text x="520" y="428" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">each lane a stable counting sort on one digit column — the last lane is the sorted register</text>
</svg>`
}

export const blocks43c: Block[] = [
  {
    kind: 'heading',
    text: 'Bucket sort: the linear bill that rides an assumption',
  },
  {
    kind: 'para',
    text: 'The third family sorts keys that are not addressable integers at all — measurements, fractions, anything spread over a known range. Bucket sort scatters $n$ keys into $n$ buckets by each key\'s position in the range, sorts the buckets individually with insertion sort, and concatenates. The scatter is direct address again — the key\'s value, rescaled, names a bucket — and the concatenation is one linear sweep. The only question the census must answer is how much sorting work happens INSIDE the buckets. Under uniformity, each bucket expects about one key and the answer is almost none; the whole family\'s honesty hinges on that "under uniformity", and the seat names it before it prices anything.',
  },
  {
    kind: 'para',
    text: 'Price the assumption\'s generosity first, at the collision census. Two uniform keys land in the same bucket with probability $1/n$, and there are $n(n-1)/2$ unordered pairs, so the expected collision count is $n(n-1)/(2n) = (n-1)/2$ — at $n = 8$: 3.5. Read it structurally: a uniform scatter of eight keys into eight buckets expects three-and-a-half colliding pairs in total, which means most buckets hold a single key and a couple hold two. The scatter is not a perfect deal. It is a good enough deal — and the next census prices exactly how good.',
  },
  {
    kind: 'equation',
    latex: 'E[\\text{collisions}] \\;=\\; \\binom{n}{2} \\cdot \\frac{1}{n} \\;=\\; \\frac{n(n-1)}{2n} \\;=\\; \\frac{n-1}{2}',
    note: 'At n = 8 the expectation is 3.5 colliding pairs across all buckets — the scatter\'s generosity, priced before any bucket is sorted.',
  },
  {
    kind: 'para',
    text: 'The insertion census prices the method itself. A bucket holding $n_i$ keys costs insertion sort at most $n_i(n_i-1)/2$ comparisons, and the expected square-sum does the accounting: per bucket, $E[n_i^2] = E[n_i] + E[n_i(n_i - 1)] = 1 + (n-1)/n$, so $E[\\Sigma n_i^2] = n + (n-1) = 2n - 1$, and the expected extra work beyond the linear scatter-and-collect is $E[\\Sigma n_i^2]/n - 1 = 1 - 1/n$ — at $n = 8$: $7/8 = 0.875$ comparisons-worth. That is the family\'s headline: expected constant extra work per key, the whole bill $\\Theta(n)$ expected. Uniformity, if it holds, nearly sorts the keys by itself, and insertion sort only mops up the 0.875.',
  },
  {
    kind: 'equation',
    latex: 'E\\left[\\textstyle\\sum n_i^2\\right]\\big/n \\;-\\; 1 \\;=\\; 1 - \\frac{1}{n}',
    note: 'The expected insertion census: at n = 8, $E[\\Sigma n_i^2] = 15$ and $15/8 - 1 = 7/8 = 0.875$ — expected constant extra work per key, the Θ(n) expected headline.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The assumption named, the worst case named',
    text: 'Uniformity is an ASSUMPTION, not a fact — the entire expected census leans on it. Name the failure: if all $n$ keys land in one bucket, insertion sort pays its full quadratic $n(n-1)/2$ — at $n = 8$: 28 comparisons against the 0.875 the expectation promised, a thirty-two-fold overshoot. Real data is rarely uniform: exam scores pile near the mean, file sizes grow heavy tails, zip codes cluster by region. The honest engineering statement: bucket sort is $\\Theta(n)$ expected ONLY under a distribution the input must actually satisfy, and the practitioner must either know that distribution, sample it into equal-frequency buckets, or keep a comparison sort as the fallback inside heavy buckets. The escape from comparisons keeps presenting its bill — now in assumptions instead of cells.',
  },
  {
    kind: 'figure',
    caption: 'The bucket panel: under uniformity, 8 keys spread across 8 buckets (loads 1, 1, 2, 1, 0, 1, 2, 0) and the expected extra insertion work is 7/8 = 0.875, with (n − 1)/2 = 3.5 expected collisions — the census stays Θ(n). In the degenerate lane, all eight keys land in bucket b2 and the bill is insertion\'s n(n − 1)/2 = 28 — the quadratic the assumption was supposed to keep at bay.',
    svg: alg43BucketUniformitySvg(),
  },
  {
    kind: 'para',
    text: 'The panel draws the deal and its breakdown side by side, same code and same $n$ on both sides. Under uniformity the eight keys spread — one here, two there, a couple of empties — and the expected extra insertion work is 0.875 comparisons-worth: the census is essentially the scatter itself, $\\Theta(n)$. In the degenerate lane all eight keys land in bucket b2 and the bill is insertion\'s 28 — the quadratic the assumption was supposed to keep at bay, arriving anyway. The difference between 0.875 and 28 is not in the code; it is entirely in where the keys fell. That is why the assumption is named rather than shrugged, and why the callout above keeps a fallback on retainer.',
  },
  {
    kind: 'heading',
    text: 'The honesty census: the model shift priced at scale',
  },
  {
    kind: 'para',
    text: 'The seat can now re-price its own thesis at the registers where it matters. At a million keys, a comparison sort cannot do better than $\\lg(10^6!) \\approx 18{,}488{,}885$ comparisons — the decision-tree floor of seat 4.1, evaluated honestly — while a counting sort over a compact range touches about $10^6$ keys plus the range\'s cells: roughly eighteen times fewer touches, banked by refusing to compare. At ten thousand keys the same gap reads $\\lg(10^4!) = 118{,}458$ against $10^4$ touches — a factor of about twelve. The gap widens as registers grow, because $\\lg(n!) \\approx n \\lg n - n \\lg e$ climbs superlinearly while the linear families do not. This is the honesty census: the bound binds the tree world only, and the price of leaving it — $k$ cells, $d$ passes, or uniformity — is real but flat.',
  },
  {
    kind: 'figure',
    caption: 'The model-shift panel: the decision-tree world (every verdict a comparison, floored at lg(n!) ≈ n lg n − n lg e) beside the direct-address row (the value is the address, billed at n keys + the range). The bottom band is the honesty census: lg(10⁶!) ≈ 18,488,885 comparisons against 1,000,000 cell touches, and lg(10⁴!) = 118,458 against 10,000 — the bound binds the left world only.',
    svg: alg43ModelShiftSvg(),
  },
  {
    kind: 'para',
    text: 'Take the seat\'s census home. The model shift: $\\lg(n!)$ binds comparisons, and direct address leaves the tree to pay $k$, then $d \\cdot (n+k)$, then uniformity. The walks: counting sort on $[4, 1, 3, 4, 2, 1, 0, 4]$ at 13 touches; radix\'s three stable passes ending at $[329, 355, 436, 457, 657, 720, 839]$; bucket\'s 0.875 expected against 28 degenerate. The hinge: stability, bought in the right-to-left walk, spent three times in radix and audited by the d-pass induction. The table below sets the three bills beside the floor they dodge — the one-page answer to "how does sorting beat $n \\lg n$?"',
  },
  {
    kind: 'table',
    caption: 'The seat\'s three bills beside the comparison floor they dodge: each family\'s census, what it pays with, and the fine print that keeps the escape honest.',
    head: ['family', 'the bill', 'pays with', 'the fine print'],
    rows: [
      ['comparison sorts (seats 4.1–4.2)', 'Θ(n lg n)', 'comparisons — lg(n!) is the floor', 'optimal in its model; the model is the cage'],
      ['counting sort', 'Θ(n + k)', 'direct address — k + 1 count cells', 'k must stay comparable to n'],
      ['radix sort', 'Θ(d(n + k))', 'd stable digit passes', 'one unstable pass corrupts it'],
      ['bucket sort', 'Θ(n) expected', 'the uniformity assumption', 'all in one bucket: Θ(n²) — 28 at n = 8'],
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Seat 4.1\'s decision-tree bound lg(n!) prices every comparison sort. What exactly does the bound bind — and why do the linear-time families not pay it?',
        options: [
          'It binds any sort that reads its input more than once; the linear families read each key once, so the bound never applies to them.',
          'It binds the comparison model — every tree node is an ordering question — so a method that never compares keys, reading values or digits directly, lives outside the tree and owes the bound nothing.',
          'It binds worst cases only, and counting, radix and bucket are average-case methods, so the bound is simply irrelevant to them.',
          'It binds in-place sorts; the linear families all use auxiliary arrays, and the bound\'s proof exempts methods with extra memory.',
          'It binds binary comparisons; the linear families still compare, just with ternary three-way comparisons that halve the tree\'s depth.',
        ],
        answer: 1,
        explain: 'The tree\'s nodes ARE the comparisons: separating n! possible orderings needs lg(n!) ≈ n lg n − n·lg e levels of ordering questions. Counting, radix and bucket never ask "is a before b?" — the key\'s value or a digit of it is read and used as an array address, so no node of any comparison tree is visited and the floor never engages. The escape is real but priced: k cells for counting, d·(n + k) for radix, uniformity for bucket. A is about scan counts, which the bound never mentions; C confuses worst and average cases; D invents a memory exemption the proof does not carry; E is false — the families do not compare at all.',
      },
      {
        q: 'The seat\'s counting census prices the register work on the witness [4, 1, 3, 4, 2, 1, 0, 4] with k = 4. The pinned figure is —',
        options: [
          '8 touches — one per key; the count row\'s cells ride free.',
          '5 touches — one per count cell; the keys ride free.',
          '21 touches — every read and every write charged separately, the all-in ledger.',
          '13 touches — the (k + 1) = 5 prefix cells + the n = 8 placement writes, grouped as n + (k + 1) = 8 + 5 either way.',
          '40 touches — n × (k + 1), every key checked against every cell.',
        ],
        answer: 3,
        explain: 'The census charges each key once across its bump-and-write round trip (8) and adds the prefix sweep\'s cells (5): 8 + 5 = 13 cell touches on the 8-key/5-cell register, the Θ(n + k) reading standing beside it. A and B each count one register only; C is the stricter all-in ledger — real, still linear, but not the pinned census; D invents a product the method never computes. The census\'s lesson is that linearity survives any reasonable accounting convention — even the strictest one stays linear here.',
      },
      {
        q: 'In the radix walk, 457 sits ahead of 657 in the pass-1 register and again in the pass-2 register. What guarantees the pair\'s order survives pass 1 → pass 2?',
        options: [
          'The hundreds digits — 4 < 6 — settle the pair at pass 2, the same pass that carries them forward.',
          'Stability: both keys read tens 5, so the tens-5 cell releases them in arrival order, carrying the pass-1 order forward untouched.',
          'Nothing needs to guarantee it — pass 2 re-sorts the register from scratch by full key value.',
          'An insertion sort inside each digit cell re-orders ties by full key value.',
          'Witness luck — with different keys the pair could flip at any pass, so nothing guarantees it.',
        ],
        answer: 1,
        explain: 'The pair shares its tens digit, so pass 2 cannot distinguish 457 from 657 — a stable counting sort hands equal-digit keys through in arrival order, and that arrival order is pass 1\'s ones-order (both read ones 7). The carried order is exactly what the d-pass induction consumes at pass 3, where hundreds 4 < 6 finally separates them. A names the wrong pass\'s digit; C denies the suffix order pass 2 certifies; D describes a machine this seat never built; E mistakes the guarantee for luck — the guarantee is the stability every pass is contractually required to have.',
      },
      {
        q: 'Bucket sort scatters n = 8 uniform keys into 8 buckets. What does the expected-census arithmetic price the EXTRA insertion work at, beyond the linear scatter-and-collect?',
        options: [
          '7/8 = 0.875 comparisons-worth — E[Σ n_i²]/n − 1 = 1 − 1/n.',
          '3.5 — the expected collision count is itself the extra work.',
          '28 — the quadratic is both the worst case and the expectation.',
          '0 — uniform keys never collide, so every bucket holds exactly one key.',
          '8 — one extra comparison per bucket, on average.',
        ],
        answer: 0,
        explain: 'The insertion census: E[Σ n_i²] = n + (n − 1) = 2n − 1 = 15 at n = 8, so the expected extra beyond the linear sweep is 15/8 − 1 = 7/8 = 0.875. The 3.5 is the collision census — (n − 1)/2 expected colliding pairs — a cousin of the bill, not the bill. The 28 is the worst case, all eight keys in one bucket: the assumption\'s failure, not its expectation. Uniform keys DO collide — 3.5 expected pairs — so C and D are both wrong, and E invents a per-bucket charge the arithmetic does not carry.',
      },
      {
        q: 'The honesty census re-prices the model shift at scale. Which line is the seat\'s honest bottom line at a million keys?',
        options: [
          'lg(10⁶!) ≈ 20 — the logarithm is tiny, so comparison sorting wins at scale.',
          'lg(10⁴!) = 118,458 at every register — comparison sorting is always cheaper, so the escape never pays.',
          '≈ 18,488,885 comparisons and ≈ 18,488,885 touches — the two models bill the same at a million keys.',
          '1,000,000 comparisons vs 1,000,000 touches — a tie, so choose between the models by implementation constants alone.',
          'lg(10⁶!) ≈ 18,488,885 comparisons in the tree against 10⁶ counting touches — a factor of about eighteen, banked by refusing to compare and paying k.',
        ],
        answer: 4,
        explain: 'The floor evaluated honestly: lg(n!) ≈ n lg n − n·lg e gives ≈ 18,488,885 comparisons at n = 10⁶, while a counting sort touches about 10⁶ keys plus the range\'s cells — roughly eighteen-fold fewer touches when the range is compact. A confuses the tree\'s depth ⌊lg 10⁶⌋ + 1 = 20 with the comparison count; B quotes the ten-thousand register\'s floor and denies the widening gap the arithmetic shows; C and D pretend the models bill the same, which the eighteen-fold gap refutes. The escape pays — in cells, passes, or assumptions — and at scale the payment is the bargain.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the model shift in two sentences: what does the decision-tree bound lg(n!) actually bind, and what do counting, radix and bucket each pay to escape it?',
            solution: [
              'Take the bound first: $\\lg(n!) \\approx n \\lg n - n \\lg e$ is the decision tree\'s floor — n! permutation verdicts separated by ordering questions — so it prices the comparison model and nothing else.',
              'So, the shift: the linear families never ask "is a before b?" — they read each key\'s value or digits and let array indexing decide, leaving the tree unbuilt and the floor unpaid.',
              'Now, the three price tags: counting pays the value range $k$ (its census $n + (k + 1)$), radix pays $d \\cdot (n + k)$ — d stable digit passes — and bucket pays the uniformity assumption that keeps every bucket light.',
              'Check the escape is not free: each family swaps comparisons for a resource the comparison world never spends — addressable values, digit columns, or a spread guarantee.',
              'Hence the seat\'s law: the bound binds a model, not the world; step outside and the floor no longer applies — but the new bill must be named, priced, and defended.',
            ],
            answer: 'lg(n!) binds comparison sorting; counting pays k, radix pays d·(n + k), bucket pays uniformity — direct address replaces comparison.',
          },
          {
            q: 'Compute the count row, the prefix row and the result for the witness [3, 1, 3, 0] with k = 3, walking the placement right-to-left.',
            solution: [
              'Take the scan: four bumps land as $C[0] = 1$, $C[1] = 1$, $C[2] = 0$, $C[3] = 2$ — the 2-cell stays empty, and emptiness is information the sweep must carry.',
              'So, the sweep: $C[0] = 1$, $C[1] = 2$, $C[2] = 2$, $C[3] = 4$ — each cell now counts keys $\\le v$, and $C[3] = 4 = n$ checks the total.',
              'Now, the placement walk right-to-left through [3, 0, 1, 3]: the 3 decrements $C[3]$ to 3 and writes out[3] ← 3; the 0 decrements $C[0]$ to 0 and writes out[0] ← 0.',
              'Check the last two: the 1 decrements $C[1]$ to 1 and writes out[1] ← 1; the final 3 decrements $C[3]$ to 2 and writes out[2] ← 3 — every slot filled exactly once.',
              'Hence the result [0, 1, 3, 3] — sorted — and the census $(k + 1)$ prefix cells + n writes = 4 + 4 = 8 cell touches keeps the $\\Theta(n + k)$ reading.',
            ],
            answer: 'counts 1, 1, 0, 2; prefix 1, 2, 2, 4; result [0, 1, 3, 3] — 8 cell touches, Θ(n + k).',
          },
          {
            q: 'Price one radix pass and the whole d-pass bill on the seat\'s seven-key witness [329, 457, 657, 839, 436, 720, 355]: n = 7, base-10 digits.',
            solution: [
              'Take one pass\'s census on the witness: $n = 7$ keys bumped and the digit\'s $k = 10$ cells swept — $n + k = 17$ touches per pass.',
              'So, $d = 3$ digits in the largest key 839: the census reads $3 \\times 17 = 51$ touch-worths, the class bill $d \\cdot (n + k)$ with $k$ the digit range.',
              'Now, the comparison side at the same register: mergesort\'s exact engine bill at $n = 7$ is 14 comparisons, and the decision-tree floor is $\\lg(7!) \\approx 12.3$ — at this register the radix census honestly loses.',
              'Check the scaling: hold d and k fixed and the radix bill grows linearly in $n$, while the comparison floor climbs as $n \\lg n$ — the crossover arrives as registers grow, which is where the family earns its name.',
              'Hence the pricing: 17 touches per pass, 51 for the witness, class $\\Theta(d(n + k))$ — linear, comparison-free, honest about its overhead at small n.',
            ],
            answer: 'per pass 7 + 10 = 17 touches; d·(n + k) = 3 × 17 = 51 for the witness — the Θ(d(n + k)) class.',
          },
          {
            q: 'Compute the bucket census at n = 8: the expected collision count, the expected extra insertion work, and the worst case beside them.',
            solution: [
              'Take the collision census: $\\binom{8}{2} = 28$ unordered pairs, each colliding with probability $1/8$, so $E[\\text{collisions}] = 28/8 = 3.5 = (n - 1)/2$.',
              'So, the insertion census: $E[\\Sigma n_i^2] = n + (n - 1) = 15$ at $n = 8$, and the expected extra beyond the linear scatter is $E[\\Sigma n_i^2]/n - 1 = 15/8 - 1 = 7/8 = 0.875$.',
              'Now, the worst case: all eight keys in one bucket, and insertion sort pays its quadratic $n(n - 1)/2 = 8 \\times 7/2 = 28$ comparisons — the assumption\'s failure priced.',
              'Check the spread: 0.875 expected against 28 worst-case — a thirty-two-fold overshoot, which is why the assumption must be named and defended, never shrugged.',
              'Hence the bucket bill at n = 8: 3.5 expected collisions, 7/8 = 0.875 expected extra comparisons-worth, 28 if uniformity breaks.',
            ],
            answer: 'E[collisions] = 3.5; expected extra = 7/8 = 0.875; worst case n(n − 1)/2 = 28.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the placement phase on the seat\'s witness [4, 1, 3, 4, 2, 1, 0, 4] right-to-left, giving every decrement of the prefix row and every write into the result row, and confirm the census.',
            solution: [
              'Take the prefix row as the walk finds it: $1, 3, 4, 5, 8$ for values 0 through 4 — $C[v]$ is the slot ceiling for value $v$.',
              'Now, right-to-left through [4, 0, 1, 2, 4, 3, 1, 4]: the 4 decrements $C[4]$ 8 → 7 and writes out[7] ← 4; the 0 decrements $C[0]$ 1 → 0 and writes out[0] ← 0.',
              'So, the next four: the 1 decrements $C[1]$ 3 → 2 and writes out[2] ← 1; the 2 decrements $C[2]$ 4 → 3 and writes out[3] ← 2; the 4 decrements $C[4]$ 7 → 6 and writes out[6] ← 4; the 3 decrements $C[3]$ 5 → 4 and writes out[4] ← 3.',
              'Check the final three: the 1 decrements $C[1]$ 2 → 1 and writes out[1] ← 1; the 4 decrements $C[4]$ 6 → 5 and writes out[5] ← 4 — every slot 0 through 7 filled exactly once.',
              'Hence the result $[0, 1, 1, 2, 3, 4, 4, 4]$ and the census $(k + 1)$ prefix cells + n writes = 5 + 8 = 13 cell touches — the strip below draws the eight arrows, key by key.',
            ],
            answer: 'out = [0, 1, 1, 2, 3, 4, 4, 4]; 5 prefix cells + 8 writes = 13 cell touches, walked right-to-left.',
            figures: [
              {
                caption: 'The placement walk strip: the witness read right-to-left, each key\'s arrow landing on the slot its decremented prefix cell names — the three 4s take slots 5, 6 and 7 in input order, which is the stability radix leans on.',
                svg: alg43PlacementStripSvg(),
              },
            ],
          },
          {
            q: 'Build the digit table for the radix witness [329, 457, 657, 839, 436, 720, 355] — ones, tens, hundreds for each key — and derive all three pass registers from it, confirming each against the seat\'s walk.',
            solution: [
              'Take the table first, reading each key\'s digits: 329 gives ones 9, tens 2, hundreds 3; 457 gives 7, 5, 4; 657 gives 7, 5, 6; 839 gives 9, 3, 8; 436 gives 6, 3, 4; 720 gives 0, 2, 7; 355 gives 5, 5, 3.',
              'So, pass 1 sorts by ones: the 0-cell releases 720, the 5-cell 355, the 6-cell 436, the 7-cell 457 then 657 (arrival order), the 9-cell 329 then 839 — the register $[720, 355, 436, 457, 657, 329, 839]$.',
              'Now, pass 2 sorts that register by tens: 2 → 720 then 329, 3 → 436 then 839, 5 → 355 then 457 then 657 — $[720, 329, 436, 839, 355, 457, 657]$, with 457 still ahead of 657 because no pass ever compared them.',
              'Check pass 3 by hundreds: 3 → 329 then 355, 4 → 436 then 457, then 657, 720, 839 — $[329, 355, 436, 457, 657, 720, 839]$, sorted, matching every register the seat walked.',
              'Hence the digit table is the whole method: three digit columns, three stable counting sorts, and the sorted register falls out of the columns alone.',
            ],
            answer: '[720, 355, 436, 457, 657, 329, 839] → [720, 329, 436, 839, 355, 457, 657] → [329, 355, 436, 457, 657, 720, 839].',
            figures: [
              {
                caption: 'The digit table: the seven keys against their three digit columns, with the pass registers as lanes below — each lane a stable counting sort on one column, the last lane the sorted register.',
                svg: alg43DigitTableSvg(),
              },
            ],
          },
          {
            q: 'Track the pair 436 and 839 through all three radix passes and name exactly which pass\'s stability guarantees their final order — then say what an unstable pass 2 would (and would not) break.',
            solution: [
              'Take the digits: 436 reads ones 6, tens 3, hundreds 4; 839 reads ones 9, tens 3, hundreds 8 — the pair shares its tens digit, so pass 2 cannot separate them.',
              'So, pass 1 decides their provisional order by ones: $6 < 9$ puts 436 ahead of 839, and the ones-cells release them in that relative position inside the pass-1 register.',
              'Now, pass 2: both land in the tens-3 cell, and stability releases them in arrival order — 436 ahead of 839, the pass-1 work carried through untouched.',
              'Check pass 3: hundreds $4 < 8$ separates them anyway, so on THIS pair the final order would survive an unstable pass 2 — which is exactly why the seat\'s guarantee is the stable hand-off itself and not witness luck.',
              'Hence the reading: stability carries lower-digit order forward; this witness happens to self-heal, and the L3 set builds the twin-key witness where no repair is possible.',
            ],
            answer: 'pass 1 orders them (ones 6 < 9); pass 2\'s stability carries the order through the shared tens-3 cell; pass 3\'s hundreds (4 < 8) agree.',
          },
          {
            q: 'Sort [2, 5, 2, 5, 2] by counting sort with k = 5 and count the register\'s cell touches under the seat\'s census convention.',
            solution: [
              'Take the scan: five bumps land as $C[2] = 3$ and $C[5] = 2$, every other cell empty — a sparse multiset whose empty cells still cost their touches.',
              'So, the sweep: $C[0] = 0$, $C[1] = 0$, $C[2] = 3$, $C[3] = 3$, $C[4] = 3$, $C[5] = 5$ — the zeros are real slot bounds; value 5 owns slots 3 and 4 alone.',
              'Now, the walk right-to-left through [2, 5, 2, 5, 2]: the 2 decrements $C[2]$ 3 → 2 and writes out[2] ← 2; the 5 decrements $C[5]$ 5 → 4 and writes out[4] ← 5; the 2 decrements $C[2]$ to 1 and writes out[1] ← 2.',
              'Check the last two: the 5 decrements $C[5]$ to 3 and writes out[3] ← 5; the 2 decrements $C[2]$ to 0 and writes out[0] ← 2 — the result $[2, 2, 2, 5, 5]$.',
              'Hence the census: $(k + 1)$ prefix cells + n writes = 6 + 5 = 11 cell touches on the 5-key/6-cell register — $\\Theta(n + k)$ with the empty cells priced honestly.',
            ],
            answer: 'result [2, 2, 2, 5, 5]; census 6 + 5 = 11 cell touches — empties are touches too.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design the model-shift argument for a specific key family: a million exam scores, each an integer in 0..100. Argue why lg(n!) does not bind, what the counting bill is, and what property of the keys direct address spends.',
            solution: [
              'Split the design into its three moves — escape, bill, and the spent property — each argued, not asserted.',
              'Take the escape: the scores are integers in $0..100$, so $k = 100$ and a method can read score $s$ and address cell $C[s]$ directly — no ordering question is ever asked, so at $n = 10^6$ the decision tree and its $\\lg(10^6!) \\approx 18{,}488{,}885$ floor never get built.',
              'So, the bill: $n + (k + 1) \\approx 1{,}000{,}101$ touches against roughly eighteen million comparisons-worth of floor — a factor of about eighteen banked by refusing to compare.',
              'Now, the spent property: the keys must be discrete and enumerable — a value that names an array index. Continuous keys (reals between 0 and 1) have no cell to address; bucket sort\'s uniformity assumption is the patch for exactly that gap.',
              'Check the honesty: the escape is priced, not free — $k = 100$ is trivial here, but a family with $k$ in the billions would pay more in cells than the floor would in comparisons.',
              'Hence the design: direct address is lawful exactly when the values form a small enumerable set, and the argument must name $k$, name the bill, and name the assumption it does not need.',
            ],
            answer: 'lg(10⁶!) ≈ 18,488,885 never binds (no comparisons are made); the bill is n + (k + 1) ≈ 1,000,101 touches; the spent property is addressability — bounded, discrete values.',
          },
          {
            q: 'Construct the smallest witness on which one unstable counting pass ruins LSD radix sort, and prove the corruption cannot be repaired.',
            solution: [
              'Split the search: corruption needs two keys whose low digit differs (so an early pass orders them) and whose remaining digits agree (so no later pass can repair) — the minimal case is two 2-digit keys with equal tens.',
              'So, take the witness [51, 52]: pass 1 reads ones, $1 < 2$, and a stable counting sort releases [51, 52] — the correct order banked after one pass.',
              'Now, pass 2 reads tens: both keys read 5, so the tens-cell holds both, and an unstable sort may release 52 before 51 — the ones-order silently destroyed by the very pass that could not tell the keys apart.',
              'Check the repair: there is no pass 3, and every digit the keys have left is the shared 5 — no future reading distinguishes 51 from 52, so the corruption is final and the output [52, 51] is wrong.',
              'Hence the design law: radix\'s correctness is exactly as strong as its weakest pass\'s stability — one unstable pass among d suffices to break it, and two keys with $d = 2$ are the cleanest witness of the break.',
            ],
            answer: '[51, 52] with an unstable tens pass — the ones-order dies at pass 2 and no later digit can repair it; stability is load-bearing.',
          },
          {
            q: 'A colleague\'s bucket sort receives keys concentrated in one decile of the range and bills like insertion sort. Design the diagnosis, price the failure at n = 8, and sketch the repair.',
            solution: [
              'Split the diagnosis into a measurement and a threshold: after the scatter, record the maximum bucket load m, and compare it against the uniform expectation of one key per bucket.',
              'Take the priced failure: one bucket holding all $m = n = 8$ keys pays insertion\'s quadratic $n(n - 1)/2 = 8 \\times 7/2 = 28$ comparisons against the $7/8 = 0.875$ the expectation promised — a thirty-two-fold overshoot.',
              'So, the reading: max load $m \\approx n$ means the uniformity assumption failed — the keys\' distribution is not flat over the range, and the bucket boundaries mis-describe it.',
              'Now, the repair, in increasing ambition: enlarge the bucket count for narrower cells; map keys through their empirical distribution (equal-frequency buckets built from a sample); or recurse into heavy buckets with a comparison sort as the escape hatch.',
              'Check the honesty: every repair re-introduces structure (the empirical distribution) or comparisons (the recursion) — the linear bill always buys itself with an assumption or a floor.',
              'Hence the design: measure m, name the broken assumption, and choose the repair that re-prices honestly rather than hoping the next batch is uniform.',
            ],
            answer: 'diagnose with max bucket load m (uniform: 1); the failure bills n(n − 1)/2 = 28 at n = 8; repair by narrower buckets, equal-frequency mapping, or comparison-sorted recursion into heavy buckets.',
          },
          {
            q: 'Craft the crossover bound: for which value ranges k does counting sort\'s census beat mergesort\'s exact bill at n = 8, where mergesort pays 17 comparisons?',
            solution: [
              'Take the two bills at $n = 8$: counting\'s census reads $n + (k + 1) = k + 9$ touches, and mergesort\'s exact engine bill is $8 \\lg 8 - 8 + 1 = 24 - 8 + 1 = 17$ comparisons.',
              'So, the crossover: $k + 9 < 17$ means $k < 8$ — the value range must stay under the register size for the escape to pay at this register.',
              'Now, check the seat\'s own witness: $k = 4$ gives $8 + 5 = 13$ touches against 17 comparisons — counting wins by four, the census the engine pinned.',
              'Check the failure side: $k = 16$ gives $8 + 17 = 25$ touches — the cells now cost more than the comparisons would, and the comparison sort at $\\Theta(n \\lg n)$ is the better buy.',
              'Hence the bound-craft: counting is the right tool exactly when $k = O(n)$ — the honest crossover at $n = 8$ is $k \\le 7$, and the general law $k < n(\\lg n - 2)$ is the same sentence solved for k.',
            ],
            answer: 'counting wins when k + 9 < 17, i.e. k ≤ 7 at n = 8; the witness\'s k = 4 gives 13 vs 17 — the law is k < n(lg n − 2), k = O(n).',
          },
        ],
      },
    ],
  },
]
