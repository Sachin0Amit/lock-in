import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 4.1 — SVG builders (self-contained, house palette, thin-line law)
// ---------------------------------------------------------------------------

export function dld41PipelineSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  let panels = ''
  // panel 1 — the verbal spec
  panels += `<rect x="10" y="34" width="140" height="150" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.4"></rect>`
  panels += `<text x="80" y="56" font-size="12.5" font-weight="600" fill="${ink}" text-anchor="middle" ${halo}>1 · State it</text>`
  panels += `<text x="80" y="82" font-size="11" fill="${ink}" text-anchor="middle" ${halo}>"Output 1 when</text>`
  panels += `<text x="80" y="100" font-size="11" fill="${ink}" text-anchor="middle" ${halo}>at least two of the</text>`
  panels += `<text x="80" y="118" font-size="11" fill="${ink}" text-anchor="middle" ${halo}>three sensors</text>`
  panels += `<text x="80" y="136" font-size="11" fill="${ink}" text-anchor="middle" ${halo}>a, b, c agree"</text>`
  panels += `<text x="80" y="166" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>inputs: 3 · outputs: 1</text>`
  // panel 2 — the truth table (8 rows)
  let ty = 62
  panels += `<rect x="170" y="34" width="140" height="176" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.4"></rect>`
  panels += `<text x="240" y="56" font-size="12.5" font-weight="600" fill="${ink}" text-anchor="middle" ${halo}>2 · Tabulate it</text>`
  const rows: [string, string, boolean][] = [
    ['0 0 0', '0', false], ['0 0 1', '0', false], ['0 1 0', '0', false], ['0 1 1', '1', true],
    ['1 0 0', '0', false], ['1 0 1', '1', true], ['1 1 0', '1', true], ['1 1 1', '1', true],
  ]
  rows.forEach((r, i) => {
    const y = ty + i * 18
    if (r[2]) panels += `<rect x="188" y="${y - 11}" width="104" height="15" rx="2" fill="${success}" fill-opacity="0.14"></rect>`
    panels += `<text x="206" y="${y}" font-size="10.5" fill="${ink}" text-anchor="middle" ${halo}>${r[0]}</text>`
    panels += `<text x="278" y="${y}" font-size="10.5" font-weight="${r[2] ? '700' : '400'}" fill="${ink}" text-anchor="middle" ${halo}>${r[1]}</text>`
  })
  panels += `<text x="240" y="204" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>M = Σ(3, 5, 6, 7)</text>`
  // panel 3 — the map with groups
  panels += `<rect x="330" y="34" width="140" height="176" rx="8" fill="${success}" fill-opacity="0.07" stroke="${success}" stroke-width="1.4"></rect>`
  panels += `<text x="400" y="56" font-size="12.5" font-weight="600" fill="${ink}" text-anchor="middle" ${halo}>3 · Simplify it</text>`
  // 2x4 map: rows a=0,1; cols bc in Gray order 00,01,11,10
  const cells: [string, number, number, boolean][] = [
    ['0', 0, 0, false], ['1', 0, 1, false], ['3', 0, 2, true], ['2', 0, 3, false],
    ['4', 1, 0, false], ['5', 1, 1, true], ['7', 1, 2, true], ['6', 1, 3, true],
  ]
  cells.forEach((c) => {
    const x = 352 + c[2] * 24
    const y = 74 + c[1] * 24
    if (c[3]) panels += `<rect x="${x}" y="${y}" width="24" height="24" fill="${success}" fill-opacity="0.16"></rect>`
    panels += `<rect x="${x}" y="${y}" width="24" height="24" fill="none" stroke="${muted}" stroke-width="1"></rect>`
    panels += `<text x="${x + 12}" y="${y + 16}" font-size="10.5" fill="${c[3] ? ink : muted}" text-anchor="middle" ${halo}>${c[0]}</text>`
  })
  panels += `<text x="376" y="70" font-size="9.5" fill="${muted}" text-anchor="middle" ${halo}>00 01 11 10</text>`
  panels += `<text x="344" y="90" font-size="9.5" fill="${muted}" text-anchor="end" ${halo}>a=0</text>`
  panels += `<text x="344" y="114" font-size="9.5" fill="${muted}" text-anchor="end" ${halo}>a=1</text>`
  panels += `<text x="400" y="140" font-size="10.5" fill="${ink}" text-anchor="middle" ${halo}>three pairs:</text>`
  panels += `<text x="400" y="158" font-size="10.5" fill="${ink}" text-anchor="middle" ${halo}>ab · ac · bc</text>`
  panels += `<text x="400" y="182" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>12 literals → 6</text>`
  // panel 4 — the circuit
  panels += `<rect x="490" y="34" width="140" height="150" rx="8" fill="#d97706" fill-opacity="0.08" stroke="#d97706" stroke-width="1.4"></rect>`
  panels += `<text x="560" y="56" font-size="12.5" font-weight="600" fill="${ink}" text-anchor="middle" ${halo}>4 · Draw it</text>`
  panels += `<line x1="506" y1="84" x2="530" y2="84" stroke="${ink}" stroke-width="1.2"></line>`
  panels += `<line x1="506" y1="104" x2="530" y2="104" stroke="${ink}" stroke-width="1.2"></line>`
  panels += `<path d="M 530 74 h 14 a 13 13 0 0 1 0 26 h -14 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  panels += `<line x1="557" y1="87" x2="572" y2="87" stroke="${ink}" stroke-width="1.2"></line>`
  panels += `<text x="560" y="126" font-size="10" fill="${muted}" text-anchor="middle" ${halo}>… three ANDs</text>`
  panels += `<text x="560" y="144" font-size="10" fill="${muted}" text-anchor="middle" ${halo}>into one 3-OR</text>`
  panels += `<text x="560" y="168" font-size="10.5" font-weight="600" fill="${ink}" text-anchor="middle" ${halo}>M</text>`
  // arrows between panels
  panels += `<path d="M 152 108 h 14 m -5 -4 l 5 4 l -5 4" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  panels += `<path d="M 312 108 h 14 m -5 -4 l 5 4 l -5 4" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  panels += `<path d="M 472 108 h 14 m -5 -4 l 5 4 l -5 4" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  return `<svg viewBox="0 0 640 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The four-panel design pipeline for the 2-of-3 voter: verbal specification, eight-row truth table with M equal to the sum of minterms 3, 5, 6 and 7, the Karnaugh map with its three pairs, and the gate circuit">
<g font-family="ui-sans-serif, system-ui, sans-serif">
${panels}
</g>
</svg>`
}

