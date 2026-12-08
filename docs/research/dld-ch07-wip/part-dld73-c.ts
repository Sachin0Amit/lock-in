import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 7.3 — part C (sections 6-7 + quiz + exercises): the core memory
// honesty — the 4 × 4 ferrite plane and the coincident-current law — and the
// close of the memory unit: one interface, every later level. CS RUN 30.
// ---------------------------------------------------------------------------

// The 4 × 4 core plane: sixteen ferrite cores (rings) strung on 4 X-lines and
// 4 Y-lines, the sense line — the third wire — threading the plane on the
// diagonal. The driven pair X1 / Y2 carries I/2 each (blue, with current
// arrows); the crossed core alone sees I = I/2 + I/2 and flips (red ring),
// while the six half-selected cores (amber) feel I/2 alone and hold.
export function dld73CorePlaneSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    war = '#d97706', dgr = '#dc2626', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`
  const ring = (x: number, y: number, r: number, fill: string, fo: number, stroke: string, sw: number) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" fill-opacity="${fo}" stroke="${stroke}" stroke-width="${sw}"></circle>`

  const xs = [180, 280, 380, 480]  // the 4 Y-lines run vertically at these x
  const ys = [140, 200, 260, 320]  // the 4 X-lines run horizontally at these y
  const CX = 1, CY = 2             // the driven pair: X1 (row) and Y2 (column)

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 416" role="img" aria-label="A four by four magnetic core plane: sixteen ferrite cores drawn as rings, strung on four horizontal X-lines and four vertical Y-lines, with a dashed diagonal sense line threading the plane. The address 0110 selects X1 and Y2; both driven lines carry I over 2 each, shown with current arrows. The crossed core where X1 and Y2 meet sees I equals I over 2 plus I over 2 and flips, drawn with a red ring; the six half-selected cores on the driven lines are amber and never flip; the remaining nine cores are untouched. A legend at the right gives the census: 1 crossed, 6 half-selected, 9 untouched, totalling 16 cores." ${font}>`
  s += txt(390, 34, 'a 4 × 4 core plane — sixteen cores on 4 X-lines + 4 Y-lines', 13, ink, 'middle', '600')
  s += txt(390, 52, 'the address 0110 drives X1 and Y2 — each driven line carries I/2', 10.5, muted, 'middle')
  // ---- the Y-line labels, then the vertical lines ----
  for (let i = 0; i < 4; i++)
    s += txt(xs[i], 98, 'Y' + i, 11, i === CY ? acc : muted, 'middle', i === CY ? '700' : '600')
  for (let i = 0; i < 4; i++)
    s += line(xs[i], 108, xs[i], 344, i === CY ? acc : grid, i === CY ? 2.0 : 1.2)
  // ---- the X-line labels, then the horizontal lines ----
  for (let i = 0; i < 4; i++)
    s += txt(146, ys[i] + 4, 'X' + i, 11, i === CX ? acc : muted, 'end', i === CX ? '700' : '600')
  for (let i = 0; i < 4; i++)
    s += line(156, ys[i], 508, ys[i], i === CX ? acc : grid, i === CX ? 2.0 : 1.2)
  // ---- the sense line: the third wire, dashed, on the diagonal ----
  s += line(150, 336, 512, 124, ac2, 1.4, '5 4')
  s += txt(146, 354, 'sense — the third wire, threading the plane', 10.5, ac2, 'start', '600')
  // ---- the sixteen cores ----
  for (const x of xs) for (const y of ys) {
    if (x === xs[CY] && y === ys[CX]) {
      s += ring(x, y, 8, dgr, 0.18, dgr, 2.4)                       // the crossed core
    } else if (x === xs[CY] || y === ys[CX]) {
      s += ring(x, y, 6.5, war, 0.16, ink, 1.6)                      // half-selected
    } else {
      s += ring(x, y, 6.5, acc, 0.05, muted, 1.2)                    // untouched
    }
  }
  // ---- the current arrows on the driven pair ----
  s += `<polygon points="242,200 232,196.5 232,203.5" fill="${acc}"></polygon>`
  s += txt(232, 190, 'I/2', 10.5, acc, 'middle', '700')
  s += `<polygon points="380,176 376.5,166 383.5,166" fill="${acc}"></polygon>`
  s += txt(367, 168, 'I/2', 10.5, acc, 'end', '700')
  // ---- the crossed-core annotation, inside the plane ----
  s += line(416, 222, 398, 211, dgr, 1.1)
  s += txt(434, 232, 'I = I/2 + I/2', 11.5, dgr, 'middle', '700')
  // ---- the census legend at the right ----
  s += ring(534, 116, 6, dgr, 0.18, dgr, 2.2)
  s += txt(548, 120, 'crossed core — 1 of the 16', 11, ink, 'start', '600')
  s += txt(548, 135, 'sees I = I/2 + I/2 — flips', 11, dgr, 'start', '600')
  s += ring(534, 186, 6, war, 0.16, ink, 1.6)
  s += txt(548, 190, 'half-selected — 6 of the 16', 11, ink, 'start', '600')
  s += txt(548, 205, 'see I/2 alone — never flip', 11, war, 'start', '600')
  s += ring(534, 256, 6, acc, 0.05, muted, 1.2)
  s += txt(548, 260, 'untouched — 9 of the 16', 11, ink, 'start', '600')
  s += txt(548, 275, 'feel no current — hold', 11, muted, 'start', '600')
  // ---- the honesty strip ----
  s += txt(390, 380, 'the three-wire census: X and Y drive the selection — the sense line listens for the flip', 11, ink, 'middle', '600')
  s += txt(390, 400, 'the read is destructive: the flip that answers also erases — so a rewrite cycle follows', 10.5, muted, 'middle')
  return s + '</svg>'
}

