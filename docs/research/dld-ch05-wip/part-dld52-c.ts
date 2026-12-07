// ---------------------------------------------------------------------------
// Seat 5.2 — part C (arc sections 5-7 + quiz + exercises): the quad 2-to-1
// word selector under its common E/S law, the GATE-lens residual drill with
// its worked exam item, the close that forwards to 5.3 — then the quiz
// (key V-DLD52 = [4, 1, 0, 2, 3]) and the six exercises. CS RUN 26
// whole-chapter swarm — single-part authoring (v9.1 law).
// Builder registry: this part DEFINES dld52QuadEsSvg() and
// dld52PatternGPanelSvg(); it CALLS dld52ResidualPanelSvg() and
// dld52DataWordStripSvg() (part-b builders; dld52Mux41Svg() is part a's) —
// all resolve in the same module after the orchestrator assembles the seat.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'


export function dld52QuadEsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 640 360" role="img" aria-label="The 74157-class quad 2-to-1 multiplexer: four 2-to-1 cells each reading an A input and a B input, all sharing one common select S and one common enable E; the truth strip shows E equal 1 silencing all four outputs on both S rows, E equal 0 with S equal 0 passing word A, and E equal 0 with S equal 1 passing word B.">`
  s += `<text x="320" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The quad 2-to-1 — one package, four selectors</text>`
  // four 2-to-1 cells, one package: data in from the left, Y out right, control from below
  for (let i = 0; i < 4; i++) {
    const x = 96 + i * 132
    s += `<rect x="${x}" y="56" width="84" height="56" rx="6" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.3"></rect>`
    s += `<text x="${x + 42}" y="88" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>2-to-1</text>`
    s += `<line x1="${x - 24}" y1="70" x2="${x}" y2="70" stroke="${accent}" stroke-width="1.6"></line>`
    s += `<text x="${x - 28}" y="74" text-anchor="end" font-size="12" fill="${accent}" ${halo}>A${i + 1}</text>`
    s += `<line x1="${x - 24}" y1="98" x2="${x}" y2="98" stroke="${accent2}" stroke-width="1.6"></line>`
    s += `<text x="${x - 28}" y="102" text-anchor="end" font-size="12" fill="${accent2}" ${halo}>B${i + 1}</text>`
    s += `<line x1="${x + 84}" y1="84" x2="${x + 106}" y2="84" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<text x="${x + 110}" y="88" font-size="12" fill="${ink}" ${halo}>Y${i + 1}</text>`
    s += `<line x1="${x + 28}" y1="112" x2="${x + 28}" y2="170" stroke="${ink}" stroke-width="1.3"></line>`
    s += `<circle cx="${x + 28}" cy="170" r="2.5" fill="${ink}"></circle>`
    s += `<line x1="${x + 56}" y1="112" x2="${x + 56}" y2="194" stroke="${warn}" stroke-width="1.3"></line>`
    s += `<circle cx="${x + 56}" cy="194" r="2.5" fill="${warn}"></circle>`
  }
  // the two common rails: one select, one enable
  s += `<line x1="60" y1="170" x2="576" y2="170" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="46" y="174" font-size="12" fill="${ink}" ${halo}>S</text>`
  s += `<line x1="60" y1="194" x2="576" y2="194" stroke="${warn}" stroke-width="1.6"></line>`
  s += `<text x="46" y="198" font-size="12" fill="${warn}" ${halo}>E</text>`
  // the E/S truth strip: four operating rows, three behaviours
  const rows = [
    { e: '1', s: '0', y: '0 0 0 0', r: 'silenced — S ignored', col: muted },
    { e: '1', s: '1', y: '0 0 0 0', r: 'silenced — S ignored', col: muted },
    { e: '0', s: '0', y: 'A1 A2 A3 A4', r: 'all four follow word A', col: accent },
    { e: '0', s: '1', y: 'B1 B2 B3 B4', r: 'all four follow word B', col: accent2 },
  ]
  for (let i = 0; i < 4; i++) {
    s += `<rect x="100" y="${244 + i * 26}" width="440" height="26" fill="${rows[i].col}" fill-opacity="0.08"></rect>`
  }
  s += `<rect x="100" y="228" width="440" height="120" fill="none" stroke="${muted}" stroke-width="1.3"></rect>`
  s += `<line x1="100" y1="244" x2="540" y2="244" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="140" y1="228" x2="140" y2="348" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="180" y1="228" x2="180" y2="348" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="380" y1="228" x2="380" y2="348" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<text x="120" y="238" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>E</text>`
  s += `<text x="160" y="238" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>S</text>`
  s += `<text x="280" y="238" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>Y1 Y2 Y3 Y4</text>`
  s += `<text x="460" y="238" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>behaviour</text>`
  for (let i = 0; i < 4; i++) {
    const rw = rows[i]
    const yTxt = 260 + i * 26
    const eCol = rw.e === '1' ? warn : ink
    s += `<text x="120" y="${yTxt}" text-anchor="middle" font-size="12.5" fill="${eCol}" ${halo}>${rw.e}</text>`
    s += `<text x="160" y="${yTxt}" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${rw.s}</text>`
    s += `<text x="280" y="${yTxt}" text-anchor="middle" font-size="12.5" fill="${rw.col}" ${halo}>${rw.y}</text>`
    s += `<text x="460" y="${yTxt}" text-anchor="middle" font-size="12" fill="${rw.col}" ${halo}>${rw.r}</text>`
  }
  s += `</svg>`
  return s
}