export function dld41VoterSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  // inputs a,b,c at left; three 2-input ANDs; one 3-input OR; M out
  let g = ''
  const andShape = (x: number, y: number) =>
    `<path d="M ${x} ${y} h 16 a 13 13 0 0 1 0 26 h -16 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  // wires: a feeds AND1+AND2, b feeds AND1+AND3, c feeds AND2+AND3
  g += `<line x1="24" y1="60" x2="60" y2="60" stroke="${ink}" stroke-width="1.2"></line><text x="18" y="64" font-size="12" fill="${ink}" text-anchor="end" ${halo}>a</text>`
  g += `<line x1="24" y1="120" x2="60" y2="120" stroke="${ink}" stroke-width="1.2"></line><text x="18" y="124" font-size="12" fill="${ink}" text-anchor="end" ${halo}>b</text>`
  g += `<line x1="24" y1="180" x2="60" y2="180" stroke="${ink}" stroke-width="1.2"></line><text x="18" y="184" font-size="12" fill="${ink}" text-anchor="end" ${halo}>c</text>`
  // a branches: to AND1 (y=70), AND2 (y=110)
  g += `<line x1="44" y1="60" x2="44" y2="70" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="44" y1="60" x2="44" y2="110" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="44" y1="70" x2="96" y2="70" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="44" y1="110" x2="96" y2="110" stroke="${ink}" stroke-width="1.2"></line>`
  // b branches: to AND1 (y=82), AND3 (y=170)
  g += `<line x1="56" y1="120" x2="56" y2="82" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="56" y1="82" x2="96" y2="82" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="56" y1="120" x2="56" y2="170" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="56" y1="170" x2="96" y2="170" stroke="${ink}" stroke-width="1.2"></line>`
  // c branches: to AND2 (y=122), AND3 (y=182)
  g += `<line x1="70" y1="180" x2="70" y2="122" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="70" y1="122" x2="96" y2="122" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="70" y1="180" x2="70" y2="182" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="70" y1="182" x2="96" y2="182" stroke="${ink}" stroke-width="1.2"></line>`
  // gates
  g += andShape(96, 63) + andShape(96, 103) + andShape(96, 163)
  g += `<text x="104" y="53" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>ab</text>`
  g += `<text x="104" y="96" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>ac</text>`
  g += `<text x="104" y="156" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>bc</text>`
  // AND outputs to the OR at x=170
  g += `<line x1="125" y1="76" x2="150" y2="76" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="125" y1="116" x2="150" y2="116" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="125" y1="176" x2="150" y2="176" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<path d="M 168 70 q 26 22 0 44 q 34 0 44 -22 q -10 -22 -44 -22 z" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.4"></path>`
  g += `<line x1="150" y1="76" x2="172" y2="76" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="150" y1="116" x2="176" y2="116" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="150" y1="176" x2="172" y2="176" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="212" y1="92" x2="240" y2="92" stroke="${ink}" stroke-width="1.6"></line>`
  g += `<text x="248" y="96" font-size="12" font-weight="600" fill="${ink}" ${halo}>M</text>`
  g += `<text x="130" y="212" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>M = ab + ac + bc — three 2-input ANDs, one 3-input OR</text>`
  return `<svg viewBox="0 0 270 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The voter circuit: three two-input AND gates labelled a-b, a-c and b-c feeding one three-input OR gate whose output is M">
<g font-family="ui-sans-serif, system-ui, sans-serif">
${g}
</g>
</svg>`
}

