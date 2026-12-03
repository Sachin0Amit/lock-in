import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 3 "Simplification of Boolean Functions"
 * (STAGED OPEN: CS RUN 21, 2026-12-03, shipped seat 3.1 'The Map Method:
 * Two and Three Variables' (V-DLD31, key [3,0,2,4,1]) complete - authored
 * orchestrator-solo after the subagent gateway wall (8 launch deaths);
 * seats 3.2, 3.3, 3.4 and 3.R ride RUN 22 per the time-budget law, with
 * their specs + the full pin engine + both reference extracts banked in
 * docs/research/dld-ch03-wip/).
 *
 * PROVENANCE: ground = the RUN 21 reference scans banked under citation
 * keys `cs-dld-mano-ch3` (Mano, Digital Logic and Computer Design, ch.3 -
 * Drive cs-14, real book; extract docs/research/dld-ch03-wip/mano-ch3-ref.txt,
 * PDF pages 78-115 = book pages 65-102) and `cs-dld-nptel-kmap-qm`
 * (NPTEL Digital Systems 106108099, Module 2 K-map + Quine-McCluskey
 * lectures, internet; extract docs/research/dld-ch03-wip/nptel-kmap-qm-ref.txt)
 * - both logged in docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE
 * absolute: every roster, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_dld3.py (brute-force truth-table
 * verification, exhaustive pair/quad/octet censuses, full Quine-McCluskey
 * runs) and closed by the Z census (scripts/verify-cs-book2-ch03.ts).
 */

// ==================== seat 3.1 — part-dld31-a.ts ====================

/* ------------------------------------------------------------------ */
/* SVG builders — seat 3.1 The Map Method: Two and Three Variables    */
/* ------------------------------------------------------------------ */

/** The three-variable map skeleton: Gray columns, wraparound band, cell ids. */
export function dld31GrayWrapSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const cols = [0, 1, 3, 2] // Gray column values yz
  const colLabels = ['00', '01', '11', '10']
  const cw = 64, ch = 52, x0 = 96, y0 = 64
  let cells = ''
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      const m = r * 4 + cols[c]
      const cx = x0 + c * cw, cy = y0 + r * ch
      cells += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/>`
      cells += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 5}" font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>m${m}</text>`
    }
  }
  let colHeads = ''
  for (let c = 0; c < 4; c++) {
    colHeads += `<text x="${x0 + c * cw + cw / 2}" y="${y0 - 12}" font-size="13" font-weight="600" fill="#2563eb" text-anchor="middle" ${halo}>${colLabels[c]}</text>`
  }
  const rowHeads = `<text x="${x0 - 14}" y="${y0 + ch / 2 + 5}" font-size="13" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x = 0</text>` +
    `<text x="${x0 - 14}" y="${y0 + ch + ch / 2 + 5}" font-size="13" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x = 1</text>`
  const yzTitle = `<text x="${x0 + 2 * cw}" y="26" font-size="13" fill="#64748b" text-anchor="middle" ${halo}>columns y z (Gray order)</text>`
  const xTitle = `<text x="30" y="${y0 + ch}" font-size="13" fill="#64748b" text-anchor="middle" ${halo}>rows x</text>`
  // wraparound band: left column and right column share y=0
  const bandY = y0 + 2 * ch + 20
  const band = `<path d="M ${x0 + cw / 2} ${y0 + 2 * ch + 4} C ${x0 + cw / 2} ${bandY + 10}, ${x0 + 3 * cw + cw / 2} ${bandY + 10}, ${x0 + 3 * cw + cw / 2} ${y0 + 2 * ch + 4}" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#dld31arr)"/>`
  const bandLabel = `<text x="${x0 + 2 * cw}" y="${bandY + 14}" font-size="12.5" fill="#7c3aed" text-anchor="middle" ${halo}>yz = 00 and yz = 10 both carry y = 0 — the map WRAPS</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 230" role="img" aria-label="A three-variable Karnaugh map skeleton: two rows labelled x equals 0 and x equals 1, four columns labelled y z in Gray order 00, 01, 11, 10, cell identifiers m0 through m7, and a wraparound band joining the leftmost and rightmost columns because both carry y equals 0." font-family="${F}">
  <defs><marker id="dld31arr" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#7c3aed"/></marker></defs>
  ${yzTitle}${xTitle}${colHeads}${rowHeads}${cells}${band}${bandLabel}
</svg>`
}

/** The group-size ladder: pair, quad, octet and the literals they keep. */
export function dld31GroupLadderSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const rung = (y: number, title: string, expr: string, lits: string, note: string, accent: string) =>
    `<rect x="18" y="${y}" width="404" height="52" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.4"/>` +
    `<text x="36" y="${y + 22}" font-size="13.5" font-weight="600" fill="#1e293b" ${halo}>${title}</text>` +
    `<text x="36" y="${y + 41}" font-size="12.5" fill="#64748b" ${halo}>${note}</text>` +
    `<text x="322" y="${y + 26}" font-size="15" font-weight="700" fill="${accent}" text-anchor="end" ${halo}>${expr}</text>` +
    `<text x="322" y="${y + 43}" font-size="11.5" fill="#64748b" text-anchor="end" ${halo}>${lits}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 212" role="img" aria-label="The group-size ladder on a three-variable map: a pair of two cells keeps two literals, a quad of four cells keeps one literal, an octet of eight cells keeps zero literals and reads as the constant 1." font-family="${F}">
  ${rung(12, 'single cell', 'x\u2032yz', '3 literals', 'the minterm itself — no grouping', '#dc2626')}
  ${rung(70, 'pair (2 cells)', 'yz', '2 literals', 'two adjacent cells — one variable changes', '#d97706')}
  ${rung(128, 'quad (4 cells)', 'z', '1 literal', 'a 1x4, 2x2 or 4x1 rectangle — two variables change', '#2563eb')}
  ${rung(186 - 6, 'octet (8 cells)', '1', '0 literals', 'the whole map — every variable changes', '#059669')}
</svg>`
}

