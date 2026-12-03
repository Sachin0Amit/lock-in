import type { Block } from '../../../src/data/library/types'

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

  { kind: 'para', text: 'The census and the constructions have been pure logic — columns of 0s and 1s with no physics in sight. But a gate is a physical object: seat 1.7\'s electronics floor showed how transistors carve two ranges out of a continuum of voltages, and seat 1.1\'s two-level idea named them H and L. Industry sells gates as integrated circuits, and every chip belongs to a family — a lineage fixed by its transistor technology and its voltage convention. The founding family is TTL, transistor–transistor logic, a bipolar technology whose typical output levels are H = 3.5 V and L = 0.2 V at supply Vcc = 5 V. Its catalog, the 5400/7400 series, counts its wares in part numbers: the 7400 is a quad 2-input NAND — four NANDs in one package — the 7404 a hex inverter, six inverters per package. Typical does honest work throughout: representative levels, not rails, and datasheets vary.' },

  { kind: 'para', text: 'Two rival families price the same eight gates differently. ECL, emitter-coupled logic, refuses to let its transistors saturate — the secret of its speed; ECL is the fastest of the three — and it pays with a negative supply: typical H = −0.8 V and L = −1.6 V, both below ground on negative rails. Its catalog is the 10000 series, whose 10102 is a quad 2-input NOR. CMOS, complementary metal-oxide-semiconductor logic, builds gates from field-effect transistor pairs that draw almost no current at rest; its convention is the cleanest possible: H = VDD and L = 0 V, with VDD anywhere from 3 V to 15 V. The 4000 series is CMOS\'s catalog, and its near-zero static power lets it pack gates at densities the bipolar families cannot reach.' },

  { kind: 'table', caption: 'The three IC families side by side: typical output levels (honest typicals, not rails), supply, and the pinned series chips.', head: ['family', 'typical H', 'typical L', 'supply', 'example series chips'], rows: [
    ['TTL', '3.5 V', '0.2 V', 'Vcc = 5 V', '5400/7400 series — 7400 quad 2-input NAND, 7404 hex inverter'],
    ['ECL', '−0.8 V', '−1.6 V', 'negative rails', '10000 series — 10102 quad 2-input NOR'],
    ['CMOS', 'VDD', '0 V', 'VDD = 3–15 V', '4000 series'],
  ] },

  { kind: 'para', text: 'Why do three families coexist? Each sells a different mix of speed, power and density: ECL for speed, CMOS for density and low power, TTL the workhorse middle — dependable and everywhere. Chapter 1\'s noise margins explain why the H–L gap in the table is not decoration: a receiver must decide 1 or 0 from a voltage the wiring has degraded, and the wider the gap, the more noise it tolerates before a 1 is misread as a 0. TTL\'s gap is 3.5 − 0.2 = 3.3 V — comfortable; ECL\'s is −0.8 − (−1.6) = 0.8 V — barely a volt, the price of speed; CMOS\'s gap is the whole VDD, from 3 V to 15 V, which is why CMOS rules noisy environments. And what a design pays per gate is what chapter 3 drives down: minimization deletes product terms, each deleted term a chip never bought.' },

  { kind: 'callout', tone: 'historical', title: 'Historical — the 7400 dynasty, and CMOS\'s slow victory', text: 'The 7400 series arrived in the mid-1960s and became the dynasty of small-scale logic: for roughly two decades "74-series" meant TTL itself, and the chip heading its catalog was a quad 2-input NAND, not an inverter, not an AND. That is universality made market: a NAND catalog needs no other symbol, and the 10102 mirrors it in ECL — a quad NOR heading the 10000 series. CMOS\'s 4000 series began as the slow, tolerant newcomer, but density and power compounded each process generation until CMOS took the whole industry — every modern processor is CMOS, and the universal pair had led each dynasty\'s catalog all along.' },

  { kind: 'terms', items: [
    { term: 'TTL', def: 'Transistor–transistor logic — the bipolar family with typical levels H = 3.5 V, L = 0.2 V at Vcc = 5 V; catalog the 5400/7400 series (7400 quad 2-input NAND, 7404 hex inverter).' },
    { term: 'ECL', def: 'Emitter-coupled logic — the fastest family, transistors never saturating; typical levels H = −0.8 V, L = −1.6 V on negative rails; catalog the 10000 series (10102 quad 2-input NOR).' },
    { term: 'CMOS', def: 'Complementary metal-oxide-semiconductor logic — typical levels H = VDD, L = 0 V, VDD 3–15 V; near-zero static power and the highest density; catalog the 4000 series.' },
  ] },

  { kind: 'callout', tone: 'exam', title: 'GATE CS: the census, the constructions and the typicals are exam facts', text: 'GATE\'s Digital Logic section drills this lesson cold: census arithmetic (2 + 2 + 2 + 10 rows realizing 8 operators), the gate columns, universality with its counts (NOT 1, AND 2, OR 3 from NANDs, plus the NOR mirror), the 4-NAND XOR, parity chains. The IC facts arrive as match-the-following: 7400 to quad 2-input NAND, 7404 to hex inverter, 10102 to quad 2-input NOR, 4000 to CMOS. Recall the typicals as a triple — TTL 3.5/0.2 V at 5 V, ECL −0.8/−1.6 V, CMOS VDD/0 with VDD 3–15 V — and the gap arithmetic (3.3 V versus 0.8 V) comes free. Counting classic: price $xy + x\'z$ as NANDs (8).' },

  { kind: 'para', text: 'The lesson opened with a count — sixteen functions — and closes with three families selling eight of them: sixteen become eight operators, the operators eight gate symbols, the universal pair locks any circuit to one symbol, and the IC families put the symbols in catalogs with part numbers. Seat 2.3\'s canonical forms are the bridge onward: chapter 3 will take a $Σ$-list, minimize it, and buy the smallest network of 7400s or 4000-series chips that realizes it — the algebra finally meeting the invoice. Checkpoint first: five questions, then exercises that build, count and price.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The census of sixteen two-variable functions sorts its rows into families. Which sorting is the engine-pinned one?',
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
      q: 'NAND is universal: NOT, AND and OR can each be built from NAND gates alone. Which option gives a correct OR construction and its gate count?',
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
            'Check the trade: ECL keeps its transistors unsaturated — hence fastest — while its levels crowd within 0.8 V, demanding careful interconnects; CMOS spends its supply range on margins and near-zero static power, winning density.',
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
