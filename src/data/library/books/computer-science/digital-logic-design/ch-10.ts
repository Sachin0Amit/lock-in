import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 10 "The Synthesis and the Doorstep"
 * (whole-chapter 3-of-3, the BOOK CLOSES here: CS RUN 33, 2026-12-08 —
 * opened at lesson 1 and closed in one run by the swarm: nine part files
 * across two waves, all green; the mid-run sandbox recycle wiped the
 * uncommitted bank and it was rebuilt and re-committed before assembly).
 * The pins engine ALL GREEN first (scripts/pins_dld10.py ->
 * pins-dld10.txt): the whole-book census (10 chapters, 52 lessons:
 * 8+5+5+6+6+5+6+4+4+3), Huntington's P1-P6, the flagship minimisation
 * F = Σm(0, 2, 5, 7, 8, 10, 13, 15) = B'D' + BD = B ⊙ D engine-verified
 * on all 16 rows, the mod-6 census (6 states, 3 FFs, the unused pair
 * 110/111) with the Johnson cousin, the banked 200-vs-70 ns law, the
 * worked timing witness 1.2 + 2×2.4 + 0.8 = 6.8 ns, the complements
 * (0101→1011, 1010→0110, 7−3 = 4 with the discarded carry), the fetch
 * cycle's four transfers, the seven-transfer add census and the doorstep
 * register census (PC, IR, MAR, MDR, ACC + ALU + control).
 *
 * PROVENANCE: ground = cs-dld-mano-ch5 (Mano, Digital Logic and Computer
 * Design, the banked ch.5 extract: the MSI layer of the map and the
 * machine's blocks) and cs-dld-proglogic-census (the ch.9 web census:
 * the modern layer of the map and the flow doorstep; URLs logged in
 * SOURCE_LOG.md). STUDY-NEVER-REPRODUCE absolute: every roster, figure,
 * quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_dld10.py and closed per-lesson by the Z census
 * (verify-cs-dld-ch10.ts).
 */
// ==================== seat 101 — part-dld101-a.ts ====================