export function dld41AnalysisSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  let g = ''
  // inputs
  g += `<text x="18" y="64" font-size="12" fill="${ink}" text-anchor="end" ${halo}>a</text>`
  g += `<text x="18" y="144" font-size="12" fill="${ink}" text-anchor="end" ${halo}>b</text>`
  // inverters
  g += `<line x1="24" y1="60" x2="40" y2="60" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<circle cx="47" cy="60" r="5" fill="none" stroke="${ink}" stroke-width="1.2"></circle>`
  g += `<path d="M 40 52 v 16 l 6 -8 z" fill="none" stroke="${ink}" stroke-width="1.2"></path>`
  g += `<line x1="52" y1="60" x2="86" y2="60" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="66" y="52" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>a′</text>`
  g += `<line x1="24" y1="140" x2="40" y2="140" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<circle cx="47" cy="140" r="5" fill="none" stroke="${ink}" stroke-width="1.2"></circle>`
  g += `<path d="M 40 132 v 16 l 6 -8 z" fill="none" stroke="${ink}" stroke-width="1.2"></path>`
  g += `<line x1="52" y1="140" x2="86" y2="140" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="66" y="132" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>b′</text>`
  // AND1 = a′·b  at y 60..86 ; AND2 = a·b′ at y 114..140
  g += `<line x1="24" y1="60" x2="24" y2="140" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<path d="M 86 53 h 14 a 12 12 0 0 1 0 24 h -14 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  g += `<line x1="78" y1="74" x2="86" y2="74" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="93" y="45" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>g1 = a′b</text>`
  g += `<path d="M 86 107 h 14 a 12 12 0 0 1 0 24 h -14 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  g += `<line x1="78" y1="128" x2="86" y2="128" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="93" y="99" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>g2 = ab′</text>`
  // OR gate g3 = g1 + g2
  g += `<line x1="114" y1="65" x2="130" y2="65" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="114" y1="119" x2="130" y2="119" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<path d="M 130 58 q 20 24 0 48 q 26 0 34 -24 q -8 -24 -34 -24 z" fill="${warn}" fill-opacity="0.12" stroke="${warn}" stroke-width="1.4"></path>`
  g += `<line x1="164" y1="82" x2="186" y2="82" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="147" y="44" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>g3 = g1 + g2</text>`
  // OR2 = a + b (bottom rail)
  g += `<line x1="24" y1="60" x2="24" y2="188" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="24" y1="140" x2="24" y2="188" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="24" y1="182" x2="120" y2="182" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<path d="M 120 175 q 20 24 0 48 q 26 0 34 -24 q -8 -24 -34 -24 z" fill="${warn}" fill-opacity="0.12" stroke="${warn}" stroke-width="1.4"></path>`
  g += `<line x1="154" y1="199" x2="176" y2="199" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="137" y="238" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>a + b</text>`
  // AND3 = g3 · (a+b)
  g += `<path d="M 196 76 h 14 a 13 13 0 0 1 0 26 h -14 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  g += `<line x1="186" y1="89" x2="196" y2="89" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="176" y1="199" x2="190" y2="199" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="190" y1="199" x2="190" y2="102" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="190" y1="102" x2="196" y2="102" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="223" y1="89" x2="248" y2="89" stroke="${ink}" stroke-width="1.6"></line>`
  g += `<text x="256" y="93" font-size="12" font-weight="600" fill="${ink}" ${halo}>F</text>`
  g += `<text x="130" y="262" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>F = (a′b + ab′)(a + b) — 7 drawn elements: 2 inverters, 3 ANDs, 2 ORs</text>`
  return `<svg viewBox="0 0 278 274" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The analysis flagship circuit: a and b pass through inverters into two AND gates g1 equals a-prime-b and g2 equals a-b-prime, whose OR output g3 is ANDed with the OR of a and b to produce F">
