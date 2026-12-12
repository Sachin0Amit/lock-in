import type { Block } from '../../../src/data/library/types'

function ds2RCostTableSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', green = '#059669', violet = '#7c3aed', warning = '#dc2626'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  p.push('<text x="36" y="26" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The unit’s cost table — four operations priced on the 72-berth coach</text>')
  p.push('<text x="36" y="45" ' + F + ' font-size="11.5" fill="' + sec + '">the O(1) prices in emerald · the O(n) shift in red · every witness a pinned number</text>')
  p.push('<text x="36" y="66" ' + F + ' font-size="11" fill="' + sec + '" font-weight="600">operation</text>')
  p.push('<text x="575" y="66" ' + F + ' font-size="11" fill="' + sec + '" font-weight="600" text-anchor="middle">price</text>')
  p.push('<text x="660" y="66" ' + F + ' font-size="11" fill="' + sec + '" font-weight="600">the pinned witness</text>')
  p.push('<line x1="36" y1="76" x2="1004" y2="76" stroke="' + light + '" stroke-width="1"/>')
  const rows = [
    { op: 'access(i) — read berth i', sub: 'any berth, one probe', price: 'O(1)', cheap: true, w1: 'berth 37 → base + 144 · berth 72 → base + 284', w2: 'computed, never walked' },
    { op: 'update(i, x) — swap the passenger', sub: 'in place, no shifts', price: 'O(1)', cheap: true, w1: 'berth 40’s record overwritten', w2: 'zero shifts — re-seated, not moved' },
    { op: 'insert at berth 5, coach full', sub: 'the shift ripples tailward', price: 'O(n)', cheap: false, w1: '67 shifts (72 − 5) · berths 6..72 move', w2: 'the 73rd passenger refused' },
    { op: 'delete at berth 72 — the tail', sub: 'the one-cheap-seat case', price: 'O(1)', cheap: true, w1: 'the last berth empties', w2: 'zero shifts' },
  ]
  for (let r = 0; r < 4; r++) {
    const y = 90 + r * 46, row = rows[r], col = row.cheap ? green : warning
    p.push('<text x="36" y="' + (y + 19) + '" ' + F + ' font-size="12.5" fill="' + ink + '" font-weight="600">' + row.op + '</text>')
    p.push('<text x="36" y="' + (y + 35) + '" ' + F + ' font-size="10.5" fill="' + sec + '">' + row.sub + '</text>')
    p.push('<rect x="520" y="' + (y + 8) + '" width="110" height="26" rx="13" fill="' + col + '"/>')
    p.push('<text x="575" y="' + (y + 25) + '" ' + F + ' font-size="12.5" fill="#ffffff" text-anchor="middle" font-weight="600">' + row.price + '</text>')
    p.push('<text x="660" y="' + (y + 19) + '" ' + F + ' font-size="11" fill="' + mid + '">' + row.w1 + '</text>')
    p.push('<text x="660" y="' + (y + 35) + '" ' + F + ' font-size="10.5" fill="' + sec + '">' + row.w2 + '</text>')
    if (r < 3) p.push('<line x1="36" y1="' + (y + 46) + '" x2="1004" y2="' + (y + 46) + '" stroke="' + panel + '" stroke-width="1"/>')
  }
  p.push('<rect x="36" y="284" width="968" height="46" rx="7" fill="' + panel + '" stroke="' + violet + '" stroke-width="1.3"/>')
  p.push('<text x="52" y="303" ' + F + ' font-size="11" fill="' + ink + '">the boards priced alongside: sentinel length O(n) — strlen walks 9 probes on Ghodegoan · prefix length O(1) — the 9 reads in one</text>')
  p.push('<text x="52" y="320" ' + F + ' font-size="11" fill="' + mid + '">the two verdicts: the prefix buys the O(1) length and the safe concat accounting · the sentinel ties on space here, pays the walk, cannot hold a NUL</text>')
  p.push('<text x="36" y="348" ' + F + ' font-size="11" fill="' + sec + '">the trade named once: contiguity buys the arithmetic and charges the shifting — every row above is that one sentence priced.</text>')
  return '<svg viewBox="0 0 1040 360" role="img" aria-label="The unit’s cost table: four operations priced on the 72-berth coach — access O(1) with berths 37 and 72 as witnesses, update O(1) with berth 40, head insert O(n) with the 67-shift and the refused 73rd passenger, tail delete O(1) with berth 72 — with the string-board prices alongside: sentinel length O(n) at 9 probes on Ghodegoan, prefix length O(1).">' + p.join('') + '</svg>'
}