export function dld52PatternGPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 620 336" role="img" aria-label="The pattern panel for g equals Sigma m of 1, 3, 5, 6: the eight-row truth table grouped into four select pairs. Three pairs read zero then one, so their data lines are z; the xy equal 11 pair reads one then zero, so its data line is z prime. The data word is z, z, z, z prime.">`
  s += `<text x="310" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The pattern panel for g = Σm(1, 3, 5, 6)</text>`
  s += `<text x="310" y="40" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>selects (x, y), residual z — the column grouped into four pairs</text>`
  // left: the eight-row column of g
  const rows = [
    { x: '0', y: '0', z: '0', g: '0' },
    { x: '0', y: '0', z: '1', g: '1' },
    { x: '0', y: '1', z: '0', g: '0' },
    { x: '0', y: '1', z: '1', g: '1' },
    { x: '1', y: '0', z: '0', g: '0' },
    { x: '1', y: '0', z: '1', g: '1' },
    { x: '1', y: '1', z: '0', g: '1' },
    { x: '1', y: '1', z: '1', g: '0' },
  ]
  s += `<text x="56" y="58" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>x</text>`
  s += `<text x="86" y="58" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>y</text>`
  s += `<text x="116" y="58" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>z</text>`
  s += `<text x="156" y="58" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>g</text>`
  for (let i = 0; i < 8; i++) {
    const r = rows[i]
    const hot = r.g === '1'
    s += `<rect x="36" y="${64 + i * 22}" width="140" height="22" fill="${hot ? accent2 : muted}" fill-opacity="${hot ? 0.12 : 0.06}"></rect>`
    const yTxt = 79 + i * 22
    s += `<text x="56" y="${yTxt}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.x}</text>`
    s += `<text x="86" y="${yTxt}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.y}</text>`
    s += `<text x="116" y="${yTxt}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.z}</text>`
    s += `<text x="156" y="${yTxt}" text-anchor="middle" font-size="12.5" fill="${hot ? accent2 : muted}" ${halo}>${r.g}</text>`
  }
  s += `<rect x="36" y="64" width="140" height="176" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
  s += `<line x1="136" y1="64" x2="136" y2="240" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="36" y1="108" x2="176" y2="108" stroke="${muted}" stroke-width="1.1"></line>`
  s += `<line x1="36" y1="152" x2="176" y2="152" stroke="${muted}" stroke-width="1.1"></line>`
  s += `<line x1="36" y1="196" x2="176" y2="196" stroke="${muted}" stroke-width="1.1"></line>`
  // right: one cell per select pair, bracketed off its two table rows
  const cells = [
    { sel: 'selects 00 — g runs (0, 1) as z runs (0, 1)', d: 'data line I0 = z', col: accent },
    { sel: 'selects 01 — g runs (0, 1) as z runs (0, 1)', d: 'data line I1 = z', col: accent },
    { sel: 'selects 10 — g runs (0, 1) as z runs (0, 1)', d: 'data line I2 = z', col: accent },
    { sel: 'selects 11 — g runs (1, 0) as z runs (0, 1)', d: 'data line I3 = z′', col: accent2 },
  ]
  for (let p = 0; p < 4; p++) {
    const c = cells[p]
    const yc = 86 + p * 44
    s += `<line x1="182" y1="${67 + p * 44}" x2="182" y2="${105 + p * 44}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<line x1="186" y1="${yc}" x2="232" y2="${yc}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<polygon points="238,${yc} 230,${yc - 4} 230,${yc + 4}" fill="${muted}"></polygon>`
    s += `<rect x="240" y="${65 + p * 44}" width="300" height="42" rx="6" fill="${c.col}" fill-opacity="${p === 3 ? 0.1 : 0.08}" stroke="${c.col}" stroke-width="${p === 3 ? 1.4 : 1.3}"></rect>`
    s += `<text x="390" y="${82 + p * 44}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${c.sel}</text>`
    s += `<text x="390" y="${100 + p * 44}" text-anchor="middle" font-size="12.5" fill="${c.col}" ${halo}>${c.d}</text>`
  }
  // bottom: the data word the four pair-readings produce
  const vals = ['z', 'z', 'z', 'z′']
  for (let p = 0; p < 4; p++) {
    const bx = 260 + p * 62
    const col = p === 3 ? accent2 : accent
    s += `<rect x="${bx}" y="254" width="44" height="34" rx="6" fill="${col}" fill-opacity="${p === 3 ? 0.1 : 0.08}" stroke="${col}" stroke-width="1.4"></rect>`
    s += `<text x="${bx + 22}" y="276" text-anchor="middle" font-size="13" fill="${col}" ${halo}>${vals[p]}</text>`
    s += `<text x="${bx + 22}" y="304" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>I${p}</text>`
  }
  s += `<text x="246" y="276" text-anchor="end" font-size="11.5" fill="${muted}" ${halo}>data word</text>`
  s += `<text x="375" y="324" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>the regularity: g follows z, inverting only on the xy = 11 block</text>`
  s += `</svg>`
  return s
}