function dld101SevenLayerSvg(): string {
  const layers: { ch: string; name: string; add: [string, string]; color: string }[] = [
    { ch: 'ch.1', name: 'Binary systems', add: ['signals you can count:', 'bases, complements, codes'], color: '#2563eb' },
    { ch: 'ch.2', name: 'Boolean algebra', add: ['an algebra whose laws', 'come in dual pairs'], color: '#2563eb' },
    { ch: 'ch.3', name: 'Simplification', add: ['the map — grouping', 'kills variables'], color: '#7c3aed' },
    { ch: 'ch.4-5', name: 'Combinational design', add: ['a six-step discipline', 'plus an MSI census'], color: '#7c3aed' },
    { ch: 'ch.6-7', name: 'Sequential logic', add: ['the flip-flop — circuits', 'that remember'], color: '#059669' },
    { ch: 'ch.8', name: 'The clockless edge', add: ['the honest edge —', 'races and hazards'], color: '#d97706' },
    { ch: 'ch.9', name: 'The modern arc', add: ['HDL, the LUT,', 'the synthesis flow'], color: '#dc2626' },
  ]
  const x = 90
  const w = 470
  const h = 52
  const gap = 16
  const top = 44
  const cx = x + w / 2
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 560" role="img" aria-label="The book as seven stacked layers, chapter numbers on the left, each layer's addition on the right, bridge arrows between the layers, ending at a chip for chapter 10, the assembly.">`)
  parts.push(`<defs><marker id="dld101aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="90" y="24" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">the book as seven layers — each one finishes what the one below left open</text>`)
  parts.push(`<text x="82" y="24" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">the chapters</text>`)
  parts.push(`<text x="572" y="24" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">what each layer added</text>`)
  layers.forEach((L, i) => {
    const y = top + i * (h + gap)
    parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${L.color}" fill-opacity="0.12" stroke="${L.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="82" y="${y + 31}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${L.ch}</text>`)
    parts.push(`<text x="106" y="${y + 31}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${L.name}</text>`)
    parts.push(`<text x="572" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">${L.add[0]}</text>`)
    parts.push(`<text x="572" y="${y + 38}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">${L.add[1]}</text>`)
    if (i < 6) {
      parts.push(`<line x1="${cx}" y1="${y + h + 2}" x2="${cx}" y2="${y + h + gap - 2}" stroke="#64748b" stroke-width="1.5" marker-end="url(#dld101aArrow)"/>`)
    }
  })
  const lastBottom = top + 6 * (h + gap) + h
  parts.push(`<line x1="${cx}" y1="${lastBottom + 3}" x2="${cx}" y2="${lastBottom + 16}" stroke="#64748b" stroke-width="1.5" marker-end="url(#dld101aArrow)"/>`)
  parts.push(`<rect x="235" y="${lastBottom + 20}" width="180" height="26" rx="13" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="325" y="${lastBottom + 37}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ch.10 — the assembly</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

function dld101DataPathSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 572" role="img" aria-label="A register-level data path: two input registers feed an ALU whose heart is the adder, results park in the accumulator ACC, a control unit drawn as a state box sequences the transfers over an internal bus, and a small HDL line sits top left.">`)
  parts.push(`<defs><marker id="dld101dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="dld101wArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker><marker id="dld101kArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#1e293b"/></marker></defs>`)
  parts.push(`<line x1="580" y1="36" x2="618" y2="36" stroke="#2563eb" stroke-width="2"/>`)
  parts.push(`<text x="626" y="40" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b">data path</text>`)
  parts.push(`<line x1="580" y1="56" x2="618" y2="56" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  parts.push(`<text x="626" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b">control lines</text>`)
  parts.push(`<text x="60" y="48" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">the same page, in 9.1's HDL:</text>`)
  parts.push(`<text x="60" y="68" font-family="ui-monospace, monospace" font-size="11.5" fill="#7c3aed">ACC &lt;= ACC + MDR;</text>`)
  parts.push(`<line x1="100" y1="230" x2="720" y2="230" stroke="#2563eb" stroke-width="2"/>`)
  parts.push(`<text x="100" y="247" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">internal bus — ch.7.4</text>`)
  parts.push(`<rect x="100" y="110" width="130" height="60" rx="6" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="112" y="133" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">input reg A</text>`)
  parts.push(`<text x="112" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">ch.7.1 — loads via bus</text>`)
  parts.push(`<rect x="300" y="110" width="130" height="60" rx="6" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="312" y="133" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">input reg B</text>`)
  parts.push(`<text x="312" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">ch.7.1 — loads via bus</text>`)
  parts.push(`<line x1="165" y1="170" x2="165" y2="226" stroke="#2563eb" stroke-width="1.5" marker-end="url(#dld101dArrow)"/>`)
  parts.push(`<line x1="365" y1="170" x2="365" y2="226" stroke="#2563eb" stroke-width="1.5" marker-end="url(#dld101dArrow)"/>`)
  parts.push(`<line x1="265" y1="234" x2="265" y2="296" stroke="#2563eb" stroke-width="1.5" marker-end="url(#dld101dArrow)"/>`)
  parts.push(`<line x1="355" y1="234" x2="355" y2="296" stroke="#2563eb" stroke-width="1.5" marker-end="url(#dld101dArrow)"/>`)
  parts.push(`<rect x="170" y="300" width="290" height="120" rx="8" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="182" y="322" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">ALU</text>`)
  parts.push(`<text x="182" y="340" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">adder (4.2) · mux tree (5.2) · gates (2.4)</text>`)
  parts.push(`<text x="182" y="362" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the half-adder slice (Illustration 1):</text>`)
  parts.push(`<text x="182" y="378" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">sum = A ⊕ B · carry = A · B</text>`)
  parts.push(`<text x="182" y="396" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">every gate obeys P1-P6 beneath (2.1)</text>`)
  parts.push(`<rect x="560" y="310" width="150" height="70" rx="6" fill="#059669" fill-opacity="0.12" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="572" y="334" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">ACC</text>`)
  parts.push(`<text x="572" y="352" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">accumulator — 7.1</text>`)
  parts.push(`<text x="572" y="368" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">a flip-flop bank (6.1)</text>`)
  parts.push(`<line x1="460" y1="345" x2="556" y2="345" stroke="#2563eb" stroke-width="1.5" marker-end="url(#dld101dArrow)"/>`)
  parts.push(`<text x="508" y="337" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">result</text>`)
  parts.push(`<line x1="635" y1="306" x2="635" y2="234" stroke="#2563eb" stroke-width="1.5" marker-end="url(#dld101dArrow)"/>`)
  parts.push(`<line x1="330" y1="455" x2="330" y2="424" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld101wArrow)"/>`)
  parts.push(`<line x1="600" y1="455" x2="600" y2="384" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld101wArrow)"/>`)
  parts.push(`<path d="M 260,495 H 80 V 140 H 96" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld101wArrow)"/>`)
  parts.push(`<text x="170" y="484" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">load enables</text>`)
  parts.push(`<rect x="260" y="455" width="390" height="87" rx="10" fill="#d97706" fill-opacity="0.10" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="272" y="473" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">control unit</text>`)
  parts.push(`<text x="272" y="489" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">a 6.2 state machine — it sequences the register transfers of 7.4</text>`)
  parts.push(`<circle cx="415" cy="510" r="15" fill="#1e293b" fill-opacity="0.06" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="415" y="513" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">fetch</text>`)
  parts.push(`<circle cx="545" cy="510" r="15" fill="#1e293b" fill-opacity="0.06" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="545" y="513" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">exec</text>`)
  parts.push(`<line x1="430" y1="510" x2="530" y2="510" stroke="#1e293b" stroke-width="1.5" marker-end="url(#dld101kArrow)"/>`)
  parts.push(`<path d="M 545,525 C 535,541 425,541 415,525" fill="none" stroke="#1e293b" stroke-width="1.5" marker-end="url(#dld101kArrow)"/>`)
  parts.push(`<text x="80" y="558" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">every register above is a bank of 6.1 flip-flops clocked as one 7.1 word — the clock is the rail the page never draws</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks101a: Block[] = [
  {
    kind: 'heading',
    text: 'One page that holds the whole book',
  },
  {
    kind: 'para',
    text: 'This book began with the smallest honest thing a circuit can say. A wire is at one of two levels, and never anything else (1.1). The book ends with a machine that computes — registers feeding an arithmetic unit, and a controller sequencing the transfers between them. Now look at everything standing between those two sentences. It is a lot: ten chapters, fifty-two lessons — ch.1 with eight, ch.2 and ch.3 with five each, ch.4 through ch.7 with six, six, five and six, ch.8 and ch.9 with four each, and ch.10, this chapter, with three. This lesson is the first of the three. It is the map — and a map is a picture of the whole land, so this one is a picture of the whole book. It walks the book’s seven **layers** in order. A layer is one big stretch of the book that answers one big question. For each layer it says exactly two things. What the layer added. And what it honestly left for the next layer to finish.',
  },
  {
    kind: 'para',
    text: 'Is a layer the same thing as a chapter? No — a layer is a rung on a ladder. Two chapters can share one rung when they answer one question together. The census — a counted list the book can prove — runs like this: binary systems (ch.1), Boolean algebra (ch.2), simplification (ch.3), combinational design (ch.4-5), sequential logic (ch.6-7), the clockless edge (ch.8), the modern arc (ch.9) — and then, standing on all seven, the machine of ch.10. Why do two chapters share a rung? Look at the pairs. ch.4 and ch.5 both ask how to build combination, one at gate scale and one at block scale. ch.6 and ch.7 both ask what a circuit that remembers costs, one at circuit scale and one at system scale. Learn this census by heart now, while the book is still small. Can you say it out loud without peeking? The rest of this chapter — the craft census of 10.2, the doorstep machine of 10.3 — assumes you can produce it on demand.',
  },
  {
    kind: 'figure',
    caption: 'The book as seven stacked layers, like floors in a building: chapter numbers on the left, each layer’s addition on the right, one bridge arrow between every pair of layers, ending in the ch.10 chip — the assembly, not an eighth layer. Read it bottom to top. That is the order the floors were built in.',
    svg: dld101SevenLayerSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure the way you will read the whole lesson: bottom to top. Each band is one layer, coloured by its stretch of the book — blue for the foundations, violet for the craft, green for memory, amber for the honest edge, red for the modern arc. Now look at the arrows between the bands. They are the lesson’s real content. Each one is a **bridge sentence** — an honest statement of what the lower layer handed up and what it could not finish. The sections that follow simply say all seven bridge sentences out loud, with the lesson numbers attached. By the end, the stack stops being a table of contents. It becomes a **reading order**: a dependency chain you can audit, and an exam shape you can predict.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why seven, not ten',
    text: 'Because layers are questions, not chapters. One question — what can a signal say? — takes ch.1 eight lessons to answer in full. Another — what happens when you remove the clock? — takes ch.8 only four. So count the questions, not the chapters, and the layer census falls out as the honest shape of the subject: binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc, then the machine. Seven rungs, ten chapters, fifty-two lessons. In five-year-old words: each layer is one big question the book answers, and the answers stack up like blocks in a tower — every new block sits on the ones below it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Layer',
        def: 'One rung of the map. It is a stretch of the book that answers one question and hands the next question to the rung above. Seven layers carry the whole book; ch.10 assembles rather than adds.',
      },
      {
        term: 'Bridge sentence',
        def: 'The map’s unit of reasoning. It is one honest sentence saying what a layer added and what it left unfinished. Every arrow in the layer figure is a bridge sentence waiting to be said aloud.',
      },
      {
        term: 'Census',
        def: 'A counted summary the book can prove. Counting it is like counting your toys before bedtime: the fifty-two-lesson table of contents, the $2^k$-cell count of the map, the gate list of 2.4. This lesson argues mostly in censuses.',
      },
      {
        term: 'Reading order',
        def: 'The map’s deepest claim. The layers form a dependency chain — each assumes the one below, like socks before shoes — so the book reads in exactly one direction: bottom to top.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'One word on how the next sections work, so nothing can surprise you. Each stretch of the map gets the same treatment three times over. The layer’s lessons are named with their numbers. Its flagship craft is shown in one worked line. Its bridge sentence closes the section. The section after those assembles all the layers into a single machine diagram — the lesson’s flagship figure. The close argues that the map is a reading order rather than a convention, then hands you to 10.2’s craft census and 10.3’s doorstep. Can you guess the finish line? If, at the end, you can say every bridge sentence from memory and mean it, you own the book. The two remaining lessons of the chapter only test that ownership.',
  },
  {
    kind: 'heading',
    text: 'Layers one and two — wires you can count, and their algebra',
  },
  {
    kind: 'para',
    text: 'Begin at the bottom rung, because everything above stands on it. Lesson 1.1 made the book’s first promise: a signal is at one of two levels — and never anything else. Think of a light switch at home. It is on or off. Nothing in between. That restraint is not a limitation; it is the source of all the value. A wire that can hold only two values is a wire you can count on, and a bundle of such wires is a number. Chapter 1 spent its eight lessons making the countable wire useful. 1.2 gave bases, so four wires can name ten as 1010. 1.3 gave complements, so subtraction can ride the adder. 1.4 gave floating point, so the same wires carry magnitudes. 1.5 gave parity, so a flipped bit announces itself. 1.6 gave codes, so a bundle can mean a digit, a letter, or a command. The bridge out of layer 1 is one clause: the two levels make signals arithmetic-safe — but nothing yet governs the arithmetic.',
  },
  {
    kind: 'para',
    text: 'The layer’s craft fits in one worked line. Want to subtract 3 from 7 in 4-bit two’s complement? Do it in two small steps. First negate the 3: invert 0011 to 1100 and add 1, giving 1101. Then add: $0111 + 1101 = (1)0100$. The leading carry is discarded by the method’s own rule, and 0100 reads as 4, which is $7 - 3$. The same craft negates any nibble on demand — the two’s complement of 0101 is 1011, and the two’s complement of 1010 is 0110. Every bit of that paragraph is layer 1’s arithmetic. Every later chapter assumes you can do it in your sleep. That is what a foundation is: not the easiest material, just the material you are never allowed to think about again.',
  },
  {
    kind: 'para',
    text: 'Layer 2 is the law. Lesson 2.1 laid down Huntington’s postulates — six of them, arranged in pairs. Every one is stated in two forms: once for the join $+$ and once for the meet $\\cdot$. And there is a guarantee: the dual of every postulate is also a postulate. Lesson 2.2 turned that pairing into the duality craft. Prove any theorem. Swap $+$ with $\\cdot$ and 0 with 1 throughout. You have now proved the theorem’s twin for free. Lesson 2.4 counted the gates: AND, OR and NOT as voltages. That census is the moment the book crossed from mathematics into engineering. The algebra became physical — something a breadboard can obey. The table below is our own arrangement of the six, in the join–meet pairs the pins describe.',
  },
  {
    kind: 'table',
    caption: 'Huntington’s postulates (2.1) in join–meet pairs — our arrangement. Swap + with · and 0 with 1, and every row reads its own twin. That is why the dual of every postulate is also a postulate. P6 is layer 1 returning: the alphabet is the two levels of 1.1.',
    head: ['Postulate', 'Join form (+)', 'Meet form (·)'],
    rows: [
      ['P1 · closure', '$x + y$ is a level again', '$x \\cdot y$ is a level again'],
      ['P2 · identity', '$x + 0 = x$', '$x \\cdot 1 = x$'],
      ['P3 · commutative', '$x + y = y + x$', '$x \\cdot y = y \\cdot x$'],
      ['P4 · distributive', '$x + y \\cdot z = (x + y)(x + z)$', '$x(y + z) = x \\cdot y + x \\cdot z$'],
      ['P5 · complement', "$x + x' = 1$", "$x \\cdot x' = 0$"],
      ['P6 · two levels', 'the alphabet holds 0 and 1', 'with $0 \\neq 1$ — 1.1 again'],
    ],
  },
  {
    kind: 'para',
    text: 'Now watch the duality craft work once, because the whole chapter leans on it. Take a theorem from 2.2’s shelf — the domination law in its join form: $x + 1 = 1$. Swap $+$ for $\\cdot$ and 1 for 0, and the meet form appears: $x \\cdot 0 = 0$. Also a law. Also provable. Free of charge. The gate census of 2.4 makes the pair physical. An OR gate with one input tied high outputs high forever. An AND gate with one input tied low outputs low forever. Two theorems, two wiring facts, one swap. So duality is not a curiosity of the algebra. It is a theorem factory — and it is why every minimisation rule in layer 3 comes in symmetric pairs.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Huntington, 1904',
    text: 'The six postulates are older than every gate in this book. E. V. Huntington published the axiomatisation in 1904, when a switching circuit was a switch and a relay. So the map’s order is not pedagogy alone. The law really did come first, and the hardware grew up underneath it. By the time 2.4’s census made the algebra physical, every postulate already had a wire waiting for it.',
  },
  {
    kind: 'para',
    text: 'What did layer 2 leave unfinished? Two things — and they are the same thing. The algebra knows nothing of size. A circuit with four inputs has sixteen rows in its truth table, and Huntington’s laws will not tell you that sixteen is already a lot of law to check by hand. And the algebra knows nothing of time. No postulate mentions delay. A wire that is lawful at the end of the day may still be unlawful for a nanosecond on the way. Lawful but large: that is the state of the book at the end of ch.2. Making large lawful things small is the next layer’s whole job — and it is done by drawing a picture.',
  },
  {
    kind: 'heading',
    text: 'Layers three and four — the craft of building combination',
  },
  {
    kind: 'para',
    text: 'Layer 3 turns algebra into craft by drawing it. The map method (3.1-3.2) takes a function’s truth table and lays the rows out as cells, like a board game with every move printed. A k-variable map holds $2^k$ cells — eight for three variables, sixteen for four, thirty-two for five, drawn as two sixteen-cell layers. Adjacent cells differ in one variable. And the wrap law of 3.1 makes the drawing a torus: cells on opposite edges are neighbours, and so are the four corners. Then the grouping law does the minimisation by counting: a group of $2^g$ cells eliminates g variables — a pair kills one, a quad kills two, an octuple kills three. The bigger the circle you draw, the fewer labels you need. NAND and NOR universality (3.3) said one gate type suffices to build anything. Don’t-cares (3.4) said some cells are free to be either value, and freedom is fuel. The bridge out of layer 3: the map makes small what the algebra made lawful. But small circuits are still answers, and nobody has yet asked how to ask the questions.',
  },
  {
    kind: 'formula',
    name: 'The grouping law',
    latex: '2^{g}\\ \\text{cells in one group} \\;\\Rightarrow\\; g\\ \\text{variables eliminated}',
    note: 'The whole of 3.2 in one line. One cell keeps all k variables. Two cells kill one variable. Four kill two. Eight kill three. Sixteen kill four. The map’s arithmetic is just counting powers of two — the census layer 1 taught, now drawn as a picture.',
  },
  {
    kind: 'derivation',
    title: 'The flagship map, made small',
    statement: 'Minimize the pinned flagship $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$ and read off exactly what the map killed.',
    steps: [
      {
        label: 'Count the census',
        formula: 'k = 4 \\Rightarrow 2^{4} = 16\\ \\text{cells}',
        explanation: 'A 4-variable map holds sixteen cells, one per minterm. The eight listed minterms are the 1-cells. The other eight are 0-cells. Nothing can be eliminated until cells are grouped.',
      },
      {
        label: 'Spot the two groups',
        formula: 'm(0,2,8,10)\\ \\text{and}\\ m(5,7,13,15)',
        explanation: 'One 4-cell group sits on the map’s corners and edges — cells 0, 2, 8 and 10. It is lawful only because 3.1’s wrap law makes edges and corners adjacent. The second 4-cell group, cells 5, 7, 13 and 15, sits squarely inside the map.',
      },
      {
        label: 'Apply the grouping law',
        formula: 'g = 2 \\Rightarrow A, C\\ \\text{eliminated}',
        explanation: 'Each group of $2^2 = 4$ cells eliminates $g = 2$ variables. Both groups kill the same pair, A and C. That is why the answer can drop to two literals.',
      },
      {
        label: 'Write the two-literal answer',
        formula: "F = B'D' + BD",
        explanation: 'The wrapped group reads $B’D’$. The inner group reads BD. The sum of the two groups is the whole function — no 1-cell is left uncovered, and no group can be enlarged.',
      },
    ],
    result: "Hence $F = B'D' + BD$ — four variables collapsed into a two-variable statement. Read as a single gate, that is $F = B \\odot D$ (B XNOR D), engine-verified on all sixteen rows. The map's census, grouping law and wrap law, working as one craft.",
  },
  {
    kind: 'para',
    text: 'Layer 4 turns method into discipline. The six-step procedure of 4.1 is the book’s assembly line: spec to table, table to expression, expression to map, map to circuit, circuit to verification. Its worked objects fill the chapter. The adders of 4.2 — the half-adder, with its sum $A \\oplus B$ and carry $A \\cdot B$, is the two-gate seed of every adder chain, and it returns as this lesson’s walking example. The shift-and-add multipliers of 4.3. The converters of 4.4. The XOR craft of 4.5. The discipline matters more than any single object. It is a procedure a stranger can repeat, check, and trust. That is exactly what makes it automatable in layer 7 — and worth automating.',
  },
  {
    kind: 'algorithm',
    title: 'The six-step design discipline (4.1)',
    lines: [
      { code: 'fix the inputs and outputs from the spec', note: 'step 1 — a spec sentence names the pins' },
      { code: 'derive the truth table', note: 'step 2 — every input combination earns a row' },
      { code: 'write the sum of products', note: 'step 3 — the table reads off as minterms' },
      { code: 'minimize on the map', note: 'step 4 — the grouping law of 3.2 does the shrinking' },
      { code: 'draw the two-level circuit', note: 'step 5 — AND plane into OR plane, or NAND-only by 3.3' },
      { code: 'verify against the table', note: 'step 6 — the table you began from is the test; 9.3 will automate exactly this' },
    ],
  },
  {
    kind: 'para',
    text: 'Chapter 5 completes the layer with a shelf of larger blocks — the MSI census. Picture a shelf of ready-made toys, each built once and reused forever. Decoders turn an address into a one-hot line. Multiplexers turn selection into routing, and 5.2’s law is the shelf’s theorem: any function of n + 1 variables is reachable from an n-variable multiplexer. Comparators answer the order question — is A below B? And 5.4’s ROM and PLA store the truth table itself: logic as memory, a phrase to hold onto. The shelf matters for two opposite reasons. Downward, it is honest reuse — each block is layer-4 combination designed once by the six steps and then banked. Upward, it is foreshadowing — a ROM that stores a function’s table is one step from the LUT of 9.2, where the whole map layer lives again as addressed bits.',
  },
  {
    kind: 'table',
    caption: 'The MSI census of layer 4 — combinational building blocks that the assembled data path will bolt together. Every one of them is stateless. Present inputs decide present outputs, and the past is invisible.',
    head: ['Block', 'Lesson', 'What it gives the data path'],
    rows: [
      ['decoder', 'ch.5', 'one-hot selection from an address'],
      ['multiplexer', '5.2', 'the law: any function of n + 1 variables from an n-variable mux'],
      ['comparator', 'ch.5', 'the order question — is A below B?'],
      ['ROM · PLA', '5.4', 'the truth table stored — logic as memory'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One census, three readings',
    text: 'Count it once, read it three ways. A 4-variable map lays out $2^4 = 16$ cells. 5.2’s law reaches a 4-variable function with an 8-input, 3-select multiplexer. And 9.2’s LUT will store a 4-input function as $2^4 = 16$ addressed bits. Geometry in layer 3. Routing in layer 4. Memory in layer 7. One power-of-two census wearing three costumes. The modern arc’s punchline is that the costumes are the same suit.',
  },
  {
    kind: 'para',
    text: 'What layer 4 leaves is stated in one word: statelessness. Every block in the census is a pure function — present inputs determine present outputs, and yesterday is invisible. The ROM of 5.4 flirts with memory, since it stores a pattern, but it cannot change what it stores while running. A machine that computes must remember where it is. Which operand came first? Which step is next? What is the running total? Layer 5 supplies exactly that, and pays for it with the book’s first genuine engineering trade — a price measured in nanoseconds. Before climbing, notice what the stack has become. Signals that count. Laws that govern. Drawings that shrink. Procedures that repeat. Everything a computer is will be built from those four abilities plus one more, which arrives with the next layer.',
  },
]

// ==================== seat 101 — part-dld101-b.ts ====================

function dld101LayerDetailSvg(): string {
  const boxes: { x: number; lines: [string, string, string][] }[] = [
    {
      x: 60,
      lines: [
        ['flip-flop', '#1e293b', 'bold'],
        ['ch.6.1 — one bit of state', '#64748b', 'plain'],
        ['held by feedback', '#64748b', 'plain'],
        ['edge-clocked', '#64748b', 'plain'],
      ],
    },
    {
      x: 300,
      lines: [
        ['register', '#1e293b', 'bold'],
        ['ch.7.1 — n bits', '#64748b', 'plain'],
        ['clocked as one word', '#64748b', 'plain'],
        ['the bus rides it (7.4)', '#64748b', 'plain'],
      ],
    },
    {
      x: 540,
      lines: [
        ['register transfer', '#1e293b', 'bold'],
        ['ch.7.4 — the notation', '#64748b', 'plain'],
        ['ACC ← ACC + MDR', '#1e293b', 'plain'],
        ['the sentence the CU speaks', '#64748b', 'plain'],
      ],
    },
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 340" role="img" aria-label="Layer five blown up: a frame around the sequential-logic layer of chapters six and seven showing the chain flip-flop to register to register transfer, with the layer’s other lessons listed beneath.">`)
  parts.push(`<defs><marker id="dld101bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<rect x="30" y="36" width="700" height="288" rx="10" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6 4"/>`)
  parts.push(`<text x="50" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">LAYER 5 — the circuit that remembers (ch.6-7)</text>`)
  parts.push(`<text x="730" y="60" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">from below: ch.3-5's gates</text>`)
  boxes.forEach((B) => {
    parts.push(`<rect x="${B.x}" y="100" width="160" height="110" rx="6" fill="#059669" fill-opacity="0.12" stroke="#059669" stroke-width="1.5"/>`)
    B.lines.forEach((L, j) => {
      const fy = 132 + j * 19
      const weight = L[2] === 'bold' ? ' font-weight="600" font-size="13"' : ' font-size="10.5"'
      parts.push(`<text x="${B.x + 15}" y="${fy}" font-family="ui-sans-serif, system-ui, sans-serif"${weight} fill="${L[1]}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${L[0]}</text>`)
    })
  })
  parts.push(`<line x1="224" y1="155" x2="296" y2="155" stroke="#059669" stroke-width="1.5" marker-end="url(#dld101bArrow)"/>`)
  parts.push(`<text x="260" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">banked: 6.4</text>`)
  parts.push(`<text x="260" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">counts them</text>`)
  parts.push(`<line x1="464" y1="155" x2="536" y2="155" stroke="#059669" stroke-width="1.5" marker-end="url(#dld101bArrow)"/>`)
  parts.push(`<text x="500" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">named moves:</text>`)
  parts.push(`<text x="500" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b">the 7.4 craft</text>`)
  parts.push(`<text x="60" y="252" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">also on this layer — 6.2 the analysis discipline · 6.3 state assignment · 6.4 the counter procedure</text>`)
  parts.push(`<text x="60" y="272" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">7.2 the 200-vs-70 ns law · 7.3 the memory unit · 7.5 the mod-6 timing audit</text>`)
  parts.push(`<text x="60" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b">what the layer hands upward: state — the machine can now remember where it is</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

function dld101AxiomGateSvg(): string {
  const tags: { c: string; l1: string; l2: string }[] = [
    { c: '#64748b', l1: 'P1 · closure — the gate’s answer', l2: 'is a level again, not a third thing' },
    { c: '#2563eb', l1: 'P2 · identity — A·1 = A: an', l2: 'enabled pin passes through' },
    { c: '#2563eb', l1: 'P3 · commutative — A·B = B·A:', l2: 'the crossed input pins are lawful' },
    { c: '#7c3aed', l1: 'P4 · distributive — the sum', l2: 'rides as a distributed A′B + AB′' },
    { c: '#7c3aed', l1: 'P5 · complement — A·A′ = 0 and', l2: 'A + A′ = 1: the primes are lawful' },
    { c: '#64748b', l1: 'P6 · two levels — the alphabet', l2: 'holds 0 and 1, 0 ≠ 1 — 1.1 again' },
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 356" role="img" aria-label="The axioms under the gates: a half-adder drawn as an XOR gate and an AND gate with inputs A and B, outputs sum and carry, and the six postulates P1 to P6 annotated as tags on the right.">`)
  parts.push(`<text x="30" y="28" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b">the half-adder — two gates of 2.4's census, six postulates of 2.1 beneath</text>`)
  parts.push(`<text x="48" y="116" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">A</text>`)
  parts.push(`<text x="48" y="160" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">B</text>`)
  parts.push(`<line x1="60" y1="112" x2="272" y2="112" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<line x1="60" y1="156" x2="272" y2="156" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<circle cx="150" cy="112" r="3" fill="#1e293b"/>`)
  parts.push(`<circle cx="210" cy="156" r="3" fill="#1e293b"/>`)
  parts.push(`<path d="M 150,112 V 256 H 280" fill="none" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<path d="M 210,156 V 228 H 280" fill="none" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<path d="M 280 92 C 314 98 344 112 368 134 C 344 156 314 170 280 176 C 294 158 294 110 280 92 Z" fill="#7c3aed" fill-opacity="0.15" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<path d="M 270 92 C 284 110 284 158 270 176" fill="none" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<path d="M 280 214 L 326 214 A 39 39 0 0 1 326 292 L 280 292 Z" fill="#2563eb" fill-opacity="0.15" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="318" y="193" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">XOR — the sum gate</text>`)
  parts.push(`<text x="322" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">AND — the carry gate</text>`)
  parts.push(`<line x1="368" y1="134" x2="440" y2="134" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="448" y="139" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">S = A ⊕ B</text>`)
  parts.push(`<line x1="365" y1="253" x2="440" y2="253" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="448" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">C = A · B</text>`)
  tags.forEach((T, i) => {
    const y = 64 + i * 48
    parts.push(`<rect x="540" y="${y}" width="204" height="40" rx="4" fill="${T.c}" fill-opacity="0.06" stroke="${T.c}" stroke-width="1.2"/>`)
    parts.push(`<text x="550" y="${y + 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${T.l1}</text>`)
    parts.push(`<text x="550" y="${y + 31}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${T.l2}</text>`)
  })
  parts.push(`<text x="60" y="338" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b">two gates of 2.4's census — every row they compute is a theorem of 2.1's six postulates</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks101b: Block[] = [
  {
    kind: 'heading',
    text: 'Layer five — the circuit that remembers',
  },
  {
    kind: 'para',
    text: 'Layer 5 begins with a move that used to be forbidden: feed a circuit’s output back to its own input. Combination (layer 4) plus feedback (the move layer 4 never made) is memory. 6.1’s **flip-flop** is the box that does it. It holds one bit indefinitely, like one cubby that keeps one yes-or-no note. It changes its bit only on a clock edge. And it does so with gates you already own: cross-coupled latches built from the NAND pairs of 2.4’s census. The bridge from below is exact, and it is the map’s favourite kind of bridge: nothing new is invented, yet something new emerges. The flip-flop is layer-4 combination wrapped in a loop. Its excitation equations — the gates that steer it to its next state — are minimised by layer 3’s map, exactly as the six steps of 4.1 demand. What emerges is **state**: a circuit’s ability to remember where it is.',
  },
  {
    kind: 'para',
    text: 'Why does memory need a clock at all? Here is the trouble. Raw feedback makes a flop’s next value a function of its own present value at every instant — a circuit arguing with itself at the speed of its own delay. 6.1’s answer is edge-triggering. The flip-flop samples its inputs only at the clock’s edge, and between edges it holds. So the clock is not an ornament of layer 5. It is a load-bearing wall. Every promise the layer makes — a clean state transition, a register that updates all at once, a counter that steps in order — is a promise the clock underwrites. Hold that thought for two sections, because ch.8 removes the wall on purpose and watches what breaks.',
  },
  {
    kind: 'para',
    text: 'Why do chapters 6 and 7 share one rung? Because they ask one question in two voices: what does memory cost? Chapter 6 answers in circuit terms — the flip-flop, the state diagram, the code a state lives on. Chapter 7 answers in system terms — banks of flip-flops as **registers**, banks of registers as memory, and the transfers between them timed by the clock. The five lessons of ch.6 and the six of ch.7 are one craft at two scales. The map insists you see them as one: the transfer line you will write in 9.1’s HDL is meaningless unless both halves are already yours.',
  },
  {
    kind: 'para',
    text: 'Two disciplines grow around the new state. Analysis (6.2) runs the design procedure backwards: from a wired circuit, recover the state diagram it secretly implements — the same skill the control unit of our assembled machine will need, at machine scale. State assignment (6.3) chooses the codes: how many bits per state, which binary words to spend, and what to do with the words left over. Counter design (6.4) is the six steps of 4.1 run forwards from a count instead of a table. Pick the used states. Assign codes. Derive the excitation for each flip-flop. Minimise on the map of layer 3. Wire the cells of 6.1. The discipline did not change when memory arrived; it gained a column.',
  },
  {
    kind: 'para',
    text: 'Chapter 7 banks the bits. A register (7.1) is n flip-flops clocked as one word. The **accumulator** of our data path is a bank of 6.1’s cells sharing one clock edge — and everything 7.1 taught about shifting, loading and holding is that bank’s instruction set. The memory unit (7.3) is the register’s big brother: an address in, a word out, the read micro-operation answered by the register file’s census. And register-transfer notation (7.4) is the layer’s quiet revolution. The sentence ACC ← ACC + MDR names an entire circuit in one line — a source, an operation, a destination. That notation is the direct ancestor of 9.1’s RTL. When you write HDL, you are writing 7.4 with a keyboard. The map says so now, so that ch.9 will feel like a homecoming rather than a new subject.',
  },
  {
    kind: 'para',
    text: 'The layer’s price is time, and the book states it as a law. A ripple counter walks its carry from flip-flop to flip-flop like a bucket line — people passing buckets hand to hand. Simple wiring, no common clock. But the delays stack: about 200 ns to settle in the census example. Its synchronous cousin clocks every flip-flop together and waits only for the slowest single stage — about 70 ns. Ripple is simpler to build. Synchronous is faster to settle. That is the 200-vs-70 law, and it is the first trade in the book where “it works” is not enough — you must also ask “when?”. Every timing question in the rest of the book, down to the synthesis report of 9.3, is this one law with different constants.',
  },
  {
    kind: 'formula',
    name: 'The ripple-versus-synchronous law',
    latex: 't_{\\text{ripple}} \\approx 200\\ \\text{ns} \\;\\gg\\; t_{\\text{sync}} \\approx 70\\ \\text{ns}',
    note: 'Simplicity in the wiring against speed in the settle — that is the trade the whole discipline prices. The same arithmetic reappears at gate scale in 9.3’s timing report. A path through one inverter (1.2 ns), two AND stages (2.4 ns each) and a register setup (0.8 ns) totals 6.8 ns.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Unused states are uninitialised futures',
    text: 'A circuit with more codes than states has states it never intends. And a power-on glitch does not know which states are intended. So an unused state is not a saving. It is an uninitialised future that must be herded back to the used set, usually by a reset path. The counter census below counts the used states. The honest design also counts the unused ones.',
  },
  {
    kind: 'para',
    text: 'The layer’s flagship audit is the mod-6 counter of 7.5. A binary mod-6 uses six states, 000 through 101, and needs three flip-flops — because two hold only four states and $\\lceil \\log_2 6 \\rceil = 3$ — leaving 110 and 111 as the unused pair. The banked ch.7 cousin, the mod-6 Johnson counter, even has a stuck pair, 010 ↔ 101, cured by a forced reset. That is the honest lesson: the cure is part of the design, not an afterthought. The exercises return to this counter with the map in hand. The unused states enter the excitation tables as 3.4’s don’t-cares. So the minimisation gets cheaper precisely where the risk was hiding.',
  },
  {
    kind: 'table',
    caption: 'Layer five’s census — the five lessons of ch.6 and the six of ch.7. Every one shows up again on the assembled data path of section six.',
    head: ['Craft', 'Lesson', 'What it adds to the machine'],
    rows: [
      ['flip-flop', '6.1', 'one bit, held by feedback, changed on the clock edge'],
      ['analysis', '6.2', 'from wired circuit back to state diagram — the controller’s skill'],
      ['state assignment', '6.3', 'states to codes — and what to do with the words left over'],
      ['counter design', '6.4', 'the six steps run forwards from a count'],
      ['register', '7.1', 'n flip-flops clocked as one word'],
      ['settle-time trade', '7.2', 'ripple ~200 ns against synchronous ~70 ns'],
      ['memory unit', '7.3', 'the register’s big brother — address in, word out'],
      ['register transfer', '7.4', 'the ← notation that grows into 9.1’s RTL'],
      ['mod-6 audit', '7.5', 'the timing example the whole census reuses'],
    ],
  },
  {
    kind: 'para',
    text: 'Layer five’s bridge sentence, said plainly: it added memory — the machine can now remember where it is — and it left a load-bearing assumption exposed: the clock. Every register, every transfer, every micro-operation of 7.4 assumes one global heartbeat that everyone can hear. Remove the clock, and the feedback that made memory possible becomes the hazard that makes machines lie. The next layer removes it deliberately, on a small scale, to find out exactly what the clock had been paying for. The answer is why the modern arc’s tools check timing before anything else.',
  },
  {
    kind: 'heading',
    text: 'Layers six and seven — the honest edge and the modern arc',
  },
  {
    kind: 'para',
    text: 'Chapter 8 is the book’s honest chapter. Remove the clock (8.1) and you remove the coordinator that made layer 5 safe. Signals now race, and whichever path is shortest wins. Races and hazards (8.2) are the resulting pathologies, and a hazard is worth seeing once in slow motion. A static-1 hazard is a spurious glitch on an output that should be steady. Watch it happen. An input changes. The short path carries the news quickly. The long path arrives a few gate delays late. For that gap, the output — which should read 1 throughout — dips to 0, because neither path’s contribution covers the interval. The machine is not broken. It is merely faster than its own arithmetic, and it lies for a nanosecond.',
  },
  {
    kind: 'para',
    text: 'The cure is not mystery but method. Analysis (8.3) finds the offending path pairs. Redundant grouping — an extra term that holds the output steady across the transition — closes the gap. Notice what the cure is made of: it is the grouping law of 3.2, applied to a timing problem. And notice where the map places this chapter: above the stack, not beside it. Asynchronous design is not an alternative to the seven layers. It is the seven layers with the safety net removed — which is exactly why it is the discipline’s stress test. Every hazard 8.3 finds is minimised by the same map, built from the same 2.4 gates, obeying the same P1-P6. The audit’s verdict — keep the clock, but time everything — is the trade that makes the modern arc’s tools necessary rather than merely convenient.',
  },
  {
    kind: 'para',
    text: 'Chapter 9 is the modern arc: the book’s layers re-entered at industrial scale. HDL and RTL (9.1) take 7.4’s transfer notation and make it a language. You describe registers and the transfers between them — not gates. And the description is simultaneously the spec, the schematic and the input to the tools. The programmable ladder (9.2) climbs from the one-time-programmable device to the FPGA. Its top rung is the LUT law: an n-input function is a $2^n$-bit memory read by an n-bit address. Any function. Any truth table. Stored rather than built. If that sentence felt familiar, it should: 5.4’s ROM said it first at the block level, and the LUT is the census scaled down to the cell.',
  },
  {
    kind: 'formula',
    name: 'The LUT law',
    latex: 'n\\ \\text{inputs} \\;\\Rightarrow\\; 2^{n}\\ \\text{stored bits} \\;\\Rightarrow\\; \\text{any function of } n\\ \\text{variables}',
    note: 'The map of 3.1 and the LUT of 9.2 are one census read two ways. The k-variable map’s $2^k$ cells and the n-input LUT’s $2^n$ bits count the same rows. The tool that “does the minimisation for you” is doing 3.2’s craft at this scale.',
  },
  {
    kind: 'para',
    text: 'Say the census echo out loud, because it is the arc’s punchline. Take a 4-variable function. The map lays out $2^4 = 16$ cells. 5.2’s mux law reaches it with an 8-input, 3-select multiplexer. The LUT stores it as $2^4 = 16$ addressed bits. Geometry, routing, memory — the same table in three costumes, as the earlier insight promised. The modern arc did not replace the craft layers; it stored them. When the tool reports “four LUTs, one carry chain”, it is quoting 3.2’s grouping law and 4.2’s adder architecture back to you in its own dialect.',
  },
  {
    kind: 'para',
    text: 'The synthesis flow (9.3) is the six-step discipline of 4.1, automated end to end. RTL in. Elaborate and lint. A netlist of LUTs out. Place and route on the fabric. Timing closure. Bitstream. Verification on a testbench. The step that gives the flow its teeth is timing closure: the tool totals every register-to-register path and compares it to the clock’s budget. The census’s own witness is a path through one inverter at 1.2 ns, two 2-input AND stages at 2.4 ns each, and a register setup at 0.8 ns — a 6.8 ns total that passes or fails the design. That is the 200-vs-70 law again, priced per path, with the machine doing the bookkeeping you once did by hand.',
  },
  {
    kind: 'algorithm',
    title: 'The synthesis flow (9.3)',
    lines: [
      { code: 'write the RTL — registers and transfers', note: '9.1’s language; 7.4’s notation grown up' },
      { code: 'elaborate and lint', note: 'the tool checks the description is a machine at all' },
      { code: 'synthesize to a netlist of LUTs', note: 'the grouping law of 3.2 runs inside this step' },
      { code: 'place and route the fabric', note: 'the 9.2 ladder’s top rung, now a map of cells' },
      { code: 'close timing against the budget', note: 'the 6.8 ns witness pattern: 1.2 + 2.4 + 2.4 + 0.8' },
      { code: 'program the bitstream and verify', note: 'simulation against the table — 4.1’s step six, automated' },
    ],
  },
  {
    kind: 'para',
    text: 'Verification is the flow’s conscience, and it deserves its own paragraph because it is where the disciplines all meet. A testbench is 4.1’s step six with a clock generator attached. Drive the inputs. Watch the outputs. Compare against the truth table the spec began from. Simulation catches the wrong function. The timing report catches the wrong physics: it prints the 6.8 ns-style budget per path, with a slack column that says how close each register pair came to failing. Nothing here is new law. The tool is doing 3.2’s minimisation, 4.1’s verification and 7.2’s timing arithmetic — at speed, with perfect bookkeeping, and without getting tired. That is what “modern” means in this book: not new law, but old law kept automatically.',
  },
  {
    kind: 'para',
    text: 'Layer seven’s bridge: it added a description craft — the ability to say the machine in a language a tool can check — and it left nothing below unfinished. That is why ch.9 is the last rung. The HDL does not repeal the algebra. The LUT does not repeal the map. The flow does not repeal the discipline. Every one of them is the layers below, automated. What remains is not another layer but an assembly: put the whole stack on one page, look at it, and ask what it all was for. That page is the next section’s figure. And the answer to the question is the one that opened the book — a machine that computes.',
  },
]

// ==================== seat 101 — part-dld101-c.ts ====================

// Seat 10.1 part c — 'The Map: from Axioms to Data Paths', the LAST third
// (arc sections 6-7): the assembled data path and its walk, the three
// vertical bridges, the close. Registry: dld101DataPathSvg() is defined in
// part a; dld101LayerDetailSvg() and dld101AxiomGateSvg() are defined in
// part b — all three are CALLED here. dld101ReadingOrderSvg() is this part's
// own builder. The orchestrator inlines the three parts together.

function dld101ReadingOrderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const sans = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const chips: { ch: string; name: string[]; add: string | null; color: string; dashed?: boolean }[] = [
    { ch: 'ch.1', name: ['binary systems'], add: 'countable wires', color: '#2563eb' },
    { ch: 'ch.2', name: ['Boolean algebra'], add: 'the six laws', color: '#2563eb' },
    { ch: 'ch.3', name: ['simplification'], add: 'the picture', color: '#7c3aed' },
    { ch: 'ch.4-5', name: ['combinational', 'design'], add: null, color: '#7c3aed' },
    { ch: 'ch.6-7', name: ['sequential', 'logic'], add: null, color: '#059669' },
    { ch: 'ch.8', name: ['clockless edge'], add: 'the audit', color: '#d97706' },
    { ch: 'ch.9', name: ['modern arc'], add: 'HDL and flow', color: '#dc2626' },
    { ch: 'ch.10', name: ['the machine'], add: 'the assembly', color: '#64748b', dashed: true },
  ]
  const bridges: { label: string; text: string; color: string }[] = [
    { label: 'L1 → L2', color: '#2563eb', text: 'the two levels make signals arithmetic-safe — nothing yet governs the arithmetic' },
    { label: 'L2 → L3', color: '#2563eb', text: 'the laws make circuits lawful but large — the map makes them small' },
    { label: 'L3 → L4', color: '#7c3aed', text: 'small circuits are still answers — nobody has yet asked how to ask the questions' },
    { label: 'L4 → L5', color: '#7c3aed', text: 'every block is stateless — a machine that computes must remember where it is' },
    { label: 'L5 → L6', color: '#059669', text: 'every register assumes one global heartbeat — remove it and memory becomes hazard' },
    { label: 'L6 → L7', color: '#d97706', text: 'keep the clock, but time everything — the tools are now necessary, not optional' },
    { label: 'L7 → ch.10', color: '#dc2626', text: 'nothing below is left unfinished — what remains is an assembly, not an eighth layer' },
  ]
  const marker: Record<string, string> = {
    '#2563eb': 'dld101cArrA',
    '#7c3aed': 'dld101cArrB',
    '#059669': 'dld101cArrC',
    '#d97706': 'dld101cArrD',
    '#dc2626': 'dld101cArrE',
  }
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 324" role="img" aria-label="The map as a reading order: seven layer chips read left to right — binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc — ending at the dashed chapter-ten machine, with one honest bridge sentence per arrow listed beneath.">`)
  parts.push(`<defs><marker id="dld101cArrA" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="dld101cArrB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker><marker id="dld101cArrC" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker><marker id="dld101cArrD" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker><marker id="dld101cArrE" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="440" y="24" text-anchor="middle" font-family="${sans}" font-size="11" fill="${muted}">the dependency chain as a reading order — seven rungs, seven bridges, one machine</text>`)
  chips.forEach((C, i) => {
    const x = 16 + i * 108
    const dash = C.dashed ? ' stroke-dasharray="5 3"' : ''
    const fillOp = C.dashed ? '0.06' : '0.12'
    parts.push(`<rect x="${x}" y="48" width="92" height="56" rx="8" fill="${C.color}" fill-opacity="${fillOp}" stroke="${C.color}" stroke-width="1.5"${dash}/>`)
    parts.push(`<text x="${x + 46}" y="63" text-anchor="middle" font-family="${sans}" font-size="9" fill="${muted}">${C.ch}</text>`)
    if (C.name.length === 1) {
      parts.push(`<text x="${x + 46}" y="82" text-anchor="middle" font-family="${sans}" font-size="10" font-weight="600" fill="${ink}" ${halo}>${C.name[0]}</text>`)
      if (C.add) {
        parts.push(`<text x="${x + 46}" y="96" text-anchor="middle" font-family="${sans}" font-size="9" fill="${muted}">${C.add}</text>`)
      }
    } else {
      parts.push(`<text x="${x + 46}" y="80" text-anchor="middle" font-family="${sans}" font-size="10" font-weight="600" fill="${ink}" ${halo}>${C.name[0]}</text>`)
      parts.push(`<text x="${x + 46}" y="93" text-anchor="middle" font-family="${sans}" font-size="10" font-weight="600" fill="${ink}" ${halo}>${C.name[1]}</text>`)
    }
    if (i < 7) {
      const c = chips[i].color
      parts.push(`<line x1="${x + 94}" y1="76" x2="${x + 104}" y2="76" stroke="${c}" stroke-width="1.5" marker-end="url(#${marker[c]})"/>`)
    }
  })
  parts.push(`<text x="16" y="140" font-family="${sans}" font-size="10.5" fill="${muted}">the seven bridge sentences — one honest line per arrow: what each layer added, and what it honestly left</text>`)
  bridges.forEach((B, i) => {
    const y = 162 + i * 21
    parts.push(`<circle cx="24" cy="${y - 3.5}" r="3.5" fill="${B.color}"/>`)
    parts.push(`<text x="36" y="${y}" font-family="${sans}" font-size="9.5" font-weight="600" fill="${ink}">${B.label}</text>`)
    parts.push(`<text x="94" y="${y}" font-family="${sans}" font-size="10" fill="${ink}">${B.text}</text>`)
  })
  parts.push(`<text x="440" y="312" text-anchor="middle" font-family="${sans}" font-size="10.5" fill="${muted}">shuffle any two rungs and some sentence below loses its subject — the order is the content, not the packaging</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks101c: Block[] = [
  {
    kind: 'heading',
    text: 'The map assembled — the data path',
  },
  {
    kind: 'para',
    text: 'The last section ended with a promise: no more layers, but an assembly. Here is the assembly. The figure below is one honest machine — two input registers, an arithmetic unit with the adder of 4.2 at its heart, an accumulator for the results, and a control unit sequencing the traffic. The walk this section gives it has one rule: not one box, not one wire, not one arrow may appear that some earlier lesson did not already make unremarkable. Read the page as the book’s table of contents wearing silicon. Then read the walk that follows as that claim’s audit. If the audit passes, the map is no longer a diagram you have seen. It is a machine you can build.',
  },
  {
    kind: 'figure',
    caption: 'The map assembled as one honest machine. Input registers A and B (7.1) load from the internal bus (7.4). The ALU carries 4.2’s adder in its heart, with a 5.2 mux tree for steering and 2.4’s gates for law — the postulates P1-P6 beneath. The accumulator ACC is a 7.1 register over a 6.1 flip-flop bank. And the control unit — a 6.2 state machine, its fetch and exec loop — sequences 7.4’s register transfers down the dashed control lines. Top left, the same page in 9.1’s HDL: ACC <= ACC + MDR.',
    svg: dld101DataPathSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Data path',
        def: 'The registers and the arithmetic between them — the parts of the machine that do the computing. Everything on the flagship page except the control unit: registers, bus, ALU, accumulator.',
      },
      {
        term: 'Control unit',
        def: 'The state machine that decides which register transfer happens at each clock edge. It speaks 7.4’s micro-operations down the control lines. It never touches the data itself.',
      },
      {
        term: 'Accumulator',
        def: 'The register the ALU’s results park in — 7.1’s bank with a name and a job. It is the machine’s running total, and its next value depends on its own present value.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Walk it as layers, not parts. Start at the two blue boxes on the left. Input registers A and B are 7.1’s definition made physical: n flip-flops of 6.1, clocked as one word, each with a load enable waiting on its dashed line. They load from the internal bus — 7.4’s discipline of one shared set of wires that all the transfers ride. Why share one bus? Because wiring every register to every other register directly is a wire count nobody pays. And notice, before moving on, what is *not* drawn. Every register on this page — A, B, ACC, and the control unit’s own state register — is the same object underneath: a bank of edge-clocked cells. The clock that paces them all is the rail the page never draws, exactly as the figure’s footer admits.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The half-adder seed, audited on the axioms',
    steps: [
      'Start with the smallest arithmetic the book allows: two inputs A and B, two outputs — the sum $S = A \\oplus B$ and the carry $C = A \\cdot B$ — and two gates. This is 4.2’s seed. Every adder on the flagship page grows from it.',
      'So enumerate the four rows a 2-input function owns: $A = 0, B = 0$ gives $S = 0$ and $C = 0$; $A = 0, B = 1$ gives $S = 1$ and $C = 0$; $A = 1, B = 0$ gives $S = 1$ and $C = 0$; $A = 1, B = 1$ gives $S = 0$ and $C = 1$.',
      'Now audit each row against 2.1. Closure (P1) licenses every answer being a level again. Commutativity (P3) is why swapping A and B leaves the table unchanged — rows two and three agree. The complement law (P5) underwrites the XOR’s flip. The distributive law (P4) is the shape of the carry’s AND. No row computes anything the six postulates do not license.',
      'Check the census: two inputs, $2^2 = 4$ rows, two gates, one bit of arithmetic — the smallest honest adding the book can do.',
      'Hence the seed passes the audit: one-bit addition, lawful all the way down, which is why it may sit inside the assembled machine’s ALU without an apology.',
    ],
    answer: 'Every row of the half-adder is a theorem of P1-P6. Across the four input rows the sums are 0, 1, 1, 0 and the carries are 0, 0, 0, 1 — one-bit addition, licensed by the axioms.',
  },
  {
    kind: 'para',
    text: 'Step inside the violet box. The ALU’s heart is 4.2’s adder — Illustration 1’s two-gate seed, chained bit slice after bit slice exactly as the chapter drew it. And the arithmetic it was born with still rides there. Subtraction is addition wearing layer 1’s complement trick, so the same adder does both jobs and no subtractor ever gets built. Around the heart sits 5.2’s steering: which operation the ALU performs is a routing question, a multiplexer question, and the mux law answers it. And every gate in the box — the ones the figure abbreviates and the ones it leaves to your imagination — is 2.4’s census obeying 2.1’s law, the audit you just watched Illustration 1 run. The ALU is not a new component. It is four chapters of combination standing in a row.',
  },
  {
    kind: 'para',
    text: 'Results park in the accumulator. ACC is 7.1 again — a bank of 6.1 flip-flops, one word wide, clocked as one unit — distinguished from input register A only by its job. It is the running total. It is the register whose next value depends on its own present value. That dependence is the whole idea of an accumulator, and it is why the machine’s central sentence, ACC ← ACC + MDR, is a loop of the page onto itself: the ALU’s output rides back to become the next input. Zoom in on the machine’s memory layer and the chain inside that sentence appears — one flip-flop, banked into a register, speaking a transfer. The next figure draws the zoom.',
  },
  {
    kind: 'figure',
    caption: 'The machine’s memory layer blown open: one flip-flop (6.1) banked into a register (7.1), the register speaking transfers (7.4) — ACC ← ACC + MDR is the control unit’s daily sentence. The layer’s other lessons line up beneath, from 6.2’s analysis discipline to 7.5’s mod-6 audit. What it hands upward is state itself: the machine can now remember where it is.',
    svg: dld101LayerDetailSvg(),
  },
  {
    kind: 'para',
    text: 'The amber box at the bottom is the machine’s decider. The control unit is a state machine in exactly 6.2’s sense: a bank of flip-flops holding a present state, and a cloud of excitation logic choosing the next. Because 6.2’s analysis discipline runs backwards from wiring to diagram, it is a box you could audit from its circuit alone. Its codes are 6.3’s question at machine scale. The two-state fetch and exec loop drawn in the figure needs $\\lceil \\log_2 2 \\rceil = 1$ state flip-flop. And a fuller controller with more states spends more bits by the same ceiling arithmetic. What it emits is 7.4’s micro-operations down the dashed lines — load enables, ALU selects, bus routing — one honest verb per state. The data path supplies the nouns. The control unit is the grammar.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One instruction, end to end',
    steps: [
      'Here is the machine’s day job: execute one transfer — fetch, then add — under the control unit’s two-state loop.',
      'So fetch: at the first clock edge the controller, sitting in its fetch state, raises the memory select. The bus carries one operand word into input register B — a 7.1 load over 7.4’s bus. In the fuller machine this box is the memory-data register, which is why the census’s sentence names MDR. Our abbreviated page lets input register B play the role.',
      'Now execute: at the next edge the controller steps to exec. The steering mux routes the operand and ACC into the ALU. 4.2’s adder makes the new total, and the result parks in the accumulator — the transfer ACC ← ACC + MDR, one loop of the page onto itself.',
      'Check the bookkeeping: two edges, one instruction. The controller is a two-state machine, so its state register is one flip-flop wide. Nothing the walk did outran the slowest register-to-register path — 7.2’s law, priced per path by 9.3’s timing station.',
      'Hence one instruction is four chapters walking in step: 7.1’s banks, 4.2’s adder, 6.2’s controller, 7.4’s transfers — paced by the clock rail the page never draws.',
    ],
    answer: 'Fetch parks the operand on edge one. Execute adds it into ACC on edge two — ACC ← ACC + MDR — sequenced by a two-state controller whose state register is one flip-flop wide.',
  },
  {
    kind: 'para',
    text: 'Say the machine in 9.1’s HDL and the whole page collapses into text. The line the flagship figure whispers in its top-left corner, ACC <= ACC + MDR, is 7.4’s notation with a keyboard — and one such line per register transfer is the whole machine. Then hand the text to 9.2 and 9.3’s flow, and the page comes back as fabric. The seven stations walk it: elaborate, synthesise, map to LUTs, place, route, close timing, program the bitstream. Each station is an earlier layer automated. The mapping step stores what the map of 3.1 drew: an n-input cloud becomes $2^n$ addressed bits — the LUT law. The timing station prices what 7.2’s law warned about: every register-to-register path gets the witness arithmetic — the 1.2 + 2.4 + 2.4 + 0.8 ns budget — and the design passes or fails on the clock it chose. Nothing in the flow is new law. It is the seven layers, executed.',
  },
  {
    kind: 'table',
    caption: 'The assembled machine part by part — a census a stranger could rebuild the page from. Not one row is new. Every row is an earlier lesson doing its job at machine scale.',
    head: ['Part of the machine', 'Lesson', 'What it contributes to the page'],
    rows: [
      ['input registers A, B', '7.1', 'n flip-flops clocked as one word — the machine’s hands, loading via the bus'],
      ['internal bus', '7.4', 'the shared wiring the transfers ride — one set of wires, many speakers, never two at once'],
      ['the ALU’s adder', '4.2', 'the half-adder seed chained — sum $A \\oplus B$, carry $A \\cdot B$, slice after slice'],
      ['the ALU’s steering', '5.2', 'the mux law — "which operation?" is a routing question'],
      ['the gates', '2.4 and 3.3', 'the census itself — AND, OR, NOT, or NAND alone if you insist'],
      ['accumulator ACC', '7.1 over 6.1', 'the register results park in — a flip-flop bank wearing a name'],
      ['control unit', '6.2 with 6.3', 'a state machine sequencing the transfers; its codes are the state-assignment question'],
      ['load enables', '7.4', 'the dashed verbs — which register loads at the next edge'],
      ['the description', '9.1', 'ACC <= ACC + MDR — the page said in a language tools read'],
      ['the mapping', '9.2 and 9.3', 'LUTs, the seven stations, timing closure — the page built by the flow'],
    ],
  },
  {
    kind: 'heading',
    text: 'What the machine is standing on',
  },
  {
    kind: 'para',
    text: 'The walk keeps promising that nothing is new, and the three paragraphs that follow make the promise precise — they are the bridge sentences, said vertically. First: the axioms P1-P6 sit under the ALU’s gates. This is not a metaphor about origins. It is a fact about every row the gates compute. When the adder’s XOR answers 1 for inputs 1 and 0, closure has licensed the answer being a level at all, and the complement law has licensed the flip. Illustration 1 audited the half-adder on exactly this basis, and the audit scales without limit. The figure below tags all six postulates on the two-gate seed, and a data path is that seed repeated until the counting stops. Delete 2.1 from the stack and the ALU does not become slower. It becomes meaningless — a box of voltages with no licence to be arithmetic.',
  },
  {
    kind: 'figure',
    caption: 'The first bridge, said vertically: the half-adder as two gates — XOR for the sum, AND for the carry, inputs A and B, outputs $S = A \\oplus B$ and $C = A \\cdot B$ — with the six postulates P1 to P6 tagged at the right, each one a licence the gates cash on every row they compute.',
    svg: dld101AxiomGateSvg(),
  },
  {
    kind: 'para',
    text: 'Second: the K-map sat under every minimisation the tools now do. The census echo said it once — a 4-variable function is sixteen map cells, an 8-input 3-select multiplexer, or sixteen LUT bits. Geometry, routing, memory — and the modern arc’s punchline was that the costumes are one suit. Now say the working version. When the synthesis station of 9.3 shrinks your clouds, the algorithm it runs is 3.2’s grouping law wearing an industrial engine. A group of $2^g$ cells still eliminates g variables, whether the group is drawn by your pencil on a sixteen-cell map or found by a tool in a netlist of a hundred thousand nodes. The map of 3.1 is the tool’s native data structure, the truth table. The tool is you, at a scale you could not sit still for. Every time it reports a LUT count, it is quoting the grouping law back at you in its own dialect.',
  },
  {
    kind: 'para',
    text: 'Third: the flip-flop sits under every register. Every blue box on the flagship page — A, B, ACC, the state register inside the control unit — resolves under the zoom into banks of 6.1’s cells. And every cell is layer-4 gates wrapped in the loop layer 4 never made. Under the flip-flops, one level lower still, sits the thing the figure’s footer names: the clock. It is the rail the page never draws, the load-bearing wall that 8.1’s audit taught you to respect by removing. That is the machine’s full verticality — axioms under gates, map under minimisations, flip-flops under registers, clock under everything. And it is why the machine can be honest: nothing in it is standing on nothing.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Three under-statements',
    text: 'The machine’s verticality in three sentences. The postulates P1-P6 sit under every gate the ALU computes. The K-map of 3.2 sits under every minimisation the tools run. The flip-flop of 6.1 sits under every register on the page. A fourth sits under those three, silent by nature: the clock, under everything. When an examiner asks what a data path is made of, the honest answer is a reading of this stack — silicon at the top, axioms at the bottom, and not one layer that can be removed without the sentence above it losing its subject. In five-year-old words: the machine is a tower of little helpers, each one standing on the helper below — take one away, and everything above it wobbles.',
  },
  {
    kind: 'heading',
    text: 'The close — the map as a reading order',
  },
  {
    kind: 'para',
    text: 'And so the map’s deepest claim, waiting since the first section said it: the seven layers are not an arrangement — they are a reading order, a dependency chain in which each layer assumes the one below. Think of getting dressed: socks before shoes, coat last. The strip below is the claim drawn. Seven chips, one per layer. Arrows between them. And the machine at the end as the assembly rather than an eighth rung. Beneath the chips sit the seven bridge sentences — one honest line per arrow, the same sentences this lesson’s sections said aloud. Read the strip left to right and you are reading the book the only way it can be read. Audit any arrow and you have proved the order, because each sentence names what the lower rung left unfinished and the upper rung finished.',
  },
  {
    kind: 'figure',
    caption: 'The map as a reading order: the seven layers as chips read left to right — binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc — ending at the dashed ch.10 machine. Beneath, the seven bridge sentences, one honest line per arrow: what each layer added, and what it honestly left.',
    svg: dld101ReadingOrderSvg(),
  },
  {
    kind: 'para',
    text: 'The proof is the shuffle test. Try to teach the layers in any other order, and count the dangling references — the sentences whose subjects have not been introduced. The starkest version is the shortest sentence the modern arc owns, and the list walks it downward, rung by rung.',
  },
  {
    kind: 'list',
    items: [
      'ACC <= ACC + MDR is 9.1’s HDL for a register transfer — and 7.4 defined what a transfer is: a source, an operation, a destination, timed by the clock.',
      'The transfer moves a register, and 7.1 defined that: n flip-flops clocked as one word.',
      'The register is made of 6.1’s flip-flops — feedback around gates, changed only at the clock’s edge.',
      'The + inside is 4.2’s adder, seeded by the half-adder of Illustration 1: sum $A \\oplus B$, carry $A \\cdot B$.',
      'The adder’s gates are 2.4’s census, and every row they compute is licensed by 2.1’s P1-P6.',
      'And the postulates presuppose 1.1’s two levels — the alphabet the whole stack is written in.',
    ],
  },
  {
    kind: 'para',
    text: 'That is six rungs under one line of code, and the line does not even mention the clock. Teach 9.1 first — the "most modern first" proposal the exercises audit — and every one of those references dangles in the air. The order is not pedagogy’s convenience. It is the subject’s shape. This is also, quietly, why the map is an exam prediction: a syllabus that tests digital logic is testing these dependencies, and a paper that respects the subject will walk its questions up the same seven rungs. The callout below says what that means when the paper is the GATE.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the map is the syllabus’s shape',
    text: 'The GATE paper’s Digital Logic section walks the map’s rungs in order: number systems and codes (layer 1), Boolean algebra and minimisation (layers 2-3), combinational circuits (layer 4), sequential circuits and FSM timing (layers 5-6), and — named in the modern syllabus outright — HDL basics, programmable architectures and the design flow (layer 7). Nothing in that list surprises a reader of this book, because the syllabus and the dependency chain have the same shape: both are the subject. Study the rungs in order, then read the paper as a walk you have already taken. The quick marks are the censuses, and every "new" topic hangs on a rung you own.',
  },
  {
    kind: 'para',
    text: 'Two lessons remain in the book, and both exist to test the ownership the opening promised. Lesson 10.2 takes the craft census: every skill the ten chapters taught — counting, proving, minimising, designing, timing, describing, mapping — counted, priced, and quizzed until the census is yours on demand. Lesson 10.3 builds the doorstep machine: the smallest honest machine the map supports, put together part by part until it runs. It is the assembly you have been reading about since this section opened, made real on a bench. Beyond the book, the doorway opens on computer architecture, where this same data path grows a program counter and becomes a processor — but that is another shelf. The book opened with a wire that could say one of two things. It closes with a machine that adds — lawfully, that remembers where it is, and that finishes on time. The distance between those two sentences is the map you just walked. Walk it once more from memory, and it is yours.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The close says the map is a reading order, not just a habit. What makes the seven layers a chain rather than a choice?',
        options: [
          'The chapters happen to be numbered in teaching order, and tradition keeps them there.',
          'Each layer’s tools only compile after the layer above is described.',
          'An examination board fixed the sequence, and the book follows the ruling.',
          'The layers are ordered by page count, longest rung first.',
          'Each layer assumes the one below — delete a lower rung and every sentence above it loses its subject.',
        ],
        answer: 4,
        explain:
          'The chain is logical, not administrative. Each layer assumes the one below, so deleting a lower rung strands the ones above. Remove layer 5 and 9.1’s HDL has no registers to describe. Remove layer 2 and nothing licenses a gate’s truth table. The numbering is not tradition keeping a seat warm: chapters share and split rungs (ch.4-5, ch.6-7) precisely because the layers, not the chapters, are the units. No tool constrains the teaching order — the constraint is meaning. And no board fixed the sequence: Huntington’s postulates date from 1904, decades before any syllabus cared. Page count is not the key either: ch.1 carries eight lessons and ch.8 four, and neither length nor its reverse gives the order — the dependencies do.',
      },
      {
        q: 'Look at the assembled data path. What does the map say sits under the ALU’s gates — under every gate on the page?',
        options: [
          'The clock, coordinating every switch it permits.',
          'The bitstream, configuring the fabric before it runs.',
          'The six postulates P1-P6 — every row the gates compute is a theorem of 2.1.',
          'The testbench, checking each output as it appears.',
          'The LUT, storing the function before it is built.',
        ],
        answer: 2,
        explain:
          'Under every gate sits the law it computes. Each row a gate produces is a theorem of the six postulates — closure licenses the answer being a level, the complement law underwrites the XOR’s flip, and Illustration 1 audited the half-adder on exactly that basis. The clock coordinates registers (layer 5), not gate law — a combinational cloud is lawful between edges and ignorant of them. The bitstream configures the programmable fabric (layer 7); the same gates obey the same algebra whether the function is wired once or configured nightly. The testbench is verification — 4.1’s step six grown into the 9.3 flow — it checks the law, it is not the law. And the LUT stores a function’s table rather than building gates, but what it stores is still a table the postulates govern: memory is a costume, not a repeal.',
      },
      {
        q: 'Look at input register A, input register B and the accumulator of the flagship figure. The map says all three are the same object underneath. What object?',
        options: [
          'A bank of 6.1 flip-flops — n cells sharing one clock edge, clocked as one word.',
          'A 5.2 multiplexer tree steering one-hot selects.',
          'A 4-LUT holding 16 stored configuration bits.',
          'A ripple counter walking its carry stage by stage.',
          'A 5.4 ROM, addressed by the instruction word.',
        ],
        answer: 0,
        explain:
          'A register is n flip-flops clocked as one word — 7.1’s definition — and 6.1’s cell is the flip-flop. So A, B and ACC are three costumes over the same object, differing only in width and in who drives their load enables. The mux tree is combinational steering — it lives between the registers, inside the ALU, and holds nothing. The 4-LUT is the modern costume of a cloud: its 16 stored bits answer a function call, but they do not update on a clock edge. The ripple counter is a register bank wired to count — a special case, not the general thing, and its ripple is the settle-time warning rather than the definition. The ROM stores a fixed table and cannot change it while running — 5.4’s flirt with memory that never became state.',
      },
      {
        q: 'The book counts one 4-variable function three ways — as geometry, as routing, as memory. Which triple is the honest census?',
        options: [
          'Eight map cells; a 4-input mux with 2 selects; eight LUT bits.',
          'Thirty-two map cells; a 16-input mux with 4 selects; thirty-two LUT bits.',
          'Sixteen gates; an 8-input mux with no selects; four LUT bits.',
          'Four map cells; a 2-input mux with 1 select; four LUT bits.',
          'Sixteen map cells; an 8-input, 3-select mux; sixteen LUT bits.',
        ],
        answer: 4,
        explain:
          'Count the census once and read it three ways. A 4-variable map lays out $2^4 = 16$ cells — geometry. 5.2’s law reaches any 4-variable function with an 8-input, 3-select multiplexer — routing. And the LUT stores the same function as $2^4 = 16$ addressed bits — memory. The wrong triples miscount the census. Eight cells with a 4-input mux is the 3-variable story. Thirty-two cells with a 16-input, 4-select mux is the 5-variable story — the two-layer map. Four cells with a 2-input mux is the 2-variable one. Sixteen gates is nobody’s census, because the map counts rows, not gates; and four bits is the 2-LUT, not the 4-LUT. One table, three costumes, exactly as the insight callout promised.',
      },
      {
        q: 'The map is drawn. Where do the chapter’s two remaining lessons take it?',
        options: [
          '10.2 redraws the map with more layers; 10.3 replaces it with a bigger one.',
          '10.2 takes the craft census — every skill counted and priced; 10.3 builds the doorstep machine.',
          '10.2 repeats ch.8’s races at length; 10.3 repeats ch.9’s flow with vendor tools.',
          '10.2 and 10.3 leave digital logic for computer architecture, map behind.',
          '10.2 quizzes the census in reverse order; 10.3 dismantles the data path part by part.',
        ],
        answer: 1,
        explain:
          'Lesson 10.2 takes the craft census — every skill the book taught, counted, priced and tested: the ownership audit the opening promised. 10.3 builds the doorstep machine — the smallest honest machine you can put on a bench, where the map stops being a diagram and starts running. The map does not grow new layers: seven rungs carry the book, and ch.10 assembles rather than adds — which is why its chip is dashed in the strip. The chapter does not repeat ch.8 or ch.9: those were the last two rungs, and the remaining lessons test ownership rather than re-teach. Nor does the book abandon the map — computer architecture is where this data path goes next, and the doorstep machine is the doorway, not the farewell. And neither lesson runs the census backwards: the reading order is the one direction the subject has.',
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
            q: 'Recite the layer census in reading order: the seven layers, the chapters that answer each, and the lesson count of every chapter. Close with the book’s total.',
            solution: [
              'Take the reading order one rung at a time, saying the chapter and its weight with each rung.',
              'So: binary systems — ch.1, eight lessons; Boolean algebra — ch.2, five; simplification — ch.3, five; combinational design — ch.4 and ch.5 together, six and six; sequential logic — ch.6 and ch.7 together, five and six; the clockless edge — ch.8, four; the modern arc — ch.9, four.',
              'Now the assembly: ch.10 is not an eighth rung but the stack stood upright — three lessons that test ownership rather than add a layer.',
              'Check the addition: $8 + 5 + 5 + 6 + 6 + 5 + 6 + 4 + 4 + 3 = 52$.',
              'Hence the census: seven layers, ten chapters, fifty-two lessons — the table of contents you can now recite on demand.',
            ],
            answer:
              'Seven layers over ten chapters and 52 lessons: ch.1 (8), ch.2 (5), ch.3 (5), ch.4 (6), ch.5 (6), ch.6 (5), ch.7 (6), ch.8 (4), ch.9 (4), ch.10 (3) — the assembly.',
          },
          {
            q: 'Run the layer-1 drill three times: negate 0101; negate 1010; then subtract 3 from 7 in 4-bit two’s complement, naming the rule that discards the leading carry.',
            solution: [
              'Take negation as the two-step it is: invert every bit, then add 1.',
              'So 0101 inverts to 1010 and adds 1 to give 1011; 1010 inverts to 0101 and adds 1 to give 0110.',
              'Now the subtraction: $7 - 3$ rides the adder as 7 plus the negation of 3. Write $7 = 0111$; negate 3 by writing $0011$, inverting to 1100, and adding 1 to get 1101.',
              'Check the sum: $0111 + 1101 = (1)0100$; the method’s own rule discards the leading carry in fixed width, and 0100 reads as 4, which is $7 - 3$.',
              'Hence layer 1’s whole gift to layer 4: negation is invert-and-add-one, and subtraction rides the adder — no subtractor ever gets built.',
            ],
            answer:
              '1011; 0110; and $0111 + 1101 = (1)0100$, the leading carry discarded by the method’s rule, leaving 0100 = 4.',
          },
          {
            q: 'State the grouping law, then use it on the flagship map $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$: count the cells, name the two quads, and give the two-literal answer.',
            solution: [
              'Take the law: a group of $2^g$ cells in one group eliminates g variables — one cell keeps all k, a pair kills one, a quad kills two, an octuple kills three.',
              'So count the board: $k = 4$ gives $2^4 = 16$ cells, of which the eight listed minterms are the 1-cells.',
              'Now the quads: m(0, 2, 8, 10) sits on the corners and edges — neighbours only because 3.1’s wrap law makes the map a torus — and m(5, 7, 13, 15) sits squarely inside.',
              'Check the arithmetic: each quad holds $2^2 = 4$ cells, so $g = 2$ variables die; both quads kill the same pair, A and C.',
              "Hence $F = B'D' + BD$, four variables collapsed into two literals — read as one gate, $B \\odot D$, the XNOR, verified on all sixteen rows.",
            ],
            answer:
              "Two quads — m(0, 2, 8, 10) by the wrap law and m(5, 7, 13, 15) inside — each killing A and C, so $F = B'D' + BD = B \\odot D$.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The mod-6 counter of 7.5 returns with the map in hand: how many flip-flops does the binary mod-6 need, which codes go unused, what does 3.4’s don’t-care craft do with them, and which stuck pair does the Johnson cousin cure?',
            solution: [
              'Take the state census: a binary mod-6 walks six used states, 000 through 101.',
              'So size the bank: two flip-flops hold $2^2 = 4$ states, which is too few; three hold $2^3 = 8$, which is enough — $\\lceil \\log_2 6 \\rceil = 3$ flip-flops.',
              'Now the leftovers: the code space has eight words, so 110 and 111 are unused — uninitialised futures, not savings.',
              'Check what 3.4 does with them: unused states enter the excitation tables as don’t-cares, so the minimisation gets cheaper exactly where the risk was hiding — and the honest design still herds the strays home with a reset, just as the Johnson cousin’s stuck pair 010 ↔ 101 is cured by a forced reset.',
              'Hence the audit: 3 flip-flops, unused 110 and 111 as don’t-care fuel, and the cure counted as part of the design, not an afterthought.',
            ],
            answer:
              'Three flip-flops, since $\\lceil \\log_2 6 \\rceil = 3$; unused codes 110 and 111 become don’t-cares; the Johnson stuck pair is 010 ↔ 101, cured by a forced reset.',
          },
          {
            q: 'State the 200-vs-70 law in one sentence, then price the 9.3 witness path — one inverter, two 2-input AND stages, one register setup — and name the two lessons whose law the witness repeats.',
            solution: [
              'Take the law in one sentence: ripple trades settle time for wiring simplicity — roughly 200 ns against roughly 70 ns — and it is the first trade in the book where "it works" is not enough; you must also ask when.',
              'So price the witness, stage by stage: the inverter contributes 1.2 ns, each AND stage 2.4 ns, and the register setup 0.8 ns.',
              'Now add: $1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns — the register-to-register budget the timing station compares against the clock.',
              'Check the lineage: the arithmetic is 7.2’s trade priced per path, automated by 9.3’s static timing analysis — the same law with different constants, exactly as the modern arc promised.',
              'Hence the witness: 6.8 ns, one line of a report the flow prints for every register pair in the machine.',
            ],
            answer:
              'Ripple takes roughly 200 ns against the synchronous bank’s 70 ns; the witness totals $1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns — 7.2’s law, re-priced by 9.3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A colleague proposes teaching 9.1’s HDL first, "because it is the most modern topic". Audit the proposal with the map: walk the dependencies the sentence ACC <= ACC + MDR stands on, and deliver the honest verdict.',
            solution: [
              'Take the sentence apart as the map reads it: it names a register, an adder, a transfer and the clock edge that paces them — four artefacts, at least four lessons.',
              'So walk downward: 9.1’s RTL is 7.4’s notation as code; the transfer moves 7.1’s register; the register is a bank of 6.1’s flip-flops; the flip-flop is layer-4 gates wrapped in a loop; the adder is 4.2’s, seeded by the half-adder with sum $A \\oplus B$ and carry $A \\cdot B$; the gates are 2.4’s census obeying 2.1’s P1-P6; and the postulates presuppose 1.1’s two levels.',
              'Now score the proposal: teach 9.1 first and every reference on that walk dangles — "most modern" describes the last rung, not the first.',
              'Check against the strip: six rungs of dependency stand under one line of code, and the strip is the proposal’s refutation drawn to scale.',
              'Hence the verdict: the reading order is logical, not fashionable — the honest first lesson is 1.1, and the map is the proof.',
            ],
            answer:
              'The sentence stands on 9.1 ← 7.4 ← 7.1 ← 6.1 ← 4.2 and 2.4 ← 2.1 ← 1.1; taught first, every reference dangles — the proposal fails the audit, and the honest order is the map’s.',
          },
          {
            q: 'Walk the flagship figure part by part and name the lesson that owns each: input registers A and B; the internal bus; the ALU’s adder; the ALU’s steering; the accumulator; the control unit; the transfers it speaks; the description the page collapses into; and the flow that maps it. Close with the three vertical bridges.',
            solution: [
              'Take the parts in the order the data meets them: input registers A and B are 7.1’s banks, loading over the bus; the bus is 7.4’s shared wiring discipline.',
              'So continue into the arithmetic: the ALU’s heart is 4.2’s adder — the half-adder seed chained — and its steering is 5.2’s mux law, the routing answer to "which operation?".',
              'Now the memory and the decider: ACC is 7.1 again, a bank of 6.1’s cells clocked as one word; the control unit is a 6.2 state machine with its codes chosen by 6.3, speaking 7.4’s transfers down the dashed enables.',
              'Check the modern rungs: the page said in 9.1’s HDL is one line — ACC <= ACC + MDR — and the flow that builds it is 9.2’s LUTs through 9.3’s seven stations, timed by the 200-vs-70 law priced per path.',
              'Hence close with the bridges: under the ALU’s gates, P1-P6; under every minimisation the tools do, the K-map of 3.2; under every register, the flip-flop of 6.1 — one machine, seven layers, no new parts.',
            ],
            answer:
              'Registers 7.1; bus 7.4; adder 4.2; steering 5.2; ACC 7.1 over 6.1; control unit 6.2 with 6.3’s codes; transfers 7.4; description 9.1; mapping 9.2 and 9.3. Bridges: the axioms under the gates, the K-map under the minimisations, the flip-flop under the registers.',
            figures: [
              {
                caption: 'The data path walked part by part for the audit: the register banks, the shared bus, the ALU with its adder and mux steering, the accumulator, and the control unit — every block tagged with the chapter that owns it.',
                svg: dld101DataPathSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 10.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson101: Lesson = {
  id: 'dld-the-map-from-axioms-to-data-paths',
  number: '10.1',
  title: 'The Map: from Axioms to Data Paths',
  concepts: ['the whole-book census: 10 chapters, 52 lessons, each layer named with its own lesson numbers', 'the layer census: binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc, the machine', 'the bridge sentences: what each layer added and what it left for the next', 'Huntington’s postulates P1-P6 under the ALU’s gates', 'the K-map under every minimisation the tools now do', 'the flip-flop under every register on the page', 'the map as a reading order: each layer assumed the one below'],
  objectives: ['say the seven layers in order and name each one’s home chapters', 'walk any one layer’s census with its own lesson numbers', 'say the bridge sentence between any two neighbouring layers', 'audit a half-adder down all seven layers, from P1-P6 to a data-path slice', 'explain why the map is a reading order, not a menu'],
  prerequisites: ['dld-boolean-algebra-axioms', 'dld-register-transfer-language', 'dld-synthesis-flow-verification'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-proglogic-census'],
  blocks: [...blocks101a, ...blocks101b, ...blocks101c],
}

// ==================== seat 102 — part-dld102-a.ts ====================

function dld102FlagshipMapSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const rows = ['00', '01', '11', '10']
  const cols = ['00', '01', '11', '10']
  const ones = [0, 2, 5, 7, 8, 10, 13, 15]
  const mapX = 200
  const mapY = 138
  const cw = 90
  const chh = 62
  const label = (t: string, x: number | string, y: number | string, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const tri = (tx: number, ty: number, ang: number, fill: string): string => {
    const a = (ang * Math.PI) / 180
    const dx = Math.cos(a)
    const dy = Math.sin(a)
    const px = -dy
    const py = dx
    const x1 = tx - 9 * dx + 3.6 * px
    const y1 = ty - 9 * dy + 3.6 * py
    const x2 = tx - 9 * dx - 3.6 * px
    const y2 = ty - 9 * dy - 3.6 * py
    return `<path d="M ${tx.toFixed(1)} ${ty.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}"/>`
  }
  let out =
    '<svg viewBox="0 0 660 640" role="img" aria-label="The flagship Karnaugh map: the sum of minterms 0, 2, 5, 7, 8, 10, 13, 15 covered by two four-cell groups B′D′ and BD, collapsing to B XNOR D.">'
  out += label('The flagship map — sixteen cells, eight ones, two groups', 24, 32, 14, ink, 'start', 'font-weight="600"')
  out += label('F(A,B,C,D) = Σm(0, 2, 5, 7, 8, 10, 13, 15)', 24, 54, 12, muted, 'start')
  out += label('the wrap law of 3.1 — left meets right, top meets bottom', 380, 74, 11, accent, 'middle', halo)
  out += `<path d="M 245 108 Q 380 84 515 108" fill="none" stroke="${accent}" stroke-width="1.6" stroke-dasharray="6 4"/>`
  out += tri(515, 108, 10, accent)
  out += `<path d="M 245 400 Q 380 424 515 400" fill="none" stroke="${accent}" stroke-width="1.6" stroke-dasharray="6 4"/>`
  out += tri(515, 400, -10, accent)
  out += `<line x1="194" y1="173" x2="194" y2="351" stroke="${accent}" stroke-width="1.6" stroke-dasharray="6 4"/>`
  out += tri(194, 173, -90, accent)
  out += tri(194, 351, 90, accent)
  out += `<line x1="566" y1="173" x2="566" y2="351" stroke="${accent}" stroke-width="1.6" stroke-dasharray="6 4"/>`
  out += tri(566, 173, -90, accent)
  out += tri(566, 351, 90, accent)
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const x = mapX + c * cw
      const y = mapY + r * chh
      const m = parseInt(rows[r] + cols[c], 2)
      const isOne = ones.includes(m)
      const wrapCell = rows[r][1] === '0' && cols[c][1] === '0'
      const centreCell = rows[r][1] === '1' && cols[c][1] === '1'
      const fillCol = wrapCell ? accent : centreCell ? success : 'none'
      const fo = wrapCell || centreCell ? ' fill-opacity="0.13"' : ''
      out += `<rect x="${x}" y="${y}" width="${cw}" height="${chh}" fill="${fillCol}"${fo} stroke="${muted}" stroke-width="1"/>`
      out += label('m' + m, x + 7, y + 16, 10, muted, 'start', isOne ? halo : '')
      out += label(isOne ? '1' : '0', x + cw / 2, y + 44, 18, isOne ? ink : muted, 'middle', isOne ? halo + ' font-weight="700"' : 'font-weight="600"')
    }
  }
  out += `<rect x="${mapX}" y="${mapY}" width="${4 * cw}" height="${4 * chh}" fill="none" stroke="${ink}" stroke-width="1.6"/>`
  out += `<rect x="${mapX + cw + 5}" y="${mapY + chh + 5}" width="${2 * cw - 10}" height="${2 * chh - 10}" rx="10" fill="none" stroke="${success}" stroke-width="2"/>`
  const corners: Array<[number, number]> = [
    [0, 0],
    [0, 3],
    [3, 0],
    [3, 3],
  ]
  for (const rc of corners) {
    out += `<rect x="${mapX + rc[1] * cw + 5}" y="${mapY + rc[0] * chh + 5}" width="${cw - 10}" height="${chh - 10}" rx="8" fill="none" stroke="${accent}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  }
  out += label('BD', 380, 267, 14, success, 'middle', halo + ' font-weight="700"')
  for (let c = 0; c < 4; c++) out += label(cols[c], mapX + c * cw + cw / 2, 128, 13, ink, 'middle', 'font-weight="600"')
  for (let r = 0; r < 4; r++) out += label(rows[r], 182, mapY + r * chh + chh / 2 + 4, 13, ink, 'end', 'font-weight="600"')
  out += label('A B', 182, 128, 11, muted, 'end')
  out += `<rect x="24" y="436" width="16" height="16" rx="4" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.4"/>`
  out += label('B′D′ — the wrapping group: the four corners m0, m2, m8, m10', 48, 449, 12, ink, 'start')
  out += `<rect x="24" y="462" width="16" height="16" rx="4" fill="${success}" fill-opacity="0.18" stroke="${success}" stroke-width="1.4"/>`
  out += label('BD — the centre block: m5, m7, m13, m15', 48, 475, 12, ink, 'start')
  out += `<rect x="24" y="496" width="612" height="118" rx="12" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"/>`
  out += label('The collapse', 40, 522, 13, ink, 'start', 'font-weight="600"')
  out += label('F = B′D′ + BD', 40, 550, 16, ink, 'start', 'font-weight="700"')
  out += label('= B ⊙ D', 210, 550, 16, accent, 'start', 'font-weight="700"')
  out += label('the XNOR — 1 exactly when B and D agree', 320, 550, 12, muted, 'start')
  out += label('four variables collapse to a two-variable statement', 40, 578, 11, muted, 'start')
  out += label('a 4-cell group eliminates 2 variables — the grouping law of 3.1', 40, 600, 11, muted, 'start')
  out += '</svg>'
  return out
}

function dld102Mod6RingSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const danger = '#dc2626'
  const success = '#059669'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const label = (t: string, x: number | string, y: number | string, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const tri = (tx: number, ty: number, ang: number, fill: string): string => {
    const a = (ang * Math.PI) / 180
    const dx = Math.cos(a)
    const dy = Math.sin(a)
    const px = -dy
    const py = dx
    const x1 = tx - 9 * dx + 3.6 * px
    const y1 = ty - 9 * dy + 3.6 * py
    const x2 = tx - 9 * dx - 3.6 * px
    const y2 = ty - 9 * dy - 3.6 * py
    return `<path d="M ${tx.toFixed(1)} ${ty.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}"/>`
  }
  const pol = (deg: number, rad: number): { x: number; y: number } => {
    const a = (deg * Math.PI) / 180
    return { x: 215 + rad * Math.cos(a), y: 235 + rad * Math.sin(a) }
  }
  const jpol = (deg: number, rad: number): { x: number; y: number } => {
    const a = (deg * Math.PI) / 180
    return { x: 545 + rad * Math.cos(a), y: 205 + rad * Math.sin(a) }
  }
  let out =
    '<svg viewBox="0 0 760 460" role="img" aria-label="Two mod-6 counters: the binary ring with used states 000 through 101 and the spare pair 110 and 111 healing back to 000, beside the Johnson shift-code ring whose spare pair 010 and 101 is stuck and needs a forced reset.">'
  out += label('Craft 2 — the mod-6 ring: six used states on three flip-flops', 24, 30, 14, ink, 'start', 'font-weight="600"')
  out += label('the same N = 6 in two codes — binary leaves 110/111 spare; the shift code leaves 010/101 stuck', 24, 50, 11, muted, 'start')
  for (let i = 0; i < 6; i++) {
    const a0 = -90 + i * 60 + 18
    const a1 = -90 + ((i + 1) % 6) * 60 - 18
    const p0 = pol(a0, 128)
    const p1 = pol(a1, 128)
    const col = i === 5 ? warn : accent
    out += `<path d="M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A 128 128 0 0 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.8"/>`
    out += tri(p1.x, p1.y, a1 + 90, col)
  }
  const states = ['000', '001', '010', '011', '100', '101']
  for (let i = 0; i < 6; i++) {
    const p = pol(-90 + i * 60, 128)
    out += `<rect x="${(p.x - 31).toFixed(1)}" y="${(p.y - 20).toFixed(1)}" width="62" height="40" rx="8" fill="${accent}" fill-opacity="0.12" stroke="${ink}" stroke-width="1.4"/>`
    out += label(states[i], p.x.toFixed(1), (p.y - 1).toFixed(1), 13, ink, 'middle', halo + ' font-weight="700"')
    out += label('dec ' + i, p.x.toFixed(1), (p.y + 14).toFixed(1), 9, muted, 'middle', halo)
  }
  out += label('reset at 101', 125, 82, 10, warn, 'middle', halo)
  out += label('the spare pair', 215, 178, 10, warn, 'middle', halo)
  out += `<rect x="187" y="189" width="56" height="34" rx="8" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += label('110', 215, 211, 13, warn, 'middle', halo + ' font-weight="700"')
  out += `<line x1="215" y1="223" x2="215" y2="237" stroke="${warn}" stroke-width="1.6"/>`
  out += tri(215, 237, 90, warn)
  out += `<rect x="187" y="237" width="56" height="34" rx="8" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += label('111', 215, 259, 13, warn, 'middle', halo + ' font-weight="700"')
  out += `<path d="M 243 250 Q 300 200 241 134" fill="none" stroke="${success}" stroke-width="1.6" stroke-dasharray="6 4"/>`
  out += tri(241, 134, -132, success)
  out += label('heals: 110 → 111 → 000', 215, 296, 10, success, 'middle', halo)
  out += `<rect x="430" y="70" width="320" height="340" rx="12" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4"/>`
  out += label('the ch.7 cousin — mod-6 Johnson, shift code', 450, 96, 12, accent2, 'start', 'font-weight="600"')
  const jstates = ['000', '001', '011', '111', '110', '100']
  for (let i = 0; i < 6; i++) {
    const a0 = -90 + i * 60 + 19
    const a1 = -90 + ((i + 1) % 6) * 60 - 19
    const p0 = jpol(a0, 72)
    const p1 = jpol(a1, 72)
    out += `<path d="M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A 72 72 0 0 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}" fill="none" stroke="${accent2}" stroke-width="1.5"/>`
    out += tri(p1.x, p1.y, a1 + 90, accent2)
  }
  for (let i = 0; i < 6; i++) {
    const p = jpol(-90 + i * 60, 72)
    out += `<rect x="${(p.x - 23).toFixed(1)}" y="${(p.y - 14).toFixed(1)}" width="46" height="28" rx="6" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.3"/>`
    out += label(jstates[i], p.x.toFixed(1), (p.y + 4).toFixed(1), 11, ink, 'middle', halo + ' font-weight="600"')
  }
  out += label('the spare pair in shift code', 545, 310, 10, muted, 'middle', halo)
  out += `<rect x="461" y="325" width="54" height="32" rx="7" fill="${danger}" fill-opacity="0.10" stroke="${danger}" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += label('010', 488, 346, 12, danger, 'middle', halo + ' font-weight="700"')
  out += `<rect x="575" y="325" width="54" height="32" rx="7" fill="${danger}" fill-opacity="0.10" stroke="${danger}" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += label('101', 602, 346, 12, danger, 'middle', halo + ' font-weight="700"')
  out += `<path d="M 519 334 Q 545 322 571 334" fill="none" stroke="${danger}" stroke-width="1.5"/>`
  out += tri(571, 334, 25, danger)
  out += `<path d="M 571 350 Q 545 362 519 350" fill="none" stroke="${danger}" stroke-width="1.5"/>`
  out += tri(519, 350, 205, danger)
  out += label('stuck — a forced reset (ch.7) breaks the loop', 545, 388, 10, danger, 'middle')
  out += label('three flip-flops: ceil(log2 6) = 3 — the smallest count that holds six states', 24, 436, 11, muted, 'start')
  out += label('eight cells − six states = two spare codes', 736, 436, 11, muted, 'end')
  out += '</svg>'
  return out
}

export const blocks102a: Block[] = [
  { kind: 'heading', text: 'The census of your hands' },
  {
    kind: 'para',
    text: "Chapter 10.1 handed you a map. It walked the layers in order. Binary systems sat at the bottom — with 1.1's two levels, bit and gate, already living there. Boolean algebra sat on top of that. Simplification sat on top of the algebra. Combinational design sat on top of that. Combinational circuits sat under sequential logic, with the clockless edge of chapter 8 beside them. Then came the modern arc of chapter 9. And at the very top sat the machine that chapter 10 is building. For every layer, the map named the ideas you should now own. A map tells you what each layer **is**. This lesson asks the plainer and harder question. What must your hands be able to **do**? The examiner's sheet never says 'explain the layer census'. It says: minimise this function. Design this counter. Price this path. Compute this difference. Say what the flow does with this description.",
  },
  {
    kind: 'para',
    text: "So here is the honest framing first, because this book has never once sold you a romance. Gate-style numericals and university problem sets are the examination's shape. And that shape is not a mystery. Every numerical this field can ask is one of **five crafts**. In the GATE paper's Digital Logic section, in a university final, in a qualifying drill — it is always one of the five. Five. Not fifty, and not a vague 'general problem-solving': five repeatable moves. Each move rests on a tool you have already met in these nine chapters. And each move comes below with a fully worked flagship of our own composition — exam-style labelled, never a line claimed from a real paper. Can you guess the promise? Run the five flagships cold and you can run the register. That is the whole promise of this census, and the rest of the lesson has to earn it.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The census claim',
    text: "Every numerical the examiner can set is one of five crafts: **the map method** (chapter 3), **counter design** (chapter 6), **timing analysis** (chapter 7), **number-system arithmetic** (chapter 1), and **the modern arm** — RTL read against the flow (chapter 9). Each craft gets its tool, its flagship and its trap below. And the closing census table assembles all five onto one page you should be able to rebuild from memory on any examination morning. In five-year-old words: every question on the test is one of five tricks — like five games on a playground shelf. This lesson teaches you each game with one big worked example apiece. So the test holds no surprises. Strong claims are cheap; worked flagships are not — read on.",
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '**The map method** — the Karnaugh map and its grouping law (3.1–3.2). Plot the ones. Group in powers of two. Wrap the sheet’s edges. Read the cover.',
      '**Counter design** — the excitation-table walk (6.4). Fix the sequence. Count the flip-flops. Minimise. Then settle the fate of every unused state.',
      '**Timing analysis** — the delay arithmetic (7.2). Add the stages. Add the setup. Then state the ripple-versus-synchronous trade honestly.',
      "**Number-system arithmetic** — the complements (1.3). Invert. Add one. Add. Then let the discarded carry fall off the register.",
      '**The modern arm** — RTL read against the flow (9.1–9.3). Name the stations that touch a description. Say what each verifier checks. Count the LUTs.',
    ],
  },
  {
    kind: 'para',
    text: "Now read each craft the same way, because the lesson keeps one discipline throughout. First the **tool** — the law or table the craft reaches for, stated in a line. Then the **flagship** — a complete numerical with every number printed and every step justified. Then the **trap** — the exact place where marks go to die. Know the trap, and you have half the speed. The crafts you have drilled longest (the map, the counter, the clock) get the deepest treatment, because they carry the deepest marks. The two quick ones (complements, the flow) are banked as fast, certain marks. And the cross-references run all the way back to chapter 1, because a synthesis chapter that never looked backwards would be a fraud.",
  },
  {
    kind: 'para',
    text: "One more word on honesty before the hands move. Nothing below is a past-paper question. The flagships are our own compositions, built from the same pinned numbers the whole book has used. They are labelled 'exam-style' only to tell you the SHAPE is the examiner's. When the census says 'this is what gets asked', it means the move, not the memorandum. The GATE paper's Digital Logic section and every university final in the field draw from the same five moves. Why? Because the subject only HAS five moves — the layers of 10.1 are what the moves move.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Craft census',
        def: 'the list of the five repeatable moves — the map method, counter design, timing analysis, number-system arithmetic, and the modern arm. Every numerical the examiner can set falls into one of them.',
      },
      {
        term: 'Flagship',
        def: "our name for a craft’s fully worked example: a complete numerical with every number printed and every step justified. We composed it for this book and labelled it exam-style — never copied from a real paper.",
      },
      {
        term: 'Numerical',
        def: 'an examination task whose answer is a number, a bit pattern, an equation or a delay. It is the askable form of the whole book.',
      },
      {
        term: 'Drill',
        def: 'running a flagship again and again, until the move is automatic. Each craft below closes with its drill, named in the census table.',
      },
    ],
  },
  { kind: 'heading', text: 'Craft 1 — the map method' },
  {
    kind: 'para',
    text: "The tool is the Karnaugh map of 3.1 and its one law. Picture a plotting sheet, like a sticker album for clues. A $k$-variable map holds $2^k$ cells — 8 for three variables, 16 for four, 32 for five in two 16-cell layers. The cells are laid out in Gray-code order, so horizontal and vertical neighbours differ in exactly one variable. Then the grouping law does all the work: **a group of $2^g$ cells eliminates $g$ variables**. One cell keeps every literal. A pair kills one variable. A quad kills two. An octet kills three. The whole sixteen-cell sheet is the constant 1. And because the sheet folds — left edge against right, top against bottom — the wrap law of 3.1 makes the four corners a legitimate quad. That is the single fact examiners love most about this tool.",
  },
  {
    kind: 'formula',
    name: 'The grouping law',
    latex: '2^g \\text{ cells in one group} \\;\\;\\Rightarrow\\;\\; g \\text{ variables eliminated}',
    note: 'the reach-for table: 1, 2, 4, 8 and 16 cells eliminate 0, 1, 2, 3 and 4 variables. A group must be a power of two in size, and a rectangle on the folded sheet — a corner-touching quad is as legal as a centre block.',
  },
  {
    kind: 'para',
    text: "Now the flagship, and watch how little the examiner has to give you. The paper says: minimise $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$. Eight scattered indexes out of sixteen. The Σ-list is honest but unreadable — and that is the point. No cover was ever found by staring at a list. So your first move is to refuse the noise and plot. Once the ones sit on the sixteen-cell sheet, the map hands back the shape the list was hiding — two groups of four, and a collapse nobody would guess from the Σ-line.",
  },
  {
    kind: 'figure',
    caption: "The flagship map: $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$ plotted on the sixteen-cell sheet. The blue dashed corner cells are the wrapping group $B'D'$ — the wrap law of 3.1 collects all four corners into one quad. The green centre block is $BD$. Together they collapse to $F = B \\odot D$.",
    svg: dld102FlagshipMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the flagship map cell by cell',
    steps: [
      "Take the sixteen-cell sheet: rows $AB$ in Gray order 00, 01, 11, 10, columns $CD$ in the same order. Adjacent cells — including edge-wrapped neighbours — differ in exactly one variable.",
      "So, plot the eight ones: $m0$ (0000) at the top-left corner, $m2$ (0010) at the top-right, $m8$ (1000) at the bottom-left, $m10$ (1010) at the bottom-right, and the centre four $m5$, $m7$, $m13$, $m15$. The list called them scattered. The sheet calls them two shapes.",
      "Now, hunt the biggest groups: the four corners $m0$, $m2$, $m8$, $m10$ all have $B = 0$ and $D = 0$. The wrap law makes them one quad, worth $B'D'$. The centre four $m5$, $m7$, $m13$, $m15$ all have $B = 1$ and $D = 1$ — a plain quad, worth $BD$.",
      "Check the cover: every one is gathered ($4 + 4 = 8$ cells), no zero is touched, and neither group can grow. The corners cannot absorb a neighbour without leaving $B'D'$. The centre cannot absorb one without leaving $BD$.",
      "Hence $F = B'D' + BD$, and the two terms say one thing: $F$ is 1 exactly when $B$ and $D$ agree. That is the XNOR, $F = B \\odot D$. Four variables collapse to a two-variable statement.",
      "Verify on all sixteen rows: the engine check runs the cover and the XNOR side by side. They agree everywhere. The table below prints the whole witness.",
    ],
  },
  {
    kind: 'derivation',
    title: 'From the cover to the collapse',
    statement: "The cover F = B′D′ + BD hides an equality. The algebra finds it in two moves.",
    steps: [
      {
        label: 'Write the cover',
        formula: "F = B'D' + BD",
        explanation: "the map’s answer: two quads, four literals gone. $A$ and $C$ never appear, because both groups eliminated them.",
      },
      {
        label: 'Recognise the pattern',
        formula: 'F = 1 \\iff (B = D)',
        explanation: "the first term fires when $B$ and $D$ are both 0. The second fires when both are 1. Those are the two rows of agreement. A function that fires on the agreement of two variables is their equality detector.",
      },
      {
        label: 'Name the gate',
        formula: 'F = B \\odot D',
        explanation: "the XNOR — 2.4's census lists it among the standard gates. And 1.5's parity generator met its cousin, the XOR $B \\oplus D$, which fires on disagreement instead.",
      },
    ],
    result: "Four variables collapse to a two-variable statement: $F = B \\odot D$. The map found the equality that the Σ-list hid.",
  },
  {
    kind: 'table',
    caption: "The sixteen-row verification: the Σ-list, the cover $B'D' + BD$, and the collapse $B \\odot D$ agree on every row. This is the engine check, printed in full.",
    head: ['Inputs A B C D', 'Minterm', 'B ⊙ D', 'F from the Σ-list'],
    rows: [
      ['0000', 'm0', '1', '1'],
      ['0001', 'm1', '0', '0'],
      ['0010', 'm2', '1', '1'],
      ['0011', 'm3', '0', '0'],
      ['0100', 'm4', '0', '0'],
      ['0101', 'm5', '1', '1'],
      ['0110', 'm6', '0', '0'],
      ['0111', 'm7', '1', '1'],
      ['1000', 'm8', '1', '1'],
      ['1001', 'm9', '0', '0'],
      ['1010', 'm10', '1', '1'],
      ['1011', 'm11', '0', '0'],
      ['1100', 'm12', '0', '0'],
      ['1101', 'm13', '1', '1'],
      ['1110', 'm14', '0', '0'],
      ['1111', 'm15', '1', '1'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the collapse matters',
    text: "A four-variable minimisation whose answer is a two-variable gate: that is the map method at its best, and the punchline is worth naming. The XNOR is the equality detector — 2.4's gate census carries it as a standard gate for exactly this reason. And 1.5's parity generator met the same shape on the disagreement side, where $B \\oplus D$ fires instead. When a cover reduces to a single $\\odot$ or $\\oplus$ of two variables, stop. You have found not just a cheap cover but the function's real name. In five-year-old words: eight messy clues boiled down to one tidy question — do the two answers match? — and one little gate answers it. And 2.1's duality craft reminds you the sheet reads the other way too — group the eight zeros and the dual cover falls out — the same law wearing its dual coat.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Karnaugh map',
        def: "the $2^k$-cell plotting sheet of 3.1: the cells sit in Gray-code order, so neighbours — including wrapped edge neighbours — differ in exactly one variable.",
      },
      {
        term: 'Group',
        def: 'a power-of-two block of cells all holding 1. A group of $2^g$ cells eliminates $g$ variables from the term it contributes.',
      },
      {
        term: 'Wrap law',
        def: "the map folds: its left edge meets its right, and its top meets its bottom. So corner cells are neighbours, and the four corners can form one quad.",
      },
      {
        term: 'XNOR',
        def: "the equality gate: $B \\odot D$ is 1 exactly when $B$ and $D$ agree. It is the agreement-side cousin of the XOR of 1.5's parity work.",
      },
    ],
  },
  { kind: 'heading', text: 'Craft 2 — counter design' },
  {
    kind: 'para',
    text: "The tool is the design walk of 6.4 — the sequential heir of 4.1's six-step discipline. It has five steps, and you should be able to recite them. Fix the sequence. Count the flip-flops. Build the excitation table. Minimise the excitation functions. Settle the fate of every unused state. The last step is the one beginners skip and examiners probe. Why? Because a counter is not just the states it visits. It is also the states it must never visit but might — dumped there by a cold start or a glitch. And the code you choose for the states is 6.3's state-assignment question in the small: binary here, one-hot or Gray or shift elsewhere. The code chooses the traps. The flagship is the honest first example: a binary mod-6 counter.",
  },
  {
    kind: 'para',
    text: "Count first, in the smallest honest currency. Six states need $\\lceil \\log_2 6 \\rceil = 3$ flip-flops — three bits give $2^3 = 8$ cells, and $8 - 6 = 2$ codes are spare. The six used states are 000 through 101, counting in plain binary. The spare pair is 110 and 111, sitting at the top of the code. Picture a shelf with eight seats, six of them filled and two empty at the end. What that pair DOES is not decided by the count. It is decided by your excitation equations — and that is where this design earns its name. Get the equations right, and the spare pair heals itself. Get them wrong, or ignore them, and the counter has a locked room in it.",
  },
  {
    kind: 'figure',
    caption: "The mod-6 state ring: six used states 000 → 101 on three flip-flops, with the spare pair 110/111 marked at the centre healing back to the ring (110 → 111 → 000). The inset is the banked ch.7 cousin — the mod-6 Johnson counter in shift code. Its spare pair 010 ↔ 101 is a stuck pair needing a forced reset: the same N, a different code, a different trap.",
    svg: dld102Mod6RingSvg(),
  },
  {
    kind: 'para',
    text: "The walk itself runs on the JK excitation table banked in 6.1, and the table's whole kindness is the don't-care. When a flip-flop must hold 0, the table says $J = 0, K = \\times$ — the K input simply does not matter. When it must set, $J = 1, K = \\times$. When it must reset, $J = \\times, K = 1$. When it must hold 1, $J = \\times, K = 0$. Every $\\times$ in the walk is a gift to the next step's minimisation, and the craft is to spend them well. The table below walks all six transitions. Read one row aloud — 'present 011, next 100' — and the rest write themselves. And reading the finished equations forward to predict behaviour, which is how we will interrogate the spare pair, is 6.2's analysis technique run in reverse.",
  },
  {
    kind: 'table',
    caption: "The mod-6 excitation walk on three JK flip-flops (A the most significant bit): present state, next state, and the required excitation at every flip-flop. The × marks the don’t-cares the minimiser will spend.",
    head: ['Present $ABC$', 'Next $ABC$', '$J_A$ $K_A$', '$J_B$ $K_B$', '$J_C$ $K_C$'],
    rows: [
      ['000', '001', '0 ×', '0 ×', '1 ×'],
      ['001', '010', '0 ×', '1 ×', '× 1'],
      ['010', '011', '0 ×', '× 0', '1 ×'],
      ['011', '100', '1 ×', '× 1', '× 1'],
      ['100', '101', '× 0', '0 ×', '1 ×'],
      ['101', '000', '× 1', '0 ×', '× 1'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Build the mod-6 excitation table and read off the equations',
    steps: [
      'Take the sequence: 000, 001, 010, 011, 100, 101, and back to 000. Count in binary, reset at 101, on three flip-flops A, B, C with A the most significant bit.',
      "So, run the JK table over every transition of every bit. The C bit is the honest one: it toggles at every single step. So $J_C = C'$ and $K_C = C$ — the classic toggle equations of 6.1.",
      "Now, the A bit: it must set only at 011 and reset only at 101. Every other requirement is a don't-care. The three-variable maps — with the spare pair 110/111 as extra don't-cares — give $J_A = BC$ and $K_A = C$.",
      "And the B bit: set only at 001, reset only at 011, don't-care elsewhere. The maps give $J_B = A'C$ and $K_B = C$. Note the quiet joke: all three K inputs read the same literal $C$.",
      "Check the whole set: $J_A = BC$, $K_A = C$, $J_B = A’C$, $K_B = C$, $J_C = C'$, $K_C = C$. Six equations — and every don’t-care either spent or safely ignored.",
      'Hence the design closes: three JK flip-flops, six excitation functions, and a spare pair whose behaviour we now have the equations to interrogate.',
    ],
  },
  {
    kind: 'derivation',
    title: 'The fate of the spare pair',
    statement: 'The equations decide what 110 and 111 do — run them and watch the spare pair heal.',
    steps: [
      {
        label: 'At 110',
        formula: 'J_A = BC = 0, \\;\\; K_A = C = 0',
        explanation: "with $B = 1, C = 0$: A holds ($J = K = 0$). B holds the same way ($J_B = A'C = 0$, $K_B = C = 0$). C sets ($J_C = C' = 1$, $K_C = C = 0$). So 110 → 111.",
      },
      {
        label: 'At 111',
        formula: 'J_A = BC = 1, \\;\\; K_A = C = 1',
        explanation: "A toggles to 0. B resets ($K_B = C = 1$ with $J_B = 0$). C resets ($K_C = C = 1$ with $J_C = C' = 0$). So 111 → 000 — the ring resumes at home.",
      },
      {
        label: 'Hence the healing',
        formula: '110 \\to 111 \\to 000',
        explanation: 'no extra gates, no reset detector. The binary code bought self-correction for free — exactly what the shift code could not buy.',
      },
    ],
    result: 'The design is self-correcting: 110 → 111 → 000 → 001, and the count resumes. The trap the examiner probes is closed by the equations, not by luck.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The same N, a different code, a different trap',
    text: "Chapter 7 banked the cousin: a mod-6 Johnson counter on the same three flip-flops, but in shift code — 000 → 001 → 011 → 111 → 110 → 100. Each state is the previous one shifted with inverted feedback. Its spare pair is 010 and 101, and those two are STUCK: 010 → 101 → 010 forever. That is a two-state lock-up the shift register can never leave. The banked fix is a forced reset — extra logic that detects the lock and drives the counter back to 000. Same N, same flip-flop count, different code. The binary counter's spare pair heals in two steps. The Johnson's needs the forced reset of 7.5. So when you design a counter you are always choosing a code — and the code chooses its traps.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Excitation table',
        def: "the design table of 6.1: for every present-to-next transition, it lists the flip-flop inputs required — with don’t-cares wherever an input cannot affect the outcome.",
      },
      {
        term: 'Unused state',
        def: 'a code the counter never visits on purpose — for the binary mod-6, the pair 110 and 111. Its behaviour is fixed by the excitation equations, not by the count.',
      },
      {
        term: 'Self-correcting counter',
        def: 'a counter whose unused states lead back into the used ring within a few clocks. Our mod-6 heals 110 → 111 → 000 with no extra gates.',
      },
      {
        term: 'Johnson counter',
        def: "the shift-code counter of ch.7: $k$ flip-flops ring through $2k$ states. The mod-6 cousin’s spare pair 010 ↔ 101 is stuck, and it needs the banked forced-reset correction.",
      },
    ],
  },
  {
    kind: 'para',
    text: "Two crafts down, and both are paper-static — gates and states, no clock anywhere in the arithmetic. But the examiner owns a stopwatch, and so does the synthesis flow. The third craft prices time itself. It is the craft where a single forgotten term costs the whole question. After that, the fourth banks the quickest marks in the subject. And the fifth turns to the modern flow. The census keeps moving.",
  },
]