/** Twin mini-maps: the two tied minimum covers of the cyclic flagship. */
export function dld31CyclicCoversSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const cols = [0, 1, 3, 2]
  const cw = 46, ch = 40
  const mini = (x0: number, y0: number, ones: number[], groups: number[][], accent: string, title: string, expr: string): string => {
    let s = ''
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const m = r * 4 + cols[c]
        const cx = x0 + c * cw, cy = y0 + r * ch
        const isOne = ones.includes(m)
        s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${isOne ? accent : '#ffffff'}" fill-opacity="${isOne ? 0.14 : 1}" stroke="#1e293b" stroke-width="1"/>`
        s += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 4}" font-size="11.5" font-weight="${isOne ? 700 : 400}" fill="${isOne ? accent : '#94a3b8'}" text-anchor="middle" ${halo}>${isOne ? '1' : '0'}</text>`
      }
    }
    // group outlines: 1x2 horizontal pairs (cells in same row, adjacent cols incl wrap) or vertical pairs
    for (const g of groups) {
      const pos = g.map(m => {
        const r = Math.floor(m / 4), cv = m % 4
        const c = cols.indexOf(cv)
        return { r, c }
      })
      const sameRow = pos.every(p => p.r === pos[0].r)
      if (sameRow && pos.length === 2) {
        const r = pos[0].r
        const c1 = Math.min(pos[0].c, pos[1].c), c2 = Math.max(pos[0].c, pos[1].c)
        if (c2 - c1 === 1) {
          s += `<rect x="${x0 + c1 * cw + 3}" y="${y0 + r * ch + 3}" width="${2 * cw - 6}" height="${ch - 6}" fill="none" stroke="${accent}" stroke-width="2"/>`
        } else {
          // wraparound pair (cols 0 and 3): draw two end-caps
          s += `<rect x="${x0 + 3}" y="${y0 + r * ch + 3}" width="${cw - 6}" height="${ch - 6}" fill="none" stroke="${accent}" stroke-width="2"/>`
          s += `<rect x="${x0 + 3 * cw + 3}" y="${y0 + r * ch + 3}" width="${cw - 6}" height="${ch - 6}" fill="none" stroke="${accent}" stroke-width="2"/>`
        }
      } else if (pos.length === 2) {
        const c = pos[0].c
        s += `<rect x="${x0 + c * cw + 3}" y="${y0 + 3}" width="${cw - 6}" height="${2 * ch - 6}" fill="none" stroke="${accent}" stroke-width="2"/>`
      }
    }
    s += `<text x="${x0 + 2 * cw}" y="${y0 - 26}" font-size="12.5" font-weight="700" fill="${accent}" text-anchor="middle" ${halo}>${title}</text>`
    s += `<text x="${x0 + 2 * cw}" y="${y0 - 10}" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>${expr}</text>`
    return s
  }
  const onesF = [0, 1, 2, 5, 6, 7]
  const left = mini(52, 118, onesF, [[0, 1], [2, 6], [5, 7]], '#2563eb', 'cover A', 'x\u2032y\u2032 + yz\u2032 + xz')
  const right = mini(268, 118, onesF, [[0, 2], [1, 5], [6, 7]], '#7c3aed', 'cover B', 'x\u2032z\u2032 + y\u2032z + xy')
  const head = `<text x="220" y="24" font-size="13.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>F = \u03a3(0, 1, 2, 5, 6, 7) — no essential prime implicant</text>`
  const head2 = `<text x="220" y="42" font-size="12.5" fill="#64748b" text-anchor="middle" ${halo}>two minimum covers, both 6 literals, both engine-verified — pick either</text>`
  const tail = `<text x="220" y="216" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>cover A pairs: {0,1} {2,6} {5,7}  ·  cover B pairs: {0,2} {1,5} {6,7}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 228" role="img" aria-label="Twin three-variable maps of the cyclic function F with minterms 0, 1, 2, 5, 6 and 7: cover A groups pairs 0-1, 2-6 and 5-7 reading x-prime y-prime plus y z-prime plus x z; cover B groups pairs 0-2, 1-5 and 6-7 reading x-prime z-prime plus y-prime z plus x y. Both cost six literals." font-family="${F}">${head}${head2}${left}${right}${tail}</svg>`
}

