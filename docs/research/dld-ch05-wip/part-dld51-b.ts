// ---------------------------------------------------------------------------
// Seat 5.1 — part B (sections 3-4): decoders realize logic; the BCD-to-decimal
// decoder. CS RUN 25 orchestrator-solo.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld51ParityOrSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 470 330" role="img" aria-label="A 3-to-8 decoder whose outputs D1, D2, D4 and D7 feed one OR gate, realizing the odd-parity function f equals x XOR y XOR z">`
  // decoder body
  s += `<rect x="30" y="40" width="130" height="250" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="95" y="30" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>3-to-8 decoder</text>`
  s += `<text x="95" y="172" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>one minterm</text>`
  s += `<text x="95" y="188" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>per output</text>`
  // inputs
  const ins: Array<[string, number]> = [['x', 78], ['y', 165], ['z', 252]]
  for (const [name, y] of ins) {
    s += `<line x1="8" y1="${y}" x2="30" y2="${y}" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<circle cx="30" cy="${y}" r="3" fill="${ink}"></circle>`
    s += `<text x="12" y="${y - 8}" font-size="13" fill="${ink}" ${halo}>${name}</text>`
  }
  // eight taps; hot set 1,2,4,7
  const minterm = ['x′y′z′', 'x′y′z', 'x′yz′', 'x′yz', 'xy′z′', 'xy′z', 'xyz′', 'xyz']
  const hot = new Set([1, 2, 4, 7])
  for (let i = 0; i < 8; i++) {
    const y = 58 + i * 33
    const isHot = hot.has(i)
    if (isHot) {
      s += `<rect x="160" y="${y - 12}" width="88" height="24" rx="5" fill="${accent2}" fill-opacity="0.13"></rect>`
    }
    s += `<circle cx="160" cy="${y}" r="3.2" fill="${isHot ? accent2 : muted}"></circle>`
    s += `<text x="170" y="${y + 4}" font-size="11" fill="${isHot ? accent2 : ink}" ${halo}>D${i} = ${minterm[i]}</text>`
    if (isHot) {
      s += `<line x1="248" y1="${y}" x2="300" y2="165" stroke="${accent2}" stroke-width="1.7"></line>`
    } else {
      s += `<line x1="248" y1="${y}" x2="262" y2="${y}" stroke="${muted}" stroke-width="1.0" stroke-dasharray="2 3"></line>`
    }
  }
  // OR gate
  s += `<path d="M300 132 Q 322 165 300 198 Q 334 198 360 165 Q 334 132 300 132 Z" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.7"></path>`
  s += `<text x="318" y="169" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="360" y1="165" x2="408" y2="165" stroke="${success}" stroke-width="1.7"></line>`
  s += `<text x="412" y="158" font-size="12.5" fill="${success}" ${halo}>f</text>`
  s += `<text x="380" y="240" font-size="12" fill="${ink}" ${halo}>f = x ⊕ y ⊕ z</text>`
  s += `<text x="380" y="258" font-size="11" fill="${muted}" ${halo}>(odd parity, Σm 1,2,4,7)</text>`
  s += `</svg>`
  return s
}

