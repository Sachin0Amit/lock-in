
// ---------------------------------------------------------------------------
// seat 54 part part-alg54-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.4 'Hashing as a Randomized     */
/*  Analysis' — part A: the comparison floor recapped, the attack on    */
/*  the comparison itself, the addressing spectrum, direct addressing   */
/*  and its space census, and the division method's progression         */
/*  failure (all seven keys into slot 7 at m = 8) cured by the prime    */
/*  modulus m = 7. Lesson id alg-hashing-randomized-analysis.           */
/*  Body figures: alg54AddressSpectrumSvg, alg54DivisionFailureSvg.     */
/*  Palette DLD slate, ABSOLUTE COORDINATES, no <g transform>, no       */
/*  raw '<' in SVG text, no caret superscripts, LINEAR axes only.       */
/* ------------------------------------------------------------------ */

/* Body figure — the addressing spectrum: three lanes (direct
   addressing, comparison search, hashing), each with its cost tag. */
function alg54AddressSpectrumSvg(): string {
  let art = ''
  const lane = (y: number, stroke: string): string =>
    `<rect x="40" y="${y}" width="900" height="96" rx="10" fill="#ffffff" stroke="${stroke}" stroke-width="1.6"/>`
  art += lane(54, '#334155')
  art += lane(162, '#334155')
  art += lane(270, '#334155')
  const tag = (y: number, stroke: string, l1: string, l2: string): string =>
    `<rect x="646" y="${y}" width="280" height="60" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="2"/>` +
    `<text x="786" y="${y + 25}" text-anchor="middle" font-size="13" font-weight="700" fill="${stroke}">${l1}</text>` +
    `<text x="786" y="${y + 45}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">${l2}</text>`
  art += tag(72, '#2563eb', 'Θ(1) time · Θ(|U|) space', 'the key space IS the table')
  art += tag(180, '#7c3aed', '⌈lg(n+1)⌉ — GUARANTEED', '10 comparisons at n = 1000')
  art += tag(288, '#059669', 'O(1 + α) — EXPECTED', 'computed from the value, not compared')
  art += `<text x="64" y="76" font-size="12.5" font-weight="700" fill="#1e293b">DIRECT ADDRESSING — the table spans the whole key space</text>`
  const cells = ['7', '15', '23', '31', '39', '47', '55', '…']
  for (let i = 0; i < 8; i++) {
    const cx = 70 + i * 56
    art += `<rect x="${cx}" y="88" width="46" height="32" rx="4" fill="${i === 7 ? '#e2e8f0' : '#ffffff'}" stroke="#64748b" stroke-width="1.2"/>`
    art += `<text x="${cx + 23}" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${cells[i]}</text>`
  }
  art += `<text x="70" y="140" font-size="10.5" fill="#64748b">cell index = key value · a universe of millions leaves millions of empty cells</text>`
  art += `<text x="64" y="184" font-size="12.5" font-weight="700" fill="#1e293b">COMPARISON SEARCH — the decision tree buys the whole order</text>`
  art += `<circle cx="130" cy="214" r="15" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>`
  art += `<text x="130" y="218.5" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">k : j</text>`
  art += `<line x1="122" y1="224" x2="96" y2="242" stroke="#94a3b8" stroke-width="1.4"/>`
  art += `<line x1="138" y1="224" x2="164" y2="242" stroke="#94a3b8" stroke-width="1.4"/>`
  art += `<rect x="62" y="242" width="72" height="24" rx="5" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>`
  art += `<text x="98" y="258" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">go left</text>`
  art += `<rect x="164" y="242" width="72" height="24" rx="5" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>`
  art += `<text x="200" y="258" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">go right</text>`
  art += `<text x="262" y="216" font-size="10.5" fill="#64748b">every question is an ordering question</text>`
  art += `<text x="262" y="234" font-size="10.5" fill="#64748b">the tree depth is the bill — seats 5.1 to 5.3 paid it</text>`
  art += `<text x="64" y="292" font-size="12.5" font-weight="700" fill="#1e293b">HASHING — the address is computed from the key's value</text>`
  art += `<rect x="70" y="304" width="96" height="30" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="118" y="324" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">k = 55</text>`
  art += `<line x1="170" y1="319" x2="206" y2="319" stroke="#059669" stroke-width="2"/>`
  art += `<polygon points="206,314 216,319 206,324" fill="#059669"/>`
  art += `<rect x="220" y="304" width="150" height="30" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="295" y="324" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">h(k) = k mod 7</text>`
  art += `<line x1="374" y1="319" x2="410" y2="319" stroke="#059669" stroke-width="2"/>`
  art += `<polygon points="410,314 420,319 410,324" fill="#059669"/>`
  art += `<rect x="424" y="304" width="90" height="30" rx="6" fill="#ffffff" stroke="#059669" stroke-width="2"/>`
  art += `<text x="469" y="324" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">slot 6</text>`
  art += `<text x="424" y="360" font-size="10.5" fill="#64748b">no comparisons spent on the way in — the randomization is the price</text>`
  art += `<text x="480" y="390" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">three ways to name where a key lives — one buys order, one guarantees depth, one computes the address and prices it in expectation</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 400" role="img" aria-label="The addressing spectrum as three lanes with their cost tags. Direct addressing keeps a cell for every possible key, so lookup is constant time but the space is the whole key universe, here shown holding the register keys 7 through 55 in cells labeled by the keys themselves. Comparison search descends a decision tree whose every question is an ordering question, and its depth floor of ceiling lg of n plus 1 comparisons is guaranteed, about 10 comparisons at n equals 1000. Hashing computes the address directly from the key's value, illustrated by 55 entering the function k mod 7 and landing in slot 6 with no comparisons spent, at an expected cost of 1 plus the load factor alpha." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="400" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE ADDRESSING SPECTRUM — THREE LANES, THREE PRICES</text>
  ${art}
</svg>`
}

/* Body figure — the division method on the progression register:
   m = 8 rains all seven keys into slot 7; m = 7 (prime) spreads them
   one per slot. The prime-table law boxed below. */
function alg54DivisionFailureSvg(): string {
  let art = ''
  art += `<rect x="44" y="48" width="436" height="300" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>`
  art += `<text x="262" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">m = 8 — THE FAILURE: EVERY KEY INTO SLOT 7</text>`
  const regKeys = ['7', '15', '23', '31', '39', '47', '55']
  for (let i = 0; i < 7; i++) {
    const rx = 66 + i * 58
    art += `<rect x="${rx}" y="78" width="48" height="22" rx="4" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>`
    art += `<text x="${rx + 24}" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${regKeys[i]}</text>`
    art += `<line x1="${rx + 24}" y1="100" x2="448" y2="122" stroke="#dc2626" stroke-width="1.1"/>`
  }
  const colX = (i: number): number => 60 + i * 52
  for (let i = 0; i < 8; i++) {
    const x = colX(i)
    art += `<text x="${x + 24}" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">slot ${i}</text>`
    if (i === 7) {
      art += `<rect x="${x}" y="142" width="48" height="146" rx="5" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="2"/>`
    } else {
      art += `<rect x="${x}" y="142" width="48" height="146" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1" stroke-dasharray="5 4"/>`
    }
  }
  for (let j = 0; j < 7; j++) {
    const cy = 146 + j * 20
    art += `<rect x="428" y="${cy}" width="36" height="18" rx="3" fill="#dc2626"/>`
    art += `<text x="446" y="${cy + 13.5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${regKeys[j]}</text>`
  }
  art += `<text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">six empty slots</text>`
  art += `<text x="240" y="248" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">one seven-way pile-up</text>`
  art += `<rect x="510" y="48" width="426" height="300" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
  art += `<text x="723" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">m = 7 (PRIME) — THE CURE: PERFECT SPREAD</text>`
  for (let i = 0; i < 7; i++) {
    const x = 530 + i * 56
    art += `<text x="${x + 24}" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">slot ${i}</text>`
    art += `<rect x="${x}" y="142" width="48" height="146" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
    art += `<rect x="${x + 6}" y="148" width="36" height="18" rx="3" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
    art += `<text x="${x + 24}" y="161.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${regKeys[i]}</text>`
    if (i > 0) {
      art += `<text x="${x + 24}" y="230" text-anchor="middle" font-size="10.5" fill="#64748b">+1</text>`
    }
  }
  art += `<rect x="44" y="368" width="892" height="64" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`
  art += `<text x="490" y="392" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">THE PRIME-TABLE LAW — at m = 7 the register's step obeys 8 ≡ 1 (mod 7), so each key advances exactly one slot</text>`
  art += `<text x="490" y="416" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">7 → slot 0, 15 → slot 1, 23 → slot 2, … , 55 → slot 6 — a prime modulus shares no factor with the data's structure</text>`
  art += `<text x="490" y="458" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">same seven keys, same division method — only the modulus changed, and the census flipped from seven-way collision to a perfect spread</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 480" role="img" aria-label="The division method applied to the progression register 7, 15, 23, 31, 39, 47, 55, shown as two tables side by side. At modulus 8 the register strip rains all seven keys down into slot 7, drawn as seven stacked red chips, while slots 0 through 6 sit empty and dashed — a seven-way collision. At the prime modulus 7 the same keys fill slots 0 through 6 exactly one per slot, each advancing one position because the step 8 is congruent to 1 modulo 7. The prime-table law box explains that a prime modulus shares no factor with the data's structure, so the progression cannot pile up." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="480" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DIVISION METHOD ON THE PROGRESSION REGISTER — m = 8 FAILS, m = 7 CURES</text>
  ${art}
</svg>`
}

