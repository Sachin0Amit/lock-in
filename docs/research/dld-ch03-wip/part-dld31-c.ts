import type { Block } from '../../../src/data/library/types'

/* solution-figure builder for the exercises (self-contained) */

/** Solution figure: the wraparound quad Sigma(0,2,4,6) with both end columns joined. */
export function dld31QuadWrapSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const cols = [0, 1, 3, 2]
  const cw = 52, ch = 44, x0 = 66, y0 = 76
  const ones = [0, 2, 4, 6]
  let s = ''
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      const m = r * 4 + cols[c]
      const cx = x0 + c * cw, cy = y0 + r * ch
      const isOne = ones.includes(m)
      s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${isOne ? '#059669' : '#ffffff'}" fill-opacity="${isOne ? 0.14 : 1}" stroke="#1e293b" stroke-width="1"/>`
      s += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 4}" font-size="12.5" font-weight="${isOne ? 700 : 400}" fill="${isOne ? '#059669' : '#94a3b8'}" text-anchor="middle" ${halo}>${isOne ? '1' : '0'}</text>`
      s += `<text x="${cx + cw / 2}" y="${cy + ch - 7}" font-size="9.5" fill="#64748b" text-anchor="middle" ${halo}>m${m}</text>`
    }
  }
  // wraparound quad: both end columns (cols 0 and 3), both rows
  const cap = `<rect x="${x0 + 3}" y="${y0 + 3}" width="${cw - 6}" height="${2 * ch - 6}" fill="none" stroke="#059669" stroke-width="2"/>` +
    `<rect x="${x0 + 3 * cw + 3}" y="${y0 + 3}" width="${cw - 6}" height="${2 * ch - 6}" fill="none" stroke="#059669" stroke-width="2"/>`
  const bridge = `<path d="M ${x0 + cw / 2} ${y0 + 2 * ch + 8} C ${x0 + cw / 2} ${y0 + 2 * ch + 26}, ${x0 + 3 * cw + cw / 2} ${y0 + 2 * ch + 26}, ${x0 + 3 * cw + cw / 2} ${y0 + 2 * ch + 8}" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3"/>`
  const head = `<text x="170" y="30" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>\u03a3(0, 2, 4, 6) — the wraparound quad</text>`
  const head2 = `<text x="170" y="48" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>both end columns join through the y = 0 wraparound</text>`
  const tail = `<text x="170" y="204" font-size="12.5" font-weight="600" fill="#059669" text-anchor="middle" ${halo}>inside the group: z = 0 always; x and y each take both values</text>`
  const tail2 = `<text x="170" y="221" font-size="12.5" font-weight="600" fill="#059669" text-anchor="middle" ${halo}>reading: z\u2032 — two literals dropped by one legal group</text>`
  const colHeads = ['00', '01', '11', '10'].map((l, c) => `<text x="${x0 + c * cw + cw / 2}" y="${y0 - 10}" font-size="11.5" font-weight="600" fill="#2563eb" text-anchor="middle" ${halo}>${l}</text>`).join('')
  const rowHeads = `<text x="${x0 - 10}" y="${y0 + ch / 2 + 4}" font-size="11.5" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x=0</text><text x="${x0 - 10}" y="${y0 + ch + ch / 2 + 4}" font-size="11.5" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x=1</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 232" role="img" aria-label="The wraparound quad: ones at minterms 0, 2, 4 and 6 occupy both end columns of the map, which join through the wraparound because both columns carry y equals 0; every cell has z equals 0, so the quad reads z-prime." font-family="${F}">${head}${head2}${colHeads}${rowHeads}${s}${cap}${bridge}${tail}${tail2}</svg>`
}