export function dld51BcdCoverGridSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 460 340" role="img" aria-label="A four-variable K-map style grid for w x y z showing the ten valid BCD cells labelled D0 to D9 and six don't-care cells marked X, with the two-literal covers wz-prime and wz highlighted">`
  const cell = 72
  const x0 = 108
  const y0 = 66
  // column headers yz and row headers wx (Gray order 00 01 11 10)
  const cols = ['00', '01', '11', '10']
  const rows = ['00', '01', '11', '10']
  s += `<text x="${x0 + 2 * cell + cell / 2}" y="34" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>yz</text>`
  s += `<text x="52" y="${y0 + 2 * cell + cell / 2}" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>wx</text>`
  for (let c = 0; c < 4; c++) {
    s += `<text x="${x0 + c * cell + cell / 2}" y="58" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${cols[c]}</text>`
  }
  for (let r = 0; r < 4; r++) {
    s += `<text x="${x0 - 26}" y="${y0 + r * cell + cell / 2 + 4}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${rows[r]}</text>`
  }
  // cell values: row-major over wx = 00,01,11,10 ; col yz = 00,01,11,10
  const labels = [
    ['D0', 'D1', 'D3', 'D2'],
    ['D4', 'D5', 'D7', 'D6'],
    ['X', 'X', 'X', 'X'],
    ['D8', 'D9', 'X', 'X'],
  ]
  const highlight = new Set(['D8', 'D9'])
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const v = labels[r][c]
      const cx = x0 + c * cell
      const cy = y0 + r * cell
      const isDC = v === 'X'
      const isHot = highlight.has(v)
      if (isHot) {
        s += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="${accent2}" fill-opacity="0.14"></rect>`
      } else if (isDC) {
        s += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="${warn}" fill-opacity="0.07"></rect>`
      } else {
        s += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="${accent}" fill-opacity="0.05"></rect>`
      }
      s += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="none" stroke="${muted}" stroke-width="1.0"></rect>`
      const color = isDC ? warn : (isHot ? accent2 : ink)
      const size = isDC ? 14 : 12.5
      s += `<text x="${cx + cell / 2}" y="${cy + cell / 2 + 5}" text-anchor="middle" font-size="${size}" fill="${color}" ${halo}>${v}</text>`
    }
  }
  s += `<text x="${x0 + 2 * cell}" y="${y0 + 4 * cell + 34}" font-size="12" fill="${accent2}" ${halo}>D8 = wz′ · D9 = wz — two-literal wins</text>`
  s += `<text x="${x0 + 2 * cell}" y="${y0 + 4 * cell + 52}" font-size="11" fill="${warn}" ${halo}>six X cells: the invalid BCD patterns 10-15</text>`
  s += `</svg>`
  return s
}

