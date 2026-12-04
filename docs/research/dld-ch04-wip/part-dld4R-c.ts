import type { Block } from '../../../src/data/library/types'

function dld4RRipplePanelSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const colX = [140, 240, 340, 440]
  const colW = 85
  const colHeads = ['bit 0', 'bit 1', 'bit 2', 'bit 3']
  const rows = [
    { label: 'a', y: 56, h: 28, vals: ['1', '1', '1', '0'], tint: '' },
    { label: 'b', y: 84, h: 28, vals: ['1', '1', '0', '0'], tint: '' },
    { label: 'carry in', y: 112, h: 32, vals: ['0', '1', '1', '1'], tint: '#d97706' },
    { label: 'sum S', y: 144, h: 32, vals: ['0', '1', '0', '1'], tint: '#059669' },
    { label: 'carry out', y: 176, h: 32, vals: ['1', '1', '1', '0'], tint: '#d97706' },
  ]
  let body = ''
  colX.forEach((x, i) => {
    body += `<text x="${x + colW / 2}" y="50" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>${colHeads[i]}</text>`
  })
  rows.forEach((r) => {
    if (r.tint) {
      body += `<rect x="140" y="${r.y}" width="385" height="${r.h}" fill="${r.tint}" fill-opacity="0.10"></rect>`
    }
    body += `<text x="130" y="${r.y + r.h / 2 + 4}" font-size="11" fill="#64748b" text-anchor="end" ${halo}>${r.label}</text>`
    colX.forEach((x, i) => {
      body += `<rect x="${x}" y="${r.y}" width="${colW}" height="${r.h}" fill="none" stroke="#64748b" stroke-opacity="0.4" stroke-width="0.9"></rect>`
      body += `<text x="${x + colW / 2}" y="${r.y + r.h / 2 + 4.5}" font-size="13" fill="#1e293b" text-anchor="middle" ${halo}>${r.vals[i]}</text>`
    })
  })
  return `<svg viewBox="0 0 550 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panel re-tracing the ripple addition of 0111 and 0011: five rows of four columns running from bit 0 to bit 3, with the carry-in, sum and carry-out rows tinted, and the final sum 1010 with carry-out 0.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>Ripple re-trace — 0111 + 0011, columns run LSB → MSB</text>
${body}
<text x="20" y="232" font-size="11" fill="#64748b" ${halo}>each stage\u2019s carry-out becomes the next stage\u2019s carry-in — the ripple rides right</text>
<text x="20" y="248" font-size="11" fill="#64748b" ${halo}>it dies at bit 3: the sum reads 1010 with final carry-out 0</text>
</g>
</svg>`
}

function dld4RBoothBoxSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const cells = [
    { x: 160, y: 66, pair: '00', act: 'shift only', kind: 'neutral' },
    { x: 290, y: 66, pair: '10', act: 'subtract B', kind: 'warn' },
    { x: 160, y: 156, pair: '01', act: 'add B', kind: 'ok' },
    { x: 290, y: 156, pair: '11', act: 'shift only', kind: 'neutral' },
  ]
  const cellSvg = cells
    .map((c) => {
      const cx = c.x + 55
      const stroke = c.kind === 'warn' ? '#d97706' : c.kind === 'ok' ? '#059669' : '#64748b'
      const fill = c.kind === 'warn' ? '#d97706' : c.kind === 'ok' ? '#059669' : '#2563eb'
      const actFill = c.kind === 'neutral' ? '#64748b' : stroke
      const sw = c.kind === 'neutral' ? 1.1 : 1.5
      const fop = c.kind === 'neutral' ? 0.06 : 0.14
      return (
        `<rect x="${c.x}" y="${c.y}" width="110" height="80" rx="8" fill="${fill}" fill-opacity="${fop}" stroke="${stroke}" stroke-width="${sw}"></rect>` +
        `<text x="${cx}" y="${c.y + 38}" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${c.pair}</text>` +
        `<text x="${cx}" y="${c.y + 60}" font-size="11" fill="${actFill}" text-anchor="middle" ${halo}>${c.act}</text>`
      )
    })
    .join('')
  return `<svg viewBox="0 0 560 292" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Booth decision box: a two-by-two grid indexed by the multiplier bit Q0 and the history bit Q minus one, with cells 00 shift only, 10 subtract B, 01 add B and 11 shift only.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>The Booth decision box — the (Q0, Q−1) pair rules the cycle</text>
<text x="215" y="56" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>Q0 = 0</text>
<text x="345" y="56" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>Q0 = 1</text>
<text x="170" y="110" font-size="11" fill="#64748b" text-anchor="end" ${halo}>Q−1 = 0</text>
<text x="170" y="200" font-size="11" fill="#64748b" text-anchor="end" ${halo}>Q−1 = 1</text>
${cellSvg}
<text x="20" y="262" font-size="11" fill="#64748b" ${halo}>the pair watches run boundaries: 01 opens a run of ones (add B), 10 closes it (subtract B)</text>
<text x="20" y="278" font-size="11" fill="#64748b" ${halo}>00 and 11 sit inside or outside a run — nothing to correct, so the cycle just shifts</text>
</g>
</svg>`
}