<g font-family="ui-sans-serif, system-ui, sans-serif">
${g}
</g>
</svg>`
}

export function dld41GuardSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const danger = '#dc2626'
  let g = ''
  g += `<text x="18" y="64" font-size="12" fill="${ink}" text-anchor="end" ${halo}>A</text>`
  g += `<text x="18" y="124" font-size="12" fill="${ink}" text-anchor="end" ${halo}>B</text>`
  g += `<text x="18" y="184" font-size="12" fill="${ink}" text-anchor="end" ${halo}>C</text>`
  g += `<line x1="24" y1="60" x2="96" y2="60" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="24" y1="120" x2="96" y2="120" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="24" y1="180" x2="96" y2="180" stroke="${ink}" stroke-width="1.2"></line>`
  // AND1 = A·B (top), OR = B+C (bottom), AND2 = A·(B+C)
  g += `<path d="M 96 47 h 14 a 12 12 0 0 1 0 24 h -14 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  g += `<text x="103" y="39" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>A·B</text>`
  g += `<path d="M 96 140 q 20 22 0 44 q 24 0 32 -22 q -8 -22 -32 -22 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  g += `<text x="112" y="196" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>B + C</text>`
  g += `<line x1="78" y1="120" x2="78" y2="158" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="78" y1="158" x2="96" y2="158" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="78" y1="168" x2="96" y2="168" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="78" y1="180" x2="78" y2="168" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="110" y1="59" x2="150" y2="59" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="128" y1="59" x2="128" y2="80" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="128" y1="80" x2="160" y2="80" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="128" y1="162" x2="128" y2="94" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="128" y1="94" x2="160" y2="94" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<path d="M 160 73 h 14 a 12 12 0 0 1 0 24 h -14 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  g += `<line x1="188" y1="85" x2="214" y2="85" stroke="${ink}" stroke-width="1.6"></line>`
  g += `<text x="222" y="89" font-size="12" font-weight="600" fill="${danger}" ${halo}>D</text>`
  g += `<text x="120" y="226" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>D = A(B + C) = AB + AC — the invalid-BCD guard, 4 literals</text>`
  return `<svg viewBox="0 0 240 238" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The invalid BCD guard circuit: input A into one AND gate with B, and into a second AND with the OR of B and C, producing D">
<g font-family="ui-sans-serif, system-ui, sans-serif">
${g}
</g>
</svg>`
}

