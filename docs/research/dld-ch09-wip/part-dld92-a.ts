import type { Block } from '../../../src/data/library/types'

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
    text: "Chapter 5 ended every minimisation story the same way: here is the truth table, here is the two-level netlist, go and buy the gates. Even 5.4's programmable logic array, which let you trade a gate drawing for a program table, arrived as a circuit technique — a fixed part doing one flexible job. This lesson turns that question inside out. What if the chip is bought first — blank, general, identical to ten thousand siblings on the same reel — and the function is poured in afterwards, as data? That single inversion, chip before function, is the whole of programmable logic, and it deserves a careful climb: each rung of the ladder buys the same inversion at a different price in speed, density and honest engineering.",
  },
  {
    kind: 'para',
    text: 'Why would anyone manufacture a blank chip at all? Because variety is expensive. A factory that must stock a mask set for every function sells a warehouse of part numbers; a factory that stocks one blank part and a programming fixture sells one part number and every function at once. The same economy serves the bench: a mistake in a fixed part is scrap metal, while a mistake in a programmable part is an edit and a refill. Inventory, iteration and repair all pull in one direction — towards silicon whose function is decided after the silicon exists. That is the commercial engine under the whole ladder, and it has been running for half a century without slowing down.',
  },
  {
    kind: 'para',
    text: 'The honest ladder from PLA to FPGA has four rungs, and each rung answers one question: what, exactly, is programmable? On the first rung the PLA programs both of its logic planes, buying the most general two-level form money can purchase. On the second, the PAL fixes one plane and programs only the other, trading generality for speed and price. On the third, the CPLD scatters whole PAL-family blocks across one die and programs the wiring between them. On the fourth, the FPGA replaces the AND-OR structure itself with a sea of look-up tables, flip-flops and routing switches, and the function stops being a netlist at all — it becomes a column of bits. Each climb trades some raw speed for scope, and — this is the honest part — no rung retires the rung beneath it.',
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
    text: "Two old friends will carry most of the weight. 5.2's mux law — steer a multiplexer with some inputs and feed it constants, and it implements any function of those inputs — returns as the readout mechanism inside every look-up table in this lesson. 5.4's program table, the discipline that mapped a truth table onto a PLA's fuses, returns unchanged as the pin map of every plane we program. When registers appear, they are 6.1's flip-flops wearing macrocell clothes; when speed is priced, it is 7.5's budget arithmetic; when real wires carry real delay, 8.2's hazards are waiting, exactly as before. Nothing in this chapter is new logic. It is the logic you already own, re-housed so that the housing is bought and the logic is poured.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The one question behind the ladder',
    text: 'Every programmable-logic architecture is an answer to a single question: what does the manufacturer ship blank, and what does the user pour in? A PLA pours two planes of fuses. A PAL pours one. A CPLD pours macrocell choices and the wiring between blocks. An FPGA pours the truth tables themselves — the function is data. Hold that question steady and every architecture you meet, in this chapter or in a datasheet, reads like a sentence you already know.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Programmable logic device',
        def: 'any chip shipped with its logic connections — or its stored functions — unspecified, to be configured by the user after manufacture; the PLA, the PAL and its GAL descendants, the CPLD and the FPGA are all members of the family.',
      },
      {
        term: 'Configuration bit',
        def: 'one unit of the data poured into a blank part: a fuse choice, a switch setting, or one SRAM cell of a look-up table.',
      },
      {
        term: 'Sum-of-products form',
        def: "a function written as an OR of ANDed literals, like $A\\cdot B + A'\\cdot C$ — the native shape of every AND-OR array in this lesson.",
      },
      {
        term: 'Plane',
        def: 'a regular grid of programmable crossings inside an AND-OR array: the AND plane builds many product terms, the OR plane sums them into outputs.',
      },
      {
        term: 'Fuse site',
        def: 'one programmable crossing of an input rail and a product line — left open or made connected by the programming step.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The PLA rung: two programmable planes',
  },
  {
    kind: 'para',
    text: "A PLA is two grids and nothing more. Each input is buffered into both polarities, so input A enters the AND plane on two rails, A and A′, and B and C do the same. Horizontal product lines cross all the rails, and at every crossing sits a fuse site: leave it open and that rail does not exist for that line; program it and the literal joins the product. A line fused to A and B computes $A\\cdot B$; a line fused to A′ alone computes $A'$, ignoring B and C entirely. The product lines then cross a second grid, the OR plane, where each output's OR gate is fused to whichever terms its function names. That is the whole machine: one plane manufactures a shared pool of product terms, the other sums selected terms into every output at once.",
  },
  {
    kind: 'para',
    text: "This is 5.4's program table, read as a fuse map. The table's inputs columns tell the AND plane which rails to fuse; its outputs columns tell the OR plane which lines each OR gate takes. Nothing about the discipline changed between the textbook page and the banked flagship part — only the scale, which we will price honestly in a page. The pair we will program everywhere in this lesson is the one the census arithmetic hangs on:",
  },
  {
    kind: 'equation',
    latex: "F_1 = A\\cdot B + A'\\cdot C, \\qquad F_2 = A' + B'\\cdot C",
    note: 'the teaching flagship pair — two outputs over three inputs; every census in this lesson is priced against this pair.',
  },
  {
    kind: 'para',
    text: "Count with me, because counting is the whole discipline. $F_1$ is a sum of two products, so it occupies two product lines: $A\\cdot B$ and $A'\\cdot C$. $F_2$ likewise occupies two: $A'$ and $B'\\cdot C$. The shared plane must hold the DISTINCT terms — the union of what the outputs need, not the sum of their needs — and here all four are different: $A'\\cdot C$ is a narrower term than $A'$, and neither equals $A\\cdot B$ or $B'\\cdot C$. So the plane needs exactly four product lines, which fills a four-line plane to the brim with nothing to spare. The honest census adds one more column and specifies the teaching array as 3 inputs × 5 product terms × 2 outputs. That fifth line is not padding — it is the PLA's whole argument carried in a single slot, as the PAL rung will presently demonstrate.",
  },
  {
    kind: 'figure',
    caption:
      'The teaching PLA drawn as a fuse map. Six input rails — A, A′, B, B′, C, C′ — cross five shared product lines in the programmable AND plane; seven filled dots tie in the four distinct terms A·B, A′·C, A′ and B′·C, and the programmable OR plane sums P1 + P2 into F1 and P3 + P4 into F2. The fifth column stands unprogrammed — the honest census’s spare slot.',
    svg: dld92PlaPlaneSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Program the teaching PLA',
    steps: [
      'Take the pair above and the 3 × 5 × 2 array of the figure: six input rails (A, A′, B, B′, C, C′), five product lines P1 to P5, and two OR gates F1 and F2 waiting on the right.',
      "So, fuse the AND plane line by line: P1 takes A and B; P2 takes A′ and C; P3 takes A′ alone; P4 takes B′ and C. Every other crossing on those lines stays open — a rail that is not fused simply does not exist for that term.",
      "Now, the OR plane: F1's gate is fused to P1 and P2, giving $F_1 = A\\cdot B + A'\\cdot C$; F2's gate is fused to P3 and P4, giving $F_2 = A' + B'\\cdot C$.",
      'Check the fuse count against the drawing: seven AND-plane dots (two + two + one + two) and four OR-plane dots — eleven programmed fuses on a field of thirty AND sites and ten OR sites.',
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
    text: "Notice what the A′ line quietly teaches: a product term does not have to name every input. P3 ignores B and C entirely — for that term they are don't-cares — so a one-literal term lives happily in a three-input plane. Which terms to form at all is the minimisation question of chapters 3 through 5: the K-map or the algebra picks the cheapest term set, and the PLA merely hosts whatever set you bring. That is why the program table, not the fuse pattern, is the real design document — it is the minimised function written in the array's own handwriting, and two different fuse maps can carry the same table.",
  },
  {
    kind: 'para',
    text: "Now the scale. The banked flagship of 5.4's extract is the 82S100-class array: 16 inputs, 48 product terms, 8 outputs. Read those numbers as a census of the machine we just built. Sixteen inputs arrive on thirty-two true-and-complement rails; forty-eight shared product lines cross them; eight OR gates wait on the right. Our flagship pair would cost the big part almost nothing — four of the forty-eight lines and two of the eight OR gates, leaving the plane forty-four lines deep for every other function the board needs. The program table that filled five lines fills forty-eight with the same discipline: one more column of dots, that is all.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 82S100 and the one-time fuse',
    text: 'The classic PLA flagship was a bipolar part with real fuses: programming literally blew the unwanted links open, and a mistake on line one meant a new chip. The discipline this demanded is worth admiring — the program table was checked twice because it was the only copy of the function, and the fuse map was burned once, forever. Later eras made the fuse a stored charge that could be erased and rewritten, but the census that sizes an array is unchanged to this day: inputs, product terms, outputs — the three numbers that open every datasheet in the family.',
  },
  {
    kind: 'para',
    text: "Honesty about the price, before the next rung attacks it. Two programmable planes in series mean two fuse arrays on every input-to-output path, longer shared lines driven across the whole die, and more silicon spent per function than a fixed part would ever pay. The PLA buys the most general two-level form available — arbitrary products, arbitrary sums, terms shared across every output — and pays for that generality in speed and in cost per function. 7.5's arithmetic applies without modification: every series structure a signal crosses charges its delay to the path budget, and two programmed planes are two structures. The economy is real, and so is the bill. That bill, not fashion, is what the PAL rung sets out to cut.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'AND plane',
        def: "the programmable grid in which input rails cross product lines; each programmed fuse adds a literal to that line's product.",
      },
      {
        term: 'OR plane',
        def: "the programmable grid in which product lines cross output gates; each programmed fuse adds a term to that output's sum.",
      },
      {
        term: 'Program table',
        def: 'the truth-table-shaped worksheet that maps a function onto a PLA’s fuses: input columns name literals, output columns name sums.',
      },
      {
        term: 'Shared product term',
        def: 'a product line that any output’s OR gate may fuse to — one line serves many sums, which is the PLA’s whole economy.',
      },
    ],
  },
]