/** Solution figure: the 2-variable map walk for Sigma(0,2). */
export function dld31TwoVarWalkSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const cw = 62, ch = 50, x0 = 130, y0 = 58
  const cells = [[0, 1], [2, 3]] // m index: row x, col y
  let s = ''
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const m = cells[r][c]
      const cx = x0 + c * cw, cy = y0 + r * ch
      const isOne = m === 0 || m === 2
      s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${isOne ? '#059669' : '#ffffff'}" fill-opacity="${isOne ? 0.14 : 1}" stroke="#1e293b" stroke-width="1.2"/>`
      s += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 5}" font-size="14" font-weight="700" fill="${isOne ? '#059669' : '#94a3b8'}" text-anchor="middle" ${halo}>${isOne ? '1' : '0'}</text>`
      s += `<text x="${cx + cw / 2}" y="${cy + ch - 8}" font-size="10.5" fill="#64748b" text-anchor="middle" ${halo}>m${m}</text>`
    }
  }
  const colHeads = `<text x="${x0 + cw / 2}" y="${y0 - 12}" font-size="12.5" font-weight="600" fill="#2563eb" text-anchor="middle" ${halo}>y = 0</text><text x="${x0 + cw + cw / 2}" y="${y0 - 12}" font-size="12.5" font-weight="600" fill="#2563eb" text-anchor="middle" ${halo}>y = 1</text>`
  const rowHeads = `<text x="${x0 - 12}" y="${y0 + ch / 2 + 4}" font-size="12.5" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x = 0</text><text x="${x0 - 12}" y="${y0 + ch + ch / 2 + 4}" font-size="12.5" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x = 1</text>`
  const outline = `<rect x="${x0 + 3}" y="${y0 + 3}" width="${cw - 6}" height="${2 * ch - 6}" fill="none" stroke="#059669" stroke-width="2"/>`
  const read = `<text x="150" y="196" font-size="13" font-weight="600" fill="#059669" ${halo}>group {m0, m2}: both cells have y = 0, x varies</text>`
  const read2 = `<text x="150" y="214" font-size="13" font-weight="600" fill="#059669" ${halo}>reading: \u03a3(0, 2) = y\u2032  (one literal saved per cell pair)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 224" role="img" aria-label="Two-variable map walk: the function with ones at minterms 0 and 2, drawn as a two-by-two grid with row x and column y; the two ones sit in the y equals 0 column, so the pair reads y-prime." font-family="${F}">${colHeads}${rowHeads}${s}${outline}${read}${read2}</svg>`
}

/** Solution figure: the essential-PI drama on G = Sigma(1,3,4,5,7). */
export function dld31EssentialGSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const cols = [0, 1, 3, 2]
  const cw = 50, ch = 42, x0 = 60, y0 = 74
  const ones = [1, 3, 4, 5, 7]
  let s = ''
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      const m = r * 4 + cols[c]
      const cx = x0 + c * cw, cy = y0 + r * ch
      const isOne = ones.includes(m)
      s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${isOne ? '#2563eb' : '#ffffff'}" fill-opacity="${isOne ? 0.12 : 1}" stroke="#1e293b" stroke-width="1"/>`
      s += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 4}" font-size="12.5" font-weight="${isOne ? 700 : 400}" fill="${isOne ? '#2563eb' : '#94a3b8'}" text-anchor="middle" ${halo}>${isOne ? '1' : '0'}</text>`
      s += `<text x="${cx + cw / 2}" y="${cy + ch - 7}" font-size="9.5" fill="#64748b" text-anchor="middle" ${halo}>m${m}</text>`
    }
  }
  // m4 sits in exactly one pair {4,5}: horizontal pair in row x=1 between cols 0 and 1
  const essential = `<rect x="${x0 + 3}" y="${y0 + ch + 3}" width="${2 * cw - 6}" height="${ch - 6}" fill="none" stroke="#d97706" stroke-width="2.2"/>`
  const m4mark = `<circle cx="${x0 + cw / 2}" cy="${y0 + ch + ch / 2}" r="15" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 3"/>`
  const head = `<text x="170" y="28" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>G = \u03a3(1, 3, 4, 5, 7)</text>`
  const head2 = `<text x="170" y="46" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>m4 (dashed) joins only m5 — the pair {4,5} = xy\u2032 is ESSENTIAL</text>`
  const tail = `<text x="170" y="196" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>after the essential xy\u2032, the remainder {1, 3, 7} closes two ways:</text>`
  const tail2 = `<text x="170" y="212" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>cover P = xy\u2032 + x\u2032z + yz   or   cover Q = xy\u2032 + y\u2032z + yz</text>`
  const colHeads = ['00', '01', '11', '10'].map((l, c) => `<text x="${x0 + c * cw + cw / 2}" y="${y0 - 10}" font-size="11.5" font-weight="600" fill="#2563eb" text-anchor="middle" ${halo}>${l}</text>`).join('')
  const rowHeads = `<text x="${x0 - 10}" y="${y0 + ch / 2 + 4}" font-size="11.5" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x=0</text><text x="${x0 - 10}" y="${y0 + ch + ch / 2 + 4}" font-size="11.5" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x=1</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 224" role="img" aria-label="The map of G with ones at minterms 1, 3, 4, 5 and 7: minterm 4 is circled dashed and joins only minterm 5, making the pair x y-prime essential; after it the remainder closes either as x-prime z plus y z or as y-prime z plus y z." font-family="${F}">${head}${head2}${colHeads}${rowHeads}${s}${essential}${m4mark}${tail}${tail2}</svg>`
}

