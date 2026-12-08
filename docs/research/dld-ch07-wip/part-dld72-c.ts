import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 7.2 — part C (sections 6-7 + quiz + exercises): parallel-load counters
// in the 74161 pattern, the RCO enable chain, and the close of the two-family
// census. CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The BCD synchronous flagship's three K-maps (D1, D2, D3) with the winning
// groups: D1's split pairs {1,5} and {2,6}; D2's wraparound pair {3,11} with
// the two quads {4,5,12,13} and {4,6,12,14}; D3's quad {8,10,12,14} with the
// pair {7,15} — the covers that re-factor into the pinned D-quartet.
export function dld72BcdSyncMapsSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed',
    SUC = '#059669', WAR = '#d97706'
  const rows = ['00', '01', '11', '10']
  const cols = ['00', '01', '11', '10']
  const cw = 38, ch = 30
  const gx = 44, gy = 40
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
    o.push(`<text x="${gx + gw + 8}" y="${gy - 8}" font-size="12" fill="${MUT}" ${halo}>Q1Q0</text>`)
    for (let r = 0; r < 4; r++)
      o.push(`<text x="${gx - 8}" y="${gy + r * ch + ch / 2 + 4}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>${rows[r]}</text>`)
    o.push(`<text x="${gx - 8}" y="${gy - 8}" font-size="12" fill="${MUT}" text-anchor="end" ${halo}>Q3Q2</text>`)
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const m = midOf(r, c)
        const x = gx + c * cw, y = gy + r * ch
        const v = val(m)
        o.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${MUT}" stroke-width="1"/>`)
        o.push(`<text x="${x + 4}" y="${y + 13}" font-size="12" fill="${MUT}" ${halo}>m${m}</text>`)
        const vf = v === '1' ? INK : v === 'X' ? WAR : MUT
        const vw = v === '0' ? '400' : '700'
        o.push(`<text x="${x + cw / 2}" y="${y + 24}" font-size="14" font-weight="${vw}" fill="${vf}" text-anchor="middle" ${halo}>${v}</text>`)
      }
    o.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
    for (const g of groups) {
      const x = gx + g.c0 * cw + g.inset, y = gy + g.r0 * ch + g.inset
      const w = (g.c1 - g.c0 + 1) * cw - 2 * g.inset, h = (g.r1 - g.r0 + 1) * ch - 2 * g.inset
      o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="none" stroke="${g.color}" stroke-width="2"/>`)
    }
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

  const d1 = (m: number) => (m === 1 || m === 2 || m === 5 || m === 6 ? '1' : m >= 10 ? 'X' : '0')
  const d2 = (m: number) => (m >= 3 && m <= 6 ? '1' : m >= 10 ? 'X' : '0')
  const d3 = (m: number) => (m === 7 || m === 8 ? '1' : m >= 10 ? 'X' : '0')

  const p1 = panel(
    20,
    'Map of D1',
    '1s on m1 m2 m5 m6 · m9 forced 0',
    d1,
    [
      { r0: 0, r1: 1, c0: 1, c1: 1, color: ACC, inset: 3 },
      { r0: 0, r1: 1, c0: 3, c1: 3, color: AC2, inset: 7 },
    ],
    [
      { color: ACC, label: 'Q3′Q1′Q0' },
      { color: AC2, label: 'Q3′Q1Q0′' },
    ],
    'D1 = Q3′(Q1 ⊕ Q0)',
    "no don't-care spent — m9 forced 0",
  )
  const p2 = panel(
    274,
    'Map of D2',
    '1s on m3 m4 m5 m6 · m9 forced 0',
    d2,
    [
      { r0: 0, r1: 0, c0: 2, c1: 2, color: ACC, inset: 3 },
      { r0: 3, r1: 3, c0: 2, c1: 2, color: ACC, inset: 3 },
      { r0: 1, r1: 2, c0: 0, c1: 1, color: AC2, inset: 4 },
      { r0: 1, r1: 2, c0: 0, c1: 0, color: SUC, inset: 10 },
      { r0: 1, r1: 2, c0: 3, c1: 3, color: SUC, inset: 10 },
    ],
    [
      { color: ACC, label: 'Q2′Q1Q0' },
      { color: AC2, label: 'Q2Q1′' },
      { color: SUC, label: 'Q2Q0′' },
    ],
    'D2 = Q2 ⊕ (Q1Q0)',
    'spends m11–m14 · {3,11} wraps rows',
  )
  const p3 = panel(
    528,
    'Map of D3',
    '1s on m7 m8 · m9 forced 0',
    d3,
    [
      { r0: 2, r1: 3, c0: 0, c1: 0, color: ACC, inset: 3 },
      { r0: 2, r1: 3, c0: 3, c1: 3, color: ACC, inset: 3 },
      { r0: 1, r1: 2, c0: 2, c1: 2, color: AC2, inset: 7 },
    ],
    [
      { color: ACC, label: 'Q3Q0′' },
      { color: AC2, label: 'Q2Q1Q0' },
    ],
    'D3 = Q3Q0′ + Q2Q1Q0',
    'spends m10 m12 m14 m15 — 5 literals',
  )

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 782 282" role="img" aria-label="Three four-variable Karnaugh maps for the BCD synchronous counter's D flip-flop inputs D1, D2 and D3, with minterms 10 through 15 as don't-cares on all three. Map of D1: 1s on minterms 1, 2, 5 and 6 with minterm 9 a forced 0, covered by the pair m1-m5 reading Q3-prime Q1-prime Q0 and the pair m2-m6 reading Q3-prime Q1 Q0-prime, which re-factor as Q3-prime of (Q1 XOR Q0). Map of D2: 1s on minterms 3, 4, 5 and 6, covered by the wraparound pair m3-m11 reading Q2-prime Q1 Q0 and the two quads m4-m5-m12-m13 reading Q2 Q1-prime and m4-m6-m12-m14 reading Q2 Q0-prime, re-factoring as Q2 XOR (Q1 Q0). Map of D3: 1s on minterms 7 and 8, covered by the quad m8-m10-m12-m14 reading Q3 Q0-prime and the pair m7-m15 reading Q2 Q1 Q0, giving Q3 Q0-prime plus Q2 Q1 Q0 outright." font-family="${F}">
${p1}
${p2}
${p3}
</svg>`
}