export const blocks31c: Block[] = [
  {
    kind: 'heading',
    text: 'What the map buys, and what it costs',
  },
  {
    kind: 'para',
    text: 'Price the method honestly. What it buys: literal count is wire count. The cyclic flagship\u2019s minterm expansion would spell out six 3-literal minterms — eighteen literals, six AND gates and a wide OR — while either minimal cover needs three 2-literal terms, six literals and three AND gates feeding a 3-input OR. In the gate-count economics of seat 2.4, where every literal is an input pin and every term is a gate, the map pays for itself the moment it drops a single literal. And unlike algebraic manipulation, the map *certifies* the result: if you found the biggest legal groups and covered every 1, no smaller two-level expression exists — that is a theorem, not a hope.',
  },
  {
    kind: 'para',
    text: 'What it costs: the method is an eye method. Its power is perception, and perception saturates. At three variables the map is a comfortable 2\u00d74; at four (seat 3.2) it is a 4\u00d74 that still fits in the visual field, though corners and centre-groups begin to hide; at five it becomes two layered maps and the adjacency is half metaphor; at six, four layers deep, nobody honestly sees the groups any more. The map also cannot tell you *how* to break ties — it exposes them (our two covers) but the choice is yours. Both limits point the same direction: sooner or later minimization must become an *algorithm* that a computer can run, and seat 3.4 builds exactly that, the tabulation method of Quine and McCluskey, which rediscovers prime implicants and essential ones by systematic pairing — no eyes involved.',
  },
  {
    kind: 'para',
    text: 'A word on practice, because this seat is a skill seat in a way the algebra seats were not. Reading maps fast is a matter of drilled pattern recognition, and the pinned witnesses of this lesson are the drill set: the wraparound quad, the vertical stripe, the cyclic flagship, the single-essential flagship, and the already-minimal expansion witness cover essentially every structural situation a three-variable map can present. Work each one from the \u03a3-list to the drawn groups to the read expression until the steps feel automatic — then check yourself against the engine-pinned answers, not against a classmate\u2019s memory. The exam callouts in this seat flag where the marks are lost: the wraparound, the non-unique minimum, and the difference between essential and merely available.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The seat in one sentence',
    text: 'Place the 1s on a Gray-coded map, wrap the edges, grow every group to a maximal rectangle, ship the essentials, then choose any cheapest completion — bigger groups are simpler terms, and the map makes the biggest groups visible.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Karnaugh map (K-map)', def: 'a truth table folded into a Gray-coded grid in which adjacent cells differ in exactly one variable; the pictorial form of a truth table.' },
      { term: 'Gray code ordering', def: 'a column (or row) ordering such as 00, 01, 11, 10 in which successive labels differ in exactly one bit — the property that makes map neighbours legal pairs.' },
      { term: 'wraparound adjacency', def: 'the leftmost and rightmost columns (and top and bottom rows, on four-variable maps) are neighbours; the map is topologically a cylinder (a torus at four variables).' },
      { term: 'implicant', def: 'a product term that is 1 only where the function is 1; on the map, any legal rectangle of 1s.' },
      { term: 'prime implicant', def: 'an implicant not contained in any larger one; a maximal rectangle of 1s. The only candidates for a minimal expression.' },
      { term: 'essential prime implicant', def: 'a prime implicant covering at least one minterm that no other prime implicant covers; forced into every minimal expression.' },
      { term: 'cyclic map', def: 'a map in which every 1 is covered by two or more prime implicants, so no prime implicant is essential and the minimum is not unique.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Why are the columns of a three-variable map ordered 00, 01, 11, 10 rather than 00, 01, 10, 11?',
        options: [
          'So that the minterm numbers read in increasing order across the map',
          'It is an arbitrary convention left over from Veitch\u2019s 1952 paper',
          'So that horizontally neighbouring columns differ in exactly one bit, making adjacent cells legal pairs',
          'So that the wraparound columns carry the same value of y',
          'To keep the number of cells a power of two',
        ],
        answer: 2,
        explain: 'Gray ordering guarantees that horizontally neighbouring columns differ in exactly one bit — which is precisely the condition for two adjacent cells to form a legal pair and drop one literal. The increasing-order option is false — the Gray order deliberately scrambles minterm numbers (m2 and m3 swap places). The “arbitrary convention” option is wrong: the ordering is load-bearing, not historical decoration. The wraparound option describes a *consequence* (columns 00 and 10 both carry y = 0) rather than the reason. The power-of-two option is confused: the cell count is 2\u00b3 regardless of ordering.',
      },
      {
        q: 'A group of four adjacent 1s on a three-variable map reads as a term with how many literals?',
        options: [
          '4, one per cell',
          '3, the full variable count',
          '2, one per row covered',
          '1, because two variables vary inside the group',
          '0, because every group reads as the constant 1',
        ],
        answer: 0,
        explain: 'A quad lets two of the three variables take both values inside it, so only the one constant variable survives: 1 literal. The “one per cell” option confuses cells with literals. The “full variable count” option describes a single cell (the bare minterm). The “one per row covered” option invents a rule that does not exist. The “constant 1” option describes the octet — the full map — not a quad.',
      },
      {
        q: 'On the map of F = \u03a3(0, 1, 2, 5, 6, 7), which statement is true?',
        options: [
          'The pair {4,5} is an essential prime implicant',
          'A quad covers the whole x = 0 row of the map',
          'The minimum expression is unique',
          'The minterm m3 belongs to two different prime implicants',
          'Every 1 lies in exactly two pairs, so the map is cyclic with no essential prime implicant',
        ],
        answer: 4,
        explain: 'The engine census reads 2 pairs for each of the six 1s — no private owners, no essentials, the cyclic flagship. The “pair {4,5}” option imports m4, which is a 0 on this map. The “quad on the x = 0 row” option fails: m3 is 0, so the top row never forms a quad. The “m3 in two prime implicants” option is wrong for the same reason — m3 is not even a 1. The “unique minimum” option contradicts the two engine-verified 6-literal covers.',
      },
      {
        q: 'A prime implicant is called *essential* when it —',
        options: [
          'has the fewest literals among all prime implicants',
          'appears in every legal grouping of the map',
          'covers the largest number of minterms',
          'covers a minterm that no other prime implicant covers',
          'was found before any other prime implicant',
        ],
        answer: 3,
        explain: 'Essentiality is about private property: a prime implicant is essential when it covers a minterm that no other prime implicant covers — a 1 that only it can reach, which forces it into every minimal expression. The fewest-literals and largest-coverage options are about size and cost — a small, cheap prime implicant can be inessential if its colleagues cover the same ground. The every-legal-grouping option states a *consequence* of owning a private 1, not the definition. The discovery-order option is meaningless — enumeration order is irrelevant to the mathematics.',
      },
      {
        q: 'G = \u03a3(1, 3, 4, 5, 7) has the essential prime implicant xy\u2032. Why?',
        options: [
          'Because xy\u2032 has the fewest literals of any pair on the map',
          'Because m4\u2019s only neighbouring 1 is m5, so the pair {4,5} is m4\u2019s single cover',
          'Because every other pair on the map covers m4 as well',
          'Because the engine pins the pair {4,5} first in its enumeration',
          'Because xy\u2032 also covers the minterm m7',
        ],
        answer: 1,
        explain: 'm4 appears in exactly one pair, {4,5} = xy\u2032 — its only neighbour among the 1s is m5 — so xy\u2032 owns a private minterm and is essential (option 1). Option 0 is false: every pair on this map has 2 literals. Option 2 is the exact opposite of the truth — if others covered m4, the pair would be inessential. Option 3: enumeration order has no mathematical meaning. Option 5: xy\u2032 covers {4,5} only; m7 is covered by {3,7} and {5,7}.',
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
            q: 'Place F = \u03a3(0, 2) on the two-variable map and read the simplest form.',
            solution: [
              'Take the two-variable grid: rows x = 0, x = 1; columns y = 0, y = 1. The minterms are m0 = x\u2032y\u2032, m1 = x\u2032y, m2 = xy\u2032, m3 = xy.',
              'So, mark the 1s: m0 (top-left) and m2 (bottom-left) — both in the y = 0 column. The other two cells take 0.',
              'Now, find the group: the two 1s are vertically adjacent (x varies from 0 to 1), forming one legal column pair.',
              'Check what stays constant: both cells have y = 0; x takes both values inside the group and must drop.',
              'Hence F = y\u2032 — one literal, engine-verified against the minterm list on all 4 rows.',
            ],
            answer: 'F = y\u2032',
            figures: [
              {
                caption: 'The two-variable walk: ones at m0 and m2 fill the y = 0 column; the vertical pair (green outline) keeps only the constant y = 0, reading y\u2032.',
                svg: dld31TwoVarWalkSvg(),
              },
            ],
          },
          {
            q: 'Write the minterm list of the function whose 1s fill the entire x = 0 row of the three-variable map, and read its simplest form.',
            solution: [
              'Take the x = 0 row: its four cells carry the Gray column values 00, 01, 11, 10, so the minterms are m0, m1, m3, m2 — the list is \u03a3(0, 1, 2, 3) (order is irrelevant inside the list).',
              'Now, grow the group: the whole row is already a legal 1\u00d74 rectangle; nothing bigger exists because the x = 1 row is all 0s.',
              'Check the constants: x = 0 everywhere inside; y and z each take both values (the columns 00, 01, 11, 10 cover all four yz combinations).',
              'Hence F = x\u2032 — one literal — and the engine pins this row in its census of quad readings.',
            ],
            answer: 'F = \u03a3(0, 1, 2, 3) = x\u2032',
          },
          {
            q: 'Place F = x\u2032z + y\u2032z on the three-variable map and determine whether the given expression is already minimal.',
            solution: [
              'Take the expression and expand each product term to its minterm set, per the expansion drill: x\u2032z fixes x = 0 and z = 1 with y free, so x\u2032z = \u03a3(1, 3); y\u2032z fixes y = 0 and z = 1 with x free, so y\u2032z = \u03a3(1, 5).',
              'So the union list is F = \u03a3(1, 3, 5). Place the 1s: m1 and m3 on the x = 0 row, m5 on the x = 1 row; every other cell takes 0.',
              'Now, enumerate the pairs inside the 1s: {1,3} = x\u2032z and {1,5} = y\u2032z — m7 is a 0, so neither m3 nor m5 has any other partner, and no quad can form.',
              'Check the owner census: m3 has exactly one pair, m5 exactly one — both pairs essential — and m1 is shared between them (a legal overlap).',
              'Hence F = x\u2032z + y\u2032z with 4 literals — the given expression was already minimal, and the map has certified it rather than merely accepted it.',
            ],
            answer: 'F = \u03a3(1, 3, 5) = x\u2032z + y\u2032z — already minimal (both pairs essential)',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Simplify F = \u03a3(0, 2, 4, 6) on the three-variable map. Where do the groups live?',
            solution: [
              'Take the minterm list and place the 1s: m0 and m4 in the yz = 00 column, m2 and m6 in the yz = 10 column — the two end columns of the map.',
              'Now, remember the wraparound: yz = 00 and yz = 10 are adjacent (both carry y = 0), so the four 1s form ONE legal quad spanning both end columns.',
              'Check the constants: every cell in the group has z = 0; x takes both values (rows 0 and 1) and y takes both values (columns 00 and 10) inside the group.',
              'Hence F = z\u2032 — a single literal — and the whole quad costs one group instead of two separate pairs.',
              'Check the trap: pairing without the wraparound ({0,4} in one column, {2,6} in the other) would read x\u2032z\u2032 + xz\u2032 and cost 4 literals; the wraparound quad reads both columns at once for 1 literal.',
            ],
            answer: 'F = z\u2032 (the wraparound quad)',
            figures: [
              {
                caption: 'The wraparound quad \u03a3(0, 2, 4, 6): the two end columns join through the y = 0 wraparound; z = 0 throughout, so the group reads z\u2032.',
                svg: dld31QuadWrapSvg(),
              },
            ],
          },
          {
            q: 'For G = \u03a3(1, 3, 4, 5, 7), list every adjacent pair of 1s, mark the essential prime implicant, and give the two minimal forms.',
            solution: [
              'Take the five 1s: m1, m3 (top row), m4, m5, m7 (bottom row). Enumerate pairs by the single-difference rule: {1,3} = x\u2032z, {1,5} = y\u2032z, {3,7} = yz, {4,5} = xy\u2032, {5,7} = xz — five pairs, all engine-pinned.',
              'Now, count owners: m1 has two, m3 has two, m5 has three, m7 has two — but m4 has exactly one, {4,5}. So xy\u2032 is essential.',
              'So, ship the essential and cross off {4,5}: the uncovered remainder is {1, 3, 7}.',
              'Now, close the remainder: {1,3} + {3,7} covers it (cover P), or {1,5} + {3,7} covers it (cover Q). Both stay inside the pinned pair list.',
              'Hence G = xy\u2032 + x\u2032z + yz or G = xy\u2032 + y\u2032z + yz — both 6 literals, both engine-verified on all 8 rows; neither is unique.',
            ],
            answer: 'essential xy\u2032; minimal forms xy\u2032 + x\u2032z + yz and xy\u2032 + y\u2032z + yz',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove that the cyclic flagship F = \u03a3(0, 1, 2, 5, 6, 7) has no essential prime implicant, and exhibit two distinct minimal covers.',
            solution: [
              'Take the 1s: m0, m1, m2 on the x = 0 row (m3 is 0) and m5, m6, m7 on the x = 1 row (m4 is 0).',
              'Now, enumerate the pairs: {0,1} = x\u2032y\u2032, {0,2} = x\u2032z\u2032, {1,5} = y\u2032z, {2,6} = yz\u2032, {5,7} = xz, {6,7} = xy. Then test every quad: any 2\u00d72 or 1\u00d74 rectangle must include m3 or m4 — both 0s — so no quad exists. The six pairs are exactly the prime implicants.',
              'Now, count owners: the engine census reads two pairs per minterm (0:2, 1:2, 2:2, 5:2, 6:2, 7:2). A prime implicant is essential only if some minterm has owner-count one — none does. Hence no essential prime implicant exists, and the map is cyclic.',
              'Check the floor: three pairs are needed, because two pairs cover at most four distinct minterms, but F has six 1s. So every minimal expression has exactly three 2-literal terms — six literals.',
              'Hence the two covers: A = x\u2032y\u2032 + yz\u2032 + xz with pairs {0,1}, {2,6}, {5,7}; B = x\u2032z\u2032 + y\u2032z + xy with pairs {0,2}, {1,5}, {6,7}. Both are engine-verified equal to F on all 8 rows — two distinct minimal forms, as promised.',
            ],
            answer: 'no essential PI (owner-count 2 everywhere); covers x\u2032y\u2032 + yz\u2032 + xz and x\u2032z\u2032 + y\u2032z + xy',
          },
          {
            q: 'A classmate claims that "the minimal SOP of any function is unique once you always choose the largest groups first." Use the cyclic flagship to refute the claim in two sentences.',
            solution: [
              'Take the cyclic flagship F = \u03a3(0, 1, 2, 5, 6, 7): every group on this map is a pair, so "largest first" gives no guidance at all — all candidate groups are the same size.',
              'So, the greedy instruction cannot distinguish the two engine-verified 6-literal covers x\u2032y\u2032 + yz\u2032 + xz and x\u2032z\u2032 + y\u2032z + xy, both built from equally large groups; the minimum is genuinely not unique, and no tie-breaking rule can make it so.',
            ],
            answer: 'the cyclic flagship has two equal 6-literal minimum forms built from equal-size groups — uniqueness fails',
          },
        ],
      },
    ],
  },
]
