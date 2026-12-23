import type { Block } from '../../../../src/data/library/types'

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
  art += `<text x="424" y="352" font-size="10.5" fill="#64748b">no comparisons spent on the way in — the randomization is the price</text>`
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