export const blocks52c: Block[] = [
  { kind: 'heading', text: 'The quad 2-to-1: one package, four selectors' },
  { kind: 'para', text: 'Every multiplexer met so far steers one bit at a time: a single output $Y$, a single selected line, one value delivered per decision. Real machines almost never want that. Real machines steer WORDS — a bus is a bundle of lines, a register holds a whole word, and a datapath moves operands in aligned slices, every bit of a value travelling together. The catalogue answers with the most numerous shape in the family: the **quadruple 2-to-1 multiplexer** — the 74157-class part — which packs four independent 2-to-1 multiplexers into one package. Mux number $i$ has two data inputs $A_i$ and $B_i$ and one output $Y_i$; the four data paths never touch one another. What the four DO share is the decision: one common select line $S$ runs to all four muxes, and one common enable line $E$ runs to all four.' },
  { kind: 'para', text: 'The part’s whole behaviour compresses into one law over the two control lines, pinned and engine-verified on all four $(E, S)$ rows. Set $E = 1$ and every output in the package is driven low: all four $Y_i$ read 0, whatever $S$ says and whatever rides on the eight data lines. Drop to $E = 0$ and the package speaks, with the common select taking over: $S = 0$ connects each mux to its $A$ line, so all four outputs follow word A together; $S = 1$ connects each to its $B$ line, so all four follow word B together. Written as algebra, one output reads $Y_i = E\'\\,(S\' A_i + S B_i)$ — and the shape should look familiar. In 5.1 the enable multiplied every decoder minterm, $Y_i = E \\cdot m_i$; here the same AND discipline has moved inside the data path, gating the little $S\' A_i + S B_i$ collector itself. Note the polarity honestly, because it bites: in 5.1’s wiring the enable spoke when high, while here, as this part is wired, $E = 1$ is the silence — an active-high disable — and the package passes data at $E = 0$.' },
  { kind: 'figure', caption: 'The 74157-class quad 2-to-1: four 2-to-1 cells in one package, every cell reading its $A_i$ and $B_i$ lines, all four steered by the common select $S$ (blue-black rail) and silenced by the common enable $E$ (amber rail). The truth strip is the pinned E/S law, engine-verified on all four $(E, S)$ rows: $E = 1$ drives all four outputs low on both $S$ rows; $E = 0$ with $S = 0$ passes word A; $E = 0$ with $S = 1$ passes word B.', svg: dld52QuadEsSvg() },
  { kind: 'para', text: 'Now read the part the honest way, because the pinout is trying to tell you something. Yes: it is four 2-to-1 multiplexers. But four muxes steered by one common binary decision select one PAIR of 4-bit words. Stack $A_1 A_2 A_3 A_4$ as word A and $B_1 B_2 B_3 B_4$ as word B: the package delivers word A whole or word B whole — one bit of the pair per mux, all four bits switched by the same $S$ in the same instant, with no way to tear a word down the middle. That is **word-wide selection**, and it is the natural width of steering in real machines: most routing decisions inside a datapath are binary — this source or that one, the old value or the new one — and they arrive a whole word at a time. It is also why the humble quad 2-to-1 outnumbers every grander member of the family in a catalogue: binary decisions come in word-sized handfuls, and this part makes exactly one binary decision, word-wide, in one package.' },
  { kind: 'para', text: 'The enable line, meanwhile, is doing quiet structural work: it is the expansion seam, playing exactly the role the enable played in 5.1’s decoder trees — where two enabled 2-to-4 decoders composed into one 3-to-8, each sub-decoder speaking only on its half of the address. Compose multiplexers the same way. Take two quad 2-to-1 packages. Feed words $W_0$ and $W_1$ to the first package’s A and B banks, and words $W_2$ and $W_3$ to the second’s; let the common $S$ of both packages read the low select bit $s_0$. Now drive the enables from the high bit: the first package’s $E = s_1$ — it is silenced exactly when $s_1 = 1$ — and the second’s $E = s_1\'$. Bit-wise OR the two packages’ outputs, four 2-input OR gates, and the composite is a 4-bit 4-to-1 word selector with selects $(s_1, s_0)$: when $s_1 = 0$ the second package drives zeros and the collector passes the first package’s word, $W_0$ or $W_1$ by $s_0$; when $s_1 = 1$ the roles swap and $W_2$ or $W_3$ passes. Two packages plus four gates — and the enables did all the joining.' },
  { kind: 'callout', tone: 'insight', title: 'Insight — why silence must be an active low', text: 'The composition above works only because a silenced quad DRIVES zeros. An OR gate treats 0 as its identity — $0 + x = x$ — so the speaking package’s word passes the collector untouched while the silenced one contributes nothing: the wired-OR seam of 5.1 all over again. Had the disabled outputs driven 1s, every composition would need inverted collectors; had they merely disconnected, the AND-OR skeleton could not reassemble the word at all, because combinational logic has no state called disconnected — a disabled path is DRIVEN to 0, exactly as the 4-to-1 anatomy showed for unselected data lines. The enable’s low-when-silenced behaviour is not a convention; it is what lets small multiplexers compose into large ones.' },
  { kind: 'terms', items: [
    { term: 'quad (quadruple) 2-to-1 multiplexer', def: 'One package holding four independent 2-to-1 multiplexers under one common select and one common enable — the 74157-class part; mux $i$ reads $A_i$ and $B_i$ and drives $Y_i$, and the four data paths never touch.' },
    { term: 'word-wide selection', def: 'Steering a whole multi-bit word between two source words by making the same select decision at every bit position at once — one bit of the word pair per mux, all bits switched together, no tearing.' },
    { term: 'active-high disable (as wired here)', def: 'This part’s silence convention: $E = 1$ drives all four outputs low regardless of $S$ and the data; the package passes data when $E = 0$. The AND discipline matches 5.1’s enable — the polarity is this part’s wiring.' },
    { term: 'expansion seam', def: 'The enable’s second job: silencing all but one contributor so several small muxes OR-compose into a bigger one — the role the enable played in 5.1’s decoder trees.' },
  ] },
  { kind: 'heading', text: 'The GATE lens: the residual method as a speed drill' },
  { kind: 'para', text: 'The exam’s Digital Logic paper has a closed-form favourite here: hand over a $\\Sigma m$-list of $n{+}1$ variables and ask for the multiplexer realization, against the clock. The slow road always works — write the full truth table, copy the column onto an 8-to-1’s data lines — but it burns minutes you do not have. The residual method from the previous section is the fast road, and it deserves drill status: $n$ selects, one residual variable, four possible pair-readings, and the data word falls out in one sweep of the list. Both pinned witnesses show the shape. On selects $(x, y)$, $f = \\Sigma m(0, 1, 3, 6)$ collapses to $[1, z, 0, z\']$, and $g = \\Sigma m(1, 3, 5, 6)$ collapses to $[z, z, z, z\']$ — the second so regular it looks like a trick, and the exercise set builds its pattern panel to show why it is no trick at all. Here, work one fresh item at exam pace.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — four pair-readings, one sweep, no maps', text: 'The drill, whole: sweep $z$ across $(0, 1)$ inside each select block and read the pair of column values. $(0, 0)$ is a dead block — write 0. $(1, 1)$ is alive — write 1. $(0, 1)$ follows the residual — write $z$. $(1, 0)$ inverts it — write $z\'$. The traps are as standard as the drill: reading the pair in the wrong $z$-order (every $z\'$ turns into a $z$), promoting the wrong variables to selects (the list’s HIGH bits spell the select patterns; its low bit is the residual), and forgetting the size law — an $(n{+}1)$-variable function needs only a $2^n$-to-1 mux, so three variables mean four data lines, not eight. Practise until the sweep is reflex: list in, word out.' },
  { kind: 'example', title: 'Illustration 3. The exam-speed residual: $h = \\Sigma m(2, 4, 5, 7)$ of $(x, y, z)$ on selects $(x, y)$', steps: [
    'Take the list $\\{2, 4, 5, 7\\}$ and mark the column: $h = 1$ on inputs $010, 100, 101$ and $111$, and $h = 0$ on $000, 001, 011$ and $110$.',
    'So, sweep block 00 (indices 0, 1): the column reads $(0, 0)$ — a dead block, so $I_0 = 0$.',
    'Now block 01 (indices 2, 3): the column reads $(1, 0)$ — the exact reverse of $z$, so $I_1 = z\'$; and block 10 (indices 4, 5): the column reads $(1, 1)$ — alive at both, so $I_2 = 1$.',
    'Now block 11 (indices 6, 7): the column reads $(0, 1)$ — following $z$, so $I_3 = z$.',
    'Check the word $[0, z\', 1, z]$ against the list on all eight rows: $I_0 = 0$ kills 000 and 001; $z\'$ fires 010 and silences 011; the constant 1 fires 100 and 101; $z$ fires 111 and silences 110 — ones exactly at $2, 4, 5, 7$.',
    'Hence $h$ rides a 4-to-1 with data word $[0, z\', 1, z]$ — four pair-readings and one verification sweep, the whole exam item done in about a minute of honest work.',
  ] },
  { kind: 'para', text: 'Notice what the drill rewards: not algebra — disciplined reading. The minterm indices already carry the block structure: the high two bits of each index ARE the select pattern, and the low bit is the residual, so the sweep never opens a truth table; it reads the list. The word it produces is self-auditing too — run the word back against the list, as the Check step just did, and any reversed pair or misassigned block surfaces at once. That is the same minterm machinery chapter 2 built and chapter 3’s maps exploited; the residual method simply refuses to draw the map. And when 5.4 stores whole truth tables in silicon, the data word computed here becomes the stored word — selection turned lookup, made permanent. One habit is worth forming now: read the SHAPE of the word you produced. Constants only, and the selects alone decide the function; a word full of $z$’s, and the function follows the residual nearly everywhere. The synthesis exercise below drills exactly that reading.' },
  { kind: 'heading', text: 'Closing: from selecting data to judging it' },
  { kind: 'para', text: 'This lesson followed one device from dial to law. The multiplexer began as a switch — many sources, one channel — and ended as algebra: $Y = I_{2s_1 + s_0}$, a decoder with the OR gate already wired in, its AND bank announcing an address while its collector conducts the chosen payload. We wired a whole truth-table column onto data lines, squeezed eight rows into four with the residual trick, and steered entire words with the quad 2-to-1 and its common select and enable. Every one of those moves was selection: the machine moves data but never evaluates it — asks WHERE, never HOW MUCH. The next lesson turns the question around: from selecting data to JUDGING it. The magnitude comparator asks which of two words is worth more and answers with a verdict; the decimal adder counts in tens, patching binary sums back into the decimal alphabet that chapter 1’s codes promised. Selection asked where; judgement asks how much — and you already own every gate it needs.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A 4-to-1 multiplexer holds the pinned sample word $I_0 I_1 I_2 I_3 = 1010$, and the selects read $s_1 s_0 = 10$. What is the output $Y$?', options: [
      '$Y = I_0 = 1$ — the low bit $s_0 = 0$ names line 0',
      '$Y = I_1 = 0$ — read the pattern right-to-left, index 1',
      '$Y = 0$ — the row fetches one of the stored 0s, and a stored 0 wins',
      '$Y = 10$ — the output echoes the select pattern',
      '$Y = I_2 = 1$ — the selects spell $i = 2s_1 + s_0 = 2$',
    ], answer: 4, explain: 'Pattern 10 spells $i = 2s_1 + s_0 = 2 \\cdot 1 + 0 = 2$, so the mux fetches line $I_2$, which holds 1 on the word 1010 — option 4, the pinned select-law sample. Option 0 lets $s_0$ alone name the line, forgetting that $s_1$ carries the weight 2 — patterns 01 and 10 would then name the same line, which the one-hot select bank forbids. Option 1 reverses the weights, reading $2s_0 + s_1$ — the pattern read back-to-front. Option 2 misidentifies the fetched line: pattern 10 names line 2, which holds 1; the stored 0s sit on lines 1 and 3, unselected — and a stored 0 is payload, never a disable. Option 3 confuses the address with the payload: $Y$ delivers the data riding the named line, never the select pattern itself.' },
    { q: 'The function $f = \\Sigma m(0, 1, 3, 6)$ of three variables is wired onto an 8-to-1 multiplexer, the truth-table column copied onto the data lines. What is the data word $I_0 I_1 \\cdots I_7$?', options: [
      '$[0, 0, 1, 0, 1, 1, 0, 1]$ — ones exactly where $f = 0$',
      '$[1, 1, 0, 1, 0, 0, 1, 0]$ — ones exactly at the listed indices',
      '$[0, 1, 1, 0, 1, 0, 0, 1]$ — counting minterms from 1, ones at 1, 2, 4, 7',
      '$[0, 1, 0, 0, 1, 0, 1, 1]$ — the same column wired $I_7$-first',
      '$[1, z, 0, z\']$ — the four-entry word for the same function',
    ], answer: 1, explain: 'The wiring rule is a copy: a 1 in slot $i$ exactly when $i$ is in the list, so the word is $[1, 1, 0, 1, 0, 0, 1, 0]$ — the engine-verified word for $f$ (option 1). Option 0 writes the complement, ones at 2, 4, 5, 7 — the zero-set of $f$. Option 2 counts minterms from 1, so every 1 lands one slot late. Option 3 wires the column upside down — the exact reversal of the correct word. Option 4 quotes $[1, z, 0, z\']$ — the right function on the wrong question: that is the four-entry residual realization on selects $(x, y)$, not the eight constants the 8-to-1 needs.' },
    { q: 'Realize the same $f = \\Sigma m(0, 1, 3, 6)$ on a 4-to-1 multiplexer with selects $(x, y)$ and the residual variable $z$ on the data lines. The data lines are:', options: [
      '$[1, z, 0, z\']$ — the four blocks read $(1, 1), (0, 1), (0, 0), (1, 0)$',
      '$[z, 0, z, z\']$ — the same readings, reshuffled',
      '$[1, z, 0, z]$ — both live entries read as $z$',
      '$[1, z, z\', 0]$ — the last two entries trade places',
      '$[1, 1, 0, 1]$ — the first half of the 8-to-1 word',
    ], answer: 0, explain: 'Grouping the column by selects: block 00 reads $(1, 1)$ → constant 1; block 01 reads $(0, 1)$ → $z$; block 10 reads $(0, 0)$ → 0; block 11 reads $(1, 0)$ → $z\'$ — the pinned word $[1, z, 0, z\']$, engine-verified on all 8 rows (option 0). Option 1 wires the selects as $(y, x)$, so the block boundaries move and the readings land in the wrong slots. Option 2 reads the $(1, 0)$ pair in the wrong $z$-order — every $z\'$ collapses into a $z$. Option 3 assigns the 0 and the $z\'$ to the wrong blocks — an off-by-one in the select patterns. Option 4 quotes the first half of the 8-to-1 data word — constants only — but two of the four lines must carry the live residual, or the 4-to-1 could not reproduce all eight rows.' },
    { q: 'On the 74157-class quad 2-to-1 (common select $S$, common enable $E$), the control lines read $E = 1$, $S = 0$. The four outputs are:', options: [
      'all four follow the A lines — $S = 0$ chooses word A',
      'all four follow the B lines — $E$ flips the meaning of $S$',
      'all four are driven low — $E = 1$ silences the package, $S$ ignored',
      'undefined — the package disconnects its outputs',
      'all four hold their last values — the package freezes',
    ], answer: 2, explain: 'The pinned E/S law is 4/4: $E = 1$ drives all four outputs low, on both $S$ rows — $Y_i = E\'(S\'A_i + S B_i)$ collapses to 0 (option 2). Option 0 forgets the enable: with $S = 0$ alone the package would indeed steer word A, but the common $E$ gates every output before $S$ is ever consulted. Option 1 invents an interaction — $E$ does not invert $S$; the law has no such term. Option 3 imagines a disconnect, but the AND-OR skeleton has no floating state: silence is an active drive to 0, the same discipline that silences unselected data paths. Option 4 invents memory — the part is combinational, and holding a value needs the latches of chapter 6.' },
    { q: 'The lesson’s structural insight: a multiplexer IS —', options: [
      'a demultiplexer wired backwards — the same steering, run the other way',
      'an encoder plus an OR gate — it compresses like 5.1’s encoder',
      'a ROM in disguise — the selects are address pins, the data lines a stored word',
      'a decoder with the OR gate already wired in — the data lines choose which minterms join the sum',
      'a plain AND-OR network — the select products are ordinary gates, nothing more',
    ], answer: 3, explain: 'Restrict the AND bank to the select lines: its four products are exactly the minterms $m_0..m_3$ — 5.1’s one-hot law $D_i = m_i$ — and the OR collects the one surviving gate; the data lines take over 5.1’s tap wiring, with $I_i = 1$ admitting $m_i$ into the sum (option 3). Option 0 names the demultiplexer, 5.1’s data-spreading cousin — a decoder plus a data input, not a collector; *backwards* describes the inverse data flow, not the gates. Option 1 bolts an OR onto the encoder, but the encoder compresses a one-hot word to binary — the mux reads no one-hot input and compresses nothing. Option 2 is the tempting half-truth: with constants on the data lines the mux is a baby ROM (the lookup reading, 5.4’s foreshadow) — but the data lines may carry live variables, which a stored word cannot. Option 4 is true but empty: every network here is AND-OR at bottom; the insight is that these products are exactly the minterms of the selects.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Walk the select law on a fresh row of the pinned sample: data word $I_0 I_1 I_2 I_3 = 1010$ with selects $s_1 s_0 = 11$. Predict $Y$ by the law, then confirm it through the AND-OR skeleton.', solution: [
        'Take the pinned sample word: $I_0 I_1 I_2 I_3 = 1010$, so $I_0 = 1$, $I_1 = 0$, $I_2 = 1$ and $I_3 = 0$.',
        'So, read the selects as a number: $i = 2s_1 + s_0 = 2 \\cdot 1 + 1 = 3$ — pattern 11 spells three.',
        'Now fetch the named line: $Y = I_3 = 0$ on this word — the address delivers a stored 0; the law fetches, it never invents.',
        'Check through the skeleton: gate 3 reads $I_3 \\cdot s_1 s_0 = 0 \\cdot 1 \\cdot 1 = 0$; gates 0 and 1 each hold a 0 on $s_1\'$, gate 2 holds a 0 on $s_0\'$, so all three rivals are silenced and the OR re-emits the survivor’s 0.',
        'Hence $Y = 0$: the same word that answered 1 at selects 10 (line 2) answers 0 at selects 11 (line 3) — the word is the memory, the selects are the question.',
      ], answer: '$Y = I_3 = 0$' },
      { q: 'Produce the 8-to-1 data word for $f = \\Sigma m(0, 1, 3, 6)$ — the truth-table column copied straight onto the data lines — and check your census.', figures: [{ caption: 'The 8-to-1 wiring strip for $f = \\Sigma m(0, 1, 3, 6)$: the truth-table column $[1, 1, 0, 1, 0, 0, 1, 0]$ written onto the data lines $I_0..I_7$, one entry per minterm index — the engine-verified realization of section 3.', svg: dld52DataWordStripSvg() }], solution: [
        'Take the list $\\{0, 1, 3, 6\\}$: four minterms of three variables, so the 8-to-1 data word has eight entries, one per minterm index 0 through 7.',
        'So, lay out eight slots $I_0..I_7$, every one starting at 0 — the column copied onto the lines is all zeros until the list says otherwise.',
        'Now set a 1 into each slot whose index is listed: $I_0 = 1$, $I_1 = 1$, $I_3 = 1$ and $I_6 = 1$; the other four slots stay 0.',
        'Check the census: four 1s, at indices 0, 1, 3 and 6 — exactly the list — and four 0s, at 2, 4, 5 and 7.',
        'Hence the data word $[1, 1, 0, 1, 0, 0, 1, 0]$ — the pinned, engine-verified word: with the column wired to the lines, the mux realizes $f$ on all 8 rows.',
      ], answer: '$[1, 1, 0, 1, 0, 0, 1, 0]$' },
    ] },
    { level: 'L2', questions: [
      { q: 'Derive the residual data lines for $f = \\Sigma m(0, 1, 3, 6)$ on selects $(x, y)$ — the four pair-readings, one per select block — and confirm the word reproduces all eight rows.', figures: [{ caption: 'The residual panel for $f$ on selects $(x, y)$: the four select blocks read $(1, 1)$, $(0, 1)$, $(0, 0)$ and $(1, 0)$, so the data lines carry $1$, $z$, $0$, $z\'$ — the pinned residual word of section 4.', svg: dld52ResidualPanelSvg() }], solution: [
        'Take the eight-row column of $f$ and group it by select pattern: block 00 collects rows 0 and 1; block 01 collects rows 2 and 3; block 10 collects rows 4 and 5; block 11 collects rows 6 and 7.',
        'So, read each block as $z$ sweeps $(0, 1)$: block 00 reads $(1, 1)$ — constant 1; block 01 reads $(0, 1)$ — that is $z$ itself.',
        'Now the bottom half: block 10 reads $(0, 0)$ — constant 0; block 11 reads $(1, 0)$ — the exact reverse of $z$, that is $z\'$.',
        'Check each entry on its own block: the 1 fires both rows of block 00; the $z$ copies $z$ onto rows 2 and 3; the 0 kills rows 4 and 5; the $z\'$ delivers 1 then 0 on rows 6 and 7 — which is what $f$’s column says on every one of the 8 rows.',
        'Hence the data lines read $[1, z, 0, z\']$ — the pinned residual word, and the size law’s payoff: three variables realized on a 4-to-1, half the mux of the 8-to-1 wiring.',
      ], answer: '$[1, z, 0, z\']$' },
      { q: 'Build the pattern panel for $g = \\Sigma m(1, 3, 5, 6)$ on selects $(x, y)$: read the four blocks, write the data word, and explain why the word is so regular.', figures: [{ caption: 'The $g = \\Sigma m(1, 3, 5, 6)$ pattern panel: blocks 00, 01 and 10 each read $(0, 1)$ — data lines $z$ — while block 11 reads $(1, 0)$ — data line $z\'$. The word $[z, z, z, z\']$ is so regular because $g$ follows $z$ everywhere except the $xy = 11$ block.', svg: dld52PatternGPanelSvg() }], solution: [
        'Take the pinned second witness: $g = \\Sigma m(1, 3, 5, 6)$, so the column reads 1 on inputs 001, 011, 101 and 110, and 0 on 000, 010, 100 and 111.',
        'So, group by selects $(x, y)$: block 00 collects rows 0 and 1 and reads $(0, 1)$; block 01 collects rows 2 and 3 and reads $(0, 1)$; block 10 collects rows 4 and 5 and reads $(0, 1)$; block 11 collects rows 6 and 7 and reads $(1, 0)$.',
        'Now translate each pair: $(0, 1)$ means $g$ follows the residual, so $I_0 = I_1 = I_2 = z$; $(1, 0)$ means $g$ inverts it, so $I_3 = z\'$ — the data word $[z, z, z, z\']$, the engine’s pinned witness for $g$.',
        'Check the regularity: three blocks reading $(0, 1)$ say that $g$ follows $z$ everywhere except the $xy = 11$ block, where it flips — in one line, $g = z \\oplus xy$, since the listed indices 1, 3 and 5 all have $xy = 0$ with $z = 1$, index 6 has $xy = 1$ with $z = 0$, and every unlisted row gives $z \\oplus xy = 0$.',
        'Check on live rows for honesty: on 110 the mux selects block 11 and delivers $z\' = 1$, and $g(110) = 1$; on 111 it delivers $z\' = 0$, and $g(111) = 0$.',
        'Hence the pattern is no trick: a function that equals $z$ except on one select block always yields a word of $z$’s with a single $z\'$ — the word’s shape IS the block structure, read off the truth-table columns at a glance.',
      ], answer: '$[z, z, z, z\']$' },
    ] },
    { level: 'L3', questions: [
      { q: 'Read the 74157-class quad 2-to-1 as a word-pair selector: walk all four $(E, S)$ rows of the pinned law and state, row by row, what the four-bit output word is doing.', solution: [
        'Take the two source words — $A_1A_2A_3A_4$ on the A bank, $B_1B_2B_3B_4$ on the B bank — and the two common control lines: one select $S$ and one enable $E$, shared by all four muxes in the package.',
        'So, walk the silenced rows first: with $E = 1, S = 0$ the law drives all four outputs low — $Y_1Y_2Y_3Y_4 = 0000$ — and with $E = 1, S = 1$ the same 0000 returns: $S$ is ignored while the package is silenced, on both rows.',
        'Now the speaking rows: $E = 0, S = 0$ connects every mux to its A line, so the output word is $A_1A_2A_3A_4$ — word A passes whole, one bit per mux; $E = 0, S = 1$ gives $B_1B_2B_3B_4$ — word B passes whole.',
        'Check the word-pair reading: the package never mixes the two words — $S$ is common to all four cells, so no bit of the output can take the A route while another takes the B route; the decision is one bit, taken four times, on a whole word.',
        'Hence the pinned law in one line: silence on $E = 1$ (both $S$ rows); word A on $E = 0, S = 0$; word B on $E = 0, S = 1$ — word-wide selection, verified 4/4, with the enable ready to serve as the expansion seam.',
      ], answer: 'silence on $E = 1$ (both $S$ rows); word A on $E = 0, S = 0$; word B on $E = 0, S = 1$' },
      { q: 'Exam synthesis, worked fast: produce the residual data word for $k = \\Sigma m(0, 1, 4, 5)$ of $(x, y, z)$ on selects $(x, y)$ — then read the word’s shape and say what it tells you about $k$.', solution: [
        'Take the list $\\{0, 1, 4, 5\\}$ and sweep the four $(x, y)$ blocks at exam pace — no truth table, just four pair-readings.',
        'So, block 00 (indices 0, 1) reads $(1, 1)$ — alive at both, write $I_0 = 1$; block 01 (indices 2, 3) reads $(0, 0)$ — dead at both, write $I_1 = 0$.',
        'Now block 10 (indices 4, 5) reads $(1, 1)$ again — $I_2 = 1$; block 11 (indices 6, 7) reads $(0, 0)$ — $I_3 = 0$.',
        'Check the word against the list: $[1, 0, 1, 0]$ fires on 000 and 001 (block 00, constant 1) and on 100 and 101 (block 10, constant 1), and nowhere else — ones exactly at $0, 1, 4, 5$.',
        'Hence the shape reading, which is the exam point: no $z$ and no $z\'$ appears, so $k$ never consults the residual; and the entries alternate with $y$ alone (1 when $y = 0$, 0 when $y = 1$), so the word says $k = y\'$ outright — equivalently $\\Sigma m(0, 2)$ of $(x, y)$. The 4-to-1 was overkill: the same job fits a 2-to-1 with data word $[1, 0]$ on select $y$.',
      ], answer: '$[1, 0, 1, 0]$, and the shape says $k = y\'$ outright' },
    ] },
  ] },
]
