import type { Block } from '../../../src/data/library/types'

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
  g += `<rect x="202" y="152" width="90" height="32" rx="6" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.4"/>`
  g += `<text x="247" y="166" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>keep new R</text>`
  g += `<text x="247" y="179" font-size="12.5" font-weight="700" fill="#059669" text-anchor="middle" ${halo}>q ← 1</text>`
  g += `<line x1="132" y1="198" x2="132" y2="206" stroke="#1e293b" stroke-width="1.4" marker-end="url(#dld43arrI)"/>`
  g += `<text x="140" y="203" font-size="12" font-style="italic" fill="#64748b" text-anchor="start" ${halo}>yes</text>`
  g += `<rect x="44" y="208" width="176" height="32" rx="6" fill="#d97706" fill-opacity="0.10" stroke="#d97706" stroke-width="1.4"/>`
  g += `<text x="132" y="222" font-size="12.5" fill="#1e293b" text-anchor="middle" ${halo}>restore R ← R + D</text>`
  g += `<text x="132" y="236" font-size="12.5" font-weight="700" fill="#d97706" text-anchor="middle" ${halo}>q ← 0</text>`
  g += `<line x1="247" y1="184" x2="247" y2="250" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<line x1="132" y1="240" x2="132" y2="250" stroke="#1e293b" stroke-width="1.4"/>`
  g += `<path d="M 247 250 L 32 250 L 32 78 L 42 78" fill="none" stroke="#1e293b" stroke-width="1.4" marker-end="url(#dld43arrI)"/>`
  g += `<circle cx="247" cy="250" r="2.5" fill="#1e293b"/>`
  g += `<circle cx="132" cy="250" r="2.5" fill="#1e293b"/>`
  g += `<text x="22" y="164" font-size="12" fill="#64748b" text-anchor="middle" transform="rotate(-90 22 164)" ${halo}>loop ×4 — one pass per quotient bit</text>`
  g += `<line x1="190" y1="250" x2="190" y2="262" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#dld43arrG)"/>`
  g += `<circle cx="190" cy="250" r="2.5" fill="#059669"/>`
  g += `<text x="198" y="258" font-size="12" fill="#059669" text-anchor="start" ${halo}>after the 4th pass</text>`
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
    text: "Seat 4.2 closed with a portfolio of adders: the half adder, the full adder, the ripple carry chain, and the adder–subtractor that reuses one piece of hardware for both $A + B$ and $A - B$. That portfolio settles addition and subtraction as things a machine can do in one clocked step — what a register-transfer language calls basic microoperations. Multiplication and division are different, and the diagnosis is worth stating plainly: they are not basic microoperations at all. When Mano's chapter 8 lists what hardware can do in a single transfer — move a word, complement it, increment it, add two words, shift a register — multiply and divide are absent from the list. Most machines therefore build them as sequences of add-or-subtract and shift microoperations, and only an all-combinational array makes them single-transfer operations.",
  },
  {
    kind: 'para',
    text: "The register-transfer view of a multiplier is almost embarrassingly small. Take a double register $[A \\,|\\, Q]$, one more register $B$ for the multiplicand, one parallel adder of seat 4.2's kind, one shifter, and a controller that examines a bit or two. Multiplication asks the controller to walk the multiplier's bits and, for each one, decide whether to add $B$ into $A$ before shifting the pair. Division asks it to shift first, then trial-subtract the divisor, then decide whether the subtract stands. In both cases the arithmetic organs are the ones you already own; the new content of this lesson is the discipline — the exact order of tests, adds and shifts — and the small combinational decisions that drive it.",
  },
  {
    kind: 'para',
    text: "A word about the word cycle, because this lesson spends them like coins. Each pass of a loop is one clocked register transfer: the controller raises a timing signal, the adder's and shifter's outputs settle through the combinational hardware that seats 4.1 and 4.2 built, and the next clock edge writes the results back into the registers. So when the census at the end of this lesson says four cycles for four bits, it means four clock edges — four settle-and-write episodes. This is the register-transfer level of description: below it sit gates and the timing of chapter 2, above it sit instructions and the architecture course. The whole lesson lives on that one level, which is why its figures are register boxes and arrows rather than gate networks.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: "One adder, one shifter, one decision",
    text: "Strip every machine in this lesson to its skeleton and the same three organs appear: a parallel adder (seat 4.2's), a shifter, and a tiny decision circuit — one AND gate's worth of control for unsigned multiplication, a two-variable decode for Booth's pair test. The discipline's name is literal: shift, and add. What changes from machine to machine is only what the decision is allowed to ask.",
  },
  {
    kind: 'para',
    text: "Nothing here is new arithmetic. The subtract inside these sequences is the complement method of chapter 1.3 — add the two's complement, $A - B = A + B' + 1$ — exactly the identity seat 4.2 wired into its adder–subtractor and verified with the pinned check $0111 + 1101 = 0100$: seven minus three, done purely by addition. The gate-level facts you need are chapter 2's: an AND gate gates one bit against the multiplicand word, and the pair test of the next section is a two-variable truth table — four minterms, in the language of section 2.3, and a decode of exactly the kind chapter 5 will formalize. What is genuinely new is architectural: how many cycles a sequence spends, and what it costs in gates to spend none.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "An examination topic, honestly stated",
    text: "Computer arithmetic is named in the UGC NET syllabus under its Computer Organization unit ('computer arithmetic'), and the GATE paper's Digital Logic section asks combinational arithmetic among its most-regular circuit skills. The three shapes that recur there are exactly this lesson's three flagships: run a shift-and-add trace, state the Booth pair rule, read a restoring-division table. Every Illustration below is built as exam-style practice with engine-verified numbers, not as museum theory.",
  },
  {
    kind: 'terms',
    items: [
      { term: "microoperation", def: "A basic register transfer — move, complement, increment, add, shift — that a machine performs in one clocked step. Multiply and divide are sequences of these, not members of the basic list." },
      { term: "partial product", def: "The multiplicand scaled by one multiplier bit — either $B$ or $0$ — placed at that bit's weight. A four-bit multiplier contributes four partial products." },
      { term: "shift-and-add", def: "The register discipline that multiplies by testing multiplier bits one at a time, adding a gated copy of the multiplicand, and shifting; division's mirror discipline is shift, trial-subtract, restore." },
      { term: "accumulator ($A$)", def: "The upper half of the double register $[A \\,|\\, Q]$; it collects the running sum during multiplication and carries the remainder during division." },
      { term: "arithmetic shift", def: "A shift that preserves sign: a right shift repeats the register's most significant bit, so a negative pattern stays negative as it slides. Every Booth cycle ends with one." },
      { term: "the latch $Q_{-1}$", def: "A one-bit register sitting logically to the right of $Q$'s least significant bit, initialized to 0; Booth's control reads it together with $Q_0$ as a pair." },
      { term: "restoring division", def: "Division by trial subtract: if a subtract would drive the remainder negative, the machine adds the divisor back — restores — and writes quotient bit 0." },
      { term: "carry-save adder", def: "A tree of full adders that compresses several rows of bits into two rows without propagating carries along the word — the array multiplier's middle layer." },
    ],
  },

  { kind: 'heading', text: "Shift-and-Add: the Unsigned Flagship" },

  {
    kind: 'para',
    text: "Begin with paper long multiplication, because the hardware is only paper discipline made mechanical. The flagship of this lesson is $1011 \\times 0101$: multiplicand $B = 1011$ (eleven), multiplier $Q = 0101$ (five). Read the multiplier from its least significant end — the engine pins the bit sequence, LSB to MSB, as $1, 0, 1, 0$ — and let each bit gate one row of the ladder. A 1 admits a copy of the multiplicand at that bit's weight; a 0 admits a row of zeros. The pinned partial products are $1011$, $0$, $101100$ and $0$: the first and third bits pay, the second and fourth pay nothing. Summed as a seven-column ladder, the two live rows give $11 + 44 = 55$, and the product is $0110111$ — fifty-five, or $00110111$ in the eight-bit form the double register will hold.",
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
    text: "Now read the same four cycles the way the register machine lives them. Each cycle the control examines the current least significant bit of $Q$ — and current matters, because the shift at the end of every cycle moves a new bit into that position. If the bit is 1, the adder adds $B$ into $A$; if it is 0, the adder idles. Either way the cycle closes with a right shift of the whole pair $[A \\,|\\, Q]$: the accumulated sum slides toward the finished end, the examined bit drops out of $Q$'s low end, and a fresh bit presents itself for the next cycle. After four cycles the multiplier's original bits are all gone — the multiplier has consumed itself — and the double register holds the eight-bit product $00110111$.",
  },
  {
    kind: 'figure',
    caption: "The unsigned flagship as a ladder: four rows, one per multiplier bit of $0101$ read LSB first as $1, 0, 1, 0$, each row a gated copy of the multiplicand $1011$ at that bit's weight. The two live rows $1011$ and $101100$ accumulate to the product $0110111 = 55$, the eight-bit register word $00110111$.",
    svg: dld43LadderSvg(),
  },
  {
    kind: 'example',
    title: "Illustration 1. Multiply 1011 × 0101 as the register machine does",
    steps: [
      "Take the operands as the machine loads them: multiplicand $B = 1011$ (eleven) into its register, multiplier $Q = 0101$ (five) into the low half of the double register, accumulator $A$ empty — four cycles ahead, one per multiplier bit.",
      "Cycle 0 examines the current least significant bit of $Q$ — the pinned bit is 1 — so the adder adds $B$ into $A$ and the cycle closes with a right shift of the pair: the ladder's first row is the pinned partial product $1011$, and the accumulator stands at 11.",
      "Cycle 1 examines the next bit — the pinned bit is 0 — so the adder idles and only the shift happens: the second pinned partial product is 0, and the accumulator still holds 11.",
      "Cycle 2 examines the third bit — 1 again — and this add lands two weights up, because the pair has shifted twice since the start: the third pinned partial product is $101100$ (44), and the accumulator closes the cycle at $11 + 44 = 55$.",
      "Cycle 3 examines the top bit — the pinned bit is 0 — the fourth partial product is 0, and after the final shift the accumulator rests at 55 with the multiplier register empty.",
      "Hence the product is $0110111 = 55$, and the double register holds it as the pinned eight-bit word $[A:Q] = 00110111$.",
    ],
    answer: "$1011 \\times 0101 = 0110111 = 55$ — the eight-bit register word $00110111$",
  },
  {
    kind: 'table',
    caption: "The four cycles of the unsigned flagship $1011 \\times 0101$ — every value engine-pinned.",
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
    text: "The ladder and the machine are the same computation with the shifting moved. The ladder pre-shifts the multiplicand — row two of the flagship is $101100$, the multiplicand lifted two weights — while the machine adds $B$ unshifted and lets the accumulated pair slide right instead; over the whole run the two accountings agree exactly, which is why the pinned ladder and the pinned eight-bit word tell one story. The machine's version wins on hardware: its adder always adds $B$ at fixed wiring, with no bank of shifted copies and no widening multiplexer. The price is time — four cycles for four bits — and that census is the closing section's business. Notice also where the operands live when the run ends: the multiplier register has emptied itself into product bits, so $[A \\,|\\, Q]$ is a genuine double-length result register, not two leftovers.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "Test the bit in front of you",
    text: "Two slips account for most broken shift-and-add traces. The first is testing the wrong bit: the machine always tests the register's current LSB, which changes after every shift — pin the sequence $1, 0, 1, 0$ beside your work and check each row against it. The second is shifting the wrong way: multiplication's cycles end with a right shift of the accumulating pair, while division's open with a left shift — the two disciplines consume opposite ends of the double register.",
  },
  {
    kind: 'para',
    text: "The discipline scales, and two engine-pinned witnesses prove it without any new theory. First $1010 \\times 1001$: the multiplier's bits, LSB to MSB, are $1, 0, 0, 1$, so the first and fourth rows pay — $1010$ (ten) and $1010000$, the multiplicand lifted three weights (eighty) — and the accumulator closes at 90, the witness word $01011010$. Second $0111 \\times 0011$: bits $1, 1, 0, 0$, two adjacent live rows $0111$ and $01110$, seven plus fourteen is twenty-one, witness word $00010101$. Notice what did not change between the flagship and the witnesses: still four cycles, still one decision per cycle, still the same single adder. Word width changes only the register widths and the cycle count — the census again.",
  },
  {
    kind: 'para',
    text: "Unsigned shift-and-add has one structural weakness, and it is not speed: it is honesty about signs. The machine as built reads every operand as unsigned, so a two's-complement multiplier lies to it — the word $1101$ is thirteen to this machine and negative three to the arithmetic of chapter 1. Feeding signed words to the unsigned machine multiplies by the wrong number whenever a sign bit is set. The next section repairs this not by patching the result afterwards but by changing what the control reads: from single bits to pairs.",
  },
]
