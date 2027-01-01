
// ==================== seat 43 — part-dld43-a.ts ====================

/**
 * Digital Logic Design 4.3 — Multiplication and Division: the
 * Shift-and-Add Discipline. Part A: the lesson's SVG builders (used by
 * all three parts) plus the first third of the blocks — the
 * microoperation diagnosis, the unsigned shift-and-add flagship, and
 * the exercise-grade witnesses. Every numeric claim is engine-pinned in
 * docs/research/dld-ch04-wip/pins-dld4.txt (seat 4.3 block).
 */

/* ------------------------------------------------------------------ */
/* SVG builders — seat 4.3 (house palette, thin lines, halos)          */
/* ------------------------------------------------------------------ */

/** Body figure 1 — the partial-product ladder of 1011 × 0101. */
export function dld43LadderSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const cw = 30
  const x0 = 158
  const ys = [64, 108, 152, 196]
  const rows = [
    { label: 'i=0 · bit 1 → +B', bits: [0, 0, 0, 1, 0, 1, 1], pp: '11', acc: '11' },
    { label: 'i=1 · bit 0 → skip', bits: [0, 0, 0, 0, 0, 0, 0], pp: '0', acc: '11' },
    { label: 'i=2 · bit 1 → +4·B', bits: [0, 1, 0, 1, 1, 0, 0], pp: '44', acc: '55' },
    { label: 'i=3 · bit 0 → skip', bits: [0, 0, 0, 0, 0, 0, 0], pp: '0', acc: '55' },
  ]
  const sumBits = [0, 1, 1, 0, 1, 1, 1]
  const weights = ['64', '32', '16', '8', '4', '2', '1']
  let g = ''
  for (let c = 0; c < 7; c++) {
    g += `<text x="${x0 + c * cw + 14}" y="56" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>${weights[c]}</text>`
  }
  g += `<text x="382" y="56" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>PP</text>`
  g += `<text x="432" y="56" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>A</text>`
  for (let r = 0; r < 4; r++) {
    const y = ys[r]
    g += `<text x="150" y="${y + 19}" font-size="12" fill="#1e293b" text-anchor="end" ${halo}>${rows[r].label}</text>`
    for (let c = 0; c < 7; c++) {
      const on = rows[r].bits[c] === 1
      const tint = on ? '#2563eb' : '#64748b'
      g += `<rect x="${x0 + c * cw}" y="${y}" width="28" height="28" rx="4" fill="${tint}" fill-opacity="${on ? 0.18 : 0.07}" stroke="${tint}" stroke-width="1.2"/>`
      g += `<text x="${x0 + c * cw + 14}" y="${y + 19}" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${rows[r].bits[c]}</text>`
    }
    g += `<text x="382" y="${y + 19}" font-size="12.5" fill="#64748b" text-anchor="middle" ${halo}>${rows[r].pp}</text>`
    g += `<text x="432" y="${y + 19}" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${rows[r].acc}</text>`
  }
  g += `<line x1="${x0}" y1="232" x2="${x0 + 6 * cw + 28}" y2="232" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<text x="150" y="259" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="end" ${halo}>product</text>`
  for (let c = 0; c < 7; c++) {
    g += `<rect x="${x0 + c * cw}" y="240" width="28" height="28" rx="4" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1.4"/>`
    g += `<text x="${x0 + c * cw + 14}" y="259" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>${sumBits[c]}</text>`
  }
  g += `<text x="382" y="259" font-size="12.5" font-weight="700" fill="#059669" text-anchor="middle" ${halo}>55</text>`
  g += `<text x="432" y="259" font-size="12.5" font-weight="700" fill="#059669" text-anchor="middle" ${halo}>55</text>`
  g += `<text x="263" y="290" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>= 0110111 = 00110111 (the 8-bit word)</text>`
  g += `<text x="250" y="312" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>one row per multiplier bit: 1 adds B, 0 adds nothing</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 326" role="img" aria-label="The shift-and-add ladder for 1011 times 0101: four rows of seven bit cells, one row per multiplier bit read least significant first, rows one and three holding the partial products 0001011 and 0101100, a sum row 0110111 in green equal to 55, and the eight-bit word 00110111." font-family="${F}">
  ${g}
</svg>`
}

/** Body figure 2 — the Booth register machine with the pair rule. */
export function dld43BoothMachineSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const box = (x: number, w: number) =>
    `<rect x="${x}" y="44" width="${w}" height="44" rx="6" fill="#2563eb" fill-opacity="0.08" stroke="#1e293b" stroke-width="1.4"/>`
  let g = ''
  g += `<text x="250" y="20" font-size="13.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>the Booth register machine: [A | Q | Q₋₁] and one adder</text>`
  g += box(76, 112) + box(208, 112) + box(340, 44)
  g += `<text x="132" y="64" font-size="15" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>A</text>`
  g += `<text x="132" y="81" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>accumulator</text>`
  g += `<text x="264" y="64" font-size="15" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>Q</text>`
  g += `<text x="264" y="81" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>multiplier</text>`
  g += `<text x="362" y="64" font-size="14" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>Q₋₁</text>`
  g += `<text x="362" y="81" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>latch</text>`
  g += `<line x1="188" y1="66" x2="202" y2="66" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#dld43arrV)"/>`
  g += `<line x1="320" y1="66" x2="334" y2="66" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#dld43arrV)"/>`
  g += `<text x="300" y="106" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>ashr: sign repeats · A's LSB → Q · Q's LSB → latch</text>`
  g += `<line x1="320" y1="112" x2="384" y2="112" stroke="#7c3aed" stroke-width="1.4"/>`
  g += `<line x1="320" y1="112" x2="320" y2="108" stroke="#7c3aed" stroke-width="1.4"/>`
  g += `<line x1="384" y1="112" x2="384" y2="108" stroke="#7c3aed" stroke-width="1.4"/>`
  g += `<text x="352" y="130" font-size="12.5" font-weight="700" fill="#7c3aed" text-anchor="middle" ${halo}>(Q0, Q₋₁) — the pair under test</text>`
  g += `<rect x="16" y="150" width="44" height="34" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<text x="38" y="172" font-size="14" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>B</text>`
  g += `<rect x="76" y="150" width="112" height="34" rx="8" fill="#2563eb" fill-opacity="0.08" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<text x="132" y="172" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>A ← A ± B</text>`
  g += `<line x1="60" y1="167" x2="72" y2="167" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#dld43arrV)"/>`
  g += `<line x1="100" y1="148" x2="100" y2="94" stroke="#2563eb" stroke-width="1.8" marker-end="url(#dld43arrB)"/>`
  g += `<text x="122" y="202" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>multiplicand B feeds the adder</text>`
  g += `<text x="372" y="152" font-size="12.5" font-weight="700" fill="#7c3aed" text-anchor="middle" ${halo}>the pair rule</text>`
  g += `<rect x="252" y="158" width="240" height="22" fill="#64748b" fill-opacity="0.10"/>`
  g += `<text x="287" y="173" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" ${halo}>pair</text>`
  g += `<text x="363" y="173" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" ${halo}>reading</text>`
  g += `<text x="448" y="173" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" ${halo}>action</text>`
  const rule = [
    { y: 180, pair: '0 0', reading: 'inside 0s', action: 'shift only', color: '#64748b', fill: '#64748b', op: 0.06, bold: false },
    { y: 204, pair: '0 1', reading: 'run top', action: 'A ← A + B', color: '#059669', fill: '#059669', op: 0.10, bold: true },
    { y: 228, pair: '1 0', reading: 'run bottom', action: 'A ← A − B', color: '#dc2626', fill: '#dc2626', op: 0.10, bold: true },
    { y: 252, pair: '1 1', reading: 'inside 1s', action: 'shift only', color: '#64748b', fill: '#64748b', op: 0.06, bold: false },
  ]
  for (const r of rule) {
    g += `<rect x="252" y="${r.y}" width="240" height="24" fill="${r.fill}" fill-opacity="${r.op}"/>`
    g += `<text x="287" y="${r.y + 16}" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>${r.pair}</text>`
    g += `<text x="363" y="${r.y + 16}" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>${r.reading}</text>`
    g += `<text x="448" y="${r.y + 16}" font-size="12.5" font-weight="${r.bold ? 700 : 400}" fill="${r.color}" text-anchor="middle" ${halo}>${r.action}</text>`
  }
  g += `<text x="250" y="300" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>add and shift do everything — subtract is A + B′ + 1 (seat 4.2)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 312" role="img" aria-label="The Booth register machine: registers A, Q and the one-bit latch Q minus one in a row, bit-flow arrows showing the arithmetic right shift from A into Q and from Q into the latch, the multiplicand B feeding one adder that computes A plus or minus B, and the pair-rule table: 00 shift only, 01 add, 10 subtract, 11 shift only." font-family="${F}">
  <defs>
    <marker id="dld43arrB" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#2563eb"/></marker>
    <marker id="dld43arrV" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#7c3aed"/></marker>
  </defs>
  ${g}
</svg>`
}

