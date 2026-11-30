import type { Block } from '../../../src/data/library/types'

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