// ==================== seat 102 — part-dld102-b.ts ====================

function dld102TimingLadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const label = (t: string, x: number | string, y: number, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const tri = (tx: number, ty: number, ang: number, fill: string): string => {
    const a = (ang * Math.PI) / 180
    const dx = Math.cos(a)
    const dy = Math.sin(a)
    const px = -dy
    const py = dx
    const x1 = tx - 9 * dx + 3.6 * px
    const y1 = ty - 9 * dy + 3.6 * py
    const x2 = tx - 9 * dx - 3.6 * px
    const y2 = ty - 9 * dy - 3.6 * py
    return `<path d="M ${tx.toFixed(1)} ${ty.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}"/>`
  }
  const stages = [
    { w: 86.4, ns: '1.2 ns', name: 'inverter', col: accent },
    { w: 172.8, ns: '2.4 ns', name: '2-input AND', col: accent },
    { w: 172.8, ns: '2.4 ns', name: '2-input AND', col: accent },
    { w: 57.6, ns: '0.8 ns', name: 'register setup', col: accent2 },
  ]
  const tickX = [150, 236.4, 409.2, 582, 639.6]
  const tickL = ['0', '1.2', '3.6', '6.0', '6.8 ns']
  let out =
    '<svg viewBox="0 0 760 456" role="img" aria-label="The timing ladder: a register-to-register path of four serial terms — inverter 1.2 ns, two 2-input AND stages at 2.4 ns each, and register setup 0.8 ns — summing to 6.8 ns, so the period is at least 6.8 ns and the frequency at most about 147 MHz; beneath it, the banked 200-versus-70 nanosecond ripple-versus-synchronous law of chapter 7 with its honest reading.">'
  out += label('Craft 3 — the timing ladder: four serial terms, one sum', 24, 32, 14, ink, 'start', 'font-weight="600"')
  out += label('the register-to-register witness of the census, priced term by term', 24, 54, 11.5, muted, 'start')
  out += `<line x1="150" y1="100" x2="150" y2="232" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"/>`
  out += label('launch edge — t = 0', 150, 92, 10, muted, 'middle', halo)
  out += `<line x1="639.6" y1="100" x2="639.6" y2="232" stroke="${success}" stroke-width="1.4" stroke-dasharray="4 3"/>`
  out += label('capture edge', 639.6, 92, 10, success, 'middle', halo)
  let x = 150
  for (const s of stages) {
    out += `<rect x="${x}" y="150" width="${s.w}" height="60" fill="${s.col}" fill-opacity="0.12" stroke="${s.col}" stroke-width="1.4"/>`
    out += label(s.ns, (x + s.w / 2).toFixed(1), 186, 14, ink, 'middle', halo + ' font-weight="700"')
    out += label(s.name, (x + s.w / 2).toFixed(1), 232, 10.5, muted, 'middle', halo)
    x += s.w
  }
  for (let i = 0; i < tickX.length; i++) {
    out += `<line x1="${tickX[i]}" y1="118" x2="${tickX[i]}" y2="130" stroke="${ink}" stroke-width="1.2"/>`
    out += label(tickL[i], tickX[i], 112, 10, muted, 'middle')
  }
  out += `<rect x="36" y="150" width="96" height="60" rx="8" fill="${muted}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.4"/>`
  out += label('register Q', 84, 174, 12, ink, 'middle', halo + ' font-weight="600"')
  out += label('launches the', 84, 191, 9.5, muted, 'middle', halo)
  out += label('path at t = 0', 84, 203, 9.5, muted, 'middle', halo)
  out += `<line x1="132" y1="180" x2="144" y2="180" stroke="${ink}" stroke-width="1.5"/>`
  out += tri(146, 180, 0, ink)
  out += `<rect x="652" y="150" width="100" height="60" rx="8" fill="${muted}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.4"/>`
  out += label('register D', 702, 174, 12, ink, 'middle', halo + ' font-weight="600"')
  out += label('needs the answer', 702, 191, 9.5, muted, 'middle', halo)
  out += label('settled early', 702, 203, 9.5, muted, 'middle', halo)
  out += `<line x1="642" y1="180" x2="646" y2="180" stroke="${ink}" stroke-width="1.5"/>`
  out += tri(649, 180, 0, ink)
  out += label('1.2 ns + 2.4 ns + 2.4 ns + 0.8 ns', 150, 272, 13, ink, 'start', 'font-weight="600"')
  out += label('= 6.8 ns', 392, 272, 15, success, 'start', 'font-weight="700"')
  out += label('— the clock must wait for the whole chain', 490, 272, 11, muted, 'start')
  out += label('T ≥ 6.8 ns → f ≤ 1/6.8 ns ≈ 147 MHz — one division after the sum', 150, 296, 11.5, muted, 'start')
  out += `<rect x="24" y="320" width="712" height="128" rx="12" fill="none" stroke="${muted}" stroke-width="1.2" stroke-dasharray="6 4"/>`
  out += label('the banked 200-vs-70 law of 7.2 — the honest reading', 40, 344, 12, ink, 'start', 'font-weight="600"')
  out += label('census witnesses, not datasheet constants — the structure is the law', 40, 360, 10, muted, 'start')
  out += label('ripple', 40, 385, 11, ink, 'start', 'font-weight="600"')
  out += `<rect x="110" y="372" width="560" height="18" rx="4" fill="${warn}" fill-opacity="0.18" stroke="${warn}" stroke-width="1.2"/>`
  out += label('≈ 200 ns — the bucket line: stage delays stack', 122, 385, 10.5, ink, 'start', halo)
  out += label('sync', 40, 415, 11, ink, 'start', 'font-weight="600"')
  out += `<rect x="110" y="402" width="196" height="18" rx="4" fill="${success}" fill-opacity="0.18" stroke="${success}" stroke-width="1.2"/>`
  out += label('≈ 70 ns — one shared edge: the slowest stage + wiring', 314, 415, 10.5, ink, 'start')
  out += label('speed is bought with the shared clock; simplicity with patience — price it with whatever constants you are handed', 40, 438, 10, muted, 'start')
  out += '</svg>'
  return out
}