export const blocks54a: Block[] = [
  {
    kind: 'heading',
    text: 'The comparison floor, and the attack on the comparison itself',
  },
  {
    kind: 'para',
    text: 'Three seats have built this chapter\'s search machinery, and every one of them paid the same tax. Seat 5.1 named the symbol-table problem and priced the binary search tree: a perfect tree locates any key in $\\lceil \\lg(n+1) \\rceil$ comparisons, and at $n = 1000$ keys that floor reads $\\lg(1001) = 9.967226$ — about 10 comparisons, guaranteed. Seat 5.2 made the guarantee honest under insertion and deletion, with red-black rotations holding the height to $2\\lg(n+1)$ no matter what order the keys arrive in. Seat 5.3 augmented the tree until it could answer questions about rank and overlap without losing the guarantee. But look at what all three machines do at the leaves of their work: they COMPARE. Every decision is an ordering question — is the target smaller or larger — and the decision tree\'s depth is the price. This seat attacks the decision itself.',
  },
  {
    kind: 'para',
    text: 'The attack is simple to state and radical in consequence: compute the address from the key\'s VALUE. Instead of asking "where does this key sit relative to others," ask "what does this key equal," and let a function turn the answer into a slot number. No comparisons are spent on the way in; the key walks straight to its cell. The payoff, when it works, is a search that costs one probe plus a little — better than 10 comparisons at a thousand keys, better than 20 at a million. But the claim must be priced honestly before any machine is built, because computed addresses are bought with an assumption. Hashing\'s $O(1)$ is EXPECTED under a randomization; the comparison floor $\\lceil \\lg(n+1) \\rceil = 10$ at $n = 1000$ is GUARANTEED. This seat\'s whole spine is that sentence, and the seat ends by paying the difference in full.',
  },
  {
    kind: 'para',
    text: 'One boundary must be drawn at the outset. The Data Structures sibling book owns the load-factor ARITHMETIC and the engineering — when to chain, when to probe, how to resize. THIS seat owns the PROBABILISTIC claims: expectations under the simple uniform hashing assumption, universal families that make the assumption lawful, and the exact occupancy census that prices the worst slot. The two books meet at the load factor $\\alpha = n/m$, which this seat treats as an expectation to be derived and the sibling treats as a number to be maintained. The figure below places all three addressing regimes in one frame, each with its cost tag, so the trade this seat is about to negotiate — space, guarantees, and expectation — is visible before the first formula appears.',
  },
  {
    kind: 'figure',
    caption: 'The addressing spectrum: direct addressing buys Θ(1) time with Θ(|U|) space; comparison search pays the guaranteed decision-tree floor ⌈lg(n+1)⌉ (about 10 at n = 1000); hashing computes the address and prices it at O(1 + α) expected.',
    svg: alg54AddressSpectrumSvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'hash function', def: 'A function h from the key universe U into the slot range 0 through m − 1. The hash table stores each key k at address h(k), so the address is computed from the value rather than discovered by comparisons.' },
      { term: 'direct addressing', def: 'The regime that keeps one cell for every key in the universe: search, insert and delete are Θ(1) time, but the space is Θ(|U|) no matter how few keys are stored. Honest when the universe is small; impossible when it is large.' },
      { term: 'load factor alpha', def: 'The ratio α = n/m of stored keys n to table slots m. It is the average chain length under chaining, and every expectation this seat derives — 1 + α for unsuccessful probes, 1 + (n−1)/(2m) for successful ones — is written in it.' },
      { term: 'collision', def: 'The event h(x) = h(y) for two distinct keys x and y. Collisions are unavoidable when the universe is larger than the table, and a census of them — how many pairs, how long the longest chain — is the seat\'s core accounting.' },
      { term: 'simple uniform hashing', def: 'The modeling assumption that each key lands in each of the m slots with probability 1/m, independently of where the other keys landed. It is the ideal this seat derives from first, and universal hashing is the machinery that makes it lawful in practice.' },
      { term: 'universal family', def: 'A set H of hash functions such that for every pair of distinct keys x and y, at most |H|/m members of H send them to the same slot. Drawing h at random from H caps the collision probability of ANY fixed pair at 1/m.' },
      { term: 'chaining', def: 'The collision discipline that keeps a linked list per slot: all keys hashed to slot j live in slot j\'s chain. Probe counts become chain walks, and the censuses of this seat — 2.5 unsuccessful, 1.625 successful at n = 6, m = 4 — price those walks exactly.' },
      { term: 'occupancy', def: 'The study of how n balls thrown into m bins distribute: the max load, the expected longest chain, the empty slots. The frame E[max load] = Θ(lg n / lg lg n) is this seat\'s occupancy headline, verified exactly at n = m = 6.' },
    ],
  },
  {
    kind: 'equation',
    latex: '\\text{direct addressing: } \\Theta(1) \\text{ time},\\; \\Theta(|U|) \\text{ space} \\qquad \\text{versus} \\qquad \\text{hashing: } O(1 + \\alpha) \\text{ expected time},\\; \\Theta(n) \\text{ space}',
    note: 'The trade this seat negotiates: direct addressing pays the whole key universe for guaranteed constant time; hashing pays only n cells and settles for an expectation. Everything between the two is collision management.',
  },
  {
    kind: 'heading',
    text: 'Direct addressing: when the table is the key space',
  },
  {
    kind: 'para',
    text: 'Start from the regime with no collisions at all, so that the thing hashing gives up is visible. Direct addressing keeps an array T with one cell for EVERY key in the universe U: cell T[k] holds key k if it is present and holds NIL if it is not. Search is T[k] — one read, Θ(1) guaranteed. Insert and delete are writes to a named cell — Θ(1) guaranteed. There is nothing to analyze; the machine is an addressing scheme, not an algorithm, and no input can make it slow. This is the regime the comparison machines of seats 5.1 through 5.3 were trying to approximate: a perfect direct-address table is what "the answer in one step" actually means.',
  },
  {
    kind: 'para',
    text: 'The bill is space, and the bill is exact: the table needs Θ(|U|) cells whether the dictionary holds 7 keys or 7 million. Our own register makes the point with small numbers. Take the universe to be the six-bit keys 0 through 2⁶ − 1 — that is, 0 through 63 — and the dictionary to hold the seven-key progression register [7, 15, 23, 31, 39, 47, 55], a register of our own construction with step 8, chosen because progressions are exactly the structure real data arrives in: sequential ids, fixed-interval timestamps, block-aligned addresses. The direct-address table needs all 64 cells; the register fills 7 of them; the load is 7/64 and the other 57 cells are idle inventory. The register is ours — study never reproduces — but the lesson is general: a sparse dictionary in a large universe wastes the table.',
  },
  {
    kind: 'example',
    title: 'The space census of a direct-address table on our register',
    steps: [
      'Take the universe U = {0, 1, …, 63}, the six-bit keys, and the register [7, 15, 23, 31, 39, 47, 55] — seven keys, spaced 8 apart, ours to walk.',
      'Now, build the table: cell T[k] exists for every k in U, so the array runs 64 cells deep, and the seven register keys occupy exactly cells 7, 15, 23, 31, 39, 47 and 55 — one cell per key, keyed by value.',
      'So, the census: 64 cells total, 7 occupied, 57 empty — the load against the universe is 7/64 ≈ 0.109, and every empty cell is space paid for the guarantee that key k lives at address k.',
      'Check the price from both sides: search, insert and delete are each one memory access, with no comparisons and no variance — but a 64-bit key universe would demand 2⁶⁴ cells, about 18 quintillion, which no memory on earth holds.',
      'Hence the regime is honest exactly when the universe is small relative to memory, and impossible exactly when keys are wide — the case hashing exists for.',
    ],
    answer: '64 cells for 7 keys — Θ(1) guaranteed operations bought with Θ(|U|) space; at 64-bit keys the table itself is unbuildable, and computed addresses must take over.',
  },
  {
    kind: 'para',
    text: 'So the task is precise: keep the one-step addressing, stop paying for the whole universe. A hash function does it by folding U down to m slots, with m near n instead of near |U| — our register\'s table can hold 7 slots instead of 64. The fold is not free. When a universe of 2⁶⁴ keys lands in m = 7 slots, keys share slots by the pigeonhole principle, and two keys in one slot is a COLLISION. Everything this seat does from here — the division method and its failure, the multiplicative method and its honest census, universal families and the chaining expectations, the occupancy frame — is the accounting for what the fold costs and how to make the cost predictable. The load factor α = n/m is the folding\'s density: at α near 1 the table is full but chains are short, and every expectation below is a function of that one number.',
  },
  {
    kind: 'formula',
    name: 'The load factor',
    latex: '\\alpha = \\frac{n}{m}',
    note: 'Stored keys n over table slots m. The average chain length under chaining, the quantity in every expectation this seat derives, and the number the sibling data-structures book maintains by resizing.',
  },
  {
    kind: 'heading',
    text: 'The division method on our progression register',
  },
  {
    kind: 'para',
    text: 'The simplest fold is the division method: h(k) = k mod m — divide by the table size, keep the remainder, discard the quotient. It is one machine instruction on most processors, it maps any universe into 0 through m − 1, and it is the first hash function every engineer writes. It is also the easiest hash function to defeat, and our register shows it without mercy. Divide 55 by 8: 55 = 6 × 8 + 7, quotient 6 discarded, remainder 7 — slot 7. Divide 47 by 8: 47 = 5 × 8 + 7 — slot 7 again. Every key of the register has the form k = 7 + 8j for j = 0, 1, …, 6, and subtracting the 7 leaves 8j, a multiple of the modulus: k mod 8 = (7 + 8j) mod 8 = 7 for all seven keys. One slot receives the entire dictionary.',
  },
  {
    kind: 'figure',
    caption: 'The division method on the register [7, 15, 23, 31, 39, 47, 55]: at m = 8 all seven keys rain into slot 7 (a seven-way collision, six slots empty); at the prime modulus m = 7 the same keys spread perfectly, one per slot, because the step 8 ≡ 1 (mod 7).',
    svg: alg54DivisionFailureSvg(),
  },
  {
    kind: 'example',
    title: 'The failure walk: one modulus, one remainder, seven keys',
    steps: [
      'Take the division method at m = 8 and walk the register from the top: 55 = 6 × 8 + 7, so h(55) = 7; 47 = 5 × 8 + 7, so h(47) = 7; 39 = 4 × 8 + 7, so h(39) = 7.',
      'Now, see the pattern rather than the arithmetic: each register key is 7 plus a multiple of 8, and 8j mod 8 = 0 for every j, so the remainder is pinned at 7 — the quotient varies, the remainder never does.',
      'So, the census lands: h(7) = h(15) = h(23) = h(31) = h(39) = h(47) = h(55) = 7 — a seven-way collision, with slots 0 through 6 empty and the table\'s usable width reduced to one chain.',
      'Hence the consequence under chaining: every search — successful or not — walks toward a chain of length 7, about 8 probes at a load the table believes is α = 7/8, and the one-step promise of hashing is forfeited entirely on this input.',
    ],
    answer: 'All seven keys reduce to remainder 7 modulo 8 — the register defeats h(k) = k mod 8 completely, not through bad luck but through shared structure with the modulus.',
  },
  {
    kind: 'table',
    caption: 'The two censuses side by side: the same seven keys divided by 8 and by 7.',
    head: ['key k', 'k = q·8 + r → slot at m = 8', 'k = q·7 + r → slot at m = 7'],
    rows: [
      ['7', '0·8 + 7 → slot 7', '1·7 + 0 → slot 0'],
      ['15', '1·8 + 7 → slot 7', '2·7 + 1 → slot 1'],
      ['23', '2·8 + 7 → slot 7', '3·7 + 2 → slot 2'],
      ['31', '3·8 + 7 → slot 7', '4·7 + 3 → slot 3'],
      ['39', '4·8 + 7 → slot 7', '5·7 + 4 → slot 4'],
      ['47', '5·8 + 7 → slot 7', '6·7 + 5 → slot 5'],
      ['55', '6·8 + 7 → slot 7', '7·7 + 6 → slot 6'],
    ],
  },
  {
    kind: 'para',
    text: 'Now read the cure out of the same table, because the right-hand column is not a luckier draw — it is a law. At m = 7 the register\'s step becomes friendly: 8 mod 7 = 1, so each successive key, 8 apart, advances exactly one slot around the table. The walk 7, 15, 23, 31, 39, 47, 55 visits slots 0, 1, 2, 3, 4, 5, 6 in order and fills the table perfectly — seven keys, seven slots, zero collisions. This is the prime-table law, priced on our own register: a prime modulus shares no factor with an arithmetic progression\'s step, so a step d with gcd(d, m) = 1 cycles through ALL m residues before repeating. Composite moduli with small factors do the opposite — m = 8 has factor 8 itself in common with the step, and the progression collapses to a single residue. The engine pins both censuses: all seven keys to slot 7 at m = 8; slots 0 through 6, one key each, at m = 7.',
  },
  {
    kind: 'para',
    text: 'Why primes, in one more sentence of mechanism: any common factor between the data\'s stride and the modulus strands part of the table, and primes are precisely the numbers with no factors to share. That is why the standing advice is to choose m prime and NOT close to a power of 2 — near a power of two, the low-order bits of the key decide the slot, and real keys (aligned addresses, even timestamps) distribute badly in low-order bits. The division method is worth keeping because it is cheap and, with a well-chosen prime, usually fine; what this seat will not do is pretend "usually" is a guarantee. The register just proved the failure is structural, and structure is exactly what an adversary supplies.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'One fixed function can always be defeated',
    text: 'Hold the deepest lesson of the m = 8 census before moving on: the failure needed no extraordinary input. An ordinary arithmetic progression — the most common shape in real data — reduced the table to one usable slot. And an adversary who knows your fixed function h can do far worse on purpose: given h, a worst-case register can be CONSTRUCTED that piles any chosen slot. No fixed hash function escapes this, no matter how clever its arithmetic — the multiplicative method below earns its own honest census for exactly this reason. The randomized cure is universal hashing: stop committing to one function, draw h at random from a family engineered so that ANY fixed register faces an expected collision bill of at most one pair per pair of keys. Part B builds that family and the engine verifies it over all 272 of its members.',
  },
  {
    kind: 'formula',
    name: 'The division method',
    latex: 'h(k) = k \\bmod m',
    note: 'One remainder, one slot. Choose m prime and away from powers of 2 so the modulus shares no structure with the data; our register shows the law at m = 8 versus m = 7.',
  },
  {
    kind: 'para',
    text: 'A forward pointer before part B, so the chapter\'s map stays honest. The seats that follow this one — tries and substring search — are also search machinery, but a trie\'s comparisons are on CHARACTERS of keys rather than on whole keys, which is a different budget with a different analysis, and the KMP machine itself rides chapter 8\'s amortized block where it belongs. This seat stays with computed addresses: part B prices the multiplicative method\'s census on the same register, builds the universal family and enumerates all 272 of its functions, and derives the chaining expectations 1 + α and 1 + (n−1)/(2m) that the exact census at n = 6, m = 4 confirms as 2.5 and 1.625.',
  },
  {
    kind: 'para',
    text: 'And one sentence of framing to carry into part B, since it is the seat\'s thesis stated once more. The comparison floor at n = 1000 is 10 comparisons because SOME input forces it — the floor is a guarantee over all inputs. The hashing prices this seat derives — 2.5 probes unsuccessful, 1.625 successful, a max chain of 2.818359375 — are EXPECTATIONS over a randomization: real bills on average, but no promise about any single table. The honest question, which part C finally assembles into a ledger, is what the gap between "about 3 probes expected" and "10 comparisons guaranteed" is worth, and what must be paid — a family of functions, a random draw, a residual risk — to bank the difference.',
  },
]

