import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 1 "Binary Systems" (STAGED CLOSE by the
 * CS RUN 16 swarm, 2026-12-01, under the whole-chapter cadence with the
 * staged-seats amendment: the run's first four seats shipped whole and the
 * remaining three planned lessons + the unit review ride the next fires of
 * the same night). Seats shipped whole: 1.1 'The Digital Idea: Why Two
 * Levels' (V-DLD11, key [2,4,1,0,3]), 1.2 'Number Base Conversions: the
 * Honest Craft' (V-DLD12, [2,4,0,1,3]), 1.3 'Complements and Signed
 * Representation' (V-DLD13, [0,2,4,3,1]), 1.4 'Floating-Point: the
 * Fraction and the Exponent' (V-DLD14, [3,0,1,4,2]) - quiz keys pairwise
 * distinct and disjoint from the CF book's 38-key census. Seats 1.5-1.7
 * + 1.R deferred honestly under the time budget + the gateway
 * empty-response wall (7 of 12 swarm launches died empty; the orchestrator
 * finished the stranded chunks solo per the LANG RUN 1 micro-chunk
 * doctrine) - never thinned, never half-gated.
 *
 * PROVENANCE: ground = the RUN 16 reference scans banked under citation
 * keys `cs-dld-mano-ch1` (Mano, Digital Logic and Computer Design, ch.1 -
 * Drive cs-14, real book), `cs-dld-csapp-ch2` (Bryant & O'Hallaron,
 * Computer Systems: A Programmer's Perspective 3e, ch.2 - Drive cs-09,
 * real book), `cs-dld-gate-s2` (GATE CS syllabus, Digital Logic section),
 * `cs-dld-ieee754` (IEEE 754-2019 standard reference) - all logged in
 * docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute: every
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
    ['2^1', '2'], ['2^2', '4'], ['2^3', '8'], ['2^4', '16'],
    ['2^5', '32'], ['2^6', '64'], ['2^8', '256'], ['2^10', '1,024'],
    ['2^12', '4,096'], ['2^16', '65,536'],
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
    `<text x="34" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc262b" transform="rotate(-90 34 132)">2.5 V spacing</text>`
  const marg10 = `<line x1="322" y1="58" x2="322" y2="196" stroke="#dc2626" stroke-width="1.5"/>` +
    `<text x="316" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc262b" transform="rotate(-90 316 128)">0.5 V spacing</text>`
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
  { kind: 'table', caption: 'The 2^n ladder. Each added wire doubles the number of distinguishable combinations; sixteen wires already address 65,536 states.', head: ['wires n', 'states 2^n'], rows: [
    ['1', '2'], ['2', '4'], ['3', '8'], ['4', '16'], ['5', '32'], ['6', '64'], ['8', '256'], ['10', '1,024'], ['12', '4,096'], ['16', '65,536'],
  ] },
  { kind: 'figure', caption: 'The doubling staircase: ten rungs of the 2^n ladder from 2 states on one wire to 65,536 states on sixteen. Each rung is one added wire; the bar\'s length tracks the state count.', svg: cf11LadderSvg() },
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
    text: String.raw`Hardware keeps its promises at two voltage levels, as the previous lesson argued; human arithmetic wants infinitely many numbers. The bridge between the two is not a device but an agreement — *positional notation* — and it is an agreement your hand has signed before: the mathematics shelf's *Arithmetic and Number Systems* met it first, as pure bookkeeping. This is the hardware meeting. A **base** (also called the **radix**) is a whole number $r \ge 2$ fixing how many digit symbols the system owns: base ten owns the ten symbols $0$ through $9$; base two owns only $0$ and $1$, which is why it is the base the wire speaks — two levels, two digits, one contract; base sixteen borrows the letters $A$ through $F$ to stand for the values ten through fifteen, giving programmers a digit inventory roomy enough to carry memory dumps without drowning in ones and zeros.`,
  },
  {
    kind: 'para',
    text: String.raw`Every base signs the same two-clause contract. **Clause one — the digit inventory:** a numeral in base $r$ is a finite string of digits $d_{n-1}\,d_{n-2}\,\ldots\,d_1\,d_0$, and every digit must satisfy $0 \le d_i \le r-1$; no symbol outside the inventory ever appears. **Clause two — the weights:** the string is worth the sum of each digit times its place value $r^i$, places counted from the right starting at zero. The subscript in $(N)_r$ names which contract the digits are signed under, and it is never decoration: the pencil marks $10110111$ name one value as a binary numeral and quite another as a decimal one. Leading zeros are free — $(0101)_2$ and $(101)_2$ are the same number — because a zero digit contributes nothing wherever it stands. The rightmost place always carries weight $r^0 = 1$, so the rightmost digit is the **least significant** and the leftmost in view is the **most significant**. The table below lays out the weights the three working bases of this chapter sign up to their fifth place.`,
  },
  {
    kind: 'equation',
    latex: String.raw`N \;=\; d_{n-1}\, r^{n-1} \;+\; d_{n-2}\, r^{n-2} \;+\; \cdots \;+\; d_1\, r \;+\; d_0 \;=\; \sum_{i=0}^{n-1} d_i\, r^{i}`,
    note: String.raw`The positional contract, clause two: digits below $r$, weights $r^i$, places counted from the right.`,
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'base (radix)',
        def: String.raw`the number $r$ of digit symbols a positional system owns; every digit of a base-$r$ numeral lies in $0, 1, \ldots, r-1$, and base two is the native tongue of digital hardware.`,
      },
      {
        term: 'positional notation',
        def: String.raw`the convention that a digit's worth depends on its place: $N = \sum d_i\, r^i$. The same digit shapes carry different values under different bases.`,
      },
      {
        term: 'place value (weight)',
        def: String.raw`the factor $r^i$ attached to place $i$, counted from the rightmost place $i = 0$; in binary the weights run $1, 2, 4, 8, 16, \ldots$`,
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
    text: String.raw`A base-$r$ positional system writes a natural number $N$ as a digit string $d_{n-1}\,\ldots\,d_1\,d_0$ with (i) $0 \le d_i \le r-1$ for every place $i$, and (ii) $N = \sum_{i=0}^{n-1} d_i\, r^i$. Both clauses are load-bearing. Clause (i) is a built-in error detector: a $9$ inside a binary numeral, an $8$ inside an octal one, or a $G$ inside a hexadecimal one is not a number at all — it is a typo, and everything built on it inherits the lie. Clause (ii) is the conversion engine: every algorithm in this lesson is clause (ii) read in one direction or the other.`,
  },
  { kind: 'heading', text: 'Decimal to Binary: the Division Ladder' },
  {
    kind: 'para',
    text: String.raw`Clause two tells us exactly what a conversion must find: digits $d_7\,\ldots\,d_0$ with $(183)_{10} = \sum_{i} d_i\, 2^i$. Guessing eight bits and hoping would be misery, so we let division do the digging. The move is to stop reading the weighted sum as one big equation and read it modulo $2$ — to ask not what all the digits are, but what the number leaves behind when it is cut in half. Every term of $\sum d_i\, 2^i$ except the last carries at least one factor of two, so when the number is divided by $2$ all of that folds into the quotient, and the remainder can only be $d_0$ itself. One division buys exactly one digit: the ones-bit, the least significant bit, the parity of the whole number. And the quotient left over is the old number with its last digit sliced off, so the identical question can be asked of it again. Asked again and again, this is the **division ladder**: every rung divides the previous quotient by $2$ and pins the remainder to its right. Nothing else is permitted — no subtraction, no guessing: each rung is one division whose quotient continues downward and whose remainder joins the answer.`,
  },
  {
    kind: 'para',
    text: String.raw`The ladder runs on three rules of craft. First, divide only the quotient — never fold a remainder back into the next division; the remainders are the product, not an ingredient. Second, stop only when the quotient reaches $0$: a ladder stopped early has not finished writing the number. The process always terminates, because each quotient is strictly smaller than the last; $183$ needs exactly eight rungs, which the weights predicted all along — $2^7 = 128 \le 183 < 256 = 2^8$ fixes an eight-bit answer. Third, and here every beginner stumbles: remainders are produced least significant first, but numerals are written most significant first. The bit computed first is the bit written last, so the pinned remainder column must be read bottom to top. Copying it downward in production order yields the mirror image $(11101101)_2$, and nothing about those pencil marks looks wrong — which is precisely why the check-back culture of the next section exists. Figure 1 draws the full ladder for $183$ as a staircase: one row per division, each row stepping right under its own quotient, every remainder pinned, and the read-upward arrow collecting the answer.`,
  },
  {
    kind: 'figure',
    caption: String.raw`Figure 1. The division ladder for $(183)_{10}$: eight rows, each dividing the quotient of the row above by $2$, with the remainder pinned in the right-hand column. Read bottom to top, the column spells $(10110111)_2$.`,
    svg: cf12LadderSvg(),
  },
  {
    kind: 'derivation',
    title: 'Why the remainders are the digits',
    statement: String.raw`Let $(N)_{10} = \sum_{i=0}^{n-1} d_i\, 2^i$ be a decimal number awaiting its binary digits $d_i \in \{0, 1\}$. Two facts about a single division generate the whole conversion.`,
    steps: [
      {
        label: 'Split the weighted sum at the ones place',
        formula: String.raw`N \;=\; 2\Bigl(\sum_{i=1}^{n-1} d_i\, 2^{\,i-1}\Bigr) \;+\; d_0`,
        explanation: String.raw`Every term with $i \ge 1$ owns at least one factor of $2$; only $d_0 \cdot 2^0 = d_0$ stands alone. Pull one factor of $2$ out of the tall part and the lonely digit is all that is left outside the bracket.`,
      },
      {
        label: 'The remainder is the last digit',
        formula: String.raw`N \bmod 2 \;=\; d_0`,
        explanation: String.raw`The bracketed sum is an integer, so modulo $2$ it vanishes completely. What remains is exactly $d_0$: the ones-bit, the parity of $N$ — even numbers end in $0$, odd numbers end in $1$.`,
      },
      {
        label: 'The quotient is the shift',
        formula: String.raw`\Bigl\lfloor N/2 \Bigr\rfloor \;=\; \sum_{i=1}^{n-1} d_i\, 2^{\,i-1}`,
        explanation: String.raw`Discarding the remainder renumbers every surviving place one step down: $d_1$ moves onto the ones place, $d_2$ onto the twos. The quotient is the old numeral with its rightmost digit deleted — the right shift that hardware performs with wires.`,
      },
      {
        label: 'Iterate until the quotient is empty',
        formula: String.raw`d_k \;=\; \Bigl\lfloor N / 2^{k} \Bigr\rfloor \bmod 2`,
        explanation: String.raw`Reapplying the two facts to each new quotient peels $d_1$, then $d_2$, and so on up the places. It must stop: the quotients $183 \to 91 \to 45 \to 22 \to 11 \to 5 \to 2 \to 1 \to 0$ strictly shrink, and a strictly shrinking sequence of whole numbers reaches $0$ after finitely many steps.`,
      },
    ],
    result: String.raw`The ladder emits $d_0$ first and the highest digit last; the remainder column read bottom to top is the binary numeral of $N$.`,
  },
  {
    kind: 'para',
    text: String.raw`The derivation also explains the staircase's shape in Figure 1. After $k$ rungs, the quotient sitting at the left of row $k$ is exactly $\lfloor N / 2^k \rfloor$, and the pinned column so far reads $d_{k-1}\,\ldots\,d_1\,d_0$ from the bottom up. Each rung is therefore a small claim about the same number viewed one place lower — the ladder never changes the value, it only re-homes it, trading a ones-digit for a shorter numeral at every step. That invariant is what makes the ladder trustworthy: nothing is estimated, nothing is carried, every rung is one division and one parity, and the whole eight-rung structure for $183$ can be checked by eye against the pinned remainders $1, 1, 1, 0, 1, 1, 0, 1$.`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 1. Convert $(183)_{10}$ to binary with the division ladder.`,
    steps: [
      String.raw`Take the first rung: $183 = 2 \times 91 + 1$ — quotient $91$, pinned remainder $1$. That $1$ is $d_0$, the ones-bit.`,
      String.raw`So, keep dividing the quotient and nothing else: $91 = 2 \times 45 + 1$, then $45 = 2 \times 22 + 1$, $22 = 2 \times 11 + 0$, $11 = 2 \times 5 + 1$, $5 = 2 \times 2 + 1$, $2 = 2 \times 1 + 0$.`,
      String.raw`Now, the quotient is $1$; the last rung $1 = 2 \times 0 + 1$ pins the final remainder and the ladder stops at quotient $0$ — eight rungs, eight bits, exactly as the weights predicted.`,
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
      String.raw`So, $(10110111)_2 = 1 \cdot 128 + 0 \cdot 64 + 1 \cdot 32 + 1 \cdot 16 + 0 \cdot 8 + 1 \cdot 4 + 1 \cdot 2 + 1 \cdot 1$.`,
      String.raw`Now collect the nonzero weights only: $128 + 32 + 16 + 4 + 2 + 1 = 183$.`,
      String.raw`Check by Horner's doubling: start at the leading $1$, then double-and-add across the row — $1 \to 2 \to 5 \to 11 \to 22 \to 45 \to 91 \to 183$ — precisely the ladder's quotient column read upward, capped by the starting number.`,
      String.raw`Hence $(10110111)_2 = (183)_{10}$, the same endpoint Illustration 1 reached from the other direction.`,
    ],
    answer: String.raw`$(10110111)_2 = (183)_{10}$`,
  },
  {
    kind: 'example',
    title: String.raw`Illustration 3. Weigh a full register word: $(1101001011110101)_2$.`,
    steps: [
      String.raw`Take the sixteen bits in nibbles to keep the products few: $1101 \;|\; 0010 \;|\; 1111 \;|\; 0101$.`,
      String.raw`So, weigh each nibble at its hexadecimal place value: $1101$ is $13 \times 4096 = 53248$; $0010$ is $2 \times 256 = 512$; $1111$ is $15 \times 16 = 240$; $0101$ is $5 \times 1 = 5$.`,
      String.raw`Now add the four products: $53248 + 512 + 240 + 5 = 54005$.`,
      String.raw`Check by reading the same nibbles as hex digits $D, 2, F, 5$: $(D2F5)_{16}$ weighs $13 \cdot 4096 + 2 \cdot 256 + 15 \cdot 16 + 5$ — the identical sum, digit for digit.`,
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
    '<text x="350" y="206" text-anchor="middle" font-size="12" fill="#64748b">value 0.15625 = 1.01 × 2^(-3) · exponent field 124 = 127 + (-3) · fraction 01 then 21 zeros</text>'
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
      main: '1.10111011 × 2^6',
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
    '<svg viewBox="0 0 700 338" role="img" aria-label="Encoding pipeline for -110.75: decimal, binary 1101110.11, normalize to 1.10111011 times 2^6, fields s=1 e=10000101 f=10111011 plus zeros, hex 0xC2DD8000">'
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
      'Figure 2. The encoding pipeline for -110.75: decimal -110.75 → binary 1101110.11 → normalized 1.10111011 × 2^6 → fields s = 1, e = 10000101 (133 = 6 + 127), f = 10111011 plus zeros → hex 0xC2DD8000.',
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
      'Every nonzero binary number, whether it has digits on both sides of the point or only on one side, can be rewritten as 1.f × 2^E with an integer E — without changing its value.',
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
          'A nonzero number has a leftmost 1 somewhere; call its place value 2^k. For 1101110.11 the leading 1 sits at weight 2^6, so k = 6.',
      },
      {
        label: 'Slide the point k places left',
        formula: '(1.\\,b_{k-1}\\ldots b_0\\,b_{-1}\\ldots)_2 \\times 2^{k}',
        explanation:
          'Dividing by 2^k parks the point just after the leading 1; multiplying back by 2^k restores the value, so the slide loses nothing.',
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
    .map((v) => `<text x="${f(X(v))}" y="373" text-anchor="middle" font-size="12" fill="#64748b">${v}</text>`)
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
  <text x="334" y="231" font-size="13" fill="#1e293b">2.500 V → code 128</text>
  <rect x="95" y="75" width="210" height="115" rx="6" fill="none" stroke="#64748b" stroke-width="1"/>
  <text x="200" y="92" text-anchor="middle" font-size="12" fill="#64748b">near mid-scale</text>
  <line x1="125" y1="170" x2="125" y2="100" stroke="#1e293b" stroke-width="1"/>
  <line x1="120" y1="170" x2="300" y2="170" stroke="#1e293b" stroke-width="1"/>
  <path d="M 128 158 H 137.5 V 136 H 213 V 114 H 298" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
  <text x="121" y="140" text-anchor="end" font-size="12" fill="#64748b">127</text>
  <text x="121" y="118" text-anchor="end" font-size="12" fill="#64748b">128</text>
  <text x="213" y="166" text-anchor="middle" font-size="12" fill="#1e293b">2.500 V</text>
  <line x1="213" y1="170" x2="213" y2="173" stroke="#1e293b" stroke-width="1"/>
  <text x="200" y="184" text-anchor="middle" font-size="12" fill="#1e293b">1 step = 19.531 mV</text>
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
    return `<text x="${x}" y="${y0 + 106}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">${d}</text>`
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
      `<rect x="${60 + j * 26}" y="${y - 12}" width="22" height="24" rx="3" fill="${color}" fill-opacity="0.13" stroke="${color}" stroke-opacity="0.8"/>` +
      `<text x="${71 + j * 26}" y="${y + 5}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${b}</text>`
    ).join('')
    return `<text x="50" y="${y + 5}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">${label}</text>` + cells +
      (bits.length > 8 ? `<text x="${60 + 8 * 26 + 8}" y="${y + 5}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="${color}">${bits.slice(9)}</text>` : '')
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
  const tmin = `<text x="50" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626">TMin = -2^7</text>`
  const tmax = `<text x="508" y="${y - 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669">TMax = 2^7 - 1</text>`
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
  { kind: 'para', text: 'The range table is not trivia; it is the tool a designer reaches for when a contract names a bound. The drill: given the largest magnitude a value can reach, choose the width whose $\\text{TMax}$ clears it with room, and check the unsigned twin separately. Three pinned cases. A byte-quantized volume slider with 256 steps: 8 unsigned bits exactly ($\\text{UMax} = 255$, steps 0-255). A bank ledger in integer paise that must reach $\\pm 90$ lakh rupees ($9 \times 10^9$ paise): 32 signed bits only if the ceiling stays under $2^{31} - 1 = 2{,}147{,}483{,}647$ paise - about $\\text{Rs}\\ 21.4$ lakh rupees - so the honest answer is NO: 32 bits cannot hold 90 lakh rupees in paise, and the contract needs 64 bits ($\\text{TMax} = 9{,}223{,}372{,}036{,}854{,}775{,}807$). A 16-bit audio sample signed: $\\pm 32{,}767$ around zero - exactly the width every WAV file uses. Each case is the same three moves: bound, compare with $\\text{TMax}$ (or $\\text{UMax}$), pick the width that clears it.' },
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
    ['single (32-bit)', '127', '3.4028235e+38', '2^-126 = 1.1754944e-38', '2^-149 = 1.4012985e-45'],
    ['double (64-bit)', '1023', '1.7976931348623157e+308', '2^-1022', '2^-1074'],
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
  { kind: 'formula', name: 'The double field map', latex: '(-1)^s \\times 1.f \\times 2^{e-1023}, \quad s \in \{0,1\},\ e \in [1,2046],\ f \in [0, 2^{52})', note: 'bias 1023; the same reserved-edge rules as the single (field 0 subnormal, field 2047 infinity/NaN)' },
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
  const arrow = `<line x1="140" y1="${top + 4}" x2="140" y2="${top + rows.length * rowH - 6}" stroke="#2563eb" stroke-width="1.5" marker-end="url(#ar)"/>` +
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
    g + `<text x="${x0 + 5 * cw - 8}" y="${y + 80}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">= (64275)8</text></svg>`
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
    { q: 'How many bits does one octal digit unpack to, and one hex digit?', options: ['4 and 4', '2 and 4', '3 and 4', '3 and 3'], answer: 2, explain: '8 = 2^3 and 16 = 2^4, so octal digits carry exactly 3 bits and hex digits exactly 4 - that is why the grouping board splits the 16-bit word into triples for (151365)8 and quads for (D2F5)16. Wrong options: 4-and-4 would be hex and... another hex-like base of 16 (a); 2 bits give base 4, never used here (b); 3-and-3 would make hex base 8, which is octal (d).' },
    { q: 'The pinned reading $(F2E9)_{16} = (62{,}185)_{10}$: what does the final digit 9 alone tell you?', options: ['the number is odd and congruent to 9 mod 16', 'the number is divisible by 9', 'the number ends in binary 1001', 'both (a) and (c)'], answer: 3, explain: 'The last hex digit carries only the 2^0..2^3 bits, so the whole number mod 16 is 9 - which makes it odd - and its low nibble unpacks to 1001. Wrong options individually: (a) is true alone, (c) is true alone, and the question asks for the complete claim, so both (d); (b) confuses the digit 9 with divisibility by 9, which the last hex digit says nothing about.' },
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
      ], answer: 'grouping is an identity exactly when b = 2^k' },
    ] },
  ] },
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
    box(120, 70, 380, 34, 'add M + (2^n - N)  (one adder, no subtractor)', '#7c3aed') +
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
    { q: 'On 8 bits, the signed range runs:', options: ['-127 to +127', '-128 to +128', '-128 to +127', '-255 to +255'], answer: 2, explain: 'TMin = -2^7 = -128 (the byte 0x80) and TMax = 2^7 - 1 = 127 (0x7F): one more negative than positive, because zero spends one of the 256 patterns. (a) is the one\'s-complement range; (b) is asymmetric in the wrong direction - +128 has no byte; (d) is an unsigned-flavored guess.' },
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
]


