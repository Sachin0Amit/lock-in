import type { Block } from '../../../src/data/library/types'

function dld4RCensusBarSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const levels: Record<string, string> = { L1: '#059669', L2: '#2563eb', L3: '#7c3aed' }
  const rows = [
    { seat: '4.1', a: 'R1', la: 'L1', b: 'R10', lb: 'L1', note: 'L1 + L1 — voter cover + the six steps' },
    { seat: '4.2', a: 'R2', la: 'L2', b: 'R6', lb: 'L3', note: 'L2 + L3 — FA sum column + ripple trace' },
    { seat: '4.3', a: 'R3', la: 'L3', b: 'R7', lb: 'L2', note: 'L3 + L2 — Booth pair rule + array ANDs' },
    { seat: '4.4', a: 'R4', la: 'L2', b: 'R8', lb: 'L2', note: 'L2 + L2 — excess-3 quartet + Gray chain' },
    { seat: '4.5', a: 'R5', la: 'L1', b: 'R9', lb: 'L3', note: 'L1 + L3 — odd census + equivalence form' },
  ]
  let body = ''
  rows.forEach((r, i) => {
    const y = 56 + i * 40
    body += `<text x="130" y="${y + 17}" font-size="12" fill="#1e293b" text-anchor="end" ${halo}>${r.seat}</text>`
    body += `<rect x="150" y="${y}" width="60" height="24" rx="3" fill="${levels[r.la]}" fill-opacity="0.16" stroke="${levels[r.la]}" stroke-width="1.2"></rect>`
    body += `<text x="180" y="${y + 16}" font-size="11" fill="#1e293b" text-anchor="middle" ${halo}>${r.a}</text>`
    body += `<rect x="214" y="${y}" width="60" height="24" rx="3" fill="${levels[r.lb]}" fill-opacity="0.16" stroke="${levels[r.lb]}" stroke-width="1.2"></rect>`
    body += `<text x="244" y="${y + 16}" font-size="11" fill="#1e293b" text-anchor="middle" ${halo}>${r.b}</text>`
    body += `<text x="290" y="${y + 16}" font-size="11" fill="#64748b" ${halo}>${r.note}</text>`
  })
  const legend: Array<[number, string, string]> = [
    [150, '#059669', 'L1 — recall · apply'],
    [330, '#2563eb', 'L2 — combine'],
    [470, '#7c3aed', 'L3 — synthesize'],
  ]
  const legendSvg = legend
    .map(
      (l) =>
        `<rect x="${l[0]}" y="260" width="16" height="12" rx="2" fill="${l[1]}" fill-opacity="0.16" stroke="${l[1]}" stroke-width="1.2"></rect>` +
        `<text x="${l[0] + 22}" y="270" font-size="11" fill="#64748b" ${halo}>${l[2]}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 620 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of the whole-unit self-test census: five rows, one per seat, each with two question segments coloured by level, plus a legend for L1, L2 and L3.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>The whole-unit self-test — ten questions, two per seat</text>
${body}${legendSvg}
<text x="150" y="302" font-size="11" fill="#64748b" ${halo}>3 × L1 + 4 × L2 + 3 × L3 — ten questions, every answer a pinned witness</text>
</g>
</svg>`
}