function dld102ComplementSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const danger = '#dc2626'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const label = (t: string, x: number, y: number, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const bit = (t: string, x: number, y: number, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${mono}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const tri = (tx: number, ty: number, ang: number, fill: string): string => {
    const a = (ang * Math.PI) / 180
    const dx = Math.cos(a)
    const dy = Math.sin(a)
    const px = -dy
    const py = dx
    const x1 = tx - 9 * dx + 3.6 * px
    const y1 = ty - 9 * dy + 3.6 * py
    const x2 = tx - 9 * dx - 3.6 * px
    const y2 = ty - 9 * dy - 3.6 * py
    return `<path d="M ${tx.toFixed(1)} ${ty.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}"/>`
  }
  let out =
    '<svg viewBox="0 0 760 464" role="img" aria-label="The subtraction panel: on the left the negation ladder for 3 — 0011, invert to 1100, add one to reach 1101 — beside the two banked negation witnesses 0101 becoming 1011 and 1010 becoming 0110; on the right, the addition 0111 plus 1101 column by column with all four carries printed, the raw result (1)0100, the discarded carry crossed out in red, and the register answer 0100 = 4.">'
  out += label('Craft 4 — the subtraction panel: 7 − 3 on a four-bit register', 24, 32, 14, ink, 'start', 'font-weight="600"')
  out += label('subtraction rides the adder — negate, add, and let the smuggled 16 fall off the edge', 24, 54, 11.5, muted, 'start')
  out += `<line x1="312" y1="78" x2="312" y2="446" stroke="${muted}" stroke-width="1" stroke-dasharray="4 4"/>`
  out += `<rect x="40" y="92" width="250" height="34" rx="8" fill="none" stroke="${ink}" stroke-width="1.3"/>`
  out += bit('3 = 0011', 165, 114, 14, ink, 'middle', 'font-weight="600"')
  out += `<line x1="165" y1="126" x2="165" y2="146" stroke="${ink}" stroke-width="1.5"/>`
  out += tri(165, 148, 90, ink)
  out += label('invert every bit', 178, 140, 10, muted, 'start')
  out += `<rect x="40" y="152" width="250" height="34" rx="8" fill="${muted}" fill-opacity="0.06" stroke="${muted}" stroke-width="1.2"/>`
  out += bit('1100', 80, 174, 14, muted, 'middle', 'font-weight="600"')
  out += label("the 1's complement", 130, 174, 9.5, muted, 'start')
  out += `<line x1="165" y1="186" x2="165" y2="206" stroke="${ink}" stroke-width="1.5"/>`
  out += tri(165, 208, 90, ink)
  out += label('add one', 178, 200, 10, muted, 'start')
  out += `<rect x="40" y="212" width="250" height="36" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4"/>`
  out += bit('1101 = −3', 105, 235, 15, ink, 'middle', halo + ' font-weight="700"')
  out += label("the two's complement", 165, 235, 9.5, accent2, 'start', halo)
  out += label('the same craft on the banked nibbles', 24, 284, 12, ink, 'start', 'font-weight="600"')
  out += bit('0101', 40, 312, 13, ink, 'start', 'font-weight="600"')
  out += label('= +5', 80, 312, 9.5, muted, 'start')
  out += label('→', 122, 312, 12, muted, 'middle')
  out += bit('1010', 136, 312, 13, muted, 'start')
  out += label('→', 186, 312, 12, muted, 'middle')
  out += bit('1011 = −5', 200, 312, 13, ink, 'start', 'font-weight="700"')
  out += label('invert', 122, 326, 8.5, muted, 'middle')
  out += label('add 1', 186, 326, 8.5, muted, 'middle')
  out += bit('1010', 40, 350, 13, ink, 'start', 'font-weight="600"')
  out += label('= −6', 80, 350, 9.5, muted, 'start')
  out += label('→', 122, 350, 12, muted, 'middle')
  out += bit('0101', 136, 350, 13, muted, 'start')
  out += label('→', 186, 350, 12, muted, 'middle')
  out += bit('0110 = +6', 200, 350, 13, ink, 'start', 'font-weight="700"')
  out += label('invert', 122, 364, 8.5, muted, 'middle')
  out += label('add 1', 186, 364, 8.5, muted, 'middle')
  out += label('each pair sums to (1)0000, leaving 0000:', 24, 392, 10.5, muted, 'start')
  out += label('a number plus its negation is nothing but the carry', 24, 408, 10.5, muted, 'start')
  out += label('the complement of the complement walks home:', 24, 428, 10, muted, 'start')
  out += label('1011 → 0100 → 0101, and 0110 → 1001 → 1010', 24, 444, 10, muted, 'start')
  out += label('the flagship addition — every column carries', 336, 92, 12, ink, 'start', 'font-weight="600"')
  out += label('carries:', 336, 126, 10, muted, 'start')
  out += label('1', 552, 134, 11, muted, 'middle', halo)
  out += label('1', 516, 134, 11, muted, 'middle', halo)
  out += label('1', 480, 134, 11, muted, 'middle', halo)
  out += label('7 =', 340, 164, 12, ink, 'start')
  out += bit('0', 480, 164, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 516, 164, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 552, 164, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 588, 164, 19, ink, 'middle', 'font-weight="600"')
  out += label('+', 452, 194, 15, ink, 'middle', 'font-weight="700"')
  out += label('−3 =', 340, 194, 12, ink, 'start')
  out += bit('1', 480, 194, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 516, 194, 19, ink, 'middle', 'font-weight="600"')
  out += bit('0', 552, 194, 19, ink, 'middle', 'font-weight="600"')
  out += bit('1', 588, 194, 19, ink, 'middle', 'font-weight="600"')
  out += `<line x1="420" y1="204" x2="620" y2="204" stroke="${ink}" stroke-width="1.6"/>`
  out += bit('0', 480, 236, 19, ink, 'middle', 'font-weight="700"')
  out += bit('1', 516, 236, 19, ink, 'middle', 'font-weight="700"')
  out += bit('0', 552, 236, 19, ink, 'middle', 'font-weight="700"')
  out += bit('0', 588, 236, 19, ink, 'middle', 'font-weight="700"')
  out += `<rect x="428" y="218" width="40" height="28" rx="6" fill="${danger}" fill-opacity="0.08" stroke="${danger}" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += bit('(1)', 448, 238, 15, danger, 'middle', halo + ' font-weight="700"')
  out += `<line x1="433" y1="241" x2="463" y2="223" stroke="${danger}" stroke-width="2.2"/>`
  out += label('discarded — worth 16', 448, 262, 9.5, danger, 'middle', halo)
  out += `<rect x="428" y="276" width="220" height="30" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.4"/>`
  out += label('the register keeps 0100 = 4', 538, 296, 12.5, success, 'middle', halo + ' font-weight="700"')
  out += label('in five bits the sum is 10100 = 20 = 16 + 4 — the method added the 16', 336, 330, 10.5, muted, 'start')
  out += label('the 16 the complement smuggled in comes back off on the carry line', 336, 346, 10.5, muted, 'start')
  out += label('the register keeps 0100, which reads 4 — no subtractor ever ran', 336, 362, 10.5, ink, 'start')
  out += label('the range check first: four bits name −8..+7, so −3 and 4 both fit', 336, 392, 10, muted, 'start')
  out += label('the honest boundary: 1011 + 0110 = (1)0001 keeps its carry — that sum', 336, 410, 10, muted, 'start')
  out += label('earned its five bits; a smuggle is not an answer bit', 336, 428, 10, muted, 'start')
  out += '</svg>'
  return out
}

// ======================================================================
// SECTION 4 — Craft 3: timing analysis
// ======================================================================
export const blocks102b: Block[] = [
  { kind: 'heading', text: 'Craft 3 — timing analysis' },
  {
    kind: 'para',
    text: "The examiner owns a stopwatch, and this is the craft that pays for it. Every timing question in the subject is one sentence wearing different clothes: **when is the answer ready?** The tool is 7.2's delay arithmetic, and it fits in a line. A register-to-register path is ready only after every serial stage on it has resolved. And the receiving register still demands to be shown the answer early. So sum the delays of every stage the signal crosses. Add the setup time of the register that catches it. Set the total against the clock's period: $T \\ge t_{path}$, so the maximum clock frequency is $1/t_{path}$. That single inequality is the whole craft. Can you already guess which term gets forgotten? Everything else is bookkeeping — and honesty about where the numbers came from. That honesty is exactly where this craft's trap lives.",
  },
  {
    kind: 'para',
    text: "Before our own witness, the banked law — stated in chapter 7, restated on 10.1's map, and now due its honest reading. A ripple counter walks its carry from flip-flop to flip-flop like a bucket line. No shared clock edge on the stages. Gloriously simple wiring. But the delays stack — about 200 ns to settle in the census example. Its synchronous cousin clocks every flip-flop together, and it waits only for the slowest single stage plus the wiring — about 70 ns. So ripple is simpler to build; synchronous is faster to settle. That is the 200-vs-70 law. Now read it the honest way, because this book has never once sold you a romance. The two constants are census witnesses from one worked example of chapter 7 — not physical constants of counters everywhere. A different machine on a different technology prints different numbers. And an examiner who wants the craft will hand you fresh ones on purpose.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honest reading of 200-vs-70',
    text: "What generalizes is the structure of the trade, never the constants. Ripple's settle time grows with every added stage, because delays in series add — that is the bucket line's whole character. Synchronous settle time is set by the slowest single stage plus the wiring, because one shared edge carries every stage at once. Adding stages does not stack it higher. Speed is bought with a shared clock line and the logic to drive it. Simplicity is bought with patience. So quote the trade, price it with whatever constants you are handed, and never inherit a number that was not given to you. The book's 200 and 70 are witnesses to a shape. And the shape — stacked versus shared — is the law. In five-year-old words: one friend carries the buckets one by one, so more buckets mean more waiting. The other friend shouts one word to everyone at once, so one slow listener sets the speed.",
  },
  {
    kind: 'para',
    text: "Now our own worked witness, at gate scale — the same craft, one register apart instead of four flip-flops apart. A launching register feeds one inverter, whose delay is 1.2 ns. The inverter's output feeds a first 2-input AND stage at 2.4 ns. That output feeds a second 2-input AND stage at 2.4 ns. And the second AND's output arrives at the D input of a receiving register whose setup requirement is 0.8 ns. Four numbers, one chain. So the examiner's ask writes itself: what is the minimum clock period, and what is the maximum clock frequency this path permits? The figure prices the chain term by term. And the illustration makes you do the arithmetic once by hand, the way the paper will.",
  },
  {
    kind: 'figure',
    caption: "The timing ladder: the witness path priced term by term — inverter 1.2 ns, two serial 2-input AND stages at 2.4 ns each, and the receiving register's setup at 0.8 ns. The sum is 6.8 ns between the launch edge and the capture edge, so $T \\ge 6.8$ ns and $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz. Beneath: the banked 200-vs-70 ns law of 7.2 in its honest reading.",
    svg: dld102TimingLadderSvg(),
  },
  {
    kind: 'formula',
    name: 'The register-to-register path sum',
    latex: 't_{path} = t_{inv} + t_{AND_1} + t_{AND_2} + t_{setup} = 1.2 + 2.4 + 2.4 + 0.8 = 6.8\\ \\text{ns}',
    note: "Every term is serial — each stage's output is the next stage's input, so the delays add. The setup is the receiving register's price for a safe capture, not a gate delay. The clock must respect the whole sum: $T \\ge 6.8$ ns, hence $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz.",
  },
  {
    kind: 'example',
    title: 'Illustration 3. Price the witness path',
    steps: [
      "Take the path exactly as drawn: register $Q$ through an inverter at 1.2 ns, into a first 2-input AND at 2.4 ns, into a second 2-input AND at 2.4 ns. It all arrives at register $D$, whose setup is 0.8 ns.",
      "So, sum the combinational stages first: the inverter resolves at 1.2 ns. The first AND cannot settle before its input does, and it resolves at $1.2 + 2.4 = 3.6$ ns. The second AND resolves at $3.6 + 2.4 = 6.0$ ns. Six nanoseconds of gates.",
      "Now, add the register's demand: $D$ must see the settled answer 0.8 ns before its capturing edge. So that edge cannot come earlier than $6.0 + 0.8 = 6.8$ ns after the launch.",
      "Check for anything forgotten: all four terms are serial — no two stages overlap, because each feeds the next. The setup belongs on the path, because the register is part of the path. A fuller datasheet would add the launching register's clk-to-$Q$ delay. This census keeps four terms, and a paper that wants the fifth will hand you its number.",
      "Hence $T \\ge 6.8$ ns and $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz — one division, and that division is the arithmetic the examiner actually grades.",
    ],
  },
  {
    kind: 'derivation',
    title: 'Why the setup belongs in the sum',
    statement: "The 0.8 ns term is not a gate delay. It is the receiving register's price for a safe capture, and the path is not done until it is paid.",
    steps: [
      {
        label: 'Launch at the edge',
        formula: 't = 0: \\text{register } Q \\text{ launches}',
        explanation: "the clock edge fires the launching register. From this instant, the combinational chain owns the signal — 6.1's edge-triggering is what makes the instant a single, nameable point.",
      },
      {
        label: 'Resolve stage by stage',
        formula: '1.2 \\to 3.6 \\to 6.0\\ \\text{ns}',
        explanation: 'each stage resolves only after its input is stable: the inverter at 1.2 ns, the first AND at 3.6 ns, the second at 6.0 ns. It is 7.2\u2019s bucket line at gate scale.',
      },
      {
        label: 'Pay the setup',
        formula: '6.0 + 0.8 = 6.8\\ \\text{ns}',
        explanation: "the receiving register samples its D input at the capturing edge only if that input has been stable for 0.8 ns before it. So the earliest lawful capture sits 6.8 ns after launch.",
      },
    ],
    result: 'The minimum period is 6.8 ns — the combinational chain plus the register\u2019s price. The maximum frequency is about 147 MHz.',
  },
  {
    kind: 'table',
    caption: "The term ledger of the witness path — and what the careless sum prints when each term is dropped. Every dropped term is a machine that fails at an edge it was promised it could meet.",
    head: ['The term', 'Delay', 'Why it is serial', 'If you drop it, you print'],
    rows: [
      ['the inverter', '1.2 ns', "its output is the first AND's input — nothing starts until it resolves", '5.6 ns — a path that fails at the first edge'],
      ['the first AND (2-input)', '2.4 ns', "its output is the second AND's input", '4.4 ns ($1.2 + 2.4 + 0.8$) — half the logic vanished'],
      ['the second AND (2-input)', '2.4 ns', "its output is the register's D", '4.4 ns ($1.2 + 2.4 + 0.8$) — the answer arrives before it exists'],
      ['the register setup', '0.8 ns', 'the capture needs the answer stable before the edge', '6.0 ns ($1.2 + 2.4 + 2.4$) — the classic forgotten term'],
      ['the whole path', '6.8 ns', 'serial terms add, and the budget must cover them all', '$T \\ge 6.8$ ns, so $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The forgotten term and the parallel eyes',
    text: "The classic timing death is not misadding — it is a term that never reaches the paper. Setup is the favourite casualty. A path summed without its 0.8 ns prints 6.0 ns. A clock gets chosen off the wrong number. And the machine fails exactly at the edge it was supposed to meet — silently, once in every while. The mirror error is just as fatal: adding stages that run in parallel. Only the chain of stages that actually feed each other counts. Two ANDs fed from the same node and merged by an OR contribute one AND's delay. The slowest branch prices the path, not the sum of branches. The discipline never changes: draw the path as a chain, label every link with its delay, add the chain, then divide. 7.2's law prices the trade at counter scale. This ledger prices it at gate scale. And 9.3's timing report will price it per path, with a slack column beside it — the same arithmetic three times, and the machine does the last one for you.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Critical path',
        def: 'the slowest register-to-register chain in a machine — the one the clock must wait for. Every other path finishes early, and its margin is called slack.',
      },
      {
        term: 'Setup time',
        def: 'the stretch before the capturing edge for which a register\u2019s input must be stable. It is the last term of the path sum, the classic forgotten one, and the price of 6.1\u2019s edge-triggering.',
      },
      {
        term: 'Maximum clock frequency',
        def: 'the reciprocal of the critical path\u2019s period bound, $f \\le 1/t_{path}$ — for the census witness, $1/(6.8\\ \\text{ns}) \\approx 147$ MHz.',
      },
      {
        term: 'Ripple-versus-synchronous trade',
        def: 'the banked 200-vs-70 ns law of 7.2: stacked stage delays against one shared clock edge. The constants are census witnesses; the stacking-versus-sharing structure is the law.',
      },
    ],
  },
  {
    kind: 'para',
    text: "Three crafts banked — the map, the counter, the clock's arithmetic. The fourth is the fastest money in the subject. The examiner writes two binary words and a minus sign. Ninety seconds later, you should be writing a single nibble. It is also the oldest craft in the book — chapter 1 taught it before chapter 2 knew what a gate was. And it earns its place in the census because no later chapter ever repealed it: the ALU of 10.1's machine subtracts by this very method, every cycle of its life.",
  },
  // ======================================================================
  // SECTION 5 — Craft 4: number-system arithmetic
  // ======================================================================
  { kind: 'heading', text: 'Craft 4 — number-systems arithmetic' },
  {
    kind: 'para',
    text: "The tool is 1.3's complement method. Its law is one line: to negate an $n$-bit word, invert every bit and add one. To subtract, add the negation and let the carry fall off the register. In symbols, $A - B = A + \\overline{B} + 1$ on an $n$-bit register. Now the register's width is the whole secret. An $n$-bit word can name $2^n$ values, and two's complement spends them as $-2^{n-1}$ through $+2^{n-1} - 1$ — for four bits, $-8$ through $+7$. So subtraction needs no subtractor at all: 4.2's adder does the whole job. That is exactly why the ALU's heart on 10.1's data path is an adder and nothing else.",
  },
  {
    kind: 'formula',
    name: 'The complement method',
    latex: 'A - B \\;=\\; A + \\overline{B} + 1 \\pmod{2^n}',
    note: 'Negate by invert-plus-one, add, and discard the carry-out. On an $n$-bit register the discarded carry is worth $2^n$ — the amount the method smuggled in to turn subtraction into addition. For 4-bit words the smuggle is 16. In five-year-old words: the register is a clock face that wraps around — walking 16 steps lands you exactly where you started, so the extra 16 never shows.',
  },
  {
    kind: 'para',
    text: "Run the negation law twice on the banked nibbles before the flagship — the examiner's warm-up, and the census's own witnesses. To negate 0101: invert to 1010, add one, and 1011 is the answer. It reads $-5$, and it checks itself: $0101 + 1011 = (1)0000$ — a number plus its negation leaves nothing but the carry. To negate 1010: invert to 0101, add one, and 0110 is the answer. It reads $+6$, because 1010 was already the name of $-6$. Negating a negative hands back a positive, and the register never noticed. Both checks land on the same nothing. And the two witnesses pass through each other's front rooms — 0101's intermediate 1010 is the second witness's starting word. That symmetry is not a coincidence. It is the complement of the complement walking home.",
  },
  {
    kind: 'para',
    text: "Now the flagship: $7 - 3$ in 4-bit two's complement, every intermediate printed — because the examiner does not ask you to believe the method. The method shows its books. Negate the 3: it is 0011; inverted it is 1100; plus one it is 1101, which is $-3$'s lawful four-bit name. And the range check passes before anything moves ($-8 \\le -3 \\le +7$). Then add the operands: $0111 + 1101$. Column by column every position carries — 1 and 1 make 10; 1, 0 and 1 make 10; 1, 1 and 1 make 11; 0, 1 and 1 make 10. So the raw five-bit truth is $(1)0100$. But the register is four bits wide. The carry-out is worth sixteen, and sixteen is exactly what the method smuggled in — so discard it. The register reads 0100, which is 4. Seven minus three is four, and the machine never subtracted at all.",
  },
  {
    kind: 'figure',
    caption: "The subtraction panel: left, the negation ladder for 3 — 0011, invert to 1100, add one to reach 1101 — beside the two banked negation witnesses, 0101 → 1011 and 1010 → 0110. Each pair sums to (1)0000. Right, the flagship addition $0111 + 1101$ column by column with every carry printed, the raw result $(1)0100$, the discarded carry — worth $2^4 = 16$ — crossed out, and the register's answer 0100 = 4.",
    svg: dld102ComplementSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Run 7 − 3 with the books open',
    steps: [
      'Take the subtrahend first: $3 = 0011$ in four bits.',
      "So, negate it: invert to 1100 — that is the 1's complement, one step short — then add one: 1101. That is $-3$ in 4-bit two's complement. And the range check passes before anything moves: $-8 \\le -3 \\le +7$.",
      'Now, add: $0111 + 1101$, column by column from the right — $1+1$ carries, $1+0+1$ carries, $1+1+1$ carries, $0+1+1$ carries. Every column produces a carry, and the raw sum is $(1)0100$.',
      'Check the discard honestly: in full width the sum is $10100 = 20 = 16 + 4$. The method added 16 (the $2^4$ the complement smuggled in), so the 16 comes back off on the carry line, and the four-bit register keeps 0100.',
      'Hence $0100 = 4 = 7 - 3$, done entirely by an adder. That is the reason 4.2\u2019s adder sits at the ALU\u2019s heart, with 5.2\u2019s mux tree only choosing what feeds it.',
    ],
  },
  {
    kind: 'derivation',
    title: 'Why discarding the carry is lawful — and when it is not',
    statement: 'The discarded carry is not a trick. It is modular arithmetic. But it is lawful only when the method put it there.',
    steps: [
      {
        label: 'The smuggle',
        formula: '\\overline{B} + 1 = 2^n - B',
        explanation: 'inverting an $n$-bit word gives $2^n - 1 - B$, and adding one gives $2^n - B$. So adding the complement is adding $2^n$ in disguise — for four bits, 16.',
      },
      {
        label: 'The register counts mod 16',
        formula: 'A + (2^n - B) \\equiv A - B \\pmod{2^n}',
        explanation: 'an $n$-bit register cannot tell $A - B$ from $A - B + 2^n$. The extra $2^n$ rides the carry-out. Dropping it is not losing information — it is refusing to store a zero.',
      },
      {
        label: 'The honest boundary',
        formula: '1011 + 0110 = (1)0001',
        explanation: "chapter 7's serial-adder witness: as unsigned words, $1011 + 0110$ is seventeen, and the carry-out is the answer's fifth bit. There, keeping the carry is the duty, because the sum genuinely earned five bits. So discard the carry when the method smuggled it in; keep it when the arithmetic earned it.",
      },
    ],
    result: 'Discard the carry because it is $2^n$ and the register counts modulo $2^n$. Keep it when the true answer has $n+1$ bits. The range polices the rest: four bits name $-8$ through $+7$, and a landing outside that window is overflow — the one result the method cannot hide.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where complement marks die',
    text: "Two deaths account for nearly every lost mark in this craft, and both are bookkeeping slips rather than idea failures. Death one: stop at the 1's complement. Negate 3 as 1100, and the sum runs $0111 + 1100 = (1)0011$, which reads 3: you have computed $7 - 4$, because 1100 is minus four, not minus three. The missing +1 is the whole difference. Death two: keep the carry. Read $(1)0100$ as twenty, and you hand the examiner a five-bit answer to a four-bit question. Sixteen of those twenty is the smuggle coming home, not part of the result. So write the ritual as a fixed chain — invert, add one, add, discard — and the deaths cannot happen. In five-year-old words: do the steps in the same order every time, like socks before shoes, and the slips cannot sneak in. The ritual is the craft, and it runs in ninety seconds.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: "Two's complement",
        def: 'the $n$-bit naming that spends $2^n$ codes as $-2^{n-1}$ through $+2^{n-1} - 1$ — for four bits, −8 through +7. Negate by inverting and adding one.',
      },
      {
        term: "One's complement",
        def: 'inversion alone, $2^n - 1 - B$ — the intermediate stop, one step short of negation, and the census\u2019s favourite trap. 1100 is the 1\u2019s complement of 0011, worth −4, not −3.',
      },
      {
        term: 'Discarded carry',
        def: 'the carry-out worth $2^n$ that the complement method smuggled in. Dropping it on an $n$-bit register is bookkeeping, not loss — the 16 leaves the four-bit witness exactly as it entered.',
      },
      {
        term: 'Overflow',
        def: 'a result outside the width\u2019s range — four bits name −8 through +7 in two\u2019s complement, and a landing outside that window cannot be represented. The honest answer names it rather than hiding it.',
      },
    ],
  },
  {
    kind: 'para',
    text: "Four crafts are banked, and the census has one arm left — the modern one. There the paper stops handing you circuits and starts handing you descriptions. So the questions change too. They are not 'what does this gate do'. They are 'what does this sentence become, and what does the report say it cost?' The answer runs through the stations of 9.3, each with its verifier standing guard. The fifth craft closes the census. And the close assembles all five onto a single page you should be able to rebuild from memory.",
  },
]

