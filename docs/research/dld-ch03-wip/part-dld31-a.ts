import type { Block } from '../../../src/data/library/types'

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