function dld4RQuartetSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const colX = [120, 158, 196, 234]
  const rowY = [60, 98, 136, 174]
  const cw = 38
  const ch = 38
  const colLab = ['00', '01', '11', '10']
  const rowLab = ['00', '01', '11', '10']
  const idx = [
    ['0', '1', '3', '2'],
    ['4', '5', '7', '6'],
    ['12', '13', '15', '14'],
    ['8', '9', '11', '10'],
  ]
  const val = [
    ['0', '0', '0', '0'],
    ['0', '1', '1', '1'],
    ['X', 'X', 'X', 'X'],
    ['1', '1', 'X', 'X'],
  ]
  let body = ''
  colX.forEach((x, i) => {
    body += `<text x="${x + cw / 2}" y="54" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>${colLab[i]}</text>`
  })
  rowY.forEach((y, i) => {
    body += `<text x="112" y="${y + ch / 2 + 5}" font-size="11" fill="#64748b" text-anchor="end" ${halo}>${rowLab[i]}</text>`
  })
  body += `<text x="139" y="40" font-size="11" font-style="italic" fill="#64748b" text-anchor="middle" ${halo}>CD</text>`
  body += `<text x="112" y="70" font-size="11" font-style="italic" fill="#64748b" text-anchor="end" ${halo}>AB</text>`
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      body += `<rect x="${colX[c]}" y="${rowY[r]}" width="${cw}" height="${ch}" fill="none" stroke="#64748b" stroke-opacity="0.4" stroke-width="0.9"></rect>`
    }
  }
  body += `<rect x="156" y="96" width="82" height="80" rx="6" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-width="1.6"></rect>`
  body += `<rect x="194" y="96" width="82" height="80" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-width="1.6"></rect>`
  body += `<rect x="118" y="134" width="158" height="82" rx="6" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.6"></rect>`
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const vcol = val[r][c] === 'X' ? '#d97706' : '#1e293b'
      body += `<text x="${colX[c] + 4}" y="${rowY[r] + 11}" font-size="10" fill="#64748b" ${halo}>${idx[r][c]}</text>`
      body += `<text x="${colX[c] + cw / 2}" y="${rowY[r] + 28}" font-size="13" fill="${vcol}" text-anchor="middle" ${halo}>${val[r][c]}</text>`
    }
  }
  const legend: Array<[number, string, string, string]> = [
    [66, '#2563eb', 'BD', 'B = 1 rows · D = 1 cols'],
    [111, '#7c3aed', 'BC', 'B = 1 rows · C = 1 cols'],
    [156, '#059669', 'A', 'A = 1 rows — the bottom half'],
  ]
  legend.forEach((l) => {
    body += `<rect x="310" y="${l[0]}" width="18" height="12" rx="2" fill="${l[1]}" fill-opacity="0.14" stroke="${l[1]}" stroke-width="1.4"></rect>`
    body += `<text x="336" y="${l[0] + 10}" font-size="12" font-weight="600" fill="#1e293b" ${halo}>${l[2]}</text>`
    body += `<text x="336" y="${l[0] + 25}" font-size="11" fill="#64748b" ${halo}>${l[3]}</text>`
  })
  body += `<text x="310" y="218" font-size="13" font-weight="600" fill="#1e293b" ${halo}>w = BD + BC + A</text>`
  body += `<text x="310" y="234" font-size="11" fill="#64748b" ${halo}>the care-set ones sit at 5, 6, 7, 8, 9</text>`
  body += `<text x="310" y="250" font-size="11" fill="#64748b" ${halo}>each group borrows don\u2019t-cares</text>`
  return `<svg viewBox="0 0 560 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Karnaugh map for output w of the BCD to excess-3 converter: a four by four grid with row and column headers in Gray order, cell values of 0, 1 and X, and three overlaid groups labelled BD, BC and A landing the cover w equals BD plus BC plus A.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>R4\u2019s map — output w of the BCD → excess-3 converter</text>
${body}
</g>
</svg>`
}

