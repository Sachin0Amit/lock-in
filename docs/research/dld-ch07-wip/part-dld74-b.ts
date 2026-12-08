import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 7.4 — part B (lesson sections 3-4): the interregister transfer — the
// shared bus, the 4-to-1 multiplexer select census (sources 0000/0101/1010/
// 1111, sel = 10 steers 1010 onto the wires), the tri-state alternative with
// the third state Z, and the honest economy (bus wires = word width); then the
// microoperation census — the arithmetic-logic-shift triad on R1 = 0110 and
// R2 = 0011: addition 1001, the 2’s-complement subtraction route (1100, 1101,
// 10011, 0011), the bit-wise census (0010/0111/0101) and the four-shift
// distinction table on 1011 (shl 0110, shr 0101, cil 0111, cir 1101).
// Builders: dld74ShiftCensusSvg (the four-shift strip) and dld74AluStripSvg
// (the arithmetic-logic census strip). CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The four-shift strip: the register 1011 shown once at the top, then one row
// per microoperation — shl and shr with the lost end bit flagged in red and
// the padded 0 highlighted in blue at the entering seat, cil and cir with the
// wrap bit traced in violet on a path from the departing end to the entering
// end; a small direction arrow above each row marks the walk’s direction.
export function dld74ShiftCensusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const bitBoxes = (word: string, y: number, hi: number, hiColor: string): string => {
    let s = ''
    for (let j = 0; j < 4; j++) {
      const x = 330 + 30 * j
      const isHi = j === hi
      s += `<rect x="${x}" y="${y}" width="30" height="30" rx="3" fill="${isHi ? hiColor : ink}" fill-opacity="${isHi ? 0.12 : 0.05}" stroke="${isHi ? hiColor : ink}" stroke-width="${isHi ? 1.6 : 1.2}"></rect>`
      s += `<text x="${x + 15}" y="${y + 20}" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${word[j]}</text>`
    }
    return s
  }

  const dirArrow = (y: number, toRight: boolean, c: string): string => {
    if (toRight)
      return (
        `<line x1="330" y1="${y}" x2="440" y2="${y}" stroke="${c}" stroke-width="1.4"></line>` +
        `<polygon points="450,${y} 442,${y - 4} 442,${y + 4}" fill="${c}"></polygon>`
      )
    return (
      `<line x1="450" y1="${y}" x2="340" y2="${y}" stroke="${c}" stroke-width="1.4"></line>` +
      `<polygon points="330,${y} 338,${y - 4} 338,${y + 4}" fill="${c}"></polygon>`
    )
  }

  let s = ''
  s += `<svg viewBox="0 0 740 400" role="img" aria-label="The four-shift census on the register 1011: shift left gives 0110 with the MSB 1 lost and a 0 entering at b0; shift right gives 0101 with the LSB 1 lost and a 0 entering at b3; circulate left gives 0111 with the MSB 1 wrapping to b0; circulate right gives 1101 with the LSB 1 wrapping to b3; the wrap paths are traced in violet and a small arrow above each row marks the direction of the walk.">`
  s += `<text x="30" y="50" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The four-shift census on R = 1011</text>`
  s += `<text x="345" y="21" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>MSB</text>`
  s += `<text x="435" y="21" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>LSB</text>`
  s += bitBoxes('1011', 30, -1, ink)
  for (let j = 0; j < 4; j++)
    s += `<text x="${345 + 30 * j}" y="77" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>b${3 - j}</text>`

  const rows: Array<{
    op: string
    desc: string
    word: string
    hi: number
    hiColor: string
    left: string
    leftColor: string
    right: string
    rightColor: string
    wrap: string
    toRight: boolean
  }> = [
    { op: 'shl', desc: 'shift left', word: '0110', hi: 3, hiColor: accent, left: 'b3 = 1 lost', leftColor: danger, right: '0 enters at b0', rightColor: accent, wrap: '', toRight: false },
    { op: 'shr', desc: 'shift right', word: '0101', hi: 0, hiColor: accent, left: '0 enters at b3', leftColor: accent, right: 'b0 = 1 lost', rightColor: danger, wrap: '', toRight: true },
    { op: 'cil', desc: 'circulate left', word: '0111', hi: 3, hiColor: accent2, left: '', leftColor: muted, right: '', rightColor: muted, wrap: 'b3 wraps to b0', toRight: false },
    { op: 'cir', desc: 'circulate right', word: '1101', hi: 0, hiColor: accent2, left: '', leftColor: muted, right: '', rightColor: muted, wrap: 'b0 wraps to b3', toRight: true },
  ]
  rows.forEach((r, i) => {
    const y = 120 + 70 * i
    s += dirArrow(y - 8, r.toRight, muted)
    s += `<text x="30" y="${y + 19}" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${r.op}</text>`
    s += `<text x="78" y="${y + 19}" ${font} font-size="11" fill="${muted}" ${halo}>${r.desc}</text>`
    s += bitBoxes(r.word, y, r.hi, r.hiColor)
    if (r.left !== '') {
      s += `<text x="318" y="${y + 19}" text-anchor="end" ${font} font-size="11" font-weight="600" fill="${r.leftColor}" ${halo}>${r.left}</text>`
      s += `<text x="462" y="${y + 19}" ${font} font-size="11" font-weight="600" fill="${r.rightColor}" ${halo}>${r.right}</text>`
    } else {
      if (r.op === 'cil') {
        s += `<path d="M 324 ${y + 15} H 306 Q 294 ${y + 15} 294 ${y + 27} V ${y + 38} Q 294 ${y + 48} 306 ${y + 48} H 474 Q 486 ${y + 48} 486 ${y + 36} V ${y + 27} Q 486 ${y + 15} 474 ${y + 15} H 462" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
        s += `<polygon points="452,${y + 15} 460,${y + 11} 460,${y + 19}" fill="${accent2}"></polygon>`
      } else {
        s += `<path d="M 456 ${y + 15} H 474 Q 486 ${y + 15} 486 ${y + 27} V ${y + 36} Q 486 ${y + 48} 474 ${y + 48} H 306 Q 294 ${y + 48} 294 ${y + 36} V ${y + 27} Q 294 ${y + 15} 306 ${y + 15} H 318" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
        s += `<polygon points="328,${y + 15} 320,${y + 11} 320,${y + 19}" fill="${accent2}"></polygon>`
      }
      s += `<text x="390" y="${y + 38}" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${accent2}" ${halo}>${r.wrap}</text>`
    }
  })
  s += `</svg>`
  return s
}