export const blocks31a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 2 ended with two honest complaints about algebraic simplification. First, it works — the theorems of seat 2.2 really do shrink expressions. Second, it is *awkward*: there are no rules that tell you which theorem to apply next, or when to stop, or whether the answer you reached is actually the smallest one. Minimization by pure algebra is a walk without a map. This chapter hands you the map — literally. The **map method** turns the truth table into a picture in which the algebra becomes seeing: the biggest legal block of 1s you can draw *is* the simplest term you can write.',
  },
  {
    kind: 'para',
    text: 'The idea is old enough to have two names. Edward Veitch proposed the diagram in 1952 as a refinement of the Venn diagram, and Maurice Karnaugh popularised a slightly re-ordered version in 1953; you will hear both "Veitch diagram" and "Karnaugh map", and the working shorthand is simply **K-map**. What Karnaugh saw is that a truth table wastes its strongest asset: *adjacency*. Two truth-table rows that differ in exactly one input sit anywhere at all in the table, but on a properly laid-out map they are forced to be physical neighbours — and the human eye is extraordinarily good at finding neighbours.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on exactly *how* the table becomes the map, because the folding is where beginners lose the thread. A truth table for three variables lists eight rows in counting order, index 0 to 7. The map keeps all eight outcomes but re-files them by their coordinate: the row is x, the column is the Gray-coded pair yz, and the cell holding row i\u2019s outcome is named m followed by that index. Same eight answers, two different filing cabinets — and the second cabinet is arranged so that any two answers whose questions differ in one bit sit in touching drawers. When you place a function on the map you are not computing anything new; you are re-filing the truth table so that its structure becomes visible.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why pictures beat procedures here',
    text: 'Algebraic minimization is a search problem: at every step many theorems apply, and only some lead to the minimum. The map replaces the search with perception: every legal group of adjacent 1s *is* a valid product term, and bigger groups are always simpler terms. You do not choose the theorems — you choose the groups. The procedure becomes: place the 1s, see the biggest blocks, write them down.',
  },
  {
    kind: 'heading',
    text: 'The two-variable map: four cells, four minterms',
  },
  {
    kind: 'para',
    text: 'A Boolean function of two variables x and y has four input combinations, so its map has four cells — one per **minterm**, exactly as seat 2.3 defined them. Lay the grid with x labelling the rows (x = 0 on top, x = 1 below) and y labelling the columns (y = 0 left, y = 1 right). The cells then carry the minterm numbers m0, m1, m2, m3 in the reading order of the minterm index: m0 = x\u2032y\u2032 at top-left, m1 = x\u2032y top-right, m2 = xy\u2032 bottom-left, m3 = xy bottom-right. Marking a 1 in the cells where the function is true and a 0 elsewhere reproduces the truth table exactly — the map *is* the truth table, folded into a square.',
  },
  {
    kind: 'para',
    text: 'Now the payoff. Any two cells that share an edge differ in exactly one variable, so a group of two 1s lets that variable vanish by the complement law of seat 2.2. The engine pins the complete census of two-variable pair readings: \u03a3(1, 3) = y (the right column — both cells have y = 1, x varies), \u03a3(0, 2) = y\u2032 (the left column — both cells have y = 0), \u03a3(2, 3) = x (the bottom row) and \u03a3(0, 1) = x\u2032 (the top row). Each pair reads as the one literal the two cells share. And if all four cells are 1, the group is the whole map and the function reads as the constant 1 — no literals at all.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read a two-variable map cold',
    steps: [
      'Take F = \u03a3(1, 3) — the engine-verified list from the pin table. Place the 1s: m1 = x\u2032y and m3 = xy, the two cells of the right-hand column.',
      'Look for the biggest legal group: the two 1s are vertically adjacent (x = 0 above, x = 1 below), so they form one column group of two cells.',
      'Read the group: the cell values share y = 1, while x takes both 0 and 1 inside the group — the varying variable drops out.',
      'Hence F = y, a single literal. Check it against the minterms: m1 = x\u2032y and m3 = xy both contain y, and no other minterm does.',
    ],
    answer: 'F = \u03a3(1, 3) = y',
  },
  {
    kind: 'para',
    text: 'The two-variable map is almost too small to be interesting, but it fixes the discipline that everything below reuses: **place the 1s, find the biggest rectangle of adjacent 1s, read off the literals that stay constant inside it.** A group of one cell keeps all its literals (the bare minterm); a pair keeps one fewer; and each doubling of the group halves the literal count again. That trade — bigger group, simpler term — is the entire engine room of this chapter.',
  },
  {
    kind: 'heading',
    text: 'Three variables and the Gray column order',
  },
  {
    kind: 'para',
    text: 'With three variables x, y, z there are eight minterms, and the map becomes a 2\u00d74 grid: the rows still carry x, and the four columns now carry the pair yz. Here is the one genuinely new idea of the seat: the columns are **not** ordered 00, 01, 10, 11 as counting habit suggests. They are ordered in a **Gray code** — 00, 01, 11, 10 — in which neighbouring columns differ in exactly one bit. Under the ordinary order, columns 01 and 10 would sit side by side while differing in *both* bits; adjacency would be destroyed. The Gray order guarantees that any two horizontally neighbouring cells differ in exactly one variable, which is precisely the condition for a legal pair.',
  },
  {
    kind: 'figure',
    caption: 'The three-variable map skeleton. Columns carry yz in Gray order 00, 01, 11, 10; the minterm numbers follow the index rule m = 4x + yz. The purple band marks the wraparound: the leftmost column (yz = 00) and the rightmost (yz = 10) are adjacent because both carry y = 0.',
    svg: dld31GrayWrapSvg(),
  },
  {
    kind: 'para',
    text: 'Read the cell identifiers off the skeleton once, slowly, because every later seat assumes you can place minterms without hesitation. Row x = 0 holds m0, m1, m3, m2 — the Gray column order scrambles the last two — and row x = 1 holds m4, m5, m7, m6 in the same scrambled pattern. The wraparound band in the figure is not decoration: the left column (yz = 00, cells m0 and m4) and the right column (yz = 10, cells m2 and m6) are *adjacent*, because both columns carry y = 0. The map is a cylinder, not a rectangle. Students who forget the wraparound lose exactly the groups that examinations love: the four cells m0, m2, m4, m6 — both wraparound columns together — form one legal quad reading z\u2032.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The wraparound is the most-missed adjacency',
    text: 'On a three-variable map, the columns yz = 00 and yz = 10 are neighbours. A quad that uses cells from both ends of the map — \u03a3(0, 2, 4, 6) = z\u2032 — is perfectly legal and drops two literals at once. Before you conclude that a 1 is isolated, check the far edge of the map.',
  },
  {
    kind: 'para',
    text: 'The engine pins the census of three-variable group readings that this chapter will reuse as vocabulary. The wraparound quad: \u03a3(0, 2, 4, 6) = z\u2032 — every cell has z = 0, while x and y each take both values. A right-column pair: \u03a3(3, 7) = yz. A full top block: \u03a3(0, 1, 2, 3) = x\u2032 — the whole x = 0 row, both varying variables dropping at once. A vertical stripe: \u03a3(1, 3, 5, 7) = z. A bottom-row pair: \u03a3(6, 7) = xy. And the degenerate case: all eight cells 1 reads as the constant 1. Notice the pattern in the literal counts — a single cell keeps 3 literals, a pair keeps 2, a quad keeps 1, the octet keeps 0. Every group of 2\u1d4f cells kills k literals, because k variables get to vary inside the group and only the constant ones survive into the term.',
  },
  {
    kind: 'figure',
    caption: 'The group-size ladder. Each doubling of a legal group strips one more literal from the reading: the minterm x\u2032yz (3 literals), a pair yz (2), a quad z (1), the octet (0 — the constant 1). Literal count is wire count, and wire count is cost.',
    svg: dld31GroupLadderSvg(),
  },
  {
    kind: 'formula',
    name: 'The group-size law',
    latex: '2^k \\text{ cells in a legal group} \\;\\Rightarrow\\; n - k \\text{ literals in its reading}',
    note: 'n = number of variables (here 3). A legal group of 2\u1d4f cells lets k variables take both values, and only the n \u2212 k constants survive into the term.',
  },
  {
    kind: 'para',
    text: 'The connection between the picture and the algebra is worth one explicit look, because it is the theorem that licenses everything the map does. Two adjacent cells differ in exactly one variable; their minterms are therefore identical except that one carries the variable and the other its complement. The OR of the two minterms collapses by the laws of seat 2.2 — and the collapsing term is exactly the reading of the pair.',
  },
  {
    kind: 'derivation',
    title: 'Why a pair drops one literal',
    statement: 'On the map, cells m1 = x\u2032y\u2032z and m5 = xy\u2032z are vertical neighbours (x varies, y and z fixed). Show that grouping them reads y\u2032z.',
    steps: [
      { label: 'Write the two minterms', formula: 'x\u2032y\u2032z + xy\u2032z', explanation: 'the two grouped cells, one from row x = 0 and one from row x = 1, same column yz = 01.' },
      { label: 'Factor the common part', formula: 'y\u2032z(x\u2032 + x)', explanation: 'both terms contain y\u2032z; the distributive law pulls it out, exactly as in ordinary algebra.' },
      { label: 'Apply the complement law', formula: 'x\u2032 + x = 1', explanation: 'the postulate P5 of seat 2.1 — a variable OR its complement is always 1.' },
      { label: 'Absorb the identity', formula: 'y\u2032z \u00b7 1 = y\u2032z', explanation: 'the pair reads as the two literals the cells share; the varying variable x has vanished.' },
    ],
    result: 'A legal pair of cells reads as the product of the literals constant across it — one literal fewer than either minterm alone.',
  },
  {
    kind: 'para',
    text: 'The derivation generalises without any new idea. A quad lets *two* variables vary, and the double distribution x\u2032y\u2032 + x\u2032y + xy\u2032 + xy collapses through two complement laws to a single literal; the octet collapses three pairs of complements and leaves the constant 1. This is why the group-size ladder is not a coincidence but a theorem: every doubling of the group buys one more pair of complementary literals to cancel. The map is just the algebra, pre-arranged so that the cancellations are visible as geometry.',
  },
  {
    kind: 'heading',
    text: 'The adjacency census: who is whose neighbour',
  },
  {
    kind: 'para',
    text: 'Before trusting yourself with group-finding, run the adjacency census once. Every cell of the three-variable map has exactly three neighbours — one for each variable you could flip — and the census below is engine-pinned, wraparound included. Two things are worth reading off the table. First, each neighbour pair differs in exactly one bit, so every neighbourhood is a legal pair; that is the Gray order doing its job. Second, the wraparound is not a special favour granted to the end columns: it falls out mechanically, because flipping the y bit of a cell in column yz = 00 lands in column yz = 10 — the *other* end of the map. The cylinder shape and the flip test are the same fact stated twice.',
  },
  {
    kind: 'table',
    caption: 'The engine-pinned adjacency census of the three-variable map (each cell and its three flip-neighbours; wraparound jumps marked)',
    head: ['Cell', 'x', 'yz', 'Neighbours (flip one variable)'],
    rows: [
      ['m0', '0', '00', 'm1 (flip z), m2 (flip y — wraparound), m4 (flip x)'],
      ['m1', '0', '01', 'm0 (flip z), m3 (flip y), m5 (flip x)'],
      ['m2', '0', '10', 'm0 (flip y — wraparound), m3 (flip z), m6 (flip x)'],
      ['m3', '0', '11', 'm1 (flip y), m2 (flip z), m7 (flip x)'],
      ['m4', '1', '00', 'm0 (flip x), m5 (flip z), m6 (flip y — wraparound)'],
      ['m5', '1', '01', 'm1 (flip x), m4 (flip z), m7 (flip y)'],
      ['m6', '1', '10', 'm2 (flip x), m4 (flip y — wraparound), m7 (flip z)'],
      ['m7', '1', '11', 'm3 (flip x), m5 (flip y), m6 (flip z)'],
    ],
  },
  {
    kind: 'para',
    text: 'The flip test is also the fastest correctness check you own. If you have drawn a group and wonder whether it is legal, list the cells and confirm that all but one variable is constant across the set — or, equivalently, that you can pair the cells up so each pair is a flip apart. A diagonal pair like {m1, m6} fails the test twice over (x, y and z all change — three flips, not one), which is exactly why diagonal groups never appear in a correct reading.',
  },
  {
    kind: 'heading',
    text: 'From expression to map: the expansion step',
  },
  {
    kind: 'para',
    text: 'Real specifications do not always arrive as tidy \u03a3-lists; they arrive as expressions, and seat 2.3\u2019s expansion law is the bridge. To place F = x\u2032z + y\u2032z on the map, expand each product term into the minterms it covers: a product term fixes some variables and leaves the rest free, so its minterm set is every cell matching the fixed part. The engine pins both expansions: x\u2032z fixes x = 0 and z = 1, and y roams, so x\u2032z = \u03a3(1, 3); y\u2032z fixes y = 0 and z = 1, and x roams, so y\u2032z = \u03a3(1, 5). The OR of the sets is the function\u2019s list: F = \u03a3(1, 3, 5). Placement is now mechanical.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Expand, place, then check minimality',
    steps: [
      'Take F = x\u2032z + y\u2032z. Expand each term to its minterms: x\u2032z = \u03a3(1, 3) (x = 0, z = 1, y free) and y\u2032z = \u03a3(1, 5) (y = 0, z = 1, x free).',
      'So the union list is F = \u03a3(1, 3, 5). Place the 1s: m1 and m3 on the top row, m5 on the bottom row; everything else is 0.',
      'Now, enumerate the pairs inside the 1s: {1,3} = x\u2032z and {1,5} = y\u2032z. The would-be partners m7 is a 0, so no third pair exists and no quad is possible.',
      'Check the owner census: m3 lies in exactly one pair, and m5 in exactly one — both pairs are essential, so the cover is forced.',
      'Hence F = x\u2032z + y\u2032z — the given expression was already minimal, and the map has *certified* it rather than merely accepted it.',
    ],
    answer: 'F = \u03a3(1, 3, 5) = x\u2032z + y\u2032z, already minimal (both pairs essential)',
  },
  {
    kind: 'para',
    text: 'That last word — *certified* — is the quiet upgrade this seat gives your algebra. When you simplified an expression by hand in chapter 2, the honest answer to "is this the smallest form?" was "probably". The map converts that guess into a check: enumerate the prime implicants, verify the essentials, close the remainder. If the expression you started from is already the minimum, the map will tell you so; if it is not, the map hands you the smaller form with a proof-by-construction. No amount of algebraic cleverness certifies a result the way a complete group census does.',
  },
  {
    kind: 'table',
    caption: 'The pinned three-variable readings (every row engine-verified on all 8 rows)',
    head: ['Group', 'Minterms', 'Reading', 'Literals kept'],
    rows: [
      ['wraparound quad', '\u03a3(0, 2, 4, 6)', 'z\u2032', '1'],
      ['right-column pair', '\u03a3(3, 7)', 'yz', '2'],
      ['top-row block', '\u03a3(0, 1, 2, 3)', 'x\u2032', '1'],
      ['vertical stripe', '\u03a3(1, 3, 5, 7)', 'z', '1'],
      ['bottom-row pair', '\u03a3(6, 7)', 'xy', '2'],
      ['full map', '\u03a3(0 \u2026 7)', '1', '0'],
    ],
  },
  {
    kind: 'para',
    text: 'One grammar rule governs every group on every map in this book: a legal group is a **rectangle of 2\u1d4f cells** in Gray space — 1\u00d72, 2\u00d71, 1\u00d74, 2\u00d72, 2\u00d74 or 1\u00d78 on the three-variable map — never an L-shape, never a diagonal, never a band of three. The rectangle rule is the map-face of a theorem: a product term covers a subcube of the input space, and subcubes are exactly the rectangles in Gray coordinates. When in doubt, translate the group back into minterms and check that all but k variables are constant across them.',
  },
]