export const blocks4Rc: Block[] = [
  {
    kind: 'heading',
    text: 'Spaced Repetition: What to Re-Practise, and When',
  },
  {
    kind: 'para',
    text: "Every unit leaves two kinds of residue behind: keepers and forgettables. The keepers are the identities and covers that re-derive in seconds — the XOR identities, the majority cover, the equivalence form, the six steps in their order. Once learned, they survive neglect, because each is a short sentence with a logical anchor holding it down. The forgettables are different in kind. The Booth traces and the don't-care-rich map quartets are procedures with state: register windows, run boundaries, care-sets, groups that lean on don't-cares to stay minimal. Procedures with state are what human memory lets fade first, because there is a sequence to lose, not just a sentence. This unit has exactly two forgettables — the Booth pair rule with its traces, and the excess-3 quartet with its map — and the self-test knows it: they are the subjects of two of the three solution figures, with the ripple trace as their close cousin.",
  },
  {
    kind: 'para',
    text: "The schedule is the simple part, and it is deliberately unglamorous. Take the quiz in this lesson today: it is the recognition check, five items, fast, and it warms the witnesses without straining them. Take the self-test the same day, cold, and mark every question whose solution chain surprised you — those surprises are the week's entire homework. Before the week is out, re-take only the surprised items; when chapter 5 opens, re-take all ten. The spacing is the point: a witness re-produced after a gap is worth several re-readings at zero gap, and the two forgettables are exactly the ones the gaps will steal if you let them. The roster below is the priority order.",
  },
  {
    kind: 'list',
    items: [
      'Re-run the Booth pair rule until the 01-adds / 10-subtracts reading is a reflex — say the recoding witness $0111 = 1000 - 0001$ out loud.',
      "Re-draw the excess-3 quartet's w-map from memory: ones at 5, 6, 7, 8 and 9, don't-cares on the six words outside the decade, then read off $w = BD + BC + A$.",
      'Re-walk the six design steps on a problem you have never seen — the procedure is the unit\u2019s spine, and it must survive outside its home examples.',
      "Re-derive $xy + x'y\'$ from the XOR with De Morgan — the equivalence form is a keeper, but only if you can rebuild it.",
      'Re-trace the ripple $0111 + 0011$ once more, stage by stage, and watch the carry die at bit 3.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The two forgettables are the GATE\u2019s favourites',
    text: "Be honest about the stakes: the GATE paper loves precisely the two things this unit lets fade — Booth-style recoding questions and don't-care-rich converter maps. The identities will carry you through the quick items; the forgettables are what separate the strong papers from the rest. Re-practise them first, re-practise them often, and let the keepers look after themselves.",
  },
  {
    kind: 'heading',
    text: 'The Doorstep: Chapter 5 and the Catalogue',
  },
  {
    kind: 'para',
    text: "Chapter 5 is titled *Combinational MSI and LSI Blocks*, and its promise is exactly the concept map's bottom edge: the circuits you built by hand in this unit arrive as catalogue parts. Decoders — your code converter's truth table, packaged and pinned. Multiplexers — the selector circuits the design procedure kept producing whenever a problem asked one wire to choose among many. Magnitude comparators — the equality detector's bigger sibling, with the equivalence cell $xy + x'y'$ at the heart of each bit pair. ROM and PLA — the converter quartet's covers, frozen into a stored pattern and an AND plane. The hand-wired adder, the array's 16 AND gates, the parity tree: all of it becomes line items with datasheets, and the design question shifts from *how do I build this gate by gate* to *which part do I select*.",
  },
  {
    kind: 'para',
    text: "But feel the step down with your foot before you take it. The catalogue does not retire the hand-built understanding: the GATE paper still asks what is inside the package, Computer Organization and Architecture still needs you to know why a carry climbs a ripple chain stage by stage, and every MSI block's behaviour is nothing but a unit 4 truth table wearing a catalogue label. You are not graduating from this material — you are being handed the means of production for it. The quiz below is the last gate before the door, and the ten questions after it are the unit signing its name. Take both cold, grade yourself honestly, and carry the two forgettables into next week on purpose.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Catalogue parts do not retire the hand-built ones',
    text: 'Every MSI block in chapter 5 is a unit 4 circuit that someone else wired for you. The exam questions still ask what is inside the package; the architecture course still asks why the delay is what it is. Buying from the catalogue is cheap — and you already own the factory that makes everything in it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "In this unit's concept map, which edge carries the Booth pair test?",
        options: [
          '4.1 → 4.2 — the procedure meets the adder',
          '4.2 → 4.3 — adders feed shift-and-add',
          '4.3 → 4.4 — arrays feed the converters',
          '4.5 → 4.2 — XOR as the sum bit',
          '4.5 → 4.3 — XOR as the pair test',
        ],
        answer: 4,
        explain:
          "The Booth window's test is an XOR: the cycle acts exactly when $Q_0$ and $Q_{-1}$ differ, so the bridge runs from the XOR family of seat 4.5 into the multiply/divide engine of seat 4.3 — the last option. The first option names the procedure-to-adder edge, where 4.1's six steps meet $x + y$; the second names the adder-to-multiplier edge, which carries shift-and-add and the 2's-complement reading; the third is not an edge of the map at all — the array never feeds the converters; and the fourth is the XOR family's other bridge, the sum-bit signal $S_1 = x \\oplus y$ that lives inside every half adder.",
      },
      {
        q: "Seat 4.1's design procedure has six steps. Which step is the fourth?",
        options: [
          'Derive the truth table',
          'Simplify each output',
          'Draw the logic diagram',
          'Count the inputs and outputs',
          'Assign input and output symbols',
        ],
        answer: 0,
        explain:
          "The six steps run: state the problem, count the inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram — so the truth table is the fourth step, the first option, and the hinge every later step hangs from. Simplify-each-output is the fifth step, and it is the one chapter 3 owns; drawing the diagram is the sixth and last; counting the inputs and outputs is the second; and assigning symbols is the third. Miss the order and you miss the discipline — the truth table must exist before anything can be simplified.",
      },
      {
        q: 'In the ripple trace $0111 + 0011$, the carry-out of bit 1 becomes…',
        options: [
          'the sum bit $S_2$',
          'the final carry-out of the whole adder',
          'the carry-in of bit 2',
          'a don\u2019t-care for the next stage',
          'the overflow flag of the COA reading',
        ],
        answer: 2,
        explain:
          "Ripple wiring is the whole point of the trace: each full adder's carry-out is soldered to the next stage's carry-in, so the carry minted at bit 1 arrives as bit 2's carry-in — the third option, and the pinned trace's bit 2 row indeed reads carry-in 1. The sum bit $S_2$ is bit 2's own output, produced after that carry lands, not the carry itself; the final carry-out is bit 3's carry-out, which reads 0 in this trace; no carry in a ripple chain is ever a don't-care — every one is consumed by the next stage; and an overflow flag belongs to the processor-level story, not to a wire inside this four-stage adder.",
      },
      {
        q: 'The Booth window reads $(Q_0, Q_{-1}) = 10$. What does the cycle do?',
        options: [
          'Shift only',
          'Add the multiplicand B',
          'Add B, then shift twice',
          'Subtract the multiplicand B',
          'Halt — the product is complete',
        ],
        answer: 3,
        explain:
          'The window 10 means the algorithm is sliding out of a run of ones: the run\u2019s bottom is leaving, so the cycle subtracts the multiplicand B — the fourth option — paying for the single add that will settle the whole run, exactly as the recoding witness $0111 = 1000 - 0001$ says: a run is its top minus its bottom. Shift-only is the 00 and 11 answer, for windows inside or outside a run; add-B is the 01 answer, for a run opening at its top; add-then-shift-twice invents a rule that does not exist — every acting cycle adds or subtracts once, then shifts once; and the algorithm stops on a cycle count, never on a pair reading.',
      },
      {
        q: 'Output $w$ of the BCD → excess-3 converter simplifies to…',
        options: ['$BD + BC$', '$BD + BC + A$', '$A + B + C$', "$C'D' + CD$", "$D'$"],
        answer: 1,
        explain:
          "The engine-verified cover of the high output is $w = BD + BC + A$ — the second option: the two product terms catch the mid-decade rows where B is high together with D or C, and the single-literal term A catches the decade's whole top end, so the cover fires exactly on the care-set ones at 5, 6, 7, 8 and 9. $BD + BC$ alone misses the rows 1000 and 1001, where B is 0 but the output must still be 1; $A + B + C$ is neither minimal nor correct — it fires on rows where w is 0; $C'D\' + CD$ is a real cover from the same converter, but it belongs to output y; and $D\'$ likewise belongs to output z — both honest quartet members offered as the wrong answer.",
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
            q: "(R1 · seat 4.1) State the majority voter's minimal cover, and justify in one sentence why each term earns its place.",
            solution: [
              "Take the voter's specification: $M$ must be 1 exactly when at least two of the three inputs are 1 — majority rules, and no tie is possible with an odd panel.",
              'So, list the ways a majority can form: $ab$ when a and b agree on 1, $ac$ when a and c agree, $bc$ when b and c agree — three patterns, and there are no others.',
              'Now, check the unanimous case: $a = b = c = 1$ fires all three terms at once, which is fine — an OR never overcounts.',
              'Check the sparse cases: whenever two or more inputs sit at 0, no product of two uncomplemented literals can survive, so $M$ correctly stays 0.',
              'Hence the minimal cover $M = ab + ac + bc$ — the engine\u2019s unique minimal form, each term one two-way agreement, and the three terms together exhausting every majority.',
            ],
            answer: '$M = ab + ac + bc$ — three agreement terms, the unique minimal cover.',
          },
          {
            q: '(R5 · seat 4.5) The 4-input exclusive-OR is the odd function. State its census and prove the count.',
            solution: [
              'Take the 4-input XOR, $f = a \\oplus b \\oplus c \\oplus d$: by associativity it fires exactly when an odd number of inputs is 1.',
              'So, pair up the 16 input words by flipping the first bit: every word of the form $0bcd$ pairs with $1bcd$, and no word pairs with itself.',
              'Now, within each pair the weights differ by exactly one, so precisely one member carries odd weight — the flip changes the count by one, never by zero or two.',
              'Check that the pairing covers everything: the 16 words split into 8 disjoint pairs, so the odd population is exactly 8.',
              'Hence the census: the odd function fires on 8 of the 16 words — the engine\u2019s count, and the reason a parity checker is just a tree of XOR gates.',
            ],
            answer: '8 of the 16 words — one odd word per first-bit pair.',
          },
          {
            q: '(R10 · seat 4.1) Recite the six steps of the design procedure in order, and name the step that chapter 3 owns.',
            solution: [
              'Take the procedure as seat 4.1 shipped it — a discipline with six named steps, not a suggestion.',
              'So, recite in order: state the problem; count the inputs and outputs; assign symbols; derive the truth table; simplify each output; draw the diagram.',
              'Now, ask which step could not exist before chapter 3: the simplify step — map readings and the tabulation method are precisely the tools that step spends.',
              'Check the ordering logic: nothing downstream can begin before the truth table exists, and nothing upstream cares how minimal the final circuit turns out to be.',
              'Hence the six steps — state, count, assign, tabulate, simplify, draw — with simplify-each-output as chapter 3\u2019s contribution and chapter 4\u2019s constant companion.',
            ],
            answer: 'State, count, assign, tabulate, simplify, draw — the simplify step belongs to chapter 3.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "(R2 · seat 4.2) Rebuild the full adder from two half adders, name the signal they share, and give the engine's sum column.",
            solution: [
              'Take the half adder\u2019s two confessions: sum $S_1 = x \\oplus y$ and carry $C_1 = xy$ — everything a two-bit meeting can say.',
              'So, stand a second half adder on top of the first, feeding it the partial sum and the incoming carry: the final sum is $S = S_1 \\oplus z$.',
              'Now, the second half adder mints its own carry $C_2 = S_1 z$, which fires when the partial sum already overflowed and the incoming carry piles on.',
              'Check that the merge is honest: $C_1$ and $C_2$ can never fire together, because $C_1$ demands $x = y = 1$, which forces $S_1 = 0$ and kills $C_2$ — so a plain OR suffices, $C = C_1 + C_2$.',
              'Hence the construction: two half adders and one OR, sharing $S_1 = x \\oplus y$; the engine\u2019s sum column down the eight rows reads $[0, 1, 1, 0, 1, 0, 0, 1]$.',
            ],
            answer: 'Two half adders plus one OR; the shared signal is $S_1 = x \\oplus y$; sum column $[0, 1, 1, 0, 1, 0, 0, 1]$.',
          },
          {
            q: '(R4 · seat 4.4) BCD → excess-3 is digit + 3. Check the rule at both endpoints of the care set, then write the full output quartet.',
            solution: [
              'Take the rule as a code sentence: excess-3 is BCD pushed up by 3, so the ten care words run from 0011 to 1100 — digit + 3, at every position of the decade.',
              'So, check the endpoints: BCD 0000 maps to 0011 and BCD 1001 maps to 1100 — three added at both ends of the care set, exactly as promised.',
              "Now, drop the ten rows onto four output maps and read the minimal covers off the don't-care-rich grid: $w = BD + BC + A$, $x = B'D + B'C + BC'D\'$, $y = C'D\' + CD$, $z = D\'$.",
              'Check the cheapest output by hand: adding three flips the low bit\u2019s parity every single time — an odd amount added to the digit — so $z = D\'$ is the rule made visible in one literal.',
              'Hence the quartet — four outputs, four covers, one rule — with $w = BD + BC + A$ leading and the other three one map away.',
            ],
            answer:
              "Endpoints 0000 → 0011 and 1001 → 1100; the quartet $w = BD + BC + A$, $x = B'D + B'C + BC'D\'$, $y = C'D\' + CD$, $z = D\'$.",
            figures: [
              {
                caption:
                  "The R4 map for output w: ones at 5, 6, 7, 8 and 9, don't-cares on the six words outside the decade. The three groups — BD in blue, BC in violet, A in green — land the engine-verified cover $w = BD + BC + A$.",
                svg: dld4RQuartetSvg(),
              },
            ],
          },
          {
            q: '(R7 · seat 4.3) Why does the all-combinational 4 × 4 multiplier need 16 AND gates for its partial products, and what does the array trade for its speed?',
            solution: [
              'Take the shift-and-add view: a product is a sum of shifted multiplicands, one offered by each multiplier bit.',
              'So, go combinational: let every multiplier bit meet every multiplicand bit at once, each meeting gated by an AND.',
              'Now, count the meetings: 4 multiplier bits × 4 multiplicand bits = 16 AND gates, each producing one partial-product bit in its proper position.',
              'Check what the ANDs buy: with all partial products present simultaneously, a carry-save adder tree compresses them in one propagation — no accumulator loop, no shift cycles, no cycle counter.',
              'Hence the trade the array makes: 16 AND gates plus the adder tree, spent to turn a sequence of cycles into a single combinational delay.',
            ],
            answer: '16 AND gates — the 4 × 4 meetings — feeding a carry-save tree: one propagation instead of a cycle sequence.',
          },
          {
            q: '(R8 · seat 4.4) Write the Gray → binary decoding chain and prove its key link, $B_2 = B_3 \\oplus G_2$.',
            solution: [
              'Take the encoder\u2019s chain as shipped: $G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$ — each Gray bit is the XOR of neighbouring binary bits.',
              'So, start the recovery at the top: $B_3 = G_3$, because the encoder passes the leading bit through untouched.',
              'Now, use XOR\u2019s self-inverse law on the next link: from $G_2 = B_3 \\oplus B_2$, XOR both sides with $B_3$ and the two $B_3$s annihilate, leaving $B_2 = B_3 \\oplus G_2$ — the R8 link.',
              'Check that the pattern cascades: $B_1 = B_2 \\oplus G_1$ and $B_0 = B_1 \\oplus G_0$, each binary bit recovered by XORing the running binary value with the next Gray bit.',
              'Hence the decoding chain $B_3 = G_3$, $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$ — the encoder run backwards, an XOR cascade exactly of the family seat 4.5 catalogued.',
            ],
            answer:
              '$B_3 = G_3$, then $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$ — self-inverse XOR undoes the encoder link by link.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: '(R3 · seat 4.3) State the Booth pair rule and justify it: why does the window 10 subtract while 01 adds?',
            solution: [
              'Take the window the algorithm watches: the current multiplier bit $Q_0$ and the one-bit history $Q_{-1}$ — a two-bit glance at where the multiplier string is going and where it has been.',
              'So, the rule as shipped: 00 and 11 shift only; 10 subtracts the multiplicand B; 01 adds B — and every acting cycle shifts afterwards.',
              'Now, the justification is a recoding fact: a run of ones is worth its top minus its bottom, the pinned witness $0111 = 1000 - 0001$.',
              'So, when the window reads 01, the string is entering a run: the run\u2019s top bit is arriving now, so the cycle adds B once, at the top — one add standing for the whole run.',
              'Now, when the window reads 10, the string is leaving the run: the run\u2019s bottom must be paid back, so the cycle subtracts B once — the correction that makes the single top-add honest.',
              'Check on the longer pinned witness: $01110 = 10000 - 00010$ — even a run buried mid-string is one top minus one bottom, so the rule needs no special cases.',
              'Hence the economy: at most one add and one subtract per run instead of one add per one-bit — and no sign correction when the string ends.',
            ],
            answer: '00 and 11 shift; 01 adds B at a run\u2019s opening top; 10 subtracts B at its closing bottom — run recoding, one correction per run.',
            figures: [
              {
                caption:
                  'The R3 decision box: the $(Q_0, Q_{-1})$ window rules every cycle — 01 adds B as a run of ones opens, 10 subtracts B as it closes, and 00 or 11 shifts only. The recoding underneath: a run is worth its top minus its bottom, $0111 = 1000 - 0001$.',
                svg: dld4RBoothBoxSvg(),
              },
            ],
          },
          {
            q: '(R6 · seat 4.2) Trace the ripple addition $0111 + 0011$ stage by stage, LSB first, and give the sum and the final carry-out.',
            solution: [
              'Take the operands apart LSB first: $a = 1, 1, 1, 0$ and $b = 1, 1, 0, 0$, with the initial carry-in 0 — the ripple is born at the bottom.',
              'So, stage bit 0: $1 + 1 + 0$ gives sum 0 and carry-out 1 — the very first stage overflows.',
              'Now, stage bit 1: $1 + 1 + 1$ gives sum 1 and carry-out 1 — the incoming carry is absorbed and a fresh one is minted.',
              'Now, stage bit 2: $1 + 0 + 1$ gives sum 0 and carry-out 1 — the ripple rides on through a column with no new operands of its own.',
              'Now, stage bit 3: $0 + 0 + 1$ gives sum 1 and carry-out 0 — the last carry is absorbed and the ripple dies at the top.',
              'Check against the engine\u2019s trace: the carry column reads 1, 1, 1, 0 riding right, exactly the four rows the panel redraws.',
              'Hence $0111 + 0011 = 1010$ with final carry-out 0 — the sum assembled one stage at a time, which is the entire meaning of ripple.',
            ],
            answer: '$0111 + 0011 = 1010$, carry-out 0.',
            figures: [
              {
                caption:
                  'The R6 ripple re-trace of $0111 + 0011$: columns run LSB → MSB, and the tinted rows are the carry river — each stage\u2019s carry-out becomes the next stage\u2019s carry-in, dying at bit 3 to leave sum 1010 and carry-out 0.',
                svg: dld4RRipplePanelSvg(),
              },
            ],
          },
          {
            q: "(R9 · seat 4.5) Derive the equivalence function's sum form $xy + x'y'$ from the XOR, and say what the function detects.",
            solution: [
              'Take equivalence as XOR\u2019s mirror: $x \\odot y = (x \\oplus y)\u2019$ — the function that fires when two bits agree.',
              "So, expand the XOR into its two disagreement patterns: $x \\oplus y = x'y + xy\'$.",
              "Now, complement with De Morgan, factor by factor: $(x'y + xy\')' = (x'y)' \\cdot (xy\')' = (x + y\')(x\' + y)$ — each factor flips only its own literals.",
              "Now, multiply out: $(x + y\')(x\' + y) = xy + x'y\'$ — the two agreement patterns, with the annihilating terms $xx\'$ and $y'y$ falling to zero.",
              'Check the reading: the result is 1 exactly when both bits are 1 or both are 0 — agreement — which is why an equality detector XNORs each bit pair and ANDs the verdicts together.',
              "Hence $x \\odot y = xy + x'y\'$: the equivalence form as a two-pattern sum, the exact mirror of XOR's two disagreements.",
            ],
            answer: "$(x \\oplus y)' = xy + x'y'$ — it detects agreement, the equality detector\u2019s per-bit cell.",
          },
        ],
      },
    ],
  },
]