export const blocks51b: Block[] = [
  { kind: 'heading', text: 'Decoders realize logic: the minterm-generator law' },
  { kind: 'para', text: 'Here is the payoff for building a one-hot minterm factory. Chapter 2 proved that every Boolean function is a sum of minterms — chapter 3 then taught you to SHRINK that sum before building it. The decoder offers a different trade: skip the shrinking and let the factory generate every minterm for you. A decoder with $n$ inputs plus one OR gate implements ANY function of $n$ variables: wire the decoder outputs whose minterms appear in the function into one OR gate, and leave the rest unconnected. The decoder does the generating; the OR gate does the choosing.' },
  { kind: 'para', text: 'Our worked flagship is the parity function itself — the circuit you already met twice: chapter 1.5 used parity for error detection and chapter 4.5 censused the odd functions of three variables. The odd-parity function of $x, y, z$ is $f = x \\oplus y \\oplus z$, and its minterm list is $\\Sigma m(1, 2, 4, 7)$: the four patterns carrying an odd number of ones. So the decoder build needs exactly four wires: $D_1, D_2, D_4, D_7$ into one OR gate. The engine verified the composition on all 8 rows — the OR over those four taps equals $x \\oplus y \\oplus z$ everywhere — which is a satisfying sentence: the XOR family from 4.5 is also a catalogue purchase.' },
  { kind: 'figure', caption: 'The decoder + OR realization of f = Σm(1,2,4,7) = x ⊕ y ⊕ z. The decoder generates all eight minterms; the OR gate collects the four the function needs. Verified on all 8 input rows.', svg: dld51ParityOrSvg() },
  { kind: 'example', title: 'Illustration 2. Verify one row of the parity build', steps: [
    'Take the input row $xyz = 101$ and evaluate the target function first: $1 \\oplus 0 \\oplus 1 = 0$, so $f$ must be 0 — two ones, even parity.',
    'Now walk the hardware: the decoder is one-hot on $D_5$ (Illustration 1 traced exactly this row), and $D_5$ is NOT among the taps wired to the OR gate.',
    'So, the OR gate reads four zeros — from $D_1, D_2, D_4, D_7$, all low on this row — and outputs 0.',
    'Check against the target: hardware 0, algebra 0. Agree.',
    'Hence the build is faithful on this row; the engine repeated the argument for all 8 rows and the two columns agree everywhere.',
  ], answer: 'Row 101: D5 high but unwired → OR output 0 = even parity. Faithful.' },
  { kind: 'para', text: 'The honest cost accounting: this construction never shrinks anything. It needs one decoder of $n$ inputs plus one OR gate per output function, no matter how simple the function is — parity of three variables costs eight minterm gates plus one OR, where chapter 3\'s map would have handed you four two-literal product terms and no decoder at all. The construction earns its keep elsewhere: when a function is already expressed as a minterm list (a truth table you were handed, not derived), when several functions share the SAME decoder (one fabric, many OR gates), or when the map method would take longer than wiring the taps. Chapter 3\'s craft and this section\'s craft are alternatives, not rivals — and the rest of the chapter is largely about what happens when you let the factory draw the OR plane too.' },
  { kind: 'heading', text: 'The BCD-to-decimal decoder: don\'t-cares at the factory' },
  { kind: 'para', text: 'The most-used decoder in a decimal-facing machine is one you would never build at full width: a 4-to-16 decoder for the BCD code (chapter 1.6\'s digit-per-cell code) is wasteful, because a BCD digit only ever occupies ten of the sixteen patterns. A **BCD-to-decimal decoder** has four inputs and exactly ten outputs $D_0$ through $D_9$, one per decimal digit — and the six patterns $1010$ through $1111$ (values 10 through 15) are **don\'t-care conditions**, the same six invalid cells CF chapter 3 counted as permanent waste and chapter 3.4 taught you to exploit on maps.' },
  { kind: 'para', text: 'The engine derived our own minimal covers for all ten outputs, using the six invalid patterns as free material. The pinned table: $D_0 = w′x′y′z′$, $D_1 = w′x′y′z$, $D_2 = x′yz′$, $D_3 = x′yz$, $D_4 = xy′z′$, $D_5 = xy′z$, $D_6 = xyz′$, $D_7 = xyz$, $D_8 = wz′$, $D_9 = wz$. Read the shape of that table before you memorize it. The middle digits 2 through 7 each drop exactly one literal (their highest bit position is free — $x′yz′$ instead of $w′x′yz′$), because their invalid neighbours can absorb the slack. The bottom pair gets the dramatic win: $D_8$ needs only $wz′$ and $D_9$ only $wz$ — two literals each, because whole GROUPS of invalid cells join their covers. And $D_0, D_1$ cannot shrink at all: no invalid cell is adjacent to them.' },
  { kind: 'table', caption: 'BCD-to-decimal decoder — the ten engine-derived minimal covers (don\'t-cares used where legal)', head: ['Output', 'Cover', 'Literals'], rows: [
    ['D0', 'w′x′y′z′', '4'],
    ['D1', 'w′x′y′z', '4'],
    ['D2', 'x′yz′', '3'],
    ['D3', 'x′yz', '3'],
    ['D4', 'xy′z′', '3'],
    ['D5', 'xy′z', '3'],
    ['D6', 'xyz′', '3'],
    ['D7', 'xyz', '3'],
    ['D8', 'wz′', '2'],
    ['D9', 'wz', '2'],
  ] },
  { kind: 'figure', caption: 'The BCD space as a four-variable grid: ten valid digit cells D0–D9 and the six invalid cells (X, values 10–15) used as don\'t-cares. The highlighted bottom pair shows the two-literal wins D8 = wz′ and D9 = wz.', svg: dld51BcdCoverGridSvg() },
  { kind: 'example', title: 'Illustration 3. Why D9 = wz is legal', steps: [
    'Take the claim $D_9 = wz$ — two literals — and ask what cells it covers in the 16-cell BCD space.',
    'Now expand: $wz$ covers all four patterns with $w = 1, z = 1$: values $1001$ (9), $1011$ (11), $1101$ (13), $1111$ (15).',
    'Check the legality: value 9 is the digit cell D9 (must be covered), and 11, 13, 15 are invalid don\'t-cares (free to cover). No VALID cell other than 9 is covered.',
    'Hence the cover is legal — every valid cell\'s output still reads correctly, and the two saved literals are real gate inputs the factory never has to wire.',
  ], answer: 'D9 = wz covers 9, 11, 13, 15; only 9 is valid — legal, two literals.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — the risk you accepted with the don\'t-cares', text: 'Every minimized cover above is built on a promise: the six invalid patterns NEVER occur, because valid BCD hardware never drives them. If a malfunction ever drives input $1011$ onto this decoder, the minimized outputs will not read "invalid" — they will read whatever the covers happen to say ($D_9$ would fire, since $1011$ sits inside $wz$). The unminimized 4-literal covers would leave all ten outputs silent, which is a diagnosable state. The designer owns this choice: minimum literals versus fail-silent behaviour. Real catalogued parts are usually minimized — the data sheet assumes valid inputs — but an honest engineer knows which promise the circuit is living on.' },
]