/** Body figure 3 — the restoring-division loop with the pinned 13 ÷ 4 rows. */
export function dld43RestoreFlowSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  let g = ''
  g += `<rect x="36" y="12" width="192" height="40" rx="20" fill="#2563eb" fill-opacity="0.10" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<text x="132" y="28" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>load: R = 0 · Q = 1101 (13)</text>`
  g += `<text x="132" y="44" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>divisor D = 0100 (4)</text>`
  g += `<line x1="132" y1="52" x2="132" y2="60" stroke="#1e293b" stroke-width="1.4" marker-end="url(#dld43arrI)"/>`
  g += `<rect x="44" y="64" width="176" height="28" rx="6" fill="#64748b" fill-opacity="0.08" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<text x="132" y="82" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>shift [R | Q] left 1 bit</text>`
  g += `<line x1="132" y1="92" x2="132" y2="100" stroke="#1e293b" stroke-width="1.4" marker-end="url(#dld43arrI)"/>`
  g += `<rect x="44" y="104" width="176" height="28" rx="6" fill="#64748b" fill-opacity="0.08" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<text x="132" y="122" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>trial subtract: R ← R − D</text>`
  g += `<line x1="132" y1="132" x2="132" y2="140" stroke="#1e293b" stroke-width="1.4" marker-end="url(#dld43arrI)"/>`
  g += `<polygon points="132,142 180,170 132,198 84,170" fill="#d97706" fill-opacity="0.10" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<text x="132" y="174" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>R &lt; 0 ?</text>`
  g += `<line x1="180" y1="170" x2="196" y2="170" stroke="#1e293b" stroke-width="1.4" marker-end="url(#dld43arrI)"/>`
  g += `<text x="188" y="162" font-size="12" font-style="italic" fill="#64748b" text-anchor="middle" ${halo}>no</text>`
  g += `<rect x="202" y="152" width="90" height="40" rx="6" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.4"/>`
  g += `<text x="247" y="167" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>keep new R</text>`
  g += `<text x="247" y="185" font-size="12.5" font-weight="700" fill="#059669" text-anchor="middle" ${halo}>q ← 1</text>`
  g += `<line x1="132" y1="198" x2="132" y2="206" stroke="#1e293b" stroke-width="1.4" marker-end="url(#dld43arrI)"/>`
  g += `<text x="140" y="203" font-size="12" font-style="italic" fill="#64748b" text-anchor="start" ${halo}>yes</text>`
  g += `<rect x="44" y="208" width="176" height="32" rx="6" fill="#d97706" fill-opacity="0.10" stroke="#d97706" stroke-width="1.4"/>`
  g += `<text x="132" y="222" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>restore R ← R + D</text>`
  g += `<text x="132" y="236" font-size="12.5" font-weight="700" fill="#d97706" text-anchor="middle" ${halo}>q ← 0</text>`
  g += `<line x1="247" y1="184" x2="247" y2="246" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<line x1="132" y1="240" x2="132" y2="246" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<path d="M 247 246 L 32 246 L 32 78 L 42 78" fill="none" stroke="#1e293b" stroke-width="1.4" marker-end="url(#dld43arrI)"/>`
  g += `<circle cx="247" cy="246" r="2.5" fill="#1e293b"/>`
  g += `<circle cx="132" cy="246" r="2.5" fill="#1e293b"/>`
  g += `<text x="22" y="164" font-size="12" fill="#64748b" text-anchor="middle" transform="rotate(-90 22 164)" ${halo}>loop ×4 — one pass per quotient bit</text>`
  g += `<line x1="190" y1="246" x2="190" y2="262" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#dld43arrG)"/>`
  g += `<circle cx="190" cy="246" r="2.5" fill="#059669"/>`
  g += `<text x="198" y="261" font-size="12" fill="#059669" text-anchor="start" ${halo}>after the 4th pass</text>`
  g += `<rect x="36" y="264" width="268" height="40" rx="8" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.4"/>`
  g += `<text x="170" y="281" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>after 4 cycles:</text>`
  g += `<text x="170" y="297" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>quotient Q = 0011 (3) · R = 0001 (1)</text>`
  g += `<text x="411" y="24" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>13 ÷ 4 — the four cycles</text>`
  g += `<rect x="310" y="34" width="202" height="22" fill="#64748b" fill-opacity="0.10"/>`
  g += `<text x="333" y="49" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" ${halo}>cycle</text>`
  g += `<text x="380" y="49" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" ${halo}>R</text>`
  g += `<text x="435" y="49" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" ${halo}>verdict</text>`
  g += `<text x="489" y="49" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" ${halo}>Q</text>`
  const tr = [
    { c: '0', r: '1', v: 'restore', q: '10', tint: '#d97706' },
    { c: '1', r: '3', v: 'restore', q: '4', tint: '#d97706' },
    { c: '2', r: '2', v: 'sub-ok', q: '9', tint: '#059669' },
    { c: '3', r: '1', v: 'sub-ok', q: '3', tint: '#059669' },
  ]
  for (let i = 0; i < 4; i++) {
    const y = 56 + i * 30
    g += `<rect x="310" y="${y}" width="202" height="30" fill="${tr[i].tint}" fill-opacity="0.08"/>`
    g += `<text x="333" y="${y + 20}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>${tr[i].c}</text>`
    g += `<text x="380" y="${y + 20}" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>${tr[i].r}</text>`
    g += `<text x="435" y="${y + 20}" font-size="12.5" font-weight="700" fill="${tr[i].tint}" text-anchor="middle" ${halo}>${tr[i].v}</text>`
    g += `<text x="489" y="${y + 20}" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>${tr[i].q}</text>`
  }
  g += `<text x="411" y="192" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>the pinned result</text>`
  g += `<rect x="310" y="198" width="202" height="40" rx="8" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.4"/>`
  g += `<text x="411" y="215" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>quotient Q = 0011 (3)</text>`
  g += `<text x="411" y="231" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>remainder R = 0001 (1)</text>`
  g += `<text x="411" y="258" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>check: 13 = 3 × 4 + 1</text>`
  g += `<text x="411" y="276" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>2 restores · 2 subtracts</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 314" role="img" aria-label="The restoring-division flow: load R equals 0 and Q equals 1101 with divisor 0100, then a four-step loop of shifting the double register left, trial subtracting the divisor, and branching on whether R went negative — restore and write quotient bit 0, or keep and write bit 1 — looping four times; a side table lists the four pinned cycles: cycle 0 R 1 restore Q 10, cycle 1 R 3 restore Q 4, cycle 2 R 2 sub-ok Q 9, cycle 3 R 1 sub-ok Q 3; quotient 0011 (3), remainder 0001 (1)." font-family="${F}">
  <defs>
    <marker id="dld43arrI" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#1e293b"/></marker>
    <marker id="dld43arrG" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#059669"/></marker>
  </defs>
  ${g}
</svg>`
}

/** Solution figure — the pinned (−3) × (+2) Booth register trace. */
export function dld43BoothNegTableSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  let g = ''
  g += `<text x="250" y="20" font-size="13.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>Booth (−3) × (+2): the pinned register trace</text>`
  g += `<rect x="24" y="32" width="452" height="24" fill="#64748b" fill-opacity="0.10"/>`
  const heads = [
    { x: 51, t: 'cycle' }, { x: 110, t: 'pair' }, { x: 172, t: 'op' },
    { x: 252, t: 'A → A′' }, { x: 352, t: 'Q → Q′' }, { x: 439, t: 'Q₋₁′' },
  ]
  for (const h of heads) {
    g += `<text x="${h.x}" y="49" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" ${halo}>${h.t}</text>`
  }
  const rows = [
    { pair: '0 0', op: 'shift', a: '0 → 0', q: '2 → 1', qm: '0', tint: '#64748b', opw: 600, fill: 0.06 },
    { pair: '1 0', op: 'sub', a: '3 → 1', q: '1 → 8', qm: '1', tint: '#dc2626', opw: 700, fill: 0.10 },
    { pair: '0 1', op: 'add', a: '14 → 15', q: '8 → 4', qm: '0', tint: '#059669', opw: 700, fill: 0.10 },
    { pair: '0 0', op: 'shift', a: '15 → 15', q: '4 → 10', qm: '0', tint: '#64748b', opw: 600, fill: 0.06 },
  ]
  for (let i = 0; i < 4; i++) {
    const y = 56 + i * 32
    const r = rows[i]
    g += `<rect x="24" y="${y}" width="452" height="32" fill="${r.tint}" fill-opacity="${r.fill}"/>`
    g += `<text x="51" y="${y + 21}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>${i}</text>`
    g += `<text x="110" y="${y + 21}" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>${r.pair}</text>`
    g += `<text x="172" y="${y + 21}" font-size="12.5" font-weight="${r.opw}" fill="${r.tint}" text-anchor="middle" ${halo}>${r.op}</text>`
    g += `<text x="252" y="${y + 21}" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>${r.a}</text>`
    g += `<text x="352" y="${y + 21}" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>${r.q}</text>`
    g += `<text x="439" y="${y + 21}" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>${r.qm}</text>`
  }
  g += `<rect x="24" y="196" width="452" height="28" rx="6" fill="#dc2626" fill-opacity="0.10" stroke="#dc2626" stroke-width="1.4"/>`
  g += `<text x="250" y="214" font-size="12.5" font-weight="600" fill="#dc2626" text-anchor="middle" ${halo}>final [A:Q] = 11111010 = −6 — no sign correction anywhere</text>`
  g += `<text x="250" y="240" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>decimal readings — the sign lives in the bit pattern</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 252" role="img" aria-label="The Booth trace for negative three times positive two as a register table: cycle 0 pair 00 shift, A 0 to 0, Q 2 to 1, latch 0; cycle 1 pair 10 subtract, A 3 to 1, Q 1 to 8, latch 1; cycle 2 pair 01 add, A 14 to 15, Q 8 to 4, latch 0; cycle 3 pair 00 shift, A 15 to 15, Q 4 to 10, latch 0; final A colon Q equals 11111010, negative six, with no correction." font-family="${F}">
  ${g}
</svg>`
}

/** Solution figure — the string-recoding panel: runs as one add, one subtract. */
export function dld43RecodingPanelSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const cell = (x: number, y: number, w: number, h: number, bit: number, kind: string) => {
    const tint = bit === 1 ? (kind === 'run' ? '#2563eb' : kind === 'add' ? '#059669' : '#dc2626') : '#64748b'
    const op = bit === 1 ? (kind === 'run' ? 0.16 : kind === 'add' ? 0.16 : 0.16) : 0.07
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${tint}" fill-opacity="${op}" stroke="${tint}" stroke-width="1.2"/>` +
      `<text x="${x + w / 2}" y="${y + h - 8}" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${bit}</text>`
  }
  const group = (x: number, y: number, w: number, bits: number[], kind: string) => {
    let s = ''
    for (let i = 0; i < bits.length; i++) s += cell(x + i * (w + 2), y, w, 26, bits[i], kind)
    return s
  }
  let g = ''
  g += `<text x="240" y="20" font-size="13.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>the string census: one add, one subtract per run</text>`
  g += `<text x="14" y="72" font-size="12" font-weight="700" fill="#64748b" text-anchor="start" ${halo}>witness 1</text>`
  g += group(92, 54, 24, [0, 1, 1, 1], 'run')
  g += `<text x="204" y="72" font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>=</text>`
  g += group(220, 54, 24, [1, 0, 0, 0], 'add')
  g += `<text x="332" y="72" font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>−</text>`
  g += group(348, 54, 24, [0, 0, 0, 1], 'sub')
  g += `<text x="143" y="96" font-size="12" fill="#2563eb" text-anchor="middle" ${halo}>the run of three 1s</text>`
  g += `<text x="271" y="96" font-size="12" font-weight="600" fill="#059669" text-anchor="middle" ${halo}>top pays +8</text>`
  g += `<text x="399" y="96" font-size="12" font-weight="600" fill="#dc2626" text-anchor="middle" ${halo}>bottom pays −1</text>`
  g += `<text x="240" y="114" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>7 = 8 − 1 — three adds become one add and one subtract</text>`
  g += `<text x="14" y="156" font-size="12" font-weight="700" fill="#64748b" text-anchor="start" ${halo}>witness 2</text>`
  g += group(92, 138, 20, [0, 1, 1, 1, 0], 'run')
  g += `<text x="208" y="156" font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>=</text>`
  g += group(216, 138, 20, [1, 0, 0, 0, 0], 'add')
  g += `<text x="332" y="156" font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>−</text>`
  g += group(340, 138, 20, [0, 0, 0, 1, 0], 'sub')
  g += `<text x="146" y="180" font-size="12" fill="#2563eb" text-anchor="middle" ${halo}>a run of three 1s</text>`
  g += `<text x="270" y="180" font-size="12" font-weight="600" fill="#059669" text-anchor="middle" ${halo}>top pays +16</text>`
  g += `<text x="394" y="180" font-size="12" font-weight="600" fill="#dc2626" text-anchor="middle" ${halo}>bottom pays −2</text>`
  g += `<text x="240" y="198" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>14 = 16 − 2 — the same two ops wherever the run sits</text>`
  g += `<text x="240" y="226" font-size="12.5" font-weight="700" fill="#7c3aed" text-anchor="middle" ${halo}>x0111x0 = x1000x0 − x0001x0 — one add per run, not j adds</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" role="img" aria-label="The string-recoding panel: witness one shows the run 0111 as 1000 minus 0001, seven equals eight minus one, with the run's top paying add eight and its bottom paying subtract one; witness two shows 01110 as 10000 minus 00010, fourteen equals sixteen minus two, paying add sixteen and subtract two; the law reads x0111x0 equals x1000x0 minus x0001x0 — one add per run instead of j adds." font-family="${F}">
  ${g}
</svg>`
}

