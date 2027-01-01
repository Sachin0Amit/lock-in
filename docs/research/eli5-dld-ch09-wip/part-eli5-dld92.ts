
// ==================== seat 92 — part-dld92-a.ts ====================

function dld92PlaPlaneSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const rails: { x: number; t: string }[] = [
    { x: 150, t: 'A' },
    { x: 178, t: 'A′' },
    { x: 206, t: 'B' },
    { x: 234, t: 'B′' },
    { x: 262, t: 'C' },
    { x: 290, t: 'C′' },
  ]
  const pts: { y: number; label: string; expr: string; dots: string[] }[] = [
    { y: 130, label: 'P1', expr: 'A·B', dots: ['A', 'B'] },
    { y: 180, label: 'P2', expr: 'A′·C', dots: ['A′', 'C'] },
    { y: 230, label: 'P3', expr: 'A′', dots: ['A′'] },
    { y: 280, label: 'P4', expr: 'B′·C', dots: ['B′', 'C'] },
    { y: 330, label: 'P5', expr: 'unused', dots: [] },
  ]
  const outs: { x: number; t: string; sum: string[] }[] = [
    { x: 460, t: 'F1', sum: ['P1', 'P2'] },
    { x: 520, t: 'F2', sum: ['P3', 'P4'] },
  ]
  let s = ''
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="92" x2="${r.x}" y2="352" stroke="${muted}" stroke-width="1"/>`
    s += `<text x="${r.x}" y="86" text-anchor="middle" font-size="12" fill="${muted}">${r.t}</text>`
  }
  for (const p of pts) {
    const spare = p.dots.length === 0
    s += `<line x1="118" y1="${p.y}" x2="598" y2="${p.y}" stroke="${spare ? muted : ink}" stroke-width="1.4"${spare ? ' stroke-dasharray="4 3"' : ''}/>`
    s += `<text x="112" y="${p.y + 4}" text-anchor="end" font-size="12" fill="${spare ? muted : ink}">${p.label}</text>`
    s += `<text x="612" y="${p.y + 4}" font-size="12" fill="${spare ? muted : ink}"${spare ? ' font-style="italic"' : ''}>${p.expr}</text>`
  }
  for (const r of rails) {
    for (const p of pts) {
      s += p.dots.includes(r.t)
        ? `<circle cx="${r.x}" cy="${p.y}" r="4" fill="${accent}"/>`
        : `<circle cx="${r.x}" cy="${p.y}" r="3" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  for (const o of outs) {
    s += `<line x1="${o.x}" y1="112" x2="${o.x}" y2="348" stroke="${muted}" stroke-width="1"/>`
    s += `<polygon points="${o.x - 5},348 ${o.x + 5},348 ${o.x},364" fill="${muted}"/>`
    s += `<text x="${o.x}" y="386" text-anchor="middle" font-size="13" fill="${ink}">${o.t}</text>`
  }
  for (const o of outs) {
    for (const p of pts) {
      s += o.sum.includes(p.label)
        ? `<circle cx="${o.x}" cy="${p.y}" r="4" fill="${accent}"/>`
        : `<circle cx="${o.x}" cy="${p.y}" r="3" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  s += `<line x1="360" y1="96" x2="360" y2="352" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4" opacity="0.7"/>`
  s += `<text x="68" y="32" font-size="13" fill="${ink}">The 3 × 5 × 2 teaching PLA — the flagship pair poured in</text>`
  s += `<text x="220" y="64" text-anchor="middle" font-size="11.5" fill="${muted}">programmable AND plane</text>`
  s += `<text x="490" y="64" text-anchor="middle" font-size="11.5" fill="${muted}">programmable OR plane</text>`
  s += `<text x="68" y="414" font-size="12.5" fill="${ink}">F1 = P1 + P2 = A·B + A′·C</text>`
  s += `<text x="68" y="436" font-size="12.5" fill="${ink}">F2 = P3 + P4 = A′ + B′·C</text>`
  s += `<circle cx="440" cy="410" r="4" fill="${accent}"/>`
  s += `<text x="452" y="414" font-size="11.5" fill="${muted}">programmed fuse</text>`
  s += `<circle cx="440" cy="432" r="3" fill="none" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="452" y="436" font-size="11.5" fill="${muted}">unprogrammed site</text>`
  return `<svg viewBox="0 0 700 470" role="img" aria-label="The three by five by two teaching PLA drawn as a fuse map"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

function dld92LutAnatomySvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const bits: number[] = []
  for (let i = 0; i < 16; i++) {
    let ones = 0
    let v = i
    while (v > 0) {
      ones += v % 2
      v = Math.floor(v / 2)
    }
    bits.push(ones % 2)
  }
  const st1y: number[] = []
  for (let k = 0; k < 8; k++) st1y.push(88 + 40 * k)
  const st2y: number[] = []
  for (let m = 0; m < 4; m++) st2y.push((st1y[2 * m] + st1y[2 * m + 1]) / 2)
  const st3y: number[] = []
  for (let n = 0; n < 2; n++) st3y.push((st2y[2 * n] + st2y[2 * n + 1]) / 2)
  const st4y = (st3y[0] + st3y[1]) / 2
  let s = ''
  for (let i = 0; i < 16; i++) {
    const cy = 78 + 20 * i
    const hot = i === 11
    s += `<rect x="88" y="${cy - 9}" width="64" height="18" rx="3" fill="${hot ? accent2 : ink}" fill-opacity="${hot ? 0.12 : 0.05}" stroke="${hot ? accent2 : muted}" stroke-width="${hot ? 2 : 1}"/>`
    s += `<text x="120" y="${cy + 4}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="${hot ? accent2 : ink}">c[${i}] = ${bits[i]}</text>`
  }
  const thin = `stroke="${muted}" stroke-width="1"`
  for (let k = 0; k < 8; k++) {
    s += `<line x1="152" y1="${78 + 40 * k}" x2="246" y2="${st1y[k]}" ${thin}/>`
    s += `<line x1="152" y1="${98 + 40 * k}" x2="246" y2="${st1y[k]}" ${thin}/>`
  }
  for (let m = 0; m < 4; m++) {
    s += `<line x1="286" y1="${st1y[2 * m]}" x2="356" y2="${st2y[m]}" ${thin}/>`
    s += `<line x1="286" y1="${st1y[2 * m + 1]}" x2="356" y2="${st2y[m]}" ${thin}/>`
  }
  for (let n = 0; n < 2; n++) {
    s += `<line x1="396" y1="${st2y[2 * n]}" x2="466" y2="${st3y[n]}" ${thin}/>`
    s += `<line x1="396" y1="${st2y[2 * n + 1]}" x2="466" y2="${st3y[n]}" ${thin}/>`
  }
  s += `<line x1="506" y1="${st3y[0]}" x2="576" y2="${st4y}" ${thin}/>`
  s += `<line x1="506" y1="${st3y[1]}" x2="576" y2="${st4y}" ${thin}/>`
  s += `<line x1="616" y1="${st4y}" x2="656" y2="${st4y}" ${thin}/>`
  const muxBox = (x: number, y: number, hot: boolean) =>
    `<rect x="${x}" y="${y - 9}" width="40" height="18" rx="3" fill="${hot ? success : 'none'}" fill-opacity="${hot ? 0.1 : 0}" stroke="${hot ? success : ink}" stroke-width="${hot ? 2 : 1.1}"/>` +
    `<text x="${x + 20}" y="${y + 4}" text-anchor="middle" font-size="12" fill="${hot ? success : ink}">MUX</text>`
  for (let k = 0; k < 8; k++) s += muxBox(246, st1y[k], k === 5)
  for (let m = 0; m < 4; m++) s += muxBox(356, st2y[m], m === 2)
  for (let n = 0; n < 2; n++) s += muxBox(466, st3y[n], n === 1)
  s += muxBox(576, st4y, true)
  const hotPath = [
    `M 152 298 L 246 ${st1y[5]}`,
    `M 286 ${st1y[5]} L 356 ${st2y[2]}`,
    `M 396 ${st2y[2]} L 466 ${st3y[1]}`,
    `M 506 ${st3y[1]} L 576 ${st4y}`,
    `M 616 ${st4y} L 656 ${st4y}`,
  ]
  for (const d of hotPath) s += `<path d="${d}" fill="none" stroke="${success}" stroke-width="2"/>`
  s += `<polygon points="656,${st4y - 4} 656,${st4y + 4} 666,${st4y}" fill="${muted}"/>`
  s += `<text x="674" y="${st4y + 5}" font-size="12.5" font-weight="600" fill="${success}">F = 1</text>`
  s += `<text x="68" y="30" font-size="13" fill="${ink}">A 4-LUT — 16 SRAM cells read out by a 15-mux tree</text>`
  s += `<text x="68" y="50" font-size="11.5" fill="${muted}">the column holds the 4-input odd-parity function; the traced address is A3 A2 A1 A0 = 1011</text>`
  s += `<text x="266" y="412" text-anchor="middle" font-size="11.5" fill="${muted}">A0 steers 8</text>`
  s += `<text x="376" y="412" text-anchor="middle" font-size="11.5" fill="${muted}">A1 steers 4</text>`
  s += `<text x="486" y="412" text-anchor="middle" font-size="11.5" fill="${muted}">A2 steers 2</text>`
  s += `<text x="596" y="412" text-anchor="middle" font-size="11.5" fill="${muted}">A3 steers 1</text>`
  s += `<text x="370" y="434" text-anchor="middle" font-size="11.5" fill="${muted}">the readout census: 8 + 4 + 2 + 1 = 15 two-input muxes</text>`
  s += `<line x1="68" y1="452" x2="90" y2="452" stroke="${success}" stroke-width="2"/>`
  s += `<text x="96" y="456" font-size="11.5" fill="${muted}">the traced path: address 1011 selects cell c[11] — the tree delivers its bit, 1</text>`
  return `<svg viewBox="0 0 740 480" role="img" aria-label="A four-input LUT with sixteen SRAM cells and a fifteen-mux readout tree"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

export const blocks92a: Block[] = [
  {
    kind: 'heading',
    text: 'The programmable question',
  },
  {
    kind: 'para',
    text: "Think of a plain cookie before any icing goes on. The cookie is bought first. The icing is chosen later. Chips can work the same way. Chapter 5 ended every minimisation story the same way: here is the truth table, here is the two-level netlist, go and buy the gates. Even 5.4's programmable logic array, which let you trade a gate drawing for a program table, arrived as a circuit technique — a fixed part doing one flexible job. This lesson turns that question inside out. What if the chip is bought first — blank, general, identical to ten thousand siblings on the same reel — and the function is poured in afterwards, as data? That single inversion, chip before function, is the whole of programmable logic. It deserves a careful climb. Each rung of the ladder buys the same inversion at a different price in speed, density and honest engineering.",
  },
  {
    kind: 'para',
    text: 'Why would anyone manufacture a blank chip at all? Because variety is expensive. Imagine a toy factory that must build a new mould for every toy it sells. It needs a whole warehouse just for moulds. Now imagine a factory that makes one plain toy and lets you paint it at home. It keeps one mould — and still sells every toy at once. Chips work the same way. A factory that must stock a mask set for every function sells a warehouse of part numbers; a factory that stocks one blank part and a programming fixture sells one part number and every function at once. The same economy serves the bench: a mistake in a fixed part is scrap metal, while a mistake in a programmable part is an edit and a refill. Inventory, iteration and repair all pull in one direction — towards silicon whose function is decided after the silicon exists. That is the commercial engine under the whole ladder, and it has been running for half a century without slowing down.',
  },
  {
    kind: 'para',
    text: 'The honest ladder from PLA to FPGA has four rungs, and each rung answers one question: what, exactly, is programmable? On the first rung the **PLA** programs both of its logic planes, buying the most general two-level form money can purchase. On the second, the **PAL** fixes one plane and programs only the other, trading generality for speed and price. On the third, the **CPLD** scatters whole PAL-family blocks across one die and programs the wiring between them. On the fourth, the **FPGA** replaces the AND-OR structure itself with a sea of **look-up tables**, flip-flops and routing switches, and the function stops being a netlist at all — it becomes a column of bits. Each climb trades some raw speed for scope. And — this is the honest part — no rung retires the rung beneath it.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'PLA — both planes programmable: the most general two-level form money buys, with product terms shared by every output.',
      'PAL — programmable AND, fixed OR: cheaper and faster, but each output sees only its allotted product terms.',
      'CPLD — many PAL-family macrocell blocks plus a programmable interconnect: glue logic at predictable speed.',
      'FPGA — a sea of look-up tables, flip-flops and routing switches: the function itself becomes data.',
    ],
  },
  {
    kind: 'para',
    text: "Two old friends will carry most of the weight. 5.2's mux law — steer a multiplexer with some inputs and feed it constants, and it implements any function of those inputs — returns as the readout mechanism inside every look-up table in this lesson. 5.4's program table, the discipline that mapped a truth table onto a PLA's fuses, returns unchanged as the pin map of every plane we program. When registers appear, they are 6.1's flip-flops wearing macrocell clothes. When speed is priced, it is 7.5's budget arithmetic. When real wires carry real delay, 8.2's hazards are waiting, exactly as before. Nothing in this chapter is new logic. It is the logic you already own, re-housed so that the housing is bought and the logic is poured.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The one question behind the ladder',
    text: 'Every programmable-logic architecture is an answer to a single question: what does the manufacturer ship blank, and what does the user pour in? A PLA pours two planes of fuses. A PAL pours one. A CPLD pours macrocell choices and the wiring between blocks. An FPGA pours the truth tables themselves — the function is data. In five-year-old words: the shop sells an empty lunchbox, and you choose what goes inside — a small snack box (the PLA), one shelf of treats (the PAL), several small boxes with strings between them (the CPLD), or the whole menu written out as a list (the FPGA). Hold that question steady and every architecture you meet, in this chapter or in a datasheet, reads like a sentence you already know.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Programmable logic device',
        def: 'a chip that arrives with its logic not yet decided — you configure it after it is made; the PLA, the PAL and its GAL descendants, the CPLD and the FPGA are all members of the family.',
      },
      {
        term: 'Configuration bit',
        def: 'one unit of the data you pour into a blank part: one fuse choice, one switch setting, or one SRAM cell of a look-up table.',
      },
      {
        term: 'Sum-of-products form',
        def: "a function written as an OR of ANDed literals, like $A\\cdot B + A'\\cdot C$ — the native shape of every AND-OR array in this lesson.",
      },
      {
        term: 'Plane',
        def: 'a regular grid of programmable crossings inside an AND-OR array: the AND plane builds the product terms, and the OR plane sums them into outputs.',
      },
      {
        term: 'Fuse site',
        def: 'one programmable crossing of an input rail and a product line — you leave it open, or the programming step makes it connected.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The PLA rung: two planes you can program',
  },
  {
    kind: 'para',
    text: "A PLA is two grids and nothing more. Picture two wire fences crossed over each other, with a tiny choice waiting at every crossing. Each input is buffered into both polarities, so input A enters the **AND plane** on two rails, A and A′, and B and C do the same. Horizontal product lines cross all the rails, and at every crossing sits a **fuse site**. Leave it open, and that rail does not exist for that line. Program it, and the literal joins the product. A line fused to A and B computes $A\\cdot B$. A line fused to A′ alone computes $A'$, ignoring B and C entirely. The product lines then cross a second grid, the **OR plane**, where each output's OR gate is fused to whichever terms its function names. That is the whole machine. One plane manufactures a shared pool of product terms. The other sums selected terms into every output at once.",
  },
  {
    kind: 'para',
    text: "This is 5.4's program table, read as a fuse map. The table's inputs columns tell the AND plane which rails to fuse. Its outputs columns tell the OR plane which lines each OR gate takes. Nothing about the discipline changed between the textbook page and the banked flagship part — only the scale, and we will price that honestly in a page. The pair we will program everywhere in this lesson is the one the census arithmetic hangs on:",
  },
  {
    kind: 'equation',
    latex: "F_1 = A\\cdot B + A'\\cdot C, \\qquad F_2 = A' + B'\\cdot C",
    note: 'the teaching flagship pair — two outputs over three inputs; every census in this lesson is priced against this pair.',
  },
  {
    kind: 'para',
    text: "Count with me, because counting is the whole discipline. $F_1$ is a sum of two products, so it occupies two product lines: $A\\cdot B$ and $A'\\cdot C$. $F_2$ likewise occupies two: $A'$ and $B'\\cdot C$. The shared plane must hold the DISTINCT terms — the union of what the outputs need, not the sum of their needs. Here all four are different: $A'\\cdot C$ is a narrower term than $A'$, and neither equals $A\\cdot B$ or $B'\\cdot C$. So the plane needs exactly four product lines. That fills a four-line plane to the brim, with nothing to spare. The honest census adds one more column and specifies the teaching array as 3 inputs × 5 product terms × 2 outputs. That fifth line is not padding. It is the PLA's whole argument carried in a single slot, as the PAL rung will presently demonstrate.",
  },
  {
    kind: 'figure',
    caption:
      'The teaching PLA drawn as a fuse map. Six input rails — A, A′, B, B′, C, C′ — cross five shared product lines in the programmable AND plane. Seven filled dots tie in the four distinct terms A·B, A′·C, A′ and B′·C, and the programmable OR plane sums P1 + P2 into F1 and P3 + P4 into F2. The fifth column stands unprogrammed — the honest census’s spare slot.',
    svg: dld92PlaPlaneSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Program the teaching PLA',
    steps: [
      'Take the pair above and the 3 × 5 × 2 array of the figure. It has six input rails (A, A′, B, B′, C, C′), five product lines P1 to P5, and two OR gates F1 and F2 waiting on the right.',
      "So, fuse the AND plane line by line: P1 takes A and B; P2 takes A′ and C; P3 takes A′ alone; P4 takes B′ and C. Every other crossing on those lines stays open. A rail that is not fused simply does not exist for that term.",
      "Now, the OR plane: F1's gate is fused to P1 and P2, giving $F_1 = A\\cdot B + A'\\cdot C$. F2's gate is fused to P3 and P4, giving $F_2 = A' + B'\\cdot C$.",
      'Check the fuse count against the drawing: seven AND-plane dots (two + two + one + two) and four OR-plane dots. That is eleven programmed fuses, on a field of thirty AND sites and ten OR sites.',
      'Hence the program table is the pin map: the same table 5.4 taught, one dot per entry, with the fifth line left untouched as the census’s spare.',
    ],
    answer: 'Eleven fuses: seven in the AND plane, four in the OR plane; P5 stays blank.',
  },
  {
    kind: 'table',
    caption:
      'The teaching PLA’s program table: 1 fuses the true rail, 0 fuses the complement rail, – leaves the rail untouched; the outputs columns name each sum.',
    head: ['Product line', 'A', 'B', 'C', 'Term', 'F1', 'F2'],
    rows: [
      ['P1', '1', '1', '–', 'A·B', '1', '0'],
      ['P2', '0', '–', '1', 'A′·C', '1', '0'],
      ['P3', '0', '–', '–', 'A′', '0', '1'],
      ['P4', '–', '0', '1', 'B′·C', '0', '1'],
      ['P5', '–', '–', '–', 'spare', '0', '0'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'Pouring a pair of functions into a PLA',
    lines: [
      { code: 'for each output: write the function as a sum of products', note: 'two-level form is the array’s native tongue' },
      { code: 'collect the DISTINCT product terms across all outputs', note: 'the shared plane keeps one line per distinct term' },
      { code: 'count the lines and size the plane', note: 'four terms fill a four-line plane, so the honest census buys five' },
      { code: 'for each line, fuse the rails its term names — 1 for true, 0 for complement, – for untouched', note: 'the inputs columns of the program table' },
      { code: 'for each output, fuse its OR gate to the lines its sum names', note: 'the outputs columns' },
      { code: 'leave the spare lines untouched', note: 'growth room is capacity, not waste' },
    ],
  },
  {
    kind: 'para',
    text: "Notice what the A′ line quietly teaches: a product term does not have to name every input. P3 ignores B and C entirely — for that term they are don't-cares. So a one-literal term lives happily in a three-input plane. Which terms to form at all is the minimisation question of chapters 3 through 5: the K-map or the algebra picks the cheapest term set, and the PLA merely hosts whatever set you bring. That is why the program table, not the fuse pattern, is the real design document. It is the minimised function written in the array's own handwriting. And two different fuse maps can carry the same table.",
  },
  {
    kind: 'para',
    text: "Now the scale. The banked flagship of 5.4's extract is the 82S100-class array: 16 inputs, 48 product terms, 8 outputs. Read those numbers as a census of the machine we just built. Sixteen inputs arrive on thirty-two true-and-complement rails. Forty-eight shared product lines cross them. Eight OR gates wait on the right. Our flagship pair would cost the big part almost nothing — four of the forty-eight lines and two of the eight OR gates, leaving the plane forty-four lines deep for every other function the board needs. The program table that filled five lines fills forty-eight with the same discipline: one more column of dots, that is all.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 82S100 and the one-time fuse',
    text: 'The classic PLA flagship was a bipolar part with real fuses: programming literally blew the unwanted links open, and a mistake on line one meant a new chip. The discipline this demanded is worth admiring. The program table was checked twice, because it was the only copy of the function, and the fuse map was burned once, forever. Later eras made the fuse a stored charge that could be erased and rewritten. But the census that sizes an array is unchanged to this day: inputs, product terms, outputs — the three numbers that open every datasheet in the family.',
  },
  {
    kind: 'para',
    text: "Honesty about the price, before the next rung attacks it. Two programmable planes in series mean two fuse arrays on every input-to-output path. They mean longer shared lines driven across the whole die, and more silicon spent per function than a fixed part would ever pay. The PLA buys the most general two-level form available — arbitrary products, arbitrary sums, terms shared across every output — and pays for that generality in speed and in cost per function. 7.5's arithmetic applies without modification: every series structure a signal crosses charges its delay to the path budget, and two programmed planes are two structures. The economy is real, and so is the bill. That bill, not fashion, is what the PAL rung sets out to cut.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'AND plane',
        def: "the programmable grid where input rails cross product lines; each programmed fuse adds one literal to that line's product.",
      },
      {
        term: 'OR plane',
        def: "the programmable grid where product lines cross output gates; each programmed fuse adds one term to that output's sum.",
      },
      {
        term: 'Program table',
        def: 'the truth-table-shaped worksheet that maps a function onto a PLA’s fuses: the input columns name literals, and the output columns name sums.',
      },
      {
        term: 'Shared product term',
        def: 'a product line that any output’s OR gate may fuse to — one line serves many sums. That sharing is the PLA’s whole economy.',
      },
    ],
  },
]

// ==================== seat 92 — part-dld92-b.ts ====================

function dld92LadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  let s = ''
  s += `<line x1="130" y1="64" x2="130" y2="436" stroke="${muted}" stroke-width="2"/>`
  s += `<line x1="560" y1="64" x2="560" y2="436" stroke="${muted}" stroke-width="2"/>`
  const rungs: { y: number; tag: string; name: string; sub: string; kind: string }[] = [
    { y: 84, tag: 'rung 4', name: 'FPGA', sub: 'LUT + flip-flop sea + routing + IO + RAM/DSP', kind: 'fpga' },
    { y: 178, tag: 'rung 3', name: 'CPLD', sub: 'macrocell blocks + programmable interconnect', kind: 'cpld' },
    { y: 272, tag: 'rung 2', name: 'PAL', sub: 'programmable AND, fixed OR — cheaper, faster', kind: 'pal' },
    { y: 366, tag: 'rung 1', name: 'PLA', sub: 'both planes programmable — one plane, many ORs', kind: 'pla' },
  ]
  for (const r of rungs) {
    s += `<rect x="130" y="${r.y}" width="430" height="64" rx="8" fill="${ink}" fill-opacity="0.03" stroke="${ink}" stroke-width="1.4"/>`
    s += `<text x="150" y="${r.y + 16}" font-size="11" fill="${muted}">${r.tag}</text>`
    s += `<text x="150" y="${r.y + 37}" font-size="15" font-weight="600" fill="${ink}">${r.name}</text>`
    s += `<text x="150" y="${r.y + 53}" font-size="11" fill="${muted}">${r.sub}</text>`
    if (r.kind === 'pla') {
      for (const c of [
        { x: 424, t: 'AND' },
        { x: 490, t: 'OR' },
      ]) {
        s += `<rect x="${c.x}" y="${r.y + 20}" width="58" height="26" rx="4" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="1.2"/>`
        s += `<text x="${c.x + 29}" y="${r.y + 37}" text-anchor="middle" font-size="11.5" fill="${ink}">${c.t}</text>`
      }
    } else if (r.kind === 'pal') {
      s += `<rect x="424" y="${r.y + 20}" width="58" height="26" rx="4" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-width="1.2"/>`
      s += `<text x="453" y="${r.y + 37}" text-anchor="middle" font-size="11.5" fill="${ink}">AND</text>`
      s += `<rect x="490" y="${r.y + 20}" width="58" height="26" rx="4" fill="none" stroke="${muted}" stroke-width="1.2"/>`
      s += `<text x="519" y="${r.y + 37}" text-anchor="middle" font-size="11.5" fill="${muted}">fixed OR</text>`
    } else if (r.kind === 'cpld') {
      for (let i = 0; i < 3; i++) {
        s += `<rect x="${428 + 22 * i}" y="${r.y + 16}" width="16" height="16" fill="${ink}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.2"/>`
      }
      s += `<rect x="424" y="${r.y + 42}" width="118" height="8" rx="2" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="1"/>`
    } else {
      for (let j = 0; j < 4; j++) {
        for (let k = 0; k < 2; k++) {
          const tx = 430 + 20 * j
          const ty = r.y + 12 + 20 * k
          s += `<rect x="${tx}" y="${ty}" width="16" height="16" fill="${ink}" fill-opacity="0.04" stroke="${muted}" stroke-width="1"/>`
          s += `<rect x="${tx}" y="${ty}" width="16" height="6" fill="${accent}" fill-opacity="0.3"/>`
          s += `<rect x="${tx + 3}" y="${ty + 9}" width="10" height="5" fill="none" stroke="${ink}" stroke-width="1"/>`
        }
      }
    }
  }
  s += `<line x1="76" y1="400" x2="76" y2="92" stroke="${accent2}" stroke-width="1.6"/>`
  s += `<polygon points="70,96 82,96 76,84" fill="${accent2}"/>`
  s += `<text transform="rotate(-90 60 245)" x="60" y="245" text-anchor="middle" font-size="12" fill="${accent2}">the programmable element generalises</text>`
  s += `<line x1="650" y1="400" x2="650" y2="92" stroke="${accent}" stroke-width="1.6"/>`
  s += `<polygon points="644,96 656,96 650,84" fill="${accent}"/>`
  s += `<text transform="rotate(-90 636 245)" x="636" y="245" text-anchor="middle" font-size="12" fill="${accent}">logic per chip grows</text>`
  s += `<text x="360" y="456" text-anchor="middle" font-size="11.5" fill="${muted}">all four rungs still ship — the ladder is a trade, not a timeline</text>`
  return `<svg viewBox="0 0 720 470" role="img" aria-label="The programmable ladder from PLA to FPGA with each rung's programmable element highlighted"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

function dld92FracturableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  let s = ''
  s += `<text x="68" y="30" font-size="13" fill="${ink}">The fracturable pair — two 4-LUTs and a steering mux cover any 5-input function</text>`
  const ins = ['a', 'b', 'c', 'd']
  for (let i = 0; i < 4; i++) {
    const y = 100 + 20 * i
    s += `<text x="68" y="${y + 4}" font-size="12" fill="${ink}">${ins[i]}</text>`
    s += `<circle cx="92" cy="${y}" r="3" fill="${ink}"/>`
    s += `<line x1="95" y1="${y}" x2="150" y2="${y}" stroke="${muted}" stroke-width="1.2"/>`
  }
  s += `<line x1="150" y1="100" x2="150" y2="244" stroke="${muted}" stroke-width="1.2"/>`
  s += `<line x1="150" y1="124" x2="210" y2="124" stroke="${muted}" stroke-width="1.2"/>`
  s += `<line x1="150" y1="244" x2="210" y2="244" stroke="${muted}" stroke-width="1.2"/>`
  s += `<text x="180" y="114" text-anchor="middle" font-size="11.5" fill="${ink}">a b c d</text>`
  const luts = [
    { y: 96, sub: 'F0 = F(a,b,c,d,0)' },
    { y: 216, sub: 'F1 = F(a,b,c,d,1)' },
  ]
  for (const l of luts) {
    s += `<rect x="210" y="${l.y}" width="140" height="56" rx="6" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"/>`
    s += `<text x="280" y="${l.y + 22}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}">4-LUT — 16 bits</text>`
    s += `<text x="280" y="${l.y + 42}" text-anchor="middle" font-size="11" fill="${muted}">${l.sub}</text>`
  }
  s += `<polyline points="350,124 412,124 412,170 440,170" fill="none" stroke="${muted}" stroke-width="1.2"/>`
  s += `<polyline points="350,244 412,244 412,198 440,198" fill="none" stroke="${muted}" stroke-width="1.2"/>`
  s += `<rect x="440" y="156" width="80" height="56" rx="6" fill="${ink}" fill-opacity="0.04" stroke="${ink}" stroke-width="1.5"/>`
  s += `<text x="480" y="182" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}">2:1 MUX</text>`
  s += `<text x="480" y="200" text-anchor="middle" font-size="11" fill="${muted}">steered by e</text>`
  s += `<text x="68" y="304" font-size="12" fill="${ink}">e</text>`
  s += `<circle cx="92" cy="300" r="3" fill="${ink}"/>`
  s += `<line x1="95" y1="300" x2="480" y2="300" stroke="${muted}" stroke-width="1.2"/>`
  s += `<line x1="480" y1="300" x2="480" y2="222" stroke="${muted}" stroke-width="1.2"/>`
  s += `<polygon points="474,222 486,222 480,212" fill="${muted}"/>`
  s += `<text x="250" y="290" font-size="11.5" fill="${muted}">e — the steering input</text>`
  s += `<line x1="520" y1="184" x2="588" y2="184" stroke="${muted}" stroke-width="1.2"/>`
  s += `<polygon points="588,180 588,188 598,184" fill="${muted}"/>`
  s += `<text x="612" y="189" font-size="13.5" font-weight="600" fill="${ink}">F</text>`
  s += `<text x="68" y="348" font-size="12" fill="${ink}">Shannon expansion on the fifth input: F = e′·F0 + e·F1</text>`
  s += `<text x="68" y="372" font-size="11.5" fill="${muted}">the pair spends 32 configuration bits — the count a true 5-LUT needs; a 6-LUT re-slices its 64 bits the same way</text>`
  return `<svg viewBox="0 0 720 400" role="img" aria-label="Two four-input LUTs feeding a two-to-one mux steered by the fifth input"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

export const blocks92b: Block[] = [
  {
    kind: 'heading',
    text: 'The PAL rung: programmable AND, fixed OR',
  },
  {
    kind: 'para',
    text: 'The PAL keeps the PLA’s first grid and deletes the second one’s freedom. Think of it as a worksheet with the answer blanks glued shut. The AND plane remains a sea of programmable crossings, but each output’s OR gate is now wired at manufacture to a fixed allotment of product lines — the metal, not a fuse map, decides which terms each output may ever see. One plane to program instead of two. Shorter wires. A smaller die. The PAL is cheaper and faster than the PLA it economises, and for a very large class of functions nobody misses what was deleted. The name says it precisely: a programmable array logic part is an array whose logic is half bought, half poured.',
  },
  {
    kind: 'para',
    text: 'The census of our flagship pair shows exactly what was lost. On a PAL, F1 gets its own slots and F2 gets its own — two and two, four slots in all, and the pair fits with every slot used. But the fit is brittle. Suppose F2 grew a third product term while F1 still needed only one. The fixed allotment is helpless, because F2’s extra term has nowhere to go while F1’s unused capacity sits stranded on the wrong output. The PLA shrugs at the same change — the shared plane holds the union of terms, so the growth lands in the fifth column, which is precisely why the honest census bought it. Product terms are not shared across outputs on a PAL. That single sentence is the whole trade.',
  },
  {
    kind: 'table',
    caption: 'The PLA–PAL trade, stated once.',
    head: ['The question', 'PLA', 'PAL'],
    rows: [
      ['What is programmable?', 'the AND plane and the OR plane', 'the AND plane only — the OR wiring is fixed at manufacture'],
      ['Product-term sharing?', 'yes — one shared plane serves every output', 'no — each output sees only its allotted slots'],
      ['Path speed', 'two programmed planes in series — the slower rung', 'one programmed plane, shorter wires — faster'],
      ['Cost per function', 'two fuse arrays — dearer silicon', 'one fuse array — cheaper'],
      ['Where it wins', 'wide two-level logic whose outputs share terms', 'fixed-shape sums of products, cheap and fast at volume'],
    ],
  },
  {
    kind: 'para',
    text: 'One refinement kept the PAL idea alive through generations of parts: make the **macrocell** programmable. The output cell — the OR tap, an optional flip-flop, a polarity choice, and a feedback path back into the AND plane — became itself a small configuration word. And the blown fuse became an electrically erasable stored charge, so the part could be reprogrammed instead of thrown away. Generic array logic, the GAL, is remembered for exactly this move: not a new logic architecture, but a PAL whose output cell forgives you. The macrocell, born here, is the atom the next rung will copy by the dozen.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The macrocell borrows a register',
    text: 'The moment an optional flip-flop sits inside the output cell, 6.1’s device list becomes a catalogue of configuration choices: registered or combinational, true or complemented polarity, feedback from the pin or from the flop. Sequential design stops being a separate chip family. A counter’s next-state equations from 6.4 — one flip-flop per state bit, feedback wired through the plane — collapse onto one macrocell per bit. And the state machine of 6.3 becomes a routing decision rather than a board full of parts.',
  },
  {
    kind: 'heading',
    text: 'The CPLD rung: many PALs on one chip',
  },
  {
    kind: 'para',
    text: 'Scale the PAL idea past one output bank and you reach the third rung. Picture a street of small PAL houses, with roads between them you can re-draw at will. A **CPLD** is several PAL-family macrocell blocks fabricated on one die, plus the new programmable thing: an **interconnect** that can wire any block’s output to any block’s inputs. Each block keeps its AND-OR speed and structure — the rung below is not discarded, it is replicated — and the interconnect adds the PLA’s old trick at a different level. Where the PLA shared product terms between OR gates, the CPLD shares whole functions between blocks, routing decoder outputs and state registers wherever the design wants them.',
  },
  {
    kind: 'para',
    text: "This is where the register earns its keep. A CPLD macrocell is a PAL slice with 6.1's flip-flop inside. The combinational cloud of 7.4's register-transfer view becomes the block's AND-OR plane, and the register becomes the macrocell's flop. A 3-bit up counter maps onto three macrocells exactly. 6.4's next-state equations $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0$ and $D_2 = Q_2 \\oplus (Q_1 \\cdot Q_0)$ are three sums of products, one per bit, and the interconnect closes the loop from each Q back into the planes. What 7.1 called a register, the CPLD calls a column of macrocells. The state machine that once needed a chip boundary now needs a routing choice.",
  },
  {
    kind: 'para',
    text: 'The honest verdict on the rung: CPLDs win at glue logic and wide fan-in decoding. A macrocell’s wide AND plane eats a wide address decoder in one pass. The paths are short and predictable — 7.5’s budget arithmetic stays honest because the interconnect’s delays are few and known, which is also why 8.2’s hazard discipline remains tractable here. When a board needs a handful of interfaces glued, a bus decoded, a reset sequenced — logic that is wide, shallow and timing-critical — the CPLD is still the right rung, and it still ships in enormous volume.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The interconnect is the rung’s real invention',
    text: 'A CPLD is not “a bigger PAL” any more than a city is “a bigger house”. The blocks are deliberately small and fast. What is new is that every block output is also a routing resource — any output can feed any input across the die. The third rung is the first where the wires, not the gates, are the scarce resource the tools fight over. The FPGA rung will raise that fact to a whole discipline.',
  },
  {
    kind: 'heading',
    text: 'The FPGA rung: the LUT law',
  },
  {
    kind: 'para',
    text: 'The fourth rung changes the logic itself. A macrocell computes sums of products because its AND-OR structure cannot compute anything else. A **look-up table** computes whatever its memory says. The idea is 5.4’s ROM, shrunk to a single cell: a ROM holding an n-input function’s table has $2^n$ words, and a 4-input function needs 16 words — exactly the 16 **configuration bits** of a 4-LUT. The same sixteen words that were once a memory part are now one logic cell. State the law for every k and you have the arithmetic of the whole rung: the bits are the function, the silicon is bought, and the pouring is data.',
  },
  {
    kind: 'formula',
    name: 'The LUT law',
    latex: '\\text{configuration bits} = 2^{k}',
    note: 'a k-input LUT is a $2^k$-bit SRAM holding the truth table — a 2-LUT: 4 bits, a 4-LUT: 16 bits, a 6-LUT: 64 bits — read out by a mux tree of $2^k - 1$ two-input muxes steered by the inputs.',
  },
  {
    kind: 'derivation',
    title: 'Why the LUT law holds',
    statement:
      'A k-input LUT must hold any Boolean function of k inputs and present one selected bit of it at the output. Count what that takes, one resource at a time.',
    steps: [
      {
        label: 'Count the rows',
        formula: '2^{k}',
        explanation: 'A truth table of a k-input function has $2^k$ rows — one per input combination, as every K-map since chapter 3 has shown.',
      },
      {
        label: 'Store one bit per row',
        formula: '\\text{bits} = 2^{k}',
        explanation: 'Each row’s output value is a single bit, so the whole function is a $2^k$-bit column: 4 bits at k = 2, 16 at k = 4, 64 at k = 6.',
      },
      {
        label: 'Select the addressed row',
        formula: '2^{k} \\text{ to } 1',
        explanation: 'The inputs, read as a binary word, must pick one cell of that column — a $2^k$-to-1 selection, no more and no less.',
      },
      {
        label: 'Build the selector from pairs',
        formula: '2^{k} - 1 \\text{ muxes}',
        explanation: 'A binary tree of two-input muxes halves the candidates at each level: for k = 4 the stages hold 8, 4, 2 and 1 muxes, totalling 15 — the readout census.',
      },
    ],
    result:
      'A k-input LUT is $2^k$ configuration bits plus $2^k - 1$ two-input muxes: 4 bits and 3 muxes at k = 2, 16 and 15 at k = 4, 64 and 63 at k = 6. The cell count and the mux count differ by exactly one.',
  },
  {
    kind: 'figure',
    caption:
      'The anatomy of a 4-LUT. Sixteen SRAM cells hold the odd-parity column — one bit per truth-table row — and a tree of 8 + 4 + 2 + 1 = 15 two-input muxes, steered by A0, A1, A2 and A3, reads out the addressed cell. The success-coloured path traces the readout for the address 1011: cell c[11] is selected and the output settles at 1.',
    svg: dld92LutAnatomySvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The bit-count arithmetic on a 6-LUT',
    steps: [
      'Take a 6-LUT and apply the law: $2^6 = 64$ configuration bits, one per truth-table row, and $2^6 - 1 = 63$ two-input muxes to steer the readout — stages of 32, 16, 8, 4, 2 and 1.',
      'So the ladder of sizes reads: a 2-LUT holds 4 bits behind 3 muxes; a 4-LUT holds 16 behind 15; the 6-LUT holds 64 behind 63. The bit count doubles with each input. The mux count is always exactly one less than the cell count.',
      'Now price the other side — how many functions there are to hold. The census of Boolean functions counts $2^{2^k}$ of them: k = 2 gives 16, k = 3 gives 256, k = 4 gives 65,536, and each extra input squares the catalogue — $256 = 16^2$ and $65{,}536 = 256^2$.',
      'Check the imbalance, because it is the rung’s whole economy: adding an input doubles the bits a LUT must hold, but it squares the functions it might be asked to hold. At k = 4, the 16-bit column is one of 65,536 possible columns.',
      'Hence the LUT pays for generality in memory, not in gate structure: one cell design, reprogrammed, covers the entire catalogue one function at a time.',
    ],
    answer: 'A 6-LUT: 64 bits and 63 muxes; the 4-LUT’s 16 bits are one column out of 65,536.',
  },
  {
    kind: 'formula',
    name: 'The function census',
    latex: '2^{2^{k}}',
    note: 'Boolean functions of k inputs number $2^{2^k}$ — 16 at k = 2, 256 at k = 3, 65,536 at k = 4; a single 4-LUT can hold any one of them at a time.',
  },
  {
    kind: 'para',
    text: 'Watch the readout do 5.2’s mux law four times over. A 4-to-1 mux, its selects driven by two inputs and its data pins wired to constants, implements any function of two variables — sixteen functions from one wiring. The 4-LUT is the same construction with the ladder climbed: a 16-to-1 selection, built as a tree of fifteen 2-to-1 muxes, steered by all four inputs at once, with the constants promoted to a writable column of SRAM. Illustration 3 traces one address all the way through the anatomy figure. Then the tree stops being a diagram and becomes a mechanism.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Trace one readout of the 4-LUT',
    steps: [
      'Take the anatomy figure’s column: the cells are loaded with the 4-input odd-parity function, $F = A_3 \\oplus A_2 \\oplus A_1 \\oplus A_0$, so cell c[i] holds 1 exactly when the binary spelling of i contains an odd number of 1s. The column reads 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0 from c[0] to c[15].',
      'So apply the word $A_3 A_2 A_1 A_0 = 1011$: read as a binary address it selects cell c[11], whose bit is 1 — three of the four inputs are high, an odd count.',
      'Now walk the tree of the figure: $A_0 = 1$ makes every leaf mux take its odd-numbered input, so the sixth leaf — the one serving c[10] and c[11] — passes c[11]’s 1; $A_1 = 1$ picks the second input of the third stage-2 mux, which that leaf feeds; $A_2 = 0$ takes the first input of the second stage-3 mux, the one our stage-2 mux feeds; and $A_3 = 1$ settles the final mux on its second input.',
      'Check: four steered choices — 1, 1, 0, 1 — walk the path c[11] → leaf 6 → stage-2 mux 3 → stage-3 mux 2 → the final mux → F, and the output is 1, the odd parity of three high inputs.',
      'Hence the census made visible: the tree is a 16-to-1 mux built from fifteen 2-to-1 muxes, and the inputs are its select lines — the mux law of 5.2, cascaded.',
    ],
    answer: 'F = 1 — the odd parity of 1011, delivered by four mux choices in sequence.',
  },
  {
    kind: 'algorithm',
    title: 'Reading a k-LUT',
    lines: [
      { code: 'word ← the k inputs, most significant first', note: 'A3 A2 A1 A0 = 1011 spells the word eleven' },
      { code: 'cell ← SRAM[word]', note: 'the addressed configuration bit — c[11] above' },
      { code: 'level ← the leaf muxes', note: 'the widest stage, half the cell count' },
      { code: 'while the level holds more than one mux:', note: 'each pass halves the candidates' },
      { code: '  steer every mux by its input bit', note: 'A0 first at the leaves, the MSB at the final mux' },
      { code: '  level ← the muxes it feeds', note: '8 → 4 → 2 → 1 for the 4-LUT' },
      { code: 'return the last mux’s output', note: 'the selected cell’s bit, at F' },
    ],
    note: 'The 4-LUT walks 8 + 4 + 2 + 1 = 15 muxes; the 6-LUT walks 63. The loop runs k times, once per input.',
  },
  {
    kind: 'para',
    text: 'Sit with that census for a moment, because it is the philosophical hinge of the chapter. A 4-input function IS a 16-bit number — the column — and loading a LUT is nothing but writing that number into SRAM. There are 65,536 possible columns, and the fabric does not care which one arrives. In five-year-old words: a LUT is a little answer book with 16 lines. You write the answers once. The inputs just pick which line to read out. The same cell is a NAND gate in the morning and a BCD decoder in the afternoon. Reconfiguration is just rewriting a number. Lower rungs poured fuse choices. This rung pours the function itself, and the function has become small enough to fit in a register.',
  },
  {
    kind: 'para',
    text: "One more census closes the rung's arithmetic: the **fracturable pair**. Two 4-LUTs feeding one 2:1 mux, steered by a fifth input e, implement any 5-input function. The argument is Shannon's expansion — the mux law one last time — with the fifth input split out: $F = e'\\cdot F_0 + e\\cdot F_1$, where $F_0 = F(a,b,c,d,0)$ and $F_1 = F(a,b,c,d,1)$ are the two cofactors. Each is an ordinary 4-input function, so each is at home in one 4-LUT. The pair spends $16 + 16 = 32$ bits — exactly what a true 5-LUT would hold. And a 6-LUT's 64 bits re-slice the same way into two 5-LUTs sharing one configuration memory: the standard 6-LUT-as-two-5-LUTs split that makes the part fracturable. One die, chosen by configuration: a single 6-input function, or two 5-input functions and a mux.",
  },
  {
    kind: 'para',
    text: "Wrap the LUT with its register and you have the fabric's atom, the **basic logic element**. A **BLE** is one LUT plus 6.1's D flip-flop, so every site can be combinational or registered, and the 7.1 register of old is now one configuration choice among thousands of neighbours. Around that atom grows the **fabric** itself — a sea of BLEs in a programmable routing grid, ringed by IO blocks, with **block RAM** and **DSP slices** waiting at the edges for the tables and multipliers that would smother a LUT sea. The census of what is programmable has quietly become everything: each LUT's bits, each flip-flop's use, every routing switch, every IO's direction.",
  },
  {
    kind: 'list',
    items: [
      'the BLE sea — one LUT plus one flip-flop per site, combinational or registered by choice;',
      'the programmable routing — wires and switch points between every neighbour, configured by the bitstream;',
      'the IO blocks — pads whose direction and standard are configuration, not solder;',
      'block RAM — memory columns for the tables and buffers that would drown a LUT sea;',
      'DSP slices — hard arithmetic beside the sea for the multipliers LUTs do badly.',
    ],
  },
  {
    kind: 'figure',
    caption:
      'The FPGA fabric census. A sea of BLE tiles — each a LUT strip over a flip-flop — fills a grid of routing channels with switch points at the crossings, while IO blocks ring the die and block RAM and DSP slices wait at the edge of the sea. One routed net is drawn from tile to tile to show the channels at work.',
    svg: dld92FabricSvg(),
  },
  {
    kind: 'para',
    text: 'Notice what the fabric does to the design act itself. On the lower rungs you bought structure — a plane, a macrocell, an interconnect — and poured a fuse map into its gaps. On the fourth rung the structure is uniform and the function is a **bitstream**: a file of configuration bits, poured through the flow 9.3 will walk station by station, from HDL to placed-and-routed netlist. 9.1’s two readers return here in force. The simulator asks whether the HDL behaves. The synthesiser asks what it costs in LUTs. And both answers are priced in this section’s census — bits, muxes, cells. Even 8.2’s hazards have not left; they moved into the routing sea, where static timing analysis catches them at a scale no oscilloscope could.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Generality is not free',
    text: 'A 6-LUT spends 64 configuration bits and a six-level mux tree on a function a PAL might have finished with two product terms and one plane. The fabric’s answer is honest arithmetic: a BLE site is cheap because millions of them ship, and the mapping tools pack functions to fit. But the rung’s speed story is exactly this trade. It is why the wide decoder stayed a CPLD job, and why the ladder keeps all four rungs alive.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Look-up table (LUT)',
        def: 'a small SRAM of $2^k$ bits holding a k-input function’s truth table, read out by a mux tree steered by the inputs.',
      },
      {
        term: 'Readout tree',
        def: 'the $2^k - 1$ two-input muxes that select one configuration bit: 15 muxes for a 4-LUT, 63 for a 6-LUT.',
      },
      {
        term: 'Fracturable pair',
        def: 'two 4-LUTs and a steering 2:1 mux that together implement any 5-input function; a 6-LUT splits into two 5-LUTs the same way, sharing its 64 bits.',
      },
      {
        term: 'Basic logic element (BLE)',
        def: 'the fabric’s atom: one LUT plus a flip-flop, so each site can be combinational or registered.',
      },
      {
        term: 'Fabric',
        def: 'the FPGA’s whole census: the BLE sea, the programmable routing, the IO blocks, block RAM and DSP slices.',
      },
      {
        term: 'Block RAM',
        def: 'dedicated memory on the fabric, used for tables and buffers too wide for LUTs.',
      },
    ],
  },
]

// ==================== seat 92 — part-dld92-c.ts ====================

function dld92FabricSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  let s = ''
  s += `<rect x="70" y="60" width="600" height="340" rx="10" fill="none" stroke="${ink}" stroke-width="1.6"/>`
  s += `<text x="68" y="30" font-size="13" fill="${ink}">The FPGA fabric — a sea of BLEs in a programmable routing grid</text>`
  s += `<text x="86" y="82" font-size="11.5" fill="${muted}">the FPGA die</text>`
  const pitch = 36
  for (let j = 0; j < 10; j++) {
    for (let k = 0; k < 7; k++) {
      const x = 100 + pitch * j
      const y = 100 + pitch * k
      s += `<rect x="${x}" y="${y}" width="24" height="24" rx="3" fill="${ink}" fill-opacity="0.05" stroke="${muted}" stroke-width="1"/>`
      s += `<rect x="${x}" y="${y}" width="24" height="9" fill="${accent}" fill-opacity="0.28"/>`
      s += `<rect x="${x + 5}" y="${y + 13}" width="14" height="7" fill="none" stroke="${ink}" stroke-width="1"/>`
    }
  }
  for (let m = 0; m < 6; m++) {
    s += `<line x1="96" y1="${130 + pitch * m}" x2="452" y2="${130 + pitch * m}" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let n = 0; n < 9; n++) {
    s += `<line x1="${130 + pitch * n}" y1="96" x2="${130 + pitch * n}" y2="344" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let n = 0; n < 9; n++) {
    for (let m = 0; m < 6; m++) {
      s += `<rect x="${127 + pitch * n}" y="${127 + pitch * m}" width="6" height="6" fill="${accent}" fill-opacity="0.55"/>`
    }
  }
  s += `<polyline points="184,160 184,166 346,166 346,202 292,202 292,208" fill="none" stroke="${success}" stroke-width="2"/>`
  s += `<circle cx="184" cy="160" r="3" fill="${success}"/>`
  s += `<circle cx="292" cy="208" r="3" fill="${success}"/>`
  for (let k = 0; k < 6; k++) {
    const y = 110 + 38 * k
    for (const x of [74, 648]) {
      s += `<rect x="${x}" y="${y}" width="18" height="26" rx="3" fill="${ink}" fill-opacity="0.08" stroke="${ink}" stroke-width="1"/>`
      s += `<text x="${x + 9}" y="${y + 17}" text-anchor="middle" font-size="11" fill="${ink}">IO</text>`
    }
  }
  s += `<rect x="470" y="100" width="170" height="72" rx="6" fill="${accent2}" fill-opacity="0.1" stroke="${accent2}" stroke-width="1.5"/>`
  s += `<text x="555" y="134" text-anchor="middle" font-size="13" fill="${ink}">block RAM</text>`
  s += `<text x="555" y="156" text-anchor="middle" font-size="11" fill="${muted}">wide tables, buffers</text>`
  s += `<rect x="470" y="190" width="170" height="56" rx="6" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.5"/>`
  s += `<text x="555" y="214" text-anchor="middle" font-size="12.5" fill="${ink}">DSP slice</text>`
  s += `<text x="555" y="232" text-anchor="middle" font-size="11" fill="${muted}">fast arithmetic</text>`
  s += `<rect x="470" y="258" width="170" height="56" rx="6" fill="${success}" fill-opacity="0.1" stroke="${success}" stroke-width="1.5"/>`
  s += `<text x="555" y="282" text-anchor="middle" font-size="12.5" fill="${ink}">DSP slice</text>`
  s += `<text x="555" y="300" text-anchor="middle" font-size="11" fill="${muted}">fast arithmetic</text>`
  s += `<text x="274" y="374" text-anchor="middle" font-size="11.5" fill="${muted}">the BLE sea — each tile pairs a LUT strip with a flip-flop</text>`
  s += `<rect x="70" y="424" width="16" height="16" fill="${ink}" fill-opacity="0.04" stroke="${muted}" stroke-width="1"/>`
  s += `<rect x="70" y="424" width="16" height="6" fill="${accent}" fill-opacity="0.3"/>`
  s += `<text x="94" y="436" font-size="11.5" fill="${muted}">BLE = LUT + flip-flop</text>`
  s += `<rect x="250" y="428" width="6" height="6" fill="${accent}" fill-opacity="0.55"/>`
  s += `<text x="262" y="436" font-size="11.5" fill="${muted}">routing switch</text>`
  s += `<line x1="400" y1="432" x2="422" y2="432" stroke="${success}" stroke-width="2"/>`
  s += `<circle cx="400" cy="432" r="2.5" fill="${success}"/>`
  s += `<text x="428" y="436" font-size="11.5" fill="${muted}">one routed net</text>`
  return `<svg viewBox="0 0 700 480" role="img" aria-label="The FPGA fabric with a BLE sea, routing grid, IO blocks, block RAM and DSP slices"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

function dld92RungCompareSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  let s = ''
  s += `<text x="68" y="30" font-size="13" fill="${ink}">Two PLAs of the same rung — the banked flagship and the teaching array</text>`
  s += `<text x="68" y="58" font-size="12.5" fill="${ink}">the 82S100-class flagship — 16 × 48 × 8</text>`
  s += `<text x="420" y="58" font-size="12.5" fill="${ink}">our teaching array — 3 × 5 × 2</text>`
  s += `<rect x="110" y="88" width="93" height="212" fill="${accent}" fill-opacity="0.06"/>`
  s += `<rect x="250" y="88" width="63" height="212" fill="${accent2}" fill-opacity="0.06"/>`
  for (let i = 0; i < 32; i++) {
    s += `<line x1="${110 + 3 * i}" y1="88" x2="${110 + 3 * i}" y2="300" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let j = 0; j < 48; j++) {
    s += `<line x1="96" y1="${88 + 4.5 * j}" x2="330" y2="${88 + 4.5 * j}" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (let i = 0; i < 8; i++) {
    s += `<line x1="${250 + 9 * i}" y1="88" x2="${250 + 9 * i}" y2="300" stroke="${muted}" stroke-width="1" opacity="0.55"/>`
  }
  for (const j of [0, 4, 9, 15, 22, 30, 41, 47]) {
    s += `<circle cx="${110 + 3 * (j % 16)}" cy="${88 + 4.5 * j}" r="2.4" fill="${accent}"/>`
  }
  s += `<line x1="226" y1="82" x2="226" y2="308" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4" opacity="0.7"/>`
  s += `<line x1="110" y1="78" x2="203" y2="78" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="110" y1="74" x2="110" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="203" y1="74" x2="203" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="156" y="72" text-anchor="middle" font-size="11" fill="${muted}">32 rails</text>`
  s += `<line x1="250" y1="78" x2="313" y2="78" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="250" y1="74" x2="250" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<line x1="313" y1="74" x2="313" y2="82" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="281" y="72" text-anchor="middle" font-size="11" fill="${muted}">8 outputs</text>`
  s += `<text x="213" y="326" text-anchor="middle" font-size="11.5" fill="${ink}">AND plane: 32 rails × 48 lines = 1,536</text>`
  s += `<text x="275" y="346" text-anchor="middle" font-size="11.5" fill="${ink}">OR plane: 48 lines × 8 outputs = 384</text>`
  const rails: { x: number; t: string }[] = [
    { x: 430, t: 'A' },
    { x: 446, t: 'A′' },
    { x: 462, t: 'B' },
    { x: 478, t: 'B′' },
    { x: 494, t: 'C' },
    { x: 510, t: 'C′' },
  ]
  const pts: { y: number; label: string; dots: string[] }[] = [
    { y: 110, label: 'P1', dots: ['A', 'B'] },
    { y: 150, label: 'P2', dots: ['A′', 'C'] },
    { y: 190, label: 'P3', dots: ['A′'] },
    { y: 230, label: 'P4', dots: ['B′', 'C'] },
    { y: 270, label: 'P5', dots: [] },
  ]
  const outs: { x: number; t: string; sum: string[] }[] = [
    { x: 560, t: 'F1', sum: ['P1', 'P2'] },
    { x: 590, t: 'F2', sum: ['P3', 'P4'] },
  ]
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="88" x2="${r.x}" y2="282" stroke="${muted}" stroke-width="1"/>`
    s += `<text x="${r.x}" y="80" text-anchor="middle" font-size="11" fill="${muted}">${r.t}</text>`
  }
  for (const p of pts) {
    const spare = p.dots.length === 0
    s += `<line x1="420" y1="${p.y}" x2="640" y2="${p.y}" stroke="${spare ? muted : ink}" stroke-width="1.4"${spare ? ' stroke-dasharray="4 3"' : ''}/>`
    s += `<text x="414" y="${p.y + 4}" text-anchor="end" font-size="11" fill="${spare ? muted : ink}">${p.label}</text>`
  }
  for (const r of rails) {
    for (const p of pts) {
      s += p.dots.includes(r.t)
        ? `<circle cx="${r.x}" cy="${p.y}" r="3.5" fill="${accent}"/>`
        : `<circle cx="${r.x}" cy="${p.y}" r="2.5" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  for (const o of outs) {
    s += `<line x1="${o.x}" y1="96" x2="${o.x}" y2="286" stroke="${muted}" stroke-width="1"/>`
    s += `<polygon points="${o.x - 4},286 ${o.x + 4},286 ${o.x},298" fill="${muted}"/>`
    s += `<text x="${o.x}" y="316" text-anchor="middle" font-size="11.5" fill="${ink}">${o.t}</text>`
  }
  for (const o of outs) {
    for (const p of pts) {
      s += o.sum.includes(p.label)
        ? `<circle cx="${o.x}" cy="${p.y}" r="3.5" fill="${accent}"/>`
        : `<circle cx="${o.x}" cy="${p.y}" r="2.5" fill="none" stroke="${muted}" stroke-width="1"/>`
    }
  }
  s += `<text x="530" y="344" text-anchor="middle" font-size="11.5" fill="${ink}">6 rails × 5 lines = 30 sites</text>`
  s += `<text x="530" y="362" text-anchor="middle" font-size="11.5" fill="${ink}">5 lines × 2 ORs = 10 sites</text>`
  s += `<text x="530" y="380" text-anchor="middle" font-size="11.5" fill="${ink}">40 programmable sites in all</text>`
  s += `<text x="380" y="414" text-anchor="middle" font-size="11.5" fill="${muted}">same rung, two scales: 1,920 sites against 40 — the flagship carries 48 times the teaching array’s sites</text>`
  return `<svg viewBox="0 0 760 440" role="img" aria-label="The 82S100 class sixteen by forty-eight by eight PLA beside the three by five by two teaching array"><g font-family="ui-sans-serif, system-ui, sans-serif">${s}</g></svg>`
}

