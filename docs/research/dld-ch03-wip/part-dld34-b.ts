import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Seat 3.4 — Don't-Cares and the Tabulation Method                   */
/* part b: the code census; the X-cell discipline; the tabulation     */
/* method; QM Run 1 walked end to end (Illustration 2)                */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

/** Body figure 2: the Run 1 tabulation ladder — 1-count groups (left, all */
/* words ticked), the six merges as arrows, the six boxed prime implicants. */
export function dld34QmRun1LadderSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed', SUC = '#059669'

  // chips: [word, minterm label, y] — grouped by 1-count
  const chips: { word: string; label: string; y: number; band: number }[] = [
    { word: '000', label: 'm0', y: 74, band: 0 },
    { word: '001', label: 'm1', y: 122, band: 1 },
    { word: '010', label: 'm2', y: 156, band: 1 },
    { word: '101', label: 'm5', y: 194, band: 2 },
    { word: '110', label: 'm6', y: 228, band: 2 },
    { word: '111', label: 'm7', y: 268, band: 3 },
  ]
  const bands = [
    { y: 66, h: 46, label: '0 ones', ly: 93 },
    { y: 114, h: 72, label: '1 one', ly: 155 },
    { y: 188, h: 72, label: '2 ones', ly: 229 },
    { y: 262, h: 40, label: '3 ones', ly: 287 },
  ]
  // PI boxes: [term, covers, y]
  const boxes: { term: string; cov: string; y: number }[] = [
    { term: "x'y'", cov: 'covers m0, m1', y: 72 },
    { term: "x'z'", cov: 'covers m0, m2', y: 120 },
    { term: "y'z", cov: 'covers m1, m5', y: 154 },
    { term: "yz'", cov: 'covers m2, m6', y: 192 },
    { term: 'xz', cov: 'covers m5, m7', y: 226 },
    { term: 'xy', cov: 'covers m6, m7', y: 264 },
  ]
  // arrows: [chipIndex, boxIndex] — every merge, engine order
  const arrows: [number, number][] = [
    [0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 3],
    [3, 2], [3, 4], [4, 3], [4, 5], [5, 4], [5, 5],
  ]
  const chipCy = (i: number) => chips[i].y + 15
  const boxCy = (i: number) => boxes[i].y + 17

  let g = ''
  g += `<text x="330" y="24" font-size="14" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>Run 1 — the tabulation ladder: F = Σ(0, 1, 2, 5, 6, 7)</text>`
  g += `<text x="330" y="42" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>stage I: sort the words by 1-count, merge neighbours that differ in one bit, tick the absorbed</text>`
  g += `<text x="161" y="58" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>words, grouped by 1-count</text>`
  g += `<text x="532" y="58" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>merged terms — round one</text>`

  for (const b of bands) {
    g += `<rect x="96" y="${b.y}" width="130" height="${b.h}" rx="8" fill="${ACC}" fill-opacity="0.10"/>`
    g += `<text x="90" y="${b.ly}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>${b.label}</text>`
  }
  for (const c of chips) {
    g += `<rect x="102" y="${c.y}" width="118" height="30" rx="5" fill="none" stroke="${INK}" stroke-width="1.2"/>`
    g += `<text x="114" y="${c.y + 20}" font-size="13" font-weight="600" fill="${INK}" ${halo}>${c.word}</text>`
    g += `<text x="178" y="${c.y + 20}" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>${c.label}</text>`
    g += `<text x="212" y="${c.y + 20}" font-size="13" font-weight="700" fill="${SUC}" ${halo}>✓</text>`
  }
  for (const [a, b] of arrows) {
    const x1 = 224, x2 = 424
    const y1 = chipCy(a), y2 = boxCy(b)
    g += `<path d="M ${x1} ${y1} C ${x1 + 80} ${y1}, ${x2 - 80} ${y2}, ${x2} ${y2}" fill="none" stroke="${ACC}" stroke-width="1.2" marker-end="url(#dld34arr)"/>`
  }
  for (const b of boxes) {
    g += `<rect x="430" y="${b.y}" width="204" height="34" rx="7" fill="${AC2}" fill-opacity="0.10" stroke="${AC2}" stroke-width="1.6"/>`
    g += `<text x="444" y="${b.y + 22}" font-size="14" font-weight="700" fill="${INK}" ${halo}>${b.term}</text>`
    g += `<text x="620" y="${b.y + 22}" font-size="11.5" fill="${MUT}" text-anchor="end" ${halo}>${b.cov}</text>`
  }
  g += `<text x="330" y="330" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>✓ ticked = absorbed by a merge (every word merges here) · boxed = unticked = prime implicant</text>`
  g += `<text x="330" y="350" font-size="12.5" font-weight="600" fill="${AC2}" text-anchor="middle" ${halo}>round two merges nothing — so all six pairs stand prime</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 364" role="img" aria-label="The Quine-McCluskey stage-one ladder for F equals Sigma of 0, 1, 2, 5, 6, 7: six binary words grouped by count of ones (zero ones: 000; one one: 001 and 010; two ones: 101 and 110; three ones: 111), each word ticked as absorbed; twelve merge arrows pair the words into the six terms x-prime-y-prime, x-prime-z-prime, y-prime-z, y-z-prime, x-z and x-y, each boxed as a prime implicant with its two covered minterms; a note records that the second round merges nothing." font-family="${F}">
<defs><marker id="dld34arr" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${ACC}"/></marker></defs>
${g}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 3.4 — part b: the code census; X discipline; the            */
/* tabulation method; Run 1 end to end                                */
/* ------------------------------------------------------------------ */

export const blocks34b: Block[] = [
  { kind: 'heading', text: 'Where the Freedom Lives: The Code Census' },

  {
    kind: 'para',
    text: "The BCD flagship priced one particular silence, but the silence itself belongs to the code, not to the function. Lesson 1.6 introduced three four-bit codes for the ten decimal digits — BCD, excess-3 and 2421 — and each of them wastes exactly $16 - 10 = 6$ of the sixteen four-bit words; which six, however, was decided by the code long before the logic designer arrived. A threshold detector built for an excess-3 keypad works from a completely different d-list than the same detector built for BCD, even though the visible job — flag the digits above 4 — is identical. The designer therefore reads the specification twice: once for the function, and once for the code that delivers its inputs, because the second reading decides where the X cells sit on the map.",
  },

  {
    kind: 'para',
    text: "The engine behind this chapter counted the never-occur set of each code, and the census deserves its own table. BCD encodes digit $d$ as the plain binary numeral for $d$, so its valid words run 0000 through 1001 and the six unused words $1010$ through $1111$ are exactly the minterms $m_{10}$ through $m_{15}$. Excess-3 shifts every digit up by three — digit $d$ rides as the binary numeral for $d + 3$ — so its valid words run 0011 through 1100, minterms 3 through 12, and the never-occur set splits into the three smallest words and the three largest: $\\{0, 1, 2, 13, 14, 15\\}$. The 2421 code, self-complementing and weighted $2$-$4$-$2$-$1$, validates $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$ and discards the middle band $\\{5, 6, 7, 8, 9, 10\\}$ — for that code the freedom sits exactly where BCD's obligations sit.",
  },

  {
    kind: 'table',
    caption: 'The engine census of never-occurring words, code by code',
    head: ['Code', 'Valid words', 'Never-occur set (the d-list)', 'Free cells'],
    rows: [
      ['BCD (8-4-2-1)', '$m_0$–$m_9$', '$\\{10, 11, 12, 13, 14, 15\\}$', '6'],
      ['Excess-3', '$m_3$–$m_{12}$', '$\\{0, 1, 2, 13, 14, 15\\}$', '6'],
      ['2421', '$m_0$–$m_4$, $m_{11}$–$m_{15}$', '$\\{5, 6, 7, 8, 9, 10\\}$', '6'],
    ],
  },

  {
    kind: 'para',
    text: "Read the table as three different freedom maps. Under BCD the six X cells crowd the map's two $B_3 = 1$ rows — every cell there except the working 1s at 8 and 9 — which is precisely why the flagship's octet $B_3$ was available for the taking. Under excess-3 the six X cells split into the three smallest and the three largest words, $\\{0, 1, 2\\}$ and $\\{13, 14, 15\\}$, so the freedom hugs the two ends of the minterm range while the middle stays pure obligation. Under 2421 the X cells are the middle band $\\{5, 6, 7, 8, 9, 10\\}$ — very nearly the mirror image of BCD's freedom — and any group that wants to grow must grow through the centre. Same ten digits, same sixteen words, three incompatible silences: the d-list is a fingerprint of the code.",
  },

  {
    kind: 'para',
    text: "Now the discipline that keeps all this freedom honest on the map. An X cell may join any group — read as 1 — or join no group — read as 0 — and the choice is made group by group, purely on price. Two hard rules fence the freedom. First, a group may lean on X cells but must contain at least one specified 1: a rectangle of pure Xs — on the BCD map the four cells $\\{12, 13, 14, 15\\}$ form one — covers nothing that is owed, so it buys no term and no answer may depend on it. Second, and this is the rule the whole lesson leans on: an X must never force the function — you may cover a don't-care, never require one — for the Σ-list's obligations are the only obligations the circuit has.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The three classic X-cell errors',
    text: "Error one: treating X as a mandatory 1 and reshaping groups to swallow every X cell — the map owes nothing at those cells, and contorted groups usually cost literals. Error two: the mirror mistake — treating X as a mandatory 0 and refusing every group that touches one; that forfeits the entire d-list, which is precisely the 9-literal mistake of the pure flagship. Error three: building a group entirely out of X cells and reading it as a term — the term covers no specified 1, so it is worthless, and the examination will charge you for writing it. The X is purchasing power, not obligation: spend it where it buys a literal, refuse it where it does not, and never let it into the answer on its own.",
  },

  {
    kind: 'para',
    text: "Spending is a design decision, and once the groups are chosen the decision is fixed: every X inside some group is answered 1 by the shipped circuit, every X outside every group is answered 0, and the specification is satisfied either way. The flagship spent all six — its octet $B_3$ could not avoid cells 10 and 11 — so the shipped detector answers 1 on all six unused words, and nobody is harmed because nobody ever asks. In other problems the cheaper reading leaves X cells outside every group, and the shipped circuit answers 0 there. What is never available is the third option — answering 'it depends' — for a physical gate outputs a definite voltage whether the word was supposed to occur or not.",
  },

  { kind: 'heading', text: 'The Tabulation Method' },

  {
    kind: 'para',
    text: "The map method has a ceiling, and lesson 3.2 brushed against it: at five variables the map splits into two layers joined mostly by an act of faith, and at six variables — four layers deep — nobody honestly sees the groups any more. What the eye does badly, a procedure can do mindlessly, and minimization has such a procedure: the tabulation method, first formulated by Quine in 1952 and streamlined by McCluskey in 1956, and known ever since as Quine–McCluskey. Its premise is that everything the map shows by geometry can be recovered from the minterm list by arithmetic: two minterms are adjacent — combinable into one term with one literal deleted — exactly when their binary words differ in a single bit position. The map finds such pairs by looking; the algorithm finds them by comparing, and comparing is something a computer does without complaint at ten variables and beyond.",
  },

  {
    kind: 'para',
    text: "Stage I generates every prime implicant by exhaustive combination. List the minterms of the Σ-list — and, crucially, the minterms of the d-list with them, for don't-cares are free building material — as binary words, and sort the words into groups by their count of 1s. The sort does the map's work in advance: combining two words flips exactly one bit, which changes the 1-count by exactly one, so a word can only pair with words in the group above or the group below — never its own group, never one farther away. Compare across neighbouring groups; whenever two words differ in exactly one position, merge them into a combined term with a dash in that position, and tick both parents to record that they have been absorbed. Repeat the routine on the merged terms themselves — pairs combine into quads, quads into octets — until a round produces no mergers; the unticked survivors, at every level, are the prime implicants.",
  },

  {
    kind: 'formula',
    name: 'The combining theorem (stage I in one line)',
    latex: "ab + ab' = a",
    note: "Two product terms that agree everywhere except one literal collapse into the shorter term with that literal deleted — the algebra behind every merge; the dash in a tabulated word is the deleted literal.",
  },

  {
    kind: 'algorithm',
    title: 'The tabulation method (Quine–McCluskey)',
    lines: [
      { code: 'Stage I — generate every prime implicant', note: "combining is the theorem ab + ab' = a applied to binary words" },
      { code: '1. words ← binary words of the Σ-minterms ∪ d-minterms', note: "don't-cares enter stage I as free material" },
      { code: '2. sort the words into groups by their count of 1s', note: 'partners can only sit in adjacent groups' },
      { code: '3. compare each word with the words of the next group;' },
      { code: '   merge two words differing in exactly one bit (write a', note: 'the merged term inherits both parents\u2019 minterm sets' },
      { code: '   dash there) and tick both parents' },
      { code: '4. repeat step 3 on the merged terms, level by level,', note: 'pairs → quads → octets; stop when a level merges nothing' },
      { code: '   until a level produces no merge' },
      { code: '5. prime implicants ← every unticked term, at every level' },
      { code: 'Stage II — select a minimum cover' },
      { code: '6. chart: one row per prime implicant, one column per Σ-minterm', note: 'd-minterms get NO column — no obligation attaches to them' },
      { code: '7. cross cell (row, column) whenever the row covers the column' },
      { code: '8. essential rows ← rows holding the only cross of some column' },
      { code: '9. take all essential rows; add the cheapest rows until', note: 'fewest new terms first, then fewest literals' },
      { code: '   every column is crossed' },
    ],
    note: 'Stage I is sorting and matching, no judgment anywhere; stage II is the set-cover problem the map solves by eye.',
  },

  {
    kind: 'para',
    text: "Stage II reads the prime implicants against the obligations. Build a chart with one row per prime implicant and one column per minterm of the Σ-list — the d-list gets no columns, for a don't-care is material in stage I and nothing at all in stage II — and cross every cell where the row's term covers the column's minterm. A column holding exactly one cross names an essential prime implicant: no other term reaches that 1, so the term is forced into every answer. Take all the essentials, cross off the columns they cover, and close what remains with the cheapest available rows — fewest new terms first, then fewest literals. What the map asked you to see, the chart asks you to count; the two instruments agree, and the chart does not tire at ten variables.",
  },

  {
    kind: 'para',
    text: "To watch both stages turn, run the method on an old friend: the cyclic flagship $F = \\Sigma(0, 1, 2, 5, 6, 7)$ of lesson 3.1, three variables $x\\,y\\,z$, no don't-cares — the function whose map refused to offer a single essential group. Stage I groups the six minterms by 1-count as tabulated below: one word with no 1s, two with one, two with two, one with three. Every number that follows — groups, combines, chart, covers — is the engine's own output, transcribed line by line.",
  },

  {
    kind: 'table',
    caption: 'Run 1, stage I: the minterms grouped by count of 1s',
    head: ['Group (1-count)', 'Words', 'Minterms'],
    rows: [
      ['0 ones', '000', '$m_0$'],
      ['1 one', '001, 010', '$m_1, m_2$'],
      ['2 ones', '101, 110', '$m_5, m_6$'],
      ['3 ones', '111', '$m_7$'],
    ],
  },

  {
    kind: 'para',
    text: "Comparisons run only between neighbouring groups, and each of the six words finds its partners quickly. The word 000 differs in one position from 001 — the last bit — so $m_0$ and $m_1$ merge into $x'y'$ with the variable $z$ dashed away, and 000 also pairs with 010, giving $x'z'$. Group 1 pairs upward as well: 001 with 101 gives $y'z$, and 010 with 110 gives $yz'$. Group 2 then pairs with group 3: 101 with 111 gives $xz$, and 110 with 111 gives $xy$. Six comparisons succeed — the engine's complete list — and all six parent words are ticked.",
  },

  {
    kind: 'table',
    caption: "Run 1, stage I: the engine's six first-level combines (there is no second level)",
    head: ['Combine', 'Merged term', 'Covers'],
    rows: [
      ["$x'y'z' + x'y'z$", "$x'y'$", '{0, 1}'],
      ["$x'y'z' + x'yz'$", "$x'z'$", '{0, 2}'],
      ["$x'y'z + xy'z$", "$y'z$", '{1, 5}'],
      ["$x'yz' + xyz'$", "$yz'$", '{2, 6}'],
      ["$xy'z + xyz$", "$xz$", '{5, 7}'],
      ["$xyz' + xyz$", "$xy$", '{6, 7}'],
    ],
  },

  {
    kind: 'para',
    text: "Then the ladder stops, and it is worth seeing exactly why. A second-level merge would need two first-level terms whose dashes sit in the same position and whose remaining bits differ in exactly one place. Dash positions do repeat — $x'z'$ and $xz$ both dash $y$, for instance — but their remaining bits differ in both positions, zero against one twice over, and the same holds for every same-dash pair in the list. So the second round produces nothing, and the six pairs of round one, never absorbed by anything bigger, stand as the complete prime implicant set. The map said the same thing in 3.1's language — no quad exists inside this function, every group is a pair — and here is that fact arrived at without a single glance at geometry.",
  },

  {
    kind: 'figure',
    caption:
      "The tabulation ladder for Run 1. Left: the four 1-count groups — {000}, {001, 010}, {101, 110}, {111} — with every word ticked ✓ as absorbed. Right: the six merged terms, each reached by the two arrows of its parents — x'y' from m0+m1, x'z' from m0+m2, y'z from m1+m5, yz' from m2+m6, xz from m5+m7, xy from m6+m7. Every merged term is boxed because no second-level merge exists: all six pairs are prime implicants.",
    svg: dld34QmRun1LadderSvg(),
  },

  {
    kind: 'para',
    text: "Stage II lays the six prime implicants against the six obligations. The chart below crosses each row where its term covers the column's minterm, and its structure is visible at a glance: the crosses march in a diagonal braid, and every column catches exactly two of them. A column with one cross would force an essential prime implicant; a column with two offers a choice; this chart offers nothing but choices. The engine's count per column reads $\\{0{:}\\,2,\\ 1{:}\\,2,\\ 2{:}\\,2,\\ 5{:}\\,2,\\ 6{:}\\,2,\\ 7{:}\\,2\\}$, and so no essential prime implicant exists. This is 3.1's cyclic map translated into table form: the same function, the same structural tie, discovered this time by counting instead of seeing.",
  },

  {
    kind: 'table',
    caption: 'Run 1, stage II: the prime implicant chart — every column carries exactly two crosses (the cyclic chart)',
    head: ['PI', '$m_0$', '$m_1$', '$m_2$', '$m_5$', '$m_6$', '$m_7$'],
    rows: [
      ["$x'y'$ (0, 1)", 'X', 'X', '.', '.', '.', '.'],
      ["$x'z'$ (0, 2)", 'X', '.', 'X', '.', '.', '.'],
      ["$y'z$ (1, 5)", '.', 'X', '.', 'X', '.', '.'],
      ["$yz'$ (2, 6)", '.', '.', 'X', '.', 'X', '.'],
      ["$xz$ (5, 7)", '.', '.', '.', 'X', '.', 'X'],
      ["$xy$ (6, 7)", '.', '.', '.', '.', 'X', 'X'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Run the tabulation method end to end on the cyclic flagship',
    steps: [
      "Take $F = \\Sigma(0, 1, 2, 5, 6, 7)$ — three variables, no don't-cares — and list the words grouped by 1-count: $\\{000\\}$, $\\{001, 010\\}$, $\\{101, 110\\}$, $\\{111\\}$.",
      "So, compare neighbouring groups: six merges succeed — $m_0 + m_1 \\to x'y'$, $m_0 + m_2 \\to x'z'$, $m_1 + m_5 \\to y'z$, $m_2 + m_6 \\to yz'$, $m_5 + m_7 \\to xz$, $m_6 + m_7 \\to xy$ — and every parent word is ticked.",
      "Now, attempt the second level: same-dash pairs exist, but none of them differs in exactly one remaining bit, so no quad forms and all six pairs are prime implicants.",
      "Check the chart: six rows, six columns, and the column census $\\{0{:}\\,2, 1{:}\\,2, 2{:}\\,2, 5{:}\\,2, 6{:}\\,2, 7{:}\\,2\\}$ — no single-cross column, hence no essential prime implicant.",
      "Now, close the cover by choice: $\\{x'y', yz', xz\\}$ crosses every column — $m_0, m_1$ by $x'y'$, $m_2, m_6$ by $yz'$, $m_5, m_7$ by $xz$ — and the alternative $\\{x'z', y'z, xy\\}$ does the same in a different braid.",
      "Hence both covers are minimum at $3 \\times 2 = 6$ literals, both engine-verified on all 8 rows, and the tie is genuine: the cyclic chart forces a choice, not a single answer.",
    ],
    answer:
      "No essential PI exists; the two minimum covers are $x'y' + yz' + xz$ and $x'z' + y'z + xy$, at 6 literals either way.",
  },

  {
    kind: 'para',
    text: "Both covers cost $3 \\times 2 = 6$ literals, and the chart also proves that nothing cheaper exists: each prime implicant crosses exactly two columns, six columns need crossing, so at least three rows are required, and three two-literal rows cost six literals — that is the floor. The choice between the two braids is a genuine tie, exactly as the map showed in 3.1, and the tabulation method does not break it for you: stage II can end in a set-cover decision where two options cost the same, and either may ship. What the algorithm adds is not a unique answer but a certificate — every prime implicant enumerated, every obligation counted, the tie itself explained. When a function is not cyclic, the same machinery forces an answer instead, and Run 2 below does exactly that.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The chart is the map, in table form',
    text: "Pair the two readings of $\\Sigma(0, 1, 2, 5, 6, 7)$: on 3.1's map, six 1s each sitting in exactly two legal pairs; in this lesson's chart, six columns each carrying exactly two crosses. Cyclic map, cyclic chart — one structure in two costumes. The map wears geometry (adjacent rectangles, wraparound edges); the chart wears arithmetic (covers and crosses); and every property 3.1 read off the picture — no essentials, two tied covers, six literals either way — the table recovers by counting. That is the whole promise of tabulation: what the eye certifies on a small map, the loop certifies at any size.",
  },
]