// part-dld14-c.ts — CS RUN 16 orchestrator-solo chunk (gateway wall).
// Sections 7-8 + quiz + exercises of lesson 1.4 'Floating-Point: the
// Fraction and the Exponent'.

function cf14ExEncodeSvg(): string {
  const W = 620, H = 150
  const groups: [string, string, string, string][] = [
    ['s', '0', '#2563eb', 'sign'],
    ['e (8 bits)', '01111111', '#7c3aed', '127 = 2^7 + 0 -> value 1.0 = 1.f x 2^0'],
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
    `<text x="${(x1 + x2) / 2}" y="${y - 14}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706">one ulp = 2^-23 = 1.1920929e-07 (near 1.0)</text>`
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
    { q: 'Machine epsilon for single precision is:', options: ['2^-24, about 5.96e-08', '2^-23, about 1.1920929e-07', '2^-52, about 2.22e-16', 'the smallest subnormal 2^-149'], answer: 1, explain: 'Epsilon is the step from 1.0 to the next representable single: one unit in the last place of the 24-bit significand = 2^-23 (the implicit 1 contributes no step). (a) miscounts the implicit bit; (c) is the double epsilon; (d) is the minimum value, a different edge entirely.' },
    { q: 'Why does a single store 16,777,217 as 16,777,216?', options: ['the value is too large for the exponent field', 'the value needs 25 significant bits but the fraction prices only 24', 'the sign bit overflows', '16,777,217 is prime, so floats round primes'], answer: 1, explain: '2^24 + 1 needs 25 significant bits; with only 24, the candidates 2^24 and 2^24+2 tie in distance and round-to-even stores 2^24 = 16,777,216. (a) confuses the exactness ceiling with the magnitude ceiling - the exponent field is fine here; (c) is nonsense; (d) - primality has nothing to do with rounding.' },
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
      ], answer: '2^-126 then 2^-149' },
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
]