export const blocks92c: Block[] = [
  {
    kind: 'heading',
    text: 'The ladder census, and the honest close',
  },
  {
    kind: 'para',
    text: 'Four rungs, one question, and now one table. Set the architectures side by side and the ladder reads as a sequence of answers to “what is programmable?”. The PLA says both planes. The PAL says one. The CPLD says the wiring between blocks. The FPGA says the truth tables themselves. Keep the census rather than the folklore: it is the honest version of a hundred marketing slides, and every entry in it is a number or a claim this lesson has already earned.',
  },
  {
    kind: 'table',
    caption: 'The programmable ladder census — one row per rung.',
    head: ['Rung', 'Programmable element', 'Speed character', 'Density', 'Where it still wins'],
    rows: [
      [
        'PLA',
        'both planes — fuses in the AND and the OR grid',
        'two programmed planes in series; the general two-level rung',
        'low — tens of shared product lines',
        'wide two-level logic whose outputs share terms',
      ],
      [
        'PAL',
        'the AND plane only; the OR allotment is fixed metal',
        'one plane, short wires — cheaper and faster',
        'low',
        'fixed-shape sums of products at volume',
      ],
      [
        'CPLD',
        'macrocell blocks plus the interconnect between them',
        'fast, predictable paths — glue speed',
        'mid — many blocks on one die',
        'glue logic and wide fan-in decoding',
      ],
      [
        'FPGA',
        'LUT configuration bits, routing switches, IO and RAM/DSP choices',
        'a mux-tree readout on every path; density over raw speed',
        'high — a sea of BLEs',
        'big irregular designs; anything needing block RAM or DSP slices',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'The honest footnotes matter more than the table. First, the ladder is not a timeline: all four rungs ship today, and a single board can carry three of them at once — an FPGA for the heavy logic, a CPLD beside it gluing and decoding, and a compact array part holding a fixed function where volume and price argue for it. Second, the rungs nest. The CPLD’s blocks are PAL-family macrocells. The FPGA’s BLEs are look-up tables wrapped with registers. Even the 82S100’s census language — inputs, product terms, outputs — still sizes every datasheet in the family. Third, the trade is real in both directions: climb for scope, descend for speed and predictability. Nobody on this ladder is anybody else’s boss.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ladder is a trade, not a timeline',
    text: 'Do not read the four rungs as generations with winners. The PLA’s shared plane still wins when many outputs must share an expensive pool of product terms. The PAL still wins cheap, fast, fixed sums. The CPLD still wins wide decoding with predictable timing. The FPGA wins whenever the design outgrows all of the above. Choosing a rung is an engineering decision about what should be programmable — not an upgrade ritual.',
  },
  {
    kind: 'para',
    text: 'The ladder also closes the chapter’s opening promise. 9.1 gave you the HDL in which a function is described. This lesson gave you the fabric it will be poured into. 9.3 walks the pouring itself — the seven stations from HDL elaboration to bitstream — and prices the mapping arithmetic: how a full adder’s two equations become two 4-LUTs, how a carry chain’s depth is what the timing analyser walks, how 7.5’s budget becomes static analysis. Chapter 10 climbs one more level over exactly this fabric — the register-level machine — and computer organisation builds its whole data path from the LUTs and carry chains introduced here. Even 8.2’s hazards reappear, tamed: the fabric’s routed wires have delay, and the flow’s timing analysis is hazard discipline at industrial scale.',
  },
  {
    kind: 'para',
    text: 'So end where the lesson began: the chip is bought first, and the function arrives later, as data. On the bottom rung the data is a fuse map — dots on a program table, one per crossing, eleven of them for our flagship pair. On the top rung the data is the column — sixteen bits, one of 65,536, written into a cell that does not care which. Between those two rungs lies the whole idea of programmable logic: structure becomes a commodity, and the engineer’s product becomes the number that is poured in. That is why the census arithmetic — $2^k$ bits, $2^k - 1$ muxes, $2^{2^k}$ functions, 4, 16, 64 — is worth carrying in your head. It is the price list of the modern craft.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on the ladder',
    text: 'Two pieces of this lesson are repeat marks in the exam’s Digital Logic section. First, the LUT arithmetic: given k, produce $2^k$ bits and $2^k - 1$ readout muxes — and inverted, given 64 bits name k = 6; given 15 muxes name the four inputs. Second, the plane distinction: a PLA programs both planes and shares product terms, while a PAL programs only the AND plane and strands unused slots — the question usually hides in a sizing story like our flagship pair. Practise both until the census is reflex.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A 6-input LUT is configured by loading its SRAM cells. How many configuration bits does it hold, and how many two-input muxes steer its readout?',
        options: [
          '32 bits and 31 muxes',
          '48 bits and 47 muxes',
          '12 bits and 6 muxes',
          '64 bits and 63 muxes',
          '64 bits and 64 muxes',
        ],
        answer: 3,
        explain:
          'The LUT law gives $2^6 = 64$ bits — one per truth-table row — and the readout census gives $2^6 - 1 = 63$ two-input muxes, in stages of 32, 16, 8, 4, 2 and 1. “32 bits and 31 muxes” is the 5-LUT’s census, $2^5$ all the way down. “48 and 47” matches no LUT at all — 48 is the 82S100’s product-term count, not a power of two. “12 and 6” confuses bits with inputs. And “64 and 64” forgets that the tree needs one fewer mux than it has cells — the final mux consumes the last pair, leaving 63.',
      },
      {
        q: 'The teaching pair $F_1 = A\\cdot B + A\'\\cdot C$ and $F_2 = A\' + B\'\\cdot C$ is poured into one PLA. How many distinct product terms must the shared AND plane actually provide?',
        options: [
          '2 — one per output',
          '3 — the term $A\'$ can stand in for $A\'\\cdot C$',
          '5 — the honest census size of the array',
          '4 — the terms $A\\cdot B$, $A\'\\cdot C$, $A\'$ and $B\'\\cdot C$',
          '6 — three terms per output',
        ],
        answer: 3,
        explain:
          'Each output needs two product terms, and all four are distinct. A shared plane reuses whole product lines, not fragments, so $A\'\\cdot C$ cannot double for $A\'$ — it is a narrower term with its own line. The union is therefore four, which exactly fills a four-line plane. The honest census then buys the fifth slot that makes the array a 3-input × 5-product-term × 2-output part. “2” invents one term per output. “3” is the trap of merging $A\'$ into $A\'\\cdot C$. “5” quotes the array’s size rather than the pair’s need. “6” double-counts both outputs.',
      },
      {
        q: 'How many two-input multiplexers read out a 4-LUT, and what steers them?',
        options: [
          '15 — the four inputs steer a tree of 8 + 4 + 2 + 1 muxes',
          '16 — one mux per SRAM cell',
          '4 — one mux per input, taken in sequence',
          '63 — the 6-LUT’s readout census',
          '31 — a 5-LUT’s readout census',
        ],
        answer: 0,
        explain:
          'The readout is a 16-to-1 selection, and a binary tree of two-input muxes that selects 1 of 16 needs $2^4 - 1 = 15$ muxes — stages of 8, 4, 2 and 1, steered by the four inputs one level at a time. “16” confuses cells with muxes: each cell is data, not a selector. “4” counts the steering inputs, not the muxes they steer. “63” and “31” are the readout censuses of the 6-LUT and a 5-LUT respectively — one and two sizes up the ladder from the part asked about.',
      },
      {
        q: 'Which sentence states the PAL’s trade exactly?',
        options: [
          'Both planes are programmable, and product terms are shared across outputs',
          'The AND plane is programmable and the OR plane is fixed, so each output sees only its allotted product terms',
          'The OR plane is programmable and the AND plane is fixed, so sums are poured but terms are wired',
          'Neither plane is programmable — only the wires between fixed macrocells are',
          'Both planes are programmable, but only one of them may be used at a time',
        ],
        answer: 1,
        explain:
          'The PAL is the PLA with the OR plane’s freedom deleted. You program the AND crossings while each output’s OR gate is wired at manufacture to a fixed allotment of product lines — cheaper and faster, but terms are not shared and unused slots on one output are stranded. Option 0 is the PLA, stated twice over. Option 2 inverts the rung: no shipped family fixes the AND plane and programs the OR. Option 3 describes no PLD — even the CPLD’s macrocell blocks keep programmable AND planes, and its new programmable piece is the interconnect. Option 4 is a fiction: “both planes programmable” is precisely what the PAL economises away.',
      },
      {
        q: 'Two 4-LUTs whose outputs feed a 2:1 mux steered by a fifth input e implement —',
        options: [
          'any 6-input function, because the two LUTs see six inputs between them',
          'only 5-input functions already written in sum-of-products form',
          'any 5-input function — load the two cofactors on e and let the mux choose',
          'exactly two independent 4-input functions and nothing else',
          'any 5-input function, but only when e is the last input to arrive',
        ],
        answer: 2,
        explain:
          'This is Shannon’s expansion wired up: $F = e\'\\cdot F_0 + e\\cdot F_1$ with $F_0 = F(a,b,c,d,0)$ and $F_1 = F(a,b,c,d,1)$ — two ordinary 4-input functions, each at home in one 4-LUT, chosen by the mux. The pair therefore covers any 5-input function using $16 + 16 = 32$ configuration bits, the same count a true 5-LUT needs. Option 0 is wrong because each LUT still sees only four inputs — the mux steers, it does not widen. Option 1 underrates the LUT, which holds any 4-input function, sum-of-products or not. Option 3 underrates the pair: two independent 4-input functions is what it does with the mux unused, not all it can do. Option 4 confuses an implementability fact with a timing preference — the split works whatever order the inputs arrive in.',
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
            q: 'The size ladder. For a 2-LUT, a 4-LUT and a 6-LUT, state (a) how many configuration bits each holds, and (b) how many two-input muxes steer each readout.',
            solution: [
              'Take the LUT law: a k-input LUT holds $2^k$ bits, so the three parts hold $2^2 = 4$, $2^4 = 16$ and $2^6 = 64$ bits.',
              'So the readout census gives $2^k - 1$ two-input muxes apiece: $4 - 1 = 3$, $16 - 1 = 15$ and $64 - 1 = 63$.',
              'Check the 4-LUT’s stages: 8 + 4 + 2 + 1 = 15 — exactly one fewer than its cells, as the tree law demands.',
              'Hence the ladder reads 4 bits / 3 muxes, 16 / 15, 64 / 63: the bit count doubles with each input, and the mux count trails it by exactly one.',
            ],
            answer: '4 bits and 3 muxes; 16 and 15; 64 and 63.',
          },
          {
            q: 'Name the rung. For each architecture — PLA, PAL, CPLD, FPGA — name the programmable element, the job it still wins, and where the register lives in each.',
            solution: [
              'Take the ladder from the bottom. The PLA programs both planes and shares its product terms across every output. It wins wide two-level logic with shared terms, and it has no register at all — the part is combinational, so state must live elsewhere.',
              'So the PAL programs only the AND plane, the OR allotment being fixed metal. It wins cheap, fast, fixed-shape sums of products, and the register enters as the macrocell’s optional flip-flop.',
              'Now the CPLD: whole PAL-family macrocell blocks plus a programmable interconnect wiring any output to any input. It wins glue logic and wide fan-in decoding, and every macrocell carries its own flip-flop — 6.1’s device as standard equipment.',
              'Check the FPGA: the programmable elements are the LUT configuration bits, the routing switches and the IO choices. It wins big, irregular, dense designs, and the flip-flop sits beside every LUT as the BLE’s second half.',
              'Hence the ladder in one breath: planes, one plane, blocks plus wiring, truth tables plus routing — and the register climbs from absent, to optional, to per-bit, to beside every cell.',
            ],
            answer: 'PLA — both planes; PAL — the AND plane; CPLD — macrocells plus interconnect; FPGA — LUT bits plus routing.',
            figures: [
              {
                caption:
                  'The programmable ladder, bottom rung to top. Each rung highlights what is bought blank and poured later: the PLA’s two fuse planes, the PAL’s one programmable plane beside its fixed OR, the CPLD’s macrocell blocks tied by a programmable interconnect bar, and the FPGA’s sea of LUT-plus-flip-flop tiles. The side arrows record the climb: the programmable element generalises, and the logic per chip grows, rung by rung.',
                svg: dld92LadderSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Program the teaching PLA. For the pair $F_1 = A\\cdot B + A\'\\cdot C$ and $F_2 = A\' + B\'\\cdot C$: (a) list the distinct product terms the shared AND plane must generate; (b) explain why the honest census is a 3-input × 5-product-term × 2-output array; (c) count the fuses actually programmed.',
            solution: [
              'Take each output as a sum of products: $F_1$ needs $A\\cdot B$ and $A\'\\cdot C$; $F_2$ needs $A\'$ and $B\'\\cdot C$ — two terms each.',
              'So collect the union: $A\\cdot B$, $A\'\\cdot C$, $A\'$, $B\'\\cdot C$ — four distinct terms. The plane shares whole product lines, and $A\'\\cdot C$ can neither replace $A\'$ nor be replaced by it.',
              'Now size the plane: four lines exactly fill a four-line array with zero slack. So the honest census buys one spare column — the 3-input × 5-product-term × 2-output part, the fifth line left for growth.',
              'Check the fuse count against the fuse map: the AND plane dots are 2 + 2 + 1 + 2 = 7, and the OR plane takes 2 dots for $F_1$ plus 2 for $F_2$ — 4.',
              'Hence 7 + 4 = 11 programmed fuses: the pair pours in with the spare column still blank.',
            ],
            answer: 'Four distinct terms; a 3 × 5 × 2 array; 11 programmed fuses.',
          },
          {
            q: 'Price the banked flagship. The 82S100-class PLA offers 16 inputs × 48 product terms × 8 outputs. (a) How many true-and-complement rails cross its AND plane? (b) How many programmable fuse sites does each plane offer? (c) How does the total compare with the teaching array’s?',
            solution: [
              'Take the input structure: every one of the 16 inputs arrives in both polarities, so the AND plane is crossed by 16 × 2 = 32 rails.',
              'So the AND plane offers 32 rails × 48 product lines = 1,536 fuse sites — every crossing is a programmable choice.',
              'Now the OR plane: 48 product lines × 8 output gates = 384 sites.',
              'Check the total: 1,536 + 384 = 1,920 programmable sites on one die.',
              'Hence the comparison of the figure: the teaching array offers 6 rails × 5 lines = 30 AND sites and 5 lines × 2 ORs = 10 OR sites, 40 in all. So the flagship carries 1,920 / 40 = 48 times the teaching array’s programmable sites. Same rung, two scales.',
            ],
            answer: '32 rails; 1,536 AND-plane sites and 384 OR-plane sites; 1,920 in total — 48 times the teaching array.',
            figures: [
              {
                caption:
                  'Two members of the PLA rung. The 82S100-class flagship crosses 32 true-and-complement rails with 48 product lines and 8 output ORs — 1,536 AND-plane fuse sites and 384 OR-plane sites; the 3 × 5 × 2 teaching array offers 30 and 10, forty sites in all. Same rung, two scales: the flagship carries 48 times the teaching array’s programmable sites.',
                svg: dld92RungCompareSvg(),
              },
            ],
          },
          {
            q: 'The function census. (a) How many Boolean functions of four variables exist? (b) How many of them can one 4-LUT hold at once? (c) Give the census for two and three variables, and state the pattern each extra input carves.',
            solution: [
              'Take the shape of a function: a 4-variable function is a column of $2^4 = 16$ output bits, one per row of its truth table.',
              'So count the columns: each of the 16 bits is free, giving $2^{16} = 65{,}536$ functions of four variables — the census $2^{2^k}$ evaluated at k = 4.',
              'Now the LUT: it holds exactly one 16-bit column at a time. So it holds one of the 65,536 — but any one of them, since reconfiguring the SRAM rewrites the column.',
              'Check the smaller rungs: k = 2 gives $2^{4} = 16$ functions, and k = 3 gives $2^{8} = 256$.',
              'Hence the pattern: each extra input doubles the column and squares the catalogue — 16, then 256, then 65,536 — while the LUT’s cost merely doubles its bits.',
            ],
            answer: '65,536 functions of four variables; the 4-LUT holds any one of them at a time; 16 at k = 2 and 256 at k = 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fracturable pair. (a) Show that two 4-LUTs plus a 2:1 mux steered by the fifth input implement any 5-input function. (b) Apply the construction to $F = v\\cdot w + x\\cdot y\\cdot z$, naming what each LUT holds. (c) Compare the pair’s configuration-bit count with a true 5-LUT’s, and with the 6-LUT’s fracturing.',
            solution: [
              'Take Shannon’s expansion on the fifth input: $F = z\'\\cdot F_0 + z\\cdot F_1$, where $F_0 = F(v,w,x,y,0)$ and $F_1 = F(v,w,x,y,1)$ are the two cofactors. Each is an ordinary 4-input function, so each fits one 4-LUT, and the mux steered by z chooses between them.',
              'So apply it to $F = v\\cdot w + x\\cdot y\\cdot z$: with z = 0 the z-term vanishes, giving $F_0 = v\\cdot w$; with z = 1 it is present, giving $F_1 = v\\cdot w + x\\cdot y$. Load LUT0 with the first and LUT1 with the second.',
              'Now check the bits: 16 per LUT, so the pair spends $16 + 16 = 32$ configuration bits — exactly the $2^5 = 32$ a true 5-LUT would need. No economy, but no waste either.',
              'Check the 6-LUT tie: the standard 6-LUT holds $2^6 = 64$ bits and fractures as two 5-LUTs sharing one configuration memory — the same split one size up, 64 bits re-sliced as two 32-bit tables.',
              'Hence any 5-input function is two loaded LUTs and one steering mux away — the census behind the fracturable part.',
            ],
            answer: 'F0 = v·w and F1 = v·w + x·y; 32 bits — the same count a true 5-LUT needs.',
            figures: [
              {
                caption:
                  'The fracturable pair. Inputs a, b, c, d fan out to two 4-LUTs loaded with the cofactors F0 = F(a,b,c,d,0) and F1 = F(a,b,c,d,1), and the fifth input e steers the 2:1 mux that selects between them. The pair spends 32 configuration bits — the same count a true 5-LUT needs — and the 6-LUT re-slices its 64 bits the same way.',
                svg: dld92FracturableSvg(),
              },
            ],
          },
          {
            q: 'Price the pair three ways. The flagship pair (both outputs are 3-input functions) is to be built (a) on the teaching PLA, (b) on a PAL whose two outputs get a fixed two product terms each, and (c) on an FPGA of 4-LUTs. Count the programmable resource each rung spends, and state the census lesson.',
            solution: [
              'Take the PLA: the pair needs four distinct product terms plus the honest spare — the 3-input × 5-product-term × 2-output array. The union of terms is held in one shared plane, and growth lands anywhere it is needed.',
              'So the PAL: two slots per output fits exactly — 2 + 2 = 4 slots, every one used, zero slack. If $F_2$ grew a third term, the fixed allotment would strand $F_1$’s capacity, while the PLA’s fifth column absorbed the change without ceremony.',
              'Now the FPGA: $F_1$ and $F_2$ are functions of three inputs, and a 4-LUT holds any function of up to four — one LUT per output. So two LUTs and $16 + 16 = 32$ configuration bits, with no sum-of-products expansion required at all.',
              'Check the contrast: the planes count product terms — 4, plus the spare — while the fabric counts cells and bits — 2 LUTs, 32 bits. Different currencies for the same function.',
              'Hence the census lesson: rung choice is a pricing decision. The PLA sells shared terms, the PAL sells fixed speed, and the fabric sells generality by the bit.',
            ],
            answer: 'PLA: a 3 × 5 × 2 array; PAL: 4 slots with zero slack; FPGA: 2 LUTs and 32 bits.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 9.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson92: Lesson = {
  id: 'dld-from-pla-to-fpga',
  number: '9.2',
  title: 'From PLA to FPGA: the Programmable Ladder',
  concepts: ['the PLA: programmable AND plane and programmable OR plane, the shared product-term economy', 'the 82S100 census: 16 inputs x 48 product terms x 8 outputs', 'the PAL trade: programmable AND, fixed OR — faster, cheaper, no sharing', 'the CPLD: PAL macrocell blocks plus a programmable interconnect', 'the LUT law: a k-input LUT holds 2^k configuration bits read by 2^k − 1 muxes', 'the FPGA fabric: LUT and flip-flop elements, routing sea, IO blocks, block RAM and DSP', 'the fracturable pair: two 4-LUTs and a mux cover any 5-input function', 'the ladder census: which rung still wins which job'],
  objectives: ['program a small PLA from a two-output function pair, and count the distinct product terms it needs', 'state the PAL trade against the PLA in one sentence each way', 'place the CPLD between the PAL and the FPGA on the ladder', 'compute LUT bit counts and mux-tree sizes with the 2^k laws', 'trace a LUT readout for one input combination', 'walk the ladder census table rung by rung'],
  prerequisites: ['dld-rom-pla-logic-as-memory', 'dld-multiplexers-data-selector', 'dld-memory-unit-logic-level'],
  sources: ['cs-dld-proglogic-census', 'cs-dld-mano-ch5'],
  blocks: [...blocks92a, ...blocks92b, ...blocks92c],
}
