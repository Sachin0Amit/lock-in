import type { Block } from '../../../src/data/library/types'

// part-dld3R-b.ts — CS RUN 21 swarm, seat 3.R 'Unit 3 Completion Review', chunk b.
// MIDDLE THIRD: rung two of the skills ladder — the four-variable craft (corners,
// POS-by-zeros, five-variable layers) with the ladder-panel figure — and rung
// three, the wiring laws (NAND-NAND, NOR-NOR with Illustration 2 taking H from
// zeros to NOR-NOR, the AOI ledger, multilevel bubble pushing). Every number is
// pinned in pins-dld3.txt or derived from it in one step.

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
    text: "The four-variable map is the workhorse of real design, and its geometry doubles the trickery: rows carry $xy$ in Gray order 00, 01, 11, 10, columns carry $zw$ the same way, each cell is the minterm $8x + 4y + 2z + w$, and every cell has exactly four neighbors — left, right, up, down, all with wraparound. Both axes wrap at once, which is the rung's first fact: the four corners $\\{m_0, m_2, m_8, m_{10}\\}$ share $y = 0$ and $w = 0$ and form one legal quad reading $y'w'$. The engine pins that reading on this rung's witnesses, and the naive alternative — pairing the corners off as two edge pairs — is the most expensive habit on the examination floor. When a map looks corner-heavy, the answer is one quad, not two pairs.",
  },

  {
    kind: 'para',
    text: "The corner drill itself is the pinned flagship $F = \\Sigma(0,2,4,5,6,7,8,10,12,13,14,15)$ — twelve minterms on a sixteen-cell map. The two middle rows fill completely: the octet $\\{4,5,6,7,12,13,14,15\\}$ reads $y$ in a single literal and swallows eight of the twelve. The corners $\\{0,2,8,10\\}$ supply the rest as the wraparound quad $y'w'$, and the reading $y + y'w'$ — engine-verified equal to the Σ-list on all 16 rows — costs three literals where the canonical spelling would spend twelve minterms of four literals each, 48 in all. The teaching point is the corners: without the wraparound law those four 1s look like two scattered pairs, and with it they are one quad.",
  },

  {
    kind: 'para',
    text: "The second witness turns the corners from a convenience into a necessity. $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$ again reads an octet $z$ — the two middle columns — plus the same corner quad, so $E = z + y'w'$. But here the census turns dramatic: m0's only pairs are $\\{0,2\\} = x'y'w'$ and $\\{0,8\\} = yz'w'$, and both are subsumed by the corner quad, so $m_0$ and $m_8$ each lie in exactly one prime implicant — $y'w'$ is essential, and no cover may omit it. The naive reading — pairing m0 with m2 and m8 with m10 separately — spends $x'y'w' + xy'w' = 6$ literals to do what the corner quad does in 2. The engine's essential census is the certificate, and the rung's rule follows: when a minterm has exactly one witness, its group is forced.",
  },

  {
    kind: 'para',
    text: "The zeros came next, with the POS witness $H$: ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$, zeros at $\\{0,1,2,3,5,9,13\\}$. Nine 1s against seven 0s — the sparser population wins — and the zeros group as the top row $x'y'$ and the column $z'w$, sharing m1 perfectly legally. Reading the complement gives $H' = x'y' + z'w$, and one De Morgan crossing turns it into $H = (x + y)(z + w')$, engine-verified against the ones-list on all 16 rows. The price comparison is the point: the POS costs two factors of two literals — four in all — while the engine's brute-force minimum SOP of the ones, $yw' + yz + xw' + xz$, spends four terms and eight literals. On this function the product of sums wins outright, and Illustration 2 below wires the winner.",
  },

  {
    kind: 'para',
    text: "A fifth variable splits the craft into layers, and the layer law is two sentences. Same cell on both layers — merge the two quads into an octet and drop the layer variable; single layer only — keep the layer literal on the term. The witness $K_2 = \\Sigma(0,3,4,7,8,12,16,20,24,28)$ runs both rules at once: layer $A = 0$ carries ones at $\\{0,3,4,7,8,12\\}$ and layer $A = 1$ at $\\{16,20,24,28\\}$, and the $z = 0, w = 0$ quad exists on both layers, so it merges into the octet $z'w'$ with $A$ gone. But the pair $\\{3,7\\}$ lives only on layer $A = 0$, so it must carry $A'$ — a cross-layer pair $\\{3,19\\}$ would drop $A$, except that m19 is a 0, so the layer literal stays. The result, $K_2 = z'w' + A'x'zw$, is engine-verified on all 32 rows, and six variables simply stack four layers — past which, honestly, the eye is lost.",
  },

  {
    kind: 'figure',
    caption: "The skills ladder: four rungs, each with its flagship in miniature — rung one's cyclic map with six 1s, the every-1-in-two-pairs census and the tied covers A and B; rung two's twin maps for H, the 1s on the left and the two 0-quads (row x'y' and column z'w) outlined on the right; rung three's all-NAND net, three two-input NANDs feeding one three-input NAND at census 2 NOT + 3 NAND2 + 1 NAND3; rung four's prime-implicant chart with the essential columns shaded, every shaded column carrying exactly one X.",
    svg: dld3RLadderSvg(),
  },

  {
    kind: 'para',
    text: "The panel is the unit's spine, and it reads bottom-up as a dependency chain: the wiring rung assumes a finished minimal form, the minimal form assumes a grouped map, and the chart assumes the prime-implicant concept. Each rung's flagship is recomputed somewhere in this review — the cyclic map and its tie in Illustration 1, H's twin reading in Illustration 2, the chart's forced cover in Illustration 3. Climb them in order, because the self-test at the end assumes all four without re-teaching any.",
  },

  { kind: 'heading', text: 'Rung Three: The Wiring Laws' },

  {
    kind: 'para',
    text: "Why re-wire at all? Because 2.4's census proved NAND and NOR universal, and because a board built from one gate type is cheaper to stock, simpler to test, and denser to lay out — the quad two-input NAND in a single TTL package was, by most accounts, the best-selling logic chip of its era, and the families still lead with it. The seat's question was therefore not whether to use NAND, but how to convert a minimal SOP into an all-NAND net without re-deriving anything. The answer is a pair of two-level laws, and both of them are De Morgan wearing copper.",
  },

  {
    kind: 'para',
    text: "The first law converts AND-OR to NAND-NAND in one move: complement the whole sum-of-products, push one bar inward with De Morgan, and the OR of products becomes a NAND of NANDs — $F = AB + CD = \\big((AB)' \\cdot (CD)'\\big)'$, gate for gate. The pinned net realizes the cyclic cover A $= x'y' + yz' + xz$: three two-input NANDs, one per product, feed a three-input NAND at the output, and the two complemented literals cost two input inverters — the census 2 NOT + 3 two-input NAND + 1 three-input NAND, engine-simulated equal to $F$ on all 8 rows. The alternate graphic symbol keeps such nets readable: an AND shape with an output bubble and an OR shape with input bubbles draw the same physical gate, because $(ab)' = a' + b'$ holds on all four rows. The discipline is bubble-to-bubble — every bubble drawn on a wire must meet another — so the logic reads AND-OR while the silicon counts NANDs.",
  },

  {
    kind: 'formula',
    name: 'The two-level NAND law',
    latex: "F = AB + CD \\;\\Longleftrightarrow\\; F = \\overline{\\overline{AB}\\cdot\\overline{CD}}",
    note: "One De Morgan bar over the whole sum-of-products turns the OR into a NAND of NANDs — the AND-OR diagram re-wires gate for gate, bubbles pairing at every hop, and the net census reads one first-level NAND per product plus one output NAND of matching width.",
  },

  {
    kind: 'para',
    text: "The dual law converts OR-AND to NOR-NOR the same way, and the engine's witness $(x + y')(x' + z)$ — two input NORs into one output NOR — verifies on all 8 rows. Which functions want it? Products of sums — and rung two just built one: $H = (x + y)(z + w')$ is the natural NOR-NOR customer, four literals of POS that re-wire into three NOR gates and a single inverter. That chain — zeros to groups to sums to NORs — is Illustration 2's job, and it is the review's longest single walk.",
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
      "Check at row 6, $xyzw = 0110$: the formula gives $(0+1)(1+0) = 1$ — minterm 6 is a 1 as promised; and at row 1, $xyzw = 0001$: $(0+0)(0+0) = 0$ — the zero list holds.",
      "Hence H closes the chain: zeros $\\to x'y' + z'w \\to (x+y)(z+w') \\to$ three NORs and an inverter — 3.2's POS winner is 3.3's NOR-NOR customer, exactly as the connections table promises.",
    ],
    answer: "$H = (x + y)(z + w')$ — POS 4 literals against the SOP's 8, wired as three 2-input NORs plus one inverter for $w'$, engine-verified on all 16 rows.",
  },

  {
    kind: 'para',
    text: "The special blocks earned their own ledger. AND-OR-INVERT computes $(xy + zw)'$ in one package, and its two faces price wildly differently: minimized as a SOP, the output's ones — $\\Sigma(0,1,2,4,5,6,8,9,10)$, engine-pinned — demand four quads, $x'z' + x'w' + y'z' + y'w'$, every one essential (m5 sits only in $x'z'$, m6 only in $x'w'$, m9 only in $y'z'$, m10 only in $y'w'$), for 8 literals. Factored once by De Morgan, the same function is $(x' + y')(z' + w')$ — 4 literals, half the price. The AOI block is that factorization in silicon: one chip realizing what the SOP face spells out in eight literals. Its dual, OR-AND-INVERT, mirrors the trick for POS-shaped functions.",
  },

  {
    kind: 'para',
    text: "Multilevel circuits yield to the same craft, pushed one gate at a time. The seat's witness $F = x(y + z') + y'z$ went all-NAND in four gates: $g_1 = \\mathrm{NAND}(y, y) = y'$ (a tied-input NAND is the inverter), $g_2 = \\mathrm{NAND}(g_1, z) = (y'z)' = y + z'$, $g_3 = \\mathrm{NAND}(x, g_2) = (x(y + z'))'$, and the output $\\mathrm{NAND}(g_3, g_2) = g_3' + g_2' = x(y + z') + y'z$ exactly — four NANDs, zero other gate types, engine-verified on all 8 rows. The procedure is the algorithm: complement a gate's output while moving the bubble inward, pair every bubble you create, insert double bubbles freely because they cancel, and never leave an unpaired bubble at an input or the output. And the rung closes where chapter 2's census left off: XOR itself — the parity gate — falls to four NANDs, the construction re-verified by this run's engine.",
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The wiring laws, one box',
    text: "Two-level law 1: AND-OR ≡ NAND-NAND — $F = AB + CD = \\big((AB)'(CD)'\\big)'$, one De Morgan bar, gate for gate. Two-level law 2: OR-AND ≡ NOR-NOR, the exact dual — sums feed NORs and the product becomes a NOR of NORs. The macro blocks: AOI realizes $(xy + zw)'$ as $(x' + y')(z' + w')$ in one package; OAI is its mirror. The discipline: bubbles always pair — an output bubble feeds an input bubble — and a tied-input NAND or NOR is the inverter. Every census in this box is engine-pinned: the cyclic cover's 2 NOT + 3 NAND2 + 1 NAND3, the NOR-NOR witness on all 8 rows, the AOI's 8-versus-4 literals, the 4-NAND XOR on all 4 rows.",
  },

  {
    kind: 'para',
    text: "Rung three, certified: given a minimal form, the wiring is mechanical — one bar of De Morgan per level, bubbles paired at every hop, one gate type on the board. What the rung never did was question the form itself: it assumed 3.1 and 3.2 had already minimized. Rung four breaks that assumption — freedom changes what minimal means, and the algorithm guarantees the search finds it.",
  },

  { kind: 'heading', text: 'Rung Four: Freedom and the Algorithm' },

  {
    kind: 'para',
    text: "Every specification this unit had processed was complete — every input combination promised an output — until the BCD digit walked in. A decimal digit encoded as $B_3B_2B_1B_0$ uses only the ten cells 0–9; the six combinations 10–15 can never occur, so the specification is silent there, and silence is freedom: the designer may answer 0 or 1 in each forbidden cell, whichever buys the cheaper circuit. Seat 1.6's code census — BCD, excess-3, 2421 — becomes, in this unit, a catalog of freedom maps: each code forbids six combinations, and each forbids different ones. The designer therefore reads the code before reading the function.",
  },

  {
    kind: 'para',
    text: "The flagship prices the freedom precisely. The greater-than-4 detector — $F = 1$ for the digits 5, 6, 7, 8, 9 — minimized without the don't-cares yields the pure SOP $x'yw + x'yz + xy'z'$, engine-verified equal to $\\Sigma(5,6,7,8,9)$ at three terms of three literals, 9 in all. Spend the six X cells where groups grow and the answer collapses to $B_3 + B_2B_1 + B_2B_0$ — five literals, 1 + 2 + 2 — engine-verified on all ten digits 0 through 9. The chosen form reads 1 on all six dc rows: the $B_3$ octet sweeps the whole forbidden band, while the $B_2B_1$ and $B_2B_0$ quads lean on the cells 13, 14 and 15. Four literals saved — 9 down to 5 — for the price of reading the code.",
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
    text: "The discipline that keeps freedom honest is one sentence: an X may join any group or none, but a group may never require a cell the specification forbids — spend a don't-care, never force one. A cover that includes a dc cell is choosing that cell's answer; a design that needed a dc cell to reach a real 1 would be an error, because the forbidden input never arrives to deliver it. In the detector, the $B_3$ group spends cells 10–15 as 1s by choice — the function is merely allowed to answer 1 there — while the ten real digits remain the only obligations. The chart method below makes the same distinction structural: dc columns are drawn apart, because they are never cover obligations.",
  },

  {
    kind: 'para',
    text: "The tabulation method — Quine's combine loop of 1952 and McCluskey's chart of 1956 — is the map's algorithmic twin: stage one generates every prime implicant by systematic combination, stage two selects a minimum cover by chart bookkeeping. Run 1 proved the kinship on the unit's own flagship: $F = \\Sigma(0,1,2,5,6,7)$ sorts into 1-count groups — zero ones: 000; one one: 001, 010; two ones: 101, 110; three ones: 111 — and the combine loop produces exactly the map's six pairs, $x'y'$, $x'z'$, $y'z$, $yz'$, $xz$, $xy$, with no second-level combines, so all six are prime. The chart then reproduces the tie: every minterm column carries exactly two X's, no essential exists, and the engine's minimum covers are the same two three-pair selections the map found — $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$, six literals either way. The cyclic map and the cyclic chart are one object in two notations.",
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
    title: "Illustration 3. Spend d(11) and watch the octet appear — Run 2's y' story",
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
    text: "Why bother, when the map already works? Because the combine loop is mechanical — sort, pair, tick — and the chart is a set-cover computation, so a computer runs the method past ten variables, where maps die at five or six. The honest costs: the prime-implicant set itself can grow exponentially in the worst case, which is why industrial synthesis tools extend the method with heuristic simplifiers rather than enumerating blindly. And the examination floor stays human: GATE's Digital Logic section asks the three- and four-variable cases by hand, which is exactly the scale this unit's witnesses live at.",
  },
]
