import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 1 "Binary Systems" (FULL CLOSE by the
 * CS RUN 16+17 swarm, 2026-12-01, under the whole-chapter cadence: RUN 16
 * shipped the staged first half and RUN 17 completed the unit). All eight
 * seats shipped whole: 1.1 'The Digital Idea: Why Two Levels'
 * (V-DLD11, key [2,4,1,0,3]), 1.2 'Number Base Conversions: the Honest
 * Craft' (V-DLD12, [1,2,1,2,3]), 1.3 'Complements and Signed
 * Representation' (V-DLD13, [1,2,2,0,2]), 1.4 'Floating-Point: the
 * Fraction and the Exponent' (V-DLD14, [1,0,1,1,1]), 1.5 'Error Detection
 * and Correction: Parity, Hamming' (V-DLD15, [4,0,2,1,3]), 1.6 'Binary
 * Codes and Storage Registers' (V-DLD16, [0,3,4,2,1]), 1.7 'Digital
 * Electronics: Analog and Digital Circuits' (V-DLD17, [4,2,0,3,1]) and
 * 1.R 'Unit 1 Completion Review' (V-DLD1R, [3,4,1,0,2]) - quiz keys
 * pairwise distinct and disjoint from the CF book's 38-key census.
 *
 * PROVENANCE: ground = the RUN 16 reference scans banked under citation
 * keys `cs-dld-mano-ch1` (Mano, Digital Logic and Computer Design, ch.1 -
 * Drive cs-14, real book), `cs-dld-csapp-ch2` (Bryant & O'Hallaron,
 * Computer Systems: A Programmer's Perspective 3e, ch.2 - Drive cs-09,
 * real book), `cs-dld-gate-s2` (GATE CS syllabus, Digital Logic section),
 * `cs-dld-ieee754` (IEEE 754-2019 standard reference) - all logged in
 * docs/project/SOURCE_LOG.md; RUN 17's seats continue on the same banked
 * scans (the ledger economy). STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_dld1.py (the brute-force pin table) and closed by the
 * Z census (scripts/verify-cs-book2-ch01.ts).
 */


// part-dld11-a.ts — CS RUN 16 orchestrator-solo chunk (the two swarm
// launches for this chunk hit the gateway's empty-response wall; the
// LANG RUN 1 micro-chunk precedent hands the chunk to the orchestrator).
// Sections 1-3 of lesson 1.1 'The Digital Idea: Why Two Levels'.

function cf11LadderSvg(): string {
  const rows: [string, string][] = [
    ['2¹', '2'], ['2²', '4'], ['2³', '8'], ['2⁴', '16'],
    ['2⁵', '32'], ['2⁶', '64'], ['2⁸', '256'], ['2¹⁰', '1,024'],
    ['2¹²', '4,096'], ['2¹⁶', '65,536'],
  ]
  const W = 560, rowH = 34, top = 20, left = 130, barW = 300
  const bars = rows.map(([p, v], i) => {
    const y = top + i * rowH
    const w = 30 + i * 28
    return `<rect x="${left}" y="${y + 5}" width="${Math.min(w, barW)}" height="20" rx="3" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-opacity="0.55"/>` +
      `<text x="${left - 10}" y="${y + 19}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${p}</text>` +
      `<text x="${left + Math.min(w, barW) + 8}" y="${y + 19}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${v}</text>`
  }).join('')
  return `<svg viewBox="0 0 ${W} ${top + rows.length * rowH + 14}" role="img" aria-label="The 2 to the n ladder: state counts double with each added wire, from 2 at one wire to 65,536 at sixteen">${bars}</svg>`
}

function cf11MarginsSvg(): string {
  const W = 560, H = 240
  // left: two levels on a 5V swing; right: ten levels
  const two = [0, 1].map(i => {
    const y = 60 + i * 100
    return `<rect x="50" y="${y - 12}" width="200" height="24" rx="4" fill="#059669" fill-opacity="0.18" stroke="#059669"/>` +
      `<text x="150" y="${y + 5}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">level ${i}</text>`
  }).join('')
  const ten = Array.from({ length: 10 }, (_, i) => {
    const y = 52 + i * 16
    return `<rect x="330" y="${y - 6}" width="180" height="9" rx="2" fill="#d97706" fill-opacity="0.2" stroke="#d97706" stroke-opacity="0.8"/>` +
      `<text x="524" y="${y + 1}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${(5 - i * 0.5).toFixed(1)}</text>`
  }).join('')
  const marg2 = `<line x1="40" y1="98" x2="40" y2="160" stroke="#dc2626" stroke-width="1.5"/>` +
    `<text x="34" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626" transform="rotate(-90 34 132)">2.5 V spacing</text>`
  const marg10 = `<line x1="322" y1="58" x2="322" y2="196" stroke="#dc2626" stroke-width="1.5"/>` +
    `<text x="316" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626" transform="rotate(-90 316 128)">0.5 V spacing</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="A 5 volt swing split into two levels gives 2.5 volt spacing; split into ten levels gives only 0.5 volt spacing">` +
    `<text x="150" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">2 levels</text>` +
    `<text x="420" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">10 levels</text>` +
    two + ten + marg2 + marg10 + `</svg>`
}

export const blocks11a: Block[] = [
  { kind: 'heading', text: 'The Question the Whole Shelf Answers' },
  { kind: 'para', text: 'Every computer you have ever touched is, at bottom, a machine that can tell two conditions apart. Not three, not ten: two. A wire in a digital circuit sits at a voltage near the bottom of its range or near the top, and by convention we call the bottom 0 and the top 1. That is the whole alphabet - two letters - and the astonishing fact this book builds on is that an alphabet of two is enough to write arithmetic, logic, memory, and eventually everything software means. The question this chapter answers is the first honest one: **why two?** Not why binary arithmetic works (the maths shelf\'s *Arithmetic and Number Systems* settled that long ago), but why a circuit designer, handed a physical wire, prices two distinguishable levels above ten.' },
  { kind: 'para', text: 'The answer has three parts, and they all reduce to cost. Two levels are the cheapest to distinguish reliably; two states per wire double the counting space with every wire added; and the whole machinery of arithmetic and logic on two levels is small enough, regular enough, and fast enough to build by the billion. Each part gets its own section below, and each returns in later lessons: the reliability story returns every time we meet a datasheet, the counting ladder returns in seat 1.2 when we convert between bases, and the machinery argument returns in chapter 2, where Boolean algebra turns the two levels into a calculus. Six sibling lessons follow this one - base conversions, complements and signed representation, floating-point, error detection and correction, binary codes and registers, and the analog-versus-digital circuits that carry the signals - and each assumes the choice made here.' },
  { kind: 'para', text: 'One sentence of orientation before the first argument. This is the CS shelf\'s book #2, *Digital Logic Design*, and its first chapter is the ground floor for the whole shelf: the two levels named here become the truth tables of chapter 2, the flip-flops of chapter 6, and the registers in which every program of every later book is stored. When a later book says *the machine remembers your program as bits*, this chapter is what those words mean. The ladder below is the chapter\'s first artifact, and it is worth reading slowly: it is the price list of counting space.' },
  { kind: 'table', caption: 'The 2ⁿ ladder. Each added wire doubles the number of distinguishable combinations; sixteen wires already address 65,536 states.', head: ['wires n', 'states 2ⁿ'], rows: [
    ['1', '2'], ['2', '4'], ['3', '8'], ['4', '16'], ['5', '32'], ['6', '64'], ['8', '256'], ['10', '1,024'], ['12', '4,096'], ['16', '65,536'],
  ] },
  { kind: 'figure', caption: 'The doubling staircase: ten rungs of the 2ⁿ ladder from 2 states on one wire to 65,536 states on sixteen. Each rung is one added wire; the bar\'s length tracks the state count.', svg: cf11LadderSvg() },
  { kind: 'callout', tone: 'insight', title: 'Why a ladder, not a slope', text: 'Counting space in binary never grows gradually - it doubles. Eight wires hold exactly 256 combinations, no more and no fewer; the eighth wire is worth as much as the first seven combined. This all-or-nothing growth is why engineers speak of bit-widths (8-bit, 16-bit, 32-bit) rather than vague magnitudes: the width is the capacity, exactly, and seat 1.3\'s range tables will read the same ladder signed.' },

  { kind: 'heading', text: 'What a Signal Costs: the Noise-Margin Argument' },
  { kind: 'para', text: 'A wire\'s voltage is never exactly what the driver intended. Power supplies wobble, neighbouring switching currents inject noise, temperature drifts the transistors, and the receiving gate must still decide: is this a 0 or a 1? The decision is easy if the signal sits far from the decision boundary and hard if it sits near. Now divide a fixed voltage swing - say 5 volts from rail to rail - into k distinguishable levels. With $k = 2$, the levels sit 2.5 volts apart. With $k = 10$, each level owns only 0.5 volts of territory. The spacing is the margin the noise must eat through before one level is mistaken for its neighbour, and the ratio between the two spacings is fixed at 5:1 no matter what the swing is: two levels get five times the margin of ten.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — noise margin', text: 'The *noise margin* is the worst-case voltage interval between where a transmitter guarantees its level and where a receiver must decide: the slack a signal can carry of noise and still be read correctly. In a k-level system on a swing of V, the idealized per-level margin falls as $V/k$ - halve the number of levels and you double the margin.' },
  { kind: 'para', text: 'How much does a fivefold margin buy? A toy model makes the stakes visible without pretending to be a datasheet. Model the receiver\'s error as Gaussian noise of standard deviation $\\sigma = 0.30$ V around the intended level, and ask how often a sample lands across the halfway line into the neighbour\'s territory - that is $\\text{erfc}\\!\\left(\\frac{d/2}{\\sigma\\sqrt{2}}\\right)$ for level spacing $d$. For the two-level system ($d = 2.5$ V) the model gives about $3.1 \\times 10^{-5}$ per reading; for the ten-level system ($d = 0.5$ V) it gives about $0.40$ - four orders of magnitude apart, and the ten-level wire is wrong four times in ten. The model is deliberately honest about being a model - real gates are specified by the margin rules of seat 1.7, not by erfc - but the conclusion it illustrates is the real one: **reliability does not degrade gently with more levels; it collapses.**' },
  { kind: 'figure', caption: 'The same 5-volt swing spent two ways: two levels own 2.5 volts of spacing each (left); ten levels crowd into 0.5-volt strips (right). The red lines mark the per-level spacing - the territory noise must cross.', svg: cf11MarginsSvg() },
  { kind: 'para', text: 'Read the figure once more with economics in mind. Ten levels on one wire do carry $\\log_2 10 = 3.3219$ bits, so a ten-level machine could use fewer wires for the same state space - that is the honest appeal of the idea, and it is why multi-level signalling later returns inside modern memory interfaces where the margin can be carefully engineered. But in 1940s hardware and in every logic family since, the cost that dominated was not wire count; it was whether the reading was correct at speed, at temperature, at tolerance. Two levels won because they leave the most territory around every decision, and territory is what noise eats.' },

  { kind: 'heading', text: 'Counting States: the Ladder That Doubles' },
  { kind: 'para', text: 'The second part of the argument is the ladder itself. One wire, two states. Eight wires, $2^8 = 256$ states. Sixteen wires, $2^{16} = 65{,}536$ - the familiar span of an unsigned 16-bit integer that seat 1.3 will price signed. The ladder grows by doubling, and doubling is fast: twenty wires reach $2^{20} = 1{,}048{,}576$ (one megabyte of addresses), thirty-two reach $2^{32} = 4{,}294{,}967{,}296$, and sixty-four reach $2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$. Nothing about the growth depends on which two states the wire carries - high/low voltage, magnetized one way or the other, hole present or absent in a card. The two-level alphabet composes.' },
  { kind: 'para', text: 'Compare honestly with a decimal-symbol wire - a wire that could distinguish the ten digits 0 through 9. Eight such wires carry $10^8 = 100{,}000{,}000$ combinations, far more than 8 binary wires\' 256, and the gap is real: a decimal digit is worth $\\log_2 10 = 3.3219$ binary bits, so three decimal digits carry $9.9658$ bits - which rounds up to 10 bits, and that rounding is the whole story of inefficiency. To hold the same 1,000 combinations as three decimal digits, binary needs 10 bits and uses only 966 of the $2^{10} = 1{,}024$ states (967 through 1,024 are waste). Binary pays about a 6 per cent redundancy tax per three decimal digits - and happily buys it back, because a two-level *reader* is so much cheaper to build than a ten-level one. The trade is the founding trade of digital design.' },
  { kind: 'example', title: 'Illustration 1. Price the same counting space two ways: eight decimal-symbol wires against the binary wires that match them.', steps: [
    'Take the decimal side: 8 wires x 10 states = $10^8 = 100{,}000{,}000$ combinations.',
    'Now, the binary side must match: $2^w \\ge 10^8$ needs $w \\ge 8 \\times \\log_2 10 = 8 \\times 3.3219 = 26.575$ bits, so 27 wires ($2^{27} = 134{,}217{,}728$ states).',
    'So, the redundancy: 27 binary wires carry $134{,}217{,}728$ states for a job needing $100{,}000{,}000$ - about 34 per cent more states than used.',
    'Check the other direction: 8 binary wires carry 256 states; matching that with decimal-symbol wires needs 3 of them ($10^3 = 1{,}000 \\ge 256$), wasting 744 states of 1,000.',
    'Hence neither encoding packs perfectly against the other - decimal digit = 3.3219 bits and binary digit = $\\log_{10} 2 = 0.3010$ decimal digits are both irrational - but the *reader* cost, not the packing waste, is what made two levels the industry\'s choice.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'The trade in one sentence', text: 'Binary spends wires (about 3.322 per decimal digit) to buy certainty - a reader that must only answer "low or high?" instead of "which of ten?" Every later chapter is downstream of that purchase: chapter 2 builds the algebra of a two-symbol world, and seat 1.2 shows the two-symbol world quietly compressing itself back into octal and hex for human eyes.' },
]


/* ------------------------------------------------------------------ */
/* SVG builders for seat 1.2 'Number Base Conversions: the Honest      */
/* Craft'. Self-contained: no cross-file imports. cf12FracLadderSvg    */
/* is defined here for use later in this lesson (fraction section).    */
/* ------------------------------------------------------------------ */

function cf12LadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  // The pinned ladder: (dividend, quotient, remainder) per rung.
  const rows: { n: number; q: number; bit: number }[] = [
    { n: 183, q: 91, bit: 1 },
    { n: 91, q: 45, bit: 1 },
    { n: 45, q: 22, bit: 1 },
    { n: 22, q: 11, bit: 0 },
    { n: 11, q: 5, bit: 1 },
    { n: 5, q: 2, bit: 1 },
    { n: 2, q: 1, bit: 0 },
    { n: 1, q: 0, bit: 1 },
  ]
  const p: string[] = []
  p.push(
    '<svg viewBox="0 0 680 432" role="img" aria-label="Division ladder converting decimal 183 to binary 10110111: eight rows each dividing by 2, the remainder column pinned on the right and read bottom to top" font-family="ui-sans-serif, system-ui, sans-serif">'
  )
  p.push(
    `<defs><marker id="cf12a-arm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${muted}"/></marker>` +
      `<marker id="cf12a-ara" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${accent2}"/></marker></defs>`
  )
  p.push(
    `<text x="28" y="30" font-size="14" font-weight="600" fill="${ink}">(183)₁₀ ÷ 2, one rung per row — the quotient feeds the next rung</text>`
  )
  // connectors first, so the boxes paint over the arrow tails
  for (let i = 0; i < rows.length - 1; i++) {
    const x = 28 + i * 34
    const y = 60 + i * 38
    p.push(
      `<line x1="${x + 28}" y1="${y + 26}" x2="${x + 59}" y2="${y + 36}" stroke="${muted}" stroke-width="1.2" marker-end="url(#cf12a-arm)"/>`
    )
  }
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const x = 28 + i * 34
    const y = 60 + i * 38
    p.push(
      `<rect x="${x}" y="${y}" width="56" height="26" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"/>`
    )
    p.push(
      `<text x="${x + 28}" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">${r.n}</text>`
    )
    p.push(
      `<text x="${x + 66}" y="${y + 17}" font-size="13"><tspan fill="${muted}">÷ 2 = </tspan><tspan fill="${ink}" font-weight="600">${r.q}</tspan></text>`
    )
    p.push(
      `<rect x="480" y="${y}" width="32" height="26" rx="6" fill="${accent2}" fill-opacity="0.15" stroke="${accent2}" stroke-width="1.4"/>`
    )
    p.push(
      `<text x="496" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="700" fill="${accent2}">${r.bit}</text>`
    )
  }
  p.push(`<text x="496" y="48" text-anchor="middle" font-size="12" fill="${muted}">remainders</text>`)
  p.push(`<line x1="536" y1="346" x2="536" y2="60" stroke="${accent2}" stroke-width="1.6" marker-end="url(#cf12a-ara)"/>`)
  p.push(`<text x="548" y="70" font-size="12" fill="${muted}">LSB</text>`)
  p.push(`<text x="548" y="344" font-size="12" fill="${muted}">MSB</text>`)
  p.push(
    `<text x="556" y="202" text-anchor="middle" font-size="12" fill="${accent2}" transform="rotate(-90 556 202)">read upward</text>`
  )
  p.push(
    `<rect x="28" y="372" width="620" height="36" rx="8" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.4"/>`
  )
  p.push(
    `<text x="338" y="394" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">Read the remainder column bottom to top: 1 0 1 1 0 1 1 1 → (10110111)₂</text>`
  )
  p.push('</svg>')
  return p.join('')
}

function cf12FracLadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  // The 0.625 multiplication ladder: fraction, product, integer bit.
  const rows: { f: string; prod: string; take: number }[] = [
    { f: '0.625', prod: '1.25', take: 1 },
    { f: '0.25', prod: '0.50', take: 0 },
    { f: '0.50', prod: '1.00', take: 1 },
  ]
  const p: string[] = []
  p.push(
    '<svg viewBox="0 0 680 276" role="img" aria-label="Multiplication ladder converting decimal 0.625 to binary 0.101: multiply the fraction by 2 each row, take the integer part as the next bit, stop when the fraction reaches zero" font-family="ui-sans-serif, system-ui, sans-serif">'
  )
  p.push(
    `<defs><marker id="cf12f-arm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${muted}"/></marker>` +
      `<marker id="cf12f-ara" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${accent2}"/></marker></defs>`
  )
  p.push(
    `<text x="28" y="30" font-size="14" font-weight="600" fill="${ink}">(0.625)₁₀ × 2, one rung per row — the integer part falls out as the next bit</text>`
  )
  // connectors: fraction box i feeds fraction box i+1, then the stop terminal
  for (let i = 0; i < rows.length - 1; i++) {
    const x = 28 + i * 34
    const y = 56 + i * 42
    p.push(
      `<line x1="${x + 36}" y1="${y + 28}" x2="${x + 68}" y2="${y + 39}" stroke="${muted}" stroke-width="1.2" marker-end="url(#cf12f-arm)"/>`
    )
  }
  p.push(
    `<line x1="132" y1="168" x2="170" y2="179" stroke="${muted}" stroke-width="1.2" marker-end="url(#cf12f-arm)"/>`
  )
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const x = 28 + i * 34
    const y = 56 + i * 42
    p.push(
      `<rect x="${x}" y="${y}" width="72" height="28" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"/>`
    )
    p.push(
      `<text x="${x + 36}" y="${y + 18}" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">${r.f}</text>`
    )
    p.push(
      `<text x="${x + 82}" y="${y + 18}" font-size="13"><tspan fill="${muted}">× 2 = </tspan><tspan fill="${ink}" font-weight="600">${r.prod}</tspan><tspan fill="${accent2}"> → take ${r.take}</tspan></text>`
    )
    p.push(
      `<rect x="480" y="${y + 1}" width="32" height="26" rx="6" fill="${accent2}" fill-opacity="0.15" stroke="${accent2}" stroke-width="1.4"/>`
    )
    p.push(
      `<text x="496" y="${y + 18}" text-anchor="middle" font-size="13" font-weight="700" fill="${accent2}">${r.take}</text>`
    )
  }
  p.push(
    `<rect x="130" y="182" width="88" height="28" rx="6" fill="none" stroke="${muted}" stroke-width="1.3" stroke-dasharray="4 3"/>`
  )
  p.push(`<text x="174" y="200" text-anchor="middle" font-size="12" fill="${muted}">0.00 — stop</text>`)
  p.push(`<text x="496" y="46" text-anchor="middle" font-size="12" fill="${muted}">integer bit</text>`)
  p.push(`<line x1="536" y1="60" x2="536" y2="172" stroke="${accent2}" stroke-width="1.6" marker-end="url(#cf12f-ara)"/>`)
  p.push(
    `<text x="556" y="116" text-anchor="middle" font-size="12" fill="${accent2}" transform="rotate(90 556 116)">read downward</text>`
  )
  p.push(
    `<rect x="28" y="222" width="620" height="36" rx="8" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.4"/>`
  )
  p.push(
    `<text x="338" y="244" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">The fraction hits 0 — exact: read the bits top to bottom, 1 0 1 → (0.101)₂</text>`
  )
  p.push('</svg>')
  return p.join('')
}

export const blocks12a: Block[] = [
  { kind: 'heading', text: 'Positional Notation: the Contract Every Base Signs' },
  {
    kind: 'para',
    text: String.raw`Hardware keeps its promises at two voltage levels, as the previous lesson argued; human arithmetic wants infinitely many numbers. The bridge between the two is not a device but an agreement — *positional notation* — and it is an agreement your hand has signed before: the mathematics shelf's *Arithmetic and Number Systems* met it first, as pure bookkeeping. This is the hardware meeting. A **base** (also called the **radix**) is a whole number $r \\ge 2$ fixing how many digit symbols the system owns: base ten owns the ten symbols $0$ through $9$; base two owns only $0$ and $1$, which is why it is the base the wire speaks — two levels, two digits, one contract; base sixteen borrows the letters $A$ through $F$ to stand for the values ten through fifteen, giving programmers a digit inventory roomy enough to carry memory dumps without drowning in ones and zeros.`,
  },
  {
    kind: 'para',
    text: String.raw`Every base signs the same two-clause contract. **Clause one — the digit inventory:** a numeral in base $r$ is a finite string of digits $d_{n-1}\,d_{n-2}\,\\ldots\,d_1\,d_0$, and every digit must satisfy $0 \\le d_i \\le r-1$; no symbol outside the inventory ever appears. **Clause two — the weights:** the string is worth the sum of each digit times its place value $r^i$, places counted from the right starting at zero. The subscript in $(N)_r$ names which contract the digits are signed under, and it is never decoration: the pencil marks $10110111$ name one value as a binary numeral and quite another as a decimal one. Leading zeros are free — $(0101)_2$ and $(101)_2$ are the same number — because a zero digit contributes nothing wherever it stands. The rightmost place always carries weight $r^0 = 1$, so the rightmost digit is the **least significant** and the leftmost in view is the **most significant**. The table below lays out the weights the three working bases of this chapter sign up to their fifth place.`,
  },
  {
    kind: 'equation',
    latex: String.raw`N \;=\; d_{n-1}\, r^{n-1} \;+\; d_{n-2}\, r^{n-2} \;+\; \\cdots \;+\; d_1\, r \;+\; d_0 \;=\; \\sum_{i=0}^{n-1} d_i\, r^{i}`,
    note: String.raw`The positional contract, clause two: digits below $r$, weights $r^i$, places counted from the right.`,
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'base (radix)',
        def: String.raw`the number $r$ of digit symbols a positional system owns; every digit of a base-$r$ numeral lies in $0, 1, \\ldots, r-1$, and base two is the native tongue of digital hardware.`,
      },
      {
        term: 'positional notation',
        def: String.raw`the convention that a digit's worth depends on its place: $N = \\sum d_i\, r^i$. The same digit shapes carry different values under different bases.`,
      },
      {
        term: 'place value (weight)',
        def: String.raw`the factor $r^i$ attached to place $i$, counted from the rightmost place $i = 0$; in binary the weights run $1, 2, 4, 8, 16, \\ldots$`,
      },
      {
        term: 'least / most significant digit',
        def: String.raw`the rightmost digit, weighted $r^0 = 1$ — the first thing the division ladder extracts — and the leftmost digit in view, weighted largest, the last thing it extracts.`,
      },
    ],
  },
  {
    kind: 'table',
    caption: String.raw`Place values $r^i$ for the chapter's three working bases, fifth place down to the ones place.`,
    head: ['place $i$', '$r = 2$', '$r = 10$', '$r = 16$'],
    rows: [
      ['$r^4$', '16', '10,000', '65,536'],
      ['$r^3$', '8', '1,000', '4,096'],
      ['$r^2$', '4', '100', '256'],
      ['$r^1$', '2', '10', '16'],
      ['$r^0$', '1', '1', '1'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Insight — place values cap the count',
    text: String.raw`Read the table downward and a counting rule falls out: a numeral with $n$ places in base $r$ can represent at most $r^n$ values, $0$ through $r^n - 1$. Eight binary places top out at $2^8 = 256$ values, sixteen at $2^{16} = 65{,}536$ — so the all-ones sixteen-bit word $(1111111111111111)_2$ is exactly $65{,}535$, and a byte that has run out of room has nowhere to go but into a carry. Count upward across a row instead and the radix shows itself as the growth rate between places: weights double per step in base two, grow tenfold in base ten, multiply by sixteen in base sixteen. This one line of the contract is why register widths, not wishes, decide how big a number hardware can hold.`,
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: String.raw`Definition — positional notation in base $r$`,
    text: String.raw`A base-$r$ positional system writes a natural number $N$ as a digit string $d_{n-1}\,\\ldots\,d_1\,d_0$ with (i) $0 \\le d_i \\le r-1$ for every place $i$, and (ii) $N = \\sum_{i=0}^{n-1} d_i\, r^i$. Both clauses are load-bearing. Clause (i) is a built-in error detector: a $9$ inside a binary numeral, an $8$ inside an octal one, or a $G$ inside a hexadecimal one is not a number at all — it is a typo, and everything built on it inherits the lie. Clause (ii) is the conversion engine: every algorithm in this lesson is clause (ii) read in one direction or the other.`,
  },
  { kind: 'heading', text: 'Decimal to Binary: the Division Ladder' },
  {
    kind: 'para',
    text: String.raw`Clause two tells us exactly what a conversion must find: digits $d_7\,\\ldots\,d_0$ with $(183)_{10} = \\sum_{i} d_i\, 2^i$. Guessing eight bits and hoping would be misery, so we let division do the digging. The move is to stop reading the weighted sum as one big equation and read it modulo $2$ — to ask not what all the digits are, but what the number leaves behind when it is cut in half. Every term of $\\sum d_i\, 2^i$ except the last carries at least one factor of two, so when the number is divided by $2$ all of that folds into the quotient, and the remainder can only be $d_0$ itself. One division buys exactly one digit: the ones-bit, the least significant bit, the parity of the whole number. And the quotient left over is the old number with its last digit sliced off, so the identical question can be asked of it again. Asked again and again, this is the **division ladder**: every rung divides the previous quotient by $2$ and pins the remainder to its right. Nothing else is permitted — no subtraction, no guessing: each rung is one division whose quotient continues downward and whose remainder joins the answer.`,
  },
  {
    kind: 'para',
    text: String.raw`The ladder runs on three rules of craft. First, divide only the quotient — never fold a remainder back into the next division; the remainders are the product, not an ingredient. Second, stop only when the quotient reaches $0$: a ladder stopped early has not finished writing the number. The process always terminates, because each quotient is strictly smaller than the last; $183$ needs exactly eight rungs, which the weights predicted all along — $2^7 = 128 \\le 183 < 256 = 2^8$ fixes an eight-bit answer. Third, and here every beginner stumbles: remainders are produced least significant first, but numerals are written most significant first. The bit computed first is the bit written last, so the pinned remainder column must be read bottom to top. Copying it downward in production order yields the mirror image $(11101101)_2$, and nothing about those pencil marks looks wrong — which is precisely why the check-back culture of the next section exists. Figure 1 draws the full ladder for $183$ as a staircase: one row per division, each row stepping right under its own quotient, every remainder pinned, and the read-upward arrow collecting the answer.`,
  },
  {
    kind: 'figure',
    caption: String.raw`Figure 1. The division ladder for $(183)_{10}$: eight rows, each dividing the quotient of the row above by $2$, with the remainder pinned in the right-hand column. Read bottom to top, the column spells $(10110111)_2$.`,
    svg: cf12LadderSvg(),
  },
  {
    kind: 'derivation',
    title: 'Why the remainders are the digits',
    statement: String.raw`Let $(N)_{10} = \\sum_{i=0}^{n-1} d_i\, 2^i$ be a decimal number awaiting its binary digits $d_i \\in \{0, 1\}$. Two facts about a single division generate the whole conversion.`,
    steps: [
      {
        label: 'Split the weighted sum at the ones place',
        formula: String.raw`N \;=\; 2\\Bigl(\\sum_{i=1}^{n-1} d_i\, 2^{\,i-1}\\Bigr) \;+\; d_0`,
        explanation: String.raw`Every term with $i \\ge 1$ owns at least one factor of $2$; only $d_0 \\cdot 2^0 = d_0$ stands alone. Pull one factor of $2$ out of the tall part and the lonely digit is all that is left outside the bracket.`,
      },
      {
        label: 'The remainder is the last digit',
        formula: String.raw`N \\bmod 2 \;=\; d_0`,
        explanation: String.raw`The bracketed sum is an integer, so modulo $2$ it vanishes completely. What remains is exactly $d_0$: the ones-bit, the parity of $N$ — even numbers end in $0$, odd numbers end in $1$.`,
      },
      {
        label: 'The quotient is the shift',
        formula: String.raw`\\Bigl\\lfloor N/2 \\Bigr\\rfloor \;=\; \\sum_{i=1}^{n-1} d_i\, 2^{\,i-1}`,
        explanation: String.raw`Discarding the remainder renumbers every surviving place one step down: $d_1$ moves onto the ones place, $d_2$ onto the twos. The quotient is the old numeral with its rightmost digit deleted — the right shift that hardware performs with wires.`,
      },
      {
        label: 'Iterate until the quotient is empty',
        formula: String.raw`d_k \;=\; \\Bigl\\lfloor N / 2^{k} \\Bigr\\rfloor \\bmod 2`,
        explanation: String.raw`Reapplying the two facts to each new quotient peels $d_1$, then $d_2$, and so on up the places. It must stop: the quotients $183 \\to 91 \\to 45 \\to 22 \\to 11 \\to 5 \\to 2 \\to 1 \\to 0$ strictly shrink, and a strictly shrinking sequence of whole numbers reaches $0$ after finitely many steps.`,
      },
    ],
    result: String.raw`The ladder emits $d_0$ first and the highest digit last; the remainder column read bottom to top is the binary numeral of $N$.`,
  },
  {
    kind: 'para',
    text: String.raw`The derivation also explains the staircase's shape in Figure 1. After $k$ rungs, the quotient sitting at the left of row $k$ is exactly $\\lfloor N / 2^k \\rfloor$, and the pinned column so far reads $d_{k-1}\,\\ldots\,d_1\,d_0$ from the bottom up. Each rung is therefore a small claim about the same number viewed one place lower — the ladder never changes the value, it only re-homes it, trading a ones-digit for a shorter numeral at every step. That invariant is what makes the ladder trustworthy: nothing is estimated, nothing is carried, every rung is one division and one parity, and the whole eight-rung structure for $183$ can be checked by eye against the pinned remainders $1, 1, 1, 0, 1, 1, 0, 1$.`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 1. Convert $(183)_{10}$ to binary with the division ladder.`,
    steps: [
      String.raw`Take the first rung: $183 = 2 \\times 91 + 1$ — quotient $91$, pinned remainder $1$. That $1$ is $d_0$, the ones-bit.`,
      String.raw`So, keep dividing the quotient and nothing else: $91 = 2 \\times 45 + 1$, then $45 = 2 \\times 22 + 1$, $22 = 2 \\times 11 + 0$, $11 = 2 \\times 5 + 1$, $5 = 2 \\times 2 + 1$, $2 = 2 \\times 1 + 0$.`,
      String.raw`Now, the quotient is $1$; the last rung $1 = 2 \\times 0 + 1$ pins the final remainder and the ladder stops at quotient $0$ — eight rungs, eight bits, exactly as the weights predicted.`,
      String.raw`Hence read the pinned column bottom to top: $1\,0\,1\,1\,0\,1\,1\,1$, so $(183)_{10} = (10110111)_2$. The first remainder is the rightmost bit of the answer, the last remainder its leftmost.`,
      String.raw`Check against clause two: the ones of $(10110111)_2$ sit on weights $128, 32, 16, 4, 2, 1$, and $128 + 32 + 16 + 4 + 2 + 1 = 183$ — the starting number, recovered.`,
    ],
    answer: String.raw`$(183)_{10} = (10110111)_2$`,
  },
  { kind: 'heading', text: 'Binary to Decimal: the Weighted Sum' },
  {
    kind: 'para',
    text: String.raw`The reverse trip needs no cleverness at all, because clause two *is* the algorithm. To weigh a binary numeral, multiply every digit by its place value and add the products: the ladder hid the digits inside a chain of quotients, and the weighted sum simply puts them back on display. The craft is bookkeeping. For an eight-bit numeral, eight small products are pleasant mental arithmetic; for the sixteen-bit words that real registers carry, sixteen products invite slips, so professionals weigh in chunks — four bits at a time, each chunk's place value pulled out front. There is also a beautifully compact mental motion, **Horner's scheme**: start at the leading digit, then for each following bit double what you have and add the bit. It uses only doubling and adding, it reads the numeral in the natural left-to-right order, and it is exactly the division ladder run backward — watch the doubling chain pass through the very quotients the ladder produced.`,
  },
  {
    kind: 'para',
    text: String.raw`The chunked weighing deserves a word of setup, because it previews the compression tricks waiting later in this lesson. A nibble — four bits — spans places $2^3$ down to $2^0$ and can weigh at most $8 + 4 + 2 + 1 = 15$: exactly the reach of one hexadecimal digit. So a sixteen-bit word splits into four nibbles, and the word's value is four products instead of sixteen — same sum, a quarter of the arithmetic. Grouped three bits at a time instead, the same word reads as octal digits, each worth a power of eight. The illustration below weighs a full register word two ways and reads it in both compressed dialects; three independent readings agreeing on one value is the strongest cheap evidence a conversion can offer.`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 2. Convert $(10110111)_2$ to decimal by the weighted sum.`,
    steps: [
      String.raw`Take the places one at a time from the big end: the bits $1\,0\,1\,1\,0\,1\,1\,1$ sit on weights $128, 64, 32, 16, 8, 4, 2, 1$.`,
      String.raw`So, $(10110111)_2 = 1 \\cdot 128 + 0 \\cdot 64 + 1 \\cdot 32 + 1 \\cdot 16 + 0 \\cdot 8 + 1 \\cdot 4 + 1 \\cdot 2 + 1 \\cdot 1$.`,
      String.raw`Now collect the nonzero weights only: $128 + 32 + 16 + 4 + 2 + 1 = 183$.`,
      String.raw`Check by Horner's doubling: start at the leading $1$, then double-and-add across the row — $1 \\to 2 \\to 5 \\to 11 \\to 22 \\to 45 \\to 91 \\to 183$ — precisely the ladder's quotient column read upward, capped by the starting number.`,
      String.raw`Hence $(10110111)_2 = (183)_{10}$, the same endpoint Illustration 1 reached from the other direction.`,
    ],
    answer: String.raw`$(10110111)_2 = (183)_{10}$`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 3. Weigh a full register word: $(1101001011110101)_2$.`,
    steps: [
      String.raw`Take the sixteen bits in nibbles to keep the products few: $1101 \;|\; 0010 \;|\; 1111 \;|\; 0101$.`,
      String.raw`So, weigh each nibble at its hexadecimal place value: $1101$ is $13 \\times 4096 = 53248$; $0010$ is $2 \\times 256 = 512$; $1111$ is $15 \\times 16 = 240$; $0101$ is $5 \\times 1 = 5$.`,
      String.raw`Now add the four products: $53248 + 512 + 240 + 5 = 54005$.`,
      String.raw`Check by reading the same nibbles as hex digits $D, 2, F, 5$: $(D2F5)_{16}$ weighs $13 \\cdot 4096 + 2 \\cdot 256 + 15 \\cdot 16 + 5$ — the identical sum, digit for digit.`,
      String.raw`Check once more as octal triples, $1\;101\;001\;011\;110\;101$: grouped three bits at a time the word reads $(151365)_8$, and regrouping is pure bookkeeping — no bit is asked to change its value.`,
      String.raw`Hence $(1101001011110101)_2 = (54005)_{10} = (D2F5)_{16} = (151365)_8$: one value, three costumes, all fitting the same sixteen bits.`,
    ],
    answer: String.raw`$(1101001011110101)_2 = (54005)_{10} = (D2F5)_{16} = (151365)_8$`,
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'nibble',
        def: String.raw`four bits treated as one chunk, spanning places $2^3$ down to $2^0$; a nibble weighs $0$ through $15$, exactly the reach of one hexadecimal digit.`,
      },
      {
        term: "Horner's scheme",
        def: String.raw`evaluating a positional numeral left to right: start at the leading digit, then for each following digit multiply the running value by the base and add the digit — in binary, double-and-add.`,
      },
      {
        term: 'weighted sum',
        def: String.raw`clause two in action: the sum of digit times place value over every place — the definitive decimal reading of any base-$r$ numeral.`,
      },
      {
        term: 'check-back',
        def: String.raw`the standing policy of verifying a conversion by converting back through an independent route before trusting the result.`,
      },
    ],
  },
  {
    kind: 'para',
    text: String.raw`That habit — the check-back — is the culture of this section, and it is policy rather than arithmetic. Every conversion in this chapter, and every conversion you will ever run on a memory dump, a subnet mask, or a color code, earns trust by travelling back: a decimal-to-binary ladder is believed when the weighted sum returns the starting number, and a hexadecimal numeral is believed when its bits regroup to exactly the binary it claims to compress. The two directions are genuinely independent — the ladder looks only at parities and quotients, the weighted sum only at place values — so a mistake must be extraordinarily disciplined to survive both, and the common ones are not: transposed bits, dropped zeros, and the mirror-image remainder column of Figure 1 all die on the return trip. When a check-back disagrees, do not average the two answers and do not squint harder at the first one; rerun both from scratch, because one of them is wrong and you do not yet know which. The honest status of any conversion you have not checked back is a single word: unverified.`,
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      String.raw`Convert there and back: ladder one way, weigh the other, and demand the same numeral from both.`,
      String.raw`Check the digit inventory on sight: $9$ in binary, $8$ in octal, $G$ in hexadecimal — any of these means the work above them is already wrong.`,
      String.raw`Keep the pinned remainders; they are the evidence a doubtful check-back will be compared against.`,
      String.raw`Weigh a short word both chunked and unchunked when time allows: two layouts, one sum.`,
      String.raw`When a ladder and a weighing disagree, rerun both from scratch; never patch one to match the other.`,
    ],
  },
]

/**
 * part-dld13-a.ts — lesson 1.3 'Complements and Signed Representation', FIRST THIRD.
 * Seat agent DLD13-a (CS RUN 16 swarm). Content: spec sections 1-3:
 *   1 'Subtraction Without Subtracting'  2 'The Decimal Complements'  3 'Subtraction by Ten's Complement'
 * Self-contained: the one SVG builder used in this stretch (cf13FlowSvg) lives here.
 * Every number is pinned in pins-dld1.txt (seat 1.3) or one honest step from it.
 * Figure 1 of the lesson is the two-case decision diagram; Illustrations 1-5 number per lesson.
 */


/* ================================================================ */
/* FIGURE 1 — the two-case decision diagram for subtraction with    */
/* the r's complement: end carry -> discard, positive; no carry ->  */
/* complement the sum, negative. Runs the pinned decimal cases:     */
/* 8340 - 4520 (carry) and 4520 - 8340 (no carry).                  */
/* ================================================================ */
function cf13FlowSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const ok = '#059669'
  const bad = '#dc2626'
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const s: string[] = []
  s.push(`<svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg" font-family="${F}" role="img" aria-label="Decision diagram for subtraction with the r's complement. Start: form the sum of M and the r's complement of N. Decision: does the sum produce an end carry 1? Case A, end carry: discard the carry, the remaining digits are the answer and it is positive. Pinned run: 8340 minus 4520 becomes 8340 plus 5480 = 13820, discard the 1, answer 3820, check 8340 minus 3820 = 4520. Case B, no carry: the sum is the complement of the true answer, complement it and negate. Pinned run: 4520 minus 8340 becomes 4520 plus 1660 = 6180, then 10000 minus 6180 = 3820, attach the minus, answer minus 3820. Footer: the end carry settles the sign.">`)
  /* start box */
  s.push(`<rect x="280" y="16" width="240" height="46" rx="9" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<text x="400" y="35" font-size="12" fill="${ink}" text-anchor="middle" font-weight="bold">Form the sum</text>`)
  s.push(`<text x="400" y="53" font-size="13.5" fill="${accent}" text-anchor="middle" font-weight="bold">M + (r&#8319; &#8722; N)</text>`)
  /* arrow into the decision */
  s.push(`<line x1="400" y1="62" x2="400" y2="80" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<polygon points="395,78 405,78 400,88" fill="${muted}"/>`)
  /* decision diamond */
  s.push(`<polygon points="400,90 520,132 400,174 280,132" fill="${accent2}" fill-opacity="0.1" stroke="${accent2}" stroke-width="1.5"/>`)
  s.push(`<text x="400" y="127" font-size="12" fill="${ink}" text-anchor="middle">Does the sum produce</text>`)
  s.push(`<text x="400" y="143" font-size="12" fill="${ink}" text-anchor="middle">an end carry 1?</text>`)
  /* split: spine from the diamond's bottom tip to both case columns */
  s.push(`<line x1="400" y1="174" x2="400" y2="190" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<line x1="180" y1="190" x2="620" y2="190" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<line x1="180" y1="190" x2="180" y2="197" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<polygon points="175,197 185,197 180,205" fill="${muted}"/>`)
  s.push(`<line x1="620" y1="190" x2="620" y2="197" stroke="${muted}" stroke-width="1.5"/>`)
  s.push(`<polygon points="615,197 625,197 620,205" fill="${muted}"/>`)
  s.push(`<text x="180" y="183" font-size="11" fill="${muted}" text-anchor="middle">Yes — an end carry 1 appears</text>`)
  s.push(`<text x="620" y="183" font-size="11" fill="${muted}" text-anchor="middle">No — no end carry</text>`)
  /* Case A — end carry (success) */
  s.push(`<rect x="40" y="206" width="280" height="192" rx="9" fill="${ok}" fill-opacity="0.1" stroke="${ok}" stroke-width="1.5"/>`)
  s.push(`<text x="180" y="230" font-size="12" fill="${ok}" text-anchor="middle" font-weight="bold">CASE A — END CARRY</text>`)
  s.push(`<text x="180" y="252" font-size="11.5" fill="${ink}" text-anchor="middle">Discard the end carry 1;</text>`)
  s.push(`<text x="180" y="268" font-size="11.5" fill="${ink}" text-anchor="middle">the remaining digits are the</text>`)
  s.push(`<text x="180" y="284" font-size="11.5" fill="${ink}" text-anchor="middle">answer — and it is positive.</text>`)
  s.push(`<line x1="60" y1="300" x2="300" y2="300" stroke="${ok}" stroke-opacity="0.35" stroke-width="1"/>`)
  s.push(`<text x="180" y="322" font-size="12.5" fill="${ink}" text-anchor="middle" font-weight="bold">8340 − 4520</text>`)
  s.push(`<text x="180" y="340" font-size="11.5" fill="${muted}" text-anchor="middle">8340 + 5480 = 13820</text>`)
  s.push(`<text x="180" y="358" font-size="11.5" fill="${ok}" text-anchor="middle">discard the 1 → 3820</text>`)
  s.push(`<text x="180" y="378" font-size="11" fill="${muted}" text-anchor="middle">check: 8340 − 3820 = 4520</text>`)
  /* Case B — no carry (danger) */
  s.push(`<rect x="480" y="206" width="280" height="192" rx="9" fill="${bad}" fill-opacity="0.1" stroke="${bad}" stroke-width="1.5"/>`)
  s.push(`<text x="620" y="230" font-size="12" fill="${bad}" text-anchor="middle" font-weight="bold">CASE B — NO CARRY</text>`)
  s.push(`<text x="620" y="252" font-size="11.5" fill="${ink}" text-anchor="middle">The sum is the complement</text>`)
  s.push(`<text x="620" y="268" font-size="11.5" fill="${ink}" text-anchor="middle">of the true answer:</text>`)
  s.push(`<text x="620" y="284" font-size="11.5" fill="${ink}" text-anchor="middle">complement it — and negate.</text>`)
  s.push(`<line x1="500" y1="300" x2="740" y2="300" stroke="${bad}" stroke-opacity="0.35" stroke-width="1"/>`)
  s.push(`<text x="620" y="322" font-size="12.5" fill="${ink}" text-anchor="middle" font-weight="bold">4520 − 8340</text>`)
  s.push(`<text x="620" y="340" font-size="11.5" fill="${muted}" text-anchor="middle">4520 + 1660 = 6180</text>`)
  s.push(`<text x="620" y="358" font-size="11.5" fill="${bad}" text-anchor="middle">10000 − 6180 = 3820</text>`)
  s.push(`<text x="620" y="378" font-size="11.5" fill="${bad}" text-anchor="middle" font-weight="bold">attach the minus: −3820</text>`)
  /* footer */
  s.push(`<text x="400" y="422" font-size="11.5" fill="${muted}" text-anchor="middle">The end carry settles the sign: carry out → discard it, answer positive; no carry → complement the sum, answer negative.</text>`)
  s.push('</svg>')
  return s.join('')
}

/* ================================================================ */
/* BLOCKS — spec sections 1-3 (first third of the lesson)           */
/* ================================================================ */
export const blocks13a: Block[] = [
  /* ---------------- 1. Subtraction Without Subtracting ---------------- */
  { kind: 'heading', text: 'Subtraction Without Subtracting' },
  { kind: 'para', text: "Subtraction looks like a second operation, and for a human on paper it is one: borrow, cross out, carry the debt leftward. For a machine, though, every second operation is a second circuit - and a subtracting circuit is not a small cousin of the adding one, because a borrow is a debt that can ripple across the whole word and must be detected, delayed and settled. So the designers priced the problem honestly and found a better deal: if numbers live in a fixed frame of $n$ digits, then each number $N$ has a partner, called its **complement**, with the property that $N$ plus its partner lands exactly on a clean boundary of the frame - and once that partner can be produced cheaply, $M - N$ becomes $M$ plus the partner of $N$, and the subtractor is never built at all. Mechanical calculators were doing this generations before electronics, with geared wheels that held nines' complements; the electronic machine inherited the trick and made it the spine of its arithmetic. This lesson builds the trick from the ground up: first in decimal, where you can check every digit by hand, then in binary, where real machines actually live." },
  { kind: 'terms', items: [
    { term: 'complement', def: "the amount that must be added to a number $N$ to land exactly on a chosen reference - in this lesson, a power of the radix such as $10^4 = 10000$." },
    { term: "radix complement (r's complement)", def: "for an $n$-digit number $N$ in base $r$: the value $r^n - N$. In decimal this is the 10's complement; in binary, the 2's complement." },
    { term: "diminished radix complement ((r-1)'s complement)", def: "the value $r^n - 1 - N$ - one less than the radix complement's reference. In decimal, the 9's complement; in binary, the 1's complement." },
    { term: 'end carry', def: "the carry that escapes past the most significant digit when an addition overflows the $n$-digit frame. In complement subtraction its presence or absence IS the sign of the answer." },
  ] },
  { kind: 'callout', tone: 'definition', title: "Definition — the r's complement", text: "For an unsigned $n$-digit number $N$ in base $r$, the **$r$'s complement** (the **radix complement**) is said to be $r^n - N$: the amount that completes $N$ to the next power of the radix. Symbolically, in a 4-digit decimal frame the radix is $r = 10$ and the reference is $10^4 = 10000$, so the 10's complement of $(5470)_{10}$ is $10000 - 5470 = 4530$ - and indeed $5470 + 4530 = 10000$ exactly." },
  { kind: 'callout', tone: 'definition', title: "Definition — the (r-1)'s complement", text: "For the same $N$, the **$(r-1)$'s complement** (the **diminished radix complement**) is said to be $r^n - 1 - N$: one less than the radix reference. Its practical virtue is that $r^n - 1$ is a string of $n$ digits each equal to $r - 1$ - in a 4-digit decimal frame, $9999$ - so the subtraction never borrows: each digit is complemented on its own. The 9's complement of $(5470)_{10}$ is $9999 - 5470 = 4529$, digit by digit: $5$ becomes $4$, $4$ becomes $5$, $7$ becomes $2$, $0$ becomes $9$." },
  { kind: 'formula', name: "The r's complement", latex: 'r^n - N', note: "The radix complement: subtract $N$ from the next power of the radix, in the same $n$-digit frame. Decimal, 4 digits: $10^4 - 5470 = 4530$." },
  { kind: 'formula', name: "The (r-1)'s complement", latex: 'r^n - 1 - N', note: "The diminished radix complement: subtract $N$ from a string of nines - digit-wise, no borrows. Decimal, 4 digits: $9999 - 5470 = 4529$." },
  { kind: 'para', text: "The names now fall out by dialect, because the definition follows the radix $r$ and every base owns a pair: in binary the 1's and 2's complements, in octal the 7's and 8's, in decimal the 9's and 10's, in hexadecimal the 15's and 16's - one definition, four costumes, and the machine will eventually wear only the binary one. Why keep two complements when the subtraction trick needs only the radix one? Because they divide the labour. The diminished complement is the cheap one: no borrows anywhere, just $n$ independent digit flips - the kind of work a circuit does in parallel without thinking. The radix complement is the useful one, but by the identity you are about to verify it is only the cheap one plus a single increment of $1$ in the least significant position. That one-step bridge is the engine of everything this lesson computes, and in binary it compresses even further: flip every bit, add one." },
  { kind: 'derivation', title: 'The two complements differ by exactly one', statement: "Take the same $n$-digit number $N$ in base $r$ and subtract the diminished complement from the radix complement. The pinned decimal case to check at the end is $N = 5470$ in a 4-digit frame.", steps: [
    { label: 'Write the difference of the two definitions', formula: '(r^n - N) - (r^n - 1 - N)', explanation: "The radix complement minus the diminished radix complement, both taken over the same frame of $n$ digits." },
    { label: 'Expand and cancel', formula: 'r^n - N - r^n + 1 + N = 1', explanation: "The $r^n$ terms cancel, the $N$ terms cancel, and only the constant $+1$ survives. No property of $N$ was ever used - the identity is universal." },
    { label: 'Read the bridge', formula: 'r^n - N = (r^n - 1 - N) + 1', explanation: "The radix complement is the diminished complement plus one unit in the least significant digit position - an increment, not a new subtraction." },
    { label: 'Check on the pinned decimal', formula: '4529 + 1 = 4530', explanation: "For $N = 5470$: the 9's complement is $4529$ and the 10's complement is $4530$ - exactly one apart, as promised." },
  ], result: "For any $n$-digit $N$ in base $r$, the two complements differ by exactly $1$: the $r$'s complement is the $(r-1)$'s complement plus one in the last position. For $(5470)_{10}$: $4529 + 1 = 4530$." },
  { kind: 'table', caption: 'One definition, four dialects: the complement names follow the radix, never the machine.', head: ['Base $r$', "Diminished: the $(r-1)$'s complement", "Radix: the $r$'s complement"], rows: [
    ['$r = 2$ (binary)', "1's complement", "2's complement"],
    ['$r = 8$ (octal)', "7's complement", "8's complement"],
    ['$r = 10$ (decimal)', "9's complement", "10's complement"],
    ['$r = 16$ (hexadecimal)', "15's complement", "16's complement"],
  ] },

  /* ---------------- 2. The Decimal Complements ---------------- */
  { kind: 'heading', text: 'The Decimal Complements' },
  { kind: 'para', text: "Work the definition until it is reflex, because every subtraction later in this lesson stands on it. To take the 10's complement of a 4-digit number, subtract it from $10^4 = 10000$ - and notice the shape of the answer: $5470$ becomes $4530$, still four digits, still inside the frame, because you subtracted from a power of ten and the result sits below that power. The 9's complement is the digit-wise shadow of the same move: subtract from $9999$, which cannot borrow, so each digit answers on its own - and the derivation above says the 10's complement is that shadow plus one. Two habits are worth drilling now. First, keep the leading zeros: the 10's complement of $0025$ is $9975$, four digits, not $975$. Second, always state the frame - 'the 10's complement of 5470' means nothing until you have said four digits, against $10^4$." },
  { kind: 'example', title: "Illustration 1. The 10's complement of $(5470)_{10}$: complete to the next power of ten.", steps: [
    'Take the frame: $N = (5470)_{10}$ has $n = 4$ integer digits, so the radix reference is $10^4 = 10000$.',
    'So, apply the definition: $10^4 - 5470 = 10000 - 5470 = 4530$.',
    'Check by completing back: $5470 + 4530 = 10000$ exactly - the pair fills the frame with nothing left over.',
    "Hence the 10's complement of $(5470)_{10}$ is $(4530)_{10}$ - the same length as $N$, ready to be added by any 4-digit adder.",
  ], answer: "The 10's complement of $(5470)_{10}$ is $(4530)_{10}$." },
  { kind: 'example', title: "Illustration 2. The 9's complement of the same $(5470)_{10}$: complement every digit from 9.", steps: [
    'Take the diminished reference: $10^4 - 1 = 9999$, a string of four nines.',
    'So, subtract digit-wise, with no borrows anywhere: $9999 - 5470 = 4529$.',
    'Now, read the digits as independent partners: $5$ becomes $4$, $4$ becomes $5$, $7$ becomes $2$, $0$ becomes $9$ - the answer $4529$ falls out digit by digit.',
    "Check the bridge from the derivation: $4529 + 1 = 4530$, exactly the 10's complement of Illustration 1.",
    "Hence the 9's complement of $(5470)_{10}$ is $(4529)_{10}$, and the expensive complement is the cheap one plus $1$ in the last position.",
  ], answer: "The 9's complement of $(5470)_{10}$ is $(4529)_{10}$; the 10's complement follows as $4530$." },
  { kind: 'para', text: "Fractions do not disturb the machinery - they only discipline the bookkeeping. When a decimal number carries digits after the point, the exponent $n$ counts ONLY the integer digits: the frame is the next power of ten above the whole-number part, and the fractional tail rides along through the subtraction untouched. So for $(725.30)_{10}$ the frame is $10^3 = 1000$, not $10^5$, and the 10's complement is $1000.00 - 725.30$. The digit-wise shortcut also survives, with one honest amendment: complement every digit from 9 INCLUDING the fractional ones, then add one unit in the LEAST SIGNIFICANT position - which for two fractional digits means the hundredths column, $+0.01$, not $+1$. Get the position of that $+1$ wrong and the shortcut quietly produces a wrong answer, so say the frame out loud every time." },
  { kind: 'example', title: "Illustration 3. A fractional number: the 10's complement of $(725.30)_{10}$.", steps: [
    'Take the frame: the integer part $725$ has $n = 3$ digits, so the reference is $10^3 = 1000$, and the fraction rides along.',
    'So, apply the definition directly: $10^3 - 725.30 = 1000.00 - 725.30 = 274.70$.',
    'Now, confirm by the digit-wise route: complement every digit from 9, $999.99 - 725.30 = 274.69$, then add one unit in the hundredths position: $274.69 + 0.01 = 274.70$.',
    'Check by completing back: $725.30 + 274.70 = 1000.00$ exactly.',
    "Hence the 10's complement of $(725.30)_{10}$ is $(274.70)_{10}$ - the definition needed no new machinery, only an honest count of the integer digits.",
  ], answer: "The 10's complement of $(725.30)_{10}$ is $(274.70)_{10}$." },
  { kind: 'table', caption: 'The two decimal complements of the three numbers this lesson subtracts with.', head: ['$N$', "9's complement: $9999 - N$", "10's complement: $10000 - N$", 'where this lesson uses it'], rows: [
    ['5470', '4529', '4530', 'the pinned pair of this section'],
    ['4520', '5479', '5480', 'added to 8340 in Illustration 4'],
    ['8340', '1659', '1660', 'added to 4520 in Illustration 5'],
  ] },

  /* ---------------- 3. Subtraction by Ten's Complement ---------------- */
  { kind: 'heading', text: "Subtraction by Ten's Complement" },
  { kind: 'para', text: "Now assemble the machine. To compute $M - N$ in an $n$-digit frame, the machine never compares $M$ with $N$, never borrows, never subtracts: it forms $M + (10^n - N)$ - one complementation and one addition. The sum then falls into exactly one of two cases, and a single wire, the **end carry** out of the most significant digit, tells the machine which. If the end carry $1$ appears, the frame overflowed: the machine discards the carry and reads the remaining $n$ digits as the answer, which is positive. If no end carry appears, the sum stayed inside the frame - which can only happen when $M < N$ - and then the sum is not the answer but the 10's complement OF the answer: the machine complements it once more and attaches a minus sign. Both cases run on the same adder, in the same number of steps, with no branch except 'is there voltage on the carry wire?'." },
  { kind: 'para', text: "One line of algebra earns both cases. Write the machine's sum and regroup it: $M + (10^n - N) = 10^n + (M - N)$. The machine has secretly added an extra $10^n$ to whatever the true difference is. If $M \\ge N$, the true difference is a non-negative quantity below $10^n$, so the sum spills across the frame as $10^n + (M - N)$ - the spill IS the end carry, and discarding it removes exactly the $10^n$ the machine slipped in, leaving the honest difference. If $M < N$, the regrouped form is $10^n - (N - M)$: a quantity strictly between $0$ and $10^n$, which is precisely the definition of the 10's complement of the magnitude $N - M$ - so no carry rises, and complementing the sum hands back $N - M$, ready to be signed negative. Even the tie works: $4520 - 4520$ becomes $4520 + 5480 = 10000$, the carry appears, and the discarded remainder reads $0000$ - zero, honestly signed positive." },
  { kind: 'equation', latex: 'M + (10^n - N) = 10^n + (M - N) \\tag{1}', note: "The whole method in one line: adding the complement secretly adds an extra $10^n$ to the true difference. If $M \\ge N$ the extra walks out the front as the end carry; if $M < N$ it stays behind as the complement of the magnitude." },
  { kind: 'formula', name: "Subtraction with the r's complement", latex: 'M - N = M + (r^n - N)', note: "One complement, one addition, one wire. End carry → discard it, answer positive; no carry → answer is $-(r^n - \\text{sum})$, negative." },
  { kind: 'figure', caption: "Figure 1. The two-case decision diagram for subtraction with the $r$'s complement. Compute the sum $M + (r^n - N)$: an end carry out of the top digit means discard the carry and read the answer as positive - 8340 − 4520 becomes 8340 + 5480 = 13820, discard the 1, answer 3820; no carry means the sum is the complement of the answer - 4520 − 8340 becomes 4520 + 1660 = 6180, complement back to 10000 − 6180 = 3820, and attach the minus: −3820.", svg: cf13FlowSvg() },
  { kind: 'algorithm', title: "The 10's-complement subtraction procedure", lines: [
    { code: 'input: M, N - decimals framed in n digits (pad the shorter with leading zeros)', note: 'one common frame for both operands is what makes the reference $10^n$ well-defined' },
    { code: "C <- 10^n - N        -- the 10's complement of the subtrahend", note: "digit-wise 9's plus 1 in the last position, or one subtraction from $10^n$" },
    { code: 'S <- M + C           -- ONE addition; watch the carry out of digit n', note: 'the machine adds exactly as it adds anything else - no borrow logic exists' },
    { code: 'if S >= 10^n: answer = S - 10^n   (positive)', note: 'end carry 1 appeared: throwing the carry away removes the extra $10^n$' },
    { code: 'if S < 10^n:  answer = -(10^n - S) (negative)', note: 'no carry: the sum is itself a complement - complement it back and sign it negative' },
    { code: 'output: sign and magnitude of M - N', note: 'the comparison of M with N was never performed - the end carry decided everything' },
  ], note: 'Two complements, one addition, one test of a single wire - and the same procedure, word for word, will run binary subtraction later in this lesson with $2^n$ in place of $10^n$.' },
  { kind: 'example', title: 'Illustration 4. Subtraction that overflows: compute $8340 - 4520$ without subtracting.', steps: [
    'Take the frame: $M = 8340$ and $N = 4520$, both 4-digit decimals, so $n = 4$ and the reference is $10^4 = 10000$.',
    "So, complement the subtrahend: $10^4 - 4520 = 10000 - 4520 = 5480$ - Illustration 1's recipe on a new number.",
    'Now, add instead of subtracting: $8340 + 5480 = 13820$ - five digits, the frame overflowed, an end carry $1$ rises out of the top.',
    'Check the case rule: an end carry means the answer is positive - discard the carry and read the remaining four digits.',
    'Hence $8340 - 4520 = 3820$, computed with one complement and one addition - and the paper check agrees: $8340 - 3820 = 4520$.',
  ], answer: '$8340 - 4520 = 3820$ (end carry discarded, answer positive).' },
  { kind: 'example', title: 'Illustration 5. Subtraction that goes under: compute $4520 - 8340$ without subtracting.', steps: [
    'Take the same frame, $n = 4$, but now the smaller number sits first: $M = 4520$, $N = 8340$. No comparison is made - the machine just proceeds.',
    'So, complement the subtrahend: $10^4 - 8340 = 10000 - 8340 = 1660$.',
    'Now, add: $4520 + 1660 = 6180$ - four digits only, no end carry anywhere.',
    'Check the case rule: no carry means the sum is itself a complement - complement it back, $10000 - 6180 = 3820$, and attach the minus sign.',
    'Hence $4520 - 8340 = -3820$, and notice the symmetry with Illustration 4: the same magnitude $3820$, the opposite sign - only the carry wire knew the difference.',
  ], answer: '$4520 - 8340 = -3820$ (no end carry: complement the sum and negate).' },
  { kind: 'callout', tone: 'insight', title: 'The end carry is a sign bit the adder computes for free', text: "In everyday arithmetic the sign of $M - N$ is decided by a comparison: which number is bigger? The complement method deletes that comparison entirely. The sign is read off the carry wire out of the most significant digit - a piece of information the adder was already producing and usually throwing away. This is the first appearance of a pattern that runs the whole shelf: later in this lesson the same wire decides the signs inside every signed binary integer of real machines, and on the Computer Organization doorstep it grows into the machine's overflow logic. Watch it whenever an adder works - the leftover carry is never just leftover." },
  { kind: 'callout', tone: 'warn', title: 'Two slips that cost marks', text: "**Slip one: no carry, forgotten re-complement.** When no end carry appears, the sum is the complement of the answer, not the answer - reporting $6180$ for $4520 - 8340$ instead of $-3820$ is the classic error. **Slip two: wrong frame.** The complement must be taken against the same digit count as the operands: the 10's complement of $4520$ is $5480$ in a 4-digit frame, against $10^4$ - the whole method quietly assumes it. And keep the end carry out of the report: the answer to $8340 - 4520$ is $3820$, not $13820$. One habit cures all three: state the frame, add once, then obey the carry rule." },
]

// PATHS OK — /home/z/my-project/docs/research/dld-ch01-wip/part-dld13-a.ts | svg builder: cf13FlowSvg (Figure 1) | export: blocks13a (spec sections 1-3 of 8, Illustrations 1-5) | word estimate: ~2,600 (seat floor 7,500 spread over parts a+b+c)


// ------------------------------------------------------------------
// Seat 1.4 — part a: SVG builders + FIRST THIRD of the lesson blocks
// ------------------------------------------------------------------

/**
 * Figure 1 — the IEEE 754 single-precision 32-bit field map (1/8/23),
 * with witness 0.15625's bits 0 01111100 01000000000000000000000
 * (hex 0x3E200000) filled in.
 */
function cf14FieldMapSvg(): string {
  const bits = '00111110001000000000000000000000'
  const cellW = 20
  const cellH = 34
  const x0 = 30
  const y0 = 46
  const groups = [
    { from: 0, to: 0, color: '#dc2626', name: 'sign', sub: '(1 bit)' },
    { from: 1, to: 8, color: '#2563eb', name: 'exponent', sub: '(8 bits, bias 127)' },
    { from: 9, to: 31, color: '#059669', name: 'fraction', sub: '(23 bits, hidden leading 1)' },
  ]
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 258" role="img" aria-label="IEEE 754 single field map: sign 0, exponent 01111100 (124), fraction 01000000000000000000000, hex 0x3E200000, value 0.15625">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">IEEE 754 single: 32 bits = 1 sign + 8 exponent + 23 fraction</text>'
  )
  for (const g of groups) {
    const gx = x0 + g.from * cellW
    const gw = (g.to - g.from + 1) * cellW
    const cx = gx + gw / 2
    parts.push(`<rect x="${gx}" y="${y0}" width="${gw}" height="${cellH}" fill="${g.color}" fill-opacity="0.14"/>`)
    parts.push(`<text x="${cx}" y="38" text-anchor="middle" font-size="11" font-weight="bold" fill="${g.color}">${g.name}</text>`)
    parts.push(`<text x="${cx}" y="110" text-anchor="middle" font-size="11" fill="#64748b">${g.sub}</text>`)
  }
  for (let i = 0; i < 32; i++) {
    const x = x0 + i * cellW
    parts.push(`<rect x="${x}" y="${y0}" width="${cellW}" height="${cellH}" fill="none" stroke="#1e293b" stroke-opacity="0.35"/>`)
    parts.push(`<text x="${x + 10}" y="${y0 + 22}" text-anchor="middle" font-size="13" fill="#1e293b">${bits[i]}</text>`)
  }
  const posLabels: [number, string][] = [
    [0, '31'],
    [1, '30'],
    [8, '23'],
    [9, '22'],
    [31, '0'],
  ]
  for (const [i, t] of posLabels) {
    parts.push(`<text x="${x0 + i * cellW + 10}" y="94" text-anchor="middle" font-size="10" fill="#64748b">${t}</text>`)
  }
  const nibY = 124
  const nibH = 40
  for (let j = 0; j < 8; j++) {
    const nx = x0 + j * 80
    const nib = bits.slice(j * 4, j * 4 + 4)
    const hex = parseInt(nib, 16).toString(16).toUpperCase()
    parts.push(`<rect x="${nx}" y="${nibY}" width="80" height="${nibH}" fill="#2563eb" fill-opacity="0.06" stroke="#2563eb" stroke-opacity="0.45"/>`)
    parts.push(`<text x="${nx + 40}" y="${nibY + 14}" text-anchor="middle" font-size="10" fill="#64748b">${nib}</text>`)
    parts.push(`<text x="${nx + 40}" y="${nibY + 32}" text-anchor="middle" font-size="14" font-weight="bold" fill="#2563eb">${hex}</text>`)
  }
  parts.push('<text x="350" y="188" text-anchor="middle" font-size="14" font-weight="bold" fill="#2563eb">→ hex 0x3E200000</text>')
  parts.push(
    '<text x="350" y="206" text-anchor="middle" font-size="12" fill="#64748b">value 0.15625 = 1.01 × 2⁻³ · exponent field 124 = 127 + (-3) · fraction 01 then 21 zeros</text>'
  )
  const chips = [
    { x: 30, w: 130, color: '#dc2626', label: 's = 0 · positive' },
    { x: 172, w: 300, color: '#2563eb', label: 'e = 01111100 = 124 = 127 + (-3)' },
    { x: 484, w: 186, color: '#059669', label: 'f = 01 then 21 zeros' },
  ]
  for (const c of chips) {
    parts.push(`<rect x="${c.x}" y="218" width="${c.w}" height="26" rx="6" fill="${c.color}" fill-opacity="0.08" stroke="${c.color}" stroke-opacity="0.5"/>`)
    parts.push(`<text x="${c.x + c.w / 2}" y="235" text-anchor="middle" font-size="12" fill="${c.color}">${c.label}</text>`)
  }
  parts.push('</svg>')
  return parts.join('')
}

/**
 * Figure 2 — the encoding pipeline for -110.75:
 * decimal → binary 1101110.11 → normalize 1.10111011 × 2^6
 * → fields → hex 0xC2DD8000.
 */
function cf14PipelineSvg(): string {
  const rows = [
    {
      tag: 'DECIMAL',
      color: '#7c3aed',
      main: '-110.75',
      sub: 'witness 2 — the sign rides separately; convert only the magnitude 110.75',
    },
    {
      tag: 'BINARY',
      color: '#2563eb',
      main: '1101110.11',
      sub: '110 = 1101110 (64+32+8+4+2) and 0.75 = 0.11, so 110.75 = 1101110.11',
    },
    {
      tag: 'NORMALIZE',
      color: '#059669',
      main: '1.10111011 × 2⁶',
      sub: 'slide the point 6 places left: exactly one 1 stays in front of it',
    },
    {
      tag: 'FIELDS',
      color: '#d97706',
      main: 's = 1 · e = 10000101 (133 = 6 + 127) · f = 10111011 + 15 zeros',
      sub: 'fraction field 10111011000000000000000 — the leading 1 is hidden, never stored',
    },
    {
      tag: 'HEX',
      color: '#1e293b',
      main: '0xC2DD8000',
      sub: 'bits 11000010110111011000000000000000 → 1100 0010 1101 1101 1000 0000 0000 0000',
    },
  ]
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 338" role="img" aria-label="Encoding pipeline for -110.75: decimal, binary 1101110.11, normalize to 1.10111011 times 2⁶, fields s=1 e=10000101 f=10111011 plus zeros, hex 0xC2DD8000">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Encoding -110.75 into an IEEE 754 single: five stations to 0xC2DD8000</text>'
  )
  const rx = 24
  const rw = 652
  const rh = 44
  const ys = [36, 96, 156, 216, 276]
  rows.forEach((r, k) => {
    const y = ys[k]
    parts.push(`<rect x="${rx}" y="${y}" width="${rw}" height="${rh}" rx="8" fill="${r.color}" fill-opacity="0.06" stroke="${r.color}" stroke-opacity="0.35"/>`)
    parts.push(`<rect x="${rx + 12}" y="${y + 11}" width="96" height="22" rx="6" fill="${r.color}" fill-opacity="0.14"/>`)
    parts.push(`<text x="${rx + 60}" y="${y + 26}" text-anchor="middle" font-size="11" font-weight="bold" fill="${r.color}">${r.tag}</text>`)
    parts.push(`<text x="${rx + 124}" y="${y + 19}" font-size="13" font-weight="bold" fill="#1e293b">${r.main}</text>`)
    parts.push(`<text x="${rx + 124}" y="${y + 35}" font-size="11" fill="#64748b">${r.sub}</text>`)
    if (k < rows.length - 1) {
      const y1 = y + rh
      parts.push(`<line x1="350" y1="${y1 + 3}" x2="350" y2="${y1 + 9}" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<polygon points="346,${y1 + 9} 354,${y1 + 9} 350,${y1 + 15}" fill="#64748b"/>`)
    }
  })
  parts.push('</svg>')
  return parts.join('')
}

export const blocks14a: Block[] = [
  { kind: 'heading', text: 'Why Fixed Point Runs Out' },
  {
    kind: 'para',
    text: 'Seat 1.3 closed on a limitation worth restating slowly, because this whole lesson is the repair. A 16-bit two\'s-complement integer has exactly $2^{16} = 65{,}536$ patterns, and the signed reading spends them on the window from $-32{,}768$ to $+32{,}767$: every integer inside it, and *nothing* outside it. The trouble is not the window\'s size but its shape. A sensor reading of $0.15625$ volts falls between two adjacent integers, so the honest 16-bit answer is 0 — the format cannot begin to express it, even though it costs no more digits than 1 does. Widening the wire only pushes the cliff outward without changing its shape: 32 bits buy $2^{32} = 4{,}294{,}967{,}296$ patterns, a bigger window with precisely the same two failure modes — magnitudes too large to reach, and fractions too fine to land on. Fixed point, in other words, spends every pattern on one rigid grid, and reality refuses to live on any single grid: the quantities computing actually handles span tens of orders of magnitude, and no plausible wire width can tile that span with unit steps.',
  },
  {
    kind: 'para',
    text: 'Scientific notation met the same crisis on paper and solved it with a division of labor, and the division is exactly what we copy. To write numbers across huge scales we do not widen the page; we keep a short *significand* — one nonzero digit, then a few meaningful digits after it — and carry the scale once, in a *shared exponent*: $65{,}536$ becomes $6.5536 \\times 10^{4}$, and $0.15625$ becomes $1.5625 \\times 10^{-1}$. The significand holds the *precision*, the exponent holds the *reach*, and each is sized to its own job. The binary version of the same bargain is the definition this lesson unpacks: keep the significand in $[1, 2)$ — always $1.\\text{something}$, because in binary every nonzero number\'s leading digit is a 1 — and let one exponent $E$ place the binary point: $1.f \\times 2^{E}$. Three ingredients now name a number: a sign, a scale, and a string of fractional digits. The scale is stored once per number instead of once per digit position, which is where the reach comes from; precision becomes *relative* to the magnitude instead of absolute, which is the price we pay. And because the point\'s position now rides on $E$ rather than on the wire, it is no longer nailed down — it floats.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — floating-point representation',
    text: '**Floating-point representation** encodes a real number as three fields: a sign bit $s$, a biased exponent field $e$, and a fraction field $f$, decoded as $(-1)^{s} \\times 1.f \\times 2^{\\,e-\\text{bias}}$. The stored exponent positions the binary point at run time, so the point is not fixed by the format — it *floats* with the exponent, and that is where the name comes from. Contrast fixed point (seat 1.3\'s two\'s complement), where the point is implied to sit after the last bit of the wire: every pattern is a multiple of the same least weight $2^{0}$, and the scale never moves. Floating point trades that uniform grid for a sliding one: constant relative precision and enormous reach, at the cost of honest gaps between neighboring representable values — gaps this lesson measures later.',
  },

  { kind: 'heading', text: 'The IEEE 754 Single: Three Fields' },
  {
    kind: 'para',
    text: 'The IEEE 754 *single precision* format spends its 32 bits on exactly the three ingredients the analogy promised, and the split is worth knowing on sight. Bit 31 carries the sign $s$: one bit, $0$ for positive, $1$ for negative — the minus sign no longer takes part in any complement arithmetic, a clean break from seat 1.3. Bits 30 down through 23 carry the 8-bit exponent field $e$, stored *biased*: the format adds 127 to the true exponent before filing it, so a true exponent of $E = 0$ is stored as $e = 127$ and the field can be handled as a plain unsigned byte. Bits 22 down through 0 carry the 23 fraction bits: the digits of $f$, meaning everything after the point of $1.f$ — and only those digits, because the leading 1 is the same in every normalized nonzero number, and the format simply declines to store it. That hidden leading 1 is the format\'s quiet bargain: 23 stored bits deliver 24 bits of significand precision, roughly $24 \\times 0.301030 \\approx 7.2$ decimal digits — every one earned, none wasted on a digit the format already knows. Read the fraction field by place value: bit 22 holds the $2^{-1}$ place (halves), bit 21 the $2^{-2}$ place (quarters), and bit 0 holds the $2^{-23}$ place.',
  },
  {
    kind: 'equation',
    latex: '(-1)^{s} \\times 1.f \\times 2^{\\,e-127}',
    note: 'The value of every normal single-precision pattern: $s$ is bit 31, $e$ is the unsigned 8-bit field of bits 30–23, and $f$ collects the 23 fraction bits of bits 22–0; the leading 1 of $1.f$ is implicit.',
  },
  {
    kind: 'para',
    text: 'The equation assembles the fields into a value, and two pinned anchors show it reading in both directions. The stored pattern 0x3F800000 — bits 00111111100000000000000000000000 — decodes as sign $s = 0$, exponent field $e = 01111111_2 = 127$, fraction all zeros: the value is $+1.0 \\times 2^{127-127} = 1.0$, exactly as pinned. The pattern 0xBFC00000 — bits 10111111110000000000000000000000 — differs only by a sign bit and one fraction bit: $s = 1$, the same $e = 127$, fraction 10000000000000000000000, and the value reads $-1.1_2 \\times 2^{0} = -1.5$. Notice what the bias bought: with the field stored as $e = E + 127$, a bigger stored field always means a bigger true exponent, so an ordinary unsigned integer comparison on the $(e, f)$ pair sorts positive floats by magnitude — hardware leans on this constantly. The two extreme field values 0 and 255 are reserved for special duties, so ordinary exponents live inside what remains; the full census of edges, and the asymmetry warning that travels with it, is the next section\'s business.',
  },
  {
    kind: 'formula',
    name: 'IEEE 754 single — decode',
    latex: '\\text{value} \\;=\\; (-1)^{s}\\,(1.f) \\times 2^{\\,e-127}, \\qquad e \\;=\\; E + 127',
    note: 'Recall cold: $E$ is the true exponent, 127 is the single-precision bias, and $f$ holds only the digits after the binary point — the leading 1 is implicit and free.',
  },
  {
    kind: 'figure',
    caption:
      'Figure 1. The 32-bit field map of an IEEE 754 single — 1 sign bit, 8 exponent bits, 23 fraction bits — with the witness 0.15625 encoded in place: sign 0, exponent field 01111100 (= 124 = 127 - 3), fraction 01000000000000000000000, hex 0x3E200000.',
    svg: cf14FieldMapSvg(),
  },

  { kind: 'heading', text: 'Encoding by Hand: Two Witnesses' },
  {
    kind: 'para',
    text: 'Encoding by hand is a five-station pipeline, and it rewards being run mechanically, the same order every time: decimal in, hex out. Station one splits the sign from the magnitude. Station two converts the magnitude to binary — the integer part by the division ladder of seat 1.2, the fractional part by the doubling method of seat 1.2. Station three normalizes: slide the binary point until exactly one 1 sits in front of it, and count how far it travelled; that distance, with its sign, is the true exponent $E$. Station four splits the fields: store $E + 127$ into the exponent field, and copy the digits after the point into the fraction field, padding with zeros on the right until 23 bits are filled. Station five regroups all 32 bits into fours and reads off the hex. Figure 2 runs the whole pipeline on our second witness, $-110.75$; figure 1 has already shown you the destination field map for the first witness, $0.15625$. The pipeline is also the decoder run backwards, which is why the rest of this lesson keeps returning to it.',
  },
  {
    kind: 'figure',
    caption:
      'Figure 2. The encoding pipeline for -110.75: decimal -110.75 → binary 1101110.11 → normalized 1.10111011 × 2⁶ → fields s = 1, e = 10000101 (133 = 6 + 127), f = 10111011 plus zeros → hex 0xC2DD8000.',
    svg: cf14PipelineSvg(),
  },
  {
    kind: 'para',
    text: 'The two witnesses were chosen to stress opposite ends of the format\'s plumbing. $0.15625$ sits below 1, so its exponent is negative — $E = -3$ — and the bias must rescue it into an unsigned field; it is also exactly representable in five fractional bits, so nothing rounds. $-110.75$ sits far above 1, forces the sign bit on, and needs eight stored fraction digits. As you follow the work, watch three things. First, the fraction field is padded on the *right*: trailing zeros, never leading ones, because the exponent has already paid for the point\'s position — a leading 1 in the fraction field would double-count it. Second, the leading 1 of the normalized form never enters storage; writing it in is the classic beginner\'s error and silently shifts every weight that follows. Third, the hex string reads the *full* 32-bit pattern in four-bit groups, sign bit included; the field boundaries at bits 30 and 22 almost never coincide with nibble edges, which is why the map of figure 1 earns its keep.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Encode 0.15625 into IEEE 754 single precision',
    steps: [
      'Take the decimal value into binary with seat 1.2\'s doubling method: $0.15625 \\to 0.3125 \\to 0.625 \\to 1.25 \\to 0.25 \\to 0.5 \\to 1.0$, collecting the integer part at each doubling — 0, 0, 1, 0, 1 — so $0.15625 = 0.00101_2$, finite in five fractional bits. (Cross-check: seat 1.2 pinned $0.625 = 0.101_2$, and dividing by $4$ slides it two places right.)',
      'So, normalize: slide the point three places left until exactly one 1 leads: $0.00101_2 = 1.01_2 \\times 2^{-3}$.',
      'Now, split the fields: sign $s = 0$; exponent field $e = -3 + 127 = 124$, written in eight bits as 01111100 (the pin\'s 0x7C); fraction: the digits after the point of $1.01_2$ — just 01 — padded with zeros on the right to 23 places: 01000000000000000000000.',
      'Check the assembly: 0 01111100 01000000000000000000000 regroups as 0011 1110 0010 0000 0000 0000 0000 0000, which reads 0x3E200000 — the pinned bits, digit for digit.',
      'Now, run the reverse trip as a decoder rehearsal: the exponent field 124 minus the bias 127 returns $E = -3$; reattach the hidden 1 to the fraction 01 to rebuild $1.01_2$; slide the point three places right to land on $0.00101_2 = 0.15625$ — the original value comes back.',
      'Hence the encoding is exact: five fractional bits suffice, nothing rounds, and 0.15625 takes its place among the format\'s exactly representable residents.',
    ],
    answer: '0x3E200000 (bits 00111110001000000000000000000000)',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Encode -110.75 into IEEE 754 single precision',
    steps: [
      'Take the magnitude\'s integer part down the division ladder: 110 ÷ 2 = 55 remainder 0; 55 ÷ 2 = 27 remainder 1; 27 ÷ 2 = 13 remainder 1; 13 ÷ 2 = 6 remainder 1; 6 ÷ 2 = 3 remainder 0; 3 ÷ 2 = 1 remainder 1; 1 ÷ 2 = 0 remainder 1 — read the remainders upward: $110 = 1101110_2$ (weights 64+32+8+4+2).',
      'So, convert the fraction: $0.75 = 0.11_2$ (one half plus one quarter), and the magnitude assembles as $110.75 = 1101110.11_2$.',
      'Now, normalize: the point slides six places left, so $1101110.11_2 = 1.10111011_2 \\times 2^{6}$ — eight fraction digits, no rounding needed.',
      'Now, split the fields: sign $s = 1$; exponent field $e = 6 + 127 = 133$, written in eight bits as 10000101; fraction: 10111011 followed by fifteen zeros, filling the 23-bit field as 10111011000000000000000.',
      'Check the assembly: 1 10000101 10111011000000000000000 regroups as 1100 0010 1101 1101 1000 0000 0000 0000, which reads 0xC2DD8000 — the pinned pattern exactly.',
      'Now, run the reverse trip: $133 - 127 = 6$; reattach the hidden 1 and slide the point back six places: $1.10111011_2 \\times 2^{6} = 1101110.11_2 = 110.75$; restore the sign bit and the witness returns as $-110.75$.',
      'Hence the minus sign lives only in bit 31; nowhere in the remaining 31 bits is there a complement to take — the deepest difference from seat 1.3\'s signed integers.',
    ],
    answer: '0xC2DD8000 (bits 11000010110111011000000000000000)',
  },
  {
    kind: 'derivation',
    title: 'Derivation — normalization is pure bookkeeping',
    statement:
      'Every nonzero binary number, whether it has digits on both sides of the point or only on one side, can be rewritten as $1.f \\times 2^{E}$ with an integer E — without changing its value.',
    steps: [
      {
        label: 'Weights of the digits',
        formula: 'b_k\\,2^{k} + \\cdots + b_1\\,2 + b_0 + b_{-1}\\,2^{-1} + \\cdots',
        explanation:
          'From seat 1.2: each binary position is worth twice the one to its right, so every digit\'s weight is a power of two.',
      },
      {
        label: 'Find the leading 1',
        formula: 'N = (\\ldots\\,b_k\\,b_{k-1}\\ldots b_0\\,.\\,b_{-1}\\ldots)_2, \\quad b_k = 1',
        explanation:
          'A nonzero number has a leftmost 1 somewhere; call its place value 2ᵏ. For 1101110.11 the leading 1 sits at weight 2⁶, so k = 6.',
      },
      {
        label: 'Slide the point k places left',
        formula: '(1.\\,b_{k-1}\\ldots b_0\\,b_{-1}\\ldots)_2 \\times 2^{k}',
        explanation:
          'Dividing by 2ᵏ parks the point just after the leading 1; multiplying back by 2ᵏ restores the value, so the slide loses nothing.',
      },
      {
        label: 'Name the exponent',
        formula: 'E = k',
        explanation:
          'The exponent is simply how far the point travelled — positive when the leading 1 sat left of the point, negative when right, as with k = -3 for 0.00101.',
      },
      {
        label: 'Read off the fraction',
        formula: 'f = b_{k-1}\\,b_{k-2}\\,\\ldots',
        explanation:
          'The fraction is whatever follows the point after the slide; trailing zeros append freely because they add no weight, which is what lets all 23 slots always fill.',
      },
    ],
    result:
      'Both witnesses obey: $1101110.11_2 = 1.10111011_2 \\times 2^{6}$ with $E = 6$, and $0.00101_2 = 1.01_2 \\times 2^{-3}$ with $E = -3$; only the stored fields remember where the point went.',
  },
]


// ------------------------------------------------------------------
// Seat 1.5 — part a: SVG builders + FIRST THIRD of the lesson blocks
// (sections 1–2: The Unreliable Wire · Parity: the One-Bit Sentinel)
// ------------------------------------------------------------------

/**
 * Figure 1 — parity generation + check on the pinned byte 0x4f = 01001111:
 * the sender folds the 8 data bits through XOR (five 1s, odd) and appends
 * even-parity bit 1; the receiver re-folds all 9 arrived bits and reads
 * check = 0 (clean) or check = 1 (one flip anywhere).
 */
function cf15ParityWalkSvg(): string {
  const dataBits = '01001111' // b7..b0 of 0x4f
  const received = '1' + dataBits // p first, then b7..b0
  const x0 = 60
  const cw = 44
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 330" role="img" aria-label="Parity generate and check on byte 0x4f = 01001111: five ones, odd, so the even-parity bit is 1; the nine-bit word 1 01001111 carries six ones; the receiver XOR-folds all nine bits and gets 0 when the word is clean, 1 when one bit flipped anywhere">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Parity on byte 0x4f = 01001111 — generate, then check</text>'
  )
  // ---- GENERATE panel ----
  parts.push(
    '<text x="60" y="46" font-size="12" font-weight="bold" fill="#2563eb">GENERATE — the sender folds the byte</text>'
  )
  const genRoles = ['p', 'b7', 'b6', 'b5', 'b4', 'b3', 'b2', 'b1', 'b0']
  for (let i = 0; i < 9; i++) {
    const x = x0 + i * cw
    if (i === 0) {
      parts.push(
        `<rect x="${x}" y="56" width="${cw}" height="36" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-opacity="0.7" stroke-dasharray="4 3"/>`
      )
      parts.push(`<text x="${x + 22}" y="79" text-anchor="middle" font-size="14" font-weight="bold" fill="#2563eb">?</text>`)
    } else {
      const b = dataBits[i - 1]
      const one = b === '1'
      parts.push(
        `<rect x="${x}" y="56" width="${cw}" height="36" fill="#2563eb" fill-opacity="${one ? 0.18 : 0}" stroke="#1e293b" stroke-opacity="0.35"/>`
      )
      parts.push(`<text x="${x + 22}" y="79" text-anchor="middle" font-size="13" fill="#1e293b">${b}</text>`)
    }
    parts.push(`<text x="${x + 22}" y="112" text-anchor="middle" font-size="10" fill="#64748b">${genRoles[i]}</text>`)
  }
  parts.push(
    '<text x="60" y="136" font-size="12" fill="#64748b">count the ones: 5 — odd → the XOR fold returns 1</text>'
  )
  parts.push(
    '<rect x="500" y="56" width="180" height="30" rx="6" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-opacity="0.5"/>'
  )
  parts.push(
    '<text x="590" y="75" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563eb">even parity → p = 1</text>'
  )
  parts.push(
    '<rect x="500" y="96" width="180" height="30" rx="6" fill="#1e293b" fill-opacity="0.06" stroke="#1e293b" stroke-opacity="0.4"/>'
  )
  parts.push(
    '<text x="590" y="115" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">word sent: 1 01001111</text>'
  )
  // ---- CHECK panel ----
  parts.push(
    '<text x="60" y="170" font-size="12" font-weight="bold" fill="#7c3aed">CHECK — the receiver folds all 9 arrived bits</text>'
  )
  for (let i = 0; i < 9; i++) {
    const x = x0 + i * cw
    const b = received[i]
    const one = b === '1'
    parts.push(
      `<rect x="${x}" y="180" width="${cw}" height="36" fill="#2563eb" fill-opacity="${one ? 0.18 : 0}" stroke="#1e293b" stroke-opacity="0.35"/>`
    )
    parts.push(`<text x="${x + 22}" y="203" text-anchor="middle" font-size="13" fill="#1e293b">${b}</text>`)
    parts.push(`<text x="${x + 22}" y="234" text-anchor="middle" font-size="10" fill="#64748b">${genRoles[i]}</text>`)
  }
  // running XOR fold under each received bit: 1,1,0,0,0,1,0,1,0
  const fold = [1, 1, 0, 0, 0, 1, 0, 1, 0]
  for (let i = 0; i < 9; i++) {
    const cx = x0 + i * cw + 22
    const last = i === 8
    parts.push(
      `<text x="${cx}" y="${last ? 258 : 254}" text-anchor="middle" font-size="${last ? 14 : 12}" ${
        last ? 'font-weight="bold" fill="#059669"' : 'fill="#64748b"'
      }>${fold[i]}</text>`
    )
  }
  parts.push(
    '<circle cx="434" cy="253" r="11" fill="none" stroke="#059669" stroke-opacity="0.7"/>'
  )
  parts.push(
    '<text x="350" y="280" text-anchor="middle" font-size="12" fill="#64748b">final fold = 0 — the agreed rule holds; one flip anywhere would turn it to 1</text>'
  )
  parts.push(
    '<rect x="60" y="292" width="280" height="30" rx="6" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-opacity="0.55"/>'
  )
  parts.push(
    '<text x="200" y="311" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">check = 0 → clean, accept the word</text>'
  )
  parts.push(
    '<rect x="360" y="292" width="290" height="30" rx="6" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-opacity="0.55"/>'
  )
  parts.push(
    '<text x="505" y="311" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">check = 1 → alarm: one flip somewhere</text>'
  )
  parts.push('</svg>')
  return parts.join('')
}

/**
 * Figure 2 — the capability ladder: what a minimum Hamming distance
 * d = 2, 3, 4, 5 buys (pinned rows), under the two pinned laws
 * d >= t+1 (detect t) and d >= 2t+1 (correct t).
 */
function cf15CapabilityLadderSvg(): string {
  const rows = [
    { d: 2, chips: [{ t: 'detects 1 flip', x: 144, w: 160, c: '#d97706' }] },
    {
      d: 3,
      chips: [
        { t: 'corrects 1 flip', x: 144, w: 170, c: '#059669' },
        { t: 'detects 2 flips', x: 324, w: 170, c: '#d97706' },
      ],
    },
    {
      d: 4,
      chips: [
        { t: 'corrects 1 flip', x: 144, w: 170, c: '#059669' },
        { t: 'detects 2 flips', x: 324, w: 170, c: '#d97706' },
        { t: 'SEC-DED', x: 504, w: 140, c: '#2563eb' },
      ],
    },
    { d: 5, chips: [{ t: 'corrects 2 flips', x: 144, w: 190, c: '#059669' }] },
  ]
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 318" role="img" aria-label="Capability ladder by minimum Hamming distance: d = 2 detects one flip; d = 3 corrects one flip and detects two; d = 4 is SEC-DED, correcting one and detecting two; d = 5 corrects two; governed by the laws detect t errors needs d at least t+1 and correct t errors needs d at least 2t+1">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">What a minimum distance d buys — the capability ladder</text>'
  )
  parts.push(
    '<rect x="60" y="34" width="290" height="26" rx="6" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-opacity="0.5"/>'
  )
  parts.push(
    '<text x="205" y="51" text-anchor="middle" font-size="12" fill="#2563eb">detect t errors needs d ≥ t + 1</text>'
  )
  parts.push(
    '<rect x="370" y="34" width="270" height="26" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-opacity="0.5"/>'
  )
  parts.push(
    '<text x="505" y="51" text-anchor="middle" font-size="12" fill="#7c3aed">correct t errors needs d ≥ 2t + 1</text>'
  )
  for (let i = 0; i < rows.length; i++) {
    const rowY = 78 + i * 54
    const r = rows[i]
    parts.push(
      `<rect x="60" y="${rowY}" width="64" height="36" rx="8" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-opacity="0.6"/>`
    )
    parts.push(
      `<text x="92" y="${rowY + 23}" text-anchor="middle" font-size="14" font-weight="bold" fill="#7c3aed">d = ${r.d}</text>`
    )
    parts.push(
      `<line x1="124" y1="${rowY + 18}" x2="138" y2="${rowY + 18}" stroke="#64748b" stroke-width="1.5"/>`
    )
    for (const chip of r.chips) {
      parts.push(
        `<rect x="${chip.x}" y="${rowY + 3}" width="${chip.w}" height="30" rx="6" fill="${chip.c}" fill-opacity="0.10" stroke="${chip.c}" stroke-opacity="0.55"/>`
      )
      parts.push(
        `<text x="${chip.x + chip.w / 2}" y="${rowY + 22}" text-anchor="middle" font-size="12" font-weight="bold" fill="${chip.c}">${chip.t}</text>`
      )
    }
  }
  parts.push(
    '<text x="350" y="300" text-anchor="middle" font-size="12" fill="#64748b">SEC-DED = single error correction, double error detection — the pinned job of d = 4</text>'
  )
  parts.push('</svg>')
  return parts.join('')
}

/**
 * Figure 3 — the Hamming(7,4) bit-position map: parity bits at positions
 * 1, 2, 4 (weights 1, 2, 4), data bits at 3, 5, 6, 7; each position named
 * in binary 001..111; coverage rows show which positions each parity bit
 * watches, so each parity bit is the XOR of the data bits in its cover set.
 */
function cf15HammingMapSvg(): string {
  const cells = [
    { n: 1, role: 'P1', type: 'p' },
    { n: 2, role: 'P2', type: 'p' },
    { n: 3, role: 'd1', type: 'd' },
    { n: 4, role: 'P4', type: 'p' },
    { n: 5, role: 'd2', type: 'd' },
    { n: 6, role: 'd3', type: 'd' },
    { n: 7, role: 'd4', type: 'd' },
  ]
  const covers = [
    { label: 'P1 covers', name: 'P1', idx: [0, 2, 4, 6] },
    { label: 'P2 covers', name: 'P2', idx: [1, 2, 5, 6] },
    { label: 'P4 covers', name: 'P4', idx: [3, 4, 5, 6] },
  ]
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 318" role="img" aria-label="Hamming 7,4 bit-position map: parity bits at positions 1, 2 and 4, data bits at positions 3, 5, 6 and 7; each position carries its binary name from 001 to 111; coverage rows show P1 covering positions 1, 3, 5, 7, P2 covering 2, 3, 6, 7 and P4 covering 4, 5, 6, 7, so each parity bit is the XOR of the data bits in its cover set">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Hamming(7,4) bit-position map — parity at 1, 2, 4; data at 3, 5, 6, 7</text>'
  )
  // legend
  parts.push(
    '<rect x="620" y="36" width="12" height="12" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb" stroke-opacity="0.6"/>'
  )
  parts.push('<text x="638" y="46" font-size="11" fill="#64748b">parity</text>')
  parts.push(
    '<rect x="620" y="56" width="12" height="12" fill="#059669" fill-opacity="0.14" stroke="#059669" stroke-opacity="0.6"/>'
  )
  parts.push('<text x="638" y="66" font-size="11" fill="#64748b">data</text>')
  // position cells
  for (let i = 0; i < 7; i++) {
    const x = 100 + i * 72
    const c = cells[i]
    const color = c.type === 'p' ? '#2563eb' : '#059669'
    parts.push(
      `<rect x="${x}" y="48" width="64" height="48" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-opacity="0.55"/>`
    )
    parts.push(
      `<text x="${x + 32}" y="70" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">${c.n}</text>`
    )
    parts.push(
      `<text x="${x + 32}" y="87" text-anchor="middle" font-size="11" font-weight="bold" fill="${color}">${c.role}</text>`
    )
    const bin = c.n.toString(2).padStart(3, '0')
    parts.push(
      `<text x="${x + 32}" y="116" text-anchor="middle" font-size="11" fill="#64748b">${bin}</text>`
    )
  }
  parts.push(
    '<text x="350" y="134" text-anchor="middle" font-size="12" fill="#64748b">each position carries its own binary name (position 5 is 101) — the receiver will read a flip\u2019s location directly from that name</text>'
  )
  // coverage matrix
  for (let r = 0; r < covers.length; r++) {
    const rowY = 166 + r * 40
    const cov = covers[r]
    parts.push(
      `<text x="30" y="${rowY + 16}" font-size="12" font-weight="bold" fill="#2563eb">${cov.label}</text>`
    )
    for (let i = 0; i < 7; i++) {
      const sqX = 100 + i * 72 + 18
      const covered = cov.idx.includes(i)
      parts.push(
        covered
          ? `<rect x="${sqX}" y="${rowY}" width="28" height="24" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-opacity="0.6"/>`
          : `<rect x="${sqX}" y="${rowY}" width="28" height="24" fill="none" stroke="#64748b" stroke-opacity="0.3"/>`
      )
    }
  }
  parts.push(
    '<text x="350" y="296" text-anchor="middle" font-size="13" fill="#1e293b">P1 = d1 ⊕ d2 ⊕ d4&#160;&#160;&#160;&#160;P2 = d1 ⊕ d3 ⊕ d4&#160;&#160;&#160;&#160;P4 = d2 ⊕ d3 ⊕ d4</text>'
  )
  parts.push('</svg>')
  return parts.join('')
}

function cf15SyndromeSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626', success = '#059669'
  const p: string[] = []
  const word = ['1', '0', '0', '0', '0', '0', '0']
  const roles = ['p1', 'p2', 'd3', 'p4', 'd5', 'd6', 'd7']
  for (let i = 0; i < 7; i++) {
    const x = 36 + i * 54
    const isGuilty = i === 0
    p.push('<rect x="' + x + '" y="52" width="44" height="44" rx="5" fill="' + (isGuilty ? danger : accent) + '" opacity="' + (isGuilty ? 0.16 : 0.10) + '"/>')
    p.push('<rect x="' + x + '" y="52" width="44" height="44" rx="5" fill="none" stroke="' + (isGuilty ? danger : accent) + '" stroke-width="' + (isGuilty ? 1.8 : 1.2) + '"/>')
    p.push('<text x="' + (x + 22) + '" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle">' + word[i] + '</text>')
    p.push('<text x="' + (x + 22) + '" y="44" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">' + (i + 1) + ' &#183; ' + roles[i] + '</text>')
  }
  p.push('<text x="20" y="128" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">Received 1000000 &#8212; three parity votes over the cover sets:</text>')
  const votes = [
    { y: 156, s: 's1 = xor of positions 1, 3, 5, 7 = 1, 0, 0, 0', v: '1' },
    { y: 182, s: 's2 = xor of positions 2, 3, 6, 7 = 0, 0, 0, 0', v: '0' },
    { y: 208, s: 's4 = xor of positions 4, 5, 6, 7 = 0, 0, 0, 0', v: '0' },
  ]
  for (const vote of votes) {
    p.push('<text x="36" y="' + (vote.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">' + vote.s + '</text>')
    p.push('<text x="470" y="' + (vote.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + accent + '" text-anchor="end" font-weight="600">' + vote.v + '</text>')
  }
  p.push('<line x1="20" y1="230" x2="480" y2="230" stroke="' + muted + '" stroke-width="0.6"/>')
  p.push('<text x="20" y="254" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">syndrome = s4 s2 s1 = 001 = 1 &#8212; only circle 1 broke, and 001 is exactly position 1</text>')
  p.push('<text x="20" y="280" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '">flip position 1: 1000000 &#8594; 0000000</text>')
  p.push('<text x="20" y="304" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" font-weight="600">corrected 0000000 &#8212; data positions 3, 5, 6, 7 read 0000</text>')
  return '<svg viewBox="0 0 500 326" role="img" aria-label="A syndrome walk on received word 1000000: the parity votes read 1 0 0, the syndrome is position 1, flipping it restores codeword 0000000 with data 0000">' + p.join('') + '</svg>'
}

function cf15CodewordGridSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const words = [
    { bits: '0000000', w: 0 },
    { bits: '1101001', w: 105 },
    { bits: '0110011', w: 51 },
    { bits: '1111111', w: 127 },
  ]
  const p: string[] = []
  for (let r = 0; r < 4; r++) {
    const y = 48 + r * 52
    for (let i = 0; i < 7; i++) {
      const x = 96 + i * 46
      const one = words[r].bits[i] === '1'
      p.push('<rect x="' + x + '" y="' + y + '" width="40" height="36" rx="4" fill="' + (one ? accent : muted) + '" opacity="' + (one ? 0.16 : 0.07) + '"/>')
      p.push('<rect x="' + x + '" y="' + y + '" width="40" height="36" rx="4" fill="none" stroke="' + (one ? accent : muted) + '" stroke-width="1"/>')
      p.push('<text x="' + (x + 20) + '" y="' + (y + 24) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + ink + '" text-anchor="middle">' + words[r].bits[i] + '</text>')
    }
    p.push('<text x="20" y="' + (y + 24) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">data ' + ['0000', '0001', '1011', '1111'][r] + '</text>')
    p.push('<text x="450" y="' + (y + 24) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="end">= ' + words[r].w + '</text>')
  }
  p.push('<text x="20" y="270" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">pairwise distances: 0000000 to 1101001 = 4, to 0110011 = 4, to 1111111 = 7</text>')
  p.push('<text x="20" y="292" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent + '">1101001 to 0110011 = 3, 1101001 to 1111111 = 3, 0110011 to 1111111 = 3</text>')
  p.push('<text x="20" y="316" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" font-weight="600">the closest pairs sit at distance 3 &#8212; the census minimum, exactly as pinned</text>')
  return '<svg viewBox="0 0 496 336" role="img" aria-label="The four pinned Hamming 7-4 codewords drawn as bit grids with weights 0, 105, 51 and 127, and all six pairwise distances showing the minimum distance three">' + p.join('') + '</svg>'
}

function cf15SpherePackSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669', warn = '#d97706'
  const rows = [
    { n: '4', p: 3, pool: 8, demand: 5 },
    { n: '7', p: 3, pool: 8, demand: 8 },
    { n: '8', p: 4, pool: 16, demand: 9 },
    { n: '12', p: 4, pool: 16, demand: 13 },
    { n: '15', p: 4, pool: 16, demand: 16 },
  ]
  const p: string[] = []
  const base = 268, hscale = 200 / 16
  for (let i = 0; i < 5; i++) {
    const r = rows[i]
    const gx = 60 + i * 88
    const ph = r.pool * hscale, dh = r.demand * hscale
    p.push('<rect x="' + gx + '" y="' + (base - ph) + '" width="26" height="' + ph + '" rx="3" fill="' + accent + '" opacity="0.16"/>')
    p.push('<rect x="' + gx + '" y="' + (base - ph) + '" width="26" height="' + ph + '" rx="3" fill="none" stroke="' + accent + '" stroke-width="1.2"/>')
    p.push('<rect x="' + (gx + 32) + '" y="' + (base - dh) + '" width="26" height="' + dh + '" rx="3" fill="' + success + '" opacity="0.16"/>')
    p.push('<rect x="' + (gx + 32) + '" y="' + (base - dh) + '" width="26" height="' + dh + '" rx="3" fill="none" stroke="' + success + '" stroke-width="1.2"/>')
    p.push('<text x="' + (gx + 13) + '" y="' + (base - ph - 8) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + accent + '" text-anchor="middle">' + r.pool + '</text>')
    p.push('<text x="' + (gx + 45) + '" y="' + (base - dh - 8) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '" text-anchor="middle">' + r.demand + '</text>')
    p.push('<text x="' + (gx + 29) + '" y="' + (base + 20) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="middle">n=' + r.n + '</text>')
    const wasted = r.pool - r.demand
    const wcolor = wasted === 0 ? success : warn
    p.push('<text x="' + (gx + 29) + '" y="' + (base + 38) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + wcolor + '" text-anchor="middle">idle ' + wasted + '</text>')
  }
  p.push('<line x1="40" y1="' + base + '" x2="500" y2="' + base + '" stroke="' + muted + '" stroke-width="1"/>')
  p.push('<text x="40" y="36" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">syndrome pool 2ᵖ versus demand n+1</text>')
  p.push('<text x="40" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + accent + '">blue = pool of distinct syndromes</text>')
  p.push('<text x="40" y="76" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '">green = no-error class + n one-bit classes</text>')
  p.push('<text x="40" y="316" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">the bars meet exactly at n = 7 and n = 15 &#8212; the perfect Hamming lengths; every other</text>')
  p.push('<text x="40" y="336" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + warn + '">padded row carries idle syndromes (3, 7, 3) &#8212; the sphere-packing tax</text>')
  return '<svg viewBox="0 0 540 360" role="img" aria-label="Bar chart comparing the syndrome pool two to the p with demand n plus one for n equals 4 7 8 12 and 15, meeting exactly at 7 and 15">' + p.join('') + '</svg>'
}

export const blocks15a: Block[] = [
  /* ---------------- 1. The Unreliable Wire ---------------- */
  { kind: 'heading', text: 'The Unreliable Wire' },
  {
    kind: 'para',
    text: "Seat 1.1 ended with a promise that looked absolute: give each bit a wide noise margin and misreads become vanishingly rare. The arithmetic there was concrete. Two levels over a 5 V swing space themselves $2.500$ V apart, and with noise of standard deviation $0.3$ V around each level the probability of misreading one boundary came out near $3.091 \\times 10^{-5}$ — about three chances in a hundred thousand per bit. That is a superb guarantee, and this lesson begins by insisting on its fine print: it is a *per-bit* guarantee. A computer never ships one bit; it ships words. Seat 1.1's counting pin said it plainly — 8 wires carrying 2 states each present $8 \\times 2 = 256$ combinations — so a byte is not one wager on the wire but eight wagers, one per wire. If each wire fails with probability near $3.091 \\times 10^{-5}$, the byte fails at roughly eight times that rate, near $2.5 \\times 10^{-4}$, because two simultaneous flips are vastly rarer still. Multiply by the millions of bytes a machine moves per second and \"vanishingly rare\" starts to look busy.",
  },
  {
    kind: 'para',
    text: "An **error** is now easy to name precisely: a bit arrives as the complement of the bit that was sent — a 0 flips to 1, or a 1 flips to 0, somewhere between the transmitter's register and the receiver's. Nothing about the received pattern announces the flip; a corrupted byte is a perfectly legal byte, merely the wrong one. The receiver has exactly one remedy, and it is the organizing idea of this whole lesson: **redundancy**, the deliberate spending of extra bits that carry no new information but constrain what the transmitter is allowed to send. The sender no longer transmits any pattern it likes; it transmits only specially constructed words, called **codewords**, whose structure the receiver can audit. If the audit can only say \"this arrival is not a legal codeword — something flipped,\" the scheme performs **error detection**, and the remedy is a retry: ask for the word again. If the audit can go further and name the flipped positions, the receiver performs **error correction** and rebuilds the word with no retransmission at all. Detection is a smoke alarm; correction is a sprinkler system.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — error detection vs. error correction',
    text: "**Error detection** means the received word is tested against the code's structure well enough that any error pattern the code promises to catch is recognized — the receiver learns *that* the word is damaged, though not necessarily where. **Error correction** means the receiver can identify *which* positions flipped and restore the original codeword on its own, with no retransmission and no sender cooperation. Both are bought with **redundancy**: of the $2^{n}$ possible $n$-bit patterns, only a sparse set are legal codewords, and every capability claim in this lesson is a statement about how much elbow room the legal set keeps between its members. The cheapest possible redundancy — one appended bit, this section's parity — detects one flip per word and can never correct. Later in this lesson a family of codes due to Richard Hamming turns the same idea into correction; down the shelf, Computer Organization grows it into memory ECC, and Networks swaps in the CRC trailer that guards every Ethernet frame.",
  },
  {
    kind: 'para',
    text: "How much a code can catch is not a matter of luck; it is measurable, and the measuring stick is worth meeting informally now so the later sections can lean on it. Compare two codewords position by position and count the places where they differ: that count is the **Hamming distance** between them, and the smallest distance between any two codewords of a code — its *minimum distance* — is the code's capability certificate in miniature. If the two closest legal words differ in only one position, then a single flip can turn one into the other, and no alarm can ever sound, because the corrupted arrival is itself perfectly legal. Every detection and correction claim this lesson makes reduces to that one geometric picture: an error can only be noticed when flipping the bits that failed cannot quietly land the word on another legal codeword. Section 4 makes the geometry exact with two short laws; the rest of this section builds the simplest possible code and watches what it can — and cannot — do.",
  },

  /* ---------------- 2. Parity: the One-Bit Sentinel ---------------- */
  { kind: 'heading', text: 'Parity: the One-Bit Sentinel' },
  {
    kind: 'para',
    text: "The cheapest redundancy that can be bought is one bit, and the scheme that spends it is **parity**. To the data bits the transmitter appends one **parity bit** $p$, chosen so that the complete word — data plus $p$ — satisfies a counting rule agreed in advance. Under **even parity** the rule is that the total number of 1s in the whole word, data bits and parity bit together, must be even; under **odd parity** the total must be odd. The sender computes $p$ from the data before transmission; the receiver recomputes the count over everything that arrives and sounds the alarm when the agreed rule is violated. The two conventions are not independent options computed separately: for the same data, the odd-parity bit is always the complement of the even-parity bit, since flipping one appended bit turns an even total odd and an odd total even. Every byte below therefore has exactly one even-parity bit and one odd-parity bit, and the table lists both.",
  },
  {
    kind: 'para',
    text: "Counting 1s by eye is a human trick; hardware needs a gate-sized recipe, and the recipe is the XOR operation. **XOR** (exclusive OR) is the two-input function that outputs 1 when its inputs differ — and the property extends to any width: the XOR of a pile of bits is 1 exactly when an odd number of them are 1. So the parity bit is computed by *folding* the byte through a chain of XORs: combine the first two bits, XOR the result with the third, and so on, until one bit remains. That final bit is 1 precisely when the byte held an odd number of 1s — which is exactly the even-parity bit the rule demands. Folding 8 bits takes $8 - 1 = 7$ two-input XOR operations, and wiring them as a balanced tree gives depth $\\log_2 8 = 3$ gate delays; odd parity is the same tree followed by one inverter. XOR is thus the parity computer, in silicon as on paper — and the same fold, run over the arrived word, is the check.",
  },
  {
    kind: 'equation',
    latex: 'p_{\\text{even}} \\;=\\; b_7 \\oplus b_6 \\oplus b_5 \\oplus b_4 \\oplus b_3 \\oplus b_2 \\oplus b_1 \\oplus b_0, \\qquad p_{\\text{odd}} \\;=\\; 1 \\oplus p_{\\text{even}}',
    note: 'The XOR of a pile of bits is 1 exactly when an odd number of them are 1, so folding the byte through seven two-input XORs yields the bit that restores evenness; odd parity is its complement — flip the even result and the total turns odd.',
  },
  {
    kind: 'table',
    caption: 'The five pinned bytes and their parity bits — even bit makes the total even, odd bit makes it odd.',
    head: ['Byte', 'Bits', 'Ones', 'Even-parity bit', 'Even total', 'Odd-parity bit', 'Odd total'],
    rows: [
      ['0xa3', '10100011', '4', '0', '4', '1', '5'],
      ['0x4f', '01001111', '5', '1', '6', '0', '5'],
      ['0x08', '00001000', '1', '1', '2', '0', '1'],
      ['0xff', '11111111', '8', '0', '8', '1', '9'],
      ['0x35', '00110101', '4', '0', '4', '1', '5'],
    ],
  },
  {
    kind: 'para',
    text: "The table rewards a slow read. A byte with a single 1 — witness 0x08 — forces the even-parity bit to 1, because the only way to make a total of 1 even is to add another 1; the odd-parity bit can then stay 0, leaving the total odd at 1. The all-ones byte 0xff is the mirror case: eight 1s are already even, so even parity appends 0 and odd parity must append 1, lifting the total to 9. The two four-one bytes 0xa3 and 0x35, for all that their 1s sit in different places, carry identical parity bits — parity hears only the *count*, never the positions. That deafness to position is the sentinel's defining limitation, and it earns its own section: parity can swear that something flipped, but it can never say what or where. What it *can* do, it does cheaply, instantly, and in hardware small enough to sprinkle everywhere.",
  },
  {
    kind: 'figure',
    caption:
      'Figure 1. Parity generation and check on byte 0x4f = 01001111: the sender folds the eight data bits through XOR, finds five 1s — odd — and appends even-parity bit 1; the 9-bit word 1 01001111 carries six 1s. The receiver re-folds all nine arrived bits: check = 0 means clean, check = 1 means one flip anywhere in the word.',
    svg: cf15ParityWalkSvg(),
  },
  {
    kind: 'para',
    text: "Figure 1 also shows the check, and the check is the generation run once more with one extra input: the receiver folds all nine arrived bits — parity bit included — through the same XOR chain. If nothing flipped, the total of 1s is even, the fold returns 0, and the word passes; if exactly one bit flipped anywhere in the word, data or parity alike, the total turns odd, the fold returns 1, and the alarm fires. Note the economy: generation and check are the same seven-gate tree (eight gates when the receiver folds the ninth input), and the whole apparatus costs one redundant bit per eight data bits — a 1-in-9 overhead on the wire. Odd parity earns its keep in one specific situation: under the odd rule the all-zeros word can never be a legal codeword, since its total of 1s is 0, not odd. A data line dead-stuck at 0, which would stream silent all-zero words past an even-parity checker, is caught by an odd-parity checker on the very first word.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Compute even- and odd-parity bits for the five pinned bytes by the XOR fold',
    steps: [
      'Take the bytes one at a time and fold each through XOR, two bits at a time. For $\\mathtt{0x4f} = 01001111$: $0 \\oplus 1 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 1 = 1$ — seven XORs, final value 1, matching the odd count of five 1s.',
      'So, read off the bits: the even-parity bit equals the fold — $p_{\\text{even}} = 1$ (total 6, even); the odd-parity bit is its complement — $p_{\\text{odd}} = 0$ (total 5, odd).',
      'Now, the single-one byte $\\mathtt{0x08} = 00001000$: the fold of one lone 1 and seven 0s is 1, so even-parity bit 1 (total 2) and odd-parity bit 0 (total 1).',
      'Now, the all-ones byte $\\mathtt{0xff} = 11111111$: $1 \\oplus 1 = 0$, and folding on through the byte visits 1, 0, 1, 0, 1 and ends at 0 for eight ones, so even-parity bit 0 (total 8) and odd-parity bit 1 (total 9).',
      'Now, the two four-one bytes: $\\mathtt{0xa3} = 10100011$ folds $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, then runs on through 00011 to end at 0; $\\mathtt{0x35} = 00110101$ likewise folds to 0 — an even count of 1s always folds to 0 — so both take even-parity bit 0 (total 4) and odd-parity bit 1 (total 5).',
      'Check each row of the table against the fold: 0xa3 → 0/1, 0x4f → 1/0, 0x08 → 1/0, 0xff → 0/1, 0x35 → 0/1, written even/odd — every entry matches the pin table, digit for digit.',
      'Hence one rule covers all five witnesses: the even-parity bit *is* the XOR fold of the byte, the odd-parity bit is its complement, and \"count the ones\" and \"fold with XOR\" are the same computation said two ways.',
    ],
    answer:
      'even-parity bits 0, 1, 1, 0, 0 and odd-parity bits 1, 0, 0, 1, 1 for 0xa3, 0x4f, 0x08, 0xff, 0x35, in that order.',
  },
]


function cf16BcdTableSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626'
  const rows: string[] = []
  const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
  const codes = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1001']
  for (let i = 0; i < 10; i++) {
    const y = 84 + i * 28
    if (i % 2 === 0) rows.push('<rect x="24" y="' + (y - 15) + '" width="196" height="28" fill="' + accent + '" opacity="0.08"/>')
    rows.push('<text x="40" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">' + digits[i] + '</text>')
    rows.push('<text x="150" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="end">' + codes[i] + '</text>')
  }
  rows.push('<line x1="24" y1="70" x2="220" y2="70" stroke="' + muted + '" stroke-width="1"/>')
  rows.push('<text x="40" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">digit</text>')
  rows.push('<text x="220" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '" text-anchor="end">8421 code</text>')
  rows.push('<rect x="248" y="55" width="212" height="213" fill="' + danger + '" opacity="0.10"/>')
  rows.push('<line x1="248" y1="70" x2="460" y2="70" stroke="' + muted + '" stroke-width="1"/>')
  rows.push('<text x="264" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">pattern</text>')
  rows.push('<text x="460" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '" text-anchor="end" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">six orphans</text>')
  const orphans = ['1010', '1011', '1100', '1101', '1110', '1111']
  for (let j = 0; j < 6; j++) {
    const y = 112 + j * 28
    rows.push('<text x="264" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + danger + '">' + orphans[j] + '</text>')
    rows.push('<text x="440" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '" text-anchor="end">no digit</text>')
  }
  rows.push('<text x="24" y="372" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">The 8421 map: ten legal cells, one per decimal digit.</text>')
  rows.push('<text x="24" y="392" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '">16 four-bit states exist; 10 are used; 1010&#8211;1111 name nothing.</text>')
  return '<svg viewBox="0 0 484 412" role="img" aria-label="The BCD 8421 code table with the six invalid patterns 1010 through 1111 shaded as orphans">' + rows.join('') + '</svg>'
}

function cf16GrayWheelSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const cx = 240, cy = 214, r = 140
  const gray = ['0000', '0001', '0011', '0010', '0110', '0111', '0101', '0100', '1100', '1101', '1111', '1110', '1010', '1011', '1001', '1000']
  const parts: string[] = []
  parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + muted + '" stroke-width="1" stroke-dasharray="3 4" opacity="0.6"/>')
  for (let k = 0; k < 16; k++) {
    const ang = (-90 + k * 22.5) * Math.PI / 180
    const nx = cx + r * Math.cos(ang), ny = cy + r * Math.sin(ang)
    const quad = Math.floor(k / 4)
    const fill = quad === 0 ? accent : quad === 1 ? accent2 : quad === 2 ? accent : accent2
    parts.push('<circle cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="21" fill="' + fill + '" opacity="0.12"/>')
    parts.push('<circle cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="21" fill="none" stroke="' + fill + '" stroke-width="1.4" opacity="0.8"/>')
    parts.push('<text x="' + nx.toFixed(1) + '" y="' + (ny - 3).toFixed(1) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + ink + '" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">' + gray[k] + '</text>')
    parts.push('<text x="' + nx.toFixed(1) + '" y="' + (ny + 10).toFixed(1) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">' + k + '</text>')
    const lx = cx + (r + 46) * Math.cos(ang), ly = cy + (r + 46) * Math.sin(ang)
    parts.push('<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">' + k + ': ' + gray[k] + '</text>')
  }
  parts.push('<text x="' + cx + '" y="' + (cy - 16) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="middle" font-weight="600">one-bit steps</text>')
  parts.push('<text x="' + cx + '" y="' + (cy + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '" text-anchor="middle">each arrow flips exactly one bit</text>')
  parts.push('<text x="' + cx + '" y="' + (cy + 22) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" text-anchor="middle">the wrap 1000 to 0000 also flips one</text>')
  parts.push('<text x="' + cx + '" y="' + (cy + 40) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent2 + '" text-anchor="middle">binary 0111 to 1000 flips four bits</text>')
  parts.push('<text x="' + cx + '" y="' + (cy + 58) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent2 + '" text-anchor="middle">&#8212; no such promise for binary</text>')
  return '<svg viewBox="0 0 500 436" role="img" aria-label="The four-bit Gray code drawn as a wheel of sixteen codes where every adjacent pair, including the wrap, differs in exactly one bit">' + parts.join('') + '</svg>'
}

function cf16CodeRegisterSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const letters = ['C', 'O', 'D', 'E']
  const hexes = ['0x43', '0x4F', '0x44', '0x45']
  const bins = ['01000011', '01001111', '01000100', '01000101']
  const parts: string[] = []
  for (let i = 0; i < 4; i++) {
    const x = 44 + i * 104
    parts.push('<text x="' + (x + 48) + '" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="18" fill="' + accent + '" text-anchor="middle" font-weight="600">&#39;' + letters[i] + '&#39;</text>')
    parts.push('<rect x="' + x + '" y="80" width="96" height="64" rx="6" fill="' + accent + '" opacity="0.10"/>')
    parts.push('<rect x="' + x + '" y="80" width="96" height="64" rx="6" fill="none" stroke="' + accent + '" stroke-width="1.4"/>')
    parts.push('<text x="' + (x + 48) + '" y="108" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + ink + '" text-anchor="middle">' + hexes[i] + '</text>')
    parts.push('<text x="' + (x + 48) + '" y="130" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">' + bins[i] + '</text>')
    const hi = 3 - i
    parts.push('<text x="' + (x + 48) + '" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">bits ' + (hi * 8 + 7) + '..' + hi * 8 + '</text>')
  }
  parts.push('<line x1="44" y1="190" x2="460" y2="190" stroke="' + muted + '" stroke-width="1" stroke-dasharray="4 4"/>')
  parts.push('<text x="240" y="216" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle" font-weight="600">packed word = 0x434F4445</text>')
  parts.push('<text x="240" y="240" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" text-anchor="middle">four characters, one 32-bit register &#8212; each byte unpacks to its ASCII code</text>')
  parts.push('<text x="240" y="262" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '" text-anchor="middle">the leftmost byte is the most significant &#8212; byte 3 holds the C</text>')
  return '<svg viewBox="0 0 504 290" role="img" aria-label="A 32-bit register holding the four ASCII characters C O D E packed as the word 0x434F4445 with each byte shown in hex and binary">' + parts.join('') + '</svg>'
}

function cf16BcdAdderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626', success = '#059669'
  const p: string[] = []
  const rows: { y: number; label: string; value: string; color: string }[] = [
    { y: 56, label: 'digits', value: '7 + 8 = 15 decimal', color: muted },
    { y: 92, label: 'raw sum', value: '0111 + 1000 = 1111', color: ink },
    { y: 128, label: 'verdict', value: '1111 is 15 — inside the orphan band 1010–1111', color: danger },
    { y: 164, label: 'repair', value: '1111 + 0110 = 1 0101', color: accent },
    { y: 200, label: 'carry pops', value: 'carry 1 leaves the nibble — it is the tens decade', color: accent },
    { y: 236, label: 'read back', value: '0001 0101 = decades 1 and 5 = 15', color: success },
  ]
  for (const r of rows) {
    p.push('<text x="36" y="' + (r.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">' + r.label + '</text>')
    p.push('<text x="140" y="' + (r.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + r.color + '" font-weight="600">' + r.value + '</text>')
    p.push('<line x1="24" y1="' + (r.y + 16) + '" x2="476" y2="' + (r.y + 16) + '" stroke="' + muted + '" stroke-width="0.5" opacity="0.35"/>')
  }
  p.push('<text x="24" y="272" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">One test (nibble greater than 1001, or carry out) and one repair (plus 0110) &#8212; the whole law.</text>')
  return '<svg viewBox="0 0 500 292" role="img" aria-label="The BCD plus-six correction walk for seven plus eight: raw binary sum 1111 is invalid, adding 0110 produces carry one and nibble 0101, reading back decimal fifteen">' + p.join('') + '</svg>'
}

function cf16GrayConvertSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const g = ['1', '0', '1', '1', '0', '1', '0', '0']
  const b = ['1', '1', '0', '1', '1', '0', '0', '0']
  const weights = [128, 64, 32, 16, 8, 4, 2, 1]
  const p: string[] = []
  for (let k = 0; k < 8; k++) {
    const x = 64 + k * 46
    p.push('<rect x="' + x + '" y="56" width="40" height="40" rx="4" fill="' + accent + '" opacity="0.10"/>')
    p.push('<text x="' + (x + 20) + '" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle">' + g[k] + '</text>')
    p.push('<text x="' + (x + 20) + '" y="48" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">g' + (7 - k) + '</text>')
    p.push('<rect x="' + x + '" y="140" width="40" height="40" rx="4" fill="' + success + '" opacity="0.10"/>')
    p.push('<text x="' + (x + 20) + '" y="166" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle">' + b[k] + '</text>')
    p.push('<text x="' + (x + 20) + '" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">b' + (7 - k) + '</text>')
    if (k === 0) {
      p.push('<text x="' + (x + 20) + '" y="122" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + accent + '" text-anchor="middle">copy</text>')
    } else {
      p.push('<text x="' + (x + 20) + '" y="122" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + accent + '" text-anchor="middle">xor</text>')
      p.push('<line x1="' + (x - 26) + '" y1="118" x2="' + (x - 6) + '" y2="118" stroke="' + accent + '" stroke-width="1"/>')
    }
    p.push('<text x="' + (x + 20) + '" y="204" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">' + weights[k] + '</text>')
  }
  p.push('<text x="24" y="30" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">Gray 10110100 to binary, scanning from the MSB</text>')
  p.push('<text x="24" y="238" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">b(7) copies g(7) = 1; every later bit xors the binary bit above it with the gray bit over it.</text>')
  p.push('<text x="24" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + success + '" font-weight="600">binary 11011000 = 128+64+16+8 = 216</text>')
  return '<svg viewBox="0 0 460 280" role="img" aria-label="Converting the Gray code 10110100 to binary 11011000 value 216 by copying the top bit and xoring downward">' + p.join('') + '</svg>'
}

function cf16Utf8Svg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const p: string[] = []
  p.push('<text x="24" y="40" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">A = U+0041 &#8212; one byte</text>')
  p.push('<rect x="24" y="56" width="120" height="46" rx="5" fill="' + accent + '" opacity="0.10"/>')
  p.push('<rect x="24" y="56" width="120" height="46" rx="5" fill="none" stroke="' + accent + '" stroke-width="1.3"/>')
  p.push('<text x="84" y="76" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="middle">0x41</text>')
  p.push('<text x="84" y="94" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">01000001</text>')
  p.push('<text x="160" y="86" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '">1 byte &#8212; ASCII lives intact inside UTF-8</text>')
  p.push('<text x="24" y="150" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">U+0905 (the Devanagari letter read &#39;a&#39;) &#8212; three bytes</text>')
  const bx = [24, 152, 280]
  const bh = ['0xE0', '0xA4', '0x85']
  const bb = ['11100000', '10100100', '10000101']
  const bl = ['lead: 1110 says three', 'continuation: 10', 'continuation: 10']
  for (let i = 0; i < 3; i++) {
    p.push('<rect x="' + bx[i] + '" y="166" width="120" height="46" rx="5" fill="' + accent2 + '" opacity="0.10"/>')
    p.push('<rect x="' + bx[i] + '" y="166" width="120" height="46" rx="5" fill="none" stroke="' + accent2 + '" stroke-width="1.3"/>')
    p.push('<text x="' + (bx[i] + 60) + '" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="middle">' + bh[i] + '</text>')
    p.push('<text x="' + (bx[i] + 60) + '" y="204" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">' + bb[i] + '</text>')
    p.push('<text x="' + (bx[i] + 60) + '" y="230" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + accent2 + '" text-anchor="middle">' + bl[i] + '</text>')
    if (i < 2) p.push('<line x1="' + (bx[i] + 122) + '" y1="189" x2="' + (bx[i] + 128) + '" y2="189" stroke="' + muted + '" stroke-width="1"/>')
  }
  p.push('<text x="24" y="262" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">payload of U+0905 = 0000 100100 000101, dropped into the x-slots of the 1110xxxx 10xxxxxx 10xxxxxx shape</text>')
  p.push('<text x="24" y="282" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '">bytes e0 a4 85 &#8212; the pinned sequence</text>')
  return '<svg viewBox="0 0 500 300" role="img" aria-label="UTF-8 encoding of the letter A as one byte 0x41 compared with the Devanagari letter U+0905 encoded as three bytes e0 a4 85">' + p.join('') + '</svg>'
}

export const blocks16a: Block[] = [
  { kind: 'heading', text: 'Codes Beyond Counting' },
  { kind: 'para', text: 'Seats 1.2 through 1.4 treated binary as an arithmetic machine: positional weights, division ladders, complements, exponent fields. This seat shifts the question. A **code** is an agreed mapping between bit patterns and meanings, and the same eight bits that meant the number 181 in seat 1.3 can mean a decimal digit pair, a letter of the alphabet, a pitch in a musical alphabet, or simply "no error detected here." The pattern is the medium; the interpretation is the code. Nothing about the bits changes when the meaning does — which is exactly why one storage register can serve arithmetic in the morning and text in the afternoon.' },
  { kind: 'para', text: 'Codes divide into two families by how they earn their meaning. A **weighted code** assigns each bit position a numeric weight and lets the pattern’s value be the sum: the 8421 map reads 1001 as $8 + 1 = 9$ because the weights are 8, 4, 2, 1. A **non-weighted code** carries no such arithmetic: excess-3 adds a constant bias to every cell, and the Gray code of section 5 promises only that neighbors differ in one bit — you cannot add Gray codewords and expect sense. Both families appear everywhere in the shelf’s hardware chapters, so the distinction is worth fixing now.' },
  { kind: 'callout', tone: 'definition', title: 'What a code is', text: 'A code is a mapping from bit patterns to meanings, fixed by convention rather than by arithmetic necessity. A weighted code lets position weights do the reading (8421 BCD); a non-weighted code substitutes a rule (a bias, a neighbor promise, a table). The n-bit census — $2^n$ possible patterns — governs every code: use fewer states than you own and the leftovers become either a hazard or a tool.' },
  { kind: 'para', text: 'The census idea does the bookkeeping for every code in this seat. Four bits offer 16 states; a decimal digit needs 10; a letter alphabet needs 26 plus case and punctuation. Wherever demanded states fall short of the census, the unclaimed patterns are **invalid words** — patterns the code promises never to emit. Seat 1.5 made exactly this move in reverse: a Hamming codeword set of 16 out of 128 patterns turned the invalid words into *diagnostic information* — any pattern outside the 16 names the error. BCD will spend its orphans as a hazard to be caught; the Hamming code spends them as a detector. Same census arithmetic, opposite polarity.' },
  { kind: 'terms', items: [
    { term: 'code', def: 'an agreed mapping from bit patterns to meanings; the mapping, not the bits, carries the information' },
    { term: 'weighted code', def: 'a code whose reading rule is a sum of position weights, as in 8421' },
    { term: 'non-weighted code', def: 'a code read by rule or table rather than position weights (excess-3, Gray)' },
    { term: 'invalid word', def: 'a bit pattern a code promises never to emit; in BCD exactly 1010 through 1111' },
    { term: 'register', def: 'a named group of flip-flops holding one word; the medium every later chapter computes through' },
  ] },
  { kind: 'heading', text: 'BCD: Binary-Coded Decimal' },
  { kind: 'para', text: 'Binary-coded decimal is the most direct weighted code imaginable: keep the decimal system, replace each digit’s pencil symbol with a 4-bit cell, and let each cell carry the plain 8421 weights. Digit zero becomes 0000, one becomes 0001, and so on up to nine at 1001 — the ordinary binary spellings of 0 through 9, no surprises. The table below is the whole code; everything else in BCD is bookkeeping around it.' },
  { kind: 'table', caption: 'The BCD 8421 map: ten legal 4-bit cells, one per decimal digit.', head: ['digit', 'code', 'digit', 'code'], rows: [
    ['0', '0000', '5', '0101'],
    ['1', '0001', '6', '0110'],
    ['2', '0010', '7', '0111'],
    ['3', '0011', '8', '1000'],
    ['4', '0100', '9', '1001'],
  ] },
  { kind: 'para', text: 'Encoding a multi-digit number is digit-by-digit, with no carries between cells. The pinned witness: $279$ encodes as 0010 0111 1001 — a 2, a 7, and a 9 standing side by side in their own 4-bit rooms. Compare that with the pure binary of seat 1.2, which packs the same value into 9 bits as $(100010111)_2$. BCD spent 12 bits, binary 9: the difference is the price of legibility, paid again on every number. A calculator that must show you decimal digits has no use for a 9-bit blob it would have to re-divide; it wants the decades pre-separated, even at 33 percent extra width.' },
  { kind: 'para', text: 'Now the census catches up with the design. Four bits own 16 patterns; the code uses 10. The six leftovers — 1010, 1011, 1100, 1101, 1110, 1111 — name no decimal digit and BCD promises never to emit them. They are not garbage to be ignored: any arithmetic circuit fed by BCD operands can *produce* them, and section 3 turns precisely that failure mode into the +6 correction law. The orphans are also the reason a nibble-wide debug display treats 1010 through 1111 as an alarm rather than a letter — in pure hex those patterns would simply be A through F.' },
  { kind: 'figure', caption: 'The 8421 map beside its shadow: the six orphan patterns 1010–1111 that four bits own but BCD never emits.', svg: cf16BcdTableSvg() },
  { kind: 'para', text: 'Why does a code with dead weight survive into the SSD era? Because money is decimal and seat 1.4 proved binary fractions lie. One tenth has no terminating binary spelling — $(0.1)_{10}$ repeats 0011 forever and rounds, which is exactly the 0.1 + 0.2 residue. A BCD digit holds 0 through 9 exactly, so cents and paise store without rounding at all. Seven-segment displays, pocket calculators, metering hardware and financial kernels all keep BCD for the same reason: the code speaks decimal natively, and decimal is what the customer reads.' },
  { kind: 'example',
    title: 'Illustration 1. Encode 279 and 725 in BCD, then audit the width',
    steps: [
      'Take 279 digit by digit: $2$ → 0010, $7$ → 0111, $9$ → 1001; the code is 0010 0111 1001 — the pinned witness, 12 bits wide.',
      'Now 725: $7$ → 0111, $2$ → 0010, $5$ → 0101; the code is 0111 0010 0101, again 12 bits.',
      'So, audit against pure binary: seat 1.2 pins $(279)_{10} = (100010111)_2$ at 9 bits and $(725)_{10} = (1011010101)_2$ at 10 bits.',
      'Now, price the difference: three decimal digits cost 12 BCD bits versus 9–10 binary bits — roughly 20 to 33 percent extra storage for the decimal legibility.',
      'Check: each BCD cell must sit in 0000–1001; both codes pass, no orphan patterns present. Hence the encodings are legal BCD and the width audit is honest.',
    ],
    answer: '279 = 0010 0111 1001 and 725 = 0111 0010 0101 in BCD; 12 bits each against 9 and 10 bits in pure binary.' },
]


// part-dld17-a.ts — CS RUN 17 swarm, seat 1.7 chunk-a (agent DLD17).
// Sections 1-2 of lesson 1.7 'Digital Electronics: Analog and Digital Circuits':
// 'From Bits to Voltages' and 'The Logic Family Datasheet' (first third).
// Also holds the three BODY figure builders of the lesson, self-contained:
//   cf17VoltageLandscapeSvg() — used in THIS stretch (section 2);
//   cf17TruthTableSvg() and cf17ClockChainSvg() — referenced BY NAME in
//   part-dld17-b.ts (sections 3-4); deliberately not redefined there.
// Every number is pinned in pins-dld1.txt (SEAT 1.7) or one honest step from it.
// NM_H for TTL prints as 0.4 V: the engine's 16th-decimal residue on 2.4 - 2.0
// is floating-point dust (seat 1.4) and is never printed in prose.

/* ================================================================ */
/* FIGURE 1 — the voltage landscape: TTL and CMOS guaranteed bands  */
/* on one 0-5 V axis. TTL: VIL 0.8, VIH 2.0, VOL 0.4, VOH 2.4.      */
/* CMOS CD4000 (10%-rails): VIL 1.5, VIH 3.5, VOL 0.05, VOH 4.95.   */
/* Noise margins drawn as the vertical gap guarantee-to-requirement. */
/* ================================================================ */
function cf17VoltageLandscapeSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const ok = '#059669'
  const bad = '#dc2626'
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const Y0 = 356          // y of 0 V
  const PXV = 62          // pixels per volt
  const y = (v: number) => Y0 - PXV * v
  const TW = 150          // track width
  const s: string[] = []
  s.push(`<svg viewBox="0 0 660 400" xmlns="http://www.w3.org/2000/svg" font-family="${F}" role="img" aria-label="The voltage landscape: TTL and CMOS guaranteed voltage bands on one 0 to 5 volt axis. TTL 74xx: input reads LOW at or below 0.8 volts, HIGH at or above 2.0 volts; output LOW never exceeds 0.4 volts, output HIGH never falls below 2.4 volts; noise margins 0.4 volts low and 0.4 volts high. CMOS CD4000: input LOW at or below 1.5 volts, HIGH at or above 3.5 volts; output LOW never exceeds 0.05 volts, output HIGH never falls below 4.95 volts; noise margins 1.45 volts low and 1.45 volts high. Solid lines are output guarantees, dashed lines are input requirements, and the accent arrows mark each noise margin.">`)

  /* light horizontal gridlines at each volt, behind the tracks */
  for (let v = 0; v <= 5; v++) {
    s.push(`<line x1="90" y1="${y(v)}" x2="630" y2="${y(v)}" stroke="${muted}" stroke-opacity="0.12" stroke-width="1"/>`)
  }

  /* shared vertical 0-5 V axis */
  s.push(`<line x1="90" y1="${y(5)}" x2="90" y2="${y(0)}" stroke="${muted}" stroke-width="1.5"/>`)
  for (let v = 0; v <= 5; v++) {
    s.push(`<line x1="84" y1="${y(v)}" x2="90" y2="${y(v)}" stroke="${muted}" stroke-width="1"/>`)
    s.push(`<text x="80" y="${y(v) + 4}" font-size="12" fill="${muted}" text-anchor="end">${v}</text>`)
  }
  s.push(`<text x="85" y="374" font-size="12" fill="${muted}" text-anchor="middle">volts (V)</text>`)

  /* title + track titles */
  s.push(`<text x="330" y="20" font-size="14" fill="${ink}" text-anchor="middle" font-weight="bold">The voltage landscape: both families on one 0&#8211;5 V axis</text>`)
  s.push(`<text x="195" y="38" font-size="13" fill="${ink}" text-anchor="middle" font-weight="bold">TTL 74xx</text>`)
  s.push(`<text x="475" y="38" font-size="13" fill="${ink}" text-anchor="middle" font-weight="bold">CMOS CD4000</text>`)

  /* one track per family: zones, boundary lines, labels, NM arrows */
  const track = (
    tx: number,
    vil: number, vih: number, vol: number, voh: number,
    nmLoLabel: string, nmHiLabel: string,
    hiZone: string, loZone: string
  ) => {
    s.push(`<rect x="${tx}" y="${y(vih)}" width="${TW}" height="${y(vil) - y(vih)}" fill="${muted}" fill-opacity="0.10"/>`)
    s.push(`<rect x="${tx}" y="${y(5)}" width="${TW}" height="${y(vih) - y(5)}" fill="${ok}" fill-opacity="0.12"/>`)
    s.push(`<rect x="${tx}" y="${y(vil)}" width="${TW}" height="${y(0) - y(vil)}" fill="${bad}" fill-opacity="0.12"/>`)
    s.push(`<rect x="${tx}" y="${y(5)}" width="${TW}" height="${y(0) - y(5)}" fill="none" stroke="${ink}" stroke-opacity="0.15"/>`)
    /* dashed input requirements, solid output guarantees */
    s.push(`<line x1="${tx}" y1="${y(vil)}" x2="${tx + TW}" y2="${y(vil)}" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 3"/>`)
    s.push(`<line x1="${tx}" y1="${y(vih)}" x2="${tx + TW}" y2="${y(vih)}" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 3"/>`)
    s.push(`<line x1="${tx}" y1="${y(vol)}" x2="${tx + TW}" y2="${y(vol)}" stroke="${bad}" stroke-width="2"/>`)
    s.push(`<line x1="${tx}" y1="${y(voh)}" x2="${tx + TW}" y2="${y(voh)}" stroke="${ok}" stroke-width="2"/>`)
    /* in-zone captions */
    s.push(`<text x="${tx + TW / 2}" y="${(y(vih) + y(5)) / 2 + 24}" font-size="12" fill="${muted}" text-anchor="middle">${hiZone}</text>`)
    s.push(`<text x="${tx + TW / 2}" y="${y(0) - 9}" font-size="12" fill="${muted}" text-anchor="middle">${loZone}</text>`)
    s.push(`<text x="${tx + TW / 2}" y="${(y(vil) + y(vih)) / 2 + 4}" font-size="12" fill="${muted}" text-anchor="middle">no guarantee</text>`)
    /* noise-margin double arrows between guarantee and requirement */
    const vArrow = (ax: number, yTop: number, yBot: number) => {
      s.push(`<line x1="${ax}" y1="${yTop + 3}" x2="${ax}" y2="${yBot - 3}" stroke="${accent}" stroke-width="1.5"/>`)
      s.push(`<polygon points="${ax},${yTop} ${ax - 3.5},${yTop + 5} ${ax + 3.5},${yTop + 5}" fill="${accent}"/>`)
      s.push(`<polygon points="${ax},${yBot} ${ax - 3.5},${yBot - 5} ${ax + 3.5},${yBot - 5}" fill="${accent}"/>`)
    }
    vArrow(tx + 8, y(voh) + 3, y(vih) - 3)
    s.push(`<text x="${tx + 16}" y="${(y(voh) + y(vih)) / 2 + 4}" font-size="12" fill="${accent}">${nmHiLabel}</text>`)
    vArrow(tx + 8, y(vil) + 3, y(vol) - 3)
    s.push(`<text x="${tx + 16}" y="${(y(vil) + y(vol)) / 2 + 4}" font-size="12" fill="${accent}">${nmLoLabel}</text>`)
  }

  track(120, 0.8, 2.0, 0.4, 2.4, 'NM_L 0.4 V', 'NM_H 0.4 V', 'input HIGH: 2.0–5 V', 'input LOW: 0–0.8 V')
  track(400, 1.5, 3.5, 0.05, 4.95, 'NM_L 1.45 V', 'NM_H 1.45 V', 'input HIGH: 3.5–5 V', 'input LOW: 0–1.5 V')

  /* right-hand value labels for TTL */
  s.push(`<text x="276" y="${y(2.4) + 4}" font-size="12" fill="${ok}">VOH 2.4 V</text>`)
  s.push(`<text x="276" y="${y(2.0) + 4}" font-size="12" fill="${muted}">VIH 2.0 V</text>`)
  s.push(`<text x="276" y="${y(0.8) + 4}" font-size="12" fill="${muted}">VIL 0.8 V</text>`)
  s.push(`<text x="276" y="${y(0.4) + 4}" font-size="12" fill="${bad}">VOL 0.4 V</text>`)
  /* right-hand value labels for CMOS */
  s.push(`<text x="556" y="${y(4.95) + 4}" font-size="12" fill="${ok}">VOH 4.95 V</text>`)
  s.push(`<text x="556" y="${y(3.5) + 4}" font-size="12" fill="${muted}">VIH 3.5 V</text>`)
  s.push(`<text x="556" y="${y(1.5) + 4}" font-size="12" fill="${muted}">VIL 1.5 V</text>`)
  s.push(`<text x="556" y="${y(0.05) + 4}" font-size="12" fill="${bad}">VOL 0.05 V</text>`)

  /* legend */
  s.push(`<rect x="130" y="373" width="12" height="12" fill="${bad}" fill-opacity="0.12" stroke="${bad}" stroke-opacity="0.5"/>`)
  s.push(`<text x="148" y="383" font-size="12" fill="${muted}">input LOW zone</text>`)
  s.push(`<rect x="255" y="373" width="12" height="12" fill="${muted}" fill-opacity="0.10" stroke="${muted}" stroke-opacity="0.5"/>`)
  s.push(`<text x="273" y="383" font-size="12" fill="${muted}">indeterminate zone</text>`)
  s.push(`<rect x="405" y="373" width="12" height="12" fill="${ok}" fill-opacity="0.12" stroke="${ok}" stroke-opacity="0.5"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="423" y="383" font-size="12" fill="${muted}">input HIGH zone</text>`)
  s.push(`<line x1="520" y1="379" x2="540" y2="379" stroke="${ok}" stroke-width="2"/>`)
  s.push(`<text x="546" y="383" font-size="12" fill="${muted}">output guarantee</text>`)
  s.push('</svg>')
  return s.join('')
}

/* ================================================================ */
/* FIGURE 2 — six gate symbols with their pinned truth-table rows   */
/* (AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001)    */
/* plus the NOT strip (1 -> 0, 0 -> 1). Inputs run 00, 01, 10, 11.  */
/* ================================================================ */
function cf17TruthTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const s: string[] = []
  s.push(`<svg viewBox="0 0 672 436" xmlns="http://www.w3.org/2000/svg" font-family="${F}" role="img" aria-label="Six two-input gates, each drawn with its symbol beside a four-row truth table, plus a NOT strip. Inputs run in the standard order 00, 01, 10, 11. AND outputs 0001; OR outputs 0111; NAND outputs 1110; NOR outputs 1000; XOR outputs 0110; XNOR outputs 1001. The NOT strip maps its single input 1 to 0 and 0 to 1.">`)
  s.push(`<text x="336" y="26" font-size="14" fill="${ink}" text-anchor="middle" font-weight="bold">Six gates and a NOT &#8212; symbols with their pinned output rows</text>`)

  const gates = [
    { name: 'AND', type: 'and', bubble: false, row: '0001' },
    { name: 'OR', type: 'or', bubble: false, row: '0111' },
    { name: 'NAND', type: 'and', bubble: true, row: '1110' },
    { name: 'NOR', type: 'or', bubble: true, row: '1000' },
    { name: 'XOR', type: 'xor', bubble: false, row: '0110' },
    { name: 'XNOR', type: 'xor', bubble: true, row: '1001' },
  ]
  const cols = [16, 240, 464]
  const rows = [50, 224]

  gates.forEach((g, i) => {
    const px = cols[i % 3]
    const py = rows[Math.floor(i / 3)]
    const ym = py + 76
    const y1 = py + 54
    const y2 = py + 98
    const sy1 = ym - 11
    const sy2 = ym + 11
    /* panel card */
    s.push(`<rect x="${px}" y="${py}" width="200" height="158" rx="8" fill="none" stroke="${ink}" stroke-opacity="0.12"/>`)
    s.push(`<text x="${px + 100}" y="${py + 16}" font-size="13" fill="${ink}" text-anchor="middle" font-weight="bold">${g.name}</text>`)
    /* gate body */
    if (g.type === 'and') {
      s.push(`<path d="M ${px + 24} ${y1} L ${px + 50} ${y1} A 22 22 0 0 1 ${px + 50} ${y2} L ${px + 24} ${y2} Z" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
    } else {
      if (g.type === 'xor') {
        s.push(`<path d="M ${px + 18} ${y1} Q ${px + 38} ${ym} ${px + 18} ${y2}" fill="none" stroke="${accent}" stroke-width="1.5"/>`)
      }
      s.push(`<path d="M ${px + 28} ${y1} Q ${px + 48} ${ym} ${px + 28} ${y2} Q ${px + 54} ${y2} ${px + 72} ${ym} Q ${px + 54} ${y1} ${px + 28} ${y1} Z" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
    }
    /* input wires + labels */
    const stubEnd = g.type === 'and' ? px + 24 : g.type === 'or' ? px + 36 : px + 26
    s.push(`<line x1="${px + 16}" y1="${sy1}" x2="${stubEnd}" y2="${sy1}" stroke="${ink}" stroke-width="1.5"/>`)
    s.push(`<line x1="${px + 16}" y1="${sy2}" x2="${stubEnd}" y2="${sy2}" stroke="${ink}" stroke-width="1.5"/>`)
    s.push(`<text x="${px + 12}" y="${sy1 + 4}" font-size="12" fill="${ink}" text-anchor="end">A</text>`)
    s.push(`<text x="${px + 12}" y="${sy2 + 4}" font-size="12" fill="${ink}" text-anchor="end">B</text>`)
    /* output wire, optional bubble, Y label */
    if (g.bubble) {
      s.push(`<circle cx="${px + 77}" cy="${ym}" r="5" fill="none" stroke="${accent}" stroke-width="1.5"/>`)
      s.push(`<line x1="${px + 82}" y1="${ym}" x2="${px + 94}" y2="${ym}" stroke="${ink}" stroke-width="1.5"/>`)
      s.push(`<text x="${px + 100}" y="${ym + 4}" font-size="12" fill="${ink}">Y</text>`)
    } else {
      s.push(`<line x1="${px + 72}" y1="${ym}" x2="${px + 86}" y2="${ym}" stroke="${ink}" stroke-width="1.5"/>`)
      s.push(`<text x="${px + 92}" y="${ym + 4}" font-size="12" fill="${ink}">Y</text>`)
    }
    /* mini truth table: inputs 00, 01, 10, 11 -> pinned output digit */
    const tx = px + 112
    s.push(`<text x="${tx + 6}" y="${py + 42}" font-size="12" fill="${muted}" text-anchor="middle">A</text>`)
    s.push(`<text x="${tx + 26}" y="${py + 42}" font-size="12" fill="${muted}" text-anchor="middle">B</text>`)
    s.push(`<text x="${tx + 56}" y="${py + 42}" font-size="12" fill="${accent}" text-anchor="middle" font-weight="bold">Y</text>`)
    s.push(`<line x1="${tx}" y1="${py + 50}" x2="${tx + 66}" y2="${py + 50}" stroke="${muted}" stroke-opacity="0.5" stroke-width="1"/>`)
    s.push(`<line x1="${tx + 42}" y1="${py + 34}" x2="${tx + 42}" y2="${py + 130}" stroke="${muted}" stroke-opacity="0.5" stroke-width="1"/>`)
    for (let k = 0; k < 4; k++) {
      const ry = py + 66 + 18 * k
      const av = (k >> 1) & 1
      const bv = k & 1
      s.push(`<text x="${tx + 6}" y="${ry}" font-size="12" fill="${ink}" text-anchor="middle">${av}</text>`)
      s.push(`<text x="${tx + 26}" y="${ry}" font-size="12" fill="${ink}" text-anchor="middle">${bv}</text>`)
      s.push(`<text x="${tx + 56}" y="${ry}" font-size="12.5" fill="${accent}" text-anchor="middle" font-weight="bold">${g.row[k]}</text>`)
    }
    s.push(`<text x="${px + 100}" y="${py + 146}" font-size="12" text-anchor="middle"><tspan fill="${muted}">output row </tspan><tspan fill="${accent}" font-weight="bold">${g.row}</tspan></text>`)
  })

  /* NOT strip */
  s.push(`<rect x="16" y="398" width="648" height="30" rx="8" fill="${accent}" fill-opacity="0.05" stroke="${ink}" stroke-opacity="0.12"/>`)
  s.push(`<text x="26" y="418" font-size="13" fill="${ink}" font-weight="bold">NOT</text>`)
  s.push(`<text x="66" y="417" font-size="12" fill="${ink}" text-anchor="middle">A</text>`)
  s.push(`<line x1="72" y1="413" x2="88" y2="413" stroke="${ink}" stroke-width="1.5"/>`)
  s.push(`<path d="M 88 403 L 88 423 L 110 413 Z" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<circle cx="115" cy="413" r="4.5" fill="none" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<line x1="119.5" y1="413" x2="132" y2="413" stroke="${ink}" stroke-width="1.5"/>`)
  s.push(`<text x="136" y="417" font-size="12" fill="${ink}">Y</text>`)
  s.push(`<text x="156" y="417" font-size="12.5" fill="${ink}">1 &#8594; 0, 0 &#8594; 1</text>`)
  s.push(`<text x="652" y="417" font-size="12" fill="${muted}" text-anchor="end">the third elementary operation &#8212; one input, one output</text>`)
  s.push('</svg>')
  return s.join('')
}

/* ================================================================ */
/* FIGURE 3 — timing: a 1 MHz clock (period 1 us = 1000 ns) on top, */
/* and a 12-gate chain at 8 ns/gate below, its cumulative-delay     */
/* staircase ending at 96 ns.                                       */
/* ================================================================ */
function cf17ClockChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const s: string[] = []
  s.push(`<svg viewBox="0 0 660 420" xmlns="http://www.w3.org/2000/svg" font-family="${F}" role="img" aria-label="Top: a 1 MHz clock waveform, high and low levels alternating with period T of 1 microsecond, that is 1000 nanoseconds. Bottom: a chain of 12 gates, each adding 8 nanoseconds of propagation delay, with a cumulative-delay staircase rising one 8-nanosecond step per gate to 96 nanoseconds after the twelfth gate. One 1 microsecond period budgets 1000 divided by 8, which is 125 gate delays; the 12-gate path spends 96 nanoseconds of that budget.">`)

  /* title */
  s.push(`<text x="330" y="22" font-size="14" fill="${ink}" text-anchor="middle" font-weight="bold">One clock, one chain: 1 MHz sets the beat; 12 gates &#215; 8 ns = 96 ns</text>`)

  /* --- top panel: the 1 MHz clock --- */
  s.push(`<text x="80" y="56" font-size="12.5" fill="${ink}" font-weight="bold">clock waveform @ 1 MHz</text>`)
  for (const gx of [217.5, 355, 492.5]) {
    s.push(`<line x1="${gx}" y1="64" x2="${gx}" y2="108" stroke="${muted}" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3 3"/>`)
  }
  s.push(`<path d="M 80 72 H 217.5 V 102 H 355 V 72 H 492.5 V 102 H 630" fill="none" stroke="${accent}" stroke-width="2"/>`)
  s.push(`<text x="76" y="76" font-size="12" fill="${muted}" text-anchor="end">HIGH</text>`)
  s.push(`<text x="76" y="106" font-size="12" fill="${muted}" text-anchor="end">LOW</text>`)
  /* period brace with double arrowheads */
  s.push(`<line x1="80" y1="116" x2="355" y2="116" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<polygon points="80,116 85,112.5 85,119.5" fill="${accent}"/>`)
  s.push(`<polygon points="355,116 350,112.5 350,119.5" fill="${accent}"/>`)
  s.push(`<text x="217.5" y="132" font-size="12.5" fill="${accent}" text-anchor="middle">T = 1 &#181;s = 1000 ns</text>`)
  s.push(`<text x="80" y="150" font-size="12" fill="${muted}" text-anchor="middle">0 ns</text>`)
  s.push(`<text x="355" y="150" font-size="12" fill="${muted}" text-anchor="middle">1000 ns</text>`)
  s.push(`<text x="630" y="150" font-size="12" fill="${muted}" text-anchor="middle">2000 ns</text>`)

  /* --- bottom panel: the 12-gate chain --- */
  s.push(`<text x="80" y="176" font-size="12.5" fill="${ink}" font-weight="bold">a 12-gate chain &#8212; each gate adds 8 ns of propagation delay</text>`)
  for (let i = 0; i < 12; i++) {
    const bx = 80 + 41 * i
    s.push(`<rect x="${bx}" y="184" width="30" height="30" rx="3" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.2"/>`)
    if (i < 11) s.push(`<line x1="${bx + 30}" y1="199" x2="${bx + 41}" y2="199" stroke="${accent}" stroke-width="1.5"/>`)
  }
  s.push(`<line x1="64" y1="199" x2="80" y2="199" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<polygon points="80,199 75,196.5 75,201.5" fill="${accent}"/>`)
  s.push(`<text x="60" y="203" font-size="12" fill="${muted}" text-anchor="end">in</text>`)
  s.push(`<line x1="561" y1="199" x2="575" y2="199" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<polygon points="575,199 570,196.5 570,201.5" fill="${accent}"/>`)
  s.push(`<text x="579" y="203" font-size="12" fill="${muted}">out</text>`)

  /* cumulative-delay staircase: 12 steps of 8 ns, x = 80 + 5.125*t, y = 330 - 0.7292*d */
  let d = `M 80 330`
  for (let i = 1; i <= 12; i++) {
    const xs = 80 + 41 * i
    const ys = 330 - (8 * i / 96) * 70
    d += ` H ${xs} V ${ys.toFixed(2)}`
  }
  s.push(`<path d="${d}" fill="none" stroke="${accent2}" stroke-width="2"/>`)
  s.push(`<circle cx="572" cy="260" r="3" fill="${accent2}"/>`)
  s.push(`<line x1="572" y1="260" x2="628" y2="260" stroke="${accent2}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 3"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="628" y="254" font-size="12.5" fill="${accent2}" text-anchor="end" font-weight="bold">96 ns after 12 gates</text>`)

  /* delay axis */
  s.push(`<line x1="80" y1="330" x2="630" y2="330" stroke="${muted}" stroke-width="1.5"/>`)
  for (const t of [0, 24, 48, 72, 96]) {
    const ax = 80 + (t / 96) * 492
    s.push(`<line x1="${ax}" y1="330" x2="${ax}" y2="335" stroke="${muted}" stroke-width="1"/>`)
    s.push(`<text x="${ax}" y="349" font-size="12" fill="${muted}" text-anchor="middle">${t === 96 ? '96 ns' : t}</text>`)
  }
  s.push(`<text x="355" y="367" font-size="12" fill="${muted}" text-anchor="middle">cumulative delay along the chain (ns)</text>`)
  s.push(`<text x="330" y="400" font-size="12" fill="${muted}" text-anchor="middle">One 1 &#181;s period budgets 1000 ns &#247; 8 ns = 125 gate delays; the 12-gate path spends 96 ns of them.</text>`)
  s.push('</svg>')
  return s.join('')
}

/* ================================================================ */
/* BLOCKS — spec sections 1-2 (first third of the lesson)           */
/* ================================================================ */
function cf17NoiseMarginSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const p: string[] = []
  const panels = [
    { x: 30, name: 'TTL 74xx', voh: 2.4, vih: 2.0, vil: 0.8, vol: 0.4, nmh: '0.4 V', nml: '0.4 V' },
    { x: 292, name: 'CMOS CD4000', voh: 4.95, vih: 3.5, vil: 1.5, vol: 0.05, nmh: '1.45 V', nml: '1.45 V' },
  ]
  const yv = (v: number) => 56 + (5 - v) * 30
  for (const pan of panels) {
    p.push('<text x="' + (pan.x + 100) + '" y="40" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="middle" font-weight="600">' + pan.name + '</text>')
    p.push('<line x1="' + pan.x + '" y1="' + yv(5) + '" x2="' + (pan.x + 200) + '" y2="' + yv(5) + '" stroke="' + muted + '" stroke-width="0.8"/>')
    p.push('<line x1="' + pan.x + '" y1="' + yv(0) + '" x2="' + (pan.x + 200) + '" y2="' + yv(0) + '" stroke="' + muted + '" stroke-width="1"/>')
    p.push('<text x="' + (pan.x + 206) + '" y="' + (yv(5) + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '">5 V</text>')
    p.push('<text x="' + (pan.x + 206) + '" y="' + (yv(0) + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '">0</text>')
    const lv = [
      { v: pan.voh, c: accent, t: 'VOHmin ' + pan.voh },
      { v: pan.vih, c: ink, t: 'VIHmin ' + pan.vih },
      { v: pan.vil, c: ink, t: 'VILmax ' + pan.vil },
      { v: pan.vol, c: accent, t: 'VOLmax ' + pan.vol },
    ]
    for (const l of lv) {
      p.push('<line x1="' + pan.x + '" y1="' + yv(l.v) + '" x2="' + (pan.x + 200) + '" y2="' + yv(l.v) + '" stroke="' + l.c + '" stroke-width="1.4"/>')
      const rightSide = l.c === ink
      p.push('<text x="' + (rightSide ? pan.x + 200 : pan.x) + '" y="' + (yv(l.v) - 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="' + ink + '"' + (rightSide ? ' text-anchor="end"' : '') + '>' + l.t + '</text>')
    }
    p.push('<line x1="' + (pan.x + 212) + '" y1="' + yv(pan.voh) + '" x2="' + (pan.x + 212) + '" y2="' + yv(pan.vih) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<line x1="' + (pan.x + 207) + '" y1="' + yv(pan.voh) + '" x2="' + (pan.x + 217) + '" y2="' + yv(pan.voh) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<line x1="' + (pan.x + 207) + '" y1="' + yv(pan.vih) + '" x2="' + (pan.x + 217) + '" y2="' + yv(pan.vih) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<text x="' + (pan.x + 224) + '" y="' + ((yv(pan.voh) + yv(pan.vih)) / 2 + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '" font-weight="600">' + pan.nmh + '</text>')
    p.push('<line x1="' + (pan.x + 212) + '" y1="' + yv(pan.vil) + '" x2="' + (pan.x + 212) + '" y2="' + yv(pan.vol) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<line x1="' + (pan.x + 207) + '" y1="' + yv(pan.vil) + '" x2="' + (pan.x + 217) + '" y2="' + yv(pan.vil) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<line x1="' + (pan.x + 207) + '" y1="' + yv(pan.vol) + '" x2="' + (pan.x + 217) + '" y2="' + yv(pan.vol) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<text x="' + (pan.x + 224) + '" y="' + ((yv(pan.vil) + yv(pan.vol)) / 2 + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '" font-weight="600">' + pan.nml + '</text>')
  }
  p.push('<text x="30" y="238" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">each margin: a driver&#39;s guaranteed output minus the load&#39;s required input,</text>')
  p.push('<text x="30" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">NM_H = VOHmin - VIHmin and NM_L = VILmax - VOLmax, priced on the same 0-5 V scale</text>')
  return '<svg viewBox="0 0 600 280" role="img" aria-label="Two noise-margin panels: TTL at 2.4 2.0 0.8 and 0.4 volts giving 0.4 volt margins, CMOS at 4.95 3.5 1.5 and 0.05 volts giving 1.45 volt margins">' + p.join('') + '</svg>'
}

function cf17CounterWrapSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const p: string[] = []
  const x0 = 46, x1 = 490, y = 96
  p.push('<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="' + muted + '" stroke-width="1.4"/>')
  const ticks = [
    { v: 0, t: '0' },
    { v: 16384, t: '16,384' },
    { v: 32768, t: '32,768 = 2¹⁵' },
    { v: 49152, t: '49,152' },
    { v: 65536, t: '65,536 = 2¹⁶' },
  ]
  for (const tick of ticks) {
    const x = x0 + (tick.v / 65536) * (x1 - x0)
    p.push('<line x1="' + x + '" y1="' + (y - 7) + '" x2="' + x + '" y2="' + (y + 7) + '" stroke="' + ink + '" stroke-width="1.3"/>')
    p.push('<text x="' + x + '" y="' + (y - 14) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="' + ink + '" text-anchor="middle">' + tick.t + '</text>')
  }
  p.push('<path d="M ' + (x1 - 4) + ' ' + (y + 16) + ' C ' + (x1 - 60) + ' ' + (y + 52) + ', ' + (x0 + 60) + ' ' + (y + 52) + ', ' + (x0 + 4) + ' ' + (y + 16) + '" fill="none" stroke="' + accent + '" stroke-width="1.4"/>')
  p.push('<path d="M ' + (x0 + 4) + ' ' + (y + 16) + ' l 10 2 l -6 8 z" fill="' + accent + '"/>')
  p.push('<text x="' + ((x0 + x1) / 2) + '" y="' + (y + 72) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent + '" text-anchor="middle">on the 65,536th tick the count rolls back to 0 &#8212; the wrap</text>')
  p.push('<text x="46" y="200" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">fed at 1 MHz, one tick costs 1 us:</text>')
  p.push('<text x="46" y="222" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">65,536 counts x 1 us = 65,536 us = 0.065536 s = 65.536 ms per sweep</text>')
  p.push('<text x="46" y="248" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '">the same 2¹⁶ census seat 1.1 priced as 65,536 &#8212; now wearing a clock</text>')
  return '<svg viewBox="0 0 540 270" role="img" aria-label="The 2 to the 16 counter wrap timeline: 65536 counts of one microsecond each sweep 65.536 milliseconds before rolling over to zero">' + p.join('') + '</svg>'
}

function cf17InterfaceSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626', success = '#059669'
  const p: string[] = []
  p.push('<rect x="24" y="40" width="150" height="66" rx="6" fill="' + accent + '" opacity="0.10"/>')
  p.push('<text x="99" y="66" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="middle">TTL driver</text>')
  p.push('<text x="99" y="86" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">VOL 0.4 / VOH 2.4</text>')
  p.push('<rect x="360" y="40" width="150" height="66" rx="6" fill="' + accent + '" opacity="0.10"/>')
  p.push('<text x="435" y="66" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="middle">CMOS load</text>')
  p.push('<text x="435" y="86" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">VIL 1.5 / VIH 3.5</text>')
  p.push('<line x1="174" y1="62" x2="360" y2="62" stroke="' + success + '" stroke-width="1.6"/>')
  p.push('<text x="267" y="52" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '" text-anchor="middle" font-weight="600">LOW: 0.4 &lt; 1.5 &#8212; passes</text>')
  p.push('<text x="267" y="76" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="' + muted + '" text-anchor="middle">margin 1.5 - 0.4 = 1.1 V</text>')
  p.push('<line x1="174" y1="94" x2="360" y2="94" stroke="' + danger + '" stroke-width="1.6" stroke-dasharray="6 4"/>')
  p.push('<text x="267" y="106" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + danger + '" text-anchor="middle" font-weight="600">HIGH: 2.4 &lt; 3.5 &#8212; fails by 1.1 V</text>')
  p.push('<rect x="30" y="140" width="140" height="58" rx="6" fill="' + success + '" opacity="0.10"/>')
  p.push('<text x="100" y="163" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="middle">the fix: pull-up</text>')
  p.push('<text x="100" y="182" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">resistor to +5 V</text>')
  p.push('<line x1="170" y1="169" x2="240" y2="169" stroke="' + accent + '" stroke-width="1.6"/>')
  p.push('<rect x="240" y="160" width="14" height="18" fill="none" stroke="' + ink + '" stroke-width="1.6"/>')
  p.push('<line x1="254" y1="169" x2="286" y2="169" stroke="' + accent + '" stroke-width="1.6"/>')
  p.push('<line x1="286" y1="169" x2="286" y2="128" stroke="' + ink + '" stroke-width="1.6"/>')
  p.push('<text x="292" y="124" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + ink + '">+5 V</text>')
  p.push('<text x="330" y="173" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '">the resistor lifts the high level toward 5 V</text>')
  p.push('<text x="330" y="191" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '">clearing the 3.5 V threshold</text>')
  p.push('<text x="24" y="232" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">the reverse trip (CMOS driving TTL) passes on margins but pays in sourcing current,</text>')
  p.push('<text x="24" y="252" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">which caps the fan-out below the datasheet&#39;s 50 &#8212; mixed-family design is priced design</text>')
  return '<svg viewBox="0 0 540 270" role="img" aria-label="TTL to CMOS interfacing: the low level passes with a 1.1 volt margin, the high level fails by 1.1 volts, and a pull-up resistor to plus 5 volts repairs it">' + p.join('') + '</svg>'
}

export const blocks17a: Block[] = [
  /* ---------------- 1. From Bits to Voltages ---------------- */
  { kind: 'heading', text: 'From Bits to Voltages' },
  { kind: 'para', text: 'Seat 1.1 made a promise and priced it. Hold information in two voltage levels instead of ten, it said, and noise stops being a threat: on a 5 V swing the two levels sit 2.500 V apart where ten levels would sit 0.500 V apart — a 5:1 margin ratio — and with noise of roughly 0.3 V the chance of misreading a level falls to about $3.091 \\times 10^{-5}$ per boundary, against about $4.047 \\times 10^{-1}$ for the crowded ten-level scheme: roughly 13,092 times safer at every boundary. But a promise priced on paper is not yet a machine. Something has to actually produce those two voltages, hold them under load, and guarantee them across temperature, manufacturing variation, and a noisy afternoon. This lesson opens the case and shows the machinery: the transistor that draws the two levels, the datasheet that guarantees them, the gates that combine them, and the clock that paces them.' },
  { kind: 'para', text: 'The producer of the two levels is the **transistor** — a three-terminal device in which a small control signal at one terminal (the *gate* of a field-effect transistor, the *base* of a bipolar one — regrettably, a different "gate" from the logic gates arriving in the next section) governs whether current can flow between the other two. Used flat-out, it is not an amplifier but a **switch**: one state conducts, the other blocks. Wire the switch against a resistor across the supply, and the two states become two voltages. Arrange the transistor between the output node and the +5 V rail, with a resistor pulling the node toward ground: switch OFF, and the node rests near 0 V; switch ON, and the node is pulled up toward 5 V. Two levels, delivered — not the ideal 0 and 5 of seat 1.1\'s arithmetic, but voltages close enough to the rails that the *distance from the extremes* can be budgeted, guaranteed, and trusted.' },
  { kind: 'para', text: 'That recipe — which transistor technology, which circuit arrangement, which supply voltage — is a design decision, and whole industries have standardized around the main choices. A **logic family** is a named recipe: a transistor technology, a supply voltage, and a set of guaranteed voltage bands shared by every chip built to that recipe, so that any two chips of the family can be wired together without surprises. The two families this lesson follows are **TTL** (Transistor-Transistor Logic), built from bipolar transistors and sold as the 74xx series, and **CMOS** (Complementary Metal-Oxide-Semiconductor), built from field-effect transistors in complementary pairs and sold as the CD4000 series and its faster descendants. Both speak the same two-level language of seat 1.1; they differ in where exactly they draw the lines — and the lines are written down in a document every engineer must learn to read: the datasheet.' },
  { kind: 'callout', tone: 'definition', title: 'Logic family', text: 'A **logic family** is a standardized recipe for building digital circuits — a transistor technology, a supply voltage, and a published set of guaranteed input and output voltage bands. Chips of one family interconnect cleanly because they made the same promises; mixing families requires checking the promises of one against the other, which is exactly the business of the datasheet numbers below.' },

  /* ---------------- 2. The Logic Family Datasheet ---------------- */
  { kind: 'heading', text: 'The Logic Family Datasheet' },
  { kind: 'para', text: 'A **datasheet** is the manufacturer\'s contract. For connecting gates, the whole contract compresses to four numbers, two per side. On the input side: $\\text{VIL}_{\\max}$, the largest input voltage the gate is still guaranteed to read as LOW — anything at or below it is a legal 0 — and $\\text{VIH}_{\\min}$, the smallest input voltage the gate is still guaranteed to read as HIGH — anything at or above it is a legal 1. Between the two sits an **indeterminate band** the gate refuses to interpret, precisely the region a legal signal must never enter. On the output side: $\\text{VOL}_{\\max}$, the highest voltage the gate can produce while carrying a 0, and $\\text{VOH}_{\\min}$, the lowest voltage it can produce while carrying a 1. All four are worst-case guarantees — promised across the family\'s rated supply and temperature range, not merely in a friendly lab.' },
  { kind: 'para', text: 'The guarantees become a safety budget by subtraction. The driver\'s worst output for a level minus the receiver\'s strictest requirement for that same level is the **noise margin**: the voltage an unwanted disturbance can add to a wire before a legal level could possibly be misread. There is one margin per level, and both are pinned for TTL\'s 5 V datasheet-typical case. Low side: the receiver accepts anything up to $\\text{VIL}_{\\max} = 0.8$ V and the driver\'s worst low is $\\text{VOL}_{\\max} = 0.4$ V, so $\\text{NM}_L = 0.8 - 0.4 = 0.4$ V. High side: the driver guarantees at least $\\text{VOH}_{\\min} = 2.4$ V while the receiver demands $\\text{VIH}_{\\min} = 2.0$ V, so $\\text{NM}_H = 2.4 - 2.0 = 0.4$ V. Both subtractions are decimal-clean on paper; computed on binary floating-point hardware they can leave a speck of residue in the sixteenth decimal place — seat 1.4\'s shadow reaching into electronics — and the printed datasheet answer sweeps it to 0.4 V.' },
  { kind: 'equation', latex: '\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max} \\qquad\\qquad \\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}', note: 'Per level: the gap between what the driver\'s worst case delivers and what the receiver\'s worst case demands. Both margins must be positive for two chips to talk.' },
  { kind: 'para', text: 'CMOS plays the same game with different numbers. For the CD4000 family at a 5 V supply — the datasheet\'s *10%-rails* specification — the output guarantees are $\\text{VOL}_{\\max} = 0.05$ V and $\\text{VOH}_{\\min} = 4.95$ V: within a twentieth of a volt of perfect 0 and perfect 5. The input thresholds sit at 30% and 70% of the supply: $\\text{VIL}_{\\max} = 1.5$ V and $\\text{VIH}_{\\min} = 3.5$ V. Subtracting in exactly the same way gives $\\text{NM}_L = 1.5 - 0.05 = 1.45$ V and $\\text{NM}_H = 4.95 - 3.5 = 1.45$ V — roughly 3.6 times TTL\'s 0.4 V on both levels. Notice why: CMOS\'s output guarantee nearly touches the rails while its input thresholds are pushed far apart, so the forbidden band is flanked by wide, well-defended territories on both sides. And because those thresholds are *fractions of the supply*, they slide proportionally when the rail changes — a flexibility TTL\'s fixed bipolar thresholds do not have.' },
  { kind: 'figure', caption: 'The voltage landscape: both families on one 0–5 V axis. For each family, solid lines mark the output guarantees ($\\text{VOL}_{\\max}$, $\\text{VOH}_{\\min}$) and dashed lines the input requirements ($\\text{VIL}_{\\max}$, $\\text{VIH}_{\\min}$); the accent arrow between a guarantee and its requirement is the noise margin — 0.4 V at both levels for TTL, 1.45 V for CMOS.', svg: cf17VoltageLandscapeSvg() },
  { kind: 'table', caption: 'The datasheet contract at a 5 V supply, datasheet-typical. Each margin is the pinned subtraction of the two rows above it.', head: ['guarantee', 'TTL 74xx', 'CMOS CD4000'], rows: [
    ['$\\text{VIL}_{\\max}$ — input reads LOW at or below', '0.8 V', '1.5 V'],
    ['$\\text{VIH}_{\\min}$ — input reads HIGH at or above', '2.0 V', '3.5 V'],
    ['$\\text{VOL}_{\\max}$ — worst output LOW', '0.4 V', '0.05 V'],
    ['$\\text{VOH}_{\\min}$ — worst output HIGH', '2.4 V', '4.95 V'],
    ['$\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max}$', '0.4 V', '1.45 V'],
    ['$\\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}$', '0.4 V', '1.45 V'],
  ] },
  { kind: 'terms', items: [
    { term: 'VIL(max)', def: 'The largest input voltage a gate is guaranteed to read as LOW. TTL: 0.8 V; CD4000: 1.5 V.' },
    { term: 'VIH(min)', def: 'The smallest input voltage a gate is guaranteed to read as HIGH. TTL: 2.0 V; CD4000: 3.5 V.' },
    { term: 'VOL(max)', def: 'The highest voltage a driver can produce while carrying a legal LOW. TTL: 0.4 V; CD4000: 0.05 V.' },
    { term: 'VOH(min)', def: 'The lowest voltage a driver can produce while carrying a legal HIGH. TTL: 2.4 V; CD4000: 4.95 V.' },
    { term: 'Noise margin (NM_L, NM_H)', def: 'The slack between a driver\'s worst-case output and the receiver\'s strictest requirement for that level: $\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max}$ and $\\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}$. TTL: 0.4 V each; CD4000: 1.45 V each.' },
    { term: 'Indeterminate band', def: 'The voltage interval between $\\text{VIL}_{\\max}$ and $\\text{VIH}_{\\min}$ where a gate\'s reading is not guaranteed; legal signals must never rest there.' },
  ] },
  { kind: 'example', title: 'Illustration 1. Price the high-level noise margin of a TTL-to-TTL link.', steps: [
    'Take the two HIGH-level entries of the TTL contract: the driver guarantees $\\text{VOH}_{\\min} = 2.4$ V, and the receiver requires $\\text{VIH}_{\\min} = 2.0$ V.',
    'So, the high-level noise margin is the driver\'s worst output minus the receiver\'s strictest input: $\\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}$.',
    'Now, substitute the pinned values: $\\text{NM}_H = 2.4 - 2.0 = 0.4$ V.',
    'Check the direction of the subtraction: the guarantee (2.4 V) exceeds the requirement (2.0 V), so the margin is positive — a legal TTL HIGH can wander 0.4 V off its nominal value and still be read as HIGH.',
    'Hence the link tolerates up to 0.4 V of noise riding on a HIGH level; any larger disturbance can push the wire into the indeterminate band below 2.0 V, where the receiver\'s answer stops being guaranteed.',
  ], answer: '$\\text{NM}_H = 2.4 - 2.0 = 0.4$ V.' },
  { kind: 'formula', name: 'Noise margins — recall cold', latex: '\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max}, \\qquad \\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}', note: 'TTL 5 V: 0.4 V and 0.4 V. CMOS CD4000 at 5 V: 1.45 V and 1.45 V.' },
  { kind: 'callout', tone: 'insight', title: 'A margin is a budget, not a decoration', text: '0.4 V sounds small until you remember what it buys: every TTL wire on a board may carry up to 0.4 V of induced noise — crosstalk from a switching neighbor, ground shimmer, supply ripple — and still deliver its bit. CMOS\'s 1.45 V budget is why CMOS boards shrug off environments that would corrupt TTL logic. But a margin spent is gone: later in this lesson we meet a link whose driver guarantee simply fails to clear the receiver\'s requirement, and no amount of good intentions repairs it — only a resistor can. Keep the four datasheet numbers handy; they are about to earn their keep.' },
  { kind: 'para', text: 'Two sections in, seat 1.1\'s promise is now a manufactured, documented, guaranteed fact: transistors draw the two levels, and the datasheet prices the slack around them. What remains is to make the levels *mean* something. A wire carrying a legal voltage is just a wire; connected to a gate, it becomes an argument. The next section feeds these guaranteed levels into the six small switch networks — AND, OR, NAND, NOR, XOR, XNOR — whose truth tables run every machine on your desk, and whose pinned output rows are worth knowing the way you know your own phone number.' },
]


function cf1RConceptMapSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const p: string[] = []
  const row1 = [
    { n: '1.1', t: 'The Digital Idea', r: 'pricing' },
    { n: '1.2', t: 'Base Conversions', r: 'spelling' },
    { n: '1.3', t: 'Complements', r: 'negatives' },
    { n: '1.4', t: 'Floating-Point', r: 'fractions' },
  ]
  const row2 = [
    { n: '1.5', t: 'Parity, Hamming', r: 'protection' },
    { n: '1.6', t: 'Codes, Registers', r: 'labeling' },
    { n: '1.7', t: 'Analog/Digital', r: 'physics' },
    { n: 'ch.2', t: 'Boolean Algebra', r: 'the algebra' },
  ]
  for (let i = 0; i < 4; i++) {
    const x = 26 + i * 122, y1 = 56, y2 = 208
    const isGate = i === 3 && row2[i].n === 'ch.2'
    const stroke = isGate ? accent2 : accent
    for (const [y, box] of [[y1, row1[i]], [y2, row2[i]]] as [number, { n: string; t: string; r: string }][]) {
      p.push('<rect x="' + x + '" y="' + y + '" width="108" height="62" rx="7" fill="' + stroke + '" opacity="0.09"/>')
      p.push('<rect x="' + x + '" y="' + y + '" width="108" height="62" rx="7" fill="none" stroke="' + stroke + '" stroke-width="1.3"/>')
      p.push('<text x="' + (x + 54) + '" y="' + (y + 20) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + (isGate ? accent2 : accent) + '" text-anchor="middle" font-weight="600">' + box.n + '</text>')
      p.push('<text x="' + (x + 54) + '" y="' + (y + 37) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="' + ink + '" text-anchor="middle">' + box.t + '</text>')
      p.push('<text x="' + (x + 54) + '" y="' + (y + 52) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">' + box.r + '</text>')
    }
    if (i < 3) {
      p.push('<line x1="' + (x + 108) + '" y1="87" x2="' + (x + 122) + '" y2="87" stroke="' + accent + '" stroke-width="1.2"/>')
      p.push('<line x1="' + (x + 108) + '" y1="239" x2="' + (x + 122) + '" y2="239" stroke="' + (i === 2 ? accent2 : accent) + '" stroke-width="1.2"/>')
    }
  }
  p.push('<line x1="444" y1="118" x2="444" y2="208" stroke="' + accent + '" stroke-width="1.2"/>')
  p.push('<line x1="80" y1="118" x2="80" y2="140" stroke="' + accent + '" stroke-width="1.2"/>')
  p.push('<line x1="80" y1="140" x2="444" y2="140" stroke="' + accent + '" stroke-width="1.2" opacity="0.6"/>')
  p.push('<text x="262" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">the unit&#39;s spine, in teaching order</text>')
  p.push('<text x="26" y="302" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">Each seat feeds the next: pricing sets the stage for spelling, spelling for</text>')
  p.push('<text x="26" y="320" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">negatives, negatives for fractions &#8212; then protection, labeling and physics close</text>')
  p.push('<text x="26" y="338" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">the unit before the algebra of chapter 2.</text>')
  return '<svg viewBox="0 0 540 356" role="img" aria-label="A concept map of unit one: seven seats from the digital idea through conversions, complements, floating point, error protection, codes and electronics, gating into chapter 2 Boolean algebra">' + p.join('') + '</svg>'
}

function cf1RSkillLadderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const skills = [
    'Price two levels against ten: noise margins, the 2ⁿ ladder, ADC steps',
    'Convert across bases 2, 8, 10, 16 — and verify by the check-back',
    'Subtract by adding r’s complements; read signed bytes honestly',
    'Encode and decode IEEE 754 singles by hand, bias included',
    'Compute parity and Hamming distances; decode by the syndrome',
    'Speak BCD, excess-3 and Gray; apply the +6 correction law',
    'Pack characters into registers; explain what a transfer does',
    'Read a datasheet: margins, fan-out, delays, the counter wrap',
  ]
  const p: string[] = []
  for (let i = 0; i < 8; i++) {
    const y = 46 + i * 38
    p.push('<circle cx="40" cy="' + y + '" r="14" fill="' + accent + '" opacity="0.12"/>')
    p.push('<circle cx="40" cy="' + y + '" r="14" fill="none" stroke="' + accent + '" stroke-width="1.2"/>')
    p.push('<text x="40" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent + '" text-anchor="middle" font-weight="600">' + (i + 1) + '</text>')
    p.push('<text x="66" y="' + (y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">' + skills[i] + '</text>')
    if (i < 7) p.push('<line x1="40" y1="' + (y + 15) + '" x2="40" y2="' + (y + 23) + '" stroke="' + muted + '" stroke-width="1" stroke-dasharray="2 3"/>')
  }
  p.push('<text x="40" y="24" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" font-weight="600">Eight skills for chapter 2 &#8212; each rung is exercised in the self-test below</text>')
  return '<svg viewBox="0 0 540 350" role="img" aria-label="The unit one skill ladder: eight flagship skills from pricing two levels through reading a logic family datasheet">' + p.join('') + '</svg>'
}

function cf1RConvertSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const ladder = [
    [725, 362, 1], [362, 181, 0], [181, 90, 1], [90, 45, 0], [45, 22, 1],
    [22, 11, 0], [11, 5, 1], [5, 2, 1], [2, 1, 0], [1, 0, 1],
  ]
  const p: string[] = []
  p.push('<text x="30" y="36" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">The division ladder: 725 to binary, read the remainders upward</text>')
  p.push('<text x="60" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '">n</text>')
  p.push('<text x="170" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '">n div 2</text>')
  p.push('<text x="300" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '">bit</text>')
  for (let i = 0; i < 10; i++) {
    const y = 86 + i * 22
    if (i % 2 === 0) p.push('<rect x="40" y="' + (y - 14) + '" width="330" height="20" fill="' + accent + '" opacity="0.07"/>')
    p.push('<text x="60" y="' + y + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">' + ladder[i][0] + '</text>')
    p.push('<text x="170" y="' + y + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">' + ladder[i][1] + '</text>')
    p.push('<text x="300" y="' + y + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent + '" font-weight="600">' + ladder[i][2] + '</text>')
  }
  p.push('<text x="30" y="326" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">The ladder stops when the quotient reaches 0 &#8212; ten divisions for 725.</text>')
  p.push('<text x="30" y="346" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + success + '" font-weight="600">read upward: 1011010101 &#8212; the pinned conversion, verified</text>')
  return '<svg viewBox="0 0 480 370" role="img" aria-label="The division-by-two ladder converting 725 to binary 1011010101 with all ten divisions shown">' + p.join('') + '</svg>'
}

function cf1RHammingSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626', success = '#059669'
  const p: string[] = []
  const word = ['1', '1', '1', '1', '0', '0', '1']
  const roles = ['p1', 'p2', 'd3', 'p4', 'd5', 'd6', 'd7']
  for (let i = 0; i < 7; i++) {
    const x = 40 + i * 54
    const isFlipped = i === 2
    p.push('<rect x="' + x + '" y="52" width="44" height="44" rx="5" fill="' + (isFlipped ? danger : accent) + '" opacity="' + (isFlipped ? 0.16 : 0.10) + '"/>')
    p.push('<rect x="' + x + '" y="52" width="44" height="44" rx="5" fill="none" stroke="' + (isFlipped ? danger : accent) + '" stroke-width="' + (isFlipped ? 1.8 : 1.2) + '"/>')
    p.push('<text x="' + (x + 22) + '" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle">' + word[i] + '</text>')
    p.push('<text x="' + (x + 22) + '" y="44" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">' + (i + 1) + ' &#183; ' + roles[i] + '</text>')
  }
  p.push('<text x="24" y="130" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">Received 1111001 &#8212; parity votes, with the cover sets from seat 1.5:</text>')
  const votes = [
    { y: 158, s: 's1 = xor of positions 1, 3, 5, 7 = 1, 1, 0, 1', v: '1' },
    { y: 184, s: 's2 = xor of positions 2, 3, 6, 7 = 1, 1, 0, 1', v: '1' },
    { y: 210, s: 's4 = xor of positions 4, 5, 6, 7 = 1, 0, 0, 1', v: '0' },
  ]
  for (const vote of votes) {
    p.push('<text x="40" y="' + (vote.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">' + vote.s + '</text>')
    p.push('<text x="440" y="' + (vote.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + accent + '" text-anchor="end" font-weight="600">' + vote.v + '</text>')
  }
  p.push('<line x1="24" y1="232" x2="470" y2="232" stroke="' + muted + '" stroke-width="0.6"/>')
  p.push('<text x="24" y="256" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">syndrome = s4 s2 s1 = 011 = 3 &#8212; position 3 is guilty, exactly as the pins promise</text>')
  p.push('<text x="24" y="282" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '">flip position 3: 1111001 &#8594; 1101001</text>')
  p.push('<text x="24" y="306" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" font-weight="600">codeword restored &#8212; data positions 3, 5, 6, 7 read 0001</text>')
  return '<svg viewBox="0 0 494 330" role="img" aria-label="A syndrome walk on received word 1111001: the three parity votes read 1 1 0, the syndrome is position 3, flipping it restores codeword 1101001 with data 0001">' + p.join('') + '</svg>'
}

export const blocks1Ra: Block[] = [
  { kind: 'heading', text: 'What Unit 1 Built' },
  { kind: 'para', text: 'Seven seats, one argument. Seat 1.1 opened with the founding trade: two distinguishable levels price better than ten, because spacing beats noise — the margin arithmetic put a factor of about 13,000 between the misread probabilities. Seat 1.2 taught the spelling rules that make the levels usable: division ladders, multiplication ladders, and the octal/hex grouping craft that compresses binary without lying about it. Seat 1.3 signed the numbers — complements turned subtraction into addition, and the two’s-complement byte earned its asymmetric range from TMin $-128$ to TMax $127$. Seat 1.4 fractured the integers into fractions and put the IEEE 754 fields on the table, bias and all.' },
  { kind: 'para', text: 'The last three seats turned representation into infrastructure. Seat 1.5 built the protection layer: parity as a one-bit sentinel, Hamming distance as geometry, and the (7,4) code whose syndrome *names* the guilty bit. Seat 1.6 taught labeling: BCD’s ten legal cells and six orphans, the +6 correction law, excess-3’s wire-trick complement, the Gray wheel’s one-bit promise, ASCII and UTF-8, and the register that holds it all. Seat 1.7 grounded the abstractions in silicon: datasheet voltages, noise margins, the six truth tables, clock periods, gate-chain delays, fan-out and the million-to-one power gap that crowned CMOS. The map below is the unit in one frame; keep it within reach as you audit yourself.' },
  { kind: 'figure', caption: 'Unit 1 as a concept map: seven seats in teaching order, each feeding the next, gating into chapter 2’s Boolean algebra.', svg: cf1RConceptMapSvg() },
  { kind: 'para', text: 'The order is not decoration — each seat borrows from its predecessors. The Hamming codewords of 1.5 are XOR sums, the operation 1.3 used for complements and 1.6 will use again for Gray conversion. The IEEE 754 fields of 1.4 are a register layout, the exact object 1.6 formalizes. The ADC step of 1.7 (19.531 mV for the 8-bit converter) is seat 1.1’s census arithmetic wearing a datasheet. When you review, review the *connections*: the exam asks for skills, but understanding lives in the seams.' },
  { kind: 'heading', text: 'The Number Ladder, Recalled' },
  { kind: 'para', text: 'Start the audit where the unit started: spelling. The pinned round trip $(183)_{10} = (10110111)_2 = (267)_8 = (\\text{B}7)_{16}$ still carries the whole craft in one line — division ladder down to binary, grouping in threes up to octal, regrouping in fours to hex, and the check-back that re-multiplies to 183 at every stage. The companion witness $(\\text{F2E9})_{16} = 62{,}185$ exercises positional reading in base 16, and the fraction $(0.4)_{10}$ with its repeating $(0.01100110\\ldots)_2$ reminds you that not every decimal lands cleanly — a seed that sprouted into seat 1.4’s rounding behavior.' },
  { kind: 'para', text: 'The ladder’s rules bear restating because they are the two most-used skills in the shelf: the integer ladder divides by the target base and reads remainders upward, stopping when the quotient reaches zero; the fraction ladder multiplies by the base and reads integer parts downward, stopping at exactness or at a repeating cycle. Octal and hex are not conversions at all but regroupings — 3 bits and 4 bits respectively — which is why $(1101001011110101)_2$ becomes $(151365)_8$ and $(\\text{D2F5})_{16}$ without passing through decimal at all.' },
  { kind: 'para', text: 'One conversion from this unit deserves the title of craft exam: Gray-to-binary, because it is a *loop* rather than a ladder. The Gray word 10110100 decodes by carrying each recovered binary bit into the next XOR: copy the top bit, then walk down xoring — the walk lands on binary 11011000, which is $128 + 64 + 16 + 8 = 216$, and the reverse direction returns 10110100. The census checked all sixteen 4-bit values round-trip clean; the exam skill is doing one 8-bit walk by hand without losing your place.' },
  { kind: 'example',
    title: 'Illustration 1. Re-run the division ladder on 725 and verify',
    steps: [
      'Take 725 and divide by 2 repeatedly, keeping each remainder: 725 → 362 r 1, 362 → 181 r 0, 181 → 90 r 1, 90 → 45 r 0.',
      'Now, continue: 45 → 22 r 1, 22 → 11 r 0, 11 → 5 r 1, 5 → 2 r 1, 2 → 1 r 0, 1 → 0 r 1 — the quotient reached 0, so the ladder stops.',
      'So, read the remainders upward: 1 0 1 1 0 1 0 1 0 1, giving $(1011010101)_2$ — ten bits, the pinned spelling.',
      'Now, verify by the check-back: $512 + 128 + 64 + 16 + 4 + 1 = 725$. Every weight with a 1 under it sums to the original.',
      'Hence the craft holds: $(725)_{10} = (1011010101)_2$, and its grouping $(1011010101)_2 \\to$ $(1325)_8$ and $(2\\text{D}5)_{16}$ follows by threes and fours.',
    ],
    answer: '725 divides down through ten halvings to $(1011010101)_2$; the check-back sum 512+128+64+16+4+1 returns 725.' },
]


/**
 * Figure 3 of lesson 1.1 — the 8-bit ADC staircase.
 * Input voltage (x, 0..5 V) against output code (y, 0..255): 256 equal
 * treads of exactly 5 V / 256 = 19.53125 mV (datasheet-rounded 19.531 mV),
 * with the mid-scale riser where the code crosses 127 -> 128 at exactly
 * 2.500 V highlighted and magnified in an inset. Pure computed SVG,
 * house palette, dark-mode safe.
 */
function cf11AdcSvg(): string {
  const X0 = 80, X1 = 620            // x pixels spanning 0 .. 5.5 V
  const Y0 = 355, Y1 = 55            // y pixels spanning code 0 .. 270
  const pxPerV = (X1 - X0) / 5.5
  const pxPerCode = (Y0 - Y1) / 270
  const step = 5 / 256               // volts per code: exactly 19.53125 mV
  const X = (v: number) => X0 + v * pxPerV
  const Y = (c: number) => Y0 - c * pxPerCode
  const f = (n: number) => n.toFixed(1)

  // The staircase: a tread per code, a riser between codes, saturation at 5 V.
  let d = `M ${f(X(0))} ${f(Y(0))}`
  for (let k = 0; k < 255; k++) {
    d += ` H ${f(X((k + 1) * step))} V ${f(Y(k + 1))}`
  }
  d += ` H ${f(X(5))}`

  const xTicks = [0, 1, 2, 3, 4, 5]
  const yTicks = [0, 64, 128, 192, 255]

  const xTickMarks = xTicks
    .map((v) => `<line x1="${f(X(v))}" y1="355" x2="${f(X(v))}" y2="361" stroke="#1e293b" stroke-width="1"/>`)
    .join('')
  const xTickLabels = xTicks
    .map((v) => `<text x="${f(X(v))}" y="373" text-anchor="middle" font-size="12" fill="#64748b" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${v}</text>`)
    .join('')
  const yTickMarks = yTicks
    .map((c) => `<line x1="74" y1="${f(Y(c))}" x2="80" y2="${f(Y(c))}" stroke="#1e293b" stroke-width="1"/>`)
    .join('')
  const yTickLabels = yTicks
    .map((c) => `<text x="70" y="${f(Y(c) + 4)}" text-anchor="end" font-size="12" fill="#64748b">${c}</text>`)
    .join('')

  return `<svg viewBox="0 0 660 415" role="img" aria-label="ADC staircase: 256 output codes over a 5 volt input range, one code per 19.531 millivolts, with the mid-scale 127 to 128 transition magnified" font-family="ui-sans-serif, system-ui, sans-serif">
  <line x1="76" y1="355" x2="622" y2="355" stroke="#1e293b" stroke-width="1.5"/>
  <polygon points="630,355 620,350.5 620,359.5" fill="#1e293b"/>
  <line x1="80" y1="352" x2="80" y2="64" stroke="#1e293b" stroke-width="1.5"/>
  <polygon points="80,56 75.5,66 84.5,66" fill="#1e293b"/>
  ${xTickMarks}${yTickMarks}
  ${xTickLabels}${yTickLabels}
  <path d="${d}" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
  <text x="352" y="394" text-anchor="middle" font-size="13" fill="#64748b">input voltage (V)</text>
  <text x="30" y="205" text-anchor="middle" font-size="13" fill="#64748b" transform="rotate(-90 30 205)">output code</text>
  <text x="614" y="320" text-anchor="end" font-size="13" fill="#1e293b">256 codes × 19.531 mV ≈ 5 V</text>
  <text x="614" y="338" text-anchor="end" font-size="12" fill="#64748b">code 255 ends at 5.000 V</text>
  <line x1="320.5" y1="206" x2="95" y2="190" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="330.5" y1="206" x2="305" y2="190" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <rect x="320.5" y="206" width="10" height="13.5" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3 2"/>
  <circle cx="325.5" cy="213.3" r="4.5" fill="#7c3aed" fill-opacity="0.25" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="328" y1="219.5" x2="333" y2="226" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3 2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="334" y="231" font-size="13" fill="#1e293b">2.500 V → code 128</text>
  <rect x="95" y="75" width="210" height="115" rx="6" fill="none" stroke="#64748b" stroke-width="1"/>
  <text x="200" y="92" text-anchor="middle" font-size="12" fill="#64748b">near mid-scale</text>
  <line x1="125" y1="170" x2="125" y2="100" stroke="#1e293b" stroke-width="1"/>
  <line x1="120" y1="170" x2="300" y2="170" stroke="#1e293b" stroke-width="1"/>
  <path d="M 128 158 H 137.5 V 136 H 213 V 114 H 298" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
  <text x="121" y="140" text-anchor="end" font-size="12" fill="#64748b">127</text>
  <text x="121" y="118" text-anchor="end" font-size="12" fill="#64748b">128</text>
  <text x="213" y="166" text-anchor="middle" font-size="12" fill="#1e293b">2.500 V</text>
  <line x1="213" y1="170" x2="213" y2="173" stroke="#1e293b" stroke-width="1"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="200" y="184" text-anchor="middle" font-size="12" fill="#1e293b">1 step = 19.531 mV</text>
</svg>`
}

export const blocks11b: Block[] = [
  { kind: 'heading', text: 'From Analog to Digital: the Sampling Idea' },
  {
    kind: 'para',
    text: "Everything a computer ever knows about the world arrives through analog doors. A microphone hands the machine a voltage that glides; a temperature sensor exhales a few millivolts that rise and fall with the weather; a radio antenna ends in a waveform holding infinitely many values between any two of its peaks. None of that can sit in a digital register as it arrives, so the machine needs a translator, and the translator is the **analog-to-digital converter**, or **ADC**. Two verbs describe its entire job. First it *samples*: it measures the input at agreed moments and holds each reading still long enough to be judged. Then it *quantizes*: it rounds every held reading to the nearest level on a fixed roster and writes down that level's code, a plain binary number. Sampling decides *when* the machine looks, and how often is its own rich question — one the signal-processing shelf takes up separately; this chapter fixes the other half of the deal. Quantization decides *what alphabet* the answer is written in, and the fineness of that alphabet is this section's whole subject. Two facts about the alphabet are fixed at manufacture: the roster of levels never changes while the machine runs, and every level owns a code — a binary number whose width in bits is the converter's whole ancestry. Keep those two facts apart in your head: levels are the *territory*, codes are the *map* printed on it, and resolution is how far apart the territory's boundary lines sit."
  },
  {
    kind: 'para',
    text: "How fine can the alphabet be? A converter that owns $n$ bits owns $2^n$ levels — the same doubling ladder as the state counts of Section 3, now wearing a measuring instrument's clothes — and when those levels are spread evenly across a 5 V swing, the width of one level is called the converter's **resolution**: full-scale swing divided by the number of levels. Four bits buy 16 slices of 312.5 mV each; eight bits buy 256 slices of 19.531 mV; twelve bits buy 4,096 slices of 1.221 mV; sixteen bits buy 65,536 slices of just 76.3 µV. Each bit added to the roster doubles the levels and halves the step, which is why the ladder of Section 1 reappears here as the price list of measurement. Notice, too, what the converter must actually *do* at each level boundary: only decide which side of one line the input is on — a noise-margin judgment in the exact sense of Section 2, repeated $2^n$ times across the swing. And keep the promise honest: resolution is a guarantee of fineness, not of correctness. A converter can slice the swing finely and still report systematically biased answers if its comparators are offset; calibration and error specification are a separate conversation that the resolution number alone does not settle. Fineness also has a price in silicon and speed — the wider the roster, the harder the converter works per sample — which is why ordinary machines pair an 8-bit converter with audio and a 12- or 16-bit one with a laboratory sensor rather than the reverse."
  },
  {
    kind: 'table',
    caption: 'The resolution ladder over a 5 V swing: one more bit doubles the levels and halves the step.',
    head: ['Converter', 'Levels ($2^n$)', 'Step over 5 V', 'Step in µV'],
    rows: [
      ['4-bit', '16', '312.5 mV', '312,500 µV'],
      ['8-bit', '256', '19.531 mV', '19,531.2 µV'],
      ['12-bit', '4,096', '1.221 mV', '1,220.7 µV'],
      ['16-bit', '65,536', '0.076 mV', '76.3 µV']
    ]
  },
  {
    kind: 'figure',
    caption: 'The 8-bit ADC staircase over a 5 V swing: each of the 256 codes owns one 19.531 mV slice of the input, so the reported code climbs one tread every 19.531 mV and reaches 255 just below 5.000 V. At mid-scale the code steps from 127 to 128 exactly at 2.500 V (128 treads × 19.531 mV = 2.500 V); the inset magnifies that single riser, one least significant bit wide.',
    svg: cf11AdcSvg()
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk one 8-bit ADC step by hand.',
    steps: [
      "Take the hardware facts: an 8-bit converter watching a 5 V swing offers $2^8 = 256$ levels, so one step measures $5\\,\\text{V} / 256 = 19.531\\,\\text{mV}$ — exactly 19.53125 mV, which datasheets round to 19.531.",
      "So the converter's whole question about any input $v$ becomes: how many whole steps fit below $v$? That count is the reported code, $k = \\lfloor v / 19.53125\\,\\text{mV} \\rfloor$, counting codes from 0.",
      "Now feed the converter a tidy 1.000 V: $1000 / 19.53125 = 51.2$, so exactly 51 whole steps fit underneath, and the converter reports **code 51**.",
      "Check the slice from both sides: code 51 begins at $51 \\times 19.53125 = 996.09$ mV and ends where code 52 begins, at $52 \\times 19.53125 = 1015.63$ mV — and 1.000 V sits inside that window, 3.91 mV above its floor.",
      "Now press the resolution: a second input of 1.010 V lands in the same window ($1010 / 19.53125 = 51.7$), so two real voltages a full 10 mV apart come out as the same code — the converter genuinely cannot tell them apart.",
      "Now scale the same arithmetic to the table's next rung: a 12-bit converter splits the identical swing into $2^{12} = 4096$ levels, and $5000\\,\\text{mV} / 4096 = 1.221\\,\\text{mV}$ per step — one division, same ladder; each rung of four extra bits multiplies the levels by sixteen and divides the step by sixteen.",
      "Hence the honest reading of “19.531 mV resolution”: differences smaller than one step are invisible, round-to-nearest reporting errs by at most half a step (about 9.77 mV here), and the figure's mid-scale landmark follows from the same arithmetic — $128 \\times 19.53125 = 2500.0$ mV, so code 128 begins exactly at 2.500 V."
    ],
    answer: '1.000 V reports code 51; its slice runs 996.09–1015.63 mV and the reading sits 3.91 mV above the slice floor.'
  },
  { kind: 'heading', text: 'Why Engineers Chose Two' },
  {
    kind: 'para',
    text: "Step back from the instruments and look at the choice itself, because it is an economic decision before it is a mathematical one. A circuit that must recognize ten symbols has to hold nine judgment lines inside its swing — Section 2's ten crowded bands at 0.500 V apiece — and every one of those lines is a place where heat, crosstalk, or a tired transistor can shove the value across. A two-level circuit answers a single question with a wide berth around it: is the wire in the low region or the high region? The two regions can sit 2.500 V apart on the very same 5 V swing — the 5:1 spacing advantage — and the illustrative Gaussian sketch of Section 2 put a price tag on it: about a $3.1 \\times 10^{-5}$ chance of misreading a boundary against about 0.40 for the ten-level wire, a factor near 13,092 per boundary and roughly four orders of magnitude. The same thrift buys speed and density: a gate that need only settle into one of two regions, rather than onto one of ten exact values, decides quickly and packs tightly, which is why two-level technology scales to billions of gates on a single chip. It also buys tolerance of ordinary manufacturing slop — components that drift a little still leave the two regions unmistakable, while ten precise bands would drift into each other. Engineers did not choose two because it was elegant; they chose it because reliability is bought with spacing, and spacing is the one commodity a two-level signal owns in abundance."
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Of bits and bytes: naming folklore',
    text: "Two words in this lesson carry stories, and both are best told as folklore — the lore engineers pass along with a shrug where a citation should be. *Bit* is a contraction of *binary digit*, and the contraction is usually credited to John Tukey of Bell Labs, who scribbled it into memoranda in the mid-1940s; the word reached wide daylight through Claude Shannon's 1948 work, where it did its famous duty. *Byte* has the better plot: it is generally attributed to Werner Buchholz at IBM in the mid-1950s, coined for a group of bits handled together as one, and the tale goes that the spelling was bent to *byte* so that no reader would take it as *bite* and chomp a piece off the storage word. As folklore also has it, early bytes were not a fixed width at all — machines of the era served up six-, seven-, and eight-bit bytes — and only later did the eight-bit byte harden into the standard mouthful it is today. Hold the details loosely, as folklore deserves; the durable part is that computing's vocabulary was coined by people naming the very choice this chapter makes: information comes in bits. The same folklore trail even leaves a small change behind: half a byte — four bits — is still called a *nibble*, a pun the field never bothered to correct."
  },
  {
    kind: 'para',
    text: "There is a second dividend, less obvious than the fat margins: two levels are exactly what logic wants. A proposition is true or false; a switch is open or closed; a wire is high or low. With two symbols, the algebra George Boole worked out in the 1840s for reasoning about truth maps onto hardware with no translation loss — every gate becomes a sentence in that algebra, and whole computations become paragraphs of it. Ten symbols would have chained the hardware to base-ten arithmetic, fine for humans with pencils but awkward for transistors asked to hold nine thresholds steady forever — and decimal-geared machines were genuinely built that way in the era before binary won — the experiment whose verdict Section 2's noise-margin numbers explain. So the choice of two is the place where physics and logic shake hands: the hardware picked two levels because they price best, and the mathematics of TRUE and FALSE happened to be waiting there already. That handshake is not a coincidence to be shrugged at; it is the reason a single choice from this lesson can carry every circuit on the rest of the shelf."
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Reliability is the business case — and it opens the next door',
    text: "Collect the chapter's argument in one breath. Two levels earn the widest margins: 2.500 V of spacing against 0.500 V, the 5:1 ratio, and — in the illustrative sketch model of Section 2 — boundary misreads made roughly 13,000 times rarer. That reliability compounds: a modern processor commits billions of two-level decisions per second, and the whole scheme works only because each individual decision is easy enough to be almost free of doubt. This is the economic case for digital hardware in miniature, and it is why the principle that binary circuits need only distinguish low from high is a design principle and not a slogan. Best of all, the choice opens a door: if a signal carries just two values, circuits can compute with truth itself, and an algebra of AND, OR, and NOT describes every circuit you will ever meet. Chapter 2, **Boolean Algebra and Logic Gates**, is the next door on the shelf — it takes the two-level signal from this lesson and builds the working language of all digital design on top of it."
  },
  { kind: 'heading', text: 'The Digital Idea in One Table' },
  {
    kind: 'para',
    text: "One table can hold the whole argument of this lesson, and it deserves a slow read, because every row is the same bargain wearing different clothes. The analog-decimal column always buys richness — more symbols per wire, more values per reading, more digits per glance — and always pays in margin: thinner slices, closer boundaries, more fragile decisions. The binary column always pays in symbols — more wires per decimal digit, coarser steps per sample — and collects the dividend: 2.500 V of spacing, misreads pushed away by orders of magnitude, and an algebra that fits the hardware with no translation loss. That trade — levels surrendered, margin earned — is the digital idea in miniature, and it repeats all the way down the shelf: the chapters ahead will convert between bases, store negatives, encode letters, and detect errors, and every one of those chapters is this same table with new rows. Read the table once more before moving on and try to say, for each row, *why* the binary column wins — if you can, you own the chapter; if you cannot, the section named in that row is where to reread. The terms below are the vocabulary the rest of the chapter assumes you already own."
  },
  {
    kind: 'table',
    caption: 'The digital idea in one table: the same trade, row after row.',
    head: ['Property', 'Analog / decimal view', 'Binary view'],
    rows: [
      ['Levels on one 5 V wire', 'ten symbols, 0.500 V apart', 'two levels, 2.500 V apart — 5:1 spacing'],
      ['Misread odds at a boundary (sketch model, $\\sigma = 0.30$ V)', 'about 0.40 per boundary', 'about $3.1 \\times 10^{-5}$ per boundary — roughly 13,000× safer'],
      ['What eight wires carry', '$8 \\times 10 = 100{,}000{,}000$ symbol strings, read at 0.5 V eyesight', '$2^8 = 256$ strings, each behind a 2.5 V margin'],
      ['Cost of one decimal digit', 'one symbol — free', '$\\log_2 10 = 3.321928$ bits; three digits cost 9.9658 → 10 bits'],
      ['Reading a sensor over 5 V (ADC)', 'a continuous voltage — uncountably many values', '8-bit: 256 codes, one per 19.531 mV; 16-bit: 76.3 µV'],
      ['Arithmetic the hardware runs', 'ten-way tables on ten-band wires', 'two-way tables — AND, OR, NOT (ch. 2)']
    ]
  },
  {
    kind: 'terms',
    items: [
      { term: 'bit', def: "A binary digit: one two-level symbol, written 0 or 1. Two states on one wire — the atom the whole shelf builds on — and, as the folklore of this lesson has it, a contraction of *binary digit*." },
      { term: 'two-level signal', def: "A signal engineered so that a receiver answers only “low” or “high”, with a guard band between the two guaranteed regions where the value is never allowed to dwell." },
      { term: 'noise margin', def: "The slack between what a driver guarantees and what a receiver requires; noise smaller than that slack cannot flip the read. On this chapter's 5 V sketch, the two-level spacing is 2.500 V against 0.500 V for ten levels." },
      { term: 'ADC (analog-to-digital converter)', def: "The circuit that samples a continuously varying voltage and reports the nearest of $2^n$ discrete codes, $n$ bits at a time; its staircase is this lesson's Figure 3." },
      { term: 'resolution', def: "The width of one distinguishable step of a converter: full-scale swing divided by the number of levels, halved again with every bit added. An 8-bit ADC over 5 V resolves 19.531 mV; a 16-bit one resolves 76.3 µV." }
    ]
  }
]


// part-dld12-b.ts — CS RUN 16 orchestrator-solo chunk (gateway wall; the
// LANG RUN 1 micro-chunk precedent hands the chunk to the orchestrator).
// Sections 4-6 of lesson 1.2 'Number Base Conversions: the Honest Craft'.

function cf12GroupingSvg(): string {
  const W = 620, H = 210
  const bits = '1101001011110101'.split('')
  const cell = 34, x0 = 60, y0 = 30
  const cells = bits.map((b, i) => {
    const x = x0 + i * cell
    return `<rect x="${x}" y="${y0}" width="30" height="28" rx="3" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-opacity="0.7"/>` +
      `<text x="${x + 15}" y="${y0 + 19}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#1e293b">${b}</text>`
  }).join('')
  // octal triples: 1 101 001 011 110 101  (grouped from the right)
  const octGroups = [['1', 0, 1], ['101', 1, 3], ['001', 4, 3], ['011', 7, 3], ['110', 10, 3], ['101', 13, 3]] as [string, number, number][]
  const oct = octGroups.map(([g, s]) => {
    const x = x0 + s * cell, w = (g === '1' ? 1 : 3) * cell - 4
    return `<rect x="${x}" y="${y0 + 62}" width="${w}" height="26" rx="3" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-opacity="0.7"/>` +
      `<text x="${x + w / 2}" y="${y0 + 80}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${g}</text>`
  }).join('')
  const octLabels = ['1', '5', '1', '3', '6', '5'].map((d, i) => {
    const g = octGroups[i], x = x0 + g[1] * cell + ((g[2] * cell - 4) / 2)
    return `<text x="${x}" y="${y0 + 101}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">${d}</text>`
  }).join('')
  // hex quads: 1101 0010 1111 0101 -> D 2 F 5
  const hexGroups = [[0, 4], [4, 4], [8, 4], [12, 4]]
  const hexbits = ['1101', '0010', '1111', '0101'], hexdig = ['D', '2', 'F', '5']
  const hex = hexGroups.map(([s, w], i) => {
    const x = x0 + s * cell
    return `<rect x="${x}" y="${y0 + 122}" width="${w * cell - 4}" height="26" rx="3" fill="#059669" fill-opacity="0.12" stroke="#059669" stroke-opacity="0.7"/>` +
      `<text x="${x + (w * cell - 4) / 2}" y="${y0 + 140}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${hexbits[i]}</text>` +
      `<text x="${x + (w * cell - 4) / 2}" y="${y0 + 166}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#059669">${hexdig[i]}</text>`
  }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="One 16-bit word split into octal triples reading 151365 and hex quads reading D2F5">` +
    `<text x="${x0}" y="${y0 - 8}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the word, bit by bit</text>` +
    `<text x="${x0}" y="${y0 + 58}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">groups of 3 -> octal</text>` +
    `<text x="${x0}" y="${y0 + 118}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">groups of 4 -> hex</text>` +
    cells + oct + octLabels + hex + `</svg>`
}

export const blocks12b: Block[] = [
  { kind: 'heading', text: 'Fractions: the Multiplication Ladder' },
  { kind: 'para', text: 'Integers convert downward by division; fractions convert downward by multiplication. To turn a fraction into base $r$, multiply by $r$ repeatedly: each product\'s integer part is the next digit, and the fractional part feeds the next round. The direction is the mirror of the ladder - digits come out *after* the point, in order, first multiplication first digit - and the method is honest the same way: every step is checkable. Seat 1.2\'s first meeting with this ladder is also the library\'s first meeting with a hard fact: **not every decimal fraction terminates in binary.**' },
  { kind: 'example', title: 'Illustration 4. Walk the multiplication ladder for $0.625$ and see it terminate.', steps: [
    'Take $0.625 \\times 2 = 1.25$ - integer part 1, so the first binary digit is 1; $0.625 \\to 0.101$ has begun.',
    'Now, the remainder $0.25 \\times 2 = 0.5$ - integer part 0, next digit 0.',
    'So, $0.5 \\times 2 = 1.0$ - integer part 1, next digit 1; and the fraction is now exactly zero, so the ladder stops.',
    'Hence $(0.625)_{10} = (0.101)_2$ exactly - which checks, since $0.101_2 = 1/2 + 1/8 = 5/8 = 0.625$.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The ladder that never ends', text: 'Try $0.4$: the products run $0.8, 1.6, 1.2, 0.4$ and the fractional part is back where it started - the digit pattern $0110$ repeats forever, so $(0.4)_{10} = (0.0110\\,0110\\ldots)_2$ with period 0011. Likewise $(0.7)_{10} = (0.1011\\,0011\\,0011\\ldots)_2$. A terminating decimal usually does not terminate in binary, because terminating needs a denominator that is a power of two, and $2/5$ and $7/10$ carry fives. Park this fact carefully: seat 1.4\'s whole story - why $0.1 + 0.2 \\ne 0.3$ inside a computer - grows from exactly this ladder.' },
  { kind: 'formula', name: 'The multiplication ladder (base r)', latex: 'd_{-1}d_{-2}\\ldots \\text{ of } 0.f:\\quad d_{-k} = \\lfloor r \\cdot f_{k-1} \\rfloor,\\quad f_k = r \\cdot f_{k-1} - d_{-k}', note: 'multiply the fraction by r, record the integer part as the next digit, continue with what remains; stop at 0 or when the pattern repeats' },

  { kind: 'heading', text: 'Octal and Hexadecimal: Binary in Compression' },
  { kind: 'para', text: 'Binary\'s honesty makes strings long, and long strings are hard to read, transcribe, and check. The fix is not a different system but a compression of the same one: because $8 = 2^3$ and $16 = 2^4$, every octal digit is exactly three binary digits and every hex digit is exactly four - no rounding, no loss, a perfect one-to-one repackaging. To go from binary to octal, split the bits into groups of three from the right (pad the leftmost group with leading zeros as needed) and read each group as one octal digit; to go to hex, split into fours. Going back is the same move in reverse: expand each digit to its 3- or 4-bit group. Nothing else is involved - this is why the chapter calls the craft honest: every conversion above is reversible by construction.' },
  { kind: 'figure', caption: 'The grouping board: one 16-bit word 1101001011110101, split into triples for octal (1 101 001 011 110 101 -> 151365) and into quads for hex (1101 0010 1111 0101 -> D2F5). Both readings name the same number.', svg: cf12GroupingSvg() },
  { kind: 'example', title: 'Illustration 5. Repackage the ladder\'s own result: $(10110111)_2$ in octal and hex.', steps: [
    'Take the word and group from the right in threes: $10\\,110\\,111 \\to$ pad to $010\\,110\\,111$.',
    'So, read each triple: $010 = 2$, $110 = 6$, $111 = 7$, giving $(267)_8$.',
    'Now, regroup in fours: $1011\\,0111$, and read each quad: $1011 = B$, $0111 = 7$, giving $(B7)_{16}$.',
    'Check back to decimal: $(267)_8 = 2 \\times 64 + 6 \\times 8 + 7 = 183$ and $(B7)_{16} = 11 \\times 16 + 7 = 183$.',
    'Hence one number, three costumes: $(10110111)_2 = (267)_8 = (B7)_{16} = (183)_{10}$ - and the two compressed forms were read straight off the bits, no division ladder needed.',
  ] },
  { kind: 'para', text: 'The compression works just as well for converting *decimal* results into the compact forms. Our chapter\'s three witnesses, all pinned: $(725)_{10} = (1011010101)_2 = (1325)_8 = (2D5)_{16}$, and $(2026)_{10} = (11111101010)_2 = (3752)_8 = (7EA)_{16}$. Notice how the hex reading shrinks the 16-bit word of the figure to four characters - $(1101001011110101)_2 = (54005)_{10} = (151365)_8 = (D2F5)_{16}$ - and why, once you can read hex, the longer forms start to feel like the transliteration.' },

  { kind: 'heading', text: 'Hexadecimal Hands On' },
  { kind: 'para', text: 'Hex deserves its own hands-on section, because from chapter 2 onward this book writes machine patterns in hex without apology. The alphabet runs 0-9 then A-F carrying 10-15, and the place weights are the powers of sixteen: $16^0 = 1$, $16^1 = 16$, $16^2 = 256$, $16^3 = 4{,}096$, $16^4 = 65{,}536$. Reading is the weighted sum you already own; writing is the division ladder by 16. Two checks make hex work safe: each hex digit must unpack to exactly four bits (memorize the sixteen quads once and the system reads itself), and any hex number\'s last digit alone tells you the value mod 16.' },
  { kind: 'example', title: 'Illustration 6. Read $(F2E9)_{16}$ as a decimal number, then as bits.', steps: [
    'Take the weights: $F2E9 = F \\times 16^3 + 2 \\times 16^2 + E \\times 16 + 9$.',
    'So, substitute: $15 \\times 4{,}096 + 2 \\times 256 + 14 \\times 16 + 9 = 61{,}440 + 512 + 224 + 9$.',
    'Now, add: $61{,}440 + 512 = 61{,}952$; $+ 224 = 62{,}176$; $+ 9 = 62{,}185$.',
    'Check the unpacking: $F = 1111$, $2 = 0010$, $E = 1110$, $9 = 1001$, so $(F2E9)_{16} = (1111\\,0010\\,1110\\,1001)_2$.',
    'Hence $(F2E9)_{16} = (62{,}185)_{10} = (1111001011101001)_2$ - and the bit string repacks into octal as $17\\,135\\,121 \\to (171351)_8$ if ever needed.',
  ] },
  { kind: 'para', text: 'Why do programmers reach for hex rather than octal on modern machines? Width alignment. Memory is organized in bytes of 8 bits, and 8 divides 4 evenly: one byte is exactly two hex digits, a 16-bit word is four, a 32-bit word is eight. Octal\'s three-bit groups align with 8 only every third byte, which is why octal survives in niches (file permissions on Unix-like systems, where 9 permission bits form three octal digits) while hex became the lingua franca. The compression is the same craft either way - only the group width differs - and seat 1.6\'s ASCII tables will hand you your first real hex vocabulary: the letter codes 41 through 5A that every later book assumes you can read.' },
  { kind: 'heading', text: 'The Craft Under Pressure: Three Check-Sum Exercises' },
  { kind: 'para', text: 'A craft is only as good as its behaviour under pressure, and the pressure case for conversions is the awkward number: powers of the base, all-ones patterns, and values sitting one under a place weight. Three witnesses, all pinned, each chosen because a casual converter gets it wrong. First, the all-ones pattern: $(1111111111111111)_2$ reads $(65{,}535)_{10}$, $(177777)_8$, and $(FFFF)_{16}$ - and the honest shortcut is to see it as $2^{16} - 1$, the reason seat 1.3 will meet the same pattern as the byte for $-1$. Second, the one-under witness: $(2026)_{10} = (11111101010)_2$ - eleven bits, seven ones, a word whose hex spelling $(7EA)_{16}$ hides all that texture; compressions trade readability of structure for compactness, and both readings are the same number.' },
  { kind: 'para', text: 'Third, the double-digits witness: $(183)_{10}$ reads $(267)_8$ - and notice the octal digits 2, 6, 7 are exactly the three-bit groups $010, 110, 111$; nothing about the octal spelling suggests decimal 183, which is precisely why the check-back habit exists. The exercises at this lesson\'s end repeat every one of these patterns on fresh pinned numbers, and the quiz asks the meta-question: not "what is the conversion" but "which route is honest" - because the shelf\'s later books assume you can convert under exam pressure, not just with the ladder printed beside you.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'GATE\'s Digital Logic section asks base conversions three ways: straight conversion (fast, no trap), grouping (octal/hex from binary and back), and the count question ("how many bits does X need in base Y?" - answer $\\lfloor \\log_Y X \\rfloor + 1$ unless X is exactly a power of Y). Every route in this lesson feeds one of those three. The count formula\'s edge case is worth memorizing: $2^{10} = 1{,}024$ needs exactly 10 bits in binary, 4 digits in decimal, and $\\log_2 1024 = 10$ exact.' },

  { kind: 'heading', text: 'When the Ladder Never Lands: Repeating Fractions' },
  { kind: 'para', text: 'The multiplication ladder carries a secret every converter learns the hard way: most decimal fractions never terminate in binary. The clean witness is $(0.625)_{10}$: multiply twice and the ladder lands exactly - $0.625 \\times 2 = 1.25$ (bit 1), $0.25 \\times 2 = 0.5$ (bit 0), $0.5 \\times 2 = 1.0$ (bit 1, done) - giving $(0.101)_2$, and the check-back $1/2 + 1/8 = 5/8$ confirms exactness with no residue. The awkward witness is $(0.4)_{10}$: the same ladder runs $0.4 \\to 0.8 \\to 0.6 \\to 0.2 \\to 0.4$, and the moment the working fraction returns to a value you have already seen, the bits have started to repeat - $(0.4)_{10} = (0.011001100110\\ldots)_2$, the pinned census with period 0110 of length 4.' },
  { kind: 'para', text: 'Why did 0.625 land and 0.4 cycle? The termination law says a fraction terminates in base $r$ exactly when its reduced denominator divides a power of $r$. Here $0.625 = 5/8$ and $8 = 2^3$, so binary reaches it in three steps; $0.4 = 2/5$ still carries the factor 5, and no power of two is ever divisible by 5 - so no ladder of doublings can ever close the gap. The cycle length has its own bookkeeping: the ladder\'s remainders are the values $2, 4, 3, 1$ taken mod 5 - four distinct residues before the cycle closes - which is exactly why the pinned period is 4. Denominator decides both whether the ladder lands and, if it does not, how long the echo is.' },
  { kind: 'table', caption: 'The fraction census, recalled: exact landings versus honest repetitions, every row pinned.', head: ['witness', 'spelling', 'verdict'], rows: [
    ['$(0.625)_{10}$', '$(0.101)_2$', 'exact - $5/8$, ladder lands in 3 steps'],
    ['$(0.4)_{10}$', '$(0.011001100110 \\ldots)_2$', 'repeating - period 0110; after 12 places the remainder is back to $2/5$'],
    ['$(0.7)_{10}$', '$(0.101100110011 \\ldots)_2$', 'repeating - same denominator 5, same period 4, different phase'],
    ['$(101.101)_2$', '$45/8$', 'binary fraction with an exact decimal reading: $5.625$'],
    ['$(0.\\text{B}7)_{16}$', '$183/256$', 'hex fraction, exact: $0.714844$ - the denominator $256 = 16^2 = 2^8$'],
  ] },
  { kind: 'para', text: 'The two repeating witnesses make a subtle pair worth reading slowly. Both $0.4$ and $0.7$ reduce with denominator 5, so both repeat with the same period 4 - but their phases differ: $0.4$ starts its cycle at remainder $2$, $0.7$ at remainder $7 - 5 = 2$... no, more carefully: the ladder for $0.7$ runs $0.7 \\to 0.4$ after its first doubling, so $0.7$\'s bits are 1 then 0110 repeating - the pinned $(0.101100110011\\ldots)_2$. Same denominator, same period, different entry point into the same four-step echo. When seat 1.4 meets $(0.1)_{10}$ repeating with period 0011, you will recognize the shape immediately: denominator 10 reduces to 1/5 after the factor 2 is stripped, and the same mod-5 cycle runs underneath.' },
  { kind: 'callout', tone: 'warn', title: 'Truncation is not equality', text: 'Writing $(0.4)_{10}$ as the 12-place word $0.011001100110$ is a truncation, not a spelling. The check-back prices the damage: that word weighs $1/4 + 1/8 + 1/64 + 1/128 + 1/1024 + 1/2048 = 822/2048 = 0.399902\\ldots$ - close to $0.4$, short by about $9.77 \\times 10^{-5}$. The honest binary spelling carries the ellipsis or a repetition bar, and any prose that prints a finite word for a repeating fraction must say "truncated" out loud. Seat 1.4 turns exactly this honesty into IEEE 754\'s rounding rules.' },
  { kind: 'para', text: 'Hexadecimal inherits the whole story with wider groups. A hex fraction terminates exactly when its reduced denominator divides a power of $16 = 2^4$, so the denominators that work in binary are precisely the ones that work in hex - only four times faster. The pinned witness $(0.\\text{B}7)_{16}$ unpacks as $183/256 = 0.714844$: two digits, denominator $16^2 = 2^8$, exact. And the compression craft works on fractions too, bit-group outward: $(101.101)_2$ groups to $(5.6_8... )$ no - the pinned honest reading is $45/8 = 5.625$ decimal, computed by weights $4 + 1$ left of the point and $1/2 + 1/8$ right of it. Every fraction skill in this seat reappears inside seat 1.4\'s fraction field, where the repeating tail meets a 23-bit ceiling and must finally be rounded.' },
  { kind: 'example',
    title: 'Illustration 3. Walk the 0.4 ladder and catch the cycle red-handed',
    steps: [
      'Take $0.4$ and double: $0.8$ - integer part 0, first bit 0; the working fraction is $0.8$.',
      'Now, double again: $1.6$ - integer part 1, bit 1; working fraction drops to $0.6$.',
      'So, double: $1.2$ - bit 1; working fraction $0.2$. Now, double: $0.4$ - bit 0; working fraction $0.4$.',
      'Now, stop and look: the working fraction has returned to the value you started with - the ladder is in a loop, and the bits $0110$ will echo forever: $(0.0110\\,0110\\,0110\\ldots)_2$.',
      'Check: the pinned census says period 0110 and remainder $2/5$ recurring - the walk above closed after exactly 4 doublings, and $0.4 = 2/5$ is the same remainder. Hence the repetition is a proof, not an inconvenience.',
    ],
    answer: 'the ladder enters a 4-step cycle (bits 0110), proving $(0.4)_{10}$ never terminates in binary' },
]


// part-dld13-b.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 4-6 of lesson 1.3 'Complements and Signed Representation'.

function cf13InvertAdd1Svg(): string {
  const W = 620, H = 150
  const rows = [
    ['the byte +6', '00000110', '#2563eb'],
    ['invert every bit (1\'s complement)', '11111001', '#d97706'],
    ['add exactly 1 (2\'s complement)', '11111010  =  0xFA', '#dc2626'],
  ] as [string, string, string][]
  const rowH = 38, top = 24
  const bars = rows.map(([label, bits, color], i) => {
    const y = top + i * rowH
    const cells = bits.split('').slice(0, 8).map((b, j) =>
      `<rect x="${250 + j * 26}" y="${y - 12}" width="22" height="24" rx="3" fill="${color}" fill-opacity="0.13" stroke="${color}" stroke-opacity="0.8"/>` +
      `<text x="${261 + j * 26}" y="${y + 5}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${b}</text>`
    ).join('')
    return `<text x="240" y="${y + 5}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">${label}</text>` + cells +
      (bits.length > 8 ? `<text x="${466}" y="${y + 5}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="${color}">${bits.slice(9)}</text>` : '')
  }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Invert and add one: 00000110 becomes 11111001 then 11111010, the two's complement byte for minus six">` + bars + `</svg>`
}

function cf13NumLineSvg(): string {
  const W = 620, H = 130
  const y = 70
  const axis = `<line x1="40" y1="${y}" x2="580" y2="${y}" stroke="#1e293b" stroke-width="1.5"/>`
  const marks: [string, string, string][] = [
    ['0x80', '-128', '#dc2626'], ['0x81', '-127', '#64748b'], ['', '', ''], ['0xFF', '-1', '#64748b'],
    ['0x00', '0', '#1e293b'], ['0x01', '1', '#64748b'], ['', '', ''], ['0x7E', '126', '#64748b'], ['0x7F', '+127', '#059669'],
  ]
  const ticks = marks.filter(m => m[0]).map(([hx, val, color], i) => {
    const x = 50 + i * 62
    return `<line x1="${x}" y1="${y - 8}" x2="${x}" y2="${y + 8}" stroke="${color}" stroke-width="1.5"/>` +
      `<text x="${x}" y="${y - 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${hx}</text>` +
      `<text x="${x}" y="${y + 24}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="${color}">${val}</text>`
  }).join('')
  const tmin = `<text x="50" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">TMin = -2⁷</text>`
  const tmax = `<text x="508" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669">TMax = 2⁷ - 1</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The 8-bit signed number line from minus 128 at 0x80 to plus 127 at 0x7F, asymmetric around zero">` + axis + ticks + tmin + tmax + `</svg>`
}

export const blocks13b: Block[] = [
  { kind: 'heading', text: 'The Binary Complements' },
  { kind: 'para', text: 'The decimal complement of the last section has a binary twin with one extra convenience: the two\'s complement of an $n$-bit byte is $2^n - N$, and the one\'s complement is $2^n - 1 - N$ - which in bits is simply *every bit flipped*. That makes the one\'s complement free (a gate per bit), and the two\'s complement one gate plus one increment more. The recipe every programmer carries is: **invert every bit, then add exactly 1.** For the byte $(10110100)_2$ - that is 180 unsigned - the two\'s complement is $256 - 180 = 76 = (01001100)_2$, and the one\'s complement is $255 - 180 = 75 = (01001011)_2$. The two results differ by exactly 1, as the definitions promise.' },
  { kind: 'figure', caption: 'The invert-then-increment recipe on the byte for +6: 00000110 inverts to 11111001, and adding 1 gives 11111010 - the two\'s-complement byte 0xFA that the signed machine will read as -6.', svg: cf13InvertAdd1Svg() },
  { kind: 'example', title: 'Illustration 3. Take the two\'s complement of $(10110100)_2$ by recipe and by arithmetic, and require agreement.', steps: [
    'Take the recipe: invert $(10110100)_2 \\to (01001011)_2$, then add 1: $(01001011)_2 + 1 = (01001100)_2$.',
    'Now, the arithmetic: the byte is $128 + 32 + 16 + 4 = 180$; $2^8 - 180 = 256 - 180 = 76$.',
    'So, check the recipe\'s result as an unsigned byte: $(01001100)_2 = 64 + 8 + 4 = 76$ - the two routes agree.',
    'Check the one\'s complement too: $255 - 180 = 75 = (01001011)_2$, exactly one less than the two\'s complement.',
    'Hence the two\'s complement of $(10110100)_2$ is $(01001100)_2$ ($76$), and the one\'s complement is $(01001011)_2$ ($75$).',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The +1 is not optional', text: 'The single most common slip in this chapter is stopping after the inversion. Inverting alone gives the one\'s complement, which is off by exactly 1 - enough to turn a correct subtraction into an off-by-one bug. Say the recipe out loud if you must: invert, THEN add one. The two\'s complement is the one the hardware stores.' },

  { kind: 'heading', text: 'Subtraction by Two\'s Complement' },
  { kind: 'para', text: 'Now the payoff. In $n$-bit unsigned arithmetic, computing $M - N$ as $M + (2^n - N)$ gives $M - N + 2^n$: when $M \\ge N$ the sum exceeds $2^n$, the carry out of the top bit carries the $+2^n$ away, and what remains is exactly $M - N$; when $M < N$ no carry appears, and the sum sitting in the register is $2^n - (N - M)$ - the two\'s complement of a negative answer. One adder, two cases, told apart by nothing but the carry bit. The decimal version of the last section works identically, so the machine\'s subtractor is a rebranded adder - the economy that made seat 1.3\'s title possible.' },
  { kind: 'table', caption: 'The two cases, side by side, both on 8-bit bytes. The end carry is the entire difference - and the entire answer.', head: ['case', 'computation', 'end carry?', 'read the result'], rows: [
    ['$84 - 67$', '$84 + (256 - 67) = 84 + 189 = 273$', 'yes', 'discard it: $273 - 256 = 17 = (00010001)_2$'],
    ['$67 - 84$', '$67 + (256 - 84) = 67 + 172 = 239$', 'no', 'no carry: answer is $-(256 - 239) = -17$; negate the byte for its magnitude $(00010001)_2$'],
  ] },
  { kind: 'example', title: 'Illustration 4. Run the negative case in full bits and watch the answer arrive negated.', steps: [
    'Take $67 = (01000011)_2$ and $84 = (01010100)_2$; the two\'s complement of 84: invert $(10101011)_2$, add 1 $\\to (10101100)_2 = 172$.',
    'So, add: $(01000011)_2 + (10101100)_2 = (11101111)_2 = 239$ - eight bits, no carry out.',
    'Now, read honestly: no end carry says the answer is negative, and $2^8 - 239 = 17$ gives its magnitude.',
    'Check: $67 - 84 = -17$, and the magnitude byte $(00010001)_2$ is 17 - agreement.',
    'Hence the register holds $(11101111)_2$, which the signed machine reads as $-17$ - the subtraction happened entirely inside one addition.',
  ] },

  { kind: 'heading', text: 'Signed Machines: Three Encodings' },
  { kind: 'para', text: 'A byte has 256 patterns, and the signed machine must decide which mean negative numbers. Three historical answers survive, and the vocabulary of the whole shelf depends on telling them apart. **Sign-magnitude** spends the top bit on the sign and keeps the rest as the magnitude: $-6$ is $10000110$. **One\'s complement** negates by inversion: $-6$ is $11111001$. **Two\'s complement** negates by inversion-plus-one: $-6$ is $11111010 = \\text{0xFA}$. The three agree on every positive number - $(00000110)_2$ is +6 in all three - and diverge exactly on the negatives, which is where the design differences live.' },
  { kind: 'table', caption: 'The three encodings of the negatives that matter, on 8 bits. Only two\'s complement reaches -128, and only two\'s complement has one zero.', head: ['value', 'sign-magnitude', 'one\'s complement', 'two\'s complement'], rows: [
    ['-1', '10000001', '11111110', '11111111 = 0xFF'],
    ['-6', '10000110', '11111001', '11111010 = 0xFA'],
    ['-127', '11111111', '10000000', '10000001'],
    ['-128', 'unreachable (|N| > 127)', 'unreachable (range -127..+127)', '10000000 = 0x80'],
    ['zero', '00000000 and 10000000', '00000000 and 11111111', '00000000 only'],
  ] },
  { kind: 'para', text: 'The table\'s last two rows are the two\'s complement\'s whole sales pitch. Sign-magnitude and one\'s complement both double-book zero - $10000000$ and $11111111$ are arithmetic zeros wearing different costumes - which wastes a pattern and, worse, forces every adder to special-case it. Two\'s complement has exactly one zero, spends the saved pattern on $-128$, and keeps plain addition correct across the sign boundary. That is why every modern machine - x86, ARM, RISC-V - stores signed integers in two\'s complement, and why the naming in this book follows Bryant & O\'Hallaron\'s convention: $\\text{UMax}_w = 2^w - 1$, $\\text{TMin}_w = -2^{w-1}$, $\\text{TMax}_w = 2^{w-1} - 1$. The ranges are pinned for the four widths this shelf uses:' },
  { kind: 'table', caption: 'Signed and unsigned ranges by width. The asymmetry is structural: two\'s complement spends one more pattern below zero than above.', head: ['width w', 'TMin', 'TMax', 'UMax', 'patterns'], rows: [
    ['4', '-8', '7', '15', '16'],
    ['8', '-128', '127', '255', '256'],
    ['16', '-32,768', '32,767', '65,535', '65,536'],
    ['32', '-2,147,483,648', '2,147,483,647', '4,294,967,295', '4,294,967,296'],
  ] },
  { kind: 'figure', caption: 'The 8-bit signed number line: TMin -128 at 0x80, zero at 0x00, TMax +127 at 0x7F. One more negative than positive - the asymmetry seat 1.4 will meet again in floating-point ranges.', svg: cf13NumLineSvg() },
  { kind: 'callout', tone: 'insight', title: 'Why the asymmetry is not a bug', text: 'A width-$w$ two\'s-complement machine has $2^w$ patterns; zero spends one, leaving $2^w - 1$ nonzero values, which cannot split evenly into positives and negatives. Two\'s complement gives the extra one to the negative side: $|\\text{TMin}| = \\text{TMax} + 1$. The same asymmetry returns in seat 1.4 as floating-point\'s widest-versus-smallest gap - symmetric-looking systems hide an edge, and honest engineers name the edge.' },
  { kind: 'heading', text: 'The Signed Byte in Practice: Four Reads of One Pattern' },
  { kind: 'para', text: 'Everything in this lesson compresses into a single discipline: a byte is a pattern, and the reading is the contract. Take the pinned pattern $(10110100)_2$ and read it four ways. Unsigned: $128 + 32 + 16 + 4 = 180$. Sign-magnitude: the sign bit is 1 and the magnitude is $(0110100)_2 = 52$, so $-52$. One\'s complement: invert to $(01001011)_2 = 75$, so $-75$. Two\'s complement: $256 - 180 = 76$, so $-76$. Four readings, one pattern, four different values - and every bug this shelf will ever see in sign handling traces to mixing two of them in one sentence. The machine\'s actual contract, set at design time, is two\'s complement for signed integers and unsigned for everything else; the other two encodings survive in textbooks and in one niche (one\'s complement survives in old network checksum arithmetic, where the end-around carry is the point).' },
  { kind: 'example', title: 'Illustration 5. Convert the unsigned byte 180 to its signed two\'s-complement reading, then negate it back - the full round trip.', steps: [
    'Take the unsigned read: $(10110100)_2 = 180$.',
    'So, the signed read (top bit 1, negative): $2^8 - 180 = 76$ magnitude, value $-76$.',
    'Now, negate back by recipe: invert $(10110100)_2 \\to (01001011)_2$, add 1 $\\to (01001100)_2 = 76$.',
    'Check: the recipe\'s output $(01001100)_2$ is the magnitude byte, and re-negating it reproduces $(10110100)_2$ - the round trip closes.',
    'Hence $(10110100)_2$ is $180$ unsigned, $-76$ signed; its negation is $(01001100)_2$ - the two bytes sum to $256$, the complement identity at work.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why the round trip is the drill', text: 'Negating twice must return the start - if your recipe does not close that loop on a fresh byte, you have the one\'s complement. The drill takes ten seconds and catches the single most common exam slip in this chapter; the exercises run it on four fresh bytes.' },
  { kind: 'heading', text: 'Width Planning: Choosing w for a Contract' },
  { kind: 'para', text: 'The range table is not trivia; it is the tool a designer reaches for when a contract names a bound. The drill: given the largest magnitude a value can reach, choose the width whose $\\text{TMax}$ clears it with room, and check the unsigned twin separately. Three pinned cases. A byte-quantized volume slider with 256 steps: 8 unsigned bits exactly ($\\text{UMax} = 255$, steps 0-255). A bank ledger in integer paise that must reach $\\pm 90$ lakh rupees ($9 \\times 10^9$ paise): 32 signed bits only if the ceiling stays under $2^{31} - 1 = 2{,}147{,}483{,}647$ paise - about $\\text{Rs}\\ 21.4$ lakh rupees - so the honest answer is NO: 32 bits cannot hold 90 lakh rupees in paise, and the contract needs 64 bits ($\\text{TMax} = 9{,}223{,}372{,}036{,}854{,}775{,}807$). A 16-bit audio sample signed: $\\pm 32{,}767$ around zero - exactly the width every WAV file uses. Each case is the same three moves: bound, compare with $\\text{TMax}$ (or $\\text{UMax}$), pick the width that clears it.' },
  { kind: 'example', title: 'Illustration 6. Rule on the 32-bit paise ledger and compute the exact rupee ceiling it does allow.', steps: [
    'Take the bound: $90$ lakh rupees = $9{,}000{,}000\\,\\times\\,100 = 9\\times 10^8$ paise.',
    'Now, compare: $\\text{TMax}_{32} = 2{,}147{,}483{,}647$ paise $\\approx 2.147\\times 10^9$ paise.',
    'So, $9\\times 10^8 < 2.147\\times 10^9$ - the bound FITS: 32 signed bits holds up to about Rs 2.14 crore in paise.',
    'Check the honest edge: the earlier draft said 90 LAKH; 90 lakh paise would be Rs 90,000 - a units slip the compare catches immediately.',
    'Hence 32 bits clears Rs 90 lakh in paise with headroom to Rs 2.14 crore; beyond that, 64 bits - and the rule is always compare, never guess.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The units slip is the trap', text: 'The Illustration above quietly demonstrates the real-world failure: lakh vs crore vs paise vs rupees. Width planning is arithmetic, but the inputs are contracts written in human units - convert them to the ledger\'s smallest unit first, then compare. Every overflow incident this shelf will study (the Cryptography and Operating Systems books both carry cases) began as a units slip, not a bit-math slip.' },
]


// part-dld14-b.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 4-6 of lesson 1.4 'Floating-Point: the Fraction and the Exponent'.

function cf14UlpSvg(): string {
  const W = 620, H = 170
  const y = 95
  const axis = `<line x1="60" y1="${y}" x2="560" y2="${y}" stroke="#1e293b" stroke-width="1.5"/>`
  // two adjacent doubles near 0.3
  const p1 = 260, p2 = 380
  const tick = (x: number, label: string, sub: string, color: string) =>
    `<line x1="${x}" y1="${y - 10}" x2="${x}" y2="${y + 10}" stroke="${color}" stroke-width="2"/>` +
    `<text x="${x}" y="${y + 28}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="${color}">${label}</text>` +
    `<text x="${x}" y="${y - 16}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${sub}</text>`
  const ulp = `<line x1="${p1}" y1="${y}" x2="${p2}" y2="${y}" stroke="#dc2626" stroke-width="3" stroke-opacity="0.5"/>` +
    `<text x="${(p1 + p2) / 2}" y="${y + 46}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">one ulp apart (…33 vs …34)</text>`
  const sumMark = `<circle cx="${p2}" cy="${y}" r="5" fill="#d97706"/>` +
    `<text x="${p2}" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706">0.1 + 0.2 lands here</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Near 0.3 the double spacing is one ulp: 0.3 is hex 3FD3333333333333 and 0.1 plus 0.2 lands one ulp away at 3FD3333333333334">` +
    axis + tick(160, '0.29…', 'lower doubles', '#64748b') +
    tick(p1, '0.3', '0x3FD3333333333333', '#059669') +
    tick(p2, '0.30000000000000004', '0x3FD3333333333334', '#d97706') +
    ulp + sumMark + `</svg>`
}

export const blocks14b: Block[] = [
  { kind: 'heading', text: 'The Exponent\'s Reach and the Edges' },
  { kind: 'para', text: 'The exponent field is 8 bits, storing $e + 127$ as an unsigned value from 1 to 254 - the values 0 and 255 are reserved as the edges\' flags, a convention the next paragraph makes precise. That gives normalized exponents from $-126$ to $+127$, and the reach is enormous in both directions: the largest single-precision value is $(2 - 2^{-23}) \\times 2^{127} \\approx 3.4028235 \\times 10^{38}$, and the smallest *normalized* one is $2^{-126} \\approx 1.1754944 \\times 10^{-38}$. Double precision repeats the design with 11 exponent bits and bias 1023: normalized exponents $-1022$ to $+1023$, and a largest value of about $1.7976931348623157 \\times 10^{308}$ - the number every language\'s docs quote as the double ceiling.' },
  { kind: 'table', caption: 'The edges of the two IEEE 754 formats. "Min subnormal" is the smallest positive value at all - the denormal territory below the normal floor.', head: ['format', 'bias', 'largest value', 'min normal', 'min subnormal'], rows: [
    ['single (32-bit)', '127', '3.4028235e+38', '2⁻¹²⁶ = 1.1754944e-38', '2⁻¹⁴⁹ = 1.4012985e-45'],
    ['double (64-bit)', '1023', '1.7976931348623157e+308', '2⁻¹⁰²²', '2⁻¹⁰⁷⁴'],
  ] },
  { kind: 'para', text: 'Below the normal floor the format refuses to underflow abruptly: when the exponent field hits 0, the implicit leading 1 is dropped and the *fraction* itself becomes the significand - **subnormal** (denormal) numbers, which trade precision for reach and let the format fade toward zero gracefully instead of cliff-dropping. The smallest positive single is the subnormal $2^{-149}$, fifteen powers of two below the normal floor. Seat 1.3\'s asymmetry lesson repeats here at scale: the format\'s biggest and smallest values are wildly asymmetric ($3.4 \\times 10^{38}$ against $1.4 \\times 10^{-45}$), and nothing about the bit layout suggests symmetry - the edges are engineered, and honest code checks them rather than assuming them.' },
  { kind: 'callout', tone: 'warn', title: 'Reserved exponent fields are not values', text: 'Exponent field 255 on a single means NaN (fraction nonzero) or infinity (fraction zero); field 0 means zero (fraction zero) or subnormal (fraction nonzero). None of the four is a number in the ordinary sense - comparisons and arithmetic special-case them. Reading a float\'s hex always starts by checking the exponent field before reading anything else.' },

  { kind: 'heading', text: 'Machine Epsilon: the Smallest Honest Step' },
  { kind: 'para', text: 'The fraction has 23 stored bits plus the implicit leading 1 - 24 significant bits - so two neighbouring normalized singles differ, near 1.0, by exactly $2^{-23} \\approx 1.1920929 \\times 10^{-7}$. That gap is **machine epsilon**: the smallest step the format can resolve upward from 1.0, and the honest price of every single-precision computation. Double precision carries 53 significant bits, so its epsilon is $2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}$. The pairing of width and epsilon is exact - not a rounded marketing number - and it explains why single-precision accumulations of millions of additions drift visibly while double-precision ones drift invisibly.' },
  { kind: 'formula', name: 'Machine epsilon', latex: '\\varepsilon_{\\text{single}} = 2^{-23} \\approx 1.1920929 \\times 10^{-7}; \\qquad \\varepsilon_{\\text{double}} = 2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}', note: 'epsilon prices relative precision: 24 significant bits (single), 53 (double) - and 24 x 0.301030 is about 7.2 decimal digits, 53 x 0.301030 about 16' },
  { kind: 'para', text: 'Convert epsilon to everyday terms: 24 significant bits is $24 \\times \\log_{10} 2 = 24 \\times 0.301030 \\approx 7.2$ decimal digits, and 53 bits is about 16. A single stores roughly seven honest decimal digits; a double roughly sixteen. Anything beyond that - a 40-digit computation, a double-double library, an exact-rational engine - lives *above* the format, not inside it. The exercises\' epsilon comparisons make the step tangible: $1.0 + \\varepsilon$ is representable, $1.0 + \\varepsilon/2$ is not, and it rounds to 1.0 flat - the format\'s first honest lie, met on purpose.' },

  { kind: 'heading', text: 'The 0.1 + 0.2 Witness' },
  { kind: 'para', text: 'Now the seed planted in seat 1.2 - $(0.1)_{10} = (0.000110011\\ldots)_2$, period 0011, never terminating - sprouts into the most famous arithmetic surprise in computing. Since $0.1$ has no finite binary spelling, the format stores the nearest double: the exact bits are $\\text{0x3FB999999999999A}$, a number slightly *above* 0.1. Likewise $0.2$ stores as $\\text{0x3FC999999999999A}$, slightly above 0.2. Their exact sum, computed by the adder and rounded once more to nearest, is $\\text{0x3FD3333333333334}$ - while the double nearest $0.3$ is $\\text{0x3FD3333333333333}$. The two doubles differ by exactly one ulp: the sum lands one step to the right of $0.3$\'s nearest double, and every language that prints honestly shows $0.1 + 0.2 = 0.30000000000000004$.' },
  { kind: 'table', caption: 'The witness, bit-exact. One ulp is the whole difference between the two rightmost rows - and it is not a bug in any implementation.', head: ['expression', 'stored hex (double)', 'decimal reading'], rows: [
    ['0.1', '0x3FB999999999999A', '0.1000000000000000055511151231257827…'],
    ['0.2', '0x3FC999999999999A', '0.2000000000000000111022302462515654…'],
    ['0.1 + 0.2', '0x3FD3333333333334', '0.3000000000000000444089209850062616…'],
    ['0.3', '0x3FD3333333333333', '0.2999999999999999888977697537484345…'],
    ['0.1 + 0.2 - 0.3', '—', '0.0000000000000000555111512312578270… (about 5.55e-17)'],
  ] },
  { kind: 'figure', caption: 'The one-ulp gap: the double nearest 0.3 (0x3FD3333333333333) and the double that 0.1 + 0.2 rounds to (0x3FD3333333333334) are adjacent doubles - the sum lands one honest step to the right.', svg: cf14UlpSvg() },
  { kind: 'example', title: 'Illustration 4. Reconcile the witness with the ladder: why rounding is expected, not broken.', steps: [
    'Take the seed: $(0.1)_{10} = (0.0001100110011\\ldots)_2$ with period 0011 - the multiplication ladder never terminates.',
    'So, the format must round: 53 significant bits for a double, and the stored pattern 0x3FB999999999999A is the nearest double, erring upward by about $5.55 \\times 10^{-18}$ relative to true $0.1$.',
    'Now, add: the two stored values sum to something one ulp above the double nearest $0.3$; the adder rounds once, and the result 0x3FD3333333333334 is that rounded sum.',
    'Check the subtraction: $0.1 + 0.2 - 0.3$ leaves about $5.55 \\times 10^{-17}$ - one to two ulps of residue, exactly the noise the roundings predicted.',
    'Hence nothing is broken: infinite-precision decimals meet finite-precision binaries, and the format\'s honesty is that the residue is *measurable* - about $5.55 \\times 10^{-17}$, not zero, and not mysterious.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'What the witness teaches', text: 'Never test floats for equality; test the residue against a tolerance you can defend (the classic advice, now with the mechanism behind it). Financial code avoids the problem by working in integer minor units - the Cryptography book\'s exact-integer discipline applied to money. And when a computation must be reproducible bit-for-bit, the format is the contract: same IEEE 754 double, same bits, same residue - which is why 0x3FD3333333333334 is worth knowing as a literal.' },
  { kind: 'heading', text: 'Reading Hex Floats by Eye: the Anchor Ladder' },
  { kind: 'para', text: 'Debuggers print floats in hex, and the skill of reading those words by eye is worth its section. The anchor ladder, all pinned: $1.0 = \\text{0x3F800000}$; $1.5 = \\text{0x3FC00000}$ (one ulp-of-exponent step: fraction $0.5$); $-1.5 = \\text{0xBFC00000}$ (only the sign bit moved); $0.15625 = \\text{0x3E200000}$; $-110.75 = \\text{0xC2DD8000}$. The ladder\'s regularity is the lesson: neighbouring singles differ in the last fraction bits for small steps and in the exponent byte for factor-of-two steps, and the sign bit is always the leftmost hex digit\'s top bit - $\\text{0x}7$-leading words are positive, $\\text{0xF}$-leading negative. Sixteen hex digits of a double, eight of a single: count them first, because width tells you which format you are reading before any field does.' },
  { kind: 'example', title: 'Illustration 5. Place $\\text{0x3F800000}$ and $\\text{0x3FC00000}$ on the ladder and explain the difference in one field.', steps: [
    'Take the two words: both have sign 0 and exponent field $(01111111)_2 = 127$ - the same exponent, $e = 0$.',
    'Now, the fraction: $\\text{0x3F800000}$ carries all zeros; $\\text{0x3FC00000}$ carries $(10000000000000000000000)_2 = 0.5$.',
    'So, the values are $1.0$ and $1 + 0.5 = 1.5$ - the difference is entirely inside the fraction field, one set bit.',
    'Check the hex arithmetic: $\\text{0x3FC00000} - \\text{0x3F800000} = \\text{0x00400000} = 2^{22}$ - the top fraction bit\'s place weight.',
    'Hence same exponent, one fraction bit, and the hex delta $2^{22}$ - the anchor ladder reads field deltas, not decimal guesses.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The hex-delta reflex', text: 'Exams and debug sessions both reward the delta reflex: subtract two hex float words and interpret the difference as a field weight ($2^{23}$-scale for fraction bits, $2^{23}\\!-\\!2^{0}$-scale jumps for exponent steps). The reflex turns "what changed?" from a bit-by-bit slog into one subtraction.' },
  { kind: 'heading', text: 'Double Precision Hands On: the Same Craft, 53 Bits Wide' },
  { kind: 'para', text: 'Everything the lesson drilled on singles repeats on doubles with three constants changed: 11 exponent bits, bias 1023, 52 fraction bits (53 significant). The anchor ladder grows one rung: $1.0 = \\text{0x3FF0000000000000}$ - exponent field $1023 = (01111111111)_2$, fraction zero - and $1.5 = \\text{0x3FF8000000000000}$ by the same one-fraction-bit move the single ladder taught. The 0.1 witness above already carries its double hexes; the exercises extend the two single witnesses into doubles: $0.15625 = 1.01_2 \\times 2^{-3}$ packs exponent field $1020 = (01111111100)_2$ with the same fraction $01000\\ldots$, and $-110.75$ keeps fraction $10111011\\ldots$ under exponent field $1029 = (10000000101)_2$. Same normalization craft, wider fields, and the honest check is the same: unpack, recompute, repack.' },
  { kind: 'example', title: 'Illustration 6. Encode $0.15625$ as a double and compare the packing with the single.', steps: [
    'Take the normalization (unchanged): $0.15625 = 1.01_2 \\times 2^{-3}$ - the significand does not care about the format.',
    'Now, the exponent field: $-3 + 1023 = 1020 = (01111111100)_2$ - eleven bits wide.',
    'So, the fraction: $01000000000000000000000000000000000000000000000000000$ - 52 bits, the same leading $010$ as the single.',
    'Check the packing: $0\\,01111111100\\,010000\\ldots$ = $\\text{0x3FC4000000000000}$.',
    'Hence the double witness $\\text{0x3FC4000000000000}$ beside the single $\\text{0x3E200000}$ - the exponent field moved from 8 to 11 bits and the fraction from 23 to 52, the significand untouched.',
  ] },
  { kind: 'formula', name: 'The double field map', latex: '(-1)^s \\times 1.f \\times 2^{e-1023}, \\quad s \\in \{0,1\},\ e \\in [1,2046],\ f \\in [0, 2^{52})', note: 'bias 1023; the same reserved-edge rules as the single (field 0 subnormal, field 2047 infinity/NaN)' },
  { kind: 'heading', text: 'Rounding to Nearest, Ties to Even: the Fifth Operation' },
  { kind: 'para', text: 'Every step the format takes - storing an infinite binary expansion into a finite fraction - is a rounding, and IEEE 754 defines the rule precisely enough to call rounding the format\'s fifth arithmetic operation. The default rule is **round to nearest, ties to even**: pick the representable neighbour closest to the true value, and on an exact tie (the true value sits exactly between two neighbours) take the one whose last fraction bit is 0. The tie rule\'s point is statistics: always-up rounding drifts a long sum upward; ties-to-even drifts nowhere in expectation. The seat\'s ceiling illustration met the rule once already - $16{,}777{,}217$ sits exactly between $2^{24}$ and $2^{24}+2$, both one away, and the tie went to the even significand $2^{24}$.' },
  { kind: 'para', text: 'Two worked witnesses make the rule concrete, both pinned. First, the epsilon drill: $1 + 2^{-24}$ sits exactly halfway between $1.0$ and $1 + 2^{-23}$; the tie breaks to $1.0$ (last bit 0), so $\\text{1.0} + \\varepsilon/2$ stores as $1.0$ - the exercise below walks it. Second, a non-tie: $1 + 3\\times 2^{-24}$ sits three-quarters of the way toward $1 + 2^{-23}$, closer to that neighbour than to $1.0$, so it rounds UP to $1 + 2^{-23}$ - no tie, no evenness invoked. The distinction between the two cases is exactly the distinction exam questions probe: does the value land on the midpoint (invoke the tie rule) or strictly inside one half (nearest wins outright)?' },
  { kind: 'callout', tone: 'definition', title: 'Definition - round to nearest, ties to even', text: 'For a real value $x$ with nearest representable neighbours $a$ and $b$ ($a \\le x \\le b$): if $x - a < b - x$ store $a$; if $x - a > b - x$ store $b$; if $x - a = b - x$ store whichever of $a, b$ has an even last bit. IEEE 754-2019 names this the default rounding direction; directed modes (toward zero, toward $\\pm\\infty$) exist for interval arithmetic but the machine\'s everyday arithmetic is nearest-even.' },
  { kind: 'example', title: 'Illustration 7. Classify four values by the rounding they invoke, on singles near 1.0.', steps: [
    'Take $1 + 2^{-24}$: exactly the midpoint between $1.0$ and $1 + 2^{-23}$ - a tie; last bits are $0$ vs $1$, so store $1.0$ (even).',
    'Now, $1 + 3\\times 2^{-24}$: three-quarters toward the upper neighbour - nearest wins outright, store $1 + 2^{-23}$; no tie rule invoked.',
    'So, $1 + 2^{-25}$: a quarter toward the upper neighbour - nearest wins, store $1.0$.',
    'Check the sum-of-cases: two values stored $1.0$, one stored $1 + 2^{-23}$ - and the $2^{-24}$ case is the only tie, the only place evenness mattered.',
    'Hence classify first (tie or not), then apply the rule - the classification is the whole skill, and it is one subtraction.',
  ] },
]


// part-dld15-b.ts — CS RUN 17 swarm, seat 1.5 chunk-b (agent DLD15).
// Sections 3-5 of lesson 1.5 'Error Detection and Correction: Parity, Hamming'.
// Figure builders cf15CapabilityLadderSvg and cf15HammingMapSvg are defined in
// part-dld15-a.ts and referenced here by name only — do NOT redefine them.

export const blocks15b: Block[] = [
  { kind: 'heading', text: 'What Parity Can and Cannot Catch' },
  { kind: 'para', text: 'The **parity check** is the receiving half of the scheme the previous section built: recompute the XOR of all nine transmitted bits - the eight data bits plus the appended parity bit - and sound the alarm whenever the count of ones comes out odd. Seat 1.1 explains why any defense is needed at all: the 2.500 V spacing makes a misread rare (about 3.091e-05 per boundary in that seat\'s noise model), but rare is not never. A single flip anywhere in the nine bits moves the count of ones by exactly one, so an even total turns odd, the check disagrees with the stored bit, and the error is flagged - regardless of *which* bit flipped, data or parity, first or last. Total coverage of single flips is parity\'s whole promise.' },
  { kind: 'para', text: 'The bad news hides in the word *single*. Parity is a count taken modulo 2, so the check measures the *oddness* of the flip count, never the count itself. Two flips shift the number of ones by two, or by zero (one 0-to-1 and one 1-to-0), or by minus two - always an even shift - and an even shift leaves the parity test exactly as satisfied as before. Every even number of flips - 2, 4, 6 - walks through unchallenged: the failure mode is not an exotic edge case but half of all flip multiplicities. The cleanest witness needs only the pinned byte 0xa3 = 10100011 and its one-bit neighbor 00100011.' },
  { kind: 'callout', tone: 'warn', title: 'Two flips cancel, silently', text: 'Transmit the even-parity word 0|10100011 for byte 0xa3: 4 data ones, so the parity bit is 0. Let noise flip two bits - the leftmost data bit (1 to 0) and the parity bit itself (0 to 1). The receiver reads 1|00100011 and recounts: 3 data ones plus the parity bit gives 4, even - check passes, no alarm. The machine now believes the byte was 00100011: wrong data, delivered clean. The witness is $d(10100011,\\ 00100011) = 1$: the data bytes differ in one bit, their parity bits compensate by one more, so the 9-bit codewords sit at distance 2 - exactly the gap a double flip crosses. Parity detects odd flip counts and only odd flip counts.' },
  { kind: 'para', text: 'Price the scheme honestly before trusting it. Each 8-bit byte now occupies nine wire-slots - eight carrying data, one carrying the sentinel - so **one of every nine transmitted bits is overhead**: the useful fraction is $8/9 \\approx 0.889$ of the bandwidth, an 11.1% toll for single-flip insurance. The toll buys less than it promises, because the insurance covers odd flip counts only - a double flip is paid for and still uninsured. And the check says nothing about *where* the damage is, so retransmission is the only recovery parity suggests. Better geometry, not more parity bits, closes those gaps - which is where Richard Hamming\'s distance idea enters.' },

  { kind: 'heading', text: 'Hamming Distance: the Geometry of Codewords' },
  { kind: 'para', text: 'Progress begins with a ruler. The **Hamming distance** between two equal-length bit strings is the number of positions at which they differ: line the strings up in columns and count the disagreements. The two pinned measurements: $d(10100011,\\ 00100011) = 1$, because only the leftmost column disagrees, and $d(1100,\\ 0110) = 2$, because the first and third columns disagree while the second and fourth agree. The distance is literally the number of single-bit flips that turn one string into the other - a *walking* distance through the space of words.' },
  { kind: 'para', text: 'A **code** is the set of words a sender is permitted to transmit - the **codewords** - and everything the receiver believes about errors follows from how far apart those legal words sit. The code\'s whole error-handling personality is summarized by one number, its **minimum distance**: the smallest Hamming distance between any two distinct codewords. Geometry now replaces voltage: seat 1.1 bought safety by holding the two logic levels 2.500 V apart; this seat buys safety by holding codewords a chosen number of flips apart - a margin in bits instead of volts. Two short laws convert that margin into hard guarantees.' },
  { kind: 'equation', latex: 'd \\ge t + 1', note: 'The detection law: to flag up to $t$ flipped bits, the minimum distance must be at least $t + 1$.' },
  { kind: 'para', text: 'The detection law\'s proof is one line long. If every pair of codewords sits $t + 1$ or more apart, no walk of $t$ or fewer flips that starts at a codeword can land on another. So any received word that *is* a legal codeword must be the untouched original, and any word that is *not* a legal codeword certifies that something flipped - the receiver cannot say where the damage is, but it can always say *that* there is damage.' },
  { kind: 'equation', latex: 'd \\ge 2t + 1', note: 'The correction law: to *fix* up to $t$ flipped bits, the spheres of radius $t$ around the codewords must not overlap - and two such spheres first touch when their centers sit $2t + 1$ apart.' },
  { kind: 'para', text: 'Correction asks for more room. The radius-$t$ **sphere** around a codeword is every word reachable from it by $t$ or fewer flips - the codeword itself, its seven single-flip neighbors in a 7-bit code. To correct up to $t$ errors, every damaged word must decode to a unique nearest codeword, which fails the moment some word sits inside two spheres at once; the spheres must be pairwise disjoint. Two radius-$t$ spheres stay disjoint exactly when their centers are $2t + 1$ or more apart: at distance $2t$ or less, some word lies within $t$ flips of both, and the verdict is a tie. Hence the second law - correction is detection with room to spare on both sides.' },
  { kind: 'para', text: 'Two rungs of the resulting ladder deserve their names. **SEC-DED** - *single error correction, double error detection* - is the $d = 4$ grade: a single flip lies inside exactly one radius-1 sphere and is corrected, while a double flip lands outside every sphere (at $d = 4$ the spheres touch without overlapping) and is flagged for retransmission instead of being \'corrected\' into the wrong word; memory systems in the Computer Organization book standardize on this grade, and Section 8 prices it. One caveat: a $d = 3$ code cannot correct 1 and detect 2 on the same reception - a double flip masquerades as a single flip of some *other* codeword.' },
  { kind: 'table', caption: 'The capability ladder, read off the two laws: detection reaches $t = d - 1$, correction reaches $t = \\lfloor (d-1)/2 \\rfloor$.', head: ['minimum distance d', 'detects up to', 'corrects up to', 'grade'], rows: [
    ['2', '1', '0', 'parity grade - the ceiling of one parity bit'],
    ['3', '2', '1', 'SEC (single error correction) - Hamming(7,4) lives here'],
    ['4', '2', '1', 'SEC-DED - corrects singles and still flags doubles'],
    ['5', '4', '2', 'double-error correction'],
  ] },
  { kind: 'figure', caption: 'The capability ladder: at minimum distance 2, 3, 4, 5 a code detects 1; corrects 1 and detects 2; corrects 1 while flagging doubles (SEC-DED); corrects 2. Each rung costs parity bits - the price list comes in Section 7.', svg: cf15CapabilityLadderSvg() },

  { kind: 'heading', text: 'Hamming(7,4): Building the Code' },
  { kind: 'para', text: 'Now build the cheapest code that reaches the $d = 3$ rung for four data bits - **Hamming(7,4)**, published by Richard Hamming of Bell Labs in 1950. It has seven positions, numbered 1 through 7: the powers of two - positions 1, 2, and 4, with binary weights 1, 2, and 4 - hold the three parity bits, and positions 3, 5, 6, 7 hold the four data bits in order. Because the data appears verbatim inside the codeword, the code is **systematic**: the nibble can be read straight out of positions 3, 5, 6, 7 without decoding. Each parity bit makes the count of ones even not over the whole word but over its own **cover group** - the positions whose binary index shares a 1 with the parity position\'s index - and each vote is one XOR chain, the same exclusive-OR discipline seat 1.3 leaned on when complements turned subtraction into addition.' },
  { kind: 'table', caption: 'The Hamming(7,4) layout. Each parity bit watches exactly the positions whose index shares a 1 with its own: $p_1$ (index 001) covers 1, 3, 5, 7; $p_2$ (010) covers 2, 3, 6, 7; $p_4$ (100) covers 4, 5, 6, 7.', head: ['position', 'index in binary', 'role', 'cover group (even over)'], rows: [
    ['1', '001', 'parity $p_1$, weight 1', '1, 3, 5, 7'],
    ['2', '010', 'parity $p_2$, weight 2', '2, 3, 6, 7'],
    ['3', '011', 'data $d_3$', '-'],
    ['4', '100', 'parity $p_4$, weight 4', '4, 5, 6, 7'],
    ['5', '101', 'data $d_5$', '-'],
    ['6', '110', 'data $d_6$', '-'],
    ['7', '111', 'data $d_7$', '-'],
  ] },
  { kind: 'derivation', title: 'Why 0001 lands at 1101001', statement: 'Encode the data nibble 0001 in Hamming(7,4): place it at positions 3, 5, 6, 7 and choose the parity bits at positions 1, 2, 4 so that every cover group holds an even number of ones.', steps: [
    { label: 'Place the data', formula: 'd_3 = 0,\\; d_5 = 0,\\; d_6 = 0,\\; d_7 = 1', explanation: 'the nibble 0001 fills positions 3, 5, 6, 7 in order, so the lone 1 lands at position 7 and the skeleton reads p1, p2, 0, p4, 0, 0, 1.' },
    { label: 'Even up cover 1', formula: 'p_1 + 0 + 0 + 1 \\equiv 0 \\pmod{2}', explanation: 'positions 1, 3, 5, 7 hold p1, 0, 0, 1 - one set bit already - so p1 = 1 makes the group even.' },
    { label: 'Even up cover 2', formula: 'p_2 + 0 + 0 + 1 \\equiv 0 \\pmod{2}', explanation: 'positions 2, 3, 6, 7 hold p2, 0, 0, 1 - one set bit again - so p2 = 1.' },
    { label: 'Even up cover 4', formula: 'p_4 + 0 + 0 + 1 \\equiv 0 \\pmod{2}', explanation: 'positions 4, 5, 6, 7 hold p4, 0, 0, 1 - one set bit once more - so p4 = 1.' },
    { label: 'Read positions 1 through 7', formula: 'p_1\\,p_2\\,d_3\\,p_4\\,d_5\\,d_6\\,d_7 = 1101001', explanation: 'all three covers are even with p1 = p2 = p4 = 1, and the data bits sit untouched at 3, 5, 6, 7.' },
  ], result: 'data 0001 encodes as $1101001$ (= 105): the parity bits come out $p_1 p_2 p_4 = 111$ because the lone data 1 at position 7 lies under all three covers.' },
  { kind: 'para', text: 'The same three-vote arithmetic encodes every nibble, and the remaining pinned codewords fall out instantly. Data 0000 has no set bits anywhere, so all three covers are already even and the codeword is 0000000. Data 1111 puts a 1 under every cover, forcing $p_1 = p_2 = p_4 = 1$ and the all-ones codeword 1111111. Data 1011 places ones at positions 3, 6, and 7: covers 1 and 4 hold two ones each and stay even with $p_1 = p_4 = 0$, cover 2 holds three ones and forces $p_2 = 1$, giving 0110011 (= 51) - and the table below gathers all four pinned results.' },
  { kind: 'table', caption: 'The four pinned Hamming(7,4) codewords. The parity triple is the codeword\'s own bits at positions 1, 2, 4.', head: ['data nibble', 'codeword (positions 1 to 7)', 'decimal', 'parity bits p1 p2 p4'], rows: [
    ['0000', '0000000', '0', '000'],
    ['0001', '1101001', '105', '111'],
    ['1011', '0110011', '51', '010'],
    ['1111', '1111111', '127', '111'],
  ] },
  { kind: 'para', text: 'Sixteen codewords exist - one per 4-bit nibble, $2^4 = 16$ - floating in a space of $2^7 = 128$ possible seven-bit words. A census over all $16 \\times 15 / 2 = 120$ pairs confirms the design goal: every distinct pair differs in at least 3 positions, so the minimum distance is 3 and the code sits on the SEC rung of the ladder just built. The pinned codewords already show the census locally: 0000000 against 1111111 sits at distance 7, while the closest pinned pair, 1101001 against 1111111, disagrees at exactly positions 3, 5, and 6 - distance 3, and no pair in the full census does better.' },
  { kind: 'para', text: 'The census hides a small miracle. Draw the radius-1 sphere around each of the 16 codewords: each holds $1 + 7 = 8$ words - the codeword plus its seven single-flip neighbors - and because distinct codewords sit 3 or more apart, no two spheres share a word (a word within 1 of both centers would force the centers to distance 2 or less). So the 16 spheres hold $16 \\times 8 = 128$ words - every one of the 128 possible seven-bit words, counted exactly once: no gaps, no overlaps, every illegal received word one flip from exactly one legal codeword. Hamming(7,4) is a **perfect** code - the equality case of the sphere-packing bound that Section 7 turns into a price list, and the reason n = 15 turns out legal while n = 8 and n = 12 need padding.' },
  { kind: 'figure', caption: 'The Hamming(7,4) bit-position map: parity at the powers of two (positions 1, 2, 4), data at 3, 5, 6, 7, and the three cover groups - (1,3,5,7), (2,3,6,7), (4,5,6,7) - each of which must hold an even number of ones.', svg: cf15HammingMapSvg() },
  { kind: 'para', text: 'Notice what the cover arithmetic bought twice over. The same three groups that *built* the codewords can *interrogate* a received word: recompute each cover\'s parity, and the three yes-no answers assemble into a three-bit number that names the flipped position - the syndrome decoding walk of Section 6. The width is friendly too: seven bits is exactly the width of the ASCII codes seat 1.6 catalogues, so a character and its parity fit one 8-bit byte. And the geometry scales: distance is money, covers are bookkeeping, and the memories and links ahead spend both.' },
]


export const blocks16b: Block[] = [
  { kind: 'heading', text: 'BCD Arithmetic: the +6 Correction' },
  { kind: 'para', text: 'Seats 1.2 and 1.3 priced binary as an arithmetic machine — positional weights, carries, complements standing in for subtraction. Binary-coded decimal borrows that machinery but keeps decimal *meaning*, and the split personality shows the moment you add. A BCD digit adder is an ordinary 4-bit binary adder: handed 0111 and 1000, it runs the same carry logic that drove the conversion ladders of seat 1.2. Nothing in the silicon knows that only the ten patterns 0000 through 1001 are legal decades; the raw sum of two perfectly legal digits can land on one of the other six at any time.' },
  { kind: 'para', text: 'Enumerate the danger. Two legal digits contribute at most 1001 each, so a column\'s raw total, carry-in included, lies between 0 and $9 + 9 + 1 = 19$. Two things can go wrong, and only two. First, the 4-bit total may land in the invalid band 1010–1111 — six of the sixteen patterns name no decimal digit. Second, the total may reach 16 or more, sending a carry out of the digit: the low nibble left behind (0000 through 0011) looks legal, but a binary carry weighs 16 while a decimal carry must weigh 10, so the decade structure has quietly leaked.' },
  { kind: 'derivation',
    title: 'The +6 correction law, witnessed twice',
    statement: 'Add two BCD digits as pure binary. If the 4-bit nibble lands in the invalid band 1010–1111 (digit sum $> 9$), or a carry escapes the digit, repair by adding 0110. Two pinned witnesses carry the law.',
    steps: [
      { label: 'Witness 1 — trigger A: digit sum > 9', formula: '\\texttt{0111} + \\texttt{1000} = \\texttt{1111}', explanation: 'Digits 7 and 8 add cleanly in binary to 1111 — but 1111 is fifteen, no single decimal digit: the invalid band 1010–1111.' },
      { label: 'Witness 1 — the repair', formula: '\\texttt{1111} + \\texttt{0110} = 1\\,\\texttt{0101}', explanation: 'Adding 0110 pushes the total past the 4-bit ceiling: carry 1 pops out (the tens decade) and the low nibble falls to legal 0101.' },
      { label: 'Witness 1 — read back', formula: '\\texttt{0001\\,0101} = 15', explanation: 'Decades 1 and 5 read fifteen — exactly 7 + 8; the carry became the tens digit, the residue the units digit.' },
      { label: 'Witness 2 — trigger B: carry out', formula: '\\texttt{1000} + \\texttt{1001} = 1\\,\\texttt{0001}', explanation: 'Digits 8 and 9 sum to 17: carry 1 with nibble 0001. The nibble looks legal, but the decade has already overflowed — 16 and 17 are not single decimal digits either.' },
      { label: 'Witness 2 — the repair', formula: '\\texttt{0001} + \\texttt{0110} = \\texttt{0111}', explanation: 'The same +0110 bump lifts the nibble from 1 to 7, while the carry 1 stands for the tens decade.' },
      { label: 'Witness 2 — read back', formula: '\\texttt{0001\\,0111} = 17', explanation: 'Decades 1 and 7 read seventeen — exactly 8 + 9.' },
      { label: 'Why the same six fixes both', formula: '16 - 10 = 6', explanation: 'A binary carry weighs 16, a decimal carry weighs 10: every overflowed digit is exactly 6 too heavy. The six invalid patterns are precisely totals 10 through 15, which +0110 hops into the next decade with the correct residue. Either trigger opens the same gate.' },
    ],
    result: 'A BCD digit adder is a binary adder plus one test — nibble $> 1001$ or carry out — and one repair, $+\\,0110$; it emits a legal nibble $0000$–$1001$ plus the carry into the next decade.' },
  { kind: 'para', text: 'Notice what the law does not ask. It never demands an abstract verdict that the answer is wrong; it names two crisp electrical events — the nibble comparing greater than 1001, or the carry wire going high — and either event alone opens the +6 gate. Processors that kept decimal arithmetic buried exactly this test-and-repair in a single decimal-adjust instruction, executed right after an ordinary binary add: the adder does the arithmetic, the correction stage does the translation back into decimal.' },
  { kind: 'example',
    title: 'Illustration 2. Add 78 and 89 in packed BCD',
    steps: [
      'Take the decades: $78$ packs as 0111 1000 and $89$ packs as 1000 1001 — the two digit pairs are exactly the witnesses above, now standing inside a real multi-digit sum.',
      'Units column: $1000 + 1001 = 1\\,0001$ — carry out; trigger B fires.',
      'So, repair: $0001 + 0110 = 0111$; write the units digit $7$ and carry $1$ into the tens column.',
      'Now, the tens column with carry-in included: $0111 + 1000 + 0001 = 1\\,0000$ — carry out again, trigger B. (Without the carry-in this would have been witness 1.)',
      'So, repair: $0000 + 0110 = 0110$; write the tens digit $6$ and carry $1$.',
      'Hundreds column: $0 + 0 + 1 = 1$; write the hundreds digit $1$, no carry.',
      'Check: $78 + 89 = 167$ in decimal, and the packed chain 0001 0110 0111 reads $1$–$6$–$7$. Hence the BCD sum is correct.',
    ],
    answer: '$78 + 89 = 167$ = 0001 0110 0111 in packed BCD' },

  { kind: 'heading', text: 'Excess-3 and the Non-Weighted Family' },
  { kind: 'para', text: 'The 8421 code earns its name from its weights: each codeword is the sum of the weights 8, 4, 2, 1 carried by its 1-bits. Excess-3 cuts that tie on purpose. Its rule is an offset, not a weighting: to code digit $d$, write $d + 3$ in 4 bits. Coding 279 digit by digit: $2 + 3 = 5$ gives 0101, $7 + 3 = 10$ gives 1010, $9 + 3 = 12$ gives 1100 — so 279 becomes 0101 1010 1100, each nibble exactly the 8421 nibble of section 2 with 0011 added.' },
  { kind: 'para', text: 'That the code is non-weighted can be proved, not just asserted. Suppose weights $w_3\\,w_2\\,w_1\\,w_0$ existed with each codeword the sum of its set-bit weights. Code 0 = 0011 has value 0, forcing $w_1 = w_0 = 0$. Code 1 = 0100 then forces $w_2 = 1$. But code 2 = 0101 would now read $w_2 + w_0 = 1$, and it must read 2. No assignment survives — *non-weighted* is a theorem about excess-3, not a complaint. What the code offers instead is a property 8421 does not have.' },
  { kind: 'derivation',
    title: 'Self-complementing: inversion is the 9\'s complement',
    statement: 'Invert every bit of the excess-3 code of digit $d$ and, with no arithmetic at all, you hold the excess-3 code of $9 - d$.',
    steps: [
      { label: 'A code is an offset', formula: 'E(d) = d + 3', explanation: 'Every excess-3 codeword is its digit plus three, written in 4 bits — that is the whole code.' },
      { label: 'Inversion is subtraction from all ones', formula: '\\overline{E(d)} = 15 - (d + 3)', explanation: 'Flipping 4 bits complements the pattern against 1111 — subtraction from fifteen.' },
      { label: 'Collect terms', formula: '15 - d - 3 = 12 - d', explanation: 'A single subtraction remains.' },
      { label: 'Split the twelve', formula: '12 - d = (9 - d) + 3 = E(9 - d)', explanation: 'The residue is the digit 9 − d re-encoded by the same +3 offset; inversion maps every digit at once.' },
      { label: 'Witnesses from the census', formula: '\\texttt{0101} \\to \\texttt{1010}, \\quad \\texttt{0011} \\to \\texttt{1100}', explanation: '0101 codes 2 (2 + 3 = 5); inverted it is 1010, the code of 7 — and 9 − 2 = 7. From the far end, 0011 (digit 0) inverts to 1100, the code of 9 — the nibble that closed 279 above.' },
    ],
    result: 'Excess-3 is self-complementing: the 9\'s complement of any coded digit is its bitwise complement — one inverter per bit instead of a subtraction.' },
  { kind: 'callout', tone: 'historical', title: 'Why the 1950s wanted this', text: 'Seat 1.3 established that machines subtract by adding a complement. For a decimal machine, forming the 9\'s complement of a register the ordinary way meant a subtract-from-all-nines pass through the adder — a whole extra operation per operand. In excess-3 the same complement is a wire: one inverter per bit, zero arithmetic. Several 1950s machines and calculators adopted it for exactly this reason: one binary adder serves both addition and 9\'s-complement subtraction. Choose a code for the hardware it saves, not for the prettiness of its table.' },
  { kind: 'terms', items: [
    { term: 'weighted code', def: 'A code in which each codeword equals the sum of the weights carried by its 1-bits; 8421 BCD (weights 8, 4, 2, 1) is the canonical example.' },
    { term: 'non-weighted code', def: 'A code for which no weight assignment exists — proved for excess-3 above; the codeword is related to the digit by an offset or an ordering instead.' },
    { term: 'self-complementing code', def: 'A decimal code in which the bitwise complement of digit d\'s codeword is the codeword of 9 − d, making the 9\'s complement a wiring trick rather than a computation.' },
  ] },
  { kind: 'para', text: 'The family has more members, but the design instinct is on the table. BCD buys faithful decimal display and money arithmetic at the cost of the +6 correction stage. Excess-3 buys the cheapest possible complement at the cost of an unintuitive offset. Gray — the next section\'s code — buys the cheapest possible transitions at the cost of being useless for arithmetic. A code is a hardware decision, and the Computer Organization volume on this shelf will keep charging interest on it.' },

  { kind: 'heading', text: 'Gray Code: One Step at a Time' },
  { kind: 'para', text: 'Binary counting is violent at its boundaries. Watch 7 step to 8 in ordinary 8421: 0111 becomes 1000, and all four bits flip at once. A sensor sampling mid-flip — one track lagging its neighbor by a few nanoseconds — can momentarily read any pattern whatsoever. Gray code keeps the same sixteen 4-bit patterns but orders them so counting from 0 to 15 turns exactly one bit per step. It is also called *reflected binary*: the second half of the census below is the first half reflected, one new bit switched on. The name honors Frank Gray of Bell Labs, whose 1950s pulse-code work made the ordering famous.' },
  { kind: 'table',
    caption: 'The complete 4-bit Gray census — decimal value : Gray codeword. Rows begin at 0, 4, 8, 12; columns add 0–3. Reading order, including the wrap from 1000 back to 0000, turns exactly one bit per step.',
    head: ['+ 0', '+ 1', '+ 2', '+ 3'],
    rows: [
      ['0 : 0000', '1 : 0001', '2 : 0011', '3 : 0010'],
      ['4 : 0110', '5 : 0111', '6 : 0101', '7 : 0100'],
      ['8 : 1100', '9 : 1101', '10 : 1111', '11 : 1110'],
      ['12 : 1010', '13 : 1011', '14 : 1001', '15 : 1000'],
    ] },
  { kind: 'para', text: 'Verify the property by walking the census. 0000 → 0001 flips the last bit; 0001 → 0011 flips the second-to-last; 0011 → 0010 flips the last again; 0010 → 0110 flips the 4-weight bit. Every arrow on this table — across a row, down a column, or around the wrap from 1000 back to 0000 — moves exactly one bit. Compare the 8421 census of section 2, where the very same value step 7 → 8 flips four bits at once. In the language of the error-detection seat, neighboring Gray codewords sit at Hamming distance exactly 1.' },
  { kind: 'figure',
    caption: 'The Gray wheel: all sixteen 4-bit Gray codewords placed in counting order around a rim, 0000 through 1000. Each step to the next codeword flips exactly one bit, and the rim closes with the single-bit wrap from 1000 back to 0000.',
    svg: cf16GrayWheelSvg() },
  { kind: 'para', text: 'Shaft encoders are the classic customer. A wheel on a rotating shaft carries the pattern as concentric tracks — one per bit — and a brush or photodetector bank reads one codeword per angle. The reading crosses track boundaries constantly, and no detector switches all its tracks in the same instant. On a Gray wheel the worst that asynchrony can do is flicker between the two values sharing the boundary: a misread of one count. On a binary wheel, the same straddle across the 0111/1000 boundary can emit almost any pattern the lagging and leading tracks combine into — a wildly wrong position with no warning it is wrong. One bit per step is what turns a position sensor from approximate to trustworthy.' },
  { kind: 'para', text: 'Logic design fell in love with the same ordering for a different reason. A Karnaugh map arranges all input combinations as a grid whose row and column headings advance in Gray sequence, so physically adjacent cells differ in exactly one input variable. Circling a block of adjacent cells then collapses to a product term: the one variable that wiggles inside the block is the one the term omits. The census above is literally the heading order of every K-map you will ever fill in on the logic-design side of this shelf. One property, two industries: sensing and simplification. The instinct is the same one seat 1.5 charged to redundancy — here it is paid by ordering: never let a small physical cause produce a large logical effect.' },
]


// part-dld17-b.ts — CS RUN 17 swarm, seat 1.7 chunk-b (agent DLD17).
// Sections 3-5 of lesson 1.7 'Digital Electronics: Analog and Digital Circuits':
// 'Gates: the Truth Tables That Run the World', 'Timing: the Clock and
// Propagation Delay', 'Fan-Out and Power'.
// The figures cf17TruthTableSvg() and cf17ClockChainSvg() are ALREADY DEFINED
// in part-dld17-a.ts and are referenced here BY NAME only — the orchestrator
// concatenates the section files; they are deliberately NOT redefined here.

export const blocks17b: Block[] = [
  // ---------- Section 3: Gates: the Truth Tables That Run the World ----------
  { kind: 'heading', text: 'Gates: the Truth Tables That Run the World' },
  { kind: 'para', text: 'Seat 1.1 ended with a promise: hold signals near two clean levels and a circuit can read them back with almost no mistakes. A **gate** is where that promise is cashed. A gate is a small transistor network: one or two input wires — each resting at a legal low or high from the last section — drive one output wire to a legal low or high encoding a single bit of an answer. A gate is a switch network that computes one entry of a table on live voltages. Every circuit this shelf will ever build — the adders, registers, and ALUs waiting in the Computer Organization book — is this same small network, replicated by the million. Chapter 2 makes the algebra official; here we take the hardware\'s side of the contract.' },
  { kind: 'para', text: 'The **truth table** is the gate\'s complete specification. With two inputs $A$ and $B$ there are $2^2 = 4$ input combinations — seat 1.1\'s census habit applied at gate scale. Written in the standard order $00, 01, 10, 11$, the four output cells form a four-character row, and that row *is* the gate: two gates with the same row are the same gate, whatever their transistor insides look like. The voltage margins of the previous section decide whether the machine can *read* the row reliably; the row decides what the gate *means* — one half analog discipline, one half logic, and a real part needs both.' },
  { kind: 'figure', caption: 'Six gates and their pinned output rows. Inputs $(A, B)$ run 00, 01, 10, 11, and each four-character string is the output row in that same order: AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001. The NOT strip maps its single input as 1 -> 0, 0 -> 1.', svg: cf17TruthTableSvg() },
  { kind: 'table', caption: 'The six canonical two-input gates. Columns run over inputs $AB$ in the standard order 00, 01, 10, 11; the "row" column is the pinned output string read in that same order.', head: ['gate', '00', '01', '10', '11', 'row', 'reads as'], rows: [
    ['AND', '0', '0', '0', '1', '0001', '1 only when both inputs are 1'],
    ['OR', '0', '1', '1', '1', '0111', '1 when at least one input is 1'],
    ['NAND', '1', '1', '1', '0', '1110', 'the AND row inverted'],
    ['NOR', '1', '0', '0', '0', '1000', 'the OR row inverted'],
    ['XOR', '0', '1', '1', '0', '0110', '1 when the inputs differ'],
    ['XNOR', '1', '0', '0', '1', '1001', '1 when the inputs agree'],
  ] },
  { kind: 'para', text: 'Read the six rows as a family. AND and NAND are bitwise complements — one outputs $0001$, the other $1110$ — and likewise OR against NOR ($0111$ vs $1000$), XOR against XNOR ($0110$ vs $1001$). Inversion is the cheapest transformation in hardware, so three functions plus a NOT generate all six; the NOT itself is the third elementary operation, one input with the mapping $1 \\to 0$, $0 \\to 1$, and NAND or NOR is just AND or OR followed by it. XOR — 1 exactly when its inputs *differ* — and XNOR — 1 exactly when they *agree* — are the difference and equality detectors: XOR is the natural accumulator for the parity bit seat 1.5 computed by hand.' },
  { kind: 'para', text: 'Why these six and not others? A two-input gate has four output cells, each freely 0 or 1, so $2^4 = 16$ two-input truth tables exist in principle; engineers named the six above because they express the comparisons designers reach for constantly, and the other ten are quietly buildable from them. One property deserves mention now: **NAND and NOR are universal**. Any Boolean function at all — hence any circuit in this book — can be built from NANDs alone, or from NORs alone. A factory that masters one inverting cell can build everything from it: one part, one spare-part bin, one process to tune. Chapter 2 shows the algebraic constructions; for now, receive it as a manufacturing promise.' },
  { kind: 'callout', tone: 'insight', title: 'Sixteen tables, six names', text: 'A two-input gate\'s table has $2^4 = 16$ possible output rows; only six earned names and symbols. The rest are trivial (constants, pass-through wires), redundant (a negated input), or contrived — combinations engineers never reach for. Naming is compression: six symbols cover the comparisons that matter, and chapter 2 rebuilds the rest.' },

  // ---------- Section 4: Timing: the Clock and Propagation Delay ----------
  { kind: 'heading', text: 'Timing: the Clock and Propagation Delay' },
  { kind: 'para', text: 'A circuit built only of gates is *combinational*: its outputs are a function of its present inputs, settling a few gate delays after they change. To compute anything with state — to *remember* — the circuit needs a heartbeat: the **clock**, a signal swinging low and high at a fixed frequency $f$. Frequency and period are reciprocals, $T = 1/f$, and two pinned conversions anchor the discussion: a $1\\,\\text{kHz}$ clock has a period of $1\\,\\text{ms}$, and a $1\\,\\text{MHz}$ clock a period of $1\\,\\mu\\text{s}$. At every tick, registers — seat 1.6\'s storage cells, now made of real transistors — snapshot the settled answer and the machine advances one beat. Fog between ticks; crispness at the tick.' },
  { kind: 'para', text: 'Gates, however, are not instantaneous. Change a gate\'s input and its output begins to move only after the **propagation delay** $t_{pd}$ — for the TTL-class gates this lesson prices, a datasheet-typical $8\\,\\text{ns}$. In a chain the delays simply add: each gate\'s output is the next gate\'s input and every stage holds the edge back by its own $8\\,\\text{ns}$. The longest input-to-output path is the **critical path**, and it sets the speed limit: the clock period must exceed the critical path\'s total delay, or registers snapshot an unsettled answer. Pricing chains is not pedantry; it is how clock speeds get chosen.' },
  { kind: 'derivation', title: 'Pricing a twelve-gate chain', statement: 'A signal must cross 12 gates in series, each contributing a datasheet-typical $8\\,\\text{ns}$ of propagation delay. How long does the output take to settle — and what does that allow a clock?', steps: [
    { label: 'Delays add in a chain', formula: 't_{\\text{chain}} = 12 \\times 8\\,\\text{ns}', explanation: 'Each gate\'s output is the next gate\'s input, so every stage holds the edge back by its own 8 ns.' },
    { label: 'Multiply', formula: 't_{\\text{chain}} = 96\\,\\text{ns}', explanation: 'Twelve gates at eight nanoseconds apiece: the output settles 96 ns after the input edge.' },
    { label: 'Reciprocal sanity check', formula: '10 \\times 96\\,\\text{ns} = 960\\,\\text{ns} < 1\\,\\mu\\text{s}', explanation: 'Ten settling windows just fit inside the 1 us of a 1 MHz clock — about ten settles per microsecond, and hardly faster.' },
  ], result: 'The chain costs $96\\,\\text{ns}$ per event: any clock driving it needs a period of at least $96\\,\\text{ns}$, and ten such windows consume $960\\,\\text{ns}$ of the $1\\,\\mu\\text{s}$ a $1\\,\\text{MHz}$ clock allots.' },
  { kind: 'para', text: 'Processors state their heartbeat as a frequency and let the period fall out. A machine whose basic internal beat — the **micro-cycle** — runs at $2\\,\\text{MHz}$ has, by $T = 1/f$, a micro-cycle of $500\\,\\text{ns}$: the time budget in which one register transfer must complete. Our twelve-gate chain costs $96\\,\\text{ns}$, so it settles comfortably inside one $500\\,\\text{ns}$ beat; a longer chain, or slower gates, would not. This is precisely the accounting the Computer Organization book performs for every datapath action — add, shift, move a word — with these gates as the priced parts.' },
  { kind: 'figure', caption: 'Top: the clock waveform with its period $T$ — $1\\,\\text{ms}$ at $1\\,\\text{kHz}$, $1\\,\\mu\\text{s}$ at $1\\,\\text{MHz}$. Bottom: a 12-gate chain at $8\\,\\text{ns}$ per gate — the output settles $96\\,\\text{ns}$ after the input edge, the delay budget any clock period must clear.', svg: cf17ClockChainSvg() },
  { kind: 'para', text: 'Counting beats turns digital hardware into a clockmaker. A **counter** is a register — seat 1.6\'s storage idea built from these very gates — whose value advances by one on each tick, wrapping from its maximum back to zero. A $2^{16}$ counter runs $0, 1, 2, \\ldots, 65{,}535$ and then wraps to $0$: the 16-bit census seat 1.3 pinned, $65{,}536$ states in all. Feed it pulses of known period and it becomes a stopwatch: the wrap time is the count times the period. The next Illustration runs the pinned numbers.' },
  { kind: 'example', title: 'Illustration 2. Wrap time of a $2^{16}$ counter fed at 1 MHz.', steps: [
    'Take the census: $2^{16} = 65{,}536$ states — the counter holds $0$ through $65{,}535$ and returns to $0$ on the next pulse (seat 1.3\'s pinned 16-bit count).',
    'So, one wrap consumes $65{,}536$ input pulses, advancing one count per clock edge.',
    'Now, price each pulse: at $f = 1\\,\\text{MHz}$ the period is $1\\,\\mu\\text{s}$ (the pinned conversion), so the counter advances once per microsecond.',
    'So, the wrap time is $65{,}536 \\times 1\\,\\mu\\text{s} = 65{,}536\\,\\mu\\text{s}$.',
    'Check the unit ladder: $65{,}536\\,\\mu\\text{s} = 0.065536\\,\\text{s} = 65.536\\,\\text{ms}$ — the pinned value, roughly a sixteenth of a second.',
    'Hence a $2^{16}$ counter fed at 1 MHz wraps every $0.065536\\,\\text{s} = 65.536\\,\\text{ms}$ — about fifteen wraps per second, a stopwatch built from nothing but counting.',
  ] },
  { kind: 'para', text: 'Read the result honestly: $65.536\\,\\text{ms}$ is time measured with no analog reference at all — just a pinned period and integer counting, the digital idea of seat 1.1 perfected. Every wall-clock chip, baud generator, and watchdog timer in the Computer Organization book is this block with different constants. Run the same arithmetic forward: a $2^{20}$ counter (seat 1.1 pins $2^{20} = 1{,}048{,}576$) fed at $1\\,\\text{MHz}$ wraps every $1.048576\\,\\text{s}$ — near a second but not exactly one, and whether that near-miss matters is the kind of question this book teaches you to ask.' },

  // ---------- Section 5: Fan-Out and Power ----------
  { kind: 'heading', text: 'Fan-Out and Power' },
  { kind: 'para', text: 'The datasheet\'s third practical question is about load: how many other gates can one output drive? **Fan-out** is the number of same-family inputs one output can drive while still honoring its $\\text{VOL}_{\\max}$ and $\\text{VOH}_{\\min}$ guarantees. Datasheet-typical: a TTL 74xx output drives 10 same-family inputs; a 74HC output drives 50. The reason is current. A TTL input draws genuine bias current through its input network, so an output must sink or source it for every load — ten loads is what its output stage sustains. A CMOS input instead sits on a transistor gate, electrically a tiny capacitor drawing essentially no current once charged, so one output can recharge fifty neighbors without strain.' },
  { kind: 'table', caption: 'The family trade, datasheet-typical at 5 V. CMOS levels are the CD4000 10%-rails figures used in the noise-margin section; the fan-out figure is 74HC; both noise margins print as their pinned prose values.', head: ['property', 'TTL 74xx', 'CMOS (5 V)'], rows: [
    ['$\\text{VIL}_{\\max}$', '0.8 V', '1.5 V'],
    ['$\\text{VIH}_{\\min}$', '2.0 V', '3.5 V'],
    ['$\\text{VOL}_{\\max}$', '0.4 V', '0.05 V'],
    ['$\\text{VOH}_{\\min}$', '2.4 V', '4.95 V'],
    ['noise margin low $\\text{NM}_L$', '0.4 V', '1.45 V'],
    ['noise margin high $\\text{NM}_H$', '0.4 V', '1.45 V'],
    ['fan-out, same family', '10', '50'],
    ['static power per gate', '~10 mW', '~10 nW'],
  ] },
  { kind: 'para', text: 'Read the trade table column by column. On margins, CMOS wins everywhere: noise margins of $1.45\\,\\text{V}$ against TTL\'s $0.4\\,\\text{V}$, and outputs that nearly touch the rails ($0.05\\,\\text{V}$ low, $4.95\\,\\text{V}$ high) against TTL\'s $0.4$ and $2.4$. On fan-out, 50 against 10. On static power, a factor of $10\\,\\text{mW} / 10\\,\\text{nW} = 10^6$ — one million to one, the most lopsided number in this chapter. TTL\'s historical virtues were speed and stiff drive current, and they were real: 74xx ruled the boards of its era while CMOS was still the slow, static-sensitive upstart. But the table shows what CMOS offered in exchange — and the next paragraph multiplies it out.' },
  { kind: 'para', text: 'The million-to-one decides everything once you multiply by gate count. Let a chip integrate a million gates — $2^{20} = 1{,}048{,}576$ is the pinned nearest power of two. At TTL-style static power that is $10^6 \\times 10\\,\\text{mW} = 10{,}000\\,\\text{W}$: a space heater per chip, which no package, board, or budget survives. At CMOS-style static power the same chip idles at $10^6 \\times 10\\,\\text{nW} = 0.01\\,\\text{W} = 10\\,\\text{mW}$: warm-pocket territory. The honest footnote: switching recharges those gate capacitors every tick, so dynamic power grows with frequency — which is why gigahertz CMOS does warm up — but idle CMOS sips, and idle is where most of a system spends its life.' },
  { kind: 'para', text: 'Put the pieces together and the family war\'s outcome looks inevitable. CMOS noise margins scale with the supply instead of fighting it; its fan-out grows because its inputs draw no standing current; its static power shrinks with every process generation, letting density climb until the old speed advantage stopped mattering; and battery devices, from watches to phones, chose the family that idles at nanowatts. Today even the "TTL-compatible" pins on a modern part are CMOS transistors wearing 1970s voltage levels as a costume. One inheritance still demands care: mixing families. A TTL high of $2.4\\,\\text{V}$ cannot legally satisfy CMOS\'s $\\text{VIH}_{\\min} = 3.5\\,\\text{V}$ — and that interfacing arithmetic is where the next section picks up.' },
  { kind: 'callout', tone: 'historical', title: 'The quietest million-to-one', text: 'The $10\\,\\text{mW}$-versus-$10\\,\\text{nW}$ ratio may be the most consequential number in this chapter. It — not transistor count alone — chose the technology of the decades since: the same two-level idea seat 1.1 defended ended up implemented in CMOS everywhere, wristwatches to datacenters, because only CMOS could afford billions of gates switched on at once. Every density victory since is downstream of that quiet division.' },
]


// part-dld1R-b.ts — CS RUN 17 swarm, seat 1.R 'Unit 1 Completion Review', chunk b.
// MIDDLE THIRD: sections 3-5 — 'Signed Words, Recalled', 'The Floating-Point
// Witness, Recalled', 'Codes and Protection, Recalled'. Every number below is
// pinned in pins-dld1.txt or derived from it in one step; no quiz, no exercises.
// The figure builder cf1RSkillLadderSvg() is defined in part-dld1R-a.ts and is
// referenced by name only — it is NOT redefined here.

export const blocks1Rb: Block[] = [
  /* --------------------------------------------------------------- */
  /* Section 3 — Signed Words, Recalled                              */
  /* --------------------------------------------------------------- */
  { kind: 'heading', text: 'Signed Words, Recalled' },
  { kind: 'para', text: 'Seat 1.3 asked one byte-sized question — how should a machine spell a negative number? — and answered it three times over. **Sign-magnitude** spends the top bit on the sign alone and stores the magnitude in the remaining seven; **one\'s complement** negates by inverting every bit; **two\'s complement** negates by inverting every bit and then adding one. On the positives the encodings are indistinguishable: $+6$ reads $(00000110)_2$ in all three, which is exactly why the review drills the negatives, the territory where the three spellings part ways. The pinned negative witness is $-6$: sign-magnitude $(10000110)_2$, one\'s complement $(11111001)_2$, two\'s complement $(11111010)_2$ — the byte 0xFA.' },
  { kind: 'table', caption: 'The three encodings of the byte, recalled. Positives agree, negatives split three ways, and the extreme exists in exactly one encoding.', head: ['value', 'sign-magnitude', 'one\'s complement', 'two\'s complement'], rows: [
    ['+6', '00000110', '00000110', '00000110'],
    ['-6', '10000110', '11111001', '11111010 = 0xFA'],
    ['-128', 'n/a (|N| > 127)', 'n/a (range -127..127)', '10000000 = 0x80'],
  ] },
  { kind: 'para', text: 'The asymmetric extreme is the deepest of the seat\'s findings. In an 8-bit byte the two\'s-complement census runs 256 patterns, holding $-128$ to $+127$ signed and 0 to 255 unsigned — TMin $-128$, TMax $+127$, UMax 255. Ask each encoding to store $-128$ and only one survives: sign-magnitude has no answer, because the magnitude 128 does not fit in seven bits; one\'s complement has no answer, because its range stops at $-127$; two\'s complement stores it flat as $(10000000)_2$ = 0x80, the byte whose only set bit carries the sign weight $-2^7 = -128$. One more negative than positive: that asymmetry is inherited by every later seat, floating point included.' },
  { kind: 'callout', tone: 'exam', title: 'The overflow signature, in one addition', text: 'Add inside the 8-bit byte and watch the signs: 64 + 64 is 0x40 + 0x40 = 0x80, which the signed reader decodes as $-128$ — positive plus positive produced negative, the overflow signature. The mirror case confirms it: $-128 + -128$ truncates to 0x00, negative plus negative produced zero. The exam rule: when the operands\' signs agree and the result\'s sign disagrees, the adder has overflowed — and by contrast the boundary cases $100 + 27 = 127$ and $-100 + -27 = -127$ fit without complaint, landing exactly on the cage\'s edges.' },
  { kind: 'para', text: 'Widen a signed word and the sign bit must travel with it. Seat 1.3\'s pinned case: the 4-bit $-5$ is $(1011)_2$, weights $-8 + 2 + 1$, and its 8-bit self is $(11111011)_2$ — the sign bit copied into all three new positions. The copy is not a convention but an identity chain: $-8 = -16 + 8 = -32 + 16 + 8 = -64 + 32 + 16 + 8 = -128 + 64 + 32 + 16 + 8$, each split trading one negative weight for a deeper negative plus its full positive residue, so the widened word names the same number. Unsigned widening pads with zeros instead; the two widenings agree on positives and disagree on negatives, which is why compilers keep the operations strictly distinct.' },
  { kind: 'example', title: 'Illustration 2. Rebuild -6 in all three encodings from +6, and confirm the two\'s-complement byte.', steps: [
    'Take $+6$ as the shared root: $(00000110)_2$ in all three encodings — positives never disagree.',
    'So, sign-magnitude: flip the top bit only — $(10000110)_2$ — the sign is spent and the magnitude 6 rides untouched in the low seven bits.',
    'Now, one\'s complement: invert all eight bits of $(00000110)_2$ to obtain $(11111001)_2$.',
    'Check two\'s complement: invert $(11111001)_2$ and add one, giving $(11111010)_2$ = 0xFA; inverting again and adding one returns $(00000110)_2$, so the round trip closes.',
    'Hence $-6$ lives three ways, and the two\'s-complement byte 0xFA is the one the machine\'s adder actually uses — the encoding the whole shelf builds on.',
  ] },

  /* --------------------------------------------------------------- */
  /* Section 4 — The Floating-Point Witness, Recalled                */
  /* --------------------------------------------------------------- */
  { kind: 'heading', text: 'The Floating-Point Witness, Recalled' },
  { kind: 'para', text: 'Seat 1.4\'s two flagship encodes deserve cold recall, because they exercise the whole packing craft in one breath. The small fraction first: $0.15625$ normalizes to $1.01_2 \\times 2^{-3}$, so the 8-bit exponent field stores $-3 + 127 = 124$ = 0x7C and the fraction carries the $01$ tail followed by zeros — packed, the word is 0x3E200000, whose full bit spelling is $(00111110001000000000000000000000)_2$. The larger magnitude second: $-110.75$ is $-(1101110.11)_2 = -1.10111011_2 \\times 2^{6}$, so the exponent field holds $6 + 127 = 133$, the sign bit is 1, and the fraction carries $10111011$ followed by zeros — the word 0xC2DD8000. Same craft both times: normalize, bias the exponent, lay the fraction, stamp the sign.' },
  { kind: 'table', caption: 'The two single-precision witnesses, unpacked field by field. Bias 127 in both exponent fields; the implicit leading 1 sits in front of each fraction.', head: ['value', 'sign', 'exponent field', 'fraction (leading bits)', 'word'], rows: [
    ['0.15625 = 1.01 x 2⁻³', '0', '124 = 0x7C', '01000...', '0x3E200000'],
    ['-110.75 = -1.10111011 x 2⁶', '1', '133 = 10000101', '10111011 000...', '0xC2DD8000'],
  ] },
  { kind: 'figure', caption: 'The skill ladder recap: the unit\'s climb from two voltage levels through conversions, complements, floating point, codes, and protection. The floating-point rung spotlighted by this section carries the witnesses 0x3E200000 (0.15625), 0xC2DD8000 (-110.75), the one-ulp pair ...334 vs ...333, and epsilon $2^{-23} = 1.1920929 \\times 10^{-7}$.', svg: cf1RSkillLadderSvg() },
  { kind: 'para', text: 'Then the witness every working programmer eventually meets. Seat 1.2\'s seed — $(0.1)_{10} = (0.000110011001\\ldots)_2$, period 0011, never terminating — forces a rounding the moment 0.1 is stored: the double nearest 0.1 is 0x3FB999999999999A, and the double nearest 0.2 is 0x3FC999999999999A, each erring slightly upward. Their adder sum rounds once more and lands on 0x3FD3333333333334, while the double nearest 0.3 is 0x3FD3333333333333 — exactly **one ulp** apart, the smallest step the format can take. The residue $0.1 + 0.2 - 0.3$ is 0.00000000000000006: not zero, not mysterious, one honest rounding\'s worth. The review\'s point is that the famous surprise was never a bug — it is the format\'s arithmetic made visible in the last hex digit.' },
  { kind: 'para', text: 'Price the format\'s fineness with the number seat 1.4 named **machine epsilon**: the gap between $1.0$ and the next representable single is $2^{-23} = 1.1920929 \\times 10^{-7}$ — about seven honest decimal digits — while a double, with 52 fraction bits, steps by $2^{-52} = 2.2204460492503131 \\times 10^{-16}$ — about sixteen. The one-ulp witness above is epsilon\'s signature seen from a different angle: near 0.3 the doubles march one ulp at a time, and the sum landed one step to the right of 0.3\'s own double. Any claim of equality between two floats must clear this gap, which is why tolerance comparison rather than exact equality is the habit the shelf\'s Computer Organization volume will assume on every numerical page.' },
  { kind: 'callout', tone: 'insight', title: 'The unpack reflex: three field reads, one value', text: 'Reading a hex float back is the encode run in reverse, and seat 1.4\'s drill 0x3E100000 -> 0.140625 shows the whole reflex: read the sign bit, subtract the bias 127 from the exponent field, prepend the implicit leading 1 to the fraction. Three field reads turn any IEEE 754 word back into its value — and checking the exponent field first also catches the reserved edges (field 0, field 255) before they masquerade as ordinary numbers.' },

  /* --------------------------------------------------------------- */
  /* Section 5 — Codes and Protection, Recalled                      */
  /* --------------------------------------------------------------- */
  { kind: 'heading', text: 'Codes and Protection, Recalled' },
  { kind: 'para', text: 'Seat 1.5 taught the discipline of sending few bits safely, and its centerpiece deserves recall in one paragraph. **Hamming(7,4)** wraps every 4 data bits in 3 parity bits, so only 16 of the 128 possible 7-bit words are legal codewords, and the minimum distance between any two of them is 3 — the census the seat computed outright. The two anchor mappings: data $0000$ maps to codeword $0000000$, and data $0001$ maps to codeword $1101001$, the integer 105. Distance 3 is the single-error-correction threshold: one flipped bit leaves the wounded word closer to exactly one legal codeword than to any other, so the receiver can correct it without asking for a resend.' },
  { kind: 'table', caption: 'Four pinned Hamming(7,4) codewords. Sixteen exist in all; these four anchor the mapping from data to codeword.', head: ['data', 'codeword', 'as integer'], rows: [
    ['0000', '0000000', '0'],
    ['0001', '1101001', '105'],
    ['1011', '0110011', '51'],
    ['1111', '1111111', '127'],
  ] },
  { kind: 'para', text: 'Correction has a one-step signature that the seat proved and the review re-states as a law: **the syndrome equals the position of the error**. Flip the bit at position 1 and the parity checks combine to syndrome 1; flip position 3 and the syndrome reads 3; flip position 6 and it reads 6. Decoding is therefore a lookup rather than a search — compute the syndrome, flip that one position, and the original codeword reappears. The exercises at the end of this lesson walk a full syndrome computation; what must be recalled cold here is the law itself, because it is what makes Hamming correction feel less like magic and more like arithmetic.' },
  { kind: 'para', text: 'The cheaper cousin, the single **parity bit**, gets its own pinned drill. The byte 0x4F is $(01001111)_2$ and carries 5 ones — an odd count — so the even-parity scheme appends bit 1 to make the total 6, even, while the odd-parity scheme appends 0 and leaves the count at 5. Compare seat 1.5\'s companion drill, byte 0xA3 with 4 ones: there the even-parity bit is 0, because the count is already even. The rule never changes — count the ones and complete the promised parity — and one flipped bit in transit breaks the promise, so the receiver sees odd where even was agreed and knows the word is wounded. Parity detects; it does not correct.' },
  { kind: 'para', text: 'Seat 1.6\'s BCD arithmetic keeps its fix-up rule, because 4-bit binary addition knows nothing of decimal boundaries. The pinned case: $7 + 8$ in BCD is $0111 + 1000 = 1111$ — an invalid digit, above nine — so the adder adds the correction 0110, giving 1 0101, which splits into digit groups 0001 0101: the correct BCD spelling of 15. Any digit sum that crosses nine or produces a carry out of the group triggers the same +0110 fix-up; the rule is the modest price decimal honesty pays inside binary hardware, and the invalid words 1010 through 1111 are precisely the six patterns the fix exists to rescue.' },
  { kind: 'para', text: 'Two laws price protection, and both are one-line recalls. Let $d$ be the minimum distance between distinct codewords and $t$ the number of errors in question: **detecting** $t$ errors requires $d \\geq t + 1$, while **correcting** $t$ errors requires the stricter $d \\geq 2t + 1$, because the receiver must land the wounded word back inside one decoding sphere rather than merely outside the legal set. The table reprints seat 1.5\'s census rows against the two laws, with Hamming(7,4) sitting exactly on the distance-3 line.' },
  { kind: 'table', caption: 'The two distance laws, recalled with seat 1.5\'s census. Detect needs $d \\geq t+1$; correct needs $d \\geq 2t+1$.', head: ['distance d', 'detects', 'corrects', 'reading against the laws'], rows: [
    ['2', '1', '0', 'meets d >= t+1 for t=1 only'],
    ['3', '2', '1', 'Hamming(7,4): d >= 2t+1 for t=1'],
    ['4', '2', '1', 'SEC-DED: corrects 1 and still detects 2'],
    ['5', '4', '2', 'd >= 2t+1 for t=2'],
  ] },
  { kind: 'para', text: 'The labeling half of seat 1.6 ends the section on a register note. ASCII spells $C = 0x43 = 67$, $O = 0x4F = 79$, $D = 0x44 = 68$, $E = 0x45 = 69$, and packing those four bytes big-endian into a 32-bit register yields 0x434F4445 — the word a memory dump shows when the string CODE sits in a register. That single word is the concrete meeting point of the seat\'s two themes: codes give the bytes their meaning, and storage registers give them a place, with the register\'s 32 bit cells doing no interpretation at all — the spelling lives entirely in the agreement about encoding.' },
  { kind: 'callout', tone: 'exam', title: 'Three reflexes that carry this section', text: 'First, parity: count the ones and complete the promise — 0x4F has 5 ones, so the even-parity bit is 1. Second, syndrome: compute it and flip that position, because syndrome = position. Third, BCD: when a digit crosses nine, add 0110 — $7 + 8$ becomes 1 0101, read as 15. Then close with the two distance laws: detect needs $d \\geq t+1$, correct needs $d \\geq 2t+1$ — and the Networks doorstep will reuse both verbatim.' },
]


// ---------------------------------------------------------------------------
// Solution figures for lesson 1.1 exercises (house palette, dark-mode safe).
// Both are self-contained: pure computed SVG strings, no external assets.
// ---------------------------------------------------------------------------

/**
 * Noise-margin ladder for the L1 spacing exercise: the same 5.000 V swing cut
 * into 2 levels (2.500 V spacing) versus 10 levels (0.500 V spacing), with
 * decision boundaries and the pinned 5:1 margin ratio marked.
 */
function cf11ExMarginSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  // 5.000 V swing mapped onto y = 70..330  ->  y(v) = 330 - 52*v
  const y = (v: number) => 330 - 52 * v

  // left panel: two levels at slot centers 3.75 V and 1.25 V, axis at x = 110
  const barL = (v: number) =>
    `<rect x="92" y="${y(v) - 3}" width="36" height="6" fill="${accent}" />`
  // right panel: ten levels at slot centers 0.25..4.75 V, axis at x = 470
  const barR = (v: number) =>
    `<rect x="452" y="${y(v) - 2}" width="36" height="4" fill="${accent2}" />`
  // ten-level slot boundaries every 0.5 V (dashed, behind the level bars)
  const bndR = (v: number) =>
    `<line x1="452" y1="${y(v)}" x2="520" y2="${y(v)}" stroke="${muted}" stroke-width="1" stroke-dasharray="3 3" opacity="0.55" />`

  const levels10 = [0.25, 0.75, 1.25, 1.75, 2.25, 2.75, 3.25, 3.75, 4.25, 4.75]
  const bounds10 = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5]

  return `<svg viewBox="0 0 760 380" role="img" aria-label="Two levels spaced 2.500 volts apart versus ten levels spaced 0.500 volts apart on the same 5.000 volt swing, decision boundaries dashed, margin ratio 5 to 1" ${font}>
  <text x="48" y="24" font-size="14" font-weight="700" fill="${ink}">Two levels</text>
  <text x="48" y="42" font-size="12" fill="${muted}">spacing = 5.000 V &#247; 2 = 2.500 V</text>
  <polygon points="110,62 105,72 115,72" fill="${ink}" />
  <line x1="110" y1="72" x2="110" y2="330" stroke="${ink}" stroke-width="1.5" />
  <text x="122" y="74" font-size="11" fill="${muted}">5.000 V</text>
  <text x="122" y="334" font-size="11" fill="${muted}">0 V</text>
  <line x1="88" y1="${y(2.5)}" x2="160" y2="${y(2.5)}" stroke="${muted}" stroke-width="1" stroke-dasharray="4 3" />
  <text x="166" y="204" font-size="11" fill="${muted}">decision boundary</text>
  ${barL(3.75)}${barL(1.25)}
  <text x="138" y="${y(3.75) + 4}" font-size="12" fill="${ink}">high = 3.75 V</text>
  <text x="138" y="${y(1.25) + 4}" font-size="12" fill="${ink}">low = 1.25 V</text>
  <line x1="72" y1="140" x2="72" y2="260" stroke="${warn}" stroke-width="2" />
  <polygon points="72,134 67,144 77,144" fill="${warn}" />
  <polygon points="72,266 67,256 77,256" fill="${warn}" />
  <text x="64" y="204" font-size="12" font-weight="700" fill="${warn}" text-anchor="end">2.500 V</text>
  <text x="408" y="24" font-size="14" font-weight="700" fill="${ink}">Ten levels</text>
  <text x="408" y="42" font-size="12" fill="${muted}">spacing = 5.000 V &#247; 10 = 0.500 V</text>
  <polygon points="470,62 465,72 475,72" fill="${ink}" />
  <line x1="470" y1="72" x2="470" y2="330" stroke="${ink}" stroke-width="1.5" />
  <text x="484" y="74" font-size="11" fill="${muted}">5.000 V</text>
  <text x="484" y="334" font-size="11" fill="${muted}">0 V</text>
  ${bounds10.map(bndR).join('')}
  ${levels10.map(barR).join('')}
  <text x="444" y="89" font-size="11" fill="${muted}" text-anchor="end">4.75 V</text>
  <text x="444" y="321" font-size="11" fill="${muted}" text-anchor="end">0.25 V</text>
  <line x1="534" y1="218" x2="534" y2="234" stroke="${warn}" stroke-width="2" />
  <polygon points="534,212 529,222 539,222" fill="${warn}" />
  <polygon points="534,240 529,230 539,230" fill="${warn}" />
  <text x="546" y="229" font-size="12" font-weight="700" fill="${warn}">0.500 V</text>
  <text x="530" y="300" font-size="11" fill="${muted}">decision boundaries</text>
  <text x="380" y="368" font-size="13" font-weight="700" fill="${ink}" text-anchor="middle">margin ratio 5 : 1</text>
</svg>`
}

/**
 * 8-bit ADC step computation visual: the full 5.000 V range as one bar
 * (code 0 at 0 V to code 255 at 5.000 V), a zoom funnel, and the zoomed
 * staircase where adjacent codes sit one 19.531 mV band apart —
 * 5.000 V / 256 levels = 19.531 mV.
 */
function cf11ExAdcSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  // left bar: 5.000 V mapped onto y = 330..72  ->  y(v) = 330 - 51.6*v
  const yv = (v: number) => 330 - 51.6 * v
  const zoomY = yv(2.5) // about 201, mid-swing
  const stair = 'M 380 300 H 460 V 220 H 560 V 140 H 660 V 60 H 690'
  const band = (x: number) =>
    `<line x1="${x}" y1="66" x2="${x}" y2="334" stroke="${muted}" stroke-width="1" stroke-dasharray="3 3" opacity="0.7" />`
  const tread = (x: number, yy: number, label: string) =>
    `<text x="${x}" y="${yy}" font-size="12" fill="${ink}" text-anchor="middle">${label}</text>`

  return `<svg viewBox="0 0 760 380" role="img" aria-label="Zoom on the 8-bit ADC staircase over a 5.000 volt swing: 256 codes, adjacent codes one band apart, band width 5.000 volts divided by 256 levels equals 19.531 millivolts" ${font}>
  <text x="380" y="24" font-size="13" font-weight="700" fill="${ink}">Zoom: the 8-bit staircase</text>
  <rect x="100" y="72" width="44" height="258" fill="${accent}" opacity="0.12" stroke="${accent}" stroke-width="1.5" />
  <text x="94" y="76" font-size="11" fill="${ink}" text-anchor="end">code 255</text>
  <text x="94" y="334" font-size="11" fill="${ink}" text-anchor="end">code 0</text>
  <text x="152" y="76" font-size="11" fill="${muted}">5.000 V</text>
  <text x="152" y="334" font-size="11" fill="${muted}">0 V</text>
  <rect x="96" y="${zoomY - 6}" width="52" height="12" fill="${warn}" opacity="0.3" stroke="${warn}" stroke-width="1" />
  <line x1="148" y1="${zoomY}" x2="372" y2="66" stroke="${muted}" stroke-width="1" stroke-dasharray="3 3" opacity="0.6" />
  <line x1="148" y1="${zoomY}" x2="372" y2="334" stroke="${muted}" stroke-width="1" stroke-dasharray="3 3" opacity="0.6" />
  <text x="238" y="190" font-size="11" fill="${muted}">zoom</text>
  <path d="${stair} V 330 H 380 Z" fill="${accent}" opacity="0.08" />
  <path d="${stair}" fill="none" stroke="${accent}" stroke-width="2.5" />
  ${band(460)}${band(560)}${band(660)}
  <line x1="462" y1="84" x2="558" y2="84" stroke="${warn}" stroke-width="2" />
  <polygon points="460,84 470,79 470,89" fill="${warn}" />
  <polygon points="560,84 550,79 550,89" fill="${warn}" />
  <text x="510" y="76" font-size="13" font-weight="700" fill="${warn}" text-anchor="middle">19.531 mV</text>
  ${tread(420, 292, 'code 99')}${tread(510, 212, 'code 100')}${tread(610, 132, 'code 101')}${tread(675, 52, 'code 102')}
  <text x="535" y="350" font-size="11" fill="${muted}" text-anchor="middle">input voltage (zoomed)</text>
  <text x="390" y="368" font-size="13" font-weight="700" fill="${ink}" text-anchor="middle">5.000 V &#247; 256 levels = 19.531 mV per step</text>
</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 1.1 'The Digital Idea: Why Two Levels' — final third (spec section 7):
// the quiz block first, then the exercises block.
// ---------------------------------------------------------------------------

export const blocks11c: Block[] = [
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Two links share the same $5.000$ V swing. One encodes each wire with 2 levels, the other with 10. Why does the two-level link survive electrical noise far better?',
        options: [
          'It runs from a higher supply voltage, so each level sits on a taller rail.',
          'Binary circuits switch faster, so noise has less time to corrupt a value.',
          'Its levels sit $2.500$ V apart versus $0.500$ V for ten levels — a $5{:}1$ spacing advantage that noise must overcome before any decision flips.',
          'It uses fewer wires, and fewer wires simply pick up less noise.',
          'A ten-level signal is really analog, and analog signals carry no noise margin at all.',
        ],
        answer: 2,
        explain:
          'The right answer is pure geometry: dividing one fixed $5.000$ V swing among fewer levels leaves more room per level — $5.000/2 = 2.500$ V against $5.000/10 = 0.500$ V, the pinned $5{:}1$ ratio. In the lesson’s illustrative Gaussian-noise model ($\\sigma = 0.30$ V, boundaries midway), that spacing moves the per-boundary misread probability from about $3.091 \\times 10^{-5}$ to $4.047 \\times 10^{-1}$ — roughly four orders of magnitude. The first option fails because the swing is held at $5.000$ V in both designs; nothing about the supply changes, only how it is divided. The second fails because speed never enters the spacing arithmetic — the argument prices distinguishability, not switching time. The fourth fails because noise margin is set per wire by how far apart the levels are, not by how many wires the link has. The fifth fails because the ten-level signal is just as digital — it encodes discrete symbols — yet still carries a five-fold thinner margin; calling it analog does not rescue it.',
      },
      {
        q: 'How many distinct combinations can 16 binary wires carry?',
        options: ['16,384', '32,768', '100,000', '131,072', '65,536'],
        answer: 4,
        explain:
          'Each added wire doubles the count, and the pinned ladder gives $2^{10} = 1{,}024$ and $2^{12} = 4{,}096$; doubling four more times — $8{,}192$, $16{,}384$, $32{,}768$, $65{,}536$ — lands on $2^{16} = 65{,}536$. Cross-check by splitting the exponent: $2^{16} = 2^{10} \\times 2^{6} = 1{,}024 \\times 64 = 65{,}536$. The first option is $2^{14}$, two doublings short of sixteen wires. The second is $2^{15}$, one doubling short. The fourth is $2^{17}$, one doubling too far. The third, $100{,}000$, is decimal intuition speaking — a tidy round number — but no power of two equals it: the nearest rungs are $2^{16} = 65{,}536$ and $2^{17} = 131{,}072$, and binary hardware always lives on the doubling ladder, never on round decimals. Sixteen is also a practical width — seat 1.3 will spend a whole lesson inside the $2^{16} = 65{,}536$ signed values a 16-bit register can hold.',
      },
      {
        q: 'One decimal digit takes 10 values. How many bits of information does it carry, and what is the minimum number of bits that can represent any 3-digit decimal number?',
        options: [
          '$\\log_2 10 \\approx 3.000$ bits, so 3 digits cost exactly 9 bits.',
          '$\\log_2 10 \\approx 3.322$ bits, so 3 digits cost $9.9658$, which forces 10 bits.',
          '$\\log_2 10 \\approx 3.322$ bits, so 3 digits cost $9.9658$, which rounds down to 9 bits.',
          'Exactly 4 bits per digit, so 3 digits need 12 bits, as BCD spends.',
          '$\\log_2 10 \\approx 5$ bits, so 3 digits need 15 bits.',
        ],
        answer: 1,
        explain:
          'Ten equiprobable symbols carry $\\log_2 10 = 3.321928$ bits (pinned), so three digits carry $3 \\times 3.321928 = 9.9658$ bits. Wires come in whole bits, and 9 bits name only $2^9 = 512$ values — fewer than the $1{,}000$ distinct values three digits must cover — so the count must be rounded up; $2^{10} = 1{,}024 \\ge 1{,}000$ confirms 10 suffices, with 24 codes to spare. The first option fails because $\\log_2 10$ is not 3.000: three bits give just 8 states, fewer than one digit’s 10. The third fails because rounding down starves the code — 512 values cannot cover 1,000, however tidy the arithmetic looks. The fourth confuses cost with minimum: BCD does spend 4 bits per digit (12 for three), but that is generosity, not necessity — the information minimum is 10. The fifth fails numerically: even 26 letters only need $\\log_2 26 \\approx 4.700$ bits, and a 10-value digit carries 3.322, not 5 — the digit’s ten values sit between the 8 states of $2^3$ and the 16 of $2^4$, which is exactly why its bit cost comes out fractional.',
      },
      {
        q: 'An 8-bit ADC quantizes a $5.000$ V input swing. What is its step size, and where does it sit on the resolution ladder?',
        options: [
          '$5.000\\ \\text{V} / 256 = 19.531$ mV — between the 4-bit rung ($312.500$ mV) and the 12-bit rung ($1.221$ mV).',
          '$5.000\\ \\text{V} / 255 = 19.608$ mV, because the largest code is 255.',
          '$5.000\\ \\text{V} / 128 = 39.063$ mV, since 8 bits mean 128 levels.',
          '$5.000\\ \\text{V} / 16 = 312.500$ mV, the coarsest rung worth using.',
          '$5.000\\ \\text{V} / 4096 = 1.221$ mV, the finest practical rung.',
        ],
        answer: 0,
        explain:
          'Eight bits name $2^8 = 256$ quantization levels, so the step is swing over level count: $5000\\ \\text{mV} / 256 = 19.531$ mV, pinned as $19.531$ mV $= 19{,}531.2\\ \\mu\\text{V}$. The second option fails on a classic slip: codes run 0 through 255, which is 256 codes — 255 is the top code, not the count, and dividing by it overstates the step. The third fails because $2^8 = 256$, not 128; 128 is the 7-bit ladder. The fourth is the 4-bit rung ($2^4 = 16$ levels), sixteen times coarser than the 8-bit step. The fifth is the 12-bit rung ($2^{12} = 4{,}096$ levels), four doublings finer than the question asked. Only the first reads the ladder correctly: $312.500$ mV at 4 bits, $19.531$ mV at 8 bits, $1.221$ mV at 12 bits — each rung exactly one added bit, one halving, from its neighbors.',
      },
      {
        q: 'The chapter’s closing claim: when hardware restricts each wire to two well-separated levels, what is the digital idea actually pricing?',
        options: [
          'Transistor count — digital chips win by packing more transistors than analog designs.',
          'Speed — digital buys faster switching by trading reliability away.',
          'Wire count — cost is measured in copper, and binary simply needs more of it.',
          'Reliability — two levels $2.500$ V apart keep wide noise margins, so restoring a clean low or high from a noisy input is cheap and computation becomes trustworthy.',
          'Precision — digital voltages reproduce measurements exactly, with no quantization error.',
        ],
        answer: 3,
        explain:
          'The whole shelf rests on one economic fact: a circuit that must only say low or high — with $2.500$ V of room per decision on a $5.000$ V swing — can be built from crude, noisy parts and still almost never misreads a level. That cheap reliability is what the digital idea prices; Boolean algebra in chapter 2 is the algebra written on top of it, chapter 1’s codes and registers are its bookkeeping, and every later shelf — Computer Organization, Networks, Cryptography — spends that trust without re-arguing it. The first option fails because transistor count is a consequence — two-level hardware made cheap transistors useful — not the priced quantity itself. The second fails and inverts the story: reliability is the thing being bought, not the thing being sold for speed. The third fails because copper is the currency, not the purchase — spending 10 wires instead of 3 is precisely the bargain that buys a $5{:}1$ margin. The fifth fails because quantization error is exactly the price converters pay: the $19.531$ mV step of an 8-bit ADC does not vanish by calling the output digital.',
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
            q: 'One link on a $5.000$ V swing encodes each wire with 2 levels; a rival link uses the same swing with 10 levels per wire. Compute the adjacent-level spacing of each design, state the margin ratio, and say which design the lesson’s illustrative noise model ($\\sigma = 0.30$ V) judges safer per decision boundary.',
            solution: [
              'Take the spacing rule: $N$ levels sharing one $5.000$ V swing sit $5.000/N$ volts apart, neighbor to neighbor.',
              'So, the binary link ($N = 2$) spaces its levels $5.000/2 = 2.500$ V apart — the low level rides at $1.25$ V and the high level at $3.75$ V, the centers of two $2.500$ V slots.',
              'Now, the ten-level link spaces its levels $5.000/10 = 0.500$ V apart, at $0.25, 0.75, 1.25, \\ldots, 4.75$ V — the same swing cut into five times thinner slices.',
              'Check the ratio: $2.500/0.500 = 5$, the pinned $5{:}1$ margin; and feeding both spacings into the illustrative Gaussian-noise model ($\\sigma = 0.30$ V, boundaries midway) prices one misread at about $3.091 \\times 10^{-5}$ per binary boundary versus $4.047 \\times 10^{-1}$ per ten-level boundary — a factor near $13{,}092$, roughly four orders of magnitude.',
              'Hence the two-level design wins by construction: it spends swing on separation instead of on symbols, and the figure shows both ladders with their spacings marked — the binary ladder guards five times more elbow room around every decision.',
            ],
            answer:
              'Two levels: $2.500$ V spacing; ten levels: $0.500$ V; margin ratio $5{:}1$, worth about four orders of magnitude in the illustrative model.',
            figures: [
              {
                caption:
                  'The two ladders on one $5.000$ V swing: two levels $2.500$ V apart versus ten levels $0.500$ V apart, with decision boundaries dashed.',
                svg: cf11ExMarginSvg(),
              },
            ],
          },
          {
            q: 'Build the doubling ladder from one wire to sixteen wires, and state how many distinct combinations 16 binary wires carry.',
            solution: [
              'Take the rungs one wire at a time: each added wire doubles the count, so one through six wires carry $2, 4, 8, 16, 32, 64$ combinations.',
              'So, jump ahead on the pinned anchors: $2^8 = 256$, $2^{10} = 1{,}024$, $2^{12} = 4{,}096$ — anchors worth recalling cold, since every higher rung is only doublings away.',
              'Now, double four more times: $8{,}192$, $16{,}384$, $32{,}768$, $65{,}536$ — so sixteen wires carry $2^{16} = 65{,}536$ combinations.',
              'Check by splitting the exponent: $2^{16} = 2^{10} \\times 2^{6} = 1{,}024 \\times 64 = 65{,}536$; both routes agree, and $65{,}536$ is also the width behind seat 1.7’s 16-bit counter, which wraps every $65.536$ ms at a $1$ MHz input.',
              'Hence the ladder’s sixteenth rung is $65{,}536$ — no decimal round number, just the honest product of sixteen doublings.',
            ],
            answer: '$2^{16} = 65{,}536$ combinations.',
          },
          {
            q: 'Eight wires link a sensor to a display. Design A lets each wire take 2 states; design B lets each wire take 10 decimal symbols. Count the combinations each design carries, and say which one the noise-margin argument favors.',
            solution: [
              'Take design A wire by wire: 2 states each, so eight wires carry $2 \\times 2 \\times \\cdots \\times 2 = 2^8 = 256$ combinations.',
              'So, design B carries $10 \\times 10 \\times \\cdots \\times 10 = 10^8 = 100{,}000{,}000$ combinations — a hundred million, if every decimal wire could be read cleanly every time.',
              'Now, price the reading: on the same $5.000$ V swing, ten states per wire space levels $0.500$ V apart while two states space them $2.500$ V apart, so every one of B’s eight wires works against a $5{:}1$ thinner margin than any of A’s.',
              'Check the counts against the pins: $2^8 = 256$ and $10^8 = 100{,}000{,}000$, both as pinned; and notice that $256$ is a pure power of two, while $100{,}000{,}000$ buys nothing the moment one crowded boundary misreads.',
              'Hence A’s 256 sturdy combinations beat B’s 100,000,000 fragile ones: the digital idea deliberately chooses the smaller state space that can be read reliably, and — as the harder exercises below keep showing — buys scale back by widening the bundle, never by crowding each wire.',
            ],
            answer:
              'Design A: $2^8 = 256$; design B: $10^8 = 100{,}000{,}000$; the noise-margin argument favors design A.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'One decimal digit carries $\\log_2 10$ bits of information. Compute that constant from the pins, find the information content of three decimal digits, and prove that 9 bits cannot represent every 3-digit decimal number.',
            solution: [
              'Take the pinned constant: $\\log_2 10 = 3.321928$, because $2^{3.321928} \\approx 10$ — one decimal digit carries about 3.322 bits of information, a fractional cost that no whole wire can pay exactly.',
              'So, three decimal digits carry $3 \\times 3.321928 = 9.9658$ bits.',
              'Now, round honestly: wires come whole, and 9 bits give $2^9 = 512$ combinations — far fewer than the $1{,}000$ distinct values three digits must name, so 9 bits cannot do the job.',
              'Check the ceiling: $2^{10} = 1{,}024 \\ge 1{,}000$, so 10 bits cover every 3-digit value with $1{,}024 - 1{,}000 = 24$ codes to spare.',
              'Hence three decimal digits cost $9.9658 \\to 10$ bits; the spare 24 codes are the slack binary pays for keeping every wire a clean two-level signal.',
            ],
            answer:
              '$\\log_2 10 = 3.321928$ bits per digit; three digits carry $9.9658$ bits, so the minimum is 10 bits ($2^{10} = 1{,}024 \\ge 1{,}000$).',
          },
          {
            q: 'An 8-bit ADC watches a $5.000$ V input swing. Compute its step size in mV and in µV, then place it on the resolution ladder against the 4-bit, 12-bit, and 16-bit rungs.',
            solution: [
              'Take the level count: 8 binary comparisons inside the converter name $2^8 = 256$ quantization levels.',
              'So, the step is swing over levels: $5.000\\ \\text{V} / 256 = 19.531$ mV per code.',
              'Now, convert down: $19.531$ mV $= 19{,}531.2\\ \\mu\\text{V}$ — both pinned forms of the same step.',
              'Check the ladder: 4 bits give $2^4 = 16$ levels and a $312.500$ mV step, 12 bits give $4{,}096$ levels and $1.221$ mV, 16 bits give $65{,}536$ levels and $0.076$ mV $= 76.3\\ \\mu\\text{V}$; each added bit halves the step, and indeed $312.500/2^4 = 19.531$ mV lands exactly on the 8-bit rung.',
              'Hence the 8-bit converter resolves $19.531$ mV per code, and the figure shows three staircase treads rising code by code, one $19.531$ mV band per rung.',
            ],
            answer:
              '8-bit step: $19.531$ mV $= 19{,}531.2\\ \\mu\\text{V}$; ladder: 4-bit $312.500$ mV, 12-bit $1.221$ mV, 16-bit $76.3\\ \\mu\\text{V}$.',
            figures: [
              {
                caption:
                  'Zoom on the 8-bit staircase over $5.000$ V: adjacent codes sit one band apart, and each band of input voltage is $19.531$ mV wide.',
                svg: cf11ExAdcSvg(),
              },
            ],
          },
          {
            q: 'A ten-level design carries three decimal digits on three wires, each wire spacing its levels $0.500$ V on a $5.000$ V swing; a binary design carries the same three digits on 10 bit-wires, each spaced $2.500$ V. Compare the designs on wire count and per-wire spacing, and state which quantity the digital idea prices above all.',
            solution: [
              'Take the information first: each decimal digit carries $\\log_2 10 = 3.321928$ bits, so three digits need $3 \\times 3.321928 = 9.9658 \\to 10$ bit-wires, because $2^9 = 512 < 1{,}000$ and $2^{10} = 1{,}024 \\ge 1{,}000$.',
              'So, the tally is 3 ten-level wires versus 10 binary wires — binary spends about $3.3\\times$ the copper.',
              'Now, price the margins: the ten-level wires space their levels $0.500$ V apart on the $5.000$ V swing; the binary wires space their levels $2.500$ V apart — a $5{:}1$ margin, held on every one of the ten wires.',
              'Check the risk with the lesson’s illustrative Gaussian-noise model ($\\sigma = 0.30$ V): about $3.091 \\times 10^{-5}$ misreads per binary boundary versus $4.047 \\times 10^{-1}$ per ten-level boundary, a factor near $13{,}092$.',
              'Hence the digital idea prices reliability, not wire count: it happily spends extra wires to buy separation, because hardware that must only distinguish low from high is hardware that almost never lies — and that trustworthiness is what the rest of this book builds on.',
            ],
            answer:
              '3 wires at $0.500$ V spacing versus 10 wires at $2.500$ V spacing; the priced quantity is reliability — noise margin per decision.',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-a probe): enrichment appended after the quiz and
  // exercises blocks, per the part-dld12-c.ts canonical precedent. Pure
  // append — no existing block touched. PIN LAW: every number below is in
  // pins-dld1.txt (seats 1.1 and 1.7 sections) or a one-step derivation.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'The Honest Ledger: Margins, Wire Bills, and the Bridge Ahead' },
  {
    kind: 'para',
    text: "Every margin this lesson has quoted deserves one final honesty pass, because the $2.500$ V slot is an idealization twice over: it assumes a driver that swings the full $5$ V rail to rail and a decision boundary that sits exactly midway. Real hardware speaks instead in datasheet guarantees, and seat 1.7 will table them properly — their shape is worth previewing now. A TTL driver, in the datasheet-typical numbers pinned for seat 1.7, guarantees its low output never rises above $0.400$ V and its high output never falls below $2.400$ V, while a TTL receiver promises to read anything below $0.800$ V as low and anything above $2.000$ V as high. The guaranteed margins are therefore $0.800 - 0.400 = 0.400$ V on the low side and $2.400 - 2.000 = 0.400$ V on the high side — far slimmer than the idealized slot, because real swing is spent reaching the rails and driving loads, not only on separation. The Gaussian sketch of Section 2 ($\\sigma = 0.30$ V, misreads made roughly $13{,}092\\times$ rarer per boundary) stays a sketch: an illustration of why spacing matters, never a claim about any real gate."
  },
  {
    kind: 'para',
    text: "The same honesty sharpens the comparison between logic families. Seat 1.7's CMOS row, for the CD4000 family at its $5$ V numbers, guarantees a low output no higher than $0.05$ V and a high output no lower than $4.95$ V, against receiver thresholds of $1.5$ V and $3.5$ V — so its margins run $1.5 - 0.05 = 1.45$ V and $4.95 - 3.5 = 1.45$ V, on both sides at once. Two consequences follow without any new modelling. Even that generous $1.45$ V is only a little over half the idealized $2.500$ V slot ($1.45/2.500 \\approx 0.58$) — the honest answer to anyone who expected the whole slot to arrive as usable margin. Yet $1.45$ V is nearly three times the *entire* ten-level spacing — $1.45/0.500 = 2.9$ — so one CMOS family's guard band alone is wider than the whole territory a decimal-symbol wire would own. The two-level choice survives contact with real datasheets; that is what separates an argument from a slogan."
  },
  {
    kind: 'para',
    text: "The wire bill earns the same scrutiny, because $\\log_2 10 = 3.321928$ bits per decimal digit is a cost that can never be paid exactly. Wires come whole: three decimal digits carry $9.9658$ bits of information, so binary must round up to 10 wires, and $2^{10} = 1{,}024$ covers the $1{,}000$ values those digits need with exactly $1{,}024 - 1{,}000 = 24$ codes to spare. The instinctive reading — that those 24 spare codes are waste — gets the economics backwards: they are the margin budget wearing counting-space clothes — the slack that keeps every wire a clean two-level signal instead of a crowded ten-band one. The fractional-cost story repeats wherever symbols meet wires: the 26 letters of the alphabet carry $\\log_2 26 = 4.700440$ bits each, so text spends 5 bits per letter ($2^5 = 32 \\ge 26$) and keeps 6 codes in reserve. Fractional costs always round up, and the rounding is not an inefficiency to apologize for but the visible price of certainty."
  },
  {
    kind: 'para',
    text: "The resolution ladder of Section 4 is likewise a price list, and it explains why converters come in widths rather than in one best width. Each rung costs one bit and pays one halving: 4 bits buy 16 levels at $312.500$ mV apiece, 8 bits buy 256 at $19.531$ mV, 12 bits buy $4{,}096$ at $1.221$ mV, and 16 bits buy $65{,}536$ at $76.3\\ \\mu\\text{V}$. The eight-to-twelve-bit step is the everyday bargain — sixteen times finer reporting ($4{,}096/256 = 16$) for four more bits of converter. Above that rung the returns flatten while the costs do not: a 16-bit converter promising $76.3\\ \\mu\\text{V}$ treads must keep its entire analogue front end quieter than its smallest step, or the finest bits merely digitize noise. The ledger stays honest in both directions: resolution guarantees fineness, never accuracy, and round-to-nearest still errs by up to half a step — about $9.77$ mV on the 8-bit rung — a fee paid on every sample."
  },
  {
    kind: 'para',
    text: "That is where the bridge ahead lands. Seat 1.7 — *Digital Electronics: Analog and Digital Circuits* — turns this lesson's sketch into engineering law: it tables the TTL and CMOS margin rows previewed above, builds the gates that make two-level decisions at speed, and even keeps this lesson's converter on its books, carrying forward the same tie-back of an 8-bit ADC resolving $19.531$ mV over $5$ V. Chapter 2 builds Boolean algebra on the two levels, and beyond the chapter the Computer Organization shelf takes over: registers, datapaths, and the stored-program machine are all downstream consumers of the reliability purchased here. Every program in every later book is stored as bits because storing bits is cheap and reading them back is trustworthy — and that trust was bought in this lesson, with spacing, wires, and honest margins."
  },
  {
    kind: 'example',
    title: 'Illustration 4. Audit the margin ledger on the datasheet rows seat 1.7 will table.',
    steps: [
      "Take the TTL rows pinned for seat 1.7: $\\text{V}_{OL}\\le 0.400$ V, $\\text{V}_{OH}\\ge 2.400$ V, $\\text{V}_{IL}\\le 0.800$ V, $\\text{V}_{IH}\\ge 2.000$ V on a $5$ V family.",
      "So, the low-side margin is $0.800 - 0.400 = 0.400$ V and the high-side margin is $2.400 - 2.000 = 0.400$ V: the driver-guarantee gaps, not the idealized $2.500$ V slot, are what real noise must eat through.",
      "Now, the CMOS rows at the same swing: $\\text{V}_{OL}\\le 0.05$ V, $\\text{V}_{OH}\\ge 4.95$ V, $\\text{V}_{IL}\\le 1.5$ V, $\\text{V}_{IH}\\ge 3.5$ V, giving $1.5 - 0.05 = 1.45$ V and $4.95 - 3.5 = 1.45$ V of margin on both sides at once.",
      "Check the ratios against the lesson's fixed yardsticks: $1.45/0.500 = 2.9$, so the CMOS guard band alone is nearly three times the entire ten-level spacing, while $1.45/2.500 \\approx 0.58$ shows even CMOS realizes barely half the idealized $2.500$ V slot.",
      "Hence the honest ledger: real margins are slimmer than sketches and family-dependent, yet every real row still prices certainty in the same currency — spacing — which is why the two-level design wins on datasheets, not only in the drawing.",
    ],
    answer: "TTL margins $0.400$ V on both sides; CMOS margins $1.45$ V on both sides; the CMOS guard band alone is about $2.9\\times$ the ten-level $0.500$ V spacing.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Slack is the product',
    text: "Collect the ledger in one breath. Binary keeps 24 spare codes where 10 bits cover three decimal digits; a letter code keeps 6; a converter charges up to half a step of error on every sample; a TTL gate keeps $0.400$ V of guard band and a CMOS gate $1.45$ V. These are the same purchase priced in different currencies — counting space, silicon, error, and volts — and the product is identical in every currency: room for the world to be imperfect without the readout changing. Seat 1.7 prices that room in silicon and speed; the Computer Organization shelf spends it as trust. Hold on to the habit this section modelled: whenever a number in a table looks generous, ask what it is a margin *for*."
  },
]


// part-dld12-c.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Section 7 + quiz + exercises of lesson 1.2 'Number Base Conversions:
// the Honest Craft'.

function cf12ExDivLadderSvg(): string {
  const W = 520, H = 250
  const rows: [number, number, number][] = [
    // (n, quotient->next n, remainder bit) for 725 down
    [725, 362, 1], [362, 181, 0], [181, 90, 1], [90, 45, 0], [45, 22, 1],
    [22, 11, 0], [11, 5, 1], [5, 2, 1], [2, 1, 0], [1, 0, 1],
  ]
  const rowH = 22, top = 18
  const bars = rows.map(([n, q, r], i) => {
    const y = top + i * rowH
    return `<text x="70" y="${y + 15}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${n} ÷ 2 = ${q}</text>` +
      `<circle cx="110" cy="${y + 11}" r="8" fill="${r ? '#059669' : '#e2e8f0'}" stroke="${r ? '#059669' : '#94a3b8'}"/>` +
      `<text x="110" y="${y + 15}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="${r ? '#ffffff' : '#334155'}">${r}</text>`
  }).join('')
  const arrow = `<line x1="140" y1="${top + rows.length * rowH - 6}" x2="140" y2="${top + 4}" stroke="#2563eb" stroke-width="1.5" marker-end="url(#ar)"/>` +
    `<defs><marker id="ar" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#2563eb"/></marker></defs>` +
    `<text x="152" y="${top + rows.length * rowH / 2}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#2563eb">read remainders upward -> 1011010101</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Division ladder for 725: ten halvings with remainders 1,0,1,0,1,0,1,1,0,1 read upward giving binary 1011010101">${bars}${arrow}</svg>`
}

function cf12ExGroupingSvg(): string {
  const W = 560, H = 150
  const groups = ['110', '100', '010', '111', '101'] // 12-bit word 110100010111101? -> use 110 100 010 111 101 = (110100010111101)2
  const digits = ['6', '4', '2', '7', '5']
  const x0 = 40, cw = 96, y = 40
  const g = groups.map((b, i) => {
    const x = x0 + i * cw
    return `<rect x="${x}" y="${y}" width="88" height="30" rx="4" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-opacity="0.7"/>` +
      `<text x="${x + 44}" y="${y + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#1e293b">${b}</text>` +
      `<text x="${x + 44}" y="${y + 52}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#059669">${digits[i]}</text>`
  }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="A 12-bit word grouped into five octal triples reading 64275">` +
    `<text x="${x0}" y="${y - 10}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">(110100010111101)2 -> groups of three from the right</text>` +
    g + `<text x="520" y="${y + 80}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">= (64275)8</text></svg>`
}

function cf12ExBase5Svg(): string {
  const W = 480, H = 150
  const rows: [number, number, number][] = [[73, 14, 3], [14, 2, 4], [2, 0, 2]]
  const rowH = 26, top = 26
  const bars = rows.map(([n, q, r], i) => {
    const y = top + i * rowH
    return `<text x="120" y="${y + 16}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${n} ÷ 5 = ${q}</text>` +
      `<rect x="136" y="${y + 2}" width="26" height="20" rx="3" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed"/>` +
      `<text x="149" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${r}</text>`
  }).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Divide by 5 ladder for 73 giving remainders 3,4,2 read upward as 243 in base five">${bars}` +
    `<text x="180" y="${top + 24}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">read upward: (243)5</text>` +
    `<text x="120" y="${top - 8}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">(73)10 -> base 5</text></svg>`
}

export const blocks12c: Block[] = [
  { kind: 'heading', text: 'Any Base r: the General Craft' },
  { kind: 'para', text: 'Nothing in either ladder cares that $r = 2$. The division ladder works for any base: divide by $r$, keep the remainders, read them upward. The multiplication ladder works for any base: multiply the fraction by $r$, keep the integer parts, read them downward. Base 5 makes a good practice ground because the digits 0-4 are familiar but the weights are not: $5^0 = 1$, $5^1 = 5$, $5^2 = 25$, $5^3 = 125$. A number that looks like a small three-digit decimal can therefore hide a larger value, which is exactly the reading skill this chapter trains.' },
  { kind: 'example', title: 'Illustration 7. Convert $(243)_5$ to decimal and back again, closing the round trip.', steps: [
    'Take the reading: $(243)_5 = 2 \\times 25 + 4 \\times 5 + 3 = 50 + 20 + 3 = 73$.',
    'Now, the return ladder: $73 \\div 5 = 14$ remainder $3$; $14 \\div 5 = 2$ remainder $4$; $2 \\div 5 = 0$ remainder $2$.',
    'So, read the remainders upward: $2, 4, 3$ - the original digits, as the round trip demands.',
    'Check: the weights $25 + 20 + 3$ reconstruct 73 with every digit under 5, so the base-5 spelling is legal.',
    'Hence $(243)_5 = (73)_{10}$ and $(73)_{10} = (243)_5$ - the honest craft verified in both directions.',
  ] },
  { kind: 'formula', name: 'The two ladders, generally', latex: '\\text{integer: } d_k = N \\bmod r,\\ N = \\lfloor N/r \\rfloor \\text{ (read upward)}; \\quad \\text{fraction: } d_{-k} = \\lfloor r \\cdot f \\rfloor,\\ f = r \\cdot f - d_{-k} \\text{ (read downward)}', note: 'the same two moves cover every base this shelf will ever name' },
  { kind: 'para', text: 'One closing habit before the check-yourself: the check-back. A conversion you have not read backward is a conversion you cannot trust - the round trip from Illustration 7 is the model. Convert, then convert back by the *other* ladder (integer by multiplication? no - back by division; fraction back by division of the digit weights? no - back by the weighted sum), and require the two answers to agree digit for digit. The check-backs in this lesson\'s exercises all close exactly, and the ones in seat 1.4 will close to one ulp - the difference between exact and honest is worth naming now.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Converting $(183)_{10}$ to binary by the division ladder, when do you stop?', options: ['when the remainder is 0', 'when the quotient reaches 0', 'after exactly 8 divisions', 'when the remainder repeats'], answer: 1, explain: 'The ladder runs while the quotient is nonzero; the final division $1 \\div 2 = 0$ remainder 1 ends it, and the remainders read upward give (10110111)2. Wrong options: the remainder is 1 in the final step, not 0 (a); "exactly 8 divisions" is coincidence for this number, not a rule (c); repetition belongs to the fraction ladder, not the integer ladder (d).' },
    { q: 'The pinned round trip $(183)_{10} = (10110111)_2 = (267)_8 = (B7)_{16}$ shows the grouping craft. What is the honest route from $(267)_8$ to $(B7)_{16}$?', options: ['convert to decimal first, then divide by 16', 'match octal digits to hex digits one-for-one', 'regroup the same 9 bits (padded to 12) in fours', 'multiply the octal digits by 3'], answer: 2, explain: 'Octal triples and hex quads both unpack to the same bits: $(267)_8 = 010\\,110\\,111$; drop the leading zero of the leftmost group and regroup in fours: $1011\\,0111 \\to (\\text{B}7)_{16}$ - no decimal step needed. (a) works but wastes the whole point of grouping; (b) is false - 3 bits and 4 bits never align digit-for-digit; (d) is nonsense.' },
    { q: 'Why does $(0.4)_{10}$ have no terminating binary spelling?', options: ['because 0.4 is negative in binary', 'because 2/5 has a denominator with a factor other than 2', 'because binary has only two digits', 'because 0.4 is larger than 1/2'], answer: 1, explain: 'A fraction terminates in base r exactly when its reduced denominator divides a power of r; 2/5 reduced still carries the 5, and no power of two is divisible by 5, so the pattern 0110 repeats forever. Wrong options: sign has nothing to do with termination (a); two digits is enough for exactness when denominators cooperate - 0.5 = 0.1 terminates (c); 0.4 < 0.5, and size is irrelevant anyway (d).' },
    { q: 'How many bits does one octal digit unpack to, and one hex digit?', options: ['4 and 4', '2 and 4', '3 and 4', '3 and 3'], answer: 2, explain: '8 = 2³ and 16 = 2⁴, so octal digits carry exactly 3 bits and hex digits exactly 4 - that is why the grouping board splits the 16-bit word into triples for (151365)8 and quads for (D2F5)16. Wrong options: 4-and-4 would be hex and... another hex-like base of 16 (a); 2 bits give base 4, never used here (b); 3-and-3 would make hex base 8, which is octal (d).' },
    { q: 'The pinned reading $(F2E9)_{16} = (62{,}185)_{10}$: what does the final digit 9 alone tell you?', options: ['the number is odd and congruent to 9 mod 16', 'the number is divisible by 9', 'the number ends in binary 1001', 'both (a) and (c)'], answer: 3, explain: 'The last hex digit carries only the 2⁰..2³ bits, so the whole number mod 16 is 9 - which makes it odd - and its low nibble unpacks to 1001. Wrong options individually: (a) is true alone, (c) is true alone, and the question asks for the complete claim, so both (d); (b) confuses the digit 9 with divisibility by 9, which the last hex digit says nothing about.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Run the division ladder on $(725)_{10}$ and write the binary spelling; then regroup it into octal and hex.', solution: [
        'Take the ladder: $725 \\div 2 = 362$ r $1$; $362 \\div 2 = 181$ r $0$; $181 \\div 2 = 90$ r $1$; $90 \\div 2 = 45$ r $0$; $45 \\div 2 = 22$ r $1$; $22 \\div 2 = 11$ r $0$; $11 \\div 2 = 5$ r $1$; $5 \\div 2 = 2$ r $1$; $2 \\div 2 = 1$ r $0$; $1 \\div 2 = 0$ r $1$.',
        'So, read the remainders upward: $(1011010101)_2$ - ten bits for a number under $2^{10} = 1{,}024$.',
        'Now, regroup in threes from the right: $1011010101$ splits as $1 | 011 | 010 | 101$, which reads $1, 3, 2, 5$ - the octal $(1325)_8$.',
        'Check the pin table and the hex: quads regroup as $0010 | 1101 | 0101$, reading $2, \\text{D}, 5$ - so $(2D5)_{16}$.',
        'Hence $(725)_{10} = (1011010101)_2 = (1325)_8 = (2D5)_{16}$, all pinned.',
      ], answer: '(1011010101)2 = (1325)8 = (2D5)16', figures: [{ caption: 'The division ladder for 725: ten halvings, remainders 1,0,1,0,1,0,1,1,0,1 read upward.', svg: cf12ExDivLadderSvg() }] },
      { q: 'Count the bits in $(64275)_8$ first, then unpack it to binary and to decimal.', solution: [
        'Take the octal digits: $6, 4, 2, 7, 5$ - five digits, so $5 \\times 3 = 15$ bits.',
        'Now, unpack: $6 = 110$, $4 = 100$, $2 = 010$, $7 = 111$, $5 = 101$.',
        'So, $(64275)_8 = (110\\,100\\,010\\,111\\,101)_2$ - fifteen bits.',
        'Check to decimal: $6 \\times 4096 + 4 \\times 512 + 2 \\times 64 + 7 \\times 8 + 5 = 24{,}576 + 2{,}048 + 128 + 56 + 5 = 26{,}813$.',
        'Hence the word unpacks to 15 bits $(110100010111101)_2$ worth $(26{,}813)_{10}$.',
      ], answer: '15 bits: (110100010111101)2 = (26,813)10', figures: [{ caption: 'The grouping craft in reverse: five octal triples unpack to fifteen bits.', svg: cf12ExGroupingSvg() }] },
      { q: 'Convert $(0.8125)_{10}$ to binary by the multiplication ladder, exactly.', solution: [
        'Take $0.8125 \\times 2 = 1.625$ - digit 1, remainder $0.625$.',
        'Now, $0.625 \\times 2 = 1.25$ - digit 1, remainder $0.25$.',
        'So, $0.25 \\times 2 = 0.5$ - digit 0, remainder $0.5$.',
        'Check: $0.5 \\times 2 = 1.0$ - digit 1, remainder 0: the ladder stops.',
        'Hence $(0.8125)_{10} = (0.1101)_2$ - check by weights: $1/2 + 1/4 + 1/16 = 0.5 + 0.25 + 0.0625 = 0.8125$ exact.',
      ], answer: '(0.1101)2' },
    ] },
    { level: 'L2', questions: [
      { q: 'Convert $(73)_{10}$ to base 5, verify the round trip, and say why the ladder stops after three divisions.', solution: [
        'Take the ladder: $73 \\div 5 = 14$ r $3$; $14 \\div 5 = 2$ r $4$; $2 \\div 5 = 0$ r $2$.',
        'So, read upward: $(243)_5$.',
        'Now, verify: $(243)_5 = 2 \\times 25 + 4 \\times 5 + 3 = 73$ - the round trip closes.',
        'Check the stop: the third division produced quotient 0, and the ladder runs only while the quotient is nonzero.',
        'Hence $(73)_{10} = (243)_5$, exactly three divisions because $5^2 = 25 \\le 73 < 125 = 5^3$ - the digit count is $\\lfloor \\log_5 73 \\rfloor + 1 = 3$.',
      ], answer: '(243)5', figures: [{ caption: 'The divide-by-5 ladder for 73: remainders 3, 4, 2 read upward spell 243.', svg: cf12ExBase5Svg() }] },
      { q: 'A memory dump shows the byte $\\text{E}7$ in hex. Write its binary spelling and its decimal value, and state why dumps prefer hex to binary.', solution: [
        'Take the unpacking: $E = 1110$, $7 = 0111$.',
        'So, $(E7)_{16} = (1110\\,0111)_2$ - one byte, two hex digits.',
        'Now, the decimal: $14 \\times 16 + 7 = 224 + 7 = 231$.',
        'Check as signed later: seat 1.3 will read the same byte as $-25$ in two\'s complement ($231 - 256 = -25$), a preview worth noting.',
        'Hence $\\text{E}7 = (11100111)_2 = (231)_{10}$ unsigned; dumps prefer hex because one byte is exactly two hex digits - readable, checkable, and losslessly compact.',
      ], answer: '(11100111)2 = (231)10' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove the grouping craft generally: for $b = 2^k$, the base-$b$ digits of a binary string are its groups of $k$ bits. Then state what fails if $b$ is not a power of two.', solution: [
        'Take the claim: a group of $k$ bits $d_{k-1}\\ldots d_0$ has value $\\sum d_i 2^i$, which ranges over exactly $0$ to $2^k - 1$ - all $b = 2^k$ digit values, each spelled uniquely.',
        'Now, the binary string splits into consecutive groups of $k$; group $j$\'s value is $\\sum d_i 2^i \\times (2^k)^j$ - exactly the base-$b$ place-weight term for digit $j$.',
        'So, the base-$b$ reading equals the binary reading term by term: same sum, different notation - the craft is an identity, not a trick.',
        'Check the failure case: if $b$ is not a power of two, place weights do not align with bit boundaries - e.g. base 3\'s weight 9 is $1001_2$ - and no regrouping of bits can isolate the digits; you must run the full division ladder instead.',
        'Hence the grouping craft is exactly the statement $8 = 2^3$ and $16 = 2^4$ - and its limitation is exactly that only powers of two share binary\'s place boundaries.',
      ], answer: 'grouping is an identity exactly when b = 2ᵏ' },
    ] },
  ] },

  { kind: 'heading', text: 'The Check-Back as a Way of Life' },
  { kind: 'para', text: 'Every craft has a moment where the honest practitioner slows down, and in base conversion that moment is the check-back. A conversion done fast is a conversion done once; a conversion done with a check-back is a conversion done twice by two independent roads, and the two roads rarely fail in the same place. The division ladder converts decimal to binary top-down; the weighted sum converts binary to decimal bottom-up. They share no intermediate steps, so agreement between them is real evidence, not a feeling. The pinned round trip on 183 - down the ladder to 10110111, back up through the weights to 183 - is the model: eight divisions down, eight weight-readings up, one agreement, one truth.' },
  { kind: 'para', text: 'The check-back has cheaper cousins worth learning alongside it, because running the full weighted sum on a 16-bit word is honest but slow. The parity tripwire reads one bit and catches a whole class of errors: the last binary bit of any number is 1 exactly when the number is odd, so a claimed spelling whose final bit contradicts the parity of the decimal is wrong before any weights are summed. The pinned hex witness works the same trick in base 16: the last digit of F2E9 is 9, so the value is odd and congruent to 9 modulo 16 - and indeed the full reading gives 62,185, an odd number whose remainder on division by 16 is 9. One digit, two facts, zero multiplications.' },
  { kind: 'para', text: 'Grouping checks cost almost nothing and catch the other great error class: lost or invented bits. Binary-to-octal regrouping is lossless - the pinned census regroups 1101001011110101 into triples as 1 101 001 011 110 101, and the octal reading 151365 unpacks to exactly the same fifteen bits - so a regrouping that changes the bit count has made a clerical slip you can see. Hexadecimal quadruples carry the same guarantee: the same word splits 1101 0010 1111 0101 into D2F5, sixteen bits in, sixteen bits out. When a converted spelling arrives with a suspicious number of digits, regroup it - the group widths are a ruler that measures whether the bits survived the trip.' },
  { kind: 'para', text: 'The general-base seats reward the same discipline. The pinned two-way witness on base 5 - 243 read as a base-5 numeral weighs 73 in decimal, and 73 sent back down the base-5 ladder spells 243 again - is the check-back philosophy in miniature: two independent roads through an unfamiliar base, one agreement. The ladder mechanics never changed between base 2 and base 5; only the divisor and the digit budget did. That invariance is the real lesson of the general craft: you did not learn a trick for binary, you learned the contract every positional system signs, and base 5 was merely the witness that the contract generalizes.' },
  { kind: 'para', text: 'There is a final, quieter reason the check-back matters, and it reaches beyond this chapter. Every representation error this chapter can produce - a dropped bit, a swapped digit, a truncated fraction masquerading as exact - reappears later wearing better clothes: the overflow signature of seat 1.3, the one-ulp residue of seat 1.4, the syndrome of seat 1.5 that catches a flipped bit in a codeword. The habit you are building here is the same habit those seats formalize: never trust a representation you have not verified by a second road. The tools change - weights, complements, exponents, parity circles - but the discipline is one discipline, learned first on a division ladder with a pencil.' },
  { kind: 'example',
    title: 'Illustration 4. Three tripwires on one word, no weights summed',
    steps: [
      'Take the pinned word D2F5 and its binary unpacking 1101001011110101 - sixteen bits, the grouping census.',
      'So, parity tripwire: the binary word ends in 1, so the value must be odd; the last hex digit 5 says the value is congruent to 5 modulo 16 - two facts, zero multiplications.',
      'Now, the regrouping tripwire: unpack the hex quads 1101 0010 1111 0101, then regroup the same sixteen bits in triples from the right - 1 101 001 011 110 101 - and read 151365 in octal, the pinned octal spelling with the bit count intact: sixteen bits in, six octal digits out, nothing lost.',
      'Now, the weight spot-check on one nibble: the top nibble D weighs 13, matching binary 1101 = 8 + 4 + 1 - one nibble checked exactly where a slip would hide.',
      'Hence three independent cheap checks agree with the pinned spellings, and the full weighted sum 54,005 - already pinned - stands confirmed by roads that never summed a weight.',
    ],
    answer: 'parity, regrouping and one nibble-weight tripwire all agree: D2F5 = 1101001011110101 = 151365 octal, value 54,005' },

  { kind: 'para', text: 'Reading numbers other people wrote is the quiet half of the craft, and it deserves its own discipline. Conventions exist precisely so a reader can reconstruct the writer\'s intent without asking: a leading 0x announces hexadecimal, a leading 0b announces binary, and a numeral carrying digits beyond 9 announces a base richer than decimal. The craft habit is to translate the convention out loud before doing any arithmetic: F2E9 is not a word with a typo, it is four nibbles asking to be unpacked; 10110111 is not ten million, it is eight bits asking for weights. Half the conversion errors a grader sees begin with a reader who skipped this translation step and treated a base-2 spelling as a base-10 one.' },
  { kind: 'callout', tone: 'insight', title: 'The digit budget is a checksum on your understanding', text: 'Every base carries a digit budget - the largest digit is one less than the base - and the budget doubles as a self-test. Binary allows only 0 and 1: a 2 anywhere in a binary spelling is not a small slip, it is proof the spelling is not binary. Octal stops at 7, which is why the pinned octal readings 267, 1325, 3752, 151365 and 177777 never contain an 8 or a 9. Hexadecimal reaches F before it borrows a second symbol, and the moment you can read B7 without flinching you have internalized the budget. When a converted spelling violates its base\'s budget, you have not made an arithmetic error - you have made a category error, and no amount of arithmetic will repair it.' },
  { kind: 'para', text: 'The last habit is the cheapest of all: estimate before you convert, and let the estimate audit the answer. A 10-bit binary word must weigh between 512 and 1,023 - so the pinned 725 fits and a claimed 12,000 does not. Sixteen bits must weigh below 65,536, so the pinned 54,005 for D2F5 passes without a single weight being summed, while any reading above 65,535 would have convicted itself instantly. The place-weight ladder makes estimation nearly free: count the bits, take the top weight, double it for the ceiling. Estimation will not replace the check-back, but it sorts the plausible answers from the impossible ones fast enough to catch most slips before they harden into confidence.' },
]


// part-dld13-c.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 7-8 + quiz + exercises of lesson 1.3 'Complements and Signed
// Representation'.

function cf13ExFlowSvg(): string {
  const W = 620, H = 240
  const box = (x: number, y: number, w: number, h: number, label: string, color: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${color}" fill-opacity="0.1" stroke="${color}"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${label}</text>`
  const arr = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="1.5" marker-end="url(#ar13)"/>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Flow of subtraction by two's complement: compute complement of subtrahend, add, then branch on the end carry">` +
    `<defs><marker id="ar13" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#64748b"/></marker></defs>` +
    box(180, 16, 260, 34, 'to compute M - N on n bits', '#2563eb') +
    box(120, 70, 380, 34, 'add M + (2ⁿ - N)  (one adder, no subtractor)', '#7c3aed') +
    box(60, 130, 220, 40, 'end carry 1?', '#d97706') +
    arr(310, 50, 310, 66) + arr(240, 104, 170, 126) + arr(300, 104, 420, 150) +
    box(40, 186, 260, 40, 'YES: discard carry -> M - N', '#059669') +
    box(330, 186, 260, 40, 'NO: register holds -(N - M)', '#dc2626') +
    arr(170, 170, 170, 182) + arr(460, 150, 460, 182) +
    `<text x="170" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669">84+189=273 -> 17</text>` +
    `<text x="460" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">67+172=239 -> -17</text>` +
    `</svg>`
}

function cf13ExWeightSvg(): string {
  const W = 620, H = 150
  const bits = '11011010'.split('')
  const weights = [-128, 64, 32, 16, 8, 4, 2, 1]
  const x0 = 50, cw = 62, y = 46
  const cells = bits.map((b, i) => {
    const x = x0 + i * cw
    const on = b === '1'
    return `<rect x="${x}" y="${y}" width="52" height="30" rx="4" fill="${on ? (i === 0 ? '#dc2626' : '#2563eb') : '#94a3b8'}" fill-opacity="${on ? 0.16 : 0.08}" stroke="${on ? (i === 0 ? '#dc2626' : '#2563eb') : '#94a3b8'}"/>` +
      `<text x="${x + 26}" y="${y + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="#1e293b">${b}</text>` +
      `<text x="${x + 26}" y="${y - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="${on ? (i === 0 ? '#dc2626' : '#2563eb') : '#94a3b8'}">${weights[i]}</text>`
  }).join('')
  const sum = `<text x="${x0}" y="${y + 62}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">signed value = -128 (sign bit) + 64 + 16 + 8 + 2 = -128 + 90 = -38</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Weighted sum of the signed byte 11011010: minus 128 plus 64, 16, 8 and 2 equals minus 38">` + cells + sum + `</svg>`
}

function cf13ExOverflowMapSvg(): string {
  const W = 620, H = 170
  const box = (x: number, y: number, w: number, h: number, label: string, color: string, sub = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${color}" fill-opacity="0.1" stroke="${color}"/>` +
    `<text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${label}</text>` +
    (sub ? `<text x="${x + w / 2}" y="${y + 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${sub}</text>` : '')
  const arr = (x1: number, y1: number, x2: number, y2: number, label = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="1.5" marker-end="url(#ar13o)"/>` +
    (label ? `<text x="${(x1 + x2) / 2}" y="${y1 - 4}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${label}</text>` : '')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Overflow trap map: adding 64 and 64 gives byte 0x80 which the signed machine reads as minus 128">` +
    `<defs><marker id="ar13o" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#64748b"/></marker></defs>` +
    box(30, 30, 150, 40, '64 = 0x40', '#2563eb') + box(230, 30, 150, 40, '+ 64 = 0x40', '#2563eb') +
    box(440, 30, 150, 40, 'true sum: 128', '#1e293b') +
    arr(180, 50, 226, 50) + arr(380, 50, 436, 50) +
    box(200, 100, 220, 46, 'byte register: 0x80', '#d97706', 'fits - but lies') +
    arr(470, 70, 400, 96) +
    box(30, 100, 140, 46, 'signed read: -128', '#dc2626') +
    arr(196, 123, 174, 123) +
    `<text x="330" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">pos + pos = neg: the overflow signature</text>` +
    `</svg>`
}

export const blocks13c: Block[] = [
  { kind: 'heading', text: 'Sign Extension and the Weighted Sum' },
  { kind: 'para', text: 'Two closing skills make the signed machine usable. The first is **sign extension**: widening a signed value from $w$ bits to more bits without changing what it means, done by copying the sign bit into every new position. The value $-5$ on 4 bits is $(1011)_2$; extended to 8 bits it is $(11111011)_2$ - and both spellings read $-5$ under the weighted rule. The rule that makes this work is the chapter\'s deepest identity: a signed byte\'s value is $b_7 \\times (-128) + b_6 \\times 64 + \\cdots + b_1 \\times 2 + b_0 \\times 1$ - the ordinary weighted sum with the top weight replaced by its negative. Everything two\'s complement does - extension, addition, the carry rule - is a consequence of that one substitution.' },
  { kind: 'example', title: 'Illustration 5. Read $(11011010)_2$ as a signed byte by the weighted identity.', steps: [
    'Take the weights: $b_7 = 1$ contributes $-128$; the remaining bits $1011010$ contribute $64 + 0 + 16 + 8 + 0 + 2 + 0$.',
    'So, the unsigned tail sums to $64 + 16 + 8 + 2 = 90$.',
    'Now, apply the identity: $-128 + 90 = -38$.',
    'Check by negation: the two\'s complement of $(11011010)_2$ is $(00100110)_2 = 38$ - so the byte is indeed $-38$.',
    'Hence $(11011010)_2$ reads $-38$ signed (and $218$ unsigned) - one byte, two readings, both exact.',
  ] },
  { kind: 'formula', name: 'The weighted identity of two\'s complement', latex: 'B2T_w(b) = -b_{w-1}\\,2^{w-1} + \\sum_{i=0}^{w-2} b_i\\,2^i', note: 'the single equation behind sign extension, signed addition, and the carry rule - Bryant & O\'Hallaron\'s B2T naming' },
  { kind: 'callout', tone: 'insight', title: 'Why arithmetic "just works"', text: 'With the top weight negated, adding two signed bytes is plain binary addition - the column arithmetic never special-cases the sign. Sign extension works for the same reason: filling with 1s adds $-2^w + 2^{w-1} + \\cdots$ sums that cancel exactly when the original sign bit was set. The identity is the machine; everything else is bookkeeping.' },

  { kind: 'heading', text: 'Overflow: When the Answer Lies' },
  { kind: 'para', text: 'A register is honest about bits but silent about meaning, and 8 bits cannot hold every sum. When two positive signed bytes add to a value above $\\text{TMax} = 127$, the correct answer needs a ninth bit; the byte keeps its low eight, and the machine reads the result as a *negative* number. That is **overflow** - the answer lies not because the addition failed but because the truth no longer fits. The signature is diagnostic: two positives summing to a negative, or two negatives summing to a positive, is overflow with certainty; mixed-sign addition can never overflow, since the true sum sits between the operands.' },
  { kind: 'example', title: 'Illustration 6. Step through the classic overflow $64 + 64$, and one near-miss for contrast.', steps: [
    'Take $64 = (01000000)_2 = \\text{0x40}$; compute $0\\text{x}40 + 0\\text{x}40 = 0\\text{x}80$ in 8 bits.',
    'So, the byte is $(10000000)_2$ - which the signed machine reads as $\\text{TMin} = -128$.',
    'Now, diagnose: $64 + 64 = 128 > 127 = \\text{TMax}$, so the true sum left the range; two positives produced a negative - overflow, caught by its signature.',
    'Check the near-miss: $100 + 27 = 127$ sits exactly on $\\text{TMax}$ - the byte $(01111111)_2$ is correct, no overflow, though it misses by zero.',
    'Hence $64 + 64$ lies ($-128$ instead of $128$) and $100 + 27$ does not - the boundary is real, and the carry rule is not the same as the overflow rule.',
  ] },
  { kind: 'para', text: 'Run the negative side for completeness: $-128 + -128$ should be $-256$, impossible on 8 bits; the byte arithmetic gives $0\\text{x}80 + 0\\text{x}80 = 0\\text{x}00$ - two negatives "summing" to zero, the mirror signature. And the mixed case confirms the rule: $-100 + -27 = -127$ fits inside the range (its byte is $(10000001)_2$), so no overflow even though the sum of two negatives is negative - that is the expected sign, not a symptom. The lesson for the shelf: the hardware sets its carry and overflow flags every time; it is the programmer\'s contract to look at them. Chapter 4\'s arithmetic units will wire those flags into the machine; the *Cryptography* book downstream forbids signed arithmetic entirely - its integers are exact, modular, and unsigned, precisely to keep overflow out of the threat model.' },
  { kind: 'callout', tone: 'exam', title: 'GATE\'s favourite trap', text: 'Exam questions in the Digital Logic section love the pair {carry, overflow}: they ask which fires on a given sum, or ask you to spot the overflow signature among four byte patterns. Memorize the signature pair - pos+pos=neg and neg+neg=pos mean overflow - and that an end carry out of an unsigned add is *not* overflow. The two flags answer different questions.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The two\'s-complement recipe applied to $(10110100)_2$ gives which byte?', options: ['(01001011)2', '(01001100)2', '(10101011)2', '(01001001)2'], answer: 1, explain: 'Invert (10110100)2 -> (01001011)2, then add exactly 1 -> (01001100)2 (= 76 = 256 - 180). Option (a) is the one\'s complement - the classic forgot-the-plus-one slip; (c) is an inversion of the wrong bits; (d) loses the carry of the +1.' },
    { q: 'On 8 bits, the signed range runs:', options: ['-127 to +127', '-128 to +128', '-128 to +127', '-255 to +255'], answer: 2, explain: 'TMin = -2⁷ = -128 (the byte 0x80) and TMax = 2⁷ - 1 = 127 (0x7F): one more negative than positive, because zero spends one of the 256 patterns. (a) is the one\'s-complement range; (b) is asymmetric in the wrong direction - +128 has no byte; (d) is an unsigned-flavored guess.' },
    { q: 'Which encoding represents -128 on 8 bits?', options: ['sign-magnitude: 10000000', 'one\'s complement: 01111111', 'two\'s complement: 10000000', 'none can'], answer: 2, explain: 'Two\'s complement reaches -128 at 0x80 because the negated top weight makes the pattern -128 exactly. Sign-magnitude cannot: its top bit is pure sign, so 10000000 reads -0 (|N| would need 128 > 127). One\'s complement cannot either: its range stops at -127. (b)\'s pattern 01111111 is +127 in every encoding.' },
    { q: 'The three encodings of -6 are, respectively:', options: ['10000110 / 11111001 / 11111010', '10000110 / 11111010 / 11111001', '11111010 / 11111001 / 10000110', '10000110 / 11111001 / 11111111'], answer: 0, explain: 'Sign-magnitude keeps the magnitude 0000110 and sets the sign: 10000110. One\'s complement inverts +6 (00000110): 11111001. Two\'s complement adds 1 to that: 11111010 = 0xFA. (b) swaps one\'s and two\'s; (c) reverses the order entirely; (d) misreads -1\'s two\'s-complement pattern as -6\'s.' },
    { q: 'On 8 signed bits, which addition overflows?', options: ['-100 + -27', '100 + 27', '64 + 64', '-100 + 100'], answer: 2, explain: '64 + 64 = 128 > TMax 127; the byte lands on 0x80 and reads -128 - two positives producing a negative, the overflow signature. (a) gives -127, inside the range; (b) gives exactly 127 = TMax, the boundary without crossing; (d) gives 0 - mixed-sign sums can never overflow.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute $84 - 67$ and $67 - 84$ on 8 bits via two\'s complement, and state for each whether the end carry appears.', solution: [
        'Take the complements: $256 - 67 = 189 = (10111101)_2$; $256 - 84 = 172 = (10101100)_2$.',
        'Now, the first: $84 + 189 = 273 = (1\\,00010001)_2$ - nine bits, end carry 1.',
        'So, discard the carry: $(00010001)_2 = 17$ - and $84 - 67 = 17$ exact.',
        'Check the second: $67 + 172 = 239 = (11101111)_2$ - eight bits, no end carry.',
        'Hence no carry means negative: $2^8 - 239 = 17$ magnitude, so the byte reads $-17$ - and $67 - 84 = -17$ exact.',
      ], answer: '17 with carry; -17 without', figures: [{ caption: 'The two-case flow of subtraction by complement: 84-67 takes the discard-carry branch, 67-84 the negate branch.', svg: cf13ExFlowSvg() }] },
      { q: 'Write the 8-bit two\'s-complement byte for $-1$ and explain why it is all ones.', solution: [
        'Take the recipe from $+1 = (00000001)_2$: invert $\\to (11111110)_2$, add 1 $\\to (11111111)_2$.',
        'Now, read by weights: $-128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = -128 + 127 = -1$.',
        'So, the all-ones byte is $-1$ in every signed width - 16-bit $\\text{0xFFFF}$, 32-bit $\\text{0xFFFFFFFF}$ - sign extension fills with ones.',
        'Check the arithmetic view: $2^8 - 1 = 255$ unsigned; $255 - 256 = -1$ - the same byte read two ways.',
        'Hence $-1$ is $(11111111)_2 = \\text{0xFF}$, and "all ones means minus one" is a two\'s-complement constant worth knowing cold.',
      ], answer: '(11111111)2 = 0xFF' },
      { q: 'Extend $-5$ from 4 bits to 8 bits and verify both spellings by the weighted identity.', solution: [
        'Take the 4-bit byte: $-5 = (1011)_2$ (check: $-8 + 2 + 1 = -5$).',
        'Now, extend: copy the sign bit - $(11111011)_2$.',
        'So, read the wide byte: $-128 + 64 + 32 + 16 + 8 + 2 + 1 = -128 + 123 = -5$.',
        'Check by recipe: $+5 = (00000101)_2$; invert $(11111010)_2$, add 1 $\\to (11111011)_2$ - agreement.',
        'Hence $(1011)_2 \\to (11111011)_2$, both reading $-5$: extension copies the sign and the identity does the rest.',
      ], answer: '(11111011)2' },
    ] },
    { level: 'L2', questions: [
      { q: 'Read $(11011010)_2$ as a signed byte by the weighted identity and as an unsigned byte; then negate it signed.', solution: [
        'Take the signed read: $-128 + 64 + 16 + 8 + 2 = -128 + 90 = -38$.',
        'Now, the unsigned read: $128 + 64 + 16 + 8 + 2 = 218$.',
        'So, relate them: $218 = 256 - 38$ - exactly the complement identity $N + (2^8 - N) = 256$.',
        'Check the negation: invert $(00100101)_2$, add 1 $\\to (00100110)_2 = 38$ - the magnitude of $-38$.',
        'Hence signed $-38$, unsigned $218$, negated byte $(00100110)_2$.',
      ], answer: 'signed -38, unsigned 218', figures: [{ caption: 'The weighted-sum strip for 11011010: the sign bit\'s weight -128 plus the set-tail weights 64+16+8+2 = 90.', svg: cf13ExWeightSvg() }] },
      { q: 'Diagnose $64 + 64$ and $-100 + -27$ on 8 signed bits: which overflows, which does not, and what byte does each leave?', solution: [
        'Take $64 + 64 = 128$: needs 9 bits; the byte keeps $(10000000)_2 = \\text{0x80}$.',
        'So, the signed read is $-128$ - pos + pos = neg: overflow, the answer lies.',
        'Now, $-100 + -27 = -127$: inside the range, byte $(10000001)_2$ reads $-127$ honestly - neg + neg = neg is the expected sign, no overflow.',
        'Check the mirror signature would be neg + neg = pos, which $0\\text{x}80 + 0\\text{x}80 = 0\\text{x}00$ shows for $-128 + -128$.',
        'Hence $64 + 64$ overflows to a lying $-128$; $-100 + -27$ fits and reports $-127$ truthfully.',
      ], answer: '64+64 overflows; -100+-27 fits', figures: [{ caption: 'The overflow trap map: 0x40 + 0x40 lands on 0x80, which the signed machine reads as -128.', svg: cf13ExOverflowMapSvg() }] },
      { q: 'A 16-bit register holds $\\text{0xFFFC}$. What signed value does it carry, and what would the same bits mean unsigned?', solution: [
        'Take the top bit: 1, so the value is negative; unsigned read first: $\\text{0xFFFC} = 65{,}532$.',
        'Now, signed: $2^{16} - 65{,}532 = 65{,}536 - 65{,}532 = 4$, so the byte\'s magnitude is 4 and the value is $-4$.',
        'So, by weights: $-32{,}768 + 32{,}764 = -4$ - the identity agrees.',
        'Check by recipe from $+4 = \\text{0x0004}$: invert $\\text{0xFFFB}$, add 1 $\\to \\text{0xFFFC}$ - agreement.',
        'Hence $\\text{0xFFFC}$ carries $-4$ signed, $65{,}532$ unsigned - one pattern, two readings, and the contract decides.',
      ], answer: 'signed -4, unsigned 65,532' },
    ] },
  ] },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-a2): enrichment appended after the quiz and
  // exercises blocks, per the part-dld12-c.ts canonical precedent and the
  // part-dld11-c.ts top-up. Pure append - no existing block touched.
  // PIN LAW: every number below is in pins-dld1.txt (seat 1.3, plus the
  // seat 1.2 / 1.6 lines named in prose) or one honest step from it.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'One Zero, Two Flags: The Corners Read Aloud' },
  { kind: 'para', text: 'The sharpest disagreement among the three encodings sits not on the negatives but at zero, and reading it honestly settles the design question this lesson has been circling. Sign-magnitude spends two patterns on zero - $(00000000)_2$ and $(10000000)_2$ both mean nothing - and one\'s complement follows with $(00000000)_2$ and $(11111111)_2$; two\'s complement owns exactly one zero, $(00000000)_2$. A single zero is not a tidiness prize but saved hardware: a test against zero becomes one gate check for "all bits clear", with no normalization step to scrub a negative zero first. The recipe even guarantees the agreement, since negating zero - invert $(00000000)_2$ to $(11111111)_2$, add $1$ - produces $(1\\,00000000)_2$, the end carry falls off, and $(00000000)_2$ stands again. And the pattern the double-zero designs wasted is exactly the pattern two\'s complement spends on $\\text{TMin} = -128 = \\text{0x80}$: the range widens by one at the bottom precisely because zero stopped paying rent twice. That is the honest elegance argument - not that two\'s complement looks nicer, but that it is the only one of the three with one zero, one negation rule, and no special cases in the adder.' },
  { kind: 'para', text: 'Read the corners aloud once, slowly, because every later seat will handle them by reflex. On 8 bits: $\\text{TMin} = -128$ at $\\text{0x80}$, $\\text{TMax} = 127$ at $\\text{0x7F}$, $\\text{UMax} = 255$ at $\\text{0xFF}$, with $256$ patterns in the frame - all pinned. Two one-step relations tie the corners together: $|\\text{TMin}| = \\text{TMax} + 1$, since $128 = 127 + 1$, and $\\text{UMax} = 2\\,\\text{TMax} + 1$, since $255 = 2 \\times 127 + 1$. The corners also misbehave in character. Add $1$ to $\\text{TMax}$: $127 + 1 = 128$, and the byte holding the low eight bits of $128$ is $\\text{0x80}$ - the machine wraps from the top corner to the bottom one, pos + pos = neg, so the overflow flag fires while the carry stays clear. Negate $\\text{TMin}$: invert $(10000000)_2$ to $(01111111)_2$, add $1$, and the byte returns to $(10000000)_2$ - minus negated minus 128 is minus 128, the one signed value whose negation has nowhere to land.' },
  { kind: 'para', text: 'The wider widths repeat the same sentence with bigger numbers, and saying them aloud is the drill. Sixteen bits: $\\text{TMin} = -32{,}768$, $\\text{TMax} = 32{,}767$, $\\text{UMax} = 65{,}535$, $65{,}536$ patterns - the frame seat 1.1 first met as $2^{16}$. Thirty-two bits: $\\text{TMin} = -2{,}147{,}483{,}648$, $\\text{TMax} = 2{,}147{,}483{,}647$, $\\text{UMax} = 4{,}294{,}967{,}295$, $4{,}294{,}967{,}296$ patterns. What stays invariant while the numbers grow is the point: one zero at the center, one pattern of asymmetry, a wrap at each corner. The width-planning section already leaned on these fences once - the 16-bit audio contract touches $\\text{TMax} = 32{,}767$ exactly and leaves one pattern of room below zero, and the paise ledger measured its headroom against $\\text{TMax}_{32} = 2{,}147{,}483{,}647$. Corners are not decoration; they are the fence every contract is checked against.' },
  { kind: 'para', text: 'The overflow signature earns a second pass too, because it is a test you can run mechanically over every pinned addition in this lesson and get the right verdict each time. The rule: overflow happens exactly when two operands of the same sign produce a result of the other sign - mixed-sign sums sit between their operands and can never leave the range. Run it on the four pinned 8-bit additions. $64 + 64$: two positives, byte $\\text{0x80}$ reads $-128$, a negative - the signature fires. $-128 + -128$: two negatives, byte $\\text{0x00}$ reads $0$, positive - the signature fires. $100 + 27 = 127$: two positives, byte $(01111111)_2$ reads $+127$, positive - the signature stays silent even though the sum sits exactly on $\\text{TMax}$; and $-100 + -27 = -127$: two negatives, byte $(10000001)_2$ reads negative - silent again. Four additions, one mechanical test, four correct verdicts: the signature is a checklist, not an intuition.' },
  { kind: 'para', text: 'On the Computer Organization doorstep the whole lesson compresses into one sentence in the spirit of Bryant and O\'Hallaron: the machine computes bits, and signedness is a reading, not a wire. An assembly-level adder runs the same addition whether its operands were declared signed or unsigned - every byte pattern is simultaneously a two\'s-complement value and an unsigned value, and the register never announces which is meant. The flag pair from the overflow section is what sorts the readings: the **carry flag** answers the unsigned question - did the frame overflow upward past $\\text{UMax}$? - while the **overflow flag** answers the signed question - did same-sign operands produce an other-sign result? A single addition can set one, both, or neither, as $255 + 1$ shows: the unsigned reading wraps with a carry while the signed reading $-1 + 1 = 0$ is a quiet zero, on identical bits. The Illustration below reads one addition twice, exactly as an assembly programmer must.' },
  { kind: 'example', title: 'Illustration 7. Read one addition two ways: $\\text{0xFF} + \\text{0x01} = \\text{0x00}$.', steps: [
    'Take the bits: $(11111111)_2 + (00000001)_2 = (1\\,00000000)_2$ - nine bits, an end carry $1$, and the byte register keeps $(00000000)_2$.',
    'So, the unsigned reading: $255 + 1 = 256$, one past $\\text{UMax} = 255$; the frame wraps to $256 - 256 = 0$, and the carry flag fires.',
    'Now, the signed reading: $(11111111)_2$ is $-1$ ($\\text{0xFF}$, pinned), so the sum is $-1 + 1 = 0$ exactly - mixed-sign addition cannot overflow, and the overflow flag stays silent.',
    'Check that the machine did both at once: one adder, one set of bits $(00000000)_2$, one carry out - the flags merely answer the two contracts\' separate questions.',
    'Hence every pattern is signed and unsigned simultaneously: the addition was one event, the readings were two, and the contract picks.',
  ], answer: 'unsigned: $255 + 1$ wraps to $0$ with carry; signed: $-1 + 1 = 0$ with no overflow - the same bits $(00000000)_2$.' },

  { kind: 'heading', text: 'Second Looks and the Bridge to the Code Seats' },
  { kind: 'para', text: 'Sign extension earns one more look, because its honest subtlety is the contract, not the mechanics. The mechanics are one move - copy the sign bit into every new position - and the pins show it at two scales: $-5$ widens from $(1011)_2$ to $(11111011)_2$, and $-1$ widens from $(11111111)_2 = \\text{0xFF}$ to sixteen ones, $\\text{0xFFFF} = 65{,}535$ - the all-ones word seat 1.6 meets again in its register when it wants $-1$ in sixteen bits. The subtlety is that extension preserves *value*, while seat 1.6\'s register transfer copies *patterns* between registers of the same width, and the two agree only when the widths match or the value is non-negative. Take seat 1.6\'s register byte $(10110101)_2$: read unsigned it is $181$, and widening it unsigned just pads zeros - $(0000000010110101)_2$, still $181$. Read signed it is $-(256 - 181) = -75$, and widening it signed pads ones - $(1111111110110101)_2$, still $-75$. Same starting byte, two widenings, two different sixteen-bit results, both honest - and the contract, as always, decides.' },
  { kind: 'example', title: 'Illustration 8. A second subtraction variant, the tie: compute $84 - 84$ by two\'s complement and watch the unique zero arrive.', steps: [
    'Take the complement: $2^8 - 84 = 172 = (10101100)_2$ - the same complement byte the no-carry case of $67 - 84$ used.',
    'So, add instead of subtracting: $84 + 172 = 256 = 2^8$ - the sum exactly fills the frame and one more, and an end carry $1$ rises.',
    'Now, obey the case rule: a carry means discard - the byte reads $(00000000)_2$, zero, signed positive, with no re-complement step needed.',
    'Check the one-zero guarantee: negating the result - invert, add $1$, discard the carry - returns $(00000000)_2$, so no negative zero lurks for a comparator to trip over.',
    'Hence the tie is the cleanest subtraction of all: one complement, one carry, one zero - and the discarded $2^8$ is exactly the $+2^n$ the method secretly added.',
  ], answer: '$84 - 84 = 0$ via $84 + 172 = 256$, end carry discarded.' },
  { kind: 'para', text: 'One bridge leads out of this lesson and into seat 1.6\'s territory, and it is worth crossing slowly because it shows complement thinking surviving outside pure binary arithmetic. Seat 1.6 will table **BCD** (binary-coded decimal), which spends four bits per decimal digit - $(0000)_2$ through $(1001)_2$ for $0$ through $9$, with the six patterns $(1010)_2$ to $(1111)_2$ left invalid - and an old companion called **excess-3**, formed by adding $(0011)_2$ to each BCD group. The pinned census makes the relationship visible on the digits of $279$: BCD spells 0010 0111 1001, excess-3 spells 0101 1010 1100, and indeed $0010 + 0011 = 0101$, $0111 + 0011 = 1010$, $1001 + 0011 = 1100$ - group by group, one addition per digit. Now the payoff, which is this lesson\'s 9\'s complement in disguise: invert every bit of the excess-3 code for $2$, $(0101)_2 \\to (1010)_2$, and the result is the excess-3 code for $7$; invert the code for $9$, $(1100)_2 \\to (0011)_2$, and the result is the code for $0$. Since $9 - 2 = 7$ and $9 - 9 = 0$, bitwise inversion computes the 9\'s complement digit-wise - the diminished radix complement of this lesson\'s opening, running as one gate per bit with no subtraction anywhere.' },
  { kind: 'callout', tone: 'insight', title: 'The complement idea outlives the binary frame', text: 'Carry the bridge in one breath: the radix complement completed a number to the next power of the base; the diminished complement did it digit-wise with no borrows; excess-3 builds the digit-wise move into the code itself, so a 9\'s complement becomes a bitwise NOT. Early decimal-arithmetic machines chose excess-3 for exactly that reason - subtraction hardware without a subtractor, this lesson\'s economy wearing a decimal costume. Seat 1.6 will table BCD, excess-3, Gray, and ASCII side by side, and when it does, read the code table the way this lesson taught you to read a complement: ask what each encoding makes cheap. That habit - representations are designs, and designs have prices - is the through-line this chapter has been paying off since the division ladder.' },
]


// part-dld14-c.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 7-8 + quiz + exercises of lesson 1.4 'Floating-Point: the
// Fraction and the Exponent'.

function cf14ExEncodeSvg(): string {
  const W = 620, H = 150
  const groups: [string, string, string, string][] = [
    ['s', '0', '#2563eb', 'sign'],
    ['e (8 bits)', '01111111', '#7c3aed', '127 = 2⁷ + 0 -> value 1.0 = 1.f x 2⁰'],
    ['f (23 bits)', '00000000000000000000000', '#059669', 'all zero: fraction = 1.0 exactly'],
  ]
  const y0 = 30, rh = 36
  const rows = groups.map(([label, bits, color, note], i) => {
    const y = y0 + i * rh
    const cells = bits.split('').map((b, j) =>
      `<rect x="${110 + j * 19}" y="${y}" width="16" height="24" rx="2" fill="${color}" fill-opacity="0.13" stroke="${color}" stroke-opacity="0.8"/>` +
      `<text x="${118 + j * 19}" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${b}</text>`
    ).join('')
    return `<text x="100" y="${y + 17}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">${label}</text>` + cells +
      `<text x="${110 + bits.length * 19 + 10}" y="${y + 17}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">${note}</text>`
  }).join('')
  const hexline = `<text x="110" y="${y0 + 3 * rh + 4}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">packed: 0x3F800000 = 1.0 exactly</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The encoding of 1.0: sign 0, exponent 01111111, fraction all zeros, hex 3F800000">` + rows + hexline + `</svg>`
}

function cf14ExEpsilonSvg(): string {
  const W = 620, H = 160
  const y = 80
  const axis = `<line x1="80" y1="${y}" x2="540" y2="${y}" stroke="#1e293b" stroke-width="1.5"/>`
  const x1 = 120, x2 = 420, x3 = 480
  const mark = (x: number, label: string, color: string, dy = 0) =>
    `<line x1="${x}" y1="${y - 10 + dy}" x2="${x}" y2="${y + 10 + dy}" stroke="${color}" stroke-width="2"/>` +
    `<text x="${x}" y="${y + 26 + dy}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="${color}">${label}</text>`
  const gap = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#d97706" stroke-width="3" stroke-opacity="0.45"/>` +
    `<text x="${(x1 + x2) / 2}" y="${y - 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706">one ulp = 2⁻²³ = 1.1920929e-07 (near 1.0)</text>`
  const lost = `<circle cx="${x3}" cy="${y}" r="5" fill="#94a3b8"/>` +
    `<text x="${x3}" y="${y - 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">1.0 + eps/2 -> rounds to 1.0</text>`
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Machine epsilon near 1.0: 1.0 plus one epsilon is representable, 1.0 plus half epsilon rounds back to 1.0">` +
    axis + mark(x1, '1.0', '#059669') + mark(x2, '1.0 + eps', '#2563eb') + gap + lost + `</svg>`
}

export const blocks14c: Block[] = [
  { kind: 'heading', text: 'Integers in Floats: the Exactness Ceilings' },
  { kind: 'para', text: 'The fraction\'s 24 significant bits price one more ceiling, and it is the one that surprises working programmers: a single can represent *every integer* up to $2^{24} = 16{,}777{,}216$ - and not the one after. The integer $16{,}777{,}217$ needs 25 significant bits; the nearest singles are $2^{24}$ below and $2^{24} + 2$ above, so the stored value rounds down to $16{,}777{,}216$ and the +1 vanishes. Double precision, with 53 significant bits, carries every integer exactly up to $2^{53} = 9{,}007{,}199{,}254{,}740{,}992$ - a ceiling so high that most code never meets it, and JavaScript\'s numbers (which are doubles) live under it, which is why $2^{53} + 1$ is famously not what it claims to be there.' },
  { kind: 'example', title: 'Illustration 5. Test the single-precision ceiling at the boundary.', steps: [
    'Take $2^{24} = 16{,}777{,}216$: its binary is a 1 followed by 24 zeros - 25 bits total, but as a significand it is $1.0 \\times 2^{24}$: exactly 1 significant bit plus 23 zeros. Representable exactly.',
    'Now, $16{,}777{,}217 = 2^{24} + 1$: as a significand it is $1.000000000000000000000001_2 \\times 2^{24}$ - 25 significant bits, one more than the format holds.',
    'So, the format rounds to nearest: the candidates are $2^{24}$ (distance 1) and $2^{24} + 2$ (distance 1) - a tie - and the tie breaks to even, storing $16{,}777{,}216$.',
    'Check: the float32 readback of 16777217 is 16,777,216 - the +1 never made it.',
    'Hence the single-precision integer ceiling is $2^{24} = 16{,}777{,}216$ (inclusive) and the double ceiling $2^{53} = 9{,}007{,}199{,}254{,}740{,}992$ - both are exactness ceilings, not magnitude ceilings.',
  ] },
  { kind: 'para', text: 'Distinguish the two ceilings carefully, because they are different questions. The *magnitude* ceiling (largest value) is about the exponent field: $3.4 \\times 10^{38}$ single. The *exactness* ceiling is about the fraction width: $2^{24}$ single. A counter can happily hold $10^{20}$ in a float and still be wrong by thousands at that magnitude, because the ulp at $10^{20}$ is $2^{67 - 23}$ - huge. The rule: floats are for measurements, integers are for counting, and the crossover between them is exactly $2^{24}$ (single) and $2^{53}$ (double).' },

  { kind: 'heading', text: 'The Doorstep' },
  { kind: 'para', text: 'This lesson ends where the shelf\'s next books begin. **Computer Organization and Architecture** grows today\'s format into silicon: the floating-point unit\'s adder pipelines, the guard and rounding machinery inside real ALUs, and the x87/SSE vector units that execute millions of these encodings per second. **Operating Systems** and the languages books treat the encodings as the ABI\'s currency. **Cryptography**, as noted, refuses floats entirely - its arithmetic is exact modular integers, because a format that rounds is a format that leaks. And the *GATE* syllabus\'s Digital Logic section expects exactly what this lesson drilled: bias arithmetic, normalization, epsilon, and the ceilings. The chapter\'s remaining seats - error detection and correction, binary codes and registers, and the circuits that carry the signals - will keep using today\'s vocabulary: fields, weights, and honest margins.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'GATE\'s floating-point questions are almost always one of four: encode a decimal (bias arithmetic), decode a hex word (read fields), compute the largest/smallest value, or state what $\\epsilon$ means. Every one is answerable from this lesson\'s pinned tables in under a minute - practice the two witnesses until the field extraction is reflex.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The IEEE 754 single splits its 32 bits as:', options: ['1 sign / 7 exponent / 24 fraction', '1 sign / 8 exponent / 23 fraction', '2 sign / 8 exponent / 22 fraction', '1 sign / 12 exponent / 19 fraction'], answer: 1, explain: 'The format spends 1 bit on sign, 8 on the biased exponent (127), and 23 on the fraction - 24 significant bits counting the implicit leading 1. (a) miscounts the bias space (7 bits would only reach 127 unsigned with no room); (c) invents a 2-bit sign; (d) is a made-up split with no bias that works.' },
    { q: 'The exponent field stores $e + 127$. What exponent field does the value $0.15625 = 1.01_2 \\times 2^{-3}$ carry?', options: ['124 = 0x7C', '125 = 0x7D', '130 = 0x82', '127'], answer: 0, explain: 'The exponent is -3, so the field is -3 + 127 = 124 = 01111100 - exactly the pinned bits of 0x3E200000. (b) is the off-by-one slip; (c) adds instead of subtracting; (d) forgets the bias entirely.' },
    { q: 'Bit-exact, what does $0.1 + 0.2$ store as a double, and how does it compare with $0.3$?', options: ['the same bits as 0.3', '0x3FD3333333333334 - one ulp above 0.3\'s 0x3FD3333333333333', '0x3FD3333333333332 - one ulp below', 'it is NaN'], answer: 1, explain: 'The rounded sum lands at 0x3FD3333333333334; the double nearest 0.3 is 0x3FD3333333333333 - adjacent doubles, hence the printed 0.30000000000000004. (a) is the equality myth; (c) gets the direction wrong; (d) - nothing here is not-a-number; the residue is about 5.55e-17.' },
    { q: 'Machine epsilon for single precision is:', options: ['2⁻²⁴, about 5.96e-08', '2⁻²³, about 1.1920929e-07', '2⁻⁵², about 2.22e-16', 'the smallest subnormal 2⁻¹⁴⁹'], answer: 1, explain: 'Epsilon is the step from 1.0 to the next representable single: one unit in the last place of the 24-bit significand = 2⁻²³ (the implicit 1 contributes no step). (a) miscounts the implicit bit; (c) is the double epsilon; (d) is the minimum value, a different edge entirely.' },
    { q: 'Why does a single store 16,777,217 as 16,777,216?', options: ['the value is too large for the exponent field', 'the value needs 25 significant bits but the fraction prices only 24', 'the sign bit overflows', '16,777,217 is prime, so floats round primes'], answer: 1, explain: '2²⁴ + 1 needs 25 significant bits; with only 24, the candidates 2²⁴ and 2²⁴+2 tie in distance and round-to-even stores 2²⁴ = 16,777,216. (a) confuses the exactness ceiling with the magnitude ceiling - the exponent field is fine here; (c) is nonsense; (d) - primality has nothing to do with rounding.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Encode $1.0$ as an IEEE 754 single, field by field, and give the hex.', solution: [
        'Take the normalization: $1.0 = 1.0_2 \\times 2^0$ - significand exactly 1, exponent 0.',
        'So, the sign is 0; the exponent field is $0 + 127 = 127 = (01111111)_2$.',
        'Now, the fraction: $1.0 - 1 = 0$, so all 23 fraction bits are 0.',
        'Check the packing: $0\\,01111111\\,00000000000000000000000$ = nibbles $0011\\,1111\\,1000\\ldots$ = 0x3F800000.',
        'Hence $1.0 = \\text{0x3F800000}$ - the anchor every hex readout of floats is measured against.',
      ], answer: '0x3F800000', figures: [{ caption: 'Field by field: 1.0 packs sign 0, exponent 01111111, fraction zeros into 0x3F800000.', svg: cf14ExEncodeSvg() }] },
      { q: 'Decode the single $\\text{0xBFC00000}$ field by field.', solution: [
        'Take the bits: $\\text{0xBFC00000} = (1011\\,1111\\,1100\\,0000\\,0000\\,0000\\,0000\\,0000)_2$ - sign 1, exponent field $(01111111)_2 = 127$, fraction $(10000000000000000000000)_2 = 0.5$.',
        'So, the exponent value is $127 - 127 = 0$, and the significand is $1 + 0.5 = 1.5$.',
        'Now, assemble: $(-1)^1 \\times 1.5 \\times 2^0 = -1.5$.',
        'Check against the pinned table: $-1.5$ is exactly the $\\text{0xBFC00000}$ witness, and $-1.0$\'s distinct pattern $\\text{0xBF800000}$ (fraction all zeros) confirms the two differ by one ulp at this magnitude - read the fraction too, never assume zeros.',
        'Hence $\\text{0xBFC00000}$ decodes to $-1.5$ - the pinned witness, field-extracted honestly.',
      ], answer: '-1.5' },
      { q: 'State the smallest positive normalized single and the smallest positive single at all, and explain the fifteen powers of two between them.', solution: [
        'Take the normal floor: exponent field 1, so value $1.0 \\times 2^{-126} = 1.1754944 \\times 10^{-38}$.',
        'Now, the subnormal territory: exponent field 0 drops the implicit 1, so the fraction $0.00000000000000000000001_2$ gives $2^{-23} \\times 2^{-126} = 2^{-149} = 1.4012985 \\times 10^{-45}$.',
        'So, the gap: $-126$ to $-149$ is 23 powers of two in the fraction, plus the significand\'s shift - fifteen rungs below the floor the normals cannot reach.',
        'Check the design intent: subnormals make underflow gradual (gradual underflow) and keep $x - y = 0$ only when $x = y$ exactly.',
        'Hence min normal $2^{-126} \\approx 1.1754944 \\times 10^{-38}$; min subnormal $2^{-149} \\approx 1.4012985 \\times 10^{-45}$ - the format fades, it does not cliff.',
      ], answer: '2⁻¹²⁶ then 2⁻¹⁴⁹' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute $1.0 + \\varepsilon$ and $1.0 + \\varepsilon/2$ on singles and state what each stores.', solution: [
        'Take $\\varepsilon = 2^{-23} \\approx 1.1920929 \\times 10^{-7}$: the next single after 1.0 is $1 + 2^{-23}$ - representable exactly (it IS the ulp).',
        'Now, $1.0 + \\varepsilon/2 = 1 + 2^{-24}$: needs 25 significant bits - between the singles $1.0$ and $1 + 2^{-23}$, exactly at the midpoint.',
        'So, the tie rounds to even: the neighbour $1.0$ has the even significand, so the store is $1.0$ flat.',
        'Check: $\\text{1.0} + \\text{1.0} - \\text{1.0} = 0$ in single arithmetic for $\\varepsilon/2$ - the first honest lie, met deliberately.',
        'Hence $1.0 + \\varepsilon$ stores $1 + 2^{-23}$; $1.0 + \\varepsilon/2$ stores $1.0$ - epsilon names the last step the format honestly takes.',
      ], answer: '1+eps stores; 1+eps/2 rounds to 1.0', figures: [{ caption: 'Epsilon on the number line: 1.0 plus one ulp is representable; half an ulp ties and rounds back to 1.0.', svg: cf14ExEpsilonSvg() }] },
      { q: 'Encode $-110.75$ as a single, walking every step, and give the hex.', solution: [
        'Take the integer part: $110 = (1101110)_2$ (ladder: $110 \\div 2 = 55$ r 0, $55 \\div 2 = 27$ r 1, $27 \\div 2 = 13$ r 1, $13 \\div 2 = 6$ r 1, $6 \\div 2 = 3$ r 0, $3 \\div 2 = 1$ r 1, $1 \\div 2 = 0$ r 1).',
        'Now, the fraction: $0.75 = (0.11)_2$ exactly ($0.75 \\times 2 = 1.5$ take 1; $0.5 \\times 2 = 1.0$ take 1).',
        'So, $110.75 = (1101110.11)_2$; normalize: $1.10111011_2 \\times 2^6$.',
        'Check the fields: sign 1; exponent field $6 + 127 = 133 = (10000101)_2$; fraction $10111011000000000000000$ (23 bits).',
        'Hence the packing $1\\,10000101\\,10111011000\\ldots$ = $\\text{0xC2DD8000}$ - the pinned second witness, field-extractable in reverse.',
      ], answer: '0xC2DD8000' },
      { q: 'A loop accumulates $0.1$ a thousand times in doubles and compares with $100$. What residue should it expect, and what is the honest fix?', solution: [
        'Take the seed: each stored $0.1$ errs upward by about $5.55 \\times 10^{-18}$ (the double $\\text{0x3FB999999999999A}$).',
        'So, a thousand additions carry a residue of order $1000 \\times 5.55 \\times 10^{-18} \\approx 5.55 \\times 10^{-15}$, plus one more ulp per add\'s rounding - order $10^{-14}$, not zero.',
        'Now, the comparison $\\text{sum} = 100$ fails: the honest test is $|\\text{sum} - 100| < \\tau$ with a defensible tolerance (say $10^{-12}$).',
        'Check the fix\'s root: count in integers (a thousand iterations is exact), or sum $1/10$ as a rational, or use integer minor units as the money discipline does.',
        'Hence expect a residue of order $10^{-14}$, never zero - and the fix is integer counting or a stated tolerance, never equality on floats.',
      ], answer: 'residue of order 1e-14; test against a tolerance' },
    ] },
  ] },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-b1): enrichment appended after the quiz and
  // exercises blocks, per the part-dld11-c.ts canonical precedent. Pure
  // append — no existing block touched. PIN LAW: every number below is in
  // pins-dld1.txt (seat 1.4 block, plus the seat 1.2 and seat 1.6 cross-
  // references it cites) or a one-step derivation from those pins, stated
  // in prose. No figures, no SVG, no new quiz/exercise items, no markdown.
  // -------------------------------------------------------------------------

  { kind: 'heading', text: 'The Residue Under the Microscope: 0.1 + 0.2 Digit by Digit' },
  {
    kind: 'para',
    text: 'The witness deserves a digit-by-digit reading, because every digit of its hex tells one piece of the story. Start from the seed pinned in seat 1.2: $(0.1)_{10} = (0.000110011\\ldots)_2$, period 0011, never terminating. Normalizing slides the point four places left, so the significand is $1.100110011\\ldots_2 \\times 2^{-4}$ and the repeating group turns from 0011 into 1001 — the hex digit 9, repeating forever. The stored double $\\text{0x3FB999999999999A}$ shows exactly that: its leading three hex digits $\\text{3FB}$ pack sign $0$ and exponent field $(01111111011)_2 = 1019 = 1023 + (-4)$ — the bias arithmetic read aloud, matching the four-place slide — and its fraction field is thirteen nibbles: twelve 9s and a final A. The A is the rounding made visible. Fifty-two fraction bits hold thirteen whole periods of the four-bit cycle, so the dropped tail is exactly $0.6$ of an ulp — the ulp (unit in the last place) being the spacing between adjacent representable values at a given magnitude — and $0.6$ exceeds half, so round-to-nearest adds one to the last bit: $1001 + 1 = 1010$, hex $9 + 1 = A$. The stored 0.1 errs upward, on purpose.',
  },
  {
    kind: 'para',
    text: 'Now $0.2$\'s word, $\\text{0x3FC999999999999A}$, and the pattern repeats with one field moved. The pinned seed $(0.2)_{10} = (0.001100110011\\ldots)_2$ normalizes to the same significand, $1.100110011\\ldots_2$, one octave up — one factor of two in the exponent: exponent field $1020 = 1023 + (-3)$, fraction field identical — twelve 9s and an A. Doubling a floating-point number is therefore a pure exponent-field move: $\\text{0x3FB}\\ldots$ becomes $\\text{0x3FC}\\ldots$ with the fraction untouched — the anchor ladder\'s delta reflex, exercised in the exponent field this time instead of the fraction. One consequence is worth saying plainly: the two stored witnesses differ by exactly one octave, so the stored 0.2 is bit-exactly twice the stored 0.1, and it carries exactly twice the upward error into the bargain.',
  },
  {
    kind: 'para',
    text: 'The adder does its three-step work — align the exponents, add the significands, round once — and the sum reads $\\text{0x3FD3333333333334}$: exponent field $1021 = 1023 + (-2)$, one octave above its taller operand, and a fraction field of thirteen nibbles that are almost all 3s. Those 3s are the pinned seed sprouting again: $0.3 = 1.0011001100\\ldots_2 \\times 2^{-2}$, and $0011_2$ is the hex digit 3 repeating. The decisive detail hides in the exact arithmetic. The exact sum of the two stored doubles is not near the middle of the two neighbouring doubles — it is exactly the middle: precisely halfway between $\\text{0x3FD3333333333333}$ and $\\text{0x3FD3333333333334}$, half an ulp from each. Illustration 7\'s taxonomy names this case a tie, and the tie rule breaks it to the even last bit: $\\ldots 0011$ ends in $1$ (odd), $\\ldots 0100$ ends in $0$ (even), so the sum stores $\\ldots 34$. Meanwhile $0.3$ itself, rounded from an infinite expansion whose dropped tail is only $0.2$ of an ulp — below half, nearest wins outright — truncates to $\\ldots 33$. Two roundings, opposite fates, one nibble apart.',
  },
  {
    kind: 'para',
    text: 'The pinned residue now reads honestly. The pin says $0.1 + 0.2 - 0.3 = 0.00000000000000006$, and the ulp vocabulary says what that string is: at $0.3$\'s magnitude the double\'s spacing between adjacent values is $2^{-2} \\times 2^{-52} = 2^{-54} \\approx 5.55 \\times 10^{-17}$, and printed to one significant digit that is $0.00000000000000006$. The residue is one ulp exactly — the distance the tie rule stepped the sum away from the double nearest $0.3$. Nothing was lost in the addition and nothing is broken in the arithmetic: the exact sum of two finite stored values landed on a midpoint, an evenness rule chose a side, and the printed residue is that choice wearing decimal clothes.',
  },
  {
    kind: 'para',
    text: 'This is seat 1.2\'s check-back honesty, upgraded to a currency. The conversion ladder there came with checks attached: the pinned reading $(0.4)_{10} = (0.011001100110)_2$ repeating was accepted only because the remainder after twelve places came back $2/5$, proving the pattern instead of trusting it. The ulp makes that discipline quantitative. Round-to-nearest bounds every stored value\'s error at half an ulp, so the question "how wrong can this be?" always has an answer in ulps at any magnitude — at $0.3$\'s octave, half of $2^{-54}$. Accumulation is where the answers start to matter: a thousand stored 0.1s summed in doubles carry a residue of order $10^{-14}$, never zero, which is why the honest comparison tests the difference against a stated tolerance rather than testing for equality. Seat 1.2 priced honesty in remainders; this seat prices it in ulps — the same habit, a finer ruler.',
  },
  {
    kind: 'example',
    title: 'Illustration 8. Prove the 0.1 + 0.2 sum is a perfect tie, then let evenness break it.',
    steps: [
      'Take the two stored words bit-exact: $\\text{0x3FB999999999999A}$ with exponent field $1019 = 1023 + (-4)$, and $\\text{0x3FC999999999999A}$ with field $1020 = 1023 + (-3)$ — the second is the first doubled: same fraction, one octave up.',
      'Now, the exact sum: adding the significands at the common octave $E = -2$ (field 1021) produces a value needing one bit more than the fraction holds, and the excess is exactly half an ulp — the sum sits precisely midway between $\\text{0x3FD3333333333333}$ and $\\text{0x3FD3333333333334}$.',
      'So, classify with Illustration 7\'s reflex: a perfect tie, neither neighbour nearer — the tie rule must decide.',
      'Check the last bits: $\\text{0x3FD3333333333333}$ ends $\\ldots 0011$ (odd); $\\text{0x3FD3333333333334}$ ends $\\ldots 0100$ (even); ties-to-even stores $\\text{0x3FD3333333333334}$ — the pinned sum word.',
      'Hence the residue: $\\ldots 34$ minus $\\ldots 33$ is one ulp, $2^{-54} \\approx 5.55 \\times 10^{-17}$ at this octave, and the pinned $0.1 + 0.2 - 0.3 = 0.00000000000000006$ is that ulp printed in decimal — the most famous float in computing is the tie case wearing hex.',
    ],
    answer: 'the exact sum is the exact midpoint; ties-to-even stores 0x3FD3333333333334 (even last bit), one ulp above 0x3FD3333333333333',
  },

  { kind: 'heading', text: 'The Granularity Ruler, the Ceilings, and the Graceful Floor' },
  {
    kind: 'para',
    text: 'Machine epsilon earns its keep as a granularity ruler once it is read at every scale, not only at $1.0$. The pinned values — $\\varepsilon_{\\text{single}} = 2^{-23} \\approx 1.1920929 \\times 10^{-7}$ and $\\varepsilon_{\\text{double}} = 2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}$ — are the tick spacings — the ulp — at magnitude $1.0$, and the exponent field stretches or shrinks the ruler octave by octave: at a magnitude in $[2^{E}, 2^{E+1})$ the double\'s tick is $2^{E} \\times 2^{-52}$. At $0.3$\'s octave, $E = -2$, that is $2^{-54}$ — the residue\'s own size, recovered from the ruler in one step. At each doubling of magnitude the absolute tick doubles too. What stays constant is the relative step — roughly $2^{-52}$ of wherever you are — and that constancy is precisely what epsilon prices: about sixteen honest relative digits for a double, about seven for a single, everywhere on the range.',
  },
  {
    kind: 'para',
    text: 'Run the ruler upward and it collides with the integers — the exactness ceiling mechanism in one sentence. The tick exceeds $1$ exactly when the octave reaches the significand width: a single at $E = 24$ ticks by $2^{24} \\times 2^{-23} = 2$, a double at $E = 53$ ticks by $2^{53} \\times 2^{-52} = 2$. Below those octaves every integer lands on the grid; above them, consecutive integers need more precision than the fraction holds. Hence the pinned facts: the single represents every integer up to $2^{24} = 16{,}777{,}216$ and stores $16{,}777{,}217$ as $16{,}777{,}216$; the double represents every integer up to $2^{53} = 9{,}007{,}199{,}254{,}740{,}992$ — and $2^{53}$ itself is $1.0 \\times 2^{53}$, one significant bit with a zero fraction — while $2^{53} + 1$ is the first integer it cannot hold. The seat\'s witnesses never met these cliffs: $-110.75$ needed only eight fraction bits by its pinned normalization, and its integer part sits far below $2^{24}$ — inside every ceiling at once, which is why both witnesses encode exactly.',
  },
  {
    kind: 'para',
    text: 'Run the ruler downward and it meets the other edge: the exponent field cannot go below its reserved $0$, so the tick cannot shrink forever. There the format drops the implicit leading 1 and lets the fraction itself be the significand — the subnormals of the edges section — trading precision for reach. The pinned floor values: smallest normal $2^{-126} = 1.1754944 \\times 10^{-38}$, smallest subnormal $2^{-149} = 1.4012985 \\times 10^{-45}$, and one step connects them: $2^{-149} = 2^{-126} \\times 2^{-23}$, the normal floor scaled by the fraction\'s own width. At the floor the ruler stops: adjacent subnormals differ by exactly $2^{-149}$, the finest division the format can ever take. That is the graceful floor — the format fades toward zero, its steps shrinking until the floor freezes them, instead of cliff-dropping from the normal range to nothing, and equality keeps its meaning: two values differ by zero only when they are identical.',
  },
  {
    kind: 'para',
    text: 'The bias arithmetic deserves one final read-aloud across every pinned exponent the seat carries, because seven read-alouds make the reflex permanent. Singles first: $1.0$ stores field $127 = 127 + 0$ (bits $001111111\\ldots$, hex $\\text{0x3F800000}$); $0.15625$ stores $124 = 127 + (-3)$, the pinned $\\text{0x7C}$; $-110.75$ stores $133 = 127 + 6$. The decode drill runs it backwards: $\\text{0x3E100000}$ opens with field $(01111100)_2 = 124$, so $E = -3$, and its fraction $001$ rebuilds $1.125 \\times 2^{-3} = 0.140625$ — the pinned decode, rebuilt from fields. Doubles repeat the craft with bias 1023: the stored $0.1$ reads field $1019 = 1023 + (-4)$, the stored $0.2$ reads $1020 = 1023 + (-3)$, and both the sum and the stored $0.3$ read $1021 = 1023 + (-2)$. Field minus bias is the true exponent, seven for seven — and the field ladder $124 \\to 127 \\to 133$ climbs exactly as the true exponent climbs $-3 \\to 0 \\to 6$.',
  },
  {
    kind: 'para',
    text: 'The field layout is also a preview of a shelf this course has not reached yet, because packing unequal fields into one word is the Computer Organization book\'s native craft. Seat 1.6 will pack four ASCII bytes into one 32-bit register, spelling $\\text{CODE} = \\text{0x434F4445}$, each byte read by place value at its own width: $\\text{0x43} = 67$ (the character C), $\\text{0x4F} = 79$ (O), $\\text{0x44} = 68$ (D), $\\text{0x45} = 69$ (E) — all pinned. IEEE 754 is the same craft with unequal widths: one sign bit, eight exponent bits, twenty-three fraction bits in a single — eleven and fifty-two in a double — each field with an agreed position, weight, and reading rule, the fraction\'s places running $2^{-1}$ down to $2^{-23}$. And the packed word travels as an uninterpreted pattern: seat 1.6\'s register copy — $10110101 = 181$ moved to a second register bit for bit — is exactly how a floating-point unit hands a packed value along without decoding it. Instruction encodings on that shelf generalize the trick — opcode, register numbers, immediates, all packed fields in one word — and fields-before-values, this seat\'s reading habit, is the shelf\'s first tool.',
  },
  {
    kind: 'para',
    text: 'So the format makes three confessions in exchange for its reach, and the lesson has now audited all three. Every stored value errs by at most half an ulp — the residue proved the bound is real money, a full ulp spent by a tie rule. The ulps outgrow the integers at named ceilings, $2^{24}$ for a single and $2^{53}$ for a double, and counting past them is integer work. And the ulps freeze rather than vanish at the subnormal floor $2^{-149}$, where the format fades out gracefully. None of the three is a bug; each is the priced consequence of packing an infinite number line into thirty-two or sixty-four bits of fields. Carry the vocabulary forward — ulp, epsilon, ceiling, floor, bias — into seat 1.5\'s codes and seat 1.6\'s registers, where patterns keep their meanings only when the fields are read honestly.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The ruler, the ceiling, the floor',
    text: 'Collect the granularity story in one breath. Machine epsilon is the tick at $1.0$: $2^{-23} \\approx 1.1920929 \\times 10^{-7}$ for a single, $2^{-52} \\approx 2.2204460492503131 \\times 10^{-16}$ for a double — and each octave of magnitude doubles the absolute tick while the relative tick stays put. The tick outgrows the integers at $2^{24} = 16{,}777{,}216$ (single) and $2^{53} = 9{,}007{,}199{,}254{,}740{,}992$ (double) — the exactness ceilings. At the bottom the tick freezes at $2^{-149} = 1.4012985 \\times 10^{-45}$ — the graceful floor, where subnormals fade instead of cliff-dropping. In between, every stored value errs by at most half a tick, which is why $0.1 + 0.2 - 0.3 = 0.00000000000000006$ is one tick, not a mystery. The whole apparatus is a packed register — fields, widths, weights — and reading fields before values is the habit the Computer Organization shelf will spend for years.',
  },
]


// part-dld15-c.ts — CS RUN 17 swarm, seat 1.5, chunk-c: sections 6-8 (The
// Syndrome / Sphere-Packing / Reliability Math and the Doorstep) plus the
// quiz and exercises of lesson 1.5 'Error Detection and Correction: Parity,
// Hamming'. Solution-figure builders cf15SyndromeSvg, cf15CodewordGridSvg
// and cf15SpherePackSvg are defined in part-dld15-a.ts and referenced by name.

export const blocks15c: Block[] = [
  { kind: 'heading', text: 'The Syndrome: Locating the Error' },
  { kind: 'para', text: 'Section 5 built the code; this section makes it *usable*. A receiver never compares the arrived word against all sixteen codewords - it recomputes the three parity circles (circle 1: positions 1, 3, 5, 7; circle 2: positions 2, 3, 6, 7; circle 4: positions 4, 5, 6, 7) and stacks the results into one 3-bit number, the **syndrome**. If every circle sums even, the syndrome is 0; each broken circle sets one bit. The payoff for seating parity at positions 1, 2, 4 - the powers of two - is that this number is the *address of the wrong bit*.' },
  { kind: 'para', text: 'The law behind the walk: **an error at position $i$ gives syndrome exactly $i$**. Each position\'s circle memberships spell out its own binary name - position 6 is $110_2$, inside circles 2 and 4 and outside circle 1 - so a flip there breaks exactly those two checks. The pinned witnesses confirm the law end to end.' },
  { kind: 'list', items: [
    'flip at position 1 - syndrome $001_2 = 1$ (circle 1 alone breaks)',
    'flip at position 3 - syndrome $011_2 = 3$ (circles 1 and 2 break)',
    'flip at position 6 - syndrome $110_2 = 6$ (circles 2 and 4 break)',
  ] },
  { kind: 'equation', latex: 's_1 = b_1 \\oplus b_3 \\oplus b_5 \\oplus b_7, \\qquad s_2 = b_2 \\oplus b_3 \\oplus b_6 \\oplus b_7, \\qquad s_4 = b_4 \\oplus b_5 \\oplus b_6 \\oplus b_7', note: 'the syndrome read-off is $4 s_4 + 2 s_2 + s_1$ - an address, not an alarm' },
  { kind: 'example', title: 'Illustration 2. Walk a corrupted word back to its data.', steps: [
    'Take the received word $1101011$ - a single flip in flight of the pinned codeword $1101001$ (data $0001$, $=105$).',
    'So, recompute the circles: $s_1 = 1 \\oplus 0 \\oplus 0 \\oplus 1 = 0$; $s_2 = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$; $s_4 = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$ (covers 1,3,5,7; 2,3,6,7; 4,5,6,7).',
    'Now, the syndrome is $4 s_4 + 2 s_2 + s_1 = 110_2 = 6$ - it names position 6, exactly the pinned law.',
    'Check the address: flipping position 6 returns $1101001$ - the pinned codeword, all circles even again.',
    'Hence the corrected word is $1101001$ and the delivered data, read at positions 3, 5, 6, 7, is $0001$ - three XORs and one flip.',
  ], answer: 'syndrome $110_2 = 6$; corrected $1101001$; data $0001$' },
  { kind: 'para', text: 'One caveat keeps the walk honest. Syndrome 0 certifies the word only against *single* flips: two flips give the syndrome $i \\oplus j$ - a third position\'s address - and the walk will confidently "repair" the wrong bit, while three flips can even read clean. The escape is a fourth check bit - SEC-DED at $d = 4$ - which is where the doorstep lands.' },

  { kind: 'heading', text: 'Sphere-Packing: the Price List' },
  { kind: 'para', text: 'Correction is not free: every parity bit is a bit that does not carry data. A received word has $n + 1$ states that matter - clean, or wrong at any one of $n$ positions - and the decoder must tell them all apart. With $p$ parity bits there are $2^p$ syndromes, so single-error correction demands $2^p \\ge n + 1$ - the same claim as packing the codewords\' radius-1 spheres ($1 + n$ words each) disjointly into the $2^n$-word space.' },
  { kind: 'equation', latex: '2^p \\ge n + 1 \\quad\\Longleftrightarrow\\quad k \\le n - \\log_2(n+1)', note: '$p$ parity bits, $k$ data bits, $n = k + p$: the price list\'s law' },
  { kind: 'table', caption: 'The sphere-packing price list (pinned): parity p is the smallest count with 2ᵖ at least n + 1; k = n - p rides as data.', head: ['word width n', 'parity bits p', 'data bits k', 'reading'], rows: [
    ['4', '3', '1', 'Hamming(4,1) padded'],
    ['7', '3', '4', 'Hamming(7,4) legal'],
    ['8', '4', '4', 'Hamming(8,4) padded'],
    ['12', '4', '8', 'Hamming(12,8) padded'],
    ['15', '4', '11', 'Hamming(15,11) legal'],
  ] },
  { kind: 'para', text: 'Read the table as two kinds of rows. When $n + 1$ is exactly a power of two - $8 = 2^3$ at $n = 7$, $16 = 2^4$ at $n = 15$ - every syndrome is spent and the code is *perfect*: the legal Hamming rows. Otherwise $p$ rounds *up*: $n = 4$ ($5$ between $2^2$ and $2^3$), $n = 8$ ($9$ just misses $8$) and $n = 12$ ($13$ needs 4 bits) ride padded - carrying syndromes no single error ever produces.' },
  { kind: 'para', text: 'The $n = 7$ row answers the design question directly: why is 3 the minimum for 4 data bits? Try $p = 2$: then $n = 6$ and $2^2 = 4 \\ge 7$ is false - four syndromes for seven outcomes. Try $p = 3$: then $n = 7$ and $2^3 = 8 \\ge 8$ - met exactly, nothing left over. Section 5\'s code therefore sits precisely on the bound: sixteen spheres of $1 + 7 = 8$ words tile all $16 \\times 8 = 128$ words of the space.' },

  { kind: 'heading', text: 'Reliability Math and the Doorstep' },
  { kind: 'para', text: 'Structure protects a physical channel, so the final price is paid in probability. The **bit error rate** (BER) $p$ is the chance any one bit flips in flight - seat 1.1 priced that risk per bit; a *word* fails if any of its bits does. At $p = 10^{-3}$, the raw 7-bit word error is $0.006979$ - about one word in 143.' },
  { kind: 'derivation', title: 'From per-bit risk to word risk', statement: 'Let $p = 10^{-3}$ per bit, flips independent, and ask what the code changes at the word level.', steps: [
    { label: 'The safe class', formula: '(1-p)^7 + 7p(1-p)^6', explanation: 'no bit wrong, or exactly one - the two classes Hamming(7,4) repairs' },
    { label: 'Evaluate it', formula: 'P(\\le 1\\ \\text{wrong}) = 0.999979', explanation: 'the safe class covers all but a whisker of the words' },
    { label: 'The residual', formula: 'P(2+\\ \\text{wrong}) = 2.093 \\times 10^{-5}', explanation: 'the complement - the class the code cannot rescue' },
    { label: 'The raw baseline', formula: 'P(\\text{word wrong}) = 0.006979', explanation: 'without the code, any single flip fails the word' },
  ], result: 'The code buys roughly $333\\times$: raw $0.006979$ falls to corrected residual $2.093 \\times 10^{-5}$.' },
  { kind: 'formula', name: 'Word reliability under single-error correction', latex: 'P(\\le 1\\ \\text{wrong}) = (1-p)^n + n\\,p\\,(1-p)^{n-1}', note: 'at $p = 10^{-3}$, $n = 7$: safe $0.999979$, residual $2.093 \\times 10^{-5}$, raw $0.006979$ - roughly $333\\times$ bought' },
  { kind: 'para', text: 'The doorstep belongs to two shelves. **Computer Organization and Architecture** grows this onto memory: real ECC DIMMs guard 64-bit words with SEC-DED check bits - the distance-4 capability of section 4 - so a stray flip is repaired invisibly and a double is flagged. **Computer Networks** swaps the goal: a CRC detects with overwhelming probability at a fraction of the overhead, because a link can afford to retransmit rather than repair. Both inherit the honesty above - a priced residual, never a promise of zero.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'GATE\'s error-correction questions come in three shapes: decode by the syndrome, size parity with $2^p \\ge n + 1$, or price a code with the BER arithmetic - all answerable from this lesson\'s pinned tables in under a minute.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A single flip hits a Hamming(7,4) word at position 6. What does the receiver read, and do?', options: ['syndrome $001_2 = 1$: flip position 1', 'syndrome $011_2 = 3$: flip position 3', 'syndrome $100_2 = 4$: flip position 4', 'syndrome $101_2 = 5$: flip position 5', 'syndrome $110_2 = 6$: flip position 6'], answer: 4, explain: 'Position 6 is $110_2$ - inside circles 2 and 4, outside circle 1 - so exactly those checks break and the read-off is $110_2 = 6$: the pinned witness. (a)-(d) are the position-1, 3, 4 and 5 patterns; each names a different address, and only the pattern that actually broke points at the right bit.' },
    { q: 'All three parity circles of a received 7-bit word check even. What follows, under the single-flip model?', options: ['the syndrome is 0 and the word is a legal codeword - accept it', 'at least two flips must have occurred', 'all 128 seven-bit words pass, so the check says nothing', 'the receiver must still flip one bit to be safe', 'the data bits broke but the parity bits survived'], answer: 0, explain: 'Zero flips leaves every circle even - and with only 16 of 128 words legal, passing all three circles is a real certificate. (b) is backwards: two distinct flips break at least one circle ($i \\oplus j \\ne 0$); (c) is the census confusion - 112 words fail; (d) would corrupt a good word; (e) confuses roles - the circles read all seven positions alike.' },
    { q: 'Why does an 8-bit word need 4 parity bits when a 7-bit word needs only 3?', options: ['because powers of two demand even parity counts', 'because 8 data bits would need 8 checks', 'because 9 outcomes - clean plus 8 error positions - exceed the 8 syndromes 3 bits provide', 'because Hamming codes only exist for widths 7 and 15', 'because one bit must be an overall parity'], answer: 2, explain: 'The bound is $2^p \\ge n + 1$: at $n = 8$ there are 9 outcomes and $2^3 = 8$ syndromes fall one short, so $p = 4$. (a) is numerology - the count decides, not the width\'s squareness; (b) miscounts - checks are indexed by syndrome bits, not per data bit; (d) is falsified by the padded rows themselves; (e) misreads the design - the fourth bit is a real circle covering position 8.' },
    { q: 'In the price list, the $n = 15$ row is legal and the $n = 12$ row padded. What distinguishes them?', options: ['padded rows cannot correct single errors', 'at $n = 15$, $n + 1 = 16 = 2^4$ exactly - all 16 syndromes spent; at $n = 12$, 3 of 16 idle', 'legality is granted by the designer, not arithmetic', '15 being odd spares a parity bit', 'the padded row spends idle syndromes on double-error detection'], answer: 1, explain: 'Perfect fit is the distinction: $16 = 2^4$ covers 15 error positions plus clean with none idle, while $n = 12$ needs only 13 of its 16. (a) is false - padded codes still correct every single error; (c) is false - legality is pure arithmetic; (d) is false - both widths need $p = 4$; (e) is false - idle syndromes are simply never produced by a single flip; double detection is the separate $d = 4$ upgrade.' },
    { q: 'At BER $p = 10^{-3}$, what does Hamming(7,4) change for a 7-bit word?', options: ['it drives the word error probability to zero', 'it improves the word error from 0.999979 to 2.093e-05', 'it leaves 0.006979 untouched but flags every bad word', 'it cuts raw 0.006979 to a residual 2.093e-05 - roughly 333x fewer wrong words', 'it improves each bit from $10^{-3}$ to $10^{-9}$'], answer: 3, explain: 'Raw $0.006979$ becomes residual $2.093 \\times 10^{-5}$ because the $\\le 1$-wrong class ($0.999979$) is repaired - a ratio of roughly 333. (a) overclaims - doubles still slip, and three flips can read clean; (b) quotes the good probability as an error rate; (c) describes detection, the CRC\'s job; (e) invents a per-bit improvement - the wire\'s $p$ never changes.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A Hamming(7,4) word arrives as $1000000$. Run the syndrome walk: locate the flip, restore the codeword, name the data.', solution: [
        'Take the layout: parity at 1, 2, 4; data at 3, 5, 6, 7; received $1000000$.',
        'So, the circles: $s_1 = 1 \\oplus 0 \\oplus 0 \\oplus 0 = 1$; $s_2 = 0$; $s_4 = 0$ (covers 1,3,5,7 / 2,3,6,7 / 4,5,6,7).',
        'Now, the syndrome is $001_2 = 1$ - the pinned position-1 witness.',
        'Check: flipping position 1 returns $0000000$, the pinned codeword for data $0000$.',
        'Hence corrected $0000000$, data $0000$ - one broken circle was the whole diagnosis.',
      ], answer: 'syndrome $1$; corrected $0000000$; data $0000$', figures: [{ caption: 'Syndrome walk on 1000000: only circle 1 breaks; the read-off 001 = 1 flips position 1 back to 0000000.', svg: cf15SyndromeSvg() }] },
    ] },
    { level: 'L2', questions: [
      { q: 'From the four pinned codewords $0000000$, $1101001$, $0110011$, $1111111$, confirm the minimum distance is 3 and state the capability it certifies.', solution: [
        'Take the weights: 0; 4 (ones at 1, 2, 4, 7); 4 (at 2, 3, 6, 7); 7.',
        'Now, the pairs: $d(0000000, 1101001) = 4$; $d(0000000, 0110011) = 4$; $d(0000000, 1111111) = 7$; $d(1101001, 0110011) = 4$; $d(1101001, 1111111) = 3$; $d(0110011, 1111111) = 3$.',
        'So, the census minimum is 3, as pinned - the close pairs differ at data 3, 5, 6 (circles cancel pairwise), or at parity 1, 4 plus data 5.',
        'Check the law: $d = 3 \\ge 2(1) + 1$ corrects 1; $d = 3 \\ge 2 + 1$ detects 2.',
        'Hence Hamming(7,4) is single-error-correcting, double-error-detecting - the $d = 3$ rung.',
      ], answer: 'minimum distance 3: corrects 1, detects 2', figures: [{ caption: 'The four pinned codewords: weights 0, 4, 4, 7; the closest pairs sit at distance 3 - the census minimum.', svg: cf15CodewordGridSvg() }] },
      { q: 'Show the counting that forbids guarding 4 data bits with 2 parity bits, and give the minimum that works.', solution: [
        'Take the outcome count: $p = 2$ makes $n = 6$, so $6 + 1 = 7$ outcomes must be distinguishable.',
        'Now, spend the syndromes: $2^2 = 4$ - three outcomes go unnamed, so some single flip is unidentifiable.',
        'So, raise to $p = 3$: $n = 7$ and $2^3 = 8 \\ge 8$ - every outcome named, none idle.',
        'Check the price list: the $n = 7$ row reads exactly 3 parity, 4 data.',
        'Hence 3 is the minimum, and section 5\'s code sits exactly on the bound.',
      ], answer: '$p = 3$ minimum; $2^2 = 4 < 7$ forbids 2' },
    ] },
    { level: 'L3', questions: [
      { q: 'For each price-list row ($n = 4, 7, 8, 12, 15$), compute the wasted syndromes $2^p - (n+1)$, and identify the perfect rows.', solution: [
        'Take each row\'s pool minus demand: $n = 4$: $8 - 5 = 3$; $n = 7$: $8 - 8 = 0$; $n = 8$: $16 - 9 = 7$; $n = 12$: $16 - 13 = 3$; $n = 15$: $16 - 16 = 0$.',
        'So, zero waste happens exactly when $n + 1 = 2^p$: $n = 7$ and $n = 15$.',
        'Now, padding\'s cost: $n = 4$ and $n = 8$ pay an extra parity bit ($9$ just misses $8$); $n = 12$ rides 4 bits with 3 idle.',
        'Check the pattern: perfect rows satisfy $n = 2^p - 1$.',
        'Hence wasted 3, 0, 7, 3, 0 - only Hamming(7,4) and Hamming(15,11) tile their outcome space exactly.',
      ], answer: 'wasted 3, 0, 7, 3, 0; perfect at $n = 7$ and $n = 15$', figures: [{ caption: 'Syndrome pool versus demand: the bars meet exactly at n = 7 and n = 15; the padded rows carry idle syndromes.', svg: cf15SpherePackSvg() }] },
      { q: 'Price a 7-bit word at BER $p = 10^{-3}$ with and without Hamming(7,4), and state honestly what the code buys.', solution: [
        'Take the raw word: $P(\\text{word wrong}) = 0.006979$ - about one in 143.',
        'Now, code it: every single flip is repaired, so $P(\\le 1\\ \\text{wrong}) = 0.999979$.',
        'So, the residual is the complement: $P(2+\\ \\text{wrong}) = 2.093 \\times 10^{-5}$.',
        'Check the buy: $0.006979 / 2.093 \\times 10^{-5} \\approx 333$ - roughly 333x fewer wrong words.',
        'Hence the failure class moves from any flip to two-plus flips - the doorstep is memory ECC (Computer Organization) and CRC detection (Networks).',
      ], answer: 'raw $0.006979$ falls to $2.093 \\times 10^{-5}$ - roughly $333\\times$' },
    ] },
  ] },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-b2): enrichment appended after the quiz and
  // exercises blocks, per the part-dld11-c.ts canonical precedent. Pure
  // append - no existing block touched. PIN LAW: every number below is in
  // pins-dld1.txt (SEAT 1.5 block; SEAT 1.6 only for the ASCII tie) or a
  // one-step derivation stated in prose. No figure blocks, no SVG builders,
  // no quiz/exercise items touched.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'The XOR Identity: One Fold, Three Jobs' },
  { kind: 'para', text: 'The whole parity apparatus of Section 2 compresses into one identity. Chain every bit of a word through exclusive-OR - the operation worth naming the **XOR fold** - and the result is $1$ exactly when the word holds an odd number of ones, $0$ when it holds an even number. Generating even parity is therefore a single fold: the parity bit *is* the XOR of the data bits. Read the pinned table through that lens and every entry repeats one computation: $10100011$ folds to $0$ (four ones, even-parity bit $0$), $01001111$ folds to $1$ (five ones, parity bit $1$), $00001000$ folds to $1$ (one one, parity bit $1$), $11111111$ folds to $0$ (eight ones, parity bit $0$), and $00110101$ folds to $0$ (four ones, parity bit $0$). Five pinned rows, one operation.' },
  { kind: 'para', text: 'The check half is the identical fold, which is why parity costs almost nothing in hardware. If the sender appends the even-parity bit $p$ equal to the data fold, the nine-bit word folds to $p \\oplus p = 0$ by construction, and a single flip anywhere toggles exactly one input of the chain, turning the result to $1$: alarm. Odd parity is the same story with the endpoint moved - the sender appends the complement, the clean word folds to $1$, and anything else sounds off. Generate and check are one circuit seen from two sides; the receiver never builds anything the sender did not already use.' },
  { kind: 'para', text: 'The ruler of Section 4 turns out to be the same operation pointed across two words instead of down one. The **weight** of a bit string is its count of ones, and the identity $d(x,\\ y) = \\text{weight}(x \\oplus y)$ reads the Hamming distance between two words as the weight of their bitwise XOR - ones appear in exactly the columns where the words disagree. The pinned measurements confirm it in one step: $10100011 \\oplus 00100011 = 10000000$, whose weight is the pinned $d = 1$, and $1100 \\oplus 0110 = 1010$, whose weight is the pinned $d = 2$. Sentinel and ruler are one circuit: fold one word and you hold its parity; fold two and you hold their distance.' },
  { kind: 'para', text: 'Read through that identity, the two distance laws become statements about how many ones a codeword-to-codeword XOR may hold. Detection ($d \\ge t + 1$) says no such XOR carries $t$ or fewer ones; correction ($d \\ge 2t + 1$) says the halfway point of every such XOR is still guarded ground. The pinned capability ladder is then just the identity counted: at $d = 1$ - exactly the situation of the pinned pair $10100011$, $00100011$ - one flip turns a legal word into another legal word and nothing can be flagged; at $d = 2$ one flip is caught while two cancel; at $d = 3$ one flip is correctable and two detectable; at $d = 4$ the SEC-DED grade corrects singles and still flags doubles; at $d = 5$ two flips come correctable. One fold, and the ladder it climbs.' },

  { kind: 'heading', text: 'The Bill Settled: Overhead, Repair, and the Next Rung' },
  { kind: 'para', text: 'Section 7\'s price list rewards a second reading with the overhead computed per row. The bound $k \\le n - \\log_2(n+1)$ charges $\\log_2(n+1)$, rounded up, for parity and lets the remainder ride as data, so the **data fraction** is the honest price tag: the pinned $n = 7$ row carries $4$ data bits of $7$, a data fraction of $4/7 \\approx 0.571$, and the pinned $n = 15$ row carries $11$ of $15$, or $11/15 \\approx 0.733$. Width buys efficiency: from $n = 7$ to $n = 15$ the check bill grows from three bits to four while the payload grows from $4$ bits to $11$ - nearly three times ($11/4 = 2.75$). The padded rows price the rounding: $n = 8$ spends half its word on checks ($4$ parity for $4$ data), $n = 12$ spends $4$ for $8$, and $n = 4$ is the list\'s worst bargain, three check bits guarding one data bit.' },
  { kind: 'para', text: 'Section 8\'s reliability arithmetic is the same ledger in probability currency, and it is worth restating as what each check bit buys. At BER $p = 10^{-3}$ an unguarded 7-bit word fails with probability $0.006979$ - about one word in 143 - while under Hamming(7,4) the safe class $P(\\le 1\\ \\text{wrong}) = 0.999979$ is repaired outright and only the residual $2.093 \\times 10^{-5}$ slips through: roughly $333\\times$ fewer wrong words, bought with three check bits per seven. That exchange rate - structure traded against failure probability at a computable price - is the idea\'s passport. The fold is cheap, the geometry is principled, and the bill can be calculated before the first bit is sent.' },
  { kind: 'para', text: 'One more decoding pass earns its space because it exercises a flip class Illustration 2 never touched: a position watched by all three circles at once. Position 7 sits under covers 1, 2, and 4 - its index $111_2$ shares a 1 with every parity position - so a flip there breaks every check simultaneously, and the syndrome should come out all ones. The walkthrough below flips the last bit of the pinned codeword for data $1011$ and lets the law name the damage.' },
  { kind: 'example', title: 'Illustration 3. Walk a second pinned codeword through the syndrome with every circle broken.', steps: [
    'Take the pinned codeword $0110011$ (data $1011$, $= 51$) and let noise flip position 7, the bit under all three covers: the received word reads $0110010$.',
    'So, recompute the circles: $s_1 = 0 \\oplus 1 \\oplus 0 \\oplus 0 = 1$; $s_2 = 1 \\oplus 1 \\oplus 1 \\oplus 0 = 1$; $s_4 = 0 \\oplus 0 \\oplus 1 \\oplus 0 = 1$ (covers 1,3,5,7; 2,3,6,7; 4,5,6,7).',
    'Now, the read-off is $4s_4 + 2s_2 + s_1 = 111_2 = 7$ - every circle broken at once, yet the syndrome still names the one flipped position, as the law promises.',
    'Check the address: flipping position 7 restores $0110011$, the pinned codeword, all three circles even again.',
    'Hence the delivered data, read at positions 3, 5, 6, 7, is $1011$ - three XORs and one flip, no matter how many circles an error breaks.',
  ], answer: 'syndrome $111_2 = 7$; corrected $0110011$; data $1011$ ($= 51$)' },
  { kind: 'para', text: 'From here the idea leaves the chapter on two shelves, each inheriting the ledger habits above. The **storage** shelf - Computer Organization - upgrades the guard to SEC-DED: real ECC memory protects wide words with distance-4 check bits, so single flips are repaired invisibly and doubles are flagged, exactly the $d = 4$ grade the ladder named. Plain parity remains the cheapest guard underneath - the one-fold check of this seat, applied to the character codes seat 1.6 catalogues: $\'C\' = 1000011$ holds three ones, so its even-parity eighth bit is $1$. The **networks** shelf changes the trade instead: a link can afford to retransmit, so detection beats correction on overhead, and the scheme of choice is the **CRC** (Cyclic Redundancy Check) - the next rung past parity on the detection ladder, the same job done with a stronger fold. Its arithmetic belongs to the Networks book; what this seat supplies is the vocabulary it will spend: codewords, minimum distance, and a priced residual.' },
]


// part-dld16-c.ts — CS RUN 17 swarm, seat 1.6 chunk-c (agent DLD16).
// Sections 6-8 of lesson 1.6 'Binary Codes and Storage Registers'
// ('Binary <-> Gray Conversion', 'Character Codes: ASCII and UTF-8',
// 'Registers: Binary Information in Transit') + quiz + exercises.
// All four SVG builders referenced here (cf16CodeRegisterSvg,
// cf16BcdAdderSvg, cf16GrayConvertSvg, cf16Utf8Svg) are defined in
// part-dld16-a.ts and used by name only — never redefined.

export const blocks16c: Block[] = [
  { kind: 'heading', text: 'Binary <-> Gray Conversion' },
  { kind: 'para', text: 'Section 5\'s wheel earned the Gray code its keep by stepping one bit at a time - but a shaft encoder that *reports* in Gray feeds a processor that *computes* in binary, so the two codings must translate. The translation is a single operation: XOR with the neighbour above. Each Gray bit is the XOR of two adjacent binary bits, and the top bit simply copies, because it has no neighbour above to differ from. That one law turns any binary word into its Gray partner in one pass, left to right - no carries, no borrows, no ladders like seat 1.2\'s division; conversion by neighbour-logic is cheaper than conversion by arithmetic.' },
  { kind: 'para', text: 'Reversing the trip runs the same law the other way, and this is the quiet beauty of the construction: copy the top bit, then each binary bit is the binary bit just decided XORed with the current Gray bit. The chain carries the running parity downward, so the codeword alone is enough to reconstruct the value - the decoder never needs the original binary. The 8-bit witness below walks the full chain, and the census afterward proves the round trip loses nothing.' },
  { kind: 'formula', name: 'Binary to Gray: one XOR with the neighbour above', latex: 'G(i) = B(i+1) \\oplus B(i)', note: 'the most significant bit has no neighbour above, so it copies: G(w-1) = B(w-1); every lower Gray bit is one XOR of adjacent binary bits' },
  { kind: 'formula', name: 'Gray to binary: carry the XOR down', latex: 'B(i) = B(i+1) \\oplus G(i)', note: 'start at the MSB, which copies; each binary bit reuses the binary bit just decided plus the current Gray bit' },
  { kind: 'derivation', title: 'Decode Gray 10110100 to binary', statement: 'An encoder reports the Gray codeword $10110100$; the processor needs its binary value. Copy the top bit, then walk down with $b_i = b_{i+1} \\oplus g_i$.', steps: [
    { label: 'Copy the top bit', formula: 'b_7 = g_7 = 1', explanation: 'The most significant bit passes through unchanged - there is nothing above it to XOR with.' },
    { label: 'Decide b6', formula: 'b_6 = b_7 \\oplus g_6 = 1 \\oplus 0 = 1', explanation: 'XOR the binary bit just decided with the Gray bit below it.' },
    { label: 'Decide b5', formula: 'b_5 = b_6 \\oplus g_5 = 1 \\oplus 1 = 0', explanation: 'One XOR one cancels, and the carried parity flips to 0.' },
    { label: 'Decide b4', formula: 'b_4 = b_5 \\oplus g_4 = 0 \\oplus 1 = 1', explanation: 'Zero XOR one passes the Gray bit through.' },
    { label: 'Decide b3', formula: 'b_3 = b_4 \\oplus g_3 = 1 \\oplus 0 = 1', explanation: 'The carried 1 survives a 0 Gray bit.' },
    { label: 'Decide b2', formula: 'b_2 = b_3 \\oplus g_2 = 1 \\oplus 1 = 0', explanation: 'Another cancellation flips the carried parity back to 0.' },
    { label: 'Decide b1', formula: 'b_1 = b_2 \\oplus g_1 = 0 \\oplus 0 = 0', explanation: 'Zero XOR zero stays zero.' },
    { label: 'Decide b0', formula: 'b_0 = b_1 \\oplus g_0 = 0 \\oplus 0 = 0', explanation: 'The chain ends with the last bit unchanged.' },
    { label: 'Assemble and weigh', formula: '11011000 = 128 + 64 + 16 + 8', explanation: 'Reading the decided bits top to bottom gives the binary word; the weights price it.' },
  ], result: 'Gray $10110100$ decodes to binary $11011000 = 216$ - the pinned witness - and feeding $11011000$ back through $g_i = b_{i+1} \\oplus b_i$ returns exactly $10110100$.' },
  { kind: 'para', text: 'Is the conversion lossless? The census answers without exception: apply $g_i = b_{i+1} \\oplus b_i$ and then $b_i = b_{i+1} \\oplus g_i$ to every four-bit value and you arrive back where you started. XOR is its own inverse ($x \\oplus x = 0$), so the second pass undoes the first exactly - **all 16 values survive binary -> gray -> binary intact**, and each binary word owns exactly one Gray partner. That one-to-one match is what makes Gray safe for encoders: no reading is ambiguous, and adjacent readings still differ in the one bit the wheel promised.' },
  { kind: 'table', caption: 'The round-trip census: every four-bit value walks binary -> gray -> binary and comes back itself - all 16 survive, so the conversion is a bijection.', head: ['n', 'binary', 'gray', 'binary again', 'n', 'binary', 'gray', 'binary again'], rows: [
    ['0', '0000', '0000', '0000', '8', '1000', '1100', '1000'],
    ['1', '0001', '0001', '0001', '9', '1001', '1101', '1001'],
    ['2', '0010', '0011', '0010', '10', '1010', '1111', '1010'],
    ['3', '0011', '0010', '0011', '11', '1011', '1110', '1011'],
    ['4', '0100', '0110', '0100', '12', '1100', '1010', '1100'],
    ['5', '0101', '0111', '0101', '13', '1101', '1011', '1101'],
    ['6', '0110', '0101', '0110', '14', '1110', '1001', '1110'],
    ['7', '0111', '0100', '0111', '15', '1111', '1000', '1111'],
  ] },
  { kind: 'example', title: 'Illustration 3. Convert 216 to Gray and back, both directions in one breath.', steps: [
    'Take the binary: $216 = 11011000$ (its set weights are $128 + 64 + 16 + 8$).',
    'So, forward to Gray with $g_i = b_{i+1} \\oplus b_i$: the top bit copies as $1$; then $1 \\oplus 1 = 0$, $1 \\oplus 0 = 1$, $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $1 \\oplus 0 = 1$, $0 \\oplus 0 = 0$, $0 \\oplus 0 = 0$ - Gray $10110100$.',
    'Now, reverse with $b_i = b_{i+1} \\oplus g_i$: top bit $1$; then $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 1 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 0 = 0$, $0 \\oplus 0 = 0$ - binary $11011000$ again.',
    'Check: the two codewords are each other\'s exact inverses, every one of the eight XORs is checked line by line, and the value $216$ reappears - the round trip neither grows nor loses a bit.',
    'Hence binary $11011000 = 216 \\leftrightarrow$ Gray $10110100$, both ways: one XOR with the neighbour above to encode, one XOR carried downward to decode.',
  ] },

  { kind: 'heading', text: 'Character Codes: ASCII and UTF-8' },
  { kind: 'para', text: 'Codes so far labeled numbers; now they label letters. ASCII - the American Standard Code for Information Interchange - gives each character a 7-bit code: a census of $2^7 = 128$ codes, of which **95 are printable** (letters, digits, punctuation, space) and 33 are not. The invisible 33 are the 32 control characters (codes $\\text{0x00}$ through $\\text{0x1F}$) plus DEL at $\\text{0x7F}$ - teletype-era commands like carriage return and bell that act rather than print. The census is the design: seven bits were judged enough for English text, and the printable band has carried every plain-text file since.' },
  { kind: 'terms', items: [
    { term: 'control character', def: 'One of the 32 codes 0x00-0x1F (plus DEL, 0x7F) that signals an action - newline, bell, escape - instead of printing a mark; the reason ASCII holds 128 codes but only 95 printable ones.' },
    { term: 'code point', def: 'A character\'s number in the Unicode table, written U+hhhh; UTF-8\'s job is to pick byte shapes that carry it.' },
    { term: 'UTF-8', def: 'The variable-width character code that stores each code point in 1 to 4 bytes, built so code points up to U+007F take one byte, identical to ASCII.' },
  ] },
  { kind: 'para', text: 'The capital letters live in order from $\\text{0x41}$, so a word is a short list of small numbers. The pinned witnesses for this lesson\'s word are C = $\\text{0x43} = 67$, O = $\\text{0x4F} = 79$, D = $\\text{0x44} = 68$, E = $\\text{0x45} = 69$ - each one seven bits, each one a byte once stored. Notice the arithmetic hiding inside: a letter\'s code is its alphabet position, which is why stepping 2 up from C\'s 67 lands exactly on E\'s 69. Code arithmetic is ordinary arithmetic on the labels.' },
  { kind: 'table', caption: 'Four letters of the word CODE - each a 7-bit ASCII code, each a byte when stored.', head: ['Letter', 'Hex', 'Binary (7 bits)', 'Decimal'], rows: [
    ['C', '0x43', '1000011', '67'],
    ['O', '0x4F', '1001111', '79'],
    ['D', '0x44', '1000100', '68'],
    ['E', '0x45', '1000101', '69'],
  ] },
  { kind: 'para', text: 'Four bytes fit a 32-bit register, so the whole word packs into one machine word: C takes the most significant byte, then O, D, and E downward, giving $\\text{0x434F4445}$. Nothing was compressed - the register simply holds four codes side by side, and slicing it back into bytes spells the word again. This packing habit, characters as bytes and bytes as words, is how processors that print text have actually stored it all along.' },
  { kind: 'figure', caption: 'Figure 3. The 32-bit register holding \'CODE\': bytes 43 4F 44 45 from most significant to least - C, O, D, E - the packed word 0x434F4445.', svg: cf16CodeRegisterSvg() },
  { kind: 'para', text: 'ASCII\'s 128 codes cannot hold the world\'s writing, so Unicode numbers every character with a code point - and UTF-8 chooses a byte shape sized to the number. \'A\' is U+0041, small enough for the one-byte shape: UTF-8 stores it as $\\text{41}$, exactly one byte, identical to ASCII. The Devanagari letter अ is U+0905 - too big for one byte - so UTF-8 spends three: $\\text{e0}\\ \\text{a4}\\ \\text{85}$, a lead byte marking the three-byte shape and two continuation bytes carrying the code point\'s bits. Width follows magnitude, not language: the same machinery that stored CODE stores अ, just with more bytes.' },
  { kind: 'callout', tone: 'insight', title: 'ASCII never left', text: 'UTF-8 was built so the one-byte case and ASCII agree byte for byte: each of the 95 printable codes stores as its own single byte. A file of pure ASCII is already a valid UTF-8 file - which is why decades of pre-Unicode text survived the transition untouched. It also means the lead byte always announces the width: 0xxx = one byte, 110x = two, 1110 = three - the parser reads the shape before the payload.' },

  { kind: 'heading', text: 'Registers: Binary Information in Transit' },
  { kind: 'terms', items: [
    { term: 'register', def: 'A bank of flip-flops inside the processor that holds one fixed-width bit pattern - the unit of storage every later book on this shelf is written in.' },
    { term: 'register transfer', def: 'The operation R2 <- R: load the destination register with a copy of the source\'s pattern; the source keeps its value.' },
  ] },
  { kind: 'para', text: 'Everything this lesson has encoded - BCD digits, Gray steps, ASCII letters - ends its journey in a register. An 8-bit register R holding $10110101$ is holding the number 181 ($128 + 32 + 16 + 4 + 1$); it is equally just eight remembered volt levels, or one byte of a packed word. The reading depends on the code in play; the holding does not. The pattern is the information, and the register is where it sits while the machine works on it.' },
  { kind: 'para', text: 'Now move it - or rather, copy it. The register transfer $R2 \\leftarrow R$ loads R2 with the pattern R holds, and afterward *both* registers hold $10110101 = 181$. Nothing left R. A transfer copies because a source that erased itself would break every later reader - the loop counter, the fetched instruction, the character waiting to print. "Move" in register language always means "copy the value, keep the source"; true destruction is a separate, deliberate act, such as clearing R to $00000000$.' },
  { kind: 'para', text: 'Width sets the stage. A 16-bit register holding $-1$ in two\'s complement - seat 1.3\'s signing law - holds $1111111111111111$: sixteen ones, the sign-extended widening of the 8-bit $\\text{0xFF}$. Read the same bits unsigned and they say 65,535 ($\\text{0xFFFF}$, seat 1.2\'s census); read them signed and they say $-1$. Same register, same pattern, two honest readings - the code chooses, the register only remembers.' },
  { kind: 'para', text: 'This is the doorstep the shelf\'s next book stands on. **Computer Organization and Architecture** opens with register-transfer language - $R2 \\leftarrow R$, $M[addr] \\leftarrow R1$, one arrow per clock tick - because every instruction a processor executes is a sentence in exactly this grammar of copies. **Networks** moves the same patterns between machines, frame by frame; **Cryptography** transforms them with arithmetic that never leaves the register\'s width. The chapter that began with one wire holding two voltage levels ends with registers holding patterns - the medium every later book writes in.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'Register questions turn on exactly three pinned ideas: a transfer **copies** (source survives: $R2 \\leftarrow R$ leaves both at $181$); width fixes the reading ($-1$ is all ones in any width - sixteen ones in 16 bits); and packing is positional (first character in the most significant byte: \'CODE\' = 0x434F4445). One line of notation, one pattern, one reading - answer and move on.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Carrying the XOR down the codeword, the Gray pattern $10110100$ decodes to binary:', options: ['$11011000$, which is $216$', '$11011001$, which is $217$', '$01001011$, which is $75$', '$11111111$, which is $255$', '$00110100$, which is $52$'], answer: 0, explain: 'The chain runs $b_7 = 1$, $b_6 = 1 \\oplus 0 = 1$, $b_5 = 1 \\oplus 1 = 0$, $b_4 = 0 \\oplus 1 = 1$, $b_3 = 1 \\oplus 0 = 1$, $b_2 = 1 \\oplus 1 = 0$, $b_1 = 0 \\oplus 0 = 0$, $b_0 = 0 \\oplus 0 = 0$ - binary $11011000$, weighing $128 + 64 + 16 + 8 = 216$: the pinned witness, so (a) is right. (b) flips the last bit - an off-by-one in the final XOR; (c) is seat 1.3\'s byte $\\text{0x4B}$, the 1\'s complement of 180 - a complement is not a Gray decode; (d) is the all-ones byte you would get by XORing against ones (inversion), an operation the rule never performs; (e) drops the leading 1, but the MSB always copies unchanged.' },
    { q: 'The letters C, O, D, E - ASCII $\\text{0x43}$, $\\text{0x4F}$, $\\text{0x44}$, $\\text{0x45}$ - pack into one 32-bit register as:', options: ['$\\text{0x45444F43}$ - the bytes reversed', '$\\text{0x434F4446}$ - the low byte one above E', '$\\text{0x434F4544}$ - D and E swapped in the low half', '$\\text{0x434F4445}$ - C most significant, E least', '$\\text{0x4F434544}$ - O and C swapped in the high half'], answer: 3, explain: 'Packing is positional: the first character takes the most significant byte - C ($\\text{0x43}$) on bits 31-24, O ($\\text{0x4F}$) on 23-16, D ($\\text{0x44}$) on 15-8, E ($\\text{0x45}$) on 7-0 - the pinned word $\\text{0x434F4445}$, so (d) is right. (a) reverses the byte order and would read back EDOC; (b) bumps the low byte to $\\text{0x46}$ - the letter F, a one-byte slip; (c) swaps D and E in the low half; (e) swaps C and O in the high half. Same bytes, different addresses, different word.' },
    { q: 'The Devanagari letter अ (U+0905) travels in UTF-8 as:', options: ['one byte: $\\text{41}$ - every code point fits a byte', 'two bytes: $\\text{c0}\\ \\text{85}$', 'two bytes: $\\text{09}\\ \\text{05}$ - the code point number split in half', 'three bytes: $\\text{e0}\\ \\text{a4}\\ \\text{84}$', 'three bytes: $\\text{e0}\\ \\text{a4}\\ \\text{85}$'], answer: 4, explain: 'U+0905 is twelve significant bits ($100100000101$), too wide for the one-byte shape $0\\text{xxxxxxx}$, so it takes the three-byte shape $1110\\text{xxxx}\\ 10\\text{xxxxxx}\\ 10\\text{xxxxxx}$: pad to $0000100100000101$, split $4 + 6 + 6$ as $0000\\,|\\,100100\\,|\\,000101$, and assemble $11100000\\ 10100100\\ 10000101$ = $\\text{e0}\\ \\text{a4}\\ \\text{85}$ - the pinned triple, so (e) is right. (a) is the one-byte ride of the letter A - only code points up to U+007F fit one byte; (b) starts with $\\text{c0}$, a lead byte UTF-8 never allows; (c) splits the raw code-point number into bytes, which UTF-8 never does - it scatters bits into marked shapes; (d) carries $000100$ where the code point has $000101$ - one continuation bit short.' },
    { q: 'Register R holds $10110101$ (= 181). The transfer $R2 \\leftarrow R$ executes. What is true afterward?', options: ['R clears to $00000000$ and R2 holds $181$ - a transfer moves', 'R holds $181$ and R2 holds $01001010$ - the transfer complements', 'both R and R2 hold $10110101 = 181$ - a transfer copies', 'R holds $181$ and R2 holds $10110110$ - one bit drifted in transit', 'R keeps $1011$ and R2 receives $0101$ - the word splits across both'], answer: 2, explain: 'A register transfer copies the full stored pattern: R2 is loaded and R keeps its value, so both read $10110101 = 181$ - the pinned semantics, so (c) is right. (a) describes a destructive move that clears the source; transfers never clear. (b) describes inversion ($01001010 = 74$) - seat 1.3\'s complement operation, not transfer. (d) drifts one bit to $10110110 = 182$; silent bit flips are seat 1.5\'s error-detection problem, not the transfer\'s semantics. (e) splits the word into nibbles across two registers - a transfer moves the whole width at once.' },
    { q: 'A 16-bit register stores the two\'s-complement value $-1$. Its sixteen bits are:', options: ['$1000000000000001$ - sign bit plus magnitude', '$1111111111111111$ - all sixteen ones', '$1111111111111110$ - ones-complement style', '$0000000000000001$ - the smallest nonzero pattern', '$0111111111111111$ - the largest positive 16-bit value'], answer: 1, explain: 'Seat 1.3\'s law makes $-1$ the all-ones word at every width, and sign extension preserves it: the 8-bit $\\text{0xFF}$ widens to $1111111111111111$ ($\\text{0xFFFF}$), so (b) is right. (a) is sign-magnitude\'s $-1$ - a different family, one with two zeros; (c) is the one\'s-complement $-1$, exactly one short of all ones; (d) is simply $+1$, the pattern the code assigns to the smallest positive value; (e) is $\\text{TMax} = 32767$, the most positive 16-bit value - the opposite corner of the range.' },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Add $7 + 8$ in BCD and drive the $+6$ correction to a correct BCD answer.', solution: [
        'Take the digit addition: $0111 + 1000 = 1111$ - binary 15, but $1111$ sits in the invalid band $1010$-$1111$, so no legal BCD digit exists for it.',
        'So, apply the correction law - a digit above 9 must be fixed by adding $0110$ (6): $1111 + 0110 = 1\\ 0101$.',
        'Now, split the result: the carry $1$ becomes the next BCD digit and $0101$ is the corrected digit, giving $0001\\ 0101$.',
        'Check: $0001\\ 0101$ reads as BCD 15, and $7 + 8 = 15$ - the pinned witness, digit by digit.',
        'Hence BCD $7 + 8 = (0001\\ 0101)_{\\text{BCD}} = 15$ - the invalid-band trip is exactly what prices the $+6$.',
      ], answer: '0001 0101 = 15', figures: [{ caption: 'The 7+8 correction walk: 0111 + 1000 = 1111 lands in the invalid band; +0110 lifts it to 1 0101, read back as 0001 0101 = 15.', svg: cf16BcdAdderSvg() }] },
      { q: 'Encode $279$ in BCD 8421 and in excess-3, and name the digits where excess-3 would be an invalid BCD word.', solution: [
        'Take the digits: $2$, $7$, $9$.',
        'So, BCD 8421 encodes each digit as itself: $2 \\to 0010$, $7 \\to 0111$, $9 \\to 1001$ - giving $0010\\ 0111\\ 1001$, the pinned encoding.',
        'Now, excess-3 adds 3 to every digit first: $2 + 3 = 5 \\to 0101$, $7 + 3 = 10 \\to 1010$, $9 + 3 = 12 \\to 1100$ - giving $0101\\ 1010\\ 1100$.',
        'Check the band: as BCD, $1010$ and $1100$ fall inside the invalid range $1010$-$1111$ - legal excess-3, illegal 8421; that contrast is the two codes\' whole difference in one glance.',
        'Hence $279 \\to 0010\\ 0111\\ 1001$ in BCD and $0101\\ 1010\\ 1100$ in excess-3.',
      ], answer: 'BCD 0010 0111 1001; excess-3 0101 1010 1100' },
    ] },
    { level: 'L2', questions: [
      { q: 'Convert the Gray codeword $10110100$ to binary, then convert the binary result back to Gray to confirm the round trip.', solution: [
        'Take the reverse rule: the top bit copies, then each binary bit is the binary bit just decided XORed with the current Gray bit, $b_i = b_{i+1} \\oplus g_i$.',
        'So, walk down: $b_7 = 1$; $b_6 = 1 \\oplus 0 = 1$; $b_5 = 1 \\oplus 1 = 0$; $b_4 = 0 \\oplus 1 = 1$; $b_3 = 1 \\oplus 0 = 1$; $b_2 = 1 \\oplus 1 = 0$; $b_1 = 0 \\oplus 0 = 0$; $b_0 = 0 \\oplus 0 = 0$ - binary $11011000$.',
        'Now, weigh it: $128 + 64 + 16 + 8 = 216$ - the pinned decoding.',
        'Check the return trip with $g_i = b_{i+1} \\oplus b_i$: top bit $1$; then $0, 1, 1, 0, 1, 0, 0$ in order - Gray $10110100$ again, bit for bit, exactly as the 16-value census promised.',
        'Hence Gray $10110100 \\leftrightarrow$ binary $11011000 = 216$, lossless both ways.',
      ], answer: 'binary 11011000 = 216; round-trips to 10110100', figures: [{ caption: 'The XOR ladder: 10110100 decodes down the chain to 11011000 = 216, and the forward rule returns 10110100.', svg: cf16GrayConvertSvg() }] },
      { q: 'Pack the ASCII letters C, O, D, E into one 32-bit register, most significant byte first, and give the hex readout.', solution: [
        'Take the codes: $\\text{C} = \\text{0x43} = 67$, $\\text{O} = \\text{0x4F} = 79$, $\\text{D} = \\text{0x44} = 68$, $\\text{E} = \\text{0x45} = 69$ - each one byte.',
        'So, assign the slots: C takes bits 31-24, O takes 23-16, D takes 15-8, E takes 7-0.',
        'Now, assemble: $\\text{0x43}$ | $\\text{0x4F}$ | $\\text{0x44}$ | $\\text{0x45}$ read byte by byte gives $\\text{0x434F4445}$.',
        'Check the unpacking: slicing $43\\ 4F\\ 44\\ 45$ back into bytes spells C, O, D, E left to right - the pinned packed word, round-tripped.',
        'Hence the register holds $\\text{0x434F4445}$; reading it as text is nothing more than slicing bytes.',
      ], answer: '0x434F4445' },
    ] },
    { level: 'L3', questions: [
      { q: 'Show why \'A\' needs one UTF-8 byte but अ (U+0905) needs three, and derive the three bytes.', solution: [
        'Take \'A\': its code point is U+0041, below the U+0080 edge, so the one-byte shape $0\\text{xxxxxxx}$ holds it - UTF-8 stores $\\text{41}$, one byte, identical to ASCII.',
        'So, now अ: U+0905 is $\\text{0x0905} = 2309$, whose twelve significant bits are $100100000101$ - too wide for one byte, so it needs the three-byte shape $1110\\text{xxxx}\\ 10\\text{xxxxxx}\\ 10\\text{xxxxxx}$.',
        'Now, split the bits: pad to sixteen as $0000100100000101$ and divide $4 + 6 + 6$ into $0000\\,|\\,100100\\,|\\,000101$.',
        'Check the assembly: $1110\\ 0000 = \\text{e0}$, then $10\\ 100100 = \\text{a4}$, then $10\\ 000101 = \\text{85}$ - the pinned triple $\\text{e0}\\ \\text{a4}\\ \\text{85}$, three bytes.',
        'Hence \'A\' = $\\text{41}$ (one byte) and अ = $\\text{e0}\\ \\text{a4}\\ \\text{85}$ (three bytes): UTF-8 width follows the code point\'s magnitude.',
      ], answer: "'A' = 41 one byte; U+0905 = e0 a4 85 three bytes", figures: [{ caption: 'Two shapes, one code: \'A\' rides the one-byte shape 0x41; U+0905 spreads 4+6+6 bits across e0 a4 85.', svg: cf16Utf8Svg() }] },
      { q: 'Register R holds $10110101$; state its decimal reading, say what a transfer to R2 leaves in each register, and give the 16-bit two\'s-complement pattern for $-1$.', solution: [
        'Take R\'s bits: $10110101 = 128 + 32 + 16 + 4 + 1 = 181$ - the pinned value.',
        'So, transfer: $R2 \\leftarrow R$ copies - afterward both registers hold $10110101 = 181$, and the source keeps driving its value.',
        'Now, the 16-bit question: seat 1.3\'s two\'s-complement law makes $-1$ the all-ones word, sign-extended from the 8-bit $\\text{0xFF}$: $1111111111111111$.',
        'Check the reading: the same bits read unsigned as $65535 = \\text{0xFFFF}$ (seat 1.2\'s census) and signed as $-1$ - same pattern, the code chooses the meaning.',
        'Hence $R = 181$, both registers hold $181$ after the copy, and $-1$ in 16 bits is sixteen ones - the register is the medium, and width sets the reading.',
      ], answer: 'R = 181; both registers hold 181 after the copy; -1 = 1111111111111111' },
    ] },
  ] },

  // --- Top-up enrichment (retry pass): appended after quiz/exercises per the
  // part-dld11-c / part-dld12-c precedent. Pure addition; no existing block touched.

  { kind: 'heading', text: 'The Census Audited: Category Errors and Complements by Wire' },
  { kind: 'para', text: 'The six orphan patterns deserve one final reading, because they sharpen what a code is into a single edge. As pure binary, 1010 through 1111 are simply ten through fifteen - legal, weighable values that seat 1.2 prices in any base. As BCD digits they name nothing: the 8421 map stops at 1001, so a circuit that emits one has not made an arithmetic slip but a **category error** - it has offered a pattern the code\'s contract excludes. Seen this way, the +6 correction of section 3 is category-error repair in flight: the raw sum 1111 of $7 + 8$ is a fine binary fifteen and an illegal BCD digit, and adding 0110 walks it into two legal decades, 0001 0101. Ten states are decimal, six are not, and the boundary between them is the whole census.' },
  { kind: 'para', text: 'Excess-3\'s complement trick also reads differently once it is run on the lesson\'s own word. The pinned encoding sends $279$ to $0101\\ 1010\\ 1100$; invert every bit and the word becomes $1010\\ 0101\\ 0011$. Read that back through the same $+3$ offset - $1010$ is $10 - 3 = 7$, $0101$ is $5 - 3 = 2$, $0011$ is $3 - 3 = 0$ - and the inverted word spells $720$, exactly the 9\'s complement of 279. Twelve inverters did what seat 1.3\'s decimal machinery would have priced as a subtract-from-all-nines pass through the adder. That is the self-complementing property made concrete: not a table curiosity but a wiring decision that deletes an operation.' },
  { kind: 'para', text: 'The Gray wheel\'s single-step promise is likewise a boundary story, and the pinned census tells it precisely. Between sector 7 and sector 8 the codewords are 0100 and 1100: only the top bit differs, so a detector straddling that edge can flicker only between 7 and 8 - one count of ambiguity, no third value possible. The wrap from 15 back to 0 keeps the promise: 1000 and 0000 differ in that same top bit alone. On a binary wheel the straddle of 0111 to 1000 pairs four flipping bits, and a lagging track can combine the old low three bits 111 with the new top bit 1 and read 1111 - fifteen - where the truth was seven or eight. Bounded error against unbounded error is why shaft encoders still pay for Gray disks.' },
  { kind: 'example',
    title: 'Illustration 4. Invert the excess-3 word of 279 and read the 9\'s complement for free',
    steps: [
      'Take the pinned encoding: $279$ in excess-3 is $0101\\ 1010\\ 1100$ - nibbles for $2 + 3 = 5$, $7 + 3 = 10$, $9 + 3 = 12$.',
      'So, invert every bit: $0101 \\to 1010$, $1010 \\to 0101$, $1100 \\to 0011$ - the word $1010\\ 0101\\ 0011$, built from twelve inverters and no adder.',
      'Now, read each nibble back through the same offset: $10 - 3 = 7$, $5 - 3 = 2$, $3 - 3 = 0$ - digits $7, 2, 0$, so the word codes $720$.',
      'Check the meaning: $999 - 279 = 720$ - the 9\'s complement, formed here in one wire delay instead of seat 1.3\'s subtract-from-all-nines pass through the adder.',
      'Hence inversion *is* the 9\'s complement in excess-3: the self-complementing property, witnessed on the lesson\'s own encoding rather than asserted from a table.',
    ],
    answer: '0101 1010 1100 inverted = 1010 0101 0011 = excess-3 of 720 = the 9\'s complement of 279' },

  { kind: 'heading', text: 'The Copy, the Pack, and the Wire Ahead' },
  { kind: 'para', text: 'It is worth saying with precision what the transfer $R2 \\leftarrow R$ copies, because the vagueness hides the point. It copies the **pattern**: all eight bits of $10110101$ arrive together in R2 in one atomic event, and afterward both registers hold $181$ - the pinned semantics. It does not copy a *meaning*, because no meaning is stored in the register: 181 is the unsigned reading, and the transfer neither knows nor cares which reading anyone plans to apply. Read the copied word as two BCD nibbles and the high nibble 1011 is one of the six orphans - a category error caught by the same census that guards section 2, while the transfer itself stands untouched by the verdict. Pattern moves; interpretation stays behind with the reader. That separation is the register-transfer vocabulary the Computer Organization book writes its first sentences in.' },
  { kind: 'para', text: 'Packing earns the same precision. The 32-bit word $\\text{0x434F4445}$ is not a value anyone sums; it is four byte-slots in a fixed order - C at bits 31-24 ($\\text{0x43} = 67$), O at 23-16 ($\\text{0x4F} = 79$), D at 15-8 ($\\text{0x44} = 68$), E at 7-0 ($\\text{0x45} = 69$) - and slicing it back into bytes spells the word again. UTF-8 makes the slots variable-width by rule: \'A\' rides one byte ($\\text{41}$), while the Devanagari letter अ (U+0905) spends three ($\\text{e0}\\ \\text{a4}\\ \\text{85}$), its lead byte announcing the width before the payload begins. A register file holding text therefore packs characters end to end - one byte each for the 95 printable ASCII codes, three for wide code points - and the unpacking rule is pure position: read the lead byte\'s shape, then count what follows.' },
  { kind: 'para', text: 'Every copy and pack in this seat is, physically, an event on wires, and seat 1.7 opens the machinery that makes such events lawful. A register\'s flip-flops hold $10110101$ as eight pairs of voltage levels; the logic families of the next seat guarantee those levels with noise margins of $0.4$ V per side for TTL and $1.45$ V for CMOS, so the pattern survives the trip from R to R2 intact - seat 1.5\'s fear of the flipped bit, answered in volts. The transfer happens on a clock tick: a $1\\,\\text{MHz}$ tick is $1\\,\\mu\\text{s}$, a $2\\,\\text{MHz}$ micro-cycle is $500\\,\\text{ns}$, and a 12-gate path at $8\\,\\text{ns}$ per gate spends $96\\,\\text{ns}$ of that budget - all numbers waiting one seat ahead, pinned and priced. The codes of this lesson are the *what*; the electronics of the next one is the *how*.' },
  { kind: 'callout', tone: 'insight', title: 'One ledger for the seat', text: 'Three habits leave this seat. Audit codes by census, never by arithmetic: 16 states for 10 digits means 1010-1111 are category errors, and a raw BCD sum of 1111 is the trigger for the +6 repair, not a verdict to ignore. Trust the boundary that moves one bit: Gray\'s single-step ordering bounds any encoder misread to one count, and $g_i = b_{i+1} \\oplus b_i$ converts both ways with nothing lost. Say what a transfer copies: the pattern, all bits at once, source intact - $R2 \\leftarrow R$ leaves both registers at $181$, and $\\text{0x434F4445}$ unpacks byte by byte to C, O, D, E. Everything else in the seat is bookkeeping around those three.' },
]


// part-dld17-c — seat 1.7 'Digital Electronics: Analog and Digital Circuits', LAST THIRD:
// 'Interfacing Families' + 'The Analog Shadow' + 'The Doorstep', then quiz + exercises.
// The solution-figure builders cf17NoiseMarginSvg(), cf17CounterWrapSvg() and
// cf17InterfaceSvg() are defined in part-dld17-a.ts and referenced here by name.

export const blocks17c: Block[] = [
  { kind: 'heading', text: 'Interfacing Families' },
  { kind: 'para', text: 'Real boards are rarely one-family: an older TTL board may feed a newer CMOS device, a low-power CMOS gate may drive a TTL peripheral. Interfacing families means checking, at *both* levels, whether the driver\'s guaranteed output satisfies the load\'s required input — $V_{OL(max)}$ below the load\'s $V_{IL(max)}$, $V_{OH(min)}$ above its $V_{IH(min)}$. Voltage is half the audit; current is the other half.' },
  { kind: 'para', text: 'TTL driving CMOS at 5 V is the classic one-sided failure. The low side is comfortable: TTL guarantees $V_{OL(max)} = 0.4$ V and the CMOS input (CD4000 datasheet, 10% rails) accepts anything below $V_{IL(max)} = 1.5$ V — a margin of $1.5 - 0.4 = 1.1$ V. The high side collapses: TTL\'s $V_{OH(min)} = 2.4$ V must clear the CMOS $V_{IH(min)} = 3.5$ V and falls 1.1 V short, landing in the indeterminate band between 1.5 V and 3.5 V. The repair is a **pull-up resistor** to +5 V: when the TTL output releases the line, the resistor lifts the node toward 5 V, while the low level is untouched — the TTL output actively pulls down and wins.' },
  { kind: 'callout', tone: 'warn', title: 'The 1.1 V that breaks TTL → CMOS', text: 'Keep the direction of failure straight. TTL to CMOS at 5 V: low fine — $V_{OL(max)}$ 0.4 V vs $V_{IL(max)}$ 1.5 V, a 1.1 V margin; high broken — $V_{OH(min)}$ 2.4 V vs $V_{IH(min)}$ 3.5 V, a 1.1 V deficit. Without a pull-up resistor the CMOS input judges an illegal 2.4 V; a board that "works in the morning and glitches after lunch" is often this interface, drifting with temperature.' },
  { kind: 'para', text: 'The reverse direction, CMOS driving TTL, fails in the opposite currency. The voltage margins are magnificent: CMOS $V_{OL(max)} = 0.05$ V clears TTL\'s $V_{IL(max)} = 0.8$ V by 0.75 V, and CMOS $V_{OH(min)} = 4.95$ V clears TTL\'s $V_{IH(min)} = 2.0$ V by 2.95 V. But TTL inputs draw real current, and a CMOS output is a small transistor pair with finite *sourcing* capability; hang enough TTL inputs on one output and the current budget runs out before any voltage margin does. Each direction fails precisely where the other passed — voltage one way, current the other.' },
  { kind: 'example', title: 'Illustration 3. Diagnose a TTL-to-CMOS interface and repair it with one resistor.', steps: [
    'Take the datasheet sides: TTL output $V_{OL(max)} = 0.4$ V, $V_{OH(min)} = 2.4$ V; CMOS input $V_{IL(max)} = 1.5$ V, $V_{IH(min)} = 3.5$ V.',
    'So, the low level passes: 0.4 V ≤ 1.5 V, with a margin of $1.5 - 0.4 = 1.1$ V.',
    'Now, the high level fails: 2.4 V < 3.5 V — $3.5 - 2.4 = 1.1$ V short, inside the CMOS indeterminate band.',
    'Check the repair: a pull-up to +5 V lifts the released node toward 5 V, above 3.5 V, while the TTL output still pulls low to 0.4 V — the low margin survives.',
    'Hence, one resistor fixes the only failing level: the interface now clears both CMOS thresholds.',
  ], answer: 'Low passes (margin 1.1 V); high fails by 1.1 V; a pull-up resistor to +5 V repairs it.' },

  { kind: 'heading', text: 'The Analog Shadow' },
  { kind: 'para', text: 'Seat 1.1 promised two clean levels; the noise margins are the contract that keeps the promise — signed, though, over analog reality. Start with the quantization tie-back: a voltage is not born digital. An 8-bit ADC over a 5 V swing divides it into $2^8 = 256$ levels, so the smallest change it notices is $5/256$ V = **19.531 mV** — seat 1.1\'s ladder steps 312.500 mV at 16 levels and 1.221 mV at 4,096. Everything between the steps — sensor drift, thermal noise — stays analog.' },
  { kind: 'para', text: 'Two more intrusions ride along. **Rise time**: a real edge does not leap from 0.4 V to 2.4 V instantly; it climbs through the indeterminate region, and a gate sampling mid-climb sees ambiguity — fast clocks sample too early. **Ground bounce**: when many outputs switch at once, their return currents lift the shared, non-ideal ground, and a quiet gate sees its thresholds shift. Neither appears in a truth table; both are the daily weather of real hardware.' },
  { kind: 'para', text: 'The deepest leak is **metastability: the flip-flop\'s forbidden window**. A flip-flop requires its input stable for a setup time before the clock edge and a hold time after; change it *inside* that window and the internal cross-coupled structure can land balanced between 0 and 1 — the output hovers, then resolves unpredictably. Seat 1.1 priced misreads of clean levels at about $3.091 \\times 10^{-5}$ per boundary; metastability is different — the signal arrived at the decision edge itself, and no margin can exclude the outcome, only lengthen the odds. That is the honest boundary: digital works because margins (0.4 V per level for TTL, 1.45 V for CMOS) and timing windows were engineered *around* the physics. Push past them, and the physics resumes the conversation.' },
  { kind: 'terms', items: [
    { term: 'Pull-up resistor', def: 'A resistor from a node to the +5 V rail that lifts a released node toward the rail, raising a TTL high above the CMOS $V_{IH(min)}$ of 3.5 V.' },
    { term: 'Rise time', def: 'The time an edge takes to climb through the receiver\'s indeterminate band.' },
    { term: 'Ground bounce', def: 'A momentary lift of the local ground reference from simultaneous switching currents through shared, non-ideal ground.' },
    { term: 'Metastability', def: 'A flip-flop trapped between 0 and 1 by an input change inside the setup/hold window; the output hovers, then resolves unpredictably.' },
  ] },

  { kind: 'heading', text: 'The Doorstep' },
  { kind: 'para', text: 'Everything this lesson built is the raw stock of the computer. Computer Organization assembles the datapath from exactly these parts: adders from the XOR (0110) and AND (0001) gates, registers from the flip-flops whose forbidden window we just met, ALUs that select between them — priced as you now can: 12 gates × 8 ns = 96 ns inside the 500 ns micro-cycle of a 2 MHz clock, and a 16-bit counter at 1 MHz ticking out 65.536 ms timebases for timers and baud-rate dividers.' },
  { kind: 'para', text: 'Chapter 2, **"Boolean Algebra and Logic Gates"**, makes the algebra official. The six truth tables — AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001 — become axioms; identities, De Morgan\'s laws, and the universality of NAND and NOR become theorems you can prove and exploit.' },
  { kind: 'para', text: 'You can now read a logic-family datasheet and compute its noise margins, price a gate-chain delay and a counter wrap, weigh TTL against CMOS on fan-out and static power, and state where the analog world still leaks in. The quiz checks the numbers; the exercises put them to work.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A TTL 74xx output drives a CD4000-series CMOS input, both at 5 V. Which statement is correct?',
      options: [
        'Both levels pass: VOH 2.4 V clears VIH 3.5 V.',
        'The low level fails: VOL 0.4 V exceeds VIL 1.5 V.',
        'A pull-up is needed because VOL 0.4 V sits too far below VIL 1.5 V.',
        'CMOS driving TTL fails identically, so the interface is hopeless either way.',
        'Low passes (VOL 0.4 V vs VIL 1.5 V) but high fails (VOH 2.4 V vs VIH 3.5 V) until a pull-up lifts it toward 5 V.',
      ],
      answer: 4,
      explain: 'The low level passes: 0.4 V is below 1.5 V with 1.1 V to spare. The high level fails: 2.4 V is 1.1 V short of 3.5 V, in the indeterminate band; a pull-up to +5 V repairs it. Option 0: 2.4 V does not clear 3.5 V. Option 1: 0.4 V is below, not above, 1.5 V. Option 2: wrong failing level — the pull-up fixes the high side. Option 3: the reverse direction passes on voltage (0.75 V, 2.95 V), limited only in current.',
    },
    {
      q: 'A 74HC CMOS output drives TTL 74xx inputs; the voltage margins are generous. What limits the fan-out?',
      options: [
        'Voltage: VOHmin 4.95 V is below the TTL VIHmin 2.0 V.',
        'Voltage: VOLmax 0.05 V is above the TTL VILmax 0.8 V.',
        'Current: margins pass (0.75 V low, 2.95 V high), but the CMOS output\'s limited sourcing current runs out over many TTL inputs.',
        'Power: each TTL input burns about 10 mW static, overheating the driver.',
        'Timing: the 8 ns per-gate delay accumulates past 12 loads.',
      ],
      answer: 2,
      explain: 'The voltage audit passes both ways — 0.8 − 0.05 = 0.75 V, 4.95 − 2.0 = 2.95 V — so the cap is current: TTL inputs draw current the small CMOS output stage cannot supply indefinitely. Option 0: 4.95 V clears 2.0 V by 2.95 V. Option 1: 0.05 V is far below 0.8 V. Option 3: the ~10 mW is a TTL gate\'s own dissipation, not a load. Option 4: chain delay (12 × 8 ns = 96 ns) is not fan-out.',
    },
    {
      q: 'An 8-bit ADC spans a 5 V swing. What is its quantization step in seat 1.1\'s resolution ladder?',
      options: [
        '19.531 mV — 5 V divided by 2⁸ = 256 levels.',
        '312.500 mV — the step of an 8-bit converter.',
        '1.221 mV — the smallest step an 8-bit ADC can reach.',
        '0.500 V — the universal step of any 5 V converter.',
        '2.500 V — the step between the two logic levels.',
      ],
      answer: 0,
      explain: 'An 8-bit converter divides 5 V into 256 levels: 5/256 V = 19.531 mV. Option 1: 312.500 mV is the 4-bit step (16 levels). Option 2: 1.221 mV is the 12-bit step (4,096 levels). Option 3: the step depends on resolution — 0.500 V belongs to 10 levels. Option 4: 2.500 V is seat 1.1\'s two-level logic spacing, not an ADC step.',
    },
    {
      q: 'A flip-flop\'s data input changes inside the setup/hold window around the clock edge. What can happen?',
      options: [
        'Nothing: it holds its old value forever.',
        'Nothing: it cleanly captures the new value, slightly late.',
        'The gate burns about 10 mW of extra static power while deciding.',
        'The output may hover at an intermediate voltage for an unpredictable time before resolving to 0 or 1 — metastability, the forbidden window.',
        'The counter fed by it wraps every 65.536 ms.',
      ],
      answer: 3,
      explain: 'Inside the window the cross-coupled structure can land balanced between levels: the output hovers, then resolves unpredictably — metastability, mitigated but never excluded. Option 0: it does resolve, just unpredictably. Option 1: clean capture is guaranteed only outside the window. Option 2: the ~10 mW is TTL static dissipation, unrelated. Option 4: the 65.536 ms wrap is the 2¹⁶ counter\'s period at 1 MHz — a timing fact, not this failure.',
    },
    {
      q: 'From the TTL datasheet-typical levels VOHmin 2.4 V and VIHmin 2.0 V, what is the high-level noise margin NM_H?',
      options: [
        '1.45 V',
        '0.4 V',
        '0.8 V',
        '2.4 V',
        '2.95 V',
      ],
      answer: 1,
      explain: 'NM_H = VOHmin − VIHmin = 2.4 − 2.0 = 0.4 V, the same margin TTL guarantees low-side (NM_L = 0.8 − 0.4). Option 0: 1.45 V is the CMOS margin (4.95 − 3.5). Option 2: 0.8 V is TTL\'s VILmax, a threshold. Option 3: 2.4 V is VOHmin itself. Option 4: 2.95 V is the CMOS-driving-TTL high margin (4.95 − 2.0).',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'From the TTL 5 V datasheet-typical levels — VILmax 0.8 V, VIHmin 2.0 V, VOLmax 0.4 V, VOHmin 2.4 V — compute both noise margins, and compare them with the CD4000 CMOS set (VILmax 1.5 V, VIHmin 3.5 V, VOLmax 0.05 V, VOHmin 4.95 V).',
          solution: [
            'Take the gap definitions: $NM_L = V_{IL(max)} - V_{OL(max)}$ and $NM_H = V_{OH(min)} - V_{IH(min)}$.',
            'So, TTL: $NM_L = 0.8 - 0.4 = 0.4$ V and $NM_H = 2.4 - 2.0 = 0.4$ V.',
            'Now, CMOS: $NM_L = 1.5 - 0.05 = 1.45$ V and $NM_H = 4.95 - 3.5 = 1.45$ V.',
            'Check: both families pass at both levels, but 1.45 V is about 3.6× TTL\'s 0.4 V — the thresholds sit symmetrically on CMOS\'s rail-hugging levels.',
            'Hence, TTL guards each level with 0.4 V; CMOS carries 1.45 V per level, the reserve that let it take over TTL\'s markets.',
          ],
          answer: 'TTL: NM_L = NM_H = 0.4 V; CMOS: NM_L = NM_H = 1.45 V.',
          figures: [
            { caption: 'Noise-margin panels for TTL and CMOS: each margin is the gap between a driver\'s guaranteed output and the load\'s required input.', svg: cf17NoiseMarginSvg() },
          ],
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'A 2¹⁶ counter is fed by a 1 MHz clock. How often does it wrap, and why is that interval useful?',
          solution: [
            'Take the two facts: $2^{16} = 65{,}536$ counts, and a 1 MHz clock has a period of 1 µs.',
            'So, one full sweep costs 65,536 × 1 µs = 65,536 µs.',
            'Now, convert: 65,536 µs = 0.065536 s = 65.536 ms.',
            'Check: one count per clock period gives 65,536 × 1 µs = 65.536 ms — the pinned wrap of 0.065536 s.',
            'Hence, a free 65.536 ms timebase — how counters become timers and baud-rate dividers.',
          ],
          answer: 'It wraps every 65.536 ms (0.065536 s).',
          figures: [
            { caption: 'The 2¹⁶ counter wrap timeline: 65,536 counts of 1 µs each, one full sweep every 65.536 ms.', svg: cf17CounterWrapSvg() },
          ],
        },
        {
          q: 'A TTL 74xx output drives a CD4000 CMOS input at 5 V. Which level passes, which fails, and what single component repairs the failure?',
          solution: [
            'Take the two datasheet sides: TTL out — 0.4 V low, 2.4 V high; CMOS in — 1.5 V low, 3.5 V high.',
            'So, the low level passes: 0.4 V ≤ 1.5 V, margin $1.5 - 0.4 = 1.1$ V.',
            'Now, the high level fails: 2.4 V < 3.5 V — $3.5 - 2.4 = 1.1$ V short, inside the indeterminate band.',
            'Check the repair: a pull-up to +5 V lifts the released node above 3.5 V; the TTL output still pulls low to 0.4 V, so the low margin survives.',
            'Hence, one pull-up resistor fixes the failing high level; the interface then clears both CMOS thresholds.',
          ],
          answer: 'Low passes (margin 1.1 V); high fails by 1.1 V; a pull-up resistor to +5 V repairs it.',
          figures: [
            { caption: 'TTL to CMOS: the high level fails at 2.4 V vs 3.5 V until the pull-up resistor lifts it toward 5 V.', svg: cf17InterfaceSvg() },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'A board is built from 10,000 gates. Compare total static power in TTL (~10 mW per gate) versus CMOS (~10 nW per gate), and state the same-family fan-outs (TTL 74xx: 10 inputs; 74HC: 50 inputs).',
          solution: [
            'Take the per-gate static powers and the gate count of 10,000.',
            'So, the TTL board idles at 10,000 × 10 mW = 100,000 mW = 100 W.',
            'Now, the CMOS board idles at 10,000 × 10 nW = 100,000 nW = 0.1 mW = 100 µW.',
            'Check: 10 mW / 10 nW = $10^6$ — a million-to-one — and 100 W vs 100 µW preserves it; fan-outs are 10 and 50.',
            'Hence, CMOS wins static power by a million-to-one and fan-out by 50 to 10 — why CMOS took the world.',
          ],
          answer: 'TTL ≈ 100 W vs CMOS ≈ 100 µW static (million-to-one); fan-out 10 vs 50.',
        },
        {
          q: 'CMOS drives TTL: compute both voltage margins (CMOS VOLmax 0.05 V, VOHmin 4.95 V; TTL VILmax 0.8 V, VIHmin 2.0 V) and explain why the fan-out is nonetheless limited.',
          solution: [
            'Take the driver\'s output levels and the load\'s input thresholds for CMOS to TTL.',
            'So, $NM_L = 0.8 - 0.05 = 0.75$ V and $NM_H = 4.95 - 2.0 = 2.95$ V — both generous.',
            'Now, the catch: TTL inputs draw current, and the CMOS output\'s sourcing capability is finite — enough loads exhaust the current budget before any voltage margin.',
            'Check the symmetry: TTL to CMOS failed on voltage (2.4 V vs 3.5 V) and passed on current; CMOS to TTL passes on voltage and fails on current.',
            'Hence, 0.75 V and 2.95 V do not by themselves license a large fan-out; the sourcing current decides it.',
          ],
          answer: 'NM_L = 0.75 V and NM_H = 2.95 V; fan-out is capped by the CMOS output\'s current sourcing, not by voltage.',
        },
      ],
    },
  ] },

  // --- Top-up enrichment (retry pass): appended after quiz/exercises per the
  // part-dld11-c / part-dld12-c precedent. Pure addition; no existing block touched.

  { kind: 'heading', text: 'The Unit Recounted: Subtraction, Rows, and Nanoseconds' },
  { kind: 'para', text: 'Run the unit\'s central computation once more, this time aloud, because the skill is a subtraction you can say in one breath. Read the TTL rows: a receiver reads LOW up to $\\text{VIL}_{\\max} = 0.8$ V and the driver\'s worst LOW is $\\text{VOL}_{\\max} = 0.4$ V, so $\\text{NM}_L = 0.8 - 0.4 = 0.4$ V; the driver guarantees $\\text{VOH}_{\\min} = 2.4$ V and the receiver demands $\\text{VIH}_{\\min} = 2.0$ V, so $\\text{NM}_H = 2.4 - 2.0 = 0.4$ V. Now the CMOS rows, same sentence: $1.5 - 0.05 = 1.45$ V low and $4.95 - 3.5 = 1.45$ V high. Four numbers per family, two subtractions, one verdict — and the verdict is comparative, since $1.45$ V is roughly $3.6 \\times$ TTL\'s $0.4$ V. Every margin question on every datasheet this shelf will ever show you is that sentence with different fill-ins.' },
  { kind: 'para', text: 'The six output rows are the unit\'s vocabulary, and they repay recitation as words rather than another drawing. AND is $0001$ — one only when both inputs are one; OR is $0111$ — one when at least one speaks; NAND $1110$ and NOR $1000$ are those answers with every cell flipped, which is what makes each of them universal, able to build any circuit from copies of itself. XOR $0110$ says "different" and XNOR $1001$ says "equal" — the detectors behind seat 1.5\'s parity bit and every comparison the Computer Organization book will run. Sixteen two-input tables exist in principle ($2^4$ output cells, each freely 0 or 1); these six earned names because they are the comparisons designers actually say aloud, and the inventory below is the whole stock.' },
  { kind: 'list', items: [
    'AND — 0001: one only when both inputs are one',
    'OR — 0111: one when at least one input is one',
    'NAND — 1110: the AND row inverted; universal on its own',
    'NOR — 1000: the OR row inverted; universal on its own',
    'XOR — 0110: one when the inputs differ',
    'XNOR — 1001: one when the inputs agree',
    'NOT — $1 \\to 0$, $0 \\to 1$: the one-input flip every inverting gate contains',
  ] },
  { kind: 'para', text: 'Timing prices the same way — by saying the arithmetic out loud. A chain of 12 gates at $8\\,\\text{ns}$ apiece holds a signal back $12 \\times 8\\,\\text{ns} = 96\\,\\text{ns}$: twelve additions, one budget, and the clock period must clear it. The $2\\,\\text{MHz}$ micro-cycle allots $500\\,\\text{ns}$ per beat, so the chain settles inside one beat with room to spare; and a $2^{16}$ counter fed from a $1\\,\\text{MHz}$ clock advances once per $1\\,\\mu\\text{s}$, sweeping its $65{,}536$ states in $65.536\\,\\text{ms}$. Three computations, three sentences — and the timing chapters of the Computer Organization shelf are foreshadowed exactly: every datapath action will be priced like the chain, and every timer built like the counter.' },
  { kind: 'example', title: 'Illustration 4. Say the margins aloud, then spend them on the family comparison.', steps: [
    'Take the TTL rows: $\\text{VIL}_{\\max} = 0.8$ V, $\\text{VOL}_{\\max} = 0.4$ V, $\\text{VOH}_{\\min} = 2.4$ V, $\\text{VIH}_{\\min} = 2.0$ V.',
    'So, aloud: the low margin is $0.8 - 0.4 = 0.4$ V and the high margin is $2.4 - 2.0 = 0.4$ V — the driver\'s worst minus the receiver\'s strictest, on both levels.',
    'Now, the CMOS rows in the same breath: $1.5 - 0.05 = 1.45$ V and $4.95 - 3.5 = 1.45$ V.',
    'Check the spend: $1.45 / 0.4 \\approx 3.6$ on margins, fan-out $50$ against $10$, static power $10\\,\\text{nW}$ against $10\\,\\text{mW}$ — a million-to-one.',
    'Hence four datasheet numbers per family price both safety (margins) and capacity (fan-out, power): the whole family trade in one spoken breath.',
  ], answer: 'TTL margins 0.4 V on both levels; CMOS 1.45 V on both; CMOS wins margins about 3.6x, fan-out 50 vs 10, static power a million-to-one.' },

  { kind: 'heading', text: 'Interfacing Again, the Shadow Again, the Shelf Ahead' },
  { kind: 'para', text: 'The interfacing audit compresses to the same spoken arithmetic, taken in two directions. TTL driving CMOS: the low level passes, $0.4$ V against a $1.5$ V ceiling with $1.5 - 0.4 = 1.1$ V to spare; the high level fails, $2.4$ V against a $3.5$ V demand — $1.1$ V short, inside the indeterminate band — and one pull-up resistor to $+5$ V repairs exactly the failing level. CMOS driving TTL: both voltage margins pass wide, $0.8 - 0.05 = 0.75$ V low and $4.95 - 2.0 = 2.95$ V high, and the limit is current, since TTL inputs draw what a small CMOS output stage cannot source indefinitely. Each direction fails precisely where the other passed — voltage one way, current the other. A designer who can say those two sentences aloud has already audited the interface.' },
  { kind: 'para', text: 'The honest boundary stays honest under repetition. The 8-bit converter of seat 1.1 still resolves a 5 V swing in $2^8 = 256$ steps of $19.531$ mV, so quantization keeps an analog residue at the digital world\'s own front door, whatever the datasheet promises. Rise time still climbs real edges through the indeterminate band; ground bounce still lifts shared grounds while many outputs switch at once; metastability still waits in the flip-flop\'s setup/hold window — the one failure no margin excludes, only renders improbable. The unit\'s entire method — $0.4$ V or $1.45$ V of margin, clock periods that clear the critical path — is engineering *around* the physics, never the physics repealed. Naming the shadow each time a margin is priced is what keeps the pricing honest.' },
  { kind: 'para', text: 'What carries forward is a habit: price time in periods and capacity in states. $T = 1/f$ turned $1\\,\\text{kHz}$ into $1\\,\\text{ms}$ and $1\\,\\text{MHz}$ into $1\\,\\mu\\text{s}$; the same reciprocal turns any Computer Organization clock into a beat budget, and the $65.536\\,\\text{ms}$ sweep of the $2^{16}$ counter at $1\\,\\text{MHz}$ is the seed of every timer, watchdog, and baud-rate divider that shelf builds. Seat 1.6\'s register transfers ride exactly these ticks; chapter 2 turns the six rows into axioms and proves NAND and NOR universal; the datapath assembles from there. The vocabulary inventory, the spoken subtractions, and the priced chains are the kit you carry through the door.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, spoken', text: 'Four sentences answer most of what this unit asks. The margin is the driver\'s worst minus the receiver\'s strictest: $0.4$ V and $0.4$ V for TTL, $1.45$ V and $1.45$ V for CMOS. The chain costs its stages added: $12 \\times 8\\,\\text{ns} = 96\\,\\text{ns}$, cleared by the $500\\,\\text{ns}$ beat of a $2\\,\\text{MHz}$ clock. The family trade is read by ratio: fan-out $50$ against $10$, static power $10\\,\\text{nW}$ against $10\\,\\text{mW}$. The interface fails where the subtraction says it fails: TTL\'s $2.4$ V falls $1.1$ V short of CMOS\'s $3.5$ V until a pull-up lifts it. Say them in order and move on.' },
]


export const blocks1Rc: Block[] = [
  { kind: 'heading', text: 'The Electronics Floor, Recalled' },
  { kind: 'para', text: 'The unit closed by grounding every abstraction in voltages you can measure. Seat 1.7’s datasheet arithmetic is two lines: TTL guarantees its input low below 0.8 V and its output low above no more than 0.4 V, so the low noise margin is $0.8 - 0.4 = 0.4$ V; the high side prices the same, $2.4 - 2.0 = 0.4$ V. CMOS at 10 percent rails swings far wider: $1.5 - 0.05 = 1.45$ V low and $4.95 - 3.5 = 1.45$ V high — three and a half times the margin, which is the quantitative reason CMOS shrugs at the noise TTL sweats over.' },
  { kind: 'para', text: 'The gate layer sits on those margins, and its entire content is six pinned rows: AND answers 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001 across inputs 00, 01, 10, 11 — with NOT turning 1 into 0 and 0 into 1. Timing layered on top: a 1 kHz clock ticks every 1 ms and 1 MHz every 1 us; twelve gates at 8 ns each chain into 96 ns, comfortably inside the 500 ns micro-cycle a 2 MHz clock allots; and a $2^{16}$ counter fed at 1 MHz wraps every 0.065536 s — 65.536 ms, the same $2^{16}$ census seat 1.1 pinned as 65,536.' },
  { kind: 'table', caption: 'The family scoreboard, recalled: margins, drive, power and the timing witnesses.', head: ['property', 'TTL 74xx', 'CMOS CD4000 / 74HC'], rows: [
    ['noise margins', 'NM_L 0.4 V, NM_H 0.4 V', 'NM_L 1.45 V, NM_H 1.45 V'],
    ['fan-out (same family)', '10 inputs', '50 inputs'],
    ['static power per gate', '~10 mW', '~10 nW'],
    ['gate-chain witness', '12 gates at 8 ns = 96 ns', 'same chain, inside the 500 ns micro-cycle'],
    ['counter witness', '2¹⁶ at 1 MHz wraps 65.536 ms', 'identical arithmetic'],
  ] },
  { kind: 'para', text: 'Interfacing closed the loop with a warning worth keeping: TTL’s $V_{OH}$ of 2.4 V cannot satisfy CMOS’s $V_{IH}$ of 3.5 V — a 1.1 V deficit that a pull-up resistor repairs — while the reverse direction passes on margins but pays in sourcing current, which caps fan-out below the datasheet’s 50. And the analog shadow keeps its claim: the 8-bit converter’s 19.531 mV step, rise times, ground bounce and the flip-flop’s forbidden window are all seats 1.1 and 1.7 agreeing that the clean two-level world is a *managed* approximation, priced and defended, not granted.' },
  { kind: 'heading', text: 'The Self-Test and the Bridge' },
  { kind: 'para', text: 'The honest audit is a checklist, not a feeling. Each item below is a skill the unit taught and the exercises beneath will exercise; pass every one cold — no notes, no peeking at the seats — and unit 1 is genuinely yours.' },
  { kind: 'list', marker: 'decimal', items: [
    'State the two-level trade and compute a noise margin or an ADC step from the census.',
    'Run both conversion ladders and verify by the check-back; regroup binary into octal and hex.',
    'Form r’s complements in any base, subtract by adding, and detect overflow by its signature.',
    'Encode and decode an IEEE 754 single by hand, naming sign, biased exponent and fraction.',
    'Compute parity, measure a Hamming distance, and decode a (7,4) word by its syndrome.',
    'Encode and add in BCD with the +6 law; convert binary to Gray and back.',
    'Pack characters into a register and explain what a transfer copies.',
    'Read a logic-family datasheet: margins, fan-out, power, a gate-chain delay, a counter wrap.',
  ] },
  { kind: 'para', text: 'The bridge ahead is short and strong. Chapter 2, **Boolean Algebra and Logic Gates**, takes the six truth tables of seat 1.7 and does something remarkable: it turns them into an algebra. AND becomes multiplication on the set {0, 1}, XOR becomes addition mod 2, NAND and NOR become universal actors from which every other gate is built, and identities like absorption and De Morgan’s laws let a circuit be *simplified on paper* before a single transistor is priced. Unit 1 gave you the spelling; chapter 2 gives you the grammar.' },
  { kind: 'example',
    title: 'Illustration 3. The gate rows are algebra in disguise',
    steps: [
      'Take the AND row 0001 from the pins: it is exactly the multiplication table of {0, 1} — $0 \\cdot 0 = 0$, $0 \\cdot 1 = 0$, $1 \\cdot 1 = 1$.',
      'Now, read XOR’s row 0110 as addition modulo 2: $0 \\oplus 0 = 0$, $0 \\oplus 1 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$ — the same XOR seat 1.5 used for parity and seat 1.6 for Gray conversion.',
      'So, the connection: one operation table served arithmetic (parity, Gray), and chapter 2 will serve simplification (theorems over the same table).',
      'Now, check the universality claim is plausible: NAND’s row 1110 is AND’s row 0001 inverted — so NOT exists already, and NOT + NAND can compose AND and OR.',
      'Hence the bridge holds: the algebra of chapter 2 is not new hardware, it is new *license* over the rows you already know.',
    ],
    answer: 'AND = multiply on {0,1}, XOR = add mod 2, NAND = inverted AND — chapter 2’s algebra operates on seat 1.7’s pinned rows.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Re-running the division ladder on $(725)_{10}$, which stopping rule and resulting width are correct?', options: ['stop when the remainder is 0; 10 bits', 'stop after exactly 10 divisions; 10 bits', 'stop when the remainder repeats; 12 bits', 'stop when the quotient reaches 0; 10 bits', 'stop when the quotient is odd; 9 bits'], answer: 3, explain: 'The integer ladder divides while the quotient is nonzero; the last division $1 \\div 2$ leaves quotient 0 and remainder 1, and the upward read gives $(1011010101)_2$ — 10 bits because $2^9 = 512 \\le 725 < 2^{10}$. (a) is the classic slip: a remainder of 0 can appear mid-ladder and is never the stop signal; (b) counts a coincidence — ten divisions happen to occur here, but the rule is the zero quotient, and "exactly 10" fails for 183 (8 divisions); (c) belongs to the fraction ladder, where repetition is the honest outcome; (e) reads a property nothing in the ladder tracks.' },
    { q: 'Sign-extending $-5$ from 4 bits $(1011)_2$ to 8 bits gives:', options: ['$(00001011)_2$', '$(10001011)_2$', '$(11110101)_2$', 'it cannot be extended', '$(11111011)_2$'], answer: 4, explain: 'Two’s-complement extension copies the sign bit into every new cell: 1011 → 11111011, which still reads $-5$ (the byte weighs $-128 + 64 + 32 + 16 + 8 + 2 + 1 = -5$) — so (e) is right. (a) is zero-extension, which flips the value to $+11$; (b) keeps the old sign cell but zero-fills the rest, reading $-117$ — neither the rule nor the value; (c) inverts the extended bits, reading $-11$; (d) is false — two’s complement is exactly the encoding where extension is always defined, as seat 1.3’s pinned witness $(1011) \\to (11111011)$ shows.' },
    { q: 'The one-ulp witness, recalled bit-exact: what does $0.1 + 0.2$ store as a double?', options: ['exactly 0.3', '0x3FD3333333333334 — one ulp above 0.3', "0x3FD3333333333333 — identical to 0.3's encoding", 'NaN from the rounding', '0x3FC999999999999A — the sum collapsed toward 0.2'], answer: 1, explain: 'The rounded sum lands at 0x3FD3333333333334 while 0.3 itself encodes as 0x3FD3333333333333 — adjacent doubles, which is why the printed residue $0.1 + 0.2 - 0.3$ is $6 \\times 10^{-17}$, not zero — so (b) is right. (a) is the equality myth seat 1.4 dismantled; (c) would make the residue exactly zero — also a myth; (d) is impossible — nothing here is not-a-number; (e) is 0.2’s own encoding, a pattern the sum never visits.' },
    { q: 'A received Hamming(7,4) word reads 1111001, and the syndrome walk computes $s_1 = 1$, $s_2 = 1$, $s_4 = 0$. What is the corrected codeword and its data?', options: ['1101001 with data 0001', '1111111 with data 1111', '0110011 with data 1011', '1111001 — no error, syndrome zero', '1100001 with data 0001'], answer: 0, explain: 'The syndrome $s_4 s_2 s_1 = 011_2 = 3$ names position 3; flipping it turns 1111001 into 1101001 — the pinned codeword for data 0001 — and data positions 3, 5, 6, 7 read 0001. (b) and (c) are the codewords of 1111 and 1011, different data entirely; (d) misreads a nonzero syndrome as clean — syndrome zero is the no-error verdict, and 011 is not zero; (e) flips the wrong cell (position 5), leaving the syndrome nonzero.' },
    { q: 'A 12-gate chain runs at 8 ns per gate inside a micro-cycle clocked at 2 MHz. What is the honest verdict?', options: ['96 ns exceeds the micro-cycle — the chain fails', '96 ns fills the period with no headroom', '96 ns fits — under 20 percent of the 500 ns period', 'the chain actually needs 960 ns', 'the timing cannot be priced from the pins'], answer: 2, explain: 'Twelve gates at 8 ns chain to $12 \\times 8 = 96$ ns; a 2 MHz clock allots $1/2{,}000{,}000 = 500$ ns per micro-cycle; $96 < 500$ with roughly 80 percent headroom. (a) inverts the comparison; (b) would need 96 = 500, absurd; (d) multiplies by ten — that is ten chains, not one; (e) is false — both numbers are pinned, 96 ns and 500 ns, and their quotient is the whole verdict.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute the even-parity and odd-parity bits for the byte 0x35 = 00110101.', solution: [
        'Take the byte 00110101 and count its ones: positions with 1 are $b_5, b_3, b_2, b_0$ — four ones, the pinned count.',
        'So, even parity makes the total even: $4$ is already even, so the even-parity bit is 0 (total 4, even — the pinned verdict).',
        'Now, odd parity makes the total odd: $4 + 1 = 5$, so the odd-parity bit is 1 (total 5, odd — pinned).',
        'Check: the two bits must always differ — 0 and 1 here, as the pins show for every byte with an even one-count.',
        'Hence 0x35 ships as 0 00110101 under even parity and 1 00110101 under odd parity.',
      ], answer: 'even-parity bit 0, odd-parity bit 1' },
      { q: 'Add the digits 8 and 9 in BCD and apply the correction law.', solution: [
        'Take the pinned digit codes: $8 \\to 1000$ and $9 \\to 1001$.',
        'So, the raw binary add: $1000 + 1001 = 1\\,0001$ — a carry leaves the nibble, trigger B of the +6 law.',
        'Now, repair: nibble $0001 + 0110 = 0111$; the carry 1 stands for the tens decade.',
        'Now, read back: decades 1 and 7 spell $17$ — exactly $8 + 9$, the pinned witness.',
        'Check: the repaired nibble 0111 is legal (0000–1001), and the decimal reading matches the binary sum $17$. Hence the law closed the gap.',
      ], answer: '1000+1001 = 1 0001, +0110 gives 0001 0111 = 17' },
    ] },
    { level: 'L2', questions: [
      { q: 'Using 10’s complement arithmetic on four digits, compute $4520 - 8340$ and state the sign of the result.', solution: [
        'Take the subtrahend’s 10’s complement: $10^4 - 8340 = 1660$.',
        'So, add: $4520 + 1660 = 6180$ — no end carry appears.',
        'Now, read the verdict: no carry means the true result is negative; its magnitude is $10^4 - 6180 = 3820$.',
        'Now, check the sign against ordinary arithmetic: $4520 - 8340 = -3820$ — the pinned witness, negative as diagnosed.',
        'Hence $4520 - 8340 = -(3820)$, and the complement machine reported it by refusing the carry.',
      ], answer: '-3820 (no end carry → negative result)' },
      { q: 'Encode $-110.75$ as an IEEE 754 single by hand, field by field.', solution: [
        'Take the magnitude into binary: $110.75 = 1101110.11_2$ — the pinned expansion.',
        'So, normalize: $1101110.11 = 1.10111011 \\times 2^6$ — the binary point walks six places left.',
        'Now, the sign bit: negative, so $s = 1$.',
        'Now, the exponent field: $6 + 127 = 133 = 10000101_2$ — the bias 127 doing its pinned work.',
        'Now, the fraction: the mantissa after the leading 1 is 10111011, padded to 23 bits — 10111011000000000000000.',
        'Check: assemble $1\\,10000101\\,10111011000000000000000$; regrouping in fours gives 1100 0010 1101 1101 1000... = 0xC2DD8000 — the pinned hex.',
        'Hence $-110.75$ stores as 0xC2DD8000, every field accounted for.',
      ], answer: '0xC2DD8000 (sign 1, exponent field 133, fraction 10111011000...0)' },
    ] },
    { level: 'L3', questions: [
      { q: 'A Hamming(7,4) receiver takes the word 1111001. Decode it: find the syndrome, correct the word, and read the data.', figures: [{ caption: 'The syndrome walk: parity votes 1, 1, 0 name position 3; the flip restores 1101001 with data 0001.', svg: cf1RHammingSvg() }], solution: [
        'Take the received word into its positions: $p_1 = 1, p_2 = 1, d_3 = 1, p_4 = 1, d_5 = 0, d_6 = 0, d_7 = 1$ — note $d_3$ arrived as 1, but no legal codeword for data 0001 looks like this.',
        'So, vote the parity circles: $s_1 = 1 \\oplus 1 \\oplus 0 \\oplus 1 = 1$ (positions 1, 3, 5, 7); $s_2 = 1 \\oplus 1 \\oplus 0 \\oplus 1 = 1$ (positions 2, 3, 6, 7); $s_4 = 1 \\oplus 0 \\oplus 0 \\oplus 1 = 0$ (positions 4, 5, 6, 7).',
        'Now, read the syndrome: $s_4 s_2 s_1 = 011_2 = 3$ — position 3 is guilty, and the pins promise the syndrome equals the position.',
        'Now, correct: flip position 3 — $1111001 \\to 1101001$, the pinned codeword for data 0001.',
        'Check: re-vote on 1101001 gives $s_1 = s_2 = s_4 = 0$ — clean; and the word sits in the pinned set (0000→0000000, 0001→1101001, 1011→0110011, 1111→1111111).',
        'Hence the corrected codeword is 1101001 and the delivered data is 0001.',
      ], answer: 'syndrome 3; corrected word 1101001; data 0001' },
      { q: 'Run the full division ladder on $(725)_{10}$: produce the binary, verify by the check-back, then regroup to octal and hex.', figures: [{ caption: 'The ten-step ladder for 725: each row divides by 2, the bit column reads upward to 1011010101.', svg: cf1RConvertSvg() }], solution: [
        'Take 725 down the ladder: $725 \\to 362$ r 1, $362 \\to 181$ r 0, $181 \\to 90$ r 1, $90 \\to 45$ r 0, $45 \\to 22$ r 1, $22 \\to 11$ r 0, $11 \\to 5$ r 1, $5 \\to 2$ r 1, $2 \\to 1$ r 0, $1 \\to 0$ r 1.',
        'So, read upward: $(1011010101)_2$ — ten bits, the pinned spelling.',
        'Now, the check-back: weights under ones are $512 + 128 + 64 + 16 + 4 + 1 = 725$ — exact.',
        'Now, regroup by threes from the right: 1 011 010 101 → $(1325)_8$, the pinned octal.',
        'Now, regroup by fours: 1011 0101 01 → padded 10 1101 0101 → $(2\\text{D}5)_{16}$, the pinned hex.',
        'Check: $(2\\text{D}5)_{16} = 2 \\cdot 256 + 13 \\cdot 16 + 5 = 512 + 208 + 5 = 725$ — all four spellings agree.',
        'Hence $(725)_{10} = (1011010101)_2 = (1325)_8 = (2\\text{D}5)_{16}$, the full pinned round trip.',
      ], answer: '725 = 1011010101 in binary = (1325)8 = (2D5)16, check-back verified' },
    ] },
  ] },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-d): review-shaped enrichment appended after the
  // quiz and exercises blocks, per the part-dld12-c.ts canonical precedent
  // (enrichment lives INSIDE the blocks array, after quiz/exercises: heading
  // + paras + example + callout). Pure append — no existing block touched.
  // PIN LAW: every number below is pinned in pins-dld1.txt or derived from it
  // in one step, stated in prose. No figures, no new SVG builders, no new
  // quiz/exercises items, no markdown.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'The Pinned Witnesses, Re-read as One Story' },
  { kind: 'para', text: 'Every seat left evidence behind, and the evidence is the fastest road back through the unit. This section re-reads the seven pinned witnesses in order, and for each it separates two things a review must never blur: what the seat *proved* — arithmetic checked against the pins, reproducible on paper — and what it merely *named*, an honest signpost toward work the unit deferred. The distinction is itself a review skill: an examiner asks what you can reproduce, a scholar asks what you only repeat, and the paragraphs below answer both questions for each seat in turn.' },
  { kind: 'para', text: 'Seat 1.1 *proved* its pricing arithmetic outright. Two levels over a 5 V swing own 2.500 V of spacing against 0.500 V for ten levels — the 5:1 margin ratio — and under the illustrative Gaussian model with $\\sigma = 0.3$ V, the per-boundary misread probabilities were $3.091 \\times 10^{-5}$ against $4.047 \\times 10^{-1}$, a factor near $13{,}092$. The census priced wire bills the same honest way: 8 wires at two states carry 256 combinations, while 8 ten-level wires would carry 100,000,000 states to guard. What the seat only *named* was noise itself — the $\\sigma = 0.3$ V bell was declared for illustration, never measured on a real gate — and the ADC ladder (8 bits over 5 V, steps of 19.531 mV) priced resolution without measuring a converter. Seat 1.7 later paid that measurement debt in datasheet currency.' },
  { kind: 'para', text: 'Seat 1.2 *proved* the spellings. The round trip $(183)_{10} = (10110111)_2 = (267)_8 = (\\text{B}7)_{16}$, the ten-bit ladder for 725, and the positional reading $(\\text{F2E9})_{16} = 62{,}185$ are all reproducible on demand, and the fraction ladder landed exactly where exactness was available: $(0.625)_{10} = (0.101)_2$ and $(101.101)_2 = 45/8$. It *proved* inexactness where exactness fails, too — $(0.4)_{10}$ walked twelve places and still left remainder $2/5$, a witness that some decimals never terminate in binary. What it only *named* was the boundary of that honesty: binary is exact for fractions whose denominators are powers of two — the pinned $(0.\\text{B}7)_{16} = 183/256$ sits exactly on that line — and approximate everywhere else. Naming the boundary was enough for unit 1; pricing what approximation *costs* became seat 1.4’s job.' },
  { kind: 'para', text: 'Seat 1.3 *proved* that subtraction is addition wearing a complement. The witnesses run clean: $84 - 67$ became $84 + 189 = 273$ with the end carry discarded, leaving 17; $67 - 84$ became $67 + 172 = 239$ with no carry, read honestly as $-(256 - 239) = -17$; and the decimal machine agreed, $8340 + 5480 = 13{,}820$ discarding its carry to 3,820. It *proved* the cage as well: at width 8 the two’s-complement census holds $-128$ to $127$ — 256 patterns — with $-128$ living in exactly one encoding, 0x80, and the overflow signature demonstrated on demand ($64 + 64 = 0x80$, positive plus positive reading negative). What it only *named* was the machine that would run this arithmetic: the method was proved on paper bytes, the silicon adder that discards the carry belongs to later chapters, and the general overflow *theorem* behind the signature stayed a pattern of witnesses.' },
  { kind: 'para', text: 'Seat 1.4 *proved* the packing craft on witnesses you can still rebuild. The small fraction normalizes to $1.01_2 \\times 2^{-3}$ and stores with exponent field 124 as 0x3E200000; the large one to $-1.10111011_2 \\times 2^{6}$ with field 133 as 0xC2DD8000; and the reverse drill unpacked 0x3E100000 back to 0.140625. It *proved* the format’s honesty the hard way — 0.1 and 0.2 each round upward, their sum lands on 0x3FD3333333333334 while 0.3 sits at 0x3FD3333333333333, one ulp apart, and the residue $0.1 + 0.2 - 0.3$ prints 0.00000000000000006. It *proved* the grain: epsilon is $2^{-23} \\approx 1.1920929 \\times 10^{-7}$ in a single, $2^{24} = 16{,}777{,}216$ is the last exact integer a single holds (16,777,217 rounds back down), and $2^{53}$ is where doubles give out. What it only *named* was the reserved territory — exponent fields 0 and 255, home to subnormals, infinities and NaN — pointed at, then bypassed.' },
  { kind: 'para', text: 'Seat 1.5 *proved* protection at three depths. Parity: five pinned bytes drilled the count-the-ones reflex, 0x4F among them — 5 ones, so the even-parity bit is 1. Distance: the laws $d \\geq t + 1$ to detect and $d \\geq 2t + 1$ to correct were checked against a full census in which Hamming(7,4) holds 16 codewords of 128 at minimum distance 3, and the syndrome law — error at position 1 reads syndrome 1, position 3 reads 3, position 6 reads 6 — turned correction into a lookup. Economics: at BER $p = 10^{-3}$, the raw 7-bit word error of 0.006979 collapsed to $2.093 \\times 10^{-5}$, because the code repairs the at-most-one-wrong class it was built for (probability 0.999979). What it only *named* was everything past one-bit correction: distance 4’s SEC-DED and distance 5’s double correction appear in the census as capabilities without codes, and the CRC that Networks actually ships was named as the next shelf’s work.' },
  { kind: 'para', text: 'Seat 1.6 *proved* labeling and its arithmetic. BCD: ten digits occupy sixteen 4-bit states, the six words 1010 through 1111 are orphans, and addition respects the decimal boundary only under the $+0110$ law — $7 + 8$ runs $0111 + 1000 = 1111$, invalid, then repairs to $1\\,0101$, read as 15; the carry case $8 + 9 = 17$ confirms the rule. Gray: all sixteen 4-bit values round-tripped clean in the census, and the 8-bit craft walk took 10110100 to binary 11011000, which is 216. Registers: ’CODE’ packs to 0x434F4445, and the pinned transfer copies value 181 from register R to R2, byte for byte, with no interpretation anywhere in the machinery. What it only *named* was storage beyond the single transfer — register files, memory hierarchies, and the Unicode territory past ASCII’s 128 codes, where the pinned witness U+0905 already costs three bytes (e0a485).' },
  { kind: 'para', text: 'Seat 1.7 *proved* the floor in datasheet arithmetic. TTL’s four guarantees ($V_{IL}$ at 0.8 V, $V_{IH}$ at 2.0 V, $V_{OL}$ at 0.4 V, $V_{OH}$ at 2.4 V) yield noise margins of 0.4 V on both sides; CMOS’s yield 1.45 V on both sides — and the interfacing warning followed in one subtraction, TTL’s 2.4 V output falling 1.1 V short of CMOS’s 3.5 V input requirement. It *proved* timing by the same method: twelve gates at 8 ns chain to 96 ns inside the 500 ns micro-cycle of a 2 MHz clock, and a $2^{16}$ counter fed at 1 MHz wraps every 65.536 ms — seat 1.1’s census of 65,536 wearing a stopwatch. It *proved* the family choice with fan-out 10 against 50 and roughly 10 mW against 10 nW per gate. What it only *named* was the physics underneath: why transistors permit any threshold at all, and how rise times, ground bounce and the flip-flop’s forbidden window erode the clean fiction at speed — the datasheet reports guarantees; deriving them is the analog shelf’s job, and the unit ends exactly where that job begins.' },
  { kind: 'heading', text: 'The Skills Inventory' },
  { kind: 'para', text: 'A review earns its keep when it converts memory into inventory. The table below lists the unit’s eight flagship skills — the same rungs the ladder figure climbed in section 4 — and for each names the seat that taught it, one pinned witness that certifies it, and the downstream shelf that will assume it without re-teaching it. Read the last column as a promise about the future: nothing here is busywork, because every row is a prerequisite that a later course is counting on.' },
  { kind: 'table', caption: 'The unit’s eight flagship skills, inventoried: the seat that taught each, one pinned witness that certifies it, and the shelf that assumes it without re-teaching it.', head: ['skill', 'seat', 'pinned witness', 'the shelf it feeds'], rows: [
    ['price two levels against ten', '1.1', '5:1 spacing ratio; about 13,092x fewer misreads (model)', 'Computer Organization — every bus and register rides two-level signals'],
    ['convert between bases and check back', '1.2', '(183)10 = (10110111)2 = (267)8 = (B7)16', 'Computer Organization — hex dumps and memory spellings'],
    ['negate by complement, read signed bytes', '1.3', '180 → two’s complement 76 = (01001100)2; -128 = 0x80', 'Computer Organization — signed arithmetic; Cryptography — arithmetic mod 2ʷ'],
    ['pack and unpack IEEE 754 words', '1.4', '0.15625 = 0x3E200000; 0.1+0.2 one ulp above 0.3', 'Computer Organization — the floating-point unit’s fields'],
    ['complete a parity promise', '1.5', '0x4F: 5 ones → even-parity bit 1', 'Networks — serial links ship parity bits'],
    ['decode a wounded word by syndrome', '1.5', 'error at position 3 → syndrome 3; 0001 → 1101001', 'Networks — error control; Computer Organization — ECC memory'],
    ['label in codes, hold in registers', '1.6', '’CODE’ packed = 0x434F4445; BCD 7+8 needs +0110', 'Computer Organization — register transfers; Gray — encoders and counters'],
    ['read a logic family’s datasheet', '1.7', 'NM 0.4 V (TTL) vs 1.45 V (CMOS); 96 ns chain', 'digital electronics; chapter 2 — the tables become an algebra'],
  ] },
  { kind: 'para', text: 'Two habits make the inventory stick. First, audit by witness rather than by feeling: for each row, reproduce the pinned number on paper before believing you own the skill — the complement of 180, the parity of 0x4F, the pack of CODE. Second, read the last column forward: the shelves do not re-teach any of this, they *spend* it — Computer Organization assumes you can read a hex dump and a signed byte, Networks assumes parity and distance already mean something to you, and Cryptography inherits the arithmetic of numbers that wrap. A row you cannot reproduce is not a memory lapse; it is a debt the later courses will collect with interest.' },
  { kind: 'heading', text: 'The Cross-Seat Map' },
  { kind: 'para', text: 'Follow the spelling chain first, because it is the unit’s longest seam. Seat 1.2’s census — $2^8 = 256$ patterns in a byte — is not just counting; seat 1.3 turns the same number into a *law*, the two’s complement of $N$ being $2^w - N$, and the pinned witness reads perfectly through it: $256 - 180 = 76$, the same byte the invert-and-add-one walk produces as $(01001100)_2$. Seat 1.4 then borrows the weights again for fractions: normalizing $0.15625$ to $1.01_2 \\times 2^{-3}$ is the point-moving craft of $(101.101)_2 = 45/8$ run in reverse, with the exponent field recording how far the point walked and the bias 127 translating the walk into a stored field. One skill — positional weighting — serves all three seats; what changes is only where the binary point is allowed to sit.' },
  { kind: 'para', text: 'Follow the infrastructure chain second. Seat 1.1 priced the levels that make bits trustworthy; seat 1.6 put the bits in labeled places — a register holds 10110101 and reads as 181, and a transfer to R2 copies the same 181 bit for bit; seat 1.7 then drove those places with timed gates, twelve of them chaining to 96 ns inside a 500 ns micro-cycle. The counter witness closes the loop with the unit’s opening number: a $2^{16}$ counter fed at 1 MHz wraps every 65.536 ms, which is seat 1.1’s census value 65,536 ticking in real time. Even the character codes ride this chain: ASCII’s C, O, D and E pack into 0x434F4445, four bytes sitting in register cells whose voltages stay inside margins a datasheet guarantees.' },
  { kind: 'para', text: 'Follow the protection chain third, and read it as one price list. Parity is the $d = 2$ purchase — one bit detects one flip — and the pinned pair $d(10100011, 00100011) = 1$ is exactly the wound word parity catches, since the wounded spelling carries 3 ones against the agreed even count. Hamming(7,4) is the $d = 3$ purchase: three parity bits wrapped around four data bits buy correction of one error per word, with the syndrome naming the guilty position outright. The economics priced what the purchases are *for*: at BER $p = 10^{-3}$ an unprotected 7-bit word is wrong with probability 0.006979, while after correction only the two-or-more-wrong class survives at $2.093 \\times 10^{-5}$. Detect cheap, correct dear, and let the distance laws set the bill — the arc from one sentinel bit to the sphere-packing bound $k \\leq n - \\log_2(n+1)$ is a single argument about spacing, which is seat 1.1’s idea wearing error-control clothes.' },
  { kind: 'para', text: 'Run the three chains together and the unit compresses to two moves. The census move counts possibilities — $2^8$ byte patterns, $2^{16}$ counter states, 16 codewords in 128 — and every later number is that counting wearing a costume: ranges, field widths, wrap periods, code books. The spacing move separates what must never be confused — voltage levels, codewords at distance $d$, doubles a single ulp apart — and every guarantee the unit issued is that separation priced. Count, then space: those are the verbs, and the seven seats are their conjugations.' },
  { kind: 'heading', text: 'The Honest Edges: What Unit 1 Did NOT Claim' },
  { kind: 'para', text: 'The first honest edge is the one holding everything up: unit 1 never *proved* that two clean levels exist. Seat 1.1’s $13{,}092$-to-1 story is arithmetic inside a chosen model — the Gaussian sketch with $\\sigma = 0.3$ V was declared, not measured — and seat 1.7’s TTL and CMOS rows are *guarantees* a manufacturer prints, not laws derived from device physics. What lies beneath — why a transistor’s curves permit a $V_{OH}$ of 2.4 V at all, and how rise times, ground bounce and the flip-flop’s forbidden window erode the fiction at speed — was named as the analog shadow and deliberately left there. The claim the unit actually made is narrower and stronger: the two-level readout is a *managed* approximation, priced with margins and defended by datasheets, good enough to build everything else on. That is honesty by specification, not proof by physics — and knowing which kind of warrant you hold is itself a unit-one skill.' },
  { kind: 'para', text: 'The second edge sits in error control. Seat 1.5 climbed Hamming(7,4) to its top — census, syndrome law, BER arithmetic — but the shelf above was named, not climbed: the CRC that guards real network frames was invoked only as a detector working at a fraction of the overhead, no polynomial was ever processed, and no distance-4 SEC-DED or distance-5 double-correcting code was constructed even though the census certifies their capabilities. The unit’s protection claim is therefore exactly this: at distance 3, with three parity bits on four data bits, you can correct one flip and *prove* it. Everything stronger is a signpost, and the honest reader says so out loud.' },
  { kind: 'para', text: 'The third edge is reservation by footnote. Floating point bypassed exponent fields 0 and 255 — subnormals, infinities, NaN — after naming them; codes and registers demonstrated one BCD addition, one Gray walk, one packed word and one transfer, then left register files, memory hierarchies and the wider Unicode territory (where the pinned witness U+0905 already costs three bytes, e0a485) to the shelves that own them. In each case the witnesses were chosen to be complete at their own scale: every claim made about 0.15625, about codeword 1101001, or about the byte 181 was verified outright. The scale was kept small on purpose — small enough to audit every number honestly — and the signposts keep the map honest about what lies outside it.' },
  { kind: 'para', text: 'The last edge is a door, not a wall. Unit 1 tabled the six truth rows — AND 0001, XOR 0110, NAND 1110 and their siblings — and Illustration 3 glimpsed that the rows are algebra in disguise, but it simplified nothing: no theorems, no identities, no minimization, no claim about how few gates a function truly needs. That is precisely chapter 2’s territory, **Boolean Algebra and Logic Gates**, where AND becomes multiplication on {0, 1}, XOR becomes addition mod 2, and identities like De Morgan’s turn circuit sketches into smaller circuits. Unit 1 named the grammar’s alphabet; the next chapter writes sentences with it. Arriving at that door carrying all eight skills of the inventory is what ’completion’ honestly means — a foundation is measured by what stands on it.' },
  { kind: 'example', title: 'Illustration 4. Walk one pinned byte through three seats’ machinery: converted, complemented, parity-checked.', steps: [
    'Take the pinned byte 0xA3 — seat 1.5’s spelling witness — and hand it first to seat 1.2’s machinery: as hexadecimal it unpacks to $(10100011)_2$, and by weights it reads $128 + 32 + 2 + 1 = 163$.',
    'So, the conversion output: $(\\text{A}3)_{16} = (10100011)_2 = (163)_{10}$ — one byte, three spellings, the check-back confirming the weights.',
    'Now, seat 1.3’s machinery. Invert every bit: $(10100011)_2 \\to (01011100)_2 = 92$, and check it by the complement law, $255 - 163 = 92$; add one for the two’s complement, $(01011101)_2 = 93$, and check again, $256 - 163 = 93$. Reading the original byte as signed uses the same arithmetic: $163 - 256 = -93$.',
    'Now, seat 1.5’s machinery. The pinned count: $(10100011)_2$ carries 4 ones, so its even-parity bit is 0 and its odd-parity bit is 1. The complemented bytes change the count — $(01011100)_2$ still carries 4 ones, even, but the two’s-complement byte $(01011101)_2$ carries 5, the same count as 0x4F — so its even-parity bit is 1: parity must be recomputed on the byte that actually ships.',
    'Check the error story on the same byte: flip its top bit and the word becomes $(00100011)_2$ — seat 1.5’s pinned distance witness $d(10100011, 00100011) = 1$ — and the wounded spelling carries 3 ones, odd, so even parity raises the alarm while Hamming(7,4) would go further and name the guilty position.',
    'Hence one byte runs the whole unit: 163 spelled three ways, 93 complemented (and $-93$ signed), parity 0 promised and detectably broken at distance 1 — one machine, three seats, every number derived from the pins in one step.',
  ], answer: '0xA3 = (10100011)2 = (163)10; one’s complement (01011100)2 = 92, two’s complement (01011101)2 = 93; even-parity bit 0 on 4 ones, wounded word 00100011 detected at distance 1 (3 ones, odd).' },
  { kind: 'callout', tone: 'insight', title: 'The review’s one-sentence unit', text: 'If the unit had to survive in one sentence, it would be this: count what a wire can say, space what must never be confused, and spend the surplus on trust. The census gives $2^8 = 256$ byte patterns, $2^{16} = 65{,}536$ counter states, 16 codewords in 128; the spacing gives 2.500 V slots, 1.45 V CMOS margins, distance 3 between codewords, doubles one ulp apart; the spending gives parity bits, syndromes, $+0110$ corrections and pull-up resistors. Chapter 2 adds grammar to this vocabulary — and every proof there is still conducted over the same two values, 0 and 1, that seat 1.1 chose and the seven seats made trustworthy.' },
]


export const lesson11: Lesson = {
  id: 'dld-why-two-levels',
  number: '1.1',
  title: 'The Digital Idea: Why Two Levels',
  concepts: ['two-level signals', 'noise margin', 'the 2ⁿ ladder', 'bits per decimal digit', 'ADC resolution', 'binary vs decimal wires', 'the digital idea'],
  objectives: ['explain why hardware prices two distinguishable levels over ten', 'compute state counts, margins and ADC resolution', 'state the founding trade: wires spent for certainty'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-gate-s2'],
  blocks: [...blocks11a, ...blocks11b, ...blocks11c],
}

export const lesson12: Lesson = {
  id: 'dld-number-base-conversions',
  number: '1.2',
  title: 'Number Base Conversions: the Honest Craft',
  concepts: ['positional notation', 'the division ladder', 'the multiplication ladder', 'octal and hex grouping', 'base-r conversion', 'check-back verification'],
  objectives: ['convert integers and fractions between bases 2, 8, 10, 16 and general r', 'use octal/hex as lossless binary compression', 'verify every conversion by the check-back'],
  prerequisites: ['dld-why-two-levels'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-gate-s2'],
  blocks: [...blocks12a, ...blocks12b, ...blocks12c],
}

export const lesson13: Lesson = {
  id: 'dld-complements-and-signed-representation',
  number: '1.3',
  title: 'Complements and Signed Representation',
  concepts: ['r\'s and (r-1)\'s complements', 'two\'s-complement subtraction', 'TMin/TMax/UMax ranges', 'three signed encodings', 'sign extension', 'overflow detection'],
  objectives: ['compute complements in any base and subtract by adding', 'read signed and unsigned bytes honestly', 'detect overflow by its signature'],
  prerequisites: ['dld-number-base-conversions'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2'],
  blocks: [...blocks13a, ...blocks13b, ...blocks13c],
}

export const lesson14: Lesson = {
  id: 'dld-floating-point-fraction-and-exponent',
  number: '1.4',
  title: 'Floating-Point: the Fraction and the Exponent',
  concepts: ['IEEE 754 fields', 'bias 127/1023', 'normalization', 'machine epsilon', 'the 0.1+0.2 witness', 'exactness ceilings 2²⁴/2⁵³', 'subnormals'],
  objectives: ['encode and decode IEEE 754 singles by hand', 'state epsilon and the integer exactness ceilings', 'read the 0.1+0.2 residue honestly'],
  prerequisites: ['dld-complements-and-signed-representation'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-ieee754'],
  blocks: [...blocks14a, ...blocks14b, ...blocks14c],
}

export const lesson15: Lesson = {
  id: 'dld-error-detection-and-correction',
  number: '1.5',
  title: 'Error Detection and Correction: Parity, Hamming',
  concepts: ['parity even and odd', 'XOR as the parity computer', 'Hamming distance', 'the d >= t+1 and d >= 2t+1 laws', 'Hamming(7,4) construction', 'syndrome decoding', 'sphere-packing bound', 'reliability arithmetic'],
  objectives: ['compute even and odd parity for any byte', 'state and apply the two distance laws', 'build and decode Hamming(7,4) by the syndrome', 'price a code with the sphere-packing table'],
  prerequisites: ['dld-why-two-levels', 'dld-complements-and-signed-representation'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2'],
  blocks: [...blocks15a, ...blocks15b, ...blocks15c],
}

export const lesson16: Lesson = {
  id: 'dld-binary-codes-and-storage-registers',
  number: '1.6',
  title: 'Binary Codes and Storage Registers',
  concepts: ['weighted vs non-weighted codes', 'BCD 8421', 'the six invalid BCD words', 'BCD +6 correction', 'excess-3 self-complementing', 'Gray code single-step property', 'binary-Gray conversion', 'ASCII and UTF-8', 'register transfer'],
  objectives: ['encode and decode BCD, excess-3 and Gray by hand', 'apply the BCD +6 correction law', 'pack characters into a 32-bit register', 'explain what a register transfer copies'],
  prerequisites: ['dld-number-base-conversions', 'dld-complements-and-signed-representation'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2'],
  blocks: [...blocks16a, ...blocks16b, ...blocks16c],
}

export const lesson17: Lesson = {
  id: 'dld-digital-electronics-analog-digital-circuits',
  number: '1.7',
  title: 'Digital Electronics: Analog and Digital Circuits',
  concepts: ['transistors as switches', 'logic families TTL and CMOS', 'datasheet voltage levels', 'noise margins NM_L and NM_H', 'the six gate truth tables', 'clock period and propagation delay', 'fan-out and static power', 'family interfacing', 'the analog shadow'],
  objectives: ['read a logic-family datasheet and compute noise margins', 'reproduce the six canonical truth tables', 'price a gate-chain delay and a counter wrap', 'compare TTL and CMOS on fan-out and power'],
  prerequisites: ['dld-why-two-levels', 'dld-number-base-conversions'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-gate-s2', 'cs-dld-csapp-ch2'],
  blocks: [...blocks17a, ...blocks17b, ...blocks17c],
}

export const lesson1R: Lesson = {
  id: 'dld-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: ['the unit arc', 'cross-seat connections', 'review drills on the pinned witnesses', 'whole-unit self-test', 'the bridge to Boolean algebra'],
  objectives: ['recompute the flagship conversions, codes and circuits cold', 'name the connection each seat feeds the next', 'pass a whole-unit self-test'],
  prerequisites: ['dld-why-two-levels', 'dld-number-base-conversions', 'dld-complements-and-signed-representation', 'dld-floating-point-fraction-and-exponent', 'dld-error-detection-and-correction', 'dld-binary-codes-and-storage-registers', 'dld-digital-electronics-analog-digital-circuits'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2', 'cs-dld-ieee754'],
  blocks: [...blocks1Ra, ...blocks1Rb, ...blocks1Rc],
}

export const chapter1: Chapter = {
  number: 1,
  slug: 'binary-systems',
  title: 'Binary Systems',
  summary: 'The digital idea: why two levels price better than ten. Binary numbers and base conversions (the honest craft, cross-referenced to Arithmetic and Number Systems), octal and hexadecimal as compression of binary, complements and signed representation with fixed-point pricing, floating-point representation (the fraction and the exponent - the IEEE 754 guard bits cross-referenced to Computer Organization and Architecture\'s arithmetic chapter), error detection and correction (parity, Hamming distance, the (7,4) syndrome, sphere-packing - COA grows it onto memory), binary codes (BCD and its +6 correction, excess-3, Gray, ASCII and UTF-8) and storage registers, closing at the analog/digital boundary where the electronics floor meets Computer Organization\'s datapath.',
  status: 'complete',
  lessons: [
    lesson11, lesson12, lesson13, lesson14, lesson15, lesson16, lesson17, lesson1R,
  ],
  plannedLessons: [],
}