// ==================== seat 102 — part-dld102-c.ts ====================

function dld102CensusTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const danger = '#dc2626'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const label = (t: string, x: number, y: number, size: number, fill: string, anchor: string, extra = ''): string =>
    `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${extra === '' ? '' : ' ' + extra}>${t}</text>`
  const rows = [
    {
      n: '1', col: accent, name: ['the map', 'method'], home: ['ch.3', '3.1–3.2'],
      flag: ['Σm(0, 2, 5, 7, 8, 10, 13, 15)', '→ B′D′ + BD', '→ F = B ⊙ D'],
      trap: ['trusting the Σ-list —', 'plot before you read'],
      drill: ['plot, group, read', '— five maps a day'],
    },
    {
      n: '2', col: success, name: ['counter', 'design'], home: ['ch.6', '6.4'],
      flag: ['mod-6 binary: spare pair', 'heals 110 → 111 → 000'],
      trap: ['ignoring the unused', 'states — they are yours'],
      drill: ['census every state,', 'decode the boundary'],
    },
    {
      n: '3', col: accent2, name: ['timing', 'analysis'], home: ['ch.7', '7.2'],
      flag: ['1.2 + 2.4 + 2.4 + 0.8 = 6.8 ns', 'T ≥ 6.8 ns → f ≤ ≈147 MHz'],
      trap: ['the forgotten term —', 'setup is on the path'],
      drill: ['sum the chain,', 'then ask what', 'you left out'],
    },
    {
      n: '4', col: warn, name: ['number', 'systems'], home: ['ch.1', '1.3'],
      flag: ['7 − 3: 0111 + 1101 = (1)0100', 'discard the 16 → 0100 = 4'],
      trap: ['the missing +1;', 'the kept carry'],
      drill: ['invert, add one,', 'add, drop the 16'],
    },
    {
      n: '5', col: danger, name: ['the modern', 'arm'], home: ['ch.9', '9.1–9.3'],
      flag: ['the accumulator in RTL —', '8 LUTs at depth 4'],
      trap: ['the station whose', 'verifier you cannot name'],
      drill: ['read the report', 'like a sentence'],
    },
  ]
  const ys = (y0: number, count: number): number[] =>
    count === 3 ? [y0 + 28, y0 + 44, y0 + 60] : [y0 + 36, y0 + 52]
  let out =
    '<svg viewBox="0 0 760 544" role="img" aria-label="The craft census table: five crafts — the map method from chapter 3, counter design from chapter 6, timing analysis from chapter 7, number-system arithmetic from chapter 1, and the modern arm from chapter 9 — each with its home lesson, its flagship, its trap and its drill.">'
  out += label('The craft census on one page — five crafts, five flagships, five home chapters', 24, 30, 13.5, ink, 'start', 'font-weight="600"')
  out += label('rebuild it from memory: the move, the home, the flagship, the trap, the drill', 24, 50, 11, muted, 'start')
  out += `<rect x="36" y="62" width="700" height="438" fill="none" stroke="${ink}" stroke-width="1.4"/>`
  out += `<rect x="36" y="62" width="700" height="28" fill="${muted}" fill-opacity="0.08"/>`
  out += label('the craft', 44, 80, 10.5, muted, 'start', 'font-weight="600"')
  out += label('home', 160, 80, 10.5, muted, 'start', 'font-weight="600"')
  out += label('the flagship', 216, 80, 10.5, muted, 'start', 'font-weight="600"')
  out += label('the trap — where marks die', 456, 80, 10.5, muted, 'start', 'font-weight="600"')
  out += label('the drill', 632, 80, 10.5, muted, 'start', 'font-weight="600"')
  for (const gx of [152, 208, 448, 624]) out += `<line x1="${gx}" y1="62" x2="${gx}" y2="500" stroke="${muted}" stroke-width="0.9"/>`
  for (const gy of [90, 172, 254, 336, 418]) out += `<line x1="36" y1="${gy}" x2="736" y2="${gy}" stroke="${muted}" stroke-width="0.9"/>`
  rows.forEach((R, i) => {
    const y0 = 90 + i * 82
    out += `<rect x="36" y="${y0 + 6}" width="5" height="70" rx="2" fill="${R.col}"/>`
    out += `<circle cx="58" cy="${y0 + 41}" r="11" fill="${R.col}" fill-opacity="0.15" stroke="${R.col}" stroke-width="1.3"/>`
    out += label(R.n, 58, y0 + 45, 11.5, ink, 'middle', halo + ' font-weight="700"')
    R.name.forEach((t, j) => out += label(t, 72, y0 + 36 + j * 16, 11, ink, 'start', 'font-weight="600"'))
    out += label(R.home[0], 160, y0 + 36, 10.5, muted, 'start', 'font-weight="600"')
    out += label(R.home[1], 160, y0 + 52, 9.5, muted, 'start')
    R.flag.forEach((t, j) => out += label(t, 216, ys(y0, R.flag.length)[j], 10.5, ink, 'start', 'font-weight="600"'))
    R.trap.forEach((t, j) => out += label(t, 456, ys(y0, R.trap.length)[j], 10, muted, 'start'))
    R.drill.forEach((t, j) => out += label(t, 632, ys(y0, R.drill.length)[j], 10, ink, 'start'))
  })
  out += label('the exam is the map of 10.1 asked as arithmetic — five moves, and every number above is a witness you can rebuild', 24, 524, 10.5, muted, 'start')
  out += '</svg>'
  return out
}