/** Solution figure — the 4 × 4 array: 16 AND dots plus the carry-save tree. */
export function dld43ArrayGridSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const cols = [150, 210, 270, 330]
  const rws = [76, 116, 156, 196]
  let g = ''
  g += `<text x="245" y="20" font-size="13.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>the all-combinational 4 × 4 array multiplier</text>`
  const bl = ['b0', 'b1', 'b2', 'b3']
  for (let c = 0; c < 4; c++) {
    g += `<text x="${cols[c]}" y="56" font-size="12.5" font-weight="700" fill="#2563eb" text-anchor="middle" ${halo}>${bl[c]}</text>`
  }
  g += `<line x1="150" y1="64" x2="330" y2="64" stroke="#2563eb" stroke-width="1.2" stroke-opacity="0.5"/>`
  const al = ['a0', 'a1', 'a2', 'a3']
  for (let r = 0; r < 4; r++) {
    g += `<text x="128" y="${rws[r] + 4}" font-size="12.5" font-weight="700" fill="#2563eb" text-anchor="end" ${halo}>${al[r]}</text>`
  }
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      g += `<circle cx="${cols[c]}" cy="${rws[r]}" r="8" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.4"/>`
    }
  }
  g += `<text x="150" y="101" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>a0 · b0</text>`
  for (let c = 0; c < 4; c++) {
    g += `<line x1="${cols[c]}" y1="208" x2="${cols[c]}" y2="226" stroke="#64748b" stroke-width="1.4" marker-end="url(#dld43arrM)"/>`
  }
  g += `<rect x="110" y="230" width="260" height="34" rx="8" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.4"/>`
  g += `<text x="240" y="245" font-size="12.5" font-weight="700" fill="#7c3aed" text-anchor="middle" ${halo}>carry-save adder tree</text>`
  g += `<text x="240" y="259" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>the four rows compress to two</text>`
  g += `<line x1="240" y1="264" x2="240" y2="280" stroke="#64748b" stroke-width="1.4" marker-end="url(#dld43arrM)"/>`
  g += `<rect x="110" y="284" width="260" height="30" rx="8" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.4"/>`
  g += `<text x="240" y="303" font-size="12.5" font-weight="700" fill="#2563eb" text-anchor="middle" ${halo}>final carry-propagate adder</text>`
  g += `<line x1="370" y1="299" x2="392" y2="299" stroke="#1e293b" stroke-width="1.4" marker-end="url(#dld43arrK)"/>`
  g += `<text x="400" y="303" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="start" ${halo}>P7 … P0</text>`
  g += `<text x="245" y="338" font-size="12" fill="#64748b" text-anchor="middle" ${halo}>16 AND gates (4 × 4) · one propagation · the price: n²</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 350" role="img" aria-label="The all-combinational 4 by 4 array multiplier: four b-bit rails across the top, four a-bit labels down the left, sixteen AND dots at the intersections, arrows into a carry-save adder tree that compresses the four partial-product rows to two, then a final carry-propagate adder producing the product bits P7 down to P0 — sixteen AND gates, one propagation, no cycles, growth with n squared." font-family="${F}">
  <defs>
    <marker id="dld43arrM" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#64748b"/></marker>
    <marker id="dld43arrK" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#1e293b"/></marker>
  </defs>
  ${g}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 4.3 — part A: first third of the lesson                       */
/* ------------------------------------------------------------------ */

export const blocks43a: Block[] = [
  { kind: 'heading', text: "What the Machine Must Build" },

  {
    kind: 'para',
    text: "Seat 4.2 closed with a little toolbox of adders: the half adder, the full adder, the ripple carry chain, and the adder–subtractor that reuses one piece of hardware for both $A + B$ and $A - B$. With that toolbox, a machine can add or subtract in one clocked step. One tick of the clock, one job done. A register-transfer language calls each such job a basic **microoperation** — the smallest chore a machine knows. Now try to multiply. Now try to divide. Neither fits. They are not basic microoperations at all. Check Mano's chapter 8: it lists what hardware can do in a single transfer — move a word, complement it, increment it, add two words, shift a register — and multiply and divide are absent from the list. So most machines build them the long way, as sequences of add-or-subtract and shift microoperations. Only an all-combinational array makes them single-transfer operations.",
  },
  {
    kind: 'para',
    text: "Here is a happy surprise: the machine that does all of this is tiny. Picture it. One double register $[A \\,|\\, Q]$. One more register $B$ for the **multiplicand** — the number that gets multiplied. One parallel adder of seat 4.2's kind. One shifter. And a small controller that examines a bit or two. That is the whole crew. Multiplication asks the controller to walk the **multiplier**'s bits and, for each one, decide whether to add $B$ into $A$ — the **accumulator**, the register that saves up the answer — before shifting the pair. Division asks it to shift first, then trial-subtract the divisor, then decide whether the subtract stands. Notice what you already own: the adder and the shifter are organs from seat 4.2. The genuinely new content of this lesson is the **discipline** — the exact order of tests, adds and shifts — and the small combinational decisions that drive it.",
  },
  {
    kind: 'para',
    text: "One word needs a proper look, because this lesson spends it like coins: **cycle**. Each pass of a loop is one clocked register transfer. Step by step, here is what happens: the controller raises a timing signal. The adder's and shifter's outputs settle through the combinational hardware that seats 4.1 and 4.2 built. The next clock edge writes the results back into the registers. That whole episode is one cycle. So when the census at the end of this lesson says four cycles for four bits, it means four clock edges — four settle-and-write episodes. This is the register-transfer level of description. Below it sit gates and the timing of chapter 2. Above it sit instructions and the architecture course. The whole lesson lives on that one level. That is why its figures are register boxes and arrows rather than gate networks.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: "One adder, one shifter, one decision",
    text: "Strip every machine in this lesson down to its skeleton. The same three organs appear every time: a parallel adder (seat 4.2's), a shifter, and a tiny decision circuit. For unsigned multiplication, the decision costs one AND gate's worth of control. For Booth's pair test, it costs a two-variable decode. That is all the brain this machine needs. The discipline's name is literal: shift, and add. What changes from machine to machine is only what the decision is allowed to ask.",
  },
  {
    kind: 'para',
    text: "Here is more good news: nothing here is new arithmetic. The subtract inside these sequences is the complement method of chapter 1.3 — add the two's complement, $A - B = A + B' + 1$. Seat 4.2 wired exactly that identity into its adder–subtractor and verified it with the pinned check $0111 + 1101 = 0100$: seven minus three, done purely by addition. A machine that can only add learns to subtract. The gate-level facts you need are chapter 2's: an AND gate gates one bit against the multiplicand word, and the pair test of the next section is a two-variable truth table — four minterms, in the language of section 2.3, and a decode of exactly the kind chapter 5 will formalize. What is genuinely new is architectural: how many cycles a sequence spends, and what it costs in gates to spend none.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "An examination topic, honestly stated",
    text: "This lesson's topic is a real exam topic, and we will say so honestly. Computer arithmetic is named in the UGC NET syllabus under its Computer Organization unit ('computer arithmetic'). The GATE paper's Digital Logic section asks combinational arithmetic among its most-regular circuit skills. Three shapes come back there again and again — and they are exactly this lesson's three flagships: run a **shift-and-add** trace, state the Booth pair rule, read a **restoring division** table. Every Illustration below is built as exam-style practice with engine-verified numbers, not as museum theory.",
  },
  {
    kind: 'terms',
    items: [
      { term: "microoperation", def: "A basic register transfer — move, complement, increment, add, shift — that a machine performs in one clocked step. One tick of the clock, one small chore. Multiply and divide are sequences of these; they are not members of the basic list." },
      { term: "partial product", def: "The multiplicand scaled by one multiplier bit — either $B$ or $0$ — placed at that bit's weight. Each bit of the multiplier pays one such row. So a four-bit multiplier contributes four partial products." },
      { term: "shift-and-add", def: "The register discipline that multiplies by testing multiplier bits one at a time, adding a gated copy of the multiplicand, and shifting. Division is its mirror image: shift, trial-subtract, restore." },
      { term: "accumulator (A)", def: "The upper half of the double register $[A \\,|\\, Q]$ — the machine's saving-up jar. It collects the running sum during multiplication and carries the remainder during division." },
      { term: "arithmetic shift", def: "A shift that keeps the sign safe: a right shift repeats the register's most significant bit, so a negative pattern stays negative as it slides. Every Booth cycle ends with one." },
      { term: "the latch Q₋₁", def: "A one-bit register sitting logically to the right of $Q$'s least significant bit, initialized to 0. It is the machine's one-bit memory of the bit seen last cycle. Booth's control reads it together with $Q_0$ as a pair." },
      { term: "restoring division", def: "Division by trial subtract. The machine tries: does the divisor fit? If a subtract would drive the remainder negative, the machine adds the divisor back — restores — and writes quotient bit 0." },
      { term: "carry-save adder", def: "A tree of full adders that compresses several rows of bits into two rows, without waiting for carries to ripple along the word. It is the array multiplier's middle layer." },
    ],
  },

  { kind: 'heading', text: "Shift-and-Add: the Unsigned Flagship" },

  {
    kind: 'para',
    text: "Begin on paper, because the hardware is only your school long multiplication made mechanical: rows of partial sums, then a big add at the bottom. The flagship of this lesson is $1011 \\times 0101$: multiplicand $B = 1011$ (eleven), multiplier $Q = 0101$ (five). Read the multiplier from its least significant end — the engine pins the bit sequence, LSB to MSB, as $1, 0, 1, 0$ — and let each bit gate one row of the ladder. A 1 opens its gate: a copy of the multiplicand joins the ladder at that bit's weight. A 0 keeps the gate shut: a row of zeros joins instead. So the pinned **partial products** are $1011$, $0$, $101100$ and $0$: the first and third bits pay, the second and fourth pay nothing. Summed as a seven-column ladder, the two live rows give $11 + 44 = 55$, and the product is $0110111$ — fifty-five, or $00110111$ in the eight-bit form the double register will hold.",
  },
  {
    kind: 'algorithm',
    title: "Unsigned shift-and-add multiplication",
    lines: [
      { code: "load B ← multiplicand, Q ← multiplier, A ← 0", note: "A is the accumulator half of the double register [A | Q]; the product will finish n bits wide in each half." },
      { code: "for i = 0 … n − 1:", note: "One cycle per multiplier bit — the census this lesson keeps returning to." },
      { code: "    if Q0 = 1 then A ← A + B", note: "The single decision: one AND gate's worth of control, testing the register's current LSB." },
      { code: "    shr [A | Q]  (0 into A's top bit)", note: "The shift half of the discipline: the accumulated sum slides right, and the examined bit falls out of Q's low end." },
      { code: "product ← [A | Q]", note: "The double-length word: 2n bits for two n-bit operands." },
    ],
    note: "Every line is a basic microoperation of the register-transfer list — add, shift, transfer — which is exactly why multiply is a sequence here rather than one operation.",
  },
  {
    kind: 'para',
    text: "Now watch the same four cycles the way the register machine lives them. Each cycle, the control examines the current least significant bit of $Q$. The word current matters: the shift at the end of every cycle moves a new bit into that position, like a queue stepping forward one place. If the bit is 1, the adder adds $B$ into $A$. If it is 0, the adder idles and rests. Either way, the cycle closes with a right shift of the whole pair $[A \\,|\\, Q]$: the accumulated sum slides toward the finished end, the examined bit drops out of $Q$'s low end, and a fresh bit presents itself for the next cycle. After four cycles the multiplier's original bits are all gone — the multiplier has consumed itself — and the double register holds the eight-bit product $00110111$.",
  },
  {
    kind: 'figure',
    caption: "The unsigned flagship drawn as a ladder: four rows, one per multiplier bit of $0101$, read LSB first as $1, 0, 1, 0$. Each row is a gated copy of the multiplicand $1011$ at that bit's weight — a 1 lets the copy in, a 0 sends a row of zeros. The two live rows $1011$ and $101100$ accumulate to the product $0110111 = 55$, which the register holds as the eight-bit word $00110111$.",
    svg: dld43LadderSvg(),
  },
  {
    kind: 'example',
    title: "Illustration 1. Multiply 1011 × 0101 the way the register machine does",
    steps: [
      "Take the operands as the machine loads them. Multiplicand $B = 1011$ (eleven) goes into its register, multiplier $Q = 0101$ (five) sits in the low half of the double register, and accumulator $A$ starts empty. Four cycles lie ahead, one per multiplier bit.",
      "Cycle 0 examines the current least significant bit of $Q$. The pinned bit is 1, so the gate opens: the adder adds $B$ into $A$, and the cycle closes with a right shift of the pair. The ladder's first row is the pinned partial product $1011$, and the accumulator stands at 11.",
      "Cycle 1 examines the next bit. The pinned bit is 0, so the adder idles and only the shift happens. The second pinned partial product is 0, and the accumulator still holds 11.",
      "Cycle 2 examines the third bit — 1 again. This add lands two weights up, because the pair has shifted twice since the start. The third pinned partial product is $101100$ (44), and the accumulator closes the cycle at $11 + 44 = 55$.",
      "Cycle 3 examines the top bit. The pinned bit is 0, so the fourth partial product is 0. After the final shift, the accumulator rests at 55 and the multiplier register stands empty.",
      "Hence the product is $0110111 = 55$, and the double register holds it as the pinned eight-bit word $[A:Q] = 00110111$.",
    ],
    answer: "$1011 \\times 0101 = 0110111 = 55$ — the eight-bit register word $00110111$",
  },
  {
    kind: 'table',
    caption: "The four cycles of the unsigned flagship $1011 \\times 0101$ — every value engine-pinned. Watch how the bit column steers the decision column.",
    head: ["Cycle", "Bit read", "Decision", "Partial product", "Accumulator"],
    rows: [
      ["0", "$Q_0 = 1$", "add $B$", "$1011$ (11)", "11"],
      ["1", "$Q_1 = 0$", "skip", "$0$", "11"],
      ["2", "$Q_2 = 1$", "add $B$ at weight 4", "$101100$ (44)", "55"],
      ["3", "$Q_3 = 0$", "skip", "$0$", "55"],
    ],
  },
  {
    kind: 'para',
    text: "The ladder and the machine are the same computation — only the shifting has moved house. The ladder pre-shifts the multiplicand: row two of the flagship is $101100$, the multiplicand lifted two weights. The machine instead adds $B$ unshifted and lets the accumulated pair slide right. Over the whole run, the two accountings agree exactly — that is why the pinned ladder and the pinned eight-bit word tell one story. The machine's version wins on hardware. Its adder always adds $B$ at fixed wiring, with no bank of shifted copies and no widening multiplexer. Can you see why that is cheaper? You build the adder once and never touch it again. The price is time — four cycles for four bits — and that census is the closing section's business. Notice also where the operands live when the run ends: the multiplier register has emptied itself into product bits, so $[A \\,|\\, Q]$ is a genuine double-length result register, not two leftovers.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "Test the bit in front of you",
    text: "Two little slips cause most broken shift-and-add traces. Slip one: testing the wrong bit. The machine always tests the register's current LSB, and that bit changes after every shift. So pin the sequence $1, 0, 1, 0$ beside your work and check each row against it. Slip two: shifting the wrong way. Multiplication's cycles end with a right shift of the accumulating pair. Division's cycles open with a left shift. The two disciplines consume opposite ends of the double register — keep them straight.",
  },
  {
    kind: 'para',
    text: "Does the discipline scale to other numbers? Two engine-pinned witnesses say yes — without any new theory. First witness, $1010 \\times 1001$: the multiplier's bits, LSB to MSB, are $1, 0, 0, 1$, so the first and fourth rows pay — $1010$ (ten) and $1010000$, the multiplicand lifted three weights (eighty). The accumulator closes at 90, the witness word $01011010$. Second witness, $0111 \\times 0011$: bits $1, 1, 0, 0$, two adjacent live rows $0111$ and $01110$, seven plus fourteen is twenty-one, witness word $00010101$. Now notice what did not change between the flagship and the witnesses. Still four cycles. Still one decision per cycle. Still the same single adder. Word width changes only the register widths and the cycle count — the census again.",
  },
  {
    kind: 'para',
    text: "Unsigned shift-and-add has one structural weakness, and it is not speed. It is honesty about signs. The machine as built reads every operand as unsigned, so a two's-complement multiplier lies to it. The word $1101$ is thirteen to this machine — and negative three to the arithmetic of chapter 1. Feed signed words to the unsigned machine, and you multiply by the wrong number whenever a sign bit is set. The next section repairs this. It does not patch the result afterwards. It changes what the control reads: from single bits to pairs.",
  },
]

// ==================== seat 43 — part-dld43-b.ts ====================

/**
 * Digital Logic Design 4.3 — Multiplication and Division: the
 * Shift-and-Add Discipline. Part B: the middle third — Booth's signed
 * reading: the pair rule, the string census, the two engine-pinned
 * traces, and the no-sign-correction theorem. Every numeric claim is
 * engine-pinned in docs/research/dld-ch04-wip/pins-dld4.txt.
 */

export const blocks43b: Block[] = [
  { kind: 'heading', text: "Booth's Signed Reading" },

  {
    kind: 'para',
    text: "Run the unsigned machine on a signed multiplier and it quietly multiplies by the wrong number. Take the four-bit word $1101$. To the arithmetic of chapter 1.3 it is $-3$ — the sign bit carries weight $-8$, not $+8$. But to the unsigned machine it is just thirteen, and a product computed from thirteen is not a product computed from negative three. One repair is brute force. Work with magnitudes, multiply unsigned, then inspect the operand signs and complement the product when they disagree. It works — but it wastes effort at the very end, when you are almost done. The repair that ships in real hardware is cleverer: **Booth's recoding**, from Andrew Booth. It reads the multiplier in pairs of bits and produces two's-complement products that are correct as they stand, with no correction pass at all.",
  },
  {
    kind: 'para',
    text: "Booth's control looks at two bits instead of one. The first is the multiplier's current least significant bit $Q_0$. The second is a one-bit **latch** $Q_{-1}$ that sits logically just to its right and holds the bit the machine examined one cycle ago. Think of the latch as the machine's short memory: it always remembers the previous bit. The latch is initialized to 0 — as if an imaginary 0 sat to the right of the multiplier's LSB — and thereafter it simply trails $Q$. The pair $(Q_0, Q_{-1})$ tells the control where it stands inside the multiplier's runs of ones and zeros. Equal bits? Then no boundary was crossed: nothing is owed, and the cycle is a pure shift. Unequal bits? Then a run's edge just went past, and the recoding collects the whole run's cost in exactly two payments.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: "The pair rule",
    text: "Booth's control reads two bits: the multiplier's LSB $Q_0$ and the latch $Q_{-1}$, initialized to 0. The pair $(0,0)$ or $(1,1)$ — no boundary — shifts only. The pair $(1,0)$ — a run's bottom — fires $A \\leftarrow A - B$. The pair $(0,1)$ — a run's top — fires $A \\leftarrow A + B$. Every cycle then closes with one arithmetic shift right of the triple $[A \\,|\\, Q \\,|\\, Q_{-1}]$, the sign bit of $A$ repeating into itself. In five-year-old words: the machine walks along the multiplier two bits at a time — the bit under its nose, and the bit it saw a moment ago. Same bit twice? Nothing to pay; just slide everything along. A 1 appears where a 0 was? A run starts at its bottom — pay a subtract. A 0 appears where a 1 was? A run ends at its top — pay an add. Then slide, and look again.",
  },
  {
    kind: 'table',
    caption: "Booth's pair rule on $(Q_0, Q_{-1})$ — the engine-pinned decision table that drives every cycle.",
    head: ["Pair $(Q_0, Q_{-1})$", "Reading", "Action"],
    rows: [
      ["$0\\,0$", "inside a run of 0s", "shift only"],
      ["$0\\,1$", "a run's top", "$A \\leftarrow A + B$"],
      ["$1\\,0$", "a run's bottom", "$A \\leftarrow A - B$"],
      ["$1\\,1$", "inside a run of 1s", "shift only"],
    ],
  },
  {
    kind: 'figure',
    caption: "The Booth register machine, drawn plainly: the double register $[A \\,|\\, Q]$ with the latch $Q_{-1}$ on its right, and the multiplicand $B$ feeding a single adder that serves both $A + B$ and $A - B$. The pair rule drives every cycle. The violet arrows mark the arithmetic shift right — $A$'s LSB walks into $Q$, $Q$'s LSB into the latch, and $A$'s sign bit repeats.",
    svg: dld43BoothMachineSvg(),
  },
  {
    kind: 'para',
    text: "Pause on how small the decision hardware is. It is a chapter 2 and chapter 3 story in miniature. The pair test reads two input bits, so its action table has exactly four rows — the four minterms of section 2.3. And 'the bits differ' is precisely the exclusive-OR function of section 2.4, whose four-NAND construction you have already met and whose full family portrait seat 4.5 paints. Choosing between add, subtract and idle needs almost no map work: recognize the two equal pairs as one case, and a two-variable decode of the kind chapter 5 will formalize turns the pair into one of three control lines. So here is the shape of Booth's machine. The arithmetic sequence is the expensive part. The brain driving it is nearly free.",
  },
  {
    kind: 'para',
    text: "Why pairs? Because runs of ones can be paid for at their edges. Here is the census that makes Booth worthwhile. A run of $j$ consecutive ones would cost $j$ separate adds in the plain ladder — one per bit. Booth charges each run exactly twice, once at each end. Reading LSB first, the machine meets a run at its bottom, where the pair goes $(1, 0)$: current bit 1, previous bit 0, so a subtract fires. Later it meets the same run's top, where the pair goes $(0, 1)$: current bit 0, previous bit 1, so an add fires. Between those two edges the pair is $(1, 1)$, and the machine simply shifts, owing nothing. The engine's string census states it exactly: Booth reads a run of $j$ ones as $+2^{k}$ at its top and $-2^{m}$ at its bottom — at most one add per run instead of $j$ adds.",
  },
  {
    kind: 'derivation',
    title: "Why one subtract and one add suffice",
    statement: "A run of consecutive ones, anywhere in the multiplier, is arithmetically equal to one power of two minus another — so two register operations can stand in for as many adds as the run has bits.",
    steps: [
      {
        label: "Weigh the run",
        formula: "2^{m} + 2^{m+1} + \\cdots + 2^{k} \\;=\\; 2^{k+1} - 2^{m}",
        explanation: "A run of ones stretching from weight $2^{m}$ up to weight $2^{k}$ telescopes. Each term is half its successor. So the whole run collapses to a single power above the run, minus a single power at its base.",
      },
      {
        label: "Witness 0111",
        formula: "0111 \\;=\\; 1000 - 0001",
        explanation: "The first pinned witness: the run $0111$ is worth $7 = 8 - 1$. The run's top pays $+8$, and its bottom pays $-1$. Three adds collapse into one add and one subtract.",
      },
      {
        label: "Witness 01110",
        formula: "01110 \\;=\\; 10000 - 00010",
        explanation: "The second pinned witness: $14 = 16 - 2$. Slide the run up one weight, and both payments slide with it. The top add lands at 16, the bottom subtract at 2.",
      },
      {
        label: "Count the work",
        explanation: "A run of $j$ ones costs $j$ adds in the plain ladder. Recoded, it costs one add at its top and one subtract at its bottom. At most one add per run instead of $j$ adds — wherever the run sits, however long it is.",
      },
    ],
    result: "Every run of ones is a $2^{k+1} - 2^{m}$ pair in disguise — the engine's reading $x0111x0 = x1000x0 - x0001x0$ — so Booth fires at most one add and one subtract per run.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: "Booth, 1951",
    text: "Andrew Donald Booth devised the recoding while building computers for X-ray crystallography work at Birkbeck College, London, and published it in 1951. Crystallographic sums demand enormous counts of multiplications, and that pressure pushed him to make runs of ones cheap. The idea outlived its own hardware. Pair-rule multipliers and their radix-4 descendants, which examine three bits at a time, still ship in processors today.",
  },
  {
    kind: 'para',
    text: "Both flagship traces below run on four-bit registers, and the tables print register contents the way the engine pins them: as unsigned decimal readings of the bit patterns. So a register holding $1101$ prints as 13, even when the arithmetic meaning is $-3$. The sign is never lost — it lives in the pattern — and the prose beside each table says which reading is intended. Each row shows the cycle's pair, the operation it fires, the register values carried into the closing shift ($A$, $Q$ before the arrow), and the values after that shift ($A'$, $Q'$, $Q_{-1}'$). Every number in both tables is engine-pinned. Nothing is rounded. Nothing is skipped.",
  },
  {
    kind: 'equation',
    latex: "A - B \\;=\\; A + B' + 1",
    note: "The subtract the pair rule fires is seat 4.2's adder–subtractor identity: complement the multiplicand, add one, then add. One parallel adder serves both signs of arithmetic — which is why the register machine above shows a single ± box.",
  },
  {
    kind: 'para',
    text: "One register detail carries the sign, and it deserves its own paragraph. The shift that closes every Booth cycle is an **arithmetic shift** right, not a logical one. A logical shift feeds 0 into the vacated most significant bit. An arithmetic shift feeds the sign bit back into itself. So the pattern $1110$ shifts to $1111$ and stays negative. Lose that detail, and negative partial products slowly decay toward zero as they slide — the classic corrupted trace. The unsigned machine of the last section could afford a logical shift, precisely because it never holds a negative pattern. Booth's machine cannot, and does not.",
  },
  {
    kind: 'example',
    title: "Illustration 2. Booth multiply (+3) × (+2)",
    steps: [
      "Take the machine as it loads. Multiplicand $B = +3 = 0011$, multiplier $Q = +2 = 0010$, accumulator $A = 0$, latch $Q_{-1} = 0$. Four cycles lie ahead, and the multiplier's structure is a single run of one 1.",
      "Cycle 0 reads the pair $(Q_0, Q_{-1}) = (0, 0)$. No boundary, so no arithmetic: the shift alone takes $A = 0$, $Q = 2$ to $A' = 0$, $Q' = 1$, $Q_{-1}' = 0$.",
      "Cycle 1 reads $(1, 0)$ — the run's bottom, so the subtract fires: $A \\leftarrow A - B = 0 - 3 = -3$, the pattern $1101$, printed as its unsigned reading 13. The shift closes the cycle at $A' = 14$, $Q' = 8$, $Q_{-1}' = 1$.",
      "Cycle 2 reads $(0, 1)$ — the run's top, so the add fires: $A \\leftarrow A + B = 14 + 3 = 17$, which wraps to $0001 = 1$ in the four-bit register. The shift closes at $A' = 0$, $Q' = 12$, $Q_{-1}' = 0$.",
      "Cycle 3 reads $(0, 0)$ — shift only. $A' = 0$, $Q' = 6$, $Q_{-1}' = 0$, and the four multiplier bits are spent.",
      "Hence $[A:Q] = 0000\\,0110 = 00000110 = +6$, and indeed $3 \\times 2 = 6$: one subtract and one add did the entire run's work.",
    ],
    answer: "final $[A:Q] = 00000110 = +6$ — the pinned trace, cycle by cycle",
  },
  {
    kind: 'table',
    caption: "The pinned Booth trace for $(+3) \\times (+2)$. For the add and subtract cycles the left-hand register is the post-arithmetic, pre-shift value; the arrow closes each cycle's shift. Final $[A:Q] = 00000110 = +6$.",
    head: ["Cycle", "Pair", "Op", "$A \\to A'$", "$Q \\to Q'$", "$Q_{-1}'$"],
    rows: [
      ["0", "$(0,0)$", "shift", "$0 \\to 0$", "$2 \\to 1$", "0"],
      ["1", "$(1,0)$", "sub", "$13 \\to 14$", "$1 \\to 8$", "1"],
      ["2", "$(0,1)$", "add", "$1 \\to 0$", "$8 \\to 12$", "0"],
      ["3", "$(0,0)$", "shift", "$0 \\to 0$", "$12 \\to 6$", "0"],
    ],
  },
  {
    kind: 'para',
    text: "Before moving on, check the arithmetic of the two non-trivial cycles against seat 4.2. Cycle 1's subtract is $0 - 3 = -3$: in four-bit two's complement that is the pattern $1101$, printed 13. And the pinned complement identity of seat 4.2 — the two's complement of $0011$ is $1101$ — is the very same fact. Cycle 2's add is $14 + 3 = 17$, which wraps to $0001 = 1$ in a four-bit register. The machine works modulo 16 throughout, and the wrap is not an error: it is the register arithmetic doing its job. The closing shift of cycle 2 then slides $A$'s single 1 into the top of $Q$, and the pair finishes at $[A:Q] = 00000110 = +6$. Three times two, as promised.",
  },
  {
    kind: 'example',
    title: "Illustration 3. Booth multiply (−3) × (+2)",
    steps: [
      "Take the same multiplier $Q = +2 = 0010$, but a negative multiplicand: $B = -3 = 1101$ in two's complement — seat 4.2's pinned complement of $0011$. As always, $A = 0$ and $Q_{-1} = 0$.",
      "Cycle 0 reads $(0, 0)$ and shifts only: $A = 0$, $Q = 2$ becomes $A' = 0$, $Q' = 1$, $Q_{-1}' = 0$. So far the trace is letter-for-letter the positive one, because the pair test has not yet touched the multiplicand.",
      "Cycle 1 reads $(1, 0)$. The subtract fires, but against a negative $B$: $A \\leftarrow A - B = 0 - (-3) = +3$, the pattern $0011$, printed 3. The shift closes at $A' = 1$, $Q' = 8$, $Q_{-1}' = 1$.",
      "Cycle 2 reads $(0, 1)$. The add fires with the same negative $B$: $A \\leftarrow A + B = 1 + (-3) = -2$, the pattern $1110$, printed 14. The arithmetic shift repeats the sign as it slides, closing at $A' = 15$ — the pattern $1111$, which is $-1$ signed — with $Q' = 4$, $Q_{-1}' = 0$.",
      "Cycle 3 reads $(0, 0)$ — shift only, and the sign repeats again: $A' = 15$, $Q' = 10$, $Q_{-1}' = 0$.",
      "Hence $[A:Q] = 1111\\,1010 = 11111010$, which reads as $-6$ in two's complement — $(-3) \\times 2 = -6$, correct to the last bit, with no correction cycle anywhere in the trace.",
    ],
    answer: "final $[A:Q] = 11111010 = -6$ — no sign correction needed or performed",
  },
  {
    kind: 'table',
    caption: "The pinned Booth trace for $(-3) \\times (+2)$, same register conventions. The final word $11111010$ is the two's-complement encoding of $-6$ — reached directly, with no fix-up cycle.",
    head: ["Cycle", "Pair", "Op", "$A \\to A'$", "$Q \\to Q'$", "$Q_{-1}'$"],
    rows: [
      ["0", "$(0,0)$", "shift", "$0 \\to 0$", "$2 \\to 1$", "0"],
      ["1", "$(1,0)$", "sub", "$3 \\to 1$", "$1 \\to 8$", "1"],
      ["2", "$(0,1)$", "add", "$14 \\to 15$", "$8 \\to 4$", "0"],
      ["3", "$(0,0)$", "shift", "$15 \\to 15$", "$4 \\to 10$", "0"],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: "Booth needs no sign correction",
    text: "The pair rule computes correct two's-complement products with no final fix-up pass. Why? The reason is algebraic. Every add and subtract is performed in the same two's-complement register arithmetic as the operands, and the arithmetic shift right repeats $A$'s sign bit, so negative partial products stay negative as they slide. The negative flagship closes at $[A:Q] = 11111010 = -6$ directly. Now contrast the magnitude-then-complement scheme. It must inspect the operand signs afterwards and patch the product. That inspect-and-patch pass is precisely the pass Booth deletes.",
  },
  {
    kind: 'para',
    text: "Set the two traces side by side, and the discipline shows its shape. The pair sequences are identical — $(0,0)$, $(1,0)$, $(0,1)$, $(0,0)$ — because the multiplier is $+2 = 0010$ in both runs, and the pair test reads only the multiplier's bits and the latch. The operations are therefore identical too: shift, subtract, add, shift. What differs? The value swept into $A$ at each arithmetic cycle, because the multiplicand changed sign. The subtract against $+3$ and the subtract against $-3$ land on complementary patterns, and the two adds mirror each other the same way. That difference spreads into every later reading. The positive run closes at $00000110$. The negative run closes at $11111010$. Both are correct two's-complement products, and neither spent a cycle on correction.",
  },
  {
    kind: 'para',
    text: "Two further engine witnesses extend the pattern, and the exercise set takes both up. First, negate the multiplier instead of the multiplicand: that gives $(-3) \\times (-2)$. The engine certifies the final word $00000110 = +6$ — the same word as the positive flagship, reached from the opposite sign corner. Second, a longer run structure comes from $(+5) \\times (+3)$, whose multiplier $0011$ is a single run of two ones: the engine certifies $00001111 = +15$. Four products, three sign combinations, one rule, zero corrections. That is the whole of Booth's promise.",
  },
]

// ==================== seat 43 — part-dld43-c.ts ====================

/**
 * Digital Logic Design 4.3 — Multiplication and Division: the
 * Shift-and-Add Discipline. Part C: the last third — restoring
 * division, the array alternative, the census, the quiz (key
 * [3, 1, 4, 2, 0]) and the exercises. Every numeric claim is
 * engine-pinned in docs/research/dld-ch04-wip/pins-dld4.txt.
 */

export const blocks43c: Block[] = [
  { kind: 'heading', text: "Restoring Division: the Trial Subtract" },

  {
    kind: 'para',
    text: "Division inverts the multiplication discipline. Multiplication ate its operand from the bottom while the product piled up above it. Division does the opposite: the machine consumes the dividend from the top while the quotient grows underneath it. You have met this shape on paper. School long division pulls dividend bits down until the prefix can absorb one divisor, subtracts, and repeats. The register machine mechanizes exactly that. Load the dividend into the double register $[R \\,|\\, Q]$ with $R$ empty, hold the divisor in $D$, and run one cycle per quotient bit. Every division must land on the unique pair satisfying the division identity below. The restoring machine reaches it without ever knowing the identity — the check at the end is ours, not its.",
  },
  {
    kind: 'formula',
    name: "The division identity",
    latex: "N \\;=\\; q \\cdot d + r, \\qquad 0 \\le r < d",
    note: "For a dividend $N$ and divisor $d$ there is exactly one quotient $q$ and one remainder $r$, with $r$ smaller than $d$. Every discipline in this lesson must land on that pair.",
  },
  {
    kind: 'algorithm',
    title: "Restoring division (unsigned)",
    lines: [
      { code: "load Q ← dividend, R ← 0, D ← divisor", note: "The double register [R | Q] carries the shifting remainder and the unfinished dividend together." },
      { code: "for i = 0 … n − 1:", note: "One cycle per quotient bit — the same census as multiplication, spent on the other operation." },
      { code: "    shl [R | Q]", note: "Division shifts LEFT: the dividend is consumed from its most significant end." },
      { code: "    R ← R − D   (trial subtract)", note: "A question asked in arithmetic: does the divisor fit into the prefix examined so far?" },
      { code: "    if R < 0 then R ← R + D; Q0 ← 0", note: "The restore: undo the subtract, put the old remainder back, write quotient bit 0." },
      { code: "    else Q0 ← 1", note: "The subtract stood: keep the new remainder, write quotient bit 1." },
      { code: "quotient ← Q, remainder ← R", note: "The identity N = q·d + r with 0 ≤ r < d is guaranteed; the machine never states it, it just lands there." },
    ],
    note: "The restore step is what names the algorithm: a failed trial subtract is literally undone — restored — before the cycle closes.",
  },
  {
    kind: 'para',
    text: "The cycle's heart is the **trial subtract**, and it deserves honest wording. The left shift brings the next dividend bit into $R$. Then the machine subtracts $D$ tentatively — a question asked in arithmetic: does the divisor fit into the prefix examined so far? If the result would go negative, the answer is no: the machine adds $D$ back — restores — and writes quotient bit 0. If the result is zero or positive, the answer is yes: the subtract stands, and the quotient bit is 1. Notice something kind here. The restore is not a malfunction, and not an embarrassing wasted undo. It is simply how the machine says 'not yet'. The worst case spends a restore in every cycle — which is exactly why the closing census prices restoring division at up to $n$ subtractions.",
  },
  {
    kind: 'example',
    title: "Illustration 4. Divide 13 by 4, restoring, four-bit",
    steps: [
      "Take the dividend $1101$ (13) loaded into the double register $[R \\,|\\, Q]$: $R$ empty, $Q$ full. The divisor is $D = 0100$ (4). Four cycles lie ahead, one per quotient bit, each opening with a left shift.",
      "Cycle 0: the shift brings the dividend's leading bit into $R$. The trial subtract asks whether 4 fits. It does not — the result would go negative — so the machine restores $R$ and writes quotient bit 0. The pinned row reads $(0,\\ R = 1,\\ \\text{restore},\\ Q = 10)$, with $Q$ printed as its decimal reading.",
      "Cycle 1: shift and trial subtract again. The prefix is still too small, so another restore. The pinned row is $(1,\\ R = 3,\\ \\text{restore},\\ Q = 4)$: two leading bits of 13 examined, and 4 has not fitted yet.",
      "Cycle 2: shift and trial subtract. This time the remainder holds: the subtract stands, and the quotient bit is 1. The pinned row is $(2,\\ R = 2,\\ \\text{sub-ok},\\ Q = 9)$.",
      "Cycle 3: shift and trial subtract — clean again. The pinned row is $(3,\\ R = 1,\\ \\text{sub-ok},\\ Q = 3)$, and the dividend is spent.",
      "Hence the quotient register holds $0011$ (3) and the remainder register $0001$ (1), and the identity checks on pinned numbers alone: $13 = 3 \\times 4 + 1$.",
    ],
    answer: "quotient $0011$ (3), remainder $0001$ (1) — and $13 = 3 \\times 4 + 1$",
  },
  {
    kind: 'table',
    caption: "The pinned restoring rows for $13 \\div 4$. $R$ is the register after each cycle's shift-or-successful-subtract, and $Q$ is the quotient register's decimal reading after the cycle. Two restores, then two clean subtracts.",
    head: ["Cycle", "R after the cycle", "Verdict", "Q after the cycle"],
    rows: [
      ["0", "1", "restore", "10"],
      ["1", "3", "restore", "4"],
      ["2", "2", "sub-ok", "9"],
      ["3", "1", "sub-ok", "3"],
    ],
  },
  {
    kind: 'figure',
    caption: "The restoring-division loop for $13 \\div 4$, step by step: load, shift left, trial subtract, then branch on the sign of $R$ — restore and write 0, or keep and write 1 — looping four times before the exit. The side table carries the four pinned rows and the result: quotient $0011$ (3), remainder $0001$ (1), with the check $13 = 3 \\times 4 + 1$.",
    svg: dld43RestoreFlowSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "Left here, right there",
    text: "Multiplication and division shift in opposite directions, and mixing them up is the most common table-reading error. So here is the memory trick. The multiplier eats its operand from the least significant end, so its cycles shift $[A \\,|\\, Q]$ right. The divider eats its operand from the most significant end, so its cycles shift $[R \\,|\\, Q]$ left. One more confusion to dodge: do not read the divider's $Q$ column as a running product. Those entries are the quotient register filling bit by bit. The quotient only becomes whole at the last cycle.",
  },
  {
    kind: 'para',
    text: "One engine witness extends the table without any new machinery: $1010 \\div 0011$. The engine certifies quotient 3 and remainder 1, and the identity checks on pinned numbers alone — $3 \\times 3 = 9$, and $10 - 9 = 1$, so $10 = 3 \\times 3 + 1$, with the remainder safely below the divisor. The exercise set asks you to make that verification carefully, and to say where each quotient bit comes from. Notice, too, what the witness shares with the flagship: the same four-cycle shape, the same one-verdict-per-cycle rhythm. Only the verdicts' pattern differs, because the operands differ.",
  },

  { kind: 'heading', text: "The Array Alternative" },

  {
    kind: 'para',
    text: "Every sequence above spends cycles because it reuses one adder $n$ times. The alternative is to stop sharing. Pay silicon once, and let combinational logic produce the whole product in a single propagation. For four-bit operands the engine census is exact: $4 \\times 4 = 16$ AND gates form the partial products — one dot for every multiplicand bit against every multiplier bit. Above the dots sits a **carry-save adder** tree. It compresses the partial-product rows without waiting for carries to ripple the length of the word. One propagation, no cycles: a multiply becomes, at last, a single-transfer operation of the kind the register-transfer list was missing. NPTEL's combinational lectures anchor exactly this reading of the array multiplier.",
  },
  {
    kind: 'para',
    text: "The tree's raw material is seat 4.2's full adder, used in an unfamiliar role. A full adder takes three input bits and emits a sum bit and a carry bit. Now wire a whole layer of them into a wall. That layer compresses any three rows of partial products into two rows. Repeat the layers, and the four rows of sixteen AND dots squeeze down to two. A final carry-propagate adder — the ripple of seat 4.2, or its faster cousins from a computer architecture course — then closes the last two rows into the product word. The census to remember is short. $4 \\times 4 = 16$ AND dots at four bits. And the dot count grows with the square of the word width. Sixteen is the engine's number; the $n^2$ growth is the architectural price the next course will ask you to defend.",
  },
  {
    kind: 'para',
    text: "That trade — $n$ clocked cycles against a wall of gates — is the speed-versus-silicon decision, and it belongs to Computer Organization and Architecture more than to logic design. Watch each side's bill. The sequential machine's gate bill stays flat as words widen, while its time grows linearly: one cycle per bit. The array's time is one propagation, while its gate count grows with $n^2$, and the carry-save tree adds full adders on top of the dots. Chapter 5 will meet the same choice wearing different clothes. There, MSI blocks — decoders, multiplexers, read-only memories and programmable logic arrays — let a designer buy a whole function off the shelf instead of sequencing it. Seen from that shelf, the array multiplier is a truth table poured into hardware all at once.",
  },

  { kind: 'heading', text: "The Discipline's Census" },

  {
    kind: 'derivation',
    title: "The census: what each design spends",
    statement: "Count the cycles and the worst-case work of the two sequential disciplines, and the gates of the combinational alternative — the three numbers that price every multiplier and divider in this lesson.",
    steps: [
      {
        label: "Cycles of the multiplying sequences",
        explanation: "An $n$-bit multiplier offers exactly $n$ bits to test — one per cycle, plain shift-and-add and Booth alike. Booth's recoding changes which cycles carry an add, never the count. It buys fewer adds, not fewer cycles.",
      },
      {
        label: "Subtracts of the restoring sequence",
        explanation: "Restoring division spends one trial subtract per cycle. In the worst case, every one of them goes negative and is restored. So at most $n$ subtractions for an $n$-bit dividend — as the flagship's two restores out of four cycles hint.",
      },
      {
        label: "Gates of the array",
        formula: "4 \\times 4 \\;=\\; 16",
        explanation: "The all-combinational alternative lays down one AND dot per operand-bit pair: sixteen at four bits. The census grows as the square of the word width, plus the carry-save tree above the dots. One propagation, no cycles.",
      },
    ],
    result: "$n$ cycles for either multiplying sequence, at most $n$ trial subtracts for restoring division — or $n^2$ AND dots and a single propagation for the array: time against silicon.",
  },
  {
    kind: 'para',
    text: "Look back over the lesson from one page's height. Seat 4.1 gave the design procedure. Seat 4.2 built the arithmetic organs. This seat showed that two more operations come free — not by new gates, but by disciplining sequences of the old ones: test a bit or a pair, add or subtract, shift, repeat $n$ times. The three flagships are the three question shapes examinations ask from this material: the unsigned ladder $1011 \\times 0101 = 0110111$, the Booth pair rule closing $(+3) \\times (+2)$ and $(-3) \\times (+2)$ with no sign correction, and the restoring trace with $13 = 3 \\times 4 + 1$. From here, seat 4.4 carries the chapter into code converters and multilevel circuits. Seat 4.5 closes the exclusive-OR family album, whose differ-test you met in the pair rule. And seat 4.R reassembles the whole unit. The discipline's name, one last time, is literal: shift, and add.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Booth's control examines the pair $(Q_0, Q_{-1}) = (1, 0)$. What does the machine do before its shift?",
        options: [
          "Nothing at all — the pair is uniform, so the cycle is a pure shift.",
          "$A \\leftarrow A + B$, because a 1 is in sight.",
          "Shift $[A \\,|\\, Q]$ left, then add $B$.",
          "$A \\leftarrow A - B$ — the pair marks a run's bottom.",
          "Halt: the multiplier is exhausted.",
        ],
        answer: 3,
        explain: "The pinned rule sends $(1,0)$ to a subtract. The machine has just stepped onto the least significant end of a run of 1s, and the recoding charges that run one subtract at its bottom — option 3. Option 0 confuses the uniform pairs: 00 and 11 are the shift-only cases, not 10. Option 1 reverses the rule — $(0,1)$, the run's top, is the adding pair. Option 2 shifts the wrong way. Booth's cycles always end with an arithmetic shift right of $[A \\,|\\, Q \\,|\\, Q_{-1}]$; division is the discipline that shifts left. Option 4 forgets the census: exactly $n$ cycles run, one per multiplier bit, and nothing halts early.",
      },
      {
        q: "The unsigned shift-and-add flagship of this lesson computes $1011 \\times 0101$. Which line is the final accumulator content?",
        options: [
          "$1011$ — the multiplicand, never accumulated further.",
          "$0110111 = 55$, the pinned eight-bit word $00110111$.",
          "$01011010$ — the $1010 \\times 1001$ witness.",
          "$00010101$ — the $0111 \\times 0011$ witness.",
          "$101100$ — one partial product, at weight 4.",
        ],
        answer: 1,
        explain: "The four pinned partial products are $1011$, $0$, $101100$ and $0$. Summing the two live rows gives $11 + 44 = 55 = 0110111$, which the double register holds as $00110111$ — option 1. Option 0 stops after the first row, as if the accumulator never advanced past cycle 0. Option 2 quotes the other engine witness, $1010 \\times 1001 = 01011010$ (90) — a different product entirely. Option 3 quotes the third witness, $0111 \\times 0011 = 00010101$ (21). Option 4 is the cycle-2 partial product $101100$ alone — one row of the ladder mistaken for the sum.",
      },
      {
        q: "In the pinned restoring division $13 \\div 4$, what happens in cycle 0?",
        options: [
          "The trial subtract succeeds and the quotient bit is 1.",
          "The trial subtract leaves $R = 3$ — the cycle's pinned remainder.",
          "The machine halts: the dividend's first bit cannot cover the divisor.",
          "The pair shifts right and the dividend's LSB is tested.",
          "The trial subtract would go negative, so $R$ is restored and the quotient bit is 0.",
        ],
        answer: 4,
        explain: "Cycle 0's pinned row is $(0, R = 1, \\text{restore}, Q = 10)$. After the left shift, the trial subtract $1 - 4$ would drive the remainder negative. So the machine puts $R$ back and writes quotient bit 0 — option 4, the last one. Option 0 is wrong twice over: cycle 0 restores, and it is cycles 2 and 3 that carry the sub-ok verdicts. Option 1 quotes a real pinned value from the wrong cycle — $R = 3$ belongs to cycle 1's row $(1, 3, \\text{restore}, 4)$. Option 2 invents an early halt. The discipline always spends all four cycles, whatever the early bits look like. Option 3 shifts the wrong way and tests the wrong end: division shifts $[R \\,|\\, Q]$ left and consumes the dividend from the top, and no pair is examined at all — the pair test belongs to Booth.",
      },
      {
        q: "The Booth machine finishes $(-3) \\times (+2)$ with $[A:Q] = 11111010$. What correction follows?",
        options: [
          "Complement the product — one operand was negative.",
          "Run a fifth cycle to add the multiplicand once more.",
          "None — $11111010$ is already $-6$ in two's complement.",
          "Set $Q_{-1} = 1$ and repeat the last shift.",
          "Add $1011$ to clear the sign extension.",
        ],
        answer: 2,
        explain: "Booth needs no sign correction — that is the point of the recoding. The adds and subtracts already work in two's complement, and the arithmetic shift repeats $A$'s sign bit. So the trace closes at $11111010 = -6$ directly — option 2. Option 0 describes the magnitude-then-fix scheme Booth replaces. It is a real method, but not this one. Option 1 violates the census: exactly $n = 4$ cycles run, one per multiplier bit. Option 3 misuses the latch — $Q_{-1}$ is an input to the pair test, not a correction flag. Option 4 invents a magic constant: $1011$ is this lesson's flagship multiplicand, unrelated to the trace at hand.",
      },
      {
        q: "The all-combinational $4 \\times 4$ array multiplier is built to finish in one propagation. How many AND gates form its partial products, and how many clocked cycles does it spend?",
        options: [
          "16 AND gates — $4 \\times 4$ — and zero cycles.",
          "8 AND gates and 4 cycles.",
          "16 AND gates and 4 cycles.",
          "4 AND gates and 16 cycles.",
          "32 AND gates and zero cycles.",
        ],
        answer: 0,
        explain: "The engine census pins the partial-product layer at $4 \\times 4 = 16$ AND dots. And the array's whole virtue is that signals propagate once through the gates into the destination register — no clocked cycles at all: option 0. Option 1 halves the census and slips back to the register machine's cycle count. Option 2 keeps the right gate count but welds it to the sequential discipline's $n = 4$ cycles — the very cost the array exists to remove. Option 3 swaps the two numbers into nonsense. Option 4 doubles the census: the carry-save tree above the dots adds seat 4.2's full adders, not more AND gates.",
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
            q: "Multiply $1010 \\times 1001$ with the unsigned shift-and-add ladder. Read the multiplier's bits LSB to MSB, list the four partial products, track the accumulator, and state the eight-bit product.",
            solution: [
              "Take the operands as the machine loads them. Multiplicand $B = 1010$ (10), multiplier $Q = 1001$ (9), accumulator empty — the engine-pinned witness pair.",
              "Read the multiplier LSB to MSB: the bits are $1, 0, 0, 1$, and each bit gates one row of the ladder at its own weight.",
              "Cycle 0 tests the first bit, 1: the row is $B$ itself, $1010$ (10), and the accumulator holds 10.",
              "Cycles 1 and 2 test bits 0 and 0. Both rows are 0, and the accumulator stays at 10. The adder idles, but the shifts still happen.",
              "Cycle 3 tests the top bit, 1, at weight 8: the row is $1010000$ — the multiplicand lifted three weights (80) — and the accumulator closes at $10 + 80 = 90$.",
              "Hence the product is $90$, and the double register holds the pinned witness word $01011010$.",
            ],
            answer: "$1010 \\times 1001 = 01011010$ (90)",
          },
          {
            q: "The engine's restoring-division rows for $13 \\div 4$ are pinned as $(0, 1, \\text{restore}, 10)$, $(1, 3, \\text{restore}, 4)$, $(2, 2, \\text{sub-ok}, 9)$, $(3, 1, \\text{sub-ok}, 3)$. Read off the quotient, the remainder and the number of restores, then verify the division.",
            solution: [
              "Take the four rows in order. Each is one cycle of the $[R \\,|\\, Q]$ machine, with dividend $1101$ (13) and divisor $D = 0100$ (4).",
              "The verdict column shows two restores (cycles 0 and 1) and two clean subtracts (cycles 2 and 3). So two quotient bits are 0 and two are 1 — written LSB first as the cycles run.",
              "The last row closes with $Q = 3$, the quotient register's final reading — the pinned word $0011$ — and $R = 1$, the pinned remainder word $0001$.",
              "Check the identity on pinned numbers alone: $3 \\times 4 = 12$ and $13 - 12 = 1$, so $13 = 3 \\times 4 + 1$. The dividend is reconstructed exactly, and the remainder is safely below the divisor.",
              "Hence quotient 3, remainder 1, with two restores along the way.",
            ],
            answer: "quotient $0011$ (3), remainder $0001$ (1); two restores — and $13 = 3 \\times 4 + 1$",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Recast the multipliers $0111$ and $01110$ in the $2^{k+1} - 2^{m}$ form, and say where Booth's machine places its one add and one subtract for each run.",
            solution: [
              "Take $0111$ first. It is a run of three 1s, stretching from weight 1 up to weight 4. The pinned recoding reads $0111 = 1000 - 0001$, that is $7 = 8 - 1$.",
              "So the run's top pays the add: the $(0,1)$ pair fires $A \\leftarrow A + B$ at weight 8. And the run's bottom pays the subtract: the $(1,0)$ pair fires $A \\leftarrow A - B$ at weight 1.",
              "Now take $01110$. The pinned recoding reads $01110 = 10000 - 00010$, that is $14 = 16 - 2$. The top add lands at weight 16, the bottom subtract at weight 2.",
              "Check the count. Each run costs at most one add and one subtract, instead of one add per 1-bit. Three adds collapse to two operations for $0111$, and again two for $01110$ — however long the run.",
              "Hence the engine's general reading: $x0111x0 = x1000x0 - x0001x0$ — one add per run, not $j$ adds, wherever the run sits.",
            ],
            answer: "$0111 = 1000 - 0001$ ($7 = 8 - 1$) and $01110 = 10000 - 00010$ ($14 = 16 - 2$); add at each run's top, subtract at its bottom",
            figures: [
              {
                caption: "The two pinned recoding witnesses. The run $0111$ becomes $1000 - 0001$, and $01110$ becomes $10000 - 00010$ — one green add at the run's top, one red subtract at its bottom. Two operations, whatever the run's length.",
                svg: dld43RecodingPanelSvg(),
              },
            ],
          },
          {
            q: "Booth's machine multiplies $(+5) \\times (+3)$. Write the multiplicand and multiplier as four-bit words, read off the four $(Q_0, Q_{-1})$ pairs in cycle order, name the operation each fires, and state the engine-certified final word.",
            solution: [
              "Take the words as the machine loads them. $B = +5 = 0101$ and $Q = +3 = 0011$, with $A = 0$ and the latch $Q_{-1} = 0$.",
              "Read the multiplier LSB to MSB: the bits are $1, 1, 0, 0$, and each cycle's pair is (current bit, previously examined bit), starting from the latch's initial 0.",
              "So the pair sequence is $(1,0)$, $(1,1)$, $(0,1)$, $(0,0)$: a subtract at the run's bottom, a pure shift inside the run, an add at the run's top, and a closing shift.",
              "Check the structure. $0011$ is one run of two 1s, so the census promises exactly one add and one subtract. That is precisely the operation list above.",
              "Hence the engine-certified final word is $[A:Q] = 00001111 = +15$, and the arithmetic agrees: $5 \\times 3 = 15$.",
            ],
            answer: "$[A:Q] = 00001111$ ($+15$); the operations in cycle order are sub, shift, add, shift",
          },
          {
            q: "The engine certifies $1010 \\div 0011$ with quotient 3 and remainder 1. Verify the division identity on the pinned numbers, explain how the quotient register fills, and justify why the remainder must come out smaller than the divisor.",
            solution: [
              "Take the pinned operands: dividend $1010$ (10), divisor $0011$ (3), with the certified result quotient 3, remainder 1.",
              "Check the identity first. $3 \\times 3 = 9$ and $10 - 9 = 1$, so $10 = 3 \\times 3 + 1$. The dividend is reconstructed exactly from the certified pair.",
              "The quotient register fills from the bottom, one bit per cycle. Each cycle's verdict writes 0 for a restore and 1 for a clean subtract. After four cycles it holds the whole word $0011$ (3).",
              "The remainder must satisfy $0 \\le r < d$, and the trial subtract shows why. Had $R$ reached 3 or more after a cycle, one more subtract would have succeeded, and the quotient bit would have been 1. The discipline simply cannot stop one subtract early.",
              "Hence quotient $0011$ (3), remainder $0001$ (1): the unique pair with $10 = 3 \\times 3 + 1$ and $r < 3$.",
            ],
            answer: "quotient $0011$ (3), remainder $0001$ (1) — $10 = 3 \\times 3 + 1$ with $r < d$",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "The pinned trace $(-3) \\times (+2)$ closes at $[A:Q] = 11111010 = -6$ with no correction. Predict the final word for $(-3) \\times (-2)$ from the no-correction property, justify the prediction, and confirm it against the engine's certification.",
            solution: [
              "Take the pinned negative trace as the anchor: multiplicand $-3$, multiplier $+2$, four cycles — shift, subtract, add, shift — closing at $[A:Q] = 11111010$, which reads as $-6$ in two's complement.",
              "Negate the multiplier only. $(-3) \\times (-2)$ keeps the multiplicand $-3$ and swaps $+2$ for $-2$. So the product's sign must flip while its magnitude stays: the product is $-(-6) = +6$.",
              "Booth needs no sign correction. The adds and subtracts already work in two's complement, and the arithmetic shift repeats the sign. So no patching intervenes, and the final word is simply the two's-complement encoding of $+6$.",
              "Check the encoding: $+6$ is $00000110$ in eight bits, and that is exactly the engine-certified final word for $(-3) \\times (-2)$.",
              "Notice the coincidence the pins hand us. $00000110$ is also the final word of the positive trace $(+3) \\times (+2)$. Two different sign routes arrive at one product magnitude — the no-correction theorem made visible.",
            ],
            answer: "$(-3) \\times (-2) = +6$, final $[A:Q] = 00000110$ — no correction anywhere",
            figures: [
              {
                caption: "The pinned $(-3) \\times (+2)$ register trace: shift, subtract, add, shift. It is colour-coded by operation and closes at $11111010 = -6$ — the anchor this prediction starts from.",
                svg: dld43BoothNegTableSvg(),
              },
            ],
          },
          {
            q: "Contrast the register machine and the all-combinational array as multipliers of four-bit words. Cite each design's census from this lesson, and name what each design pays.",
            solution: [
              "Take the sequential discipline first. One adder, one shifter, and the double register $[A \\,|\\, Q]$, driven $n = 4$ cycles for four-bit words. The census holds for plain shift-and-add and for Booth alike.",
              "Its price is time. Four clocked cycles, each a decision plus a shift plus perhaps one pass through seat 4.2's adder. Booth's recoding can only reduce the adds, never the cycle count.",
              "Now the array. $4 \\times 4 = 16$ AND dots form all the partial products at once. A carry-save tree of seat 4.2's full adders compresses the rows, and a final carry-propagate adder closes the sum. One propagation, zero cycles.",
              "Its price is silicon. The AND census alone grows with the square of the word width — sixteen dots at four bits — with the tree's full adders stacked on top. The register machine's gate bill, by contrast, stays flat as words widen.",
              "Hence the trade in one line: $n$ cycles against $n^2$ gates — the speed-versus-silicon decision that Computer Organization and Architecture owns, and that chapter 5's MSI view will price again from the shelf.",
            ],
            answer: "register machine: $n = 4$ cycles and one adder; array: $16 = 4 \\times 4$ AND dots plus the carry-save tree, one propagation — time against silicon",
            figures: [
              {
                caption: "The $4 \\times 4$ array. Sixteen AND dots sit under the $a$ and $b$ rails, a carry-save tree compresses the four rows to two, and one final propagate reaches the product bits $P7 \\ldots P0$ — no cycles anywhere.",
                svg: dld43ArrayGridSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson43: Lesson = {
  id: 'dld-multiplication-division-shift-add',
  number: '4.3',
  title: 'Multiplication and Division: the Shift-and-Add Discipline',
  concepts: ['multiply and divide as microoperation sequences', 'shift-and-add multiplication', 'the register machine view', 'the Booth pair rule', 'runs of ones and the string recoding', 'signed multiplication without correction', 'restoring division', 'the all-combinational array alternative'],
  objectives: ['walk an unsigned multiplication through the [A:Q] register machine, cycle by cycle', 'apply the Booth pair rule and carry a signed trace to its 2-complement product', 'explain in plain words why Booth needs no sign correction', 'walk a restoring division and read off quotient and remainder', 'price the array alternative against the cycle sequence'],
  prerequisites: ['dld-adders-subtractors', 'dld-complements-and-signed-representation'],
  sources: ['cs-dld-mano-ch8', 'cs-dld-stallings-ch11', 'cs-dld-nptel-comb'],
  blocks: [...blocks43a, ...blocks43b, ...blocks43c],
}