// ---------------------------------------------------------------------------
// seat 54 part part-alg54-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.4 'Hashing as a Randomized     */
/*  Analysis' — part B: the multiplicative witness ([2,2,1,1,0,0,7],    */
/*  four distinct slots — no cure from the golden constant), universal  */
/*  hashing (the 272-function family census, 12/17 = 0.705882, 112      */
/*  collision-free), chaining's exact census at n = 6, m = 4 (2.5,      */
/*  1.625, 2.818359375 over all 4⁶ = 4096), and the balls-and-bins      */
/*  occupancy frame (2.408179012 at n = m = 6; 3.004472 / 4.610671 /    */
/*  6.105410 at 1000 / 10⁶ / 10⁹ vs floors 10 / 20 / 30).               */
/*  Body figures: alg54MultiplicativeSvg, alg54UniversalFamilySvg,      */
/*  alg54ChainingCensusSvg, alg54MaxLoadChartSvg.                       */
/* ------------------------------------------------------------------ */

/* Body figure — the multiplicative table on the progression register:
   slots [2,2,1,1,0,0,7], pairs at slots 2, 1, 0, the A-constant note,
   and the honest census box. */
function alg54MultiplicativeSvg(): string {
  let art = ''
  const slots: string[][] = [['39', '47'], ['23', '31'], ['7', '15'], [], [], [], [], ['55']]
  const x0 = 150
  const cw = 80
  const gap = 10
  for (let i = 0; i < 8; i++) {
    const x = x0 + i * (cw + gap)
    art += `<text x="${x + cw / 2}" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">slot ${i}</text>`
    art += `<rect x="${x}" y="80" width="${cw}" height="130" rx="6" fill="#ffffff" stroke="${slots[i].length > 1 ? '#7c3aed' : '#64748b'}" stroke-width="${slots[i].length > 1 ? 1.8 : 1.2}"/>`
    for (let j = 0; j < slots[i].length; j++) {
      const cy = 88 + j * 32
      art += `<rect x="${x + 10}" y="${cy}" width="${cw - 20}" height="26" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.1"/>`
      art += `<text x="${x + cw / 2}" y="${cy + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${slots[i][j]}</text>`
    }
    if (slots[i].length === 2) {
      art += `<text x="${x + cw / 2}" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">pair</text>`
    }
    if (i === 7) {
      art += `<text x="${x + cw / 2}" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">alone</text>`
    }
  }
  art += `<text x="80" y="150" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">h(k) =</text>`
  art += `<text x="80" y="166" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">⌊8 · frac(A·k)⌋</text>`
  art += `<rect x="120" y="246" width="770" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>`
  art += `<text x="505" y="269" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">A = (√5 − 1)/2 = 0.6180339887498949 — the golden-ratio conjugate, one multiply and one truncate</text>`
  art += `<text x="505" y="290" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">no division, no primality requirement — and no magic: each key advances frac by frac(8A) = 0.944272, a slow glide</text>`
  art += `<rect x="120" y="318" width="770" height="66" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  art += `<text x="505" y="343" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">THE HONEST CENSUS — slots [2, 2, 1, 1, 0, 0, 7]: FOUR distinct slots, pairs at slots 2, 1, 0, and 55 alone at slot 7</text>`
  art += `<text x="505" y="368" text-anchor="middle" font-size="11.5" font-weight="600" fill="#7c3aed">the golden-ratio constant did not cure this register — the cure was the prime modulus m = 7 of part A</text>`
  art += `<text x="490" y="412" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">seven keys sample seven points of a gentle glide — adjacent progression keys stay adjacent until the wrap, and the pairs are the receipt</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 430" role="img" aria-label="The multiplicative method applied to the register 7, 15, 23, 31, 39, 47, 55 with m equals 8 and the golden-ratio constant A equals 0.6180339887498949, using h of k equals floor of 8 times the fractional part of A times k. The table shows slot 0 holding the pair 39 and 47, slot 1 holding the pair 23 and 31, slot 2 holding the pair 7 and 15, slots 3 through 6 empty, and slot 7 holding 55 alone — the pinned census 2, 2, 1, 1, 0, 0, 7 with four distinct slots. The note box gives the constant and the honest conclusion: the golden-ratio constant did not cure this register; the cure was the prime modulus m equals 7." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="1000" height="430" fill="#ffffff"/>
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MULTIPLICATIVE METHOD ON THE REGISTER — A = (√5 − 1)/2, m = 8</text>
  ${art}
</svg>`
}

/* Body figure — the universal-family census: all 272 functions as a
   histogram over collision pairs (112 / 128 / 32), the expected-pairs
   marker at 0.705882 and the C(4,2)/m = 1 bound. LINEAR axes. */
