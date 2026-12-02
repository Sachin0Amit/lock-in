import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVGs (CS-19, seat 2.4, part a)
// ---------------------------------------------------------------------------

function dld24CensusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  type Fam = 'constant' | 'transfer' | 'complement' | 'operator'
  const famColor: Record<Fam, string> = {
    constant: accent2,
    transfer: muted,
    complement: warn,
    operator: accent,
  }
  const R: Array<{ f: string; name: string; col: number[]; fam: Fam }> = [
    { f: 'F0', name: 'Null', col: [0, 0, 0, 0], fam: 'constant' },
    { f: 'F1', name: 'Inhibition', col: [1, 0, 0, 0], fam: 'operator' },
    { f: 'F2', name: 'Transfer x', col: [0, 1, 0, 0], fam: 'transfer' },
    { f: 'F3', name: 'Inhibition', col: [1, 1, 0, 0], fam: 'operator' },
    { f: 'F4', name: 'Transfer y', col: [0, 0, 1, 0], fam: 'transfer' },
    { f: 'F5', name: 'AND', col: [1, 0, 1, 0], fam: 'operator' },
    { f: 'F6', name: 'XOR', col: [0, 1, 1, 0], fam: 'operator' },
    { f: 'F7', name: 'OR', col: [1, 1, 1, 0], fam: 'operator' },
    { f: 'F8', name: 'NOR', col: [0, 0, 0, 1], fam: 'operator' },
    { f: 'F9', name: 'XNOR', col: [1, 0, 0, 1], fam: 'operator' },
    { f: 'F10', name: 'NOT y', col: [0, 1, 0, 1], fam: 'complement' },
    { f: 'F11', name: 'Implication', col: [1, 1, 0, 1], fam: 'operator' },
    { f: 'F12', name: 'NOT x', col: [0, 0, 1, 1], fam: 'complement' },
    { f: 'F13', name: 'Implication', col: [1, 0, 1, 1], fam: 'operator' },
    { f: 'F14', name: 'NAND', col: [0, 1, 1, 1], fam: 'operator' },
    { f: 'F15', name: 'Identity', col: [1, 1, 1, 1], fam: 'constant' },
  ]
  const W = 470
  const H = 384
  const x0 = 10
  const y0 = 10
  const headH = 24
  const rowH = 20
  const widths = [46, 122, 30, 30, 30, 30, 150]
  const xs: number[] = [x0]
  for (const w of widths) xs.push(xs[xs.length - 1] + w)
  const right = xs[xs.length - 1]
  const yHead = y0 + headH
  const yEnd = yHead + R.length * rowH
  const centers = widths.map((w, i) => xs[i] + w / 2)
  const famOpacity: Record<Fam, number> = { constant: 0.14, transfer: 0.14, complement: 0.14, operator: 0.10 }
  const text = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="12" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const parts: string[] = []
  // family color-bands: one translucent band per row, colored by family
  R.forEach((r, k) => {
    parts.push(`<rect x="${x0}" y="${yHead + k * rowH}" width="${right - x0}" height="${rowH}" fill="${famColor[r.fam]}" opacity="${famOpacity[r.fam]}"/>`)
  })
  // header band
  parts.push(`<rect x="${x0}" y="${y0}" width="${right - x0}" height="${headH}" fill="${accent}" opacity="0.14"/>`)
  // thin grid lines
  for (let k = 1; k < R.length; k++) {
    parts.push(`<line x1="${x0}" y1="${yHead + k * rowH}" x2="${right}" y2="${yHead + k * rowH}" stroke="${muted}" stroke-width="1" opacity="0.4"/>`)
  }
  for (let j = 1; j < 7; j++) {
    parts.push(`<line x1="${xs[j]}" y1="${y0}" x2="${xs[j]}" y2="${yEnd}" stroke="${muted}" stroke-width="1" opacity="0.4"/>`)
  }
  parts.push(`<rect x="${x0}" y="${y0}" width="${right - x0}" height="${yEnd - y0}" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  parts.push(`<line x1="${x0}" y1="${yHead}" x2="${right}" y2="${yHead}" stroke="${ink}" stroke-width="1"/>`)
  // outlines on the two rows walked in Illustration 1 (F6, F9)
  for (const k of [6, 9]) {
    parts.push(`<rect x="${x0 + 1}" y="${yHead + k * rowH + 1}" width="${right - x0 - 2}" height="${rowH - 2}" fill="none" stroke="${ink}" stroke-width="1.5" stroke-dasharray="3 2"/>`)
  }
  // header labels
  const hy = y0 + headH / 2 + 4
  parts.push(text(centers[0], hy, 'Fn', ink, '600'))
  parts.push(text(centers[1], hy, 'name', ink, '600'))
  parts.push(text(centers[2], hy, '00', ink, '600'))
  parts.push(text(centers[3], hy, '01', ink, '600'))
  parts.push(text(centers[4], hy, '10', ink, '600'))
  parts.push(text(centers[5], hy, '11', ink, '600'))
  parts.push(text(centers[6], hy, 'family', ink, '600'))
  // data rows
  R.forEach((r, k) => {
    const cy = yHead + k * rowH + rowH / 2 + 4
    parts.push(text(centers[0], cy, r.f, ink, '600'))
    parts.push(text(centers[1], cy, r.name, ink))
    r.col.forEach((v, j) => {
      parts.push(text(centers[2 + j], cy, String(v), v === 1 ? accent : muted, v === 1 ? '600' : 'normal'))
    })
    parts.push(text(centers[6], cy, r.fam, famColor[r.fam]))
  })
  // legend
  const legend: Array<{ c: string; t: string; x: number }> = [
    { c: accent2, t: 'constant', x: 14 },
    { c: muted, t: 'transfer', x: 96 },
    { c: warn, t: 'complement', x: 178 },
    { c: accent, t: 'binary-operator function', x: 272 },
  ]
  for (const g of legend) {
    parts.push(`<rect x="${g.x}" y="${yEnd + 9}" width="10" height="10" fill="${g.c}" opacity="0.35" stroke="${g.c}" stroke-width="1"/>`)
    parts.push(text(g.x + 16, yEnd + 18, g.t, muted, 'normal', 'start'))
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Census grid of all sixteen Boolean functions F0 through F15 of two variables x and y: for each function the four-bit column over the row codes 00, 01, 10 and 11, its census name, and its family — constants in violet, transfers in grey, complements in amber, binary-operator functions in blue; the rows F6 and F9 walked in Illustration 1 are outlined" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

function dld24GatesSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const W = 650
  const H = 440
  type Kind = 'and' | 'or' | 'nand' | 'nor' | 'xor' | 'xnor' | 'not' | 'buf'
  const cells: Array<{ name: string; kind: Kind; bx: number; by: number; rows: string[]; vals: string[]; hdr: [string, string] }> = [
    { name: 'AND', kind: 'and', bx: 18, by: 16, rows: ['00', '01', '10', '11'], vals: ['0', '0', '0', '1'], hdr: ['xy', 'F'] },
    { name: 'OR', kind: 'or', bx: 340, by: 16, rows: ['00', '01', '10', '11'], vals: ['0', '1', '1', '1'], hdr: ['xy', 'F'] },
    { name: 'NAND', kind: 'nand', bx: 18, by: 124, rows: ['00', '01', '10', '11'], vals: ['1', '1', '1', '0'], hdr: ['xy', 'F'] },
    { name: 'NOR', kind: 'nor', bx: 340, by: 124, rows: ['00', '01', '10', '11'], vals: ['1', '0', '0', '0'], hdr: ['xy', 'F'] },
    { name: 'XOR', kind: 'xor', bx: 18, by: 232, rows: ['00', '01', '10', '11'], vals: ['0', '1', '1', '0'], hdr: ['xy', 'F'] },
    { name: 'XNOR', kind: 'xnor', bx: 340, by: 232, rows: ['00', '01', '10', '11'], vals: ['1', '0', '0', '1'], hdr: ['xy', 'F'] },
    { name: 'NOT', kind: 'not', bx: 18, by: 340, rows: ['0', '1'], vals: ['1', '0'], hdr: ['x', 'F'] },
    { name: 'buffer', kind: 'buf', bx: 340, by: 340, rows: ['0', '1'], vals: ['0', '1'], hdr: ['x', 'F'] },
  ]
  const text = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="12" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const parts: string[] = []
  for (const c of cells) {
    const unary = c.kind === 'not' || c.kind === 'buf'
    const gx = c.bx + 40
    const gy = unary ? c.by + 20 : c.by + 18
    const fillCol = unary ? accent2 : accent
    // gate name
    parts.push(text(c.bx + 2, c.by + 6, c.name, muted, '600', 'start'))
    // input stubs and labels
    if (unary) {
      const iy = gy + 20
      parts.push(`<line x1="${gx - 26}" y1="${iy}" x2="${gx}" y2="${iy}" stroke="${ink}" stroke-width="1.5"/>`)
      parts.push(text(gx - 30, iy + 4, 'x', ink, '600', 'end'))
    } else {
      const y1 = gy + 11
      const y2 = gy + 33
      const endX = c.kind === 'and' || c.kind === 'nand' ? gx : gx + 6
      parts.push(`<line x1="${gx - 26}" y1="${y1}" x2="${endX}" y2="${y1}" stroke="${ink}" stroke-width="1.5"/>`)
      parts.push(`<line x1="${gx - 26}" y1="${y2}" x2="${endX}" y2="${y2}" stroke="${ink}" stroke-width="1.5"/>`)
      parts.push(text(gx - 30, y1 + 4, 'x', ink, '600', 'end'))
      parts.push(text(gx - 30, y2 + 4, 'y', ink, '600', 'end'))
    }
    // gate bodies
    if (c.kind === 'and' || c.kind === 'nand') {
      parts.push(`<path d="M ${gx} ${gy} h 20 a 22 22 0 0 1 0 44 h -20 Z" fill="${fillCol}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>`)
    } else if (c.kind !== 'not' && c.kind !== 'buf') {
      const d = `M ${gx} ${gy} Q ${gx + 16} ${gy + 22} ${gx} ${gy + 44} Q ${gx + 30} ${gy + 40} ${gx + 44} ${gy + 22} Q ${gx + 30} ${gy + 4} ${gx} ${gy}`
      parts.push(`<path d="${d}" fill="${fillCol}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>`)
      if (c.kind === 'xor' || c.kind === 'xnor') {
        parts.push(`<path d="M ${gx - 7} ${gy} Q ${gx + 9} ${gy + 22} ${gx - 7} ${gy + 44}" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`)
      }
    } else {
      parts.push(`<path d="M ${gx} ${gy} L ${gx} ${gy + 40} L ${gx + 34} ${gy + 20} Z" fill="${fillCol}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>`)
    }
    // output bubble, stub, label
    let stubStart = 0
    let outY = gy + 26
    if (c.kind === 'and' || c.kind === 'nand') {
      const tip = gx + 42
      if (c.kind === 'nand') {
        parts.push(`<circle cx="${tip + 4.5}" cy="${gy + 22}" r="4.5" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
        stubStart = tip + 9
      } else {
        stubStart = tip
      }
    } else if (c.kind === 'or' || c.kind === 'nor' || c.kind === 'xor' || c.kind === 'xnor') {
      const tip = gx + 44
      if (c.kind === 'nor' || c.kind === 'xnor') {
        parts.push(`<circle cx="${tip + 4.5}" cy="${gy + 22}" r="4.5" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
        stubStart = tip + 9
      } else {
        stubStart = tip
      }
    } else {
      const tip = gx + 34
      if (c.kind === 'not') {
        parts.push(`<circle cx="${tip + 4.5}" cy="${gy + 20}" r="4.5" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
        stubStart = tip + 9
        outY = gy + 24
      } else {
        stubStart = tip
        outY = gy + 24
      }
    }
    parts.push(`<line x1="${stubStart}" y1="${outY - 4}" x2="${stubStart + 18}" y2="${outY - 4}" stroke="${ink}" stroke-width="1.5"/>`)
    parts.push(text(stubStart + 22, outY, 'F', ink, '600', 'start'))
    // truth column beside the gate
    const tx = c.bx + 220
    parts.push(text(tx, c.by + 16, c.hdr[0], muted, '600', 'start'))
    parts.push(text(tx + 30, c.by + 16, c.hdr[1], muted, '600', 'start'))
    c.rows.forEach((r, k) => {
      const ry = c.by + 34 + k * 16
      parts.push(text(tx, ry, r, muted))
      const v = c.vals[k]
      parts.push(text(tx + 30, ry, v, v === '1' ? accent : muted, v === '1' ? '600' : 'normal'))
    })
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gate-symbol panel of the eight working gates in house style: AND, OR, NAND, NOR, XOR and XNOR drawn with inputs x and y and output F beside their four-row truth columns over rows 00, 01, 10, 11, and NOT and buffer drawn with single input x; NAND and NOR and NOT carry output bubbles, XOR and XNOR carry double back-curves, the buffer is the bubble-less triangle" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.4 · The Gate Census and the IC Families — part a (first third)
// ---------------------------------------------------------------------------

export const blocks24a: Block[] = [
  { kind: 'heading', text: '2.4 The Gate Census and the IC Families' },

  { kind: 'para', text: 'Seat 2.1 ended on a count: with two variables there are exactly $2^{2^2} = 16$ Boolean functions, because a function of $x$ and $y$ is nothing more than a choice of output — 0 or 1 — for each of the four input rows 00, 01, 10, 11. Seat 2.2 armed us with De Morgan\'s pair and the other working theorems, and seat 2.3 taught us to read any column canonically as a $Σ$-list of minterms or a $Π$-list of maxterms. This lesson finally cashes all of that in: it walks the complete census of the sixteen functions, sorts them into families, and then meets the objects hardware actually sells — gates, the physical carriers of the operators worth silicon. The tour has three legs: the census of sixteen, the gate family and its universal pair, and the integrated-circuit families that package the gates in volume.' },

  { kind: 'heading', text: 'The Census of Sixteen' },

  { kind: 'para', text: 'The arithmetic is one line, but it deserves to be read slowly. A truth table for two variables has four rows — 00, 01, 10, 11 — and a function assigns each row exactly one value, 0 or 1, so choosing a column means choosing four independent bits and $2 × 2 × 2 × 2 = 2^4 = 2^{2^2} = 16$ choices exist. Seat 2.1 pinned the same count from the general law: $n$ variables give $2^{2^n}$ functions, so $n = 1$ gives $2^{2^1} = 4$, $n = 2$ gives 16, $n = 3$ gives $2^{2^3} = 256$, and $n = 4$ already gives 65,536. This seat is the $n = 2$ case walked in full — small enough to display in one grid, rich enough to contain every operator the rest of the shelf will ever need. The engine pins the roster F0 through F15 exactly as the grid below prints it, and the discipline of this book is to reproduce that table row for row rather than rebuild it from memory.' },

  { kind: 'figure', caption: 'The engine\'s pinned census of all sixteen Boolean functions of two variables: for each F, the four-bit column over the row codes 00, 01, 10, 11, its census name, and its family — constants (violet), transfers (grey), complements (amber), binary-operator functions (blue). Rows F6 and F9, walked in Illustration 1, are outlined.', svg: dld24CensusSvg() },

  { kind: 'para', text: 'Read the grid one row at a time. The leftmost cell names the function by its census number $F_0$ through $F_{15}$; the next cell gives the roster\'s name for it; the four 0/1 cells are the function\'s column written across the row codes 00, 01, 10, 11; and the rightmost cell names the family the census assigns. The values are the bank\'s pinned entries — F1 is Inhibition with column [1, 0, 0, 0], F5 is AND with column [1, 0, 1, 0], F7 is OR with column [1, 1, 1, 0], F14 is NAND with column [0, 1, 1, 1], and F15 is Identity with column [1, 1, 1, 1]. Seat 2.3\'s reading kit applies to any column you like: F6\'s column [0, 1, 1, 0] has ones at rows 1 and 2, so as a canonical sum it is $Σ(1, 2)$, and its zero-rows 0 and 3 give the mirror reading $Π(0, 3)$. Nothing in the grid is decoration — every entry is a function you will meet again as a gate, a wire, or a constant.' },

  { kind: 'table', caption: 'The pinned roster F0–F15, reproduced exactly: census name and four-bit column per row code, with the family the census assigns.', head: ['Fn', 'name', '00', '01', '10', '11', 'family'], rows: [
    ['F0', 'Null', '0', '0', '0', '0', 'constant'],
    ['F1', 'Inhibition', '1', '0', '0', '0', 'operator'],
    ['F2', 'Transfer x', '0', '1', '0', '0', 'transfer'],
    ['F3', 'Inhibition', '1', '1', '0', '0', 'operator'],
    ['F4', 'Transfer y', '0', '0', '1', '0', 'transfer'],
    ['F5', 'AND', '1', '0', '1', '0', 'operator'],
    ['F6', 'XOR', '0', '1', '1', '0', 'operator'],
    ['F7', 'OR', '1', '1', '1', '0', 'operator'],
    ['F8', 'NOR', '0', '0', '0', '1', 'operator'],
    ['F9', 'XNOR', '1', '0', '0', '1', 'operator'],
    ['F10', 'NOT y', '0', '1', '0', '1', 'complement'],
    ['F11', 'Implication', '1', '1', '0', '1', 'operator'],
    ['F12', 'NOT x', '0', '0', '1', '1', 'complement'],
    ['F13', 'Implication', '1', '0', '1', '1', 'operator'],
    ['F14', 'NAND', '0', '1', '1', '1', 'operator'],
    ['F15', 'Identity', '1', '1', '1', '1', 'constant'],
  ] },

  { kind: 'para', text: 'Sort the sixteen rows by family and four tidy groups fall out. Two rows are **constants**: F0, the Null function whose column is [0, 0, 0, 0] on every row, and F15, the Identity whose column is [1, 1, 1, 1] on every row. Two rows are **transfers** — F2, Transfer x, and F4, Transfer y — functions that relay one of the two inputs. Two rows are **complements** — F10, NOT y, and F12, NOT x — the unary negations of the individual inputs. That accounts for 2 + 2 + 2 = 6 rows, and the remaining 10 are **binary-operator functions**, the census\'s name for functions that genuinely combine both inputs rather than ignoring or merely relaying them. The arithmetic closes on the nose: 2 constants + 2 transfers + 2 complements + 10 binary-operator functions = 16.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — function, operator, gate', text: 'A **function** is one column — one of the sixteen ways to fill rows 00, 01, 10, 11 with 0s and 1s. An **operator** is a named way of combining inputs — AND, OR, NAND, NOR, XOR, XNOR, inhibition, implication — and several functions can realize one operator, which is exactly what happens here: the 10 binary-operator functions realize 8 distinct operators. A **gate** is a hardware symbol the shelf decides is worth manufacturing. The census counts functions, logic names operators, the shelf gates only some of them — and the gap between the three counts, 16 functions → 8 operators → 8 gate symbols, is where this lesson\'s story lives.' },

  { kind: 'para', text: 'Two of the eight named operators never earn a gate. **Inhibition** is the logicians\' name for an AND with one input complemented — read it as "x but not y" — and the census carries two inhibition rows, F1 with column [1, 0, 0, 0] and F3 with column [1, 1, 0, 0]. **Implication** is the IF…THEN of symbolic logic, and it likewise appears twice: F11 with column [1, 1, 0, 1] and F13 with column [1, 0, 1, 1]. These four columns are perfectly respectable — seat 2.3\'s machinery writes each as a $Σ$-list without complaint — yet none of the four becomes a gate symbol. The shelf\'s two-input kit instead takes its AND, OR, NAND, NOR, XOR and XNOR from the operator family\'s gate-worthy members.' },

  { kind: 'terms', items: [
    { term: 'Census', def: 'The complete roster of the sixteen Boolean functions of two variables, F0 through F15, each with its four-bit column over rows 00, 01, 10, 11 and its family.' },
    { term: 'Null function', def: 'The constant-0 row F0, column [0, 0, 0, 0] — it outputs 0 on every input row and so ignores its inputs entirely.' },
    { term: 'Identity', def: 'The constant-1 row F15, column [1, 1, 1, 1] — the census name for the function that returns 1 everywhere; its hardware spirit reappears in the buffer.' },
    { term: 'Transfer', def: 'A function that relays one input through untouched: the census\'s F2 is Transfer x and its F4 is Transfer y.' },
    { term: 'Complement', def: 'The unary negation of a single input: the census\'s F10 is NOT y and its F12 is NOT x.' },
    { term: 'Inhibition', def: 'The logicians\' AND with one input negated — "x but not y"; the census carries it on two rows (F1, F3) and no gate symbol exists for it.' },
    { term: 'Implication', def: 'The IF…THEN operator of symbolic logic; the census carries it on two rows (F11, F13), likewise without a dedicated gate.' },
    { term: 'Binary-operator function', def: 'A census function that genuinely combines its two inputs; the 10 such rows realize the 8 distinct named operators.' },
  ] },

  { kind: 'example', title: 'Illustration 1. Walking F6 and F9 — a complement pair in the census', steps: [
    'Take the two census rows this lesson flags for inspection: F6, named XOR, with column [0, 1, 1, 0], and F9, named XNOR, with column [1, 0, 0, 1].',
    'So, read F6 across the row codes 00, 01, 10, 11: the column is 0 at rows 00 and 11 and 1 at rows 01 and 10 — its ones sit exactly on the two rows where the inputs disagree, which is why the roster names it XOR.',
    'Now read F9 the same way: 1 at rows 00 and 11, 0 at rows 01 and 10 — its ones sit exactly on the rows where the inputs agree, hence the name XNOR.',
    'Check the pairing: complement F6\'s column entry by entry — 0 → 1, 1 → 0, 1 → 0, 0 → 1 — and the result is [1, 0, 0, 1], precisely F9\'s column; the census\'s XNOR is its XOR run through complementation.',
    'Confirm the algebra with seat 2.1\'s pins: $x\'y + xy\'$ equals $x ⊕ y$ on all four rows with column [0, 1, 1, 0], and the working identities $x ⊕ 0 = x$, $x ⊕ 1 = x\'$, $x ⊕ x = 0$, $x ⊕ x\' = 1$ all hold on those rows.',
    'Hence both rows belong to the operator family — the census\'s largest — and both realize operators worth gates; the census grid draws the pair outlined, and complement pairs like them are exactly what seat 2.2\'s De Morgan laws predict.',
  ], answer: 'F6 (XOR) has column [0, 1, 1, 0]; F9 (XNOR) has column [1, 0, 0, 1]; F9\'s column is F6\'s complemented entry by entry, and both are operator-family functions worth gates.' },

  { kind: 'para', text: 'The census is the complete supply side: sixteen columns, four families, eight named operators. The demand side is hardware, and a designer does not buy functions — a designer buys gates, physical symbols with pins, and the shelf carries exactly eight of them. Six come from the operator family\'s gate-worthy operators: AND, OR, NAND, NOR, XOR, XNOR. One comes from the complement rows: the inverter, the two-input census\'s NOT. One is the buffer, the hardware reading of identity — output equals input — the wire-amplifier that restores a weakened signal without changing its logic value. The next section introduces all eight symbols, their shapes, and their pinned truth columns.' },

  { kind: 'heading', text: 'The Gate Family' },

  { kind: 'para', text: 'Gates are drawn, not tabulated, because a schematic must be read at a glance. The house style of this shelf uses thin strokes and a small set of shapes: the **AND** gate is a flat-backed D whose output is 1 only when both inputs are 1 — column [0, 0, 0, 1]; the **OR** gate curves from a concave back to a point — column [0, 1, 1, 1], 0 only when both inputs are 0. The **buffer** is a bare triangle: output equals input, identity made hardware, drawn with no bubble because nothing is inverted — and in silicon it is the wire-amplifier that regenerates a logic level a long wire has degraded. The **NOT** gate — the inverter — is that same triangle with a small bubble on its output, and its column over input $x$ is [1, 1, 0, 0]: 1 exactly where $x$ is 0. The bubble is the family\'s universal sign of complementation, and it reappears on the two gates that fold AND and OR into themselves.' },

  { kind: 'figure', caption: 'The eight working gates in house style: AND, OR, NAND, NOR, XOR and XNOR with inputs x, y and output F beside their four-row truth columns (rows 00, 01, 10, 11), and NOT, buffer with single input x. NAND, NOR and NOT carry the output bubble; XOR and XNOR carry the double back-curve; the buffer is the bubble-less triangle.', svg: dld24GatesSvg() },

  { kind: 'para', text: 'The remaining four symbols are the complemented pair and the difference pair. **NAND** — column [1, 1, 1, 0] — is an AND gate with the bubble on its output: 0 exactly at row 11, 1 everywhere else. **NOR** — column [1, 0, 0, 0] — is an OR gate with the bubble: 1 exactly at row 00, 0 everywhere else. Read their columns against the positive gates and seat 2.2\'s De Morgan laws stand up in hardware: NAND\'s column is OR\'s column [0, 1, 1, 1] complemented entry by entry, and NOR\'s column is AND\'s column [0, 0, 0, 1] complemented — $(xy)\' = x\' + y\'$ and $(x + y)\' = x\'y\'$ dressed in a gate. **XOR** — column [0, 1, 1, 0] — is drawn with a double back-curve to mark its difference business, 1 exactly where the inputs disagree, and **XNOR** — column [1, 0, 0, 1] — bubbles the same shape, 1 exactly where they agree. Illustration 1 already caught this pair as complement columns; here they are gates.' },

  { kind: 'callout', tone: 'insight', title: 'Insight — why NAND and NOR are called universal', text: 'A NAND is an AND with the complement already folded into its output; a NOR is an OR with the complement folded in — each does a positive job and a negation job in one symbol. That double duty is the seed of the claim that NAND and NOR are **universal**, able to stand in for the whole family, because De Morgan\'s laws guarantee that complementing an AND turns it into an OR of complements and vice versa, so a bubbled gate can always be re-read as the other kind. The pinned columns record the fact: NAND [1, 1, 1, 0] carries OR\'s column [0, 1, 1, 1] upside down, and NOR [1, 0, 0, 0] carries AND\'s column [0, 0, 0, 1] upside down. The next section cashes the claim in full, building NOT, AND and OR from NANDs alone and from NORs alone and counting what each construction costs — nothing here asks you to take universality on faith, only to notice that the bubble never travels alone.' },

  { kind: 'table', caption: 'The shelf\'s eight working gates with their pinned truth columns over rows 00, 01, 10, 11 (single input x for NOT and buffer).', head: ['gate', 'inputs', 'column (00, 01, 10, 11)', 'reading'], rows: [
    ['AND', 'x, y', '[0, 0, 0, 1]', '1 exactly at row 11'],
    ['OR', 'x, y', '[0, 1, 1, 1]', '0 exactly at row 00'],
    ['NOT', 'x', '[1, 1, 0, 0]', '1 exactly where x = 0'],
    ['buffer', 'x', '[0, 0, 1, 1]', 'copies x, row for row'],
    ['NAND', 'x, y', '[1, 1, 1, 0]', '0 exactly at row 11'],
    ['NOR', 'x, y', '[1, 0, 0, 0]', '1 exactly at row 00'],
    ['XOR', 'x, y', '[0, 1, 1, 0]', '1 where the inputs differ'],
    ['XNOR', 'x, y', '[1, 0, 0, 1]', '1 where the inputs agree'],
  ] },

  { kind: 'para', text: 'Eight symbols, pinned columns, no more. Chapter 3 will take functions from this census — written canonically by seat 2.3\'s machinery — and minimize them into networks of exactly these gates; chapter 4 will assemble the minimized networks into the adders, decoders and multiplexers of combinational design. The quiz at the end of this lesson and the exercises after it will drill the census table until F0 through F15 are reflexes, because every later seat assumes you can name a column\'s family on sight. The same $⊕$ that Illustration 1 walked will even reappear when three inputs chain — $a ⊕ b ⊕ c$ is 1 exactly when an odd number of ones arrive — a thread this lesson picks up in its exercises. One story remains before the lesson closes: how industry packaged these symbols into integrated-circuit families, the TTL, ECL and CMOS lineages with their distinct voltage conventions, and why the universal pair dominates the catalogs. That story needs the constructions of the next section first, so the gate family above is the last object you may take purely on its shape.' },

  { kind: 'callout', tone: 'historical', title: 'Historical — vocabulary older than the transistor', text: 'The census names Null, Inhibition, Implication and Identity are older than the transistor: they come from symbolic logic, the discipline that computed with truth values before anyone computed with voltages. When switching engineers adopted Boolean algebra in the 1930s, they inherited the logicians\' operator names along with the algebra — and then the parts catalogs kept only the operators whose silicon earned its keep. That is why a modern logician\'s toolkit still lists implication while a modern parts catalog does not: the census remembers all sixteen, the shelf sells the eight, and the vocabulary gap between the two is itself a piece of history.' },
]
