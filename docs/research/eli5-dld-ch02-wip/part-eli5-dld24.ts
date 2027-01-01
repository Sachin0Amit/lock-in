
// ==================== SEAT 2.4 ====================

// ----- part-dld24-a.ts -----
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

  { kind: 'para', text: 'Think of a tiny sticker book with four slots — one for each input row 00, 01, 10, 11. Every slot gets one sticker: a 0 or a 1. Each filled book is one function of $x$ and $y$ — one way to choose an output for every row. Count the ways to fill the book: $2^{2^2} = 16$. Seat 2.1 ended on that count. Seat 2.2 handed us De Morgan\'s pair and the other working theorems. Seat 2.3 taught us to read any column canonically as a $Σ$-list of minterms or a $Π$-list of maxterms. This lesson finally spends it all: it walks the complete **census** — the full head-count of the sixteen functions — sorts them into families, and then meets the objects hardware actually sells: **gates**, the physical carriers of the operators worth silicon. The tour has three legs: the census of sixteen, the gate family and its universal pair, and the integrated-circuit families that package the gates in volume.' },

  { kind: 'heading', text: 'Counting All Sixteen Functions' },

  { kind: 'para', text: 'The arithmetic is one line, but it deserves to be read slowly. Make it a tiny game. A truth table for two variables has four rows — 00, 01, 10, 11 — and a function assigns each row exactly one value, 0 or 1. So choosing a column means choosing four independent bits. How many ways? $2 × 2 × 2 × 2 = 2^4 = 2^{2^2} = 16$. Seat 2.1 pinned the same count from the general law: $n$ variables give $2^{2^n}$ functions. So $n = 1$ gives $2^{2^1} = 4$. $n = 2$ gives 16. $n = 3$ gives $2^{2^3} = 256$. And $n = 4$ already gives 65,536. This seat is the $n = 2$ case walked in full — small enough to display in one grid, rich enough to contain every operator the rest of the shelf will ever need. The engine pins the roster F0 through F15 exactly as the grid below prints it, and the discipline of this book is to reproduce that table row for row rather than rebuild it from memory.' },

  { kind: 'figure', caption: 'The engine\'s pinned census of all sixteen Boolean functions of two variables. For each F you see the four-bit column over the row codes 00, 01, 10, 11, its census name, and its family — constants (violet), transfers (grey), complements (amber), binary-operator functions (blue). Rows F6 and F9, walked in Illustration 1, are outlined.', svg: dld24CensusSvg() },

  { kind: 'para', text: 'Read the grid one row at a time, like a class name list. The leftmost cell names the function by its census number $F_0$ through $F_{15}$. The next cell gives the roster\'s name for it. The four 0/1 cells are the function\'s column, written across the row codes 00, 01, 10, 11. The rightmost cell names the family the census assigns. The values are the bank\'s pinned entries: F1 is Inhibition with column [1, 0, 0, 0], F5 is AND with column [1, 0, 1, 0], F7 is OR with column [1, 1, 1, 0], F14 is NAND with column [0, 1, 1, 1], and F15 is Identity with column [1, 1, 1, 1]. Seat 2.3\'s reading kit applies to any column you like. Take F6\'s column [0, 1, 1, 0]: its ones sit at rows 1 and 2, so as a canonical sum it is $Σ(1, 2)$, and its zero-rows 0 and 3 give the mirror reading $Π(0, 3)$. Nothing in the grid is decoration. Every entry is a function you will meet again as a gate, a wire, or a constant.' },

  { kind: 'table', caption: 'The pinned roster F0–F15, copied out exactly: each row shows the census name, the four-bit column per row code, and the family the census assigns.', head: ['Fn', 'name', '00', '01', '10', '11', 'family'], rows: [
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

  { kind: 'para', text: 'Now sort the sixteen rows into families — like sorting toys into boxes. Two rows are **constants**: F0, the Null function whose column is [0, 0, 0, 0] on every row, and F15, the Identity whose column is [1, 1, 1, 1] on every row. Two rows are **transfers** — F2, Transfer x, and F4, Transfer y. A transfer relays one of the two inputs, untouched. Two rows are **complements** — F10, NOT y, and F12, NOT x — the unary negations of the individual inputs. That accounts for 2 + 2 + 2 = 6 rows, and the remaining 10 are **binary-operator functions**, the census\'s name for functions that genuinely combine both inputs rather than ignoring or merely relaying them. The arithmetic closes on the nose: 2 constants + 2 transfers + 2 complements + 10 binary-operator functions = 16.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — function, operator, gate', text: 'A **function** is one column — one of the sixteen ways to fill rows 00, 01, 10, 11 with 0s and 1s. An **operator** is a named way of combining inputs — AND, OR, NAND, NOR, XOR, XNOR, inhibition, implication — and several functions can realize one operator, which is exactly what happens here: the 10 binary-operator functions realize 8 distinct operators. A **gate** is a hardware symbol the shelf decides is worth manufacturing. In five-year-old words: a function is one filled sticker book; an operator is the game the book plays; a gate is the toy you can actually buy in the shop. The census counts functions, logic names operators, the shelf gates only some of them — and the gap between the three counts, 16 functions → 8 operators → 8 gate symbols, is where this lesson\'s story lives.' },

  { kind: 'para', text: 'Two of the eight named operators never earn a gate. **Inhibition** is the logicians\' name for an AND with one input complemented — read it as "x but not y". Can you guess how many census rows carry it? Two: F1 with column [1, 0, 0, 0] and F3 with column [1, 1, 0, 0]. **Implication** is the IF…THEN of symbolic logic — one fact makes another follow. It likewise appears twice: F11 with column [1, 1, 0, 1] and F13 with column [1, 0, 1, 1]. These four columns are perfectly respectable — seat 2.3\'s machinery writes each as a $Σ$-list without complaint — yet none of the four becomes a gate symbol. The shelf\'s two-input kit instead takes its AND, OR, NAND, NOR, XOR and XNOR from the operator family\'s gate-worthy members.' },

  { kind: 'terms', items: [
    { term: 'Census', def: 'The complete roster of the sixteen Boolean functions of two variables, F0 through F15, each with its four-bit column over rows 00, 01, 10, 11 and its family — all sixteen filled sticker books, lined up in one row.' },
    { term: 'Null function', def: 'The constant-0 row F0, column [0, 0, 0, 0] — it answers 0 on every input row and so ignores its inputs entirely.' },
    { term: 'Identity', def: 'The constant-1 row F15, column [1, 1, 1, 1] — the census name for the function that returns 1 everywhere; its hardware spirit reappears in the buffer.' },
    { term: 'Transfer', def: 'A function that relays one input through untouched, like a plain wire: the census\'s F2 is Transfer x and its F4 is Transfer y.' },
    { term: 'Complement', def: 'The unary negation of a single input — the one-input flip: the census\'s F10 is NOT y and its F12 is NOT x.' },
    { term: 'Inhibition', def: 'The logicians\' AND with one input negated — "x but not y"; the census carries it on two rows (F1, F3) and no gate symbol exists for it.' },
    { term: 'Implication', def: 'The IF…THEN operator of symbolic logic — when one thing is true, another follows; the census carries it on two rows (F11, F13), likewise without a dedicated gate.' },
    { term: 'Binary-operator function', def: 'A census function that genuinely combines its two inputs, not just relays or ignores them; the 10 such rows realize the 8 distinct named operators.' },
  ] },

  { kind: 'example', title: 'Illustration 1. Walk F6 and F9 — a complement pair in the census', steps: [
    'Take the two census rows this lesson flags for a close look: F6, named XOR, with column [0, 1, 1, 0], and F9, named XNOR, with column [1, 0, 0, 1].',
    'So, read F6 across the row codes 00, 01, 10, 11: the column is 0 at rows 00 and 11 and 1 at rows 01 and 10. Its ones sit exactly on the two rows where the inputs disagree — which is why the roster names it XOR.',
    'Now read F9 the same way: 1 at rows 00 and 11, 0 at rows 01 and 10. Its ones sit exactly on the rows where the inputs agree — hence the name XNOR.',
    'Check the pairing: complement F6\'s column entry by entry — 0 → 1, 1 → 0, 1 → 0, 0 → 1 — and the result is [1, 0, 0, 1], precisely F9\'s column. The census\'s XNOR is its XOR run through complementation.',
    'Confirm the algebra with seat 2.1\'s pins: $x\'y + xy\'$ equals $x ⊕ y$ on all four rows, with column [0, 1, 1, 0]. The working identities $x ⊕ 0 = x$, $x ⊕ 1 = x\'$, $x ⊕ x = 0$, $x ⊕ x\' = 1$ all hold on those rows.',
    'Hence both rows belong to the operator family — the census\'s largest — and both realize operators worth gates. The census grid draws the pair outlined, and complement pairs like them are exactly what seat 2.2\'s De Morgan laws predict.',
  ], answer: 'F6 (XOR) has column [0, 1, 1, 0]; F9 (XNOR) has column [1, 0, 0, 1]; F9\'s column is F6\'s complemented entry by entry, and both are operator-family functions worth gates.' },

  { kind: 'para', text: 'The census is the complete supply side: sixteen columns, four families, eight named operators. The demand side is hardware. A designer does not buy functions — a designer buys gates, physical symbols with pins, and the shelf carries exactly eight of them. Six come from the operator family\'s gate-worthy operators: AND, OR, NAND, NOR, XOR, XNOR. One comes from the complement rows: the inverter, the two-input census\'s NOT. One is the buffer, the hardware reading of identity — output equals input — the wire-amplifier that restores a weakened signal without changing its logic value. The next section introduces all eight symbols, their shapes, and their pinned truth columns.' },

  { kind: 'heading', text: 'Meet the Gate Family' },

  { kind: 'para', text: 'Gates are drawn, not tabulated — a schematic must be read at a glance, like road signs. The house style of this shelf uses thin strokes and a small set of shapes. The **AND** gate is a flat-backed D whose output is 1 only when both inputs are 1 — column [0, 0, 0, 1]. The **OR** gate curves from a concave back to a point — column [0, 1, 1, 1], 0 only when both inputs are 0. The **buffer** is a bare triangle: output equals input, identity made hardware, drawn with no bubble because nothing is inverted — and in silicon it is the wire-amplifier that regenerates a logic level a long wire has degraded. The **NOT** gate — the inverter — is that same triangle with a small bubble on its output, and its column over input $x$ is [1, 1, 0, 0]: 1 exactly where $x$ is 0. The bubble is the family\'s universal sign of complementation, and it reappears on the two gates that fold AND and OR into themselves.' },

  { kind: 'figure', caption: 'The eight working gates in house style: AND, OR, NAND, NOR, XOR and XNOR with inputs x, y and output F beside their four-row truth columns (rows 00, 01, 10, 11); NOT and buffer with single input x. NAND, NOR and NOT wear the output bubble. XOR and XNOR wear the double back-curve. The buffer is the bubble-less triangle.', svg: dld24GatesSvg() },

  { kind: 'para', text: 'The remaining four symbols are the complemented pair and the difference pair. **NAND** — column [1, 1, 1, 0] — is an AND gate with the bubble on its output: 0 exactly at row 11, 1 everywhere else. **NOR** — column [1, 0, 0, 0] — is an OR gate with the bubble: 1 exactly at row 00, 0 everywhere else. Read their columns against the positive gates and seat 2.2\'s De Morgan laws stand up in hardware. NAND\'s column is OR\'s column [0, 1, 1, 1] complemented entry by entry. NOR\'s column is AND\'s column [0, 0, 0, 1] complemented. That is $(xy)\' = x\' + y\'$ and $(x + y)\' = x\'y\'$ dressed in a gate. **XOR** — column [0, 1, 1, 0] — is drawn with a double back-curve to mark its difference business: 1 exactly where the inputs disagree. **XNOR** — column [1, 0, 0, 1] — bubbles the same shape: 1 exactly where they agree. Illustration 1 already caught this pair as complement columns; here they are gates.' },

  { kind: 'callout', tone: 'insight', title: 'Insight — why NAND and NOR are called universal', text: 'A NAND is an AND with the complement already folded into its output; a NOR is an OR with the complement folded in — each does a positive job and a negation job in one symbol. That double duty is the seed of the claim that NAND and NOR are **universal**, able to stand in for the whole family. Why? De Morgan\'s laws guarantee that complementing an AND turns it into an OR of complements and vice versa, so a bubbled gate can always be re-read as the other kind. The pinned columns record the fact: NAND [1, 1, 1, 0] carries OR\'s column [0, 1, 1, 1] upside down, and NOR [1, 0, 0, 0] carries AND\'s column [0, 0, 0, 1] upside down. The next section cashes the claim in full, building NOT, AND and OR from NANDs alone and from NORs alone and counting what each construction costs. Nothing here asks you to take universality on faith — only to notice that the bubble never travels alone.' },

  { kind: 'table', caption: 'The shelf\'s eight working gates with their pinned truth columns over rows 00, 01, 10, 11 — single input x for NOT and buffer.', head: ['gate', 'inputs', 'column (00, 01, 10, 11)', 'reading'], rows: [
    ['AND', 'x, y', '[0, 0, 0, 1]', '1 exactly at row 11'],
    ['OR', 'x, y', '[0, 1, 1, 1]', '0 exactly at row 00'],
    ['NOT', 'x', '[1, 1, 0, 0]', '1 exactly where x = 0'],
    ['buffer', 'x', '[0, 0, 1, 1]', 'copies x, row for row'],
    ['NAND', 'x, y', '[1, 1, 1, 0]', '0 exactly at row 11'],
    ['NOR', 'x, y', '[1, 0, 0, 0]', '1 exactly at row 00'],
    ['XOR', 'x, y', '[0, 1, 1, 0]', '1 where the inputs differ'],
    ['XNOR', 'x, y', '[1, 0, 0, 1]', '1 where the inputs agree'],
  ] },

  { kind: 'para', text: 'Eight symbols, pinned columns, no more. Chapter 3 will take functions from this census — written canonically by seat 2.3\'s machinery — and minimize them into networks of exactly these gates. Chapter 4 will assemble the minimized networks into the adders, decoders and multiplexers of combinational design. The quiz at the end of this lesson and the exercises after it will drill the census table until F0 through F15 are reflexes, because every later seat assumes you can name a column\'s family on sight. The same $⊕$ that Illustration 1 walked will even reappear when three inputs chain — $a ⊕ b ⊕ c$ is 1 exactly when an odd number of ones arrive — a thread this lesson picks up in its exercises. One story remains before the lesson closes: how industry packaged these symbols into integrated-circuit families, the TTL, ECL and CMOS lineages with their distinct voltage conventions, and why the universal pair dominates the catalogs. That story needs the constructions of the next section first. So the gate family above is the last object you may take purely on its shape.' },

  { kind: 'callout', tone: 'historical', title: 'Historical — vocabulary older than the transistor', text: 'The census names Null, Inhibition, Implication and Identity are older than the transistor: they come from symbolic logic, the discipline that computed with truth values before anyone computed with voltages. When switching engineers adopted Boolean algebra in the 1930s, they inherited the logicians\' operator names along with the algebra — and then the parts catalogs kept only the operators whose silicon earned its keep. That is why a modern logician\'s toolkit still lists implication while a modern parts catalog does not. The census remembers all sixteen; the shelf sells the eight. The vocabulary gap between the two is itself a piece of history.' },
]

// ----- part-dld24-b.ts -----
// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVGs (CS-19, seat 2.4, part b)
// ---------------------------------------------------------------------------

function dld24UnivSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706'
  const success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  // NAND gate: AND-shaped body (36 tall) + output bubble. gx = flat back, gy = top.
  const nandAt = (gx: number, gy: number) => {
    const h = 36
    const r = h / 2
    const flat = 16
    const tip = gx + flat + r
    const bubble = tip + 4
    const pin1 = gy + 9
    const pin2 = gy + h - 9
    const mid = gy + h / 2
    const svg =
      `<path d="M ${gx} ${gy} h ${flat} a ${r} ${r} 0 0 1 0 ${h} h -${flat} Z" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>` +
      `<circle cx="${bubble}" cy="${mid}" r="4" fill="none" stroke="${ink}" stroke-width="1.5"/>`
    return { svg, tip, bubble, pin1, pin2, mid, outX: bubble + 4 }
  }
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.2"/>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"/>`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(txt(320, 26, 'The NAND parts bin: NOT, AND and OR from NANDs alone', ink, '600', 'middle', 14))
  p.push(`<line x1="12" y1="140" x2="628" y2="140" stroke="${muted}" stroke-width="1" stroke-opacity="0.3"/>`)
  p.push(`<line x1="12" y1="244" x2="628" y2="244" stroke="${muted}" stroke-width="1" stroke-opacity="0.3"/>`)

  // ---- panel 1: NOT from 1 NAND -------------------------------------------
  const g1 = nandAt(200, 70)
  p.push(txt(14, 46, 'NOT — 1 NAND', ink, '600', 'start', 13))
  p.push(txt(154, 92, 'x', ink, '600', 'end'))
  p.push(wire(160, 88, 180, 88))
  p.push(wire(180, 79, 200, 79))
  p.push(wire(180, 79, 180, 97))
  p.push(wire(180, 97, 200, 97))
  p.push(dot(180, 88))
  p.push(g1.svg)
  p.push(wire(g1.outX, 88, 270, 88))
  p.push(txt(277, 92, "x'", success, '600', 'start'))
  p.push(txt(330, 114, "(x · x)' = x'", muted))
  p.push(txt(185, 60, 'tie both inputs', warn))

  // ---- panel 2: AND from 2 NANDs ------------------------------------------
  const g2 = nandAt(110, 166)
  const g3 = nandAt(238, 166)
  p.push(txt(14, 154, 'AND — 2 NANDs', ink, '600', 'start', 13))
  p.push(txt(73, 179, 'a', ink, '600', 'end'))
  p.push(txt(73, 197, 'b', ink, '600', 'end'))
  p.push(wire(78, 175, 110, 175))
  p.push(wire(78, 193, 110, 193))
  p.push(g2.svg)
  p.push(wire(g2.outX, 184, 208, 184))
  p.push(dot(208, 184))
  p.push(wire(208, 175, 238, 175))
  p.push(wire(208, 175, 208, 193))
  p.push(wire(208, 193, 238, 193))
  p.push(g3.svg)
  p.push(txt(188, 199, "(ab)'", accent2, '600'))
  p.push(wire(g3.outX, 184, 306, 184))
  p.push(txt(313, 188, 'ab', success, '600', 'start'))
  p.push(txt(340, 210, "((ab)')' = ab", muted))
  p.push(txt(223, 158, 'self-invert', warn))

  // ---- panel 3: OR from 3 NANDs -------------------------------------------
  const i1 = nandAt(120, 266)
  const i2 = nandAt(120, 309)
  const g4 = nandAt(246, 288)
  p.push(txt(14, 258, 'OR — 3 NANDs', ink, '600', 'start', 13))
  p.push(txt(73, 288, 'a', ink, '600', 'end'))
  p.push(txt(73, 331, 'b', ink, '600', 'end'))
  p.push(wire(78, 284, 96, 284))
  p.push(wire(96, 275, 120, 275))
  p.push(wire(96, 275, 96, 293))
  p.push(wire(96, 293, 120, 293))
  p.push(dot(96, 284))
  p.push(wire(78, 327, 96, 327))
  p.push(wire(96, 318, 120, 318))
  p.push(wire(96, 318, 96, 336))
  p.push(wire(96, 336, 120, 336))
  p.push(dot(96, 327))
  p.push(i1.svg)
  p.push(i2.svg)
  p.push(wire(i1.outX, 284, 184, 284))
  p.push(txt(194, 288, "a'", accent2, '600'))
  p.push(wire(204, 284, 216, 284))
  p.push(wire(216, 284, 216, 297))
  p.push(wire(216, 297, 246, 297))
  p.push(wire(i2.outX, 327, 184, 327))
  p.push(txt(194, 331, "b'", accent2, '600'))
  p.push(wire(204, 327, 226, 327))
  p.push(wire(226, 327, 226, 315))
  p.push(wire(226, 315, 246, 315))
  p.push(g4.svg)
  p.push(wire(g4.outX, 306, 312, 306))
  p.push(txt(319, 310, 'a + b', success, '600', 'start'))
  p.push(txt(400, 334, "(a' · b')' = a + b — De Morgan", muted))
  p.push(txt(240, 270, 'invert each input', warn))

  return `<svg viewBox="0 0 640 360" role="img" aria-label="NAND universality by construction in three stacked panels, every gate box a NAND symbol: NOT built from one NAND with both input pins tied to x, output x prime; AND built from two NANDs where the second gate self-inverts the first output (ab) prime back to ab; OR built from three NANDs where a and b are each self-inverted to a prime and b prime, then NANDed together to give a plus b by De Morgan. Wires carry the labels x, a, b and every intermediate signal, and amber tags name each trick." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.4 · The Gate Census and the IC Families — part b (middle third)
// ---------------------------------------------------------------------------

export const blocks24b: Block[] = [
  { kind: 'heading', text: 'Universality: NAND and NOR Earn Their Title' },

  { kind: 'para', text: "The last section ended on a promise: the title **universal**, pinned to NAND and NOR, would be earned by construction, not accepted on faith. This section pays the debt. We build NOT, AND and OR from NANDs alone, labelling every wire. Then we run the mirror construction from NORs alone. Then we count what each build costs — a claim this strong deserves a receipt. The tools are seat 2.2's workhorses — idempotence $x \\cdot x = x$, involution $(x')' = x$, De Morgan's pair — the same algebra, soldered into wire." },

  { kind: 'callout', tone: 'definition', title: 'Definition — universal gate', text: "A gate type is **universal** when copies of that one gate can realize every one of the sixteen census functions — that is, when any network from the eight-gate shelf can be rebuilt from that gate alone. In five-year-old words: one kind of brick can build every house in the picture book. NAND and NOR are the two universal members: each carries a bubble, so each can complement, and De Morgan lets a complemented AND act as an OR of complements, and vice versa. AND and OR alone are not universal — both are monotone, so no assembly of them can invert a signal. The bubble is the ticket." },

  { kind: 'para', text: "Start with the cheapest trick in the family. Tie one signal to both input pins of a NAND — the junction dot in the figure — and the gate computes $(x \\cdot x)'$. Idempotence collapses the product, so the output is $x'$: one NAND is an inverter, engine-verified on both rows of $x$. A two-input gate with both pins on one wire is still one gate — one package slot, one delay." },

  { kind: 'equation', latex: "\\mathrm{NAND}(x, x) = (x \\cdot x)' = x'", note: "NOT from one NAND, engine-verified: tie both pins to the same signal, and idempotence (T1) turns the gate into an inverter." },

  { kind: 'para', text: "AND costs one more gate, and the trick is self-inversion. First NAND the inputs: that wire carries $(ab)'$. Feed it to both pins of a second NAND, and the second gate computes $\\big((ab)'\\big)'$, which involution reduces to $ab$. Two NANDs, one honest AND. The first gate deliberately overshoots; the second cancels the overshoot." },

  { kind: 'equation', latex: "\\mathrm{NAND}\\big(\\mathrm{NAND}(a, b),\\ \\mathrm{NAND}(a, b)\\big) = \\big((ab)'\\big)' = ab", note: "AND from two NANDs, engine-verified on all four rows: the first NAND overshoots to $(ab)'$, and the tied-input second NAND complements back by involution (T3)." },

  { kind: 'para', text: "OR is where De Morgan stands up in hardware, and it takes three gates. Self-invert each input separately — $a' = \\mathrm{NAND}(a, a)$, then $b' = \\mathrm{NAND}(b, b)$ — and NAND the two complements together. The derivation below proves the final wire carries $a + b$. The engine has already verified all three constructions, NOT, AND and OR, row by row." },

  { kind: 'derivation', title: "De Morgan on the wire: three NANDs make an OR", statement: "Self-invert each input — $a' = \\mathrm{NAND}(a, a)$, $b' = \\mathrm{NAND}(b, b)$ — then NAND the two complements. Claim: the output is exactly $a + b$ on all four rows.", steps: [
    { label: 'Write the final gate out', formula: "\\mathrm{NAND}(a', b') = (a' \\cdot b')'", explanation: "A NAND is an AND plus a complement: the output is the complement of the product on its pins." },
    { label: 'De Morgan, AND side (T5)', formula: "(a' \\cdot b')' = a'' + b''", explanation: "Seat 2.2's $(xy)' = x' + y'$ breaks a complemented product into a sum of complements." },
    { label: 'Involution (T3)', formula: "a'' + b'' = a + b", explanation: "$(x')' = x$ cancels each double prime, collapsing $a''$ to $a$ and $b''$ to $b$." },
  ], result: "$\\mathrm{NAND}(a', b') = a + b$ — three NANDs realize OR, engine-confirmed on all four rows: the OR column [0, 1, 1, 1] row for row." },

  { kind: 'figure', caption: "NAND universality by construction. NOT from one NAND (both pins tied to x). AND from two: NAND, then self-invert. OR from three: invert each input, then NAND the complements — De Morgan on the wire. Every box is a NAND gate; amber tags name the tricks.", svg: dld24UnivSvg() },

  { kind: 'para', text: "NOR runs the same movie in a mirror. Tie both pins: $\\mathrm{NOR}(x, x) = (x + x)' = x'$ — one inverter, by dual idempotence $x + x = x$. Chain two: $\\mathrm{NOR}(a, b)$ hands back $(a + b)'$, and self-inverting that wire returns $a + b$ — OR from two NORs. Three gates reprise the AND trick from the far side: $\\mathrm{NOR}(a', b') = (a' + b')' = ab$. Every NAND construction has a NOR twin with AND and OR exchanged — duality wearing a solder mask." },

  { kind: 'table', caption: 'The two universal families priced gate by gate — every construction engine-verified; the recipes mirror each other.', head: ['operator', 'NAND recipe', 'cost', 'NOR recipe', 'cost'], rows: [
    ["NOT — x'", 'tie inputs: NAND(x, x)', '1', 'tie inputs: NOR(x, x)', '1'],
    ['AND — ab', 'NAND(a, b), then self-invert', '2', "invert both inputs, then NOR(a', b')", '3'],
    ['OR — a + b', "invert both inputs, then NAND(a', b')", '3', 'NOR(a, b), then self-invert', '2'],
  ] },

  { kind: 'example', title: 'Illustration 2. Build OR from three NANDs and verify row (1, 0) by hand', steps: [
    "Take the recipe: self-invert each input — $\\mathrm{NAND}(a, a) = a'$, $\\mathrm{NAND}(b, b) = b'$ — then NAND the complements.",
    "So, at row $(a, b) = (1, 0)$: $\\mathrm{NAND}(1, 1) = 0$, so $a' = 0$; and $\\mathrm{NAND}(0, 0) = 1$, so $b' = 1$.",
    "Now, the final gate computes $\\mathrm{NAND}(0, 1) = (0 \\cdot 1)' = 1$ — and $a + b$ at row (1, 0) is $1 + 0 = 1$. Match.",
    "Check row $(0, 0)$: both inverters output 1, so the final gate computes $\\mathrm{NAND}(1, 1) = 0$ — the OR column's lone 0.",
    "Hence three NANDs reproduce the OR column [0, 1, 1, 1] row for row — De Morgan's $(a' \\cdot b')' = a + b$ on the wire, engine-confirmed on all four rows.",
  ], answer: "OR from three NANDs: NAND(a, a), NAND(b, b), then NAND(a', b') — hand-checked at rows (1, 0) and (0, 0), engine-verified on all four." },

  { kind: 'para', text: "XOR keeps its own counsel — its complement is XNOR, a fellow shelf member, not an AND/OR construction — and its gate form yields only to cleverness: the classic four-NAND network. Let $n_1 = \\mathrm{NAND}(a, b)$, $n_2 = \\mathrm{NAND}(a, n_1)$, $n_3 = \\mathrm{NAND}(n_1, b)$, and $\\mathrm{out} = \\mathrm{NAND}(n_2, n_3)$. The table chases the signals: out lands on [0, 1, 1, 0], the XOR column, every time — engine-verified. It is a first taste of gate-level design." },

  { kind: 'table', caption: "The classic 4-NAND XOR: n1 = NAND(a, b), n2 = NAND(a, n1), n3 = NAND(n1, b), out = NAND(n2, n3) — out equals a ⊕ b on all four rows, engine-verified.", head: ['a', 'b', 'n1', 'n2', 'n3', 'out', 'a ⊕ b'], rows: [
    ['0', '0', '1', '1', '1', '0', '0'],
    ['0', '1', '1', '1', '0', '1', '1'],
    ['1', '0', '1', '0', '1', '1', '1'],
    ['1', '1', '0', '1', '1', '0', '0'],
  ] },

  { kind: 'para', text: "Now the receipt. Take $F = xy + x'z$ — seat 2.3's standard-form witness, column $[0, 1, 0, 1, 0, 0, 1, 1]$ — and rebuild it with nothing but NANDs, gate by gate. The engine's pinned ledger: $x'$ costs 1 NAND, $xy$ costs 2, $x'z$ costs 2, the final OR costs 3 — eight in all, against four for the mixed-symbol SOP network (2 AND + 1 OR + 1 NOT). That 8 is honest for **one counting scheme**, the literal translation that never shares circuitry; Illustration 3 walks it term by term. Counts matter because packages sell gates four at a time. A 7400 quad holds four two-input NANDs, so eight gates buy two packages with nothing to spare." },

  { kind: 'example', title: "Illustration 3. Price F = xy + x'z as a pure-NAND network, gate by gate", steps: [
    "Take $F = xy + x'z$ and allow nothing but NANDs; translate one operator at a time, keeping a running total.",
    "So, the inverter: $x' = \\mathrm{NAND}(x, x)$ — one gate. Total: 1.",
    "Now, $xy$: NAND it, then self-invert — two gates. Total: 3.",
    "Now, $x'z$ the same way — two more gates. Total: 5.",
    "Now, the top-level OR by the three-gate recipe: self-invert each term, then one NAND on top — three gates. Total: 8.",
    "Check the honesty: the scheme never shares wires — the $(xy)'$ from step 3 is recomputed inside step 5. Wiring the top NAND straight onto the $(xy)'$ and $(x'z)'$ outputs already on the board needs only 4 NANDs; that redesign is chapter 3's opening move.",
    "Hence 8 NANDs — $1 + 2 + 2 + 3$, the engine's pinned count — two full 7400 quads with nothing to spare; a six-gate design would bank two spares. Counts are felt modulo four.",
  ], answer: "8 NAND gates: 1 for x', 2 for xy, 2 for x'z, 3 for the final OR — one honest counting scheme, two full quad packages." },

  { kind: 'callout', tone: 'exam', title: 'Exam — the gate-count question', text: "Gate-count questions are staples of the GATE paper's digital section: 'how many two-input NAND gates are needed to realize …?' Memorize the pinned answers — NOT 1, AND 2, OR 3, XOR 4, and the NOR mirror NOT 1, OR 2, AND 3. Two cautions. First, state your scheme: the literal translation of $xy + x'z$ costs 8, a shared-signal redesign 4. Second, read the gate width: the one-gate NOT is legal because tied-input inversion exists." },

  { kind: 'terms', items: [
    { term: 'Universal gate', def: "A gate whose copies alone can build every one of the sixteen census functions; NAND and NOR are the shelf's two universal members." },
    { term: 'Tied-input inversion', def: "One signal tied to both input pins: NAND(x, x) = x' and NOR(x, x) = x' — the one-gate inverter of each universal family." },
    { term: 'Gate-count census', def: "How many copies of a chosen gate a network needs, under a stated counting scheme; for F = xy + x'z the gate-by-gate NAND translation pins at 8." },
  ] },

  { kind: 'heading', text: 'The XOR Identities and the Parity Thread' },

  { kind: 'para', text: "XOR owns four private identities, every one engine-verified: $x ⊕ 0 = x$, $x ⊕ 1 = x'$, $x ⊕ x = 0$, $x ⊕ x' = 1$. Read them as wiring instructions. A 0 on one pin makes the gate a wire. A 1 makes it an inverter. A signal XORed with itself grounds to 0. A signal XORed with its complement pulls to 1. Two of the four are constant generators — XOR manufactures both logic values with no power symbol in sight." },

  { kind: 'table', caption: "XOR's private identities — engine-verified; together they make the gate a switch between pass and complement.", head: ['identity', 'reading', 'hardware meaning'], rows: [
    ['x ⊕ 0 = x', 'zero passes x through', 'the gate acts as a wire'],
    ["x ⊕ 1 = x'", 'one complements x', 'the gate acts as an inverter'],
    ['x ⊕ x = 0', 'a signal cancels itself', 'a constant-0 source'],
    ["x ⊕ x' = 1", 'a signal and its complement disagree on every row', 'a constant-1 source'],
  ] },

  { kind: 'para', text: "Hold one input at a control value $c$, and let the other carry the data $x$. When $c = 0$, the gate passes $x$ untouched. When $c = 1$, it delivers $x'$. One operand decides; the other obeys. That is a one-bit switch between copy and complement — the **controlled inverter**. A half adder's sum bit is exactly $a ⊕ b$, and complement-on-command lets an adder-subtractor add or subtract without duplicating hardware." },

  { kind: 'para', text: "Chain the operator and a bigger pattern appears. On all eight rows the engine verifies that $a ⊕ b ⊕ c = 1$ exactly when the number of ones is odd — rows 001, 010, 100, 111 — and 0 on the four even rows. That is **parity**. You have met it already: chapter 1's parity bit is this same $⊕$, chained across a data word so a receiver can catch any single flipped bit. Chapter 4 computes wide parity with these chains; chapter 3's maps will meet $⊕$ again as a checkerboard pattern." },

  
  { kind: 'terms', items: [
    { term: 'Controlled inverter', def: "An XOR with one input held as control c: the output is x when c = 0 and x' when c = 1 — one operand decides, the other obeys." },
    { term: 'Parity function', def: "A chain a ⊕ b ⊕ c ⊕ … that outputs 1 exactly when an odd number of inputs are 1; the operator behind chapter 1's parity bit." },
    { term: 'Difference detector', def: 'XOR, by its column [0, 1, 1, 0]: it answers 1 exactly where its inputs differ; XNOR, [1, 0, 0, 1], is the agree twin.' },
  ] },

  { kind: 'heading', text: 'One Gate, Two Names: Positive and Negative Logic' },

  { kind: 'para', text: "Everything so far assumed the obvious naming: logic 1 is the higher voltage, 0 the lower. But that is a convention, not a law. Here is a home picture: two friends may agree that heads means yes on a coin toss. Nothing stops them from agreeing that tails means yes instead — the coin never changed, only the naming. A physical gate maps voltage levels; its datasheet speaks of H and L, never of 0 and 1. The designer chooses which level to call 1. **Positive logic** names H as 1; **negative logic** names L as 1. The choice changes which operator the same silicon implements: a device that is AND under positive logic is OR under negative — De Morgan dressed in wire conventions." },

  { kind: 'callout', tone: 'definition', title: 'Definition — positive and negative logic', text: "**Positive logic** maps H to 1 and L to 0; **negative logic** maps L to 1 and H to 0. In five-year-old words: the chip only ever says High or Low, and you choose which word earns the name 1. To re-read a gate under the other convention, reverse its truth column (row labels swap names) and complement it (output names swap too): [0, 0, 0, 1] becomes [0, 1, 1, 1]. Hence AND ↔ OR, NAND ↔ NOR, XOR ↔ XNOR — while NOT and the buffer, defined by levels rather than names, keep their identities. This shelf's symbols are positive-logic unless stated otherwise." },

  { kind: 'table', caption: 'One physical device — output High only when both inputs are High — read under both conventions: AND in positive logic, OR (after the row re-sort) in negative.', head: ['input A', 'input B', 'output', 'positive (H = 1)', 'negative (L = 1)'], rows: [
    ['L', 'L', 'L', 'x y = 00 → F = 0', 'x y = 11 → F = 1'],
    ['L', 'H', 'L', 'x y = 01 → F = 0', 'x y = 10 → F = 1'],
    ['H', 'L', 'L', 'x y = 10 → F = 0', 'x y = 01 → F = 1'],
    ['H', 'H', 'H', 'x y = 11 → F = 1', 'x y = 00 → F = 0'],
  ] },

  { kind: 'derivation', title: 'Worked example — one device, two operators', statement: 'A datasheet specifies a device by levels: output H exactly when both inputs are H, L otherwise. What operator does this silicon implement under each naming convention?', steps: [
    { label: 'Write the physical table', formula: "\\text{LL}, \\text{LH}, \\text{HL} \\to \\text{L}; \\quad \\text{HH} \\to \\text{H}", explanation: 'The device is specified entirely in levels, not 0s and 1s — the rest is naming.' },
    { label: 'Positive reading (H = 1)', formula: "00, 01, 10 \\to 0; \\quad 11 \\to 1", explanation: 'Name H as 1: the rows become logic rows in the same order, output column [0, 0, 0, 1] — 1 exactly at row 11. An AND gate.' },
    { label: 'Negative reading (L = 1)', formula: "11, 10, 01 \\to 1; \\quad 00 \\to 0", explanation: 'Name L as 1 instead: every signal swaps its name, so the rows carry the labels 11, 10, 01, 00 top to bottom, each output flipping.' },
    { label: 'Re-sort into standard row order', formula: "00 \\to 0; \\quad 01, 10, 11 \\to 1", explanation: 'Truth tables list rows ascending 00, 01, 10, 11 — flip the order: the column reads [0, 1, 1, 1], 0 exactly at row 00. An OR gate.' },
  ], result: "Positive logic reads the device as AND [0, 0, 0, 1]; negative logic reads OR [0, 1, 1, 1] — one piece of silicon, two operators, De Morgan guaranteeing the pairing." },

  { kind: 'para', text: "The pairing generalizes because De Morgan forces it. Complement AND's column [0, 0, 0, 1] and NAND's [1, 1, 1, 0] appears. Do the same to OR's column and NOR's [1, 0, 0, 0] appears. Reverse-and-complement — the naming swap's full effect — turns AND into OR and XOR's [0, 1, 1, 0] into XNOR's [1, 0, 0, 1]. Under negative logic the shelf trades partners: the physical AND is sold as an OR, the NAND as a NOR. The moral is one line long: never mix naming conventions on one board." },

  { kind: 'callout', tone: 'warn', title: 'Warn — the convention trap', text: "Datasheets and exam statements do not always announce their convention, and the operator a 'gate' implements flips silently with it. Three defenses. Fix one convention per system — mixed names make the De Morgan bookkeeping unreadable. Translate mechanically — reverse-and-complement the column: [0, 0, 0, 1] becomes [0, 1, 1, 1]. Memorize the classic pairings — a positive-logic NAND is a negative-logic NOR, a favorite one-marker. The silicon never changed; only its name did." },

  { kind: 'para', text: "Universality is proved, XOR's identities are banked, and the naming conventions are on the table — the logic of the gate census is complete. What remains is the hardware story promised at the start: the integrated-circuit families — TTL, ECL and CMOS — that packaged these gates by the billion. The catalogs famously bet on NAND first. One family even runs both High and Low below zero volts. Chapter 3 then takes up minimization — fewer and cheaper gates, from a shelf this lesson has stocked and priced." },
]

// ----- part-dld24-c.ts -----
// ---------------------------------------------------------------------------
// Solution-figure builders — self-contained design-system SVGs (CS-19, seat 2.4, part c)
// ---------------------------------------------------------------------------

function dld24XorNandSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669', danger = '#dc2626'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const t = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const wire = (x1: number, y1: number, x2: number, y2: number): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.5"/>`
  const gate = (x: number, y: number, tag: string): string => {
    const cy = y + 20
    return `<rect x="${x}" y="${y}" width="64" height="40" rx="5" fill="${accent}" fill-opacity="0.12" stroke="${ink}" stroke-width="1.5"/>` +
      `<circle cx="${x + 68.5}" cy="${cy}" r="4.5" fill="none" stroke="${ink}" stroke-width="1.5"/>` +
      t(x + 32, cy + 4, 'NAND', ink, '600') +
      t(x + 2, y - 7, tag, muted)
  }
  const parts: string[] = []
  parts.push(t(16, 26, 'XOR from four NAND gates — the engine-verified construction', ink, '700', 'start', 13))
  // input rails a (y 90) and b (y 180), branching at x 110
  parts.push(wire(28, 90, 110, 90))
  parts.push(wire(110, 90, 110, 70))
  parts.push(wire(110, 70, 280, 70))
  parts.push(wire(110, 90, 110, 130))
  parts.push(wire(110, 130, 150, 130))
  parts.push(wire(28, 180, 110, 180))
  parts.push(wire(110, 180, 110, 150))
  parts.push(wire(110, 150, 150, 150))
  parts.push(wire(110, 180, 110, 210))
  parts.push(wire(110, 210, 280, 210))
  parts.push(t(28, 77, 'a', ink, '600'))
  parts.push(t(28, 167, 'b', ink, '600'))
  // the four NAND gates (bubble on each output marks the built-in complement)
  parts.push(gate(150, 120, 'G1'))
  parts.push(gate(280, 60, 'G2'))
  parts.push(gate(280, 180, 'G3'))
  parts.push(gate(420, 120, 'G4'))
  // n1 fans out from G1 into G2 and G3
  parts.push(wire(223, 140, 250, 140))
  parts.push(wire(250, 140, 250, 90))
  parts.push(wire(250, 90, 280, 90))
  parts.push(wire(250, 140, 250, 190))
  parts.push(wire(250, 190, 280, 190))
  // n2 and n3 feed the final gate
  parts.push(wire(353, 80, 400, 80))
  parts.push(wire(400, 80, 400, 130))
  parts.push(wire(400, 130, 420, 130))
  parts.push(wire(353, 200, 400, 200))
  parts.push(wire(400, 200, 400, 150))
  parts.push(wire(400, 150, 420, 150))
  // output wire with arrowhead
  parts.push(wire(493, 140, 566, 140))
  parts.push(`<polygon points="566,135.5 575,140 566,144.5" fill="${ink}"/>`)
  // junction dots where rails branch
  for (const [jx, jy] of [[110, 90], [110, 180], [250, 140]]) {
    parts.push(`<circle cx="${jx}" cy="${jy}" r="2.5" fill="${accent}"/>`)
  }
  // signal labels: inputs ink, intermediates warn, output accent
  parts.push(t(236, 131, 'n1', warn, '600'))
  parts.push(t(376, 71, 'n2', warn, '600'))
  parts.push(t(376, 217, 'n3', warn, '600'))
  parts.push(t(528, 128, 'out = a ⊕ b', accent, '600'))
  // truth annotation panel
  parts.push(`<rect x="20" y="238" width="120" height="92" rx="6" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1"/>`)
  parts.push(`<line x1="30" y1="262" x2="130" y2="262" stroke="${accent2}" stroke-width="1" opacity="0.5"/>`)
  parts.push(t(44, 256, 'a', muted, '600'))
  parts.push(t(62, 256, 'b', muted, '600'))
  parts.push(t(78, 256, '|', muted))
  parts.push(t(96, 256, 'out', muted, '600'))
  const rows: Array<[string, string, string]> = [['0', '0', '0'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '0']]
  rows.forEach((r, k) => {
    const ry = 274 + k * 16
    parts.push(t(44, ry, r[0], muted))
    parts.push(t(62, ry, r[1], muted))
    parts.push(t(78, ry, '|', muted))
    parts.push(t(96, ry, r[2], r[2] === '1' ? accent : muted, r[2] === '1' ? '600' : 'normal'))
  })
  // worked check and closing notes
  parts.push(t(160, 264, 'Check row 11: n1 = NAND(1, 1) = 0, n2 = NAND(1, 0) = 1,', ink, '600', 'start'))
  parts.push(t(160, 284, 'n3 = NAND(0, 1) = 1, so out = NAND(1, 1) = 0 — and 1 ⊕ 1 = 0 ✓', success, '600', 'start'))
  parts.push(t(160, 306, 'the chain pins the XOR column [0, 1, 1, 0] on rows 00, 01, 10, 11', muted, 'normal', 'start'))
  parts.push(t(160, 326, 'four NANDs, one family — XOR without any other symbol', accent2, '600', 'start'))
  return `<svg viewBox="0 0 640 340" role="img" aria-label="Four-NAND XOR construction: input rails a and b feed gate G1, a NAND producing n1; n1 with a feeds G2 producing n2; n1 with b feeds G3 producing n3; gate G4 NANDs n2 and n3 to produce out equal to a XOR b; the truth annotation reads a and b against out over rows 00, 01, 10, 11 as 0, 1, 1, 0; the worked check shows row 11 giving n1 = 0, n2 = 1, n3 = 1 and out = 0" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

function dld24IcSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669', danger = '#dc2626'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const t = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const vx = (v: number): number => 200 + v * 65 // volts → pixels, 0 V at x 200
  const parts: string[] = []
  parts.push(t(16, 26, 'IC families — typical H and L levels', ink, '700', 'start', 13))
  parts.push(t(632, 26, 'series: TTL 5400/7400 · ECL 10000 · CMOS 4000', muted, 'normal', 'end'))
  parts.push(t(16, 44, 'shared voltage axis −2 V to +6 V · typical values, not guaranteed rails', muted, 'normal', 'start'))
  // faint gridlines at each volt; the 0 V reference drawn stronger and dashed
  for (let v = -2; v <= 6; v++) {
    if (v === 0) continue
    parts.push(`<line x1="${vx(v)}" y1="54" x2="${vx(v)}" y2="300" stroke="${muted}" stroke-width="1" opacity="0.22"/>`)
  }
  parts.push(`<line x1="${vx(0)}" y1="54" x2="${vx(0)}" y2="300" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65"/>`)
  // axis and labeled ticks
  parts.push(`<line x1="62" y1="300" x2="598" y2="300" stroke="${ink}" stroke-width="1.5"/>`)
  for (let v = -2; v <= 6; v++) {
    parts.push(`<line x1="${vx(v)}" y1="300" x2="${vx(v)}" y2="306" stroke="${ink}" stroke-width="1.2"/>`)
    parts.push(t(vx(v), 320, v === 0 ? '0 V' : v < 0 ? `−${-v}` : `${v}`, muted))
  }
  // family lane labels
  parts.push(t(16, 74, 'TTL', ink, '700', 'start', 13))
  parts.push(t(16, 142, 'ECL', ink, '700', 'start', 13))
  parts.push(t(16, 210, 'CMOS', ink, '700', 'start', 13))
  // TTL: H 3.5 V, L 0.2 V at Vcc = 5 V — bars run right of 0 V
  parts.push(`<rect x="${vx(0)}" y="62" width="${vx(3.5) - vx(0)}" height="16" rx="3" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.2"/>`)
  parts.push(t(vx(3.5) + 8, 74, 'H ≈ 3.5 V', ink, '600', 'start'))
  parts.push(`<rect x="${vx(0)}" y="88" width="${vx(0.2) - vx(0)}" height="16" rx="3" fill="${warn}" fill-opacity="0.18" stroke="${warn}" stroke-width="1.2"/>`)
  parts.push(t(vx(0.2) + 8, 100, 'L ≈ 0.2 V · Vcc = 5 V', ink, '600', 'start'))
  // ECL: H −0.8 V, L −1.6 V — bars drawn honestly left of 0 V
  parts.push(`<rect x="${vx(-0.8)}" y="130" width="${vx(0) - vx(-0.8)}" height="16" rx="3" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.2"/>`)
  parts.push(t(vx(-0.8) - 8, 142, 'H ≈ −0.8 V', ink, '600', 'end'))
  parts.push(`<rect x="${vx(-1.6)}" y="156" width="${vx(0) - vx(-1.6)}" height="16" rx="3" fill="${warn}" fill-opacity="0.18" stroke="${warn}" stroke-width="1.2"/>`)
  parts.push(t((vx(-1.6) + vx(0)) / 2, 168, 'L ≈ −1.6 V', ink, '600'))
  parts.push(t(vx(-1.6), 190, 'negative rails — both levels sit below 0 V', muted, 'normal', 'start'))
  // CMOS: H = VDD as a shaded band 3…15 V, clipped at the +6 V axis edge; L = 0 V
  parts.push(`<rect x="${vx(3)}" y="196" width="${vx(6) - vx(3)}" height="20" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.2"/>`)
  parts.push(t(vx(3) + 8, 210, 'H = VDD (3 … 15 V)', ink, '600', 'start'))
  parts.push(`<polygon points="${vx(6) - 2},197 ${vx(6) + 7},206 ${vx(6) - 2},215" fill="${accent}"/>`)
  parts.push(t(vx(6), 262, 'band runs on to 15 V — clipped at the +6 V axis edge', muted, 'normal', 'end'))
  parts.push(`<circle cx="${vx(0)}" cy="232" r="4" fill="${warn}"/>`)
  parts.push(t(vx(0) + 12, 236, 'L = 0 V', ink, '600', 'start'))
  // honesty note
  parts.push(t(16, 332, 'typical values — datasheet levels vary by series, load and temperature', muted, 'normal', 'start'))
  return `<svg viewBox="0 0 640 340" role="img" aria-label="IC family comparison chart on a shared voltage axis from −2 V to +6 V with ticks at each volt: TTL typical high bar runs to 3.5 V and typical low bar to 0.2 V at Vcc 5 V; ECL typical high bar runs to −0.8 V and typical low bar to −1.6 V, both left of the zero line on negative rails; CMOS typical high is a VDD band from 3 V to 15 V, clipped at the +6 V axis edge with a continuation chevron, and typical low sits at 0 V; series noted as TTL 5400/7400, ECL 10000 and CMOS 4000" font-family="ui-sans-serif, system-ui, sans-serif">${parts.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.4 · The Gate Census and the IC Families — part c (final third)
// ---------------------------------------------------------------------------

function dld24XorIdentitySvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  // ---- left: the four identities ------------------------------------------
  p.push(txt(16, 32, 'The four XOR identities — engine-verified', ink, '600', 'start', 13))
  const ids = [
    { f: 'x ⊕ 0', vals: ['0', '1'], read: 'passes x' },
    { f: 'x ⊕ 1', vals: ['1', '0'], read: 'flips x' },
    { f: 'x ⊕ x', vals: ['0', '0'], read: 'always 0' },
    { f: "x ⊕ x'", vals: ['1', '1'], read: 'always 1' },
  ]
  const cxs = [52, 124, 196, 268]
  ids.forEach((id, i) => {
    const cx = cxs[i]
    p.push(`<rect x="${cx - 34}" y="48" width="68" height="112" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1"/>`)
    p.push(txt(cx, 68, id.f, accent, '600', 'middle', 13))
    p.push(txt(cx - 14, 88, 'x', muted, '600'))
    p.push(txt(cx + 14, 88, 'F', muted, '600'))
    p.push(txt(cx - 14, 108, '0', ink))
    p.push(txt(cx - 14, 130, '1', ink))
    p.push(txt(cx + 14, 108, id.vals[0], id.vals[0] === '1' ? accent : muted, id.vals[0] === '1' ? '600' : 'normal'))
    p.push(txt(cx + 14, 130, id.vals[1], id.vals[1] === '1' ? accent : muted, id.vals[1] === '1' ? '600' : 'normal'))
    p.push(txt(cx, 150, id.read, muted))
  })
  // ---- left: the controlled inverter --------------------------------------
  p.push(`<rect x="18" y="180" width="284" height="96" rx="6" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1"/>`)
  p.push(txt(160, 202, 'The controlled inverter — x ⊕ c', ink, '600', 'middle', 13))
  p.push(txt(160, 228, 'c = 0 → out = x (pass)', muted))
  p.push(txt(160, 252, "c = 1 → out = x' (flip)", accent, '600'))
  p.push(txt(160, 300, 'the switch inside every adder of ch.4', muted))
  // ---- divider -------------------------------------------------------------
  p.push(`<line x1="310" y1="24" x2="310" y2="310" stroke="${muted}" stroke-width="1" stroke-opacity="0.35"/>`)
  // ---- right: the parity grid ----------------------------------------------
  p.push(txt(472, 32, 'a ⊕ b ⊕ c — parity on three bits', ink, '600', 'middle', 13))
  const cols = [340, 376, 412, 458, 524, 588]
  const heads = ['a', 'b', 'c', 'a ⊕ b', 'a ⊕ b ⊕ c', 'ones']
  heads.forEach((h, i) => p.push(txt(cols[i], 56, h, muted, '600')))
  const rows = [
    ['0', '0', '0', '0', '0', '0'],
    ['0', '0', '1', '0', '1', '1'],
    ['0', '1', '0', '1', '1', '1'],
    ['0', '1', '1', '1', '0', '2'],
    ['1', '0', '0', '1', '1', '1'],
    ['1', '0', '1', '1', '0', '2'],
    ['1', '1', '0', '0', '0', '2'],
    ['1', '1', '1', '0', '1', '3'],
  ]
  rows.forEach((r, i) => {
    const y = 76 + i * 20
    if (r[4] === '1') p.push(`<rect x="318" y="${y - 13}" width="304" height="17" fill="${accent}" fill-opacity="0.10"/>`)
    r.forEach((v, j) => {
      let fill = ink
      let weight = 'normal'
      if (j === 4) {
        fill = v === '1' ? accent : muted
        weight = v === '1' ? '600' : 'normal'
      } else if (j === 5) {
        fill = v === '1' || v === '3' ? accent : muted
        weight = v === '1' || v === '3' ? '600' : 'normal'
      }
      p.push(txt(cols[j], y, v, fill, weight))
    })
  })
  p.push(txt(472, 244, '= 1 exactly where the ones count is odd', muted))
  p.push(txt(472, 262, "chapter 1's parity bit — this same operator, chained", muted))

  return `<svg viewBox="0 0 640 360" role="img" aria-label="Left: four mini truth checks of the XOR identities — x XOR 0 equals x, x XOR 1 equals x prime, x XOR x equals 0, x XOR x prime equals 1 — above a controlled-inverter panel reading c = 0 passes x and c = 1 flips it, the switch inside chapter 4 adders. Right: an eight-row parity grid for inputs a, b and c with columns a XOR b, a XOR b XOR c and the ones count; the highlighted odd rows 001, 010, 100 and 111 output 1." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks24c: Block[] = [
  { kind: 'heading', text: 'The IC Families: TTL, ECL and CMOS' },

  { kind: 'para', text: 'The census and the constructions have been pure logic — columns of 0s and 1s with no physics in sight. But a gate is a physical object. Seat 1.7\'s electronics floor showed how transistors carve two ranges out of a continuum of voltages, and seat 1.1\'s two-level idea named them H and L. Industry sells gates as integrated circuits, and every chip belongs to a family — a lineage fixed by its transistor technology and its voltage convention. The founding family is TTL, transistor–transistor logic. It is a bipolar technology. Its typical output levels are H = 3.5 V and L = 0.2 V at supply Vcc = 5 V. Its catalog, the 5400/7400 series, counts its wares in part numbers: the 7400 is a quad 2-input NAND — four NANDs in one package — and the 7404 is a hex inverter, six inverters per package. "Typical" does honest work throughout: representative levels, not rails, and datasheets vary.' },

  { kind: 'para', text: 'Two rival families price the same eight gates differently. ECL, emitter-coupled logic, refuses to let its transistors saturate — that is the secret of its speed, and ECL is the fastest of the three. It pays with a negative supply: typical H = −0.8 V and L = −1.6 V, both below ground on negative rails. Its catalog is the 10000 series, whose 10102 is a quad 2-input NOR. CMOS, complementary metal-oxide-semiconductor logic, builds gates from field-effect transistor pairs that draw almost no current at rest. Its convention is the cleanest possible: H = VDD and L = 0 V, with VDD anywhere from 3 V to 15 V. The 4000 series is CMOS\'s catalog, and its near-zero static power lets it pack gates at densities the bipolar families cannot reach.' },

  { kind: 'table', caption: 'The three IC families side by side: typical output levels (honest typicals, not rails), supply, and the pinned series chips.', head: ['family', 'typical H', 'typical L', 'supply', 'example series chips'], rows: [
    ['TTL', '3.5 V', '0.2 V', 'Vcc = 5 V', '5400/7400 series — 7400 quad 2-input NAND, 7404 hex inverter'],
    ['ECL', '−0.8 V', '−1.6 V', 'negative rails', '10000 series — 10102 quad 2-input NOR'],
    ['CMOS', 'VDD', '0 V', 'VDD = 3–15 V', '4000 series'],
  ] },

  { kind: 'para', text: 'Why do three families coexist? Each sells a different mix of speed, power and density: ECL for speed, CMOS for density and low power, TTL the workhorse middle — dependable and everywhere. Chapter 1\'s noise margins explain why the H–L gap in the table is not decoration. A receiver must decide 1 or 0 from a voltage the wiring has degraded; the wider the gap, the more noise it tolerates before a 1 is misread as a 0. TTL\'s gap is 3.5 − 0.2 = 3.3 V — comfortable. ECL\'s is −0.8 − (−1.6) = 0.8 V — barely a volt, the price of speed. CMOS\'s gap is the whole VDD, from 3 V to 15 V — which is why CMOS rules noisy environments. And what a design pays per gate is what chapter 3 drives down: minimization deletes product terms, each deleted term a chip never bought.' },

  { kind: 'callout', tone: 'historical', title: 'Historical — the 7400 dynasty, and CMOS\'s slow victory', text: 'The 7400 series arrived in the mid-1960s and became the dynasty of small-scale logic. For roughly two decades "74-series" meant TTL itself, and the chip heading its catalog was a quad 2-input NAND — not an inverter, not an AND. That is universality made market: a NAND catalog needs no other symbol, and the 10102 mirrors it in ECL — a quad NOR heading the 10000 series. CMOS\'s 4000 series began as the slow, tolerant newcomer. But density and power compounded each process generation until CMOS took the whole industry — every modern processor is CMOS, and the universal pair had led each dynasty\'s catalog all along.' },

  { kind: 'terms', items: [
    { term: 'TTL', def: 'Transistor–transistor logic — the bipolar family with typical levels H = 3.5 V, L = 0.2 V at Vcc = 5 V; catalog the 5400/7400 series (7400 quad 2-input NAND, 7404 hex inverter).' },
    { term: 'ECL', def: 'Emitter-coupled logic — the fastest family, transistors never saturating; typical levels H = −0.8 V, L = −1.6 V on negative rails; catalog the 10000 series (10102 quad 2-input NOR).' },
    { term: 'CMOS', def: 'Complementary metal-oxide-semiconductor logic — typical levels H = VDD, L = 0 V, VDD 3–15 V; near-zero static power and the highest density; catalog the 4000 series.' },
  ] },

  { kind: 'callout', tone: 'exam', title: 'GATE CS: the census, the constructions and the typicals are exam facts', text: 'GATE\'s Digital Logic section drills this lesson cold: census arithmetic (2 + 2 + 2 + 10 rows realizing 8 operators), the gate columns, universality with its counts (NOT 1, AND 2, OR 3 from NANDs, plus the NOR mirror), the 4-NAND XOR, parity chains. The IC facts arrive as match-the-following: 7400 to quad 2-input NAND, 7404 to hex inverter, 10102 to quad 2-input NOR, 4000 to CMOS. Recall the typicals as a triple — TTL 3.5/0.2 V at 5 V, ECL −0.8/−1.6 V, CMOS VDD/0 with VDD 3–15 V — and the gap arithmetic (3.3 V versus 0.8 V) comes free. Counting classic: price $xy + x\'z$ as NANDs (8).' },

  { kind: 'para', text: 'The lesson opened with a count — sixteen functions — and closes with three families selling eight of them. Sixteen become eight operators. The operators become eight gate symbols. The universal pair locks any circuit to one symbol. And the IC families put the symbols in catalogs with part numbers. Seat 2.3\'s canonical forms are the bridge onward: chapter 3 will take a $Σ$-list, minimize it, and buy the smallest network of 7400s or 4000-series chips that realizes it — the algebra finally meeting the invoice. Checkpoint first: five questions, then exercises that build, count and price.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Here is a sorting game. The census of sixteen two-variable functions sorts its rows into families — which sorting is the engine-pinned one?',
      options: [
        '8 constants and 8 operators — half the columns ignore their inputs',
        '4 constants, 4 transfers, 4 complements, 4 operators — four even families of four',
        '2 constants, 2 transfers, 2 complements and 10 binary-operator functions realizing 8 distinct operators',
        '6 constants, 2 transfers, 2 complements and 6 operators — most columns pinned to a fixed value',
        '16 binary-operator functions — every column genuinely combines both inputs',
      ],
      answer: 2,
      explain: 'The pinned arithmetic: 2 + 2 + 2 + 10 = 16 — constants F0, F15; transfers F2, F4; complements F10, F12; ten operator rows realizing 8 operators (inhibition and implication take two rows, the six gate operators one each). Option 0 invents constants — only Null and Identity ignore their inputs. Option 1\'s split is false: transfers and complements have two rows each. Option 3 needs six constant columns; the table admits two. Option 4 forgets transfers and complements, which relay or negate one input.',
    },
    {
      q: 'NAND is universal: NOT, AND and OR can each be built from NAND gates alone. Can you spot the correct OR construction and its gate count?',
      options: [
        'a single NAND reading $a$ and $b$ — 1 gate, since NAND already equals OR',
        'NAND($a$,$a$) and NAND($b$,$b$) to invert each input, then a NAND of the two results — 3 gates',
        'NAND($a$,$b$), then that output NANDed with itself — 2 gates',
        'two NANDs sharing one input, their outputs wired together — 2 gates',
        'the four-gate chain $n_1 = \\mathrm{NAND}(a,b)$, $n_2 = \\mathrm{NAND}(a,n_1)$, $n_3 = \\mathrm{NAND}(n_1,b)$, $\\mathrm{NAND}(n_2,n_3)$ — 4 gates',
      ],
      answer: 1,
      explain: 'Tie each input to itself — NAND($a$,$a$) $= a\'$, NAND($b$,$b$) $= b\'$ — then NAND the complements: $(a\'b\')\' = a + b$ by De Morgan; 3 gates, engine-verified. Option 0 swaps columns: NAND [1, 1, 1, 0] is 0 at row 11, OR [0, 1, 1, 1] at row 00. Option 2 is the AND construction — 2 gates, wrong operator. Option 3 shorts two outputs, not a legal network; two NANDs can only compose $ab$, $a\' + b$ or $a + b\'$, never OR. Option 4 is a true chain — of XOR, whose column [0, 1, 1, 0] it pins.',
    },
    {
      q: 'Three inputs feed the chain $a ⊕ b ⊕ c$. Which statement is the honest one?',
      options: [
        '$a ⊕ b ⊕ c = 1$ exactly when at least two inputs are 1',
        '$a ⊕ b ⊕ c = 1$ exactly when all three inputs are equal',
        '$a ⊕ b ⊕ c = 1$ exactly when exactly two inputs are 1',
        'the chain is undefined — $⊕$ is a two-input operator, so $a ⊕ b ⊕ c$ means nothing until brackets are added',
        '$a ⊕ b ⊕ c = 1$ exactly when an odd number of the inputs are 1 — one or three of them',
      ],
      answer: 4,
      explain: 'The parity fact, engine-verified on all eight rows: 1 at 001, 010, 100, 111 — one or three ones — and 0 elsewhere. Option 0 fails at 011: $0 ⊕ 1 ⊕ 1 = 0$ despite two ones. Option 1 fails at 000: all equal, output 0. Option 2 fails likewise — two ones is even, and even counts fold to 0 (at 110, $1 ⊕ 1 ⊕ 0 = 0$). Option 3 is refuted by associativity: either bracketing agrees on every row.',
    },
    {
      q: 'A device outputs H only when both inputs are H; positive logic (H = 1, L = 0) reads it as an AND gate. Under negative logic (H = 0, L = 1), which operator does it implement?',
      options: [
        'OR — a positive-logic AND is a negative-logic OR',
        'AND — a naming convention cannot change which operator a device implements',
        'NAND — swapping the names complements the output',
        'NOR — swapping the names complements the inputs and the output',
        'XOR — the two readings disagree on exactly two of the four rows',
      ],
      answer: 0,
      explain: 'Rename the level table: H out only on the physical pair (H, H) — named row 00, output 0 — and L elsewhere, now named 1. The named column is [0, 1, 1, 1], OR\'s, as De Morgan\'s $(xy)\' = x\' + y\'$ predicts when every name flips. Option 1 is the trap: physics is fixed, but an operator is its named truth table, and the names flipped. Option 2 is output complementation — NAND under the old names. Option 3 invents a double complement. Option 4 miscounts: on the same physical rows the readings disagree on all four.',
    },
    {
      q: 'The IC families and their series designations. Which ledger entry is honest?',
      options: [
        'TTL: typical H = 5 V and L = 0 V, the levels sitting at the supply rails — catalog the 4000 series',
        'ECL: typical H = +0.8 V and L = −0.8 V, straddling ground — catalog the 7400 series',
        'CMOS: H = VDD and L = 0 V, but VDD is pinned at exactly 5 V — catalog the 10000 series',
        'ECL: typical H = −0.8 V and L = −1.6 V on negative rails — catalog the 10000 series, whose 10102 is a quad 2-input NOR',
        'TTL: the 7400 is a hex inverter and the 7404 a quad 2-input NAND',
      ],
      answer: 3,
      explain: 'ECL\'s typicals both sit below zero — H = −0.8 V, L = −1.6 V — in the 10000 series, led by the 10102 quad 2-input NOR. Option 0 hands TTL CMOS\'s rail-to-rail levels (H = VDD, L = 0 V) and the 4000 designation; TTL\'s typicals are 3.5 V and 0.2 V at Vcc = 5 V, 5400/7400 series. Option 1 symmetrizes ECL about ground and assigns TTL\'s series number. Option 2 pins CMOS\'s VDD at 5 V (it tolerates 3–15 V) and hands CMOS ECL\'s series. Option 4 swaps the part numbers: 7400 is the quad NAND, 7404 the hex inverter.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Evaluate the four XOR identities $x ⊕ 0$, $x ⊕ 1$, $x ⊕ x$, $x ⊕ x\'$ at $x = 0$ and $x = 1$, then fold the chain $0 ⊕ 1 ⊕ 1 ⊕ 0 ⊕ 1$ with them, checking against the odd-count rule.',
          solution: [
            'Take the identities at both values: at $x = 0$ they give 0, 1, 0, 1; at $x = 1$ they give 1, 0, 0, 1.',
            'So, read them as rules: $x ⊕ 0 = x$ passes through, $x ⊕ 1 = x\'$ flips, $x ⊕ x = 0$ annihilates equal bits, $x ⊕ x\' = 1$ certifies complements.',
            'Now, fold left to right: $0 ⊕ 1 = 1$ (flip), $1 ⊕ 1 = 0$ (annihilate), $0 ⊕ 0 = 0$ (pass), $0 ⊕ 1 = 1$ (flip).',
            'Check by counting: three 1s — odd — and the parity rule, pinned for $a ⊕ b ⊕ c$ and extended by these identities, sends odd counts to 1.',
            'Hence $0 ⊕ 1 ⊕ 1 ⊕ 0 ⊕ 1 = 1$, each step one of the four identities.',
          ],
          answer: '$0 ⊕ 1 ⊕ 1 ⊕ 0 ⊕ 1 = 1$ — three ones, an odd count.',
          figures: [
            {
              caption: 'The four XOR identities as two-row checks (left): 0 passes x, 1 flips it, x cancels itself, x prime pins the output to 1 — the controlled inverter beneath. The parity grid (right): a ⊕ b ⊕ c over all eight rows, 1 exactly on the highlighted odd rows — the odd-count rule this exercise folds by hand.',
              svg: dld24XorIdentitySvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The four-NAND XOR construction runs $n_1 = \\mathrm{NAND}(a, b)$, $n_2 = \\mathrm{NAND}(a, n_1)$, $n_3 = \\mathrm{NAND}(n_1, b)$, $out = \\mathrm{NAND}(n_2, n_3)$. Evaluate all four signals on each input row and confirm it pins XOR\'s column [0, 1, 1, 0].',
          solution: [
            'Take the wiring: four NANDs, nothing else — $n_1$ reads $a$, $b$; $n_2$ reads $a$, $n_1$; $n_3$ reads $n_1$, $b$; the final gate reads $n_2$, $n_3$.',
            'Now, row 00: $n_1 = (0 · 0)\' = 1$, $n_2 = (0 · 1)\' = 1$, $n_3 = (1 · 0)\' = 1$, so $out = (1 · 1)\' = 0 = 0 ⊕ 0$.',
            'So, row 01: $n_1 = (0 · 1)\' = 1$, $n_2 = (0 · 1)\' = 1$, $n_3 = (1 · 1)\' = 0$, so $out = (1 · 0)\' = 1 = 0 ⊕ 1$.',
            'Now, row 10: $n_1 = (1 · 0)\' = 1$, $n_2 = (1 · 1)\' = 0$, $n_3 = (1 · 0)\' = 1$, so $out = (0 · 1)\' = 1 = 1 ⊕ 0$.',
            'Check row 11: $n_1 = (1 · 1)\' = 0$, $n_2 = (1 · 0)\' = 1$, $n_3 = (0 · 1)\' = 1$, so $out = (1 · 1)\' = 0 = 1 ⊕ 1$.',
            'Hence the output column is [0, 1, 1, 0] — XOR\'s pinned column, engine-verified, from four gates of one family.',
          ],
          answer: '$out = a ⊕ b$: the four-NAND chain produces [0, 1, 1, 0] over rows 00, 01, 10, 11 — the XOR column exactly.',
          figures: [
            {
              caption: 'The four-NAND XOR with signal annotations: gates G1–G4 chained as $n_1 = \\mathrm{NAND}(a,b)$, $n_2 = \\mathrm{NAND}(a,n_1)$, $n_3 = \\mathrm{NAND}(n_1,b)$, $out = \\mathrm{NAND}(n_2,n_3)$, with the truth annotation and row-11 check beneath.',
              svg: dld24XorNandSvg(),
            },
          ],
        },
        {
          q: 'Price $F = xy + x\'z$ twice: as the direct SOP network in mixed gate symbols, and as a pure-NAND network from the standard constructions (NOT = 1 NAND, AND = 2, OR = 3). State both counts and the moral.',
          solution: [
            'Take the SOP reading: one inverter for $x\'$, one AND per term, one OR to sum them — 4 gates (1 inverter + 2 AND + 1 OR).',
            'So, convert symbol by symbol: the inverter is one NAND with tied inputs; each AND is a NAND plus a self-inverting NAND, 2 apiece; the OR is the 3-gate construction.',
            'Now, tally: 1 (for $x\'$) + 2 (for $xy$) + 2 (for $x\'z$) + 3 (final OR) = 8 NAND gates.',
            'Check against the engine\'s census: the same network prices at 8 — one counting scheme, honestly labeled, since cleverer rewrites can shift it.',
            'Hence 4 mixed symbols become 8 single-family gates — a premium chapter 3\'s minimization trims.',
          ],
          answer: 'Mixed symbols: 4 gates (1 inverter + 2 AND + 1 OR); pure NAND: 8 (1 + 2 + 2 + 3).',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Tabulate the three families\' typical H and L levels with supplies and series examples, compute each typical H–L gap, rank the margins, and explain ECL\'s trade.',
          solution: [
            'Take the typicals as pinned: TTL 3.5 V and 0.2 V at Vcc = 5 V; ECL −0.8 V and −1.6 V on negative rails; CMOS VDD and 0 V, VDD from 3 V to 15 V.',
            'So, compute the gaps: TTL $3.5 − 0.2 = 3.3$ V; ECL $−0.8 − (−1.6) = 0.8$ V; CMOS $\\mathit{VDD} − 0 = \\mathit{VDD}$, from 3 V to 15 V.',
            'Now, rank: CMOS at 5 V or more is widest, TTL\'s 3.3 V the workhorse middle, ECL\'s 0.8 V the narrowest.',
            'Check the trade: ECL keeps its transistors unsaturated — hence fastest — while its levels crowd within 0.8 V, demanding careful interconnects. CMOS spends its supply range on margins and near-zero static power, winning density.',
            'Hence the trade census — ECL for speed, CMOS for density and low power, TTL the workhorse middle — with chapter 1\'s noise margins the reason the gap matters.',
          ],
          answer: 'Gaps: TTL 3.3 V, ECL 0.8 V, CMOS = VDD (3–15 V) — CMOS widest, TTL middle, ECL narrowest; ECL sells margin to buy speed.',
          figures: [
            {
              caption: 'The three families\' typical levels on a shared −2 V to +6 V axis: TTL 0 → 3.5 V (H) and 0 → 0.2 V (L) at Vcc = 5 V; ECL left of zero to −0.8 V and −1.6 V on negative rails; CMOS\'s H the VDD band 3–15 V, clipped at the axis edge; L = 0 V.',
              svg: dld24IcSvg(),
            },
          ],
        },
        {
          q: 'A device outputs H whenever at least one input is H. Show that positive logic (H = 1, L = 0) reads it as an OR while negative logic (H = 0, L = 1) reads the same device as an AND — the mirror of the lesson\'s pairing — verifying one physical pair under both.',
          solution: [
            'Take the level table: output H on the physical rows (H, H), (H, L) and (L, H), and L only on (L, L).',
            'So, under positive logic the named column over 00, 01, 10, 11 is [0, 1, 1, 1] — OR.',
            'Now, rename for negative logic: named row 00 is the physical (H, H), output H → 0; rows 01, 10 are (H, L), (L, H), still H → 0; row 11 is (L, L), output L → 1. The column is [0, 0, 0, 1] — AND.',
            'Check the pair (H, L): positive logic reads (1, 0), output 1 = OR(1, 0) ✓; negative logic reads (0, 1), output 0 = AND(0, 1) ✓ — one device, two operators.',
            'Hence the mirror pairing: a positive-logic OR is a negative-logic AND, as De Morgan\'s $(x + y)\' = x\'y\'$ predicts when every name flips.',
          ],
          answer: 'Positive logic reads it as OR, [0, 1, 1, 1]; negative logic reads the same device as AND, [0, 0, 0, 1] — the mirror pairing.',
        },
      ],
    },
  ] },
]

export const lesson24: Lesson = {
  id: 'dld-gate-census-ic-families',
  number: '2.4',
  title: 'The Gate Census and the IC Families',
  concepts: ['the 16 two-variable functions census', 'the gate family AND/OR/NOT/buffer/NAND/NOR/XOR/XNOR', 'NAND universality', 'NOR universality', 'the 4-NAND XOR', 'XOR identities and parity', 'positive vs negative logic', 'TTL/ECL/CMOS IC families', 'series designations'],
  objectives: ['census the 16 two-variable functions and name the 8 binary operators', 'verify NAND and NOR universality by construction', 'use the XOR identities and the parity extension', 'read the IC families\u2019 typical values honestly'],
  prerequisites: ['dld-canonical-standard-forms'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks24a, ...blocks24b, ...blocks24c],
}