export function dld41ReductionSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const success = '#059669'
  const accent2 = '#7c3aed'
  let g = ''
  // left panel: before (7 elements, abstract blobs)
  g += `<text x="120" y="40" font-size="12" font-weight="600" fill="${ink}" text-anchor="middle" ${halo}>Before — 7 elements</text>`
  const gateBlob = (x: number, y: number, fill: string) =>
    `<rect x="${x}" y="${y}" width="30" height="20" rx="4" fill="${fill}" fill-opacity="0.14" stroke="${fill}" stroke-width="1.3"></rect>`
  g += gateBlob(48, 62, '#64748b') + gateBlob(48, 96, '#64748b')
  g += gateBlob(96, 62, '#2563eb') + gateBlob(96, 96, '#2563eb') + gateBlob(96, 130, '#d97706')
  g += gateBlob(148, 80, '#2563eb') + gateBlob(148, 114, '#d97706')
  g += `<line x1="78" y1="72" x2="96" y2="72" stroke="${muted}" stroke-width="1.1"></line>`
  g += `<line x1="78" y1="106" x2="96" y2="106" stroke="${muted}" stroke-width="1.1"></line>`
  g += `<line x1="126" y1="72" x2="148" y2="90" stroke="${muted}" stroke-width="1.1"></line>`
  g += `<line x1="126" y1="106" x2="148" y2="94" stroke="${muted}" stroke-width="1.1"></line>`
  g += `<line x1="126" y1="140" x2="148" y2="124" stroke="${muted}" stroke-width="1.1"></line>`
  g += `<text x="120" y="172" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>F = (a′b + ab′)(a + b)</text>`
  // right panel: after (one XOR)
  g += `<text x="330" y="40" font-size="12" font-weight="600" fill="${ink}" text-anchor="middle" ${halo}>After — 1 gate</text>`
  g += `<path d="M 300 78 l 26 22 l -26 22 q 34 0 44 -22 q -10 -22 -44 -22 z" fill="${success}" fill-opacity="0.14" stroke="${success}" stroke-width="1.5"></path>`
  g += `<path d="M 312 78 l 0 44" fill="none" stroke="${success}" stroke-width="1.2"></path>`
  g += `<line x1="272" y1="90" x2="300" y2="90" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="272" y1="110" x2="300" y2="110" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="266" y="94" font-size="11" fill="${ink}" text-anchor="end" ${halo}>a</text>`
  g += `<text x="266" y="114" font-size="11" fill="${ink}" text-anchor="end" ${halo}>b</text>`
  g += `<line x1="346" y1="100" x2="368" y2="100" stroke="${ink}" stroke-width="1.4"></line>`
  g += `<text x="376" y="104" font-size="12" font-weight="600" fill="${ink}" ${halo}>F</text>`
  g += `<text x="330" y="172" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>F = a ⊕ b</text>`
  // the arrow
  g += `<path d="M 216 100 h 40 m -7 -5 l 7 5 l -7 5" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  g += `<text x="236" y="88" font-size="10.5" fill="${accent2}" text-anchor="middle" ${halo}>analysis</text>`
  g += `<text x="236" y="196" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>the identity (a+b)(a′+b′) = a′b + ab′ dissolves the wrapper</text>`
  return `<svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The analysis reduction: a seven-element circuit on the left collapses, through the identity, to a single XOR gate on the right">