export const blocks4Rb: Block[] = [
  {
    kind: 'para',
    text: "The first bridge is the plainest on the map: seat 4.1's procedure feeds seat 4.2's adder. The adder was the procedure's first real client — a problem small enough to tabulate by hand yet rich enough to reward the simplify step, which is exactly where chapter 3's map readings go to work inside chapter 4. The drawing that emerged from the far end of the procedure was the two-half-adder construction with its shared signal $S_1 = x \\oplus y$. The second bridge runs from the adder into seat 4.3: shift-and-add is adders under a shifting discipline — every rung of the $55 = 1011 \\times 0101$ ladder is the same adder re-employed, and the rungs are worth naming again: partial products 1011, 0, 101100 and 0, matching the multiplier bits 1, 0, 1, 0 read LSB first. The same edge carries a second cable, the 2's-complement reading of subtraction, which is why one adder can serve both $x + y$ and $x - y$; that cable deserves its own re-derivation:",
  },
  {
    kind: 'derivation',
    title: 'Why subtraction rides the adder',
    statement:
      "Re-derive the reading that lets a single ripple adder serve both $x + y$ and $x - y$ — the second cable on the map's adder-to-multiplier edge.",
    steps: [
      {
        label: 'Complement',
        formula: "y \\rightarrow y'",
        explanation:
          "The add/subtract control line, when subtraction is ordered, complements every bit of y — and the controlled inverter of seat 4.5, a word XORed with all ones, is precisely the gate for that job.",
      },
      {
        label: 'Add one',
        explanation:
          "The same control line injects a 1 into the ripple chain's initial carry-in, completing the two's complement of y on the fly — complement first, then plus one.",
      },
      {
        label: 'Add',
        formula: "x + y' + 1",
        explanation:
          'The adder now performs an ordinary ripple addition of x, the complemented subtrahend and the injected one — nothing about the hardware has changed at all.',
      },
      {
        label: 'Discard',
        explanation:
          "The final carry-out is dropped, and the bits that remain equal $x - y$ whenever the answer fits the word — the adder never knew it was subtracting.",
      },
    ],
    result:
      "$x - y = x + y' + 1$ with the carry-out discarded — one adder, two operations, and the XOR family doing the switching.",
  },
  {
    kind: 'para',
    text: "The third and fourth bridges cross the map's middle, and both pass through seat 4.4. Run backwards, the codes bridge to chapter 1: BCD, excess-3 and Gray are section 1.6's residents, and seat 4.4's converters are what happens when chapter 3's map machinery is aimed at chapter 1's code table — the six words outside the BCD decade become don't-cares, and those don't-cares are precisely what let the quartet's covers shrink to their minimal sizes. Run forwards, the converters bridge to seat 4.5's XOR family, because a Gray converter is an XOR cascade wearing a code's name: the recovery link $B_2 = B_3 \\oplus G_2$ is a two-input XOR job, nothing more. And the XOR family repays the bridge three separate times across the map: the adder's sum bits are XORs, the Booth window's test is an XOR — the cycle acts exactly when $Q_0 \\oplus Q_{-1} = 1$ — and the Gray chains are XOR links all the way down. One gate family, three engines:",
  },
  {
    kind: 'equation',
    latex: 'S_1 = x \\oplus y \\qquad Q_0 \\oplus Q_{-1} \\qquad B_2 = B_3 \\oplus G_2',
    note: 'The XOR spine in three seats: the half adder\u2019s shared sum signal, the Booth window\u2019s difference test, and the Gray chain\u2019s recovery link. One two-input gate, three engines — the thickest bundle of edges on the concept map.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The XOR spine',
    text: "Every seat in the unit except the first leans on the same two-input gate. The adder's sums are XORs; the Booth test is an XOR of the window pair; the Gray converters are XOR cascades; parity is XOR all the way down. Chapter 2 built the gate from NANDs alone, chapter 3 met it again in the map cells, and unit 4 gave it a job in every engine it shipped. When a circuit in this book genuinely computes, an XOR is usually near the centre of the drawing.",
  },
  {
    kind: 'para',
    text: "The fifth bridge runs from chapter 3 straight into seat 4.4, and it deserves its own paragraph because it is the unit's one explicit extension of earlier law. Chapter 3's two-level NAND/NOR law covers two-level circuits: an AND-OR network becomes a NAND-NAND network in a single substitution stroke, and that is where chapter 3 stopped. Seat 4.4 went beyond it. The block method — draw the network with normal and complemented inputs, substitute the NAND or NOR equivalents gate by gate, then cancel cascaded inverter pairs and absorb single-input inverters by complementing their input variables — converts multilevel networks to NAND-only or NOR-only form, and the cancellation steps are where the multilevel economy actually lives. When the concept map labels this edge *two-level law*, it is labelling an extension, not a repetition: the law grew a storey in this unit, and chapter 5 will keep building on the upper floor.",
  },
  {
    kind: 'para',
    text: "The sixth bridge is the exit, and the map draws it twice: the whole unit drains downwards into chapter 5 and into Computer Organization and Architecture. The hand-built adder becomes the ALU's heart; the array multiplier's 16 AND gates and its carry-save tree become a datapath component; the converter quartet becomes the shape of a decoder's truth table or a ROM's stored pattern; the parity tree becomes an error-checking line item. Chapter 5 will hand you all of this as MSI and LSI catalogue parts — decoders, multiplexers, magnitude comparators, ROM and PLA — and the courses beyond this book will assume them without comment. The map's bottom edges are labelled *hand-built circuits become catalogue parts* and *ALU arithmetic* because that is the entire transaction: unit 4 builds, chapter 5 buys, and Computer Organization and Architecture moves in. Walking the map aloud — every node, every edge, every label — remains the best short review the unit offers: if an edge refuses to be narrated, that edge is your revision homework.",
  },
  {
    kind: 'heading',
    text: 'The Whole-Unit Self-Test: Ten Questions, Three Levels',
  },
  {
    kind: 'para',
    text: "The self-test is the unit's exit examination, and it is built to be audited. Ten questions, labelled R1 through R10, each pinned to one seat witness from the chapter's verification run: the voter's cover, the full adder's sum column, the Booth pair rule, the digit + 3 quartet, the odd-function census, the ripple trace, the array's AND census, the Gray chain link, the equivalence form, and the six-step procedure itself. The levels split three ways — three L1 items that ask you to recall or apply a witness directly, four L2 items that ask you to combine two ideas from inside one seat, and three L3 items that ask you to synthesise across seats — and the census is perfectly even: every seat owns exactly two questions. The bar chart below is the census at a glance, and the roster beneath it is the whole test on one screen.",
  },
  {
    kind: 'figure',
    caption:
      'The self-test census: ten questions, exactly two per seat, coloured by level — green L1 recall · apply, blue L2 combine, violet L3 synthesise. Every answer is a pinned seat witness.',
    svg: dld4RCensusBarSvg(),
  },
  {
    kind: 'list',
    items: [
      'R1 — seat 4.1: produce the voter\u2019s minimal cover from memory.',
      'R2 — seat 4.2: rebuild the full adder from two half adders and name the shared signal.',
      'R3 — seat 4.3: state the Booth pair rule and say why 10 subtracts while 01 adds.',
      'R4 — seat 4.4: verify digit + 3 at the endpoints and write the output quartet.',
      'R5 — seat 4.5: give the odd function\u2019s census and prove the count.',
      'R6 — seat 4.2: trace the ripple $0111 + 0011$ stage by stage, LSB first.',
      'R7 — seat 4.3: justify the array\u2019s 16 AND gates at 4 × 4.',
      'R8 — seat 4.4: write the Gray → binary chain and prove $B_2 = B_3 \\oplus G_2$.',
      'R9 — seat 4.5: derive $xy + x\'y\'$ from the XOR.',
      'R10 — seat 4.1: recite the six steps and name chapter 3\u2019s.',
    ],
  },
  {
    kind: 'para',
    text: "Take it honestly. No notes, no scrolling back, no half-answers: write each response down before you unfold its solution, because the solutions below do not merely state answers — they re-derive them in the Take / So, / Now, / Check / Hence chains this book has used since chapter 1, and a solution that surprises you is a witness you do not yet own. Grade yourself on the chain, not the final line: an answer that arrives without its derivation is a coin flip wearing a verdict. And note which three questions carry solution figures — the ripple re-trace, the Booth decision box and the excess-3 map — because those three artefacts are the unit's most forgettable, which is precisely why they get pictures.",
  },
  {
    kind: 'para',
    text: "Before you begin, one full solution is narrated below at L3 depth, so you can calibrate what full credit looks like. It is the ripple trace — question R6 in the set at the end of this lesson — and it is narrated here deliberately: it is the unit's most representative synthesis item, demanding a stage-by-stage production rather than a recalled sentence. Read the narration once, then take the whole test cold anyway. The narration is the model, not the memory.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. A full-credit L3 solution, narrated — the ripple trace',
    steps: [
      'Take what the question actually demands: not the answer — the answer is a single addition — but the stage-by-stage proof that a ripple adder produces it. Full credit lives in the stages, and the stages must be written in order.',
      'So, set the stage order LSB first, because the carry is born at the bottom and climbs: the operands read $a = 1, 1, 1, 0$ and $b = 1, 1, 0, 0$ from bit 0 upward, with carry-in 0.',
      'Now, stage bit 0: $1 + 1 + 0$ gives sum 0 and carry-out 1. Write the row before moving on — the next stage\u2019s input depends on it.',
      'Now, stage bit 1: $1 + 1 + 1$ gives sum 1 and carry-out 1 — the absorbed carry does not silence the stage\u2019s own overflow.',
      'Now, stage bit 2: $1 + 0 + 1$ gives sum 0 and carry-out 1; then stage bit 3: $0 + 0 + 1$ gives sum 1 and carry-out 0 — the ripple dies at the top.',
      'Check: reading the sum column from bit 3 down to bit 0 gives 1010, and the final carry-out 0 says the four result bits hold the entire answer.',
      'Hence $0111 + 0011 = 1010$ — and when question R6 asks for exactly this trace below, you already know what full credit looks like.',
    ],
    answer: '$0111 + 0011 = 1010$ with carry-out 0 — four stages, three riding carries, one dying at the top.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Recognition is not recall',
    text: "The self-test will feel easy while you read this lesson — every witness sits one paragraph away. The feeling is not the passing. Write each answer before unfolding its solution: if the solution's chain surprises you, the witness was never yours, and the spaced-repetition schedule in the next section is aimed at exactly those surprises.",
  },
]
