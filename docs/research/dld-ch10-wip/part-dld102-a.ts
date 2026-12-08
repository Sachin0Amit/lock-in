import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The census of the hands' },
  {
    kind: 'para',
    text: "Chapter 10.1 handed you a map. It walked the layers in order — binary systems (with 1.1's two levels, bit and gate, already living there) sitting under Boolean algebra, Boolean algebra under simplification, simplification under combinational design, combinational circuits under sequential logic, the clockless edge of chapter 8 beside them, then the modern arc of chapter 9, and at the very top the machine that chapter 10 is building — and for every layer it named the ideas you should now own. A map tells you what each layer **is**. This lesson asks the plainer and harder question: what must your hands be able to **do**? The examiner's sheet never says 'explain the layer census'. It says: minimise this function, design this counter, price this path, compute this difference, say what the flow does with this description.",
  },
  {
    kind: 'para',
    text: "So here is the honest framing first, because this book has never once sold you a romance. Gate-style numericals and university problem sets are the examination's shape, and that shape is not a mystery: every numerical this field can ask — in the GATE paper's Digital Logic section, in a university final, in a qualifying drill — is one of **five crafts**. Five. Not fifty, and not a vague 'general problem-solving': five repeatable moves, each resting on a tool you have already met in these nine chapters, each carried below by a fully worked flagship of our own composition — exam-style labelled, never a line claimed from a real paper. Run the five flagships cold and you can run the register; that is the whole promise of this census, and the rest of the lesson has to earn it.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The census claim',
    text: "Every numerical the examiner can set is one of five crafts: **the map method** (chapter 3), **counter design** (chapter 6), **timing analysis** (chapter 7), **number-system arithmetic** (chapter 1), and **the modern arm** — RTL read against the flow (chapter 9). Each craft gets its tool, its flagship and its trap below, and the closing census table assembles all five onto one page you should be able to rebuild from memory on any examination morning. Strong claims are cheap; worked flagships are not — read on.",
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '**The map method** — the Karnaugh map and its grouping law: plot the ones, group in powers of two, wrap the sheet’s edges, read the cover (3.1–3.2).',
      '**Counter design** — the excitation-table walk: fix the sequence, count the flip-flops, minimise, and settle the fate of every unused state (6.4).',
      '**Timing analysis** — the delay arithmetic: add the stages, add the setup, and state the ripple-versus-synchronous trade honestly (7.2).',
      "**Number-system arithmetic** — the complements: invert, add one, add, and let the discarded carry fall off the register (1.3).",
      '**The modern arm** — RTL read against the flow: name the stations that touch a description, say what each verifier checks, and count the LUTs (9.1–9.3).',
    ],
  },
  {
    kind: 'para',
    text: "Read each craft the same way, because the lesson keeps one discipline throughout. First the **tool** — the law or table the craft reaches for, stated in a line. Then the **flagship** — a complete numerical with every number printed and every step justified. Then the **trap** — the exact place where marks go to die, because knowing the trap is half the speed. The crafts you have drilled longest (the map, the counter, the clock) get the deepest treatment because they carry the deepest marks; the two quick ones (complements, the flow) are banked as fast, certain marks. Cross-references run all the way back to chapter 1, because a synthesis chapter that never looked backwards would be a fraud.",
  },
  {
    kind: 'para',
    text: "One more word on honesty before the hands move. Nothing below is a past-paper question: the flagships are our own compositions, built from the same pinned numbers the whole book has used, labelled 'exam-style' only to tell you the SHAPE is the examiner's. When the census says 'this is what gets asked', it means the move, not the memorandum. The GATE paper's Digital Logic section and every university final in the field draw from the same five moves because the subject only HAS five moves — the layers of 10.1 are what the moves move.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Craft census',
        def: 'the register of the five repeatable moves — the map method, counter design, timing analysis, number-system arithmetic, and the modern arm — into which every settable numerical falls.',
      },
      {
        term: 'Flagship',
        def: "our name for a craft’s fully worked exemplar: a complete numerical with every number printed and every step justified, composed for this book and exam-style labelled — never copied from a real paper.",
      },
      {
        term: 'Numerical',
        def: 'an examination task whose answer is a number, a bit pattern, an equation or a delay — the askable form of the whole book.',
      },
      {
        term: 'Drill',
        def: 'the repeated running of a flagship until the move is automatic; each craft below closes with its drill, named in the census table.',
      },
    ],
  },
  { kind: 'heading', text: 'Craft 1 — the map method' },
  {
    kind: 'para',
    text: "The tool is the Karnaugh map of 3.1 and its one law. A $k$-variable map holds $2^k$ cells — 8 for three variables, 16 for four, 32 for five in two 16-cell layers — with the cells laid out in Gray-code order so that horizontal and vertical neighbours differ in exactly one variable. The grouping law then does all the work: **a group of $2^g$ cells eliminates $g$ variables**. One cell keeps every literal; a pair kills one variable; a quad kills two; an octet kills three; the whole sixteen-cell sheet is the constant 1. And because the sheet folds — left edge against right, top against bottom — the wrap law of 3.1 makes the four corners a legitimate quad, which is the single fact examiners love most about this tool.",
  },
  {
    kind: 'formula',
    name: 'The grouping law',
    latex: '2^g \\text{ cells in one group} \\;\\;\\Rightarrow\\;\\; g \\text{ variables eliminated}',
    note: 'the reach-for table: 1, 2, 4, 8 and 16 cells eliminate 0, 1, 2, 3 and 4 variables. A group must be a power of two in size and a rectangle on the folded sheet — a corner-touching quad is as legal as a centre block.',
  },
  {
    kind: 'para',
    text: "Now the flagship, and watch how little the examiner has to give you. The paper says: minimise $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$. Eight scattered indexes out of sixteen — the Σ-list is honest but unreadable, and that is the point: no cover was ever found by staring at a list. Your first move is to refuse the noise and plot. Once the ones sit on the sixteen-cell sheet, the map hands back the shape the list was hiding — two groups of four, and a collapse nobody would guess from the Σ-line.",
  },
  {
    kind: 'figure',
    caption: "The flagship map: $F(A,B,C,D) = \\Sigma m(0, 2, 5, 7, 8, 10, 13, 15)$ on the sixteen-cell sheet. The blue dashed corner cells are the wrapping group $B'D'$ — the wrap law of 3.1 collects all four corners into one quad — and the green centre block is $BD$. Together they collapse to $F = B \\odot D$.",
    svg: dld102FlagshipMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the flagship map cell by cell',
    steps: [
      "Take the sixteen-cell sheet: rows $AB$ in Gray order 00, 01, 11, 10, columns $CD$ in the same order, so adjacent cells — including edge-wrapped neighbours — differ in exactly one variable.",
      "So, plot the eight ones: $m0$ (0000) at the top-left corner, $m2$ (0010) at the top-right, $m8$ (1000) at the bottom-left, $m10$ (1010) at the bottom-right, and the centre four $m5$, $m7$, $m13$, $m15$. The list called them scattered; the sheet calls them two shapes.",
      "Now, hunt the biggest groups: the four corners $m0$, $m2$, $m8$, $m10$ all have $B = 0$ and $D = 0$ — the wrap law makes them one quad, worth $B'D'$. The centre four $m5$, $m7$, $m13$, $m15$ all have $B = 1$ and $D = 1$ — a plain quad, worth $BD$.",
      "Check the cover: every one is gathered ($4 + 4 = 8$ cells), no zero is touched, and neither group can grow — the corners cannot absorb a neighbour without leaving $B'D'$, and the centre cannot absorb one without leaving $BD$.",
      "Hence $F = B'D' + BD$, and the two terms say one thing: $F$ is 1 exactly when $B$ and $D$ agree — which is the XNOR, $F = B \\odot D$. Four variables collapse to a two-variable statement.",
      "Verify on all sixteen rows: the engine check runs the cover and the XNOR side by side, and they agree everywhere — the table below prints the whole witness.",
    ],
  },
  {
    kind: 'derivation',
    title: 'From the cover to the collapse',
    statement: "The cover F = B′D′ + BD hides an equality; the algebra finds it in two moves.",
    steps: [
      {
        label: 'Write the cover',
        formula: "F = B'D' + BD",
        explanation: "the map’s answer: two quads, four literals gone — $A$ and $C$ never appear because both groups eliminated them.",
      },
      {
        label: 'Recognise the pattern',
        formula: 'F = 1 \\iff (B = D)',
        explanation: "the first term fires when $B$ and $D$ are both 0, the second when both are 1 — the two rows of agreement. A function that fires on the agreement of two variables is their equality detector.",
      },
      {
        label: 'Name the gate',
        formula: 'F = B \\odot D',
        explanation: "the XNOR — 2.4's census lists it among the standard gates, and 1.5's parity generator met its cousin the XOR $B \\oplus D$, which fires on disagreement instead.",
      },
    ],
    result: "Four variables collapse to a two-variable statement: $F = B \\odot D$ — the map found the equality that the Σ-list hid.",
  },
  {
    kind: 'table',
    caption: "The sixteen-row verification: the Σ-list, the cover $B'D' + BD$, and the collapse $B \\odot D$ agree on every row — the engine check printed in full.",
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
    text: "A four-variable minimisation whose answer is a two-variable gate: that is the map method at its best, and the punchline is worth naming. The XNOR is the equality detector — 2.4's gate census carries it as a standard gate for exactly this reason, and 1.5's parity generator met the same shape on the disagreement side, where $B \\oplus D$ fires instead. When a cover reduces to a single $\\odot$ or $\\oplus$ of two variables, stop: you have found not just a cheap cover but the function's real name. And 2.1's duality craft reminds you the sheet reads the other way too — group the eight zeros and the dual cover falls out — the same law wearing its dual coat.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Karnaugh map',
        def: "the $2^k$-cell plotting sheet of 3.1: cells in Gray-code order so that neighbours — including wrapped edge neighbours — differ in exactly one variable.",
      },
      {
        term: 'Group',
        def: 'a power-of-two block of cells all holding 1; a group of $2^g$ cells eliminates $g$ variables from the term it contributes.',
      },
      {
        term: 'Wrap law',
        def: "the map folds: its left edge meets its right and its top meets its bottom, so corner cells are neighbours and the four corners can form one quad.",
      },
      {
        term: 'XNOR',
        def: "the equality gate: $B \\odot D$ is 1 exactly when $B$ and $D$ agree — the agreement-side cousin of the XOR of 1.5's parity work.",
      },
    ],
  },
  { kind: 'heading', text: 'Craft 2 — counter design' },
  {
    kind: 'para',
    text: "The tool is the design walk of 6.4 — the sequential heir of 4.1's six-step discipline — and it has five steps you should be able to recite: fix the sequence, count the flip-flops, build the excitation table, minimise the excitation functions, and settle the fate of every unused state. The last step is the one beginners skip and examiners probe, because a counter is not just the states it visits — it is also the states it must never visit but might, on a cold start or a glitch, be dumped into. And the code you choose for the states is 6.3's state-assignment question in the small: binary here, one-hot or Gray or shift elsewhere — and the code chooses the traps. The flagship is the honest first example: a binary mod-6 counter.",
  },
  {
    kind: 'para',
    text: "Count first, in the smallest honest currency. Six states need $\\lceil \\log_2 6 \\rceil = 3$ flip-flops — three bits give $2^3 = 8$ cells, and $8 - 6 = 2$ codes are spare. The six used states are 000 through 101, counting in plain binary; the spare pair is 110 and 111, sitting at the top of the code. What that pair DOES is not decided by the count — it is decided by your excitation equations, and that is where this design earns its name: get the equations right and the spare pair heals itself; get them wrong, or ignore them, and the counter has a locked room in it.",
  },
  {
    kind: 'figure',
    caption: "The mod-6 state ring: six used states 000 → 101 on three flip-flops, with the spare pair 110/111 marked at the centre healing back to the ring (110 → 111 → 000). The inset is the banked ch.7 cousin — the mod-6 Johnson counter in shift code — whose spare pair 010 ↔ 101 is a stuck pair needing a forced reset: the same N, a different code, a different trap.",
    svg: dld102Mod6RingSvg(),
  },
  {
    kind: 'para',
    text: "The walk itself runs on the JK excitation table banked in 6.1, and the table's whole kindness is the don't-care. When a flip-flop must hold 0, the table says $J = 0, K = \\times$ — the K input simply does not matter. When it must set, $J = 1, K = \\times$; when it must reset, $J = \\times, K = 1$; when it must hold 1, $J = \\times, K = 0$. Every $\\times$ in the walk is a gift to the next step's minimisation, and the craft is to spend them well. The table below walks all six transitions; read one row aloud — 'present 011, next 100' — and the rest write themselves. Reading the finished equations forward to predict behaviour, which is how we will interrogate the spare pair, is 6.2's analysis technique run in reverse.",
  },
  {
    kind: 'table',
    caption: "The mod-6 excitation walk on three JK flip-flops (A the most significant bit): present state, next state, and the required excitation at every flip-flop — with × marking the don’t-cares the minimiser will spend.",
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
      'Take the sequence: 000, 001, 010, 011, 100, 101, and back to 000 — count in binary, reset at 101, on three flip-flops A, B, C with A the most significant bit.',
      "So, run the JK table over every transition of every bit. The C bit is the honest one: it toggles at every single step, so $J_C = C'$ and $K_C = C$ — the classic toggle equations of 6.1.",
      "Now, the A bit: it must set only at 011 and reset only at 101; every other requirement is a don't-care. The three-variable maps — with the spare pair 110/111 as extra don't-cares — give $J_A = BC$ and $K_A = C$.",
      "And the B bit: set only at 001, reset only at 011, don't-care elsewhere. The maps give $J_B = A'C$ and $K_B = C$ — and note the quiet joke: all three K inputs read the same literal $C$.",
      "Check the whole set: $J_A = BC$, $K_A = C$, $J_B = A’C$, $K_B = C$, $J_C = C'$, $K_C = C$ — six equations, and every don’t-care either spent or safely ignored.",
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
        explanation: "with $B = 1, C = 0$: A holds ($J = K = 0$), B holds the same way ($J_B = A'C = 0$, $K_B = C = 0$), and C sets ($J_C = C' = 1$, $K_C = C = 0$). So 110 → 111.",
      },
      {
        label: 'At 111',
        formula: 'J_A = BC = 1, \\;\\; K_A = C = 1',
        explanation: "A toggles to 0; B resets ($K_B = C = 1$ with $J_B = 0$); C resets ($K_C = C = 1$ with $J_C = C' = 0$). So 111 → 000 — the ring resumes at home.",
      },
      {
        label: 'Hence the healing',
        formula: '110 \\to 111 \\to 000',
        explanation: 'no extra gates, no reset detector: the binary code bought self-correction for free, which is exactly what the shift code could not buy.',
      },
    ],
    result: 'The design is self-correcting: 110 → 111 → 000 → 001, and the count resumes. The trap the examiner probes is closed by the equations, not by luck.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The same N, a different code, a different trap',
    text: "Chapter 7 banked the cousin: a mod-6 Johnson counter on the same three flip-flops, but in shift code — 000 → 001 → 011 → 111 → 110 → 100, each state the previous one shifted with inverted feedback. Its spare pair is 010 and 101, and those two are STUCK: 010 → 101 → 010 forever, a two-state lock-up the shift register can never leave. The banked fix is a forced reset — extra logic that detects the lock and drives the counter back to 000. Same N, same flip-flop count, different code: the binary counter's spare pair heals in two steps, while the Johnson's needs the forced reset of 7.5. When you design a counter you are always choosing a code, and the code chooses its traps.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Excitation table',
        def: "the design table of 6.1: for every present-to-next transition, the flip-flop inputs required — with don’t-cares wherever an input cannot affect the outcome.",
      },
      {
        term: 'Unused state',
        def: 'a code the counter never visits on purpose — for the binary mod-6, the pair 110 and 111; its behaviour is fixed by the excitation equations, not by the count.',
      },
      {
        term: 'Self-correcting counter',
        def: 'a counter whose unused states lead back into the used ring within a few clocks — our mod-6 heals 110 → 111 → 000 with no extra gates.',
      },
      {
        term: 'Johnson counter',
        def: "the shift-code counter of ch.7: $k$ flip-flops ring through $2k$ states; the mod-6 cousin’s spare pair 010 ↔ 101 is stuck and needs the banked forced-reset correction.",
      },
    ],
  },
  {
    kind: 'para',
    text: "Two crafts down, and both are paper-static — gates and states, no clock anywhere in the arithmetic. But the examiner owns a stopwatch, and so does the synthesis flow: the third craft prices time itself, and it is the craft where a single forgotten term costs the whole question. After that, the fourth banks the quickest marks in the subject, and the fifth turns to the modern flow. The census keeps moving.",
  },
]