<g font-family="ui-sans-serif, system-ui, sans-serif">
${g}
</g>
</svg>`
}

export function dld41GuardMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const danger = '#dc2626'
  const warn = '#d97706'
  let g = ''
  // 4-var map for D = Sigma(10..15): rows AB 00,01,11,10; cols CD Gray 00,01,11,10
  const minterm: number[][] = [
    [0, 1, 3, 2],
    [4, 5, 7, 6],
    [12, 13, 15, 14],
    [8, 9, 11, 10],
  ]
  const ones = new Set([10, 11, 12, 13, 14, 15])
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const x = 64 + c * 36
      const y = 56 + r * 36
      const m = minterm[r][c]
      if (ones.has(m)) g += `<rect x="${x}" y="${y}" width="36" height="36" fill="${danger}" fill-opacity="0.13"></rect>`
      g += `<rect x="${x}" y="${y}" width="36" height="36" fill="none" stroke="${muted}" stroke-width="1"></rect>`
      g += `<text x="${x + 18}" y="${y + 23}" font-size="12" fill="${ones.has(m) ? ink : muted}" text-anchor="middle" ${halo}>${m}</text>`
    }
  }
  // group boxes: quad AB (rows r=2: cells 12,13,15,14) and quad A(B+C) covers 10,11,14,15
  g += `<rect x="64.5" y="128.5" width="143" height="35" fill="none" stroke="${warn}" stroke-width="1.8"></rect>`
  g += `<text x="236" y="150" font-size="10.5" fill="${warn}" ${halo}>AB</text>`
  g += `<rect x="132.5" y="128.5" width="71" height="71" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"></rect>`
  g += `<text x="236" y="182" font-size="10.5" fill="#7c3aed" ${halo}>AC</text>`
  // labels
  const rowLab = ['00', '01', '11', '10']
  rowLab.forEach((l, i) => {
    g += `<text x="56" y="${79 + i * 36}" font-size="10.5" fill="${muted}" text-anchor="end" ${halo}>${l}</text>`
  })
  const colLab = ['00', '01', '11', '10']
  colLab.forEach((l, i) => {
    g += `<text x="${82 + i * 36}" y="48" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>${l}</text>`
  })
  g += `<text x="20" y="46" font-size="10.5" fill="${muted}" ${halo}>AB \\ CD</text>`
  g += `<text x="130" y="222" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>D = Σ(10…15) = AB + AC — the six invalid rows, two quads</text>`
  return `<svg viewBox="0 0 268 234" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-variable Karnaugh map of the invalid BCD guard: minterms 10 through 15 shaded red, covered by the AB quad and the AC quad">
<g font-family="ui-sans-serif, system-ui, sans-serif">
${g}
</g>
</svg>`
}

// ---------------------------------------------------------------------------
// Seat 4.1 blocks — first third
// ---------------------------------------------------------------------------

