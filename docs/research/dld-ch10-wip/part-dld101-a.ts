import type { Block } from '../../../src/data/library/types'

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
    text: 'One page, the whole book',
  },
  {
    kind: 'para',
    text: 'You opened this book with the smallest honest thing a circuit can say: a wire is at one of two levels (1.1). You close it with a machine that computes — registers feeding an arithmetic unit, a controller sequencing the transfers between them. Between those two sentences sits everything: ten chapters, fifty-two lessons — ch.1 with eight, ch.2 and ch.3 with five each, ch.4 through ch.7 with six, six, five and six, ch.8 and ch.9 with four each, and ch.10, this chapter, with three. This lesson is the first of the three: the map. It walks the book’s seven layers in order, and for each layer it says exactly two things — what the layer added, and what it honestly left for the next layer to finish.',
  },
  {
    kind: 'para',
    text: 'A layer is not a chapter. It is a rung. The census runs: binary systems (ch.1), Boolean algebra (ch.2), simplification (ch.3), combinational design (ch.4-5), sequential logic (ch.6-7), the clockless edge (ch.8), the modern arc (ch.9) — and then, standing on all seven, the machine of ch.10. Two chapters share a rung when they answer one question together: ch.4 and ch.5 both ask how to build combination, one at gate scale and one at block scale; ch.6 and ch.7 both ask what a circuit that remembers costs, one at circuit scale and one at system scale. The census is worth memorising now, because the rest of this chapter — the craft census of 10.2, the doorstep machine of 10.3 — assumes you can produce it on demand.',
  },
  {
    kind: 'figure',
    caption: 'The book as seven stacked layers: chapter numbers on the left, each layer’s addition on the right, one bridge arrow between every pair of layers, ending in the ch.10 chip — the assembly rather than an eighth layer. Read it bottom to top; that is the order the layers were built in.',
    svg: dld101SevenLayerSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure the way you will read the rest of the lesson: bottom to top. Each band is one layer, coloured by its stretch of the book — blue for the foundations, violet for the craft, green for memory, amber for the honest edge, red for the modern arc. The arrows between the bands are the lesson’s real content. Each one is a bridge sentence — an honest statement of what the lower layer handed up and what it could not finish — and the sections that follow simply say all seven bridge sentences out loud, with the lesson numbers attached. By the end, the stack stops being a table of contents and becomes a reading order: a dependency chain you can audit, and an exam shape you can predict.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why seven, not ten',
    text: 'Because layers are questions, not chapters. One question — what can a signal say? — takes ch.1 eight lessons to answer in full. Another — what happens when you remove the clock? — takes ch.8 only four. The layer census is the honest shape of the subject: binary systems, Boolean algebra, simplification, combinational design, sequential logic, the clockless edge, the modern arc, then the machine. Seven rungs, ten chapters, fifty-two lessons.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Layer',
        def: 'One rung of the map: a stretch of the book that answers one question and hands the next question to the rung above. Seven layers carry the book; ch.10 assembles rather than adds.',
      },
      {
        term: 'Bridge sentence',
        def: 'The map’s unit of reasoning: one honest sentence stating what a layer added and what it left unfinished. Every arrow in the layer figure is a bridge sentence waiting to be said aloud.',
      },
      {
        term: 'Census',
        def: 'A counted summary the book can prove: the fifty-two-lesson table of contents, the $2^k$-cell count of the map, the gate list of 2.4. This lesson argues mostly in censuses.',
      },
      {
        term: 'Reading order',
        def: 'The map’s deepest claim: the layers form a dependency chain — each assumes the one below — so the book reads in exactly one direction, bottom to top.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'A word on how the next sections proceed. Each stretch of the map gets the same treatment three times over: the layer’s lessons are named with their numbers, its flagship craft is shown in one worked line, and its bridge sentence closes the section. The section after those assembles all the layers into a single machine diagram — the lesson’s flagship figure — and the close argues that the map is a reading order rather than a convention, then hands you to 10.2’s craft census and 10.3’s doorstep. If, at the end, you can say every bridge sentence from memory and mean it, you own the book; the two remaining lessons of the chapter only test that ownership.',
  },
  {
    kind: 'heading',
    text: 'Layers one and two — countable signals and their algebra',
  },
  {
    kind: 'para',
    text: 'Begin at the bottom rung, because everything above stands on it. Lesson 1.1 made the book’s first promise: a signal is at one of two levels — and never anything else. That restraint is not a limitation; it is the source of all the value. A wire that can hold only two values is a wire you can count on, and a bundle of such wires is a number. Chapter 1 spent its eight lessons making the countable wire useful: 1.2 gave bases, so four wires can name ten as 1010; 1.3 gave complements, so subtraction can ride the adder; 1.4 gave floating point, so the same wires carry magnitudes; 1.5 gave parity, so a flipped bit announces itself; 1.6 gave codes, so a bundle can mean a digit, a letter, or a command. The bridge out of layer 1 is one clause: the two levels make signals arithmetic-safe — but nothing yet governs the arithmetic.',
  },
  {
    kind: 'para',
    text: 'The layer’s craft fits in one worked line. To subtract 3 from 7 in 4-bit two’s complement: negate 3 by inverting 0011 to 1100 and adding 1, giving 1101; then add, $0111 + 1101 = (1)0100$; the leading carry is discarded by the method’s own rule, and 0100 reads as 4, which is $7 - 3$. The same craft negates any nibble on demand — the two’s complement of 0101 is 1011, and the two’s complement of 1010 is 0110. Every bit of that paragraph is layer 1’s arithmetic, and every later chapter assumes you can do it in your sleep. That is what a foundation is: not the easiest material, just the material you are never allowed to think about again.',
  },
  {
    kind: 'para',
    text: 'Layer 2 is the law. Lesson 2.1 laid down Huntington’s postulates — six of them, arranged in pairs, every one stated in two forms, once for the join $+$ and once for the meet $\\cdot$, with the guarantee that the dual of every postulate is also a postulate. Lesson 2.2 turned that pairing into the duality craft: prove any theorem, swap $+$ with $\\cdot$ and 0 with 1 throughout, and you have proved the theorem’s twin for free. Lesson 2.4 counted the gates: AND, OR and NOT as voltages. That census is the moment the book crossed from mathematics into engineering — the algebra became physical, something a breadboard can obey. The table below is our own arrangement of the six, in the join–meet pairs the pins describe.',
  },
  {
    kind: 'table',
    caption: 'Huntington’s postulates (2.1) in join–meet pairs — our arrangement. Swap + with · and 0 with 1 and every row reads its own twin, which is why the dual of every postulate is also a postulate. P6 is layer 1 returning: the alphabet is the two levels of 1.1.',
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
    text: 'Watch the duality craft work once, because the whole chapter leans on it. Take a theorem from 2.2’s shelf, the domination law in its join form: $x + 1 = 1$. Swap $+$ for $\\cdot$ and 1 for 0 and the meet form appears, $x \\cdot 0 = 0$ — also a law, also provable, and free of charge. The gate census of 2.4 makes the pair physical: an OR gate with one input tied high outputs high forever; an AND gate with one input tied low outputs low forever. Two theorems, two wiring facts, one swap. Duality is not a curiosity of the algebra — it is a theorem factory, and it is why every minimisation rule in layer 3 comes in symmetric pairs.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Huntington, 1904',
    text: 'The six postulates are older than every gate in this book: E. V. Huntington published the axiomatisation in 1904, when a switching circuit was a switch and a relay. The map’s order is therefore not pedagogy alone — the law really did come first, and the hardware grew up underneath it. By the time 2.4’s census made the algebra physical, every postulate already had a wire waiting for it.',
  },
  {
    kind: 'para',
    text: 'What did layer 2 leave unfinished? Two things, and they are the same thing. The algebra knows nothing of size: a circuit with four inputs has sixteen rows in its truth table, and Huntington’s laws will not tell you that sixteen is already a lot of law to check by hand. And the algebra knows nothing of time: no postulate mentions delay, and a wire that is lawful at the end of the day may still be unlawful for a nanosecond on the way. Lawful but large is the state of the book at the end of ch.2; making large lawful things small is the next layer’s whole job, and it is done by drawing a picture.',
  },
  {
    kind: 'heading',
    text: 'Layers three and four — the craft of combination',
  },
  {
    kind: 'para',
    text: 'Layer 3 turns algebra into craft by drawing it. The map method (3.1-3.2) takes a function’s truth table and lays the rows out as cells: a k-variable map holds $2^k$ cells — eight for three variables, sixteen for four, thirty-two for five, drawn as two sixteen-cell layers. Adjacent cells differ in one variable, and the wrap law of 3.1 makes the drawing a torus: cells on opposite edges are neighbours, and so are the four corners. Then the grouping law does the minimisation by counting: a group of $2^g$ cells eliminates g variables — a pair kills one, a quad kills two, an octuple kills three. NAND and NOR universality (3.3) said one gate type suffices to build anything; don’t-cares (3.4) said some cells are free to be either value, and freedom is fuel. The bridge out of layer 3: the map makes small what the algebra made lawful — but small circuits are still answers, and nobody has yet asked how to ask the questions.',
  },
  {
    kind: 'formula',
    name: 'The grouping law',
    latex: '2^{g}\\ \\text{cells in one group} \\;\\Rightarrow\\; g\\ \\text{variables eliminated}',
    note: 'The whole of 3.2 in one line: one cell keeps all k variables, two cells kill one variable, four kill two, eight kill three, sixteen kill four. The map’s arithmetic is just counting powers of two — the census layer 1 taught, now drawn as a picture.',
  },
  {
    kind: 'derivation',
    title: 'The flagship map, collapsed',
    statement: 'Minimize the pinned flagship $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$ and read off exactly what the map killed.',
    steps: [
      {
        label: 'Count the census',
        formula: 'k = 4 \\Rightarrow 2^{4} = 16\\ \\text{cells}',
        explanation: 'A 4-variable map holds sixteen cells, one per minterm. The eight listed minterms are the 1-cells; the other eight are 0-cells. Nothing can be eliminated until cells are grouped.',
      },
      {
        label: 'Spot the two groups',
        formula: 'm(0,2,8,10)\\ \\text{and}\\ m(5,7,13,15)',
        explanation: 'One 4-cell group sits on the map’s corners and edges — cells 0, 2, 8 and 10 — and is lawful only because 3.1’s wrap law makes edges and corners adjacent. The second 4-cell group, cells 5, 7, 13 and 15, sits squarely inside the map.',
      },
      {
        label: 'Apply the grouping law',
        formula: 'g = 2 \\Rightarrow A, C\\ \\text{eliminated}',
        explanation: 'Each group of $2^2 = 4$ cells eliminates $g = 2$ variables. Both groups happen to kill the same pair, A and C, which is why the answer can drop to two literals.',
      },
      {
        label: 'Write the two-literal answer',
        formula: "F = B'D' + BD",
        explanation: 'The wrapped group reads $B’D’$; the inner group reads BD. The sum of the two groups is the whole function — no 1-cell is left uncovered, and no group can be enlarged.',
      },
    ],
    result: "Hence $F = B'D' + BD$ — four variables collapsed into a two-variable statement. Read as a single gate, that is $F = B \\odot D$ (B XNOR D), engine-verified on all sixteen rows: the map's census, grouping law and wrap law, working as one craft.",
  },
  {
    kind: 'para',
    text: 'Layer 4 turns method into discipline. The six-step procedure of 4.1 is the book’s assembly line — spec to table, table to expression, expression to map, map to circuit, circuit to verification — and its worked objects fill the chapter: the adders of 4.2 (the half-adder, with its sum $A \\oplus B$ and carry $A \\cdot B$, is the two-gate seed of every adder chain, and returns as this lesson’s walking example), the shift-and-add multipliers of 4.3, the converters of 4.4, the XOR craft of 4.5. The discipline matters more than any single object: it is a procedure a stranger can repeat, check, and trust — which is exactly what makes it automatable in layer 7, and worth automating.',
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
    text: 'Chapter 5 completes the layer with a shelf of larger blocks — the MSI census. Decoders turn an address into a one-hot line. Multiplexers turn selection into routing, and 5.2’s law is the shelf’s theorem: any function of n + 1 variables is reachable from an n-variable multiplexer. Comparators answer the order question — is A below B? And 5.4’s ROM and PLA store the truth table itself: logic as memory, a phrase to hold onto. The shelf matters for two opposite reasons. Downward, it is honest reuse — each block is layer-4 combination designed once by the six steps and then banked. Upward, it is foreshadowing — a ROM that stores a function’s table is one step from the LUT of 9.2, where the whole map layer lives again as addressed bits.',
  },
  {
    kind: 'table',
    caption: 'The MSI census of layer 4 — combinational building blocks that the assembled data path will bolt together. Every one of them is stateless: present inputs determine present outputs, and the past is invisible.',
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
    text: 'Count it once, read it three ways: a 4-variable map lays out $2^4 = 16$ cells; 5.2’s law reaches a 4-variable function with an 8-input, 3-select multiplexer; and 9.2’s LUT will store a 4-input function as $2^4 = 16$ addressed bits. Geometry in layer 3, routing in layer 4, memory in layer 7 — one power-of-two census wearing three costumes. The modern arc’s punchline is that the costumes are the same suit.',
  },
  {
    kind: 'para',
    text: 'What layer 4 leaves is stated in one word: statelessness. Every block in the census is a pure function — present inputs determine present outputs, and yesterday is invisible. The ROM of 5.4 flirts with memory, since it stores a pattern, but it cannot change what it stores while running. A machine that computes must remember where it is: which operand came first, which step is next, what the running total is. Layer 5 supplies exactly that, and pays for it with the book’s first genuine engineering trade — a price measured in nanoseconds. Before climbing, notice what the stack has become: signals that count, laws that govern, drawings that shrink, procedures that repeat. Everything a computer is will be built from those four abilities plus one more, which arrives with the next layer.',
  },
]
