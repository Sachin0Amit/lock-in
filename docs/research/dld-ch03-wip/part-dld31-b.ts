import type { Block } from '../../../src/data/library/types'

// part-dld31-b.ts — CS RUN 21, seat 3.1 'The Map Method: Two and Three
// Variables', chunk b: the engine-pinned readings of the three-variable
// map, the group-size law, and prime / essential prime implicants with
// the professional reading procedure. Self-contained SVG builder for the
// group-size ladder (body figure 2 of 3) lives here, house palette,
// dark-mode safe. All readings engine-pinned in pins-dld3.txt.

/**
 * Body figure 2 — the group-size ladder on the three-variable map.
 * Three mini 2×4 grids side by side: the pair Σ(6,7) = xy (two literals),
 * the quad Σ(1,3,5,7) = z (one literal), the octet Σ(0,…,7) = 1 (zero
 * literals). Pure computed SVG, house palette, thin strokes, haloed text.
 */
function dld31LadderSvg(): string {
  const ink = '#1e293b', muted = '#64748b'
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const cols = ['00', '01', '11', '10']
  const row0 = ['m0', 'm1', 'm3', 'm2'] // x = 0 row, Gray column order
  const row1 = ['m4', 'm5', 'm7', 'm6'] // x = 1 row
  const cw = 44, ch = 38, gy = 78
  const panels: { x: number; head: string; sub: string; color: string; hot: string[]; term: string; s1: string; s2: string }[] = [
    { x: 36, head: 'pair', sub: '2 cells', color: '#2563eb', hot: ['m6', 'm7'], term: 'xy', s1: '3 − 1 = 2 literals', s2: 'one variable dropped' },
    { x: 268, head: 'quad', sub: '4 cells', color: '#7c3aed', hot: ['m1', 'm3', 'm5', 'm7'], term: 'z', s1: '3 − 2 = 1 literal', s2: 'two variables dropped' },
    { x: 500, head: 'octet', sub: '8 cells', color: '#059669', hot: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'], term: '1', s1: '3 − 3 = 0 literals', s2: 'three dropped — the constant 1' },
  ]
  let out = ''
  for (const p of panels) {
    const cx = p.x + 4 * cw / 2
    out += `<text x="${cx}" y="40" text-anchor="middle" font-size="13.5" font-weight="700" fill="${ink}" ${font} ${halo}>${p.head}</text>`
    out += `<text x="${cx}" y="56" text-anchor="middle" font-size="11.5" fill="${muted}" ${font}>${p.sub}</text>`
    for (let c = 0; c < 4; c++) {
      out += `<text x="${p.x + c * cw + cw / 2}" y="72" text-anchor="middle" font-size="10" fill="${muted}" ${font}>${cols[c]}</text>`
    }
    for (let r = 0; r < 2; r++) {
      const names = r === 0 ? row0 : row1
      for (let c = 0; c < 4; c++) {
        const nm = names[c]
        const hot = p.hot.includes(nm)
        out += `<rect x="${p.x + c * cw}" y="${gy + r * ch}" width="${cw}" height="${ch}" fill="${p.color}" fill-opacity="${hot ? 0.14 : 0}" stroke="${ink}" stroke-width="1"/>`
        out += `<text x="${p.x + c * cw + cw / 2}" y="${gy + r * ch + 23}" text-anchor="middle" font-size="11" fill="${hot ? ink : muted}" ${font} ${halo}>${nm}</text>`
      }
    }
    // group outline: pair = cols 2-3 row 1; quad = cols 1-2 both rows; octet = all
    let ox = 0, oy = 0, ow = 0, oh = 0
    if (p.head === 'pair') { ox = p.x + 2 * cw + 2; oy = gy + ch + 2; ow = 2 * cw - 4; oh = ch - 4 }
    if (p.head === 'quad') { ox = p.x + cw + 2; oy = gy + 2; ow = 2 * cw - 4; oh = 2 * ch - 4 }
    if (p.head === 'octet') { ox = p.x + 2; oy = gy + 2; ow = 4 * cw - 4; oh = 2 * ch - 4 }
    out += `<rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" rx="4" fill="none" stroke="${p.color}" stroke-width="1.8"/>`
    out += `<text x="${cx}" y="186" text-anchor="middle" font-size="21" font-weight="700" fill="${p.color}" ${font} ${halo}>${p.term}</text>`
    out += `<text x="${cx}" y="208" text-anchor="middle" font-size="12" fill="${muted}" ${font}>${p.s1}</text>`
    out += `<text x="${cx}" y="224" text-anchor="middle" font-size="11.5" fill="${muted}" ${font}>${p.s2}</text>`
  }
  return `<svg viewBox="0 0 700 268" role="img" aria-label="The group-size ladder on the three-variable map: a pair of two cells reads xy with two literals, a quad of four cells reads z with one literal, an octet of eight cells reads the constant 1 with zero literals" ${font}>
  <text x="16" y="20" font-size="13" font-weight="600" fill="${ink}" ${font}>The group-size ladder on the three-variable map</text>
  ${out}
  <text x="350" y="246" text-anchor="middle" font-size="12" fill="${ink}" ${font} ${halo}>Each doubling of the group drops one more variable: a group of 2^k cells keeps 3 − k literals.</text>
  <text x="350" y="260" text-anchor="middle" font-size="11" fill="${muted}" ${font}>Every rung is an engine-pinned reading: Σ(6,7) = xy · Σ(1,3,5,7) = z · Σ(0,…,7) = 1.</text>
</svg>`
}

export const blocks31b: Block[] = [
  { kind: 'para', text: "Begin with the reading that makes or breaks map literacy: the wraparound quad. Light the four cells $m_0, m_2, m_4, m_6$ — the entire $yz = 00$ column and the entire $yz = 10$ column, both rows, edge to edge across the seam. All four cells hold $z = 0$; $x$ swings down the rows, $y$ swings across the seam, and both swinging variables die. The group reads $z'$ — one literal for four cells. Read the same cells the poorer ways and you feel the ladder at once: as two vertical pairs they are $y'z' + yz'$, four literals; as the four minterms of seat 2.3 they are twelve. Same cells, three prices, and only the third is the map's answer." },

  { kind: 'equation', latex: "F = \\Sigma(0, 2, 4, 6) = z'", note: "The wraparound quad: the $yz = 00$ and $yz = 10$ columns join across the seam; every cell holds $z = 0$, and $x$ and $y$ both die. Engine-verified on all 8 rows." },

  { kind: 'para', text: "Every other pinned reading is the same rule in a different costume, and it is worth walking all of them once, slowly, because together they are the complete vocabulary of the three-variable map. The vertical pair in the $yz = 11$ column — $m_3$ above $m_7$ — holds $y = 1$ and $z = 1$ while $x$ swings: it reads $yz$. The top row, all four cells of $x = 0$, is a $1 \\times 4$ quad: $y$ and $z$ both run through the Gray sequence and only $x$ survives, complemented — $\\Sigma(0,1,2,3) = x'$. The middle $2 \\times 2$ block — columns $01$ and $11$, both rows, the cells $m_1, m_3, m_5, m_7$ — is the quad of $z$: those two columns are adjacent (one bit apart, in $y$) and both hold $z = 1$. The bottom-row pair $m_7, m_6$ — columns $11$ and $10$ — holds $x = 1$ and $y = 1$ while $z$ swings: $\\Sigma(6,7) = xy$. And the whole map lit is the octet $\\Sigma(0, \\dots, 7)$, in which every variable swings: the constant 1." },

  { kind: 'equation', latex: "F = \\Sigma(3, 7) = yz", note: "A vertical pair: the $yz = 11$ column, top and bottom; $x$ swings, $y$ and $z$ hold 1." },

  { kind: 'equation', latex: "F = \\Sigma(0, 1, 2, 3) = x'", note: "A full row is a quad: the $x = 0$ row through all four Gray columns; $y$ and $z$ swing and both die." },

  { kind: 'equation', latex: "F = \\Sigma(1, 3, 5, 7) = z", note: "The middle $2 \\times 2$ block: columns $01$ and $11$ are one bit apart, and all four cells hold $z = 1$." },

  { kind: 'equation', latex: "F = \\Sigma(6, 7) = xy", note: "A horizontal pair in the bottom row: columns $11$ and $10$; both cells hold $x = 1$ and $y = 1$, and $z$ dies." },

  { kind: 'para', text: "Notice what all the readings share, because it is the only rule you truly need: a group's product term is exactly the literals its cells agree on — complemented when they agree on 0 — and nothing else. Run the rule once more on the pair $\\{6, 7\\}$ as a drill. $m_6$ is 110 and $m_7$ is 111; bit by bit, they agree on $x = 1$ and $y = 1$, and they differ in $z$; the term is $xy$, two literals, $z$ gone. Run it on the quad $\\{1, 3, 5, 7\\}$: the cells are 001, 011, 101 and 111, agreeing only on the last bit $z = 1$; the term is $z$. The rule never fails, it never needs the theorem kit in hand, and it scales to the four-variable maps of seat 3.2 unchanged — only the number of bits grows." },

  { kind: 'para', text: "One more piece of vocabulary before the law itself: groups may overlap, and overlap is legal. A cell can serve in several candidate groups at once — $m_7$ belongs to the pairs $\\{5,7\\}$ and $\\{6,7\\}$ simultaneously, and to the quad $\\{1,3,5,7\\}$ as well. The map's obligation when you finally write an answer is only that every 1 is covered by at least one chosen group and no 0 is touched; nothing says a cell may be used once. Cost is counted over the groups you actually ship, so overlaps in the final cover are harmless but not free — you would not pay for two groups where one suffices. Keep that distinction in mind: candidate groups overlap freely; a good final cover wastes nothing." },

  { kind: 'heading', text: 'The Group-Size Law: Pairs, Quads, Octets' },

  { kind: 'para', text: "Now collect the pattern into the law. A single cell keeps all three literals — it is the minterm itself. A pair keeps two: one variable died. A quad keeps one: two died. The octet keeps none: three died, and the term is the constant 1. In general, on an $n$-variable map a legal group of $2^k$ cells keeps $n - k$ literals — every doubling of the group merges two subgroups that differ in one more variable, and that variable annihilates exactly as the pair-annihilation move predicts. For $n = 3$ the ladder is short enough to memorize cold: 2 cells → 2 literals, 4 cells → 1, 8 cells → 0. The ladder figure below pins each rung to a reading this lesson has already verified." },

  { kind: 'derivation', title: 'Why a pair kills exactly one literal', statement: "On the three-variable map, the pair of cells $m_6$ and $m_7$ covers the minterms $xyz'$ and $xyz$. The engine pins the pair's reading as $xy$; the algebra shows why the reading could not possibly be anything else.", steps: [
    { label: 'Write the two minterms', formula: "xyz' + xyz", explanation: "The cells sit side by side in the bottom row — columns $yz = 11$ and $yz = 10$ — so the pair is legal, and the two products differ in exactly one literal, $z$." },
    { label: 'Factor the shared literals', formula: "xy(z' + z)", explanation: "Distributivity, straight from seat 2.2's theorem kit, pulls out what both cells agree on: $x = 1$ and $y = 1$." },
    { label: 'Apply the complement law', formula: "xy \\cdot 1 = xy", explanation: "$z' + z = 1$ is the complement law; the differing variable multiplies away to nothing at all." },
  ], result: "A pair keeps the literals its cells agree on and drops the one they differ in: $\\Sigma(6,7) = xy$, three literals down to two — and a group of $2^k$ cells repeats this merge $k$ times, dropping $k$ literals." },

  { kind: 'figure', caption: 'The group-size ladder on the three-variable map, every rung an engine-pinned reading: the pair Σ(6,7) keeps two literals, the quad Σ(1,3,5,7) keeps one, the octet Σ(0,…,7) keeps none. Each doubling of the group drops one more variable; a legal group is a rectangle of 2^k cells in Gray space.', svg: dld31LadderSvg() },

  { kind: 'para', text: "Shape matters as much as size, and the law is strict: a group must be a rectangle of $2^k$ cells in Gray space — on the cylinder, where the seam columns touch. On the three-variable map that admits exactly the following forms, and nothing else besides the degenerate single cell:" },

  { kind: 'list', marker: 'disc', items: [
    "$1 \\times 1$ — one cell, three literals: the minterm itself.",
    "$1 \\times 2$ and $2 \\times 1$ — pairs, two literals: horizontal neighbours (edge to edge, including across the seam) or vertical neighbours.",
    "$1 \\times 4$ — a full row, one literal: the row variable is the only survivor.",
    "$2 \\times 2$ — a two-column block, one literal: adjacent columns, both rows — including the seam pair of columns $00$ and $10$.",
    "$2 \\times 4$ — the entire map, zero literals: the constant 1.",
  ] },

  { kind: 'callout', tone: 'warn', title: 'Groups the map refuses', text: "No L-shapes: a 2 × 2 block plus one trailing cell is not a rectangle, and the trailing cell has no partner with which to annihilate. No diagonals: diagonal cells differ in two variables, so neither one dies. No groups of 3, 6 or 7 cells: those counts are not powers of two, and there is no way to pair off the cells so that every swinging variable swings in lockstep. No treating columns $00$ and $11$ as adjacent: they differ in two bits, $y$ and $z$ — only edge-touching columns may merge. A legal group is a power-of-two rectangle in the cylinder's geometry, and every pinned reading in this lesson is a reading of a legal group." },

  { kind: 'para', text: "The ladder dictates the reading order: bigger groups first, always. A quad is never worse than any pair-cover of the same cells and is usually far better. Cover the cells $\\{1, 3, 5, 7\\}$ with the pairs $\\{1,3\\}$ and $\\{5,7\\}$ and you pay $x'z + xz$ — four literals — while the quad they sit inside costs one, $z$; the algebra concurs, since $x'z + xz = (x' + x)z = z$. Missing a quad is the classic expensive mistake of map work, and this lesson's finale exhibits a function where a whole classroom of pair-chasers ships six literals while three sit on the table. The procedure at the end of this section installs the rule so firmly you cannot forget it." },

  { kind: 'heading', text: 'Prime Implicants and Essential Prime Implicants' },

  { kind: 'para', text: "Two definitions turn group-hunting into engineering. An implicant of a function is any legal group whose cells are all 1s — any power-of-two rectangle of 1-cells, of any legal size. A prime implicant is an implicant not contained in any bigger implicant: you cannot grow it one step in any direction without swallowing a 0. Prime implicants are the only candidates a minimum answer can use, because any non-prime group can be replaced by the bigger group containing it — never more expensive, usually cheaper. The map's first job is therefore to list prime implicants: hunt octets, then quads, then pairs, and keep only what cannot be grown." },

  { kind: 'terms', items: [
    { term: 'Implicant', def: "A legal group of 1-cells; the product term it reads implies the function — it is 1 only where the function is 1." },
    { term: 'Prime implicant (PI)', def: "An implicant that no larger legal implicant contains — on the map, a group you cannot enlarge without touching a 0." },
    { term: 'Essential prime implicant', def: "A prime implicant that covers at least one 1-cell no other prime implicant covers — a cell with a single owner. It belongs to every minimum cover." },
    { term: 'Census', def: "The count, for each 1-cell, of how many prime implicants reach it; the census is what reveals essentials — and reveals their absence." },
    { term: 'Cyclic map', def: "A map whose every 1-cell is covered by exactly two prime implicants, so that no prime implicant is essential and minimum covers come in tied pairs — the finale of this lesson." },
  ] },

  { kind: 'callout', tone: 'definition', title: 'Prime implicant · essential prime implicant', text: "A prime implicant of $F$ is a legal group of 1-cells that no larger legal group of 1-cells contains. An essential prime implicant is a prime implicant covering at least one 1-cell that no other prime implicant covers. Essential prime implicants are forced: any cover whatsoever must include them, because their uniquely-covered cell has no other way of being covered." },

  { kind: 'para', text: "Essential prime implicants are the closest thing this subject has to certainties. If the cell $m_4$ of some function is reached by exactly one prime implicant, then every cover of the function — minimum or not — must include that group, because something must cover $m_4$ and only one candidate exists. The professional order of operations follows immediately: list the prime implicants biggest-first, census every 1-cell, lock in every prime implicant that owns a cell outright, then cover what remains as cheaply as the ties allow. A small demonstration on a pinned witness: for $\\Sigma(0,1,2,3)$ the entire top row is one legal quad, every pair and single cell inside it is contained in that quad, so the prime-implicant list is the single group $x'$ — each of the four 1-cells is owned by exactly that group, $x'$ is essential, and the unique minimum is $x'$ itself: one literal, no choice anywhere in the problem." },

  { kind: 'algorithm', title: 'Reading a two- or three-variable map — the professional order', lines: [
    { code: '1. LIGHT THE MAP — write 1 into every cell of the Σ-list; leave the 0s dark.', note: "Placement is mechanical: minterm $k$'s bits choose the row ($x$) and the column ($yz$, in Gray order)." },
    { code: '2. HUNT BIG FIRST — list every legal octet, then every quad, then every pair of 1-cells.', note: "A legal group is a rectangle of $2^k$ cells in Gray space; the seam makes columns $00$ and $10$ adjacent." },
    { code: '3. KEEP ONLY PRIME — discard any group contained in a bigger listed group.', note: "What survives is the prime-implicant list: the only candidates a minimum may use." },
    { code: '4. CENSUS EVERY 1 — for each 1-cell, count the prime implicants that reach it.', note: "A cell with census 1 has a single owner: that prime implicant is essential and goes into the answer." },
    { code: '5. COVER THE REST — finish the uncovered 1s with the fewest, biggest prime implicants.', note: "Ties can be genuine: when the census is uniform, distinct minimum covers may coexist — count literals and choose freely." },
    { code: '6. VERIFY — every 1 covered, no 0 touched, literal count stated.', note: "Check each reading against the engine pins; an answer you cannot verify is a guess, not an answer." },
  ], note: "The sequence is the lesson: line 2 (biggest first) must precede line 4 (the census), because a census taken on an incomplete group list can report essentials and ties that bigger groups would dissolve — the finale of this lesson exhibits exactly that failure, on purpose." },

  { kind: 'para', text: "One situation remains, and it is the most instructive in the whole method: a map where the census comes out perfectly uniform — every 1-cell owned by exactly two prime implicants — so that nothing is essential and no rule breaks the tie. Such a map is called cyclic, and it deserves a complete, unhurried walkthrough rather than a definition. The next section gives it one: a function carried from truth table to map to prime-implicant list to census to two equally cheap answers, every step engine-verified, ending in the honest discovery that the minimum of a Boolean function need not be unique — and in a second function where an apparent tie dissolves the moment the procedure's first rule is obeyed." },
]