export const blocks41a: Block[] = [
  {
    kind: "heading",
    text: "From tools to discipline",
  },
  {
    kind: "para",
    text: "Chapter 3 handed you a toolbox: the map that turns algebra into seeing, the two-level NAND and NOR laws, the don't-care freedom, and the tabulation method that scales where the eyeball gives up. A toolbox, though, is not a craft. This chapter is about the craft — the discipline that carries a problem from a sentence a person says to a circuit silicon can be, and the reverse discipline that reads a circuit back into a sentence. Everything you simplified in chapter 3 gets spent here on problems that genuinely compute: adders that carry, multipliers that shift, codes that translate one machine's language into another's.",
  },
  {
    kind: "para",
    text: "The objects of this chapter are **combinational circuits**: networks of logic gates whose outputs are a function of the present inputs alone. No memory, no feedback, no clock — what goes in determines what comes out, instantly and identically every time. That definition draws the boundary of the whole unit, and it also names what combinational circuits are not: the flip-flops and state-keepers of chapter 6, whose outputs depend on what happened before. When you meet a circuit in this book's later chapters, the first question to ask is the one this chapter trains: is it combinational or sequential?",
  },
  {
    kind: "terms",
    items: [
      { term: 'Combinational circuit', def: 'A gate network whose outputs depend only on the present input combination — no storage, no feedback paths.' },
      { term: 'Design procedure', def: 'The six-step discipline that carries a verbal specification to a logic diagram.' },
      { term: 'Analysis procedure', def: 'The reverse discipline: from a given logic diagram back to Boolean functions, a truth table, or a verbal description.' },
    ],
  },
  {
    kind: "heading",
    text: "The six steps, taken seriously",
  },
  {
    kind: "para",
    text: "Textbooks love numbered lists and students skim them, so let us promise the opposite: every one of these six steps will fail this chapter if you skip it. The design of a combinational circuit starts from the verbal outline of the problem and ends in a logic diagram, and the road between has exactly six stations.",
  },
  {
    kind: "list",
    marker: "decimal",
    items: [
      "State the problem — in words, precisely enough that two readers agree on what circuit is wanted.",
      "Determine the number of available input variables and required output variables.",
      "Assign each variable a letter symbol: $a$, $b$, $c$ for inputs, $M$, $D$ for outputs.",
      "Derive the truth table that defines the required input-to-output relationships.",
      "Obtain the simplified Boolean function for every output.",
      "Draw the logic diagram.",
    ],
  },
  {
    kind: "para",
    text: "The truth table of step 4 is where honesty lives. With $n$ input variables there are $2^n$ input combinations — every one of them must be accounted for, either with an output value or with a don't-care. The binary values for the outputs come from examining the stated problem, and this is exactly where designs go wrong: word specifications are very seldom complete and exact. A specification that says “an alarm when two sensors agree” has not told you what the alarm does when all three agree, or whether the invalid sensor combinations can even occur. A wrong interpretation produces a truth table that is internally flawless and externally useless — the circuit will not fulfill the stated requirement, and no amount of clever simplification will repair it. Sometimes the designer must use experience and intuition to arrive at the correct interpretation, and the discipline is to make those choices visible in the table rather than smuggle them into the algebra later.",
  },
  {
    kind: "callout",
    tone: "warn",
    title: "The interpretation danger",
    text: "The map cannot save you from a wrong truth table. Simplification operates on the table you wrote, not the table you meant. Steps 1 and 4 — stating the problem and tabulating it — are the two steps where human error enters, and they are upstream of every gate you will draw.",
  },
  {
    kind: "para",
    text: "Step 5, simplification, was the whole subject of chapter 3, and any of its methods serves: algebraic manipulation, the map, or the tabulation procedure. What is new here is the choosing. In practice several simplified expressions may be available, and the choice among them is guided by constraints the algebra does not see. The classical list has five entries: the minimum number of gates; the minimum number of inputs to each gate; the minimum propagation time of signals through the circuit; the minimum number of interconnections; and the limitations of the driving capability — the fan-out — of each gate. All five cannot be satisfied simultaneously, and the importance of each is dictated by the application. A space probe cares about propagation time; a classroom prototype cares about gate count; a mass-produced board cares about interconnections. The simplification begins by satisfying an elementary objective — a standard simplified form — and proceeds from there toward whatever performance criteria the application ranks highest.",
  },
  {
    kind: "callout",
    tone: "insight",
    title: "Design is choosing under constraint",
    text: "The five criteria — fewest gates, fewest gate inputs, least delay, fewest interconnections, fan-out limits — form a genuine trade space. There is no universal “best” circuit, only a best circuit for a stated purpose. This is the first place in the book where engineering judgment, not Boolean algebra, makes the decision.",
  },
  {
    kind: "para",
    text: "Step 6, drawing the diagram, is more than bookkeeping. In practice designers proceed from the Boolean functions to a wiring list — the interconnections among standard logic gates — and in that world the diagram is a visualization aid rather than the deliverable. But the diagram is how you check yourself: a wire you cannot draw is a term you got wrong, and a gate whose output feeds nothing is a question you forgot to ask.",
  },
]
