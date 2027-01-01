import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 3 "Simplification of Boolean Functions"
 * (CLOSED COMPLETE: CS RUN 21 staged the open with seat 3.1 'The Map
 * Method: Two and Three Variables'; CS RUN 22, 2026-12-04, landed seats
 * 3.2 'Four-Variable Maps and Beyond', 3.3 'NAND and NOR Implementation',
 * 3.4 'Don't-Cares and the Tabulation Method' and 3.R 'Unit 3 Completion
 * Review' — the whole-chapter cadence, the chapter closed COMPLETE in one
 * run; every seat gated by its _check harness (0 FAIL) and the numbers
 * pinned in scripts/pins_dld3.py, re-run GREEN at close).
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
    `<text x="410" y="${y + 26}" font-size="15" font-weight="700" fill="${accent}" text-anchor="end" ${halo}>${expr}</text>` +
    `<text x="410" y="${y + 43}" font-size="11.5" fill="#64748b" text-anchor="end" ${halo}>${lits}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 248" role="img" aria-label="The group-size ladder on a three-variable map: a pair of two cells keeps two literals, a quad of four cells keeps one literal, an octet of eight cells keeps zero literals and reads as the constant 1." font-family="${F}">
  ${rung(12, 'single cell', 'x\u2032yz', '3 literals', 'the minterm itself — no grouping', '#dc2626')}
  ${rung(70, 'pair (2 cells)', 'yz', '2 literals', 'two adjacent cells — one variable changes', '#d97706')}
  ${rung(128, 'quad (4 cells)', 'z', '1 literal', 'a rectangle of cells — two variables change', '#2563eb')}
  ${rung(186, 'octet (8 cells)', '1', '0 literals', 'the whole map — every variable changes', '#059669')}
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9.3 5.2 467.3 219.7" role="img" aria-label="Twin three-variable maps of the cyclic function F with minterms 0, 1, 2, 5, 6 and 7: cover A groups pairs 0-1, 2-6 and 5-7 reading x-prime y-prime plus y z-prime plus x z; cover B groups pairs 0-2, 1-5 and 6-7 reading x-prime z-prime plus y-prime z plus x y. Both cost six literals." font-family="${F}">${head}${head2}${left}${right}${tail}</svg>`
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
  const read = `<text x="24" y="196" font-size="13" font-weight="600" fill="#059669" ${halo}>group {m0, m2}: both cells have y = 0, x varies</text>`
  const read2 = `<text x="24" y="214" font-size="13" font-weight="600" fill="#059669" ${halo}>reading: \u03a3(0, 2) = y\u2032  (one literal saved per cell pair)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 224" role="img" aria-label="Two-variable map walk: the function with ones at minterms 0 and 2, drawn as a two-by-two grid with row x and column y; the two ones sit in the y equals 0 column, so the pair reads y-prime." font-family="${F}">${colHeads}${rowHeads}${s}${outline}${read}${read2}</svg>`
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
      // the m4 highlight circle paints right after its cell rect and BEFORE
      // the cell labels, so the haloed digit and m-label interrupt it
      // (house halo law) instead of being cut by the dashes
      if (m === 4) s += `<circle cx="${x0 + c * cw + cw / 2}" cy="${cy + ch / 2}" r="15" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 3"/>`
      s += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 2}" font-size="12.5" font-weight="${isOne ? 700 : 400}" fill="${isOne ? '#2563eb' : '#94a3b8'}" text-anchor="middle" ${halo}>${isOne ? '1' : '0'}</text>`
      s += `<text x="${cx + cw / 2}" y="${cy + ch - 5}" font-size="9.5" fill="#64748b" text-anchor="middle" ${halo}>m${m}</text>`
    }
  }
  // m4 sits in exactly one pair {4,5}: horizontal pair in row x=1 between cols 0 and 1
  const essential = `<rect x="${x0 + 3}" y="${y0 + ch + 3}" width="${2 * cw - 6}" height="${ch - 6}" fill="none" stroke="#d97706" stroke-width="2.2"/>`
  const head = `<text x="170" y="28" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>G = \u03a3(1, 3, 4, 5, 7)</text>`
  const head2 = `<text x="170" y="46" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>m4 (dashed) joins only m5 — the pair {4,5} = xy\u2032 is ESSENTIAL</text>`
  const tail = `<text x="170" y="196" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>after the essential xy\u2032, the remainder {1, 3, 7} closes two ways:</text>`
  const tail2 = `<text x="170" y="212" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>cover P = xy\u2032 + x\u2032z + yz   or   cover Q = xy\u2032 + y\u2032z + yz</text>`
  const colHeads = ['00', '01', '11', '10'].map((l, c) => `<text x="${x0 + c * cw + cw / 2}" y="${y0 - 10}" font-size="11.5" font-weight="600" fill="#2563eb" text-anchor="middle" ${halo}>${l}</text>`).join('')
  const rowHeads = `<text x="${x0 - 10}" y="${y0 + ch / 2 + 4}" font-size="11.5" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x=0</text><text x="${x0 - 10}" y="${y0 + ch + ch / 2 + 4}" font-size="11.5" font-weight="600" fill="#2563eb" text-anchor="end" ${halo}>x=1</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-28.6 9.9 397.3 210.8" role="img" aria-label="The map of G with ones at minterms 1, 3, 4, 5 and 7: minterm 4 is circled dashed and joins only minterm 5, making the pair x y-prime essential; after it the remainder closes either as x-prime z plus y z or as y-prime z plus y z." font-family="${F}">${head}${head2}${colHeads}${rowHeads}${s}${essential}${tail}${tail2}</svg>`
}

export const blocks31a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 2 ended with two honest complaints about algebraic simplification. Here is the first. It works — the theorems of seat 2.2 really do shrink expressions. Here is the second. It is *awkward*: no rule tells you which theorem to apply next. No rule tells you when to stop. No rule tells you whether the answer you reached is actually the smallest one. Minimization by pure algebra is a walk without a map. This chapter hands you the map — literally. The **map method** (the truth table drawn as a picture) turns the algebra into seeing: the biggest legal block of 1s you can draw *is* the simplest term you can write.',
  },
  {
    kind: 'para',
    text: 'This idea is old enough to have two names. Edward Veitch proposed the diagram in 1952 as a refinement of the Venn diagram. Maurice Karnaugh popularised a slightly re-ordered version in 1953. So you will hear both "Veitch diagram" and "Karnaugh map". The working shorthand is simply **K-map** — one short name for the picture. What did Karnaugh see? He saw that a truth table wastes its strongest asset: *adjacency* — who sits next to whom. Two truth-table rows that differ in exactly one input sit anywhere at all in the table. But on a properly laid-out map they are forced to be physical neighbours. And the human eye is extraordinarily good at finding neighbours. Your eyes do the searching here. That is the design.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on exactly *how* the table becomes the map. The folding is where beginners lose the thread, so go slowly here. A truth table for three variables lists eight rows in counting order, index 0 to 7. The map keeps all eight outcomes but re-files them by their coordinate: the row is x, the column is the Gray-coded pair yz, and the cell holding row i\u2019s outcome is named m followed by that index. Same eight answers, two different filing cabinets. The second cabinet has one magic property: any two answers whose questions differ in one bit sit in touching drawers. So when you place a function on the map you are not computing anything new. You are re-filing the truth table so that its structure becomes visible.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why pictures beat procedures here',
    text: 'Algebraic minimization is a search problem: at every step many theorems apply, and only some lead to the minimum. You can wander for hours. The map replaces the search with perception: every legal group of adjacent 1s *is* a valid product term, and bigger groups are always simpler terms. You do not choose the theorems — you choose the groups. The procedure becomes child-simple: place the 1s, see the biggest blocks, write them down. Three moves. Nothing more.',
  },
  {
    kind: 'heading',
    text: 'The two-variable map: four cells, four minterms',
  },
  {
    kind: 'para',
    text: 'A Boolean function of two variables x and y has four input combinations, so its map has four cells — one per **minterm** (one little square for one row of the truth table), exactly as seat 2.3 defined them. Lay the grid with x labelling the rows (x = 0 on top, x = 1 below) and y labelling the columns (y = 0 left, y = 1 right). The cells then carry the minterm numbers m0, m1, m2, m3 in the reading order of the minterm index: m0 = x\u2032y\u2032 at top-left, m1 = x\u2032y top-right, m2 = xy\u2032 bottom-left, m3 = xy bottom-right. Now play the placing game. Mark a 1 in the cells where the function is true. Mark a 0 everywhere else. That reproduces the truth table exactly — the map *is* the truth table, folded into a square.',
  },
  {
    kind: 'para',
    text: 'Now the payoff. Any two cells that share an edge differ in exactly one variable. So a group of two 1s lets that variable vanish — the complement law of seat 2.2 does the cancelling. The engine pins the complete census of two-variable pair readings: \u03a3(1, 3) = y (the right column — both cells have y = 1, x varies), \u03a3(0, 2) = y\u2032 (the left column — both cells have y = 0), \u03a3(2, 3) = x (the bottom row) and \u03a3(0, 1) = x\u2032 (the top row). Each pair reads as the one literal the two cells share. And if all four cells are 1, the group is the whole map and the function reads as the constant 1 — no literals at all. Look at what a big group eats: every variable that changes inside it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read a two-variable map cold',
    steps: [
      'Take F = \u03a3(1, 3) — the engine-verified list from the pin table. Place the 1s: m1 = x\u2032y and m3 = xy. Those are the two cells of the right-hand column.',
      'Look for the biggest legal group. The two 1s are vertically adjacent (x = 0 above, x = 1 below). So they form one column group of two cells.',
      'Read the group: the cell values share y = 1, while x takes both 0 and 1 inside the group. The varying variable drops out. Just like that.',
      'Hence F = y, a single literal. Check it against the minterms: m1 = x\u2032y and m3 = xy both contain y, and no other minterm does. One literal, engine-checked.',
    ],
    answer: 'F = \u03a3(1, 3) = y',
  },
  {
    kind: 'para',
    text: 'The two-variable map is almost too small to be interesting. But it fixes the discipline that everything below reuses: **place the 1s, find the biggest rectangle of adjacent 1s, read off the literals that stay constant inside it.** A group of one cell keeps all its literals (the bare minterm). A pair keeps one fewer. Each doubling of the group halves the literal count again. That trade — bigger group, simpler term — is the entire engine room of this chapter.',
  },
  {
    kind: 'heading',
    text: 'Three variables and the Gray column order',
  },
  {
    kind: 'para',
    text: 'With three variables x, y, z there are eight minterms, and the map becomes a 2\u00d74 grid: the rows still carry x, and the four columns now carry the pair yz. Here is the one genuinely new idea of the seat — and it is a sneaky one. The columns are **not** ordered 00, 01, 10, 11 as counting habit suggests. They are ordered in a **Gray code** (a counting order in which neighbours differ in one bit only) — 00, 01, 11, 10. Look at any two touching columns in that order: they differ in exactly one bit. Under the ordinary order, columns 01 and 10 would sit side by side while differing in *both* bits; adjacency would be destroyed. The Gray order guarantees that any two horizontally neighbouring cells differ in exactly one variable, which is precisely the condition for a legal pair.',
  },
  {
    kind: 'figure',
    caption: 'The three-variable map skeleton. Columns carry yz in Gray order 00, 01, 11, 10; the minterm numbers follow the index rule m = 4x + yz. The purple band marks the wraparound: the leftmost column (yz = 00) and the rightmost (yz = 10) are adjacent because both carry y = 0. Keep this picture in your head — every later example reuses it.',
    svg: dld31GrayWrapSvg(),
  },
  {
    kind: 'para',
    text: 'Read the cell identifiers off the skeleton once, slowly, because every later seat assumes you can place minterms without hesitation. Row x = 0 holds m0, m1, m3, m2 — the Gray column order scrambles the last two — and row x = 1 holds m4, m5, m7, m6 in the same scrambled pattern. The wraparound band in the figure is not decoration. The left column (yz = 00, cells m0 and m4) and the right column (yz = 10, cells m2 and m6) are *adjacent*, because both columns carry y = 0. Imagine bending the map until its left and right edges meet: the map is a cylinder, not a rectangle. Students who forget the wraparound lose exactly the groups that examinations love. Here is the prize example: the four cells m0, m2, m4, m6 — both wraparound columns together — form one legal quad reading z\u2032.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The wraparound is the most-missed adjacency',
    text: 'On a three-variable map, the columns yz = 00 and yz = 10 are neighbours. Really — check the figure. A quad that uses cells from both ends of the map — \u03a3(0, 2, 4, 6) = z\u2032 — is perfectly legal and drops two literals at once. So before you conclude that a 1 is isolated, check the far edge of the map. That is where the marks hide.',
  },
  {
    kind: 'para',
    text: 'The engine pins the census of three-variable group readings that this chapter will reuse as vocabulary. Learn them like friends. The wraparound quad: \u03a3(0, 2, 4, 6) = z\u2032 — every cell has z = 0, while x and y each take both values. A right-column pair: \u03a3(3, 7) = yz. A full top block: \u03a3(0, 1, 2, 3) = x\u2032 — the whole x = 0 row, both varying variables dropping at once. A vertical stripe: \u03a3(1, 3, 5, 7) = z. A bottom-row pair: \u03a3(6, 7) = xy. And the degenerate case: all eight cells 1 reads as the constant 1. Now notice the pattern in the literal counts. A single cell keeps 3 literals. A pair keeps 2. A quad keeps 1. The octet keeps 0. Every group of 2\u1d4f cells kills k literals, because k variables get to vary inside the group and only the constant ones survive into the term.',
  },
  {
    kind: 'figure',
    caption: 'The group-size ladder. Each doubling of a legal group strips one more literal from the reading: the minterm x\u2032yz (3 literals), a pair yz (2), a quad z (1), the octet (0 — the constant 1). Literal count is wire count, and wire count is cost. Bigger group, cheaper circuit.',
    svg: dld31GroupLadderSvg(),
  },
  {
    kind: 'formula',
    name: 'The group-size law',
    latex: '2^k \\text{ cells in a legal group} \\;\\Rightarrow\\; n - k \\text{ literals in its reading}',
    note: 'n = number of variables (here 3). A legal group of 2\u1d4f cells lets k variables take both values. Only the n \u2212 k constants survive into the term. That is the whole law.',
  },
  {
    kind: 'para',
    text: 'The connection between the picture and the algebra is worth one explicit look, because it is the theorem that licenses everything the map does. Two adjacent cells differ in exactly one variable. So their minterms are identical except that one carries the variable and the other its complement. The OR of the two minterms collapses by the laws of seat 2.2 — and the collapsing term is exactly the reading of the pair.',
  },
  {
    kind: 'derivation',
    title: 'Why a pair drops one literal',
    statement: 'On the map, cells m1 = x\u2032y\u2032z and m5 = xy\u2032z are vertical neighbours (x varies, y and z fixed). Show that grouping them reads y\u2032z.',
    steps: [
      { label: 'Write the two minterms', formula: 'x\u2032y\u2032z + xy\u2032z', explanation: 'the two grouped cells. One comes from row x = 0, one from row x = 1. Same column, yz = 01.' },
      { label: 'Factor the common part', formula: 'y\u2032z(x\u2032 + x)', explanation: 'both terms contain y\u2032z, so the distributive law pulls it out — exactly as in ordinary algebra.' },
      { label: 'Apply the complement law', formula: 'x\u2032 + x = 1', explanation: 'the postulate P5 of seat 2.1: a variable OR its complement is always 1. This is the little engine behind every cancellation.' },
      { label: 'Absorb the identity', formula: 'y\u2032z \u00b7 1 = y\u2032z', explanation: 'the pair reads as the two literals the cells share. The varying variable x has vanished — watch for that vanish; it is the whole method.' },
    ],
    result: 'A legal pair of cells reads as the product of the literals constant across it — one literal fewer than either minterm alone.',
  },
  {
    kind: 'para',
    text: 'The derivation generalises without any new idea. A quad lets *two* variables vary, and the double distribution x\u2032y\u2032 + x\u2032y + xy\u2032 + xy collapses through two complement laws to a single literal. The octet collapses three pairs of complements and leaves the constant 1. This is why the group-size ladder is not a coincidence but a theorem: every doubling of the group buys one more pair of complementary literals to cancel. The map is just the algebra, pre-arranged so that the cancellations are visible as geometry.',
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
    text: 'The flip test is also the fastest correctness check you own. If you have drawn a group and wonder whether it is legal, do this. List the cells. Confirm that all but one variable is constant across the set — or, equivalently, that you can pair the cells up so each pair is a flip apart. A diagonal pair like {m1, m6} fails the test twice over (x, y and z all change — three flips, not one). That is exactly why diagonal groups never appear in a correct reading.',
  },
  {
    kind: 'heading',
    text: 'From expression to map: the expansion step',
  },
  {
    kind: 'para',
    text: 'Real specifications do not always arrive as tidy \u03a3-lists; they arrive as expressions, and seat 2.3\u2019s expansion law is the bridge. To place F = x\u2032z + y\u2032z on the map, expand each product term into the minterms it covers. A product term fixes some variables and leaves the rest free, so its minterm set is every cell matching the fixed part. The engine pins both expansions: x\u2032z fixes x = 0 and z = 1, and y roams, so x\u2032z = \u03a3(1, 3); y\u2032z fixes y = 0 and z = 1, and x roams, so y\u2032z = \u03a3(1, 5). The OR of the sets is the function\u2019s list: F = \u03a3(1, 3, 5). Placement is now mechanical — drop in the 1s, and the map is ready to read.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Expand, place, then check minimality',
    steps: [
      'Take F = x\u2032z + y\u2032z. Expand each term to its minterms: x\u2032z = \u03a3(1, 3) (x = 0, z = 1, y free) and y\u2032z = \u03a3(1, 5) (y = 0, z = 1, x free).',
      'So the union list is F = \u03a3(1, 3, 5). Place the 1s: m1 and m3 on the top row, m5 on the bottom row. Everything else is 0.',
      'Now, enumerate the pairs inside the 1s: {1,3} = x\u2032z and {1,5} = y\u2032z. The would-be partners m7 is a 0, so no third pair exists and no quad is possible. Count, and stop.',
      'Check the owner census: m3 lies in exactly one pair, and m5 in exactly one — both pairs are essential, so the cover is forced.',
      'Hence F = x\u2032z + y\u2032z — the given expression was already minimal, and the map has *certified* it, not merely accepted it.',
    ],
    answer: 'F = \u03a3(1, 3, 5) = x\u2032z + y\u2032z, already minimal (both pairs essential)',
  },
  {
    kind: 'para',
    text: 'That last word — *certified* — is the quiet upgrade this seat gives your algebra. When you simplified an expression by hand in chapter 2, the honest answer to "is this the smallest form?" was "probably". The map converts that guess into a check. Enumerate the prime implicants. Verify the essentials. Close the remainder. If the expression you started from is already the minimum, the map will tell you so. If it is not, the map hands you the smaller form with a proof-by-construction. No amount of algebraic cleverness certifies a result the way a complete group census does.',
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
    text: 'One grammar rule governs every group on every map in this book: a legal group is a **rectangle of 2\u1d4f cells** in Gray space — 1\u00d72, 2\u00d71, 1\u00d74, 2\u00d72, 2\u00d74 or 1\u00d78 on the three-variable map — never an L-shape, never a diagonal, never a band of three. Why rectangles? The rectangle rule is the map-face of a theorem: a product term covers a subcube of the input space, and subcubes are exactly the rectangles in Gray coordinates. When in doubt, translate the group back into minterms and check that all but k variables are constant across them.',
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
    text: 'Group reading needs vocabulary precise enough to argue with. A **group** you have met: a legal rectangle of 1s. An **implicant** is any product term that is 1 only where the function is 1 — every legal group is an implicant, and so is any smaller rectangle inside it. A **prime implicant** is an implicant that is not contained in any larger legal group: you cannot grow it without leaving the 1s. Why do primes matter? Prime implicants are the only candidates for a minimal expression, because any non-prime group is beaten by the bigger group that contains it. On the map, the prime implicants are exactly the maximal rectangles of 1s — big, and stuck.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Prime and essential prime implicants',
    text: 'An implicant of F is a product term that implies F. A prime implicant (PI) is an implicant that no larger implicant contains. An essential prime implicant is a prime implicant that covers at least one minterm of F which no other prime implicant covers — a 1 reachable from exactly one maximal rectangle. Every minimal expression must contain all the essential prime implicants; they are forced. In five-year-old words: an implicant is any rectangle-shaped promise that stays true only where F is true; a prime implicant is a promise so big nobody can enlarge it; an essential one is the only promise that reaches some 1 — so it goes in, no argument.',
  },
  {
    kind: 'para',
    text: 'That last sentence is the working procedure of the whole method, so it deserves a second reading. First find *all* the prime implicants — grow every group until it cannot grow. Then look at each 1 and count how many prime implicants reach it. If a 1 is reached by exactly one prime implicant, that implicant is essential and its term goes into the answer, no discussion. Only after the essentials are in place do you have a genuine choice: the remaining 1s may be coverable in several ways of equal cost, and you pick any cheapest completion. The NPTEL lecture notes we banked phrase it exactly this way — find the smallest set of prime implicants that includes all the essential ones — and the tabulation method of seat 3.4 turns this same sentence into a chart-and-tick algorithm.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why "prime" is the right word',
    text: 'The terminology comes from logic and number theory: a prime implicant cannot be factored into — or covered by — a bigger one, just as a prime number cannot be factored into smaller pieces. And as with primes, the *essential* ones are those that cannot be replaced by any of their colleagues. The map shows both visually: maximal rectangles are prime; rectangles owning a private 1 are essential. Two ideas, one picture.',
  },
  {
    kind: 'heading',
    text: 'The cyclic flagship: a map with no essential implicant',
  },
  {
    kind: 'para',
    text: 'Most textbook examples are engineered so that the essential prime implicants already cover everything, and the "procedure" collapses to listing them. Engineering is not always so polite. Our pinned **cyclic flagship** is the function F = \u03a3(0, 1, 2, 5, 6, 7), chosen by the engine precisely because it has *no* essential prime implicant at all. Place the 1s: on the x = 0 row, cells m0, m1 and m2 are 1 (m3 is 0); on the x = 1 row, cells m5, m6 and m7 are 1 (m4 is 0). The two 0s sit diagonally across the middle of the map — m3 top-right area and m4 bottom-left. That diagonal split is what makes the map *cyclic*. Nothing here is owned by anyone.',
  },
  {
    kind: 'para',
    text: 'Enumerate the pairs with the engine, not with hope. The six adjacent pairs inside F are: {0, 1} = x\u2032y\u2032, {0, 2} = x\u2032z\u2032, {1, 5} = y\u2032z, {2, 6} = yz\u2032, {5, 7} = xz and {6, 7} = xy. The engine also answers the quad question honestly: no quad exists inside F — every would-be 2\u00d72 or 1\u00d74 rectangle stumbles on m3 or m4. So the prime implicants are exactly these six pairs. Now count coverage: each of the six 1s — m0, m1, m2, m5, m6, m7 — lies in *exactly two* pairs (the engine census reads 0:2, 1:2, 2:2, 5:2, 6:2, 7:2). No 1 has a private owner, so no prime implicant is essential. The essentials-first procedure has nothing to grip.',
  },
  {
    kind: 'figure',
    caption: 'The cyclic flagship F = \u03a3(0, 1, 2, 5, 6, 7) and its two tied minimum covers. Cover A (blue) groups {0,1}, {2,6}, {5,7} and reads x\u2032y\u2032 + yz\u2032 + xz; cover B (purple) groups {0,2}, {1,5}, {6,7} and reads x\u2032z\u2032 + y\u2032z + xy. Both are 6 literals, both are engine-verified equal to F on all 8 rows. Two winners, one map.',
    svg: dld31CyclicCoversSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk the cyclic flagship end to end',
    steps: [
      'Take the minterm list F = \u03a3(0, 1, 2, 5, 6, 7). Place the 1s on the Gray map: row x = 0 carries m0, m1, m2 (not m3); row x = 1 carries m5, m6, m7 (not m4).',
      'Now, grow every group. Each 1 has exactly two neighbours among the 1s, and every attempt to fold four cells together hits m3 or m4 — so all six maximal groups are pairs: {0,1}, {0,2}, {1,5}, {2,6}, {5,7}, {6,7}.',
      'Check each 1 for a private owner: every 1 appears in exactly two pairs — the engine census says 2 for all six minterms — so there is no essential prime implicant. The map is cyclic.',
      'Choose a cover by hand: cover A takes {0,1} = x\u2032y\u2032, {2,6} = yz\u2032 and {5,7} = xz. Check the union: {0,1} \u222a {2,6} \u222a {5,7} = {0,1,2,5,6,7} — every 1 is covered, exactly once. Not twice.',
      'Hence F = x\u2032y\u2032 + yz\u2032 + xz, and the engine confirms it equals the minterm list on all 8 input rows. The alternative cover B = x\u2032z\u2032 + y\u2032z + xy is equally valid and equally short.',
    ],
    answer: 'F = x\u2032y\u2032 + yz\u2032 + xz (cover A) or F = x\u2032z\u2032 + y\u2032z + xy (cover B) — both minimal',
  },
  {
    kind: 'para',
    text: 'The honest lesson of the cyclic map is that **the minimum is not unique**. Cover A and cover B both use three product terms and six literals. The engine verified both against the truth table, and neither can be beaten — a two-pair cover leaves at least two 1s uncovered, so three terms is a floor. When a checker or an examiner accepts "any minimal form", this is why. And when a circuit must match a *specific* published expression, you need the whole specification, not just the minterm list. That point returns with force when don\u2019t-care conditions enter in seat 3.4, because there the freedom is even wider.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Cyclic maps are an examination favourite',
    text: 'The GATE Digital Logic paper and every university exam in our banked syllabi love cyclic maps, because they separate students who memorised "essential first" from students who understand it. On a cyclic map, the essentials step returns nothing, and the exam wants the tie-breaking judgement. Practise the flagship until you can produce either cover, with its pair census, without notes. That is the skill being graded.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three traps the flip test catches',
    text: 'Trap one: the illegal shape. Groups must be rectangles of 2\u1d4f cells — an L of three cells or a diagonal pair is never legal, however tempting the drawing looks. Trap two: the odd count. A group of three, five or six cells is never a legal group, because 3, 5 and 6 are not powers of two; six adjacent 1s (a full row of four plus a neighbouring pair, say) must be read as a quad plus a pair, and the two groups may overlap. Trap three — and this one surprises everyone the first time — the answer to "may a cell belong to two groups?" is YES. Overlapping groups are perfectly legal: cover A of the cyclic flagship reuses no cell, but the expansion witness reuses m1 in both of its essential pairs, and bigger maps routinely overlap groups to reach the minimum. The flip test on each group separately is all the law there is. Nothing else gets a vote.',
  },
  {
    kind: 'heading',
    text: 'A tamer flagship: one essential, then a free choice',
  },
  {
    kind: 'para',
    text: 'Between the tame "essentials cover everything" examples and the fully cyclic flagship sits the most instructive case of all: a map with exactly one essential prime implicant and a genuine choice for the rest. Our second pinned witness is G = \u03a3(1, 3, 4, 5, 7). Its five 1s: m1 and m3 on the top row, m4, m5 and m7 on the bottom. The engine enumerates the pairs: {1,3} = x\u2032z, {1,5} = y\u2032z, {3,7} = yz, {4,5} = xy\u2032 and {5,7} = xz. Again no quad exists — the 1s are too scattered — so the five pairs are the prime implicants. Can you guess which pair will turn out essential?',
  },
  {
    kind: 'para',
    text: 'Now the coverage census differs from the cyclic case in one crucial spot: m4 appears in exactly *one* pair, {4,5}. Its only neighbour among the 1s is m5; no other prime implicant reaches it. So {4,5} = xy\u2032 is an **essential** prime implicant — the term is forced into every minimal expression. The remaining minterms {1, 3, 7} can be closed two ways, both engine-verified: cover P adds {1,3} = x\u2032z and {3,7} = yz, giving G = xy\u2032 + x\u2032z + yz; cover Q adds {1,5} = y\u2032z and {3,7} = yz, giving G = xy\u2032 + y\u2032z + yz. Both cost six literals. The essential term is a fact; the finishing is a choice.',
  },
  {
    kind: 'figure',
    caption: 'The essential-implicant drama on G = \u03a3(1, 3, 4, 5, 7). Minterm m4 (dashed ring) has exactly one neighbouring 1, m5, so the pair {4,5} = xy\u2032 is essential. After it, the remainder {1,3,7} closes either as x\u2032z + yz (cover P) or as y\u2032z + yz (cover Q). One forced move, one free choice.',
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
    text: 'Notice what the two flagships teach together. The cyclic F shows a map where *nothing* is forced. G shows a map where *one thing* is forced and the rest is free. Every map you will ever meet is a mixture of these two situations: some 1s are private property of a single prime implicant, others are contested ground. The procedure — enumerate the prime implicants, mark the private 1s, ship the essentials, then choose the cheapest completion — handles every mixture. The seat closes with it written as an algorithm.',
  },
  {
    kind: 'algorithm',
    title: 'Reading a Karnaugh map (the three-variable procedure)',
    lines: [
      { code: 'place: mark a 1 in each cell of Sigma-list, 0 elsewhere', note: 'the map is the truth table folded' },
      { code: 'grow: for every 1, find the maximal rectangle of 1s containing it', note: 'rectangles of 2ᵏ cells only; wraparound counts' },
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
    text: 'Price the method honestly. What it buys: literal count is wire count. The cyclic flagship\u2019s minterm expansion would spell out six 3-literal minterms — eighteen literals, six AND gates and a wide OR. Either minimal cover needs three 2-literal terms instead: six literals and three AND gates feeding a 3-input OR. In the gate-count economics of seat 2.4, where every literal is an input pin and every term is a gate, the map pays for itself the moment it drops a single literal. And unlike algebraic manipulation, the map *certifies* the result: if you found the biggest legal groups and covered every 1, no smaller two-level expression exists — that is a theorem, not a hope.',
  },
  {
    kind: 'para',
    text: 'What it costs: the method is an eye method. Its power is perception, and perception saturates. At three variables the map is a comfortable 2\u00d74. At four (seat 3.2) it is a 4\u00d74 that still fits in the visual field, though corners and centre-groups begin to hide. At five it becomes two layered maps and the adjacency is half metaphor. At six, four layers deep, nobody honestly sees the groups any more. The map also cannot tell you *how* to break ties — it exposes them (our two covers), but the choice is yours. Both limits point the same direction: sooner or later minimization must become an *algorithm* that a computer can run. Seat 3.4 builds exactly that, the tabulation method of Quine and McCluskey, which rediscovers prime implicants and essential ones by systematic pairing — no eyes involved.',
  },
  {
    kind: 'para',
    text: 'A word on practice, because this seat is a skill seat in a way the algebra seats were not. Reading maps fast is a matter of drilled pattern recognition, and the pinned witnesses of this lesson are the drill set: the wraparound quad, the vertical stripe, the cyclic flagship, the single-essential flagship, and the already-minimal expansion witness. Together they cover essentially every structural situation a three-variable map can present. Work each one from the \u03a3-list to the drawn groups to the read expression until the steps feel automatic. Then check yourself against the engine-pinned answers — not against a classmate\u2019s memory. The exam callouts in this seat flag where the marks are lost: the wraparound, the non-unique minimum, and the difference between essential and merely available.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The seat in one sentence',
    text: 'Place the 1s on a Gray-coded map, wrap the edges, grow every group to a maximal rectangle, ship the essentials, then choose any cheapest completion — bigger groups are simpler terms, and the map makes the biggest groups visible. Say it back without looking, and you own the seat.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Karnaugh map (K-map)', def: 'a truth table folded into a Gray-coded grid in which adjacent cells differ in exactly one variable — the truth table turned into a picture.' },
      { term: 'Gray code ordering', def: 'a column (or row) ordering such as 00, 01, 11, 10 in which successive labels differ in exactly one bit — the one-bit rule that makes map neighbours legal pairs.' },
      { term: 'wraparound adjacency', def: 'the leftmost and rightmost columns are neighbours (and top and bottom rows too, on four-variable maps); the map is really a cylinder — a torus at four variables.' },
      { term: 'implicant', def: 'a product term that is 1 only where the function is 1; on the map, any legal rectangle of 1s.' },
      { term: 'prime implicant', def: 'an implicant not contained in any larger one — a maximal rectangle of 1s. These are the only candidates for a minimal expression.' },
      { term: 'essential prime implicant', def: 'a prime implicant covering at least one minterm that no other prime implicant covers; it is forced into every minimal expression.' },
      { term: 'cyclic map', def: 'a map in which every 1 is covered by two or more prime implicants; nothing is essential, and the minimum is not unique.' },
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
        explain: 'Gray ordering guarantees that horizontally neighbouring columns differ in exactly one bit. That one-bit rule is precisely the condition for two adjacent cells to form a legal pair and drop one literal. The increasing-order option is false — the Gray order deliberately scrambles minterm numbers (m2 and m3 swap places). The “arbitrary convention” option is wrong: the ordering is load-bearing, not historical decoration. The wraparound option describes a *consequence* (columns 00 and 10 both carry y = 0) rather than the reason. The power-of-two option is confused: the cell count is 2\u00b3 regardless of ordering.',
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
        explain: 'A quad lets two of the three variables take both values inside it, so only the one constant variable survives: 1 literal. The “one per cell” option confuses cells with literals. The “full variable count” option describes a single cell (the bare minterm). The “one per row covered” option invents a rule that does not exist. The “constant 1” option describes the octet — the full map — not a quad. Count what varies; the rest survives.',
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
              'Now, find the group: the two 1s are vertically adjacent (x varies from 0 to 1), forming one legal column pair. One shared edge is all it takes.',
              'Check what stays constant: both cells have y = 0; x takes both values inside the group and must drop.',
              'Hence F = y\u2032 — one literal, engine-verified against the minterm list on all 4 rows.',
            ],
            answer: 'F = y\u2032',
            figures: [
              {
                caption: 'The two-variable walk: ones at m0 and m2 fill the y = 0 column. The vertical pair (green outline) keeps only the constant y = 0, so it reads y\u2032.',
                svg: dld31TwoVarWalkSvg(),
              },
            ],
          },
          {
            q: 'Write the minterm list of the function whose 1s fill the entire x = 0 row of the three-variable map, and read its simplest form.',
            solution: [
              'Take the x = 0 row: its four cells carry the Gray column values 00, 01, 11, 10, so the minterms are m0, m1, m3, m2 — the list is \u03a3(0, 1, 2, 3) (order is irrelevant inside the list).',
              'Now, grow the group: the whole row is already a legal 1\u00d74 rectangle; nothing bigger exists because the x = 1 row is all 0s.',
              'Check the constants: x = 0 everywhere inside; y and z each take both values (the columns 00, 01, 11, 10 cover all four yz combinations). What stays put is what survives.',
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
              'Check the owner census: m3 has exactly one pair, m5 exactly one — both pairs essential — and m1 is shared between them (a legal overlap). Overlaps are legal, remember.',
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
              'Check the trap: pairing without the wraparound ({0,4} in one column, {2,6} in the other) would read x\u2032z\u2032 + xz\u2032 and cost 4 literals; the wraparound quad reads both columns at once for 1 literal. One group beat two.',
            ],
            answer: 'F = z\u2032 (the wraparound quad)',
            figures: [
              {
                caption: 'The wraparound quad \u03a3(0, 2, 4, 6): the two end columns join through the y = 0 wraparound. z = 0 throughout, so the group reads z\u2032.',
                svg: dld31QuadWrapSvg(),
              },
            ],
          },
          {
            q: 'For G = \u03a3(1, 3, 4, 5, 7), list every adjacent pair of 1s, mark the essential prime implicant, and give the two minimal forms.',
            solution: [
              'Take the five 1s: m1, m3 (top row), m4, m5, m7 (bottom row). Enumerate pairs by the single-difference rule: {1,3} = x\u2032z, {1,5} = y\u2032z, {3,7} = yz, {4,5} = xy\u2032, {5,7} = xz — five pairs, all engine-pinned.',
              'Now, count owners: m1 has two, m3 has two, m5 has three, m7 has two — but m4 has exactly one, {4,5}. So xy\u2032 is essential. That loneliness is the tell.',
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
              'Now, count owners: the engine census reads two pairs per minterm (0:2, 1:2, 2:2, 5:2, 6:2, 7:2). A prime implicant is essential only if some minterm has owner-count one — none does. Hence no essential prime implicant exists, and the map is cyclic. Evenly owned, nothing forced.',
              'Check the floor: three pairs are needed, because two pairs cover at most four distinct minterms, but F has six 1s. So every minimal expression has exactly three 2-literal terms — six literals.',
              'Hence the two covers: A = x\u2032y\u2032 + yz\u2032 + xz with pairs {0,1}, {2,6}, {5,7}; B = x\u2032z\u2032 + y\u2032z + xy with pairs {0,2}, {1,5}, {6,7}. Both are engine-verified equal to F on all 8 rows — two distinct minimal forms, as promised.',
            ],
            answer: 'no essential PI (owner-count 2 everywhere); covers x\u2032y\u2032 + yz\u2032 + xz and x\u2032z\u2032 + y\u2032z + xy',
          },
          {
            q: 'A classmate claims that "the minimal SOP of any function is unique once you always choose the largest groups first." Use the cyclic flagship to refute the claim in two sentences.',
            solution: [
              'Take the cyclic flagship F = \u03a3(0, 1, 2, 5, 6, 7): every group on this map is a pair, so "largest first" gives no guidance at all — all candidate groups are the same size.',
              'So, the greedy instruction cannot distinguish the two engine-verified 6-literal covers x\u2032y\u2032 + yz\u2032 + xz and x\u2032z\u2032 + y\u2032z + xy, both built from equally large groups; the minimum is genuinely not unique, and no tie-breaking rule can make it so. Two answers, both correct — that is the refutation.',
            ],
            answer: 'the cyclic flagship has two equal 6-literal minimum forms built from equal-size groups — uniqueness fails',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson exports (orchestrator-written; the part files carry the blocks)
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

// ==================== seat 3.2 — part-dld32-a.ts ====================

/* =====================================================================
 * SEAT 3.2 — Four-Variable Maps and Beyond
 * SVG builders (house palette: ink #1e293b, muted #64748b, accent #2563eb,
 * accent2 #7c3aed, success #059669, warn #d97706, danger #dc2626; fills at
 * 10–20% opacity; stroke-width 1.0–2.0; ≥ 8px viewBox margins; aria-labels).
 * ===================================================================== */

/** Base renderer for a 56px-cell four-variable map at (88,104)–(312,328). */
function dld32BigMapSvgInner(ones: number[], boldPopulation: 'ones' | 'zeros'): string {
  const rowVals = [
    [0, 1, 3, 2],
    [4, 5, 7, 6],
    [12, 13, 15, 14],
    [8, 9, 11, 10],
  ]
  const gray = ['00', '01', '11', '10']
  const oneSet = new Set(ones)
  let s = ''
  for (let c = 0; c < 4; c++) {
    s += `<text x="${88 + 28 + 56 * c}" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${gray[c]}</text>`
  }
  for (let r = 0; r < 4; r++) {
    s += `<text x="80" y="${136 + 56 * r}" text-anchor="end" font-size="13" font-weight="700" fill="#1e293b">${gray[r]}</text>`
  }
  s += `<text x="48" y="74" font-size="12" fill="#64748b">zw →</text>`
  s += `<text x="44" y="102" font-size="12" fill="#64748b">xy ↓</text>`
  s += `<rect x="88" y="104" width="224" height="224" fill="none" stroke="#1e293b" stroke-width="1.8"/>`
  for (let i = 1; i < 4; i++) {
    s += `<line x1="${88 + 56 * i}" y1="104" x2="${88 + 56 * i}" y2="328" stroke="#64748b" stroke-width="1.2"/>`
    s += `<line x1="88" y1="${104 + 56 * i}" x2="312" y2="${104 + 56 * i}" stroke="#64748b" stroke-width="1.2"/>`
  }
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const cx = 88 + 56 * c
      const cy = 104 + 56 * r
      s += `<text x="${cx + 8}" y="${cy + 18}" font-size="12" fill="#64748b">${m}</text>`
      const isOne = oneSet.has(m)
      const bold = boldPopulation === 'ones' ? isOne : !isOne
      s += `<text x="${cx + 28}" y="${cy + 41}" text-anchor="middle" font-size="14" font-weight="${bold ? 700 : 400}" fill="${bold ? '#1e293b' : '#64748b'}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${isOne ? 1 : 0}</text>`
    }
  }
  return s
}

/** Base renderer for a 40px-cell four-variable map at (x0,96)–(x0+160,256). */
function dld32SmallMapSvgInner(
  x0: number,
  base: number,
  grouped: number[],
  groupedValue: 0 | 1,
  rowLabels: boolean,
  zwLabel: boolean,
  xyLabel: boolean,
  dangerCells: number[] = [],
): string {
  const rowVals = [
    [0, 1, 3, 2],
    [4, 5, 7, 6],
    [12, 13, 15, 14],
    [8, 9, 11, 10],
  ]
  const gray = ['00', '01', '11', '10']
  const groupSet = new Set(grouped.map((v) => v - base))
  const dangerSet = new Set(dangerCells.map((v) => v - base))
  let s = ''
  for (let c = 0; c < 4; c++) {
    s += `<text x="${x0 + 20 + 40 * c}" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${gray[c]}</text>`
  }
  if (zwLabel) s += `<text x="${x0 - 36}" y="86" font-size="12" fill="#64748b">zw</text>`
  if (rowLabels) {
    for (let r = 0; r < 4; r++) {
      s += `<text x="${x0 - 6}" y="${120 + 40 * r}" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">${gray[r]}</text>`
    }
  }
  if (xyLabel) s += `<text x="${x0 - 50}" y="128" font-size="12" fill="#64748b">xy</text>`
  s += `<rect x="${x0}" y="96" width="160" height="160" fill="none" stroke="#1e293b" stroke-width="1.8"/>`
  for (let i = 1; i < 4; i++) {
    s += `<line x1="${x0 + 40 * i}" y1="96" x2="${x0 + 40 * i}" y2="256" stroke="#64748b" stroke-width="1.2"/>`
    s += `<line x1="${x0}" y1="${96 + 40 * i}" x2="${x0 + 160}" y2="${96 + 40 * i}" stroke="#64748b" stroke-width="1.2"/>`
  }
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const abs = base + m
      const cx = x0 + 40 * c
      const cy = 96 + 40 * r
      s += `<text x="${cx + 5}" y="${cy + 14}" font-size="12" fill="#64748b">${abs}</text>`
      const inGroup = groupSet.has(m)
      const val = inGroup ? groupedValue : groupedValue === 1 ? 0 : 1
      const danger = dangerSet.has(m)
      const weight = inGroup || danger ? 700 : 400
      const fill = danger ? '#dc2626' : inGroup ? '#1e293b' : '#64748b'
      s += `<text x="${cx + 20}" y="${cy + 31}" text-anchor="middle" font-size="13" font-weight="${weight}" fill="${fill}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${val}</text>`
    }
  }
  return s
}

/** BODY FIGURE 1 — the flagship F: octet y + corner quad y'w' with wrap arcs. */
export function dld32FlagshipMapSvg(): string {
  const F = [0, 2, 4, 5, 6, 7, 8, 10, 12, 13, 14, 15]
  let s = `<svg viewBox="0 0 500 424" role="img" aria-label="Four-variable Karnaugh map of F: the two middle rows form the octet y outlined in blue, and the four corner cells 0, 2, 8, 10 form the quad y-prime w-prime outlined in violet, with wraparound arrows on the top row and the right column." xmlns="http://www.w3.org/2000/svg">`
  s += `<g font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<defs><marker id="dld32fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker></defs>`
  s += `<text x="16" y="30" font-size="13" font-weight="700" fill="#1e293b">The flagship F = Σ(0,2,4,5,6,7,8,10,12,13,14,15)</text>`
  s += dld32BigMapSvgInner(F, 'ones')
  s += `<rect x="91" y="163" width="218" height="106" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="2"/>`
  const corners = [
    [91, 107],
    [259, 107],
    [91, 275],
    [259, 275],
  ]
  for (const pair of corners) {
    s += `<rect x="${pair[0]}" y="${pair[1]}" width="50" height="50" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="2" stroke-dasharray="7 5"/>`
  }
  s += `<path d="M 116 98 Q 200 82 284 98" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-start="url(#dld32fa)" marker-end="url(#dld32fa)"/>`
  s += `<path d="M 316 132 Q 334 216 316 300" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-start="url(#dld32fa)" marker-end="url(#dld32fa)"/>`
  s += `<text x="344" y="108" font-size="13" font-weight="700" fill="#7c3aed">y′w′</text>`
  s += `<text x="344" y="126" font-size="12" fill="#64748b">corner quad {0,2,8,10}</text>`
  s += `<text x="344" y="210" font-size="13" font-weight="700" fill="#2563eb">y</text>`
  s += `<text x="344" y="228" font-size="12" fill="#64748b">octet (rows 01, 11)</text>`
  s += `<rect x="60" y="341" width="14" height="14" rx="3" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.5"/>`
  s += `<text x="82" y="352" font-size="12" fill="#1e293b">octet {4,5,6,7,12,13,14,15} reads y — 1 literal</text>`
  s += `<rect x="60" y="365" width="14" height="14" rx="3" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>`
  s += `<text x="82" y="376" font-size="12" fill="#1e293b">corner quad {0,2,8,10} reads y′w′ — 2 literals; the corners wrap</text>`
  s += `<text x="60" y="400" font-size="12" font-weight="700" fill="#1e293b">F = y + y′w′ — 3 literals (naive Σ-list: 12 × 4 = 48)</text>`
  s += `</g></svg>`
  return s
}

/** BODY FIGURE 2 — the POS witness H: twin maps (1s left, grouped 0s right). */
export function dld32PosTwinSvg(): string {
  const ones = [4, 6, 7, 8, 10, 11, 12, 14, 15]
  const zeros = [0, 1, 2, 3, 5, 9, 13]
  let s = `<svg viewBox="0 0 530 348" role="img" aria-label="Twin four-variable maps of H: the left map shows the nine 1s, the right map shows the seven 0s grouped into the top-row quad and the middle-column quad, whose sum terms are (x plus y) and (z plus w-prime)." xmlns="http://www.w3.org/2000/svg">`
  s += `<g font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="16" y="28" font-size="13" font-weight="700" fill="#1e293b">H — ones Σ(4,6,7,8,10,11,12,14,15) · zeros Σ(0,1,2,3,5,9,13)</text>`
  s += `<text x="144" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">H — the 1s (9 cells)</text>`
  s += `<text x="380" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">H′ — group the 0s (7 cells)</text>`
  s += dld32SmallMapSvgInner(64, 0, ones, 1, true, true, true)
  s += dld32SmallMapSvgInner(300, 0, zeros, 0, true, true, false)
  s += `<rect x="303" y="99" width="154" height="34" rx="5" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="2"/>`
  s += `<rect x="343" y="99" width="34" height="154" rx="5" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="2"/>`
  s += `<line x1="274" y1="102" x2="299" y2="102" stroke="#d97706" stroke-width="1.2"/>`
  s += `<text x="252" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">(x+y)</text>`
  s += `<line x1="360" y1="266" x2="360" y2="258" stroke="#d97706" stroke-width="1.2"/>`
  s += `<text x="360" y="280" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">(z+w′)</text>`
  s += `<text x="16" y="310" font-size="12" fill="#64748b">each 0-group reads one sum term for H: 0 → plain, 1 → complemented</text>`
  s += `<text x="16" y="334" font-size="13" font-weight="700" fill="#1e293b">H′ = x′y′ + z′w → H = (x + y)(z + w′) — POS: 4 literals vs best SOP: 8</text>`
  s += `</g></svg>`
  return s
}

// (the five-variable layer pair is drawn by dld32LayersSvg in part-dld32-c;
//  the maxterm-reading grid is drawn by dld32MaxtermSvg in part-dld32-c)

/** SOLUTION FIGURE — E on the map: the z octet + the essential corner quad. */
export function dld32EMapSvg(): string {
  const E = [0, 2, 3, 6, 7, 8, 10, 11, 14, 15]
  let s = `<svg viewBox="0 0 500 432" role="img" aria-label="Four-variable map of E: the z octet covers the two right columns in blue, the essential corner quad y-prime w-prime sits at the four corners in violet, and dashed red marks flag the deciding cells m0 and m8." xmlns="http://www.w3.org/2000/svg">`
  s += `<g font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="16" y="28" font-size="13" font-weight="700" fill="#1e293b">E = Σ(0,2,3,6,7,8,10,11,14,15) — the corner quad is essential</text>`
  s += dld32BigMapSvgInner(E, 'ones')
  s += `<rect x="203" y="107" width="106" height="218" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="2"/>`
  const corners = [
    [91, 107],
    [259, 107],
    [91, 275],
    [259, 275],
  ]
  for (const pair of corners) {
    s += `<rect x="${pair[0]}" y="${pair[1]}" width="50" height="50" rx="6" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="2"/>`
  }
  s += `<rect x="90" y="108" width="20" height="18" rx="4" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>`
  s += `<rect x="90" y="276" width="20" height="18" rx="4" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>`
  s += `<text x="336" y="130" font-size="13" font-weight="700" fill="#2563eb">z</text>`
  s += `<text x="336" y="148" font-size="12" fill="#64748b">octet (columns 11, 10)</text>`
  s += `<text x="336" y="210" font-size="13" font-weight="700" fill="#7c3aed">y′w′</text>`
  s += `<text x="336" y="228" font-size="12" fill="#64748b">corner quad {0,2,8,10}</text>`
  s += `<rect x="60" y="341" width="14" height="14" rx="3" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.5"/>`
  s += `<text x="82" y="352" font-size="12" fill="#1e293b">octet {2,3,6,7,10,11,14,15} reads z — 1 literal</text>`
  s += `<rect x="60" y="365" width="14" height="14" rx="3" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>`
  s += `<text x="82" y="376" font-size="12" fill="#1e293b">corner quad {0,2,8,10} reads y′w′ — essential</text>`
  s += `<rect x="60" y="389" width="14" height="14" rx="3" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`
  s += `<text x="82" y="400" font-size="12" fill="#1e293b">cells m0, m8 decide: pairs {0,2} = x′y′w′, {0,8} = y′z′w′ — subsumed</text>`
  s += `<text x="60" y="424" font-size="12" font-weight="700" fill="#1e293b">E = z + y′w′ — 3 literals (naive corner pairs: 6)</text>`
  s += `</g></svg>`
  return s
}

/* =====================================================================
 * FIRST THIRD — opening, the map's geometry, the flagship reading.
 * ===================================================================== */

export const blocks32a: Block[] = [
  {
    kind: 'para',
    text: "Think of lesson 3.1 as practice on a tiny board. Its map had only eight cells, one Gray-coded axis, and columns that wrapped around like a paper ring. **Gray order** means the steps go 00, 01, 11, 10 — each step flips just one bit. You also met **prime implicants** — the biggest legal groups — and the sobering cyclic case where no group is essential at all. That craft was rehearsal. Real circuits juggle more. A BCD digit checker, the carry logic of a 4-bit adder, the enable tree of a small memory — each of them handles four input bits. Four bits put sixteen cells on the table. The map you are about to draw is still small enough to grasp in a single glance. Yet it hides two structures the eight-cell map could never show. A second wraparound axis. And a legal group sitting at the four corners.",
  },
  {
    kind: 'para',
    text: "Two things change when the grid grows from eight to sixteen cells. First, both axes — rows and columns — now carry Gray code, so the map wraps left-to-right AND top-to-bottom. Its true topology is a **torus** — think of a doughnut, where the glued edges make every side touch its far side. On a torus, the four corner cells become mutual neighbours. Second, the choice of which population to group becomes a real engineering decision. Reading the 1s produces a **sum-of-products** — little AND chunks OR-ed together. Reading the 0s produces a **product-of-sums** — little OR chunks AND-ed together. For some functions one population is dramatically cheaper than the other. This lesson drives both moves on engine-verified witnesses. Then it pushes past sixteen cells, to the **layered maps** — stacked copies of the map, one copy per new variable — that carry five and six variables. And it states honestly where the map should be retired.",
  },
  {
    kind: 'para',
    text: "Our running witnesses are pinned by the chapter's engine. Pinned means tested against every row of the truth table — so every group, every literal count and every equality below can be trusted to the last row. Meet them: the **flagship** $F = \\Sigma(0,2,4,5,6,7,8,10,12,13,14,15)$, the essential-corners function $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$, the product-of-sums witness $H$ with ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$, and the five-variable $K_2 = \\Sigma(0,3,4,7,8,12,16,20,24,28)$. Why work this hard? Minimization at four variables is the single most-asked skill in the GATE exam's Digital Logic section. So each craft rule in this lesson is worth drilling until it is as automatic as tying your shoe. Read the witnesses actively: cover the reading, draw the map yourself, and check your groups against the engine's verdicts.",
  },

  {
    kind: 'heading',
    text: 'The Four-Variable Map: Sixteen Cells, Two Gray Axes',
  },
  {
    kind: 'para',
    text: "Get a piece of paper. Draw a grid with 4 rows and 4 columns — 16 little boxes. Label the rows with the values of $xy$ in Gray order — 00, 01, 11, 10, top to bottom — and the columns with the values of $zw$ in the same Gray order, left to right. Gray order is the zigzag you just met: each step flips one bit. The cell at row $xy$ and column $zw$ carries the **minterm** number $8x + 4y + 2z + w$, exactly the canonical numbering of lesson 2.3. The weights work like coins: $x$ contributes its weight 8, $y$ its weight 4, $z$ its weight 2 and $w$ its weight 1. So the top row, read left to right, holds the minterms 0, 1, 3, 2. The second row repeats that sequence, lifted by the row base 4. The third row is lifted by 12. The bottom row by 8. Every row is the same $[0, 1, 3, 2]$ column sequence, translated by its base.",
  },
  {
    kind: 'para',
    text: "Why this zigzag order? It is not decoration. It is the entire engine of simplification. Two adjacent columns differ in exactly one bit, either $z$ or $w$. Two adjacent rows differ in exactly one bit, either $x$ or $y$. So neighbouring cells differ in exactly one variable — precisely the hypothesis of the combining identity $ab + ab' = a$ from lesson 2.2. Remember what that identity does: it eats the one variable the two pieces disagree on. Now count the prize. A group of $2^k$ cells forming a rectangle — with wraparound allowed — collapses to a product term with $4 - k$ **literals** (a literal is one written variable, plain or complemented). A lone cell keeps all four literals. A pair keeps three. A quad keeps two. An octet keeps one. All sixteen cells would leave zero literals — the constant 1. The map is the truth table of 2.3 folded so that every one-step combination becomes a spatial neighbour.",
  },
  {
    kind: 'table',
    caption: 'The blank four-variable map: each box shows its minterm number; rows carry xy, columns carry zw, both in Gray order.',
    head: ['xy \\ zw', '00', '01', '11', '10'],
    rows: [
      ['00', 'm0', 'm1', 'm3', 'm2'],
      ['01', 'm4', 'm5', 'm7', 'm6'],
      ['11', 'm12', 'm13', 'm15', 'm14'],
      ['10', 'm8', 'm9', 'm11', 'm10'],
    ],
  },
  {
    kind: 'para',
    text: "Every cell of this map has exactly four neighbours — one per variable. Hop like on a checkerboard. Flip $w$ and you move one column left or right. Flip $z$ and you move between the two columns that share its $w$ bit — one step for the inner pair 01 ↔ 11, a wraparound leap over two columns for the outer pair 00 ↔ 10. Flip $y$ and you move one row up or down. Flip $x$ and you make the same choice among rows: one step between 01 and 11, a wraparound leap between 00 and 10. Walk the census for m0 at the top-left corner. Flipping $w$ gives m1. Flipping $z$ gives m2. Flipping $y$ gives m4. Flipping $x$ gives m8. Those four cells — and not, say, the diagonal neighbours m3 or m5 — are the only cells that can legally pair with m0. Why? A pair must differ in exactly one bit.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The four corners are one quad',
    text: "The corner cells m0 (0000), m2 (0010), m8 (1000) and m10 (1010) share $y = 0$ and $w = 0$ while $x$ and $z$ run through all four combinations. The pairs m0–m2 and m8–m10 meet across the left–right seam; the pairs m0–m8 and m2–m10 meet across the top–bottom seam — so all four cells together form one legal quad, reading the single term $y'w'$. In five-year-old words: the map's edges are glued like a paper ring, across and down. The corners lean over the glued edges and touch. Four cells that look scattered are really one square block — the **four-corner quad**. Examiners know this is the most-missed group on any four-variable question. The double wraparound is easy to accept in theory and easy to forget in a hurry.",
  },
  {
    kind: 'para',
    text: "Which shapes are legal groups? Exactly the rectangles of $2^k$ cells — 1, 2, 4, 8 or 16 — read on the torus, where a rectangle may straddle any seam. Lesson 3.1 met every size up to the octet — its whole-map group of eight cells already read as the constant 1. The sixteen-cell map adds exactly one new rung: the whole map of sixteen cells, which again reads as the constant 1. Non-rectangles are never legal. An L-shaped trio of cells, or a diagonal pair — no. Their cells do not share a constant assignment of the variables that would have to drop. Here is a test that never lies. When in doubt, translate the shape back into bits. A legal group is a set of cells on which some subset of the four variables is constant, while each remaining variable takes both of its values.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Where the map came from',
    text: "The map is a truth table rearranged — nothing added, nothing lost. Two thinkers, **Edward Veitch** and **Maurice Karnaugh**, were working on switching theory in the early 1950s — the era when relay contacts were the programmable hardware. Each independently hit on the same idea: reorder the rows and columns so that adjacent entries differ in one bit. That turns the algebra of combining minterms into a spatial game — find the pattern with your eyes. The rearrangement costs nothing in information: the same sixteen rows of the truth table are all present. What it buys is pattern visibility. That is exactly what a human minimizer needs, and exactly what a computer does not. That asymmetry is why the map rules through five variables, negotiates six, and then hands the baton to the tabulation method of lesson 3.4.",
  },
  {
    kind: 'para',
    text: "Placing a $\\Sigma$-list on the grid becomes as easy as sorting letters into pigeonholes once the row bases are second nature. A minterm's row is fixed by its high bits: rows 00, 01, 11 and 10 carry the bases 0, 4, 12 and 8. Subtract the base. Whatever remains — 0, 1, 3 or 2 — names the column. Try two letters. m13 sheds the base 12 to leave 1, so it lives at row $xy = 11$, column $zw = 01$. m10 sheds the base 8 to leave 2, so it lives at row $xy = 10$, column $zw = 10$ — the bottom-right corner. Can you guess where m9 lands? (Base 8, remainder 1 — row $xy = 10$, column $zw = 01$.) The algorithm box near the end of this lesson compresses the drill. With an hour of practice you will place a sixteen-cell list in well under a minute.",
  },

  {
    kind: 'heading',
    text: 'The Flagship Reading: Twelve Minterms, Three Literals',
  },
  {
    kind: 'para',
    text: "Here is the lesson's flagship, chosen because it exercises every move the four-variable map owns: $F = \\Sigma(0,2,4,5,6,7,8,10,12,13,14,15)$. Twelve of the sixteen cells are 1 — only m1, m3, m9 and m11 are 0. So F is a dense function, the kind a decoded control signal or an enable term produces. Feel the weight of writing it the long way, as the canonical sum of minterms from lesson 2.3: 12 product terms of 4 literals each. That is 48 literals of wiring. The map will hand us the same function in two groups and three literals. The engine has certified that answer on all sixteen rows — then audited it with an algebraic probe, exactly as a careful solver would.",
  },
  {
    kind: 'figure',
    caption: "The flagship on the sixteen-cell map. The two middle rows form the octet $y$ (blue). The four corner cells {0, 2, 8, 10} form the quad $y'w'$ (violet, dashed). The wraparound arcs show the top row and the right column closing onto themselves — the corners are mutually adjacent through both seams. Cell numbers sit top-left in each cell; bold 1s mark F's ones.",
    svg: dld32FlagshipMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Put F on the sixteen-cell map and read it in two groups.',
    steps: [
      "Take the two middle rows first: rows $xy = 01$ and $xy = 11$ hold 1s in every column — cells {4, 5, 6, 7, 12, 13, 14, 15}. That block is an octet. An octet on four variables leaves a single literal. The constant bit here is $y = 1$ — so the term is $y$.",
      "So the only 1s still uncovered are {0, 2, 8, 10} — one in each corner of the map. They look the most scattered. They are the least.",
      "Now read the geometry honestly: the top row wraps onto the bottom row, and the left column wraps onto the right column. So those four corners are mutually adjacent — one legal quad drawn on the torus.",
      "Check the constant bits across the quad: $y = 0$ and $w = 0$ at all four cells, while $x$ and $z$ take all four combinations. So the quad reads $y'w'$ — two literals.",
      "Hence $F = y + y'w'$, engine-verified on all sixteen rows: the octet costs 1 literal, the corner quad costs 2, and the total of 3 stands against the canonical form's 48.",
    ],
    answer: "$F = y + y'w'$ — 3 literals. The corner quad {0, 2, 8, 10} is one group — never two pairs.",
  },
  {
    kind: 'para',
    text: "Count the winnings, and the mechanism behind them. The canonical form pays 48 literals; the map's two groups pay 3. The octet does the heavy lifting — an eight-cell group on four variables leaves a single literal. The corner quad contributes this lesson's signature move: four cells scattered around the map's edges are in fact one rectangle on a torus. The two groups are disjoint here — each 1 of F is covered exactly once. But nothing forbids overlap. Groups may share cells freely, and the very next reading will profit from it.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The engine audits its own answer',
    text: "A disciplined map-reader runs one algebraic pass over every reading before inking it. The chapter's engine models the discipline. After certifying $F = y + y'w'$ on all sixteen rows, it probed whether **absorption** could compress the answer further. Its verdict is pinned — no. Absorption has the shape $X + XY = X$: it fires when one term contains the other wholesale. Here the octet term $y$ and the corner term $y'w'$ share no literal — one holds $y$ plain, the other holds it complemented. So neither term contains the other, and the law cannot fire. The reading is minimal as drawn, three literals against the canonical form's 48. Keep the habit even though the probe is quick. The theorems of lesson 2.2 are the auditor of last resort, and the thirty seconds they cost is the cheapest insurance in digital logic.",
  },
  {
    kind: 'para',
    text: "This flagship also calibrates the word **minimal**. A cover is minimal when no other cover of the same function scores fewer literals. But a hand reading is only a hypothesis about minimality until the checks have run. The engine's row-by-row certification and its absorption probe are exactly those checks, executed mechanically. Lesson 3.1's cyclic flagship showed that minimal covers need not be unique. This one teaches the complementary discipline: the cover you draw must survive an audit before you trust it. In an examination, the safe procedure is the one this section has modelled. Draw the biggest rectangles the map offers. Then let the algebra of 2.2 audit the answer before you commit.",
  },
  {
    kind: 'para',
    text: "So the flagship teaches two habits at once. The geometric habit: the corners are a quad, and drawing them as one group is worth two literals over pairing them separately. The audit habit: a reading is a draft, not a verdict — the algebraic probe gets the last word on whether it stands. The next witness sharpens the first habit into something stronger than thrift. There, the corner quad is not merely cheaper than the alternatives. It is logically forced into every possible cover.",
  },
]

// ==================== seat 3.2 — part-dld32-b.ts ====================

/* =====================================================================
 * MIDDLE THIRD — the essential-corners census on E, and product-of-sums
 * simplification by grouping the zeros (witness H).
 * ===================================================================== */

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'The Corners Are Essential: A Census on E',
  },
  {
    kind: 'para',
    text: "The second witness looks friendlier and bites harder: $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$, ten ones against six zeros. Start with the biggest rectangle on the board. The two rightmost columns, $zw = 11$ and $zw = 10$ — the $z = 1$ columns, side by side on the right — hold 1s in every row. That block, cells {2, 3, 6, 7, 10, 11, 14, 15}, is an octet whose only constant bit is $z = 1$. The engine verifies it as exactly the term $z$: one literal for eight cells. Eight of the ten ones vanish in a single stroke. The survivors are m0 and m8 — the outer cells of the leftmost column, $zw = 00$.",
  },
  {
    kind: 'para',
    text: "A hurried reader now pairs m0 with m2 and m8 with m10 — two horizontal wraparound pairs, $x'y'w'$ and $xy'w'$, six literals for four cells. The corners know better. m0, m2, m8 and m10 share $y = 0$ and $w = 0$, so all four belong to one quad, $y'w'$ — two literals for the same coverage. The engine pins both facts: the pair reading and its cost of 6, the quad reading and its cost of 2. The quad wins by four literals. But price is not this witness's real lesson. Lesson 3.1 defined an **essential prime implicant** as one that covers some 1 no other prime implicant reaches. On E, that census has teeth. And it concerns exactly the corners.",
  },
  {
    kind: 'para',
    text: "List m0's options carefully. Its legal pairs are {0, 2} = $x'y'w'$ across the left–right seam and {0, 8} = $y'z'w'$ across the top–bottom seam. Both pairs sit wholly inside the corner quad {0, 2, 8, 10}. So neither pair is prime — a pair contained in a quad is a wasted group, exactly as 3.1's overlapping quads swallowed their own pairs. No octet can reach m0 either. Each of the four one-literal candidates that contain m0 trips on a zero of E: $x'$ and $y'$ and $z'$ all include m1, which is 0, and $w'$ includes m4, which is 0. So m0 lies in exactly one prime implicant — the corner quad $y'w'$. Now run the same audit at m8. It finds the pairs {0, 8} = $y'z'w'$ and {8, 10} = $xy'w'$, both again swallowed by the same quad, and no octet. The corner quad is essential: forced into every cover of E. Not because it is cheap — because m0 and m8 have nowhere else to live.",
  },
  {
    kind: 'table',
    caption: 'The essential-corners census for E. m0 and m8 each lie in exactly one prime implicant, so the corner quad is forced. m2 and m10 are already inside the octet z.',
    head: ['Cell', 'Its wrap pairs', 'Prime implicants containing it', 'Verdict'],
    rows: [
      ['m0 (0000)', "{0, 2} = $x'y'w'$; {0, 8} = $y'z'w'$", "only the corner quad $y'w'$", "decides — $y'w'$ essential"],
      ['m8 (1000)', "{0, 8} = $y'z'w'$; {8, 10} = $xy'w'$", "only the corner quad $y'w'$", "decides — $y'w'$ essential"],
      ['m2 (0010)', "{0, 2} = $x'y'w'$; {2, 10} = $y'zw'$", "the octet $z$ and the quad $y'w'$", 'already covered by $z$'],
      ['m10 (1010)', "{2, 10} = $y'zw'$; {8, 10} = $xy'w'$", "the octet $z$ and the quad $y'w'$", 'already covered by $z$'],
    ],
  },
  {
    kind: 'para',
    text: "Notice how differently the two groups of the final cover earn their places. The octet $z$ is chosen by price: several of its cells also lie in other quads, but no combination of those quads comes close to one literal for eight cells. The corner quad $y'w'$ is chosen by census: m0 and m8 force it, and no cheaper reading of those four cells exists. A minimal cover takes both. The engine certifies the result on all sixteen rows: $E = z + y'w'$ — three literals in two terms, against the canonical form's 10 terms × 4 = 40 literals. The naive corner pairing would have paid 6 literals where the quad pays 2. Worse, it would have left the impression that pairing is sound policy at the corners.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The corner reflex',
    text: "Train the reflex now. The moment a four-variable map shows a 1 at any corner, sweep your eyes across all four corners before pairing anything. The corners {m0, m2, m8, m10} are one quad — $y'w'$, two literals. On E-style questions the census makes that quad essential, so skipping it does not merely cost literals. It breaks minimality outright. GATE papers lean on this trap: a corner-placed 1 rewards candidates who learned the map as a torus, and punishes those who learned it as a flat grid. The census table above is the proof you can reproduce under exam pressure: list the corner cell's pairs, watch them fall inside the quad, and conclude.",
  },
  {
    kind: 'para',
    text: "Both witnesses so far were sum-of-products readings of a function's 1s — the natural output of 2.3's minterm lists. But every map carries a second population: the 0s. The 0s are precisely the 1s of the **complement** — the function's upside-down twin. Sometimes that population groups more cleanly than the 1s do. The prize for reading it is a product-of-sums — the form that 2.3's $\\Pi$-lists promised, and that OR–AND and NOR–NOR hardware, the subject of lesson 3.3, consumes directly. The next witness is engineered to make the 0s the cheaper population, and to walk the full chain from grouped zeros to a factored product of sums.",
  },

  {
    kind: 'heading',
    text: 'Grouping the Zeros: Product-of-Sums from the Same Map',
  },
  {
    kind: 'para',
    text: "Meet $H$, with ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$ and therefore zeros at $\\Sigma(0,1,2,3,5,9,13)$. In the language of lesson 2.3 the two lists name the same function twice: $H = \\Sigma(4,6,7,8,10,11,12,14,15) = \\Pi(0,1,2,3,5,9,13)$ — a minterm list and a **maxterm** list. Nine ones and seven zeros. Neither population wins by count, and that is exactly the point. The move: treat the zeros as the 1s of $H'$. Draw them on the same sixteen-cell map. Group them by every rule you already own. Read off the sum-of-products of $H'$. Then complement the result with **De Morgan**. It is the same instinct as lesson 1.3's complement arithmetic: when the direct population is awkward, compute with its complement and convert at the end.",
  },
  {
    kind: 'para',
    text: "Lay the zeros out, and hunt shapes. The entire top row — cells {0, 1, 2, 3}, the row $xy = 00$ — is zero. $x = 0$ and $y = 0$ hold across it while $z$ and $w$ vary. So as a group of $H'$ it reads the product $x'y'$. And the second column, $zw = 01$ — cells {1, 5, 9, 13} — is zero from top to bottom. $z = 0$ and $w = 1$ hold across it, so it reads $z'w$. The two quads share only m1. Together they account for all seven zeros: $H' = x'y' + z'w$, engine-verified on all sixteen rows. No pairs, no leftovers. The zero population partitions into two clean rectangles — precisely the structure the ones lack.",
  },
  {
    kind: 'figure',
    caption: "H as twin maps. Left: the nine 1s — dense, but they hide no octet and force four overlapping quads. Right: the seven 0s grouped as the top-row quad {0, 1, 2, 3}, which contributes the sum term $(x + y)$, and the $zw = 01$ column quad {1, 5, 9, 13}, which contributes $(z + w')$. Grouping the 0s is simply reading the map of $H'$.",
    svg: dld32PosTwinSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. From the zeros of H to a product of sums.',
    steps: [
      "Take the zero list {0, 1, 2, 3, 5, 9, 13} and lay it on the sixteen-cell map exactly as you would lay a list of 1s. This is the map of the complement function $H'$.",
      "So the top row {0, 1, 2, 3} is a quad with $x = 0$ and $y = 0$ constant. Inside $H'$ it reads the product $x'y'$.",
      "Now the column $zw = 01$ — cells {1, 5, 9, 13} — is a second quad with $z = 0$ and $w = 1$ constant. It reads $z'w$.",
      "Check the cover: four cells plus four cells, with exactly one shared cell m1, makes seven — the whole zero list. So $H' = x'y' + z'w$, and the engine confirms this equality on all sixteen rows.",
      "Hence complement with De Morgan: $H = (x'y' + z'w)' = (x'y')' \\cdot (z'w)' = (x + y)(z + w')$. The engine confirms the result equals the ones list $\\Sigma(4,6,7,8,10,11,12,14,15)$ on all sixteen rows.",
    ],
    answer: "$H = (x + y)(z + w')$ — two sum terms, four literals.",
  },
  {
    kind: 'derivation',
    title: 'The maxterm reading, once slowly',
    statement: "Why does the zero-group {1, 5, 9, 13} become the sum term $(z + w')$ and not $(z' + w)$? Walk one group slowly, with full care — this is the step every hurried solver gets backwards.",
    steps: [
      {
        label: 'Read the group as a product for H′',
        formula: "z′w",
        explanation: "Inside the complement function H′, the group is an ordinary SOP quad. The bit held at 0 (z) contributes a complemented literal. The bit held at 1 (w) contributes a plain literal — the minterm-style rule from lesson 2.3.",
      },
      {
        label: 'Complement the product',
        formula: "(z′w)′ = z + w′",
        explanation: "De Morgan turns the AND into an OR and complements every literal. z′ becomes z, and w becomes w′. What was a product term of H′ is now a sum term of H.",
      },
      {
        label: 'Read the law off the result',
        explanation: "In the final sum term, a variable held at 0 across the zero-group appears uncomplemented. A variable held at 1 appears complemented. It is the exact mirror image of the minterm reading. That is the maxterm reading law.",
      },
    ],
    result: "zero-group {1, 5, 9, 13} with $z = 0$, $w = 1$ → sum term $(z + w')$ — 0s read plain, 1s read complemented.",
  },
  {
    kind: 'equation',
    latex: "H = (x'y' + z'w)' = (x'y')' \\cdot (z'w)' = (x + y)(z + w')",
    note: 'De Morgan applied to the grouped zeros. Each product of H′ becomes one sum of H. The engine verifies the final equality against the ones list on all sixteen rows.',
  },
  {
    kind: 'para',
    text: "Now the bill — this is where the product of sums earns its keep. The POS costs 2 sums × 2 literals = 4 literals. What would the 1s have cost? The engine brute-forced the minimum SOP of the ones: four overlapping quads, $yw' + yz + xw' + xz$, for 8 literals — twice the POS price. The canonical SOP of the nine ones would run to 9 × 4 = 36. So here is the craft rule: price both populations before committing, and group whichever is cheaper. Note carefully what **cheaper** means. Not the smaller population — nine ones versus seven zeros is nearly a tie. The winner is the one that assembles into fewer, bigger, cleaner rectangles.",
  },
  {
    kind: 'table',
    caption: 'Pricing H three ways: on this function the zero population wins by two to one.',
    head: ['Form of H', 'Groups used', 'Terms', 'Literal cost'],
    rows: [
      ['Canonical SOP (the 1s as minterms)', 'nine single cells', '9 products', '36'],
      ['Best SOP of the 1s (engine minimum)', "four overlapping quads: $yw'$, $yz$, $xw'$, $xz$", '4 products', '8'],
      ['Minimal POS (group the 0s)', "{0, 1, 2, 3} → $(x + y)$; {1, 5, 9, 13} → $(z + w')$", '2 sums', '4'],
    ],
  },
  {
    kind: 'para',
    text: "Why did the ones lose so badly? Look at the shapes rather than the counts. H's nine 1s admit no octet at all — every one-literal term trips on at least one zero. So the best they can do is four overlapping quads at eight literals, each quad borrowing cells from the others. The zeros, by contrast, partition into two disjoint quads that blanket all seven cells with room to spare. Same map. Same rules. Radically different economies. The population with the bigger, cleaner rectangles wins. Here that population is the zeros — a fact you cannot see from the Σ-list alone, and can see at a glance from the figure.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is bilingual',
    text: "Nothing about the map's geometry changes when you group zeros. Octets are still octets. The corners are still a quad. Wraparound still works. What changes is the reading rule at the very end: each zero-group becomes a sum term, with 0s read plain and 1s read complemented. The choice is real hardware. Lesson 3.3 wires SOP covers as NAND–NAND networks and POS covers as NOR–NOR networks, exploiting the gate universality proved in lesson 2.4. Chapter 4's decoders, multiplexers and comparators will hand you functions that arrive naturally in either dress. Decide by price, not by habit.",
  },
  {
    kind: 'para',
    text: "Three of our four witnesses are now read: overlapping octets on the flagship, an essential corner quad on E, a zero-grouped POS on H. What remains is the question every engineer asks next. What happens at five variables, when sixteen cells are no longer enough? The answer keeps the map alive for one more dimension, at the price of a new discipline called layers. Then — honestly, and with a clear conscience — it retires the map.",
  },
]

// ==================== seat 3.2 — part-dld32-c.ts ====================

// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVG (CS RUN 21, seat 3.2, c)
// ---------------------------------------------------------------------------

export function dld32LayersSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent2 = '#7c3aed', success = '#059669', danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const t = (x: number, y: number, body: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  const gray = ['00', '01', '11', '10']
  const layer0 = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const layer1 = [[16, 17, 19, 18], [20, 21, 23, 22], [28, 29, 31, 30], [24, 25, 27, 26]]
  const ones0 = new Set([0, 3, 4, 7, 8, 12])
  const ones1 = new Set([16, 20, 24, 28])
  const map = (x0: number, rows: number[][], ones: Set<number>) => {
    const q: string[] = []
    for (let k = 1; k < 4; k++) {
      q.push(`<line x1="${x0 + k * 40}" y1="96" x2="${x0 + k * 40}" y2="256" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
      q.push(`<line x1="${x0}" y1="${96 + k * 40}" x2="${x0 + 160}" y2="${96 + k * 40}" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
    }
    q.push(`<rect x="${x0}" y="96" width="160" height="160" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
    rows.forEach((row, i) => row.forEach((m, j) => {
      const cx = x0 + j * 40 + 20, cy = 96 + i * 40 + 20
      q.push(t(x0 + j * 40 + 3, 96 + i * 40 + 9, String(m), muted, 9, 400, 'start'))
      if (ones.has(m)) q.push(t(cx, cy + 4, '1', ink, 11.5, 700))
      else q.push(t(cx, cy + 4, '0', muted, 10.5, 400))
    }))
    return q.join('')
  }
  p.push(t(280, 22, 'Five variables = two layers: the mirror merge', ink, 13, 700))
  p.push(t(280, 42, "K2 = Σ(0,3,4,7,8,12,16,20,24,28) = z'w' + A'x'zw — engine-verified on all 32 rows", muted, 11))
  p.push(t(140, 64, 'layer A = 0 — ones {0, 3, 4, 7, 8, 12}', ink, 11.5, 600))
  p.push(t(380, 64, 'layer A = 1 — ones {16, 20, 24, 28}', ink, 11.5, 600))
  gray.forEach((g, j) => { p.push(t(80 + j * 40, 88, g, ink, 11, 600)); p.push(t(340 + j * 40, 88, g, ink, 11, 600)) })
  gray.forEach((g, i) => { p.push(t(52, 120 + i * 40, g, ink, 11, 600, 'end')); p.push(t(312, 120 + i * 40, g, ink, 11, 600, 'end')) })
  p.push(map(60, layer0, ones0))
  p.push(map(320, layer1, ones1))
  // the z'w' column on both layers — the mirror quad that merges
  p.push(`<rect x="62" y="98" width="36" height="156" rx="4" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.8"/>`)
  p.push(`<rect x="322" y="98" width="36" height="156" rx="4" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.8"/>`)
  // the layer-0-only pair {3, 7}
  p.push(`<rect x="142" y="98" width="36" height="76" rx="4" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.8"/>`)
  // m19 — the mirror of m3 — is a 0: the cross-layer pair is forbidden
  p.push(`<circle cx="420" cy="116" r="11" fill="none" stroke="${danger}" stroke-width="1.6"/>`)
  // the mirror-merge connector between the two z'w' columns
  p.push(`<path d="M 80 260 L 80 288 L 340 288 L 340 260" fill="none" stroke="${success}" stroke-width="1.4" stroke-dasharray="5 4" marker-start="url(#dld32l-arr)" marker-end="url(#dld32l-arr)"/>`)
  p.push(t(210, 306, "the mirror merge — same cell on both layers — A drops", success, 11, 600))
  p.push(t(140, 322, "pair {3, 7} — layer 0 only → carries A'", accent2, 11, 600))
  p.push(t(140, 338, "within its layer the pair reads x'zw", muted, 10.5))
  p.push(t(380, 322, "m19 — m3's mirror — is a 0", danger, 11, 600))
  p.push(t(380, 338, 'the cross-layer pair {3, 19} is forbidden', muted, 10.5))
  p.push(t(280, 368, `<tspan fill="${ink}" font-weight="700">K2 = </tspan><tspan fill="${success}" font-weight="700">z'w'</tspan><tspan fill="${ink}" font-weight="700"> + </tspan><tspan fill="${accent2}" font-weight="700">A'x'zw</tspan>`, ink, 13))
  p.push(t(280, 390, 'merged mirror octet (A drops) + layer-0 pair (A-prime kept) — 10 minterms', muted, 11))
  return `<svg viewBox="0 0 560 412" role="img" aria-label="Five-variable witness K2 drawn as two stacked 16-cell layers, A = 0 on the left with ones 0, 3, 4, 7, 8, 12 and A = 1 on the right with ones 16, 20, 24, 28: the z-prime w-prime column, cells 0, 4, 8, 12 and 16, 20, 24, 28, is outlined in green on both layers and joined by a dashed mirror-merge connector that drops the variable A; the violet pair 3, 7 lives on layer A = 0 only and carries A-prime, while m19 — the mirror of m3 — is ringed in red as a 0 that forbids the cross-layer pair; the reading is K2 = z-prime w-prime plus A-prime x-prime z w, engine-verified on all 32 rows." font-family="ui-sans-serif, system-ui, sans-serif"><defs><marker id="dld32l-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${success}"/></marker></defs>${p.join('')}</svg>`
}

export function dld32HOnesSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669', danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const t = (x: number, y: number, body: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  const gray = ['00', '01', '11', '10']
  const rowMinterms = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const ones = new Set([4, 6, 7, 8, 10, 11, 12, 14, 15])
  p.push(t(330, 22, "H's ones: four essential quads tile the nine 1s", ink, 13, 700))
  p.push(t(330, 42, 'census 1s m4, m7, m8, m11 — each lies in exactly one quad, forcing all four groups', muted, 11))
  gray.forEach((g, j) => p.push(t(80 + j * 48 + 24, 82, g, ink, 11, 600)))
  gray.forEach((g, i) => p.push(t(72, 118 + i * 48, g, ink, 11, 600, 'end')))
  for (let k = 1; k < 4; k++) {
    p.push(`<line x1="${80 + k * 48}" y1="90" x2="${80 + k * 48}" y2="282" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
    p.push(`<line x1="80" y1="${90 + k * 48}" x2="272" y2="${90 + k * 48}" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
  }
  p.push(`<rect x="80" y="90" width="192" height="192" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  rowMinterms.forEach((row, i) => row.forEach((m, j) => {
    const cx = 80 + j * 48 + 24, cy = 90 + i * 48 + 24
    p.push(t(80 + j * 48 + 4, 90 + i * 48 + 10, String(m), muted, 9, 400, 'start'))
    if (ones.has(m)) p.push(t(cx, cy + 4.5, '1', ink, 13, 700))
    else p.push(t(cx, cy + 4.5, '0', muted, 12, 400))
  }))
  // census rings on m4, m7, m8, m11
  const ring = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="9.5" fill="none" stroke="${danger}" stroke-width="1.6"/>`
  p.push(ring(104, 162), ring(200, 162), ring(104, 258), ring(200, 258))
  p.push(t(176, 304, 'ringed: the census 1s — each lies in exactly ONE quad', muted, 11))
  p.push(t(176, 320, 'so all four quads are essential', muted, 11))
  // the four quads, one mini-map each
  p.push(t(508, 62, 'the four quads, one mini-map each', muted, 11))
  const mini = (mx: number, my: number) => {
    const q: string[] = [`<rect x="${mx}" y="${my}" width="96" height="96" fill="none" stroke="${ink}" stroke-width="1.2"/>`]
    for (let k = 1; k < 4; k++) {
      q.push(`<line x1="${mx + k * 24}" y1="${my}" x2="${mx + k * 24}" y2="${my + 96}" stroke="${muted}" stroke-width="0.8" opacity="0.4"/>`)
      q.push(`<line x1="${mx}" y1="${my + k * 24}" x2="${mx + 96}" y2="${my + k * 24}" stroke="${muted}" stroke-width="0.8" opacity="0.4"/>`)
    }
    return q.join('')
  }
  const cellRect = (x: number, y: number, color: string) =>
    `<rect x="${x}" y="${y}" width="24" height="24" fill="${color}" fill-opacity="0.28" stroke="${color}" stroke-width="1.2"/>`
  p.push(mini(356, 78), mini(508, 78), mini(356, 232), mini(508, 232))
  p.push(cellRect(356, 102, accent), cellRect(428, 102, accent), cellRect(356, 126, accent), cellRect(428, 126, accent))
  p.push(cellRect(556, 102, accent2), cellRect(580, 102, accent2), cellRect(556, 126, accent2), cellRect(580, 126, accent2))
  p.push(cellRect(356, 280, warn), cellRect(428, 280, warn), cellRect(356, 304, warn), cellRect(428, 304, warn))
  p.push(cellRect(556, 280, success), cellRect(580, 280, success), cellRect(556, 304, success), cellRect(580, 304, success))
  p.push(t(404, 192, "yw' = {4, 6, 12, 14}", accent, 11, 600))
  p.push(t(404, 206, 'census 1: m4 (columns wrap)', muted, 10))
  p.push(t(556, 192, 'yz = {6, 7, 14, 15}', accent2, 11, 600))
  p.push(t(556, 206, 'census 1: m7', muted, 10))
  p.push(t(404, 348, "xw' = {8, 10, 12, 14}", warn, 11, 600))
  p.push(t(404, 362, 'census 1: m8 (wraps too)', muted, 10))
  p.push(t(556, 348, 'xz = {10, 11, 14, 15}', success, 11, 600))
  p.push(t(556, 362, 'census 1: m11', muted, 10))
  p.push(t(330, 388, "yw' + yz + xw' + xz — 4 terms · 8 literals (engine brute-force) — the 0-population reads 4", ink, 11))
  return `<svg viewBox="0 0 660 402" role="img" aria-label="Exercise walk for the ones of H, Sigma of 4, 6, 7, 8, 10, 11, 12, 14, 15: the main four-variable map with the census 1s m4, m7, m8, m11 ringed in red, and beside it four mini-maps each shading one essential quad — y-w-prime over cells 4, 6, 12, 14 in blue (outer columns, wraparound), y-z over 6, 7, 14, 15 in violet, x-w-prime over 8, 10, 12, 14 in amber (also wraparound), and x-z over 10, 11, 14, 15 in green — together tiling all nine 1s at a cost of 8 literals." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export function dld32MaxtermSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const t = (x: number, y: number, body: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const sub = (idx: string, rest: string) => `M<tspan dy="3" font-size="9">${idx}</tspan><tspan dy="-3">${rest}</tspan>`
  const p: string[] = []
  const gray = ['00', '01', '11', '10']
  const rowMinterms = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const zeros = new Set([0, 1, 2, 3, 5, 9, 13])
  p.push(t(330, 22, 'Maxterm reading of the 0-quad {1, 5, 9, 13}', ink, 13, 700))
  p.push(t(330, 42, "H's second zero-column — four maxterms collapse into one two-literal sum", muted, 11))
  gray.forEach((g, j) => p.push(t(70 + j * 46 + 23, 84, g, ink, 11, 600)))
  gray.forEach((g, i) => p.push(t(62, 119 + i * 46, g, ink, 11, 600, 'end')))
  for (let k = 1; k < 4; k++) {
    p.push(`<line x1="${70 + k * 46}" y1="92" x2="${70 + k * 46}" y2="276" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
    p.push(`<line x1="70" y1="${92 + k * 46}" x2="254" y2="${92 + k * 46}" stroke="${muted}" stroke-width="1" opacity="0.45"/>`)
  }
  p.push(`<rect x="70" y="92" width="184" height="184" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  rowMinterms.forEach((row, i) => row.forEach((m, j) => {
    const cx = 70 + j * 46 + 23, cy = 92 + i * 46 + 23
    p.push(t(70 + j * 46 + 4, 92 + i * 46 + 10, String(m), muted, 9, 400, 'start'))
    if (zeros.has(m)) p.push(t(cx, cy + 4.5, '0', ink, 13, 700))
    else p.push(t(cx, cy + 4.5, '1', muted, 12, 400))
  }))
  p.push(`<rect x="118" y="94" width="42" height="178" rx="5" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.8"/>`)
  p.push(t(139, 296, "(z + w')", accent2, 13, 700))
  p.push(t(139, 314, 'column zw = 01 — four 0s, with z = 0 and w = 1', muted, 10.5))
  // the combine chain
  p.push(t(475, 74, 'combine the four maxterms', ink, 12, 600))
  p.push(t(318, 100, sub('1', " = x + y + z + w'"), ink, 12, 400, 'start'))
  p.push(t(318, 118, sub('5', " = x + y' + z + w'"), ink, 12, 400, 'start'))
  p.push(t(318, 136, sub('9', " = x' + y + z + w'"), ink, 12, 400, 'start'))
  p.push(t(318, 154, sub('13', " = x' + y' + z + w'"), ink, 12, 400, 'start'))
  p.push(t(318, 184, `(${sub('1', ')')})(${sub('5', ')')}) = x + z + w'`, ink, 12, 400, 'start'))
  p.push(t(318, 202, `(${sub('9', ')')})(${sub('13', ')')}) = x' + z + w'`, ink, 12, 400, 'start'))
  p.push(t(318, 224, "each pair applies (p + q)(p + q') = p — y drops, then x", muted, 10.5, 400, 'start'))
  p.push(t(318, 252, "(x + z + w')(x' + z + w') = z + w'", accent2, 13, 700, 'start'))
  p.push(`<rect x="310" y="272" width="332" height="64" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.4"/>`)
  p.push(t(476, 292, 'the sign law: constant 0 → enters uncomplemented', ink, 11))
  p.push(t(476, 308, 'constant 1 → complemented · varying → dropped', ink, 11))
  p.push(t(476, 324, "here z = 0 and w = 1 throughout → (z + w')", ink, 11, 600))
  return `<svg viewBox="0 0 660 356" role="img" aria-label="Maxterm reading grid for the zero-quad 1, 5, 9, 13 of H: the four-variable zero-map with the column zw = 01 outlined in violet reading the sum (z + w-prime), and beside it the combine chain — maxterms M1 = x + y + z + w-prime, M5 = x + y-prime + z + w-prime, M9 = x-prime + y + z + w-prime, M13 = x-prime + y-prime + z + w-prime — paired by the law (p + q)(p + q-prime) = p into x + z + w-prime and x-prime + z + w-prime, then collapsed to z + w-prime, with the sign law boxed: constant 0 enters uncomplemented, constant 1 complemented." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 3.2 · Four-Variable Maps and Beyond — part c (last third)
// ---------------------------------------------------------------------------

export const blocks32c: Block[] = [
  { kind: 'heading', text: 'Five and Six Variables: the Map Becomes Layers' },

  { kind: 'para', text: "A fifth variable does not stretch the 4 × 4 grid into something five-dimensional on paper; it stacks. The five-variable map is two 16-cell maps — layer $A = 0$ and layer $A = 1$, with $A$ the weight-16 variable — each drawn exactly as this lesson has taught, rows $xy$ and columns $zw$ in Gray order. Think of two see-through sheets lying on top of each other. Within a layer, adjacency is the familiar four-neighbour kind. Across layers, the new rule is the mirror: the cell at a given $(x, y, z, w)$ position on layer $A = 0$ is adjacent to the same position on layer $A = 1$, because the two cells differ only in $A$. Each cell therefore has five neighbours — four in its own layer and one mirror — one per variable, exactly as the flip-one-variable principle demands." },

  { kind: 'para', text: "The merging rule follows immediately, and it is the whole skill of layered maps. If a group and its mirror copy — the same shape at the same position on both layers — are all 1s, the two copies merge into one group of double size. $A$ drops from the term, exactly as two adjacent cells drop the one variable they disagree on. This is the **cross-layer merge**. If a group lives on one layer only, its term must carry the layer literal: $A'$ for layer $A = 0$, $A$ for layer $A = 1$. And a cross-layer group that is not mirror-symmetric — a pair joining a cell on one layer to a different cell on the other — is legal only if the two cells differ in exactly one variable. For cross-layer pairs, that means they must be **mirror cells**. Everything else is the craft you already own, applied twice." },

  { kind: 'para', text: "The engine's five-variable witness is $K_2 = \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28)$ — ten 1s on 32 rows — and its layer census is pinned: layer $A = 0$ carries the ones $\\{0, 3, 4, 7, 8, 12\\}$, layer $A = 1$ carries $\\{16, 20, 24, 28\\}$. The drama is in what the two layers share, and what they do not. The column $z = 0, w = 0$ — cells $\\{0, 4, 8, 12\\}$ within a layer — is all 1s on layer $A = 0$. The very same column is all 1s on layer $A = 1$, numbered there $\\{16, 20, 24, 28\\}$. A mirror-symmetric quad, ripe for the merge. The pair $\\{3, 7\\}$, by contrast, lives on layer $A = 0$ alone — and its treatment is where this section's lesson lives." },

  { kind: 'example', title: "Illustration 3. K2's layers: merge the mirror quad, keep A′ on the layer-0 pair", steps: [
    "Take $K_2 = \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28)$ — ten 1s on 32 rows. Split it by the layer variable $A$ (weight 16): layer $A = 0$ carries $\\{0, 3, 4, 7, 8, 12\\}$, layer $A = 1$ carries $\\{16, 20, 24, 28\\}$.",
    "So, draw the two 16-cell maps and hunt mirror pairs. On layer $A = 0$ the column $z = 0, w = 0$ — cells $\\{0, 4, 8, 12\\}$ — is all 1s. The same column on layer $A = 1$ — cells $\\{16, 20, 24, 28\\}$ — is all 1s too.",
    "Now, merge: same geometry on both layers means the eight cells form one group with $A$ dropped. The merged octet reads $z'w'$ — two literals for eight cells.",
    "Now, the leftovers on layer $A = 0$: cells 3 and 7 — binary 0011 and 0111, a vertical pair differing only in $y$. Within the layer they read $x'zw$.",
    "Check the layer literal: the pair exists only on layer $A = 0$, so its term must carry $A'$. The tempting cross-layer alternative — pairing $m_3$ with its mirror $m_{19}$ to drop $A$ — is forbidden, because $m_{19} = 10011$ is a 0 of $K_2$.",
    "Hence $K_2 = z'w' + A'x'zw$ — engine-verified on all 32 rows — the merged mirror octet with $A$ dropped plus the layer-0 pair with $A'$ kept.",
  ], answer: "$K_2 = z'w' + A'x'zw$: the mirror quad on both layers merges into the octet $z'w'$ (A drops); the layer-0 pair $\\{3, 7\\}$ keeps $A'$ because its mirror partner $m_{19}$ is a 0." },

  { kind: 'figure', caption: "The five-variable witness $K_2$ as two layers. The $z'w'$ column — cells $\\{0, 4, 8, 12\\}$ on layer $A = 0$ and $\\{16, 20, 24, 28\\}$ on layer $A = 1$ — is outlined on both and joined by the dashed mirror-merge connector: one octet, $A$ dropped. The violet pair $\\{3, 7\\}$ lives on layer $A = 0$ only and carries $A'$. The red-ringed $m_{19}$ — $m_3$'s mirror — is a 0, so the cross-layer pair $\\{3, 19\\}$ is forbidden.", svg: dld32LayersSvg() },

  { kind: 'equation', latex: "K_2 \\;=\\; \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28) \\;=\\; z'w' + A'x'zw", note: "Engine-verified on all 32 rows. The merged mirror octet drops the layer variable. The single-layer pair keeps it as $A'$." },

  { kind: 'table', caption: "The layer census of $K_2$. The $z'w'$ column lives on both layers and merges into an octet with $A$ dropped. The pair $\\{3, 7\\}$ lives on layer $A = 0$ alone and carries $A'$ — the mirror of $m_3$ is $m_{19}$, a 0, so no cross-layer pair exists.", head: ['layer', 'ones (global index)', 'within-layer cells', 'groups found'], rows: [
    ['$A = 0$', '$\\{0, 3, 4, 7, 8, 12\\}$', '0, 3, 4, 7, 8, 12', "the $z'w'$ column quad + the pair $\\{3, 7\\}$"],
    ['$A = 1$', '$\\{16, 20, 24, 28\\}$', '0, 4, 8, 12', "the $z'w'$ column quad (the mirror copy)"],
  ] },

  { kind: 'terms', items: [
    { term: 'Layer', def: 'One of the stacked 16-cell maps that build a five- or six-variable map — like two see-through sheets. Layer $A = 0$ and layer $A = 1$ for five variables, each drawn with rows $xy$ and columns $zw$ in Gray order.' },
    { term: 'Mirror cells', def: 'The pair of cells occupying the same $(x, y, z, w)$ position, one on each layer. They differ only in $A$, so they are neighbours.' },
    { term: 'Cross-layer merge', def: 'Combining a group with its mirror copy into one group spanning both layers. The merge drops the layer variable $A$ from the term.' },
  ] },

  { kind: 'para', text: "A sixth variable stacks again: four layers, indexed by the two new variables in Gray order — 00, 01, 11, 10 — for $2^6 = 64$ cells in all. Every cell now has six neighbours, one per variable. Four are the in-layer ones. One mirror flips $A$: it reaches the layer one step away in the Gray sequence. One mirror flips $B$: it reaches the other. And the layer adjacency itself is Gray, not linear. Layers 00 and 11 differ in both new variables and are not adjacent — precisely the trap a tired eye falls into. The map remains legal at six variables — nothing in this lesson's rules breaks. But legality and usability have parted company." },

  { kind: 'para', text: "Say it honestly, because the honesty is part of the method. On the sixteen-cell map a trained eye takes in groups at a glance. The torus geometry does the combinatorics silently. At sixty-four cells across four layers, the same eye must check six adjacencies per cell. It must remember which of four layers each candidate group spans. It must respect the Gray pairing of the layers. That is bookkeeping, not vision. Five variables — two layers, one mirror per cell — is the practical ceiling for most designers. Beyond that, the map's pictorial advantage is gone. The heir is already scheduled. The **tabulation method** of seat 3.4 — **Quine–McCluskey** — performs the same combine-and-drop logic on indexed binary strings, mechanically, at any variable count. Even the don't-care conditions that ride on the BCD and excess-3 codes of seat 1.6 are handled in the same pass." },

  { kind: 'callout', tone: 'insight', title: 'Two layers good, four layers a warning', text: "The mirror rule is the last gift the map's geometry gives for free. At five variables each cell has exactly one mirror, and the merge test is a single glance between two pictures drawn side by side. At six, each cell has two cross-layer neighbours, and the four layers pair up in Gray fashion — 00 with 01 and 10, 11 with 01 and 10, never 00 with 11. The glance becomes a small search. Trust the layered construction for proofs and small witnesses. Trust the tabulation method for working sizes." },

  { kind: 'heading', text: 'The Craft Summary — and the Road to Seat 3.3' },

  { kind: 'para', text: "The whole lesson compresses into a pocket procedure — the reading craft of seat 3.1 grown to sixteen cells and two populations. It is worth writing as a checklist. On an examination, the checklist is exactly what the clock lets you run. Five rules, in the order a working designer applies them:" },

  { kind: 'list', items: [
    "**Biggest groups first** — octets before quads before pairs. Never stop at a group that a bigger legal rectangle contains: a pair inside a quad is wasted work. Both of $E$'s corner pairs, $\\{0, 2\\}$ and $\\{8, 10\\}$, sat inside the corner quad. The engine's absorption probe is the algebraic echo of the same warning.",
    "**Corners and edge-middles are quads** — $\\{m_0, m_2, m_8, m_{10}\\}$ reads $y'w'$, and $\\{1, 3, 9, 11\\}$ reads $y'w$. Check both before writing down any term.",
    "**Run the census** — a cell lying in exactly one prime implicant forces that group. In $E$ the corners were essential; in $F$ they were a matter of price. Only the census tells the two apart.",
    "**Price both populations** — group the 1s for the SOP, the 0s for the POS via $H'$ and De Morgan. Then ship the cheaper dress ($H$: the zeros won 8 to 4).",
    "**Layers merge on the mirror line** — the same cells on both layers merge and drop the layer variable. A single-layer group keeps it ($K_2$: $z'w'$ merged, $A'x'zw$ kept).",
  ] },

  { kind: 'para', text: "One mechanical skill feeds every rule above: placing the $\\Sigma$-list on the grid without hesitation. The drill compresses to five lines of pseudocode. The row bases deserve one last look on the way — 0, 4, 12 and 8 for the four rows in Gray order, with every row repeating the same translated column sequence 0, 1, 3, 2. Run the box on a dozen lists. The placement becomes automatic — well under a minute for sixteen cells." },

  { kind: 'algorithm', title: 'Placing a Σ-list on the four-variable map', lines: [
    { code: 'for each minterm m in the Σ-list:', note: 'the list names the function’s 1s. Place each entry on its own, independently.' },
    { code: '  x ← m div 8;  y ← (m div 4) mod 2;  z ← (m div 2) mod 2;  w ← m mod 2', note: 'the pinned weights: x carries 8, y carries 4, z carries 2, w carries 1.' },
    { code: '  row ← position of the pair xy in the Gray order 00, 01, 11, 10', note: 'equivalently: find the row base — 0, 4, 12, 8 — that fits under m, subtract it, and match the remainder against 0, 1, 3, 2 for the column.' },
    { code: '  col ← position of the pair zw in the same Gray order', note: 'both axes share one Gray order; only the variable names differ.' },
    { code: '  write 1 at (row, col)', note: 'cells left unmarked take 0 — the placed map is the truth table of 2.3, folded.' },
  ], note: 'Integer division throughout. The wraparound neighbours come free: they are exactly the cells one flip away in the second line.' },

  { kind: 'callout', tone: 'exam', title: 'The GATE workbench', text: "Minimization is the most-asked skill in the GATE Digital Logic section, and the four-variable map is its workbench. The recurring traps are exactly this lesson's content. The corner quad — usually disguised, so that two corners sit in the octet and two do not. The product-of-sums sign law — the classic slip is complementing the constant-0 variables. And the pricing question — 'which form is cheaper?' — that rewards grouping both populations before answering. When a question asks for the minimum literal count, audit your reading before committing. Look for a bigger rectangle that contains one of your groups. Price the other population. Let the theorems of 2.2 have the last word. The option set usually contains the almost-minimal reading as bait." },

  { kind: 'para', text: "Where does the output of this craft go? Straight into hardware. The minimal SOP that leaves a map is a two-level AND-OR network waiting to happen. Seat 3.3 will re-wire it gate by gate — AND-OR becomes NAND-NAND with bubbles pushed through, OR-AND becomes NOR-NOR, by the universality proved in seat 2.4. The logic does not change, and every literal saved here becomes a pin not bought. The minimal POS takes the mirrored road. Beyond seat 3.3, chapter 4's combinational blocks — decoders, multiplexers, adders — are designed by exactly this loop: specify, minimize, implement. Minimization is the loop's middle step, and this chapter is the step's toolkit. The map is the toolkit's fastest instrument — right up to the honest edge where the tabulation method takes over." },

  { kind: 'formula', name: 'Group-reading law (four variables)', latex: "2^{k}\\ \\text{cells} \\;\\Rightarrow\\; 4 - k\\ \\text{literals}", note: 'Pair → 3, quad → 2, octet → 1, the whole map → 0; every legal group is a wraparound rectangle whose sides are powers of two.' },

  { kind: 'formula', name: 'Minimal POS from the zeros', latex: "H' = \\sum(\\text{0-groups}) \\;\\Rightarrow\\; H = \\prod(\\text{De Morgan of each group})", note: "On a 0-group, a constant-0 variable enters the sum uncomplemented. A constant-1 variable enters complemented. Varying variables drop — the dual of the 1-group rule." },

  { kind: 'formula', name: 'The mirror merge (five variables)', latex: "\\text{same cells on both layers} \\;\\Rightarrow\\; \\text{merge and drop } A", note: "A group living on one layer only carries the layer literal — $A'$ on layer $A = 0$. The cross-layer pair $\\{3, 19\\}$ fails for $K_2$ because $m_{19}$ is a 0." },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'On the four-variable map — rows $xy$ and columns $zw$ both in Gray order — the four corner cells $m_0$, $m_2$, $m_8$, $m_{10}$ form a legal quad because:',
      options: [
        'all four corners lie in a single row of the map',
        '$x = 0$ in all four corner cells',
        'each corner is adjacent to the next without any wraparound',
        '$z = 0$ in all four corner cells',
        '$y = 0$ and $w = 0$ in all four cells while $x$ and $z$ take all four combinations — the two wraparound edges close the ring',
      ],
      answer: 4,
      explain: "The corners sit in rows $xy = 00$ and $xy = 10$ — both carry $y = 0$. They sit in columns $zw = 00$ and $zw = 10$ — both carry $w = 0$. Meanwhile $x$ and $z$ run through every combination. So the group fixes $y'$ and $w'$, and reads $y'w'$. Option 0 is false: the corners occupy two rows, not one. Option 1 fails because $x = 0$ only in $m_0$ and $m_2$; $m_8$ and $m_{10}$ have $x = 1$. Option 2 is the classic misconception. $m_0$ touches $m_2$ only across the column wraparound, and $m_0$ touches $m_8$ only across the row wraparound. Remove wraparound and the corners are isolated. Option 3 fails because $z = 0$ only in $m_0$ and $m_8$; $m_2$ and $m_{10}$ have $z = 1$.",
    },
    {
      q: "In the flagship reading of $F = \\Sigma(0, 2, 4, 5, 6, 7, 8, 10, 12, 13, 14, 15)$, the octet of the middle rows contributes the term $y$. The four leftover corners contribute:",
      options: [
        "$y'w$ — the edge-middle quad's term",
        "$yw'$ — a middle-rows term",
        "$y'w'$ — the corners have $y = 0$ and $w = 0$",
        "$x'z'$ — the corners fix $x$ and $z$",
        "$w'$ — the whole outer double column",
      ],
      answer: 2,
      explain: "The corner cells $m_0$, $m_2$, $m_8$, $m_{10}$ all have $y = 0$ and $w = 0$. A 1-group complements its constant-0 variables: $y'w'$, two literals for four cells. Option 0 flips the wrong bit — $y'w$ is the term of the edge-middle quad $\\{1, 3, 9, 11\\}$, which in $F$ is a set of zeros, not ones. Option 1 keeps $y$ uncomplemented; that would place the group inside the middle rows, not at the corners. Option 3 is backwards: $x$ and $z$ are exactly the variables that vary across the corners, so they drop. Option 4 names the eight-cell outer double column — the wrong size entirely. Once the octet takes the middle rows, exactly four 1s remain. A four-cell group keeps two literals, not one.",
    },
    {
      q: 'To read a minimal product-of-sums from a Karnaugh map, the correct procedure is:',
      options: [
        'group the 1s, read the minimal SOP, then complement each product term individually',
        "group the 0s, read the result as the minimal SOP of $H'$, then apply De Morgan to each term",
        'group the 1s into pairs only, since pairs are always the safest groups',
        'group the 0s and read each group as a sum term, complementing the variables that are constant 0',
        'expand the function to canonical $\\Sigma m$ form first, then convert every minterm to a maxterm',
      ],
      answer: 1,
      explain: "Grouping the 0s treats them as the ones of the complement. Reading that map as a minimal SOP gives $H'$. De Morgan converts each product into one sum — the minimal POS. That is exactly how $H = (x + y)(z + w')$ was read from the quads $\\{0,1,2,3\\}$ and $\\{1,5,9,13\\}$. Option 0 is broken twice: complementing each product of the 1s-SOP describes the complement function, not $H$, and term-by-term complementing is not how functions complement. Option 2 invents a restriction — quads and octets of 1s are preferred whenever the SOP side wins. Option 3 inverts the sign law: on a 0-group, a constant-0 variable enters the sum uncomplemented and a constant-1 variable complemented — the classic slip. Option 4 walks the wrong way: canonical expansion grows the expression, and minimization is precisely the walk back down.",
    },
    {
      q: 'On a five-variable map drawn as two 16-cell layers ($A = 0$ and $A = 1$), a candidate group occupies the same cells on both layers. The correct reading is:',
      options: [
        'the two copies merge into one group and the variable $A$ drops from the term',
        'the group is illegal — the two layers share no adjacencies',
        'the group must be read twice, once per layer, giving two terms',
        'the merged group drops the within-layer variables $z$ and $w$ instead',
        "the term must carry both $A$ and $A'$ as insurance",
      ],
      answer: 0,
      explain: "Mirror-symmetric cells — the same $(x, y, z, w)$ cell on both layers — differ only in $A$ and are adjacent. So a group spanning both copies is one legal group, with $A$ eliminated. $K_2$'s $z = 0, w = 0$ column exists on both layers and merges into the single octet term $z'w'$. Option 1 denies the mirror adjacency that defines the layered map. Option 2 double-counts: the merged group is one group, and reading it twice would duplicate a term. Option 3 drops the wrong variables — $z$ and $w$ are constant on that quad precisely so they can remain in the term; $A$ is the one that varies across the merge. Option 4 is nonsense twice over. A term carrying both $A$ and $A'$ is never minimal, and the merge is exactly the situation in which $A$ disappears.",
    },
    {
      q: 'For $H$ with ones $\\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$ and zeros $\\Sigma(0, 1, 2, 3, 5, 9, 13)$, the engine\'s brute-force minimal SOP of the ones costs 8 literals. The product-of-sums read from the 0s costs:',
      options: [
        '2 literals — one sum term suffices',
        '3 literals — one quad and one pair',
        '6 literals — the SOP price minus the shared cells',
        '4 literals — two sum terms of two literals each',
        '8 literals — the two dresses always tie',
      ],
      answer: 3,
      explain: "The seven 0s form two quads. The top row $\\{0, 1, 2, 3\\}$ reads $(x + y)$. The second column $\\{1, 5, 9, 13\\}$ reads $(z + w')$. So $H = (x + y)(z + w')$ at $2 \\times 2 = 4$ literals, engine-verified on all 16 rows. Option 0 is impossible: a single sum term would have to cover all seven 0s as one group, and no legal group of seven cells exists. Option 1 misprices a pair — in four variables a pair keeps three literals, and in any case the zeros contain no pair that is not inside a quad. Option 2 invents a discount; literal counts do not subtract shared cells — the shared cell $m_1$ is simply covered twice, legally. Option 4 denies the whole point of two-population pricing: the dresses price independently, and here the zeros win 8 to 4.",
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'On the four-variable map — rows $xy$ in Gray order 00, 01, 11, 10; columns $zw$ in Gray order 00, 01, 11, 10; cell value $8x + 4y + 2z + w$ — find where $m_5$, $m_{10}$ and $m_{13}$ live (row and column), then list the four neighbours of each.',
        solution: [
          'Take $m_5 = 0101$: $y = 1$ puts it in row $xy = 01$, and $z = 0$, $w = 1$ put it in column $zw = 01$ — second row, second column.',
          'So, its neighbours are the four cells one flip away: $m_1$ above (row 00, same column), $m_{13}$ below (row 11, same column), $m_4$ left (column 00), $m_7$ right (column 11). No wraparound needed.',
          'Now, $m_{10} = 1010$: row $xy = 10$ (bottom), column $zw = 10$ (rightmost) — a corner cell.',
          'So, its neighbours wrap twice: $m_{14}$ above (row 11), $m_2$ below (row 00, wrapping past the bottom edge), $m_{11}$ left (column 11), $m_8$ right (column 00, wrapping past the right edge). A corner collects two wraparound adjacencies.',
          'Check $m_{13} = 1101$: row $xy = 11$, column $zw = 01$ — neighbours $m_5$ above (row 01), $m_9$ below (row 10), $m_{12}$ left (column 00), $m_{15}$ right (column 11).',
          'Hence every cell, corner or not, has exactly four neighbours — one per variable flipped. The corners simply gather theirs across the map\'s glued edges.',
        ],
        answer: '$m_5$: row 01, column 01, neighbours $\\{m_1, m_{13}, m_4, m_7\\}$; $m_{10}$: row 10, column 10, neighbours $\\{m_{14}, m_2, m_{11}, m_8\\}$; $m_{13}$: row 11, column 01, neighbours $\\{m_5, m_9, m_{12}, m_{15}\\}$.',
      },
      {
        q: 'Name the four minterms that make up the corner quad of the four-variable map. Derive the quad\'s term from the constant variables. Verify that $m_{10}$ lies in it. Then price the alternative — reading the corners as two separate pairs.',
        solution: [
          'Take the four corner cells: $m_0$ (row 00, column 00), $m_2$ (row 00, column 10), $m_8$ (row 10, column 00), $m_{10}$ (row 10, column 10).',
          "So, read the constants: every corner has $y = 0$ (rows 00 and 10 both carry $y = 0$) and $w = 0$ (columns 00 and 10 both carry $w = 0$). Meanwhile $x$ and $z$ take all four combinations — exactly the two variables a quad eliminates.",
          'Now, write the term: a 1-group complements its constant-0 variables, so the quad reads $y\'w\'$ — two literals for four cells.',
          'Check $m_{10} = 1010$: $y = 0$ and $w = 0$, so $y\'w\' = 1 \\cdot 1 = 1$ — the bottom-right corner is covered.',
          'Now, price the naive route: pairing $m_0$ with $m_2$ (differing in $z$) reads $x\'y\'w\'$, and pairing $m_8$ with $m_{10}$ reads $xy\'w\'$ — three literals each, six in total for the same four cells.',
          'Hence the corner quad saves $6 - 2 = 4$ literals over the pairwise reading — the single most common mark lost on map questions.',
        ],
        answer: "Corners $\\{m_0, m_2, m_8, m_{10}\\} = y'w'$, with $m_{10}$ covered since $y = 0$ and $w = 0$; the pairwise reading $x'y'w' + xy'w'$ costs 6 literals against the quad's 2.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Place $H = \\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$ on the four-variable map. Find every quad of 1s. Run the essentiality census. Read the minimal SOP of the ones. Then say which population a designer should ship.',
        solution: [
          'Take the nine 1s and place them: rows $xy = 01$ and $xy = 11$ carry the pattern 1, 0, 1, 1 (cells $m_4$, $m_5$, $m_7$, $m_6$ and $m_{12}$, $m_{13}$, $m_{15}$, $m_{14}$). Row $xy = 10$ carries 1, 0, 1, 1 ($m_8$, $m_9$, $m_{11}$, $m_{10}$). The top row is all 0s.',
          "So, scan for quads: $yw' = \\{4, 6, 12, 14\\}$ (middle rows × outer columns, wrapping), $yz = \\{6, 7, 14, 15\\}$ (middle rows × right columns), $xw' = \\{8, 10, 12, 14\\}$ (bottom two rows × outer columns, also wrapping), $xz = \\{10, 11, 14, 15\\}$ (the bottom-right block). No octet exists: no two adjacent rows or wraparound-adjacent columns are full of 1s.",
          'Now, the census: $m_4$ sits in exactly one quad, $yw\'$; $m_7$ sits only in $yz$; $m_8$ only in $xw\'$; $m_{11}$ only in $xz$ — four census 1s, so all four quads are essential and the cover is forced.',
          'Check the union: $\\{4, 6, 12, 14\\} \\cup \\{6, 7, 14, 15\\} \\cup \\{8, 10, 12, 14\\} \\cup \\{10, 11, 14, 15\\} = \\{4, 6, 7, 8, 10, 11, 12, 14, 15\\}$ — exactly the nine 1s, with $m_{14}$ shared by all four quads.',
          "Hence the minimal SOP of the ones is $yw' + yz + xw' + xz$ — four terms, eight literals, the engine's brute-force minimum.",
          'Now, price the other population: the seven 0s group as just two quads and ship $H = (x + y)(z + w\')$ at four literals — the zeros win 8 to 4, and the designer ships the POS.',
        ],
        answer: "$yw' + yz + xw' + xz$ — 8 literals, all four quads essential (census 1s $m_4$, $m_7$, $m_8$, $m_{11}$); the 0-population's POS $(x + y)(z + w')$ at 4 literals is the form to ship.",
        figures: [
          { caption: "H's ones on the four-variable map. The census 1s $m_4$, $m_7$, $m_8$, $m_{11}$ are ringed. The four essential quads $yw'$, $yz$, $xw'$, $xz$ are drawn one mini-map each — together tiling all nine 1s at 8 literals.", svg: dld32HOnesSvg() },
        ],
      },
      {
        q: "For the same $H$, take the 0-quad $\\{1, 5, 9, 13\\}$. Expand $m_1$, $m_5$, $m_9$ and $m_{13}$ into maxterms. Combine them step by step into a single sum term. Confirm the result obeys the maxterm sign law.",
        solution: [
          'Take the four cells: $m_1 = 0001$, $m_5 = 0101$, $m_9 = 1001$, $m_{13} = 1101$ — the whole column $zw = 01$, so $z = 0$ and $w = 1$ throughout while $x$ and $y$ vary.',
          "So, write the maxterms (a variable is uncomplemented where its bit is 0): $M_1 = x + y + z + w'$, $M_5 = x + y' + z + w'$, $M_9 = x' + y + z + w'$, $M_{13} = x' + y' + z + w'$.",
          "Now, combine the $y$-pairs: $(M_1)(M_5) = x + z + w'$ by the law $(p + q)(p + q') = p$, dropping $y$; and $(M_9)(M_{13}) = x' + z + w'$ the same way.",
          "Now, combine the $x$-pair: $(x + z + w')(x' + z + w') = z + w'$ — two variables dropped in two steps, four maxterms collapsed into one two-literal sum.",
          'Check the sign law: $z$ is constant 0 on the quad and enters uncomplemented; $w$ is constant 1 and enters complemented; $x$ and $y$ vary and drop — the exact dual of the 1-group rule.',
          "Hence the quad's contribution to $H$'s product of sums is the single term $(z + w')$; with the top-row quad contributing $(x + y)$, $H = (x + y)(z + w')$ — engine-verified on all 16 rows. Note the two sum terms share the maxterm $M_1$ exactly as the two 0-quads share the cell $m_1$: overlap is legal in either dress.",
        ],
        answer: "$(M_1)(M_5)(M_9)(M_{13}) = (z + w')$; the sign law holds — $z = 0$ enters as $z$, $w = 1$ enters as $w'$ — and with $(x + y)$ from $\\{0, 1, 2, 3\\}$, $H = (x + y)(z + w')$.",
        figures: [
          { caption: "The 0-quad $\\{1, 5, 9, 13\\}$ on H's zero-map. The four maxterms $M_1$, $M_5$, $M_9$, $M_{13}$ collapse in two pair-steps to the single sum $(z + w')$. The sign law is boxed beside the chain.", svg: dld32MaxtermSvg() },
        ],
      },
      {
        q: "A classmate reads $E = \\Sigma(0, 2, 3, 6, 7, 8, 10, 11, 14, 15)$ as the $z$-octet plus the two pairs $\\{m_0, m_2\\}$ and $\\{m_8, m_{10}\\}$. Find the mistake. Prove the correct group is essential. Then give E's minimal SOP.",
        solution: [
          "Take the classmate's leftovers: after the $z$-octet $\\{2, 3, 6, 7, 10, 11, 14, 15\\}$, the ones $m_0$ and $m_8$ remain, and they were paired as $\\{m_0, m_2\\} = x'y'w'$ and $\\{m_8, m_{10}\\} = xy'w'$ — six literals for four cells.",
          'So, diagnose: the four cells $\\{0, 2, 8, 10\\}$ are the map\'s four corners. The corners form one legal quad — the two pairs tile it exactly.',
          "Now, prove the quad cannot grow: the outer-column octet (all the $w = 0$ cells) is blocked by the 0s at $m_4$ and $m_{12}$. The outer-row octet is blocked by the 0s at $m_1$ and $m_9$. So $y'w'$ is a prime implicant.",
          'Now, the census: $m_0$\'s pairs $\\{0, 2\\}$ and $\\{0, 8\\}$ are both swallowed by the quad, so $m_0$ lies in exactly one prime implicant. The identical walk at $m_8$ gives the same verdict — the corner quad is essential, not merely available.',
          'Check the price: the pairwise reading costs $3 + 3 = 6$ literals where the quad costs 2 — a saving of 4 literals for one stroke of the pen.',
          "Hence $E = z + y'w'$ at $1 + 2 = 3$ literals, engine-verified on all 16 rows — the octet plus the essential corners.",
        ],
        answer: "Error: two pairs instead of the corner quad. The quad $y'w'$ is prime (growth blocked by the 0s at $m_1$, $m_4$, $m_9$, $m_{12}$) and essential ($m_0$ and $m_8$ each lie in exactly one prime implicant); $E = z + y'w'$, 3 literals.",
        figures: [
          { caption: "E on the four-variable map. The $z$ octet spans the two right columns. The essential corner quad $y'w'$ sits at the four corners. The dashed flags mark $m_0$ and $m_8$ — the two 1s whose only prime implicant is the corner quad, which is what forces it into every cover.", svg: dld32EMapSvg() },
        ],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'The five-variable witness $K_2 = \\Sigma(0, 3, 4, 7, 8, 12, 16, 20, 24, 28)$ is drawn as two 16-cell layers. Split the ones by layer. Show which group merges across the mirror, and which must carry the layer literal. Then assemble the engine-verified reading.',
        solution: [
          'Take the split by the weight-16 variable $A$: layer $A = 0$ carries the ones $\\{0, 3, 4, 7, 8, 12\\}$, and layer $A = 1$ carries $\\{16, 20, 24, 28\\}$ — within layer $A = 1$ those are the cells 0, 4, 8, 12 of that layer\'s own map.',
          'So, hunt the mirror group: the column $z = 0$, $w = 0$ — cells $\\{0, 4, 8, 12\\}$ — is all 1s on layer $A = 0$, and the same column is all 1s on layer $A = 1$.',
          'Now, merge: the same geometry on both layers means the eight cells form one group with $A$ dropped — the octet $z\'w\'$, one term of two literals for eight cells.',
          'Now, the leftovers: layer $A = 0$ still holds $\\{3, 7\\}$ — cells 0011 and 0111, a vertical pair differing only in $y$, reading $x\'zw$ within the layer.',
          'Check the layer literal: the pair lives only on layer $A = 0$, so it must carry $A\'$; the tempting cross-layer pair $\\{3, 19\\}$ would drop $A$, but $m_{19} = 10011$ is a 0 of $K_2$ — the merge is forbidden.',
          "Hence $K_2 = z'w' + A'x'zw$ — engine-verified on all 32 rows — with the merge rule written plain: same cell on both layers, merge and drop $A$; single layer, keep the layer literal.",
        ],
        answer: "Layer $A = 0$: $\\{0, 3, 4, 7, 8, 12\\}$; layer $A = 1$: $\\{16, 20, 24, 28\\}$; the mirror octet merges to $z'w'$ ($A$ drops) and the layer-0 pair stays $A'x'zw$ ($m_{19} = 0$ blocks the cross-layer merge); $K_2 = z'w' + A'x'zw$ on all 32 rows.",
      },
      {
        q: 'A six-variable function must be minimized. Explain the four-layer map arrangement. Count the neighbours of a single cell. Then argue honestly why most engineers abandon the map at this scale — and name the method that takes over.',
        solution: [
          'Take the census of cells: six variables means $2^6 = 64$ cells, drawn as four 16-cell layers indexed by the two new variables in Gray order — 00, 01, 11, 10.',
          'So, count a cell\'s neighbours: the four in-layer ones (left, right, up, down with wraparound) plus one mirror neighbour for each new variable — flipping $A$ reaches the Gray-adjacent layer one way, flipping $B$ the other — six neighbours in all, one per variable.',
          'Now, note the trap: the layer adjacency is Gray, not linear — layers 00 and 11 differ in both new variables and are not adjacent, so a group may never span them directly.',
          'Check the workload: sixty-four cells, each demanding six adjacency checks, spread over four layers whose pairing the eye must constantly re-verify — the visual system that made the 16-cell map instant is now doing bookkeeping.',
          'So, the honest verdict: the map remains legal at six variables and appears in textbooks, but five variables — two layers, one mirror per cell — is the practical ceiling for most eyes.',
          'Hence the heir: the tabulation method of seat 3.4, Quine–McCluskey, which performs the same combine-and-drop logic on indexed binary strings, mechanically, at any variable count, with don\'t-cares handled in the same pass.',
        ],
        answer: 'Four Gray-ordered layers ($BA = 00, 01, 11, 10$) over 64 cells; six neighbours per cell (four in-layer plus two cross-layer, one per variable flipped); the map tops out for the eye — Quine–McCluskey (seat 3.4) is the algorithmic heir.',
      },
    ] },
  ] },
]

export const lesson32: Lesson = {
  id: 'dld-four-variable-maps-beyond',
  number: '3.2',
  title: 'Four-Variable Maps and Beyond',
  concepts: ['the four-variable map', 'Gray rows and columns', 'the four-corner quad', 'octet readings', 'product-of-sums simplification by grouping zeros', 'maxterm reading', 'five-variable maps as layers', 'six-variable maps', 'when the map stops being the right tool'],
  objectives: ['lay out any four-variable function on the map and read its minimal SOP', 'read the 0-groups as a minimal POS via complementation', 'explain why all four corners form a legal quad', 'extend the layer idea to five and six variables honestly'],
  prerequisites: ['dld-map-method-two-three-vars', 'dld-canonical-standard-forms'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks32a, ...blocks32b, ...blocks32c],
}

// ==================== seat 3.3 — part-dld33-a.ts ====================

/* =====================================================================
 * SEAT 3.3 — NAND and NOR Implementation (CS RUN 22)
 * SVG builders — house palette: ink #1e293b, muted #64748b, accent
 * #2563eb, accent2 #7c3aed, success #059669, warn #d97706 (bubbles),
 * danger #dc2626; fills #ffffff for gate bodies; stroke-width 1.0–2.0;
 * viewBox margins ≥ 8px; every figure aria-labelled.
 * ===================================================================== */

const DLD33_FONT = 'ui-sans-serif, system-ui, sans-serif'
const DLD33_HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'

/** AND-shape body: rectangle with a right semicircular cap. */
export function dld33And(x: number, y: number, w: number, h: number, stroke = '#1e293b', fill = '#ffffff', sw = 1.6): string {
  const r = h / 2
  return `<path d="M ${x} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

/** OR-shape body: concave left edge, curved flanks meeting at a right tip. */
export function dld33Or(x: number, y: number, w: number, h: number, stroke = '#1e293b', fill = '#ffffff', sw = 1.6): string {
  return `<path d="M ${x} ${y} Q ${x + 0.62 * w} ${y} ${x + w} ${y + h / 2} Q ${x + 0.62 * w} ${y + h} ${x} ${y + h} Q ${x + 0.42 * h} ${y + h / 2} ${x} ${y} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

/** Inversion bubble — the small circle that marks complementation. */
export function dld33Bubble(cx: number, cy: number, stroke = '#d97706'): string {
  return `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#ffffff" stroke="${stroke}" stroke-width="1.6"/>`
}

/** Wire through points (elbows at right angles); optional dash. */
export function dld33Wire(pts: number[][], sw = 1.4, dash = ''): string {
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#1e293b" stroke-width="${sw}"${d}/>`
}

/** Junction dot: a genuine connection where one wire branches into two. */
export function dld33Dot(cx: number, cy: number): string {
  return `<circle cx="${cx}" cy="${cy}" r="2.6" fill="#1e293b"/>`
}

/** NOT gate: triangle plus output bubble, input at (x, y). */
export function dld33Not(x: number, y: number, s = 24): string {
  return (
    `<path d="M ${x} ${y - s / 2} L ${x + s} ${y} L ${x} ${y + s / 2} Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>` +
    dld33Bubble(x + s + 4.5, y, '#1e293b')
  )
}

/** BODY FIGURE 1 — the two-level law: AND-OR above, NAND-NAND twin below. */
export function dld33TwoLevelLawSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33_HALO}>${s}</text>`
  const p: string[] = []
  // header
  p.push(t(280, 22, 'The two-level law — F = AB + CD, drawn twice', '#1e293b', 13.5, 700))
  p.push(t(280, 40, '(AB + CD) = ((AB)′ · (CD)′)′ — De Morgan, seat 2.2, read as a wiring instruction', '#64748b', 11.5))
  // ---- panel A: AND-OR ----
  p.push(t(36, 66, 'AND-OR — the algebra’s drawing', '#2563eb', 12, 600, 'start'))
  p.push(dld33Wire([[58, 96], [150, 96]]))
  p.push(dld33Wire([[58, 116], [150, 116]]))
  p.push(dld33Wire([[58, 152], [150, 152]]))
  p.push(dld33Wire([[58, 172], [150, 172]]))
  p.push(dld33Wire([[220, 106], [252, 106], [252, 120], [280, 120]]))
  p.push(dld33Wire([[220, 162], [252, 162], [252, 148], [280, 148]]))
  p.push(dld33Wire([[356, 134], [424, 134]]))
  p.push(dld33And(150, 80, 70, 52))
  p.push(dld33And(150, 136, 70, 52))
  p.push(dld33Or(280, 102, 76, 64))
  p.push(t(44, 100, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 120, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 156, 'C', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 176, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(t(432, 138, 'F = AB + CD', '#1e293b', 13, 700, 'start'))
  p.push(t(280, 204, 'two ANDs feed one OR — the shape every minimal sum of products wears', '#64748b', 11.5))
  // ---- panel B: NAND-NAND ----
  p.push(t(36, 228, 'NAND-NAND — the silicon’s drawing', '#7c3aed', 12, 600, 'start'))
  p.push(dld33Wire([[58, 256], [150, 256]]))
  p.push(dld33Wire([[58, 276], [150, 276]]))
  p.push(dld33Wire([[58, 312], [150, 312]]))
  p.push(dld33Wire([[58, 332], [150, 332]]))
  p.push(dld33Wire([[230, 266], [250, 266], [250, 280], [270.5, 280]]))
  p.push(dld33Wire([[230, 322], [250, 322], [250, 308], [270.5, 308]]))
  p.push(dld33Wire([[356, 294], [424, 294]]))
  p.push(dld33And(150, 240, 70, 52))
  p.push(dld33And(150, 296, 70, 52))
  p.push(dld33Bubble(225.5, 266))
  p.push(dld33Bubble(225.5, 322))
  p.push(dld33Or(280, 262, 76, 64))
  p.push(dld33Bubble(275, 280))
  p.push(dld33Bubble(275, 308))
  p.push(t(44, 260, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 280, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 316, 'C', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 336, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(t(432, 298, 'F = AB + CD', '#1e293b', 13, 700, 'start'))
  p.push(t(432, 314, 'identical truth table', '#64748b', 10.5, 400, 'start'))
  // bubble-pairing arcs (dashed)
  p.push(`<path d="M 226 260 C 238 250, 258 262, 271 274" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(`<path d="M 226 328 C 238 338, 258 326, 271 314" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(t(280, 362, 'first level: AND shapes + output bubbles (a NAND’s primary portrait)', '#64748b', 11.5))
  p.push(t(280, 376, 'output stage: OR shape + input bubbles (the alternate portrait) — bubbles pair, inversions cancel', '#64748b', 11.5))
  // ---- panel C: the two portraits of NAND ----
  p.push(t(280, 400, 'The two portraits of one NAND package', '#1e293b', 12.5, 600))
  p.push(dld33Wire([[96, 424], [110, 424]]))
  p.push(dld33Wire([[96, 440], [110, 440]]))
  p.push(dld33Wire([[175, 432], [190, 432]]))
  p.push(dld33And(110, 412, 56, 40))
  p.push(dld33Bubble(170.5, 432))
  p.push(t(234, 437, '≡', '#1e293b', 17, 700))
  p.push(dld33Wire([[248, 424], [258.5, 424]]))
  p.push(dld33Wire([[248, 440], [258.5, 440]]))
  p.push(dld33Wire([[324, 432], [340, 432]]))
  p.push(dld33Or(268, 412, 56, 40))
  p.push(dld33Bubble(263, 424))
  p.push(dld33Bubble(263, 440))
  p.push(t(138, 466, 'AND shape · output bubble', '#64748b', 10.5))
  p.push(t(296, 466, 'OR shape · input bubbles', '#64748b', 10.5))
  p.push(t(470, 437, '(ab)′ = a′ + b′', '#1e293b', 12.5, 700))
  p.push(t(470, 455, 'engine-verified on all 4 rows', '#64748b', 10))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 478" role="img" aria-label="The two-level law drawn twice: above, an AND-OR circuit with inputs A and B feeding one AND gate and inputs C and D feeding a second AND gate, both AND outputs entering an OR gate that produces F equals AB plus CD; below, the NAND-NAND twin in which the same inputs feed two NAND gates drawn as AND shapes with output bubbles, whose outputs enter a NAND drawn in its alternate portrait, an OR shape with a bubble on each input, with dashed arcs showing each first-level output bubble pairing with an output-stage input bubble; at the bottom, the two portraits of a single NAND package joined by the identity (ab) prime equals a prime plus b prime, engine-verified on all four rows." font-family="${DLD33_FONT}">${p.join('')}</svg>`
}

/** BODY FIGURE 2 — the alternate-symbol panel: NAND and NOR both ways. */
export function dld33AlternateSymbolsSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'One gate, two honest portraits — the De Morgan identities', '#1e293b', 13.5, 700))
  // ---- row 1: NAND ----
  p.push(t(36, 64, 'NAND', '#2563eb', 12.5, 700, 'start'))
  p.push(dld33Wire([[80, 84], [96, 84]]))
  p.push(dld33Wire([[80, 104], [96, 104]]))
  p.push(dld33Wire([[173, 94], [188, 94]]))
  p.push(dld33And(96, 68, 68, 52))
  p.push(dld33Bubble(168.5, 94))
  p.push(t(74, 88, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(74, 108, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(196, 98, '(a·b)′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(250, 99, '≡', '#1e293b', 16, 700))
  p.push(dld33Wire([[272, 84], [282.5, 84]]))
  p.push(dld33Wire([[272, 104], [282.5, 104]]))
  p.push(dld33Wire([[360, 94], [376, 94]]))
  p.push(dld33Or(292, 68, 68, 52))
  p.push(dld33Bubble(287, 84))
  p.push(dld33Bubble(287, 104))
  p.push(t(266, 88, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(266, 108, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(384, 98, 'a′ + b′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(130, 136, 'AND shape · output bubble', '#64748b', 10.5))
  p.push(t(326, 136, 'OR shape · input bubbles', '#64748b', 10.5))
  p.push(t(280, 156, '(ab)′ = a′ + b′ — engine-verified on all 4 rows; two portraits, one package', '#64748b', 12))
  // ---- row 2: NOR ----
  p.push(t(36, 186, 'NOR', '#7c3aed', 12.5, 700, 'start'))
  p.push(dld33Wire([[80, 206], [96, 206]]))
  p.push(dld33Wire([[80, 228], [96, 228]]))
  p.push(dld33Wire([[173, 216], [188, 216]]))
  p.push(dld33Or(96, 190, 68, 52))
  p.push(dld33Bubble(168.5, 216))
  p.push(t(74, 210, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(74, 232, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(196, 220, '(a + b)′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(253, 221, '≡', '#1e293b', 13, 700))
  p.push(dld33Wire([[272, 206], [282.5, 206]]))
  p.push(dld33Wire([[272, 228], [282.5, 228]]))
  p.push(dld33Wire([[360, 216], [376, 216]]))
  p.push(dld33And(292, 190, 68, 52))
  p.push(dld33Bubble(287, 206))
  p.push(dld33Bubble(287, 228))
  p.push(t(266, 210, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(266, 232, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(384, 220, 'a′·b′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(130, 258, 'OR shape · output bubble', '#64748b', 10.5))
  p.push(t(326, 258, 'AND shape · input bubbles', '#64748b', 10.5))
  p.push(t(280, 278, '(a + b)′ = a′·b′ — the dual identity; every NOR wears the same two portraits', '#64748b', 12))
  // ---- row 3: the pairing rule ----
  p.push(t(280, 292, 'The pairing rule — an output bubble feeds an input bubble', '#1e293b', 12.5, 600))
  p.push(dld33Wire([[110, 330], [450, 330]], 1.6))
  p.push(dld33Bubble(170, 330))
  p.push(dld33Bubble(262, 330))
  p.push(`<rect x="156" y="312" width="120" height="36" rx="10" fill="none" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>`)
  p.push(t(216, 308, 'two bubbles on one wire cancel', '#d97706', 11, 600))
  p.push(t(170, 348, 'output bubble', '#64748b', 10))
  p.push(t(262, 348, 'input bubble', '#64748b', 10))
  p.push(t(102, 334, 'x', '#1e293b', 11.5, 600, 'end'))
  p.push(t(458, 334, 'x — unchanged', '#1e293b', 11.5, 600, 'start'))
  p.push(t(280, 372, 'the discipline: pair every bubble — an unpaired bubble silently changes the function', '#64748b', 11.5))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 384" role="img" aria-label="The alternate graphic symbol panel: row one draws a NAND two ways — an AND shape with an output bubble reading (a times b) prime, identically an OR shape with a bubble on each input reading a prime plus b prime; row two draws a NOR two ways — an OR shape with an output bubble reading (a plus b) prime, identically an AND shape with a bubble on each input reading a prime times b prime; row three shows the pairing rule: two bubbles on one wire, an output bubble followed by an input bubble, cancel and pass the signal x through unchanged." font-family="${DLD33_FONT}">${p.join('')}</svg>`
}

/** BODY FIGURE 3 — the multilevel bubble-push walk in three mini-panels. */
export function dld33BubblePushSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'Multilevel bubble pushing — F = x(y + z′) + y′z in three moves', '#1e293b', 13.5, 700))
  p.push(t(280, 40, 'from three gate types to four NANDs — the net engine-verified equal to F on all 8 rows', '#64748b', 11.5))
  // ---- panel 1: the original mixed circuit ----
  p.push(t(48, 64, '1 · the original mixed circuit — 6 gates, 3 types (NOT, AND, OR)', '#2563eb', 12, 600, 'start'))
  p.push(dld33Wire([[50, 70], [160, 70], [160, 91], [190, 91]]))
  p.push(dld33Dot(110, 70))
  p.push(dld33Wire([[110, 70], [110, 130]]))
  p.push(dld33Not(110, 130, 24))
  p.push(dld33Wire([[143, 130], [240, 130], [240, 153], [260, 153]]))
  p.push(t(152, 124, 'y′', '#64748b', 10, 400, 'start'))
  p.push(dld33Wire([[50, 97], [260, 97]]))
  p.push(dld33Wire([[50, 174], [244, 174], [244, 171], [260, 171]]))
  p.push(dld33Dot(100, 174))
  p.push(dld33Wire([[100, 174], [100, 152], [112, 152]]))
  p.push(dld33Not(112, 152, 24))
  p.push(dld33Wire([[145, 152], [168, 152], [168, 109], [190, 109]]))
  p.push(t(150, 146, 'z′', '#64748b', 10, 400, 'start'))
  p.push(dld33Wire([[252, 100], [256, 100], [256, 115], [260, 115]]))
  p.push(dld33Wire([[320, 106], [348, 106], [348, 126], [380, 126]]))
  p.push(dld33Wire([[320, 162], [348, 162], [348, 146], [380, 146]]))
  p.push(dld33Wire([[442, 136], [478, 136]]))
  p.push(dld33Or(190, 78, 62, 44))
  p.push(dld33And(260, 84, 60, 44))
  p.push(dld33And(260, 140, 60, 44))
  p.push(dld33Or(380, 112, 62, 48))
  p.push(t(44, 74, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 101, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 178, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(246, 134, 'y + z′', '#64748b', 10, 400, 'end'))
  p.push(t(326, 98, 'x(y + z′)', '#64748b', 10, 400, 'start'))
  p.push(t(326, 156, 'y′z', '#64748b', 10, 400, 'start'))
  p.push(t(486, 140, 'F', '#1e293b', 12.5, 700, 'start'))
  p.push(t(280, 192, 'two NOTs, two ANDs, two ORs — three gate types on one bill of materials', '#64748b', 11))
  // ---- panel 2: the rewrite ----
  p.push(t(48, 210, '2 · the rewrite — y′z = (y + z′)′: complement the second product', '#7c3aed', 12, 600, 'start'))
  p.push(dld33Wire([[50, 235], [170, 235]]))
  p.push(dld33Wire([[50, 274], [156, 274], [156, 253], [160.5, 253]]))
  p.push(dld33Bubble(165, 253))
  p.push(dld33Wire([[232, 244], [310, 244], [310, 253], [330, 253]]))
  p.push(dld33Dot(270, 244))
  p.push(dld33Wire([[270, 244], [270, 284], [420.5, 284]]))
  p.push(dld33Bubble(425, 284))
  p.push(dld33Wire([[50, 219], [310, 219], [310, 235], [330, 235]]))
  p.push(dld33Wire([[390, 244], [410, 244], [410, 264], [430, 264]]))
  p.push(dld33Wire([[492, 274], [512, 274]]))
  p.push(dld33Or(170, 222, 62, 44))
  p.push(dld33And(330, 222, 60, 44))
  p.push(dld33Or(430, 250, 62, 48))
  p.push(t(44, 239, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 222, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 278, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(240, 238, 's = y + z′', '#64748b', 10, 400, 'start'))
  p.push(t(398, 238, 'x·s', '#64748b', 10, 400, 'start'))
  p.push(t(352, 278, 's′ = y′z', '#64748b', 10, 400, 'start'))
  p.push(t(518, 278, 'F', '#1e293b', 12.5, 700, 'start'))
  p.push(t(280, 306, 'the two NOTs and the second AND of panel 1 collapse — one identity does their work', '#64748b', 11))
  p.push(t(280, 320, 'both product terms now hang from the single sum s = y + z′', '#64748b', 11))
  // ---- panel 3: the all-NAND net ----
  p.push(t(48, 340, '3 · the all-NAND net — 4 NANDs, zero other gate types', '#059669', 12, 600, 'start'))
  p.push(dld33Wire([[50, 377], [100, 377]]))
  p.push(dld33Dot(100, 377))
  p.push(dld33Wire([[100, 377], [100, 369], [120, 369]]))
  p.push(dld33Wire([[100, 377], [100, 385], [120, 385]]))
  p.push(dld33Wire([[187, 377], [240, 377], [240, 369], [250, 369]]))
  p.push(dld33Wire([[50, 404], [240, 404], [240, 385], [250, 385]]))
  p.push(dld33Wire([[317, 377], [340, 377]]))
  p.push(dld33Dot(340, 377))
  p.push(dld33Wire([[340, 377], [340, 373], [380, 373]]))
  p.push(dld33Wire([[340, 377], [356, 377], [356, 422], [460, 422]]))
  p.push(dld33Wire([[50, 350], [368, 350], [368, 357], [380, 357]]))
  p.push(dld33Wire([[447, 365], [447, 404], [460, 404]]))
  p.push(dld33Wire([[531, 413], [548, 413]]))
  p.push(dld33And(120, 356, 58, 42))
  p.push(dld33Bubble(182.5, 377))
  p.push(dld33And(250, 356, 58, 42))
  p.push(dld33Bubble(312.5, 377))
  p.push(dld33And(380, 344, 58, 42))
  p.push(dld33Bubble(442.5, 365))
  p.push(dld33And(460, 390, 62, 46))
  p.push(dld33Bubble(526.5, 413))
  p.push(t(44, 381, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 354, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 408, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(543, 404, 'F', '#1e293b', 11.5, 700))
  p.push(t(148, 412, 'g1 = (y·y)′ = y′', '#64748b', 10.5))
  p.push(t(283, 428, 'g2 = (y′·z)′ = y + z′', '#64748b', 10.5))
  p.push(t(409, 400, 'g3 = (x·g2)′', '#64748b', 10.5))
  p.push(t(300, 458, 'OUT = (g3·g2)′ = x·g2 + g2′ = F', '#1e293b', 11.5, 600))
  p.push(t(280, 478, 'every inversion now lives inside a NAND symbol — four identical gates, one gate type', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 488" role="img" aria-label="The multilevel bubble-push walk for F equals x times (y plus z prime) plus y prime z in three stacked panels: panel one, the original mixed circuit of six gates in three types — two NOT gates producing y prime and z prime, an OR gate forming y plus z prime, two AND gates forming x times the sum and y prime z, and an output OR; panel two, the rewrite where y prime z equals the complement of y plus z prime, so one OR gate with a bubbled z input forms s, one AND gate forms x times s, and an output OR takes x times s plus s prime through a bubble; panel three, the all-NAND net of four NAND gates — g1 is NAND of y with y giving y prime, g2 is NAND of g1 and z giving y plus z prime, g3 is NAND of x and g2, and OUT is NAND of g3 and g2, equal to F." font-family="${DLD33_FONT}">${p.join('')}</svg>`
}

/* =====================================================================
 * FIRST THIRD — opening; the two-level law AND-OR ≡ NAND-NAND
 * ===================================================================== */

export const blocks33a: Block[] = [
  {
    kind: 'para',
    text: "Seat 2.4 ended its gate census with a promise. NAND and NOR are universal. That big word means: each one, all by itself, can build every Boolean function there is. A **NAND** is an AND gate that says no at the end. A **NOR** is an OR gate that says no at the end. Seats 3.1 and 3.2 delivered the other half of the bargain. They gave you the **map method** — a picture game that squeezes a truth table down to its minimal sum-of-products or product-of-sums form. This seat is where the two halves shake hands. Look at a small formula like $x'y' + yz' + xz$. On paper it is minimal *algebra*. But nobody etches algebra. What gets manufactured is gates, wires and pins. So this lesson answers a strictly practical question: you hold the minimal form — how do you wire it from the gates that are actually cheapest to buy?",
  },
  {
    kind: 'para',
    text: "The economics behind that question is real. Picture a parts room, like a toy shop with shelves. It stocks gate *types*, and every distinct type on a circuit's bill of materials is a separate line. One more package to purchase. One more test procedure to qualify. One more page of documentation. And — in the era when this discipline was forged — one more mask set on the production line. Now picture a circuit built from one gate type only. Every package on the board carries the same part number. That board is cheaper to stock. It is faster to test. It is simpler to lay out. And it is easier to debug, because a single spare of one kind repairs anything. The two conversion laws at the heart of this seat exist precisely to cash in that economics. They are the bridge from the mathematician's minimal expression to the production engineer's one-part-number board.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 7400: the gate that filled the parts rooms',
    text: "In the mid-1960s, Texas Instruments pushed the 54/74 transistor–transistor-logic families into the market. The simplest member of the series was one package holding four independent two-input NAND gates. It became the workhorse of an entire generation of digital design. By most industry accounts, it is the best-selling logic integrated circuit ever made. Count its pins: eight input pins, four output pins, power and ground — fourteen pins of pure NAND. Boards were laid out so that a single spare 7400 could repair nearly any fault. 'Standardise on NAND' became honest inventory policy in laboratories on every continent. The economics this seat explains is not a textbook abstraction. It is the reason that chip existed.",
  },
  {
    kind: 'para',
    text: "One caution before the machinery starts, because it saves an hour of confused debugging later. Converting to NAND-NAND does not change the function. It does not change the minimal form either. It changes the *drawing*. The expression $x'y' + yz' + xz$ stays exactly what it is. What changes is which physical gates realize it. Every conversion in this seat is an identity, engine-verified as equality on every row of the truth table. It is never a simplification. When we say the AND-OR circuit and the NAND-NAND circuit are the same circuit, we mean it literally: same truth table, same minterms, same everything. The map gave you the smallest expression. This seat gives you the cheapest wiring of that expression.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'De Morgan is a wiring diagram',
    text: "Read $(ab)' = a' + b'$ backwards, and it stops being an algebra exercise. It becomes a drawing instruction. A NAND — an AND shape whose output is inverted — is equally an OR shape whose inputs are inverted. A NOR — an OR shape with an inverted output — is equally an AND shape with inverted inputs. Every conversion law in this lesson is De Morgan's pair of theorems from seat 2.2, applied to a schematic instead of to a formula. Master the two identities, and this seat has no new mathematics in it at all. Only craft.",
  },
  {
    kind: 'heading',
    text: 'The two-level law: AND-OR is NAND-NAND',
  },
  {
    kind: 'para',
    text: "Start with the shape every minimal SOP expression wears. Here is a kitchen picture first. Each little bowl of ingredients gets chopped on its own board. Then every bowl pours into one big mixing bowl. That is the whole circuit. A sum of products — $AB + CD$ in the abstract, or our flagship $x'y' + yz' + xz$ in the concrete — is realized by a **two-level implementation**. The name means: every input signal passes through at most two gates before reaching the output. A first level of AND gates, one per product term, all feeding a single second-level OR gate that sums them. Textbooks call this the **AND-OR structure**. Seats 3.1 and 3.2 spent their entire length manufacturing expressions that fit it, because a minimal SOP is the natural output of grouping 1s on a map. The two-level law says this structure has a twin made of one gate type. Replace every AND with a NAND and the OR with a NAND. Provided the details are handled honestly, the output does not move.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Two-level structures: AND-OR and OR-AND',
    text: "A **two-level implementation** is a circuit in which every input signal passes through at most two gates before reaching the output. The **AND-OR structure** (a level of ANDs into an OR) realizes a sum of products; the **OR-AND structure** (a level of ORs into an AND) realizes a product of sums. Input bubbles — small inversion circles on incoming wires — may supply complemented literals without counting as a level. Two-level circuits are the fastest shape a Boolean function can wear, which is why the silicon industry built whole product families around them. In five-year-old words: a signal may hop one gate, then a second gate, and then it is at the door — never a third hop. The AND gates do the chopping, and one gate stirs everything together at the end. The little circles on the wires flip a yes into a no, and they ride free — they do not count as a hop.",
  },
  {
    kind: 'derivation',
    title: 'The two-level NAND law',
    statement: "Show that the AND-OR realization of $F = AB + CD$ has a twin built entirely from NAND gates, with the same truth table.",
    steps: [
      {
        label: 'Insert a double complement',
        formula: "F = AB + CD = \\big((AB + CD)'\\big)'",
        explanation: "double negation is the identity — seat 2.2's involution law. We add two inversions on purpose. One of them is about to travel.",
      },
      {
        label: 'Push inward with De Morgan',
        formula: "(AB + CD)' = (AB)' \\cdot (CD)'",
        explanation: "the complement of a sum is the product of the complements — the second De Morgan law from seat 2.2.",
      },
      {
        label: 'Recognize the NAND shape',
        formula: "F = \\big((AB)' \\cdot (CD)'\\big)'",
        explanation: "a gate that complements the product of its inputs is a NAND. Here its inputs are the two complemented products.",
      },
    ],
    result: "F = AB + CD = NAND(NAND(A, B), NAND(C, D)) — the OR of products is a NAND of NANDs: one gate type, two levels, same truth table.",
  },
  {
    kind: 'formula',
    name: 'The two-level NAND law',
    latex: "F = AB + CD = \\big((AB)'\\,(CD)'\\big)'",
    note: "An AND-OR circuit and its NAND-NAND twin compute one function. The engine pins the law on this chapter's witnesses: the cyclic flagship and the cover-P net both simulate equal to their expressions on all 8 rows.",
  },
  {
    kind: 'figure',
    caption:
      'The two-level law drawn twice. Above: the AND-OR reading of F = AB + CD — two AND gates feeding an OR. Below: the NAND-NAND twin — the same inputs feeding two NANDs (AND shapes with output bubbles), whose outputs enter a NAND drawn in its alternate portrait (an OR shape with input bubbles). Each first-level output bubble meets an output-stage input bubble — the dashed arcs mark the pairs. Each pair cancels, so the eye reads AB + CD flowing in. Bottom: the two portraits of one NAND package, joined by (ab)′ = a′ + b′.',
    svg: dld33TwoLevelLawSvg(),
  },
  {
    kind: 'para',
    text: "Now read the lower panel of the figure slowly. The bubbles are doing all the work, and every later section reuses this reading. The two first-level gates are drawn as AND shapes, each carrying one small output bubble. That is the **primary portrait** of a NAND. So they deliver $(AB)'$ and $(CD)'$ to the middle of the diagram. The output stage is deliberately drawn in its **alternate portrait** — an OR shape with a bubble on each input. Arriving signals pass those bubbles and are re-inverted. So the gate computes $AB + CD$, exactly the function we wanted. And each input bubble sits face to face with a first-level output bubble. The inversions pair up and annihilate visually: bubble meets bubble, two complements cancel. The circuit *reads* like the plain AND-OR it replaces.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Convert the cyclic flagship to NAND-NAND',
    steps: [
      "Take the cyclic flagship from seat 3.1 — cover A, $F = x'y' + yz' + xz$, engine-verified as $\\Sigma(0, 1, 2, 5, 6, 7)$ on all 8 rows. Its AND-OR realization is easy to picture. Three two-input AND gates chop, one per product term, and they feed one three-input OR.",
      "So, convert each AND to a NAND — keep the AND shape, add the output bubble — and convert the OR to a three-input NAND. The engine re-tagged exactly this net for us: a NAND-NAND wired over the three products $x'y'$, $yz'$ and $xz$ simulates equal to the cyclic $F$ on all 8 rows.",
      "Now, place the complemented literals. The first product needs $x'$ and $y'$. The second needs $z'$. Yet $x$, $y$ and $z$ also arrive uncomplemented in the other terms — each variable is used in both polarities. Every complemented literal becomes a bubble on its incoming wire: three input bubbles in all, one per prime in the expression.",
      "Check the census: 3 input bubbles + 3 two-input NANDs + 1 three-input NAND output stage, and nothing else — every gate on the board is a NAND. The engine's census of the sibling net, cover P of seat 3.1's witness G, reads 2 NOT (input bubbles) + 3 two-input NAND + 1 three-input NAND. Why two bubbles and not three? Because $z$ is never complemented in $xy' + x'z + yz$.",
      "Hence the cyclic flagship runs on one gate type. Four NAND packages replace three ANDs and an OR. The input bubbles ride along unchanged, and the truth table does not move — both nets are engine-verified equal to $F$ on all 8 rows.",
    ],
    answer: 'F = x′y′ + yz′ + xz as 3 two-input NANDs + 1 three-input NAND, with input bubbles for x′, y′ and z′ — all-NAND, engine-verified on all 8 rows',
  },
  {
    kind: 'table',
    caption: "Two engine-pinned NAND-NAND conversions — the input-bubble column simply counts the prime literals in each expression",
    head: ['Pinned net', 'Expression', 'Input bubbles', 'First level', 'Output stage', 'Engine verdict'],
    rows: [
      ['cyclic cover A (seat 3.1 flagship F)', 'x′y′ + yz′ + xz', '3 — for x′, y′, z′', '3 two-input NAND', '1 three-input NAND', 'equal to F on all 8 rows'],
      ['cover P (seat 3.1 witness G)', 'xy′ + x′z + yz', '2 — for x′, y′', '3 two-input NAND', '1 three-input NAND', 'equal to G on all 8 rows'],
    ],
  },
  {
    kind: 'para',
    text: "The census table quietly contains a discipline worth making explicit, because examinations test it. The input-bubble column is not a designer's whim. It is a *count of the primes* in the expression being wired. Cover A carries three complemented literals, so its net carries three input bubbles. Cover P carries two, so its net carries two. The engine's census line — 2 NOT plus 3 two-input NAND plus 1 three-input NAND — is literally the prime count of $xy' + x'z + yz$ read off as hardware. Notice also that both witnesses use every variable in both polarities somewhere. In cover P, $x$ and $x'$ both appear. That means each input pin drives two wires, one plain and one bubbled. So when you audit a NAND-NAND drawing, count primes and count bubbles. The two numbers must agree.",
  },
  {
    kind: 'para',
    text: "Now price the conversion the way a production engineer would. The AND-OR realization of the flagship needs three AND packages and one OR package — two gate *types* — plus inverters or bubbles for the three complemented literals. The NAND-NAND twin needs NAND packages and nothing else. One gate type. One line on the purchase order. One test fixture. Input width does complicate the census a little. A three-input output stage is a different package from the two-input kind, and the 74-series families sold each width as its own part number. But every width is still the same *logic behaviour*: a stockroom that carries NAND packages of width two and width three has standardized on a single gate. So where is the saving? Not in the gate count, which is identical. It is in the type count, which drops to one.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "GATE's favourite wiring question",
    text: "'Realize the following function using only NAND gates' is a standard item in the Digital Logic section of the GATE paper and in every university syllabus our banked references cover. The expected chain is exactly this seat's ladder. Minimize first (seat 3.1 or 3.2). Then convert with the two-level law. Then draw with bubbles paired. The marks disappear in the details — a forgotten input bubble on a complemented literal, an output stage left without its bubble, or a NOR drawn where the algebra demands a NAND. So practise the census check: primes in, bubbles on the diagram, one number.",
  },
  {
    kind: 'para',
    text: "A fine print before the section closes, because it is the doorway to everything in the last third of this lesson. The law as proved is strictly **two-level**. It converts a level of ANDs feeding one OR, and nothing else. The moment a first-level output feeds anything other than the second level, or a third level appears, the straight replacement breaks and the truth table moves. Real circuits are routinely multilevel. Seat 3.2's five-variable witness needed a layered reading. The arithmetic blocks of chapter 4 will be deeply multilevel. Converting those to one gate type takes a more general craft — pushing inversion bubbles through the diagram gate by gate. This seat builds that craft after the dual law and the package forms are in place. First, though, comes the drawing discipline that makes all-NAND schematics readable at all: the alternate graphic symbol.",
  },
]

// ==================== seat 3.3 — part-dld33-b.ts ====================

/* =====================================================================
 * MIDDLE THIRD — the alternate graphic symbol; the dual NOR-NOR law;
 * AND-OR-INVERT and OR-AND-INVERT as package forms.
 * ===================================================================== */

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The alternate graphic symbol: one gate, two portraits',
  },
  {
    kind: 'para',
    text: "A logic gate is defined by what it *does*, not by how it is drawn. And De Morgan's laws guarantee that every inverting gate can be drawn two honest ways. The engine pins the anchor identity for us: $(ab)' = a' + b'$, verified equal on all 4 input rows. Read as hardware, the identity says something friendly. A gate that inverts the product of its inputs — a NAND — computes exactly what a gate that ORs the complements of its inputs computes. So the *same physical NAND package* may legitimately be sketched two ways: as an AND shape with a bubble on its output, or as an OR shape with a bubble on each input. The first is called the **primary portrait**. The second is the **alternate graphic symbol**. Neither is more true than the other: they are two drawings of one piece of silicon.",
  },
  {
    kind: 'table',
    caption: 'The engine-verified census behind the alternate symbol: (ab)′ and a′ + b′ agree on all 4 rows',
    head: ['a', 'b', '(ab)′', 'a′ + b′'],
    rows: [
      ['0', '0', '1', '1'],
      ['0', '1', '1', '1'],
      ['1', '0', '1', '1'],
      ['1', '1', '0', '0'],
    ],
  },
  {
    kind: 'para',
    text: "The table is worth one slow pass, because it is the *entire* justification for everything drawn in this section. Look at the first three rows. At least one input is 0 there. So the product $ab$ is 0, and its complement is 1. And at least one complemented input is 1 to feed the OR. Both columns read 1. Now the last row: both inputs are 1. The product is 1, so its complement collapses to 0. Both complemented inputs are 0, and their OR is 0. Both columns read 0. Four rows, four agreements, one identity — and therefore one gate with two portraits. The dual identity $(a + b)' = a' \\cdot b'$, which the engine family verifies the same way, gives the NOR its own pair of portraits. It wears an OR shape with an output bubble, or an AND shape with a bubble on each input.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The alternate graphic symbol',
    text: "Every inverting gate has two standard drawings. The NAND is drawn either as an AND shape with an output bubble (computing $(ab)'$) or as an OR shape with input bubbles (computing $a' + b'$). The NOR is drawn either as an OR shape with an output bubble (computing $(a + b)'$) or as an AND shape with input bubbles (computing $a' \\cdot b'$). Both portraits of a gate describe the same package; choosing between them is a drawing decision, not a design decision. In five-year-old words: the same Lego brick can be photographed from two sides. Flip the inputs at the door, or flip the result at the exit — De Morgan says those are the very same flip, so both drawings are honest.",
  },
  {
    kind: 'figure',
    caption:
      'The alternate-symbol panel. Row 1: one NAND drawn both ways — an AND shape with an output bubble reading (a·b)′, and an OR shape with input bubbles reading a′ + b′; the identity between them is engine-verified on all 4 rows. Row 2: one NOR drawn both ways — an OR shape with an output bubble reading (a + b)′, and an AND shape with input bubbles reading a′·b′; the dual identity. Row 3: the pairing rule — an output bubble followed by an input bubble on the same wire cancel, passing the signal x through unchanged.',
    svg: dld33AlternateSymbolsSvg(),
  },
  {
    kind: 'para',
    text: "Read the panel's two rows with the census table beside you, and the equivalence stops being mysterious. In each row the left portrait carries its inversion at one place — the output. The right portrait spreads the same inversion across the inputs. De Morgan is literally the rule for moving an inversion from one side of a gate shape to the other. Now notice what does *not* change: the number of bubbles. A NAND wears exactly one bubble in either portrait. A NOR wears exactly one too. It is the bubble *count* that tells you a gate inverts — the shapes merely tell you where the inversion is drawn. That invariance is what makes the next idea legal.",
  },
  {
    kind: 'para',
    text: "The next idea is the drawing discipline that keeps all-NAND schematics readable. Engineers use it without thinking, and it has a name: **bubble-to-bubble** reading. The rule is that bubbles should pair. An output bubble on one gate feeds an input bubble on the next. The two inversions cancel, and the eye follows the *unbroken logical signal* underneath the physical complemented wires. A drawing with paired bubbles reads like the plain AND-OR (or OR-AND) circuit it replaced. That is the whole point: the hardware is all-NAND, the reading is algebra. A drawing with unpaired bubbles is not wrong — it computes something. But what it computes is silently different from what the un-bubbled diagram would suggest. That silent difference is where implementations go wrong.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The unpaired-bubble audit',
    text: "Before trusting any converted circuit, run two boundary checks. At the inputs: every complemented literal in the expression must appear as exactly one input bubble on its wire. The primes of $x'y' + yz' + xz$ demand three bubbles — no more, no less. At the output: the final gate's output bubble must either pair with nothing (the function itself is complemented) or be accounted for in the reading. An unpaired bubble at either boundary is not a style flaw. It is a different function wearing your circuit's clothes.",
  },
  {
    kind: 'para',
    text: "Now walk the flagship net again with these glasses on. It takes thirty seconds, and it cements the whole discipline. The NAND-NAND conversion of Illustration 1 has three first-level NANDs feeding a three-input NAND output stage. Redraw *only the output stage* in its alternate portrait: an OR shape with a bubble on each of its three inputs. Each of those input bubbles now sits face to face with a first-level output bubble. Three pairs form, and all three cancel. The diagram suddenly reads aloud: $x'y'$ flows in the first wire, $yz'$ in the second, $xz$ in the third. An OR shape sums them, and the output is $F$. The hardware never changed. The drawing now tells the truth about the *logic*, while the parts list tells the truth about the *silicon*. That double honesty — logic readable, silicon uniform — is the entire culture of this seat.",
  },
  {
    kind: 'heading',
    text: 'The dual law: OR-AND is NOR-NOR',
  },
  {
    kind: 'para',
    text: "Everything just built for sums of products has a mirror image for products of sums. Seat 3.2 manufactured plenty of those. When a map's 0s group more tightly than its 1s, the winner is a POS expression like $H = (x + y)(z + w')$. The natural circuit shape is a level of OR gates feeding one AND — the **OR-AND structure**. The **two-level NOR law** converts it to a single gate type. The proof is the dual of the NAND proof, run with the other De Morgan law. No new idea is involved — that is what duality means. But the law deserves its own derivation, because the exam desk and the lab bench both punish people who apply the NAND law to a POS expression by reflex.",
  },
  {
    kind: 'derivation',
    title: 'The two-level NOR law',
    statement: "Show that the OR-AND realization of $F = (A + B)(C + D)$ has a twin built entirely from NOR gates, with the same truth table.",
    steps: [
      {
        label: 'Insert a double complement',
        formula: "F = (A + B)(C + D) = \\big(\\big((A + B)(C + D)\\big)'\\big)'",
        explanation: "involution again: two added inversions, one of which is about to travel.",
      },
      {
        label: 'Push inward with De Morgan',
        formula: "\\big((A + B)(C + D)\\big)' = (A + B)' + (C + D)'",
        explanation: "the complement of a product is the sum of the complements — the first De Morgan law.",
      },
      {
        label: 'Recognize the NOR shape',
        formula: "F = \\big((A + B)' + (C + D)'\\big)'",
        explanation: "a gate that complements the sum of its inputs is a NOR. Here its inputs are the two complemented sums.",
      },
    ],
    result: "F = (A + B)(C + D) = NOR(NOR(A, B), NOR(C, D)) — the product of sums is a NOR of NORs: one gate type, two levels, same truth table.",
  },
  {
    kind: 'formula',
    name: 'The two-level NOR law',
    latex: "F = (A + B)(C + D) = \\big((A + B)' + (C + D)'\\big)'",
    note: "The dual of the NAND law. The engine pins it on the witness $G = (x + y')(x' + z)$: the NOR-NOR wiring simulates equal to G on all 8 rows.",
  },
  {
    kind: 'para',
    text: "Walk the engine's own witness once, gate by gate. Take $G = (x + y')(x' + z)$ and its OR-AND circuit. One OR gate sums $x$ with $y'$. A second sums $x'$ with $z$. And an AND gate multiplies the two sums — with input bubbles on the $y$ and $x$ wires to supply the complemented literals. The NOR-NOR conversion replaces each OR with a NOR and the AND with a NOR. The first-level gates now deliver $(x + y')'$ and $(x' + z)'$. And the output stage computes $\\big((x + y')' + (x' + z)'\\big)' = (x + y')(x' + z)$ — the original function, reassembled from complements. The census mirrors Illustration 1 exactly: 2 input bubbles (for $x'$ and $y'$, the expression's primes) + 2 two-input NORs + 1 output NOR. One gate type. And the engine has simulated this very net equal to $G$ on all 8 rows.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price a POS winner, then re-wire it as NOR-NOR',
    steps: [
      "Take H from seat 3.2 — the POS winner, $H = (x + y)(z + w')$, engine-verified on all 16 rows with 1s at $\\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$. The engine priced it: 4 literals as a product of sums against 8 literals for the best sum-of-products of the 1s. The POS wins four literals to eight — that is why H is the natural NOR-NOR customer.",
      "So, draw the OR-AND circuit first: one OR gate sums $x$ and $y$; a second sums $z$ and $w'$, with $w$ arriving through an input bubble; one AND gate multiplies the sums. Census: 2 two-input OR + 1 two-input AND + 1 input bubble — two gate types plus a bubble.",
      "Now, re-wire with the dual law: each sum's complement is a NOR. The first NOR takes $x$ and $y$. The second takes $z$ and $w'$, with the $w$ bubble kept where it is. And the output stage NORs the two complements: $\\big((x + y)' + (z + w')'\\big)' = (x + y)(z + w')$.",
      "Check the census: 1 input bubble + 3 two-input NORs — one gate type, one part number. Draw the output NOR in its alternate portrait (an AND shape with input bubbles). Its bubbles pair with the first-level output bubbles, and the diagram reads like the OR-AND original.",
      "Hence the mirror image of Illustration 1: 0-dominated maps and POS winners go NOR-NOR, exactly as 1-dominated maps and SOP winners go NAND-NAND. The conversion law itself is engine-pinned on the sibling witness $G$ on all 8 rows. H's own truth table is pinned on all 16 rows from seat 3.2.",
    ],
    answer: "H = (x + y)(z + w′) as 3 two-input NORs + 1 input bubble (w′) — all-NOR, one gate type, 4 literals against the SOP's 8",
  },
  {
    kind: 'para',
    text: "When should you reach for NOR-NOR rather than NAND-NAND? The honest answer is: read the map first, and the map has already voted. If the 1s grouped tightly, seat 3.1 handed you a minimal SOP, and the NAND law applies. If the 0s grouped tightly, seat 3.2 handed you a minimal POS, and the NOR law applies. That is what happened for H: its seven 0s formed two clean quads while its nine 1s sprawled. Forcing an SOP out of a 0-dominated map and then converting to NAND pays twice. Once in extra literals (H costs 8 as an SOP against 4 as a POS). Once in extra gates. The professional sequence is always: minimize *in the polarity the map prefers*, then convert in the matching family.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Duality is doing the work',
    text: "Seat 2.2 stated the principle of duality: swap AND with OR and 0 with 1, and every theorem of Boolean algebra remains a theorem. This seat is watching that principle cash out in hardware. The NAND law and the NOR law are dual statements. The NAND's two portraits are dual to the NOR's two portraits. An SOP-friendly map is the dual of a POS-friendly one. So when you cannot remember a conversion rule, derive its dual — you already know the rule in the other polarity.",
  },
  {
    kind: 'heading',
    text: 'AND-OR-INVERT: the factorization in a package',
  },
  {
    kind: 'para',
    text: "The two-level laws convert circuits you have already drawn. The semiconductor industry went one step further and *packaged* the conversion. An **AND-OR-INVERT** gate — AOI for short — is a single package whose internal wiring is exactly what its name says: a level of AND gates feeding an OR gate whose output is inverted. The canonical two-wide member computes $F = (xy + zw)'$. The engine has census-ed this function exhaustively: it is 1 at $\\Sigma(0, 1, 2, 4, 5, 6, 8, 9, 10)$ and 0 at $\\{3, 7, 11, 12, 13, 14, 15\\}$ — nine 1s and seven 0s on the four-variable map. Why package such a thing? Because the complement of a sum of products is everywhere in practice. Enable lines that are active-low want it. Alarm signals that fire on failure want it. The *zero-detect* logic inside comparators wants $(\\text{something})'$. And building it as AND-OR plus a separate inverter wastes a package every time.",
  },
  {
    kind: 'para',
    text: "Now the census, which hides a genuinely beautiful piece of map theory. Minimize the 1s of $(xy + zw)'$ and the engine's answer is the four-quad cover $x'z' + x'w' + y'z' + y'w'$ — eight literals. And not one quad is removable. $m5$ is covered *only* by the quad $x'z' = \\Sigma(0, 1, 4, 5)$. $m6$ only by $x'w' = \\Sigma(0, 2, 4, 6)$. $m9$ only by $y'z' = \\Sigma(0, 1, 8, 9)$. And $m10$ only by $y'w' = \\Sigma(0, 2, 8, 10)$. All four quads are essential — seat 3.1's forced-term census in its purest form. The corner cell $m0$ is legally covered by all four of them at once, the widest overlap in this chapter. So a minimal SOP of this function is *expensive by mathematical necessity*: eight literals, four AND gates, one wide OR, and eight input bubbles for the complemented literals.",
  },
  {
    kind: 'table',
    caption: 'The AOI census — four essential quads, eight literals (every row engine-pinned; m0 is covered by all four quads at once)',
    head: ['Essential quad', 'Covers', 'Forced by'],
    rows: [
      ['x′z′', 'Σ(0, 1, 4, 5)', 'm5 — no other quad reaches it'],
      ['x′w′', 'Σ(0, 2, 4, 6)', 'm6 — no other quad reaches it'],
      ['y′z′', 'Σ(0, 1, 8, 9)', 'm9 — no other quad reaches it'],
      ['y′w′', 'Σ(0, 2, 8, 10)', 'm10 — no other quad reaches it'],
    ],
  },
  {
    kind: 'para',
    text: "Set the two readings side by side, and the package earns its keep in one line of algebra. The SOP-of-1s reading costs eight literals. But apply De Morgan to the very same function, and it factors: $(xy + zw)' = (x' + y')(z' + w')$ — a product of two sums, **four literals**, engine-verified equal on all 16 rows. The AOI package wires exactly this factorization. Internally, each first-level gate is the NOR of a set of complemented literals — $(x' + y')'$ is $xy$ with the input bubbles absorbed into the gate — and the output stage NORs the two results. So the package delivers $(xy + zw)'$ from four uncomplemented input pins. One 2-wide-2-input AOI package therefore replaces the four-AND wall, the wide OR, the final inverter, and all eight input bubbles of the honest SOP build. It does so not by cleverness but by shipping the De Morgan factorization as silicon.",
  },
  {
    kind: 'formula',
    name: 'The AOI factorization',
    latex: "(xy + zw)' = (x' + y')(z' + w')",
    note: "Eight literals as the engine's minimum SOP of the 1s; four literals as the De Morgan factored POS. The AOI package implements the factored form — two-level plus invert, one package.",
  },
  {
    kind: 'para',
    text: "Every statement about the AOI has a dual, and industry sells that too. The **OR-AND-INVERT** gate — OAI — computes $\\big((x + y)(z + w)\\big)'$: a level of ORs into an AND whose output is inverted. By the first De Morgan law, the OAI's own factorization is a sum of products, $x'y' + z'w'$. So the two package families are mirror images. AOI serves complements of SOPs and factors as a POS. OAI serves complements of POSs and factors as an SOP. Data sheets extend both families to wider inputs — three-wide, four-wide, mixed-width versions — and the reading never changes. Whatever the widths, the package is a two-level structure plus one output inversion, priced at the literal count of the *factored* form, never of the expanded one. When a question hands you a function and asks for the cheapest package realization, use the professional reflex. Complement it. Factor the complement. Then see whether an AOI or OAI portrait matches.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Package questions are census questions',
    text: "Examination papers in the GATE Digital Logic section love the AOI trap. They give you a function whose 1s minimize to an expensive-looking SOP, and they ask for the realization cost. The trap is to price the SOP. The engine's census of $(xy + zw)'$ is the model answer. The minimum SOP of the 1s genuinely costs 8 literals — four essential quads, and no cheaper cover exists. The De Morgan factorization costs 4. Both numbers are true simultaneously. The marks go to the student who knows *which* number the silicon pays.",
  },
  {
    kind: 'para',
    text: "The AOI also closes a loop worth noticing before this seat turns to its final craft. The two-level laws convert what you have *drawn*. The AOI and OAI are what the conversion looks like when a vendor draws it for you — frozen, tested, and sold by the million. But both the laws and the packages share one restriction, inherited from their proofs: they are two-level statements about two-level circuits. The next and last skill of this seat removes that restriction entirely. It is a procedure, not a formula. It converts *any* circuit — multilevel, mixed, arbitrarily tangled — to one gate type, by walking inversion bubbles through the diagram one gate at a time.",
  },
]

// ==================== seat 3.3 — part-dld33-c.ts ====================

/* =====================================================================
 * LAST THIRD — multilevel bubble pushing; the four-NAND XOR callback;
 * the implementation ladder; terms; quiz; exercises.
 * Solution-figure builders (self-contained, seat-33 palette).
 * ===================================================================== */

const DLD33C_FONT = 'ui-sans-serif, system-ui, sans-serif'
const DLD33C_HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'

/** SOLUTION FIGURE — the NOR-NOR wiring of H = (x + y)(z + w′). */
export function dld33NorNorSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33C_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'H = (x + y)(z + w′) — the OR-AND circuit and its NOR-NOR twin', '#1e293b', 13, 700))
  // ---- panel A: OR-AND ----
  p.push(t(36, 48, 'OR-AND — 2 ORs + 1 AND, one input bubble (w′)', '#2563eb', 12, 600, 'start'))
  p.push(dld33Wire([[52, 70], [150, 70]]))
  p.push(dld33Wire([[52, 88], [150, 88]]))
  p.push(dld33Wire([[52, 126], [150, 126]]))
  p.push(dld33Wire([[52, 144], [140.5, 144]]))
  p.push(dld33Bubble(145, 144))
  p.push(dld33Wire([[214, 79], [250, 79], [250, 88], [290, 88]]))
  p.push(dld33Wire([[214, 135], [250, 135], [250, 108], [290, 108]]))
  p.push(dld33Wire([[354, 98], [400, 98]]))
  p.push(dld33Or(150, 56, 64, 46))
  p.push(dld33Or(150, 112, 64, 46))
  p.push(dld33And(290, 72, 64, 52))
  p.push(t(44, 74, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 92, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 130, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 148, 'w', '#1e293b', 12.5, 600, 'end'))
  p.push(t(408, 102, 'H', '#1e293b', 12.5, 700, 'start'))
  p.push(t(280, 172, 'two gate types plus a bubble — the POS shape straight off the seat 3.2 map', '#64748b', 11))
  // ---- panel B: NOR-NOR ----
  p.push(t(36, 196, 'NOR-NOR — 3 NORs, one gate type', '#7c3aed', 12, 600, 'start'))
  p.push(dld33Wire([[52, 222], [150, 222]]))
  p.push(dld33Wire([[52, 240], [150, 240]]))
  p.push(dld33Wire([[52, 278], [150, 278]]))
  p.push(dld33Wire([[52, 296], [140.5, 296]]))
  p.push(dld33Bubble(145, 296))
  p.push(dld33Wire([[223, 231], [256, 231], [256, 240], [280.5, 240]]))
  p.push(dld33Wire([[223, 287], [256, 287], [256, 260], [280.5, 260]]))
  p.push(dld33Wire([[354, 250], [400, 250]]))
  p.push(dld33Or(150, 208, 64, 46))
  p.push(dld33Bubble(218.5, 231))
  p.push(dld33Or(150, 264, 64, 46))
  p.push(dld33Bubble(218.5, 287))
  p.push(dld33And(290, 224, 64, 52))
  p.push(dld33Bubble(285, 240))
  p.push(dld33Bubble(285, 260))
  p.push(t(44, 226, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 244, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 282, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 300, 'w', '#1e293b', 12.5, 600, 'end'))
  p.push(t(408, 254, 'H', '#1e293b', 12.5, 700, 'start'))
  p.push(t(408, 270, '(identical)', '#64748b', 10.5, 400, 'start'))
  p.push(`<path d="M 219 225 C 233 214, 262 226, 280 234" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(`<path d="M 219 293 C 233 304, 262 292, 280 266" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(t(280, 320, 'bubble meets bubble — each pair cancels', '#d97706', 11, 600))
  p.push(t(280, 334, 'the eye reads (x + y) and (z + w′) flowing into an AND', '#64748b', 11))
  p.push(t(280, 348, 'census: 1 input bubble (w′) + 3 two-input NORs — one part number', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" role="img" aria-label="The NOR-NOR wiring of H equals (x plus y)(z plus w prime): above, the OR-AND circuit with one OR gate summing x and y, a second OR gate summing z and w prime with w arriving through an input bubble, and an AND gate multiplying the sums; below, the NOR-NOR twin in which two NOR gates compute the complements of the two sums and feed an output NOR drawn in its alternate portrait, an AND shape with a bubble on each input, the bubble pairs cancelling so the circuit reads x plus y and z plus w prime flowing into an AND." font-family="${DLD33C_FONT}">${p.join('')}</svg>`
}

/** SOLUTION FIGURE — the AOI re-wire: the 8-literal SOP wall vs the package. */
export function dld33AoiRewireSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33C_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'F = (xy + zw)′ — the 8-literal SOP wall and the AOI package', '#1e293b', 13, 700))
  // ---- left: the SOP wall ----
  p.push(t(150, 54, 'the SOP of the 1s — 4 essential quads', '#dc2626', 12, 600))
  const andYs = [66, 110, 154, 198]
  const litSets = [['x′', 'z′'], ['x′', 'w′'], ['y′', 'z′'], ['y′', 'w′']]
  for (let g = 0; g < 4; g++) {
    const gy = andYs[g]
    const in1 = gy + 11, in2 = gy + 25
    p.push(dld33Wire([[94, in1], [100.5, in1]]))
    p.push(dld33Bubble(105, in1))
    p.push(dld33Wire([[94, in2], [100.5, in2]]))
    p.push(dld33Bubble(105, in2))
    p.push(t(88, in1 + 3, litSets[g][0], '#64748b', 10, 400, 'end'))
    p.push(t(88, in2 + 3, litSets[g][1], '#64748b', 10, 400, 'end'))
    p.push(dld33And(110, gy, 56, 36, '#dc2626'))
    const outY = gy + 18
    p.push(dld33Wire([[166, outY], [196, outY], [196, 76 + 30 + 29 * g], [220, 76 + 30 + 29 * g]]))
  }
  p.push(dld33Or(220, 76, 64, 148, '#dc2626'))
  p.push(dld33Wire([[284, 150], [300, 150]]))
  p.push(t(296, 142, 'F', '#1e293b', 11.5, 700))
  p.push(t(322, 155, '≡', '#1e293b', 16, 700))
  p.push(t(150, 240, '8 bubbled inputs · 4 two-input ANDs · 1 four-input OR', '#64748b', 10.5))
  p.push(t(150, 254, 'all four quads essential — m5, m6, m9, m10 force them', '#64748b', 10.5))
  p.push(t(150, 268, '1s Σ(0, 1, 2, 4, 5, 6, 8, 9, 10) — engine-pinned', '#64748b', 10.5))
  // ---- right: the AOI package ----
  p.push(t(448, 54, 'the AOI package — the De Morgan form', '#059669', 12, 600))
  p.push(dld33Wire([[372, 88], [380, 88]]))
  p.push(dld33Wire([[372, 104], [380, 104]]))
  p.push(dld33Wire([[372, 152], [380, 152]]))
  p.push(dld33Wire([[372, 168], [380, 168]]))
  p.push(dld33And(380, 76, 56, 40, '#059669'))
  p.push(dld33And(380, 140, 56, 40, '#059669'))
  p.push(dld33Wire([[436, 96], [452, 96], [452, 117], [470, 117]]))
  p.push(dld33Wire([[436, 160], [452, 160], [452, 139], [470, 139]]))
  p.push(dld33Or(470, 100, 60, 56, '#059669'))
  p.push(dld33Bubble(534.5, 128))
  p.push(dld33Wire([[539, 128], [548, 128]]))
  p.push(t(545, 118, 'F', '#1e293b', 11, 700))
  p.push(t(368, 92, 'x', '#64748b', 10.5, 400, 'end'))
  p.push(t(368, 108, 'y', '#64748b', 10.5, 400, 'end'))
  p.push(t(368, 156, 'z', '#64748b', 10.5, 400, 'end'))
  p.push(t(368, 172, 'w', '#64748b', 10.5, 400, 'end'))
  p.push(t(444, 90, 'xy', '#64748b', 10, 400, 'start'))
  p.push(t(444, 154, 'zw', '#64748b', 10, 400, 'start'))
  p.push(t(448, 196, '4 inputs · 2 ANDs · 1 OR · 1 output bubble', '#64748b', 10.5))
  p.push(t(448, 212, '(xy + zw)′ = (x′ + y′)(z′ + w′)', '#1e293b', 11.5, 600))
  p.push(t(448, 228, 'the package wires the 4-literal factored form', '#64748b', 10.5))
  p.push(t(280, 256, 'same truth table — the factorization saves four literals and eight input bubbles', '#059669', 11.5, 600))
  p.push(t(280, 274, 'the AOI is the NOR-NOR wiring of the factored form, with the input bubbles absorbed into the package', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 288" role="img" aria-label="The AOI re-wire: on the left, the honest sum-of-products build of the function with ones at minterms 0, 1, 2, 4, 5, 6, 8, 9 and 10 — four two-input AND gates, each input complemented through a bubble, eight bubbles in all, feeding a four-input OR gate; on the right, the AND-OR-INVERT package — two AND gates forming xy and zw, an OR gate, and one output bubble — taking four uncomplemented inputs; the identity (xy plus zw) prime equals (x prime plus y prime)(z prime plus w prime) shows both circuits realize the same function at four literals instead of eight." font-family="${DLD33C_FONT}">${p.join('')}</svg>`
}

/** SOLUTION FIGURE — the four-NAND XOR, seat 2.4's construction re-verified. */
export function dld33XorSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33C_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'x ⊕ y from four NANDs — seat 2.4’s construction, re-verified', '#1e293b', 13, 700))
  p.push(dld33Wire([[60, 50], [310, 50], [310, 57], [330, 57]]))
  p.push(dld33Dot(180, 50))
  p.push(dld33Wire([[180, 50], [180, 73], [200, 73]]))
  p.push(dld33Wire([[60, 170], [310, 170], [310, 149], [330, 149]]))
  p.push(dld33Dot(180, 170))
  p.push(dld33Wire([[180, 170], [180, 89], [200, 89]]))
  p.push(dld33Wire([[267, 82], [300, 82]]))
  p.push(dld33Dot(300, 82))
  p.push(dld33Wire([[300, 82], [300, 73], [330, 73]]))
  p.push(dld33Wire([[300, 82], [312, 82], [312, 133], [330, 133]]))
  p.push(dld33Wire([[397, 66], [428, 66], [428, 102], [450, 102]]))
  p.push(dld33Wire([[397, 142], [428, 142], [428, 122], [450, 122]]))
  p.push(dld33Wire([[521, 112], [540, 112]]))
  p.push(dld33And(200, 60, 58, 44))
  p.push(dld33Bubble(262.5, 82))
  p.push(dld33And(330, 44, 58, 44))
  p.push(dld33Bubble(392.5, 66))
  p.push(dld33And(330, 120, 58, 44))
  p.push(dld33Bubble(392.5, 142))
  p.push(dld33And(450, 88, 62, 48))
  p.push(dld33Bubble(516.5, 112))
  p.push(t(54, 54, 'x', '#1e293b', 12, 600, 'end'))
  p.push(t(54, 174, 'y', '#1e293b', 12, 600, 'end'))
  p.push(t(534, 100, 'x ⊕ y', '#1e293b', 11.5, 700))
  p.push(t(229, 118, 'n1 = (x·y)′', '#64748b', 10.5))
  p.push(t(359, 36, 'n2 = x′ + y', '#64748b', 10.5))
  p.push(t(359, 182, 'n3 = x + y′', '#64748b', 10.5))
  p.push(t(481, 152, 'n4 = (n2·n3)′', '#64748b', 10.5))
  p.push(t(280, 216, 'n4 = ((x′ + y)(x + y′))′ = (x′y′ + xy)′ = x ⊕ y', '#64748b', 11))
  p.push(t(280, 234, '4 NANDs, one gate type — engine-verified on all 4 rows (seat 2.4 census, re-run for this chapter)', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 248" role="img" aria-label="The four-NAND exclusive-OR: n1 is NAND of x and y and branches to both n2, which is NAND of x and n1 reading x prime plus y, and n3, which is NAND of y and n1 reading x plus y prime; the output n4 is NAND of n2 and n3, equal to the complement of x prime y prime plus x y, which is x exclusive-or y; four NAND gates, one gate type, engine-verified on all four rows." font-family="${DLD33C_FONT}">${p.join('')}</svg>`
}

export const blocks33c: Block[] = [
  {
    kind: 'heading',
    text: 'Multilevel circuits: pushing bubbles',
  },
  {
    kind: 'para',
    text: "The two-level laws have one structural precondition, inherited straight from their proofs. The circuit must actually have two levels — a plain row of first-level gates feeding one output gate. Real designs keep violating that precondition. Seat 3.2's five-variable witness was read in layers. The arithmetic blocks of chapter 4 will nest sum and carry logic three and four gates deep. And any expression that mixes a product of a sum with a bare product — like the one this section converts — is multilevel by birth. For these circuits there is no plug-in formula. There is a *craft*, and its name is **bubble pushing**: walking inversions through the diagram gate by gate until every gate wears the same shape. The function never changes during the walk — only the drawing does. And the engine verifies that promise on our pinned witness below, row by row.",
  },
  {
    kind: 'para',
    text: "Here is the witness, chosen by the engine for this seat: $F = x(y + z') + y'z$. Drawn as it arrives, the circuit is a genuinely mixed bag. Two NOT gates manufacture $y'$ and $z'$. An OR gate forms $y + z'$. One AND multiplies that sum by $x$. A second AND forms the product $y'z$. And a final OR sums the two products. Count them: six gates, three gate types — NOT, AND and OR — and a bill of materials to match. A straight two-level conversion is impossible here. Why? Because the first AND's input is a *gate output*, not a literal. The levels are three deep, not two.",
  },
  {
    kind: 'para',
    text: "The conversion begins with an observation of algebra, not of drawing. It is the kind of look-twice move that separates engineers from button-pressers. The second product, $y'z$, is by De Morgan the complement of the sum already sitting on the board: $y'z = (y + z')'$. So both product terms hang from the *same* sum — call it $s = y + z'$ — and the whole function collapses to $F = x \\cdot s + s'$. One NOT, one AND and one OR of the original six gates have just dissolved into an identity. What remains is a shape the NAND law already knows how to handle: a product, and the complement of a signal, both fated to meet inside NAND symbols.",
  },
  {
    kind: 'example',
    title: 'Illustration 3. Bubble-push F = x(y + z′) + y′z to four NANDs',
    steps: [
      "Take the pinned function $F = x(y + z') + y'z$ and the rewrite from the panel above: $s = y + z'$, so $F = x \\cdot s + s'$ with $s' = y'z$.",
      "So, wire the sum first: $g_1 = \\text{NAND}(y, y) = y'$ — a NAND with its two inputs tied together is an inverter, the classic spare-gate trick — and $g_2 = \\text{NAND}(g_1, z) = (y'z)' = y + z' = s$.",
      "Now, form the product branch: $g_3 = \\text{NAND}(x, g_2) = (x \\cdot s)'$, the complemented first product.",
      "Check the output gate with De Morgan: $\\text{OUT} = \\text{NAND}(g_3, g_2) = (g_3 \\cdot g_2)' = g_3' + g_2' = x \\cdot g_2 + g_2'$. The first summand is the product $x(y + z')$. The second is $g_2' = y'z$, the second product delivered *free* as the complement of the sum gate. Every inversion in the net lives inside a NAND's own output bubble; no other bubble exists.",
      "Hence $F$ is realized by exactly 4 NANDs and zero other gate types — the engine simulated this net equal to $F$ on all 8 rows. And the original six-gate, three-type circuit has become a one-type circuit with two gates to spare.",
    ],
    answer: 'F = x(y + z′) + y′z as g1 = NAND(y, y), g2 = NAND(g1, z), g3 = NAND(x, g2), OUT = NAND(g3, g2) — 4 NANDs, zero other types, engine-verified on all 8 rows',
  },
  {
    kind: 'figure',
    caption:
      'The multilevel bubble-push walk in three panels. Panel 1: the original mixed circuit for F = x(y + z′) + y′z — two NOTs, an OR for y + z′, two ANDs, and an output OR: six gates, three types. Panel 2: the rewrite — since y′z = (y + z′)′, both products hang from the single sum s = y + z′, and the circuit shrinks to one OR, one AND and two bubbles. Panel 3: the all-NAND net — g1 = NAND(y, y) = y′, g2 = NAND(g1, z) = y + z′, g3 = NAND(x, g2), OUT = NAND(g3, g2) = x·g2 + g2′ = F: four identical gates, every inversion inside a NAND symbol.',
    svg: dld33BubblePushSvg(),
  },
  {
    kind: 'algorithm',
    title: 'Bubble pushing — converting any circuit to one gate type',
    lines: [
      { code: 'draw: render the circuit from its minimal expression — NOTs, ANDs, ORs and all', note: 'seats 3.1/3.2 already minimized the expression' },
      { code: 'choose: NAND for SOP-shaped circuits, NOR for POS-shaped circuits', note: 'read the polarity the map preferred' },
      { code: 'rewrite: hunt for identities first — a product that is the complement of a sum collapses a whole branch', note: 'the y′z = (y + z′)′ move of Illustration 3' },
      { code: 'push: complement a gate output while moving the inversion inward', note: "(ab)' = a' + b' flips an AND shape to an OR shape as it travels" },
      { code: 'pair: every bubble you create must meet another bubble', note: 'an output bubble feeds the next gate’s input bubble' },
      { code: 'cancel: two bubbles on one wire annihilate — insert pairs freely', note: 'double inversion is the identity' },
      { code: 'finish: no unpaired bubble may face the outside world', note: 'input-side bubbles are complemented literals; an output-side bubble complements the function' },
    ],
    note: 'One gate type survives: NAND for sum-of-products shapes, NOR for product-of-sums shapes. The function never changes — only the drawing does.',
  },
  {
    kind: 'para',
    text: "Two honest remarks keep this craft in proportion. First, bubble pushing is not always a *shrink*. On some circuits the all-NAND form needs a gate or two more than the mixed original. Why? Inversions that arrived free (as wire bubbles) sometimes must be materialized as tied-input NANDs, exactly as $g_1$ materialized $y'$. The economics that justifies the walk is the *type* count — one part number — not the gate count. In the flagship witness we were lucky enough to win on both: 4 NANDs against 6 gates of 3 types. Second, the discipline of the algorithm's last line is where every mark is lost and every board is misbuilt. An unpaired bubble at an input quietly complements a literal. An unpaired bubble at the output quietly complements the function. Neither error shows up until the truth table is checked. The engine checked ours — all 8 rows. That is the standard your own work should meet.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Moving a bubble changes the gate it sits on',
    text: "A bubble is not luggage you can slide along a wire for free. Pushing an inversion *through* a gate flips the gate's shape. Through an AND it emerges from an OR (De Morgan). Through an OR it emerges from an AND. Through a NOT it vanishes entirely. Students who move bubbles while keeping shapes unchanged are silently redesigning the circuit at every step. So move a bubble, flip the shape — the two moves are one move.",
  },
  {
    kind: 'heading',
    text: 'The four-NAND XOR, revisited',
  },
  {
    kind: 'para',
    text: "Seat 2.4's universality census made a specific promise on its way to proving NAND universal. The exclusive-OR — the least NAND-like function imaginable, the one that outputs 1 exactly when its inputs *disagree* — is reachable with just four NAND gates. This chapter's engine re-verified that promise on all 4 rows. And now that you can read the language natively, the construction deserves a second look. The net: $n_1 = \\text{NAND}(x, y) = (xy)'$; then $n_2 = \\text{NAND}(x, n_1) = (x \\cdot (xy)')' = (xy')' = x' + y$, and dually $n_3 = \\text{NAND}(y, n_1) = x + y'$; finally $n_4 = \\text{NAND}(n_2, n_3) = \\big((x' + y)(x + y')\\big)' = (x'y' + xy)' = x \\oplus y$. Every intermediate signal is a complemented product or a sum of complements. The net is De Morgan all the way down — which is precisely why NANDs suffice.",
  },
  {
    kind: 'para',
    text: "The callback matters for more than sentiment. Exclusive-OR is the load-bearing gate of digital arithmetic. The sum bit of a half adder is $x \\oplus y$. The parity generators of chapter 1's error-detection codes are trees of it. The comparators of chapter 4 are built from its complement. So a design shop that has standardized on NAND loses nothing. Four packages build the parity gate. The tied-input trick builds any inverter. And the two-level laws build every minimal SOP and POS the map method can produce. Universality, it turns out, is not a theoretical nicety. It is a purchasing policy.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One part number, whole subsystems',
    text: "Tally what this seat has made reachable from NAND packages alone: every two-level SOP (the NAND law), every inverter (tied inputs), the exclusive-OR (four gates), and — by the NOR dual, if your family is NOR-based — every two-level POS. Between them and the multilevel push, the only circuits left over are those whose *speed* demands native AND-OR silicon. That is a different constraint with a different price tag. Logical reachability was settled in seat 2.4. This seat settled the practical question of what it costs.",
  },
  {
    kind: 'heading',
    text: 'The implementation ladder',
  },
  {
    kind: 'para',
    text: "Stand back, and the chapter's structure becomes a ladder with rungs in a fixed order. Rung one: *minimize*. Seat 3.1 grouped the 1s of two- and three-variable maps. Seat 3.2 extended the craft to four and five variables, and to the zeros for products of sums. Rung two: *re-wire*. This seat converted the minimal forms to one gate type, priced the package families, and pushed bubbles through everything multilevel. The order is not negotiable, because each rung consumes the output of the one below. Converting an *unminimized* expression merely builds a larger all-NAND circuit. The history of the 7400 era is full of boards that paid for exactly that mistake. Minimize first, then re-wire — the algebra shrinks the problem before the silicon prices it.",
  },
  {
    kind: 'para',
    text: "The cost model that runs the whole ladder deserves one clean statement, because the GATE examination and the engineering desk share it. **Literals are input pins** — every literal in the expression is a wire that must arrive at a gate, complemented or plain. **Gates are packages** — every term is a gate, and every level is a row of them. **Types are part numbers** — every distinct gate behaviour on the board is a line on the purchase order and a slot in the test fixture. The map method minimizes the first two counts. This seat's conversions collapse the third to one. And the AOI and OAI packages show the industry pre-packaging the whole ladder's answer for its favourite functions. When an exam question asks 'the minimum number of NAND gates required to realize…', it is walking you up this ladder and charging you for the view from each rung.",
  },
  {
    kind: 'para',
    text: "One rung remains, and it is the next seat's. The map method — for all its power — is an eye method. It relies on a human seeing the biggest legal groups, and it scales badly past five variables. Seat 3.4 does two things about that. It introduces **don't-care conditions**: the input combinations that cannot occur (BCD and excess-3 codes from seat 1.6 are the canonical suppliers). Those rows may be spent as 1s or 0s, whichever shrinks the cover. The engine's own census shows a BCD detector dropping from 9 literals to 5 when its six never-occur rows are spent. And it builds the **tabulation method** of Quine and McCluskey, which rediscovers prime implicants and essential ones by systematic pairing instead of by sight — and therefore runs on a machine. The handshake between algebra and silicon that this seat completed becomes, in the next, a handshake between mathematics and automation.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The seat in one sentence',
    text: "Minimize in the polarity the map prefers, then convert: sums of products go NAND-NAND, products of sums go NOR-NOR, packaged complements go AOI or OAI, and everything multilevel goes by bubble pushing — one gate type on the board, the same truth table in the socket.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'two-level implementation', def: 'a circuit where every input signal passes through at most two gates before reaching the output — the fastest shape a Boolean function can wear.' },
      { term: 'AND-OR structure', def: 'a level of AND gates feeding one OR gate — the natural circuit for a sum of products, convertible wholesale to NAND-NAND.' },
      { term: 'OR-AND structure', def: 'a level of OR gates feeding one AND gate — the natural circuit for a product of sums, convertible wholesale to NOR-NOR.' },
      { term: 'two-level NAND law', def: 'the identity F = AB + CD = ((AB)′·(CD)′)′: an AND-OR circuit and its NAND-NAND twin compute one function.' },
      { term: 'two-level NOR law', def: 'the dual identity F = (A + B)(C + D) = ((A + B)′ + (C + D)′)′: an OR-AND circuit and its NOR-NOR twin compute one function.' },
      { term: 'alternate graphic symbol', def: 'the second standard portrait of an inverting gate: a NAND may be drawn as an OR shape with input bubbles, a NOR as an AND shape with input bubbles — De Morgan as a drawing rule.' },
      { term: 'bubble-to-bubble reading', def: 'the drawing discipline in which an output bubble feeds an input bubble, the pair cancels, and the eye follows the unbroken logical signal through all-inverting hardware.' },
      { term: 'AND-OR-INVERT (AOI)', def: 'a single package computing (xy + zw)′ — a level of ANDs, an OR, and an output inversion; the De Morgan factorization (x′ + y′)(z′ + w′) sold as silicon.' },
      { term: 'OR-AND-INVERT (OAI)', def: 'the dual package computing ((x + y)(z + w))′ — a level of ORs, an AND, and an output inversion.' },
      { term: 'bubble pushing', def: 'the gate-by-gate procedure for converting a multilevel circuit to one gate type: move inversions inward, flipping gate shapes as they pass, pairing and cancelling bubbles, leaving none unpaired at the boundary.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The two-level law converts the AND-OR circuit for F = AB + CD to NAND-NAND. What replaces the output OR gate?',
        options: [
          'A NOR gate — an OR shape with an output bubble, computing a complemented sum',
          'A NAND gate whose inputs are the outputs of the two first-level NANDs',
          'An AND gate followed by a separate NOT gate',
          'A NOR gate, because a sum of products is POS-shaped and the dual law applies',
          'Two NAND gates in series, cascaded after the first level',
        ],
        answer: 1,
        explain: "The law reads $F = AB + CD = \\big((AB)'(CD)'\\big)'$: the output stage is a single NAND over the two first-level NAND outputs — option 1. Option 0's NOR would compute $\\big((AB)' + (CD)'\\big)' = AB \\cdot CD$, a product rather than the wanted sum. Option 2 inserts a gate the law does not need — the inversion already lives inside the NAND's own output bubble. Option 3 invokes the dual law on an SOP-shaped function; the NOR law belongs to products of sums. Option 4's cascade strings gates where two levels suffice and never combines the two products at once.",
      },
      {
        q: 'A data sheet draws a gate as an OR shape with a bubble on each input and no bubble on the output. What single gate is it, and what does it compute?',
        options: [
          'A NOR — it computes (a + b)′',
          'An AND — it computes a·b',
          'An exclusive-OR — it computes a ⊕ b',
          'Two separate NOT gates, one per input wire',
          'A NAND — the OR shape with input bubbles is its alternate portrait, computing a′ + b′ = (ab)′',
        ],
        answer: 4,
        explain: "By De Morgan $(ab)' = a' + b'$: the bubbles complement the arriving inputs, the OR shape sums the complements, and the package computes the NAND function — option 4, the alternate graphic symbol. Option 0 misplaces the inversion: a NOR wears one bubble, on its output, never one on each input. Option 1 forgets that the bubbles invert before anything else — a plain AND wears no bubbles at all. Option 2 invents a parity function no single static shape draws this way. Option 3 splits the package in two: one OR-ed output wire leaves it, so the drawing is one gate, not a pair of inverters.",
      },
      {
        q: 'The AOI gate computes F = (xy + zw)′. The engine’s minimum SOP of its 1s costs 8 literals. Why does the package cost so much less than that reading suggests?',
        options: [
          'The census is wrong — a cheaper SOP of the 1s exists and the engine missed it',
          'The package exploits don’t-care conditions to skip four minterms',
          'The 1s and 0s were swapped before minimizing',
          'De Morgan factors the same function as (x′ + y′)(z′ + w′) — 4 literals — and the AOI wires exactly that factorization',
          'The package hides four internal NOT gates that the literal count excludes',
        ],
        answer: 3,
        explain: "Option 3 is the pinned fact: $(xy + zw)' = (x' + y')(z' + w')$ by De Morgan — four literals — and the package's internal AND-OR-plus-output-bubble is precisely that wiring. Option 0 fails because the engine census is exhaustive: all four quads are essential (m5, m6, m9 and m10 each force one), so no cheaper SOP of those 1s exists. Option 1 fails because all 16 minterms are specified — nine 1s, seven 0s, no don't-cares in sight; those arrive in seat 3.4. Option 2 would minimize the complement rather than the function. Option 4 fails because the package needs no hidden inverters: its inputs arrive uncomplemented, and the economy is algebraic factoring, not concealed hardware.",
      },
      {
        q: 'In the NAND-only realization of F = x(y + z′) + y′z, the first two gates are g1 = NAND(y, y) and g2 = NAND(g1, z). What does g2 output?',
        options: [
          '(y + z′)′',
          'y′·z',
          'y + z′',
          'y·z′',
          'x·(y + z′)',
        ],
        answer: 2,
        explain: "Gate g1 ties both inputs to y, so $g_1 = (y \\cdot y)' = y'$; then $g_2 = (y' \\cdot z)' = y + z'$ by De Morgan — option 2, the sum the whole net hangs from. Option 0 inverts that sum: it is $g_2'$, and it reappears later as the free second product $y'z$ at the output gate. Option 1 is the product inside g2 before its output inversion. Option 3 swaps which literal carries the prime — that would be a NAND of y with z′, a different gate feeding a different function. Option 4 names the product formed by the *next* gate, $g_3 = \\text{NAND}(x, g_2)$, not g2's own output.",
      },
      {
        q: 'A controller spec arrives as the product of sums G = (x + y′)(x′ + z). The cheapest one-gate-type wiring is —',
        options: [
          'Two 2-input NORs feeding one 2-input NOR — the NOR-NOR dual of the NAND law',
          'Two 2-input NANDs feeding one NAND — the same law applied unchanged',
          'An AND-OR circuit, because a product of sums is SOP-shaped',
          'A NOR followed by a NAND, mixing families for speed',
          'Impossible — a product of sums cannot be built from a single gate type',
        ],
        answer: 0,
        explain: "Option 0 is this lesson's engine-pinned witness: $(A + B)(C + D) = \\big((A + B)' + (C + D)'\\big)'$, so each sum becomes a NOR (input bubbles supply x′ and y′) and the output stage is a NOR — the net simulates equal to G on all 8 rows. Option 1 applies the SOP law to a POS function; NAND-NAND computes sums of products and would need a re-factorization first. Option 2 inverts the shape — a product of sums is OR-AND, exactly the structure the NOR law converts. Option 3 abandons the one-type economics for no gain; the two-level laws already reach the minimum gate count. Option 4 is false by seat 2.4's universality census — every function is one-gate-type reachable, POS functions via the dual law.",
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
            q: "Draw the NAND-NAND wiring for the cover P net $F = xy' + x'z + yz$ — seat 3.1's witness $G = \\Sigma(1, 3, 4, 5, 7)$ — and give its census.",
            solution: [
              "Take the expression: three 2-literal products, $xy'$, $x'z$ and $yz$ — so the first level is three two-input NAND gates, one per product, and the output stage is one three-input NAND.",
              "So, place the complemented literals: $x'$ feeds the second gate and $y'$ the first, each arriving as a bubble on its wire; $z$ appears only uncomplemented, so no bubble rides a $z$ wire.",
              "Check the census against the engine: 2 NOT (input bubbles) + 3 two-input NAND + 1 three-input NAND — exactly the engine's census line for this net.",
              "Hence the net simulates equal to $xy' + x'z + yz$, that is to $G = \\Sigma(1, 3, 4, 5, 7)$, on all 8 rows — one gate type, four packages.",
            ],
            answer: '2 input bubbles (x′, y′) + 3 two-input NANDs + 1 three-input NAND — equal to G on all 8 rows',
          },
          {
            q: 'A data sheet shows a gate drawn as an OR shape with a bubble on each input and no output bubble. Which single gate is this, what does it compute, and which identity licenses the drawing?',
            solution: [
              'Take the drawing: input wires a and b each pass through a bubble, becoming $a\u2032$ and $b\u2032$ inside, and an OR shape sums them — the gate computes $a\u2032 + b\u2032$.',
              'So, apply De Morgan: $a\u2032 + b\u2032 = (ab)\u2032$ — the complement of a product — which is the NAND function.',
              'Check against the pinned census: the engine verifies $(ab)\u2032 = a\u2032 + b\u2032$ on all 4 rows, so both portraits compute one truth table.',
              'Hence the package is a two-input NAND drawn in its alternate graphic symbol — the very portrait this lesson uses for output stages so that bubbles pair.',
            ],
            answer: 'a two-input NAND — it computes (ab)′ = a′ + b′, engine-verified on all 4 rows',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Re-wire seat 3.2's POS winner $H = (x + y)(z + w')$ as a NOR-NOR circuit, draw it with the output stage in its alternate portrait, and give the census.",
            solution: [
              "Take H — engine-pinned on all 16 rows with 1s at $\\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$ — and its OR-AND circuit: OR(x, y), OR(z, w') with $w$ through an input bubble, then one AND.",
              "So, apply the dual law: the first-level NORs compute $(x + y)'$ and $(z + w')'$, and the output NOR delivers $\\big((x + y)' + (z + w')'\\big)' = (x + y)(z + w') = H$.",
              "Now, draw the output stage in its alternate portrait — an AND shape with a bubble on each input — so its bubbles pair with the first-level output bubbles and the diagram reads like the OR-AND original.",
              "Check the census: 1 input bubble (w') + 3 two-input NORs — one gate type, one part number. The conversion law itself is engine-verified on the sibling witness $G = (x + y')(x' + z)$ on all 8 rows.",
            ],
            answer: '3 two-input NORs + 1 input bubble (w′) — all-NOR; H pinned on all 16 rows',
            figures: [
              {
                caption:
                  'The NOR-NOR wiring of H = (x + y)(z + w′). Above: the OR-AND circuit — two ORs and an AND, with w arriving through an input bubble. Below: the NOR-NOR twin — two NORs feeding an output NOR drawn as an AND shape with input bubbles; each first-level output bubble pairs with an output-stage input bubble and cancels, so the eye reads (x + y) and (z + w′) flowing into an AND.',
                svg: dld33NorNorSvg(),
              },
            ],
          },
          {
            q: "An AOI gate computes $F = (xy + zw)'$. Write the engine's minimum SOP of the 1s, prove all four quads essential, and price the form the package actually wires.",
            solution: [
              'Take the census: F is 1 at $\\Sigma(0, 1, 2, 4, 5, 6, 8, 9, 10)$ and 0 at $\\{3, 7, 11, 12, 13, 14, 15\\}$ — engine-pinned on all 16 rows.',
              'So, read the four quads: $x\u2032z\u2032 = \\Sigma(0, 1, 4, 5)$, $x\u2032w\u2032 = \\Sigma(0, 2, 4, 6)$, $y\u2032z\u2032 = \\Sigma(0, 1, 8, 9)$ and $y\u2032w\u2032 = \\Sigma(0, 2, 8, 10)$ — the minimum SOP is $x\u2032z\u2032 + x\u2032w\u2032 + y\u2032z\u2032 + y\u2032w\u2032$, eight literals.',
              'Now, prove essentiality: m5 lies in no quad but $x\u2032z\u2032$; m6 in none but $x\u2032w\u2032$; m9 in none but $y\u2032z\u2032$; m10 in none but $y\u2032w\u2032$ — four private minterms, four forced quads, with m0 legally covered by all four at once.',
              'Check the package form: De Morgan factors F as $(x\u2032 + y\u2032)(z\u2032 + w\u2032)$ — four literals — and the AOI wires exactly that: two ANDs form xy and zw (each the NOR of complemented literals with its bubbles absorbed), and the output stage NORs them.',
              'Hence the SOP wall costs 8 literals, 8 input bubbles, 4 ANDs and a 4-input OR, while the package costs 4 inputs, 2 ANDs, 1 OR and 1 output bubble — same truth table, half the literals, none of the bubbles.',
            ],
            answer: 'minimum SOP x′z′ + x′w′ + y′z′ + y′w′ (8 literals, all four quads essential); package form (x′ + y′)(z′ + w′) — 4 literals',
            figures: [
              {
                caption:
                  'The AOI re-wire. Left: the honest SOP-of-1s build — four two-input ANDs, every input complemented through a bubble (eight bubbles), feeding a four-input OR. Right: the AOI package — two ANDs and an OR with a single output bubble, four uncomplemented inputs, wiring the factored form (x′ + y′)(z′ + w′). Both circuits realize F = (xy + zw)′.',
                svg: dld33AoiRewireSvg(),
              },
            ],
          },
          {
            q: "Redraw the output stage of Illustration 1's flagship net in its alternate graphic symbol and read the circuit aloud.",
            solution: [
              "Take the flagship net: three two-input NANDs — fed $x'$ and $y'$, then $y$ and $z'$, then $x$ and $z$, through their input bubbles — feeding one three-input NAND.",
              'So, redraw only the output stage: a three-input NAND is equally an OR shape with a bubble on each input; leave the first level untouched.',
              'Now, watch the pairs form: each first-level output bubble faces one output-stage input bubble — three pairs, three cancellations.',
              "Hence the circuit reads aloud: $x'y'$ flows in the first wire, $yz'$ in the second, $xz$ in the third, an OR shape sums them — $F = x'y' + yz' + xz$, the algebra visible again through the all-NAND hardware.",
            ],
            answer: 'the output stage becomes an OR shape with three input bubbles; the pairs cancel and the net reads x′y′ + yz′ + xz',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Reconstruct seat 2.4's four-NAND XOR, verify each gate's reading, and state the census.",
            solution: [
              'Take the net: $n_1 = \\text{NAND}(x, y) = (xy)\u2032$; $n_2 = \\text{NAND}(x, n_1)$; $n_3 = \\text{NAND}(y, n_1)$; $n_4 = \\text{NAND}(n_2, n_3)$.',
              'So, expand the middle gates: $n_2 = (x \\cdot (xy)\u2032)\u2032 = (xy\u2032)\u2032 = x\u2032 + y$, and dually $n_3 = (y \\cdot (xy)\u2032)\u2032 = x + y\u2032$.',
              'Now, the output: $n_4 = \\big((x\u2032 + y)(x + y\u2032)\\big)\u2032 = (x\u2032y\u2032 + xy)\u2032$ — the complement of the XNOR pattern, which is $x \\oplus y$.',
              'Check: 4 NANDs, one gate type, and the engine re-verified this net equal to XOR on all 4 rows for this chapter.',
              'Hence the parity family is all-NAND reachable, exactly as seat 2.4\u2032s universality census promised — one part number builds parity trees, adders and comparators alike.',
            ],
            answer: 'x ⊕ y from n1 = NAND(x, y), n2 = NAND(x, n1), n3 = NAND(y, n1), n4 = NAND(n2, n3) — 4 NANDs, engine-verified on all 4 rows',
            figures: [
              {
                caption:
                  'The four-NAND XOR: n1 = NAND(x, y) branches to both n2 = NAND(x, n1) = x′ + y and n3 = NAND(y, n1) = x + y′; the output n4 = NAND(n2, n3) = (x′y′ + xy)′ = x ⊕ y. Four NAND gates, one gate type, engine-verified on all 4 rows.',
                svg: dld33XorSvg(),
              },
            ],
          },
          {
            q: "Your minimized SOP from seat 3.1 is the cyclic cover A = x′y′ + yz′ + xz. Price the direct AND-OR realization against the NAND-NAND realization: gate count, gate types and input bubbles.",
            solution: [
              "Take the AND-OR build: three two-input ANDs — with input bubbles for $x'$, $y'$ and $z'$ — feeding one three-input OR: 4 gates, 3 gate types counting the bubbles' inverting function, 3 input bubbles.",
              'So, convert with the two-level law: three two-input NANDs and one three-input NAND, the same 3 input bubbles riding the same wires.',
              'Check the counts: 4 gates either way, 3 input bubbles either way — the conversion changes the type count, not the gate count and not the truth table.',
              'Hence the NAND-NAND net wins on the bill of materials — one logic behaviour to stock — while the engine simulated both nets equal to F on all 8 rows.',
            ],
            answer: 'AND-OR: 4 gates, 3 types, 3 bubbles; NAND-NAND: 4 gates, 1 type, 3 bubbles — same function, one part number',
          },
        ],
      },
    ],
  },
]

export const lesson33: Lesson = {
  id: 'dld-nand-nor-implementation',
  number: '3.3',
  title: 'NAND and NOR Implementation',
  concepts: ['two-level AND-OR to NAND-NAND', 'De Morgan as a wiring diagram', 'the alternate graphic symbol', 'bubble-to-bubble reading', 'OR-AND to NOR-NOR', 'AND-OR-INVERT and OR-AND-INVERT forms', 'multilevel bubble pushing', 'why NAND and NOR rule the silicon'],
  objectives: ['convert any two-level AND-OR circuit to NAND-NAND and OR-AND to NOR-NOR', 'draw and read the alternate gate symbols', 'push bubbles through a multilevel circuit to a one-gate-type realization', 'price implementations by gate count and literal count'],
  prerequisites: ['dld-map-method-two-three-vars', 'dld-gate-census-ic-families'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks33a, ...blocks33b, ...blocks33c],
}

// ==================== seat 3.4 — part-dld34-a.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 3.4 — Don't-Cares and the Tabulation Method                   */
/* part a: SVG builders + first third (incompletely specified         */
/* functions; the BCD flagship priced twice)                          */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

export function dld34BcdDcMapSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed',
    SUC = '#059669', WAR = '#d97706'
  const rows = ['00', '01', '11', '10']
  const cols = ['00', '01', '11', '10']
  const cw = 38, ch = 36
  const gx = 44, gy = 42
  const gw = 4 * cw, gh = 4 * ch
  const midOf = (r: number, c: number) => parseInt(rows[r] + cols[c], 2)

  const panel = (
    px: number,
    title: string,
    sub: string,
    val: (m: number) => string,
    groups: { r0: number; r1: number; c0: number; c1: number; color: string; inset: number }[],
    legend: { color: string; label: string }[],
    price1: string,
    price2: string,
  ): string => {
    const o: string[] = []
    o.push(`<g transform="translate(${px},44)">`)
    o.push(`<text x="0" y="0" font-size="13" font-weight="600" fill="${INK}" ${halo}>${title}</text>`)
    o.push(`<text x="0" y="17" font-size="12" fill="${MUT}" ${halo}>${sub}</text>`)
    for (let c = 0; c < 4; c++)
      o.push(`<text x="${gx + c * cw + cw / 2}" y="${gy - 8}" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>${cols[c]}</text>`)
    o.push(`<text x="${gx + gw + 8}" y="${gy - 8}" font-size="12" fill="${MUT}" ${halo}>B1B0</text>`)
    for (let r = 0; r < 4; r++)
      o.push(`<text x="${gx - 8}" y="${gy + r * ch + ch / 2 + 4}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>${rows[r]}</text>`)
    o.push(`<text x="${gx - 8}" y="${gy - 8}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>B3B2</text>`)
    // geometry first (cell rects, grid frame, group outlines), THEN the cell
    // labels — the house halo law lets the minterm id and value interrupt
    // every outline painted beneath them instead of being cut by it
    const cellTexts: string[] = []
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const m = midOf(r, c)
        const x = gx + c * cw, y = gy + r * ch
        const v = val(m)
        o.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${MUT}" stroke-width="1"/>`)
        cellTexts.push(`<text x="${x + 4}" y="${y + 15}" font-size="12" fill="${v === '1' ? INK : MUT}" ${halo}>${m}</text>`)
        const vf = v === '1' ? INK : v === 'X' ? WAR : MUT
        const vw = v === '0' ? '400' : '700'
        cellTexts.push(`<text x="${x + cw / 2}" y="${y + 30}" font-size="14" font-weight="${vw}" fill="${vf}" text-anchor="middle" ${halo}>${v}</text>`)
      }
    o.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
    for (const g of groups) {
      const x = gx + g.c0 * cw + g.inset, y = gy + g.r0 * ch + g.inset
      const w = (g.c1 - g.c0 + 1) * cw - 2 * g.inset, h = (g.r1 - g.r0 + 1) * ch - 2 * g.inset
      o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="none" stroke="${g.color}" stroke-width="2"/>`)
    }
    o.push(...cellTexts)
    let lx = 0
    const ly = gy + gh + 26
    for (const it of legend) {
      o.push(`<rect x="${lx}" y="${ly - 9}" width="10" height="10" rx="2" fill="${it.color}" fill-opacity="0.18" stroke="${it.color}" stroke-width="1.5"/>`)
      o.push(`<text x="${lx + 16}" y="${ly}" font-size="12" fill="${INK}" ${halo}>${it.label}</text>`)
      lx += 16 + it.label.length * 6.8 + 14
    }
    o.push(`<text x="0" y="${ly + 24}" font-size="13" font-weight="600" fill="${INK}" ${halo}>${price1}</text>`)
    o.push(`<text x="0" y="${ly + 42}" font-size="12" fill="${MUT}" ${halo}>${price2}</text>`)
    o.push('</g>')
    return o.join('\n')
  }

  const leftVal = (m: number) => (m >= 5 && m <= 9 ? '1' : '0')
  const rightVal = (m: number) => (m >= 5 && m <= 9 ? '1' : m >= 10 ? 'X' : '0')

  const left = panel(
    28,
    "X's refused — the pure function",
    'the six unused words read as 0',
    leftVal,
    [
      { r0: 1, r1: 1, c0: 1, c1: 2, color: WAR, inset: 3 },
      { r0: 1, r1: 1, c0: 2, c1: 3, color: AC2, inset: 7 },
      { r0: 3, r1: 3, c0: 0, c1: 1, color: ACC, inset: 3 },
    ],
    [
      { color: WAR, label: "x'yw" },
      { color: AC2, label: "x'yz" },
      { color: ACC, label: "xy'z'" },
    ],
    '3 pairs · 9 literals',
    'the answer on rows 10–15 is a hard 0',
  )
  const right = panel(
    304,
    "X's spent as 1s — the dc budget",
    'the same six words read as X',
    rightVal,
    [
      { r0: 2, r1: 3, c0: 0, c1: 3, color: ACC, inset: -3 },
      { r0: 1, r1: 2, c0: 2, c1: 3, color: AC2, inset: 4 },
      { r0: 1, r1: 2, c0: 1, c1: 2, color: SUC, inset: 8 },
    ],
    [
      { color: ACC, label: 'B3 (octet)' },
      { color: AC2, label: 'B2B1' },
      { color: SUC, label: 'B2B0' },
    ],
    '1 octet + 2 quads · 5 literals',
    'the six Xs saved 4 literals',
  )

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" role="img" aria-label="Two four-variable Karnaugh maps of the BCD greater-than-4 detector F = Sigma(5,6,7,8,9). Left map: the six unused code words 10 through 15 forced to 0, covered by the three pairs x'yw, x'yz and xy'z' totalling 9 literals. Right map: the same six cells marked X and spent as 1s, with the octet B3 spanning rows B3B2 = 11 and 10 plus the quads B2B1 and B2B0, totalling 5 literals." font-family="${F}">
${left}
${right}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 3.4 — part a: incompletely specified functions; the         */
/* BCD flagship priced twice                                          */
/* ------------------------------------------------------------------ */

export const blocks34a: Block[] = [
  { kind: 'heading', text: 'Missing Answers: Incompletely Specified Functions' },

  {
    kind: 'para',
    text: "Play a tiny game first. A teacher asks a question at every seat in a room, and every seat must answer — 0 or 1. Every function minimized so far in this unit worked like that room: for each of the $2^n$ input combinations the specification demanded a definite answer, and the map method of lessons 3.1 and 3.2 charged us honestly for every answer. But real specifications are rarely so generous. A decimal digit stored in four bits as BCD — lesson 1.6's code — fills only ten of the sixteen seats. The other six, 1010 through 1111, never reach the circuit at all, because no working counter, keypad or register will ever emit them. If such a word arrives anyway, the system around us has already failed, and no output we choose there can make the failure worse. So the specification stays silent on those six rows. What may we do there? Almost anything — and this lesson is about **spending** that silence wisely. Silence, it turns out, carries a price tag. The price is paid in literals. (A literal is one written variable, plain or complemented.)",
  },

  {
    kind: 'para',
    text: "Now some seats in the room get no question at all. The sheet just says: answer 0 or answer 1 — you choose, free. A function with such rows is called an **incompletely specified function**, and each free row is a **don't-care condition**. The bookkeeping extends the Σ-notation of lesson 2.3 with a third list: we write $F = \\Sigma(5,6,7,8,9) + d(10,11,12,13,14,15)$ to say three things. The answer must be 1 at the minterms of the Σ-list. It must be 0 at every minterm in neither list. And it is free at the minterms of the **d-list**. On the Karnaugh map a don't-care is written X. That X is genuine purchasing power: read it as 1 and a group may grow across it; read it as 0 and the map may ignore it — whichever is cheaper. This lesson first prices that freedom on a real BCD circuit. Then it builds the algorithm — the **tabulation method** of Quine and McCluskey — that turns map-reading into table-work a machine can perform at variable counts no human eye could survive.",
  },

  {
    kind: 'terms',
    items: [
      {
        term: 'incompletely specified function',
        def: "a function whose specification leaves at least one input combination without a required answer; the designer may write 0 or 1 there, and the pick is a design decision, not an error.",
      },
      {
        term: "don't-care condition",
        def: "an input combination for which nobody demands an output value; don't-cares are collected in the d-list and drawn as X on the map.",
      },
      {
        term: 'd-list',
        def: "the list $d(\\dots)$ written after a Σ-list, naming the minterms where the answer is free; for a four-bit decimal code it is exactly that code's never-occur set.",
      },
      {
        term: 'never-occur set',
        def: 'the combinations an encoding or an interface cannot produce. For any four-bit code of the ten digits, exactly six of the sixteen words are like this.',
      },
      {
        term: 'spending',
        def: "the designer's decision at each X: spent as 1 (taken inside some group) or as 0 (left outside every group). In the shipped circuit each X receives exactly one of the two values.",
      },
      {
        term: 'prime implicant',
        def: 'a product of literals that covers only 1s and Xs, and that no legal product of fewer literals contains. These are the maximal groups of lessons 3.1 and 3.2, now defined without geometry.',
      },
      {
        term: 'essential prime implicant',
        def: 'a prime implicant that is the only cover of some specified 1. In chart language: the only cross in some column.',
      },
      {
        term: 'prime implicant chart',
        def: 'the stage-II table of the tabulation method. One row per prime implicant, one column per specified 1-minterm, and a cross wherever the row covers the column.',
      },
      {
        term: 'tabulation method',
        def: 'the Quine–McCluskey algorithm. Stage I generates every prime implicant by systematic combination of minterms. Stage II selects a minimum cover from the chart.',
      },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: "The don't-care contract",
    text: "At a don't-care row you may answer 0 or 1, and the cheaper answer wins. At every specified row the answer is fixed: 1 where the Σ-list says so, 0 where neither list mentions the row. A cover is graded only on the specified rows — the engine behind this chapter verifies every shipped form on exactly those rows — and inside those rows the ordinary laws of chapter 2 and chapter 3 apply unchanged. The contract carries one clause the map must respect at all times: an X may enlarge a group, but no group may lean on an X — you may cover a don't-care, never require one. In five-year-old words: a free row is a spare chair. You may pull it up to your table, and the group gets bigger. You may leave it where it is. But your answer may never sit on a spare chair alone — a group must hold at least one real, specified 1.",
  },

  {
    kind: 'formula',
    name: 'The d-list notation',
    latex: "F = \\Sigma(5,6,7,8,9) + d(10,11,12,13,14,15)",
    note: "How to read it: answer 1 at the minterms 5 through 9. Answer 0 at every minterm in neither list — here 0 through 4. Answer as you please at 10 through 15. The d-list is the third column of the minterm bookkeeping of lesson 2.3.",
  },

  {
    kind: 'list',
    items: [
      "Unused code words. A four-bit code for the ten digits must waste six words — BCD never emits 10 through 15 — and each code wastes a different six. The census is tabulated later in this lesson.",
      "Signals that cannot co-occur. Suppose the wiring promises that one line is 0 whenever another is 1. Then the combinations claiming otherwise never occur, and the map may treat them as X.",
      "Outputs nobody reads. In Computer Organization you will meet a control unit whose unused opcodes trigger no micro-operations. Whatever a decoder emits there, no downstream block is listening. That is a don't-care on the output side of the spec.",
    ],
  },

  {
    kind: 'para',
    text: "All three sources share one shape: a promise, made outside the Boolean function, that certain inputs or certain outputs will never matter. That is why the d-list is a property of the system and not of the algebra. Chapter 2's theorems never mention it. An algebraist handed only the Σ-list could not even detect it. The designer reads the d-list out of the specification, carries it to the map or to the tabulation, and spends it. Our spending ground for the first half of this lesson is the most classical of the three sources: the six wasted words of BCD, which returned from chapter 1 exactly so that chapter 3 could cash them.",
  },

  { kind: 'heading', text: 'The BCD Flagship: What the Freedom Costs' },

  {
    kind: 'para',
    text: "Meet the flagship. It is a threshold detector — a tiny flag-raiser. A BCD digit arrives on the inputs $B_3B_2B_1B_0$; we also call them $x\\,y\\,z\\,w$ when the algebra wants to be compact, with $B_3 = x$ the most significant bit. The circuit must raise its flag exactly when the digit exceeds 4. Digits 5 through 9 force $F = 1$. Digits 0 through 4 force $F = 0$. And the six unused words 10 through 15 are free. In the notation just introduced, the whole specification is $F = \\Sigma(5,6,7,8,9) + d(10,11,12,13,14,15)$. The table below walks the ten live digits. It is the specification — and, at the same time, the complete set of rows on which any answer we ship will be graded.",
  },

  {
    kind: 'table',
    caption: 'The BCD threshold detector: the ten specified digits',
    head: ['Digit', '$B_3B_2B_1B_0$', 'Minterm', 'F (digit > 4)'],
    rows: [
      ['0', '0000', '$m_0$', '0'],
      ['1', '0001', '$m_1$', '0'],
      ['2', '0010', '$m_2$', '0'],
      ['3', '0011', '$m_3$', '0'],
      ['4', '0100', '$m_4$', '0'],
      ['5', '0101', '$m_5$', '1'],
      ['6', '0110', '$m_6$', '1'],
      ['7', '0111', '$m_7$', '1'],
      ['8', '1000', '$m_8$', '1'],
      ['9', '1001', '$m_9$', '1'],
    ],
  },

  {
    kind: 'para',
    text: "First price the circuit with the freedom refused. Say the six unused words must all be 0. Then the function becomes the pure $F = \\Sigma(5,6,7,8,9)$ — sixteen specified rows, not an X in sight. The engine's minimum over all 16 rows is the three-pair sum below. The 1s at 5 and 7 share the pair $x'yw$. The 1s at 6 and 7 share $x'yz$. The 1s at 8 and 9 share $xy'z'$. That is three gate terms of three literals each — 9 literals in all. Why so stubborn? Look at the geometry. Cells 10 through 15 are fenced off as 0s. No group can grow past a pair, because every enlargement would step on a fencepost.",
  },

  {
    kind: 'equation',
    latex: "F = x'yw + x'yz + xy'z'",
    note: "The pure minimum of $\\Sigma(5,6,7,8,9)$, engine-verified on all 16 rows. Three terms of three literals — 9 literals in all. The pairs cover {5, 7}, {6, 7} and {8, 9}.",
  },

  {
    kind: 'para',
    text: "Now spend the freedom. Mark cells 10 through 15 with X and reread the same map. The four Xs of row $B_3B_2 = 11$ lie directly beneath the row holding 5, 6 and 7. The two Xs of row $B_3B_2 = 10$ sit beside the 1s 8 and 9. So the pairs can grow. The pair {5, 7} grows into the quad $B_2B_0 = \\{5,7,13,15\\}$ — a quad is a group of four. The pair {6, 7} grows into the quad $B_2B_1 = \\{6,7,14,15\\}$. And the 1s 8 and 9 can join all six Xs in the octet of every cell with $B_3 = 1$ — an octet is a group of eight, and it is the single-literal term $B_3$, covering {8, 9, 10, 11, 12, 13, 14, 15}. The engine's minimum with the d-list in hand is the three-term form below, verified on all ten digits 0 through 9.",
  },

  {
    kind: 'equation',
    latex: "F = B_3 + B_2B_1 + B_2B_0",
    note: "Engine-verified on all ten digits 0–9: three gate terms costing $1 + 2 + 2 = 5$ literals. One octet and two quads — and none of them exists without the X cells.",
  },

  {
    kind: 'figure',
    caption:
      "The BCD threshold detector priced twice, rows and columns in Gray order as in lesson 3.2. Left: the six unused words forced to 0 — the best cover is the three pairs x'yw, x'yz, xy'z' at 9 literals. Right: the same six cells marked X and spent as 1s — the octet B3 spans rows B3B2 = 11 and 10, the quads B2B1 and B2B0 double the pairs {6,7} and {5,7}, and the cover B3 + B2B1 + B2B0 costs only 5 literals.",
    svg: dld34BcdDcMapSvg(),
  },

  {
    kind: 'example',
    title: "Illustration 1. Price a BCD detector twice: with and without its don't-care set",
    steps: [
      "Take the specification $F = \\Sigma(5,6,7,8,9) + d(10,\\dots,15)$ on the inputs $B_3B_2B_1B_0$. Price it twice: once refusing every X, once spending them.",
      "So, refuse the freedom first: cells 10–15 become 0s, the function is the pure $\\Sigma(5,6,7,8,9)$, and the engine's minimum over all 16 rows is $x'yw + x'yz + xy'z'$ — three pairs covering {5, 7}, {6, 7} and {8, 9}, at $3 \\times 3 = 9$ literals.",
      "Now, spend the freedom: mark 10–15 as X. Grow {5, 7} into the quad $B_2B_0 = \\{5,7,13,15\\}$, grow {6, 7} into the quad $B_2B_1 = \\{6,7,14,15\\}$, and let the 1s 8 and 9 join all six Xs in the octet $B_3 = \\{8,\\dots,15\\}$.",
      "Check the candidate $B_3 + B_2B_1 + B_2B_0$ against the specification: the engine tried it on all ten digits 0 through 9, and it agrees at every one. The answer is legal wherever an answer is owed.",
      "Check the price: three gate terms at $1 + 2 + 2 = 5$ literals, against three gate terms at 9 literals when the freedom was refused.",
      "Hence the six don't-cares bought 4 literals. In hardware terms the literal $B_3$ needs no AND gate at all, and the two remaining ANDs slim from three inputs to two.",
    ],
    answer:
      "With $d(10,\\dots,15)$: $F = B_3 + B_2B_1 + B_2B_0$, 5 literals, legal on all ten digits. Without it: $F = x'yw + x'yz + xy'z'$, 9 literals. The freedom is worth exactly 4 literals here.",
  },

  {
    kind: 'para',
    text: "The engine also audited what the chosen cover does at the six silent rows, and the census deserves a slow reading. $B_3 + B_2B_1 + B_2B_0$ answers 1 on every one of them — the row-by-row evaluation reads {10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1}. All six don't-cares end the day spent as 1s — covered, never owed. The per-term census names the spender. The octet $B_3 = \\{8, 9, 10, 11, 12, 13, 14, 15\\}$ reaches all six silent cells on its own. The quads reach only three of them: $B_2B_0 = \\{5, 7, 13, 15\\}$ leans on 13 and 15, and $B_2B_1 = \\{6, 7, 14, 15\\}$ on 14 and 15. So $d(13)$, $d(14)$ and $d(15)$ are the X cells the quads genuinely spend, $d(12)$ rides with the octet, and $d(10)$, $d(11)$ are spent as 1s by the octet alone — unavoidable passengers of a single-literal term, which cannot swerve around two cells of its eight. Nothing is owed for any of this — those rows never occur in a BCD digit — and that is exactly why the price fell from 9 literals to 5. A cover may of course refuse an X and answer 0 there; refusing all six simply returns us to the 9-literal pure form. So the freedom is worth precisely what the ledger says, and not one literal less.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Freedom priced in literals',
    text: "Read the flagship's ledger line by line. The pair {8, 9} at three literals ($xy'z'$) grows into the octet $B_3$ at one literal — two literals deleted. The pair {5, 7} ($x'yw$) grows into the quad $B_2B_0$ — one literal deleted. The pair {6, 7} ($x'yz$) grows into the quad $B_2B_1$ — one literal deleted. Total: $9 - 4 = 5$ literals, with the term count unchanged at three. That is the entire economics of don't-cares: each X admitted as 1 lets some group double, and each doubling strikes one literal from one term. When an examination hands you a d-list, ask one question first: which Xs let the existing groups grow?",
  },

  {
    kind: 'para',
    text: "Lesson 3.3's two-level law carries the saving straight into hardware: an AND-OR network realizes as NAND-NAND with the same shape. The 5-literal cover wires as two 2-input ANDs and one direct wire for the lone literal $B_3$, meeting in a 3-input OR. And because the expression contains not one complemented variable, the AND-OR wiring needs no input inverters at all. In NAND dress the same cover costs two 2-input NANDs and one 3-input NAND, plus a single inverter on the $B_3$ branch — the De Morgan bubble that the two-level law charges for a bare literal feeding the output stage. The 9-literal pure form, by contrast, pays for the three inverters $x'$, $y'$ and $z'$, three 3-input ANDs and the output OR. A don't-care set spent well deletes gates as well as literals — the silences of the specification become silences on the circuit board.",
  },

  {
    kind: 'para',
    text: "One flagship is priced; two questions remain. First: exactly where does the freedom live? Which six cells are X under BCD — and what changes when the system uses excess-3 or 2421 instead? Second: the map settled this four-variable case by eye, but the eye is a finite instrument. Lesson 3.2 already needed two layered maps at five variables, and at six variables the wraparound geometry stops being readable at all. The answer to both questions is the same program. Fix the census of free cells. State the discipline that keeps X-honesty on the map. Then hand the whole business to the tabulation method — the algorithm of which the Karnaugh map is a picture.",
  },
]

// ==================== seat 3.4 — part-dld34-b.ts ====================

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
    text: "The BCD flagship priced one particular silence, but the silence itself belongs to the code, not to the function. Lesson 1.6 introduced three four-bit codes for the ten decimal digits — BCD, excess-3 and 2421. Each of them wastes exactly $16 - 10 = 6$ of the sixteen four-bit words. But which six? That was decided by the code, long before the logic designer arrived. Picture the code as a little printer that owns only ten stamps, one for each digit. The six words it never prints are the free cells. A threshold detector built for an excess-3 keypad works from a completely different d-list than the same detector built for BCD — even though the visible job, flag the digits above 4, is identical. So the designer reads the specification twice: once for the function, and once for the code that delivers its inputs. The second reading decides where the X cells sit on the map.",
  },

  {
    kind: 'para',
    text: "The engine behind this chapter counted the never-occur set of each code, and the census deserves its own table. BCD encodes digit $d$ as the plain binary numeral for $d$. Its valid words run 0000 through 1001, so the six unused words $1010$ through $1111$ are exactly the minterms $m_{10}$ through $m_{15}$. Excess-3 shifts every digit up by three — digit $d$ rides as the binary numeral for $d + 3$. Its valid words run 0011 through 1100, minterms 3 through 12. Its **never-occur set** splits into the three smallest words and the three largest: $\\{0, 1, 2, 13, 14, 15\\}$. The 2421 code is self-complementing and weighted $2$-$4$-$2$-$1$. It validates $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$ and discards the middle band $\\{5, 6, 7, 8, 9, 10\\}$ — for that code the freedom sits exactly where BCD's obligations sit.",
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
    text: "Read the table as three different freedom maps. Under BCD the six X cells crowd the map's two $B_3 = 1$ rows — every cell there except the working 1s at 8 and 9. That is precisely why the flagship's octet $B_3$ was available for the taking. Under excess-3 the six X cells split into the three smallest and the three largest words, $\\{0, 1, 2\\}$ and $\\{13, 14, 15\\}$. The freedom hugs the two ends of the minterm range, and the middle stays pure obligation. Under 2421 the X cells are the middle band $\\{5, 6, 7, 8, 9, 10\\}$ — very nearly the mirror image of BCD's freedom — and any group that wants to grow must grow through the centre. Same ten digits, same sixteen words, three incompatible silences: the d-list is a fingerprint of the code.",
  },

  {
    kind: 'para',
    text: "Now the discipline that keeps all this freedom honest on the map. An X cell may join any group — read as 1 — or join no group — read as 0 — and the choice is made group by group, purely on price. Which reading wins? Whichever is cheaper. Two hard rules fence the freedom. First, a group may lean on X cells but must contain at least one specified 1. A rectangle of pure Xs covers nothing that is owed — on the BCD map the four cells $\\{12, 13, 14, 15\\}$ form one — so it buys no term, and no answer may depend on it. Second, and this is the rule the whole lesson leans on: an X must never force the function. You may cover a don't-care, never require one — the Σ-list's obligations are the only obligations the circuit has.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The three classic X-cell errors',
    text: "Three classic errors — learn them now, and never make them. Error one: treating X as a mandatory 1 and reshaping groups to swallow every X cell. The map owes nothing at those cells, and contorted groups usually cost literals. Error two: the mirror mistake — treating X as a mandatory 0 and refusing every group that touches one. That forfeits the entire d-list, which is precisely the 9-literal mistake of the pure flagship. Error three: building a group entirely out of X cells and reading it as a term. The term covers no specified 1, so it is worthless, and the examination will charge you for writing it. Remember what the X really is: purchasing power, not obligation. Spend it where it buys a literal. Refuse it where it does not. And never let it into the answer on its own.",
  },

  {
    kind: 'para',
    text: "Spending is a design decision, and once the groups are chosen the decision is fixed. Every X inside some group is answered 1 by the shipped circuit. Every X outside every group is answered 0. The specification is satisfied either way. The flagship spent all six — its octet $B_3$ could not avoid cells 10 and 11 — so the shipped detector answers 1 on all six unused words, and nobody is harmed, because nobody ever asks. In other problems the cheaper reading leaves X cells outside every group, and the shipped circuit answers 0 there. What is never available is the third option — answering 'it depends'. A physical gate outputs a definite voltage whether the word was supposed to occur or not.",
  },

  { kind: 'heading', text: 'The Tabulation Method' },

  {
    kind: 'para',
    text: "The map method has a ceiling, and lesson 3.2 brushed against it. At five variables the map splits into two layers joined mostly by an act of faith. At six variables — four layers deep — nobody honestly sees the groups any more. What the eye does badly, a procedure can do mindlessly, and minimization has such a procedure: the tabulation method, first formulated by Quine in 1952 and streamlined by McCluskey in 1956, known ever since as **Quine–McCluskey**. Its premise: everything the map shows by geometry can be recovered from the minterm list by arithmetic. Two minterms are adjacent — combinable into one term with one literal deleted — exactly when their binary words differ in a single bit position. The map finds such pairs by looking. The algorithm finds them by comparing. And comparing is something a computer does without complaint at ten variables and beyond.",
  },

  {
    kind: 'para',
    text: "Stage I generates every prime implicant by exhaustive combination. List the minterms of the Σ-list — and, crucially, the minterms of the d-list with them, for don't-cares are free building material — as binary words. Sort the words into groups by their count of 1s. The sort does the map's work in advance: combining two words flips exactly one bit, which changes the 1-count by exactly one, so a word can only pair with words in the group above or the group below — never its own group, never one farther away. Compare across neighbouring groups. Whenever two words differ in exactly one position, merge them into a combined term with a dash in that position, and tick both parents to record that they have been absorbed. Repeat the routine on the merged terms themselves — pairs combine into quads, quads into octets — until a round produces no mergers. The unticked survivors, at every level, are the **prime implicants**.",
  },

  {
    kind: 'formula',
    name: 'The combining theorem (stage I in one line)',
    latex: "ab + ab' = a",
    note: "Two product terms that agree everywhere except one literal collapse into the shorter term, with that literal deleted. That is the algebra behind every merge. The dash in a tabulated word is the deleted literal.",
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
    text: "Stage II reads the prime implicants against the obligations. Build a **prime implicant chart** with one row per prime implicant and one column per minterm of the Σ-list — the d-list gets no columns, for a don't-care is material in stage I and nothing at all in stage II. Cross every cell where the row's term covers the column's minterm. A column holding exactly one cross names an **essential prime implicant**: no other term reaches that 1, so the term is forced into every answer. Take all the essentials, cross off the columns they cover, and close what remains with the cheapest available rows — fewest new terms first, then fewest literals. What the map asked you to see, the chart asks you to count. The two instruments agree — and the chart does not tire at ten variables.",
  },

  {
    kind: 'para',
    text: "To watch both stages turn, run the method on an old friend: the cyclic flagship $F = \\Sigma(0, 1, 2, 5, 6, 7)$ of lesson 3.1 — three variables $x\\,y\\,z$, no don't-cares. We call it cyclic because its 1s sit in a ring, each 1 shared by two legal groups, so no group owns a cell alone — the map refused to offer a single essential group. Stage I groups the six minterms by 1-count as tabulated below: one word with no 1s, two with one, two with two, one with three. Every number that follows — groups, combines, chart, covers — is the engine's own output, transcribed line by line.",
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
    text: "Comparisons run only between neighbouring groups, and each of the six words finds its partners quickly. The word 000 differs in one position from 001 — the last bit — so $m_0$ and $m_1$ merge into $x'y'$, with the variable $z$ dashed away. The word 000 also pairs with 010, giving $x'z'$. Group 1 pairs upward as well: 001 with 101 gives $y'z$, and 010 with 110 gives $yz'$. Then group 2 pairs with group 3: 101 with 111 gives $xz$, and 110 with 111 gives $xy$. Six comparisons succeed — the engine's complete list — and all six parent words are ticked.",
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
    text: "Then the ladder stops, and it is worth seeing exactly why. A second-level merge would need two first-level terms whose dashes sit in the same position and whose remaining bits differ in exactly one place. Dash positions do repeat — $x'z'$ and $xz$ both dash $y$, for instance. But their remaining bits differ in both positions, zero against one twice over. And the same holds for every same-dash pair in the list. So the second round produces nothing, and the six pairs of round one — never absorbed by anything bigger — stand as the complete prime implicant set. The map said the same thing in 3.1's language: no quad exists inside this function, every group is a pair. Here is that fact arrived at without a single glance at geometry.",
  },

  {
    kind: 'figure',
    caption:
      "The tabulation ladder for Run 1. Left: the four 1-count groups — {000}, {001, 010}, {101, 110}, {111} — with every word ticked ✓ as absorbed. Right: the six merged terms, each reached by the two arrows of its parents — x'y' from m0+m1, x'z' from m0+m2, y'z from m1+m5, yz' from m2+m6, xz from m5+m7, xy from m6+m7. Every merged term is boxed because no second-level merge exists: all six pairs are prime implicants.",
    svg: dld34QmRun1LadderSvg(),
  },

  {
    kind: 'para',
    text: "Stage II lays the six prime implicants against the six obligations. The chart below crosses each row where its term covers the column's minterm, and its structure is visible at a glance: the crosses march in a diagonal braid, and every column catches exactly two of them. A column with one cross would force an essential prime implicant. A column with two offers a choice. This chart offers nothing but choices. The engine's count per column reads $\\{0{:}\\,2,\\ 1{:}\\,2,\\ 2{:}\\,2,\\ 5{:}\\,2,\\ 6{:}\\,2,\\ 7{:}\\,2\\}$, and so no essential prime implicant exists. This is 3.1's cyclic map translated into table form: the same function, the same structural tie — discovered this time by counting instead of seeing.",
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
      "Now, attempt the second level: same-dash pairs exist, but none differs in exactly one remaining bit. So no quad forms, and all six pairs are prime implicants.",
      "Check the chart: six rows, six columns, and the column census $\\{0{:}\\,2, 1{:}\\,2, 2{:}\\,2, 5{:}\\,2, 6{:}\\,2, 7{:}\\,2\\}$ — no single-cross column, hence no essential prime implicant.",
      "Now, close the cover by choice: $\\{x'y', yz', xz\\}$ crosses every column — $m_0, m_1$ by $x'y'$, $m_2, m_6$ by $yz'$, $m_5, m_7$ by $xz$ — and the alternative $\\{x'z', y'z, xy\\}$ does the same in a different braid.",
      "Hence both covers are minimum at $3 \\times 2 = 6$ literals, both engine-verified on all 8 rows — and the tie is genuine: the cyclic chart forces a choice, not a single answer.",
    ],
    answer:
      "No essential PI exists; the two minimum covers are $x'y' + yz' + xz$ and $x'z' + y'z + xy$, at 6 literals either way.",
  },

  {
    kind: 'para',
    text: "Both covers cost $3 \\times 2 = 6$ literals, and the chart also proves that nothing cheaper exists. Each prime implicant crosses exactly two columns. Six columns need crossing. So at least three rows are required, and three two-literal rows cost six literals — that is the floor. The choice between the two braids is a genuine tie, exactly as the map showed in 3.1, and the tabulation method does not break it for you: stage II can end in a set-cover decision where two options cost the same, and either may ship. What the algorithm adds is not a unique answer but a certificate — every prime implicant enumerated, every obligation counted, the tie itself explained. When a function is not cyclic, the same machinery forces an answer instead, and Run 2 below does exactly that.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The chart is the map, in table form',
    text: "Pair the two readings of $\\Sigma(0, 1, 2, 5, 6, 7)$. On 3.1's map: six 1s, each sitting in exactly two legal pairs. In this lesson's chart: six columns, each carrying exactly two crosses. Cyclic map, cyclic chart — one structure in two costumes. The map wears geometry: adjacent rectangles, wraparound edges. The chart wears arithmetic: covers and crosses. And every property 3.1 read off the picture — no essentials, two tied covers, six literals either way — the table recovers by counting. That is the whole promise of tabulation: what the eye certifies on a small map, the loop certifies at any size.",
  },
]

// ==================== seat 3.4 — part-dld34-c.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 3.4 — Don't-Cares and the Tabulation Method                   */
/* part c: QM Run 2 (Illustration 3); why tabulation scales; the      */
/* unit arc; the quiz; the exercises                                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

/** Body figure 3: the Run 2 prime implicant chart — 3 PI rows × 10 */
/* obligation columns, essential columns shaded, the dc column set apart. */
export function dld34QmRun2ChartSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', WAR = '#d97706', SUC = '#059669'

  const cols = [0, 1, 2, 3, 4, 6, 8, 9, 10, 14]
  const essential = new Set([1, 3, 4, 6, 7, 9]) // column indices with a single cross
  const rows: { term: string; cov: string; marks: number[] }[] = [
    { term: "x'w'", cov: 'covers 0, 2, 4, 6', marks: [0, 2, 4, 5] },
    { term: "zw'", cov: 'covers 2, 6, 10, 14', marks: [2, 5, 8, 9] },
    { term: "y'", cov: 'covers 0–3, 8–11', marks: [0, 1, 2, 3, 6, 7, 8] },
  ]
  const x0 = 150, y0 = 62, cw = 44, rh = 44

  let g = ''
  g += `<text x="345" y="22" font-size="14" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>Run 2 — the prime implicant chart</text>`
  g += `<text x="345" y="40" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>F = Σ(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11) — three PI rows, ten obligation columns</text>`

  for (let i = 0; i < cols.length; i++) {
    const cx = x0 + i * cw + cw / 2
    if (essential.has(i))
      g += `<rect x="${x0 + i * cw}" y="${y0}" width="${cw}" height="${3 * rh}" fill="${WAR}" fill-opacity="0.12"/>`
    g += `<text x="${cx}" y="56" font-size="12" font-weight="600" fill="${essential.has(i) ? WAR : MUT}" text-anchor="middle" ${halo}>m${cols[i]}</text>`
  }
  for (let r = 0; r < rows.length; r++) {
    const y = y0 + r * rh
    g += `<text x="142" y="${y + 19}" font-size="13.5" font-weight="700" fill="${INK}" text-anchor="end" ${halo}>${rows[r].term}</text>`
    g += `<text x="142" y="${y + 35}" font-size="10.5" fill="${MUT}" text-anchor="end" ${halo}>${rows[r].cov}</text>`
    for (const m of rows[r].marks)
      g += `<text x="${x0 + m * cw + cw / 2}" y="${y + rh / 2 + 5}" font-size="15" font-weight="700" fill="${INK}" text-anchor="middle" ${halo}>X</text>`
  }
  // grid lines
  for (let i = 0; i <= cols.length; i++)
    g += `<line x1="${x0 + i * cw}" y1="${y0}" x2="${x0 + i * cw}" y2="${y0 + 3 * rh}" stroke="${MUT}" stroke-width="1"/>`
  for (let r = 0; r <= rows.length; r++)
    g += `<line x1="${x0}" y1="${y0 + r * rh}" x2="${x0 + 10 * cw}" y2="${y0 + r * rh}" stroke="${MUT}" stroke-width="1"/>`
  g += `<rect x="${x0}" y="${y0}" width="${10 * cw}" height="${3 * rh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`

  // the dc column, set apart
  const dx = 614
  g += `<rect x="${dx}" y="${y0}" width="46" height="${3 * rh}" fill="${WAR}" fill-opacity="0.06" stroke="${WAR}" stroke-width="1.4" stroke-dasharray="5 3"/>`
  g += `<text x="${dx + 23}" y="56" font-size="12" font-weight="600" fill="${WAR}" text-anchor="middle" ${halo}>m11</text>`
  g += `<text x="${dx + 23}" y="${y0 + 2 * rh + rh / 2 + 5}" font-size="15" font-weight="700" fill="${INK}" text-anchor="middle" ${halo}>X</text>`
  g += `<text x="${dx + 23}" y="${y0 + 3 * rh + 18}" font-size="10.5" fill="${WAR}" text-anchor="middle" ${halo}>dc — no</text>`
  g += `<text x="${dx + 23}" y="${y0 + 3 * rh + 32}" font-size="10.5" fill="${WAR}" text-anchor="middle" ${halo}>obligation</text>`

  g += `<text x="345" y="240" font-size="12" fill="${INK}" text-anchor="middle" ${halo}>shaded columns carry a single cross — each names an essential prime implicant</text>`
  g += `<text x="345" y="258" font-size="12" fill="${INK}" text-anchor="middle" ${halo}>m1, m3, m8, m9 → y' · m4 → x'w' · m14 → zw'</text>`
  g += `<text x="345" y="278" font-size="12.5" font-weight="600" fill="${SUC}" text-anchor="middle" ${halo}>all three rows essential → the cover is forced: F = x'w' + zw' + y' (5 literals)</text>`
  g += `<text x="345" y="296" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>the dashed dc column is set apart: stage I spent it as a 1, stage II owes it nothing</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 308" role="img" aria-label="The Run 2 prime implicant chart: rows x-prime-w-prime covering minterms 0, 2, 4 and 6; z-w-prime covering 2, 6, 10 and 14; y-prime covering 0, 1, 2, 3, 8, 9 and 10. Columns m1, m3, m4, m8, m9 and m14 are shaded and carry a single cross each, naming all three rows essential and forcing the cover x-prime-w-prime plus z-w-prime plus y-prime at five literals. A dashed column for the don't-care minterm 11 sits apart, crossed only by y-prime, with no obligation." font-family="${F}">
${g}
</svg>`
}

/** Solution figure: the cyclic chart of Run 1 — six PI rows × six minterm */
/** columns, two crosses per column, the two tied covers listed below. */
export function dld34Run1ChartSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed'

  const cols = [0, 1, 2, 5, 6, 7]
  const rows: { term: string; cov: string; marks: number[] }[] = [
    { term: "x'y'", cov: '0, 1', marks: [0, 1] },
    { term: "x'z'", cov: '0, 2', marks: [0, 2] },
    { term: "y'z", cov: '1, 5', marks: [1, 3] },
    { term: "yz'", cov: '2, 6', marks: [2, 4] },
    { term: 'xz', cov: '5, 7', marks: [3, 5] },
    { term: 'xy', cov: '6, 7', marks: [4, 5] },
  ]
  const x0 = 150, y0 = 62, cw = 48, rh = 36

  let g = ''
  g += `<text x="280" y="22" font-size="14" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>The cyclic chart — F = Σ(0, 1, 2, 5, 6, 7)</text>`
  g += `<text x="280" y="40" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>six prime implicants against six minterms — two crosses in every column</text>`
  for (let i = 0; i < cols.length; i++)
    g += `<text x="${x0 + i * cw + cw / 2}" y="56" font-size="12" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>m${cols[i]}</text>`
  for (let r = 0; r < rows.length; r++) {
    const y = y0 + r * rh
    g += `<text x="142" y="${y + rh / 2 + 2}" font-size="12.5" font-weight="700" fill="${INK}" text-anchor="end" ${halo}>${rows[r].term}</text>`
    g += `<text x="142" y="${y + rh / 2 + 15}" font-size="10" fill="${MUT}" text-anchor="end" ${halo}>covers ${rows[r].cov}</text>`
    for (const m of rows[r].marks)
      g += `<text x="${x0 + m * cw + cw / 2}" y="${y + rh / 2 + 5}" font-size="14" font-weight="700" fill="${INK}" text-anchor="middle" ${halo}>X</text>`
  }
  for (let i = 0; i <= cols.length; i++)
    g += `<line x1="${x0 + i * cw}" y1="${y0}" x2="${x0 + i * cw}" y2="${y0 + 6 * rh}" stroke="${MUT}" stroke-width="1"/>`
  for (let r = 0; r <= rows.length; r++)
    g += `<line x1="${x0}" y1="${y0 + r * rh}" x2="${x0 + 6 * cw}" y2="${y0 + r * rh}" stroke="${MUT}" stroke-width="1"/>`
  g += `<rect x="${x0}" y="${y0}" width="${6 * cw}" height="${6 * rh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
  g += `<text x="142" y="${y0 + 6 * rh + 18}" font-size="10.5" fill="${MUT}" text-anchor="end" ${halo}>crosses per column:</text>`
  for (let i = 0; i < cols.length; i++)
    g += `<text x="${x0 + i * cw + cw / 2}" y="${y0 + 6 * rh + 18}" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>2</text>`
  g += `<text x="280" y="${y0 + 6 * rh + 44}" font-size="12.5" fill="${INK}" text-anchor="middle" ${halo}>no single-cross column → no essential prime implicant — the chart is cyclic</text>`
  g += `<rect x="42" y="${y0 + 6 * rh + 56}" width="10" height="10" rx="2" fill="${ACC}" fill-opacity="0.18" stroke="${ACC}" stroke-width="1.4"/>`
  g += `<text x="58" y="${y0 + 6 * rh + 65}" font-size="12" fill="${INK}" ${halo}>cover A: x'y' + yz' + xz — 6 literals, engine-verified</text>`
  g += `<rect x="42" y="${y0 + 6 * rh + 74}" width="10" height="10" rx="2" fill="${AC2}" fill-opacity="0.18" stroke="${AC2}" stroke-width="1.4"/>`
  g += `<text x="58" y="${y0 + 6 * rh + 83}" font-size="12" fill="${INK}" ${halo}>cover B: x'z' + y'z + xy — 6 literals, engine-verified</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 372" role="img" aria-label="The cyclic prime implicant chart for F equals Sigma of 0, 1, 2, 5, 6, 7: six rows x-prime-y-prime, x-prime-z-prime, y-prime-z, y-z-prime, x-z and x-y against columns m0 through m7 of the ones list; every column carries exactly two crosses, shown by a count of 2 under each column, so no row is essential; two tied covers of three terms each close the chart at six literals." font-family="${F}">
${g}
</svg>`
}

/** Solution figure: the don't-care map walk for the BCD flagship — the */
/** 1s and Xs placed, the octet and two quads outlined, the ledger at right. */
export function dld34DcWalkSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed', SUC = '#059669', WAR = '#d97706'

  const rowsG = ['00', '01', '11', '10']
  const colsG = ['00', '01', '11', '10']
  const cw = 40, ch = 32, gx = 48, gy = 54
  const midOf = (r: number, c: number) => parseInt(rowsG[r] + colsG[c], 2)
  const valOf = (m: number) => (m >= 5 && m <= 9 ? '1' : m >= 10 ? 'X' : '0')

  let g = ''
  g += `<text x="250" y="20" font-size="13.5" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>The don't-care walk — F = Σ(5, 6, 7, 8, 9) + d(10, …, 15)</text>`
  g += `<text x="250" y="36" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>place the 1s and Xs, then grow every pair to the biggest group the Xs permit</text>`
  for (let c = 0; c < 4; c++)
    g += `<text x="${gx + c * cw + cw / 2}" y="${gy - 6}" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>${colsG[c]}</text>`
  g += `<text x="${gx + 4 * cw + 8}" y="${gy - 6}" font-size="11.5" fill="${MUT}" ${halo}>B1B0</text>`
  for (let r = 0; r < 4; r++)
    g += `<text x="${gx - 8}" y="${gy + r * ch + ch / 2 + 4}" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="end" ${halo}>${rowsG[r]}</text>`
  g += `<text x="${gx - 8}" y="${gy - 6}" font-size="11.5" fill="${MUT}" text-anchor="end" ${halo}>B3B2</text>`
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++) {
      const m = midOf(r, c)
      const x = gx + c * cw, y = gy + r * ch
      const v = valOf(m)
      g += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${MUT}" stroke-width="1"/>`
      g += `<text x="${x + 4}" y="${y + 12}" font-size="10" fill="${MUT}">${m}</text>`
      const vf = v === '1' ? INK : v === 'X' ? WAR : MUT
      g += `<text x="${x + cw / 2}" y="${y + 26}" font-size="13.5" font-weight="${v === '0' ? '400' : '700'}" fill="${vf}" text-anchor="middle" ${halo}>${v}</text>`
    }
  g += `<rect x="${gx}" y="${gy}" width="${4 * cw}" height="${4 * ch}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
  // octet B3: rows '11' and '10' (the two bottom rows), all four columns
  g += `<rect x="${gx - 3}" y="${gy + 2 * ch - 3}" width="${4 * cw + 6}" height="${2 * ch + 6}" rx="7" fill="none" stroke="${ACC}" stroke-width="2"/>`
  // quad B2B1: rows '01','11', cols '11','10'
  g += `<rect x="${gx + 2 * cw + 6}" y="${gy + ch + 6}" width="${2 * cw - 12}" height="${2 * ch - 12}" rx="6" fill="none" stroke="${AC2}" stroke-width="2"/>`
  // quad B2B0: rows '01','11', cols '01','11'
  g += `<rect x="${gx + cw + 11}" y="${gy + ch + 11}" width="${2 * cw - 22}" height="${2 * ch - 22}" rx="6" fill="none" stroke="${SUC}" stroke-width="2"/>`

  // ledger rail
  const rx = 226
  g += `<text x="${rx}" y="74" font-size="12.5" font-weight="600" fill="${INK}" ${halo}>the purchases</text>`
  const entry = (y: number, color: string, l1: string, l2: string) => {
    let s = `<rect x="${rx}" y="${y - 9}" width="10" height="10" rx="2" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-width="1.4"/>`
    s += `<text x="${rx + 16}" y="${y}" font-size="11.5" fill="${INK}" ${halo}>${l1}</text>`
    s += `<text x="${rx + 16}" y="${y + 15}" font-size="10.5" fill="${MUT}" ${halo}>${l2}</text>`
    return s
  }
  g += entry(98, ACC, 'pair {8, 9} + all six Xs → octet B3', '1 literal — the pair xy' + "'" + 'z' + "'" + ' was 3')
  g += entry(134, AC2, 'pair {5, 7} + d13, d15 → quad B2B0', "2 literals — the pair x'yw was 3")
  g += entry(170, SUC, 'pair {6, 7} + d14, d15 → quad B2B1', "2 literals — the pair x'yz was 3")
  g += `<text x="${rx}" y="208" font-size="12.5" font-weight="600" fill="${INK}" ${halo}>cover: B3 + B2B1 + B2B0 = 5 literals</text>`
  g += `<text x="${rx}" y="228" font-size="11.5" font-weight="600" fill="${WAR}" ${halo}>all six Xs spent as 1s — none refused</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 252" role="img" aria-label="The don't-care walk for the BCD threshold detector: a four-variable map with 1s at minterms 5 through 9, X at 10 through 15 and 0s at 0 through 4; the octet B3 outlines the two bottom rows and sweeps all six X cells; the quads B2B1 and B2B0 double the pairs 6-7 and 5-7; the ledger lists the three purchases, the 5-literal cover and the census that every X is spent as 1." font-family="${F}">
${g}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 3.4 — part c: Run 2 with a don't-care inside the algorithm; */
/* why tabulation scales; the unit arc; quiz; exercises               */
/* ------------------------------------------------------------------ */

export const blocks34c: Block[] = [
  { kind: 'heading', text: "Run 2: A Don't-Care Inside the Algorithm" },

  {
    kind: 'para',
    text: "Run 1 was pure obligation — no X cells, the chart doing the map's honest work on an honest function. Run 2 adds one don't-care and scales to four variables, and it is built so that the single X cell decides the answer: $F = \\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11)$ on the inputs $x\\,y\\,z\\,w$. Ten specified 1s, one freedom — and, as the walk will show, an octet that exists only because that freedom is spent. Every table below is the engine's output, transcribed in the engine's own order. Nothing is rearranged. Nothing is pruned.",
  },

  {
    kind: 'para',
    text: "Stage I opens by listing the ten 1-minterms and the don't-care together — eleven words — sorted into 1-count groups. The groups run from zero ones up to three. No word with four 1s appears, because 1111 is neither a 1 nor a don't-care here. Now notice which group swallows the dc. The word 1011 carries three 1s, so $m_{11}$ rides in the 3-ones group alongside $m_{14} = 1110$, indistinguishable from any obligation. That anonymity is the whole trick: to stage I, material is material.",
  },

  {
    kind: 'table',
    caption: "Run 2, stage I: eleven words — ten obligations and one don't-care — grouped by 1-count",
    head: ['Group (1-count)', 'Words', 'Minterms'],
    rows: [
      ['0 ones', '0000', '$m_0$'],
      ['1 one', '0001, 0010, 0100, 1000', '$m_1, m_2, m_4, m_8$'],
      ['2 ones', '0011, 0110, 1001, 1010', '$m_3, m_6, m_9, m_{10}$'],
      ['3 ones', '1011, 1110', "$m_{11}$ (dc), $m_{14}$"],
    ],
  },

  {
    kind: 'para',
    text: "The first round of comparisons produces seventeen merges, and the pattern is worth reading before the list. The all-zero word 0000 pairs with all four one-bit words — 0001, 0010, 0100, 1000. Each one-bit word then pairs upward with its own one-flip neighbours among the two-bit words, and the ladder climbs on. Every merged term ticks both its parents. And the dc word 1011 participates three times — with 0011, with 1001 and with 1010 — exactly as an obligation would. The engine's seventeen combines, in the engine's order:",
  },

  {
    kind: 'table',
    caption: "Run 2, stage I, round one: the engine's seventeen first-level combines",
    head: ['Combine', 'Merged term', 'Covers'],
    rows: [
      ["$x'y'z'w' + x'y'z'w$", "$x'y'z'$", '{0, 1}'],
      ["$x'y'z'w' + x'y'zw'$", "$x'y'w'$", '{0, 2}'],
      ["$x'y'z'w' + x'yz'w'$", "$x'z'w'$", '{0, 4}'],
      ["$x'y'z'w' + xy'z'w'$", "$y'z'w'$", '{0, 8}'],
      ["$x'y'z'w + x'y'zw$", "$x'y'w$", '{1, 3}'],
      ["$x'y'z'w + xy'z'w$", "$y'z'w$", '{1, 9}'],
      ["$x'y'zw' + x'y'zw$", "$x'y'z$", '{2, 3}'],
      ["$x'y'zw' + x'yzw'$", "$x'zw'$", '{2, 6}'],
      ["$x'y'zw' + xy'zw'$", "$y'zw'$", '{2, 10}'],
      ["$x'y'zw + xy'zw$", "$y'zw$", '{3, 11}'],
      ["$x'yz'w' + x'yzw'$", "$x'yw'$", '{4, 6}'],
      ["$x'yzw' + xyzw'$", "$yzw'$", '{6, 14}'],
      ["$xy'z'w' + xy'z'w$", "$xy'z'$", '{8, 9}'],
      ["$xy'z'w' + xy'zw'$", "$xy'w'$", '{8, 10}'],
      ["$xy'z'w + xy'zw$", "$xy'w$", '{9, 11}'],
      ["$xy'zw' + xy'zw$", "$xy'z$", '{10, 11}'],
      ["$xy'zw' + xyzw'$", "$xzw'$", '{10, 14}'],
    ],
  },

  {
    kind: 'para',
    text: "Round two merges the pairs into quads, and the dash rule now does real work: only terms dashing the same variable can merge, and the engine finds eight quads. The pairs $x'y'z'$ and $x'y'z$ — both dashing $w$ — fuse into $x'y'$ over $\\{0, 1, 2, 3\\}$. The pairs $x'y'w'$ and $x'yw'$ fuse into $x'w'$ over $\\{0, 2, 4, 6\\}$. And so on through the engine's list of eight. Round three then delivers the climax. The quads $x'y'$ and $xy'$ differ in exactly one literal, the $x$, so they fuse into the octet $y' = \\{0, 1, 2, 3, 8, 9, 10, 11\\}$ — a one-literal term, the biggest prize the method can hand out. Pause on what that octet contains: the eight cells with $y = 0$, and among them cell 11 — the don't-care.",
  },

  {
    kind: 'table',
    caption: 'Run 2, stage I, rounds two and three: eight quads, then one octet',
    head: ['Combine', 'Merged term', 'Covers'],
    rows: [
      ["$x'y'z' + x'y'z$", "$x'y'$", '{0, 1, 2, 3}'],
      ["$x'y'z' + xy'z'$", "$y'z'$", '{0, 1, 8, 9}'],
      ["$x'y'w' + x'yw'$", "$x'w'$", '{0, 2, 4, 6}'],
      ["$x'y'w' + xy'w'$", "$y'w'$", '{0, 2, 8, 10}'],
      ["$x'y'w + xy'w$", "$y'w$", '{1, 3, 9, 11}'],
      ["$x'y'z + xy'z$", "$y'z$", '{2, 3, 10, 11}'],
      ["$x'zw' + xzw'$", "$zw'$", '{2, 6, 10, 14}'],
      ["$xy'z' + xy'z$", "$xy'$", '{8, 9, 10, 11}'],
      ["$x'y' + xy'$ (the octet)", "$y'$", '{0, 1, 2, 3, 8, 9, 10, 11}'],
    ],
  },

  {
    kind: 'para',
    text: "Now tick everything that merged and read off the survivors. Of the twenty-six combined terms — seventeen pairs, eight quads, one octet — twenty-three were absorbed by something bigger, and the engine's prime implicant list holds exactly three names. $x'w'$ covers $\\{0, 2, 4, 6\\}$ and was never contained in a larger legal term. $zw'$ covers $\\{2, 6, 10, 14\\}$. And $y'$ — the dc-extended octet — covers $\\{0, 1, 2, 3, 8, 9, 10, 11\\}$. Every other term in the two tables above folds into one of these three: $x'z'w'$ and $x'yw'$ fold into $x'w'$; $yzw'$ and $xzw'$ fold into $zw'$; and the entire $y$-family — $y'z'$, $y'w'$, $y'w$, $y'z$, $xy'$ and the rest — folds into $y'$.",
  },

  {
    kind: 'para',
    text: "The three survivors deserve one more look, because two of them are ordinary and one is a purchase. $x'w'$ and $zw'$ cover nothing but specified 1s — they would stand prime even if the d-list were empty. $y'$ is different: its eight cells include the don't-care $m_{11}$, and the term is legal only because stage I spent that cell as a 1. Take the spending away — demand a 0 at 11, or simply refuse to let groups touch it — and the octet collapses. The pairs $\\{3, 11\\}$, $\\{9, 11\\}$ and $\\{10, 11\\}$ vanish from round one. The quads $y'w$, $y'z$ and $xy'$ vanish from round two. The one-literal term is gone. One X cell bought an entire octet. That is the purchasing power of a don't-care inside an algorithm.",
  },

  {
    kind: 'para',
    text: "Stage II now separates the material from the obligation, and this is where the don't-care exits the story. The chart's rows are the three prime implicants. Its columns are the ten specified 1s, $m_0$ through $m_{14}$ in the engine's order — the dc minterm gets no column, because no obligation attaches to it. Crossing covers gives each row its pattern: $x'w'$ crosses $m_0, m_2, m_4, m_6$; $zw'$ crosses $m_2, m_6, m_{10}, m_{14}$; $y'$ crosses $m_0, m_1, m_2, m_3, m_8, m_9, m_{10}$. Printed as strings, the engine's chart rows read “X.X.XX....”, “..X..X..XX” and “XXXX..XXX.” — ten columns each, dc excluded.",
  },

  {
    kind: 'figure',
    caption:
      "The Run 2 prime implicant chart: three PI rows against the ten specified 1s, with the don't-care column set apart at the right (dashed, crossed only by y', owed nothing). Six shaded columns carry a single cross — m1, m3, m8, m9 belong to y' alone, m4 to x'w' alone, m14 to zw' alone — so all three rows are essential and the minimum cover is forced: x'w' + zw' + y', five literals.",
    svg: dld34QmRun2ChartSvg(),
  },

  {
    kind: 'table',
    caption: "Run 2, stage II: the chart — six single-cross columns make all three prime implicants essential",
    head: ['PI', '$m_0$', '$m_1$', '$m_2$', '$m_3$', '$m_4$', '$m_6$', '$m_8$', '$m_9$', '$m_{10}$', '$m_{14}$'],
    rows: [
      ["$x'w'$ (0, 2, 4, 6)", 'X', '.', 'X', '.', 'X', 'X', '.', '.', '.', '.'],
      ["$zw'$ (2, 6, 10, 14)", '.', '.', 'X', '.', '.', 'X', '.', '.', 'X', 'X'],
      ["$y'$ (0–3, 8–11)", 'X', 'X', 'X', 'X', '.', '.', 'X', 'X', 'X', '.'],
    ],
  },

  {
    kind: 'para',
    text: "Now count the crosses column by column, the way the engine does. $m_1$, $m_3$, $m_8$ and $m_9$ each carry exactly one cross, and every one of them belongs to $y'$. $m_4$'s single cross belongs to $x'w'$. $m_{14}$'s single cross belongs to $zw'$. Six single-cross columns, and together they name all three prime implicants — every one of them essential. There is nothing left to choose: the essentials already cross the doubly-covered columns $m_0, m_2, m_6$ and $m_{10}$ as well. So the minimum cover is $x'w' + zw' + y'$, unique and forced, at $2 + 2 + 1 = 5$ literals. The engine verified the shipped answer on all sixteen rows: it equals $\\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 14)$ — the ten obligations plus the spent dc, exactly as the census predicted.",
  },

  {
    kind: 'example',
    title: "Illustration 3. Close Run 2's chart: essentials first, then the forced cover",
    steps: [
      "Take the three-row chart of $F = \\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11)$ and count crosses column by column, ignoring the dc — it has no column.",
      "So, read off the single-cross columns: $m_1, m_3, m_8, m_9$ name $y'$; $m_4$ names $x'w'$; $m_{14}$ names $zw'$ — all three prime implicants are essential, and all three enter the answer.",
      "Check completeness: the essentials also cover $m_0, m_2, m_6$ and $m_{10}$ (each doubly crossed), so every column is crossed and no choice remains.",
      "Hence the minimum is forced: $F = x'w' + zw' + y'$ at $2 + 2 + 1 = 5$ literals, unique, and engine-verified on all 16 rows as $\\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 14)$ — the spent dc included among the covered cells.",
    ],
    answer:
      "All three PIs are essential; the unique minimum cover is $x'w' + zw' + y'$ — 5 literals, forced by the chart.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'One X cell, one octet',
    text: "Set the two purchases side by side. The BCD flagship spent six X cells and bought four literals — 9 down to 5. Run 2 spent a single X cell and bought the octet $y'$: refuse $d(11)$ and the one-literal term is gone, and the pairs and quads that fed it are illegal. In both cases the spending happens invisibly, inside stage I, where dc words sit shoulder to shoulder with obligations; the chart never mentions them again. That division of labour is the algorithm's answer to the map's X discipline: material in, obligation out.",
  },

  { kind: 'heading', text: 'Why Tabulation Scales — and the Unit Arc' },

  {
    kind: 'para',
    text: "Compare the two instruments on the axis that matters: size. The map's power is perception, and perception saturates. It is comfortable at four variables. It is strained at five, where lesson 3.2 needed two layered maps and a rule for merging across them. And it is gone at six, where the groups live four layers deep and nobody honestly sees rectangles any more. The tabulation method's power is bookkeeping: sort words into groups, compare neighbours, tick the absorbed. Bookkeeping does not saturate. That is why computers run the combine loop at ten variables and beyond, where a Karnaugh map would be an unreadable wall of $2^{10} = 1{,}024$ cells. Can you picture that wall? Nobody can — and nobody needs to. Nothing in stage I requires judgment: two words either differ in one bit or they do not. Stage II reduces what remains to a plain set-cover problem — cross columns, find the single-cross essentials, close the rest as cheaply as possible — and set-cover is exactly the kind of work machines are good at.",
  },

  {
    kind: 'para',
    text: "The honest costs, though, are real, and the method's own history acknowledges them. Stage I can explode: the number of prime implicants can grow exponentially with the variable count — the classic worst case. Enumerating all of them is precisely the method's guarantee of completeness, and sometimes it is the most expensive thing a minimizer can do. Industrial logic synthesis therefore runs the method's descendants rather than the plain algorithm: ESPRESSO-style tools generate and prune implicant covers heuristically, trading the guarantee of a true minimum for speed at hundreds of inputs. For the scales that examinations ask about — three and four variables, with at most a handful of don't-cares — the full method runs comfortably by hand, which is why GATE's Digital Logic papers keep returning to minimization with and without d-lists. The map and the table are not rivals. They are the same mathematics at two scales, and knowing when to switch instruments is itself part of the skill.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'What GATE asks of this lesson',
    text: "Three question shapes recur. Spending: given $F = \\Sigma(\\dots) + d(\\dots)$ on a four-variable map, find the minimum SOP — the d-list is there to be spent, and the answer usually contains a group that exists only because of an X, with the BCD flagship as the template. Charts: given a small prime implicant chart, identify the essentials by their single-cross columns and close the cover, exactly as Run 2 forced its answer. Census: which X cells did the chosen cover spend as 1s? Answer by evaluating the shipped form at the dc rows — the same audit the engine ran on the BCD detector. What is never asked is anything that requires inventing a number: every answer is pinned by the specification.",
  },

  {
    kind: 'para',
    text: "Step back and the unit reads as one arc. Chapter 2 built the algebra — the identities, De Morgan's theorems, the minterm bookkeeping behind every Σ-list. Lessons 3.1 and 3.2 turned that algebra into seeing: Gray-coded maps on which the biggest legal group is simply the biggest visible rectangle. Lesson 3.3 wired the minimal forms into two-level NAND and NOR networks. And this lesson added the two freedoms real design lives with: the don't-cares that specifications leave behind, and the algorithms that outlast the human eye. Simplification is now a solved problem at every scale this book will ask of you — by eye where the eye suffices, by table where it does not. Chapter 4 picks these minimal forms up and builds real circuits from them: adders, multiplexers, decoders and the combinational blocks of every processor, each leaning on the literal counts this unit fought to reduce.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the specification $F = \\Sigma(5, 6, 7, 8, 9) + d(10, 11, 12, 13, 14, 15)$, what does the d-list ask the circuit to do?',
        options: [
          'The output must be 1 at the minterms 10 through 15.',
          'The output must be 0 at the minterms 10 through 15.',
          'The output must hold its previous value at the minterms 10 through 15 — those rows are frozen.',
          'Nothing — the output may be 0 or 1 at each of those minterms, whichever the minimization finds cheaper.',
          'The d-minterms are removed from the input space, so the circuit needs fewer input pins.',
        ],
        answer: 3,
        explain:
          "A d-list names minterms at which no output value is demanded. The circuit may answer 0 or 1 there, and a good minimization spends each X where it buys a literal — the BCD flagship's octet spends all six as 1s. Option 0 confuses the d-list with the Σ-list, which alone carries the obligation to answer 1. Option 1 describes the refuse-everything choice — legal, but it is a choice, not a requirement, and it cost the flagship four literals. Option 2 invents a memory the circuit does not have: a gate outputs a definite voltage at every row, frozen or not. Option 4 confuses the specification with the packaging — the four input pins exist regardless, and the wasted words are simply the six d-cells.",
      },
      {
        q: 'A decimal digit arrives in the 2421 code of lesson 1.6. Which input combinations are don\'t-cares for a circuit that reads it?',
        options: [
          '$\\{10, 11, 12, 13, 14, 15\\}$ — the same six as BCD, since both encode decimal digits.',
          '$\\{5, 6, 7, 8, 9, 10\\}$ — the middle band; the valid 2421 words are $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$.',
          '$\\{0, 1, 2, 13, 14, 15\\}$ — the two extreme triplets, as in excess-3.',
          '$\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$ — exactly the valid words of the code.',
          'None — the 2421 code uses all sixteen words.',
        ],
        answer: 1,
        explain:
          'The engine census pins the 2421 valid set at $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$. So its never-occur set — the d-list — is the complement: the middle band $\\{5, 6, 7, 8, 9, 10\\}$ (option 1). Option 0 imports BCD\'s d-list: every four-bit decimal code wastes six words, but which six is a fingerprint of the code. Option 2 is excess-3\'s list — digits 3 through 12 occupy the middle, leaving the extremes free. Option 3 lists the VALID words, answering the opposite question. Option 4 is impossible: ten digits cannot fill sixteen words.',
      },
      {
        q: 'In stage I of the tabulation method, two terms from the combined list may be merged when —',
        options: [
          'their binary words differ in exactly one bit position, with all dashes aligned.',
          'their minterm numbers differ by exactly 1.',
          'they sit in the same 1-count group.',
          'they share at least one literal.',
          'both have already been ticked in a previous round.',
        ],
        answer: 0,
        explain:
          "The merge is the theorem $ab + ab' = a$: two words differing in exactly one position, dashes matching, drop that variable and gain a dash — 000 with 001 gives 00–, which is $m_0 + m_1 \\to x'y'$. Option 1 is the classic trap: minterm numbers differing by 1 can differ in several bits. For example $m_1 = 001$ versus $m_2 = 010$ differs in two positions, so the two never merge. Option 2 is impossible — a one-bit flip always changes the 1-count by exactly one, so partners sit in adjacent groups, never the same one. Option 3 is far too weak: $x'y'z'$ and $x'yz$ share the literal $x'$, yet they differ in two bits and never merge. Option 4 inverts the meaning of the tick — ticked terms have already been absorbed and are finished.",
      },
      {
        q: "Run 2's chart has three rows — $x'w'$, $zw'$, $y'$ — and ten columns. A prime implicant is called essential when —",
        options: [
          'it covers the largest number of columns in the chart.',
          'it has the fewest literals among the prime implicants.',
          'some column carries its cross and no other — a specified 1 that no other prime implicant covers.',
          'it survived every round of stage I combining unticked.',
          'it covers at least one don\'t-care cell.',
        ],
        answer: 2,
        explain:
          "Essentiality is private ownership: a column whose single cross belongs to row $r$ forces $r$ into every cover, because no other term reaches that 1. In Run 2, $m_4$'s lone cross forces $x'w'$, $m_{14}$'s forces $zw'$, and four lone crosses force $y'$. Option 0 confuses essential with big: $y'$ does cover the most columns here, but a large term whose columns are all doubly covered is never essential, while a small term with one private column always is. Option 1 confuses essential with cheap — $y'$ happens to be both, but literal count has nothing to do with compulsion. Option 3 defines prime, not essential: surviving stage I makes a term a candidate, and a private column makes it compulsory. Option 4 inverts the dc rule — don't-cares carry no obligation, so covering one proves nothing.",
      },
      {
        q: 'Where do the don\'t-care minterms enter the tabulation method?',
        options: [
          'Nowhere — they are discarded before stage I begins.',
          'Into stage I as building material, and into the chart as columns that must be crossed.',
          'Into stage I only, and the final answer must cover every one of them.',
          'Into the chart only, as columns the cover is free to ignore.',
          'Into stage I as building material — they merge like 1s — but never into the chart: no column, no obligation.',
        ],
        answer: 4,
        explain:
          "Stage I treats dc words exactly like 1s: Run 2's $m_{11}$ rode in the 3-ones group and merged three times, completing the octet $y'$. Stage II's chart, though, carries columns only for the specified 1s — the cover is graded on obligations alone. Option 0 wastes the d-list entirely and would have forfeited $y'$. Option 1 gets stage I right but fabricates obligations: a dc column would falsely make covering 11 compulsory. Option 2 adds a different false obligation — the cover may cover a dc, as $y'$ covers 11, but is never required to. Option 3 keeps the useless half and discards the useful one: without dc material in stage I, the octet never forms.",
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
            q: 'Write the d-list a decimal-digit circuit enjoys under each of the three four-bit codes of lesson 1.6 — BCD, excess-3 and 2421. Then state how many free cells each provides.',
            solution: [
              "Take the engine's code census: BCD's valid words are $m_0$ through $m_9$, so its never-occur set is $\\{10, 11, 12, 13, 14, 15\\}$.",
              'So, excess-3 shifts every digit up by three: its valid words run $m_3$ through $m_{12}$. The two extreme triplets $\\{0, 1, 2\\}$ and $\\{13, 14, 15\\}$ never occur.',
              'Now, 2421 validates $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$, so its never-occur set is the middle band $\\{5, 6, 7, 8, 9, 10\\}$.',
              'Check the count: each code uses ten of the sixteen words, so each d-list holds $16 - 10 = 6$ cells — the same budget, three different maps.',
              'Hence the d-lists: BCD $d(10, \\dots, 15)$; excess-3 $d(0, 1, 2, 13, 14, 15)$; 2421 $d(5, \\dots, 10)$.',
            ],
            answer: 'BCD d(10–15); excess-3 d(0, 1, 2, 13, 14, 15); 2421 d(5–10) — six free cells each',
          },
          {
            q: 'Place $F = \\Sigma(5, 6, 7, 8, 9) + d(10, \\dots, 15)$ on the four-variable map. Grow the cheapest groups. Then audit which X cells your cover spends.',
            solution: [
              'Take the four-variable map with rows $B_3B_2$ and columns $B_1B_0$ in Gray order: place 1s at $m_5, m_6, m_7, m_8, m_9$, 0s at $m_0$ through $m_4$, and X at $m_{10}$ through $m_{15}$.',
              'So, grow from the pairs: $\\{5, 7\\}$ doubles into the quad $B_2B_0 = \\{5, 7, 13, 15\\}$; $\\{6, 7\\}$ doubles into $B_2B_1 = \\{6, 7, 14, 15\\}$; and $\\{8, 9\\}$ joins all six X cells in the octet $B_3 = \\{8, \\dots, 15\\}$.',
              'Now, read the cover: $F = B_3 + B_2B_1 + B_2B_0$, three terms costing $1 + 2 + 2 = 5$ literals, engine-verified on all ten digits 0 through 9.',
              'Check the spending: the row-by-row evaluation reads {10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1} — the octet spends all six X cells as 1s, the quads lean on 13, 14 and 15, and cells 10, 11 and 12 ride with the octet alone.',
              "Hence the audit: no X is spent as 0 in the cheapest cover. Refusing all six returns the 9-literal pure form $x'yw + x'yz + xy'z'$.",
            ],
            answer:
              'F = B3 + B2B1 + B2B0 at 5 literals; all six Xs spent as 1s (the octet alone reaches 10, 11, 12); refusing them costs 9 literals',
            figures: [
              {
                caption:
                  "The don't-care walk: 1s at 5–9, X at 10–15. The octet B3 (blue) sweeps the two B3 = 1 rows and all six X cells; the quads B2B1 and B2B0 (violet, green) double the pairs {6,7} and {5,7}. The ledger prices each purchase, and the census confirms: every X spent as 1.",
                svg: dld34DcWalkSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Build the stage-II chart for the cyclic flagship $F = \\Sigma(0, 1, 2, 5, 6, 7)$ from its six pinned prime implicants. Prove that no essential exists. Then exhibit both minimum covers.",
            solution: [
              "Take the six prime implicants with their engine covers: $x'y'$ over $\\{0, 1\\}$, $x'z'$ over $\\{0, 2\\}$, $y'z$ over $\\{1, 5\\}$, $yz'$ over $\\{2, 6\\}$, $xz$ over $\\{5, 7\\}$, $xy$ over $\\{6, 7\\}$.",
              'So, lay six columns — $m_0, m_1, m_2, m_5, m_6, m_7$ — and cross each row where it covers: the row patterns are “XX....”, “X.X...”, “.X.X..”, “..X.X.”, “...X.X” and “....XX”.',
              'Now, count the columns: every one carries exactly two crosses — the census $\\{0{:}\\,2, 1{:}\\,2, 2{:}\\,2, 5{:}\\,2, 6{:}\\,2, 7{:}\\,2\\}$ — so no single-cross column exists and no prime implicant is essential: the cyclic chart.',
              'Check the floor: each row crosses two columns and six columns need crossing, so at least three rows are required, and three 2-literal rows cost 6 literals.',
              "Hence the two minimum covers: $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$ — both cross all six columns, both cost 6 literals, and both are engine-verified on all 8 rows.",
            ],
            answer:
              "no essential PI (two crosses in every column); the tied covers are x'y' + yz' + xz and x'z' + y'z + xy at 6 literals each",
            figures: [
              {
                caption:
                  "The cyclic chart of Run 1: six prime implicants against six minterms, two crosses per column (counted beneath the grid), no essential row — and the two tied covers that close it, 6 literals either way.",
                svg: dld34Run1ChartSvg(),
              },
            ],
          },
          {
            q: "Run 2 refuses its don't-care. List every stage-I combine of Run 2 that touches the dc cell $m_{11}$. Then name the prime implicants that disappear when the designer refuses to spend $d(11)$ as a 1.",
            solution: [
              "Take the engine's combine tables and pick out every term whose cover set contains 11: the first-level pairs $\\{3, 11\\}$ ($y'zw$), $\\{9, 11\\}$ ($xy'w$) and $\\{10, 11\\}$ ($xy'z$).",
              "So, follow them upward: those pairs feed the second-level quads $y'w = \\{1, 3, 9, 11\\}$, $y'z = \\{2, 3, 10, 11\\}$ and $xy' = \\{8, 9, 10, 11\\}$, and the quads feed the octet $y' = \\{0, 1, 2, 3, 8, 9, 10, 11\\}$.",
              'Now, refuse the spending: with $d(11)$ answered 0, every one of those six terms becomes illegal — each would output 1 at a cell now fixed to 0 — so the octet and the three quads vanish.',
              "Check the survivors: $x'w' = \\{0, 2, 4, 6\\}$ and $zw' = \\{2, 6, 10, 14\\}$ touch no dc cell and stand unchanged.",
              'Hence the dc purchased exactly the octet: one X cell made the difference between a one-literal prime implicant and its absence.',
            ],
            answer:
              "combines touching m11: the pairs {3,11}, {9,11}, {10,11}, then the quads y'w, y'z, xy' and the octet y' — all illegal once d(11) is spent as 0; x'w' and zw' survive untouched",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the complete tabulation method on $F = \\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11)$. Give the 1-count groups, the shape of the combine rounds, the surviving prime implicants, the essential census, and the final cover.',
            solution: [
              'Take the eleven words — the ten 1s and the dc — and group by 1-count: 0 ones $\\{0000\\}$; 1 one $\\{0001, 0010, 0100, 1000\\}$; 2 ones $\\{0011, 0110, 1001, 1010\\}$; 3 ones $\\{1011, 1110\\}$.',
              'So, run the rounds: seventeen first-level pairs merge, eight second-level quads merge, and one octet — $x\'y\' + xy\' \\to y\'$ — closes stage I.',
              'Now, tick the absorbed: twenty-six terms were formed and twenty-three were contained in larger ones, leaving exactly three prime implicants — $x\'w\'$ over $\\{0, 2, 4, 6\\}$, $zw\'$ over $\\{2, 6, 10, 14\\}$, and the dc-extended $y\'$ over $\\{0, 1, 2, 3, 8, 9, 10, 11\\}$.',
              'Check the chart: three rows, ten columns; the single-cross columns are $m_1, m_3, m_8, m_9$ (all $y\'$), $m_4$ ($x\'w\'$) and $m_{14}$ ($zw\'$), so all three prime implicants are essential.',
              'Hence the cover is forced: $F = x\'w\' + zw\' + y\'$ at $2 + 2 + 1 = 5$ literals — unique, and engine-verified on all 16 rows as $\\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 14)$.',
            ],
            answer: "prime implicants x'w', zw', y' — all three essential; the unique minimum is x'w' + zw' + y' (5 literals)",
          },
          {
            q: 'A classmate argues: "The Karnaugh map is the professional tool for six-variable minimization — with practice, all the groups are visible." Refute the claim in two sentences. Name the instrument that replaces the map, and what it does with don\'t-cares.',
            solution: [
              'Take the geometry: a six-variable map is four layered four-variable grids whose adjacencies run through a third dimension. Lesson 3.2 already needed an act of faith at five variables with two layers, and no amount of practice makes 64 cells in four layers visible as rectangles.',
              'So, hand the job to the tabulation method: stage I\'s sort-and-combine loop finds every prime implicant by comparing binary words — don\'t-cares included, as free merging material. Stage II\'s chart turns the choice into set-cover, running mechanically at ten variables and beyond, where the map is decoration.',
            ],
            answer:
              'maps die as instruments at about six variables; Quine–McCluskey replaces them — dc words enter stage I as material, never the chart as obligation — and scales to 10+ variables',
          },
        ],
      },
    ],
  },
]

export const lesson34: Lesson = {
  id: 'dld-dont-cares-tabulation-method',
  number: '3.4',
  title: 'Don’t-Cares and the Tabulation Method',
  concepts: ['don’t-care conditions', 'incompletely specified functions', 'the BCD/excess-3/2421 never-occur sets', 'spending don’t-cares as 1s or 0s', 'the tabulation (Quine-McCluskey) method', 'prime implicant chart', 'essential prime implicants', 'the cover choice', 'why tabulation scales'],
  objectives: ['exploit don’t-care minterms honestly on the map', 'run the full tabulation method on a four-variable function', 'build and read a prime implicant chart', 'extract essential PIs and close the cover', 'explain when the map hands over to the algorithm'],
  prerequisites: ['dld-four-variable-maps-beyond', 'dld-map-method-two-three-vars', 'dld-binary-codes-and-storage-registers'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks34a, ...blocks34b, ...blocks34c],
}

// ==================== seat 3.R — part-dld3R-a.ts ====================

// part-dld3R-a.ts — CS RUN 21 swarm, seat 3.R 'Unit 3 Completion Review', chunk a.
// FIRST THIRD: the opening frame; the unit arc in one walk (with the concept-map
// figure); the skills ladder's rung one — the cyclic flagship F = Σ(0,1,2,5,6,7)
// recomputed cold as list → map → pairs → census → tied covers (Illustration 1) —
// and the recap terms. Every number below is pinned in pins-dld3.txt or derived
// from it in one step; no quiz, no exercises (they live in part c).

function dld3RConceptSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const arrow = (x1: number, y1: number, x2: number, y2: number, c: string): string => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L
    const bx = x2 - 8 * ux, by = y2 - 8 * uy, px = -uy, py = ux
    return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="1.5"/>` +
      `<polygon points="${x2},${y2} ${bx + 3 * px},${by + 3 * py} ${bx - 3 * px},${by - 3 * py}" fill="${c}"/>`
  }
  const p: string[] = []
  // header
  p.push(T(14, 24, 'Unit 3 in one walk — four seats, one pipeline', ink, '700', 13.5, 'start'))
  p.push(T(676, 24, 'every link engine-pinned', success, '600', 12, 'end'))
  // supply pills (chapter 1 + 2 gifts), positioned above their customers
  const pills = [
    { x: 8, w: 130, label: 'CH 2.3 · Σ-lists' },
    { x: 288, w: 112, label: 'CH 2.2 · De Morgan' },
    { x: 436, w: 100, label: 'CH 2.4 · NAND' },
    { x: 556, w: 120, label: 'CH 1.6 · BCD codes' },
  ]
  for (const s of pills) {
    p.push(`<rect x="${s.x}" y="46" width="${s.w}" height="30" rx="15" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.2"/>`)
    p.push(T(s.x + s.w / 2, 65, s.label, ink, '600', 11.5))
  }
  // down arrows with the law each carries
  p.push(arrow(73, 76, 73, 114, ink))
  p.push(T(81, 100, 'every map placement', muted, '600', 11, 'start'))
  p.push(arrow(344, 76, 392, 114, ink))
  p.push(T(350, 100, 'every re-wire', muted, '600', 11, 'end'))
  p.push(arrow(486, 76, 448, 114, ink))
  p.push(T(488, 100, 'two-level law', muted, '600', 11, 'start'))
  p.push(arrow(608, 76, 602, 114, ink))
  p.push(T(614, 100, 'never-occur', muted, '600', 11, 'start'))
  // the four seat boxes
  const seats = [
    { x: 14, tag: 'SEAT 3.1', title: 'The Map Method', kw: ['Gray wrap columns', 'pair·quad·octet law', 'cyclic flagship'] },
    { x: 190, tag: 'SEAT 3.2', title: 'Four Variables+', kw: ['corners form a quad', 'POS from the 0s', 'five-variable layers'] },
    { x: 366, tag: 'SEAT 3.3', title: 'NAND/NOR Wiring', kw: ['AND-OR → NAND-NAND', 'OR-AND → NOR-NOR', 'bubble push · AOI'] },
    { x: 542, tag: 'SEAT 3.4', title: "Don't-Cares + QM", kw: ['spend as 1 or as 0', 'the PI chart', 'forced minimum cover'] },
  ]
  for (const s of seats) {
    const cx = s.x + 59
    p.push(`<rect x="${s.x}" y="118" width="118" height="104" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.3"/>`)
    p.push(T(cx, 137, s.tag, accent, '700', 11))
    p.push(T(cx, 155, s.title, ink, '700', 12.5))
    for (let i = 0; i < 3; i++) p.push(T(cx, 174 + i * 16, s.kw[i], ink, '400', 11))
  }
  // between-seat arrows, one-line law labels in the gaps
  p.push(arrow(134, 170, 186, 170, ink))
  p.push(T(161, 163, 'scales up', muted, '600', 10))
  p.push(arrow(310, 170, 362, 170, ink))
  p.push(T(333, 163, 'POS→NOR', muted, '600', 9))
  p.push(arrow(486, 170, 538, 170, ink))
  p.push(T(513, 163, 'then QM', muted, '600', 10))
  // dashed return arc: 3.1's PIs come back as 3.4's chart rows
  p.push(`<path d="M 73 226 C 73 278, 470 278, 534 200" fill="none" stroke="${accent2}" stroke-width="1.6" stroke-dasharray="7 4"/>`)
  p.push(`<circle cx="73" cy="226" r="3" fill="${accent2}"/>`)
  p.push(`<polygon points="538,198 535.2,206.1 530.6,202.3" fill="${accent2}"/>`)
  p.push(T(300, 284, "3.1's prime implicants return as 3.4's chart rows", accent2, '600', 12))
  // handoff arrow to the chapter-4 band
  p.push(arrow(601, 230, 601, 292, accent2))
  p.push(T(609, 256, 'minimal forms', muted, '600', 11, 'start'))
  p.push(T(609, 272, '→ ch.4 inputs', muted, '600', 11, 'start'))
  // the chapter-4 band
  p.push(`<rect x="14" y="296" width="662" height="40" rx="8" fill="${muted}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"/>`)
  p.push(T(345, 314, 'CHAPTER 4 · Combinational Logic Design — specification → truth table → simplification → circuit', ink, '600', 12.5))
  p.push(T(345, 330, "adders · code converters · multiplexers — built on this unit's minimal forms", ink, '400', 11.5))
  // footer
  p.push(T(14, 352, "Solid arrows carry each seat's gift; the dashed arc returns 3.1's PIs as chart rows; the band hands off to ch.4.", muted, '400', 11, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 5.7 702 354.6" role="img" aria-label="The Unit 3 concept map: supply pills rain down from earlier chapters — chapter 2.3 Sigma-lists onto every map placement, chapter 2.2 De Morgan and chapter 2.4 NAND universality converging on the wiring seat, chapter 1.6 BCD codes carrying the never-occur cells to seat 3.4; the four seat boxes chain left to right — seat 3.1 The Map Method with Gray wrap columns, the pair-quad-octet law and the cyclic flagship; seat 3.2 Four Variables Plus with the corners quad, POS from the zeros and five-variable layers; seat 3.3 NAND/NOR Wiring with AND-OR to NAND-NAND, OR-AND to NOR-NOR and bubble push with AOI; seat 3.4 Don't-Cares plus QM with spend-as-1-or-0, the PI chart and the forced minimum cover — the between-seat arrows read scales up, POS to NOR, then QM; a dashed arc returns 3.1's prime implicants as 3.4's chart rows; and a bottom band hands the minimal forms to chapter 4's design procedure: specification, truth table, simplification, circuit." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks3Ra: Block[] = [
  { kind: 'heading', text: '3.R Unit 3 Completion Review' },

  {
    kind: 'para',
    text: "Chapter 2 shipped a complete algebra — postulates, a theorem ladder, canonical forms, and the gate families that sell it as silicon. But its simplification craft still ran on pattern-spotting. Absorption, the redundancy family, and consensus each fire only when a shape happens to be caught by the eye. Unit 3 turned that craft into an engineering discipline across four seats. The whole unit compresses into one sentence: chapter 2 gave us the algebra, and chapter 3 taught us to see it (3.1 and 3.2), wire it (3.3), and spend its freedoms (3.4). The seeing came first. Karnaugh maps fold a truth table into Gray-coded geometry, where merging minterms is a glance instead of a hunt. The wiring followed. De Morgan re-drew every minimal form as a one-gate-type network — NAND-NAND or NOR-NOR, gate for gate. The freedom came last. Don't-care cells bought literals at a discount, and the tabulation method mechanized the whole search when the eye gave out.",
  },

  { kind: 'heading', text: 'The Unit Arc in One Walk' },

  {
    kind: 'para',
    text: "Seat 3.1 opened with the map's confession of purpose. In Mano's own diagnosis, algebraic minimization is awkward because it lacks specific rules. The map is the specific rule: a pictorial truth table whose columns run in Gray order 00, 01, 11, 10, so that adjacent cells differ in exactly one literal. On three variables the wraparound became law. Column yz = 00 is adjacent to column yz = 10, because both carry y = 0 — and the pinned readings proved it: the quad $\\Sigma(0,2,4,6)$ reads $z'$ precisely because those two outer columns join. The group-size law set the exchange rate. A pair drops a minterm's three literals to two. A quad drops them to one. An octet drops them to zero — the constant 1. Then came the seat's honest centerpiece, the cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$: six legal pairs, no quad anywhere, every 1 sitting in exactly two pairs, and therefore no essential prime implicant at all. Two tied covers — $x'y' + yz' + xz$ and $x'z' + y'z + xy$, six literals apiece — taught the lesson examinations love: the minimum need not be unique, and either cover ships.",
  },

  {
    kind: 'para',
    text: "Seat 3.2 scaled the seeing to sixteen cells and taught three geometrical facts that examinations never stop testing. First, the corners. Rows and columns both wrap. So all four corner cells $\\{m_0, m_2, m_8, m_{10}\\}$ form one legal quad reading $y'w'$ — the single most-missed group on any paper. Second, the zeros. When the 0s are the sparser population, group them instead, read the complement, and cross one De Morgan bar. The POS witness $H$ fell to two 0-groups, $H' = x'y' + z'w$, and rose as $H = (x + y)(z + w')$ at four literals against the engine's eight-literal SOP of the ones. Third, the layers. A fifth variable splits the map into twin 16-cell layers. Mirror-symmetric cells merge and drop the layer variable, and the witness $K_2 = z'w' + A'x'zw$ showed both halves of that law in one function. Each of these flagships deserves its own recomputation below. That is exactly what the skills ladder is for.",
  },

  {
    kind: 'para',
    text: "Seat 3.3 was the handshake between algebra and economics. Since 2.4's census proved NAND and NOR universal, and since a board stocked with one gate type is cheaper to build, test, and lay out, the minimal forms of 3.1 and 3.2 deserved re-wiring rather than re-deriving. The two-level laws did the work. AND-OR becomes NAND-NAND and OR-AND becomes NOR-NOR, gate for gate, with De Morgan riding every bubble. The alternate graphic symbol made the nets readable — an AND shape with an output bubble draws the same gate as an OR shape with input bubbles, because $(ab)' = a' + b'$ holds on all four rows. The special blocks got their own ledger. AND-OR-INVERT realizes $(xy + zw)'$ as the factored $(x' + y')(z' + w')$ — four literals where its own SOP face demands eight. And multilevel bubble pushing took $x(y + z') + y'z$ down to four NANDs with every bubble paired. Even the 4-NAND XOR from 2.4's census returned, re-verified by this run's engine, as the closing callback.",
  },

  {
    kind: 'para',
    text: "Seat 3.4 delivered freedom and then, when freedom was not enough, the algorithm. Real specifications are incompletely specified. A BCD digit never takes the six combinations 1010 through 1111, so the designer may answer 0 or 1 there. The seat priced that freedom on the greater-than-4 detector: nine literals without the don't-cares, five with them. The code census generalized the trick. BCD, excess-3, and 2421 each forbid six combinations — but each forbids different ones, so the freedom map is a property of the code, not of the function. Then came the tabulation method — Quine's combine loop and McCluskey's chart — mechanizing what the map does by eye. Run 1 reproduced the cyclic flagship's six-pair tie in pure bookkeeping. Run 2 forced a unique answer, $x'w' + zw' + y'$, from three all-essential prime implicants. The unit's arc thus ends where it began: the same Σ-lists, now processed by an algorithm that scales past the eye's six-variable ceiling.",
  },

  {
    kind: 'figure',
    caption: "The Unit 3 concept map: chapter 1's and chapter 2's supplies rain down — 2.3's Σ-lists onto every map placement, 2.2's De Morgan and 2.4's NAND universality converging on the wiring seat with the two-level law, 1.6's BCD codes carrying the never-occur cells to 3.4; the four seats chain left to right (the craft scales up, the POS winner re-wires as NOR-NOR, then freedom and the chart), the dashed arc returns 3.1's prime implicants as 3.4's chart rows, and the bottom band hands the minimal forms to chapter 4's design procedure.",
    svg: dld3RConceptSvg(),
  },

  {
    kind: 'para',
    text: "The map's order is not decoration. Each seat borrows from its predecessors and lends to its successors — the Σ-list names the cells, the minimal SOP feeds the NAND net, the POS winner feeds the NOR net, the prime implicant becomes the chart row — and the self-test at the unit's end will spend exactly those seams, not the seats in isolation. Read the figure the way an examiner writes a question: start anywhere on it, and follow one arrow to its landing site. Every arrow in the picture is engine-pinned, and the sections below re-walk each one.",
  },

  { kind: 'heading', text: 'The Skills Ladder, Rung One: The Cyclic Flagship, Cold' },

  {
    kind: 'para',
    text: "The review's method is a skills ladder with four rungs — seeing, seeing bigger, wiring, and freedom. Each rung is certified by recomputing its flagship cold, from the pinned facts alone, with no peeking back. A chain you can recompute cold is a chain you own. A chain you can only recognize is a chain the examination hall will take from you. Rung one owns the map method's deepest case: the minterm list, the placement, the pairs, the essentiality census, and the tie. The cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$ carries all five moves in eight rows.",
  },

  {
    kind: 'para',
    text: "Placement first, because every later skill sits on it. The three-variable map's columns carry $yz$ in Gray order — 00, 01, 11, 10 — so the column sequence reads $m_0, m_1, m_3, m_2$ within each row band. The wraparound adjacency (column 00 to column 10, both with $y = 0$) is what makes the outer columns neighbors. Once the Σ-list fills the cells, the reading is pure exchange. A pair merges two minterms that differ in exactly one literal and drops that literal. A quad drops two. An octet drops all three and returns the constant 1. The biggest legal group is always the best trade. And legality is geometry — rectangles of $2^k$ cells in Gray space.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: "The group-size law is the unit's exchange rate",
    text: "Every minterm of three variables costs three literals; every legal group of $2^k$ cells costs $3 - k$. In five-year-old words: bigger rectangles make cheaper answers — a pair saves one literal, a quad saves two, an octet saves all three. A pair $(k = 1)$ reads two literals, a quad $(k = 2)$ one, an octet $(k = 3)$ zero — the full map $\\Sigma(0,\\ldots,7)$ is the constant 1, engine-verified. On four variables the same law runs $4 - k$, which is why the corner quad $y'w'$ $(k = 2)$ costs two literals while any single minterm of it costs four, and why an octet like $y$ or $z$ costs one. When two readings tie, count literals — the map's arithmetic is the algebra's price tag.",
  },

  {
    kind: 'derivation',
    title: 'The cyclic flagship as a chain — list, pairs, census, cover',
    statement: "Recompute $F = \\Sigma(0,1,2,5,6,7)$ from the bare list to a minimum cover, stating the essentiality verdict at every stage.",
    steps: [
      {
        label: 'Place the list',
        formula: "\\text{fill cells } 0,1,2,5,6,7 \\text{ on Gray columns } 00\\;01\\;11\\;10",
        explanation: "The Σ-list is the placement order: column $yz = 00$ holds $m_0$ and $m_4$, column 01 holds $m_1$ and $m_5$, column 11 holds $m_3$ and $m_7$, column 10 holds $m_2$ and $m_6$. Six cells fill, and the two empty cells ($m_3$, $m_4$) are what every would-be quad will trip over.",
      },
      {
        label: 'Hunt groups, biggest first',
        formula: "\\text{quads: NONE} \\qquad \\text{pairs: } \\{0,1\\},\\{0,2\\},\\{1,5\\},\\{2,6\\},\\{5,7\\},\\{6,7\\}",
        explanation: "Six 1s cannot make an octet, and the engine's exhaustive census returns NO quad — every four-cell rectangle catches an empty cell. Six legal pairs remain, each merging minterms that differ in exactly one literal: $\\{0,1\\} \\to x'y'$, $\\{0,2\\} \\to x'z'$, $\\{1,5\\} \\to y'z$, $\\{2,6\\} \\to yz'$, $\\{5,7\\} \\to xz$, $\\{6,7\\} \\to xy$.",
      },
      {
        label: 'Take the essentiality census',
        formula: "\\text{pairs per minterm} = \\{0{:}2,\\;1{:}2,\\;2{:}2,\\;5{:}2,\\;6{:}2,\\;7{:}2\\}",
        explanation: "A prime implicant is essential when it covers some 1 that no other prime implicant reaches — a minterm whose count here would be one. Here every count is two. So the census returns no essential prime implicant, and the map is officially cyclic.",
      },
      {
        label: 'Price the tied covers',
        formula: "x'y' + yz' + xz \\;(6 \\text{ literals}) \\qquad x'z' + y'z + xy \\;(6 \\text{ literals})",
        explanation: "Any cover needs at least three pairs — six minterms at two per pair — and both three-pair selections verify on all 8 rows. So both are minimal and neither is unique. Cover A pairs the corners one way; cover B pairs them the other; the engine prices both at six literals.",
      },
    ],
    result: "$F = x'y' + yz' + xz$, or equally $F = x'z' + y'z + xy$ — two minimum covers at 6 literals, no essential prime implicant anywhere on the map.",
  },

  {
    kind: 'example',
    title: "Illustration 1. Recompute the cyclic flagship cold: F = Σ(0,1,2,5,6,7) from list to map to pairs to a shipped cover",
    steps: [
      "Take the specification as a Σ-list and nothing else: $F = \\Sigma(0,1,2,5,6,7)$ over $xyz$ — no truth table drawn, no expression given, exactly how a catalog hands a function to an engineer.",
      "So, place the ones through Gray order: columns $yz = 00, 01, 11, 10$ hold $\\{m_0, m_4\\}, \\{m_1, m_5\\}, \\{m_3, m_7\\}, \\{m_2, m_6\\}$, and the list fills the top row at $m_0, m_1$ and $m_2$ — column 00, column 01, column 10 — and the bottom row at $m_5$ (column 01), $m_7$ (column 11) and $m_6$ (column 10).",
      "Now, hunt groups biggest first: six 1s rule out an octet, and no quad exists — the engine's census says NONE outright, so do not squint for one — which leaves the pairs.",
      "So, read every legal pair, each killing exactly one literal: $\\{0,1\\} \\to x'y'$, $\\{0,2\\} \\to x'z'$ (wraparound), $\\{1,5\\} \\to y'z$, $\\{2,6\\} \\to yz'$ (wraparound), $\\{5,7\\} \\to xz$, $\\{6,7\\} \\to xy$ — six pairs, six two-literal readings.",
      "Now, the essentiality census: count pairs per minterm — $\\{0{:}2, 1{:}2, 2{:}2, 5{:}2, 6{:}2, 7{:}2\\}$ — every 1 sits in exactly two pairs, so no pair is forced: the map is cyclic.",
      "Check a cover by walking the ones: A $= x'y' + yz' + xz$ covers $\\{0,1\\}$, $\\{2,6\\}$ and $\\{5,7\\}$ — all six minterms, each pair pulling its exact weight.",
      "Check the twin the same way: B $= x'z' + y'z + xy$ covers $\\{0,2\\}$, $\\{1,5\\}$ and $\\{6,7\\}$ — the same six ones through a different pairing, same six literals.",
      "Hence both covers are minimal — engine-verified equal to $F$ on all 8 rows — and the honest verdict is that the minimum is NOT unique: pick either, ship either, and say so.",
    ],
    answer: "$F = x'y' + yz' + xz$ and $F = x'z' + y'z + xy$ — two tied minimum covers, 6 literals each, zero essential prime implicants.",
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The cyclic trap — when the map refuses to choose',
    text: "Two failures visit the cyclic map. The first is forcing a quad that is not there: the engine's exhaustive census returns NONE — every four-cell rectangle on $F = \\Sigma(0,1,2,5,6,7)$ catches a 0 — so a 'bigger group' drawn on this map is a fiction that will not verify. The second is hunting for the answer: with every 1 in exactly two pairs, no essential prime implicant exists and no rule can break the tie — both $x'y' + yz' + xz$ and $x'z' + y'z + xy$ are minimal at six literals, engine-verified on all 8 rows. Write either one down and state the census; an answer without the census is a guess wearing a diagram.",
  },

  {
    kind: 'equation',
    latex: "F \\;=\\; x'y' + yz' + xz \\;=\\; x'z' + y'z + xy",
    note: "Two distinct minimum covers of the cyclic flagship $\\Sigma(0,1,2,5,6,7)$ — both 6 literals, both engine-verified on all 8 rows. The minimum is not unique, and either cover ships; the essentiality census (all counts two) is the certificate that no third, cheaper cover is hiding.",
  },

  {
    kind: 'terms',
    items: [
      {
        term: 'prime implicant',
        def: "A legal group not contained in any bigger legal group — maximal, so it cannot be grown, and dropping any of its literals would break it. In five-year-old words: a prime implicant is a rectangle that has grown as big as it can — one more row or column in any direction and it stops being legal. On the cyclic flagship the six pairs are all prime because no quad exists; in the tabulation method a term that nobody combines is prime by construction.",
      },
      {
        term: 'essential prime implicant',
        def: "A prime implicant that covers at least one 1 no other prime implicant reaches — a minterm whose chart column carries exactly one X. Essentials are forced: every minimum cover contains all of them. The cyclic flagship has none; the tabulation run of 3.4 has three, and they are the whole cover.",
      },
      {
        term: 'cyclic map',
        def: "A map on which every 1 sits in two or more prime implicants, so no essential exists and the minimum cover is a choice among ties. The flagship $\\Sigma(0,1,2,5,6,7)$ is the canonical example: six pairs, pairs-per-minterm all two, two tied covers at six literals.",
      },
      {
        term: "don't-care condition",
        def: "An input combination the specification never uses — the six forbidden cells of a BCD digit, for instance — where the output may be 0 or 1, whichever is cheaper. In five-year-old words: an X cell is a free sticker — you may place it in any group that helps you, but nobody can make you place it. An X may join any group or none, but a group may never require the function to answer on a cell the code forbids: spend an X, never force one.",
      },
      {
        term: 'two-level implementation',
        def: "A circuit whose signal path passes through at most two gates — the AND-OR shape of an SOP, the OR-AND shape of a POS. The wiring laws convert exactly these: AND-OR to NAND-NAND and OR-AND to NOR-NOR, gate for gate, one gate type per net, bubbles paired at every hop.",
      },
    ],
  },

  {
    kind: 'para',
    text: "Rung one, certified: the list becomes a picture, the picture becomes pairs, the census decides what is forced, and the tie — when it comes — is reported honestly rather than resolved by wishful grouping. Two of the review's skills live here: placement and group reading. The self-test will demand both cold. Rung two stretches the same craft onto sixteen cells, where the geometry starts hiding its best groups in the corners.",
  },
]

// ==================== seat 3.R — part-dld3R-b.ts ====================

// part-dld3R-b.ts — seat 3.R 'Unit 3 Completion Review', chunk b (RUN 22 audit-repair).
// MIDDLE THIRD: rung two of the skills ladder — the four-variable craft (corners,
// POS-by-zeros, five-variable layers) with the ladder-panel figure — and rung
// three, the wiring laws (NAND-NAND, NOR-NOR with Illustration 2 taking H from
// zeros to NOR-NOR, the AOI ledger, multilevel bubble pushing). RUN 22 repairs:
// rung four (freedom + QM, Illustration 3) now lives in part c per this seat's
// mandated layout; the row-6 spot-check in Illustration 2 re-evaluated — (z + w')
// at 0110 is (1 + 1), not (1 + 0); the pair {0,8} reads y'z'w' (m0 = 0000 and
// m8 = 1000 share y = 0, z = 0, w = 0). Every number is pinned in pins-dld3.txt
// or derived from it in one step.

function dld3RLadderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  // header
  p.push(T(14, 24, 'The skills ladder — four rungs, one flagship each', ink, '700', 13.5, 'start'))
  p.push(T(676, 24, 'recompute each one cold', success, '600', 12, 'end'))
  // band geometry: four bands of height 80
  const bandY = [36, 124, 212, 300]
  const tags = [
    { tag: 'RUNG 1 — SEEING', color: accent, seat: 'seat 3.1 · lists → maps', f1: 'cyclic F = Σ(0,1,2,5,6,7)', f2: 'six pairs · no essential PI' },
    { tag: 'RUNG 2 — BIGGER MAPS', color: accent, seat: 'seat 3.2 · corners · 0s · layers', f1: "y + y'w' · E = z + y'w'", f2: "H = (x+y)(z+w') via the 0s" },
    { tag: 'RUNG 3 — WIRING', color: accent2, seat: 'seat 3.3 · one gate type', f1: 'AND-OR → NAND-NAND net', f2: 'AOI: 8 literals → 4 factored' },
    { tag: 'RUNG 4 — FREEDOM + QM', color: success, seat: 'seat 3.4 · X cells · the chart', f1: 'BCD: 5 literals vs 9 pure', f2: "forced: x'w' + zw' + y'" },
  ]
  for (let b = 0; b < 4; b++) {
    const y = bandY[b]
    p.push(`<rect x="14" y="${y}" width="662" height="80" rx="8" fill="${accent}" fill-opacity="0.07" stroke="${accent}" stroke-width="1.2"/>`)
    p.push(T(24, y + 21, tags[b].tag, tags[b].color, '700', 12.5, 'start'))
    p.push(T(24, y + 38, tags[b].seat, muted, '600', 11.5, 'start'))
    p.push(T(24, y + 55, tags[b].f1, ink, '400', 11.5, 'start'))
    p.push(T(24, y + 71, tags[b].f2, ink, '400', 11.5, 'start'))
  }
  // ---- rung 1 mini: the cyclic 2x4 map with cover A notes
  {
    const gx = 272, gy = 56, cw = 24, ch = 20
    const cols = ['00', '01', '11', '10']
    for (let j = 0; j < 4; j++) p.push(T(gx + cw * j + cw / 2, gy - 5, cols[j], muted, '600', 10))
    p.push(T(gx - 5, gy + ch / 2 + 3, '0', muted, '600', 10, 'end'))
    p.push(T(gx - 5, gy + ch + ch / 2 + 3, '1', muted, '600', 10, 'end'))
    // ones: row0 -> m0(c0), m1(c1), m2(c3); row1 -> m5(c1), m7(c2), m6(c3)
    const ones: Array<[number, number]> = [[0, 0], [0, 1], [0, 3], [1, 1], [1, 2], [1, 3]]
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 4; j++) {
        const on = ones.some(([a, c]) => a === i && c === j)
        if (on) p.push(`<rect x="${gx + cw * j}" y="${gy + ch * i}" width="${cw}" height="${ch}" fill="${accent}" fill-opacity="0.18"/>`)
        p.push(T(gx + cw * j + cw / 2, gy + ch * i + ch / 2 + 3.5, on ? '1' : '0', on ? accent : muted, on ? '700' : '400', 10))
      }
    }
    p.push(`<rect x="${gx}" y="${gy}" width="${cw * 4}" height="${ch * 2}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
    p.push(`<line x1="${gx + cw}" y1="${gy}" x2="${gx + cw}" y2="${gy + ch * 2}" stroke="${muted}" stroke-width="1"/>`)
    p.push(`<line x1="${gx + cw * 2}" y1="${gy}" x2="${gx + cw * 2}" y2="${gy + ch * 2}" stroke="${muted}" stroke-width="1"/>`)
    p.push(`<line x1="${gx + cw * 3}" y1="${gy}" x2="${gx + cw * 3}" y2="${gy + ch * 2}" stroke="${muted}" stroke-width="1"/>`)
    p.push(`<line x1="${gx}" y1="${gy + ch}" x2="${gx + cw * 4}" y2="${gy + ch}" stroke="${muted}" stroke-width="1"/>`)
    p.push(T(390, 66, 'every 1 sits in exactly two pairs —', ink, '400', 11.5, 'start'))
    p.push(T(390, 82, 'the census kills every essential', ink, '400', 11.5, 'start'))
    p.push(T(390, 100, "A: x'y' + yz' + xz · B: x'z' + y'z + xy", ink, '600', 11.5, 'start'))
    p.push(T(390, 112, 'both 6 literals — either ships', muted, '400', 11, 'start'))
  }
  // ---- rung 2 mini: twin 4x4 maps for H (1s and 0s), 0-quads outlined
  {
    const draw4 = (ox: number, markOnes: boolean): void => {
      const gy = 140, cw = 12, chh = 12
      const cols = ['00', '01', '11', '10']
      for (let j = 0; j < 4; j++) p.push(T(ox + cw * j + cw / 2, gy - 4, cols[j], muted, '400', 9))
      for (let i = 0; i < 4; i++) p.push(T(ox - 3, gy + chh * i + chh / 2 + 3, cols[i], muted, '400', 9, 'end'))
      // H ones = {4,6,7,8,10,11,12,14,15}; zeros = {0,1,2,3,5,9,13}
      const isOne = (m: number) => [4, 6, 7, 8, 10, 11, 12, 14, 15].includes(m)
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          const xyv = ['00', '01', '11', '10'][i]
          const zwv = ['00', '01', '11', '10'][j]
          const x = xyv[0] === '1' ? 1 : 0, y = xyv[1] === '1' ? 1 : 0
          const z = zwv[0] === '1' ? 1 : 0, w = zwv[1] === '1' ? 1 : 0
          const m = 8 * x + 4 * y + 2 * z + w
          const on = isOne(m)
          if (markOnes && on) p.push(`<rect x="${ox + cw * j}" y="${gy + chh * i}" width="${cw}" height="${chh}" fill="${accent}" fill-opacity="0.18"/>`)
          if (!markOnes && !on) p.push(`<rect x="${ox + cw * j}" y="${gy + chh * i}" width="${cw}" height="${chh}" fill="${accent2}" fill-opacity="0.15"/>`)
          p.push(T(ox + cw * j + cw / 2, gy + chh * i + chh / 2 + 3, on ? '1' : '0', on ? (markOnes ? accent : muted) : (markOnes ? muted : accent2), markOnes === on ? '700' : '400', 9))
        }
      }
      p.push(`<rect x="${ox}" y="${gy}" width="${cw * 4}" height="${chh * 4}" fill="none" stroke="${ink}" stroke-width="1.2"/>`)
      for (let k = 1; k < 4; k++) {
        p.push(`<line x1="${ox + cw * k}" y1="${gy}" x2="${ox + cw * k}" y2="${gy + chh * 4}" stroke="${muted}" stroke-width="0.8"/>`)
        p.push(`<line x1="${ox}" y1="${gy + chh * k}" x2="${ox + cw * 4}" y2="${gy + chh * k}" stroke="${muted}" stroke-width="0.8"/>`)
      }
    }
    draw4(272, true)
    draw4(352, false)
    // the two 0-quads outlined on the 0s map: row 0 (x'y') and column zw=01 (z'w)
    p.push(`<rect x="352" y="140" width="48" height="12" fill="none" stroke="${accent2}" stroke-width="1.6"/>`)
    p.push(`<rect x="364" y="140" width="12" height="48" fill="none" stroke="${accent2}" stroke-width="1.6" stroke-dasharray="4 2.5"/>`)
    p.push(T(296, 200, 'the 1s', muted, '600', 10))
    p.push(T(376, 200, 'the 0s', accent2, '600', 10))
    p.push(T(430, 154, "H's zeros group cleanly:", ink, '600', 11.5, 'start'))
    p.push(T(430, 170, "H' = x'y' + z'w", ink, '400', 11.5, 'start'))
    p.push(T(430, 186, "→ H = (x+y)(z+w')", ink, '600', 11.5, 'start'))
    p.push(T(430, 200, 'POS 4 literals · SOP of the 1s: 8', muted, '400', 11, 'start'))
  }
  // ---- rung 3 mini: the all-NAND net for the cyclic cover
  {
    const gate = (x: number, y: number, w: number, h: number, label: string, fs: number): void => {
      p.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#ffffff" fill-opacity="0.0" stroke="${ink}" stroke-width="1.4"/>`)
      p.push(T(x + w / 2, y + h / 2 + 3.5, label, ink, '600', fs))
    }
    const bubble = (cx: number, cy: number, r: number): void => {
      p.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
    }
    p.push(T(282, 237, "x'·y'", ink, '400', 10.5, 'end'))
    p.push(T(282, 255, "y·z'", ink, '400', 10.5, 'end'))
    p.push(T(282, 273, 'x·z', ink, '400', 10.5, 'end'))
    gate(290, 227, 34, 14, 'NAND', 9)
    gate(290, 245, 34, 14, 'NAND', 9)
    gate(290, 263, 34, 14, 'NAND', 9)
    bubble(327.5, 234, 2.5)
    bubble(327.5, 252, 2.5)
    bubble(327.5, 270, 2.5)
    gate(560, 238, 40, 30, 'NAND', 10)
    bubble(602.5, 253, 3)
    p.push(`<line x1="330" y1="234" x2="556" y2="245" stroke="${ink}" stroke-width="1.2"/>`)
    p.push(`<line x1="330" y1="252" x2="556" y2="253" stroke="${ink}" stroke-width="1.2"/>`)
    p.push(`<line x1="330" y1="270" x2="556" y2="261" stroke="${ink}" stroke-width="1.2"/>`)
    p.push(`<line x1="605.5" y1="253" x2="640" y2="253" stroke="${ink}" stroke-width="1.4"/>`)
    p.push(T(648, 257, 'F', ink, '700', 11.5, 'start'))
    p.push(T(430, 288, '2 NOT + 3 NAND2 + 1 NAND3 — one gate type', muted, '400', 10.5, 'start'))
  }
  // ---- rung 4 mini: the prime-implicant chart with essential columns shaded
  {
    const cols = ['0', '1', '2', '3', '4', '6', '8', '9', '10', '14']
    const gx = 330, gy = 326, cw = 13, chh = 12
    for (let j = 0; j < 10; j++) p.push(T(gx + cw * j + cw / 2, gy - 4, cols[j], muted, '600', 8.5))
    const essential = [1, 3, 4, 6, 7, 9]
    for (const j of essential) p.push(`<rect x="${gx + cw * j}" y="${gy}" width="${cw}" height="${chh * 3}" fill="${success}" fill-opacity="0.14"/>`)
    p.push(`<rect x="${gx}" y="${gy}" width="${cw * 10}" height="${chh * 3}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
    for (let k = 1; k < 10; k++) p.push(`<line x1="${gx + cw * k}" y1="${gy}" x2="${gx + cw * k}" y2="${gy + chh * 3}" stroke="${muted}" stroke-width="0.8"/>`)
    for (let k = 1; k < 3; k++) p.push(`<line x1="${gx}" y1="${gy + chh * k}" x2="${gx + cw * 10}" y2="${gy + chh * k}" stroke="${muted}" stroke-width="0.8"/>`)
    const X = (j: number, row: number): string => T(gx + cw * j + cw / 2, gy + chh * row + chh / 2 + 4, 'X', ink, '700', 10)
    p.push(T(gx - 6, gy + chh * 0 + chh / 2 + 4, "x'w'", ink, '600', 10, 'end'))
    p.push(T(gx - 6, gy + chh * 1 + chh / 2 + 4, "zw'", ink, '600', 10, 'end'))
    p.push(T(gx - 6, gy + chh * 2 + chh / 2 + 4, "y'", ink, '600', 10, 'end'))
    for (const j of [0, 2, 4, 5]) p.push(X(j, 0))
    for (const j of [2, 5, 8, 9]) p.push(X(j, 1))
    for (const j of [0, 1, 2, 3, 6, 7, 8]) p.push(X(j, 2))
    p.push(T(490, 336, 'every shaded column carries', ink, '600', 11, 'start'))
    p.push(T(490, 352, 'exactly one X — so all three', ink, '400', 11, 'start'))
    p.push(T(490, 368, 'PIs are essential', success, '600', 11, 'start'))
  }
  // footer
  p.push(T(14, 394, 'Each rung ends in a flagship this review recomputes cold — climb them in order; each rung assumes the one below.', muted, '400', 11, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 404" role="img" aria-label="The skills ladder as four stacked bands. Rung 1, seeing, seat 3.1, lists to maps: a two-row four-column cyclic map with ones at m0, m1, m2, m5, m6, m7, the census that every 1 sits in exactly two pairs, and the two tied covers A equals x-prime y-prime plus y z-prime plus x z and B equals x-prime z-prime plus y-prime z plus x y, both six literals. Rung 2, bigger maps, seat 3.2, corners, zeros and layers: twin four-by-four maps for H, the ones map on the left and the zeros map on the right with the top-row quad x-prime y-prime and the column quad z-prime w outlined, reading H prime equals x-prime y-prime plus z-prime w, H equals (x plus y)(z plus w-prime), POS four literals against SOP eight. Rung 3, wiring, seat 3.3, one gate type: three two-input NAND gates labeled x-prime y-prime, y z-prime and x z feeding one three-input NAND, census two NOT plus three NAND2 plus one NAND3. Rung 4, freedom plus QM, seat 3.4, X cells and the chart: the three-row prime-implicant chart for x-prime w-prime, z w-prime and y-prime with the essential columns shaded, every shaded column carrying exactly one X." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks3Rb: Block[] = [
  { kind: 'heading', text: 'Rung Two: Corners, Zeros and Layers' },

  {
    kind: 'para',
    text: "The four-variable map is the workhorse of real design, and its geometry doubles the trickery. Rows carry $xy$ in Gray order 00, 01, 11, 10. Columns carry $zw$ the same way. Each cell is the minterm $8x + 4y + 2z + w$, and every cell has exactly four neighbors — left, right, up, down, all with wraparound. Both axes wrap at once, which is the rung's first fact: the four corners $\\{m_0, m_2, m_8, m_{10}\\}$ share $y = 0$ and $w = 0$ and form one legal quad reading $y'w'$. The engine pins that reading on this rung's witnesses. And the naive alternative — pairing the corners off as two edge pairs — is the most expensive habit on the examination floor. When a map looks corner-heavy, the answer is one quad, not two pairs.",
  },

  {
    kind: 'para',
    text: "The corner drill itself is the pinned flagship $F = \\Sigma(0,2,4,5,6,7,8,10,12,13,14,15)$ — twelve minterms on a sixteen-cell map. The two middle rows fill completely: the octet $\\{4,5,6,7,12,13,14,15\\}$ reads $y$ in a single literal and swallows eight of the twelve. The corners $\\{0,2,8,10\\}$ supply the rest as the wraparound quad $y'w'$. The reading $y + y'w'$ — engine-verified equal to the Σ-list on all 16 rows — costs three literals where the canonical spelling would spend twelve minterms of four literals each, 48 in all. The teaching point is the corners. Without the wraparound law, those four 1s look like two scattered pairs. With it, they are one quad.",
  },

  {
    kind: 'para',
    text: "The second witness turns the corners from a convenience into a necessity. $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$ again reads an octet $z$ — the two middle columns — plus the same corner quad, so $E = z + y'w'$. But here the census turns dramatic. M0's only pairs are $\\{0,2\\} = x'y'w'$ and $\\{0,8\\} = y'z'w'$, and both are subsumed by the corner quad. So $m_0$ and $m_8$ each lie in exactly one prime implicant — $y'w'$ is essential, and no cover may omit it. The naive reading — pairing m0 with m2 and m8 with m10 separately — spends $x'y'w' + xy'w' = 6$ literals to do what the corner quad does in 2. The engine's essential census is the certificate, and the rung's rule follows: when a minterm has exactly one witness, its group is forced.",
  },

  {
    kind: 'para',
    text: "The zeros came next, with the POS witness $H$: ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$, zeros at $\\{0,1,2,3,5,9,13\\}$. Nine 1s against seven 0s — the sparser population wins. The zeros group as the top row $x'y'$ and the column $z'w$, sharing m1 perfectly legally. Reading the complement gives $H' = x'y' + z'w$, and one De Morgan crossing turns it into $H = (x + y)(z + w')$, engine-verified against the ones-list on all 16 rows. The price comparison is the point. The POS costs two factors of two literals — four in all. The engine's brute-force minimum SOP of the ones, $yw' + yz + xw' + xz$, spends four terms and eight literals. On this function the product of sums wins outright, and Illustration 2 below wires the winner.",
  },

  {
    kind: 'para',
    text: "A fifth variable splits the craft into layers, and the layer law is two sentences. Same cell on both layers: merge the two quads into an octet and drop the layer variable. Single layer only: keep the layer literal on the term. The witness $K_2 = \\Sigma(0,3,4,7,8,12,16,20,24,28)$ runs both rules at once. Layer $A = 0$ carries ones at $\\{0,3,4,7,8,12\\}$ and layer $A = 1$ at $\\{16,20,24,28\\}$. The $z = 0, w = 0$ quad exists on both layers, so it merges into the octet $z'w'$ with $A$ gone. But the pair $\\{3,7\\}$ lives only on layer $A = 0$, so it must carry $A'$ — a cross-layer pair $\\{3,19\\}$ would drop $A$, except that m19 is a 0, so the layer literal stays. The result, $K_2 = z'w' + A'x'zw$, is engine-verified on all 32 rows. And six variables simply stack four layers — past which, honestly, the eye is lost.",
  },

  {
    kind: 'figure',
    caption: "The skills ladder: four rungs, each with its flagship in miniature — rung one's cyclic map with six 1s, the every-1-in-two-pairs census and the tied covers A and B; rung two's twin maps for H, the 1s on the left and the two 0-quads (row x'y' and column z'w) outlined on the right; rung three's all-NAND net, three two-input NANDs feeding one three-input NAND at census 2 NOT + 3 NAND2 + 1 NAND3; rung four's prime-implicant chart with the essential columns shaded, every shaded column carrying exactly one X.",
    svg: dld3RLadderSvg(),
  },

  {
    kind: 'para',
    text: "The panel is the unit's spine, and it reads bottom-up as a dependency chain: the wiring rung assumes a finished minimal form, the minimal form assumes a grouped map, and the chart assumes the prime-implicant concept. Each rung's flagship is recomputed somewhere in this review — the cyclic map and its tie in Illustration 1, H's twin reading in Illustration 2, the chart's forced cover in Illustration 3. Climb them in order. The self-test at the end assumes all four without re-teaching any.",
  },

  { kind: 'heading', text: 'Rung Three: The Wiring Laws' },

  {
    kind: 'para',
    text: "Why re-wire at all? Because 2.4's census proved NAND and NOR universal. And because a board built from one gate type is cheaper to stock, simpler to test, and denser to lay out — the quad two-input NAND in a single TTL package was, by most accounts, the best-selling logic chip of its era, and the families still lead with it. The seat's question was therefore not whether to use NAND, but how to convert a minimal SOP into an all-NAND net without re-deriving anything. The answer is a pair of two-level laws, and both of them are De Morgan wearing copper.",
  },

  {
    kind: 'para',
    text: "The first law converts AND-OR to NAND-NAND in one move. Complement the whole sum-of-products, push one bar inward with De Morgan, and the OR of products becomes a NAND of NANDs — $F = AB + CD = \\big((AB)' \\cdot (CD)'\\big)'$, gate for gate. The pinned net realizes the cyclic cover A $= x'y' + yz' + xz$: three two-input NANDs, one per product, feed a three-input NAND at the output, and the two complemented literals cost two input inverters. The census reads 2 NOT + 3 two-input NAND + 1 three-input NAND, engine-simulated equal to $F$ on all 8 rows. The alternate graphic symbol keeps such nets readable: an AND shape with an output bubble and an OR shape with input bubbles draw the same physical gate, because $(ab)' = a' + b'$ holds on all four rows. The discipline is bubble-to-bubble — every bubble drawn on a wire must meet another. So the logic reads AND-OR while the silicon counts NANDs.",
  },

  {
    kind: 'formula',
    name: 'The two-level NAND law',
    latex: "F = AB + CD \\;\\Longleftrightarrow\\; F = \\overline{\\overline{AB}\\cdot\\overline{CD}}",
    note: "One De Morgan bar over the whole sum-of-products turns the OR into a NAND of NANDs — the AND-OR diagram re-wires gate for gate, bubbles pairing at every hop, and the net census reads one first-level NAND per product plus one output NAND of matching width.",
  },

  {
    kind: 'para',
    text: "The dual law converts OR-AND to NOR-NOR the same way, and the engine's witness $(x + y')(x' + z)$ — two input NORs into one output NOR — verifies on all 8 rows. Which functions want it? Products of sums — and rung two just built one. $H = (x + y)(z + w')$ is the natural NOR-NOR customer: four literals of POS that re-wire into three NOR gates and a single inverter. That chain — zeros to groups to sums to NORs — is Illustration 2's job, and it is the review's longest single walk.",
  },

  {
    kind: 'formula',
    name: 'The POS-by-zeros law',
    latex: "H = \\overline{H'} = \\overline{x'y' + z'w} = (x + y)(z + w')",
    note: "Group the zeros, read the complement as a SOP, then let one De Morgan crossing turn every product into a sum and flip every literal — the maxterm reading in one line. Price both populations before committing: on H the zeros' four literals beat the ones' eight.",
  },

  {
    kind: 'example',
    title: "Illustration 2. Take H from its zeros to NOR-NOR in one chain",
    steps: [
      "Take H as the engine pins it: ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$ and zeros at $\\{0,1,2,3,5,9,13\\}$ — nine 1s against seven 0s, and the zeros are the sparser, tidier population.",
      "So, group the zeros on the four-variable map: the top row $xy = 00$ holds minterms 0, 1, 2, 3 — a quad reading $x'y'$ — and the column $zw = 01$ holds 1, 5, 9, 13 — a quad reading $z'w$ — the two quads sharing m1, perfectly legally.",
      "Now, read the complement as a SOP: $H' = x'y' + z'w$, engine-verified against the zeros list on all 16 rows.",
      "So, cross the bar once with De Morgan: $H = (x'y' + z'w)' = (x'y')'(z'w)' = (x + y)(z + w')$ — every product a sum, every literal flipped, no half-crossings.",
      "Check the price both ways before wiring: the POS costs 2 sums × 2 literals = 4, while the engine's brute-force minimum SOP of the ones is $yw' + yz + xw' + xz$ — four terms, 8 literals. The POS wins this function.",
      "Now, re-wire the winner: an OR-AND diagram — two OR gates feeding one AND — converts gate for gate to NOR-NOR by complementing every gate output while pushing bubbles inward; every bubble pairs, and the logic still reads OR-AND on the diagram.",
      "So, the net: $\\mathrm{NOR}(x, y)$ and $\\mathrm{NOR}(z, w')$ at the inputs, their outputs feeding an output NOR — $\\big((x+y)' + (z+w')'\\big)' = (x+y)(z+w')$ exactly — with one inverter (itself a NOR wired as NOT) manufacturing $w'$: three 2-input NORs plus the inverter in total.",
      "Check at row 6, $xyzw = 0110$: the formula gives $(0+1)(1+1) = 1$ — minterm 6 is a 1 as promised; and at row 1, $xyzw = 0001$: $(0+0)(0+0) = 0$ — the zero list holds.",
      "Hence H closes the chain: zeros $\\to x'y' + z'w \\to (x+y)(z+w') \\to$ three NORs and an inverter — 3.2's POS winner is 3.3's NOR-NOR customer, exactly as the connections table promises.",
    ],
    answer: "$H = (x + y)(z + w')$ — POS 4 literals against the SOP's 8, wired as three 2-input NORs plus one inverter for $w'$, engine-verified on all 16 rows.",
  },

  {
    kind: 'para',
    text: "The special blocks earned their own ledger. AND-OR-INVERT computes $(xy + zw)'$ in one package, and its two faces price wildly differently. Minimized as a SOP, the output's ones — $\\Sigma(0,1,2,4,5,6,8,9,10)$, engine-pinned — demand four quads: $x'z' + x'w' + y'z' + y'w'$, every one essential (m5 sits only in $x'z'$, m6 only in $x'w'$, m9 only in $y'z'$, m10 only in $y'w'$), for 8 literals. Factored once by De Morgan, the same function is $(x' + y')(z' + w')$ — 4 literals, half the price. The AOI block is that factorization in silicon: one chip realizing what the SOP face spells out in eight literals. Its dual, OR-AND-INVERT, mirrors the trick for POS-shaped functions.",
  },

  {
    kind: 'para',
    text: "Multilevel circuits yield to the same craft, pushed one gate at a time. The seat's witness $F = x(y + z') + y'z$ went all-NAND in four gates: $g_1 = \\mathrm{NAND}(y, y) = y'$ (a tied-input NAND is the inverter), $g_2 = \\mathrm{NAND}(g_1, z) = (y'z)' = y + z'$, $g_3 = \\mathrm{NAND}(x, g_2) = (x(y + z'))'$, and the output $\\mathrm{NAND}(g_3, g_2) = g_3' + g_2' = x(y + z') + y'z$ exactly — four NANDs, zero other gate types, engine-verified on all 8 rows. The procedure is the algorithm. Complement a gate's output while moving the bubble inward. Pair every bubble you create. Insert double bubbles freely because they cancel. Never leave an unpaired bubble at an input or the output. And the rung closes where chapter 2's census left off: XOR itself — the parity gate — falls to four NANDs, the construction re-verified by this run's engine.",
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The wiring laws, one box',
    text: "Two-level law 1: AND-OR ≡ NAND-NAND — $F = AB + CD = \\big((AB)'(CD)'\\big)'$, one De Morgan bar, gate for gate. Two-level law 2: OR-AND ≡ NOR-NOR, the exact dual — sums feed NORs and the product becomes a NOR of NORs. The macro blocks: AOI realizes $(xy + zw)'$ as $(x' + y')(z' + w')$ in one package; OAI is its mirror. The discipline: bubbles always pair — an output bubble feeds an input bubble — and a tied-input NAND or NOR is the inverter. Every census in this box is engine-pinned: the cyclic cover's 2 NOT + 3 NAND2 + 1 NAND3, the NOR-NOR witness on all 8 rows, the AOI's 8-versus-4 literals, the 4-NAND XOR on all 4 rows.",
  },

  {
    kind: 'para',
    text: "Rung three, certified: given a minimal form, the wiring is mechanical — one bar of De Morgan per level, bubbles paired at every hop, one gate type on the board. What the rung never did was question the form itself. It assumed 3.1 and 3.2 had already minimized. Rung four breaks that assumption — freedom changes what minimal means, and the algorithm guarantees the search finds it.",
  },

]

// ==================== seat 3.R — part-dld3R-c.ts ====================

// part-dld3R-c.ts — seat 3.R 'Unit 3 Completion Review', chunk c (RUN 22).
// LAST THIRD: rung four of the skills ladder — freedom and the algorithm (the
// BCD > 4 detector at 5 vs 9 literals, QM Run 1's cyclic chart, QM Run 2's
// forced cover, Illustration 3 spending d(11) so the octet y' appears); the
// cross-seat connections table; the bridge to chapter 4's design procedure; the
// unit close; then the quiz (key [4,0,3,1,2] per the pin census) and the
// exercises, which ARE the whole-unit self-test — ten drills, L1/L2/L3, three
// solution figures (the H zeros-to-NOR-NOR combo, the BCD detector map, the
// full worked QM chart). Every number is pinned in pins-dld3.txt or derived
// from it in one step.

/* ------------------------------------------------------------------ */
/* Solution-figure builders (house palette, thin lines, halo text)     */
/* ------------------------------------------------------------------ */

/** L2 solution figure: H's map of zeros with both 0-quads + the NOR-NOR net. */
function dld3RZerosNorSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const L = (x1: number, y1: number, x2: number, y2: number, c: string, w = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`
  const p: string[] = []
  p.push(T(14, 24, 'H — group the zeros, read the POS, re-wire to NOR-NOR', ink, '700', 13.5, 'start'))
  // ---- left: the four-variable map, the seven 0s shaded and bold
  const rowVals = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const gray = ['00', '01', '11', '10']
  const x0 = 88, y0 = 58, cw = 44, ch = 44
  const ones = [4, 6, 7, 8, 10, 11, 12, 14, 15]
  p.push(T(x0, 40, 'zw', muted, '600', 10, 'start'))
  for (let c = 0; c < 4; c++) p.push(T(x0 + cw * c + cw / 2, 50, gray[c], muted, '600', 11))
  p.push(T(60, 84, 'xy', muted, '600', 10, 'end'))
  for (let r = 0; r < 4; r++) p.push(T(x0 - 8, y0 + ch * r + ch / 2 + 4, gray[r], muted, '600', 11, 'end'))
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const cx = x0 + cw * c, cy = y0 + ch * r
      const on = ones.includes(m)
      if (!on) p.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${accent2}" fill-opacity="0.12"/>`)
      p.push(T(cx + 4, cy + 11, `${m}`, muted, '400', 9, 'start'))
      p.push(T(cx + 26, cy + 31, on ? '1' : '0', on ? ink : accent2, on ? '400' : '700', 13))
    }
  }
  p.push(`<rect x="${x0}" y="${y0}" width="${cw * 4}" height="${ch * 4}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
  for (let k = 1; k < 4; k++) {
    p.push(L(x0 + cw * k, y0, x0 + cw * k, y0 + ch * 4, muted, 0.8))
    p.push(L(x0, y0 + ch * k, x0 + cw * 4, y0 + ch * k, muted, 0.8))
  }
  // the two 0-quads: the top row (solid) and the zw = 01 column (dashed)
  p.push(`<rect x="${x0 + 3}" y="${y0 + 3}" width="${cw * 4 - 6}" height="${ch - 6}" fill="none" stroke="${accent2}" stroke-width="1.8"/>`)
  p.push(`<rect x="${x0 + cw + 7}" y="${y0 + 7}" width="${cw - 14}" height="${ch * 4 - 14}" fill="none" stroke="${accent2}" stroke-width="1.8" stroke-dasharray="5 3"/>`)
  p.push(T(x0, 256, "0-quads: top row x'y' (solid) + column z'w (dashed), sharing m1", accent2, '600', 11, 'start'))
  p.push(T(x0, 276, "H' = x'y' + z'w   →   H = (x + y)(z + w')", ink, '700', 12.5, 'start'))
  p.push(T(x0, 296, "POS 4 literals · the 1s' best SOP costs 8 (yw' + yz + xw' + xz)", muted, '400', 10.5, 'start'))
  // ---- right: the NOR-NOR net, gate for gate
  p.push(T(505, 44, 'OR-AND → NOR-NOR, gate for gate', muted, '600', 11.5))
  p.push(T(336, 116, 'x', ink, '600', 11.5, 'end'))
  p.push(T(336, 136, 'y', ink, '600', 11.5, 'end'))
  p.push(L(340, 112, 372, 112, ink))
  p.push(L(340, 132, 372, 132, ink))
  p.push(`<rect x="372" y="100" width="46" height="44" rx="4" fill="#ffffff" fill-opacity="0" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(T(395, 126, 'NOR', ink, '600', 10.5))
  p.push(`<circle cx="423.5" cy="122" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(427, 122, 480, 158, ink))
  p.push(T(336, 212, 'z', ink, '600', 11.5, 'end'))
  p.push(T(328, 232, 'w', ink, '600', 11.5, 'end'))
  p.push(L(340, 208, 372, 208, ink))
  p.push(L(332, 228, 336, 228, ink))
  p.push(`<polygon points="336,221 336,235 348,228" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(`<circle cx="351.5" cy="228" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(355, 228, 372, 228, ink))
  p.push(T(363, 222, "w'", muted, '600', 10, 'end'))
  p.push(`<rect x="372" y="196" width="46" height="44" rx="4" fill="#ffffff" fill-opacity="0" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(T(395, 222, 'NOR', ink, '600', 10.5))
  p.push(`<circle cx="423.5" cy="218" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(427, 218, 480, 182, ink))
  p.push(`<rect x="480" y="146" width="50" height="48" rx="4" fill="#ffffff" fill-opacity="0" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(T(505, 174, 'NOR', ink, '600', 11))
  p.push(`<circle cx="533.5" cy="170" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(537, 170, 566, 170, ink, 1.4))
  p.push(T(574, 175, 'H', ink, '700', 13, 'start'))
  p.push(T(440, 228, "((x+y)' + (z+w')')'  =  (x+y)(z+w')", ink, '400', 11, 'start'))
  p.push(T(440, 250, 'census: 3 NOR2 + 1 inverter (NOR as NOT)', muted, '400', 10.5, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 308" role="img" aria-label="H from zeros to NOR-NOR: on the left the four-variable map with ones at 4, 6, 7, 8, 10, 11, 12, 14, 15 and the seven zeros shaded, the top-row quad x-prime y-prime outlined solid and the zw equals 01 column quad z-prime w outlined dashed, the two quads sharing m1, so H prime equals x-prime y-prime plus z-prime w and H equals (x plus y)(z plus w-prime) at four literals against the ones' best SOP of eight; on the right the OR-AND winner re-wired gate for gate as NOR of x and y and NOR of z and w-prime feeding an output NOR, with one inverter manufacturing w-prime, census three two-input NORs plus one inverter." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L3 solution figure: the BCD greater-than-4 detector map with its three groups. */
function dld3RBcdSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669', warn = '#d97706'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(14, 24, 'The BCD greater-than-4 detector — six X cells buy four literals', ink, '700', 13.5, 'start'))
  const rowVals = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const gray = ['00', '01', '11', '10']
  const x0 = 90, y0 = 64, cw = 52, ch = 52
  p.push(T(x0, 44, 'zw', muted, '600', 10, 'start'))
  for (let c = 0; c < 4; c++) p.push(T(x0 + cw * c + cw / 2, 56, gray[c], muted, '600', 11))
  p.push(T(62, 94, 'xy', muted, '600', 10, 'end'))
  for (let r = 0; r < 4; r++) p.push(T(x0 - 8, y0 + ch * r + ch / 2 + 4, gray[r], muted, '600', 11, 'end'))
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const cx = x0 + cw * c, cy = y0 + ch * r
      if (m >= 10) p.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${warn}" fill-opacity="0.12"/>`)
      p.push(T(cx + 4, cy + 12, `${m}`, muted, '400', 9, 'start'))
      if (m >= 10) p.push(T(cx + 26, cy + 35, 'X', warn, '700', 14))
      else if (m > 4) p.push(T(cx + 26, cy + 35, '1', ink, '700', 14))
      else p.push(T(cx + 26, cy + 35, '0', muted, '400', 14))
    }
  }
  p.push(`<rect x="${x0}" y="${y0}" width="${cw * 4}" height="${ch * 4}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
  for (let k = 1; k < 4; k++) {
    p.push(`<line x1="${x0 + cw * k}" y1="${y0}" x2="${x0 + cw * k}" y2="${y0 + ch * 4}" stroke="${muted}" stroke-width="0.8"/>`)
    p.push(`<line x1="${x0}" y1="${y0 + ch * k}" x2="${x0 + cw * 4}" y2="${y0 + ch * k}" stroke="${muted}" stroke-width="0.8"/>`)
  }
  // the three groups: B3 octet (both bottom rows), B2B1 quad, B2B0 quad
  p.push(`<rect x="${x0 + 4}" y="${y0 + 2 * ch + 4}" width="${cw * 4 - 8}" height="${2 * ch - 8}" fill="none" stroke="${accent}" stroke-width="1.8"/>`)
  p.push(`<rect x="${x0 + 2 * cw + 8}" y="${y0 + ch + 8}" width="${2 * cw - 16}" height="${2 * ch - 16}" fill="none" stroke="${accent2}" stroke-width="1.8"/>`)
  p.push(`<rect x="${x0 + cw + 12}" y="${y0 + ch + 12}" width="${2 * cw - 24}" height="${2 * ch - 24}" fill="none" stroke="${success}" stroke-width="1.8" stroke-dasharray="5 3"/>`)
  // legend
  p.push(`<line x1="330" y1="74" x2="354" y2="74" stroke="${accent}" stroke-width="2"/>`)
  p.push(T(360, 78, 'B3 — the octet {8–15} on the B3 = 1 rows, sweeping dc 10–15', ink, '400', 11, 'start'))
  p.push(`<line x1="330" y1="100" x2="354" y2="100" stroke="${accent2}" stroke-width="2"/>`)
  p.push(T(360, 104, 'B2B1 — the quad {6, 7, 14, 15}, leaning on dc 14 and 15', ink, '400', 11, 'start'))
  p.push(`<line x1="330" y1="126" x2="354" y2="126" stroke="${success}" stroke-width="2"/>`)
  p.push(T(360, 130, 'B2B0 — the quad {5, 7, 13, 15}, leaning on dc 13 and 15', ink, '400', 11, 'start'))
  p.push(`<line x1="330" y1="148" x2="660" y2="148" stroke="${muted}" stroke-width="0.8"/>`)
  p.push(T(330, 172, 'with the freedom: B3 + B2B1 + B2B0 — 5 literals (1 + 2 + 2)', ink, '700', 12, 'start'))
  p.push(T(330, 196, "without: x'yw + x'yz + xy'z' — 9 literals over Σ(5,6,7,8,9)", ink, '400', 11.5, 'start'))
  p.push(T(330, 220, 'the freedom is worth 9 − 5 = 4 literals; digits 0–9 all verify', success, '600', 11.5, 'start'))
  p.push(T(330, 244, 'the X cells are choices, not obligations — spend, never force', warn, '600', 11, 'start'))
  p.push(T(14, 296, 'valid digits 0–9 · the six cells 10–15 never occur in BCD, so each may answer 0 or 1', muted, '400', 10.5, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 306" role="img" aria-label="The BCD greater-than-4 detector on the sixteen-cell map: digits 5 through 9 carry 1, digits 0 through 4 carry 0, and the six never-occur cells 10 through 15 carry X; the B3 octet in blue sweeps both B3 equals 1 rows including all six dc cells, the B2B1 quad in violet covers 6, 7, 14 and 15 leaning on dc 14 and 15, and the B2B0 quad in green dashed covers 5, 7, 13 and 15 leaning on dc 13 and 15; the cover B3 plus B2B1 plus B2B0 costs 5 literals against the pure SOP's 9, a saving of four literals, with all ten digits 0 through 9 still verifying." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L3 solution figure: the full Quine-McCluskey chart of Run 2, dc column apart. */
function dld3RQmChartSvg(): string {
  const ink = '#1e293b', muted = '#64748b', success = '#059669', warn = '#d97706'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(14, 24, 'QM Run 2 — the chart that forces its own answer', ink, '700', 13.5, 'start'))
  p.push(T(290, 42, 'rows = prime implicants · columns = the ten real 1s', muted, '400', 10.5))
  const cols = ['0', '1', '2', '3', '4', '6', '8', '9', '10', '14']
  const gx = 110, gy = 64, cw = 36, rh = 34
  for (let j = 0; j < 10; j++) p.push(T(gx + cw * j + cw / 2, 54, cols[j], ink, '600', 10.5))
  p.push(T(510, 54, '11', warn, '700', 10.5))
  const essential = [1, 3, 4, 6, 7, 9]
  for (const j of essential) p.push(`<rect x="${gx + cw * j}" y="${gy}" width="${cw}" height="${rh * 3}" fill="${success}" fill-opacity="0.14"/>`)
  p.push(`<rect x="492" y="${gy}" width="${cw}" height="${rh * 3}" fill="${warn}" fill-opacity="0.08"/>`)
  p.push(`<rect x="${gx}" y="${gy}" width="${cw * 10}" height="${rh * 3}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
  for (let k = 1; k < 10; k++) p.push(`<line x1="${gx + cw * k}" y1="${gy}" x2="${gx + cw * k}" y2="${gy + rh * 3}" stroke="${muted}" stroke-width="0.8"/>`)
  for (let k = 1; k < 3; k++) p.push(`<line x1="${gx}" y1="${gy + rh * k}" x2="${gx + cw * 10}" y2="${gy + rh * k}" stroke="${muted}" stroke-width="0.8"/>`)
  p.push(`<rect x="492" y="${gy}" width="${cw}" height="${rh * 3}" fill="none" stroke="${warn}" stroke-width="1.2"/>`)
  const rowY = [0, 1, 2].map((r) => gy + rh * r + rh / 2 + 4)
  const rows = ["x'w'", "zw'", "y'"]
  for (let r = 0; r < 3; r++) p.push(T(gx - 8, rowY[r], rows[r], ink, '600', 11, 'end'))
  const X = (j: number, r: number): string => T(gx + cw * j + cw / 2, rowY[r], 'X', ink, '700', 12)
  for (const j of [0, 2, 4, 5]) p.push(X(j, 0))
  for (const j of [2, 5, 8, 9]) p.push(X(j, 1))
  for (const j of [0, 1, 2, 3, 6, 7, 8]) p.push(X(j, 2))
  p.push(T(510, rowY[2], 'X', warn, '700', 12))
  const cov = ['covers {0, 2, 4, 6}', 'covers {2, 6, 10, 14}', 'covers {0,1,2,3,8,9,10,11}']
  for (let r = 0; r < 3; r++) p.push(T(544, rowY[r], cov[r], muted, '400', 10.5, 'start'))
  p.push(T(510, 186, 'dc — never an obligation', warn, '600', 10.5))
  p.push(T(14, 186, "single-X columns: m1, m3, m8, m9 (only y') · m4 (only x'w') · m14 (only zw')", ink, '400', 11, 'start'))
  p.push(T(14, 210, 'all three prime implicants are essential — and the essentials alone cover every real 1', ink, '600', 11.5, 'start'))
  p.push(T(14, 234, "forced minimum cover: x'w' + zw' + y' — 5 literals, engine-verified", success, '700', 12, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 248" role="img" aria-label="The full Quine-McCluskey chart of Run 2: rows x-prime w-prime, z w-prime and y-prime against the ten real one-columns 0, 1, 2, 3, 4, 6, 8, 9, 10 and 14, with the six single-X columns for minterms 1, 3, 4, 8, 9 and 14 shaded green — minterm 4 is reached only by x-prime w-prime, minterm 14 only by z w-prime, and minterms 1, 3, 8 and 9 only by y-prime; the dc column 11 stands apart in amber, never an obligation, so all three prime implicants are essential and the forced cover x-prime w-prime plus z w-prime plus y-prime costs five literals." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks3Rc: Block[] = [
  { kind: 'heading', text: 'Rung Four: Freedom and the Algorithm' },

  {
    kind: 'para',
    text: "Rung four breaks the assumption that every input combination promises an output. A decimal digit encoded as $B_3B_2B_1B_0$ uses only the ten cells 0–9. The six combinations 10–15 can never occur, so the specification is silent there. And silence is freedom: the designer may answer 0 or 1 in each forbidden cell, whichever buys the cheaper circuit. Seat 1.6's code census — BCD, excess-3, 2421 — becomes, in this unit, a catalog of freedom maps. Each code forbids exactly six combinations, and each forbids different ones, so the don't-cares are a property of the code, not of the function. The designer therefore reads the code before reading the function.",
  },

  {
    kind: 'para',
    text: "The greater-than-4 detector prices the freedom exactly. Without the don't-cares, the five real 1s — the digits 5, 6, 7, 8, 9 — minimize to the pure SOP $x'yw + x'yz + xy'z'$, engine-verified equal to $\\Sigma(5,6,7,8,9)$ at three terms of three literals, nine in all. Spend the six X cells where the groups grow and the answer collapses to $B_3 + B_2B_1 + B_2B_0$ — five literals, priced 1 + 2 + 2 — engine-verified on all ten digits 0 through 9. The chosen form answers 1 on all six forbidden rows: the $B_3$ octet sweeps the whole band 10–15, while the $B_2B_1$ and $B_2B_0$ quads lean on the cells 13, 14 and 15. Four literals saved — 9 down to 5 — for the price of reading the code.",
  },

  {
    kind: 'equation',
    latex: "F_{>4} \\;=\\; B_3 + B_2B_1 + B_2B_0 \\quad (1 + 2 + 2 = 5 \\text{ literals}) \\qquad \\text{vs} \\qquad x'yw + x'yz + xy'z' \\quad (3 \\times 3 = 9)",
    note: "The same detector with and without the don't-cares: the five-literal form is engine-verified on the digits 0–9, the nine-literal pure SOP as $\\Sigma(5,6,7,8,9)$ on all 16 rows, and the freedom is worth exactly four literals here — bought by reading the code, not by cleverness with the function.",
  },

  {
    kind: 'table',
    caption: "The never-occur census of the three decimal codes, engine-counted — each code plants a different freedom map, so the don't-cares are a property of the code, not of the function.",
    head: ['code', 'valid digit cells', 'never-occur (the dc set)', 'size'],
    rows: [
      ['BCD (8421)', '0–9', '{10, 11, 12, 13, 14, 15}', '6 combos'],
      ['excess-3', '3–12', '{0, 1, 2, 13, 14, 15}', '6 combos'],
      ['2421', '0–4 and 11–15', '{5, 6, 7, 8, 9, 10}', '6 combos'],
    ],
  },

  {
    kind: 'para',
    text: "The discipline that keeps freedom honest is one sentence: an X may join any group or none, but a group may never require a cell the specification forbids — spend a don't-care, never force one. A cover that includes a dc cell is choosing that cell's answer. And a design that needed a dc cell to reach a real 1 would be an error, because the forbidden input never arrives to deliver it. In the detector, the $B_3$ group spends cells 10–15 as 1s by choice — the function is merely allowed to answer 1 there — while the ten real digits remain the only obligations. The chart method below makes the same distinction structural: dc columns are drawn apart, because they are never cover obligations.",
  },

  {
    kind: 'para',
    text: "The tabulation method — Quine's combine loop of 1952 and McCluskey's chart of 1956 — is the map's algorithmic twin: stage one generates every prime implicant by systematic combination, stage two selects a minimum cover by chart bookkeeping. Run 1 proved the kinship on the unit's own flagship. $F = \\Sigma(0,1,2,5,6,7)$ sorts into 1-count groups — zero ones: 000; one one: 001, 010; two ones: 101, 110; three ones: 111 — and the combine loop produces exactly the map's six pairs, $x'y'$, $x'z'$, $y'z$, $yz'$, $xz$, $xy$, with no second-level combines, so all six are prime. The chart then reproduces the tie: every minterm column carries exactly two X's, no essential exists, and the engine's minimum covers are the same two three-pair selections the map found — $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$, six literals either way. The cyclic map and the cyclic chart are one object in two notations.",
  },

  {
    kind: 'algorithm',
    title: 'The tabulation method — two stages, one algorithm',
    lines: [
      { code: 'STAGE I — sort the 1s (plus any spent X cells) into groups by 1-count', note: 'only groups in adjacent counts can differ by one bit, so the sort prunes the search' },
      { code: 'combine each cross-group pair differing in one bit; tick both parents', note: 'the combined term inherits a dash where the bit differed — one literal has dropped' },
      { code: 'recurse on the combined lists until nothing combines', note: 'second-level combines build quads, then octets — the map does this by eye' },
      { code: 'collect every un-ticked term: these are the prime implicants', note: 'a term nobody absorbed is maximal — prime by construction' },
      { code: 'STAGE II — chart: rows = PIs, columns = the real 1s only', note: "dc columns are drawn apart; a don't-care is never a cover obligation" },
      { code: 'mark X wherever a PI covers a column', note: 'the chart is a set-cover matrix in disguise' },
      { code: 'every single-X column makes its PI essential — take all essentials', note: 'Run 2 found six single-X columns; Run 1 found none' },
      { code: 'cover any remaining columns with the fewest PIs; ties may remain', note: "Run 1's tie: two 6-literal covers — the cyclic chart" },
    ],
    note: "The map does stage I by eye and stage II by instinct; the algorithm does both by bookkeeping, which is why it scales past the eye's ceiling. Run 1 reproduces the cyclic flagship exactly; Run 2 forces a unique cover.",
  },

  {
    kind: 'example',
    title: "Illustration 3. Spend d(11) and watch the octet $y'$ appear (QM Run 2)",
    steps: [
      "Take Run 2's specification: $F = \\Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)$ — ten real 1s and one free cell, the exercise-scale witness of seat 3.4.",
      "So, run stage I: the 1-count groups combine into 17 first-level pairs, those into 8 second-level quads — among them $x'y' = \\{0,1,2,3\\}$, $xy' = \\{8,9,10,11\\}$, $x'w' = \\{0,2,4,6\\}$ and $zw' = \\{2,6,10,14\\}$ — and the ladder ends in one octet.",
      "Now, the dc question: cell 11 (1011) is a don't-care, and spending it as a 1 makes the quads $x'y'$ and $xy'$ differ only in $x$ — so they merge into the octet $y' = \\{0,1,2,3,8,9,10,11\\}$, dropping $x$ and $x'$ together.",
      "Check the counterfactual: without d(11) — or spending it as a 0 — cell 11 is dead, $xy'$ collapses back to $\\{8,9,10\\}$, the octet $y'$ cannot exist, and the chart loses its strongest row.",
      "So, three terms survive uncombined: $x'w'$ covering $\\{0,2,4,6\\}$, $zw'$ covering $\\{2,6,10,14\\}$, and $y'$ covering $\\{0,1,2,3,8,9,10,11\\}$ — stage I done, all three engine-pinned.",
      "Now, stage II: chart the ten real 1s with the dc column drawn apart, and hunt single-X columns — m1, m3, m8 and m9 are reached only by $y'$; m4 only by $x'w'$; m14 only by $zw'$.",
      "Hence all three prime implicants are essential, and the essentials alone cover every real 1: the minimum cover $x'w' + zw' + y'$ is forced at 5 literals, engine-verified on all 16 rows — one spent X bought an octet and a forced answer.",
    ],
    answer: "Spending d(11) as a 1 lets $x'y'$ and $xy'$ merge into the octet $y'$; the three PIs $x'w'$, $zw'$, $y'$ are all essential, and the forced cover $x'w' + zw' + y'$ costs 5 literals.",
  },

  {
    kind: 'para',
    text: "Why bother, when the map already works? Because the combine loop is mechanical — sort, pair, tick — and the chart is a set-cover computation, so a computer runs the method past ten variables, where maps die at five or six. The honest costs: the prime-implicant set itself can grow exponentially in the worst case, which is why industrial synthesis tools extend the method with heuristic simplifiers rather than enumerating blindly. And the examination floor stays human. GATE's Digital Logic section asks the three- and four-variable cases by hand, which is exactly the scale this unit's witnesses live at.",
  },

  {
    kind: 'para',
    text: "Rung four, certified: freedom is priced by the code, spent by the map or the chart, and never allowed to force an answer the specification forbids. The ladder now stands complete — placement, four-variable geometry, wiring, freedom — and each rung was recomputed cold from its pinned witness in this review. What remains is the review's second movement: connecting the seats to each other and to the neighbours outside this unit. The cross-seat table and the self-test below are for exactly that.",
  },

  { kind: 'heading', text: 'The Cross-Seat Connections' },

  {
    kind: 'para',
    text: "A unit is a pipeline, not a playlist, and the connections are where examinations live. Every seat of this unit consumes something an earlier seat produced and produces something a later seat consumes. The table below names each link and the law that carries it. Read a row as a directed edge: the *from* column is the supply, the *to* column is the customer, and the middle column is the wire between them. The self-test at the end spends exactly these seams, so a missed connection here is a dropped mark there.",
  },

  {
    kind: 'table',
    caption: 'The cross-seat connections — every arrow engine-pinned somewhere in this unit, and each one re-walked by a drill of the self-test.',
    head: ['from', 'to', 'what travels (the law or object)', 'where this review spends it'],
    rows: [
      ['ch. 2 seat 2.3 — Σ-lists', 'every map placement (3.1, 3.2)', 'the minterm number names the cell — $\\Sigma(0,1,2,5,6,7)$ fills six cells before any geometry starts', 'Illustration 1; self-test L1'],
      ['ch. 2 seat 2.2 — De Morgan', 'every NAND/NOR re-wire (3.3)', "$(ab)' = a' + b'$ — one bar turns AND-OR into NAND-NAND and OR-AND into NOR-NOR", 'Illustration 2; self-test L2'],
      ['ch. 2 seat 2.4 — NAND universality', "3.3's two-level law", 'a board of one gate type can realize anything — the two-level laws say how, gate for gate', "the cyclic cover's net census"],
      ['ch. 1 seat 1.6 — BCD and excess-3 codes', "3.4's don't-care sets", "each code's six never-occur cells are its freedom map — BCD, excess-3 and 2421 forbid different cells", 'the > 4 detector: 9 vs 5 literals'],
      ["3.1's prime implicants", "3.4's chart rows", "the map's maximal groups are the tabulation method's un-combined terms — one object, two notations", 'QM Run 1 reproduces the cyclic tie'],
      ["3.2's POS winner", "3.3's NOR-NOR customer", "$H = (x + y)(z + w')$ at 4 literals re-wires into three NORs and an inverter", 'Illustration 2'],
      ["3.4's minimal forms", "ch. 4's design inputs", 'the minimal SOP or POS is what chapter 4 wires into adders, code converters and multiplexers', 'the bridge section below'],
    ],
  },

  {
    kind: 'para',
    text: "Three of these edges point backward into chapter 2 and chapter 1, one points forward into chapter 4, and the rest are the unit's internal seams. The backward edges are the supplies — Σ-lists, De Morgan, universality, the codes — and they explain why this unit could move so fast: the gifts were already banked. The internal seams are the ladder itself: the prime implicant crossing from map to chart, and the POS winner crossing from reading to wiring, are the two moves a mixed examination question loves to join. The single forward edge hands every minimal form to chapter 4, and it deserves its own section. In five-year-old words: think of the four seats as four rooms in a corridor — each room hands its finished toy to the next, and chapter 4 is simply the door at the end.",
  },

  { kind: 'heading', text: 'The Bridge to Chapter 4: Where Simplification Sits' },

  {
    kind: 'para',
    text: "Combinational design runs a four-step procedure: specification, truth table, simplification, circuit. The specification states the problem in words; the truth table enumerates every input combination and its required output; simplification turns that table into the cheapest expression this unit knows how to find; the circuit realizes the expression in the gate family of choice. Chapter 3 owns exactly one arrow of that pipeline — truth table to simplification — but it is the arrow every later step stands on, because an unreduced table makes an unwireable circuit. Chapter 4 will own the whole pipeline end to end, and this unit is the middle it is built on.",
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Specification — state the job in words: add two bits, convert BCD to excess-3, route one of four inputs to a single output.',
      'Truth table — enumerate every input combination and write the required output: the Σ-lists of seat 2.3 are born on this step.',
      "Simplification — this unit's whole craft: place the map, group biggest-first, ship the essentials, spend the don't-cares, and price SOP against POS before committing.",
      'Circuit — draw the two-level net for the winner and re-wire it to the family of choice: NAND-NAND for SOP shapes, NOR-NOR for POS shapes.',
    ],
  },

  {
    kind: 'para',
    text: "Chapter 4 walks that procedure for the classic blocks: the half and full adders, the code converters, the multiplexers and decoders. Each of those designs begins exactly where this unit ends — a truth table waiting to be simplified — and two of this review's witnesses are previews of its customers. The greater-than-4 detector is a code converter's flag bit in miniature, don't-cares and all; H's POS-to-NOR chain is the wiring stage of any POS-shaped specification. When chapter 4 asks how an adder's carry is built or how a converter's outputs minimize, the answer will be a map, a chart, or a re-wire from this unit.",
  },

  {
    kind: 'para',
    text: "So the unit closes where it opened: chapter 2 gave the algebra, and chapter 3 taught us to see it, wire it, and spend its freedoms. The seeing is the map — Gray geometry, wraparound, the biggest legal group. The wiring is De Morgan — two-level laws, bubbles paired, one gate type. The freedom is the code — don't-cares spent, never forced, and the tabulation method when the eye gives out. The review's method has been to recompute each flagship cold and then connect it, because a chain you can recompute is a chain you own. The self-test below is the certificate: work it without scrolling back, and Unit 3 is yours.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The unit in one sentence — and why examinations keep asking it',
    text: "Place the list, group biggest-first, ship the essentials, price both populations, spend the freedom, and re-wire the winner — that is the whole unit in one breath. Minimization is the most-asked skill in GATE's Digital Logic section, and the pinned witnesses of this unit are exactly its drill set: the cyclic tie, the corner quad, the POS-by-zeros, the NAND-NAND census, the don't-care discount, and the forced chart. Every one of them has been recomputed cold in this review, and the self-test below re-runs them without a net.",
  },

  {
    kind: 'para',
    text: "The self-test is deliberately bigger than a usual seat's: ten drills across three levels, every one set on an engine-pinned witness. Work the L1 placements cold first, then the L2 chains that cross seats — POS to re-wiring — and finally the L3 freedoms, ending with a full tabulation run. If a drill sends you scrolling back, the ladder panel names the rung to re-climb; if none does, Unit 3 is yours and chapter 4 is open.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'On the cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$, the essentiality census — pairs per minterm — reads:',
        options: [
          'every count is 1, so all six pairs are essential',
          'm0 and m7 have count 1; the rest have count 2',
          'every count is 3, so no pair is prime',
          'the counts alternate 1 and 2 around the map',
          'every count is 2 — no essential exists, and two 6-literal covers tie',
        ],
        answer: 4,
        explain: "The engine census is $\\{0{:}2, 1{:}2, 2{:}2, 5{:}2, 6{:}2, 7{:}2\\}$ — every 1 sits in exactly two pairs, so no prime implicant owns a private minterm and none is essential; the two engine-verified minimum covers, $x'y' + yz' + xz$ and $x'z' + y'z + xy$, tie at six literals. The all-counts-1 option would make every pair essential — a different map's behaviour, not this one's. The m0-and-m7 option invents private owners where the census says 2. The all-counts-3 option confuses this map with $G = \\Sigma(1,3,4,5,7)$, where m5 alone sits in three pairs. The alternating option is fiction — the census is uniform.",
      },
      {
        q: 'The four corner cells of a four-variable map form one legal quad because —',
        options: [
          "both axes wrap, so the corners share $y = 0$ and $w = 0$ and read $y'w'$",
          'the corners are adjacent to the cells at the map\u2019s centre',
          'diagonal cells are always adjacent on a Gray-coded map',
          'the corners share $x = 0$ and $z = 0$',
          'any four 1s on the map may be grouped into one term',
        ],
        answer: 0,
        explain: "Rows and columns both wrap, so $\\{m_0, m_2, m_8, m_{10}\\}$ are mutual neighbours; inside that quad $x$ and $z$ each take both values while $y = 0$ and $w = 0$ hold throughout, so it reads $y'w'$ — engine-pinned on this unit's witnesses $F$ and $E$. The centre-cells option is geometry fiction: corners touch no centre cell. The diagonal option is the classic error — adjacency means differing in exactly one bit, which diagonal cells never do. The $x = 0$, $z = 0$ option fails because the four corners realize all four $xz$ combinations. The any-four-1s option forgets the $2^k$-rectangle law: only legal Gray-space rectangles group.",
      },
      {
        q: "Grouping the zeros of the POS witness $H$ gives $H' = x'y' + z'w$. One De Morgan crossing then yields —",
        options: [
          "$x'y' + z'w$ — the zero reading is already the answer",
          "$(x' + y')(z' + w)$",
          "$x'y'z'w$",
          "$(x + y)(z + w')$",
          "$(x + y')(z + w)$",
        ],
        answer: 3,
        explain: "Complementing the zero reading gives $H = (H')' = (x'y' + z'w)' = (x'y')'(z'w)' = (x + y)(z + w')$ — the complement of a sum is the product of the complements, and each product flips literal by literal — engine-verified against H's ones-list on all 16 rows at 4 literals. The first option forgets the complement entirely and returns $H'$, not $H$. The second pushes the bar in but never flips the literals. The third multiplies the groups together, which is neither De Morgan nor any law of this unit. The fifth flips the wrong variable in each factor — the complement of $x'y'$ is $(x + y)$, not $(x + y')$.",
      },
      {
        q: "The BCD greater-than-4 detector costs 9 literals as a pure SOP. Spending the six don't-cares brings the price to —",
        options: [
          '8 — one literal saved per forbidden cell',
          '5: $B_3 + B_2B_1 + B_2B_0$, priced 1 + 2 + 2',
          '6 — the six dc cells each save one literal',
          '3 — one per term',
          '9 — the dc cells cannot change the minimum',
        ],
        answer: 1,
        explain: "With the freedom spent, the engine-pinned answer is $B_3 + B_2B_1 + B_2B_0$ — five literals at 1 + 2 + 2, verified on all ten digits 0 through 9 — against the pure SOP $x'yw + x'yz + xy'z'$ at three terms of three literals, 9 in all. The 8 option counts cells instead of literals and misses the saving. The 6 option quotes the number of dc cells; the actual saving is 9 − 5 = 4. The 3 option counts terms, not literals. The 9 option denies the pinned four-literal discount that don't-cares exist to deliver.",
      },
      {
        q: "In the tabulation run on $F = \\Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)$, spending d(11) as a 1 lets the quads $x'y'$ and $xy'$ merge into —",
        options: [
          "the quad $y'z$, covering $\\{2,3,10,11\\}$",
          "the octet $z'w'$, covering the $z = 0, w = 0$ cells",
          "the octet $y'$, covering $\\{0,1,2,3,8,9,10,11\\}$",
          "the octet $x'$, covering the $x = 0$ layer",
          "nothing — a don't-care never changes the prime implicants",
        ],
        answer: 2,
        explain: "The two quads $x'y' = \\{0,1,2,3\\}$ and $xy' = \\{8,9,10,11\\}$ differ only in $x$, so they merge into the octet $y' = \\{0,1,2,3,8,9,10,11\\}$ — the engine's pinned combine, and the strongest row of the chart that follows. The $y'z$ option is a different pinned quad, built from $x'y'z + xy'z$, not the merger of the two named groups. The $z'w'$ option is not even an implicant here: it would need cell 12, which is a 0. The $x'$ option would need cells 5 and 7, both 0s on this function. The nothing option is backwards — d(11) exists precisely to complete $xy'$, which is why the cell is spent, never ignored.",
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Whole-Unit Self-Test',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Place $F = \\Sigma(0,2,4,6)$ on the three-variable map and read the simplest form. Name the law that legalizes your group.',
            solution: [
              'Take the Σ-list onto the Gray columns: the 1s land in the $yz = 00$ column ($m_0$, $m_4$) and the $yz = 10$ column ($m_2$, $m_6$) — the two end columns of the map.',
              'So, invoke the wraparound law: the end columns both carry $y = 0$ and are therefore adjacent, so the four 1s form ONE legal quad spanning both.',
              'Now, read the constants: $z = 0$ inside the whole group, while $x$ takes both values across the rows and $y$ takes both values across the end columns.',
              'Check the price: the quad keeps a single literal, where the same cells read as two separate column pairs would keep four — two pairs × two literals.',
              "Hence $F = z'$ — engine-verified on all 8 rows; the wraparound law turned two columns into one group.",
            ],
            answer: "$F = z'$ (the wraparound quad — one literal; two separate pairs would cost 4)",
          },
          {
            q: 'A three-variable map shows 1s exactly on the quad $\\{1,3,5,7\\}$ and the pair $\\{6,7\\}$. Write $F$ in simplest form and price it.',
            solution: [
              'Take the quad first: cells 1, 3, 5 and 7 all carry $z = 1$, with $x$ and $y$ each taking both values inside — the engine-pinned quad reading $z$.',
              'So, take the pair: $m_6$ and $m_7$ share $x = 1$ and $y = 1$, differing only in $z$ — the engine-pinned pair reading $xy$.',
              'Now, assemble: $F = z + xy$, and the two groups share $m_7$ — a legal overlap, since groups may intersect.',
              'Check the census from the pinned adjacency table: the neighbours of $m_6$ are $\\{2, 4, 7\\}$ and only $m_7$ is a 1, so the pair is forced; and the only quad through $m_1$ is $\\{1,3,5,7\\}$ itself.',
              'Hence $F = z + xy$ at $1 + 2 = 3$ literals — a pinned quad plus a pinned pair.',
            ],
            answer: '$F = z + xy$ — 3 literals (the quad $z$ plus the pair $xy$, sharing $m_7$)',
          },
          {
            q: "Expand $F = x'z + y'z$ to its Σ-list, place the 1s, and certify whether the given form is already minimal.",
            solution: [
              "Take each product to its minterms: $x'z$ fixes $x = 0$, $z = 1$ with $y$ free, so $x'z = \\Sigma(1,3)$; $y'z$ fixes $y = 0$, $z = 1$ with $x$ free, so $y'z = \\Sigma(1,5)$.",
              'So the union list is $F = \\Sigma(1,3,5)$ — 2.3\u2019s expansion law turned into a placement.',
              "Now, hunt pairs inside the 1s: $\{1,3\} = x'z$ and $\{1,5\} = y'z$; $m_3$ and $m_5$ have no other 1-neighbour, so no quad can form.",
              'Check the owner census: $m_3$ sits in exactly one pair and $m_5$ in exactly one — both pairs essential, with $m_1$ legally shared.',
              "Hence $F = x'z + y'z$ at 4 literals — the given expression was already minimal, and the census is the certificate.",
            ],
            answer: "$F = \\Sigma(1,3,5) = x'z + y'z$ — already minimal (both pairs essential), 4 literals",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$ off the four-variable map: name the two groups, and prove that the corner quad is essential.',
            solution: [
              'Take the placement: the $z = 1$ columns fill as the octet $\\{2,3,6,7,10,11,14,15\\}$, engine-pinned to read $z$ in a single literal.',
              "So, the corners $\\{0,2,8,10\\}$ carry the remaining 1s at $m_0$ and $m_8$ — with $m_2$ and $m_{10}$ already covered, since overlap is legal — and form the wraparound quad $y'w'$.",
              "Now, the essentiality proof: $m_0$'s only pairs are $\\{0,2\\} = x'y'w'$ and $\\{0,8\\} = y'z'w'$, and both are subsumed by the corner quad — so the quad is $m_0$'s only prime implicant, and the same holds at $m_8$.",
              "Check the price of ignoring it: pairing m0–m2 and m8–m10 separately costs $x'y'w' + xy'w' = 6$ literals against the quad’s 2.",
              "Hence $E = z + y'w'$ — one octet plus one essential corner quad, engine-verified on all 16 rows.",
            ],
            answer: "$E = z + y'w'$ — the octet $z$ plus the essential corner quad $y'w'$",
          },
          {
            q: 'Take $H$ — ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$ — from its zeros to a NOR-NOR net: group the zeros, cross to the POS, price both populations, and give the net census.',
            solution: [
              'Take the two populations: nine 1s against seven 0s — the zeros are sparser, so they take the grouping.',
              "So, group the zeros: the top row $xy = 00$ is the quad $\{0,1,2,3\} = x'y'$, and the column $zw = 01$ is the quad $\{1,5,9,13\} = z'w$ — sharing $m_1$ legally.",
              "Now, read the complement and cross one bar: $H' = x'y' + z'w$, so $H = (x'y' + z'w)' = (x + y)(z + w')$ — engine-verified on all 16 rows.",
              "Check the price both ways: the POS costs 2 × 2 = 4 literals, while the engine's minimum SOP of the ones is $yw' + yz + xw' + xz$ at 8 — the POS wins this function.",
              "So, re-wire the winner by the two-level law: OR-AND becomes NOR-NOR gate for gate — $\\mathrm{NOR}(x, y)$ and $\\mathrm{NOR}(z, w')$ into an output NOR, with one inverter manufacturing $w'$.",
              'Hence the census: three 2-input NORs plus one inverter — four gates of a single type, every bubble paired.',
            ],
            answer: "$H = (x + y)(z + w')$ — POS 4 literals against the SOP's 8, wired as 3 NOR2 + 1 inverter",
            figures: [
              {
                caption:
                  "H from zeros to NOR-NOR in one picture: the seven 0s shaded with both 0-quads outlined — the top row x'y' (solid) and the zw = 01 column z'w (dashed), sharing m1 — giving H' = x'y' + z'w and H = (x + y)(z + w') at 4 literals; on the right the OR-AND winner re-wired gate for gate into NOR(x, y) and NOR(z, w') feeding an output NOR, one inverter for w', census 3 two-input NORs + 1 inverter.",
                svg: dld3RZerosNorSvg(),
              },
            ],
          },
          {
            q: "Re-wire the cyclic cover $A = x'y' + yz' + xz$ as a NAND-NAND net, give the complete gate census, and name the law that certifies the conversion.",
            solution: [
              'Take cover A — one of the two engine-verified 6-literal minima of the cyclic flagship $\\Sigma(0,1,2,5,6,7)$.',
              'So, apply the two-level NAND law: complement the whole SOP once and push the bar inward — the OR of products becomes a NAND of NANDs, gate for gate.',
              "Now, build it: three two-input NANDs compute $(x'y')'$, $(yz')'$ and $(xz)'$, and one three-input NAND combines them: $\\big((x'y')' \\cdot (yz')' \\cdot (xz)'\\big)' = x'y' + yz' + xz$.",
              "Check the census: the complemented literals $x'$ and $z'$ cost two input inverters (tied-input NANDs), so the net is 2 NOT + 3 two-input NAND + 1 three-input NAND — engine-simulated equal to $F$ on all 8 rows.",
              "Hence six gates, one gate type, certified by De Morgan — $(ab)' = a' + b'$ on all four rows — with every bubble paired at every hop.",
            ],
            answer: 'census: 2 NOT + 3 two-input NAND + 1 three-input NAND — one gate type, certified by De Morgan',
          },
          {
            q: 'On the five-variable witness $K_2 = \\Sigma(0,3,4,7,8,12,16,20,24,28)$: which group merges across the two layers, which term keeps its layer literal, and why?',
            solution: [
              'Take the layer split: layer $A = 0$ carries ones at $\\{0,3,4,7,8,12\\}$ and layer $A = 1$ at $\\{16,20,24,28\\}$ — engine-pinned.',
              "So, hunt mirror images: the $z = 0$, $w = 0$ quad exists on both layers, so the two quads merge into the octet $z'w'$ and the layer variable $A$ drops out.",
              "Now, the lone-layer case: the pair $\\{3,7\\}$ lives only on layer $A = 0$; a cross-layer pair $\\{3,19\\}$ would drop $A$, but $m_{19}$ is a 0 — so the pair must carry $A'$.",
              "Check the result: $K_2 = z'w' + A'x'zw$, engine-verified on all 32 rows.",
              "Hence the layer law: same cell on both layers — merge and drop $A$; single layer only — keep the layer literal.",
            ],
            answer: "$K_2 = z'w' + A'x'zw$ — the $z'w'$ octet merges across layers; the pair $\\{3,7\\}$ keeps $A'$ because $m_{19}$ is a 0",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Design the BCD greater-than-4 detector twice — once ignoring the don't-cares, once spending them — and account for the cover's answers on the six forbidden cells.",
            solution: [
              "Take the specification: $F = 1$ for the digits 5–9 of a BCD digit $B_3B_2B_1B_0$; the six combinations 10–15 never occur, so they are don't-cares.",
              "So, first pass without the freedom: the pure SOP over the real 1s is $x'yw + x'yz + xy'z' = \\Sigma(5,6,7,8,9)$ — three terms of three literals, 9 in all, engine-pinned.",
              'Now, spend the freedom where groups grow: the $B_3$ octet sweeps the whole forbidden band, $B_2B_1$ leans on cells 14 and 15, $B_2B_0$ leans on 13 and 15 — and the cover collapses to $B_3 + B_2B_1 + B_2B_0$.',
              'Check the ledger: the chosen form answers 1 on all six forbidden rows — a free choice, since those inputs never arrive — and verifies on all ten real digits 0–9.',
              'Hence the price: 5 literals (1 + 2 + 2) against 9 — the freedom is worth exactly four literals on this function.',
            ],
            answer: "with dc: $B_3 + B_2B_1 + B_2B_0$ (5 literals); without: $x'yw + x'yz + xy'z'$ (9) — dc saves 4",
            figures: [
              {
                caption:
                  'The BCD greater-than-4 detector on the sixteen-cell map: digits 5–9 carry 1, digits 0–4 carry 0, and the six never-occur cells 10–15 carry X; the B3 octet (blue) sweeps the whole forbidden band, the B2B1 quad {6, 7, 14, 15} (violet) leans on dc 14 and 15, and the B2B0 quad {5, 7, 13, 15} (green, dashed) leans on dc 13 and 15 — B3 + B2B1 + B2B0 at 5 literals against the pure SOP\u2019s 9.',
                svg: dld3RBcdSvg(),
              },
            ],
          },
          {
            q: 'Run the tabulation method on the cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$: give the 1-count groups, the prime implicants, and the chart verdict.',
            solution: [
              'Take stage I: sort by 1-count — zero ones: 000; one one: 001, 010; two ones: 101, 110; three ones: 111.',
              "So, combine across adjacent groups: every combine is a pair — $x'y'$ over $\\{0,1\\}$, $x'z'$ over $\\{0,2\\}$, $y'z$ over $\\{1,5\\}$, $yz'$ over $\\{2,6\\}$, $xz$ over $\\{5,7\\}$, $xy$ over $\\{6,7\\}$.",
              'Now, recurse: nothing combines at the second level, so all six pairs are prime implicants — the map\u2019s verdict, reproduced by bookkeeping.',
              'Check stage II: chart the six PIs against the six 1s — every column carries exactly two X\u2019s, the census $\\{0{:}2, 1{:}2, 2{:}2, 5{:}2, 6{:}2, 7{:}2\\}$, so no single-X column exists and no PI is essential.',
              "Hence the engine's two minimum covers — $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$, six literals either way: the cyclic chart, exactly the cyclic map.",
            ],
            answer: "six PIs, no essential (every column two X's); minimum covers $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$ at 6 literals",
          },
          {
            q: 'Run the tabulation method on $F = \\Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)$: find the prime implicants, read the essential columns, and state the forced cover.',
            solution: [
              "Take stage I with $d(11)$ spent as a 1: the 1-count groups combine into 17 first-level pairs, those into 8 second-level quads — and the quads $x'y' = \\{0,1,2,3\\}$ and $xy' = \\{8,9,10,11\\}$ differ only in $x$, so they merge into the octet $y' = \\{0,1,2,3,8,9,10,11\\}$.",
              "So, three terms survive uncombined: $x'w'$ over $\\{0,2,4,6\\}$, $zw'$ over $\\{2,6,10,14\\}$, and $y'$ — the three prime implicants, engine-pinned.",
              "Now, stage II: chart the rows against the ten real 1s with the dc column drawn apart, and hunt single-X columns — $m_1$, $m_3$, $m_8$ and $m_9$ are reached only by $y'$; $m_4$ only by $x'w'$; $m_{14}$ only by $zw'$.",
              'Check the cover: all three PIs are essential, and the essentials alone already cover every real 1 — nothing remains to choose.',
              "Hence the forced minimum cover $x'w' + zw' + y'$ at 5 literals, engine-verified on all 16 rows — one spent don't-care bought an octet and a unique answer.",
            ],
            answer: "PIs $x'w'$, $zw'$, $y'$ — all essential; forced cover $x'w' + zw' + y'$, 5 literals",
            figures: [
              {
                caption:
                  "The full Quine-McCluskey chart of Run 2: rows x'w', zw' and y' against the ten real 1-columns, with the six single-X columns (m1, m3, m4, m8, m9, m14) shaded — m4 is reached only by x'w', m14 only by zw', and m1, m3, m8, m9 only by y'; the dc column 11 stands apart (never an obligation), all three prime implicants are essential, and the forced cover x'w' + zw' + y' costs 5 literals.",
                svg: dld3RQmChartSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

export const lesson3R: Lesson = {
  id: 'dld-unit-3-completion-review',
  number: '3.R',
  title: 'Unit 3 Completion Review',
  concepts: ['the unit arc from Sigma-lists to silicon', 'cross-seat connections', 'review drills on the pinned witnesses', 'whole-unit self-test', 'the bridge to combinational design'],
  objectives: ['recompute the flagship maps and re-wirings cold', 'name the connection each seat feeds the next', 'pass a whole-unit self-test', 'place simplification inside the design procedure that ch.4 opens'],
  prerequisites: ['dld-map-method-two-three-vars', 'dld-four-variable-maps-beyond', 'dld-nand-nor-implementation', 'dld-dont-cares-tabulation-method'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks3Ra, ...blocks3Rb, ...blocks3Rc],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'simplification',
  title: 'Simplification of Boolean Functions',
  summary:
    'This chapter taught the algebra to see itself. First the map: the Karnaugh method from two variables to six, its Gray geometry, groupings and the prime-implicant reading. Then the price tags: product-of-sums simplification, won from the zeros. Then the wiring: two-level NAND and NOR implementations, one gate type per board. Then the freedom: don\u2019t-care conditions spent, never forced. And when the eye gives out, the machine takes over — the tabulation (Quine-McCluskey) method, the algorithm K-maps visualize.',
  status: 'complete',
  lessons: [
    lesson31, lesson32, lesson33, lesson34, lesson3R,
  ],
  plannedLessons: [],
}