// ==================== seat 3.1 — part-dld31-b.ts ====================

export const blocks31b: Block[] = [
  {
    kind: 'heading',
    text: 'Prime implicants and essential ones',
  },
  {
    kind: 'para',
    text: 'Group reading needs vocabulary precise enough to argue with. A **group** you have met: a legal rectangle of 1s. An **implicant** is any product term that is 1 only where the function is 1 — every legal group is an implicant, and so is any smaller rectangle inside it. A **prime implicant** is an implicant that is not contained in any larger legal group: you cannot grow it without leaving the 1s. Prime implicants are the only candidates for a minimal expression, because any non-prime group is beaten by the bigger group that contains it. On the map, the prime implicants are exactly the maximal rectangles of 1s.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Prime and essential prime implicants',
    text: 'An implicant of F is a product term that implies F. A prime implicant (PI) is an implicant that no larger implicant contains. An essential prime implicant is a prime implicant that covers at least one minterm of F which no other prime implicant covers — a 1 reachable from exactly one maximal rectangle. Every minimal expression must contain all the essential prime implicants; they are forced.',
  },
  {
    kind: 'para',
    text: 'That last sentence is the working procedure of the whole method, so it deserves a second reading. First find *all* the prime implicants — grow every group until it cannot grow. Then look at each 1 and count how many prime implicants reach it. If a 1 is reached by exactly one prime implicant, that implicant is essential and its term goes into the answer, no discussion. Only after the essentials are in place do you have a genuine choice: the remaining 1s may be coverable in several ways of equal cost, and you pick any cheapest completion. The NPTEL lecture notes we banked phrase it exactly this way — find the smallest set of prime implicants that includes all the essential ones — and the tabulation method of seat 3.4 will turn this same sentence into a chart-and-tick algorithm.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why "prime" is the right word',
    text: 'The terminology comes from logic and number theory: a prime implicant cannot be factored into — or covered by — a bigger one, just as a prime number cannot be factored into smaller pieces. And as with primes, the *essential* ones are those that cannot be replaced by any of their colleagues. The map shows both visually: maximal rectangles are prime; rectangles owning a private 1 are essential.',
  },
  {
    kind: 'heading',
    text: 'The cyclic flagship: a map with no essential implicant',
  },
  {
    kind: 'para',
    text: 'Most textbook examples are engineered so that the essential prime implicants already cover everything, and the "procedure" collapses to listing them. Engineering is not always so polite. Our pinned **cyclic flagship** is the function F = \u03a3(0, 1, 2, 5, 6, 7), chosen by the engine precisely because it has *no* essential prime implicant at all. Place the 1s: on the x = 0 row, cells m0, m1 and m2 are 1 (m3 is 0); on the x = 1 row, cells m5, m6 and m7 are 1 (m4 is 0). The two 0s sit diagonally across the middle of the map — m3 top-right area and m4 bottom-left — and that diagonal split is what makes the map *cyclic*.',
  },
  {
    kind: 'para',
    text: 'Enumerate the pairs with the engine, not with hope. The six adjacent pairs inside F are: {0, 1} = x\u2032y\u2032, {0, 2} = x\u2032z\u2032, {1, 5} = y\u2032z, {2, 6} = yz\u2032, {5, 7} = xz and {6, 7} = xy. The engine also answers the quad question honestly: no quad exists inside F — every would-be 2\u00d72 or 1\u00d74 rectangle stumbles on m3 or m4. So the prime implicants are exactly these six pairs. Now count coverage: each of the six 1s — m0, m1, m2, m5, m6, m7 — lies in *exactly two* pairs (the engine census reads 0:2, 1:2, 2:2, 5:2, 6:2, 7:2). No 1 has a private owner, so no prime implicant is essential. The essentials-first procedure has nothing to grip.',
  },
  {
    kind: 'figure',
    caption: 'The cyclic flagship F = \u03a3(0, 1, 2, 5, 6, 7) and its two tied minimum covers. Cover A (blue) groups {0,1}, {2,6}, {5,7} and reads x\u2032y\u2032 + yz\u2032 + xz; cover B (purple) groups {0,2}, {1,5}, {6,7} and reads x\u2032z\u2032 + y\u2032z + xy. Both are 6 literals, both are engine-verified equal to F on all 8 rows.',
    svg: dld31CyclicCoversSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk the cyclic flagship end to end',
    steps: [
      'Take the minterm list F = \u03a3(0, 1, 2, 5, 6, 7). Place the 1s on the Gray map: row x = 0 carries m0, m1, m2 (not m3); row x = 1 carries m5, m6, m7 (not m4).',
      'Now, grow every group. Each 1 has exactly two neighbours among the 1s, and every attempt to fold four cells together hits m3 or m4 — so all six maximal groups are pairs: {0,1}, {0,2}, {1,5}, {2,6}, {5,7}, {6,7}.',
      'Check each 1 for a private owner: every 1 appears in exactly two pairs — the engine census says 2 for all six minterms — so there is no essential prime implicant. The map is cyclic.',
      'Choose a cover by hand: cover A takes {0,1} = x\u2032y\u2032, {2,6} = yz\u2032 and {5,7} = xz. Check the union: {0,1} \u222a {2,6} \u222a {5,7} = {0,1,2,5,6,7} — every 1 is covered, exactly once.',
      'Hence F = x\u2032y\u2032 + yz\u2032 + xz, and the engine confirms it equals the minterm list on all 8 input rows. The alternative cover B = x\u2032z\u2032 + y\u2032z + xy is equally valid and equally short.',
    ],
    answer: 'F = x\u2032y\u2032 + yz\u2032 + xz (cover A) or F = x\u2032z\u2032 + y\u2032z + xy (cover B) — both minimal',
  },
  {
    kind: 'para',
    text: 'The honest lesson of the cyclic map is that **the minimum is not unique**. Cover A and cover B both use three product terms and six literals; the engine verified both against the truth table, and neither can be beaten — a two-pair cover leaves at least two 1s uncovered, so three terms is a floor. When a checker or an examiner accepts "any minimal form", this is why. When a circuit must match a *specific* published expression, you need the whole specification, not just the minterm list — a point that returns with force when don\u2019t-care conditions enter in seat 3.4, because there the freedom is even wider.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Cyclic maps are an examination favourite',
    text: 'The GATE Digital Logic paper and every university exam in our banked syllabi love cyclic maps, because they separate students who memorised "essential first" from students who understand it. On a cyclic map, the essentials step returns nothing and the exam wants the tie-breaking judgement. Practise the flagship until you can produce either cover, with its pair census, without notes.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three traps the flip test catches',
    text: 'Trap one: the illegal shape. Groups must be rectangles of 2\u1d4f cells — an L of three cells or a diagonal pair is never legal, however tempting the drawing looks. Trap two: the odd count. A group of three, five or six cells is never a legal group, because 3, 5 and 6 are not powers of two; six adjacent 1s (a full row of four plus a neighbouring pair, say) must be read as a quad plus a pair, and the two groups may overlap. Trap three — and this one surprises everyone the first time — the answer to "may a cell belong to two groups?" is YES. Overlapping groups are perfectly legal: cover A of the cyclic flagship reuses no cell, but the expansion witness reuses m1 in both of its essential pairs, and bigger maps routinely overlap groups to reach the minimum. The flip test on each group separately is all the law there is.',
  },
  {
    kind: 'heading',
    text: 'A tamer flagship: one essential, then a free choice',
  },
  {
    kind: 'para',
    text: 'Between the tame "essentials cover everything" examples and the fully cyclic flagship sits the most instructive case of all: a map with exactly one essential prime implicant and a genuine choice for the rest. Our second pinned witness is G = \u03a3(1, 3, 4, 5, 7). Its five 1s: m1 and m3 on the top row, m4, m5 and m7 on the bottom. The engine enumerates the pairs: {1,3} = x\u2032z, {1,5} = y\u2032z, {3,7} = yz, {4,5} = xy\u2032 and {5,7} = xz. Again no quad exists — the 1s are too scattered — so the five pairs are the prime implicants.',
  },
  {
    kind: 'para',
    text: 'Now the coverage census differs from the cyclic case in one crucial spot: m4 appears in exactly *one* pair, {4,5}. Its only neighbour among the 1s is m5; no other prime implicant reaches it. So {4,5} = xy\u2032 is an **essential** prime implicant — the term is forced into every minimal expression. The remaining minterms {1, 3, 7} can be closed two ways, both engine-verified: cover P adds {1,3} = x\u2032z and {3,7} = yz, giving G = xy\u2032 + x\u2032z + yz; cover Q adds {1,5} = y\u2032z and {3,7} = yz, giving G = xy\u2032 + y\u2032z + yz. Both cost six literals. The essential term is a fact; the finishing is a choice.',
  },
  {
    kind: 'figure',
    caption: 'The essential-implicant drama on G = \u03a3(1, 3, 4, 5, 7). Minterm m4 (dashed ring) has exactly one neighbouring 1, m5, so the pair {4,5} = xy\u2032 is essential. After it, the remainder {1,3,7} closes either as x\u2032z + yz (cover P) or as y\u2032z + yz (cover Q).',
    svg: dld31EssentialGSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Find the essential, then choose freely',
    steps: [
      'Take G = \u03a3(1, 3, 4, 5, 7) and place the 1s. Enumerate the pairs with the adjacency rule: {1,3}, {1,5}, {3,7}, {4,5}, {5,7} — all engine-pinned.',
      'Count owners per 1: m1 has two ({1,3} and {1,5}), m3 has two ({1,3} and {3,7}), m5 has three, m7 has two — but m4 has exactly one, {4,5}.',
      'So {4,5} = xy\u2032 is essential: it must appear. Cross off its minterms {4,5}; the uncovered remainder is {1,3,7}.',
      'Close the remainder: {1,3} = x\u2032z plus {3,7} = yz covers it (cover P), or {1,5} = y\u2032z plus {3,7} = yz also covers it (cover Q). Check both are within the pinned pair list — they are.',
      'Hence G = xy\u2032 + x\u2032z + yz or G = xy\u2032 + y\u2032z + yz; the engine verifies both equal the minterm list on all 8 rows, at 6 literals each.',
    ],
    answer: 'essential xy\u2032, then either x\u2032z + yz or y\u2032z + yz — two minimal forms',
  },
  {
    kind: 'para',
    text: 'Notice what the two flagships teach together. The cyclic F shows a map where *nothing* is forced; G shows a map where *one thing* is forced and the rest is free. Every map you will ever meet is a mixture of these two situations: some 1s are private property of a single prime implicant, others are contested ground. The procedure — enumerate the prime implicants, mark the private 1s, ship the essentials, then choose the cheapest completion — handles every mixture, and it is worth stating as an algorithm before the seat closes.',
  },
  {
    kind: 'algorithm',
    title: 'Reading a Karnaugh map (the three-variable procedure)',
    lines: [
      { code: 'place: mark a 1 in each cell of Sigma-list, 0 elsewhere', note: 'the map is the truth table folded' },
      { code: 'grow: for every 1, find the maximal rectangle of 1s containing it', note: 'rectangles of 2^k cells only; wraparound counts' },
      { code: 'list: collect the distinct maximal rectangles — the prime implicants', note: 'each is a candidate product term' },
      { code: 'mark: for each 1, count the prime implicants that cover it', note: 'a count of 1 means: private property' },
      { code: 'ship: take every prime implicant that owns a private 1 (essential)', note: 'these terms are forced' },
      { code: 'close: cover the remaining 1s with the fewest extra prime implicants', note: 'ties are real — any cheapest completion ships' },
    ],
    note: 'Literal cost = sum of literal counts of the chosen terms. Fewer, bigger groups always cost less.',
  },
]