// The hierarchy strip: the interface cores taught on the left — MAR in
// (holding 0110), MBR across (holding 101), Read/Write′ commanding — and the
// later levels on the right, every one answering the same three-line
// handshake: registers, cache (the static cell), DRAM (the destructive read
// rewritten each pass — the core's ghost), the backing store of virtual
// memory.
export function dld73HierarchySvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    suc = '#059669', war = '#d97706', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 452" role="img" aria-label="The memory hierarchy as one interface at every level. On the left, the interface cores taught: the MAR holding the address 0110, the MBR holding the data word 101, and the Read Write-prime control; arrows labelled address, data and control run from these registers to a vertical spine serving every level. On the right, four stacked levels: registers, the 7.1 banks, fastest and fewest; cache, SRAM, the static cell with its non-destructive read; main memory, DRAM, whose destructive read is rewritten each pass; and the backing store of virtual memory, vast and slow. Every level carries the same small chip: address, data, control." ${font}>`
  s += txt(390, 32, 'the memory hierarchy — one interface at every level', 13, ink, 'middle', '600')
  // ---- the left panel: the census of section 1 ----
  s += `<rect x="48" y="64" width="214" height="232" rx="10" fill="${ac2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
  s += txt(155, 86, 'the interface cores taught', 12.5, ink, 'middle', '600')
  s += `<rect x="64" y="100" width="182" height="40" rx="6" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(78, 124, 'MAR', 12, ink, 'start', '600')
  const marBits = ['0', '1', '1', '0']
  for (let i = 0; i < 4; i++) {
    s += `<rect x="${f(118 + i * 17)}" y="109" width="17" height="22" fill="${acc}" fill-opacity="0.10" stroke="${ink}" stroke-width="1"></rect>`
    s += txt(126.5 + i * 17, 124, marBits[i], 11.5, ink, 'middle', '600')
  }
  s += `<rect x="64" y="152" width="182" height="40" rx="6" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(78, 176, 'MBR', 12, ink, 'start', '600')
  const mbrBits = ['1', '0', '1']
  for (let i = 0; i < 3; i++) {
    s += `<rect x="${f(118 + i * 17)}" y="161" width="17" height="22" fill="${acc}" fill-opacity="0.10" stroke="${ink}" stroke-width="1"></rect>`
    s += txt(126.5 + i * 17, 176, mbrBits[i], 11.5, ink, 'middle', '600')
  }
  s += `<rect x="64" y="204" width="182" height="40" rx="6" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(155, 229, 'Read / Write′', 12, ink, 'middle', '600')
  s += txt(155, 268, 'the two-register census of section 1', 10.5, muted, 'middle')
  // ---- the three interface arrows into the spine ----
  s += line(266, 120, 292, 120, acc, 1.6)
  s += `<polygon points="296,120 288,116.5 288,123.5" fill="${acc}"></polygon>`
  s += txt(268, 112, 'address', 9.5, acc, 'middle', '600')
  s += line(266, 172, 292, 172, acc, 1.6)
  s += `<polygon points="296,172 288,168.5 288,175.5" fill="${acc}"></polygon>`
  s += `<polygon points="262,172 270,168.5 270,175.5" fill="${acc}"></polygon>`
  s += txt(268, 164, 'data', 9.5, acc, 'middle', '600')
  s += line(266, 224, 292, 224, acc, 1.6)
  s += `<polygon points="296,224 288,220.5 288,227.5" fill="${acc}"></polygon>`
  s += txt(268, 216, 'control', 9.5, acc, 'middle', '600')
  // ---- the spine serving every level ----
  s += line(300, 82, 300, 358, ink, 1.8)
  s += `<polygon points="300,72 295,82 305,82" fill="${ink}"></polygon>`
  s += `<polygon points="300,368 295,358 305,358" fill="${ink}"></polygon>`
  // ---- the four levels ----
  const bands: { y: number; fill: string; fo: number; title: string; note: string }[] = [
    { y: 56, fill: acc, fo: 0.08, title: 'Registers — the 7.1 banks', note: 'fastest and fewest — the working words' },
    { y: 144, fill: suc, fo: 0.10, title: 'Cache — SRAM', note: 'the static cell — non-destructive read' },
    { y: 232, fill: war, fo: 0.10, title: 'Main memory — DRAM', note: 'destructive read, rewritten each pass' },
    { y: 320, fill: ac2, fo: 0.08, title: 'Backing store — virtual memory', note: 'vast and slow — pages of words (COA)' },
  ]
  for (const b of bands) {
    s += `<rect x="322" y="${f(b.y)}" width="420" height="64" rx="8" fill="${b.fill}" fill-opacity="${b.fo}" stroke="${ink}" stroke-width="1.2"></rect>`
    s += txt(338, b.y + 26, b.title, 12.5, ink, 'start', '600')
    s += txt(338, b.y + 46, b.note, 10.5, muted, 'start')
    s += `<rect x="592" y="${f(b.y + 20)}" width="142" height="24" rx="12" fill="${ink}" fill-opacity="0.05" stroke="${muted}" stroke-width="1.2"></rect>`
    s += txt(663, b.y + 36, 'address · data · control', 10, muted, 'middle')
    const mid = b.y + 32
    s += line(302, mid, 314, mid, ink, 1.6)
    s += `<polygon points="${f(318)},${f(mid)} 310,${f(mid - 3.5)} 310,${f(mid + 3.5)}" fill="${ink}"></polygon>`
  }
  // ---- the honesty strip ----
  s += line(48, 402, 742, 402, grid, 1.0, '2 3')
  s += txt(390, 422, 'every level answers the same census — MAR in, MBR across, Read/Write′ commanding', 11, ink, 'middle', '600')
  s += txt(390, 440, 'the cache is this lesson’s static cell; DRAM’s sense-and-rewrite is the core’s ghost — COA builds the rest', 10.5, muted, 'middle')
  return s + '</svg>'
}