// ======================================================================
// SECTION 6 — Craft 5: the modern arm
// ======================================================================
export const blocks102c: Block[] = [
  { kind: 'heading', text: 'Craft 5 — the modern arm' },
  {
    kind: 'para',
    text: "The fifth craft is the youngest, and the most honest about what it is: reading, not building. It is like reading a recipe card instead of mixing the batter yourself. Chapter 9's claim was that the modern arc stores the layers rather than replacing them. RTL stores 7.4's transfers. The LUT stores 3.1's map. The synthesis flow stores 4.1's discipline. And the examiner's modern questions cash that storage in exactly two shapes. Shape one: a small RTL excerpt, and a question about its behaviour or its checking — which station of 9.3's flow catches a planted fault, and what the verifier there reports. Shape two: a cost question — what the description costs the fabric, in LUTs and in depth of logic. Neither shape is trivia. The first is 6.2's analysis discipline run on a language instead of a schematic. The second is 9.2's LUT law doing arithmetic. Both are below, and the flagship is the smallest honest machine there is.",
  },
  {
    kind: 'algorithm',
    title: 'The flagship excerpt — a 4-bit accumulator in the RTL of 9.1',
    lines: [
      { code: 'always @(posedge clk) begin', note: "the clocked register of 7.1 wearing 9.1's syntax — one edge, one transfer" },
      { code: "  if (rst) q <= 4'b0000;", note: "the forced reset — 6.1's direct inputs, spoken as a sentence" },
      { code: '  else     q <= q + d;', note: '7.4\u2019s ACC ← ACC + MDR grown into a language — a 4-bit adder rides inside' },
      { code: 'end', note: 'four bits of state, one behavioural sentence — the whole machine' },
    ],
    note: 'Read it as the census taught you: a register (7.1), a reset (6.1), a transfer (7.4) and an adder (4.2). Four chapters in four lines — that is the entire sales pitch of RTL.',
  },
  {
    kind: 'para',
    text: "Push the excerpt through the stations of 9.3 and name the verifier at every one — that is the modern arm's first drill. The description arrives and is elaborated and linted. The **linter** is the first verifier, and it catches what a machine cannot be: a width mismatch, a 5-bit $d$ feeding a 4-bit $q$; a missing reset; a dangling net. Synthesis maps the behaviour onto LUTs — the grouping law of 3.2 running inside the tool. The **synthesis report** is the second verifier, counting what the description cost: for this excerpt, 8 LUTs at depth 4. Place and route give the netlist a physical home on 9.2's fabric, and the **router** is the third verifier, reporting congestion and any wire it could not close. Timing closure is the station with teeth. The **static timing analyzer** totals every register-to-register path against the clock budget — craft 3's sum, priced per path, with a slack column beside it. And the bitstream finally faces the **testbench**, the fifth verifier. It is 4.1's step six with a clock generator attached: drive the inputs, compare against the table the spec began from, report every disagreement by name.",
  },
  {
    kind: 'table',
    caption: 'The stations of the synthesis flow (9.3) and the verifier standing guard at each — the modern arm\u2019s first drill is to name all five without looking.',
    head: ['Station of the flow', 'What happens there', 'The named verifier'],
    rows: [
      ['elaborate and lint', 'the description is checked to be a machine at all', 'the linter — catches the 5-bit d against the 4-bit q before synthesis begins'],
      ['synthesize to LUTs', "the grouping law of 3.2 runs inside the tool", 'the synthesis report — counts the cost: 8 LUTs at depth 4 for the excerpt'],
      ['place and route', 'the netlist takes physical cells and wires on the fabric', 'the router — reports congestion and the wires it could not close'],
      ['timing closure', 'every register-to-register path is totalled against the budget', 'the static timing analyzer — the 1.2 + 2.4 + 2.4 + 0.8 pattern, with slack'],
      ['bitstream and verify', 'the description becomes configuration and faces its table', 'the testbench — 4.1\u2019s step six, automated: drive, compare, report'],
    ],
  },
  {
    kind: 'para',
    text: "Now the cost arithmetic — the census's second modern shape, and pure 9.2 law. The excerpt's adder is 4.2's full adder, four slices, one per bit. Each slice computes a sum $A \\oplus B \\oplus C_{in}$ and a carry $AB + C_{in}(A \\oplus B)$ — two separate functions, each of exactly three variables. A 3-input function is a $2^3 = 8$-row truth table. And 9.2's LUT law stores any $n$-input function as $2^n$ addressed bits — so a slice costs one LUT for its sum and one LUT for its carry. Four slices times two LUTs is eight LUTs: the pinned census. Then the depth. The carry out of bit 0 feeds bit 1, whose carry feeds bit 2, whose carry feeds bit 3. The carry walks the adder the way 7.2's bucket line walks its stages. So the logic runs four deep. That is the honest arithmetic inside the report line '8 LUTs at depth 4': a drawing-priced full adder, memory-priced as fabric cells, chained in the ripple's own shape.",
  },
  {
    kind: 'example',
    title: 'Illustration 5. Price the adder in LUTs',
    steps: [
      'Take the adder inside the transfer $q \\leftarrow q + d$: four full-adder slices of 4.2, one per bit position.',
      "So, price one slice: its sum and its carry are each a function of three variables — $A$, $B$ and $C_{in}$ — an 8-row table apiece; the LUT law stores each table as one LUT's worth of addressed bits, so a slice costs $1 + 1 = 2$ LUTs.",
      'Now, count the machine: $4 \\times 2 = 8$ LUTs — the synthesis report\u2019s own census for this excerpt.',
      'Check the depth: the carry chain wires slice to slice, so the last sum waits on all four carry stages — depth 4. That is the 200-vs-70 structure at cell scale, and the fabric\u2019s dedicated carry chain is the tool\u2019s own answer to it.',
      "Hence the report reads '8 LUTs, depth 4' — and you can read it like a sentence: four slices, two functions each, chained once per bit.",
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two ledgers for one adder',
    text: "Count the same adder in the two ledgers the book owns. In 2.4's gate census the slice is five gates — two XOR, two AND, one OR — so four slices are twenty gates: the drawing's price. In 9.2's fabric census the slice is two LUTs — a sum LUT and a carry LUT, one memory each — so four slices are eight LUTs: the fabric's price. Neither ledger is wrong; they price different things, and the modern arm's questions are always asked in the fabric's currency. In five-year-old words: it is the same toy counted two ways — by its bricks, or by its price tag — and the test asks for the price tag. The census echo of 10.1 says the same thing one level up: the $2^3$ rows a slice stores are the same rows craft 1's map lays out as cells. When the examiner says LUTs, do not answer in gates.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'RTL',
        def: 'register-transfer level — the language of 9.1: a machine described as registers and the transfers between them. It is 7.4\u2019s notation with syntax and a checker.',
      },
      {
        term: 'Synthesis report',
        def: 'the flow\u2019s cost ledger — what the description became. For the census excerpt it prints 8 LUTs at depth 4.',
      },
      {
        term: 'Static timing analysis',
        def: 'the timing-closure verifier: every register-to-register path totalled against the clock budget, with a slack column. It is craft 3\u2019s sum, priced per path by machine.',
      },
      {
        term: 'LUT depth',
        def: 'the longest chain of lookups a signal crosses — 4 for a ripple-carry adder, because the carry walks slice to slice.',
      },
    ],
  },
  {
    kind: 'para',
    text: "That is the census complete: five crafts, five tools, five flagships, five traps. And now the promise of the opening has to be kept on one page.",
  },
  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close — the census on one page' },
  {
    kind: 'para',
    text: "Here is the page. Five rows: the craft, its home, its flagship, its trap, its drill. Say them out loud — craft, home, flagship, trap, drill — they are short on purpose. The rows are short because the work behind them was long: each flagship took a full section above, and each trap was priced honestly. So rebuild the table from memory on any examination morning. Not the flagships' numbers by rote, since the numbers are ours and the examiner will hand you different ones. The five moves themselves: which tool, which walk, which ledger, which trap. A census you can rebuild is a census you own. A census you can only recognise is a census that fails you under a clock.",
  },
  {
    kind: 'figure',
    caption: 'The census on one page: five crafts — the map method, counter design, timing analysis, number-systems arithmetic and the modern arm — each with its home chapter, its flagship, its trap and its drill. Five crafts, five flagships, five home chapters. Every settable numerical in the subject is one of these five moves.',
    svg: dld102CensusTableSvg(),
  },
  {
    kind: 'para',
    text: "And the advice, honestly, because the census would be a fraud if it hid this: **the exam is the map of 10.1 asked as arithmetic.** Look at the five rows and see the layers. Craft 1 is layer 3's map. Craft 2 is layer 5's design walk. Craft 3 is layer 5's price in time. Craft 4 is layer 1's arithmetic. Craft 5 is layer 7's stored craft. Nothing in the census lives outside the map, and nothing in the map is missing from the census. Chapter 8's clockless edge appears inside the crafts as the honesty about glitches that makes craft 3 necessary. And chapters 2, 4 and 5 appear as the tools the crafts reach for mid-move. That is why studying the map as a list of ideas is not enough — and studying the flagships as recipes is not enough either. The exam asks the layers as arithmetic. So the honest preparation is to run each layer's tool as a move. Five moves. That is the whole genre, and the census claims nothing smaller.",
  },
  {
    kind: 'para',
    text: "One lesson remains in the book, and it is the reason the census had to come first. Lesson 10.3 walks through the door: one machine, assembled — the data path of 10.1's figure made live, a control unit sequencing its transfers. Every layer of the map is visible somewhere in its wiring. To read that machine you will need all five crafts at once. Its next-state logic is minimised by craft 1's map. Its counter is craft 2's walk. Its cycle time is craft 3's sum. Its ALU subtracts by craft 4's method. And its description — because the doorstep machine exists in RTL too — is craft 5's read. The census was not a detour before the machine. It was the packing list.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: five repeat marks, one method',
    text: "The Digital Logic section of the GATE paper draws from the same five crafts this lesson banked. The repeat marks are the census's own flagships: the K-map minimisation whose answer collapses to a gate name (craft 1); the counter with an unused-state audit (craft 2); the path sum with its setup term and the $1/t_{path}$ division (craft 3); the complement subtraction with its discarded carry (craft 4); and the modern arm's LUT count and station-verifier questions (craft 5). The examiner's traps are the census's traps: the un-plotted Σ-list, the unaudited spare pair, the forgotten 0.8 ns, the missing +1, the kept carry, the station whose verifier you cannot name. So study the traps as hard as the moves. Can you name each trap before the paper does? Knowing where marks die is half the speed. The other half is the drill column of the table above.",
  },
  // ======================================================================
  // QUIZ — pinned key [0, 4, 1, 3, 0]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The flagship map of Craft 1 carries $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$. What does the function collapse to, and why?',
        options: [
          "Two quads — the wrapped corners $B'D'$ and the centre block $BD$ — so $F = B \\odot D$: the XNOR, 1 exactly when B and D agree.",
          'A single octet — all eight ones form one group, so $F = 1$ constantly, the whole sheet covered.',
          'Four pairs, each worth a three-literal term — the ones are scattered, so no quad exists on the sheet.',
          "Two quads, but they read $A'C'$ and $AC$, so the collapse is $F = A \\odot C$.",
          'No group larger than a pair exists, because corner cells are not adjacent on the folded sheet.',
        ],
        answer: 0,
        explain: "Correct — the eight ones plot into exactly two four-cell groups. The four corners $m0, m2, m8, m10$ all have $B = 0$ and $D = 0$; 3.1's wrap law collects them into the quad $B'D'$. And the centre block $m5, m7, m13, m15$ all have $B = 1$ and $D = 1$, worth $BD$. Each quad eliminates two variables, both quads kill $A$ and $C$, and the sum $B'D' + BD$ fires exactly when $B$ and $D$ agree. That is the XNOR, $F = B \\odot D$. Option 1 is refuted by any zero: $m1$ is 0, so the constant 1 is not a cover of this function. Option 2 half-remembers the wrap law and then denies it. The four corners are adjacent on the folded sheet, and the centre block is a plain quad — two quads exist. Option 3 prices the right grouping with the wrong variables. The corners share $B = 0$ and $D = 0$, not $A$ and $C$, and the centre block has both $A$ values in it. Option 4 denies the wrap law outright, so it misses the corner quad. The ones are scattered on the unfolded page, never on the folded one.",
      },
      {
        q: 'In the binary mod-6 flagship of Craft 2 — states 000 through 101 on three JK flip-flops — what do the two unused codes 110 and 111 do under the finished excitation equations?',
        options: [
          'They are stuck: 110 ↔ 111 forever, and only a forced reset can break the loop — the Johnson counter\u2019s own defect.',
          'Both fall straight back to 000 in one clock, because the design wires an explicit reset detector for the spare pair.',
          '110 walks home to 000 in one pulse, while 111 is unreachable and can be ignored without an audit.',
          'The pair re-enters the ring at 001, skipping 000 — the count resumes mid-ring and the phase order is lost.',
          '110 → 111 → 000: the equations themselves heal the spare pair back into the ring within two pulses, with no extra gates.',
        ],
        answer: 4,
        explain: "Correct — run 6.2's analysis on the finished equations. At 110 (with $B = 1, C = 0$), $J_A = BC = 0$ and $K_A = C = 0$, so A holds. B holds the same way ($J_B = A'C = 0$, $K_B = C = 0$). And $J_C = C' = 1$ with $K_C = C = 0$ sets C — giving 111. At 111, $J_A = BC = 1$ and $K_A = C = 1$ toggle A to 0, while $K_B = K_C = 1$ with $J_B = J_C = 0$ reset B and C. That gives 000 — the ring's home — and the count resumes. The binary code bought self-correction for free. Option 0 imports the ch.7 Johnson cousin's defect: the shift-code counter's spare pair 010 ↔ 101 is the stuck one — same N, different code, different trap. Option 1 pays for a guard the design does not need — though the honest contrast is that the Johnson variant genuinely does need the forced reset. Option 2 is half a walk and no audit. 110 goes to 111 first, not 000. And 'unreachable' is exactly the assumption the unused-state audit exists to kill — a power-up glitch can land anywhere. Option 3 invents a destination. Nothing in the equations sends the pair to 001, and a machine that resumed at 001 would carry a phase it cannot account for.",
      },
      {
        q: 'A register-to-register path runs through one inverter (1.2 ns), two serial 2-input AND stages (2.4 ns each) and arrives at a register whose setup is 0.8 ns. What does the path cost, and what clock does it permit?',
        options: [
          '6.0 ns — the three gate delays sum, the setup is the register\u2019s business, so $f \\le 1/(6.0\\ \\text{ns}) \\approx 167$ MHz.',
          '6.8 ns — all four serial terms, $1.2 + 2.4 + 2.4 + 0.8$, so $T \\ge 6.8$ ns and $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz.',
          '4.4 ns — the two ANDs run in parallel, so only one 2.4 ns counts: $1.2 + 2.4 + 0.8$, and $f \\le 1/(4.4\\ \\text{ns}) \\approx 227$ MHz.',
          '5.6 ns — the inverter merges into the first AND in this family, leaving $2.4 + 2.4 + 0.8$ to sum.',
          '7.2 ns — the setup counts twice because both ends of the path hold registers: the four terms plus 0.8 again.',
        ],
        answer: 1,
        explain: "Correct — every term on the chain is serial, because each stage's output is the next stage's input. And the setup is the receiving register's price for a safe capture. So $t_{path} = 1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns; the period must cover the whole sum, $T \\ge 6.8$ ns, and the frequency is its reciprocal, $1/(6.8\\ \\text{ns}) \\approx 147$ MHz — the census's own witness. Option 0 is the classic forgotten term: a path summed without its setup fails exactly at the edge it was promised — the trap Craft 3 named first. Option 2 is the parallel-eyes error. These ANDs are drawn in series, each feeding the next; only stages fed from the same node count once, and these do not. Option 3 dissolves a stage that exists. The inverter's 1.2 ns buys the first AND a stable input, and no family merges the two delays for free. Option 4 double-charges the setup. One receiving register, one setup term. A launching register would contribute a clk-to-Q delay if the paper handed its number — but that is a different term, not the setup twice.",
      },
      {
        q: 'Run $7 - 3$ in 4-bit two\u2019s complement. What is the negation of 3, and what does the subtraction print?',
        options: [
          '−3 is 1100, and $0111 + 1100 = (1)0011$, so the answer is 0011 = 3.',
          '−3 is 1011, and $0111 + 1011 = (1)0010$, so the answer is 0010 = 2.',
          '−3 is 1101, and the answer is $(1)0100 = 20$ — the carry belongs in the result.',
          '−3 is 1101, and $0111 + 1101 = (1)0100$ with the carry discarded: 0100 = 4.',
          '−3 cannot be named in 4 bits — the range is −7 to +7, so the subtraction needs 5 bits.',
        ],
        answer: 3,
        explain: "Correct — the ritual runs: 3 is 0011; inverted, 1100; plus one, 1101. That is −3's lawful four-bit name, and the range check passes first ($-8 \\le -3 \\le +7$). Then $0111 + 1101 = (1)0100$ with every column carrying. The carry-out is worth $2^4 = 16$ — exactly what the method smuggled in — so it falls off the four-bit register, and the register keeps 0100 = 4 = 7 − 3. Option 0 stops one step short. 1100 is the 1's complement, which is really −4, so the sum computes $7 - 4 = 3$. The missing +1 is where complement marks die. Option 1 negates the wrong word: 1011 is the two's complement of 0101, the banked witness, and using it computes $7 - 5 = 2$. Option 2 keeps the smuggle. 20 is true in five bits. But the register is four wide and the question is four-bit — sixteen of the twenty is the method's own 16 coming home, not part of the answer. Option 4 misstates the range: four bits name −8 through +7 in two's complement, so −3 lives comfortably — and so does the result, 4.",
      },
      {
        q: "The 4-bit accumulator excerpt is pushed through the stations of 9.3's flow. What does the synthesis report count, and what does the timing report check?",
        options: [
          '8 LUTs at depth 4 — four adder slices, a sum LUT and a carry LUT each — and every register-to-register path totalled against the clock budget, the 1.2 + 2.4 + 2.4 + 0.8 pattern with a slack column.',
          '4 LUTs at depth 1 — one LUT per bit, all resolving together — with timing checked only after the bitstream loads, by the testbench.',
          '16 LUTs at depth 2 — the $2^4$ truth table stored whole — and timing closure waived for adders, because the carry chain is dedicated.',
          '1 LUT — the accumulator is a single memory read by a 4-bit address — and the flow has no timing station at all.',
          'The report counts flip-flops only — the LUT census belongs to 9.2\u2019s ladder, and the flow\u2019s only verifier is the lint at the front.',
        ],
        answer: 0,
        explain: "Correct — the adder inside the transfer is four full-adder slices of 4.2, and each slice's sum and carry are separate 3-input functions — 8-row tables. So the LUT law stores each as one LUT: $4 \\times 2 = 8$ LUTs, with the carry walking slice to slice for depth 4. The timing station's verifier is the static timing analyzer. It totals each register-to-register path exactly as Craft 3 did by hand — the 1.2 + 2.4 + 2.4 + 0.8 pattern — and prints a slack column beside it. Option 1 undercounts twice: a slice computes two functions, not one, and depth 1 would mean the carries resolve instantly, which the ripple's own structure forbids. Option 2 confuses the ledgers. $2^4 = 16$ is the stored bits of a four-input function's LUT, or the cells of Craft 1's map. The adder is not one 4-input function but eight 3-input ones. Option 3 asks one LUT to read a table far wider than its address pins, and then deletes the one station that gives the flow its teeth. Option 4 hands the report the wrong noun. The synthesis report's whole job is the resource census — LUTs first. And every one of the five stations has its own named verifier, not just the lint at the front.",
      },
    ],
  },
  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Group the flagship from the list: given $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$, plot the ones on the sixteen-cell sheet. Name both quads together with the variables each eliminates, and state the collapse.',
            solution: [
              'Take the sheet: rows $AB$ and columns $CD$ in Gray order 00, 01, 11, 10. Sixteen cells, and neighbours (including wrapped ones) differ in exactly one variable.',
              'So, plot the eight ones: the four corners $m0, m2, m8, m10$ and the centre four $m5, m7, m13, m15$.',
              "Now, group: the corners form one quad by the wrap law — left edge meets right, top meets bottom. All four have $B = 0$, $D = 0$, worth $B'D'$. The centre four all have $B = 1$, $D = 1$, worth $BD$. Each quad eliminates $g = 2$ variables, and both kill $A$ and $C$.",
              'Check the cover: $4 + 4 = 8$ cells gathered, no zero touched, and neither quad can grow.',
              'Hence $F = B\u2032D\u2032 + BD$, which fires exactly when $B$ and $D$ agree — the collapse $F = B \\odot D$.',
            ],
            answer: 'Two quads — the wrapped corners $B\u2032D\u2032$ and the centre block $BD$, each eliminating A and C — collapsing to $F = B \\odot D$.',
          },
          {
            q: 'Negate the two banked nibbles with every intermediate printed. Form the two\u2019s complement of 0101 and of 1010 in four bits, and prove each answer by addition.',
            solution: [
              'Take 0101: invert every bit for 1010 — the 1\u2019s complement, one step short — then add one for 1011.',
              'So, check by addition: $0101 + 1011 = (1)0000$ — discarding the carry leaves 0000, because a number plus its negation is nothing.',
              'Now, take 1010: invert for 0101, add one for 0110.',
              'Check again: $1010 + 0110 = (1)0000$ — the same witness, the same nothing.',
              'Hence both negations hold, and read the symmetry: 1011 names −5, while 0110 names +6 — because 1010 was already −6 to begin with, so negating it hands back a positive. Each witness passes through the other\u2019s front room: 0101\u2019s intermediate 1010 is the second witness\u2019s starting word.',
            ],
            answer: 'The two\u2019s complement of 0101 is 1011 (−5); of 1010 it is 0110 (+6, since 1010 names −6); each pair sums to (1)0000, leaving 0000 on the four-bit register.',
          },
          {
            q: 'Run $7 - 3$ in 4-bit two\u2019s complement with the books open. Print the negation of 3, the column-by-column addition with its carries, and the discarded carry named for what it is worth.',
            solution: [
              'Take the subtrahend: $3 = 0011$ in four bits.',
              'So, negate: invert to 1100, add one to reach 1101 — that is −3, and the range check passes before anything moves: $-8 \\le -3 \\le +7$.',
              'Now, add: $0111 + 1101$, column by column from the right — $1+1$ carries, $1+0+1$ carries, $1+1+1$ carries, $0+1+1$ carries. Every column produces a carry, and the raw sum is $(1)0100$.',
              'Check the discard: in five bits the sum is $10100 = 20 = 16 + 4$; the method smuggled in $2^4 = 16$, so 16 rides the carry-out and falls off the four-bit register.',
              'Hence the register keeps 0100, which reads 4 — and the machine never subtracted: an adder did all the work.',
            ],
            answer: '−3 = 1101; $0111 + 1101 = (1)0100$; the discarded carry is worth 16; the answer is 0100 = 4.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the witness path twice — as drawn (inverter 1.2 ns, two serial 2-input AND stages at 2.4 ns each, setup 0.8 ns) and with the second AND stage removed. Give each path sum, each period bound and each maximum frequency. Then name the total the careless sum prints when the setup is forgotten, and the size of the failure it hides.',
            solution: [
              'Take the path as drawn: all four terms are serial, so $t_{path} = 1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns.',
              'So, the bound: $T \\ge 6.8$ ns, and $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz — one division after the sum.',
              'Now, remove the second AND: the chain is inverter, one AND, setup — $1.2 + 2.4 + 0.8 = 4.4$ ns, so $T \\ge 4.4$ ns and $f \\le 1/(4.4\\ \\text{ns}) \\approx 227$ MHz.',
              'Check the careless sum: dropping the setup prints 6.0 ns ($1.2 + 2.4 + 2.4$). A clock chosen off that number is too fast for the true edge by exactly 0.8 ns — which is the failure the forgotten term hides.',
              'Hence the ledger discipline: draw the chain, label every link, add the chain, then divide — the forgotten term is the whole margin of the question.',
            ],
            answer: 'As drawn: 6.8 ns, $T \\ge 6.8$ ns, $f \\le \\approx 147$ MHz; without the second AND: 4.4 ns, $f \\le \\approx 227$ MHz; the setup-less sum prints 6.0 ns and hides a failure of exactly 0.8 ns.',
          },
          {
            q: 'Audit the mod-6 flagship from the equations, not the diagram. With $J_A = BC$, $K_A = C$, $J_B = A\u2032C$, $K_B = C$, $J_C = C\u2032$ and $K_C = C$, walk the machine out of the spare word 110, and prove exactly where it heals.',
            solution: [
              'Take the spare word 110: $A = 1$, $B = 1$, $C = 0$.',
              'So, evaluate at 110: $J_A = BC = 0$ with $K_A = C = 0$ — A holds; $J_B = A\u2032C = 0$ with $K_B = 0$ — B holds; $J_C = C\u2032 = 1$ with $K_C = C = 0$ — C sets. The word becomes 111.',
              'Now, evaluate at 111: $J_A = BC = 1$ and $K_A = C = 1$ — A toggles to 0; $J_B = A\u2032C = 0$ and $K_B = 1$ — B resets; $J_C = C\u2032 = 0$ and $K_C = 1$ — C resets. The word becomes 000.',
              'Check: 000 is the ring\u2019s home — the next pulse walks 001, and the count resumes with no extra gate ever wired.',
              'Hence the design is self-correcting — 110 → 111 → 000 — and the unused-state audit that 6.4 demands is closed by the same equations that build the count. The Johnson cousin in shift code is the one whose spare pair 010 ↔ 101 is stuck and needs the forced reset: same N, different code, different trap.',
            ],
            answer: '110 → 111 → 000 → 001: the spare pair heals in two pulses through the equations alone — self-correcting, no forced reset needed.',
            figures: [
              {
                caption: 'The mod-6 state ring with the healing arc drawn: the six used states, the spare pair 110 and 111 marked. The 110 → 111 → 000 walk returns a lost counter home in two pulses.',
                svg: dld102Mod6RingSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Read the accumulator excerpt through the stations: name the station whose verifier catches each planted fault — (a) a 5-bit $d$ feeds the 4-bit $q$; (b) the $q$-to-$q$ path totals 6.8 ns against a 6.0 ns budget; (c) the adder\u2019s outputs disagree with the spec table on two rows. State what each verifier reports.',
            solution: [
              'Take fault (a): a width mismatch is a property of the description, not the physics. The linter at elaborate-and-lint catches it before synthesis begins, reporting the mismatched widths by name.',
              'So, fault (b): a path against a budget is timing\u2019s own question. The static timing analyzer at timing closure totals $1.2 + 2.4 + 2.4 + 0.8 = 6.8$ ns against the 6.0 ns budget, and prints slack $6.0 - 6.8 = -0.8$ ns: a violation.',
              'Now, fault (c): wrong outputs against the spec is 4.1\u2019s step six. The testbench drives the inputs, compares against the table the spec began from, and reports the two disagreeing rows.',
              'Check the division of labour: the lint checks the description is a machine. Timing checks the machine is fast enough. The bench checks it is the right machine. Three different questions, three named verifiers — and no station may do another\u2019s work.',
              'Hence the craft: when the examiner names a fault, name the station whose verifier owns it — the flow is a chain of guards, and every guard has a jurisdiction.',
            ],
            answer: '(a) elaborate and lint — the linter reports the width mismatch; (b) timing closure — the static timing analyzer reports slack −0.8 ns (6.8 ns path against the 6.0 ns budget); (c) verification — the testbench reports the two failing rows.',
          },
          {
            q: 'Run the full census on the 4-bit accumulator: (a) show why the synthesis report prints 8 LUTs at depth 4; (b) say what the depth-4 chain has to do with the 200-vs-70 law; (c) give the maximum clock frequency if the critical path is the 6.8 ns witness; (d) state what the timing report prints when the budget tightens to 6.0 ns, and what the designer must then do.',
            solution: [
              'Take the adder inside the transfer: four full-adder slices of 4.2, each computing sum and carry as 3-input functions — 8-row tables apiece — so the LUT law stores each as one LUT: $4 \\times 2 = 8$ LUTs.',
              'So, the depth: the carry out of bit 0 feeds bit 1, and so on up the adder — the carry crosses four chained slices, so the logic runs four deep: depth 4.',
              'Now, the law: the chained carry is the ripple\u2019s structure at cell scale — delays in series add. That is why 7.2\u2019s ripple settles in stacks (≈200 ns in the census witness) while the shared-edge design waits only for the slowest single stage (≈70 ns). The fabric\u2019s dedicated carry chain is the tool\u2019s own answer to the very same stacking.',
              'Check the frequency: $T \\ge 6.8$ ns, so $f \\le 1/(6.8\\ \\text{ns}) \\approx 147$ MHz — craft 3\u2019s division, printed by a machine this time.',
              'Hence the tightened budget: the analyzer prints slack $6.0 - 6.8 = -0.8$ ns — a failing path. The design must either shrink the path or slow the clock; the report does not negotiate.',
            ],
            answer: '(a) 4 slices × 2 LUTs (sum + carry, each an 8-row 3-input table) = 8 LUTs; (b) the carry chain stacks stage on stage — the ripple\u2019s structure priced at cell scale; (c) $f \\le \\approx 147$ MHz; (d) slack −0.8 ns — the path fails closure, so shrink the path or slow the clock.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 10.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson102: Lesson = {
  id: 'dld-the-craft-census',
  number: '10.2',
  title: 'The Craft Census',
  concepts: ['five crafts, five flagships: the map method, counter design, timing analysis, number-system arithmetic, the modern arm', 'the flagship minimisation: two 4-cell groups, the wrapping group, the XNOR punchline', 'the mod-6 census: 6 states, 3 flip-flops, the unused pair', 'the 200-vs-70 ns law and the worked 6.8 ns witness', 'the complement flagship with the discarded carry', 'the 8-LUT 4-bit adder at depth 4', 'the census table: each craft mapped to its home chapter and its drill'],
  objectives: ['minimise a 4-variable function on the map, group by powers of two, and read the wrap law honestly', 'build a mod-6 counter’s excitation table, then audit the unused pair with the equations', 'price a register-to-register path — add the gate delays, then add the setup', 'subtract in 2’s complement and explain, in plain words, why the carry is discarded', 'route a small RTL excerpt through the synthesis flow’s stations, naming each verifier', 'carry the census in your head as the exam’s numerical register'],
  prerequisites: ['dld-the-map-from-axioms-to-data-paths', 'dld-counter-design-procedure', 'dld-synthesis-flow-verification'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-proglogic-census'],
  blocks: [...blocks102a, ...blocks102b, ...blocks102c],
}

// ==================== seat 103 — part-dld103-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 10.3 part A (sections 1-3): the doorstep framing, the anatomy of the
// doorstep machine (memory 32 x 8, registers PC/AR/DR/IR/AC/E, the ALU, the
// control unit) and the fetch walk of one instruction. Builders defined here
// per the registry: dld103DoorstepMachineSvg, dld103FetchWalkSvg.
// Pinned census of this lesson: 32 words x 8 bits (32 = 2 · 2 · 2 · 2 · 2, 5-bit address),
// 8-bit instruction = 3-bit opcode IR(7:5) + 5-bit address IR(4:0); opcodes
// LDA 001, ADD 010, STA 011, SHL 100, HLT 101, spares 000, 110, 111; the
// ring 3 flip-flops -> T0..T7 (duty 1/8), used T0..T4; flip-flop tally
// 5+5+8+8+4+1+3+1 = 35; flagship program M[0] = 001 00110 (LDA 6),
// M[1] = 100 00000 (SHL), M[2] = 011 01000 (STA 8), M[3] = 101 00000 (HLT),
// M[6] = 0000 1011 (the witness word); run 17 pulses from reset to halt.
// ---------------------------------------------------------------------------

// The doorstep machine: memory 32 x 8 with the program and the data word
// printed, the register row (AR, DR, IR above; PC below), the one internal
// bus, AC + E and the ALU beneath, and the control unit at the bottom with
// the timing ring, the opcode decoder and the run flip-flop. Data stubs are
// solid blue; control lines are dashed amber.
function dld103DoorstepMachineSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669', warn = '#d97706'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 660" role="img" aria-label="The doorstep machine: a memory of 32 words by 8 bits holding the doubling program, registers AR, DR, IR and PC above one internal bus, the accumulator AC with carry flag E and an ALU below the bus, and a control unit at the bottom carrying a 3-flip-flop timing ring, an opcode decoder and a run flip-flop; control lines dashed amber.">`)
  parts.push(`<defs><marker id="dld103aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="${accent}"/></marker><marker id="dld103aCtrl" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="${warn}"/></marker></defs>`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The doorstep machine — every box is a banked chapter craft</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">a 4-bit data machine with an 8-bit instruction word — 32 words of memory, six working registers, one ALU, one 3-flip-flop heartbeat</text>`)
  parts.push(`<line x1="714" y1="24" x2="742" y2="24" stroke="${accent}" stroke-width="2"/>`)
  parts.push(`<text x="748" y="28" font-family="${fam}" font-size="10" fill="${ink}">data</text>`)
  parts.push(`<line x1="714" y1="44" x2="742" y2="44" stroke="${warn}" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  parts.push(`<text x="748" y="48" font-family="${fam}" font-size="10" fill="${ink}">control</text>`)
  // the memory: 32 x 8, with the program and the witness word printed
  parts.push(`<rect x="54" y="64" width="200" height="176" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
  parts.push(`<text x="66" y="88" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>memory — 32 words × 8 bits</text>`)
  parts.push(`<text x="66" y="104" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>5-bit address in from AR</text>`)
  parts.push(`<text x="66" y="118" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>7.3’s unit at doorway scale</text>`)
  const words: [string, string][] = [
    ['M[0]', '001 00110 · LDA 6'],
    ['M[1]', '100 00000 · SHL'],
    ['M[2]', '011 01000 · STA 8'],
    ['M[3]', '101 00000 · HLT'],
    ['M[6]', '0000 1011 · data'],
  ]
  words.forEach((w, i) => {
    parts.push(`<text x="66" y="${140 + i * 17}" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>${w[0]}  ${w[1]}</text>`)
  })
  // the working registers
  const regs: { x: number; y: number; w: number; name: string; l1: string; l2: string }[] = [
    { x: 290, y: 64, w: 110, name: 'AR', l1: 'address register', l2: '5 bits — 7.3’s pointer' },
    { x: 420, y: 64, w: 110, name: 'DR', l1: 'data register', l2: '8 bits — the word' },
    { x: 550, y: 64, w: 170, name: 'IR', l1: 'instruction register — 8 bits', l2: 'opcode(7:5) · address(4:0)' },
    { x: 290, y: 140, w: 110, name: 'PC', l1: 'program counter', l2: '5 bits — 7.2’s craft' },
  ]
  regs.forEach((R) => {
    parts.push(`<rect x="${R.x}" y="${R.y}" width="${R.w}" height="54" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"/>`)
    parts.push(`<text x="${R.x + 12}" y="${R.y + 22}" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${R.name}</text>`)
    parts.push(`<text x="${R.x + 12}" y="${R.y + 38}" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>${R.l1}</text>`)
    parts.push(`<text x="${R.x + 12}" y="${R.y + 50}" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>${R.l2}</text>`)
  })
  // the address arrow AR -> memory
  parts.push(`<line x1="290" y1="97" x2="256" y2="97" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103aArrow)"/>`)
  // the one internal bus and its stubs
  parts.push(`<line x1="90" y1="300" x2="800" y2="300" stroke="${accent}" stroke-width="2"/>`)
  parts.push(`<text x="555" y="292" text-anchor="middle" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>7.4’s internal bus</text>`)
  const stubs: [number, number, number, number][] = [
    [154, 240, 154, 300],
    [475, 118, 475, 300],
    [635, 118, 635, 300],
    [345, 194, 345, 300],
    [365, 300, 365, 344],
    [575, 300, 575, 336],
  ]
  stubs.forEach((s) => parts.push(`<line x1="${s[0]}" y1="${s[1]}" x2="${s[2]}" y2="${s[3]}" stroke="${accent}" stroke-width="1.5"/>`))
  parts.push(`<path d="M 290 118 H 272 V 300" fill="none" stroke="${accent}" stroke-width="1.5"/>`)
  // AC + E and the ALU
  parts.push(`<rect x="290" y="344" width="150" height="66" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`)
  parts.push(`<text x="302" y="366" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>AC + E</text>`)
  parts.push(`<text x="302" y="382" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>accumulator — 4 bits</text>`)
  parts.push(`<text x="302" y="396" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>E: the carry flag (1 bit)</text>`)
  parts.push(`<rect x="470" y="336" width="210" height="76" rx="8" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.5"/>`)
  parts.push(`<text x="482" y="358" font-family="${fam}" font-size="14" font-weight="600" fill="${ink}" ${halo}>ALU</text>`)
  parts.push(`<text x="482" y="376" font-family="${fam}" font-size="10" fill="${ink}" ${halo}>E,AC ← AC + DR — 4.2’s adder</text>`)
  parts.push(`<text x="482" y="392" font-family="${fam}" font-size="10" fill="${ink}" ${halo}>E,AC ← shl(AC) — 7.1’s bank</text>`)
  parts.push(`<text x="482" y="406" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>two verbs, both banked</text>`)
  parts.push(`<line x1="470" y1="371" x2="442" y2="371" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103aArrow)"/>`)
  parts.push(`<text x="456" y="361" text-anchor="middle" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>result</text>`)
  // the control unit
  parts.push(`<rect x="140" y="452" width="560" height="160" rx="10" fill="${warn}" fill-opacity="0.10" stroke="${warn}" stroke-width="1.5"/>`)
  parts.push(`<text x="158" y="478" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>control unit — 6.2’s state machine sequencing 7.4’s transfers</text>`)
  parts.push(`<rect x="170" y="494" width="150" height="100" rx="6" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="182" y="516" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>timing ring</text>`)
  parts.push(`<text x="182" y="534" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>3 flip-flops — 7.5’s law</text>`)
  parts.push(`<text x="182" y="548" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>T0..T7 — eight phases</text>`)
  parts.push(`<text x="182" y="562" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>duty 1/8 each</text>`)
  parts.push(`<text x="182" y="576" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>T0..T4 used · T5-T7 spare</text>`)
  parts.push(`<rect x="360" y="494" width="150" height="100" rx="6" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="372" y="516" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>opcode decode</text>`)
  parts.push(`<text x="372" y="534" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>5.3’s 3-to-8 decoder</text>`)
  parts.push(`<text x="372" y="548" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>2³ · 3 = 24 literals</text>`)
  parts.push(`<text x="372" y="562" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>used: 001 010 011 100 101</text>`)
  parts.push(`<text x="372" y="576" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>spare: 000 110 111 — trap</text>`)
  parts.push(`<rect x="540" y="494" width="140" height="100" rx="6" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="552" y="516" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>run flip-flop</text>`)
  parts.push(`<text x="552" y="534" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>6.1’s direct inputs</text>`)
  parts.push(`<text x="552" y="548" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>HLT clears it —</text>`)
  parts.push(`<text x="552" y="562" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>the ring stops,</text>`)
  parts.push(`<text x="552" y="576" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>the doorstep sleeps</text>`)
  parts.push(`<line x1="200" y1="452" x2="200" y2="304" stroke="${warn}" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld103aCtrl)"/>`)
  parts.push(`<text x="208" y="396" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>load enables —</text>`)
  parts.push(`<text x="208" y="410" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>who listens</text>`)
  parts.push(`<line x1="610" y1="452" x2="610" y2="416" stroke="${warn}" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld103aCtrl)"/>`)
  parts.push(`<text x="618" y="438" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>verb select</text>`)
  parts.push(`<text x="30" y="644" font-family="${fam}" font-size="10" fill="${muted}">every register a 7.1 bank of 6.1 cells · the ALU is 4.2’s adder · the controller a 6.2 machine · the memory 7.3’s unit — nothing new, only assembly</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

// The fetch walk: six columns — power-up, then one column per pulse T0..T4 —
// with a row per register and the value it holds after each interval; the
// register that changes in a column is tinted. The word fetched is
// M[0] = 001 00110 (LDA 6); the witness word 1011 waits at M[6].
function dld103FetchWalkSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', grid = '#94a3b8'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const x0 = 150, cw = 112
  const gx = (j: number) => x0 + j * cw
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 470" role="img" aria-label="The fetch of one instruction walked pulse by pulse: six columns for power-up and the pulses T0 through T4, with rows for PC, AR, IR, DR and AC showing the value each register holds after each interval; the changing register is highlighted in each column.">`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The fetch of one instruction — LDA 6 walked pulse by pulse</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">the common fetch at T0-T2, the LDA execute at T3-T4; each column is one clock pulse, and the register that changes is highlighted</text>`)
  const cols: { t: string; moves: string[] }[] = [
    { t: 'power-up', moves: ['reset state'] },
    { t: 'T0', moves: ['AR ← PC'] },
    { t: 'T1', moves: ['IR ← M[AR]', 'PC ← PC + 1'] },
    { t: 'T2', moves: ['AR ← IR(4:0)', 'decode IR(7:5)'] },
    { t: 'T3', moves: ['DR ← M[AR]', 'the LDA execute'] },
    { t: 'T4', moves: ['AC ← DR', 'then back to T0'] },
  ]
  cols.forEach((c, j) => {
    const cx = gx(j) + cw / 2
    parts.push(`<text x="${cx}" y="72" text-anchor="middle" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>${c.t}</text>`)
    c.moves.forEach((m, k) => {
      parts.push(`<text x="${cx}" y="${88 + k * 13}" text-anchor="middle" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>${m}</text>`)
    })
  })
  for (let j = 0; j <= 6; j++) {
    parts.push(`<line x1="${gx(j)}" y1="62" x2="${gx(j)}" y2="390" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.35"/>`)
  }
  const rows: { name: string; w: string; vals: string[]; hl: boolean[] }[] = [
    { name: 'PC', w: '5 bits', vals: ['00000', '00000', '00001', '00001', '00001', '00001'], hl: [false, false, true, false, false, false] },
    { name: 'AR', w: '5 bits', vals: ['—', '00000', '00000', '00110', '00110', '00110'], hl: [false, true, false, true, false, false] },
    { name: 'IR', w: '8 bits', vals: ['—', '—', '001 00110', '001 00110', '001 00110', '001 00110'], hl: [false, false, true, false, false, false] },
    { name: 'DR', w: '8 bits', vals: ['—', '—', '—', '—', '0000 1011', '0000 1011'], hl: [false, false, false, false, true, false] },
    { name: 'AC', w: '4 bits', vals: ['—', '—', '—', '—', '—', '1011'], hl: [false, false, false, false, false, true] },
  ]
  rows.forEach((r, i) => {
    const rt = 116 + i * 56
    parts.push(`<text x="138" y="${rt + 20}" text-anchor="end" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${r.name}</text>`)
    parts.push(`<text x="138" y="${rt + 34}" text-anchor="end" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>${r.w}</text>`)
    r.vals.forEach((v, j) => {
      if (r.hl[j]) {
        parts.push(`<rect x="${gx(j) + 2}" y="${rt + 2}" width="${cw - 4}" height="40" rx="5" fill="${accent}" fill-opacity="0.13" stroke="${accent}" stroke-width="1.2"/>`)
      } else {
        parts.push(`<rect x="${gx(j) + 2}" y="${rt + 2}" width="${cw - 4}" height="40" rx="5" fill="none" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.5"/>`)
      }
      parts.push(`<text x="${gx(j) + cw / 2}" y="${rt + 27}" text-anchor="middle" font-family="${fam}" font-size="11" font-weight="${r.hl[j] ? '700' : '400'}" fill="${r.hl[j] ? ink : muted}" ${halo}>${v}</text>`)
    })
  })
  parts.push(`<text x="30" y="414" font-family="${fam}" font-size="10" fill="${muted}">the four fetch moves are shared by every instruction — SHL, STA and HLT enter the same T0-T2 walk before their own T3.</text>`)
  parts.push(`<text x="30" y="432" font-family="${fam}" font-size="10" fill="${muted}">PC already counts 00000 → 00001 during the fetch — the machine steps toward the next instruction while reading this one.</text>`)
  parts.push(`<text x="30" y="450" font-family="${fam}" font-size="10" fill="${muted}">M[0] holds 001 00110 — opcode 001 (LDA), address 00110 (6); the witness word 1011 waits at M[6] as data.</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks103a: Block[] = [
  // ======================================================================
  // SECTION 1 — the doorstep (the opening)
  // ======================================================================
  { kind: 'heading', text: 'The doorstep' },
  { kind: 'para', text: 'You opened this book with a wire that could say one of two things, and you close it standing on a doorstep. The doorstep is a place, not a metaphor. On this side of it sits everything you have proved — ten chapters, fifty-two lessons, from the two levels of 1.1 to the synthesis flow of 9.3. On the far side sits the subject the doorstep leads into, Computer Organization and Architecture, where machines grow pipelines, caches and operating systems. The step across is smaller than you have been led to fear. It is one machine, small enough to audit line by line, built from nothing you do not already own: a memory of stored words, a handful of registers, an adder, and a state machine that says when. This lesson builds that machine — the **doorstep machine** — and walks one program across it from reset to halt. When the last pulse falls, you will have crossed.' },
  { kind: 'para', text: 'Every machine that computes, however vast, answers exactly two questions. In five-year-old words: the datapath is the toys and the wagons; the control is the friend who says when to push them. **Where does the data sit, and how does it move?** — that is the datapath: registers, the wires between them, the arithmetic that rides those wires. **When does each move happen?** — that is the control: the timed commands that say which register loads on which pulse. The whole of 10.1’s map was arranged so you would recognise those two questions on sight: the datapath is layer 4’s blocks banked into 7.1’s registers and wired by 7.4’s transfers; the control is 6.2’s state machines wearing 7.5’s timing phases. And the whole of 10.2’s census said your hands can already make every part. What neither lesson has done — what no lesson in the book has done — is put the parts in one room and close the door. That is this lesson’s single job.' },
  { kind: 'para', text: 'Begin with the honest census, because a machine that pretended to be new would betray the book. The memory is 7.3’s unit: words behind an address, a read port and a write port. Every register is 7.1’s bank — flip-flops of 6.1 clocked as one word. The arithmetic is 4.2’s adder, with the shift craft of 7.1 standing beside it. The control is a 6.2 state machine, its heartbeat a 7.5 mod-8 ring, its decode a 5.3 decoder, its excitation minimised on 3.2’s map with 3.4’s don’t-cares. The notation is 7.4’s register-transfer language, the same arrow you have written since chapter 7. Nothing on the page is new. What is new is only the assembly — and the assembly, it turns out, is the subject.' },
  { kind: 'callout', tone: 'insight', title: 'Why a doorstep, and not a summit', text: 'Because the book refuses to sell you a romance. This lesson does not build a computer; it builds the smallest machine that is honestly a machine — one that fetches instructions, decodes them, executes them and halts, with every number auditable by hand. A summit would need a summit’s tools, and those belong to the next book. A doorstep needs only what you carry: the census of 10.1 and the five crafts of 10.2. Cross it and the same machine appears on the far side wearing a bigger name — the stored-program computer — but it will be this machine, grown.' },
  { kind: 'terms', items: [
    { term: 'Register-level machine', def: 'a machine described at the scale of registers and the transfers between them — every register a banked flip-flop word, every operation a transfer sentence, every behaviour a timed sequence of both; the scale at which digital logic becomes computer organization.' },
    { term: 'Micro-operation', def: 'one elementary register transfer — a source, an operation, a destination — spoken once, on one clock pulse, under one control signal; the machine’s smallest unit of doing.' },
    { term: 'Instruction cycle', def: 'the repeating walk every machine shares: fetch the instruction word, decode its opcode field, execute its verb — timed here by the control ring’s states T0 through T4.' },
    { term: 'The doorstep', def: 'this lesson’s name for the seam between the two books: the register-level machine this book can assemble from its own banked crafts, carried across into Computer Organization and Architecture.' },
  ] },
  { kind: 'para', text: 'The lesson moves in three stretches, and each ends where the next begins. First the anatomy: the parts laid out and named, register by register, with the chapter each one came from printed on its coat — and with the whole pinned in one figure you should be able to redraw from memory. Second the fetch: how the machine reads an instruction, pulse by pulse, because the fetch is the move every program shares and the place where the stored-program idea lives. Third — carrying the whole of parts b and c of this lesson — the language and the heartbeat: the seven transfer verbs the machine speaks, the control states that sequence them, and finally the panel that shows the same machine priced in the cells of 9.2’s fabric. The close, the book’s close, says what the next book owes this one.' },

  // ======================================================================
  // SECTION 2 — the anatomy
  // ======================================================================
  { kind: 'heading', text: 'The anatomy: the doorstep machine' },
  { kind: 'para', text: 'Start with the store, because the store is what makes it a machine rather than a circuit. The doorstep machine owns a memory of 32 words, each 8 bits wide, and 7.3’s law fixes the address width: $k$ address bits select $2^k$ words, so 32 words need exactly $k = 5$. Five bits is small enough to watch every value, and the word width of 8 bits is the classic byte — the smallest width that holds a decimal pair in 1.5’s BCD or a program instruction here. The memory does one thing at a time: given an address, it returns a word on a read and accepts a word on a write. It has no opinion about what its words mean. That innocence — a store that cannot tell code from data — is the single property the whole next book stands on, and the derivation at the end of this section says why.' },
  { kind: 'formula', name: 'The doorway memory law', latex: 'k = 5 \\;\\Rightarrow\\; 2^{5} = 32\\ \\text{words},\\ \\text{each } 8\\ \\text{bits}', note: 'The 2-to-the-k law of 7.3, sized for a doorway: five address bits walk 00000 through 11111 and select 32 words. The banked census runs the same law at 1K = 10 bits and 16K = 14 — the doorstep is the same arithmetic, small enough to hold in your head.' },
  { kind: 'para', text: 'The instruction word is the memory’s most important kind of content, and its shape is a design decision you should make consciously once and never revisit: 8 bits, split as a 3-bit opcode in the high positions $IR(7..5)$ and a 5-bit address in the low positions $IR(4..0)$. Three opcode bits name $2^3 = 8$ verbs — more than enough for a teaching machine, and the leftover codes become an honest audit, exactly as leftover counter codes did in 6.4. Five address bits reach all 32 words, so any word can be an operand and any word can be an instruction. The split is the machine’s grammar: **the opcode is the verb, the address is the object of the verb**, and a program is nothing but a list of such sentences laid out in consecutive words.' },
  { kind: 'para', text: 'Around the memory stand six working registers, and each earns its place. The **program counter** PC — 5 bits, the counter craft of 7.2 — holds the address of the next instruction; it counts, it can be steered, and nothing else. The **address register** AR — 5 bits — is the memory’s address port: PC speaks through it during a fetch, and the instruction’s address field speaks through it during an operand read. The **data register** DR — 8 bits — is the word last read, a full memory word, whether that word is an instruction or an operand. The **instruction register** IR — 8 bits — holds the word being executed; its opcode field steers control, its address field steers AR. The **accumulator** AC — 4 bits, one nibble — is the arithmetic crossroads, and the **carry flag E** — 1 bit, the serial-adder’s carry flip-flop from 7.1 — catches whatever overflows a 4-bit answer. Six registers, thirty-one flip-flops between them, every one a 6.1 cell.' },
  { kind: 'table', caption: 'The register census — six working registers, the timing ring and the run flag: eight banks, thirty-five flip-flops in all. Every width is pinned by a law already banked; every role is a sentence this lesson will say aloud.', head: ['Bank', 'Bits', 'The craft it banks', 'Its role in the machine'], rows: [
    ['PC', '5', 'the 7.2 counter craft', 'the address of the next instruction — it counts on its own'],
    ['AR', '5', '7.3’s address pointer', 'the memory’s address port, fed by PC or by the instruction’s field'],
    ['DR', '8', '7.1’s bank', 'the word last read — instruction or operand'],
    ['IR', '8', '7.1’s bank + 5.3’s decode', 'the word being executed; its fields steer the control'],
    ['AC', '4', 'a 6.1 nibble bank', 'the arithmetic register — every verb’s crossroads'],
    ['E', '1', '6.1’s carry cell', 'the lost MSB — the truncation flag of the arithmetic'],
    ['the ring', '3', '7.5’s mod-8', 'the heartbeat: T0..T7, one phase per pulse, duty 1/8'],
    ['the run flag', '1', '6.1’s direct inputs', 'the off switch — HLT clears it and the machine sleeps'],
  ] },
  { kind: 'figure', caption: 'The doorstep machine in one page: the 32 × 8 memory with the doubling program stored in words 0-3 and the witness word 1011 at word 6; the registers AR, DR, IR and PC above the one internal bus — 7.4’s census: shared wires, one transfer at a time; AC with its carry flag E and the two-verb ALU below it; and the control unit at the bottom — a 3-flip-flop timing ring, the 3-to-8 opcode decoder and the run flip-flop. Solid blue is data, dashed amber is control.', svg: dld103DoorstepMachineSvg() },
  { kind: 'para', text: 'Read the figure the way you will build it: top to bottom is a dependency, not a drawing order. The registers and the memory meet on **one internal bus** — 7.4’s census, not a luxury: one set of shared wires means one transfer at a time, which means the control never has to referee two speakers. Below the bus sits the arithmetic: the ALU is 4.2’s adder with 7.1’s shift standing beside it, and both verbs write their answer back into AC, with E catching the bit a 4-bit answer cannot hold. At the bottom sits the only part that is genuinely more than the sum of its banked crafts: the control unit, a 6.2 state machine whose three flip-flops make a 7.5 mod-8 ring — eight phases T0 through T7, each on exactly one pulse in eight, duty 1/8 — and whose decode is a 5.3 3-to-8 decoder costing $2^3 \\cdot 3 = 24$ gate-input literals. The dashed amber lines are its voice: load enables deciding which register listens, and the verb select deciding what the ALU does.' },
  { kind: 'callout', tone: 'historical', title: 'The stored program, 1945', text: 'The property that makes the doorstep machine a machine — code and data in one addressable store — is the von Neumann architecture, named for John von Neumann’s 1945 First Draft of a Report on the EDVAC, written while the ENIAC was still rewired by hand for every new problem. The report’s quiet revolution was exactly this lesson’s economy: one memory, one read verb, one counter, and the machine reads its own program. Every computer you have ever used descends from that sentence; the doorstep machine is the sentence built from 6.1’s flip-flops.' },
  { kind: 'para', text: 'Close the anatomy with the honest size, because small is the point. Thirty-five flip-flops hold the whole machine state — the census table above tallies them, and part c will price them again in silicon. One decoder, one adder and one shifter make the entire combinational heart, and the next parts of this lesson will count those gates too: the fabric panel of section six will report the whole machine as 35 flip-flop cells and 13 four-input LUTs. A commercial processor’s census runs to billions of each, and the doorstep machine’s honest claim is not scale but completeness. It has a store, a state, arithmetic, timing and a stop — the five things without which no arrangement of gates deserves the word machine. The anatomy is finished; nothing in it moves yet. What moves first, in every machine ever built, is the fetch.' },

  // ======================================================================
  // SECTION 3 — the fetch walk
  // ======================================================================
  { kind: 'heading', text: 'The fetch walk: reading an instruction' },
  { kind: 'para', text: 'The machine is reset, all registers clear, the run flag set. The ring sits in T0. What happens next is the most repeated four-move sequence in computing, and this machine’s version is small enough to hold whole. **T0:** AR ← PC — the program counter’s word is carried to the memory’s address port, so the memory knows which word to speak. **T1:** IR ← M[AR] — the read verb returns the instruction word into the instruction register; and in the same interval PC ← PC + 1 — the counter steps, so the machine is already pointing at the *next* instruction before it has understood this one. **T2:** AR ← IR(4:0) — the address field is peeled off into the address register — and the opcode field IR(7:5) is put through the decoder, choosing which path the ring walks from here. Four moves, three pulses, shared by every instruction the machine knows.' },
  { kind: 'algorithm', title: 'The fetch, as the ring speaks it', lines: [
    { code: 'T0:  AR ← PC', note: 'point the memory at the next instruction word' },
    { code: 'T1:  IR ← M[AR],   PC ← PC + 1', note: 'read the word in; step the counter — the 7.2 craft, not the ALU' },
    { code: 'T2:  AR ← IR(4:0), decode IR(7:5)', note: 'peel the address field; the 5.3 decoder chooses the path' },
    { code: 'T3-T4: the verb’s own moves', note: 'LDA and ADD ride two more pulses; STA, SHL and HLT finish at T3' },
    { code: 'then: back to T0', note: 'the ring returns home — the next fetch begins the next cycle' },
  ] },
  { kind: 'para', text: 'Now walk one fetch with real words in the registers, because the census spirit of this book demands numbers, not arrows. The memory holds the doubling program — the flagship of section four, stored here so the fetch has something true to read. The word at M[0] is $001\\;00110$: opcode 001, the LDA verb, address 00110 — decimal 6. The word at M[6] is $0000\\;1011$: the witness word 1011, the same four bits that crossed 7.1’s shift register and rode 7.4’s transfers, waiting as data. Reset clears everything: PC = 00000, all other registers empty. T0 carries 00000 into AR. T1 reads M[0] into IR — the word $001\\;00110$ — while PC counts 00000 → 00001. T2 peels 00110 into AR and decodes 001: the LDA path. Two pulses later the verb’s own moves have AC holding 1011, loaded through DR, and the first instruction of the program is complete.' },
  { kind: 'figure', caption: 'The fetch of LDA 6 pulse by pulse: six columns — power-up, then T0 through T4 — with a row per register and its value after each interval. The tinted cell in each column is the register that changed: AR at T0, IR and PC together at T1, AR again at T2, DR at T3, AC at T4. The PC column tells the quiet story — it steps to 00001 during the fetch, before the verb executes.', svg: dld103FetchWalkSvg() },
  { kind: 'example', title: 'Illustration 1. Walk the fetch ledger pulse by pulse', steps: [
    'Take the reset state: PC = 00000, every other register empty, the ring in T0, the run flag set — the machine is a held breath.',
    'So, T0 speaks AR ← PC: AR = 00000, and the memory’s address port now names the first word of the program. Nothing has been read yet — pointing is not speaking.',
    'Now, T1 speaks twice: IR ← M[AR] loads the word $001\\;00110$ — the LDA verb with address 6 — and PC ← PC + 1 counts the program counter to 00001. The machine has its instruction and is already aimed at the next one.',
    'Then T2 peels and decodes: AR ← IR(4:0) puts 00110 — decimal 6, the operand address — into AR, and the decoder reads IR(7:5) = 001: the LDA path, the ring continuing T3, T4.',
    'Check the verb’s pulses: at T3, DR ← M[AR] reads $0000\\;1011$ from word 6 into DR; at T4, AC ← DR carries the low nibble across, and AC = 1011. The fetch plus the verb is five pulses, T0 through T4.',
    'Hence the ledger: after five pulses PC = 00001, AR = 00110, IR = $001\\;00110$, DR = $0000\\;1011$, AC = 1011 — the first instruction executed, the machine one word into its program, aimed at the second.',
  ], answer: 'Five pulses: T0 AR = 00000; T1 IR = 001 00110, PC = 00001; T2 AR = 00110, decode LDA; T3 DR = 0000 1011; T4 AC = 1011. The fetch is the shared four moves; LDA’s verb adds the fifth pulse.' },
  { kind: 'derivation', title: 'Why the machine can read its own program', statement: 'The fetch looks like a special circuit. It is not — it is the read verb pointed at a word the counter names, and the economy deserves one careful look.', steps: [
    { label: 'Words are words', formula: 'M[0] = 001\\;00110', explanation: 'the first instruction is a word in memory exactly like the datum at M[6] — 8 bits at an address, and the memory of 7.3 does not know or care what its words mean; it stores and returns them.' },
    { label: 'The read verb is blind', formula: 'IR \\leftarrow M[AR]', explanation: 'the read micro-operation is the same read whether AR holds an instruction address or a data address: one verb, two duties. The machine did not build a second port for code; it re-uses the only one it has, and saves an entire memory that way.' },
    { label: 'The counter is the difference', formula: 'PC: 00000 \\to 00001', explanation: 'what makes a word an instruction is that PC pointed at it. The counter’s walk decides which words are fetched as code, and the instruction’s address field decides which words are touched as data — the two roles are decided by pointers, not by physics.' },
    { label: 'Hence the stored program', formula: '\\text{code} \\;\\text{and}\\; \\text{data} \\subset M', explanation: 'because code lives in the same store as data, a program can be loaded like data, copied like data, even written like data — the property that makes software possible at all.' },
  ], result: 'The fetch is not a special circuit: it is the read verb, the address pointer and one counter — the von Neumann economy of 1945, and the reason the six-register anatomy was enough.' },
  { kind: 'callout', tone: 'warn', title: 'The classic trap: the PC has already moved', text: 'When the LDA verb executes at T3 and T4, PC holds 00001 — the address of the *next* instruction, not this one. The fetch stepped the counter at T1, one full interval before the verb ran. Examiners love this: any question that asks for the register ledger during an execute must be answered with the post-fetch PC, and any design that reuses PC during an execute without re-loading it will read the wrong word on the next fetch. The counter is always one step ahead of the machine’s understanding — that is what makes it a program counter.' },
  { kind: 'para', text: 'Notice, before moving on, what the fetch did not do. It did not add, it did not shift, it did not touch AC — it only pointed, read and counted, and those three abilities were banked in chapters 7.2 and 7.3 long before any instruction existed to use them. Every instruction the machine knows will pay this same three-pulse toll before its own work begins, which is why a four-instruction program costs seventeen pulses and not four — the arithmetic of that census belongs to the next section. The fetch is also, quietly, the proof that the machine is honest: it treats its own program as data until the decode names it code. What the decode does with the words it names — the verbs, and the states that sequence them — is the middle of the lesson.' },
]

// ==================== seat 103 — part-dld103-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 10.3 part B (sections 4-5): the seven transfer verbs — the machine's
// complete micro-operation vocabulary — and the doubling flagship program
// (M[0] LDA 6, M[1] SHL, M[2] STA 8, M[3] HLT, M[6] = 0000 1011; 17 pulses
// from reset to halt; the truncation witness 1011 + 1011 = 10110, AC = 0110,
// E = 1) — then the control states: the 3-flip-flop ring T0..T7 (used T0-T4,
// spares T5-T7 herded home), the 3-to-8 opcode decode (24 literals), the five
// instruction paths and the trap for the spares 000, 110, 111. Builders
// defined here per the registry: dld103SevenTransferSvg, dld103ControlStatesSvg.
// ---------------------------------------------------------------------------

// The seven verbs: one row per micro-operation sentence, each with its type,
// a mini datapath sketch (source box, bus arrow, destination box), and the
// chapter craft it banks. The increment row shows the +1 circle between the
// boxes; the footer names the full stop, run ← 0, which is control.
function dld103SevenTransferSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 604" role="img" aria-label="The seven transfer verbs, one row each: the sentence, its type, a mini datapath sketch with source box, arrow and destination box, and the chapter craft it banks — plus a footer naming the full stop run arrow 0, which is control, not transfer.">`)
  parts.push(`<defs><marker id="dld103bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="${accent}"/></marker></defs>`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The seven verbs — the doorstep machine’s complete transfer vocabulary</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">every micro-operation the machine speaks, each a banked chapter craft — plus the full stop, run ← 0, which is control, not transfer</text>`)
  const rows: { s: string; t: string; src: string; dst: string; lab: string; tag: string; note: string }[] = [
    { s: '1 · AR ← PC', t: 'register-to-register — the move', src: 'PC', dst: 'AR', lab: 'the bus', tag: '7.4’s basic transfer', note: 'one source, one destination' },
    { s: '2 · IR ← M[AR]', t: 'the read — memory to register', src: 'M', dst: 'IR', lab: 'read port', tag: '7.3’s read micro-op', note: 'address first, word after' },
    { s: '3 · PC ← PC + 1', t: 'the increment — arithmetic outside the ALU', src: 'PC', dst: 'PC', lab: 'enable + count', tag: '7.2’s counter craft', note: 'the fetch steps itself' },
    { s: '4 · AR ← IR(4:0)', t: 'the extract — the address field peeled off', src: 'IR', dst: 'AR', lab: 'wires only', tag: 'the cheapest verb — free', note: 'IR(7:5) goes to decode' },
    { s: '5 · DR ← M[AR]', t: 'the operand read — the same verb, aimed at data', src: 'M', dst: 'DR', lab: 'read port', tag: 'the read verb reused', note: 'the operand’s journey' },
    { s: '6 · E,AC ← AC + DR', t: 'the arithmetic — 4.2’s adder at machine scale', src: 'AC + DR', dst: 'E,AC', lab: 'the ALU', tag: 'the truncation law', note: 'the lost MSB lands in E' },
    { s: '7 · M[AR] ← AC', t: 'the write — the read’s dual', src: 'AC', dst: 'M', lab: 'write port', tag: '2.2’s duality, wired', note: 'read and write: one swap' },
  ]
  rows.forEach((R, i) => {
    const y0 = 64 + i * 70
    if (i % 2 === 0) {
      parts.push(`<rect x="30" y="${y0}" width="820" height="62" rx="8" fill="${ink}" fill-opacity="0.04"/>`)
    }
    parts.push(`<text x="44" y="${y0 + 26}" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${R.s}</text>`)
    parts.push(`<text x="44" y="${y0 + 46}" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>${R.t}</text>`)
    parts.push(`<rect x="310" y="${y0 + 16}" width="64" height="30" rx="5" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.2"/>`)
    parts.push(`<text x="342" y="${y0 + 36}" text-anchor="middle" font-family="${fam}" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${R.src}</text>`)
    parts.push(`<rect x="560" y="${y0 + 16}" width="64" height="30" rx="5" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.2"/>`)
    parts.push(`<text x="592" y="${y0 + 36}" text-anchor="middle" font-family="${fam}" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${R.dst}</text>`)
    if (R.s.startsWith('3 ·')) {
      parts.push(`<circle cx="466" cy="${y0 + 31}" r="15" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.4"/>`)
      parts.push(`<text x="466" y="${y0 + 35}" text-anchor="middle" font-family="${fam}" font-size="11" font-weight="600" fill="${ink}" ${halo}>+1</text>`)
      parts.push(`<line x1="374" y1="${y0 + 31}" x2="448" y2="${y0 + 31}" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103bArrow)"/>`)
      parts.push(`<line x1="481" y1="${y0 + 31}" x2="556" y2="${y0 + 31}" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103bArrow)"/>`)
      parts.push(`<text x="516" y="${y0 + 22}" text-anchor="middle" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>${R.lab}</text>`)
    } else {
      parts.push(`<line x1="374" y1="${y0 + 31}" x2="556" y2="${y0 + 31}" stroke="${accent}" stroke-width="1.5" marker-end="url(#dld103bArrow)"/>`)
      parts.push(`<text x="466" y="${y0 + 22}" text-anchor="middle" font-family="${fam}" font-size="9" fill="${muted}" ${halo}>${R.lab}</text>`)
    }
    parts.push(`<text x="650" y="${y0 + 26}" font-family="${fam}" font-size="10.5" font-weight="600" fill="${accent2}" ${halo}>${R.tag}</text>`)
    parts.push(`<text x="650" y="${y0 + 46}" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>${R.note}</text>`)
  })
  parts.push(`<text x="30" y="568" font-family="${fam}" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>verbs 1-4 are the fetch every instruction shares; the decoded instruction owns verbs 5-7 — and chooses among them.</text>`)
  parts.push(`<text x="30" y="586" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>the full stop is not a transfer: run ← 0 — 6.1’s direct inputs clear the ring, and the doorstep machine sleeps.</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

// The control states: the fetch spine T0 → T1 → T2 with the transfer under
// each circle, the decode fan from T2 into the five instruction boxes (LDA
// and ADD ride T3-T4; STA, SHL and HLT finish at T3; the spares 000, 110,
// 111 take the halt path), the return rail carrying every path back to T0,
// and the three spare states T5, T6, T7 below, herded home by the
// don't-care decode.
function dld103ControlStatesSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 572" role="img" aria-label="The control state diagram: the fetch spine T0, T1, T2 with transfers named beneath, the decode fan from T2 into five instruction boxes — LDA and ADD riding T3 and T4, STA, SHL and HLT finishing at T3 — a return rail carrying every path back to T0, and the three spare states T5, T6, T7 herded home by the don't-care decode.">`)
  parts.push(`<defs><marker id="dld103cInk" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="${ink}"/></marker></defs>`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The control states — one heartbeat, five instruction paths, every spare herded home</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">the ring’s 3 flip-flops own 8 states; 5 are used — the longest instruction rides T0-T4 — and T5-T7 return to T0 by the don’t-care decode</text>`)
  // the fetch spine
  const spine: [number, string][] = [[110, 'T0'], [240, 'T1'], [370, 'T2']]
  spine.forEach((s) => {
    parts.push(`<circle cx="${s[0]}" cy="140" r="22" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"/>`)
    parts.push(`<text x="${s[0]}" y="145" text-anchor="middle" font-family="${fam}" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${s[1]}</text>`)
  })
  parts.push(`<line x1="132" y1="140" x2="214" y2="140" stroke="${ink}" stroke-width="1.8" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<line x1="262" y1="140" x2="344" y2="140" stroke="${ink}" stroke-width="1.8" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<text x="110" y="176" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>AR ← PC</text>`)
  parts.push(`<text x="240" y="176" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>IR ← M[AR]</text>`)
  parts.push(`<text x="240" y="190" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>PC ← PC + 1</text>`)
  parts.push(`<text x="370" y="176" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>AR ← IR(4:0)</text>`)
  parts.push(`<text x="370" y="190" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>decode IR(7:5)</text>`)
  // the decode fan from T2
  parts.push(`<path d="M 392 134 Q 470 70 514 70" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<line x1="392" y1="140" x2="514" y2="140" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<path d="M 392 146 Q 470 210 514 210" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<path d="M 392 146 Q 470 280 514 280" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<path d="M 392 146 Q 470 350 514 350" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<text x="280" y="210" text-anchor="middle" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>the decode branch — 5.3’s 24 literals</text>`)
  // the five instruction boxes
  const boxes: { yc: number; t: string; sub: string; halt?: boolean }[] = [
    { yc: 70, t: 'LDA — opcode 001', sub: 'T3: DR ← M[AR] · T4: AC ← DR' },
    { yc: 140, t: 'ADD — opcode 010', sub: 'T3: DR ← M[AR] · T4: E,AC ← AC + DR' },
    { yc: 210, t: 'STA — opcode 011', sub: 'T3: M[AR] ← AC' },
    { yc: 280, t: 'SHL — opcode 100', sub: 'T3: E,AC ← shl(AC)' },
    { yc: 350, t: 'HLT — opcode 101', sub: 'T3: run ← 0 — halt', halt: true },
  ]
  boxes.forEach((B) => {
    const top = B.yc - 24
    const col = B.halt ? danger : accent
    parts.push(`<rect x="520" y="${top}" width="190" height="48" rx="7" fill="${col}" fill-opacity="${B.halt ? '0.08' : '0.10'}" stroke="${col}" stroke-width="1.5"/>`)
    parts.push(`<text x="534" y="${B.yc - 4}" font-family="${fam}" font-size="11" font-weight="600" fill="${ink}" ${halo}>${B.t}</text>`)
    parts.push(`<text x="534" y="${B.yc + 14}" font-family="${fam}" font-size="9.5" fill="${ink}" ${halo}>${B.sub}</text>`)
    parts.push(`<line x1="710" y1="${B.yc}" x2="744" y2="${B.yc}" stroke="${ink}" stroke-width="1.5"/>`)
  })
  parts.push(`<text x="534" y="392" font-family="${fam}" font-size="9.5" fill="${danger}" ${halo}>and the spares 000 · 110 · 111 — the same halt path</text>`)
  // the return rail
  parts.push(`<path d="M 748 70 V 440 H 48 V 140 H 84" fill="none" stroke="${ink}" stroke-width="1.5" marker-end="url(#dld103cInk)"/>`)
  parts.push(`<text x="400" y="430" text-anchor="middle" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>every path returns to T0 — the next fetch</text>`)
  // the spare states
  const spares: [number, string][] = [[170, 'T5'], [245, 'T6'], [320, 'T7']]
  spares.forEach((s) => {
    parts.push(`<line x1="${s[0]}" y1="483" x2="${s[0]}" y2="444" stroke="${muted}" stroke-width="1.2"/>`)
    parts.push(`<circle cx="${s[0]}" cy="505" r="20" fill="${muted}" fill-opacity="0.08" stroke="${muted}" stroke-width="1.5"/>`)
    parts.push(`<text x="${s[0]}" y="510" text-anchor="middle" font-family="${fam}" font-size="11" font-weight="600" fill="${muted}" ${halo}>${s[1]}</text>`)
  })
  parts.push(`<text x="368" y="498" font-family="${fam}" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>the spare states T5 · T6 · T7 —</text>`)
  parts.push(`<text x="368" y="514" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>3.4’s don’t-cares, herded home to T0:</text>`)
  parts.push(`<text x="368" y="530" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>6.4’s audit at machine scale</text>`)
  parts.push(`<text x="30" y="556" font-family="${fam}" font-size="10" fill="${muted}">the census: 8 states from 3 flip-flops (2³ = 8 — 7.5’s mod-8) · five paths · LDA and ADD ride T0-T4 · STA, SHL and HLT finish at T3</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks103b: Block[] = [
  // ======================================================================
  // SECTION 4 — the seven verbs: the transfer language
  // ======================================================================
  { kind: 'heading', text: 'Seven verbs: the machine’s transfer language' },
  { kind: 'para', text: 'Strip the doorstep machine down to its doings and ask what is actually left. Not the boxes — the sentences. Every behaviour the machine will ever exhibit is a register transfer: a source, an operation, a destination, spoken on a pulse. 7.4 taught you the arrow. A machine is what happens when the arrow gets a vocabulary. Count the vocabulary honestly and it comes to **seven verbs** — seven micro-operation forms, listed in full in the figure below, from which every instruction the machine knows is composed. In five-year-old words: the whole computer talks using only seven little sentences. Not seventy, not seven hundred: seven. A stored-program computer of any size is the same seven sentences, spoken in longer registers with a bigger decoder choosing among them. That is the first honest census of computer science, and you can check it by hand on a machine small enough to hold.' },
  { kind: 'para', text: 'The first four verbs are the fetch quartet, and you have already walked them. **The move** — AR ← PC — is 7.4’s basic transfer, register to register over the bus: one source, one destination, no arithmetic. **The read** — IR ← M[AR] — is 7.3’s read micro-operation, the memory’s word flowing into a register: address first, word after. **The increment** — PC ← PC + 1 — is the quiet surprise: an adder that is not the ALU. The counter craft of 7.2 is wired into the program counter itself. Counting must happen at fetch speed and cannot queue for the arithmetic unit; an enabled counter with its own toggle logic is the machine’s arithmetic outside the arithmetic. **The extract** — AR ← IR(4:0) — is the cheapest verb in the machine: the address field is already sitting on IR’s wires, and peeling five of them costs nothing but copper. In the fabric census of section six, the extract is the only verb that bills zero logic.' },
  { kind: 'para', text: 'The decoded instruction owns the last three. **The operand read** — DR ← M[AR] — is the read verb reused, aimed at data instead of code: the same port, the same verb, a different meaning, exactly as the von Neumann economy promised. **The arithmetic** — E,AC ← AC + DR — is 4.2’s adder at machine scale: the nibble adder you built in chapter 4, writing its answer back into the accumulator with the carry flip-flop E catching whatever a 4-bit answer cannot hold. **The write** — M[AR] ← AC — is the read’s mirror: swap source and destination and the same port, the same bus, the same control shape serves the other direction. And then the list stops, honestly: the full stop, run ← 0, is not a transfer at all — it is 6.1’s direct inputs clearing the heartbeat, control in its purest form, and it gets no number.' },
  { kind: 'figure', caption: 'The seven verbs, one row each: the transfer sentence, its type, a mini datapath sketch — source box, bus arrow, destination box; the increment row shows the +1 circle between its boxes — and the chapter craft each verb banks. Verbs 1-4 are the fetch every instruction shares; the decoded instruction chooses among verbs 5-7.', svg: dld103SevenTransferSvg() },
  { kind: 'terms', items: [
    { term: 'Transfer verb', def: 'one of the seven micro-operation forms of the doorstep machine — move, read, increment, extract, operand read, arithmetic, write — from which every instruction is composed.' },
    { term: 'Opcode', def: 'the 3-bit verb field of the instruction word, held in the register IR’s high positions: eight codes, five verbs, and three spares routed to the halt trap.' },
    { term: 'Operand', def: 'the word a verb acts on, named by the 5-bit address field of the instruction — fetched through the address register and the data register before it reaches the accumulator.' },
    { term: 'Program', def: 'a list of instruction words in consecutive memory addresses, walked by the program counter — data that the machine reads as its own instructions, the stored-program property.' },
  ] },
  { kind: 'para', text: 'Seven verbs need a flagship program, and the book has been rehearsing one since chapter 7: the doubling program. 7.4 banked it as a two-line register-transfer exercise — load a word, add it to itself, watch a 4-bit register fail to hold the double. The doorstep machine runs the same idea as stored code, four instruction words at addresses 0 through 3: **LDA 6** loads the witness word from M[6]; **SHL** doubles it in place — the doubling-is-shl law banked in 7.4; **STA 8** stores the answer at M[8]; **HLT** stops the heartbeat. The data word at M[6] is $0000\\;1011$ — the witness word 1011, the same four bits that crossed 7.1’s shift register LSB-first and rode every transfer census since. A program, at machine scale, is just this: eight words of code beside eight words of data, in one store, distinguished only by which pointer names them.' },
  { kind: 'table', caption: 'The doubling program as stored — four instruction words at addresses 0-3, the witness word at 6, the destination at 8. The opcode field names the verb; the address field names the operand; the two single-operand verbs ignore their field, and the honest listing says so.', head: ['Address', 'Word', 'Opcode · address', 'The meaning'], rows: [
    ['00000 (0)', '001 00110', 'LDA · 00110', 'AC ← M[6] — load the witness word 1011'],
    ['00001 (1)', '100 00000', 'SHL · —', 'E,AC ← shl(AC) — double it; the field is ignored'],
    ['00010 (2)', '011 01000', 'STA · 01000', 'M[8] ← AC — store the answer'],
    ['00011 (3)', '101 00000', 'HLT · —', 'run ← 0 — stop the heartbeat'],
    ['00110 (6)', '0000 1011', 'data', 'the witness word, 1011 — the operand'],
    ['01000 (8)', '0000 0000', 'data', 'the destination, ends 0000 0110'],
  ] },
  { kind: 'example', title: 'Illustration 2. Run the doubling program end to end', steps: [
    'Take the reset state: PC = 00000, the program stored as the table lists it, M[8] clear, the ring in T0 and the run flag set — the machine will speak seventeen pulses before it sleeps.',
    'So, the LDA: five pulses, T0 through T4. The fetch fills IR with $001\\;00110$ and steps PC to 00001; T3 reads $0000\\;1011$ from word 6 into DR; T4 lands the low nibble: AC = 1011.',
    'Now, the SHL: four pulses. The fetch fills IR with $100\\;00000$, steps PC to 00010, decodes 100; at T3 the verb speaks — E,AC ← shl(AC): 1011 becomes 0110, and the lost MSB lands in the flag: E = 1.',
    'Then, the STA: four pulses. The fetch steps PC to 00011 and decodes 011; the address field 01000 has already been peeled into AR at T2, and at T3 the write verb speaks: M[8] ← AC, so word 8 now holds $0000\\;0110$.',
    'Check the HLT: four pulses. The fetch steps PC to 00100, decodes 101, and at T3 the full stop falls — run ← 0 — the ring clears and the machine halts with its ledger settled.',
    'Hence the census: 5 + 4 + 4 + 4 = 17 pulses from reset to halt, and the final ledger reads PC = 00100, AC = 0110, E = 1, M[8] = $0000\\;0110$.',
    'Verify the arithmetic the honest way: 1011 is eleven, doubled is twenty-two, $10110$ — and the 4-bit register keeps $0110$ with the fifth bit standing in E. The program has executed the banked truncation witness: the register cannot hold the double, and the flag says so.',
  ], answer: 'Seventeen pulses: LDA 5 (AC = 1011), SHL 4 (AC = 0110, E = 1), STA 4 (M[8] = 0000 0110), HLT 4 (run ← 0). The program doubles the witness word and stores the truncated answer with its lost bit flagged.' },
  { kind: 'para', text: 'The truncation moment deserves its own paragraph, because it is the first time in this book that a *program* — not a circuit — has produced an overflow. When SHL executes, the arithmetic is one shift long: $1011 \\to 0110$ with the departing MSB caught by E. The same law priced the banked witness of 7.4, where doubling 1010 gave $10100$, register 0100, the lost bit flagged — and one step from that pin sits our case: $1011 + 1011 = 10110$, so AC = 0110 and E = 1. Two readings, one event. Read as arithmetic, E is the carry out of the adder — 4.2’s carry, one bit wide. Read as information, E is the machine’s honesty. A 4-bit register cannot hold twenty-two, and rather than lie silently it sets a flag and keeps the low nibble. Every overflow check in every language you will ever use descends from this flip-flop.' },
  { kind: 'formula', name: 'The truncation law', latex: '1011 + 1011 = 10110 \\;\\Rightarrow\\; AC = 0110,\\; E = 1', note: 'The 4-bit register keeps the low nibble and the lost MSB lands in the carry flag — the fifth bit of the answer lives in E. One step from the banked witness 1010 + 1010 = 10100 with register 0100: doubling is shl, and the loss is the same loss, one shift long.' },
  { kind: 'derivation', title: 'The doubling program, priced in pulses', statement: 'How much machine time does a four-instruction program cost? Count it the way the ring does, pulse by pulse.', steps: [
    { label: 'Price the shared fetch', formula: '3\\ \\text{pulses per instruction}', explanation: 'every instruction pays the T0-T2 toll before its verb begins: point the memory, read the word, step the counter. Four instructions, twelve pulses — pointing and reading, over and over.' },
    { label: 'Price the verbs', formula: 'LDA: 2,\\; SHL: 1,\\; STA: 1,\\; HLT: 1', explanation: 'the LDA rides T3 and T4 — read the operand, land it in AC — while SHL, STA and HLT each finish at their single T3. The verb bill is five pulses in all.' },
    { label: 'Total the run', formula: '12 + 5 = 17\\ \\text{pulses}', explanation: 'seventeen pulses from reset to halt: the whole program’s cost in machine time, and the fetch toll is twelve of them — the honest price of stored code.' },
    { label: 'Check against the ring', formula: 'T0..T4 \\Rightarrow 5,\\;\\; T0..T3 \\Rightarrow 4', explanation: 'the longest path any instruction walks is five states, and the ring owns eight: three states spare, which the next section must audit rather than ignore.' },
  ], result: 'A four-instruction program costs seventeen pulses — twelve of pointing and reading, five of actual verbs. Stored code pays a fetch toll on every word, and the toll is the machine’s heartbeat made visible.' },
  { kind: 'callout', tone: 'insight', title: 'Read and write are duals', text: 'Look at verbs 2 and 7 in the panel and swap the box labels, the way 2.2’s duality craft swaps $+$ with $\\cdot$ and 0 with 1: the read IR ← M[AR] becomes the write M[AR] ← AC, source for destination, one swap, both lawful. One set of bus wires serves both because wires have no direction — the control decides who speaks and who listens. The theorem factory of chapter 2 built twin theorems for free; the port factory of chapter 7 builds twin transfers on the same terms, and the doorstep machine cashes the duality as a real saving: one bus, one port, two verbs.' },
  { kind: 'para', text: 'Hold the section’s ledger before moving on, because it is the lesson’s first complete census. Seven verbs, four of them the shared fetch; four instruction words and two data words in one 32-word store; seventeen pulses; one truncation flagged. Everything the machine did was one of those sentences, spoken once, on a pulse, in order. Which leaves the question the section has carefully not answered: who speaks them? Something chose LDA’s path over ADD’s at T2; something timed AC ← DR for T4 and not T3; something cleared the run flag and stopped everything. That something is the control, and it is a state machine you already know how to design.' },

  // ======================================================================
  // SECTION 5 — the control states
  // ======================================================================
  { kind: 'heading', text: 'The control states: the machine’s heartbeat' },
  { kind: 'para', text: 'The control unit is 6.2’s state machine, and it is small enough to design completely. Its state register is the timing ring: three flip-flops, making a mod-8 counter in 7.5’s own style — eight states, T0 through T7, each high exactly one pulse in eight, duty 1/8. The ring walks T0, T1, T2 in the same order for every instruction: that is the fetch spine, and the transfers beneath it in the figure below are the same four moves you walked in section three. At T2 the spine branches. The opcode field IR(7:5) has been sitting in the instruction register since T1; a 5.3 3-to-8 decoder — $2^3 \\cdot 3 = 24$ gate-input literals — reads it and steers the ring’s next state onto one of five paths. LDA and ADD walk on through T4; STA, SHL and HLT finish at T3; and every path returns home to T0, where the next fetch begins.' },
  { kind: 'para', text: 'The design discipline is exactly 6.4’s counter procedure, one scale up. Fix the sequence: the fetch spine plus five paths, seventeen states of walk for the flagship program. Count the flip-flops: $\\lceil \\log_2 8 \\rceil = 3$, and the ring is a mod-8 counter. Build the next-state function: the ring’s flip-flops take their excitation from two inputs only — the present state and the decoder’s path choice — so the excitation maps of chapter 6 shrink to a handful of product terms, with the don’t-cares of 3.4 doing their usual quiet work. And settle the fate of every unused state: no instruction path passes T4, so T5, T6 and T7 never occur on purpose — and their fate, like the fate of every spare in this book from 3.4 onward, must be chosen, not ignored.' },
  { kind: 'figure', caption: 'The control states: the fetch spine T0 → T1 → T2 with each state’s transfers named beneath it, the decode branch from T2 — 5.3’s 3-to-8 decoder on IR(7:5), 24 gate-input literals — fanning into the five instruction paths: LDA and ADD ride T3 and T4, STA, SHL and HLT finish at T3. The return rail carries every path back to T0, and below it the three spare states T5, T6 and T7 herd home by the don’t-care decode.', svg: dld103ControlStatesSvg() },
  { kind: 'para', text: 'Read the diagram as a timing chart and the paths’ lengths fall out as a census. Every instruction enters at T0 and leaves the spine at T2. The two-verb instructions — LDA with its read-then-land pair, ADD with its read-then-add pair — need both T3 and T4, five pulses in all. The three one-verb instructions — STA’s write, SHL’s shift, HLT’s full stop — finish at T3, four pulses each. The spares need a decision, and the figure prints it: the three unused opcodes 000, 110 and 111 decode to the halt path — a stray word fetched as an instruction stops the machine rather than running a nonsense verb — while the three unused timing states T5, T6 and T7 are herded home to T0 by the don’t-care decode. Two different kinds of spare, two different cures, one discipline: audit every code the registers can hold.' },
  { kind: 'table', caption: 'The path census — pulse counts per instruction, the state span each walks, and the verb’s own moves. The fetch toll of three pulses is paid identically in every row; only the verb differs.', head: ['Path', 'States', 'Pulses', 'The verb’s own moves'], rows: [
    ['LDA — opcode 001', 'T0-T4', '5', 'DR ← M[AR], then AC ← DR'],
    ['ADD — opcode 010', 'T0-T4', '5', 'DR ← M[AR], then E,AC ← AC + DR'],
    ['STA — opcode 011', 'T0-T3', '4', 'M[AR] ← AC'],
    ['SHL — opcode 100', 'T0-T3', '4', 'E,AC ← shl(AC)'],
    ['HLT — opcode 101', 'T0-T3', '4', 'run ← 0 — then the machine sleeps'],
    ['the spares 000 · 110 · 111', 'T0-T3', '4', 'the trap: decoded to the halt path'],
  ] },
  { kind: 'example', title: 'Illustration 3. Audit the spares at machine scale', steps: [
    'Take the two leftover ledgers the anatomy left open: the opcode field holds $2^3 = 8$ codes and five verbs — three spares; the ring holds $2^3 = 8$ states and no path passes T4 — three more spares. The 6.4 law says both ledgers must close.',
    'So, close the opcode ledger first: the spares are 000, 110 and 111. The choice is ours, and the machine chooses the trap — all three decode to the halt path, so a glitch that fetches a stray word as an instruction stops the machine instead of executing a verb that was never designed.',
    'Now, close the state ledger: T5, T6 and T7 never occur on purpose, so they enter the excitation maps as 3.4’s don’t-cares — free simplification — and the don’t-care decode sets next(T5) = next(T6) = next(T7) = T0. Herded home in one pulse.',
    'Check the echo across the chapter: 10.2’s binary mod-6 spare pair 110/111 healed home in two steps for free, while the Johnson cousin’s pair $010 \\leftrightarrow 101$ stuck and needed a forced reset. Our two herds are the same discipline one scale up — choose the spares’ fate before the glitch chooses it for you.',
    'Hence the closed machine: all eight opcodes decided — five verbs and one trap — and all eight states decided — five used and three herded. Nothing the registers can hold is left to chance, which is the only state in which a machine deserves to be trusted.',
  ], answer: 'Opcodes 000, 110 and 111 → the halt trap; states T5, T6 and T7 → T0 by the don’t-care decode. Every code and every state has a designed fate: five verbs, one trap, three herds — the 6.4 audit at machine scale.' },
  { kind: 'para', text: 'The comparison with 10.2’s counters is worth one more look, because it is the book’s last word on spare states — and its most honest. For the binary mod-6, the spare pair healed itself for free: the code chose the equations and the equations chose kindness. For the Johnson mod-6, the same flip-flop count in a different code trapped a pair forever, and a guard gate had to be bought. Here, designing at machine scale, we did not wait to find out which kind of spares we had: we *assigned* their behaviour at design time, trap for the codes, herd for the states. That is 6.3’s lesson worn as policy — the code you choose for your states chooses your traps — and it is the difference between a circuit that happens to work and a machine that can be trusted.' },
  { kind: 'callout', tone: 'warn', title: 'The spares you must audit', text: 'The doorstep machine has two leftover ledgers — three opcode codes and three ring states — and both are landmines if skipped. An unaudited spare opcode means a glitch can fetch a stray data word as an instruction and the machine will happily decode it into a verb: doubling program or not, M[6] = 0000 1011 would decode as opcode 000 — spare — and run whatever the wiring happened to implement. An unaudited spare state means a power-up glitch can park the ring in T6 and the machine freezes or loops. The audit is cheap here — one decoder row and three don’t-cares — and the discipline is absolute: every code a register can hold gets a designed behaviour, in a counter, a Johnson ring or a control unit alike.' },
  { kind: 'para', text: 'The control states close the design of the machine on paper. Every box of figure 1 is now accounted for: the registers hold, the verbs move, the heartbeat sequences, the spares are settled, and one program has been walked from reset to halt with every pulse counted — seventeen of them, five for the load, four each for the shift, the store and the stop. What remains is the last costume change. The machine on this page is boxes and arrows on paper; the same machine exists a second time as cells on the fabric of 9.2’s ladder — flip-flop cells, look-up tables and one carry chain — and the census you can tally by hand is the same census the synthesis flow reports in silicon. That panel, and the close of the whole book, are the last section’s work.' },
]

// ==================== seat 103 — part-dld103-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 10.3 part C (sections 6-7 + quiz + exercises): the fabric panel — the
// doorstep machine priced in the cells of 9.2's ladder (35 flip-flop cells,
// 13 four-input LUTs, one carry chain, the 6.8 ns register-to-register
// budget 1.2 + 2.4 + 2.4 + 0.8) — then the close of the whole book: the
// closing census, the handover to Computer Organization, the last bridge
// sentence. The V-DLD103 quiz is pinned to the key [3, 1, 2, 4, 3]; the
// exercise sets run L1/L2/L3 with every number from the lesson's pinned
// census (32 x 8 memory, 3 + 5 instruction split, 17 pulses, the witness
// words 1011 and 1010, the truncation law AC = 0110 or 0100 with E = 1,
// 256 = 32 x 8 distributed-ROM bits = 16 LUTs, 13 + 16 = 29 LUTs).
// Builder defined here per the registry: dld103FabricPanelSvg.
// ---------------------------------------------------------------------------

// The fabric panel: a strip of 35 flip-flop cells and a strip of 13 LUT
// cells along the top, then three columns — the register column (the eight
// banks and their tally), the logic ledger (the LUT census with the shl's
// honest zero) and the timing witness (the 6.8 ns budget) — with the
// census-echo band beneath.
function dld103FabricPanelSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const fam = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 560" role="img" aria-label="The fabric panel: a strip of 35 flip-flop cells and a strip of 13 LUT cells along the top, then three columns — the register column with the eight banks, the logic ledger with the LUT census, and the timing witness with the 6.8 nanosecond budget — and a census-echo band beneath.">`)
  parts.push(`<text x="30" y="24" font-family="${fam}" font-size="13" font-weight="600" fill="${ink}">The fabric panel — the doorstep machine on 9.2’s top rung</text>`)
  parts.push(`<text x="30" y="42" font-family="${fam}" font-size="10.5" fill="${muted}">the census the synthesis flow would report: 35 flip-flop cells, 13 four-input LUTs, one carry chain — the whole machine, priced</text>`)
  for (let i = 0; i < 35; i++) {
    parts.push(`<rect x="${60 + i * 13}" y="64" width="11" height="11" rx="2" fill="${success}" fill-opacity="0.16" stroke="${success}" stroke-width="1.2"/>`)
  }
  parts.push(`<text x="60" y="95" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>35 flip-flop cells — PC 5 · AR 5 · DR 8 · IR 8 · AC 4 · E 1 · ring 3 · run 1</text>`)
  for (let i = 0; i < 13; i++) {
    parts.push(`<rect x="${560 + i * 13}" y="64" width="11" height="11" rx="2" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.2"/>`)
  }
  parts.push(`<text x="560" y="95" font-family="${fam}" font-size="10" fill="${muted}" ${halo}>13 LUTs — all the machine’s combination</text>`)
  // the register column
  parts.push(`<rect x="60" y="126" width="230" height="252" rx="8" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="74" y="150" font-family="${fam}" font-size="12" font-weight="600" fill="${ink}" ${halo}>the register column</text>`)
  const banks: string[] = ['PC — 5 cells', 'AR — 5 cells', 'DR — 8 cells', 'IR — 8 cells', 'AC — 4 cells', 'E — 1 cell', 'timing ring — 3 cells', 'run flag — 1 cell']
  banks.forEach((b, i) => {
    parts.push(`<text x="74" y="${172 + i * 20}" font-family="${fam}" font-size="10" fill="${ink}" ${halo}>${b}</text>`)
  })
  parts.push(`<text x="74" y="340" font-family="${fam}" font-size="11" font-weight="600" fill="${success}" ${halo}>total — 35 flip-flop cells</text>`)
  // the logic ledger
  parts.push(`<rect x="320" y="126" width="260" height="252" rx="8" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="334" y="150" font-family="${fam}" font-size="12" font-weight="600" fill="${ink}" ${halo}>the logic ledger — 13 LUTs</text>`)
  const luts: string[] = ['adder (4.2) — 4 LUTs', '+ the dedicated carry chain', 'incrementer (7.2) — 5 LUTs', 'opcode decode (5.3) — 1 LUT', 'next-state logic (6.4) — 3 LUTs', 'shl (7.1) — 0 LUTs: rewiring']
  luts.forEach((l, i) => {
    parts.push(`<text x="334" y="${172 + i * 18}" font-family="${fam}" font-size="10" fill="${ink}" ${halo}>${l}</text>`)
  })
  parts.push(`<text x="334" y="292" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>a 4-input LUT stores 2⁴ = 16 bits —</text>`)
  parts.push(`<text x="334" y="308" font-family="${fam}" font-size="9.5" fill="${muted}" ${halo}>5.4’s logic-as-memory, per cell</text>`)
  // the timing witness
  parts.push(`<rect x="610" y="126" width="220" height="252" rx="8" fill="none" stroke="${muted}" stroke-width="1.2"/>`)
  parts.push(`<text x="624" y="150" font-family="${fam}" font-size="12" font-weight="600" fill="${ink}" ${halo}>the timing witness</text>`)
  const timing: [string, string][] = [
    ['the register-to-register', '10'],
    ['budget of 9.3:', '10'],
    ['LUT stage — 2.4 ns', '10'],
    ['LUT stage — 2.4 ns', '10'],
    ['the net — 1.2 ns', '10'],
    ['the FF setup — 0.8 ns', '10'],
    ['total — 6.8 ns', '11b'],
    ['the 200-vs-70 law,', '9.5m'],
    ['priced per path', '9.5m'],
  ]
  timing.forEach((t, i) => {
    const y = 172 + i * 18
    const isBold = t[1].endsWith('b')
    const isMut = t[1].endsWith('m')
    parts.push(`<text x="624" y="${isBold ? y + 6 : y}" font-family="${fam}" font-size="${isBold ? '11' : isMut ? '9.5' : '10'}" ${isBold ? 'font-weight="600" ' : ''}fill="${isBold ? accent : isMut ? muted : ink}" ${halo}>${t[0]}</text>`)
  })
  // the census-echo band
  parts.push(`<rect x="60" y="412" width="770" height="88" rx="12" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
  parts.push(`<text x="76" y="438" font-family="${fam}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>the census echo, one last time</text>`)
  parts.push(`<text x="76" y="458" font-family="${fam}" font-size="10.5" fill="${ink}" ${halo}>a 4-input LUT stores 2⁴ = 16 bits — the map’s 16 cells, the mux’s 8 inputs, the LUT’s 16 bits: one table, three costumes.</text>`)
  parts.push(`<text x="76" y="478" font-family="${fam}" font-size="10.5" fill="${muted}" ${halo}>the tool’s report is the book’s own arithmetic — 3.2’s grouping, 4.2’s adder, 6.1’s cells — placed, routed and timed.</text>`)
  parts.push(`<text x="60" y="532" font-family="${fam}" font-size="10" fill="${muted}">the paper machine and the silicon machine — one census, two costumes: 35 FF · 13 LUTs · 1 carry chain · 32 × 8 memory</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks103c: Block[] = [
  // ======================================================================
  // SECTION 6 — the fabric panel
  // ======================================================================
  { kind: 'heading', text: 'The fabric panel: the machine on silicon' },
  { kind: 'para', text: 'The machine you have built exists twice. On paper it is boxes and arrows — the doorstep machine of figure 1, every craft wearing its chapter number. On silicon it is cells: the flip-flop columns and look-up tables of 9.2’s ladder, its top rung, connected by place-and-route. The synthesis flow of 9.3 is the bridge between the two costumes: hand it the machine as RTL — 9.1’s notation, which is 7.4’s arrow wearing syntax — and it elaborates the registers, maps the combination onto LUTs, places, routes and closes timing. The census it reports is the census you can tally by hand, and doing so is the last proof the book owes you: that the modern arc did not replace the craft, it placed it. So tally it, bank by bank and gate by gate.' },
  { kind: 'para', text: 'The register column first, because state is the machine’s skeleton. Every bank of the paper machine becomes flip-flop cells in a slice column: PC’s five, AR’s five, DR’s eight, IR’s eight, AC’s four, E’s one, the ring’s three, the run flag’s one. The tally is $5 + 5 + 8 + 8 + 4 + 1 + 3 + 1 = 35$ — thirty-five flip-flop cells, every one a 6.1 cell with its clock port on the global heartbeat, banked exactly as 7.1 taught. That number is worth staring at for one honest moment: the entire state of a machine that fetches, decodes, executes and halts — a stored-program computer in miniature — is thirty-five bits. Everything else the machine will ever do is combination aimed at those bits.' },
  { kind: 'figure', caption: 'The fabric panel: the strip of 35 flip-flop cells and the strip of 13 LUT cells along the top, then the register column with its eight banks tallied, the logic ledger with the LUT census — adder 4 plus the dedicated carry chain, incrementer 5, decode 1, next-state 3, and the shl’s honest zero — and the timing witness with the 6.8 ns register-to-register budget. The census-echo band beneath says the one table three costumes line one last time.', svg: dld103FabricPanelSvg() },
  { kind: 'para', text: 'The logic ledger next, and it holds the panel’s one genuine surprise. The adder maps to four LUTs and the dedicated carry chain — 4.2’s architecture surviving the mapping, exactly the report the book quoted when it said the tool answers in its own dialect. The incrementer bills five LUTs, the five-bit toggle logic of 7.2 that lets PC count without queueing for the ALU. The opcode decode bills one LUT, and the ring’s next-state logic three — 6.4’s excitation maps, minimised by 3.2’s grouping law inside the mapping step, landing as three cells. And the shift verb bills **zero**: a fixed shift is pure rewiring — 7.1’s shift register was always flip-flops and copper, and the fabric agrees at no charge. Four plus five plus one plus three is **thirteen LUTs**, one carry chain, and the machine’s entire combinational census is closed.' },
  { kind: 'table', caption: 'The machine in two costumes — every box of the paper machine and the cells that realise it, with the census line each banks. The total reads 35 flip-flop cells, 13 four-input LUTs and one carry chain; the store adds 256 LUT bits if banked as distributed ROM.', head: ['On paper (the doorstep machine)', 'On the fabric', 'The census'], rows: [
    ['the memory, 32 words × 8 bits', 'a block RAM — or 256 LUT bits as distributed ROM', '$32 \\times 8 = 256$ bits'],
    ['six registers, the ring, the run flag', 'flip-flop cells in the slice columns', '35 FF cells'],
    ['the adder and its arithmetic verb', '4 LUTs + the dedicated carry chain', '4 LUTs + 1 chain'],
    ['the counter craft inside PC', 'the incrementer: 5 LUTs', '5 LUTs'],
    ['the decode and the next state', '1 + 3 LUTs', '4 LUTs'],
    ['the shift verb', '0 LUTs — a shift is a rewiring', '0 LUTs'],
  ] },
  { kind: 'example', title: 'Illustration 4. Tally the fabric census by hand', steps: [
    'Take the state first: PC 5, AR 5, DR 8, IR 8, AC 4, E 1, the ring 3, the run flag 1 — so $5 + 5 + 8 + 8 + 4 + 1 + 3 + 1 = 35$ flip-flop cells, the skeleton of the whole machine.',
    'So, the combination: the adder’s four LUTs (one per sum bit, with the carries riding the dedicated chain), the incrementer’s five, the decoder’s one and the next-state logic’s three — $4 + 5 + 1 + 3 = 13$ four-input LUTs.',
    'Now, the zero that proves the census honest: the shl verb bills no LUTs at all, because a fixed shift is a rewiring — the LSB-out line of AC simply routes to E’s input, and 7.1’s shift register was copper and flip-flops all along.',
    'Check the memory costume: 32 words of 8 bits is $32 \\times 8 = 256$ bits — as distributed ROM at 16 stored bits per LUT that is $256/16 = 16$ LUTs more, or one block RAM, the memory unit’s own array, instead.',
    'Hence the report: **35 flip-flop cells, 13 four-input LUTs, one carry chain** — plus the store in whichever costume the design chooses. Every line is a chapter banked: 6.1’s cells, 4.2’s adder, 7.2’s counter, 5.3’s decode, 3.2’s minimisation inside the mapping.',
  ], answer: '35 flip-flop cells; 13 four-input LUTs (adder 4, incrementer 5, decode 1, next-state 3 — the shl bills 0); one carry chain; the store adds 256 LUT bits — 16 LUTs — if banked as distributed ROM.' },
  { kind: 'para', text: 'The third column of the panel prices time, and it is 9.3’s witness wearing this machine’s clothes. The critical path is a register-to-register hop: AC through the adder’s LUT stages, across the routed net, into AC’s flip-flop setup. The budget pattern the flow reports for such a path is the banked witness — a 1.2 ns net, two 2.4 ns LUT stages, a 0.8 ns setup — totalling 6.8 ns. That is the 200-versus-70 law of 7.2 priced per path, with the tool doing the bookkeeping you once did by hand: every register pair in the machine gets this budget checked against the clock, and the design closes only if every path fits. Timing closure is not a modern invention bolted onto old logic; it is the oldest trade in the book — how long the arithmetic takes — measured automatically at last.' },
  { kind: 'formula', name: 'The register-to-register budget', latex: 't_{path} = 1.2 + 2.4 + 2.4 + 0.8 = 6.8\\ \\text{ns}', note: 'The banked witness of 9.3, read as the doorstep machine’s critical hop: two LUT stages through the adder, the routed net between them, and the flip-flop’s setup at the far end. The tool checks this budget on every register pair — the ripple-versus-synchronous trade of 7.2, priced per path.' },
  { kind: 'callout', tone: 'insight', title: 'Two costumes, one machine', text: 'Say the census echo one final time, because it is the book’s deepest habit. A 4-input function: 16 cells on 3.1’s map, an 8-input 3-select reach by 5.2’s mux law, 16 stored bits in a 9.2 LUT — geometry, routing, memory, one table in three costumes. This lesson added the fourth costume: the whole machine is that table twice over — 13 LUTs of combination, 35 cells of state — and the paper machine and the silicon machine agree on every number. When the flow reports the doorstep machine, it is quoting the book’s own arithmetic back, placed and routed.' },
  { kind: 'terms', items: [
    { term: 'Fabric census', def: 'the machine priced in cells of the programmable ladder’s top rung — here 35 flip-flop cells, 13 four-input LUTs and one carry chain, every line a banked chapter craft.' },
    { term: 'Carry chain', def: 'the dedicated fast path between slices that the adder rides — the reason 4.2’s carry architecture survives the LUT mapping intact.' },
    { term: 'Timing closure', def: 'the flow’s per-path check that every register-to-register hop fits the clock budget — the 6.8 ns witness pattern applied to every pair of flip-flops in the machine.' },
    { term: 'Distributed ROM', def: 'memory built from LUT bits — 5.4’s logic-as-memory at cell scale: the 32 × 8 store costs 256 bits, sixteen four-input LUTs.' },
  ] },

  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close: the doorstep crossed' },
  { kind: 'para', text: 'Set the whole lesson on one page, the way 10.2 set the five crafts on one page, because this is the last page the book will build. The store: 32 words of 8 bits behind a 5-bit address — the 2-to-the-k law at doorway scale. The instruction: a 3-bit opcode and a 5-bit address, eight codes’ worth of grammar, five verbs deep. The registers: thirty-five flip-flop cells in eight banks. The doings: seven transfer verbs, four of them the fetch every instruction shares. The heartbeat: eight states on three flip-flops, duty one-eighth. The decode: a 3-to-8 of twenty-four gate-input literals. The flagship: seventeen pulses from reset to halt, doubling the witness word 1011 into 0110 with the lost bit standing in E. The fabric: 35 cells, 13 LUTs, one carry chain, 6.8 ns per critical hop. If you can rebuild that table from memory, you own the machine — and the table fits on an index card.' },
  { kind: 'table', caption: 'The closing census — the whole lesson on one page, every number pinned to a law the book has already proved. This is the index card you carry across the doorstep.', head: ['What', 'The census', 'The law behind it'], rows: [
    ['the store', '32 words × 8 bits, 5-bit address', 'the 2-to-the-k law of 7.3'],
    ['the instruction', '3-bit opcode + 5-bit address', 'eight codes’ worth of grammar'],
    ['the registers', '35 flip-flop cells in 8 banks', '6.1’s cell, banked by 7.1'],
    ['the verbs', '7 transfers — 4 shared + 3 decoded', '7.4’s notation as a vocabulary'],
    ['the heartbeat', '8 states on 3 flip-flops, duty 1/8', '7.5’s mod-8 word-time law'],
    ['the decode', '3-to-8: 24 gate-input literals', '5.3’s literal law'],
    ['the flagship run', '17 pulses; 1011 → 0110 with E = 1', 'the truncation law'],
    ['the fabric', '35 FF · 13 LUTs · 1 carry chain', 'the census echo of 9.2'],
  ] },
  { kind: 'para', text: 'And the doorstep itself — what exactly is on the far side? Computer Organization and Architecture takes this machine and grows it in every direction at once, and it is worth naming the directions now, so the next book’s first chapters feel like homecomings rather than arrivals. Five growings carry almost all of it.' },
  { kind: 'list', marker: 'disc', items: [
    '**The instruction set at scale** — five verbs become hundreds: addressing modes, register files, condition codes, interrupts. The grammar you learned here — opcode as verb, address as object — never changes shape.',
    '**The pipeline** — overlapping the fetch of one instruction with the execute of the last: the T0-T4 walk of section three, stretched into a factory line. The hazards it breeds are the races of chapter 8 returned at machine scale.',
    '**The cache** — 7.3’s memory unit wearing a hierarchy: fast words near the processor, slow words behind them. Every level is still an address, a word and a read port.',
    '**Microcode versus hardwired control** — our ring is hardwired logic; the alternative stores the control words themselves in a memory, which is 5.4’s logic-as-memory becoming the controller.',
    '**The memory hierarchy** — registers, cache, memory, storage: one census of latencies, from the 6.8 ns hop to the milliseconds of a disk. The register-to-register budget of section six is simply its fastest rung.',
  ] },
  { kind: 'para', text: 'Now the last bridge sentence, in the currency 10.1 established: what did the whole book add, and what did it leave for the next? It added the machine. The arc can be said in one breath: a wire that can say one of two things (1.1); the laws those wires obey (2.1); the drawings that shrink the laws (3.1); the discipline that turns drawings into circuits (4.1); the blocks that bank the discipline (5.1); the loop that makes circuits remember (6.1); the banks, units and notations that make memory useful (7.1-7.4); the honest audit of the clockless edge (8.1); the languages and fabrics that automate it all (9.1-9.3); and now the assembly — registers, verbs and a heartbeat, computing a stored program on a machine whose every part you can name. What it left is equally honest: *scale*. The next book does not add new physics; it adds organisation. The same thirty-five flip-flops’ worth of ideas, grown a millionfold and arranged for speed.' },
  { kind: 'para', text: 'So the book closes where it opened, with a small thing said carefully. You began with a wire at one of two levels, and the promise that the restraint was the value. You end with a machine of thirty-five cells and thirteen tables that loads a word, doubles it, stores it and stops — every pulse of it countable, every gate of it chaptered, every number of it on this page. Somewhere between those two sentences you learned the habit this book has tried hardest to teach: census everything, audit the spares, price the time, and never mistake assembly for magic. The doorstep machine is a small machine. It is also, if you have followed the count, every machine — wearing the smallest coat it could honestly wear. Cross the doorstep; you are carrying the whole book with you.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: the register-level machine', text: 'Register-level questions are repeat marks, and the doorstep machine is their template. Expect: fetch-cycle traces — name each interval’s transfers and the register ledger, and remember the trap that PC has already stepped; micro-operation censuses — count the verbs and the pulses (our flagship: 17); instruction-word splits — opcode and address fields, and the fate of the spare codes; and timing budgets — the 6.8 ns witness pattern applied to a named path. The method never changes: census the parts, walk the pulses, audit the spares, price the path.' },

  // ======================================================================
  // QUIZ — V-DLD103 pinned key [3, 1, 2, 4, 3]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'At the ring’s T1 pulse, what does the doorstep machine do?',
      options: [
        'AR ← PC — the address of the instruction is carried onto the memory’s address port.',
        'AC ← M[AR] — the operand is read straight from memory into the accumulator.',
        'PC ← PC + 1 only — the counter steps while the instruction waits another pulse to be read.',
        'IR ← M[AR] and PC ← PC + 1 — the instruction word is read in while the counter steps to the next.',
        'AR ← IR(4:0) and the decode — the address field is peeled off and the verb chosen.',
      ],
      answer: 3,
      explain: 'Correct — T1 is the fetch’s double move: the read verb fills IR with the word at M[0] = 001 00110 while the 7.2 counter craft steps PC from 00000 to 00001 in the same interval — the machine is aimed at the next instruction before this one executes, which is what makes PC a *program* counter. Option 0 is T0’s move: pointing at the word without reading it — pointing is not speaking. Option 1 is LDA’s execute side, and it is wrong twice over: the operand read lands in DR, not AC, and it happens at T3. Option 2 forgets the read: T1 speaks twice, and the word must be in IR before T2 can peel and decode anything. Option 4 is T2’s move — the extract verb and the decode branch that chooses the instruction’s path.',
    },
    {
      q: 'Which of the seven verbs is the cheapest in the machine — and why?',
      options: [
        'IR ← M[AR] — the read needs no gates, since the memory already holds the word.',
        'AR ← IR(4:0) — the address field is already sitting on IR’s wires; the transfer is a peeling and bills no logic at all.',
        'PC ← PC + 1 — the increment rides the ring’s own pulses, so the counter comes free.',
        'M[AR] ← AC — the write reuses the read port, and a reused port is an unbilled port.',
        'E,AC ← AC + DR — the arithmetic is shared by every instruction, so its cost is amortised away.',
      ],
      answer: 1,
      explain: 'Correct — the extract: the five address bits are a subset of IR’s eight output wires, so peeling them into AR costs copper and nothing else — the fabric panel’s census prices it at zero LUTs, the only verb so priced. Option 0 forgets what stands behind a read: the memory’s own decode obeys the 2-to-the-k law, and the address must travel through AR first — the read is a port with a price. Option 2 has the price backwards: the increment is the one fetch move that owns real logic — five LUTs on the fabric — arithmetic outside the ALU, deliberately built so the counter never queues. Option 3 is right that read and write are duals of one port, but a port is not free; duality saves a second port, not the logic. Option 4 amortises nothing: the adder is four LUTs and the carry chain every single time it is counted, and only two instructions use it at all.',
    },
    {
      q: 'The control ring owns eight states, T0 through T7. Which states do the longest instructions use, and what happens to the rest?',
      options: [
        'All eight — every instruction walks the full ring, one state per pulse, and the spares are a myth.',
        'T0 through T6 — the ring is a mod-7 counter, and T7 serves as the power-up state.',
        'T0 through T4 — LDA and ADD ride five states; T5, T6 and T7 are herded home to T0 by the don’t-care decode.',
        'T0 through T3 only — every instruction finishes by T3, and T4-T7 are unused.',
        'T0 through T4 plus T7 — the halt state parks the ring after HLT executes.',
      ],
      answer: 2,
      explain: 'Correct — the census: LDA and ADD are the two-verb instructions, read at T3 then land-or-add at T4, so the longest path is five states T0-T4, five pulses; STA, SHL and HLT finish at their single T3. The three leftovers T5-T7 enter the excitation maps as 3.4’s don’t-cares, and the decode herds every one of them home to T0 — 6.4’s audit run at machine scale. Option 0 denies the audit: no instruction path passes T4, which is exactly why the audit exists. Option 1 invents a mod-7 ring — three flip-flops make $2^3 = 8$ states, the mod-8 of 7.5’s word-time law, and power-up is the run flag’s job, not a state’s. Option 3 forgets the two-verb instructions: AC ← DR and E,AC ← AC + DR both live at T4. Option 4 gives halt a parking state the ring never had — halting is the run flag clearing by 6.1’s direct inputs, not a place the ring sits.',
    },
    {
      q: 'The synthesis flow maps the doorstep machine onto the fabric of 9.2. What does the census report?',
      options: [
        '35 LUTs and 13 flip-flops — the registers dominate the logic by almost three to one.',
        '8 flip-flops and 8 LUTs — one cell per register bank and one per verb.',
        '48 flip-flops and 24 LUTs — the decoder literal law prices the control at 24.',
        '13 flip-flops and 35 LUTs — one flip-flop per state and one LUT per literal of the decode.',
        '35 flip-flop cells and 13 four-input LUTs, plus one carry chain — and the shift verb bills zero LUTs, because a fixed shift is a rewiring.',
      ],
      answer: 4,
      explain: 'Correct — the tally: the banks are PC 5, AR 5, DR 8, IR 8, AC 4, E 1, the ring 3 and the run flag 1, for 35 flip-flop cells; the combination is the adder’s 4 LUTs on the dedicated carry chain, the incrementer’s 5, the decode’s 1 and the next-state logic’s 3 — 13 LUTs; and shl bills zero, the rewiring. Option 0 swaps the census’s two columns — 35 is the cell count, 13 the LUT count. Option 1 counts banks, not cells: eight banks hold thirty-five flip-flops between them. Option 2 double-counts on both sides: the literal law’s 24 prices a flat 5.3 gate decode, not the LUT mapping, and no register count in the machine reaches 48. Option 3 inverts the tally and invents a per-literal LUT the fabric does not sell.',
    },
    {
      q: 'The doubling program runs: LDA 6 loads the witness word 1011 into AC, then SHL executes. What do AC and E hold afterwards?',
      options: [
        'AC = 1011, E = 0 — the shift is a rotation, and rotation loses nothing.',
        'AC = 0110, E = 0 — the shift moves the bits but the flag stays clear, since no carry was generated.',
        'AC = 10110, E = 0 — the register grows a fifth bit to hold the doubled word, twenty-two.',
        'AC = 0110, E = 1 — the lost MSB lands in the carry flag: the truncation law at work.',
        'AC = 0100, E = 1 — the doubling of the banked witness 1010, not of our word 1011.',
      ],
      answer: 3,
      explain: 'Correct — 1011 is eleven, doubled is twenty-two, $10110$ in binary; the 4-bit register keeps the low nibble 0110 and the lost MSB stands in E — the truncation law, the same law as the banked witness 1010 + 1010 = 10100 with register 0100, one word over. Option 0 confuses the verbs: rotation is 7.4’s circulate — cil 1011 → 0111 wraps the bit around — while shl hands it to the flag. Option 1 loses the flag: the departing MSB is exactly what E exists to catch, and no other mechanism reports the loss. Option 2 forgets the width: AC is four flip-flops, four cells, four bits; the fifth bit of the answer lives in E and nowhere else. Option 4 quotes the banked cousin’s numbers — the word 1010 doubling to 0100 — but our program loads the witness word 1011 from M[6], and its doubled nibble is 0110.',
    },
  ] },

  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Walk the fetch of the program’s third instruction — the word at M[2] is 011 01000, the STA 8 — pulse by pulse: name each interval’s transfers and give the register ledger after T2, then say what T3 does.',
        solution: [
          'Take the state after the previous instruction: PC = 00010, the ring in T0, the machine about to fetch word 2 — every fetch begins identically, which is the point of the shared spine.',
          'So, T0 speaks AR ← PC: AR = 00010, the memory’s address port aimed at word 2. T1 speaks twice: IR ← M[AR] loads $011\\;01000$ and PC ← PC + 1 counts to 00011 — the machine is already aimed at the HLT word.',
          'Now, T2 peels and decodes: AR ← IR(4:0) loads 01000 — decimal 8, the destination address — and the 3-to-8 decoder reads IR(7:5) = 011: the STA path.',
          'Check the ledger after T2: PC = 00011, AR = 01000, IR = $011\\;01000$ — the fetch complete, the verb chosen, the address already staged.',
          'Hence T3, the verb’s single pulse: M[AR] ← AC writes the accumulator into word 8, and the ring returns to T0 for the HLT fetch — four pulses for the whole instruction.',
        ],
        answer: 'After T2: PC = 00011, AR = 01000, IR = 011 01000. At T3 the write verb M[AR] ← AC stores AC into word 8; the STA path is T0-T3, four pulses.',
      },
      {
        q: 'Price the seven verbs. Which fetch move owns arithmetic of its own, and what does it bill on the fabric? Which verb bills zero? Which two verbs share one port, and under which chapter’s law?',
        solution: [
          'Take the fetch quartet first: the move (AR ← PC) and the read (IR ← M[AR]) are routing, not arithmetic; the extract (AR ← IR(4:0)) is wiring.',
          'So, the one fetch move with arithmetic is the increment, PC ← PC + 1 — the 7.2 counter craft wired into the program counter so counting never queues for the ALU; the fabric panel bills it 5 LUTs.',
          'Now, the zero: the extract bills no logic at all — the address field is a subset of IR’s output wires, pure copper, 0 LUTs.',
          'Check the shared port: the read (IR ← M[AR], DR ← M[AR]) and the write (M[AR] ← AC) are duals — swap source and destination, the way 2.2’s duality craft swaps $+$ with $\\cdot$, and one port serves both directions.',
          'Hence the prices: one verb at 5 LUTs, one at 0, one port serving two verbs — and the arithmetic verb E,AC ← AC + DR at 4 LUTs plus the carry chain, reserved for the decoded instructions.',
        ],
        answer: 'The increment PC ← PC + 1 — 5 LUTs of counter craft outside the ALU; the extract AR ← IR(4:0) bills 0 LUTs; the read and write share the one memory port as 2.2-duals.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Swap the data word: let M[6] hold 0000 1010 — the banked cousin witness — with the program unchanged (M[0] LDA 6, M[1] SHL, M[2] STA 8, M[3] HLT). Trace the run and give the final ledger and the pulse count.',
        solution: [
          'Take the program as stored: only word 6 changes — the code is untouched, which is the whole lesson of the stored program: data and code live in one store, and changing the data changes nothing else.',
          'So, the LDA — five pulses T0-T4: the fetch loads $001\\;00110$ and steps PC to 00001; T3 reads $0000\\;1010$ into DR; T4 lands AC = 1010.',
          'Now, the SHL — four pulses: the fetch loads $100\\;00000$, PC steps to 00010, decode 100; at T3, E,AC ← shl(AC): 1010 → 0100 with E = 1 — the banked truncation witness 1010 + 1010 = 10100, register 0100, played as a program.',
          'Check the STA — four pulses: fetch loads $011\\;01000$, PC steps to 00011, AR ← 01000; at T3, M[8] ← AC stores $0000\\;0100$.',
          'Hence the HLT — four pulses: fetch loads $101\\;00000$, PC steps to 00100; at T3, run ← 0. Final ledger: PC = 00100, AC = 0100, E = 1, M[8] = $0000\\;0100$; the run cost 5 + 4 + 4 + 4 = 17 pulses, unchanged.',
        ],
        answer: 'AC = 0100 with E = 1 — the banked truncation witness executed; M[8] = 0000 0100, PC ends 00100, and the run still costs 17 pulses: the program is untouched by its data.',
      },
      {
        q: 'Audit two glitches. First: a power-up irregularity fetches the data word 0000 1100 as an instruction — what does the machine do? Second: the ring itself powers up in state T6 — where does the machine go, and when?',
        solution: [
          'Take the first glitch: the stray word 0000 1100 enters IR, and the decoder reads IR(7:5) = 000 — a spare opcode, one of the three the design audited.',
          'So, its fate is the trap: all three spares — 000, 110 and 111 — decode to the halt path, so at T3 the run flag clears instead of any verb firing: the machine stops rather than execute a nonsense instruction. Glitch contained in one instruction cycle.',
          'Now, the second glitch: the ring in T6, a state no path visits. The don’t-care decode set next(T5) = next(T6) = next(T7) = T0, so on the very next pulse the ring walks home to T0.',
          'Check the recovery: from T0 the machine fetches whatever PC names — the program begins mid-stream if PC was also scrambled, which is why real machines reset PC too, by the same direct-input ritual of 6.1 that HLT uses.',
          'Hence both audits pay off: no code the registers can hold is undecided — the opcode trap stops a stray word, the state herd returns a stray pulse, and neither glitch can make the machine run a verb that was never designed.',
        ],
        answer: 'The stray word decodes to the spare opcode 000 — the trap: halt at T3, no verb runs. The stray state T6 herds home: one pulse to T0, then a normal fetch; both spares were decided at design time.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Rebuild the fabric census from the anatomy: tally the flip-flop cells bank by bank, then the LUTs function by function, and justify the zero that the shift verb bills.',
        figures: [{ caption: 'The fabric panel: the 35 flip-flop cells and 13 LUT cells in strips, the register column, the logic ledger with the shl’s honest zero, and the 6.8 ns timing witness — the doorstep machine priced as the synthesis flow would report it.', svg: dld103FabricPanelSvg() }],
        solution: [
          'Take the state first, bank by bank: PC 5, AR 5, DR 8, IR 8, AC 4, E 1, the timing ring 3, the run flag 1 — the skeleton is $5 + 5 + 8 + 8 + 4 + 1 + 3 + 1 = 35$ flip-flop cells.',
          'So, the combination, function by function: the adder is 4 LUTs — one per sum bit — with the carries riding the dedicated chain that keeps 4.2’s architecture intact; the incrementer is 5, one per PC bit; the opcode decode is 1; the ring’s next-state logic is 3 — 6.4’s excitation maps minimised inside the mapping.',
          'Now, the zero: the shift verb bills 0 LUTs because a fixed shift is a rewiring — AC’s MSB line routes to E’s input and the rest shift by copper, exactly as 7.1’s shift register was always flip-flops and wires.',
          'Check the total: $4 + 5 + 1 + 3 + 0 = 13$ four-input LUTs, one carry chain, 35 cells — and the store rides apart as a block RAM or as $32 \\times 8 = 256$ distributed bits.',
          'Hence the report the tool would print: 35 FF, 13 LUTs, 1 carry chain — every line a banked chapter: 6.1’s cells, 4.2’s adder, 7.2’s counter, 5.3’s decode, 3.2’s minimisation.',
        ],
        answer: '35 flip-flop cells; 13 four-input LUTs — adder 4 + carry chain, incrementer 5, decode 1, next-state 3 — and the shl bills 0 because a fixed shift is pure rewiring; the store is a block RAM or 256 LUT bits.',
      },
      {
        q: 'The memory’s second costume: bank the 32 × 8 store as distributed ROM built from LUT bits instead of a block RAM. How many bits, how many four-input LUTs, and what does the machine’s whole census become? Say which chapter’s idea the costume is.',
        figures: [{ caption: 'The fabric panel again, for the ledger it starts: 13 LUTs of combination beside 35 flip-flop cells — the distributed-ROM costume adds its LUT bits to the left column’s census.', svg: dld103FabricPanelSvg() }],
        solution: [
          'Take the store’s size: 32 words of 8 bits — $32 \\times 8 = 256$ stored bits, every one of which must live somewhere on the fabric if there is no block RAM.',
          'So, price the costume: a four-input LUT stores $2^4 = 16$ bits — the census echo one last time — so the store costs $256/16 = 16$ LUTs as distributed ROM.',
          'Now, grow the census: the machine’s combination was 13 LUTs; the store adds 16 more, and the whole machine becomes $13 + 16 = 29$ four-input LUTs plus the 35 flip-flop cells.',
          'Check the trade: the block RAM costume keeps the 13-LUT census and hides the store in the memory unit’s own array — 7.3’s architecture; the distributed costume spends fabric to keep the store visible as logic.',
          'Hence the idea the costume wears: 5.4’s logic-as-memory, at cell scale — the ROM that stored a truth table in chapter 5 and the LUT that stored a function in chapter 9 are the same device now storing the program itself.',
        ],
        answer: '256 LUT bits — $32 \\times 8 = 256$ — which is 16 four-input LUTs at 16 stored bits each; the whole census grows to 29 LUTs (13 + 16) beside the 35 flip-flop cells: 5.4’s logic-as-memory, storing the program itself.',
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 10.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson103: Lesson = {
  id: 'dld-the-doorstep-register-level-machines',
  number: '10.3',
  title: 'The Doorstep: Register-Level Machines',
  concepts: ['the register census: PC, IR, MAR, MDR, ACC plus the ALU and the control unit', 'the fetch cycle’s four register transfers walked transfer by transfer', 'the seven-transfer add-from-memory census', 'the control unit as a state machine at machine scale', 'the encoding-width census and the hardwired-versus-microcoded trade', 'the machine on the flow: the same machine in an HDL, mapped to fabric', 'the doorstep census: COA, ToC, the C book, the OS book'],
  objectives: ['name every register of the doorstep machine and its ch.7 job', 'walk the fetch cycle transfer by transfer, naming the gates that open', 'count and time the add instruction’s register transfers', 'build the control unit’s state diagram from the transfer sequence', 'read a small machine’s RTL description and say what the flow does with it', 'state honestly where each shelf book takes this machine'],
  prerequisites: ['dld-the-map-from-axioms-to-data-paths', 'dld-register-transfer-language', 'dld-memory-unit-logic-level'],
  sources: ['cs-dld-mano-ch5', 'cs-dld-proglogic-census'],
  blocks: [...blocks103a, ...blocks103b, ...blocks103c],
}

export const chapter10: Chapter = {
  number: 10,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary:
    'The last chapter puts the whole book on one page: the map from one tiny law to a working data path, the craft census that prices every trick you now own, and the doorstep machine — a real stored-program computer of thirty-five flip-flops that loads a word, doubles it, stores it and stops. Cross it, and the next shelf builds the processor.',
  status: 'complete',
  lessons: [
    lesson101,
  lesson102,
  lesson103,
  ],
  plannedLessons: [],
}