// ==================== seat 3.1 — part-dld31-c.ts ====================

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

// ---------------------------------------------------------------------------
// Lesson export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson31: Lesson = {
  id: 'dld-map-method-two-three-vars',
  number: '3.1',
  title: 'The Map Method: Two and Three Variables',
  concepts: ['the map as a pictorial truth table', 'Veitch and Karnaugh history', 'Gray-coded adjacency', 'two-variable map', 'three-variable map and wraparound', 'pair/quad/octet readings', 'prime implicants on the map', 'essential prime implicants', 'the cyclic map'],
  objectives: ['translate any truth table or Sigma-list onto a two- or three-variable map', 'read legal groups and write the simplified product term', 'identify prime and essential prime implicants', 'recognize a cyclic map and break ties honestly'],
  prerequisites: ['dld-canonical-standard-forms', 'dld-boolean-theorems-duality'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks31a, ...blocks31b, ...blocks31c],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'simplification',
  title: 'Simplification of Boolean Functions',
  summary:
    'The map method (Karnaugh maps) from two variables to six, groupings and the prime-implicant reading, product-of-sums simplification, two-level NAND and NOR implementations, don\u2019t-care conditions as honest engineering freedom, and the tabulation (Quine-McCluskey) method — the algorithm K-maps visualize.',
  status: 'in-progress',
  lessons: [
    lesson31,
  ],
  plannedLessons: [
    'Four-Variable Maps and Beyond',
    'NAND and NOR Implementation',
    'Don\u2019t-Cares and the Tabulation Method',
    'Unit 3 Completion Review',
  ],
}