// The arithmetic-logic census strip. Top panel, the arithmetic census on
// R1 = 0110 and R2 = 0011 drawn as vertical additions: the adder gives 1001,
// while subtraction runs the 2’s-complement route — the negated subtrahend
// 1101 in blue, the sum 10011 with the carry-out seat flagged red and
// dropped, leaving 0011. Bottom panel, the bit-wise census: the AND, OR and
// XOR columns on the same two words, results in green.
export function dld74AluStripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const wordBoxes = (word: string, x0: number, y: number, color: string, isResult: boolean): string => {
    let s = ''
    for (let j = 0; j < 4; j++) {
      const x = x0 + 30 * j
      s += `<rect x="${x}" y="${y}" width="30" height="30" rx="3" fill="${color}" fill-opacity="${isResult ? 0.1 : 0.05}" stroke="${color}" stroke-width="${isResult ? 1.6 : 1.2}"></rect>`
      s += `<text x="${x + 15}" y="${y + 20}" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${isResult ? color : ink}" ${halo}>${word[j]}</text>`
    }
    return s
  }

  let s = ''
  s += `<svg viewBox="0 0 760 400" role="img" aria-label="The microoperation census on R1 = 0110 and R2 = 0011. Top: the adder computes 0110 plus 0011 = 1001, which is 9; subtraction runs the 2’s complement route — 0011 is complemented to 1100 and incremented to 1101, the adder produces 10011, and dropping the carry-out leaves 0011, which is 3. Bottom: the bit-wise census gives AND 0010, OR 0111 and XOR 0101.">`
  // top panel: the arithmetic census, addition cluster on the left
  s += `<text x="30" y="42" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Arithmetic census on R1 = 0110 (6), R2 = 0011 (3)</text>`
  s += `<text x="120" y="66" ${font} font-size="11" fill="${muted}" ${halo}>addition</text>`
  s += `<text x="112" y="95" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1</text>`
  s += wordBoxes('0110', 120, 76, ink, false)
  s += `<text x="112" y="129" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>+ R2</text>`
  s += wordBoxes('0011', 120, 110, ink, false)
  s += `<line x1="118" y1="142" x2="242" y2="142" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<text x="112" y="167" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1 + R2</text>`
  s += wordBoxes('1001', 120, 148, success, true)
  s += `<text x="254" y="167" ${font} font-size="12" font-weight="700" fill="${success}" ${halo}>= 9</text>`
  // subtraction cluster on the right: add the 2’s complement of R2
  s += `<text x="400" y="66" ${font} font-size="11" fill="${muted}" ${halo}>subtraction — add the 2’s complement</text>`
  s += `<text x="392" y="95" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1</text>`
  s += wordBoxes('0110', 400, 76, ink, false)
  s += `<text x="392" y="129" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>− R2</text>`
  s += wordBoxes('1101', 400, 110, accent, true)
  s += `<line x1="366" y1="142" x2="524" y2="142" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<rect x="370" y="148" width="30" height="30" rx="3" fill="${danger}" fill-opacity="0.1" stroke="${danger}" stroke-width="1.6"></rect>`
  s += `<text x="385" y="168" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${danger}" ${halo}>1</text>`
  s += `<text x="362" y="167" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1 − R2</text>`
  s += wordBoxes('0011', 400, 148, success, true)
  s += `<text x="536" y="167" ${font} font-size="12" font-weight="700" fill="${success}" ${halo}>= 3</text>`
  s += `<text x="385" y="190" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${danger}" ${halo}>carry dropped</text>`
  s += `<text x="430" y="196" ${font} font-size="11" fill="${muted}" ${halo}>route: 0011 → 1100 → +1 → 1101</text>`
  // bottom panel: the bit-wise census, three columns
  s += `<text x="30" y="240" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Logic census: the same two words, bit by bit</text>`
  const cols = [
    { x: 60, op: 'AND', sym: '·', res: '0010', note: 'a 1 only where both words have 1' },
    { x: 300, op: 'OR', sym: '+', res: '0111', note: 'a 1 where either word has 1' },
    { x: 540, op: 'XOR', sym: '⊕', res: '0101', note: '1 wherever the two bits differ' },
  ]
  for (const c of cols) {
    s += `<text x="${c.x}" y="268" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${c.op}</text>`
    s += `<text x="${c.x + 44}" y="268" ${font} font-size="13" fill="${muted}" ${halo}>${c.sym}</text>`
    s += `<text x="${c.x}" y="296" ${font} font-size="13" fill="${ink}" ${halo}>0110</text>`
    s += `<text x="${c.x}" y="318" ${font} font-size="13" fill="${ink}" ${halo}>0011</text>`
    s += `<line x1="${c.x}" y1="328" x2="${c.x + 150}" y2="328" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<text x="${c.x}" y="352" ${font} font-size="14" font-weight="700" fill="${success}" ${halo}>${c.res}</text>`
    s += `<text x="${c.x}" y="376" ${font} font-size="11" fill="${muted}" ${halo}>${c.note}</text>`
  }
  s += `<text x="34" y="296" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>R1</text>`
  s += `<text x="34" y="318" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>R2</text>`
  s += `<text x="40" y="352" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>result</text>`
  s += `</svg>`
  return s
}