export const blocks73c: Block[] = [
  // ======================================================================
  // SECTION 6 — the core memory honesty (historical seat)
  // ======================================================================
  { kind: 'heading', text: 'The core memory honesty — ferrite doughnuts and the coincident current' },
  { kind: 'para', text: "Every machine before the mid-1960s kept its bits in something you could hold between two fingers: the magnetic core, a little doughnut of pressed ferrite threaded by hand with wire. Its storage law is honest almost to the point of comedy — one core, one bit; no sharing, no cleverness. A core plane is a square of them: the pinned plane is 4 × 4, sixteen cores strung on 4 X-lines and 4 Y-lines, and a real machine stacked such planes by the thousand to hold its words. When an old programmer says core dump, that is the fossil: the word for the little doughnut became the word for the memory itself. Section 2's semiconductor cell would one day eat this whole technology; first, though, the cores have two laws to teach — selection by coincidence, and the destructive read — and both of them outlive the ferrite." },
  { kind: 'para', text: "The selection problem is the one 5.3's decoder solves with gates — pick one of many — and the cores solve it with physics instead. Giving every core its own select wire would be wiring madness on a sixteen-core plane and bankruptcy on a 16,384-word machine, so the plane shares its wires: to select a core you drive exactly one X-line and exactly one Y-line, and each carries only half the flip current, $I/2$. Every core on the driven X-line feels $I/2$; every core on the driven Y-line feels $I/2$; and the ferrite is chosen so that a half-select never flips a core — the disturbance stays below threshold. But at the crossing the two halves add: the crossed core alone sees $I = I/2 + I/2$, the full current, and it flips. Selection by coincidence, not by decoding — and the address law still holds: two bits pick the X-line, two pick the Y-line, four address bits select one core among $2^4 = 16$." },
  { kind: 'callout', tone: 'theorem', title: 'The coincident-current law', text: "Drive one X-line at $I/2$ and one Y-line at $I/2$: only the crossed core sees the sum $I = I/2 + I/2$ and flips. The six other cores on the driven lines see a half-select and hold. It is 5.3's decoder census transposed into metal: selecting one of sixteen by gates costs the 4-to-16 decoder's 64 gate-input literals, while the plane pays 8 drive lines — two lines per row and column instead of a literal per output. Same $2^k$ law, four address bits, sixteen places — run on magnetism." },
  { kind: 'table', caption: 'The current census of a 4 × 4 plane with X1 and Y2 driven at I/2 each',
    head: ['Cores', 'Current seen', 'Verdict'],
    rows: [
      ['the crossed core — 1 of the 16', '$I = I/2 + I/2$ — the full flip current', 'flips: the selection'],
      ['the half-selected — 6 of the 16 (3 on X1, 3 on Y2)', '$I/2$ alone — below threshold', 'never flips'],
      ['the untouched — 9 of the 16', 'no current at all', 'holds'],
    ] },
  { kind: 'para', text: "The plane therefore carries three kinds of wire — the census the era named the three-wire plane: the X drive lines and the Y drive lines for selection, and the sense line, a third wire threaded through the cores to listen. Writing is the coincidence law aimed: to write a 1 into the crossed core, drive its X-line and Y-line in the one direction and the core settles magnetised that way; to write a 0, drive both currents the other way round. The six half-selected cores grumble — they wriggle partway and fall back — but the threshold census holds and every one of them keeps its bit. Address in, currents out, one core of sixteen changed: that is already the RAM handshake of section 1, wearing copper." },
  { kind: 'para', text: "Reading is where the core is honest about its price. You cannot ask a core what it holds without changing it: the read drives the crossing so that the addressed core is pushed to the 0 state, and if it held a 1, the flip's changing flux induces a voltage pulse on the sense line — the bit's one word of testimony. If it already held 0, the core barely moves and the sense line stays quiet. Either way the core now reads 0: the act of asking erases the answer. So every core read is two operations — interrogate, then rewrite, driving the plane again to put the sensed bit back before the next address is served. Contrast section 4's semiconductor read cycle, where the latch keeps its bit straight through the read and no rewrite is owed; that difference — a read with no tax attached — is one of the honest reasons the newer cell eventually won every design where speed was measured." },
  { kind: 'callout', tone: 'historical', title: 'Why the doughnut was worth stringing — and what it cost', text: "Core planes were threaded by hand, wire by wire, by workers with microscopes and steady hands; the plane's price grew with its wire count and its labour, never with any factory's learning curve. The physics, though, was superb — cores held their bits through power cuts, laughed at cosmic glitches, and kept the coincident-current law for two decades of machines. When 5.5's package census finally priced the printed cell below the strung one, the ferrite did not vanish because it was bad memory; it vanished because it was expensive memory. The interface it taught, on the other hand, was priceless — and it never left." },
  { kind: 'para', text: "Why did the whole technology die, if the physics was this elegant? Density and cost — 5.5's package census returns with a verdict. A core was an object: strung, tested, and stacked by hand, one wire at a time. The semiconductor cell of section 2 — one latch plus its select gates, with read and write sharing the one select line — is printed by photolithography, a million at a time, on the same die as its neighbours, and its package-census line reads cheaper per bit with every generation of the factory. Once the printed cell could hold a bit as reliably as the strung doughnut, the economics ended the argument: same interface, fewer hands, and a cost per bit that falls instead of rising. That is the whole obituary — the cores lost on the ledger, not on the law." },
  { kind: 'para', text: "But the obituary misses the deepest bequest, and it deserves its own honest paragraph. Cores did not merely store bits — they taught the machine how to talk to storage, and the language they taught is the one this lesson has been speaking throughout. The X/Y drive pair is the address, decoded by geometry; the sense line is the data-out path; the direction of the drive currents is the read/write control; the rewrite cycle is the ancestor of every restore-after-read discipline a machine owes its memory. When semiconductor cells replaced the ferrite, nothing about that conversation changed: MAR in, MBR across, read/write commanding — the two-register, one-control census of section 1. Every RAM sold since is a core plane's soul in silicon clothing: same handshake, different doughnut." },
  { kind: 'terms', items: [
    { term: 'Magnetic core', def: 'a doughnut of pressed ferrite storing one bit as its direction of magnetisation — one core, one bit; a 4 × 4 plane is sixteen of them on 4 X-lines and 4 Y-lines.' },
    { term: 'Coincident-current selection', def: 'driving one X-line and one Y-line, each at $I/2$: only the crossed core sees $I = I/2 + I/2$ and flips — the half-select never does.' },
    { term: 'Half-select', def: 'the $I/2$ disturbance felt by the six cores on the two driven lines but off the crossing — below the flip threshold, so each holds its bit.' },
    { term: 'Sense line', def: 'the third wire of the plane, threaded through the cores; a core flipping from 1 to 0 induces a voltage pulse on it — the data-out path.' },
    { term: 'Destructive read', def: 'the core read that pushes the addressed core to 0 to make it talk — the bit is erased by the asking, so a rewrite cycle must follow.' },
    { term: 'Rewrite cycle', def: 'the drive pass immediately after a core read that writes the sensed bit back into the core it was taken from, before the next address is served.' },
  ] },
  { kind: 'example', title: 'Illustration 3. the coincident-current selection on the core plane',
    figures: [{ caption: "The 4 × 4 core plane: sixteen ferrite cores on 4 X-lines and 4 Y-lines, the sense line threading the plane on the diagonal. The driven pair X1 and Y2 carries $I/2$ each, shown with current arrows; the crossed core sees $I = I/2 + I/2$ and flips (red), the six half-selected cores (amber) see $I/2$ alone and hold, and the remaining nine are untouched.", svg: dld73CorePlaneSvg() }],
    steps: [
      "Take the plane as pinned: sixteen cores on 4 X-lines and 4 Y-lines, and the address $0110$ loaded into the MAR — section 1's address register, holding where.",
      "So, split the address: the high pair $01$ picks the X-line — $X_1$ — and the low pair $10$ picks the Y-line — $Y_2$. Four address bits, one crossing among $2^4 = 16$ cores: the section-3 word law again, running on magnetism instead of gates.",
      "Now, drive both lines at $I/2$ each: every core on $X_1$ and every core on $Y_2$ is touched — that is $4 + 4 - 1 = 7$ cores, the crossing shared — and 6 of the 7 are half-selected.",
      "Check the census: the six half-selected cores each see $I/2$ alone — below threshold, they hold; the crossed core at $X_1 \\times Y_2$ sees $I = I/2 + I/2$ — the full current — and flips; the remaining $16 - 7 = 9$ cores see nothing at all.",
      "Hence the selection: exactly one core of the sixteen changed state, and no decoder bought a single gate — two address bits chose the row, two chose the column, and the physics did the AND.",
    ],
    answer: "Drive $X_1$ and $Y_2$ at $I/2$ each; the crossed core alone sees $I = I/2 + I/2$ and flips — 6 half-selected cores hold, 9 are untouched: one of sixteen selected." },
  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close — the machine’s forgettery' },
  { kind: 'para', text: "Every register this chapter has built forgets — one pulse and the old word is gone unless something loads it again. The memory unit is the machine's answer to that mortality: its forgettery, the organ whose whole job is to refuse forgetting — to hold $2^k$ words against the pulse, at addresses, ready to be asked. Section 1 framed it as a collection of storage registers plus the circuits that move information in and out; the sections since delivered the parts: the cell with its 8-row census, the array with the $2^k$ law (1K words = 10 address bits, 4K = 12, 16K = 14, 64K = 16), the 50 ns cycle with its 20 ns address setup and 30 ns pulse, the 8-chip expansion with its 14 = 12 + 2 split — and now the cores, which turn out to have known the shape all along. What cores knew was the interface; that is the part that never died." },
  { kind: 'para', text: "And the interface outlives even this chapter, because every later level of the hierarchy speaks it. The cache is this lesson's own static cell, banked small and close, non-destructive read and all. Main memory in a modern machine is DRAM — a capacitor per bit instead of a latch — and its readout is destructive: the sense amplifier drains the capacitor to ask it, then writes the answer back, which is the core's rewrite cycle reborn, the ghost of the doughnut inside every machine sold today. Above them sit the registers of 7.1; below, virtual memory's page pool on the backing store — Computer Organization and Architecture builds that whole storey. Four levels, four speeds, four prices per bit — and one handshake at every level: address in, data across, control commanding. The hierarchy is not four inventions; it is one interface, wearing four costumes of speed and size." },
  { kind: 'para', text: "The road out of this lesson runs in three directions. Forward inside the chapter, 7.4 gives this hardware its language — register transfer, the notation that says when the MAR loads and when the MBR reads: the machine-language of design, driving exactly these signals. Chapter 9 closes a loop this book opened in 5.4 — memory as logic returns when the FPGA's look-up tables put a tiny memory inside every logic cell, the ROM-as-PLA idea shrunk to a cell. And Computer Organization and Architecture builds the register-transfer machine itself around this unit. For the examination, hold one repeat mark above the rest: expansion arithmetic — chips, address splits, total bits. The two-ledger check ($16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$), the split census ($14 = 12 + 2$) and the $2^k$ law return every year, and the exercises below rehearse them once more, because what returns every year deserves one more pass before the quiz." },
  // ======================================================================
  // QUIZ — V-DLD73 pinned key [0, 2, 4, 3, 1]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 4 × 4 core plane has one X-line and one Y-line driven, each at $I/2$. Which cores see the full flip current $I$?',
      options: [
        'Only the one core at the crossing — it sees $I = I/2 + I/2$; the six other cores on the driven lines see a half-select and hold.',
        'All sixteen cores — the current spreads through the ferrite of the whole plane.',
        'All four cores on the driven X-line — the X drive alone decides the flip.',
        'None — the two $I/2$ currents cancel at the crossing.',
        'Whichever cores sit nearest the drivers at the plane’s edge.',
      ],
      answer: 0,
      explain: 'Correct — the coincident-current law: each driven line carries $I/2$, a half-select that never flips a core on its own; only where the driven X-line and the driven Y-line cross do the two halves add to $I = I/2 + I/2$, the full flip current, and only that core changes. Option 1 invents spreading: each core is its own magnetic island — the ferrite of one doughnut does not conduct its magnetisation to its neighbours, which is exactly what makes sharing the lines possible. Option 2 forgets the Y-line: an X-line alone delivers $I/2$ to its four cores — under threshold, all four hold. Option 3 misreads the drive: the two halves are aimed to cooperate at the crossing — that is the point of the law — and currents opposed would deliver nothing to the crossing, flipping no core anywhere. Option 4 adds a geography the physics lacks: the flip depends on how much current threads a core, not on distance from a driver — edge and centre cores stand equal before the law.',
    },
    {
      q: 'How many 4K × 4 chips does it take to build a 16K × 8 memory, and how is the count computed?',
      options: [
        '4 — one chip per 4K of words; the word size comes free.',
        '2 — two chips side by side supply the 8-bit word.',
        '8 — $(16K/4K) \\times (8/4) = 4 \\times 2$: four rows of chips in the word-count direction, two chips wide in the bit direction.',
        '16 — the 16 of the unit’s own name 16K, taken as the chip count directly.',
        '131,072 — the total bit count is itself the chip count.',
      ],
      answer: 2,
      explain: "Correct — expansion runs in the two independent directions at once: word count and word size. The target holds $16K/4K = 4$ times as many words as one chip, so four chip rows; and its words are $8/4 = 2$ times as wide, so two chips per row; $4 \\times 2 = 8$ chips — and both bit ledgers agree, $16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$. Option 0 forgets the bit direction: a 4K × 4 chip serves 4-bit words, and the 8-bit target needs two of them standing together on every address. Option 1 forgets the word-count direction: two chips side by side deliver only 4K words of 8 bits — one quarter of the address space. Option 3 takes the unit's name for the bill: the 16 in 16K counts thousands of words — 16,384 of them — not chips; the chip count comes from the two ratios, not from the label. Option 4 confuses units — 131,072 is the total bits on either ledger, the check you run on the answer, not the answer itself; the chip count is 8.",
    },
    {
      q: 'A core is read by driving its X-line and Y-line so the crossed core is pushed to the 0 state. What must the control do next, and why?',
      options: [
        'Nothing — the sense pulse leaves the core holding the bit it just reported.',
        'Drive the sense line again to confirm the reading.',
        'Reverse both drive currents to undo the flip — reads must be their own inverse.',
        'Leave the plane idle for one cycle so the ferrite cools.',
        'Run a rewrite cycle immediately — the read erased the bit, so the sensed value must be driven back into the core before anything else asks it.',
      ],
      answer: 4,
      explain: 'Correct — the core read is destructive: the only way to ask a core what it holds is to push it to 0 and listen for the sense pulse a stored 1 makes on its way out; whichever answer the core gives, it now holds 0, so the control owes the plane a rewrite pass that puts the sensed bit back. Option 0 describes the semiconductor static cell of section 4, whose latch keeps its bit straight through the read — the honest advantage that later won the cache. Option 1 mis-wires the sense line: it is a listener, an induced pulse, not a drive path — pulsing it again stores nothing. Option 2 is half right for the wrong reason: reversing both currents is exactly how you write a 1 back — but as a deliberate rewrite driven by the sensed answer, not as a mechanical undo, since a core that answered 0 must be left at 0, not flipped to 1. Option 3 invents a thermal law: the delay the rewrite costs is a scheduling debt, not a cooling period — the ferrite does not get warm from being asked.',
    },
    {
      q: 'In the 16K × 8 memory built from 4K × 4 chips, the 14 address bits split how, and what drives the split?',
      options: [
        '7 + 7 — half the bits to rows, half to columns, as in a square array.',
        '8 + 6 — the byte addresses come first, the chip select last.',
        '14 + 0 — every chip decodes the full address internally.',
        '12 chip-internal + 2 row-select: the low 12 pick the word inside each 4K chip, and the high pair drives a 2-to-4 decoder that gates the chip selects.',
        '10 + 4 — the 1K census says 10 bits, and the rest select chips.',
      ],
      answer: 3,
      explain: "Correct — each 4K chip needs $2^{12} = 4{,}096$ word addresses, so the low 12 bits go inside every chip; the whole 16K unit needs $2^{14} = 16{,}384$ words, and the difference, $14 - 12 = 2$, is the row-select pair: the high two bits feed a 2-to-4 decoder — priced at 8 gate-input literals in 5.3's census — whose four outputs gate the chip selects of the four chip rows. Option 0 builds a square nobody ordered: the split is set by the chip's internal census against the unit's, not by symmetry. Option 1 invents byte addressing on a unit whose words are already 8 bits — no extra address bits are owed to bytes. Option 2 ignores capacity arithmetic: a chip that decoded all 14 bits would still hold only 4K words — the extra addresses would point at nothing. Option 4 grabs the wrong census row: 10 bits address 1K words; this chip needs 12, and it is 12 that survives inside the chip.",
    },
    {
      q: 'When semiconductor cells displaced magnetic cores, what survived into every RAM since?',
      options: [
        'Nothing — the RAM interface was redesigned from zero for the new cells.',
        'The interface shape — address in, data out, read/write control between — the MAR/MBR census that cores taught, which cache, DRAM and virtual memory all still speak.',
        'The ferrite itself — early semiconductor memories coated their cells in magnetic material.',
        'The destructive read — semiconductor cells also erase on asking, which is why they replaced cores.',
        'Only the phrase “core dump” — a fossil word with no engineering content behind it.',
      ],
      answer: 1,
      explain: "Correct — the technology died and the language lived: cores established the handshake — an address that picks one of $2^k$ places, a data path in and out, a control line choosing read from write, registers (MAR, MBR) holding each side of the exchange — and the semiconductor cell simply slotted into the same socket. That is why 7.4's transfer language can drive a memory without asking what is inside it. Option 0 is backwards: the interface was the one thing that did not change — the cell was swapped, not the conversation. Option 2 is folklore: semiconductor cells store latch states or charge, not magnetisation — no ferrite crossed over. Option 3 inverts the history: the static cell's non-destructive read is precisely the tax it stopped paying; a read with no rewrite owed is a faster cycle, which is a reason it won, not a reason it lost. Option 4 under-claims the fossil: the phrase does survive, but as evidence — the engineering shape it names is still in every machine, which is exactly why the old word still fits.",
    },
  ] },
  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "A 4 × 4 core plane holds sixteen cores on 4 X-lines and 4 Y-lines. The MAR is loaded with the address $0110$: the high pair $01$ picks the X-line and the low pair $10$ picks the Y-line. Walk the selection: which lines are driven, what does every touched core see, and why does exactly one core flip?",
        figures: [{ caption: "The 4 × 4 plane under the address $0110$: the driven pair — $X_1$ across and $Y_2$ down — carries $I/2$ each; the crossed core sees $I = I/2 + I/2$ and flips (red), the six half-selected cores (amber) feel $I/2$ alone and hold, nine are untouched, and the sense line threads the plane on the diagonal.", svg: dld73CorePlaneSvg() }],
        solution: [
          "Take the census first: sixteen cores, 4 X-lines, 4 Y-lines — and the address $0110$ splits cleanly, $01 \\to X_1$ and $10 \\to Y_2$.",
          "So, the drivers run exactly one line of each kind at $I/2$: every core on $X_1$ and every core on $Y_2$ is touched — $4 + 4 - 1 = 7$ cores, the crossing shared.",
          "Now, sort the seven: six of them — three on $X_1$ off the crossing, three on $Y_2$ off the crossing — each see $I/2$ alone, a half-select, and the half-select never flips a core.",
          "Check the seventh: the crossed core at $X_1 \\times Y_2$ sees the two halves add, $I = I/2 + I/2$ — full current — and it flips; the remaining $16 - 7 = 9$ cores see no current at all.",
          "Hence exactly one core of sixteen changed state, and no decoder bought a gate: two address bits chose the row, two the column — the $2^4 = 16$ law of section 3, run on magnetism.",
        ],
        answer: "Drive $X_1$ and $Y_2$ at $I/2$ each; six cores are half-selected and hold, nine are untouched, and the crossed core alone sees $I = I/2 + I/2$ and flips — one of sixteen selected.",
      },
      {
        q: "Name the three wires of a core plane and each one's job. Then narrate reading a core that holds a 1: what the control drives, what the sense line reports, and why a rewrite cycle must follow before the next address.",
        solution: [
          "Take the three-wire census: the X drive lines and the Y drive lines select by coincidence — each carries $I/2$, and only the crossing sees $I$ — while the sense line is the third wire, threaded through the cores, listening for flux changes.",
          "So, to read the chosen core, the control drives its X-line and Y-line so that the crossed core is pushed toward the 0 state — the interrogation direction.",
          "Now, the testimony: if the core held a 1, the flip sweeps flux through the sense line and induces a voltage pulse — the bit's one word of testimony; if it already held 0, the core barely moves and the sense line stays quiet.",
          "Check the damage: either way the core now holds 0 — the asking erased the answer; contrast the section-4 static cell, whose latch keeps its bit straight through the read.",
          "Hence the rewrite: the control must immediately drive the plane again to write the sensed bit back — read plus rewrite is the core's honest cycle price, paid in full before the next address is served.",
        ],
        answer: "X and Y drive the selection, the sense line listens; a stored 1 answers as a sense pulse on its forced way to 0 — and the rewrite cycle restores it.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Section 3's flagship array stored four 3-bit words — $101$, $011$, $110$, $100$ — at addresses 00, 01, 10, 11. Recast it in cores: how many 4 × 4 planes does it need, how many cores in total, and what happens in every plane when address 11 is read?",
        figures: [{ caption: "One plane of the stack — a 4 × 4 core plane holds one bit position of every word, so the 3-bit flagship needs three of them, $3 \\times 16 = 48$ cores in all; reading address 11 drives the same crossing in every plane, and each plane's sense line reports its one bit of the word.", svg: dld73CorePlaneSvg() }],
        solution: [
          "Take the plane's unit of organisation: one plane stores one bit position of every word — a plane is a bit-slice of the memory, not a word-store.",
          "So, 3-bit words need three planes stacked, each the pinned 4 × 4 plane of sixteen cores: $3 \\times 16 = 48$ cores in all.",
          "Now, read address 11: the high pair $11$ picks the fourth X-line and the low pair $11$ picks the fourth Y-line — the same crossing in every plane, both driven lines carrying $I/2$.",
          "Check the interrogation: each plane's crossed core is pushed to 0; the plane whose core held a 1 reports a sense pulse, and the two whose cores held 0 stay quiet — the word $100$ spells itself one plane at a time, matching the semiconductor flagship's read-back exactly ($11 \\to 100$).",
          "Hence the closing formality: the rewrite pass drives the sensed word back into all three planes, and the stack is ready for the next address — any order of asking, no loss, exactly as the array promised.",
        ],
        answer: "Three planes, $3 \\times 16 = 48$ cores; address 11 drives the fourth-line crossing in every plane; the read returns $100$ — then the rewrite restores it.",
      },
      {
        q: "Build a 16K × 8 memory from 4K × 4 chips. Count the chips with the two-direction argument, verify the total bits on both ledgers, and state the address split — including which decoder the high pair feeds and what that decoder costs.",
        solution: [
          "Take the two directions: word count — the target holds $16K/4K = 4$ times as many words as one chip, so four chip rows; word size — the target's words are $8/4 = 2$ times as wide, so two chips per row.",
          "So, the count: $4 \\times 2 = 8$ chips, arranged four rows deep in the address direction and two chips wide in the bit direction.",
          "Now, the two ledgers: the target side, $16{,}384 \\times 8 = 131{,}072$ bits; the parts side, $8 \\times (4{,}096 \\times 4) = 8 \\times 16{,}384 = 131{,}072$ bits — the ledgers agree, as they must.",
          "Check the split: one 4K chip needs $2^{12} = 4{,}096$ word addresses, so 12 bits stay chip-internal; the unit's 16K needs $2^{14} = 16{,}384$, so $14 = 12 + 2$ — the high pair goes to a 2-to-4 decoder, priced at 8 gate-input literals by 5.3's census, whose four outputs gate the chip selects of the four rows.",
          "Hence the honest cost beyond the chips themselves: one extra decoder, and the discipline that both chips of a row answer the same address together — the common data path that stitches the bit direction.",
        ],
        answer: "$4 \\times 2 = 8$ chips; $16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$ bits on both ledgers; $14 = 12 + 2$, the high pair driving a 2-to-4 decoder (8 literals) over the four chip-select rows.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "The close claims the whole hierarchy is one interface at many speeds. State the census every level speaks, then place this lesson's two echoes inside it: the static cell's non-destructive read, and the destructive read that needs a rewrite.",
        figures: [{ caption: "The hierarchy strip: on the left the census cores taught — MAR in (holding 0110), MBR across (holding 101), Read/Write′ commanding; on the right the levels — the 7.1 registers, the cache (SRAM, this lesson's static cell), main memory (DRAM, the destructive read rewritten each pass), and the backing store of virtual memory — every level answering the same three-line handshake.", svg: dld73HierarchySvg() }],
        solution: [
          "Take the census of section 1: the memory address register holds where, the memory buffer register holds what, and the read/write control line holds which way — two registers and one command, the shape cores taught and silicon kept.",
          "So, run it up the ladder: the register bank of 7.1, the cache, main memory, the backing store — each accepts an address, returns or takes data, and obeys a control line; the handshake never changes, only the speed, the size and the price per bit.",
          "Now, place the echoes: the cache is SRAM — this lesson's own cell, one latch plus its select gate, read non-destructively; main memory is DRAM — one capacitor per bit, read out by a sense amplifier that must then write the answer back, which is the core's rewrite cycle reborn in silicon.",
          "Check the honesty of the claim: the levels differ in physics — latches, capacitors, magnetised platters — yet no level had to change the conversation to do so; an MAR load is an MAR load, whether it fetches a cache line or a page.",
          "Hence the design dividend: any level can be swapped, deepened or added without touching the language — 7.4's transfer notation drives them all with one grammar, and Computer Organization and Architecture builds the rest of the machine on top.",
        ],
        answer: "The census — MAR (where), MBR (what), Read/Write′ (which way) — is spoken at every level; the cache is the static cell's non-destructive read, DRAM is the destructive read with a sense-and-rewrite: the core's ghost.",
      },
      {
        q: "The examination's repeat mark on this lesson is expansion arithmetic. State the three standing questions and their one-line methods, run all three on the pinned 16K × 8 flagship, then take one step beyond: the same 4K × 4 chips building a 64K × 8 unit.",
        solution: [
          "Take the three standing questions: how many chips — divide the two directions and multiply; how does the address split — chip-internal bits against row-select bits, read off the $2^k$ census; what does the unit hold — one multiplication, checked on both ledgers.",
          "So, the pinned flagship: chips $= (16K/4K) \\times (8/4) = 4 \\times 2 = 8$; split $14 = 12 + 2$, the low 12 inside every 4K chip and the high pair on the 2-to-4 decoder; bits $= 16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$.",
          "Now, the 64K × 8 step: rows $= 64K/4K = 16$, columns still $8/4 = 2$, so $16 \\times 2 = 32$ chips; and the address census grows — 64K words needs 16 address bits against the chip's 12, so the split becomes $16 = 12 + 4$.",
          "Check the new decoder and the new ledger: the high nibble drives a 4-to-16 decoder, which 5.3's literal law prices at 64 gate-input literals; and the bits still agree on both sides — $65{,}536 \\times 8 = 524{,}288 = 32 \\times (4{,}096 \\times 4)$.",
          "Hence the method's worth as a repeat mark: the three questions never change — ratios, census difference, one multiplication — so 16K or 64K is the same drill wearing a bigger $2^k$ row.",
        ],
        answer: "Chips: $8$, split: $14 = 12 + 2$, bits: $131{,}072$; one step out — $32$ chips, $16 = 12 + 4$ with a 4-to-16 decoder (64 literals), and $65{,}536 \\times 8 = 524{,}288$ bits, both ledgers agreeing.",
      },
    ] },
  ] },
]
