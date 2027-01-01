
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