// Two cascaded 74161-pattern blocks wired as one 8-bit counter: both blocks
// share the one CP rail and the one Load-prime line; the low block's Count is
// tied to logic 1 and its RCO (high only during the 1111 state) drives the
// high block's Count — the enable chain. The strip runs the pinned witness:
// load 1100, count ×3 to 1101 / 1110 / 1111, RCO at 1111 alone, wrap to 0000.
export function dld72ParallelLoadSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const wire = (x1: number, y1: number, x2: number, y2: number, c = ink, w = 1.4) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"></line>`
  const dot = (x: number, y: number) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.5" fill="${ink}"></circle>`
  const arrowR = (x: number, y: number, c = ink) =>
    `<polygon points="${f(x)},${f(y)} ${f(x - 8)},${f(y - 3.5)} ${f(x - 8)},${f(y + 3.5)}" fill="${c}"></polygon>`
  const arrowD = (x: number, y: number, c = ink) =>
    `<polygon points="${f(x)},${f(y)} ${f(x - 3.5)},${f(y - 8)} ${f(x + 3.5)},${f(y - 8)}" fill="${c}"></polygon>`
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 790 372" role="img" aria-label="Two cascaded 4-bit counter blocks in the 74161 pattern wired as one 8-bit synchronous counter. Both blocks share one CP clock rail and one Load-prime line, entering each block from the top. The low block's Count pin is tied to logic 1, so it counts every pulse. The low block's ripple-carry output RCO, equal to Count AND Q3 Q2 Q1 Q0 and therefore high only during the 1111 state, drives the high block's Count pin through the blue wire along the bottom — the enable chain — so the high block increments only on the pulse that wraps the low block from 1111 to 0000. A strip beneath shows the pinned witness: the low block loaded with 1100, walking 1101, 1110, 1111 with RCO firing at 1111 alone, the fourth pulse wrapping to 0000; the 8-bit pair reads 0000 1100 through 0001 0000, that is 12 through 16." ${font}>`
  // ---- shared rails: Load' (top) and CP ----
  s += txt(390, 44, 'Load′ — one load line for both blocks', 11.5, ink, 'middle', '600')
  s += wire(140, 52, 640, 52, ink, 1.4)
  s += dot(140, 52)
  s += dot(640, 52)
  s += txt(395, 70, 'CP — one clock rail for every flip-flop', 11.5, ink, 'middle', '600')
  s += wire(215, 78, 575, 78, ink, 1.4)
  s += dot(215, 78)
  s += dot(575, 78)
  // ---- the two blocks ----
  s += `<rect x="95" y="104" width="240" height="130" rx="8" fill="${acc}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></rect>`
  s += `<rect x="455" y="104" width="240" height="130" rx="8" fill="${ac2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></rect>`
  s += txt(215, 123, 'LOW block — the 74161 pattern', 12.5, ink, 'middle', '600')
  s += txt(575, 123, 'HIGH block — the 74161 pattern', 12.5, ink, 'middle', '600')
  // rail drops into the block tops (Load' then CP), labels beside each wire
  s += wire(140, 52, 140, 97, ink, 1.2)
  s += arrowD(140, 104)
  s += txt(150, 95, 'Load′', 11, muted)
  s += wire(640, 52, 640, 97, ink, 1.2)
  s += arrowD(640, 104)
  s += txt(650, 95, 'Load′', 11, muted)
  s += wire(215, 78, 215, 97, ink, 1.2)
  s += arrowD(215, 104)
  s += txt(224, 95, 'CP', 11, muted)
  s += wire(575, 78, 575, 97, ink, 1.2)
  s += arrowD(575, 104)
  s += txt(584, 95, 'CP', 11, muted)
  // ---- the four Q flip-flops inside each block ----
  const ff = (bx: number) => {
    let t = ''
    for (let i = 0; i < 4; i++) {
      const x = bx + 41 + i * 42
      t += `<rect x="${f(x)}" y="140" width="32" height="32" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
      t += txt(x + 16, 160, 'Q' + (3 - i), 11.5, ink, 'middle', '600')
    }
    return t
  }
  s += ff(95)
  s += ff(455)
  s += txt(215, 205, 'the witness block — counts every pulse', 10.5, muted, 'middle')
  s += txt(575, 205, 'counts only while the low RCO is high', 10.5, muted, 'middle')
  // ---- left pins: data-in bus and Count ----
  s += wire(52, 136, 91, 136)
  s += arrowR(95, 136)
  s += txt(73, 129, 'I3..I0', 11, muted, 'middle')
  s += `<rect x="52" y="157" width="14" height="14" rx="3" fill="none" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(59, 168, '1', 11.5, ink, 'middle', '600')
  s += wire(66, 164, 91, 164)
  s += arrowR(95, 164)
  s += txt(78, 182, 'Count = 1', 10.5, muted, 'middle')
  s += wire(412, 136, 451, 136)
  s += arrowR(455, 136)
  s += txt(431, 129, 'I3..I0', 11, muted, 'middle')
  // ---- right pins: the Q buses ----
  s += wire(335, 136, 383, 136)
  s += arrowR(388, 136)
  s += txt(361, 129, 'Q3..Q0', 11, muted, 'middle')
  s += wire(695, 136, 743, 136)
  s += arrowR(748, 136)
  s += txt(719, 129, 'Q3..Q0', 11, muted, 'middle')
  // ---- the RCO enable chain: low RCO -> high Count ----
  s += txt(300, 228, 'RCO', 11, acc, 'middle', '600')
  s += `<polyline points="300,234 300,250 428,250 428,164 448,164" fill="none" stroke="${acc}" stroke-width="1.8"></polyline>`
  s += arrowR(455, 164, acc)
  s += txt(438, 156, 'Count', 11, acc, 'middle', '600')
  s += txt(364, 264, 'RCO = Count · Q3Q2Q1Q0', 11, acc, 'middle', '600')
  // the high block's own RCO stub, toward a third block
  s += txt(660, 228, 'RCO', 11, acc, 'middle', '600')
  s += wire(660, 234, 660, 246, acc, 1.6)
  s += arrowD(660, 252, acc)
  s += txt(671, 247, '→ the next block', 10.5, muted)
  // ---- the witness strip ----
  s += txt(95, 282, 'The load-count-wrap witness — Count = 1 throughout', 12, ink, 'start', '600')
  s += `<rect x="95" y="288" width="448" height="75" fill="none" stroke="${ink}" stroke-width="1.2"></rect>`
  s += `<rect x="399" y="306" width="72" height="38" fill="${acc}" fill-opacity="0.12"></rect>`
  for (const y of [306, 325, 344])
    s += `<line x1="95" y1="${y}" x2="543" y2="${y}" stroke="${y === 306 ? ink : grid}" stroke-width="${y === 306 ? 1 : 0.8}"></line>`
  s += `<line x1="183" y1="288" x2="183" y2="363" stroke="${ink}" stroke-width="1.2"></line>`
  for (const x of [255, 327, 399, 471])
    s += `<line x1="${x}" y1="288" x2="${x}" y2="363" stroke="${grid}" stroke-width="0.8"></line>`
  const heads = ['load pulse', 'pulse 1', 'pulse 2', 'pulse 3', 'pulse 4']
  for (let i = 0; i < 5; i++) s += txt(219 + i * 72, 301, heads[i], 11, ink, 'middle', '600')
  s += txt(139, 318, 'low Q3Q2Q1Q0', 10.5, muted, 'middle')
  const lows = ['1100', '1101', '1110', '1111', '0000']
  for (let i = 0; i < 5; i++)
    s += txt(219 + i * 72, 320, lows[i], 12.5, i === 3 ? acc : ink, 'middle', '600')
  s += txt(139, 337, 'RCO', 10.5, muted, 'middle')
  const rcos = ['0', '0', '0', '1', '0']
  for (let i = 0; i < 5; i++)
    s += txt(219 + i * 72, 339, rcos[i], i === 3 ? 13 : 12.5, i === 3 ? acc : muted, 'middle', i === 3 ? '700' : '400')
  s += txt(139, 356, 'pair (hi · lo)', 10.5, muted, 'middle')
  const pairs = ['0000 1100', '0000 1101', '0000 1110', '0000 1111', '0001 0000']
  for (let i = 0; i < 5; i++) s += txt(219 + i * 72, 357, pairs[i], 11, ink, 'middle', '600')
  s += txt(557, 300, 'RCO stands high for exactly one', 10.5, muted)
  s += txt(557, 316, 'state-time — the enable window', 10.5, muted)
  s += txt(557, 332, 'the high block listens for.', 10.5, muted)
  s += `</svg>`
  return s
}

export const blocks72c: Block[] = [
  { kind: 'heading', text: 'Parallel-load counters — the 74161 pattern, honestly named' },
  { kind: 'para', text: "Every counter in this lesson so far has one embarrassing limitation: it can only count from wherever it happens to wake up. The ripple decade and the synchronous D-quartet walk their cycles beautifully, but a real machine constantly needs to begin counting from somewhere chosen — a timer preset to a value, a divider that must start at a loaded word, and above all the program counter of a stored-program machine, which must be able to jump. The fix is the one lesson 7.1 already taught: give the counting register a parallel-load path, exactly as the storage register of 1.6 was given one — data pins $I_3I_2I_1I_0$, a load control, and a mux per bit. Add a count enable to gate the incrementer of 6.4, and the result is the industry's most-employed counter cell, the pattern the classic integrated-circuit literature numbers 74161. We build it honestly, with our own pin names and our own witness: similar to the pattern, not identical to any datasheet — and we say so." },
  { kind: 'para', text: "The command census fits in three rows. Load′ = 0 → load: the register takes the word on the data pins in one pulse, whatever the count enable reads — the load path has priority, exactly as 7.1's mux law $d = L \\cdot I + L' \\cdot Q$ gave the load command the inside track. Load′ = 1 and Count = 1 → increment: the T ladder of 6.4 walks the binary count, and at $1111$ the next pulse wraps to $0000$, the 16-state census's one lap. Load′ = 1 and Count = 0 → hold: neither command speaks, and every flip-flop simply re-receives its own $Q$ — the storage register of 1.6 hiding inside the counter, the same hold path 7.1's 32-row census pinned. The prime on Load′ is the honest polarity of the pattern: load is commanded low, the way buses command their loads." },
  { kind: 'table', caption: 'The 74161-pattern census of modes — three commands, one priority.', head: ['Load′', 'Count', 'Mode', 'What the pulse does'], rows: [
    ['0', 'either', 'parallel load', 'the register takes $I_3I_2I_1I_0$ — the load row wins whatever Count reads'],
    ['1', '1', 'increment', 'the T ladder steps the binary count; at $1111$ the next pulse wraps to $0000$'],
    ['1', '0', 'hold', 'neither command speaks — every flip-flop re-receives its own $Q_k$'],
  ] },
  { kind: 'formula', name: 'The parallel-load mode law', latex: "D_k = L\\,I_k + L'\\big(C\\,(Q_k \\oplus T_k) + C'\\,Q_k\\big), \\quad T_k = \\prod_{j<k} Q_j", note: "With $L$ the decoded load command ($L = 1$ exactly when the pin reads Load′ = 0) and $C = Count$: 7.1's mux law widened by one mux layer — count versus hold — with the incrementer $Q_k \\oplus T_k$ riding inside. The T ladder is 6.4's law, engine-verified on 16 of 16 transitions." },
  { kind: 'para', text: "The pattern's one output beyond the four Q pins deserves its own honest unpacking, because its name misleads the unwary. The ripple-carry output is $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$ — the terminal-count decode ANDed with the count command. RCO stands high exactly while the block sits at $1111$ and is counting; at every other state some Q is 0, and in hold or load mode the Count factor is 0 anyway. Nothing asynchronous happens inside the block: the settle is the synchronous family's, one flip-flop plus one gate. The word 'ripple' in the name describes what the PERMISSION does when blocks are cascaded — never what the clock does. Hold that distinction; the examination holds it against you." },
  { kind: 'formula', name: 'The ripple-carry output', latex: 'RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0', note: "High exactly while the block stands at its terminal count $1111$ AND is commanded to count — a window exactly one state-time wide. This is the wire a wider counter listens to." },
  { kind: 'example', title: 'Illustration 3. The load-count-wrap witness, with RCO', steps: [
    "Take the pattern in count-ready posture: Load′ = 1, Count = 1, and the load word $I_3I_2I_1I_0 = 1100$ — the decimal 12 — waiting on the data pins.",
    "So, the load pulse: bring Load′ = 0 for one pulse, and the mode census's first row fires — the register takes $1100$, while $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$ still reads 0, because at $1100$ the product $Q_3Q_2Q_1Q_0 = 1 \\cdot 1 \\cdot 0 \\cdot 0 = 0$.",
    "Now, release the load line (Load′ = 1) and let three count pulses land: $1100 \\to 1101 \\to 1110 \\to 1111$ — the T ladder carries each increment, 12 to 13 to 14 to 15.",
    "Check the carry at every stop: at $1101$ the decode fails on $Q_1 = 0$; at $1110$ it fails on $Q_0 = 0$; at $1111$ every bit is 1, so $RCO = 1 \\cdot 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$ — the line stands high for exactly one state-time, the enable window.",
    "Hence the wrap: the next pulse increments $1111 + 1$ to $0000$ — the register overflows home to zero — and as the state leaves $1111$, RCO falls again: the window has closed, and any block listening on its Count pin was enabled for precisely the wrap.",
  ], answer: 'Load $1100$ (12); count ×3 → $1101, 1110, 1111$; RCO = 1 at $1111$ alone; the next pulse wraps to $0000$.' },
  { kind: 'para', text: "Why does cascading ride RCO? Wire two 4-bit blocks as an 8-bit counter: both share CP and Load′; the low block's Count is tied to 1, so it counts every pulse; the high block's Count is the low block's RCO. Now the high block increments only on a pulse that arrives while the low block stands at $1111$ — exactly the wrap pulses — and holds otherwise, which is schoolchild column addition discipline: the next column moves only when the lower column overflows. The pair walks $0000\\,1100 \\to \\cdots \\to 0001\\,0000$, twelve through sixteen, as one register. The alternative wiring — feeding the low block's RCO into the high block's CLOCK — would rebuild the ripple family at block scale: a second, later edge, skewed arrival, the cumulative settle. Riding RCO as an enable keeps all eight flip-flops on the one CP rail, so the pair settles in the synchronous shape — one flip-flop delay plus the enable gate — at any width. The one debt is honest: the enable chain is itself a combinational path, block k's RCO into block k+1's Count, and it must settle within the period; at extreme widths that is the sense in which the carry 'ripples'. The clock never ripples; the permission may." },
  { kind: 'terms', items: [
    { term: 'Parallel-load counter', def: "a counting register with data pins and a load control: Load′ = 0 writes the data word in one pulse (priority over counting), Load′ = 1 with Count = 1 increments, and Load′ = 1 with Count = 0 holds — the 74161 pattern." },
    { term: 'Ripple-carry output (RCO)', def: "the terminal-count signal $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$: high exactly while the block stands at $1111$ and is commanded to count — a one-state-time enable window." },
    { term: 'Enable chain', def: "the cascade wiring in which one block's RCO drives the next block's Count, so higher blocks increment only on the lower blocks' wrap pulses while every flip-flop stays on the one CP rail." },
    { term: 'Terminal count', def: "the all-ones state $1111$ of a binary up-counter — the state whose decode gates the carry out, and the state the next pulse wraps to $0000$." },
  ] },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: mode tables, carry windows, and the lesson’s two repeat marks', text: "The examination returns to this pattern in four costumes. (1) The mode-table ask — 'which mode wins when Load′ = 0 and Count = 1?' — wants the priority: load; recite the three-row census with load on top. (2) The RCO ask — evaluate $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0$ down a list of states — wants exactly one 1: the $1111$ row while counting; every other row pays a 0 from some Q or from the Count factor. (3) The cascade ask — when does the high block move? — wants 'on the wrap pulse, once per sixteen': the low block visits $1111$ once per lap. (4) The lesson's two repeat marks, flagged again in the close: ripple delay accumulation (the 200 ns versus 70 ns law, with the four-fall $0111 \\to 1000$ as the worked worst case) and BCD wiring — the ripple decade's decode-and-clear with its $1010$ transient, and the synchronous D-quartet's two-pulse self-correction census." },
  { kind: 'heading', text: 'The close — divide chains and data paths' },
  { kind: 'para', text: "So where does each family earn its keep? The ripple counter is a frequency divider first and a state holder second. In a small divide chain — a prescaler on a slow strobe line, a ÷16 tick generator — nobody reads the register mid-settle, so nobody ever sees the transient codes, and the 200 ns worst case is invisible beside a pulse period of microseconds. What remains is the saving: zero count gates, each flip-flop wired straight to the next, a chain that 2.4's gate census and 5.5's package census price at nearly nothing. That is why ripple earns its keep at the slow edges of a board — and only there. The moment anything reads the count every cycle, the economics flip." },
  { kind: 'para', text: "The data path belongs to the synchronous family, and the reason is not fashion but the reader. A program counter is read by the very next memory access, so its bits must all stand valid within the clock: the 70 ns law, not 200 ns, and no window at all in which the bus carries $0110$ or $0100$ while the register crawls from $0111$ to $1000$. And the program counter is not only read, it is steered: fetch says count (the T ladder, one increment per instruction) and jump says load (the data pins, the target address) — the program counter of Computer Organization and Architecture is this section's pattern wearing an instruction set. BCD decades driving displays make the same argument at human speed: the synchronous D-quartet's self-correction walks a glitched digit home within two pulses, where the ripple decade would flash its $1010$ transient on every wrap." },
  { kind: 'para', text: "The chapter's road continues exactly along this seam. Lesson 7.3 scales the register idea into the memory unit — the RAM cell is the storage register of 1.6 with a select line, banked by the thousand; 7.4 gives the whole zoo its common language, register transfer; and 7.5 dresses counters in timing costumes — the ring, the Johnson switch-tail, the word-time law, the frequency-division census that a divide chain is born from. Chapter 8 removes the clock altogether and asks the asynchronous question at its foundation, where the ripple family's cascaded settles become the subject rather than the defect; chapter 9's hardware-description languages will describe these same blocks in register-transfer form. For the examination, rehearse the two repeat marks once more: ripple delay accumulation and BCD wiring. And the honest one-line census of the whole lesson: the two families walk the same states — the difference is only ever when the bits settle — and a designer who can price that difference owns both." },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 74161-pattern counter stands at $Q_3Q_2Q_1Q_0 = 0111$ with Load′ = 1 and Count = 0. What does the next clock pulse do?',
      options: [
        'It steps the count to $1000$ — the clock of a counter always advances the register.',
        'It loads the word on the data pins $I_3I_2I_1I_0$ — the load path has priority.',
        'It clears the register to $0000$ — the count enable at 0 means reset.',
        'It complements all four bits in a 200 ns cascade — the four-fall witness.',
        'It holds at $0111$ — with Load′ = 1 the load gate is shut, and with Count = 0 the incrementer is gated off.',
      ],
      answer: 4,
      explain: "Correct: the mode census's third row. With Load′ = 1 the load mux stays on the register side, and with Count = 0 the T ladder is gated off, so every flip-flop's excitation is its own Q — 7.1's hold path; a synchronous counter holds as readily as it steps. Option 0 forgets that the incrementer is gated: the step to $1000$ happens only in the row Load′ = 1 AND Count = 1 — the four-fall transition $0111 \\to 1000$ is a count-mode event. Option 1 misreads the priority: the load row wins when Load′ = 0; here Load′ = 1 and the data pins are ignored, however enticing their word. Option 2 invents a clear the pattern does not have — the census reads load, increment, hold; clearing is the ripple decade's asynchronous decode-and-clear trick, not a mode of this register. Option 3 is the truth about a different machine: the four-fall witness describes what a counting register does on that pulse — and in the ripple family it costs the 200 ns cascade — but here nothing toggles at all.",
    },
    {
      q: 'The low block of a cascade walks the witness $1100 \\to 1101 \\to 1110 \\to 1111$ with Count = 1 held throughout. When is its RCO line high?',
      options: [
        'During the state $1111$ alone — the one stop on the walk where $Q_3Q_2Q_1Q_0 = 1111$, so $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0 = 1$.',
        'The instant $1100$ is loaded — the load pulse rings the carry out.',
        'From $1110$ onward — the carry must warn the next block one pulse early.',
        'At every state on the walk — RCO simply mirrors the Count input.',
        'Never on this walk — RCO fires only when Load′ = 0.',
      ],
      answer: 0,
      explain: "Correct: RCO is the AND of the count command with the terminal decode $Q_3Q_2Q_1Q_0$ — high exactly while the register stands at 15 and is counting, a window one state-time wide. Option 1 confuses the paths: the load pulse writes the data word and never touches the carry — and at $1100$ the decode itself reads $1 \\cdot 1 \\cdot 0 \\cdot 0 = 0$, since $Q_1$ and $Q_0$ are 0. Option 2 invents anticipation: at $1110$ the decode fails on $Q_0 = 0$, and a one-pulse-early carry would double-increment a listening block. Option 3 drops the decode: Count = 1 throughout the walk while RCO reads 0 at three of the four states — the AND with $Q_3Q_2Q_1Q_0$ is what makes the carry terminal rather than continuous. Option 4 wires the wrong gate: Load′ commands the load mux, not the carry — RCO's own enable is Count.",
    },
    {
      q: 'To build an 8-bit counter, a designer cascades two 4-bit 74161-pattern blocks. Why feed the low block\'s RCO into the high block\'s Count pin rather than into its clock?',
      options: [
        'Because RCO is electrically too weak to drive a clock input.',
        'Because clocking the high block from RCO would rebuild a ripple counter — a second, later edge — while the enable chain keeps all eight flip-flops on the one CP rail.',
        'Because the high block has no clock pin of its own.',
        'Because the enable chain lets the high block skip counting altogether.',
        'Because RCO can drive only one input pin, so it must be the Count.',
      ],
      answer: 1,
      explain: "Correct: RCO-as-enable makes the high block count only during the $1111$ window, while its flip-flops still trigger on the shared CP — every transition settles in the synchronous shape, one flip-flop delay plus the enable gate, and the pair behaves as one 8-bit register. Clocking the high block from RCO would hand it a second, delayed edge — the ripple family's exact defect, reintroduced at block scale. Option 0 is an electrical non-answer: an output can drive a clock; the objection is architectural, not drive strength. Option 2 is false — a synchronous block's defining wire is its clock pin; it has one, and it stays on CP. Option 3 inverts the meaning: the high block counts — rarely (one pulse in sixteen, on the low block's wrap), but through the same incrementer in the same order. Option 4 invents a fan-out law: the question is what the wire means, not how many pins it could drive — wider chains buffer the enable happily.",
    },
    {
      q: 'The four-fall transition $0111 \\to 1000$ is run through both families, with every flip-flop settling in 50 ns and every AND gate in 20 ns. What are the two settling times?',
      options: [
        'Ripple 50 ns, synchronous 70 ns — only one flip-flop really moves.',
        'Ripple 100 ns, synchronous 40 ns — two flip-flop delays, and the gates halve it.',
        'Ripple 200 ns, synchronous 140 ns — each family pays twice its own unit.',
        'Ripple 200 ns — four cascaded 50 ns toggles; synchronous 70 ns — one 50 ns flip-flop plus the 20 ns AND of the carry ladder.',
        'Ripple 70 ns, synchronous 200 ns — the AND ladder slows the synchronous machine down.',
      ],
      answer: 3,
      explain: "Correct: the ripple chain toggles $A_1$ on the pulse's falling edge, then $A_2$ on $A_1$'s fall, $A_3$ on $A_2$'s, $A_4$ on $A_3$'s — four 50 ns propagations in series, $4 \\times 50 = 200$ ns. The synchronous machine precomputes the carries in parallel: the worst input path is one AND — the ladder's widest, $Q_2Q_1Q_0$ for bit 3 — at 20 ns, plus the flip-flop at 50 ns: 70 ns. Option 0 forgets the witness: all four bits DO move on this transition — it is the worst case precisely because every flip-flop complements. Option 1 halves the wrong bill — 100 ns would be two cascaded stages, not four — and then pays the gates as a discount when they are a cost. Option 2 serializes the synchronous ladder: its gates tap the Q's in parallel, so the AND and the flip-flop are paid once, not twice. Option 4 transposes the lesson — the ladder is the synchronous family's price, paid gladly because it buys the settle; the transposition is the classic examination trap.",
    },
    {
      q: 'A board needs (a) a ÷16 prescaler on a slow strobe line and (b) a program counter driving an address bus. Which family takes which job, and why?',
      options: [
        'Synchronous for both — the ripple family is never cheaper.',
        'Ripple for both — the saved AND ladder always wins.',
        'Ripple for the prescaler — a divide chain tolerates the 200 ns settle when the strobe period is far longer and nobody reads mid-flight codes; synchronous for the program counter — the address must stand stable within the clock, the 70 ns law.',
        'Synchronous for the prescaler and ripple for the program counter — the PC enjoys being gate-free.',
        "A Johnson counter for the prescaler and a shift register for the PC — 7.5's costumes fit every job.",
      ],
      answer: 2,
      explain: "Correct: the lesson's honest trade applied twice. The prescaler is a frequency divider nobody reads mid-settle: ripple's zero count gates cost nothing but a 200 ns settle that a slow strobe never notices. The PC is read by the very next memory access: its bits must settle within the cycle — the 70 ns law — and mid-flight readings such as $0110$ or $0100$ during a $0111 \\to 1000$ crawl would be fetched as addresses. Option 0 and option 1 are the two absolutisms the census demolishes — neither family sweeps; the job picks the family. Option 3 transposes the argument — the PC is the one register on the board whose transients are guaranteed to be read. Option 4 reaches for 7.5's costumes for the wrong jobs: a ÷16 chain wants a binary counter's four flip-flops (the mod-N census of 6.4), the Johnson switch-tail would spend eight, and a shift register cannot count addresses at all.",
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "Write the three-row mode census of the 74161-pattern counter, then run the pinned witness on it: the register is loaded with $I_3I_2I_1I_0 = 1100$ (one pulse with Load′ = 0), then counts with Load′ = 1 and Count = 1. Give the state after each of the next four pulses and the RCO reading at each state.",
        figures: [{ caption: "The witness block of the cascade: Load′ and CP arrive on the shared rails, Count is tied to logic 1, and the data word waits on the $I_3I_2I_1I_0$ pins. The strip runs the walk — $1100 \\to 1101 \\to 1110 \\to 1111$ with RCO firing at $1111$ alone, the fourth pulse wrapping to $0000$.", svg: dld72ParallelLoadSvg() }],
        solution: [
          "Take the mode census: Load′ = 0 loads (priority — whatever Count reads); Load′ = 1 with Count = 1 increments; Load′ = 1 with Count = 0 holds.",
          "So, the load pulse: with $I_3I_2I_1I_0 = 1100$ presented and Load′ = 0 for one pulse, the register takes $1100$ — the decimal 12 — and even with Count = 1, $RCO = \\text{Count} \\cdot Q_3Q_2Q_1Q_0 = 1 \\cdot (1 \\cdot 1 \\cdot 0 \\cdot 0) = 0$.",
          "Now, the first three count pulses: $1100 + 1 = 1101$ (13), then $1110$ (14), then $1111$ (15) — the T ladder carries each increment.",
          "Check RCO at every stop: at $1100$ the decode fails on $Q_1 = Q_0 = 0$; at $1101$ on $Q_1 = 0$; at $1110$ on $Q_0 = 0$; at $1111$ finally $1 \\cdot 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1$ — the line stands high for exactly one state-time.",
          "Hence the fourth count pulse: $1111 + 1$ wraps to $0000$ (the register overflows home to zero), and as the state leaves $1111$, RCO falls — the window any next block was waiting for has closed.",
        ],
        answer: "Load $1100$ (12); count ×3 gives $1101, 1110, 1111$; RCO = 1 at $1111$ alone — a one-state-time window; the fourth pulse wraps to $0000$.",
      },
      {
        q: "Run the ripple-versus-synchronous timing law on the four-fall witness $0111 \\to 1000$, with every flip-flop settling in 50 ns and every AND gate in 20 ns. Give both settling times, the transient codes a fast reader could catch in the ripple machine, and the honest trade the two bills state.",
        solution: [
          "Take the four-fall witness as the worst case: $0111 \\to 1000$ complements all four flip-flops — $A_1$ on the pulse's falling edge, then $A_2$, $A_3$, $A_4$ each on the previous bit's $1 \\to 0$ fall.",
          "So, the ripple bill: the four complements are cascaded in time, one flip-flop delay each — $4 \\times 50 = 200$ ns before the register honestly reads $1000$.",
          "Now, the synchronous bill: all four flip-flops share CP, and the worst input is the widest AND of the carry ladder — bit 3's $Q_2Q_1Q_0$ — one 20 ns gate plus one 50 ns flip-flop: $50 + 20 = 70$ ns.",
          "Check the transients: during the ripple settle the register reads $0111$, then $0110$ (after $A_1$ falls), then $0100$ (after $A_2$), then $0000$ (after $A_3$), then $1000$ — four wrong readings a fast reader could catch between the cracks; the synchronous machine presents no such window.",
          "Hence the honest trade: the ripple machine spends zero count gates and pays cumulative delay; the synchronous machine pays the ladder and buys the 70 ns settle. Neither family sweeps — the job picks the family.",
        ],
        answer: "Ripple $4 \\times 50 = 200$ ns; synchronous $50 + 20 = 70$ ns; ripple transients $0110, 0100, 0000$ on the way to $1000$ — the trade is zero count gates against cumulative delay.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Two 74161-pattern blocks are cascaded: the low block's RCO drives the high block's Count, both share CP and Load′, and the low block's Count is tied to 1. The pair is loaded with $0000\\,1100$ and then counts. Give the 8-bit reading after each of the first four count pulses, and say which pulses move the high block.",
        figures: [{ caption: "The cascade that rides RCO: both blocks share CP and Load′; the low block counts every pulse (Count tied to 1), and its RCO — high only during the $1111$ state — feeds the high block's Count through the blue wire. The pair row reads $0000\\,1100 \\to \\cdots \\to 0001\\,0000$: twelve through sixteen, one 8-bit synchronous register.", svg: dld72ParallelLoadSvg() }],
        solution: [
          "Take the wiring: the high block increments only when its own Count = 1 — that is, when the low RCO $= \\text{Count} \\cdot Q_3Q_2Q_1Q_0 = 1$ — which happens only while the low block stands at $1111$ and is counting.",
          "So, the first three count pulses: the low block walks $1100 \\to 1101 \\to 1110 \\to 1111$, and at each of $1100$, $1101$, $1110$ the terminal decode reads 0 — RCO silent, the high block holds at $0000$.",
          "Now, the fourth pulse: the low block stands at $1111$, so RCO = 1 and the high block's Count is high on exactly this pulse — both blocks increment: the low wraps $1111 \\to 0000$ and the high steps $0000 \\to 0001$.",
          "Check the pair's ledger: $0000\\,1100$ (12) → $0000\\,1101$ (13) → $0000\\,1110$ (14) → $0000\\,1111$ (15) → $0001\\,0000$ (16) — one 8-bit register walking twelve to sixteen, no skipped count and no doubled count.",
          "Hence the enable chain's economy: the high block moves exactly once per sixteen pulses — the low block visits $1111$ once per lap — yet every flip-flop still triggers on the one CP rail, so the pair settles in the synchronous shape, never a cumulative chain.",
        ],
        answer: "$0000\\,1100 \\to 0000\\,1101 \\to 0000\\,1110 \\to 0000\\,1111 \\to 0001\\,0000$ — 12, 13, 14, 15, 16; only the fourth pulse moves the high block, the low block's wrap.",
      },
      {
        q: "From the BCD walk $0000 \\to 0001 \\to \\cdots \\to 1001 \\to 0000$, build the excitation census for the synchronous D-quartet: list the minterms where $D_1$ and $D_2$ are forced 1 and forced 0, mark the don't-cares, then read the winning groups shown on the maps and show how they re-factor into the pinned $D_1 = Q_3'(Q_1 \\oplus Q_0)$ and $D_2 = Q_2 \\oplus (Q_1Q_0)$.",
        figures: [{ caption: "The D-quartet's three maps with the winning groups — $D_0$ needs no map, it is the single wire $Q_0'$: $D_1$'s split pairs $\\{1,5\\}$ and $\\{2,6\\}$; $D_2$'s wraparound pair $\\{3,11\\}$ with the quads $\\{4,5,12,13\\}$ and $\\{4,6,12,14\\}$; $D_3$'s quad $\\{8,10,12,14\\}$ and pair $\\{7,15\\}$ reading $Q_3Q_0' + Q_2Q_1Q_0$ outright — the minterms 10–15 the don't-cares that paid for it.", svg: dld72BcdSyncMapsSvg() }],
        solution: [
          "Take the D law, $Q(t+1) = D$: each map's forced cells are the walk's next-bit values, and the wrap $1001 \\to 0000$ forces $D_1 = D_2 = D_3 = 0$ and $D_0 = 1$ at m9 — the row where BCD parts company with plain binary.",
          "So, the census: $D_1$ is forced 1 on the present states 1, 2, 5, 6 (m1, m2, m5, m6) and forced 0 on m0, m3, m4, m7, m8, m9; $D_2$ is forced 1 on m3, m4, m5, m6 and forced 0 on m0, m1, m2, m7, m8, m9; both maps carry the six don't-cares m10–m15.",
          "Now, read the winning groups: $D_1$'s pairs $\\{1,5\\}$ and $\\{2,6\\}$ read $Q_3'Q_1'Q_0$ and $Q_3'Q_1Q_0'$; $D_2$'s wraparound pair $\\{3,11\\}$ reads $Q_2'Q_1Q_0$, and its quads $\\{4,5,12,13\\}$ and $\\{4,6,12,14\\}$ read $Q_2Q_1'$ and $Q_2Q_0'$.",
          "Check the re-factoring: $Q_3'Q_1'Q_0 + Q_3'Q_1Q_0' = Q_3'(Q_1'Q_0 + Q_1Q_0') = Q_3'(Q_1 \\oplus Q_0)$; and $Q_2'Q_1Q_0 + Q_2Q_1' + Q_2Q_0' = Q_2'(Q_1Q_0) + Q_2(Q_1Q_0)' = Q_2 \\oplus (Q_1Q_0)$ — the two shipped equations, re-derived from the maps.",
          "Hence the spending census: $D_1$'s cover spends no don't-care at all; $D_2$'s spends m11–m14; and $D_3$'s quad $\\{8,10,12,14\\}$ with pair $\\{7,15\\}$ spends m10, m12, m14, m15 and reads $Q_3Q_0' + Q_2Q_1Q_0$ outright — five literals, the carry-side map.",
        ],
        answer: "$D_1$: 1 on $\\{1,2,5,6\\}$, 0 on $\\{0,3,4,7,8,9\\}$; $D_2$: 1 on $\\{3,4,5,6\\}$, 0 on $\\{0,1,2,7,8,9\\}$; don't-cares m10–m15; the groups re-factor exactly to $Q_3'(Q_1 \\oplus Q_0)$ and $Q_2 \\oplus (Q_1Q_0)$.",
      },
      {
        q: "An up-down synchronous counter starts at $0000$ and runs mode M = 1 (up) for three pulses, then M = 0 (down) for two. Verify against the mode law $T_k = M \\cdot \\prod_{j<k} Q_j + M' \\cdot \\prod_{j<k} Q'_j$ that the register walks 0 → 3 → 1, and state what the mixed run proves about the one-census claim.",
        solution: [
          "Take the mode law: in up mode a bit toggles on a tail of 1s, in down mode on a tail of 0s — and the unit bit toggles every pulse either way, since its product is empty.",
          "So, up ×3 from $0000$ with M = 1: the ladder reads $T_3T_2T_1T_0 = 0001$ at $0000$, then $0011$ at $0001$, then $0001$ at $0010$ — the register walks $0000 \\to 0001 \\to 0010 \\to 0011$, the state 3.",
          "Now, down ×2 with M = 0: at $0011$ the ladder reads $T = 0001$ (only $T_0$ fires — $Q_0' = 0$ kills the higher products), so $0011 \\to 0010$ (2); at $0010$ the ladder reads $T = 0011$ ($Q_0' = 1$ arms $T_1$), so $0010 \\to 0001$ (1).",
          "Check against the pinned censuses: up mode walks $0 \\to 15 \\to 0$ and down mode $15 \\to 0 \\to 15$, engine-verified; the mixed witness lands on $0 \\to 3 \\to 1$ exactly as pinned.",
          "Hence the one-census claim: the mode input only chooses WHICH product feeds each T — the all-1s ladder or the all-0s ladder — so a single AND-OR structure serves both directions; the mixed run is just two censuses spliced at one state.",
        ],
        answer: "Up ×3: $0000 \\to 0001 \\to 0010 \\to 0011$ (state 3); down ×2: $0011 \\to 0010 \\to 0001$ (state 1) — one ladder, two directions, the pinned mixed witness.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "Synthesise the inside of one 74161-pattern bit: write the per-bit excitation as a two-layer mux law in the style of 7.1's $d = L \\cdot I + L' \\cdot Q$, then verify your law on the witness — the load pulse that writes $1100$, the three count pulses to $1111$, the hold row, and the wrap.",
        solution: [
          "Take the two layers: the outer mux chooses load versus not (the pin Load′, active low); the inner mux chooses count versus hold (the Count pin). Write $L = 1$ for the decoded load command — $L = 1$ exactly when the pin reads Load′ = 0 — and $C = Count$.",
          "So, the per-bit law: $D_k = L\\,I_k + L'\\big(C\\,(Q_k \\oplus T_k) + C'\\,Q_k\\big)$ with $T_k = \\prod_{j<k} Q_j$ — 7.1's mux law widened by one layer, the incrementer $Q_k \\oplus T_k$ riding inside.",
          "Now, the load pulse: $L = 1$ selects $I_k$ wholesale — the register takes $1100$, whatever Count reads; priority is structural, not a convention.",
          "Check the three count pulses ($L = 0$, $C = 1$): at $1100$ the ladder reads $T_3T_2T_1T_0 = 0001$, so $D = 1100 \\oplus 0001 = 1101$; at $1101$, $T = 0011$ and $D = 1101 \\oplus 0011 = 1110$; at $1110$, $T = 0001$ and $D = 1110 \\oplus 0001 = 1111$; at $1111$, $T = 1111$ and $D = 1111 \\oplus 1111 = 0000$ — the wrap. And the hold row ($L = 0$, $C = 0$) re-receives $Q_k$ itself.",
          "Hence the three commands are one combinational law — load copies the pins, count runs the ladder through the XOR, hold re-receives the state — and at word width this same law is the program counter of Computer Organization and Architecture: count on fetch, load on jump.",
        ],
        answer: "$D_k = L\\,I_k + L'\\big(C\\,(Q_k \\oplus T_k) + C'\\,Q_k\\big)$, $T_k = \\prod_{j<k} Q_j$ — verified on $1100 \\to 1101 \\to 1110 \\to 1111 \\to 0000$ with the hold row intact.",
      },
      {
        q: "Run the unused-state audit of the BCD D-quartet: substitute $1100$ (12) and $1101$ (13) into the four equations and follow them home, then state the full pinned census of all six unused codes and the verdict it earns.",
        solution: [
          "Take the audit's question: the six codes 1010–1111 never appear in the walk, but a glitch or a sloppy power-up can plant the register there — where do they go?",
          "So, substitute 12 ($Q_3Q_2Q_1Q_0 = 1100$): $D_0 = Q_0' = 1$, $D_1 = Q_3'(Q_1 \\oplus Q_0) = 0 \\cdot (0 \\oplus 0) = 0$, $D_2 = Q_2 \\oplus (Q_1Q_0) = 1 \\oplus 0 = 1$, $D_3 = Q_3Q_0' + Q_2Q_1Q_0 = 1 \\cdot 1 + 1 \\cdot 0 \\cdot 0 = 1$ — the successor is $1101$ (13).",
          "Now, follow 13: at $1101$, $D_0 = 0$, $D_1 = 0$, $D_2 = 1 \\oplus (0 \\cdot 1) = 1$, $D_3 = 1 \\cdot 0 + 1 \\cdot 0 \\cdot 1 = 0$ — the successor is $0100$ (4), a cycle state. So 12 re-enters in two pulses: $12 \\to 13 \\to 4$.",
          "Check the remaining routes against the engine: $10 \\to 9$, $11 \\to 4$, $13 \\to 4$ and $15 \\to 8$ in one step; $14 \\to 13 \\to 4$ in two, the second two-step route — every stray lands on the decade.",
          "Hence the census: all six unused codes re-enter the 10-state cycle within two pulses — the quartet SELF-CORRECTS, no lockout anywhere and no master-clear ritual owed; contrast 6.4's lockout duty, where a closed invalid loop had to be designed away by hand.",
        ],
        answer: "$12 \\to 13 \\to 4$ (two pulses); one-step routes $10 \\to 9$, $11 \\to 4$, $13 \\to 4$, $15 \\to 8$; also $14 \\to 13 \\to 4$ — all six codes re-enter within two pulses: the quartet self-corrects.",
      },
    ] },
  ] },
]
