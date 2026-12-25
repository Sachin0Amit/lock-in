import type { Lesson } from '../../../src/data/library/types'

/**
 * Thermodynamics — chapter 6 "Entropy" (EXAM-GAP LANE). Seat E owns lesson
 * 6.5 'Spontaneous Processes and Entropy' only.
 *
 * STAGED BUILD: helpers first, then figure builders F1..F5, then sections of
 * the content plan appended into therm6EBlocks across multiple saves.
 *
 * PALETTE LAW (seat E): warm census only. NO blue, NO indigo, NO retired set.
 * Strokes at least 1.2 px. Every text node carries the white paint-order
 * halo, except plain-white in-bar value labels on solid fills. SVG text is
 * PLAIN: no math delimiters, no carets, no markdown, minus is U+2212, raw
 * ampersand replaced by the word "and". Superscripts in plain text are
 * Unicode (10⁻²³); powers in prose math live inside the math delimiters.
 * Helpers carry the seat-E prefix (c6E, therm6E*) so the assembler can keep
 * them beside the other seats without collision.
 */

const c6E = { green: '#16a34a', deep: '#166534', lime: '#65a30d', teal: '#0d9488', tealDeep: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', cream: '#fef3c7', peach: '#ffedd5', gold: '#fcd34d', mint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const therm6ETxt = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const therm6EWht = '#ffffff'
const therm6ELine = '#d97706'
const therm6EArrow = '#dc2626'

const therm6ERect = (x: number, y: number, w: number, h: number, fill: string, rx: number = 8): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + fill + '" stroke="' + therm6ELine + '" stroke-width="1.2"/>'

const therm6EW = (x: number, y: number, s: string, size: number = 12, anchor: string = 'middle', weight: string = '700'): string =>
  '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + therm6EWht + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'

const therm6ET = (x: number, y: number, s: string, size: number, fill: string, extra: string = ''): string =>
  '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" paint-order="stroke" stroke-width="3" stroke="' + therm6EWht + '" stroke-linejoin="round" ' + extra + '>' + s + '</text>'

const therm6EBadge = (x: number, y: number, w: number, h: number, fill: string, label: string, txtColor: string = '#ffffff'): string =>
  therm6ERect(x, y, w, h, fill, 6) +
  (txtColor === '#ffffff'
    ? therm6EW(x + w / 2, y + h / 2 + 4.5, label, 12)
    : therm6ET(x + w / 2, y + h / 2 + 4.5, label, 12, txtColor, 'text-anchor="middle" font-weight="700"'))

const therm6ESvg = (w: number, h: number, body: string, aria: string): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + aria + '" font-family="' + therm6ETxt + '">' + body + '</svg>'

const therm6EA = (x1: number, y1: number, x2: number, y2: number, color: string = therm6EArrow, w: number = 2): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.5
  const py = ux * 4.5
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + color + '" stroke-width="' + w + '"/>' +
    '<polygon points="' + x2 + ',' + y2 + ' ' + (bx + px) + ',' + (by + py) + ' ' + (bx - px) + ',' + (by - py) + '" fill="' + color + '"/>'
}

// seat E figure builders land below this marker