export const blocks74b: Block[] = [
  { kind: 'heading', text: 'The interregister transfer: one highway for every register' },
  { kind: 'para', text: "A register-transfer statement is a promise about hardware, and the grammar of the previous section kept that promise comfortably vague: $R_2 \\leftarrow R_1$ says that after the pulse the content of $R_1$ is to be found in $R_2$, and it says nothing at all about wires. Paying the promise in copper raises the honest question this section exists to answer: how many wires does a machine need so that *any* register can hand its word to *any other*? The naive blueprint — give every register a private path to every other register — dies on contact with arithmetic. Take the census we will use throughout: four registers, each four bits wide. A private network needs a directed path from every register to every other, so four registers with three destinations each is $4 \\times 3 = 12$ private paths, and each path is four wires wide, making $12 \\times 4 = 48$ wires — to let four small words move among four small registers. The number itself is bearable; the *shape* of the number is fatal, because the wire bill grows as the product of register count and word width, and both grow the moment a machine grows." },
  { kind: 'para', text: "The escape is the **shared bus**: one set of wires, exactly as wide as one word — four wires in our census — running past every register in the machine. Every register can read the bus: a word on the wires may be latched by any register whose control function is true when the clock pulse arrives, and listening costs nothing, so one broadcast can feed several destinations at once. Writing is the scarce act, because the physics of a wire imposes a hard rule: at any instant, **at most one source may drive the bus**. Two registers driving the same wire with opposite values do not produce a compromise; they produce a fight — an illegal level in the TTL families of 1.7, and a value no flip-flop of 6.1 should ever be asked to store. So a bus is a ruled highway: many listeners, one speaker, and a mechanism that guarantees the rule. That mechanism is where the two classic designs of this section differ — a multiplexer that chooses the speaker, or tri-state buffers that silence everyone else — and both cut the wire bill from 48 private wires to the width of one word plus two select lines." },
  { kind: 'para', text: "The multiplexer route builds the choice into the data path itself. Every source register presents its word to one input of a 4-to-1 multiplexer, the multiplexer’s outputs *are* the bus, and a pair of **select lines** $S_1 S_0$ decides which word actually reaches the wires. This is the same steering atom 7.1 installed as a 2-to-1 mux inside the parallel-load register — the law $d = L \\cdot I + L' \\cdot Q$ choosing between input and hold — grown two sizes to choose among four sources. Pin the census on four source registers, $A$ holding 0000, $B$ holding 0101, $C$ holding 1010 and $D$ holding 1111, and read it as the machine reads it:" },
  { kind: 'list', items: [
    "**00 · source $A$.** Register $A$ holds 0000, so the bus carries 0000.",
    "**01 · source $B$.** Register $B$ holds 0101, so the bus carries 0101.",
    "**10 · source $C$.** Register $C$ holds 1010 — the pinned witness: select word 10, and the word 1010 is steered onto the bus.",
    "**11 · source $D$.** Register $D$ holds 1111, so the bus carries 1111.",
  ] },
  { kind: 'para', text: "Two things in that census deserve a second look before the alternative design. First, the select word is literally the binary index of the chosen source — 00, 01, 10 and 11 pick the first, second, third and fourth register — so two select lines address four sources exactly as $k$ address bits address $2^k$ words: this is 7.3’s memory-selection law at its smallest possible scale, with 5.3’s decoder hiding inside the multiplexer’s AND gates. Second, the choice can be built into the *drivers* instead of the data path. The **tri-state buffer** is an ordinary buffer with an enable input: enable 1 and it passes its bit through, a 0 staying 0 and a 1 staying 1; enable 0 and the output enters the **third state** $Z$, high impedance — the buffer behaves as if it were disconnected, as though its wire to the bus had been cut. $Z$ is not a logic value at all; it is the *absence* of a driver, which is exactly what a shared highway needs from everyone who is not speaking. Wire each register to the bus through its own tri-state buffer, feed the four enables from a 2-to-4 decoder driven by the same select word, and the census comes out identical: $S_1 S_0 = 10$ arms exactly one enable, and the bus carries 1010. The multiplexer welds the choice into gates; the tri-state route welds it into wiring — both obey the one-speaker law." },
  { kind: 'callout', tone: 'insight', title: 'The honest economy of the bus', text: 'A bus costs word-width wires, not registers-times-width wires. The private network for our four 4-bit registers wanted 48 wires; the bus needs 4 — four wires, plus 2 select lines to name the speaker. And the select lines grow only logarithmically: four sources need two select bits, and 7.3’s memory unit reaches 16K words on 14 address bits by exactly the same law. Deeper still is the growth economy: adding a fifth register costs one multiplexer input leg, or one tri-state buffer and one decoder output — never a new highway. That is why every real data path is built around shared buses, and why the register-transfer language of this lesson can afford to treat the bus as a single named object.' },
  { kind: 'terms', items: [
    { term: 'shared bus', def: 'One set of wires, as wide as one word, running past every register: any register may read it, and at most one register may drive it at a time — many listeners, one speaker.' },
    { term: 'bus select lines', def: 'The lines $S_1 S_0$ that steer one of the source registers onto the bus through a 4-to-1 multiplexer; the select word is the binary index of the chosen source.' },
    { term: 'tri-state buffer', def: 'A buffer with an enable: enabled, it passes 0 or 1 through; disabled, its output is $Z$ — high impedance, electrically disconnected, as if its wire were cut.' },
    { term: 'high-impedance state', def: 'The third output state $Z$ — not 0, not 1, but the absence of a driver; the state every non-speaking register presents to a shared bus.' },
    { term: 'microoperation', def: 'An elementary operation on register data — arithmetic, logic or shift — performed during one clock pulse under a control function; the verb of a register-transfer statement.' },
  ] },
  { kind: 'heading', text: 'The microoperation census: the arithmetic-logic-shift triad' },
  { kind: 'para', text: "The verbs of this language are **microoperations**: elementary operations on the data stored in registers, each completed during one clock pulse under a control function — the clocked register discipline of 7.1 is the timing law beneath every one of them, and the conditional grammar of the previous section is how they are called. The census of verbs sorts into three families, and every family is an old friend wearing a new title. The **arithmetic** family promotes the full adder of 4.2 into the verb *add*; the **logic** family runs the gate census of 2.4 bit by bit across a whole word; the **shift** family promotes the seat-walking of 7.1’s shift register into verbs of pure position. We will run the entire census on one pinned pair of registers and keep the pair for the rest of the lesson: $R_1 = 0110$ (six) and $R_2 = 0011$ (three), four-bit words in four-seat registers." },
  { kind: 'para', text: "Arithmetic anchors the census, and addition is the anchor of arithmetic: $R_1 + R_2 = 0110 + 0011 = 1001$, which is nine. Walk it the way the hardware walks it, column by column from the LSB end. The first column computes $0 + 1 = 1$ — sum 1, no carry. The second computes $1 + 1 = 10$: sum 0, carry 1. The third collects three inputs, $1 + 0 + 1 = 10$: sum 0, carry 1 again. The fourth settles $0 + 0 + 1 = 1$. Four columns, four full adders of 4.2 chained carry to carry — and the register-transfer statement $R_1 \\leftarrow R_1 + R_2$ is that entire wall of gates promoted to one line of notation. This is the trade this chapter keeps offering: the notation hides the wall, but it never lies about what the wall computes." },
  { kind: 'derivation', title: 'Subtracting by adding: the 2’s-complement route', statement: 'No sane ALU builds a subtractor beside its adder; it builds one adder and teaches it to subtract. To compute $R_1 - R_2$ on the pinned pair — $0110 - 0011$ — the machine adds the negation of $R_2$ instead, and manufactures the negation on the spot.', steps: [
    { label: 'Complement', formula: '0011 \\to 1100', explanation: 'Flip every bit of $R_2$: each 0 becomes 1 and each 1 becomes 0. The result 1100 is the 1’s complement — the same bit-flip law chapter 1 used on its complement census.' },
    { label: 'Increment', formula: '1100 + 1 = 1101', explanation: 'Add 1 to the flipped word. The result 1101 is the 2’s complement of 0011: the 4-bit encoding of minus three.' },
    { label: 'Add', formula: '0110 + 1101 = 10011', explanation: 'Feed the negated word to the very same adder that computed the census above. The raw sum wants five bits — 10011 — and the register holds only four seats.' },
    { label: 'Discard the carry', formula: '10011 \\to 0011', explanation: 'Drop the carry-out, the fifth bit. The four surviving seats read 0011 — three, exactly $6 - 3$ — and the discarded carry is the sign information a 4-bit container could not keep.' },
  ], result: '0011 — the subtraction $0110 - 0011$ finished by an adder that only knows how to add.' },
  { kind: 'equation', latex: '2^{w} - N \\;=\\; \\overline{N} + 1', note: 'The negation identity for a $w$-bit word $N$: complement every bit, then add 1 — one cheap trick that lets a single adder serve both signs. On the pinned route it reads $\\overline{0011} = 1100$, then $1100 + 1 = 1101$, and the adder finishes the job with $0110 + 1101 = 10011$.' },
  { kind: 'para', text: "The route deserves a second look, because it is the ALU’s whole philosophy in five lines. The adder is the expensive part, so it is built once and made to serve twice: subtraction is *defined* as addition of a negation, and the negation is cheap — one inverter per bit plus an increment. Notice, too, what the dropped carry really is. The register is a fixed-size container; when the arithmetic outgrows it, the overflow does not vanish — it surfaces at the carry-out, exactly the fifth bit that 4.2 called carry-out and chapter 1 met as the sign of a signed answer. Notation can hide a wall of gates, and that is its virtue; but notation cannot hide a missing bit: $10011$ keeps only 0011 in four seats, and the 1 that leaves the register is information, not garbage. The doubling program later in this lesson will make exactly that lost bit the whole story." },
  { kind: 'para', text: "The logic family looks smaller and stranger at first, because these microoperations do not treat the word as a number at all — they treat it as four independent bits. Each operation reads both words *bit-wise*, position by position, never mixing neighbours, so the hardware is simply the gate census of 2.4 stamped four times across the width of the register. On the pinned pair the census runs: AND gives $0110 \\wedge 0011 = 0010$, a 1 only where *both* words carry a 1, which happens only at seat $b_1$, so the answer holds a single 1. OR gives $0110 \\vee 0011 = 0111$, a 1 wherever *either* word has one — every seat except the MSB. XOR gives $0110 \\oplus 0011 = 0101$, a 1 wherever the two words *differ*, at seats $b_2$ and $b_0$ — which makes it the difference detector that every comparator and parity scheme begins from. As working verbs: AND masks a word, zeroing the seats you did not ask for; OR sets chosen seats to 1; XOR toggles seats, or compares two copies bit for bit — three verbs, three gate types, and not a single carry in sight anywhere." },
  { kind: 'figure', caption: 'The arithmetic-logic census strip. Top: the adder computes $0110 + 0011 = 1001$ (nine), while subtraction runs the 2’s-complement route — the subtrahend 0011 is complemented to 1100 and incremented to 1101 (blue), the adder produces 10011, and the carry-out seat (red) is dropped so the register keeps 0011 (three). Bottom: the bit-wise census on the same two words — AND 0010, OR 0111, XOR 0101.', svg: dld74AluStripSvg() },
  { kind: 'heading', text: 'Shift versus circulate: the wrap bit is the whole difference' },
  { kind: 'para', text: "The shift family moves the whole word one seat at a time, and every member asks the same two questions: which bit leaves, and what enters? The plain shifts answer with a 0 and a quiet loss. Take the witness word $R = 1011$ — three 1s and a 0 in four seats, the same word 7.1 walked through its serial careers. Shift left, and every bit steps one seat toward the MSB: the MSB’s 1 is pushed off the end and lost, a 0 is padded in at the LSB, and the register reads 0110. Shift right, and the traffic runs the other way: the LSB’s 1 falls off the end, a 0 pads in at the MSB, and the register reads 0101. The circulates answer the two questions with one refusal: *nothing leaves*. Circulate-left makes the same leftward walk but catches the departing MSB and feeds it straight into the vacated LSB seat — 0111. Circulate-right catches the departing LSB and feeds it into the vacated MSB seat — 1101. That single choice, the **wrap bit**, is the entire difference between shift and circulate: a shift trades a bit for a 0; a circulate trades nothing with nobody. And this is not a new machine — 7.1’s rotation law is exactly this idea on the serial side: the trace $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$ is four circulate-right microoperations walking the word home. A left shift is quietly an arithmetic act too — it doubles a word whenever the MSB is 0 — and the doubling program ahead banks exactly that as its whole algorithm." },
  { kind: 'table', caption: 'The four-shift distinction table on the witness word $R = 1011$ — what leaves, and what enters.', head: ['Microoperation', 'Statement', '1011 becomes', 'What happens at the ends'], rows: [
    ['**Shift left**', '$R \\leftarrow \\mathrm{shl}\\ R$', '0110', 'the MSB 1 is lost; a 0 enters at $b_0$'],
    ['**Shift right**', '$R \\leftarrow \\mathrm{shr}\\ R$', '0101', 'the LSB 1 is lost; a 0 enters at $b_3$'],
    ['**Circulate left**', '$R \\leftarrow \\mathrm{cil}\\ R$', '0111', 'the MSB 1 wraps around to $b_0$'],
    ['**Circulate right**', '$R \\leftarrow \\mathrm{cir}\\ R$', '1101', 'the LSB 1 wraps around to $b_3$'],
  ] },
  { kind: 'example', title: 'Illustration 2. The four shifts on 1011, narrated bit by bit', steps: [
    'Take the witness word $R = 1011$ and name the seats: $b_3 = 1$, $b_2 = 0$, $b_1 = 1$, $b_0 = 1$. Under **shl** every bit steps one seat toward the MSB: the 0 of $b_2$ lands in $b_3$, the 1 of $b_1$ lands in $b_2$, the 1 of $b_0$ lands in $b_1$ — and the old $b_3 = 1$ has nowhere to go, so it is lost, while a 0 is padded into $b_0$. The register reads 0110.',
    'So, under **shr** the traffic runs the other way: the 1 of $b_3$ lands in $b_2$, the 0 of $b_2$ lands in $b_1$, the 1 of $b_1$ lands in $b_0$; the old $b_0 = 1$ falls off the LSB end, and a 0 pads into $b_3$. The register reads 0101.',
    'Now, **cil** repeats the leftward walk but refuses to lose anything: the old $b_3 = 1$ exits at the MSB end and is fed straight into the vacated $b_0$ seat. Every other bit walks left exactly as in the shl case, so the register reads 0111 — nothing lost, nothing padded.',
    'Check **cir** against 7.1’s rotation trace: every bit walks right, the old $b_0 = 1$ exits at the LSB end and re-enters at $b_3$. The register reads 1101 — exactly the first step of the serial trace $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$, and four circulate-rights would bring the word home.',
    'Hence the census in one line each: shl gives 0110, shr gives 0101, cil gives 0111 and cir gives 1101 — and the entire difference between the two pairs is the wrap bit: the shifts discard the departing bit and pad a 0 at the other end, while the circulates reroute the departing bit to that same end.',
  ], answer: 'shl → 0110 · shr → 0101 · cil → 0111 · cir → 1101 — the end bit is lost in a shift and rerouted in a circulate.' },
  { kind: 'figure', caption: 'The four-shift census on the witness word $R = 1011$. Each row shows the register after one microoperation, with the entering or wrapped seat highlighted: shl gives 0110 and shr gives 0101 with a padded 0 (blue) at the entering seat and the lost end bit flagged in red; cil gives 0111 and cir gives 1101 with the wrap bit traced in violet from the departing end around to the entering end. The small arrow above each row marks the direction of the walk.', svg: dld74ShiftCensusSvg() },
]