function alg54UniversalFamilySvg(): string {
  let art = ''
  const base = 360
  const top = 80
  const scale = (base - top) / 140
  for (const t of [0, 35, 70, 105, 140]) {
    const y = base - t * scale
    art += `<line x1="120" y1="${y}" x2="930" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`
    art += `<text x="94" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<line x1="120" y1="${base}" x2="930" y2="${base}" stroke="#334155" stroke-width="1.6"/>`
  const bar = (cx: number, count: number, fill: string, stroke: string, dx = 0): string => {
    const h = count * scale
    return `<rect x="${cx - 80}" y="${base - h}" width="160" height="${h}" fill="${fill}" fill-opacity="0.75" stroke="${stroke}" stroke-width="1.8"/>` +
      `<text x="${cx + dx}" y="${base - h + 24}" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">${count}</text>`
  }
  art += bar(180, 112, '#059669', '#059669')
  art += bar(460, 128, '#2563eb', '#2563eb', -30)
  art += bar(740, 32, '#64748b', '#334155')
  const ex = 180 + 0.705882 * 280
  art += `<line x1="${ex}" y1="${top}" x2="${ex}" y2="${base}" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="7 4"/>`
  art += `<text x="${ex - 8}" y="100" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">E[pairs] = 12/17 = 0.705882</text>`
  const bx = 180 + 280
  art += `<line x1="${bx}" y1="${top}" x2="${bx}" y2="${base}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 4"/>`
  art += `<text x="${bx + 8}" y="98" text-anchor="start" font-size="11" font-weight="700" fill="#7c3aed">the universal bound: C(4,2)/m = 1</text>`
  art += `<text x="180" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">0 pairs</text>`
  art += `<text x="460" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1 pair</text>`
  art += `<text x="740" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2 pairs</text>`
  art += `<text x="60" y="66" font-size="11" font-weight="700" fill="#334155">functions (count)</text>`
  art += `<text x="525" y="404" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">collision pairs per function — linear scale</text>`
  art += `<rect x="120" y="420" width="810" height="36" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="525" y="443" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">112 collision-free · 128 one-pair · 32 two-pair · 0 collapses — 192 total pairs = 272 × 12/17</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 470" role="img" aria-label="The universal-family census as a histogram over all 272 functions of the family h a b equals ((a k plus b) mod 17) mod 6 on the witness keys 2, 5, 10 and 14. On a linear count axis, 112 functions produce zero collision pairs, 128 produce exactly one pair, and 32 produce two pairs; a dashed blue marker sits at the expected pairs per function, 12 over 17 equals 0.705882, and a dashed purple marker marks the universal bound C of 4 choose 2 over m equals 1, which the expectation stays under. The strip below totals 192 colliding pairs and records that every one of the six witness pairs collides in exactly 32 functions and that zero functions collapse all four keys." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="470" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE UNIVERSAL-FAMILY CENSUS — ALL 272 FUNCTIONS, p = 17, m = 6, KEYS [2, 5, 10, 14]</text>
  ${art}
</svg>`
}

/* Body figure — the exact chaining census at n = 6, m = 4: a
   representative chain configuration plus the three tagged engine
   numbers (2.5, 1.625, 2.818359375). */
function alg54ChainingCensusSvg(): string {
  let art = ''
  const rows: Array<{ slot: string; keys: string[]; empty: boolean }> = [
    { slot: 'slot 0', keys: ['39', '47'], empty: false },
    { slot: 'slot 1', keys: ['23', '31'], empty: false },
    { slot: 'slot 2', keys: ['7', '15'], empty: false },
    { slot: 'slot 3', keys: [], empty: true },
  ]
  rows.forEach((r, i) => {
    const y = 84 + i * 62
    art += `<rect x="70" y="${y}" width="70" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    art += `<text x="105" y="${y + 25}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${r.slot}</text>`
    r.keys.forEach((k, j) => {
      const x = 180 + j * 120
      art += `<rect x="${x}" y="${y}" width="90" height="40" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>`
      art += `<text x="${x + 45}" y="${y + 25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${k}</text>`
      art += `<line x1="${x + 90}" y1="${y + 20}" x2="${x + 108}" y2="${y + 20}" stroke="#334155" stroke-width="1.6"/>`
      art += `<polygon points="${x + 108},${y + 15} ${x + 118},${y + 20} ${x + 108},${y + 25}" fill="#334155"/>`
    })
    if (r.empty) {
      art += `<rect x="180" y="${y}" width="90" height="40" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>`
      art += `<text x="225" y="${y + 25}" text-anchor="middle" font-size="11" font-weight="600" fill="#94a3b8">empty</text>`
      art += `<text x="290" y="${y + 25}" font-size="11" font-weight="600" fill="#64748b">an unsuccessful hit here costs 1 probe — the null check</text>`
    }
  })
  art += `<text x="300" y="352" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">one representative configuration — the multiplicative witness's own placement of six keys (chains 2, 2, 2, 0) — NOT the census average</text>`
  art += `<text x="300" y="372" text-anchor="middle" font-size="10.5" fill="#64748b">its slot-averaged unsuccessful cost (3 + 3 + 3 + 1)/4 = 2.5 is an identity, (n + m)/m, for every configuration</text>`
  const chip = (y: number, stroke: string, big: string, l1: string, l2: string): string =>
    `<rect x="640" y="${y}" width="290" height="74" rx="10" fill="#ffffff" stroke="${stroke}" stroke-width="2"/>` +
    `<text x="785" y="${y + 30}" text-anchor="middle" font-size="17" font-weight="700" fill="${stroke}">${big}</text>` +
    `<text x="785" y="${y + 50}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${l1}</text>` +
    `<text x="785" y="${y + 66}" text-anchor="middle" font-size="10.5" fill="#64748b">${l2}</text>`
  art += chip(84, '#2563eb', '2.5', 'E[unsuccessful probes] = 1 + n/m', 'exact over all 4⁶ = 4096 assignments')
  art += chip(172, '#059669', '1.625', 'E[successful probes] = 1 + (n−1)/(2m)', 'half the chain lies behind the key, on average')
  art += chip(260, '#7c3aed', '2.818359375', 'E[max chain length] — the fragile statistic', 'averaged over all 4096; no single table owns it')
  art += `<text x="490" y="406" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">α = n/m = 6/4 = 1.5 — six keys, four slots, simple uniform hashing, all 4096 assignments enumerated</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 430" role="img" aria-label="The exact chaining census at n equals 6 keys in m equals 4 slots under simple uniform hashing. On the left, one representative configuration with slot 0 holding the chain 39 then 47, slot 1 holding 23 then 31, slot 2 holding 7 then 15, and slot 3 empty — the multiplicative witness's own placement, chains 2, 2, 2, 0, which is not the census average; its slot-averaged unsuccessful cost of 3 plus 3 plus 3 plus 1 over 4 equals 2.5 is an identity for every configuration. On the right, three tagged engine numbers: expected unsuccessful probes 2.5 equals 1 plus n over m, expected successful probes 1.625 equals 1 plus n minus 1 over 2m, and expected maximum chain length 2.818359375, each exact over all 4096 assignments." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="430" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">CHAINING AT n = 6, m = 4 — THE EXACT CENSUS OVER ALL 4⁶ = 4096 ASSIGNMENTS</text>
  ${art}
</svg>`
}

/* Body figure — the balls-and-bins census: the exact E[max load] point
   at n = m = 6 (2.408179012) and the asymptotic frame sampled at
   n = 1000, 10⁶, 10⁹ (3.004472, 4.610671, 6.105410) against the
   comparison floor (10, 20, 30). LINEAR axes. */
function alg54MaxLoadChartSvg(): string {
  let art = ''
  const base = 400
  const topY = 60
  const yOf = (v: number): number => base - (v / 32) * (base - topY)
  for (let t = 0; t <= 30; t += 5) {
    const y = yOf(t)
    art += `<line x1="130" y1="${y}" x2="940" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`
    art += `<text x="122" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<line x1="130" y1="${base}" x2="940" y2="${base}" stroke="#334155" stroke-width="1.6"/>`
  const xs = [260, 480, 700, 920]
  const frame = [2.408179012, 3.004472, 4.610671, 6.105410]
  for (let i = 0; i < 3; i++) {
    art += `<line x1="${xs[i]}" y1="${yOf(frame[i])}" x2="${xs[i + 1]}" y2="${yOf(frame[i + 1])}" stroke="#059669" stroke-width="2.4"/>`
  }
  const dot = (x: number, v: number, stroke: string, fill: string): string =>
    `<circle cx="${x}" cy="${yOf(v)}" r="6" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
  for (let i = 0; i < 4; i++) art += dot(xs[i], frame[i], '#059669', '#ffffff')
  art += `<circle cx="${xs[0]}" cy="${yOf(frame[0])}" r="9" fill="none" stroke="#7c3aed" stroke-width="2"/>`
  const floors: Array<[number, number, string]> = [[xs[1], 10, '10'], [xs[2], 20, '20'], [xs[3], 30, '30']]
  for (let i = 0; i < 2; i++) {
    art += `<line x1="${floors[i][0]}" y1="${yOf(floors[i][1])}" x2="${floors[i + 1][0]}" y2="${yOf(floors[i + 1][1])}" stroke="#2563eb" stroke-width="2.4"/>`
  }
  for (const f of floors) art += dot(f[0], f[1], '#2563eb', '#ffffff')
  const lab = (x: number, v: number, text: string, fill: string, dy: number, anchor: string): string =>
    `<text x="${x}" y="${yOf(v) + dy}" text-anchor="${anchor}" font-size="11.5" font-weight="700" fill="${fill}">${text}</text>`
  art += lab(xs[0], frame[0], 'exact census 2.408179012', '#7c3aed', 22, 'middle')
  art += lab(xs[1], frame[1], '3.004472', '#059669', 24, 'middle')
  art += lab(xs[2], frame[2], '4.610671', '#059669', 24, 'middle')
  art += lab(xs[3], frame[3], '6.105410', '#059669', 24, 'end')
  art += lab(xs[1], 10, '10 — lg(1001) = 9.967226', '#2563eb', -12, 'middle')
  art += lab(xs[2], 20, '20', '#2563eb', -12, 'middle')
  art += lab(xs[3], 30, '30', '#2563eb', -12, 'end')
  const xt: Array<[number, string]> = [[xs[0], 'n = 6 (exact)'], [xs[1], 'n = 1000'], [xs[2], 'n = 10⁶'], [xs[3], 'n = 10⁹']]
  for (const t of xt) art += `<text x="${t[0]}" y="424" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${t[1]}</text>`
  art += `<text x="60" y="46" font-size="11" font-weight="700" fill="#334155">probes / comparisons</text>`
  art += `<text x="535" y="448" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">four sampled sizes, linear scale — the frame is plotted at its sampled points, not a continuous curve</text>`
  art += `<rect x="520" y="66" width="330" height="76" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<line x1="536" y1="88" x2="576" y2="88" stroke="#059669" stroke-width="2.4"/>`
  art += `<text x="584" y="92" font-size="11" font-weight="700" fill="#1e293b">E[max load] — frame lg n / lg lg n (expected)</text>`
  art += `<line x1="536" y1="116" x2="576" y2="116" stroke="#2563eb" stroke-width="2.4"/>`
  art += `<text x="584" y="120" font-size="11" font-weight="700" fill="#1e293b">comparison floor lg(n+1) (guaranteed)</text>`
  art += `<text x="535" y="474" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the frame adds about 1.5 probes per 1000× of n; the floor adds 10 comparisons — and the frame is an EXPECTATION, not a guarantee</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 490" role="img" aria-label="The max-load census and the asymptotic frame on linear axes. The green line is the expected maximum load, the frame lg n over lg lg n, sampled at four sizes: the exact balls-and-bins census point 2.408179012 at n equals m equals 6, circled in purple, then 3.004472 at n equals 1000, 4.610671 at n equals 10 to the sixth, and 6.105410 at n equals 10 to the ninth. The blue line is the guaranteed comparison floor lg of n plus 1, at about 10, 20 and 30 for the same three large sizes, with lg 1001 equals 9.967226 labeled at n equals 1000. The gap widens with size: the frame adds roughly 1.5 probes per thousandfold increase in n while the floor adds 10 comparisons, and the frame prices an expectation, not a guarantee." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="1000" height="490" fill="#ffffff"/>
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MAX-LOAD CENSUS AND THE GLACIAL FRAME — E[max load] vs THE COMPARISON FLOOR</text>
  ${art}
</svg>`
}

export const blocks54b: Block[] = [
  {
    kind: 'heading',
    text: 'The multiplicative method: the golden-ratio constant, honestly priced',
  },
  {
    kind: 'para',
    text: 'Part A left the division method with a warning: a fixed modulus can share structure with the data, and our progression register shared all of it. The multiplicative method changes the arithmetic in a bid for independence from the keys\' shape. It works in two steps: multiply the key by a fixed constant A between 0 and 1, keep only the FRACTIONAL part of the product, then scale by the table size and floor: $h(k) = \\lfloor m \\cdot \\text{frac}(A \\cdot k) \\rfloor$. No division is performed, so the method is cheap on hardware; no primality is demanded of m, so it pairs naturally with power-of-two tables, where the scale-and-floor becomes a shift; and nothing about the key\'s low-order bits decides alone. The constant does all the work, and forty years of practice have converged on one classic choice.',
  },
  {
    kind: 'para',
    text: 'The classic choice is A = (√5 − 1)/2 = 0.6180339887498949, the conjugate of the golden ratio — Knuth\'s suggestion, drawn from the theory of irrational rotations. The intuition is worth one sentence: for an irrational A, the sequence of fractional parts frac(A·k) can never land exactly on an integer, and the golden-ratio conjugate is the irrational that stays FARTHEST from integers longest — the constant that spreads successive fractional parts around the interval [0, 1) as evenly as the mathematics of rotation allows. That is a real, provable spreading property, and it is why this constant survives in textbooks. But notice what the property is: a statement about the average behavior of many multiples, not a promise about seven particular keys. Our register will price the difference.',
  },
  {
    kind: 'table',
    caption: 'The multiplicative walk, key by key: A = 0.6180339887498949, m = 8, h(k) = ⌊8 · frac(A·k)⌋.',
    head: ['key k', 'A·k', 'frac(A·k)', '8 · frac(A·k)', 'slot h(k)'],
    rows: [
      ['7', '4.326238', '0.326238', '2.609903', '2'],
      ['15', '9.270510', '0.270510', '2.164079', '2'],
      ['23', '14.214782', '0.214782', '1.718254', '1'],
      ['31', '19.159054', '0.159054', '1.272429', '1'],
      ['39', '24.103326', '0.103326', '0.826604', '0'],
      ['47', '29.047597', '0.047597', '0.380780', '0'],
      ['55', '33.991869', '0.991869', '7.934955', '7'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The multiplicative table on the register: slots [2, 2, 1, 1, 0, 0, 7] — four distinct slots, pairs at slots 2, 1, 0, and 55 alone at slot 7. The golden-ratio constant does not cure this register; the cure was the prime modulus.',
    svg: alg54MultiplicativeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the census off the table and the figure: the seven slots are [2, 2, 1, 1, 0, 0, 7] — FOUR distinct slots, with the pairs (7, 15) at slot 2, (23, 31) at slot 1, (39, 47) at slot 0, and 55 alone at slot 7. Against part A\'s division census this is progress — four usable slots instead of one — and against the golden constant\'s reputation it is a rebuke. The mechanism is visible in the fractional-part column: since A·(7 + 8j) = 7A + 8Aj, each step of the progression advances the fractional part by frac(8·A) = 0.944272 — equivalently, backwards by 0.055728 — so the seven fracs glide 0.326238, 0.270510, 0.214782, 0.159054, 0.103326, 0.047597, and then wrap to 0.991869. Adjacent keys of the progression sample adjacent points of a gentle glide, and the golden constant\'s even spreading, which needs MANY sample points to manifest, has only seven to work with. The result is three tidy clumps and a loner.',
  },
  {
    kind: 'para',
    text: 'The lesson is the one this seat keeps buying tickets to. The golden-ratio constant is a good DEFAULT — its spreading property is real and it pays off on large, unstructured registers — but it is still ONE FIXED FUNCTION, and part A\'s warning applies to it verbatim: any fixed function can be defeated by input constructed to its arithmetic. Our register was not even adversarial; it was an ordinary progression, the most common shape in real data, and it still produced three collisions where the prime modulus of part A produced none. Honest bookkeeping says: multiplicative hashing costs one multiply instead of one divide, tolerates any m, and delivers no cure for structure. The cure has to come from somewhere else — from randomizing the function itself.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'No magic constant',
    text: 'It is tempting to read the multiplicative method as folklore does — "the golden constant fixes hashing" — and the honest census is the antidote. Slots [2, 2, 1, 1, 0, 0, 7] is a fine bill for a one-multiply method, but it is not a cure: four distinct slots, three collision pairs, on seven keys that the division method handled perfectly at m = 7. Constants spread; they do not guarantee. The only machinery in this seat that bounds collisions for ANY register is the universal family below, and its bound holds because the function is drawn at random — not because a constant is golden.',
  },
  {
    kind: 'heading',
    text: 'Universal hashing: making the randomness lawful',
  },
  {
    kind: 'para',
    text: 'Here is the disease, named precisely. A fixed hash function partitions the universe once and forever, and an input that knows the partition can pile any slot it likes — our progression register did it by accident, and an adversary does it on purpose. The cure is to move the randomness from the DATA to the FUNCTION: fix a family H of hash functions, and at setup time draw one h from H uniformly at random, committing to it only for the life of the table. The keys may be chosen by an adversary who knows H perfectly — the adversary cannot know which member was drawn. The analysis question becomes: what does a random member of H do to any FIXED set of keys? A family is called UNIVERSAL when it answers well: for every pair of distinct keys x and y, at most |H|/m members of H send them to the same slot. Equivalently, drawing h at random makes the collision probability of any fixed pair at most 1/m — no assumption about the keys\' distribution is needed, because the randomness is ours.',
  },
  {
    kind: 'equation',
    latex: 'h_{a,b}(k) = ((a \\cdot k + b) \\bmod p) \\bmod m, \\quad a \\in \\{1, \\dots, p-1\\}, \\; b \\in \\{0, \\dots, p-1\\}',
    note: 'The mod-mod family: p a prime at least as large as the universe, m the table size. It has (p−1)·p members, and it is universal — the engine verifies the bound exactly on our witness below.',
  },
  {
    kind: 'para',
    text: 'Our witness family is the smallest clean instance of that construction. Take p = 17 (prime), m = 6, and the four-key register X = [2, 5, 10, 14]. The family holds (p − 1)·p = 16 × 17 = 272 functions — one for every choice of a from 1 through 16 and b from 0 through 16 — and the engine enumerated ALL 272, every function evaluated on all four keys. No sampling, no Monte Carlo: the census below is exact, the way this chapter\'s censuses always are. The witness keys are deliberately small so the arithmetic can be checked by hand — the L2 exercises walk two members of the family digit by digit, one from each side of the census.',
  },
  {
    kind: 'example',
    title: 'Evaluating one member of the family: a = 3, b = 4 on the witness',
    steps: [
      'Take the member h with a = 3, b = 4 from the p = 17, m = 6 family, so h(k) = ((3k + 4) mod 17) mod 6, and evaluate the witness key k = 2: 3·2 + 4 = 10, then 10 mod 17 = 10, then 10 mod 6 = 4 — slot 4.',
      'Now, k = 5: 3·5 + 4 = 19, and 19 mod 17 = 2, and 2 mod 6 = 2 — slot 2; k = 10: 3·10 + 4 = 34, and 34 mod 17 = 0, and 0 mod 6 = 0 — slot 0.',
      'Now, k = 14: 3·14 + 4 = 46, and 46 mod 17 = 46 − 34 = 12, and 12 mod 6 = 0 — slot 0, the same slot as k = 10: this member collides exactly the pair (10, 14).',
      'So, the member\'s census is [4, 2, 0, 0] — one colliding pair out of the six possible pairs, which places it among the 128 one-pair functions of the family\'s histogram, safely away from the 32 two-pair functions and far from any collapse.',
    ],
    answer: 'h with a = 3, b = 4 sends the witness to slots [4, 2, 0, 0] — one colliding pair, (10, 14); a typical member of a lawful family, not a defective one.',
  },
  {
    kind: 'para',
    text: 'Now the family\'s whole bill, exactly. Across all 272 functions on the four-key witness there are 192 colliding pairs in total, so the expected number of collision pairs per function is 192/272 = 12/17 = 0.705882. The universal property demands that this expectation be at most C(4, 2)/m = 6/6 = 1, and it is — with room to spare, because the mod-mod construction undershoots its allowance: each individual pair collides in exactly 32 of the 272 functions, a probability of 32/272 = 2/17 ≈ 0.117647, comfortably under the 1/m = 1/6 ≈ 0.166667 that universality promises. The distribution has three tiers: 112 of the 272 functions produce ZERO collisions on the witness, 128 produce exactly one pair, and 32 produce two pairs. And no member of the family collapses all four keys into one slot — zero functions out of 272 manage the failure mode that m = 8 inflicted on part A\'s register without any adversary\'s help.',
  },
  {
    kind: 'figure',
    caption: 'The census of all 272 functions by collision-pair count: 112 collision-free, 128 one-pair, 32 two-pair; the expected pairs per function is 12/17 = 0.705882, under the universal bound C(4,2)/m = 1; every pair collides in exactly 32 functions.',
    svg: alg54UniversalFamilySvg(),
  },
  {
    kind: 'derivation',
    title: 'The universal property: expected pairs bounded by C(|X|, 2)/m',
    statement: 'Price the expected number of colliding pairs for a fixed key set X under a function drawn uniformly from a universal family, and verify the bound on the 272-function census.',
    steps: [
      { label: 'the pairwise probability', formula: '\\Pr[h(x) = h(y)] \\le \\frac{1}{m} \\quad \\text{for all fixed } x \\ne y', explanation: 'The definition of a universal family says at most |H|/m of its members collide a given distinct pair, so a uniform draw collides it with probability at most 1/m. On our witness the bound is tight in structure and loose in value: each of the six pairs collides in exactly 32 of 272 functions, and 32/272 = 2/17 ≈ 0.117647 sits under 1/6 ≈ 0.166667.' },
      { label: 'linearity over the pairs', formula: '\\mathbb{E}[\\text{pairs}] = \\sum_{\\{x, y\\} \\subseteq X} \\Pr[h(x) = h(y)] \\le \\binom{|X|}{2} \\Big/ m', explanation: 'The expected number of colliding pairs is the sum, over all pairs, of their collision probabilities — linearity of expectation needs no independence, which is exactly why the argument survives an adversarial choice of X. The witness has C(4, 2) = 6 pairs, each capped at 1/6.' },
      { label: 'the census verification', formula: '\\frac{12}{17} = 0.705882 \\le \\binom{4}{2}/6 = 1', explanation: 'The engine\'s exact census totals 192 colliding pairs over 272 functions, giving 192/272 = 12/17 ≈ 0.705882 — the bound holds with margin, and the margin is the construction undershooting its allowance pair by pair (2/17 against 1/6).' },
      { label: 'what it does not promise', formula: '\\text{pairs are capped; chains are not}', explanation: 'The property prices PAIRS in expectation over the family draw — it says nothing directly about the longest chain, and a specific drawn member can still collide the witness: 128 members carry one pair and 32 carry two. Occupation of the worst slot is a different census, taken in the balls-and-bins section below.' },
      { label: 'the zero-collapse fact', formula: '\\text{functions collapsing all four keys} = 0', explanation: 'Among all 272 members, none sends all four witness keys to one slot — a census fact of this family on this witness, reported exactly as enumerated. It is the family\'s most visible break with the m = 8 failure, where one fixed function achieved a seven-way pile-up without any randomization at all.' },
    ],
    result: 'For any fixed keys X, a universal family delivers E[collision pairs] ≤ C(|X|, 2)/m — verified exactly at 12/17 = 0.705882 ≤ 1 over all 272 functions, with 112 collision-free members and zero collapses.',
  },
  {
    kind: 'heading',
    text: 'Chaining: the exact census at n = 6, m = 4',
  },
  {
    kind: 'para',
    text: 'Universal hashing lawfully randomizes WHERE keys go; chaining is the discipline that lives with wherever they went. Each slot keeps a linked list — every key that hashes to slot j joins slot j\'s chain — so search cost is a walk: unsuccessful searches walk the whole chain plus the null check, successful searches stop partway. The single number governing the walks is the load factor α = n/m, which at n = 6 keys and m = 4 slots reads α = 1.5. The model is simple uniform hashing: each key lands in each slot with probability 1/4, independently of the others. And because the model is fully specified, the engine can do what this chapter always does — enumerate the ENTIRE probability space. Each of the 6 keys independently chooses one of 4 slots, so there are 4⁶ = 4096 assignments, and the census averages every statistic over all of them, exactly.',
  },
  {
    kind: 'figure',
    caption: 'The chaining census at n = 6, m = 4: a representative configuration (chains 2, 2, 2, 0 — the multiplicative witness\'s placement, not the average) beside the three exact engine numbers — 2.5 unsuccessful, 1.625 successful, 2.818359375 expected max chain.',
    svg: alg54ChainingCensusSvg(),
  },
  {
    kind: 'derivation',
    title: 'Chaining, unsuccessful: E[probes] = 1 + alpha',
    statement: 'Derive the expected probe count of an unsuccessful search under simple uniform hashing, and verify the exact census value 2.5 at n = 6, m = 4.',
    steps: [
      { label: 'what a failed walk pays', formula: '\\text{probes} = 1 + \\text{(keys in the queried chain)}', explanation: 'An unsuccessful search walks every stored key in its chain, comparing against each, and then performs the null check that ends the list — one probe per chain occupant plus one. The bill depends only on the length of the chain the query lands in.' },
      { label: 'average over the slots — an identity', formula: '\\frac{1}{m}\\sum_{j} (c_j + 1) = \\frac{n + m}{m} = 1 + \\frac{n}{m}', explanation: 'The chain lengths c_j of ANY fixed table sum to n, so the average unsuccessful cost over the m slots is (n + m)/m = 1 + α — an identity that holds for every configuration, fair or terrible. The model\'s randomness is needed only for one thing: that the QUERY lands uniformly, as it does when the query key is unknown to the table.' },
      { label: 'the uniform model supplies the mean', formula: '\\mathbb{E}[c_j] = \\frac{n}{m} = \\alpha = 1.5', explanation: 'Under simple uniform hashing each of the n keys contributes 1/m to slot j, so the expected chain length is α; at n = 6, m = 4 the load is 1.5, and the formula prices an unsuccessful search at 1 + 1.5 = 2.5 probes.' },
      { label: 'the exact census', formula: '\\text{all } 4096 \\text{ assignments} \\;\\Rightarrow\\; 2.5 \\text{ exactly}', explanation: 'The engine enumerated all 4096 assignments and averaged the probe count of an unsuccessful lookup into slot 0 over every one of them — the result is 2.5 exactly, the formula\'s value to the digit, because the identity in the second step makes the model average and the slot average coincide.' },
      { label: 'expectation, not configuration', formula: '\\mathbb{E} = 2.5 \\;\\ne\\; \\text{every table}', explanation: 'Individual assignments stray far from 2.5 — the all-in-one-slot assignment makes an unsuccessful probe cost 7 — but the census averages over the model, and the model\'s average is exactly 1 + α. That is the shape of every honest hashing claim this seat makes.' },
    ],
    result: 'E[unsuccessful probes] = 1 + α = 2.5 exactly at n = 6, m = 4 — an identity in the chain lengths, confirmed by enumerating all 4⁶ = 4096 assignments.',
  },
  {
    kind: 'derivation',
    title: 'Chaining, successful: E[probes] = 1 + (n−1)/(2m)',
    statement: 'Derive the expected probe count of a successful search under simple uniform hashing, and verify the exact census value 1.625 at n = 6, m = 4.',
    steps: [
      { label: 'what a found key pays', formula: '\\text{probes} = 1 + \\text{(chain mates stored after it)}', explanation: 'A successful search for key x walks x\'s chain from the head, comparing against the keys stored AHEAD of x — under head insertion, those are exactly the mates that were inserted after x. The bill is one plus the number of chain mates that arrived later.' },
      { label: 'the pairwise count', formula: '\\text{each of } n - 1 \\text{ others contributes } \\frac{1}{2} \\cdot \\frac{1}{m}', explanation: 'Take any other key y: it lands in x\'s slot with probability 1/m, and IF it does, the order of arrival makes it land after x half the time — so y adds 1/(2m) to x\'s expected tail. Summing over the n − 1 other keys gives (n − 1)/(2m); no independence between the keys is required, only the uniform model per key.' },
      { label: 'the exact value', formula: '1 + \\frac{5}{8} = 1.625 \\text{ exactly}', explanation: 'At n = 6, m = 4 the tail is (6 − 1)/(2·4) = 5/8 = 0.625, so the formula prices a successful search at 1.625 probes. The engine\'s census scores every key of every one of the 4096 assignments and averages — 1.625 exactly, the formula to the digit.' },
      { label: 'successful versus unsuccessful', formula: '2.5 - 1.625 = 0.875', explanation: 'The successful walk is cheaper because it stops mid-chain — on average HALF of the key\'s own chain lies behind it, so its expectation is roughly 1 + α/2 rather than 1 + α. The gap 0.875 at α = 1.5 is the honest geometry of chains, not an artifact of the witness.' },
      { label: 'what the model integrates over', formula: '\\text{assignments and arrival orders}', explanation: 'The census holds the register\'s insertion order fixed and lets the model randomize slots; the 1/(2m) half-factor does the work of averaging over arrival orders analytically. The exact number 1.625 is therefore the model\'s full bill, not one table\'s — the representative configuration in the figure, whose per-key cost is 1.5, sits below it honestly.' },
    ],
    result: 'E[successful probes] = 1 + (n − 1)/(2m) = 1.625 exactly at n = 6, m = 4 — half the chain behind the key on average, verified over all 4⁶ = 4096 assignments.',
  },
  {
    kind: 'para',
    text: 'The third number in the census is the one to respect. E[max chain length] = 2.818359375 averages the LONGEST chain over all 4096 assignments — and it is the fragile statistic, the one whose behavior is governed by the tail rather than the mean. The representative configuration drawn in the figure has max chain 2, below the expectation, while other assignments reach 4, 5, even 7; the average lands at 2.818359375. Notice also what the figure\'s note says about the identity: for THAT configuration the slot-averaged unsuccessful cost is (3 + 3 + 3 + 1)/4 = 2.5 — the identity (n + m)/m at work — which equals the model\'s expectation even though the configuration itself is not average. The unsuccessful number is robust because it is an identity in the loads; the max-chain number is delicate because it is a tail. That fragility is the subject of the last section.',
  },
  {
    kind: 'heading',
    text: 'Balls into bins: the max load and the glacial frame',
  },
  {
    kind: 'para',
    text: 'Strip chaining down to its skeleton and the classical occupancy problem appears: throw n balls into m bins uniformly at random and ask how crowded the WORST bin gets. The balls are keys, the bins are slots, and the max load is the longest chain — the number that determines the worst probe count a real table will suffer. The balanced look of α = 1 is deceiving, because the max load is not the average load. Our exact witness: n = m = 6, all 6⁶ = 46,656 assignments enumerated by the engine, E[max load] = 2.408179012. Six balls, six bins, perfectly balanced load — and the fullest bin still averages more than 2 occupants. Occupancy is the price the worst slot pays for everyone else\'s comfort, and it is charged even at the fairest load.',
  },
  {
    kind: 'derivation',
    title: 'The occupancy frame: E[max load] = Θ(lg n / lg lg n)',
    statement: 'Sketch why the expected maximum load grows like lg n over lg lg n, verify the exact witness 2.408179012 at n = m = 6, and sample the frame at the three pinned sizes against the comparison floor.',
    steps: [
      { label: 'the tail of one bin', formula: '\\Pr[\\text{one bin holds at least } t] \\le \\binom{n}{t} \\Big/ \\underbrace{m \\cdot m \\cdots m}_{t \\text{ factors}}', explanation: 'A fixed set of t balls lands together in one bin with probability (1/m) raised to t, and there are C(n, t) such sets — the union bound prices one bin\'s tail. At balanced load the tail thins rapidly in t, because each extra occupant divides the probability by another factor of m over roughly t.' },
      { label: 'the union bound and the saddle', formula: 't_{\\text{saddle}} \\approx \\frac{\\lg n}{\\lg \\lg n}', explanation: 'Requiring the union bound to die across all m bins solves to the saddle point t with m·(en/m) raised to t below 1 — the classical balls-and-bins analysis, which locates the fullest bin near lg n divided by lg lg n. The double logarithm in the denominator is the tail\'s signature: the max load grows far slower than lg n itself.' },
      { label: 'the exact witness', formula: 'n = m = 6, \\; \\text{all } 46656 \\text{ assignments} \\;\\Rightarrow\\; \\mathbb{E}[\\max] = 2.408179012', explanation: 'The engine enumerated all 46,656 assignments of six balls to six bins and averaged the maximum load — 2.408179012, the frame\'s small-scale anchor. Even at α = 1 the expected longest chain exceeds 2, which is why the census matters: intuition anchored on the mean load would have guessed 1.' },
      { label: 'the sampled frame', formula: '\\text{sampled: } 3.004472, \\; 4.610671, \\; 6.105410', explanation: 'The frame lg n / lg lg n reads 3.004472 at n = 1000, 4.610671 at n = 10⁶, and 6.105410 at n = 10⁹ — each thousandfold increase in n buys only about 1.5 more probes in the worst slot, against a comparison floor that climbs 10, 20, 30. Glacial is the honest adjective: the expected max load would still be single-digit when the table holds a billion keys.' },
      { label: 'what the frame is not', formula: '\\text{an expectation over the model}', explanation: 'The frame prices the AVERAGE longest chain under uniform hashing — not a guarantee for any fixed table, and not a defense against a fixed function defeated by structure: part A\'s register at m = 8 had a max load of 7 on seven keys. Guarantee-shaped thinking belongs to the balanced trees of seats 5.1 through 5.3; hashing pays in expectation and says so.' },
    ],
    result: 'E[max load] = Θ(lg n / lg lg n) — exact witness 2.408179012 at n = m = 6; sampled frame 3.004472 at n = 1000, 4.610671 at 10⁶, 6.105410 at 10⁹, against guaranteed floors of 10, 20, 30.',
  },
  {
    kind: 'figure',
    caption: 'The max-load census: the exact point 2.408179012 at n = m = 6, then the frame lg n / lg lg n sampled at 3.004472 (n = 1000), 4.610671 (10⁶), 6.105410 (10⁹) — against the guaranteed comparison floors 10, 20, 30 (lg(1001) = 9.967226 at n = 1000).',
    svg: alg54MaxLoadChartSvg(),
  },
  {
    kind: 'para',
    text: 'Read the chart as two laws diverging. The blue line is the comparison floor — the decision-tree price that seats 5.1 through 5.3 paid and that NO comparison machine can duck: about 10 comparisons at a thousand keys (lg(1001) = 9.967226), about 20 at a million, about 30 at a billion, tripling as n grows a billionfold. The green line is the occupancy frame: 3.004472 at a thousand keys, 4.610671 at a million, 6.105410 at a billion — each thousandfold increase in n buys roughly 1.5 probes, because lg lg n barely moves. The gap between the lines is the randomized advantage, and it widens without bound; at a billion keys the worst slot expects about 6 probes while a perfect comparison machine needs 30. But the chart\'s caption says what the green line is: an EXPECTATION over the model, earned by a hash family and a random draw, not a promise any fixed table can bank.',
  },
  {
    kind: 'para',
    text: 'One last census ties the seat to a birthday party. Throw 23 keys at 365 slots — the birthday setting — and the expected number of COLLIDING PAIRS is 23 × 22/(2 × 365) = 0.693151, already past half a pair before the keys are a twentieth of the slots. That expected-pairs number is what the engine pins, and it is the right currency for the same reason the universal family\'s census was: pairs, not per-key failure rates, are what collisions cost a table. (The classic probability that at least two of the 23 share a birthday is a different statistic, about a coin flip; our discipline quotes only engine-verified numbers, and that probability is not in this seat\'s engine.) The lesson stands on its own: at m = 365 and n = 23 the load is 0.063, nearly empty by the α = n/m arithmetic — and still the expected pair count clears one half. Collisions arrive early; the machinery of this seat is what makes their arrival predictable.',
  },
  {
    kind: 'formula',
    name: 'Chaining, unsuccessful search',
    latex: '\\mathbb{E}[\\text{probes}] = 1 + \\alpha',
    note: 'One probe per chain occupant plus the null check. An identity in the loads — (n + m)/m averaged over slots — verified exactly at 2.5 for n = 6, m = 4 over all 4⁶ = 4096 assignments.',
  },
  {
    kind: 'formula',
    name: 'Chaining, successful search',
    latex: '\\mathbb{E}[\\text{probes}] = 1 + \\frac{n - 1}{2m}',
    note: 'Each other key adds 1/(2m) to the expected tail; exactly 1.625 at n = 6, m = 4. Half of the key\'s own chain lies behind it, on average.',
  },
  {
    kind: 'formula',
    name: 'The occupancy frame',
    latex: '\\mathbb{E}[\\max \\text{ load}] = \\Theta\\!\\left( \\frac{\\lg n}{\\lg \\lg n} \\right)',
    note: 'The worst slot\'s expected burden. Exact witness 2.408179012 at n = m = 6; sampled 3.004472 at 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ — glacial growth, expectation not guarantee.',
  },
  {
    kind: 'para',
    text: 'Part B is done, and the probabilistic spine is complete: a fixed function priced and found defeatable, a universal family enumerated and found lawful, chaining\'s two walk expectations derived and confirmed to the digit, and the occupancy frame anchored at an exact witness. What remains is to assemble the ledger. Part C puts the EXPECTED numbers and the GUARANTEED numbers side by side at the same table sizes, draws the honest conclusion about what hashing buys and what it cannot, and then walks the full exercise ladder — twelve of them, from mod reads to the universal-bound essay — before the chapter closes.',
  },
]

// ---------------------------------------------------------------------------
// seat 54 part part-alg54-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.4 'Hashing as a Randomized     */
/*  Analysis' — part C: the honest model census (expected vs            */
/*  guaranteed, the adversarial price), the check-yourself quiz (key    */
/*  [1,3,4,2,0]), the twelve-exercise ladder (4 L1 + 4 L2 + 4 L3) with  */
/*  two solution figures (the m = 7 division walk strip and the h(3,0)  */
/*  universal evaluation strip), and the chapter close.                 */
/* ------------------------------------------------------------------ */

/* Solution figure — the division walk at m = 7 across the register:
   each key as q·7 + r, one slot per key, the perfect spread. */
function alg54DivisionWalkSvg(): string {
  let art = ''
  const rows: Array<[string, string, string]> = [
    ['7', '7 = 1·7 + 0', 'slot 0'],
    ['15', '15 = 2·7 + 1', 'slot 1'],
    ['23', '23 = 3·7 + 2', 'slot 2'],
    ['31', '31 = 4·7 + 3', 'slot 3'],
    ['39', '39 = 5·7 + 4', 'slot 4'],
    ['47', '47 = 6·7 + 5', 'slot 5'],
    ['55', '55 = 7·7 + 6', 'slot 6'],
  ]
  rows.forEach((r, i) => {
    const y = 56 + i * 38
    art += `<rect x="50" y="${y}" width="60" height="28" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="80" y="${y + 19}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${r[0]}</text>`
    art += `<text x="128" y="${y + 19}" font-size="12.5" font-weight="600" fill="#334155">${r[1]}</text>`
    art += `<line x1="300" y1="${y + 14}" x2="352" y2="${y + 14}" stroke="#059669" stroke-width="1.8"/>`
    art += `<polygon points="352,${y + 9} 362,${y + 14} 352,${y + 19}" fill="#059669"/>`
    art += `<rect x="372" y="${y}" width="92" height="28" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
    art += `<text x="418" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">${r[2]}</text>`
  })
  art += `<rect x="560" y="56" width="280" height="164" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`
  art += `<text x="700" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">THE CENSUS</text>`
  art += `<text x="700" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">7 keys → 7 slots</text>`
  art += `<text x="700" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">0 collisions</text>`
  art += `<text x="700" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">remainders 0, 1, 2, 3, 4, 5, 6 —</text>`
  art += `<text x="700" y="188" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">the prime-table law, priced</text>`
  art += `<rect x="50" y="336" width="790" height="46" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="445" y="356" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">the step obeys 8 ≡ 1 (mod 7) — each successive key advances exactly one slot</text>`
  art += `<text x="445" y="374" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">7, 15, 23, 31, 39, 47, 55 walk slots 0 through 6 in order: the same keys that piled at m = 8 fill cleanly here</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 400" role="img" aria-label="The division walk at the prime modulus m equals 7 across the register 7, 15, 23, 31, 39, 47, 55. Each row writes one key as quotient times 7 plus remainder: 7 equals 1 times 7 plus 0 into slot 0, 15 equals 2 times 7 plus 1 into slot 1, 23 equals 3 times 7 plus 2 into slot 2, 31 equals 4 times 7 plus 3 into slot 3, 39 equals 5 times 7 plus 4 into slot 4, 47 equals 6 times 7 plus 5 into slot 5, and 55 equals 7 times 7 plus 6 into slot 6. The census box records 7 keys into 7 slots with zero collisions, and the bottom strip explains that the step 8 is congruent to 1 modulo 7, so each successive key advances exactly one slot." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="880" height="400" fill="#ffffff"/>
  <text x="440" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DIVISION WALK AT m = 7 — SEVEN KEYS, SEVEN SLOTS</text>
  ${art}
</svg>`
}

/* Solution figure — the h(3,0) evaluation strip on the witness keys
   [2, 5, 10, 14]: the mod-mod machine step by step, zero collisions. */
function alg54UniversalEvalSvg(): string {
  let art = ''
  const cols: Array<[string, string, string, string, string]> = [
    ['k = 2', '3k + b = 6', 'mod 17 → 6', 'mod 6 → 0', 'slot 0'],
    ['k = 5', '3k + b = 15', 'mod 17 → 15', 'mod 6 → 3', 'slot 3'],
    ['k = 10', '3k + b = 30', 'mod 17 → 13', 'mod 6 → 1', 'slot 1'],
    ['k = 14', '3k + b = 42', 'mod 17 → 8', 'mod 6 → 2', 'slot 2'],
  ]
  cols.forEach((c, i) => {
    const x = 60 + i * 200
    art += `<rect x="${x}" y="52" width="180" height="212" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`
    art += `<rect x="${x + 30}" y="66" width="120" height="30" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="${x + 90}" y="86" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${c[0]}</text>`
    art += `<text x="${x + 90}" y="126" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">${c[1]}</text>`
    art += `<text x="${x + 90}" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">${c[2]}</text>`
    art += `<text x="${x + 90}" y="186" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">${c[3]}</text>`
    art += `<rect x="${x + 40}" y="204" width="100" height="30" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
    art += `<text x="${x + 90}" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">${c[4]}</text>`
  })
  art += `<rect x="60" y="286" width="760" height="44" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>`
  art += `<text x="440" y="305" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">slots [0, 3, 1, 2] — all four distinct: ZERO collisions on the witness</text>`
  art += `<text x="440" y="322" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">one of the 112 collision-free members of the 272-function family (p = 17, m = 6)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 350" role="img" aria-label="The universal evaluation strip for the family member with a equals 3 and b equals 0, on the witness keys 2, 5, 10 and 14 with p equals 17 and m equals 6. Column one: k equals 2 gives 3k plus b equals 6, then 6 modulo 17 equals 6, then 6 modulo 6 equals 0, into slot 0. Column two: k equals 5 gives 15, then 15 modulo 17 equals 15, then 15 modulo 6 equals 3, into slot 3. Column three: k equals 10 gives 30, then 30 modulo 17 equals 13, then 13 modulo 6 equals 1, into slot 1. Column four: k equals 14 gives 42, then 42 modulo 17 equals 8, then 8 modulo 6 equals 2, into slot 2. The strip below totals slots 0, 3, 1, 2, all four distinct — zero collisions, one of the 112 collision-free members of the 272-function family." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="880" height="350" fill="#ffffff"/>
  <text x="440" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">EVALUATING h(3, 0) ON THE WITNESS — a = 3, b = 0, p = 17, m = 6</text>
  ${art}
</svg>`
}

export const blocks54c: Block[] = [
  {
    kind: 'heading',
    text: 'The honest model census: expectation versus guarantee',
  },
  {
    kind: 'para',
    text: 'Everything the seat has priced now goes into one ledger, because the seat\'s final claim is a COMPARISON of models. On the expectation side sit the numbers this seat derived and the engine verified: chaining\'s 2.5 unsuccessful and 1.625 successful probes at n = 6, m = 4; the universal family\'s 12/17 = 0.705882 expected collision pairs, lawful for any register; the occupancy witness 2.408179012 at n = m = 6 and the frame it anchors. On the guarantee side sits one number family: the comparison floor $\\lceil \\lg(n+1) \\rceil$ — 10 at n = 1000 (lg(1001) = 9.967226), about 20 at 10⁶, about 30 at 10⁹ — the price seats 5.1 through 5.3 paid on every query, adversarial or friendly, no assumptions required. The table puts the two models at the same three sizes so the gap can be read without adjectives.',
  },
  {
    kind: 'table',
    caption: 'The ledger at three sizes: the sampled occupancy frame (an expectation) against the comparison floor (a guarantee).',
    head: ['n', 'E[max load] — sampled frame (expected)', 'comparison floor ⌈lg(n+1)⌉ (guaranteed)'],
    rows: [
      ['1000', '3.004472', '10 — lg(1001) = 9.967226'],
      ['10⁶', '4.610671', '20'],
      ['10⁹', '6.105410', '30'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the ledger as a price list, not a winner announcement. The expected column is cheaper at every size — about 3 probes against 10 comparisons at a thousand keys, about 6 against 30 at a billion — and the gap widens as n grows, because the frame\'s growth is glacial while the floor grows with lg n. But the two columns are not the same KIND of number. The frame is an average over a randomization: it is true of the model, and no particular table is promised anything. The floor is a certificate: some input forces it, and every input pays at most it. Hashing\'s O(1) is EXPECTED under the randomization; the comparison floor is GUARANTEED. That sentence, priced in six numbers, is the seat\'s whole contribution to the chapter.',
  },
  {
    kind: 'para',
    text: 'And the expectation has a price tag of its own, which is the honest way to say what hashing costs. The randomization must be LAWFUL — a hash family and a random draw, not a fixed function, because a fixed function can be defeated by a worst-case input constructed to its arithmetic (part A\'s register did it to m = 8 by accident; an adversary does it on purpose). Universal hashing is the randomized cure: drawing a and b at random from the p = 17, m = 6 family defeats ANY fixed register, with an expected collision bill of at most one pair per pair of keys — C(4, 2)/m = 1 on the four-key witness, realized as 12/17 = 0.705882 in the engine\'s census. The engineer\'s choice is therefore between two priced contracts: a guarantee that never varies, and an expectation that is cheaper on average but must be defended by keeping the randomization honest — fresh draws, a real family, and a load factor the table actually maintains.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'What the O(1) does not promise',
    text: 'An expected 2.5 probes is not a promise of 2.5 probes. A single unlucky draw of the family can hand the witness a two-pair member (32 of the 272 do); a single unlucky assignment can stack the max chain to 7; and a fixed function is defeatable outright by structure. If the application cannot tolerate a tail — hard latency deadlines, adversarial clients, audit trails — the balanced trees of seats 5.1 through 5.3 remain the right machinery, precisely because their lg(n+1)-shaped bills are certificates. Hashing buys the expected column because the application can afford to average. That is the whole trade, and now it is priced.',
  },
  {
    kind: 'para',
    text: 'The check yourself below probes the seat\'s pinned numbers; the exercises then walk every census on our own registers — the division walks at m = 8 and m = 7, the multiplicative evaluation, two members of the universal family evaluated digit by digit, the chaining expectations reconciled against the 4096-assignment census, the birthday pairs, and the three essays that assemble the universal bound, the adversarial argument, and the expected-versus-guaranteed ledger. Two of the exercises carry solution figures — the division walk strip and the universal evaluation strip — because these two walks are the ones the seat most wants you to be able to run by hand. Answer from the machines, not from memory: every number here is reachable by a walk you have already done once.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The division method h(k) = k mod 8 on the progression register [7, 15, 23, 31, 39, 47, 55] sends the seven keys where?',
        options: [
          'they spread evenly across slots 0 through 6',
          'every key lands in slot 7 — each key is 7 plus a multiple of 8, so all share the remainder 7',
          'they collapse into slot 0, since 8 divides every step of the progression',
          'four distinct slots with three pairs, exactly as the multiplicative method does',
          'each key lands in the slot numbered by its quotient',
        ],
        answer: 1,
        explain: 'Each register key has the form k = 7 + 8j, and 8j mod 8 = 0, so k mod 8 = 7 for all seven keys — the engine\'s seven-way collision, six slots left empty. Option 2 misreads the remainder (8 divides the STEP, not the key, and 7 survives the mod); option 4 keeps the quotient, which the method discards; the spread across 0 through 6 is the m = 7 cure, and the four-distinct-slot census belongs to the multiplicative method.',
      },
      {
        q: 'The multiplicative method with A = (√5 − 1)/2 = 0.6180339887498949 and m = 8 on the same register produces which census?',
        options: [
          'a perfect spread — one key per slot, like the prime modulus m = 7',
          'a seven-way collapse into one slot, inheriting the division method\'s failure',
          'six distinct slots with a single pair',
          'four distinct slots — [2, 2, 1, 1, 0, 0, 7], with pairs at slots 2, 1 and 0 and 55 alone at slot 7',
          'seven distinct slots — the golden-ratio constant never collides',
        ],
        answer: 3,
        explain: 'The engine\'s walk gives slots [2, 2, 1, 1, 0, 0, 7]: four distinct slots, three pairs, 55 alone at slot 7 — the honest census of part B. Option 0 awards the m = 7 cure to the wrong method; option 1 overstates the damage; option 4 is the folklore the census exists to correct — the golden constant spreads well on average and cures no fixed register.',
      },
      {
        q: 'Over ALL 272 functions of the universal family (p = 17, m = 6) on the witness keys [2, 5, 10, 14], what does the engine census record?',
        options: [
          'every function collides exactly one pair, making the expectation exactly 1',
          'no function collides — all 272 members are collision-free',
          'the expected pairs per function is 272/6 ≈ 45.33',
          'the family is universal only if every member is collision-free',
          'expected pairs per function = 12/17 = 0.705882, under the bound C(4,2)/m = 1; 112 of the 272 functions are collision-free and none collapses all four keys',
        ],
        answer: 4,
        explain: 'The census is exact, not sampled: 192 colliding pairs across 272 functions give 12/17 = 0.705882, the universal property verified with margin; the tiers are 112 collision-free, 128 one-pair, 32 two-pair, and zero collapses. Option 0 mistakes the BOUND 1 for the expectation; option 1 overcounts the collision-free tier; option 2 divides the family size by m for no probabilistic reason; option 3 invents a definition — universality caps the average, it does not demand perfection of every member.',
      },
      {
        q: 'Under simple uniform hashing with load factor α = n/m, the expected probe count for an UNSUCCESSFUL search under chaining is:',
        options: [
          'α alone — the null check costs nothing',
          '1 + α/2 — the same bill as a successful search',
          '1 + α — one probe per chain occupant plus the null check, with expected chain length α',
          'lg α — long chains are searched by halving',
          '2α − 1 — twice the load less the initial probe',
        ],
        answer: 2,
        explain: 'An unsuccessful walk pays one probe per stored key in its chain plus the final null check, and the expected chain length is α — so 1 + α, exactly 2.5 at n = 6, m = 4 across all 4⁶ = 4096 assignments. Option 1 quotes the SUCCESSFUL formula 1 + (n − 1)/(2m) ≈ 1 + α/2, which is cheaper because a found key stops mid-chain; unsuccessful searches cannot stop early, and chains are walked link by link, not halved.',
      },
      {
        q: 'At n = 10⁹ keys in m = 10⁹ slots, the occupancy frame prices the expected max load at 6.105410 while the comparison floor stands near 30 comparisons. What is the honest reading?',
        options: [
          'hashing expects about 6 probes in its worst slot against a guaranteed floor of about 30 — a real advantage, priced as an expectation over the model rather than a guarantee',
          'hashing beats comparisons in the worst case for every table',
          'the max load is exactly 6 in every balanced table',
          'the comparison floor falls to about 6 once the table is large enough',
          'the two numbers measure the same statistic, so the advantage is rounding error',
        ],
        answer: 0,
        explain: 'The frame E[max load] = Θ(lg n / lg lg n) is an expectation under simple uniform hashing — the sampled 6.105410 at 10⁹ averages over assignments — while the floor lg(n+1) ≈ 30 is a certificate no comparison machine can duck. Option 1 promotes the expectation to a worst-case win, which the tail forbids; option 3 demotes the floor, which no input can lower; option 2 confuses an expected maximum with a per-table constant; option 4 ignores that the two lines belong to different models entirely.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises: walk the censuses, price the expectations',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Read the division-method slots at m = 8 for the first three register keys: compute k mod 8 for k = 7, 15 and 23, and state the census the three remainders reveal.',
            solution: [
              'Take the three keys one at a time: 7 mod 8 = 7, because 7 = 0 × 8 + 7; 15 mod 8 = 7, because 15 = 1 × 8 + 7; 23 mod 8 = 7, because 23 = 2 × 8 + 7.',
              'Now, name the pattern: each key is 7 plus a multiple of the modulus, and 8j mod 8 = 0 for every j, so the remainder is pinned at 7 no matter how the quotient climbs.',
              'Hence the census: three divisions, three remainders of 7 — slot 7 holds all three, and the remaining register keys 31, 39, 47 and 55 continue the same pattern to the engine\'s full seven-way collision.',
            ],
            answer: '7, 7 and 7 — all three land in slot 7; the progression shares its remainder with the modulus.',
          },
          {
            q: 'Compute the load factor and the expected unsuccessful probe count for chaining at n = 7 keys in m = 7 slots, and again at n = 6 in m = 4.',
            solution: [
              'Take the definition α = n/m and read the first table: at n = 7, m = 7 the load is α = 7/7 = 1, the perfectly balanced table.',
              'Now, price the failed walk at 1 + α = 1 + 1 = 2 probes — one probe per expected chain occupant plus the final null check.',
              'Now, the second table: at n = 6, m = 4 the load is α = 6/4 = 1.5, so the expectation reads 1 + 1.5 = 2.5 — the engine\'s exact census over all 4⁶ = 4096 assignments, to the digit.',
              'Hence the pair of loads teaches one lesson from both sides: even the balanced α = 1 table averages 2 probes per failed lookup, and the crowded α = 1.5 table pays 2.5.',
            ],
            answer: 'α = 1 and 2 expected probes; α = 1.5 and 2.5 expected probes — the census value 2.5 confirmed exactly.',
          },
          {
            q: 'Verify the multiplicative slot for the register\'s last key by hand: with A = 0.6180339887498949 and m = 8, compute h(55) step by step.',
            solution: [
              'Take the product first: A × 55 = 0.6180339887498949 × 55 = 33.991869381244220, whose integer part 33 is discarded without ceremony.',
              'Now, keep the fractional part: frac(A·55) = 0.991869381244220 — a value that hugs 1 without ever reaching it, the golden-ratio constant\'s signature on this key.',
              'So, scale by the table size: 8 × 0.991869381244220 = 7.934955049953760, and floor it: h(55) = 7.',
              'Hence the engine\'s census closes its last entry: 55 alone occupies slot 7 while its six progression mates fill slots 2, 2, 1, 1, 0 and 0 — the honest four-distinct-slot bill [2, 2, 1, 1, 0, 0, 7].',
            ],
            answer: 'h(55) = ⌊8 × 0.991869381244220⌋ = ⌊7.934955049953760⌋ = 7.',
          },
          {
            q: 'State the size of the universal family built on p = 17 and m = 6, and read what universality promises about any ONE fixed pair of distinct keys.',
            solution: [
              'Take the family\'s construction: a member is indexed by a from 1 through p − 1 and b from 0 through p − 1, so the count is (p − 1) × p = 16 × 17 = 272 functions.',
              'Now, read the universal promise: for every fixed pair of distinct keys x and y, at most |H|/m members collide them — a collision probability of at most 1/6 under a uniform draw, whatever the keys happen to be.',
              'Hence the census measure: on the witness [2, 5, 10, 14] each of the six pairs collides in exactly 32 of the 272 functions — a probability of 32/272 = 2/17 ≈ 0.117647, under the promised 1/6 ≈ 0.166667 with room to spare.',
            ],
            answer: '272 functions; any fixed pair collides with probability at most 1/6 — the census reads 2/17 ≈ 0.117647 per pair.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the division method at the prime modulus m = 7 across the whole register [7, 15, 23, 31, 39, 47, 55], writing each key as q·7 + r, and confirm the cure. The solution figure is the division walk strip.',
            solution: [
              'Take the keys in order and divide by 7: 7 = 1·7 + 0, 15 = 2·7 + 1, 23 = 3·7 + 2 — the quotients climb and the remainders advance by exactly one each time.',
              'Now, continue the walk: 31 = 4·7 + 3, 39 = 5·7 + 4, 47 = 6·7 + 5, and 55 = 7·7 + 6 — seven keys, seven distinct remainders 0 through 6.',
              'So, the census is a perfect spread: every slot receives exactly one key and zero collisions occur, because the register\'s step obeys 8 ≡ 1 (mod 7) and each successive key advances exactly one slot around the table.',
              'Hence the prime-table law, priced on our own register: the same keys that piled seven-deep at m = 8 fill the table cleanly at the prime m = 7 — the cure was never the constant, it was the modulus.',
            ],
            answer: 'slots 0, 1, 2, 3, 4, 5, 6 — one key each, zero collisions at m = 7.',
            figures: [
              {
                caption: 'The division walk strip at m = 7: each register key as q·7 + r, the remainders 0 through 6, and the census 7 keys into 7 slots with zero collisions.',
                svg: alg54DivisionWalkSvg(),
              },
            ],
          },
          {
            q: 'Evaluate the family member h with a = 3, b = 0 on the witness keys [2, 5, 10, 14] — h(k) = ((3k + 0) mod 17) mod 6 — and classify the member within the 272-function census. The solution figure is the evaluation strip.',
            solution: [
              'Take the four keys through the mod-mod machine: k = 2 gives 3·2 = 6, then 6 mod 17 = 6, then 6 mod 6 = 0 — slot 0.',
              'Now, k = 5: 3·5 = 15, then 15 mod 17 = 15, then 15 mod 6 = 3 — slot 3; k = 10: 3·10 = 30, then 30 mod 17 = 13, then 13 mod 6 = 1 — slot 1.',
              'Now, k = 14: 3·14 = 42, then 42 mod 17 = 42 − 34 = 8, then 8 mod 6 = 2 — slot 2, completing the slot list [0, 3, 1, 2].',
              'So, all four slots are distinct — this member produces ZERO collisions on the witness, placing it among the 112 collision-free functions of the census, in contrast to the one-pair member with a = 3, b = 4 walked in part B.',
              'Hence the classification lesson: both members are lawful — the family bounds the AVERAGE at 12/17 = 0.705882 pairs per function, while individual members range over the 112 collision-free, the 128 one-pair and the 32 two-pair, and none collapses the witness.',
            ],
            answer: 'slots [0, 3, 1, 2] — zero collisions; one of the 112 collision-free members of the 272.',
            figures: [
              {
                caption: 'The evaluation strip for h(3, 0): the mod-mod machine on [2, 5, 10, 14], slots [0, 3, 1, 2], all distinct — a collision-free member.',
                svg: alg54UniversalEvalSvg(),
              },
            ],
          },
          {
            q: 'From the two chaining formulas, compute E[unsuccessful] and E[successful] at n = 6, m = 4, and reconcile both with the exact census over the 4⁶ = 4096 assignments.',
            solution: [
              'Take the unsuccessful formula first: 1 + α with α = 6/4 = 1.5 gives 2.5 probes, and the slot-average identity (n + m)/m = 10/4 confirms the same number from the loads themselves.',
              'Now, the successful formula: 1 + (n − 1)/(2m) = 1 + 5/8 = 1.625, each of the five other keys contributing 1/(2m) to the searched key\'s expected tail.',
              'So, reconcile with the engine: the census over all 4096 assignments averages every failed walk and every found key\'s walk and returns 2.5 and 1.625 — the two formulas to the digit.',
              'Hence the reading: the unsuccessful number is an identity in the loads and holds for every table; the successful number rests on the half-factor that models arrival order — and both are model averages, not promises about any single configuration.',
            ],
            answer: '2.5 unsuccessful and 1.625 successful — both matched exactly by the 4096-assignment census.',
          },
          {
            q: 'Compute the expected number of colliding pairs when 23 keys are hashed against 365 slots, and state precisely what quantity the engine pins.',
            solution: [
              'Take the pairs currency: 23 keys form C(23, 2) = 23 × 22/2 = 253 pairs, and under uniform hashing each fixed pair collides with probability 1/365.',
              'Now, multiply: the expected colliding pairs are 253 × (1/365) = 23 × 22/(2 × 365) = 0.693151 — the engine\'s pinned value, computed by linearity of expectation alone.',
              'So, read the magnitude honestly: at a load α = 23/365 ≈ 0.063 the table is nearly empty by the load-factor arithmetic, yet the expected pair count already clears one half — pairs multiply quadratically in n while slots grow linearly, so collisions arrive early.',
              'Hence the discipline: what the engine pins is the EXPECTED-PAIRS quantity 0.693151; the classic probability that some pair shares a birthday is a different statistic outside this seat\'s engine, and the census quotes only what the engine verifies.',
            ],
            answer: '0.693151 expected colliding pairs — the expected-pairs quantity is the pinned, quotable census.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the universal bound E[collision pairs for a fixed key set X] ≤ C(|X|, 2)/m, and verify it on the 272-function census of the p = 17, m = 6 family.',
            solution: [
              'Take the definition of universality as the single hypothesis: for every fixed pair of distinct keys x and y, at most |H|/m members of the family send them to the same slot, so a uniformly drawn h collides that pair with probability at most 1/m.',
              'Now, sum over the pairs: the number of colliding pairs is a sum of indicator variables, one per unordered pair in X, and linearity of expectation — which requires no independence whatever — prices the total at most C(|X|, 2) × (1/m).',
              'Now, verify on the census: X = [2, 5, 10, 14] has C(4, 2) = 6 pairs, so the bound reads E[pairs] ≤ 6/6 = 1, and the engine\'s exact enumeration returns 192/272 = 12/17 = 0.705882 — under the bound, the margin coming from the per-pair probability 2/17 sitting below its 1/6 allowance.',
              'Hence the essay\'s point: the argument consumes only the pairwise definition — no independence between keys, no assumption about the key distribution, no structure in X — which is precisely why an adversarial register inherits the same bound while a fixed function inherits none.',
            ],
            answer: 'E[pairs] ≤ C(|X|, 2)/m by definition plus linearity; the census verifies 12/17 = 0.705882 ≤ 1 on all 272 functions.',
          },
          {
            q: 'Argue why any ONE fixed hash function must eventually be defeated, and how drawing (a, b) at random from the universal family cures the defeat for ANY fixed register.',
            solution: [
              'Take the fixed function as a public partition: once h is committed, the universe U is carved into m fixed classes, and a worst-case register can be CONSTRUCTED that piles any chosen slot — our progression register achieved a seven-way pile-up at m = 8 without even trying, because its step shared the modulus.',
              'Now, the adversary\'s power is the point: knowing h, the adversary performs the same arithmetic we did and supplies exactly the keys that share a slot; no cleverness in the constant or the modulus removes this, it only relocates the weakness.',
              'Now, the cure\'s mechanism: drawing a from 1 through 16 and b from 0 through 16 uniformly at random makes the FUNCTION the random variable, and the universal property caps the collision probability of any fixed pair at 1/6 — the adversary may know the family perfectly and still cannot know the draw.',
              'So, the defeat is priced, not eliminated: against any fixed register the expected collision bill is at most one pair per pair of keys — C(4, 2)/m = 1 on the four-key witness, realized as 12/17 = 0.705882 in the engine\'s census — and a fresh draw re-randomizes the table whenever the input distribution shifts.',
              'Hence the honest summary: fixed functions are defeated by structure, universal families tax the structure at a bounded expected rate, and the tax — expected pairs under 1 per pair of keys — is the price of lawful randomness.',
            ],
            answer: 'A fixed h can be adversarially piled; a random (a, b) draw caps ANY fixed register at expected pairs ≤ C(|X|, 2)/m — 12/17 = 0.705882 on the witness.',
          },
          {
            q: 'Assemble the honest model census at n = 1000, n = 10⁶ and n = 10⁹: the sampled occupancy frame against the comparison floor, and state exactly what each number warrants.',
            solution: [
              'Take the frame\'s sampled values first: E[max load] = lg n / lg lg n reads 3.004472 at n = 1000, 4.610671 at n = 10⁶, and 6.105410 at n = 10⁹ — the expected worst-slot burden under simple uniform hashing, anchored by the exact witness 2.408179012 at n = m = 6.',
              'Now, the floor\'s values at the same sizes: the comparison machines of seats 5.1 through 5.3 pay ⌈lg(n+1)⌉ — 10 at n = 1000 with lg(1001) = 9.967226, about 20 at 10⁶, about 30 at 10⁹ — and that floor is GUARANTEED, which is its whole virtue and its whole price.',
              'So, price the gap: each thousandfold growth in n adds about 1.5 probes to the frame while adding 10 comparisons to the floor — the randomized advantage widens without bound, from roughly 7 comparisons at a thousand keys to roughly 24 at a billion.',
              'Hence the warrants: the frame warrants an EXPECTATION — a correct average over the model that no single table is promised; the floor warrants a GUARANTEE — paid on every query, adversarial or friendly. The honest engineer chooses the model of risk the application can afford, and the ledger makes the choice a priced one.',
            ],
            answer: 'frame 3.004472 / 4.610671 / 6.105410 expected against floors 10 / 20 / 30 guaranteed — expectation versus guarantee, priced at three sizes.',
          },
          {
            q: 'From the exact witness E[max load] = 2.408179012 at n = m = 6, explain the occupancy frame Θ(lg n / lg lg n): why the max load outruns the mean, why its growth is glacial, and what the frame is not.',
            solution: [
              'Take the witness as the anchor: six balls in six bins, over all 6⁶ = 46,656 assignments, average a maximum load of 2.408179012 — more than twice the mean load of 1 — because the maximum is a tail statistic: some slot must be last, and the last slot is usually crowded.',
              'Now, the tail mechanism: a bin collects t specified balls with probability (1/m) per ball, C(n, t) candidate sets bid for the event, and the union bound thins the tail rapidly in t — the classical balls-and-bins analysis locates the fullest bin near the saddle t ≈ lg n / lg lg n.',
              'So, sample the frame across the pinned sizes: 3.004472 at n = 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ — each thousandfold increase buys about 1.5 probes, because lg lg n crawls, and the frame would still be single-digit at a billion keys.',
              'Now, say what it is not: not a guarantee for any fixed table (a fixed function can be piled, as m = 8 showed), not a claim about the mean load (α = 1 everywhere in the witness), and not independence-free magic — it is the expectation under simple uniform hashing, lawful because universal families make the assumption stand.',
              'Hence the frame\'s honest role: it converts the fragile third census number — 2.818359375 at n = 6, m = 4 — from a curiosity into a law with an exact anchor and a sampled trajectory.',
            ],
            answer: 'E[max load] = Θ(lg n / lg lg n): exact 2.408179012 at n = m = 6, sampled 3.004472 / 4.610671 / 6.105410 — an expectation, not a guarantee.',
          },
        ],
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Chapter 5 closes: the floor, the balance, the augmentation, the hash',
    text: 'The four seats told one story, and now it is whole. Seat 5.1 named the machinery: the symbol table, the binary search tree, and the decision-tree floor ⌈lg(n+1)⌉ that every comparison search pays. Seat 5.2 made the guarantee survive reality: red-black recolorings and rotations holding the height to 2lg(n+1) under any insertion order. Seat 5.3 taught the structures to carry extra facts — subtree sizes for order statistics, max-ends for intervals — without surrendering the balance. And seat 5.4 attacked the comparison itself: computed addresses, the division method\'s failure and its prime cure, the multiplicative census [2, 2, 1, 1, 0, 0, 7], the universal family\'s lawful 272-function bill of 12/17 pairs, chaining\'s exact 2.5 and 1.625, and the occupancy frame that prices the worst slot at 2.408179012 and glides from there. The honest model census is the chapter\'s last lesson: hashing\'s O(1) is an expectation defended by randomization; the comparison floor is a guarantee paid unconditionally. The four seats are the search machinery, and chapter 6 — graphs — rides these structures as scaffolding: adjacency sets live in chained tables, shortest-path frontiers live in keyed structures, and every graph algorithm is this machinery moving in formation.',
  },
]

// ---------------------------------------------------------------------------
// Lesson 5.1 export (swarm-authored; the part files carry the blocks)
// ---------------------------------------------------------------------------