const therm6EFig1 = (): string => {
  const rowY = [60, 106, 152, 198, 244]
  const left = [4, 3, 2, 1, 0]
  const ways = ['1 way', '4 ways', '6 ways', '4 ways', '1 way']
  let b = ''
  b += therm6ET(380, 28, 'Four particles in two boxes: five distributions and their microstate censuses', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(115, 50, 'left box', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(325, 50, 'right box', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(490, 50, 'ways to realize', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  for (let i = 0; i < 5; i++) {
    const y = rowY[i]
    b += therm6ERect(40, y, 150, 34, i === 2 ? c6E.peach : c6E.cream, 6)
    b += therm6ERect(250, y, 150, 34, i === 2 ? c6E.peach : c6E.cream, 6)
    for (let d = 0; d < left[i]; d++) b += '<circle cx="' + (62 + d * 26) + '" cy="' + (y + 17) + '" r="6" fill="' + c6E.teal + '"/>'
    for (let d = 0; d < 4 - left[i]; d++) b += '<circle cx="' + (272 + d * 26) + '" cy="' + (y + 17) + '" r="6" fill="' + c6E.lime + '"/>'
    b += therm6ET(490, y + 22, ways[i], 13, i === 2 ? c6E.red : c6E.deep, 'text-anchor="middle" font-weight="700"')
  }
  b += therm6ERect(630, 60, 110, 46, c6E.gold, 8)
  b += therm6ET(685, 88, 'W = 1', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6EA(685, 112, 685, 190, c6E.red, 2.2)
  b += therm6ERect(630, 196, 110, 46, c6E.deep, 8)
  b += therm6EW(685, 224, 'W = 16', 13)
  b += therm6ET(685, 262, 'the spread wins', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(380, 308, 'Even 2 and 2 split: 6 of 16 microstates. All lopsided splits together: 10 of 16.', 13, c6E.deep, 'text-anchor="middle"')
  b += therm6ET(380, 334, 'F1 census: the spread state holds W = 16 against the lone clumped frame W = 1', 13, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(380, 372, 'Macrostate reading: clumped W = 1 against spread W = 16 for four particles in two boxes', 13, c6E.orange, 'text-anchor="middle"')
  b += therm6ET(380, 400, 'Reversal would need the lone clumped frame to return: a probability, not a force', 12, c6E.tealDeep, 'text-anchor="middle"')
  return therm6ESvg(760, 430, b, 'F1 two-box microstate census: four particles, five distributions with counts 1 4 6 4 1, an arrow from W = 1 to W = 16 showing the spread census wins')
}

const therm6EFig2 = (): string => {
  let b = ''
  b += therm6ET(380, 28, 'Free expansion into vacuum: the ledger that opens with zero work and zero heat', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(40, 60, 230, 150, c6E.cream, 10)
  b += '<line x1="155" y1="60" x2="155" y2="210" stroke="' + c6E.red + '" stroke-width="2.4"/>'
  for (let i = 0; i < 5; i++) {
    b += '<circle cx="' + (62 + i * 18) + '" cy="100" r="5" fill="' + c6E.teal + '"/>'
    b += '<circle cx="' + (62 + i * 18) + '" cy="140" r="5" fill="' + c6E.teal + '"/>'
  }
  b += therm6ET(100, 190, 'air', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(213, 130, 'vacuum', 12, c6E.deep, 'text-anchor="middle"')
  b += therm6ET(155, 234, 'insulated and rigid: Q = 0 and W = 0', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EA(300, 135, 370, 135, c6E.red, 2.4)
  b += therm6ET(335, 120, 'partition bursts', 12, c6E.red, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(400, 60, 230, 150, c6E.cream, 10)
  for (let i = 0; i < 5; i++) {
    b += '<circle cx="' + (425 + i * 22) + '" cy="100" r="5" fill="' + c6E.teal + '"/>'
    b += '<circle cx="' + (447 + i * 22) + '" cy="140" r="5" fill="' + c6E.teal + '"/>'
  }
  b += therm6ET(515, 190, 'gas fills all of it', 12, c6E.tealDeep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(515, 234, 'v doubles, u holds, so T holds', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EBadge(50, 268, 215, 40, c6E.peach, 'W = 0: no work arrow', c6E.deep)
  b += therm6EBadge(285, 268, 215, 40, c6E.peach, 'Q = 0: no heat arrow', c6E.deep)
  b += therm6EBadge(520, 268, 200, 40, c6E.peach, 'u holds: T holds', c6E.deep)
  b += therm6EBadge(170, 336, 420, 46, c6E.deep, 'Δs = R ln(v₂ / v₁) = 0.287 ln 2 = 0.1989 kJ/(kg·K)')
  b += therm6ET(380, 414, 'F2 ledger: no transfers exist, so the entire 0.1989 kJ/(kg·K) is S_gen made inside the gas', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 440, b, 'F2 free expansion ledger: insulated rigid chamber, partition bursts, gas doubles into vacuum with W = 0 and Q = 0, delta s equals 0.287 ln 2 = 0.1989 kJ/(kg·K)')
}

const therm6EFig3 = (): string => {
  let b = ''
  b += therm6ET(380, 30, 'Phase-change censuses priced: fusion against vaporization for water at 1 atm', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(70, 70, 'Fusion of ice at 273.15 K', 13, c6E.tealDeep)
  b += therm6ERect(70, 80, 109, 44, c6E.teal, 8)
  b += therm6ET(187, 107, '1.2209 kJ/(kg·K)', 13, c6E.red, 'font-weight="700"')
  b += therm6ET(330, 107, 'from 333.5 / 273.15', 12, c6E.amber)
  b += therm6ET(70, 170, 'Vaporization of water at 373.15 K', 13, c6E.deep)
  b += therm6ERect(70, 180, 540, 44, c6E.green, 8)
  b += therm6EW(340, 207, '6.0485 kJ/(kg·K)', 13)
  b += therm6ET(620, 207, '2257 / 373.15', 12, c6E.amber)
  b += therm6ET(380, 268, 'Same quotient, latent heat over absolute temperature: the vapor census is the wider one', 13, c6E.deep, 'text-anchor="middle"')
  b += therm6ET(380, 296, 'F3 scale: both bars priced in kJ/(kg·K), and the vapor bar runs about five times the fusion bar', 12, c6E.tealDeep, 'text-anchor="middle"')
  return therm6ESvg(760, 330, b, 'F3 horizontal bars comparing the entropy rise of fusion 1.2209 against vaporization 6.0485 kJ/(kg·K) for water at 1 atm')
}

const therm6EFig4 = (): string => {
  let b = ''
  b += therm6ET(380, 32, 'Melting ice in a 300 K room: the universe ledger, read in three columns', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += '<line x1="50" y1="240" x2="710" y2="240" stroke="' + c6E.amber + '" stroke-width="1.6"/>'
  b += therm6ERect(130, 69, 130, 171, c6E.green, 8)
  b += therm6ET(195, 59, '+1.2209 kJ/(kg·K)', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(195, 262, 'ice, the system', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ERect(320, 240, 130, 156, c6E.red, 8)
  b += therm6ET(385, 228, 'room, the surroundings', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EW(385, 262, '−1.1117 kJ/(kg·K)', 12)
  b += therm6ERect(530, 225, 130, 15, c6E.amber, 6)
  b += therm6ET(595, 217, '+0.1092 kJ/(kg·K)', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(595, 262, 'universe, net', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(380, 416, 'F4 ledger: +1.2209 − 1.1117 = +0.1092 kJ/(kg·K), and only the universe total must rise', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 440, b, 'F4 universe ledger for ice melting in a 300 K room: system bar up 1.2209, surroundings bar down 1.1117, net universe bar up 0.1092 kJ/(kg·K)')
}

const therm6EFig5 = (): string => {
  let b = ''
  b += therm6ET(360, 30, 'One fair coin flip: the smallest information ledger there is', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(130, 70, 180, 84, c6E.peach, 10)
  b += therm6ET(220, 106, 'Heads', 16, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(220, 132, 'p = 0.5', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(360, 116, 'or', 12, c6E.amber, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(410, 70, 180, 84, c6E.cream, 10)
  b += therm6ET(500, 106, 'Tails', 16, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(500, 132, 'p = 0.5', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ERect(190, 186, 340, 46, c6E.deep, 8)
  b += therm6EW(360, 214, 'H = log₂ 2 = 1 bit', 14)
  b += therm6ET(360, 262, 'Two equally likely outcomes resolve to one bit of missing information', 13, c6E.deep, 'text-anchor="middle"')
  b += therm6ET(360, 290, 'F5 rhyme: one census doubling costs k ln 2 = 9.570 × 10⁻²⁴ J/K of thermodynamic entropy', 12, c6E.tealDeep, 'text-anchor="middle"')
  return therm6ESvg(720, 310, b, 'F5 coin flip read: two equal cells, heads and tails at p = 0.5 each, the Shannon entropy H = log₂ 2 = 1 bit, with the k ln 2 rhyme per bit')
}

const therm6ESol1 = (): string => {
  let b = ''
  b += therm6ET(380, 28, 'S1 the mixing grid: two different gases trade territories and both censuses widen', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(40, 60, 220, 140, c6E.cream, 10)
  b += '<line x1="150" y1="60" x2="150" y2="200" stroke="' + c6E.red + '" stroke-width="2.4"/>'
  for (let r = 0; r < 3; r++) {
    for (let c2 = 0; c2 < 3; c2++) {
      b += '<circle cx="' + (60 + c2 * 28) + '" cy="' + (85 + r * 30) + '" r="6" fill="' + c6E.teal + '"/>'
      b += '<circle cx="' + (170 + c2 * 28) + '" cy="' + (85 + r * 30) + '" r="6" fill="' + c6E.lime + '"/>'
    }
  }
  b += therm6ET(150, 224, 'before: A only left, B only right', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EA(280, 130, 340, 130, c6E.red, 2.4)
  b += therm6ET(310, 116, 'partition removed', 12, c6E.red, 'text-anchor="middle" font-weight="700"')
  b += therm6ERect(360, 60, 220, 140, c6E.cream, 10)
  for (let r = 0; r < 3; r++) {
    for (let c2 = 0; c2 < 6; c2++) {
      b += '<circle cx="' + (385 + c2 * 32) + '" cy="' + (85 + r * 30) + '" r="6" fill="' + (c2 % 2 === 0 ? c6E.teal : c6E.lime) + '"/>'
    }
  }
  b += therm6ET(470, 224, 'after: both gases roam both halves', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EBadge(150, 250, 460, 46, c6E.deep, 'Δs_mix = 2 R_u ln 2 = 2 × 8.314 × 0.6931 = 11.53 J/(mol·K)')
  b += therm6ET(380, 330, 'S1 ledger: each gas books R_u ln 2 as if the other were vacuum, and the two logs add', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 360, b, 'S1 mixing grid for two different gases at equal T and P: before and after panels with mixed dots, booking 2 R_u ln 2 = 11.53 J/(mol·K)')
}

const therm6ESol2 = (): string => {
  let b = ''
  b += therm6ET(380, 32, 'S2 the universe ledger rebuilt bar by bar: system, surroundings, and the net that must rise', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += '<line x1="50" y1="240" x2="710" y2="240" stroke="' + c6E.amber + '" stroke-width="1.6"/>'
  b += therm6ERect(130, 69, 130, 171, c6E.green, 8)
  b += therm6ET(195, 59, '+1.2209 kJ/(kg·K)', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(195, 262, 'ice, the system', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ERect(320, 240, 130, 156, c6E.red, 8)
  b += therm6ET(385, 228, 'room at 300 K', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EW(385, 262, '−1.1117 kJ/(kg·K)', 12)
  b += therm6ERect(530, 225, 130, 15, c6E.amber, 6)
  b += therm6ET(595, 217, '+0.1092 kJ/(kg·K)', 13, c6E.deep, 'text-anchor="middle" font-weight="700"')
  b += therm6ET(595, 262, 'universe, net', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6ET(380, 416, 'S2 ledger line: +1.2209 − 1.1117 = +0.1092 kJ/(kg·K), and only the sum is governed', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 440, b, 'S2 three-bar universe ledger for melting ice in a 300 K room: system up 1.2209, surroundings down 1.1117, net up 0.1092 kJ/(kg·K)')
}

const therm6ESol3 = (): string => {
  let b = ''
  b += therm6ET(380, 28, 'S3 the triple-volume ladder: three different gases each win a factor of three', 15, c6E.deep, 'text-anchor="middle" font-weight="700"')
  const cellX = [60, 300, 540]
  const dotColor = [c6E.teal, c6E.lime, c6E.orange]
  const cellName = ['gas A alone', 'gas B alone', 'gas C alone']
  for (let i = 0; i < 3; i++) {
    b += therm6ERect(cellX[i], 60, 180, 70, c6E.cream, 8)
    for (let r = 0; r < 2; r++) {
      for (let c2 = 0; c2 < 2; c2++) {
        b += '<circle cx="' + (cellX[i] + 55 + c2 * 34) + '" cy="' + (85 + r * 26) + '" r="6" fill="' + dotColor[i] + '"/>'
      }
    }
    b += therm6ET(cellX[i] + 90, 118, cellName[i], 12, c6E.tealDeep, 'text-anchor="middle"')
    b += therm6EA(cellX[i] + 90, 138, 330 + i * 60, 208, c6E.red, 2)
  }
  b += therm6ERect(60, 215, 660, 110, c6E.cream, 10)
  const colX = [110, 270, 430, 590, 690]
  for (let i = 0; i < 3; i++) {
    for (let c2 = 0; c2 < 5; c2++) {
      b += '<circle cx="' + colX[c2] + '" cy="' + (242 + i * 28) + '" r="6" fill="' + dotColor[i] + '"/>'
    }
  }
  b += therm6ET(390, 342, 'after: each gas roams the whole tripled volume', 12, c6E.tealDeep, 'text-anchor="middle"')
  b += therm6EBadge(150, 356, 460, 46, c6E.deep, 'ΔS = 3 R_u ln 3 = 3 × 8.314 × 1.0986 = 27.40 J/(mol·K)')
  b += therm6ET(380, 426, 'S3 ledger: ln 3 = 1.0986 prices each factor of three, and the three independent logs add', 13, c6E.deep, 'text-anchor="middle"')
  return therm6ESvg(760, 450, b, 'S3 triple-volume ladder: three different gases boxed alone at top, each spreading across the tripled volume below, booking 3 R_u ln 3 = 27.40 J/(mol·K)')
}

const therm6EBlocks: Lesson['blocks'] = [
  { kind: 'heading', text: 'Which way does it go' },
  { kind: 'para', text: "The first law of thermodynamics is a flawless bookkeeper and a hopeless judge. Compress a gas and it warms; let a gas expand against a piston and it cools; move heat from hot to cold or, with a sufficiently clever device, even from cold to hot. Every one of these exchanges conserves energy exactly, forward or backward, so a film of any process run in reverse violates nothing in the first law. Energy accounting alone cannot say which way nature will actually go. Something beyond conservation must price the direction of every real process, and that something is the second law. The point deserves emphasis because examinations love it. Energy conservation is symmetric in time, and no bookkeeping trick performed inside it can manufacture a one-way door; a ledger that only records energy debits and credits must balance in both directions of the film. Every arrow that thermodynamics draws on its diagrams, every one-way annotation in its tables, is drawn by the second law, and the drawing instrument this lesson builds is a census count of molecular arrangements." },
  { kind: 'para', text: "The second law prices only one direction of each exchange. Heat flows from hot to cold of its own accord and never the reverse without payment; a gas released into a room spreads to fill it and never gathers itself back into a corner; cream stirred into coffee never un-stirs. None of these familiar bans comes from energy conservation, because the reversed film conserves energy perfectly well. The ban comes from counting, and this lesson makes the counting precise: the direction of a spontaneous process is read directly off a microstate census. Each familiar ban is a coincidence of counting: the forward direction has astronomically many molecular ways to happen and the reverse almost none, and the imbalance grows combinatorially with the number of molecules involved, which is why laboratory-scale systems behave as if the reverse were impossible rather than merely unlikely." },
  { kind: 'para', text: "A macrostate is the gross specification that instruments can read, such as pressure, volume, temperature and phase. A microstate is one exact assignment of position and energy to every molecule, a single frame of the molecular film. The crucial fact is that macrostates are realized by wildly different numbers of microstates: the macrostate with the overwhelming census is the one a process walks toward, and the odds of walking back are crushed by the size of the count. F1 sketches the smallest honest version of this argument with just four particles in two boxes, where the spread census already beats the clumped census and the gap explodes as the particle number grows. The census also explains why thermodynamic properties feel smooth and reproducible even though molecules churn violently: macrostates are robust because huge families of microstates project onto the same gross reading, and the process wanders freely inside one macrostate without any instrument noticing. Direction, not smoothness, is what the census uniquely fixes." },
  { kind: 'figure', caption: 'F1 · The two-box microstate census: four particles, five distributions, and the spread count of 16 beating the clumped 1', svg: therm6EFig1() },
  { kind: 'callout', tone: 'definition', title: 'Boltzmann counting definition', text: "The entropy of a macrostate is $S = k \\ln W$: count the microstates $W$ that realize the macrostate, take the logarithm, and weigh by Boltzmann's constant k = 1.380649 × 10⁻²³ J/K, exact by SI 2019. A wider census means higher entropy, and the logarithm is what lets entropies add when independent censuses multiply." },
  { kind: 'callout', tone: 'historical', title: 'Boltzmann 1877: the counting face', text: "Clausius named and measured entropy in 1865 as a property that accumulates heat divided by temperature, but he never said what the quantity counted. Boltzmann 1877 supplied the answer: microstates. The formula carved on his gravestone in Vienna, S = k ln W, is the whole second law in four symbols: count the ways a macrostate can happen, take the logarithm, and let the overwhelming count choose the direction. The bridge between the Clausius integral and the Boltzmann census took decades of argument to defend." },
  { kind: 'para', text: "Why a logarithm rather than the raw count? Census counts multiply when independent systems are set side by side: the census of a combined system is the product of the two censuses. Entropy, however, must add when systems combine, because the Clausius ledger already demands extensivity. The logarithm converts that product into a sum, which is exactly the bookkeeping the second law needs: double the system at the same state and S doubles, even though W squares. Every entropy formula that follows, from free expansion to phase change to mixing, is this one counting law in different clothes, and the third law will fix its zero." },
  { kind: 'terms', items: [
    { term: 'spontaneous process', def: 'A change that proceeds by itself once the barrier is removed, with no work input and no compensating change in the surroundings; its direction is fixed by the microstate census, not by energy accounting.' },
    { term: 'macrostate', def: 'The gross description instruments can read, such as pressure, volume, temperature and phase, without caring which molecule is where.' },
    { term: 'microstate', def: 'One exact microscopic assignment of every particle position and energy; a single frame of the molecular film behind one macrostate.' },
    { term: 'microstate count W', def: 'The number of microstates consistent with a given macrostate; the number Boltzmann entropy logs.' },
    { term: 'Boltzmann entropy', def: 'S = k ln W with k = 1.380649 × 10⁻²³ J/K exact by SI 2019; the bridge between molecular counting and the Clausius ledger.' },
    { term: 'free expansion', def: 'Expansion of a gas into an evacuated region through a burst partition or open valve: zero work, zero heat, and entropy generated inside the gas alone.' },
  ] },
  { kind: 'heading', text: 'Free expansion, priced' },
  { kind: 'para', text: "Free expansion is the cleanest laboratory for the counting law, and F2 is its ledger sheet. Picture an insulated rigid chamber split by a partition: air on one side, vacuum on the other. The partition bursts and the gas pours into space that offers no resistance. Because the walls are rigid the boundary never moves, so the gas does no work; because the walls are insulated, no heat crosses. The first law then pins the internal energy, and for an ideal gas that pins the temperature: nothing energetic changes at all. Every transfer entry on the ledger reads zero, and yet the process is utterly irreversible, so the second law opens an account anyway. Nothing in the setup hints at an energy story: the vacuum exerts no back-pressure, the walls absorb nothing, and a thermometer dipped into the gas before and after the burst reads the same number. The chamber is the second law stripped of every distraction, which is why honest textbooks open the counting argument here." },
  { kind: 'para', text: "The charge comes from the volume census, not from any transfer. For an ideal gas with constant specific heats, the specific entropy change between two states is $\\Delta s = R \\ln(v_2/v_1)$, and that formula depends on nothing but the volume ratio. Doubling into vacuum therefore books $\\Delta s = 0.287 \\ln 2 = 0.1989$ kJ/(kg·K) for air, with the entire amount generated inside the gas because no heat crossed any boundary. Per mole the same doubling reads $R_u \\ln 2$ with $R_u = 8.314$ J/(mol·K), a form that returns when the mixing ledger is priced. F2 records the result: no work arrow exists to draw, no heat arrow exists to draw, and one generated entry carries the whole price." },
  { kind: 'figure', caption: 'F2 · The free-expansion ledger: air doubles into vacuum with W = 0 and Q = 0, booking 0.1989 kJ/(kg·K) as pure generation', svg: therm6EFig2() },
  { kind: 'example', title: 'Air doubles into an insulated vacuum chamber: price the ledger and book the generation', steps: [
    "Model the gas: 1 kg of air, treated as an ideal gas with R = 0.287 kJ/(kg·K), sits behind a partition in an insulated rigid chamber with vacuum on the far side; the partition bursts and the gas fills the whole chamber.",
    "Apply the first law: a rigid boundary means W = 0 and insulation means Q = 0, so Δu = 0; an ideal gas at fixed internal energy keeps its temperature, so the end state differs only by a doubled specific volume.",
    "Price the census: $\\Delta s = R \\ln(v_2/v_1) = 0.287 \\ln 2 = 0.1989$ kJ/(kg·K), the same value the free-expansion formula gives for any ideal gas doubling at any temperature.",
    "Book the generation: with Q = 0 the transfer term vanishes, so S_gen = 0.1989 kJ/(kg·K) in full; the entire charge is generated inside the gas, which is the signature of irreversibility.",
  ], answer: 'Δs = S_gen = 0.1989 kJ/(kg·K), with W = 0 and Q = 0 and the temperature unchanged.' },
  { kind: 'para', text: "Tripling the free volume sharpens the same reading: $\\Delta s = R \\ln 3 = 0.3153$ kJ/(kg·K), again with zero work and zero heat, all generation. And the gas never re-collects. For the spread macrostate to undo itself, the enormous census of spread arrangements would have to hand every molecule back through the hole in a coordinated retreat toward the W-narrow corner state, which is outnumbered beyond imagination; for laboratory-scale molecule counts the odds are not merely small but absurd. Spontaneity is a probability, not a force: nothing pushes the gas out and nothing holds it out, the odds simply crush the reversal. The asymmetry survives every change of substance, container shape and scale: doubling, tripling or hundredfolding, the logarithm books the census and the odds bury the return trip, and no flap, no shutter and no clever timing changes the sign of the book." },
  { kind: 'callout', tone: 'warn', title: 'No device un-rings free expansion', text: "Free expansion is NOT reversible by any device, however clever. Recompressing the gas to its original volume costs exactly the work the free expansion refused to give, and every practical scheme returns the gas at the price of extra generation elsewhere. The vacuum offer is free in exactly one direction, which is why the burst partition, the leak and the crack are all one-way doors in the ledger." },
  { kind: 'heading', text: 'Phase changes as counting ledgers' },
  { kind: 'para', text: "Melting and boiling are counting events in disguise. Add heat to a pure substance at its phase-change temperature and the thermometer refuses to move: every joule goes into unbinding the condensed structure rather than into speeding the molecules up. The Clausius integral then collapses to a single division, latent heat over absolute temperature, and each quotient prices how much wider the product phase census is than the parent phase census. F3 lines up the two water censuses as bars, and the vapor bar dwarfs the fusion bar by about five times. The thermometer refusing to move is the phase rim announcing itself: a reservoir of potential microstates opens at a fixed price per joule, and the substance walks that rim until one phase is exhausted, all at one temperature and one pressure." },
  { kind: 'figure', caption: 'F3 · The phase-change bars: fusion 1.2209 against vaporization 6.0485 kJ/(kg·K), the vapor census five times wider', svg: therm6EFig3() },
  { kind: 'derivation', title: 'From latent heat to a Δs census', statement: 'A pure substance changes phase at a fixed temperature while absorbing or releasing its latent heat; price the specific entropy change of the phase change from the latent heat alone.', steps: [
    { label: 'Start from the Clausius definition', formula: '\\Delta s = \\int \\frac{\\delta q_{int,rev}}{T}', explanation: 'Entropy change is defined along the internally reversible transfer path, per the inequality lesson this chapter already earned.' },
    { label: 'Hold the temperature fixed along the phase rim', formula: '\\Delta s = \\frac{1}{T} \\int \\delta q_{int,rev}', explanation: 'During a phase change at fixed pressure the temperature is constant, so T walks out of the integral as a pure factor.' },
    { label: 'Integrate the reversible heat into the latent heat', formula: '\\Delta s = \\frac{h_{fg}}{T}', explanation: 'The integral of the internally reversible heat per unit mass along the phase change is exactly the latent heat of the change, h_fg.' },
  ], result: '$\\Delta s = h_{fg}/T$ prices any phase change: fusion of ice at 273.15 K gives $333.5/273.15 = 1.2209$ kJ/(kg·K), and vaporization at 373.15 K gives $2257/373.15 = 6.0485$ kJ/(kg·K).' },
  { kind: 'example', title: 'Ice melts and water boils: read both censuses off the pinned latent heats', steps: [
    "Fusion: ice melts at 273.15 K with a latent heat of fusion of 333.5 kJ/kg, so the melting census is priced at $\\Delta s = 333.5/273.15 = 1.2209$ kJ/(kg·K).",
    "Vaporization: water boils at 373.15 K with a latent heat of vaporization of 2257 kJ/kg, so the boiling census is priced at $\\Delta s = 2257/373.15 = 6.0485$ kJ/(kg·K).",
    "Compare the two bars in F3: the vapor census runs $6.0485/1.2209 \\approx 4.95$ times the fusion census, because tearing a liquid into free-flying vapor multiplies microstates far beyond merely loosening a crystal into a liquid.",
  ], answer: 'Fusion 1.2209 kJ/(kg·K) against vaporization 6.0485 kJ/(kg·K): the vapor microstate census is the wider one by roughly five times.' },
  { kind: 'table', caption: 'The phase-change ledger census for water at 1 atm', head: ['Phase change', 'Equilibrium T (K)', 'Latent heat (kJ/kg)', 'Δs (kJ/(kg·K))'], rows: [['Fusion of ice', '273.15', '333.5', '1.2209'], ['Vaporization of water', '373.15', '2257', '6.0485']] },
  { kind: 'para', text: "Why is the vapor census so much wider? Melting loosens a lattice into a liquid whose molecules still crowd against neighbors, so the positional census grows modestly. Vaporization erases the geometry of the liquid: each molecule gains the run of the whole container instead of a cage a few molecular diameters wide, and vast numbers of new energy assignments open with it. The pair 1.2209 and 6.0485 is that difference priced in kJ/(kg·K), and the five-to-one bar ratio in F3 makes the gap visible at a glance." },
  { kind: 'para', text: "Both phase changes share one quotient, latent heat over temperature, so the entire difference lives in what the numerator buys. Fusion pays to loosen a crystal; vaporization pays to demolish the liquid structure entirely. Keep the melting number 1.2209 in hand: the next section drops it into a 300 K room, where it grows a surroundings column and a universe total, while the mixing ledger books 11.53 J/(mol·K) for two different gases by the same logarithm." },
  { kind: 'heading', text: 'Mixing and the universe ledger' },
  { kind: 'para', text: "Set one mole of a gas A against one mole of a different gas B at the same temperature and the same pressure, with a partition between them. Remove the partition and both gases spread: A behaves exactly as if it were expanding into vacuum, because B molecules, at equal pressure, offer no extra resistance to A, and B reads A the same way. Each gas doubles the volume available to it and books the free-expansion census on its own account, while the pair of them multiplies the total number of ways the combined system can be arranged." },
  { kind: 'para', text: "The logs of the two independent censuses add, which is why the mixing ledger doubles the single-gas entry: each gas books R_u ln 2, and the pair books twice that. The same ledger priced per kilogram instead of per mole is what the free-expansion formula already taught; here the universal constant carries the census because the gases are counted mole by mole. The result is one of the most quoted numbers in the chapter, and it lands in the derivation below as 11.53 J/(mol·K)." },
  { kind: 'derivation', title: 'The mixing ledger for two different gases', statement: 'One mole of gas A and one mole of a different gas B stand at the same temperature and pressure on opposite sides of a partition; the partition is removed and the gases mix. Price the molar entropy of mixing.', steps: [
    { label: 'Each gas expands as if into vacuum', formula: '\\Delta s_{each} = R_u \\ln\\frac{V_2}{V_1} = R_u \\ln 2', explanation: 'At equal pressure the other gas offers no resistance, so each component doubles the volume open to it and books the free-expansion census with the universal constant R_u.' },
    { label: 'Add the two independent censuses', formula: '\\Delta s_{mix} = 2 R_u \\ln 2', explanation: 'The molecules of A and B count independently, so the census of the pair is the product of the two censuses and the logarithms add.' },
    { label: 'Evaluate with the pinned constants', formula: '\\Delta s_{mix} = 2 \\times 8.314 \\times 0.6931 = 11.5257', explanation: 'R_u = 8.314 J/(mol·K) and ln 2 = 0.6931; the product rounds to the ledger line quoted across the chapter.' },
  ], result: '$\\Delta s_{mix} = 2 R_u \\ln 2 = 11.53$ J/(mol·K): two different gases, once allowed to trade territories, never un-mix, and the ledger that opens is the same logarithm the free expansion taught.' },
  { kind: 'equation', latex: '\\Delta s_{mix} = 2 R_u \\ln 2 = 11.53 \\tag{1}', note: 'J/(mol·K) for one mole of each of two different ideal gases at equal T and P; identical gases would book zero, which is the Gibbs paradox resolved by indistinguishability' },
  { kind: 'para', text: "The mixing ledger generalizes into the universe ledger with one more move: split any process into a system line and a surroundings line and add them. The melt of ice in a warm room is the cleanest illustration. The ice is the system, the room at 300 K is the surroundings, the latent heat 333.5 kJ/kg flows from room to ice, and every entry below is a census read, not a transfer guess. F4 draws the three bars: the system line rises, the surroundings line falls, and the net is what the second law actually governs." },
  { kind: 'example', title: 'Ice melts in a 300 K room: write the universe ledger in three lines and book the generation', steps: [
    "System: 1 kg of ice melts at 273.15 K, so the ice line reads $\\Delta s_{sys} = 333.5/273.15 = +1.2209$ kJ/(kg·K); the solid census widens into the liquid census at the pinned fusion price.",
    "Surroundings: the room at 300 K gives up the same 333.5 kJ, so the room line reads $\\Delta s_{surr} = -333.5/300 = -1.1117$ kJ/(kg·K); the warm-room census narrows by a smaller quotient because the room is hotter.",
    "Universe: add the two lines, $+1.2209 - 1.1117 = +0.1092$ kJ/(kg·K); the composite rises even though one of its parts fell, and with no work and no shaft anywhere the whole entry is generation.",
    "Read the verdict: the falling room line is legal precisely because the universe column still gains 0.1092 kJ/(kg·K); the second law prices the sum, never a single column alone.",
  ], answer: 'S_gen = +1.2209 − 1.1117 = +0.1092 kJ/(kg·K): the universe total rises even though the 300 K room line falls.' },
  { kind: 'equation', latex: '\\Delta s_{universe} = \\Delta s_{sys} + \\Delta s_{surr} = +1.2209 - 1.1117 = +0.1092 \\tag{2}', note: 'kJ/(kg·K) for melting ice in a 300 K room; the system line rises, the surroundings line falls, and only the sum is governed by S_gen at least zero' },
  { kind: 'figure', caption: 'F4 · The universe ledger in three bars: the ice rises 1.2209, the 300 K room falls 1.1117, and the net still gains 0.1092 kJ/(kg·K)', svg: therm6EFig4() },
  { kind: 'para', text: "Why is the net so small against its two parts? The two lines nearly cancel because the room is only about ten percent hotter than the ice: the same 333.5 kJ divided by 300 K gives a smaller narrow-down than the identical heat divided by 273.15 K gives a widen-up. The gap between the quotients, 1.2209 against 1.1117, is the second law's margin, and it shrinks toward zero as the room temperature approaches the melting point, which is exactly why melting ice in a room at 273.15 K would be the reversible limit with zero generation. The arithmetic also shows why entropy generation is called a bookkeeping residual: nobody transfers 0.1092 kJ/(kg·K) to the universe; the figure simply remains after the two honest columns are added, and every real melting ledger everywhere closes with such a positive remainder." },
  { kind: 'callout', tone: 'insight', title: 'A system may fall; the universe never does', text: "The honest reading this chapter demands: a system entropy CAN fall in a real process, and the room line above falls by 1.1117 kJ/(kg·K) with nothing illegal about it. What can never fall is the universe total: S_gen ≥ 0 governs the composite of system and surroundings, not either part alone. Any reading of the second law that bans a falling system line has confused the column with the sum." },
  { kind: 'heading', text: 'The third law and absolute entropy' },
  { kind: 'para', text: "Every ledger needs a zero, and the counting law finally gets one from the third law. In the Nernst and Planck register: the entropy of a perfect crystal approaches zero as the temperature approaches absolute zero. The census explains it in one breath: a perfect crystal has exactly one ground arrangement, so W = 1 and k ln 1 = 0. No matter how large k is, the logarithm of a single microstate is the counting floor, and the entire entropy scale of chemistry hangs from that anchor." },
  { kind: 'para', text: "What the third law buys is enormous: with a universal zero in hand, ABSOLUTE entropies become measurable from thermal data alone. Integrate the heat capacity from near 0 K up to the state of interest, add the latent-heat quotients at every phase change along the way, and the sum is the absolute entropy of that state, no reference state required and no arbitrary constant to carry. The chemistry shelf carries that register in detail: the foundation-chemistry lesson performs the integration for real substances, and this chapter only claims the anchor it stands on. The counting law promised a zero; the third law delivers it." },
  { kind: 'para', text: "The anchor also explains why the counting story and the Clausius story never disagree. Absolute entropies computed from thermal data and entropies computed from microstate censuses agree on every state they both can reach, because they are two measurements of one property, not two properties. When a later chapter prices a chemical reaction from tabulated absolute entropies, the tabulation is this law's dividend: a perfect crystal at 0 K, W = 1, and every heat capacity integrated honestly from there upward. The agreement is the quiet triumph of the chapter: two completely different measurement programs, one calorimetric and one combinatorial, converge on the same property over every state they can both reach, and that convergence is the strongest evidence a physical quantity can carry." },
  { kind: 'callout', tone: 'warn', title: 'The law prices the perfect crystal, not everything frozen', text: "Solutions, glasses and supercooled liquids keep residual entropy at 0 K: their molecular arrangements never settle into one unique order, so W stays above 1 even as the temperature vanishes. The third law is a statement about the perfect crystal, and quoting it against ice, alloys or solutions is the classic trap. The floor is real, but it belongs to the one-arrangement ground state, not to everything cold." },
  { kind: 'heading', text: 'The information glimpse' },
  { kind: 'para', text: "In 1948 Shannon asked how much uncertainty a probability distribution carries and wrote the answer in exactly Boltzmann's shape: $H = -\\sum p_i \\log_2 p_i$ prices the missing information in bits. A fair coin, two outcomes at $p = 0.5$ each, carries $H = \\log_2 2 = 1$ bit, and F5 draws that smallest ledger: two equal cells and one bit of unresolved guess. The shape is not an accident; it is the same logarithm-of-counting move, applied to information instead of to molecules. Shannon published the measure while building communication theory, and he chose the logarithm for the same reason Boltzmann did: independent uncertainties multiply, so a price measured in bits must add when independent sources combine, exactly as entropy adds when independent systems are set side by side." },
  { kind: 'para', text: "The rhyme has a number attached: one bit of census doubling costs k ln 2 = 9.570 × 10⁻²⁴ J/K of thermodynamic entropy, which is why wiping a 1-bit memory at room temperature dissipates at least that sliver of energy per bit. The conversion constant k ln 2 per bit is the bridge toll between the two ledgers, and it is exact because it is the same logarithm wearing two units. At room temperature the toll is about three zeptojoules per bit, far too small to notice in any single event and vast when multiplied by the bit traffic of the digital world, which is why the rhyme matters to refrigerator engineers as much as to information theorists." },
  { kind: 'para', text: "The honest boundary keeps the two quantities distinct: thermodynamic entropy prices energy dispersal in J/K, information entropy prices uncertainty in bits. The shapes rhyme, the quantities differ, and confusing them produces category errors such as calling a well-shuffled deck hot. What the correspondence genuinely buys is intuition: a wider census, molecular or informational, is a larger missing story, and both ledgers charge logarithmically for it. That is the glimpse; the pricing rules stay separate." },
  { kind: 'figure', caption: 'F5 · The fair coin priced twice: one bit of Shannon uncertainty, and k ln 2 = 9.570 × 10⁻²⁴ J/K of thermodynamic rhyme per bit', svg: therm6EFig5() },
  { kind: 'callout', tone: 'exam', title: 'GATE 2026 ME: the closing line', text: "GATE 2026 ME prices the second-law line hard, and the spontaneous-direction read closes the chapter register. Expect a free-expansion or a mixing item asking for the entropy change with no work and no heat quoted: the whole charge is generation, R ln(v₂/v₁) or 2 R_u ln 2, and the trap is hunting for a transfer that does not exist. Book the census, not the ghost of a heat arrow." },
  { kind: 'list', marker: 'roman', items: [
    'the inequality ledger: every real process pays a generation tax, S_gen at least zero, earned in the chapter opening lesson',
    'the TdS ledger: the exact relations turn heat and work data into entropy differentials for any simple compressible system',
    'the isentropic ledger: reversible and adiabatic together hold s constant, the ideal benchmark every real device is graded against',
    'the generation ledger: free expansion, mixing and friction book S_gen where no work and no heat exist to blame',
    'the spontaneity ledger: the microstate census chooses the direction, the universe total must rise, and the third law fixes the zero',
  ] },
  { kind: 'terms', items: [
    { term: 'entropy of mixing', def: 'The ledger opened when two different gases trade territories: each books R_u ln 2 at equal T and P, so the pair books 11.53 J/(mol·K) for one mole of each.' },
    { term: 'universe ledger', def: 'The composite account of system line plus surroundings line; only this sum is governed by the second law, and its rise equals the generated entropy.' },
    { term: 'third law', def: 'The Nernst and Planck register: a perfect crystal approaches S = 0 as temperature approaches 0 K, because W = 1 and k ln 1 = 0.' },
    { term: 'absolute entropy', def: 'An entropy measured against the third-law zero from thermal data alone, heat capacities integrated upward plus latent quotients at phase changes.' },
    { term: 'residual entropy', def: 'The census that survives at 0 K in solutions, glasses and supercooled liquids, whose arrangements never collapse to one unique order.' },
    { term: 'Shannon entropy', def: 'H = minus the sum of p_i log base 2 of p_i: uncertainty priced in bits, with the fair coin carrying exactly 1 bit.' },
    { term: 'Gibbs paradox', def: 'Identical gases mix with zero charge while different gases give 11.53 J/(mol·K); indistinguishability in the quantum census resolves the paradox.' },
  ] },
  { kind: 'quiz', title: 'Check the census', items: [
    { q: 'What does the spontaneous direction of a real process track?', options: ['the total energy change of the system, which must be positive', 'the sign of the heat transferred at the boundary', 'the microstate census: the macrostate with the overwhelming count wins', 'the useful work the process could deliver to a shaft', 'the temperature difference that drives the exchange'], answer: 2, explain: 'The first law blesses both directions of every exchange, so energy cannot choose; the counting argument does. The macrostate realized by the larger number of microstates is the one the process walks toward, which is why spontaneity is a probability and not a force.' },
    { q: 'Which statement prices Boltzmann constant k in the counting law S = k ln W?', options: ['8.314 J/(mol·K), the universal gas constant used per kilogram', '0.287 kJ/(kg·K), the specific gas constant of air', '6.022 × 10²³ per mole, the Avogadro census taken directly', '1.380649 × 10⁻²³ J/K, exact by SI 2019', '1.380649 × 10⁻²³ J/K, measured to five significant figures'], answer: 3, explain: 'SI 2019 fixed Boltzmann constant exactly at 1.380649 × 10⁻²³ J/K, removing measurement uncertainty from every counting computation in the chapter. The universal gas constant is k scaled per mole, and the specific constant of air prices kilogram ledgers, not microstate censuses.' },
    { q: 'Air doubles into an insulated vacuum chamber through a burst partition. What does the entropy ledger book?', options: ['R ln 2 = 0.1989 kJ/(kg·K), every entry of it generation', 'zero, because no work and no heat cross any boundary', 'cp ln 2, with the temperature rising behind the partition', 'cv ln 2, with the temperature falling as the gas spreads', 'R ln 3 = 0.3153 kJ/(kg·K), the tripling price charged instead'], answer: 0, explain: 'Rigid insulated walls give W = 0 and Q = 0, so u and T hold and only the volume census doubles: Δs = R ln(v₂/v₁) = 0.287 ln 2 = 0.1989 kJ/(kg·K). With nothing transferred, the whole entry is S_gen made inside the gas, the signature of irreversibility.' },
    { q: 'Can the entropy of a system fall during a real, perfectly legal process?', options: ['never, because the second law forbids any falling system line', 'yes, provided the universe total still rises when the lines are added', 'only when the process is reversible, which makes the fall harmless', 'only when the system is adiabatic, so nothing crosses to blame', 'no, a falling system line always forces S_gen negative somewhere'], answer: 1, explain: 'The melting-ice ledger shows it: the 300 K room line falls by 1.1117 kJ/(kg·K) while the ice rises 1.2209, and the composite gains 0.1092. S_gen at least zero governs the universe column, the sum of the lines, never a single column alone.' },
    { q: 'Which state does the third law pin to entropy exactly zero?', options: ['any substance frozen solid, whatever its molecular order', 'an ideal gas held at 0 K with its molecules parked in place', 'a supercooled liquid at 0 K with arrangements still frozen', 'any pure substance at 0 K, by definition of the kelvin scale', 'a perfect crystal at 0 K, whose census collapses to W = 1'], answer: 4, explain: 'Only the perfect crystal owns a unique ground arrangement, so W = 1 and k ln 1 = 0. Solutions, glasses and supercooled liquids keep residual entropy because their arrangements never collapse to one order, which is why the law prices the perfect crystal alone.' },
  ] },
  { kind: 'exercises', title: 'Census drills: fifteen ways to book the counting law', sets: [
    { level: 'L1', questions: [
      { q: 'A system sweeps from a macrostate with census W to one with census 2W. Compute the entropy change with the exact constant.', solution: ['Write the counting law as a ratio: $\\Delta S = k \\ln(W_2/W_1) = k \\ln 2$, since the census doubled.', 'Insert the exact constant: $\\Delta S = 1.380649 \\times 10^{-23} \\times 0.6931$ in SI units, exact by SI 2019.', 'Evaluate the product: the logarithm contributes 0.6931 and k carries the exponent, giving 9.570 × 10⁻²⁴ J/K.'], answer: 'ΔS = k ln 2 = 9.570 × 10⁻²⁴ J/K' },
      { q: 'State the exact value of Boltzmann constant and explain why exactness matters in the counting law S = k ln W.', solution: ['Quote the value: k = 1.380649 × 10⁻²³ J/K, exact by SI 2019, with zero measurement uncertainty.', 'Explain the role: k converts a pure, dimensionless census into an entropy in J/K; every counting price in the chapter multiplies by it.', 'Explain the exactness: a fixed constant makes k ln 2 = 9.570 × 10⁻²⁴ J/K per census doubling a bookkeeping constant, not a measured quantity with error bars.'], answer: 'k = 1.380649 × 10⁻²³ J/K exact (SI 2019); it is the conversion factor from microstate censuses to J/K' },
    ] },
    { level: 'L2', questions: [
      { q: 'exam-style: air modeled as an ideal gas doubles into an insulated vacuum chamber through a burst partition. Price the specific entropy change and book the generation.', solution: ['Apply the first law: rigid walls give W = 0, insulation gives Q = 0, so Δu = 0 and the temperature holds for the ideal gas.', 'Price the census: $\\Delta s = R \\ln(v_2/v_1) = 0.287 \\ln 2$ for the doubling, with R = 0.287 kJ/(kg·K) for air.', 'Book the generation: with no transfer at all, the entire 0.1989 kJ/(kg·K) is S_gen made inside the gas.'], answer: 'Δs = R ln 2 = 0.1989 kJ/(kg·K), all of it generation' },
      { q: 'Ice melts at 273.15 K with a latent heat of fusion of 333.5 kJ/kg. Price the melting census.', solution: ['Recognize the phase rim: at fixed pressure the temperature is constant, so the Clausius integral collapses to latent heat over temperature.', 'Divide the pinned pair: $\\Delta s = 333.5/273.15$ kJ/(kg·K) with both numbers exact for water at 1 atm.', 'Evaluate: the fusion census books 1.2209 kJ/(kg·K), the widening from crystal to liquid.'], answer: 'Δs = 333.5/273.15 = 1.2209 kJ/(kg·K)' },
      { q: 'Water vaporizes at 373.15 K with a latent heat of vaporization of 2257 kJ/kg. Price the boiling census.', solution: ['Stay on the phase rim: the temperature is pinned at 373.15 K while the liquid becomes vapor.', 'Divide the pinned pair: $\\Delta s = 2257/373.15$ kJ/(kg·K), the quotient of latent heat over absolute temperature.', 'Evaluate: the vapor census books 6.0485 kJ/(kg·K), roughly five times the fusion census, because vaporization erases the liquid geometry entirely.'], answer: 'Δs = 2257/373.15 = 6.0485 kJ/(kg·K)' },
    ] },
    { level: 'L3', questions: [
      { q: 'exam-style: the same air triples its free volume instead of doubling. Price the specific entropy change of the free expansion.', solution: ['Keep the ledger: still rigid insulated walls, so W = 0, Q = 0 and T holds; only the volume ratio changes.', 'Price the census: $\\Delta s = R \\ln 3 = 0.287 \\times 1.0986$ kJ/(kg·K).', 'Evaluate and book: the tripling books 0.3153 kJ/(kg·K), and every entry of it is generation, exactly as in the doubling.'], answer: 'Δs = R ln 3 = 0.3153 kJ/(kg·K)' },
      { q: 'Explain why free expansion never reverses spontaneously, in terms of the W-narrow corner state.', solution: ['Count the spread: after doubling, the spread macrostate is realized by an enormous census of molecular arrangements, one of which is the original corner state.', 'Count the corner: the W-narrow corner macrostate is realized by essentially one arrangement out of that enormous census.', 'Read the odds: spontaneous reversal would need the whole spread census to march back in coordination; the probability is crushed beyond imagination, so spontaneity is a probability, not a force.'], answer: 'the spread census outnumbers the W-narrow corner beyond imagination; reversal is a probability crushed to nothing, not a force' },
      { q: 'One mole of gas A and one mole of a different gas B mix at equal T and P. Price the molar entropy of mixing and read S1.', solution: ['Split the move: each gas doubles the volume open to it, so each books $R_u \\ln 2$ with R_u = 8.314 J/(mol·K), as if the other were vacuum.', 'Add the censuses: the two logs add, so $\\Delta s_{mix} = 2 R_u \\ln 2 = 2 \\times 8.314 \\times 0.6931 = 11.5257$.', 'Round to the ledger line and check the grid in S1: the mixing books 11.53 J/(mol·K), and neither gas can be told to un-mix afterwards.'], answer: 'Δs_mix = 2 R_u ln 2 = 11.53 J/(mol·K)', figures: [{ caption: 'S1 · The mixing grid: two different gases at equal T and P, before and after the partition vanishes, booking 11.53 J/(mol·K)', svg: therm6ESol1() }] },
    ] },
    { level: 'L4', questions: [
      { q: 'exam-style: 1 kg of ice melts in a room at 300 K. Write the universe ledger and book the generation, checking the bars in S2.', solution: ['System line: the ice melts at 273.15 K, so $\\Delta s_{sys} = 333.5/273.15 = +1.2209$ kJ/(kg·K).', 'Surroundings line: the 300 K room gives up the same heat, so $\\Delta s_{surr} = -333.5/300 = -1.1117$ kJ/(kg·K).', 'Universe line: $+1.2209 - 1.1117 = +0.1092$ kJ/(kg·K), positive with no work and no shaft anywhere, so the whole net is generation.'], answer: '+1.2209 − 1.1117 = +0.1092 kJ/(kg·K) of generation', figures: [{ caption: 'S2 · The three-bar universe ledger: the ice rises, the 300 K room falls, and the net still gains 0.1092 kJ/(kg·K)', svg: therm6ESol2() }] },
      { q: 'A process multiplies a system census by 8. Compute the entropy change with the exact constant.', solution: ['Write the ratio: $\\Delta S = k \\ln 8 = k \\ln 2^3 = 3 k \\ln 2$, since 8 is three census doublings.', 'Reuse the per-doubling price: each doubling contributes 9.570 × 10⁻²⁴ J/K.', 'Add the three doublings: 3 × 9.570 × 10⁻²⁴ = 2.871 × 10⁻²³ J/K.'], answer: 'ΔS = k ln 8 = 2.871 × 10⁻²³ J/K' },
      { q: 'A colleague proposes a device whose system entropy falls. State precisely when such a process is legal.', solution: ['Separate the columns: a falling system line is not the governed quantity, and the melting-ice room line falls by 1.1117 kJ/(kg·K) legally.', 'State the governing rule: the universe total, system plus surroundings, must still rise, because S_gen ≥ 0 governs the composite.', 'Apply the test: add the two lines; if the sum is positive the process is legal, however dramatic the fall of one part looks on its own.'], answer: 'the universe total still rises: S_gen ≥ 0 governs the composite of system and surroundings, not the system alone' },
    ] },
    { level: 'L5', questions: [
      { q: 'exam-style: price the information entropy of one fair coin flip and state its thermodynamic rhyme per bit.', solution: ['Price the distribution: two outcomes at p = 0.5 each give $H = \\log_2 2 = 1$ bit, the smallest honest ledger in information theory.', 'Name the rhyme: the same logarithm-of-counting shape as S = k ln W, applied to uncertainty instead of molecules.', 'Attach the toll: one bit of census doubling costs k ln 2 = 9.570 × 10⁻²⁴ J/K of thermodynamic entropy, exact because it is the same logarithm in two units.'], answer: 'H = log₂ 2 = 1 bit, and the thermodynamic rhyme is k ln 2 = 9.570 × 10⁻²⁴ J/K per bit' },
      { q: 'State the third law floor and what it buys for the entropy tables used across thermodynamics.', solution: ['State the floor: a perfect crystal at 0 K carries S = 0, because its unique ground arrangement gives W = 1 and k ln 1 = 0.', 'State the purchase: with a universal zero, absolute entropies become measurable from thermal data alone, integrating heat capacities and adding latent quotients.', 'Name the caveat: the floor prices the perfect crystal only; solutions and supercooled liquids keep residual entropy because their arrangements never collapse to one order.'], answer: 'a perfect crystal at 0 K carries S = 0, so absolute entropies become measurable from thermal data alone' },
    ] },
    { level: 'L6', questions: [
      { q: 'exam-style: three different gases, one mole of each, mix at equal T and P, and each ends with triple its original volume. Price the total entropy change and read the ladder in S3.', solution: ['Split the move: each gas triples its volume independently, so each books $R_u \\ln 3$ with ln 3 = 1.0986.', 'Add the censuses: three independent logs add, so $\\Delta S = 3 R_u \\ln 3 = 3 \\times 8.314 \\times 1.0986 = 27.3999$.', 'Round and read S3: the triple-volume ladder books 27.40 J/(mol·K), and no gas ever re-collects into its third of the container.'], answer: 'ΔS = 3 R_u ln 3 = 27.40 J/(mol·K)', figures: [{ caption: 'S3 · The triple-volume ladder: three different gases boxed alone at the top, each roaming the tripled volume below, 27.40 J/(mol·K) booked', svg: therm6ESol3() }] },
      { q: 'Two identical gases and two different gases present the same partition-removal experiment. Give the Gibbs-paradox glimpse and its resolution.', solution: ['Price the different pair: different gases each gain a doubling, booking 2 R_u ln 2 = 11.53 J/(mol·K) at equal T and P.', 'Price the identical pair: for identical gases, removing the partition changes nothing observable; the census is unchanged and ΔS = 0, though a classical counting argument wrongly charges the mixing fee.', 'State the resolution: indistinguishability in the quantum census removes the fee for identical particles, so no paradox survives; the counting was never classical.'], answer: 'identical gases mix with ΔS = 0 while different gases give 11.53 J/(mol·K); indistinguishability in the quantum census resolves it' },
    ] },
  ] },
  { kind: 'formula', name: 'Boltzmann counting law', latex: 'S = k \\ln W', note: 'k = 1.380649 × 10⁻²³ J/K exact by SI 2019; k ln 2 = 9.570 × 10⁻²⁴ J/K per census doubling, and W = 1 at the third-law floor' },
  { kind: 'formula', name: 'Free-expansion price', latex: '\\Delta s_{free} = R \\ln\\frac{v_2}{v_1}', note: 'doubling air books 0.1989 kJ/(kg·K) and tripling books 0.3153 kJ/(kg·K); with W = 0 and Q = 0 the whole entry is generation' },
  { kind: 'formula', name: 'Phase-change census', latex: '\\Delta s_{phase} = \\frac{h_{fg}}{T}', note: 'fusion of ice at 273.15 K books 1.2209 kJ/(kg·K); vaporization at 373.15 K books 6.0485 kJ/(kg·K), the wider census' },
  { kind: 'formula', name: 'Mixing ledger', latex: '\\Delta s_{mix} = 2 R_u \\ln 2', note: 'two different gases at equal T and P book 11.53 J/(mol·K); identical gases book zero, the Gibbs paradox resolved by indistinguishability' },
  // seat E staged blocks append here
]

export const lessonTherm6E: Lesson = {
  id: 'therm-spontaneous-processes-entropy',
  number: '6.5',
  title: 'Spontaneous Processes and Entropy',
  concepts: ['spontaneous direction', 'Boltzmann S = k ln W', 'microstates', 'free expansion', 'the mixing ledger', 'the third law', 'entropy and information'],
  objectives: [
    'read spontaneous direction from the microstate count',
    'compute Boltzmann entropy changes with the exact k',
    'price the free-expansion and mixing ledgers',
    'reconcile a falling system entropy with a rising universe ledger',
    'state the third law and what it buys (absolute entropies)',
    'glimpse the information-entropy correspondence',
  ],
  prerequisites: ['therm-entropy-earned-from-inequality', 'therm-kelvin-planck-clausius-equivalent'],
  sources: ['thermo-ch06-ground'],
  blocks: therm6EBlocks,
}

// smoke-test handle for staged builds: later stages also draw these into figure blocks
export const therm6EFigBuilders = [therm6EFig1, therm6EFig2, therm6EFig3, therm6EFig4, therm6EFig5]