export const blocks2Rb: Block[] = [
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  { kind: 'para', text: 'A concept map earns its keep only if its edges carry questions — otherwise it is furniture. The unit’s map has three stations and three named edges, and each station asks one question you should be able to answer standing up, without notes, before you call the unit finished. The table recites the three stations with their questions and the witnesses that answer them; the paragraphs after walk them one at a time, slowly enough to audit.' },
  { kind: 'table', caption: 'The three stations of the unit’s concept map, each with its question and the pinned witness that answers it.', head: ['the station', 'the question it asks', 'the pinned witness that answers'], rows: [
    ['1 · the contract — contiguous, fixed capacity', 'what does contiguity buy and charge?', 'buys: berth 37 at base + 144, berth 72 at base + 284, both one probe · charges: the 67-shift, the 73rd refused'],
    ['2 · the arithmetic — base + w·(i−1), the dialects', 'how does memory map the grid?', 'row-major (3,25) → 168 elements · column-major → 194 · 26 elements, 104 bytes apart'],
    ['3 · the bytes — the sentinel vs the prefix', 'where does the string end?', 'the census 9/9/8/8/8/7/10/7 bytes · Ghodegoan 9 + NUL = 10 · Fagane + Hadshi 13 bytes'],
  ] },
  { kind: 'para', text: 'Edge one — the contract, and its question: what does contiguity buy and charge? What it buys is the arithmetic. Because berth i+1 sits immediately after berth i, the whole coach is one address computation: berth 37 is 36 cells — 144 bytes — past the base, and the answer arrives in one multiply and one add, never a walk. The purchase is position-blind: berth 1 at base + 0 and berth 72 at base + 284 cost the same single probe, which is the whole meaning of $O(1)$ — work that does not grow. What it charges is movement: a head-seat in a full house ripples 67 berths tailward, and a 73rd passenger meets a closed door, because 72 was declared at build time. The two halves are not separable — the same contiguity that makes berth 37 computable makes berth 5 expensive — and the honest name for that coupling is the cost table, drawn in full at the end of this section.' },
  { kind: 'para', text: 'Edge two — the arithmetic, and its question: how does memory map the grid? Memory is a line of bytes; the reservation grid is two-dimensional; a DIALECT decides the fold. Row-major lays coach after coach — berth (3,25) at element offset 168 — and column-major lays berth after berth, the same cell at 194; the two dialects disagree by 26 elements, 104 bytes, on that one berth, and by different amounts on almost every other. The arithmetic’s honesty has three named traps. The dialect trap: never mix a 0-based index into a 1-based formula — 0-based (2,24) and 1-based (3,25) name the same berth at byte offset 672, but (2,24) fed to the 1-based formula names somewhere else entirely. The w-trap: the element size is the formula’s silent partner — records at 8 bytes keep the 576 cells but double the grid to 4,608 bytes. And the bay extension folds a third dimension — 1,728 cells, level 2 of coach 3 berth 25 at element offset 744 — the same law one dimension up. The grid is a matrix, and the matrix theory lives in the Mathematics shelf’s Discrete Mathematics, cross-referenced; what this unit owns is the storage order and its price. One more honesty, named lightly: row-major keeps a coach’s berths adjacent, so a machine that walks rows walks kindly — the deep cache story is the computer-organisation book’s, not ours.' },
  { kind: 'para', text: 'Edge three — the bytes, and its question: where does the string end? A string is an array of characters whose length is not stored in the array — so the ending must be marked somewhere, and the two classic answers price differently. The sentinel marks the end inside the data: a NUL byte rides after every name, the census is len + 1, and finding the length is a walk — strlen on Ghodegoan reads 9 cells before the NUL answers. The prefix marks the end before the data: a leading byte holds the length, read in one. On this board the two answers tie on space — 9 bytes for Bhorgiri either way — and differ on everything else: the length access, $O(n)$ against $O(1)$; the payload, where an embedded NUL truncates a sentinel string to Amba at 4 characters while a prefix string has no forbidden byte; and the concatenation, where the prefix knows its room before it builds — the 16-slot board refuses the 20-slot demand up front. The trade-off table is recited whole in the witnesses below.' },
  { kind: 'formula', name: 'The 1D law, recited', latex: '\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)', note: 'With $w = 4$ bytes pinned — berth 37 at base + 144, berth 72 at base + 284, roster position 9 (Indrayani) at base + 32.' },
  { kind: 'formula', name: 'The row-major law, recited', latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + w \\cdot \\big(72 \\cdot (i-1) + (j-1)\\big)', note: 'Coach by coach, 1-based, on $R[1..8][1..72]$ — berth (3,25) at element offset 168, byte offset 672.' },
  { kind: 'formula', name: 'The column-major law, recited', latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + w \\cdot \\big(8 \\cdot (j-1) + (i-1)\\big)', note: 'Berth by berth, 1-based — the same berth (3,25) at element offset 194, byte offset 776, exactly 104 bytes from its row-major address.' },
  { kind: 'formula', name: 'The bay extension, recited', latex: '\\mathrm{LOC}(R[k][i][j]) = \\mathrm{base} + w \\cdot \\big(576 \\cdot (k-1) + 72 \\cdot (i-1) + (j-1)\\big)', note: 'The 3D walk — level 2 of coach 3 berth 25 at $1 \\cdot 576 + 168 = 744$ elements from base.' },
  { kind: 'heading', text: 'The Witnesses Re-Run' },
  { kind: 'para', text: 'A witness re-run is not a summary — it is the number performed again, on the world, aloud. The unit’s witnesses come in three tranches: the contract’s (the coach), the arithmetic’s (the grid), the bytes’ (the board). Take them in order, pencil in hand, and treat any witness you cannot re-derive as a debt — the week plan in the craft census is where such debts get paid. Nothing below is new; everything below is re-run, which is the review’s whole method.' },
  { kind: 'para', text: 'Tranche one: the coach. The offset ledger re-prices the landmark berths in one subtraction each — the law does the same work at every row, which is the position-blind honesty in tabular form.' },
  { kind: 'table', caption: 'The offset ledger re-run — the 1D law with w = 4 on the coach and the roster.', head: ['the cell', 'the law', 'the offset'], rows: [
    ['berth 1 — the first cell', 'base + 4·(1−1)', 'base + 0'],
    ['berth 37 — the contract witness', 'base + 4·36', 'base + 144'],
    ['berth 40 — the update witness', 'base + 4·39', 'base + 156'],
    ['berth 72 — the tail', 'base + 4·71', 'base + 284'],
    ['roster position 9 — Indrayani', 'base + 4·8', 'base + 32'],
  ] },
  { kind: 'para', text: 'The adjacency witnesses ride the same ledger. Berth 37 to berth 60 is 60 − 37 = 23 berths forward; berth 37 to berth 1 is 37 − 1 = 36 berths back — contiguity is symmetric arithmetic, both directions one subtraction, and neither walk ever touches the cells in between. Priced in bytes, the two hops are 23 × 4 = 92 bytes forward and 36 × 4 = 144 bytes back — and the backward figure is exactly the offset that seats berth 37 at base + 144 from berth 1: the adjacency law and the offset law are one law wearing two uniforms. The insert trap and its two quiet siblings complete the tranche.' },
  { kind: 'derivation',
    title: 'The insert trap, re-run',
    statement: 'A full 72-berth coach receives a walk-up passenger who must sit at berth 5. Count the shifts, and name what happens to the 73rd passenger.',
    steps: [
      { label: 'Open the coach', formula: 'n = 72, \\text{ full}', explanation: 'The coach declared 72 berths at build time and every berth is taken — the fixed-capacity contract has no spare cell.' },
      { label: 'Insert at berth 5', formula: 'i = 5', explanation: 'The newcomer must occupy berth 5, so every passenger from berth 6 to berth 72 must move one cell toward the tail to open the seat.' },
      { label: 'Count the shift', formula: '72 - 5 = 67', explanation: 'Berths 6..72 is 67 berths, each shifted one cell — the contiguous contract charges the full tail for one head-seat.' },
      { label: 'The 73rd passenger', formula: '72 \\text{ stays } 72', explanation: 'The coach cannot grow mid-journey: the 73rd passenger is refused at the door — the full-coach honesty.' },
    ],
    result: '67 shifts and one refusal — inserting at berth 5 of a full coach moves berths 6..72 and turns the 73rd passenger away: the price $O(n)$ named in witnesses.' },
  { kind: 'para', text: 'The two cheap siblings deserve their re-run too, because the exam loves the contrast. Cancel berth 72 — the tail — and the last berth simply empties: zero shifts, the one-cheap-seat case, priced $O(1)$. Swap the passenger at berth 40 — the in-place update — and one record at base + 156 is overwritten: zero shifts again, the record re-seated where it sat. The pattern to carry forward: the arithmetic is free, movement is expensive, and growth is impossible — three facts, one contract.' },
  { kind: 'para', text: 'Tranche two: the grid. The reservation grid $R[1..8][1..72]$ holds 8 × 72 = 576 cells; at 4 bytes a record, the whole grid is 2,304 bytes — one contiguous run, however it is folded. The probe census re-priced the chapter 1 register on it: berth (3,25) row-major sits 168 elements — 672 bytes — from base, and the arithmetic computes that in one; walking it cell by cell would cost the walk, all 168 reads, which is exactly the trade the contract names. The two dialects are re-walked side by side on the same berth, then compared.' },
  { kind: 'derivation',
    title: 'Row-major, re-run on (3,25)',
    statement: 'The reservation grid is stored row-major with base at the first cell and $w = 4$. Compute berth (coach 3, berth 25).',
    steps: [
      { label: 'Name the dialect', explanation: 'Row-major lays the grid coach by coach: all 72 berths of coach 1, then all 72 of coach 2, and so on — C1’s street followed by C2’s.' },
      { label: 'Skip the earlier coaches', formula: '72 \\cdot (3-1) = 144', explanation: 'Two whole coaches precede coach 3 in the row-major line: 2 × 72 = 144 cells already passed.' },
      { label: 'Walk into the coach', formula: '144 + (25-1) = 168', explanation: 'Berth 25 is the 24th cell of coach 3’s run — element offset 168 from base.' },
      { label: 'Price the bytes', formula: '168 \\times 4 = 672', explanation: 'Each cell holds a 4-byte PNR record, so the byte offset is 672 — one multiply and two adds, never a walk.' },
    ],
    result: 'Row-major, berth (3,25) sits at element offset 168 — byte offset 672 from base.' },
  { kind: 'derivation',
    title: 'Column-major, re-run on the same berth',
    statement: 'The same grid, the same berth — but stored column-major. Compute (3,25) again, and measure the disagreement.',
    steps: [
      { label: 'Name the dialect', explanation: 'Column-major lays the grid berth by berth: berth 1 of all eight coaches, then berth 2, and so on — the berth columns laid end to end.' },
      { label: 'Skip the earlier berths', formula: '8 \\cdot (25-1) = 192', explanation: 'Twenty-four berth-columns precede berth 25 in the column-major line: 24 × 8 = 192 cells already passed.' },
      { label: 'Walk into the column', formula: '192 + (3-1) = 194', explanation: 'Coach 3 is the third entry in berth 25’s column — element offset 194 from base.' },
      { label: 'Price and compare', formula: '194 \\times 4 = 776', explanation: 'Byte offset 776 — and against row-major’s 672 the two dialects disagree by 26 elements, 104 bytes, on this single berth.' },
    ],
    result: 'Column-major, the same berth (3,25) sits at element offset 194 — byte offset 776, exactly 104 bytes from its row-major address.' },
  { kind: 'para', text: 'The corner witnesses bracket both walks: berth (1,1) is the base in both dialects — zero coaches and zero berths walked either way — and berth (8,72) is the last element of the row-major line at offset 575, with all 576 cells accounted. The dialect trap re-runs on the same stage: the 0-based formula computes base + 4·(72·i + j), and 0-based (2,24) lands at 72·2 + 24 = 168 elements, byte offset 672 — the identical cell the 1-based formula (3,25) names through 72·(3−1) + (25−1) = 168. Two counting conventions, one berth, 672 bytes. But feed (2,24) carelessly into the 1-based formula and the arithmetic dutifully computes 72·1 + 23 = 95 — a different cell entirely — which is why the trace discipline always names the counting convention first.' },
  { kind: 'table', caption: 'The two dialects on one berth — the disagreement drawn in both units.', head: ['the dialect', 'the formula on (3,25)', 'element offset', 'byte offset'], rows: [
    ['row-major — coach by coach', '72·(3−1) + (25−1)', '168', '672'],
    ['column-major — berth by berth', '8·(25−1) + (3−1)', '194', '776'],
    ['the disagreement', '194 − 168 = 26 elements', '26', '104'],
  ] },
  { kind: 'para', text: 'The w-trap and the bay extension close the tranche. Double the record to $w = 8$ and the cell census does not move — still 576 cells — while the byte census doubles to 4,608: the element size is the formula’s silent partner, and every byte answer in the ledger above silently multiplied by it. Stack the bays three levels high and the census triples its dimensions, not its law: 8 × 72 × 3 = 1,728 cells, and level 2 of coach 3 berth 25 sits one full level of 576 cells past the grid’s base row, at 1·576 + 168 = 744 elements — the same two moves, one dimension up: skip the slabs, then walk within the slab.' },
  { kind: 'para', text: 'Tranche three: the board. The station-name census re-counts every name with the sentinel riding — and the byte column is the character column plus one, all the way down, because the NUL always rides.' },
  { kind: 'table', caption: 'The station-name board, re-censused — characters, then bytes null-terminated (len + 1).', head: ['the station', 'characters', 'bytes null-terminated'], rows: [
    ['Ambavane', '8', '9'],
    ['Bhorgiri', '8', '9'],
    ['Cheladi', '7', '8'],
    ['Dhamane', '7', '8'],
    ['Ekveera', '7', '8'],
    ['Fagane', '6', '7'],
    ['Ghodegoan', '9', '10'],
    ['Hadshi', '6', '7'],
  ] },
  { kind: 'para', text: 'The board’s witnesses re-run in one breath. The length census: strlen on Ghodegoan walks 9 probes to find the NUL — $O(n)$ — and a board with no sentinel at all over-reads until it happens on some zero byte, because the sentinel’s absence is the only evidence the walk has. The prefix on the same board: the leading byte reads the 9 in one — $O(1)$ — at the same byte count, len + 1, so space ties here and only the accesses differ. The sentinel honesty: a board holding Amba NUL vane reads as Amba — 4 characters, though 9 cells are occupied — the census silently wrong, and the embedded-NUL restriction named: the sentinel cannot hold in its payload the very byte it uses as its mark. The comparison honesty: equality walks both strings to the FIRST difference — Bhorgiri against Bhorgiri agrees everywhere; Bhorgiri against a one-typo copy stops at the 8th byte. And the roster census: the longest passenger name, Indrayani, is 9 characters — 10 bytes with the sentinel riding, exactly Ghodegoan’s arithmetic on a different board.' },
  { kind: 'derivation',
    title: 'Fagane + Hadshi, re-run',
    statement: 'Concatenate the two shortest station names on a null-terminated board; then ask a 16-slot board holding Ghodegoan to hold two such names.',
    steps: [
      { label: 'Take the names', formula: '6 + 6 = 12', explanation: 'Fagane holds 6 characters and Hadshi holds 6 — together 12 characters of payload.' },
      { label: 'Add the sentinel', formula: '12 + 1 = 13', explanation: 'The NUL rides once, at the end of the pair — 13 bytes null-terminated.' },
      { label: 'Check the capacity honesty', formula: '10 + 10 = 20 > 16', explanation: 'A 16-slot board holds Ghodegoan at 10 of 16 slots — but two such names demand 20 slots against 16 declared, and the concatenation overflows.' },
      { label: 'Name the class', formula: 'O(n)', explanation: 'The copy reads every character of both names once — linear work in the payload copied, and the overflow verdict arrives only after the counting is done.' },
    ],
    result: 'Fagane + Hadshi: 12 characters, 13 bytes null-terminated — and the 20-slot demand overflows a 16-slot board.' },
  { kind: 'para', text: 'The two verdicts, recited whole, close the board. The prefix wins the $O(1)$ length and the safe concat accounting — it knows its room before it builds — but it pays a byte per string for the privilege. The sentinel saves that byte on ASCII boards and ties the prefix on space here, yet costs the $O(n)$ walk for every length question and cannot hold a NUL in its payload. Neither verdict is a winner: the trade-off is priced, and the engineer buys the pair of prices that fits the board at hand. The language libraries that chose between them — C’s sentinel, Pascal’s prefix — are the C Programming and Java books’ territory; this book owns the structure underneath, and the structure is now recited.' },
  { kind: 'para', text: 'The cost table gathers the whole re-run into the chapter’s four priced rows, with the string boards priced alongside. Three of the four rows ride the arithmetic; one row rides the shift; and the exam’s eye goes straight to the one red cell — that asymmetry is the unit’s argument in a single picture. Read it once as a table and once as a sentence: contiguity buys the arithmetic and charges the shifting.' },
  { kind: 'figure', caption: 'The unit’s cost table: four operations priced on the 72-berth coach — access $O(1)$ (berth 37 at base + 144, berth 72 at base + 284), update $O(1)$ (berth 40, zero shifts), head insert $O(n)$ (the 67-shift, the 73rd refused), tail delete $O(1)$ (berth 72, zero shifts) — with the string boards priced alongside: sentinel length $O(n)$ at 9 probes on Ghodegoan, prefix length $O(1)$.', svg: ds2RCostTableSvg() },
  { kind: 'terms', items: [
    { term: 'contiguity', def: 'The promise that cell i+1 sits immediately after cell i in memory — the fact the whole address arithmetic stands on.' },
    { term: 'fixed capacity', def: 'The 72 berths are declared at build time and never grow; the 73rd passenger is refused at the door.' },
    { term: 'address arithmetic', def: 'Computing a cell’s address instead of searching for it — $\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)$, one multiply and one add.' },
    { term: 'row-major', def: 'The grid laid onto the line coach by coach — berth (3,25) at element offset 168, byte offset 672.' },
    { term: 'column-major', def: 'The grid laid onto the line berth by berth — the same berth at element offset 194, byte offset 776, 104 bytes away.' },
    { term: 'the w-trap', def: 'The element size is the formula’s silent partner — 576 cells at 8 bytes each double the grid to 4,608 bytes without moving a cell.' },
    { term: 'sentinel', def: 'The NUL byte that ends a string inside the data — the census is len + 1, and finding the length is an $O(n)$ walk.' },
    { term: 'length prefix', def: 'The leading byte that stores the length up front — read in one, $O(1)$, at the price of a byte per string.' },
    { term: 'the insert trap', def: 'One head-seat in a full coach costs 67 shifts — contiguity’s charge for making room in the middle of a line.' },
    { term: 'the cost table', def: 'Operations priced by growth class on the contract-plus-implementation pair — the honest difference between futures.' },
  ] },
  { kind: 'para', text: 'That is the whole re-run: three tranches, every pinned number performed again — the ledger subtracted, the shifts recounted, both dialects walked on the one berth, the board re-censused byte by byte. If any witness above still feels like a fact to memorise rather than a walk you can repeat, that witness is your study debt, and the week plan two sections ahead is the schedule for paying it. Nothing in the unit is beyond re-derivation from the coach, the grid, the board and the roster — which was the point of keeping the world small and our own.' },
]