export const lesson11: Lesson = {
  id: 'dld-why-two-levels',
  number: '1.1',
  title: 'The Digital Idea: Why Two Levels',
  concepts: ['two-level signals', 'noise margin', 'the 2^n ladder', 'bits per decimal digit', 'ADC resolution', 'binary vs decimal wires', 'the digital idea'],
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
  concepts: ['IEEE 754 fields', 'bias 127/1023', 'normalization', 'machine epsilon', 'the 0.1+0.2 witness', 'exactness ceilings 2^24/2^53', 'subnormals'],
  objectives: ['encode and decode IEEE 754 singles by hand', 'state epsilon and the integer exactness ceilings', 'read the 0.1+0.2 residue honestly'],
  prerequisites: ['dld-complements-and-signed-representation'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-ieee754'],
  blocks: [...blocks14a, ...blocks14b, ...blocks14c],
}

export const chapter1: Chapter = {
  number: 1,
  slug: 'binary-systems',
  title: 'Binary Systems',
  summary: 'The digital idea: why two levels price better than ten. Binary numbers and base conversions (the honest craft, cross-referenced to Arithmetic and Number Systems), octal and hexadecimal as compression of binary, complements and signed representation with fixed-point pricing, floating-point representation (the fraction and the exponent - the IEEE 754 guard bits cross-referenced to Computer Organization and Architecture\'s arithmetic chapter), binary codes (BCD, Gray, excess-3), error detection and correction codes (parity and the Hamming distance priced - COA grows it onto memory), and storage registers - the medium the whole shelf is written in.',
  status: 'in-progress',
  lessons: [
    lesson11, lesson12, lesson13, lesson14,
  ],
  plannedLessons: [
    'Error Detection and Correction: Parity, Hamming',
    'Binary Codes and Storage Registers',
    'Digital Electronics: Analog and Digital Circuits',
    'Unit 1 Completion Review',
  ],
}
