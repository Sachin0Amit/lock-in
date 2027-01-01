import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 4 "Combinational Design"
 * (CLOSED COMPLETE: CS RUN 24, 2026-12-04, manual fire honored per the
 * MANUAL-RUN LAW - the owner directive 'resume the digital logic book'
 * RELEASED the 2026-12-04 hold; all SIX seats shipped in the single fire:
 * 4.1 'The Design Procedure as a Discipline' (V-DLD41, key [0,2,4,1,3],
 * 7,024 words, orchestrator-solo after two subagent gateway deaths),
 * 4.2 'Adders and Subtractors' (V-DLD42, [2,4,0,3,1], 10,410 w), 4.3
 * 'Multiplication and Division: the Shift-and-Add Discipline' (V-DLD43,
 * [3,1,4,2,0], 8,737 w), 4.4 'Code Converters and Multilevel Circuits'
 * (V-DLD44, [1,3,2,4,0], 9,352 w), 4.5 'Exclusive-OR and Equivalence
 * Functions' (V-DLD45, [3,0,1,2,4], 8,761 w), 4.R 'Unit 4 Completion
 * Review' (V-DLD4R, [4,0,2,3,1], 7,864 w) - 52,148 words, 36 figures).
 *
 * PROVENANCE: ground = the RUN 24 reference scans banked under citation
 * keys `cs-dld-mano-ch4` (Mano, Digital Logic and Computer Design, ch.4 -
 * Drive cs-14, real book; extract docs/research/dld-ch04-wip/mano-ch4-ref.txt,
 * PDF pages 116-149 = book pages 104-137), `cs-dld-mano-ch8` (the register-
 * transfer ground, PDF pp. 289-300, extract mano-ch8-arith-ref.txt),
 * `cs-dld-stallings-ch11` (Stallings, Computer Organization and
 * Architecture 11e, ch.11 Computer Arithmetic - Drive cs-08, real book;
 * extract stallings-ch11-arith-ref.txt, PDF pp. 433-459) and
 * `cs-dld-nptel-comb` (NPTEL Digital Circuits and Systems 117106086 +
 * Digital Systems Design 117105080 lecture censuses, internet; extract
 * nptel-comb-ref.txt) - all logged in docs/project/SOURCE_LOG.md.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_dld4.py
 * (full truth tables, register traces for shift-and-add, Booth and
 * restoring division, exact minimal covers for both converter
 * directions, gate-level NAND/NOR network simulation, the banked
 * quiz-key census) and closed by the Z census (verify-cs-dld-ch04.ts).
 */
// ==================== seat 41 — part-dld41-a.ts ====================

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
  let ty = 76
  panels += `<rect x="170" y="34" width="140" height="190" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.4"></rect>`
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
  panels += `<text x="240" y="216" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>M = Σ(3, 5, 6, 7)</text>`
  // panel 3 — the map with groups
  panels += `<rect x="330" y="34" width="140" height="176" rx="8" fill="${success}" fill-opacity="0.07" stroke="${success}" stroke-width="1.4"></rect>`
  panels += `<text x="400" y="56" font-size="12.5" font-weight="600" fill="${ink}" text-anchor="middle" ${halo}>3 · Simplify it</text>`
  // 2x4 map: rows a=0,1; cols bc in Gray order 00,01,11,10
  const cells: [string, number, number, boolean][] = [
    ['0', 0, 0, false], ['1', 0, 1, false], ['3', 0, 2, true], ['2', 0, 3, false],
    ['4', 1, 0, false], ['5', 1, 1, true], ['7', 1, 2, true], ['6', 1, 3, true],
  ]
  cells.forEach((c) => {
    const x = 366 + c[2] * 24
    const y = 74 + c[1] * 24
    if (c[3]) panels += `<rect x="${x}" y="${y}" width="24" height="24" fill="${success}" fill-opacity="0.16"></rect>`
    panels += `<rect x="${x}" y="${y}" width="24" height="24" fill="none" stroke="${muted}" stroke-width="1"></rect>`
    panels += `<text x="${x + 12}" y="${y + 16}" font-size="10.5" fill="${c[3] ? ink : muted}" text-anchor="middle" ${halo}>${c[0]}</text>`
  })
  panels += `<text x="390" y="70" font-size="9.5" fill="${muted}" text-anchor="middle" ${halo}>00 01 11 10</text>`
  panels += `<text x="360" y="90" font-size="9.5" fill="${muted}" text-anchor="end" ${halo}>a=0</text>`
  panels += `<text x="360" y="114" font-size="9.5" fill="${muted}" text-anchor="end" ${halo}>a=1</text>`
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
  return `<svg viewBox="-25 0 310 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The voter circuit: three two-input AND gates labelled a-b, a-c and b-c feeding one three-input OR gate whose output is M">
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
  g += `<text x="66" y="60" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>a′</text>`
  g += `<line x1="24" y1="140" x2="40" y2="140" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<circle cx="47" cy="140" r="5" fill="none" stroke="${ink}" stroke-width="1.2"></circle>`
  g += `<path d="M 40 132 v 16 l 6 -8 z" fill="none" stroke="${ink}" stroke-width="1.2"></path>`
  g += `<line x1="52" y1="140" x2="86" y2="140" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="66" y="132" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>b′</text>`
  // AND1 = a′·b  at y 60..86 ; AND2 = a·b′ at y 114..140
  g += `<line x1="24" y1="60" x2="24" y2="140" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<path d="M 86 53 h 14 a 12 12 0 0 1 0 24 h -14 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  g += `<line x1="78" y1="74" x2="86" y2="74" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="70" y="45" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>g1 = a′b</text>`
  g += `<path d="M 86 107 h 14 a 12 12 0 0 1 0 24 h -14 z" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.4"></path>`
  g += `<line x1="78" y1="128" x2="86" y2="128" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="93" y="99" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>g2 = ab′</text>`
  // OR gate g3 = g1 + g2
  g += `<line x1="114" y1="65" x2="130" y2="65" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<line x1="114" y1="119" x2="130" y2="119" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<path d="M 130 58 q 20 24 0 48 q 26 0 34 -24 q -8 -24 -34 -24 z" fill="${warn}" fill-opacity="0.12" stroke="${warn}" stroke-width="1.4"></path>`
  g += `<line x1="164" y1="82" x2="186" y2="82" stroke="${ink}" stroke-width="1.2"></line>`
  g += `<text x="155" y="44" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>g3 = g1 + g2</text>`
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
  return `<svg viewBox="-62 0 384 274" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The analysis flagship circuit: a and b pass through inverters into two AND gates g1 equals a-prime-b and g2 equals a-b-prime, whose OR output g3 is ANDed with the OR of a and b to produce F">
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
  return `<svg viewBox="-43 0 326 238" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The invalid BCD guard circuit: input A into one AND gate with B, and into a second AND with the OR of B and C, producing D">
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
  return `<svg viewBox="-34 0 328 234" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-variable Karnaugh map of the invalid BCD guard: minterms 10 through 15 shaded red, covered by the AB quad and the AC quad">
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
    text: "From a toolbox to a discipline",
  },
  {
    kind: "para",
    text: "Chapter 3 handed you a toolbox. Here is what was inside: the map that turns algebra into seeing, the two-level NAND and NOR laws, the don't-care freedom, and the tabulation method that scales where the eyeball gives up. A bag of tools, though, is not a craft. Owning a hammer is not the same as building the birdhouse. This chapter is about the craft — the discipline that carries a problem from a sentence a person says to a circuit silicon can be. It is also the reverse discipline: it reads a circuit back into a sentence. Everything you simplified in chapter 3 gets spent here, on problems that genuinely compute. Adders that carry. Multipliers that shift. Codes that translate one machine's language into another's.",
  },
  {
    kind: "para",
    text: "Here is the star of the chapter: the **combinational circuits**. First the home picture. A vending machine's buttons are honest. Press the cola button and the cola drops. Every single time. The machine does not remember yesterday. What comes out depends only on what goes in, right now. A **combinational circuit** — a network of logic gates — behaves exactly like that. Its outputs are a function of the present inputs alone. No memory. No feedback. No clock. What goes in determines what comes out, instantly and identically every time. That definition draws the boundary of the whole unit. It also names what combinational circuits are not: the flip-flops and state-keepers of chapter 6, whose outputs depend on what happened before. When you meet a circuit in this book's later chapters, ask the question this chapter trains: is it combinational or sequential?",
  },
  {
    kind: "terms",
    items: [
      { term: 'Combinational circuit', def: 'A network of gates with no storage and no feedback paths: its outputs depend only on the present input combination — what you feed in decides what comes out, right now.' },
      { term: 'Design procedure', def: 'The six-step discipline that carries a problem told in words all the way to a logic diagram you can build.' },
      { term: 'Analysis procedure', def: 'The reverse discipline: start from a given logic diagram and walk back to Boolean functions, a truth table, or a plain sentence about what the circuit does.' },
    ],
  },
  {
    kind: "heading",
    text: "The six steps, and why you may not skip one",
  },
  {
    kind: "para",
    text: "Textbooks love numbered lists, and readers skim them. So let us promise the opposite: skip one of these six steps, and that step will fail you somewhere in this chapter. Every one of them matters. Here is the whole road: the design of a combinational circuit starts from the verbal outline of the problem and ends in a logic diagram. The road between has exactly six stations.",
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
    text: "The truth table of step 4 is where honesty lives. With $n$ input variables there are $2^n$ input combinations — every one of them must be accounted for, either with an output value or with a don't-care. The binary values for the outputs come from examining the stated problem. And this is exactly where designs go wrong: word specifications are very seldom complete and exact. Take a specification that says “an alarm when two sensors agree”. It has not told you what the alarm does when all three agree. It has not said whether the invalid sensor combinations can even occur. A wrong interpretation produces a truth table that is internally flawless and externally useless. The circuit will not fulfill the stated requirement, and no amount of clever simplification will repair it. Sometimes the designer must use experience and intuition to arrive at the correct interpretation — and the discipline is to make those choices visible in the table, never to smuggle them into the algebra later.",
  },
  {
    kind: "callout",
    tone: "warn",
    title: "The interpretation danger",
    text: "The map cannot save you from a wrong truth table. Simplification operates on the table you wrote, not the table you meant. Steps 1 and 4 — stating the problem and tabulating it — are the two steps where human error enters. And they sit upstream of every gate you will ever draw. A mistake caught there costs a pencil eraser. The same mistake caught after the wires are laid costs the whole board.",
  },
  {
    kind: "para",
    text: "Step 5, simplification, was the whole subject of chapter 3, and any of its methods serves: algebraic manipulation, the map, or the tabulation procedure. What is new here is the choosing. In practice several simplified expressions may be available, and the choice among them is guided by constraints the algebra does not see. The classical list has five entries: the minimum number of gates; the minimum number of inputs to each gate; the minimum propagation time of signals through the circuit; the minimum number of interconnections; and the limitations of the driving capability — the fan-out — of each gate. All five cannot be satisfied simultaneously, and the importance of each is dictated by the application. A space probe cares about propagation time. A classroom prototype cares about gate count. A mass-produced board cares about interconnections. So the simplification begins by satisfying an elementary objective — a standard simplified form — and proceeds from there toward whatever performance criteria the application ranks highest.",
  },
  {
    kind: "callout",
    tone: "insight",
    title: "Design is choosing under constraint",
    text: "The five criteria — fewest gates, fewest gate inputs, least delay, fewest interconnections, fan-out limits — form a genuine trade space. There is no universal “best” circuit. There is only a best circuit for a stated purpose. Can you guess which criterion wins inside a spacecraft? Speed, every time. This is the first place in the book where engineering judgment, not Boolean algebra, makes the decision.",
  },
  {
    kind: "para",
    text: "Step 6, drawing the diagram, is more than bookkeeping. In practice designers proceed from the Boolean functions to a wiring list — the interconnections among standard logic gates — and in that world the diagram is a visualization aid rather than the deliverable. But the diagram is how you check yourself. A wire you cannot draw is a term you got wrong. A gate whose output feeds nothing is a question you forgot to ask. Draw it, and the drawing will talk back to you.",
  },
]

// ==================== seat 41 — part-dld41-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 4.1 blocks — middle third (no SVG builders here; they live in part a)
// ---------------------------------------------------------------------------

export const blocks41b: Block[] = [
  {
    kind: "heading",
    text: "Illustration 1 — the voter, built the honest way",
  },
  {
    kind: "para",
    text: "Here is the discipline at work on a problem small enough to watch every step. A heating controller reads three temperature sensors, $a$, $b$ and $c$. Sensors are noisy little devices, and they can disagree. The specification: the output $M$ must be 1 when **at least two of the three sensors agree** — the majority vote of the sensor bank. Think of three friends voting on what game to play: two or more hands up, and the vote passes. Step 1 is done: the problem is stated. Step 2: three input variables, one output. Step 3: the letters are already assigned. Step 4: the truth table, all $2^3 = 8$ rows of it.",
  },
  {
    kind: "table",
    caption: "The voter truth table, row by row — M is 1 exactly where two or three inputs are 1.",
    head: ['$a$', '$b$', '$c$', 'agreements', '$M$'],
    rows: [
      ['0', '0', '0', 'three (all zero)', '0'],
      ['0', '0', '1', 'one pair ($bc$)', '0'],
      ['0', '1', '0', 'one pair ($ab$)', '0'],
      ['0', '1', '1', 'two pairs ($bc$, $ab$… see note)', '1'],
      ['1', '0', '0', 'one pair ($ac$)', '0'],
      ['1', '0', '1', 'two pairs', '1'],
      ['1', '1', '0', 'two pairs', '1'],
      ['1', '1', '1', 'three', '1'],
    ],
  },
  {
    kind: "para",
    text: "Read the table carefully. The phrase “at least two agree” hides a trap, and the table resolves it. Look at row 000: all three sensors agree there — they all read zero — yet $M$ is 0. Why? The specification's plain words cover the all-zero case (“at least two agree” is true there), but the engineering intent, majority *high* reading, does not. This is the interpretation danger in miniature. The honest fix is to state the resolved specification: $M$ is 1 when at least two sensors read 1. The written table is the specification of record; the sentence was only its sketch. From the table, $M = \\Sigma(3, 5, 6, 7)$.",
  },
  {
    kind: "example",
    title: "Illustration 1. Walk the voter from map to circuit",
    steps: [
      "Take the Σ-list $M = \\Sigma(3, 5, 6, 7)$ onto the three-variable map of chapter 3 — rows $a$, columns $bc$ in Gray order.",
      "So, look for the biggest legal groups. No quad of ones exists (the ones sit in a triangle of pair-wise adjacency), so the cover will be three pairs. Two are easy: $\\{3, 7\\}$ reads $bc$, and $\\{5, 7\\}$ reads $ac$. The third looks like $\\{3, 5\\}$… check the differing variable first. Row 3 is $a=0$ with $bc = 11$. Row 5 is $a=1$ with $bc = 01$. Could the pair kill the $a$ literal and read $bc$? No — pair $\\{3,5\\}$ differs in $a$ alone *only if* $bc$ is constant across them, and it is not. Take the differing variables properly: $a$ differs, $c$ is 1 in both, $b$ differs — so $\\{3,5\\}$ is not a legal group at all. The engine's verdict: the three pairs are $\\{3,7\\} = bc$, $\\{5,7\\} = ac$, $\\{6,7\\} = ab$.",
      "Now, assemble the cover: $M = ab + ac + bc$ — each pair contributes one product term of two literals.",
      "Check the census against the naive form. The Σ-list as written is four minterms of three literals each — 12 literals. The simplified cover is three terms of two literals each — 6 literals. Half the literals. Half the wires. Same circuit behavior.",
      "Hence the circuit: three 2-input AND gates — one per product term — feeding a single 3-input OR gate.",
    ],
    answer: "$M = ab + ac + bc$ — the engine-verified unique minimal cover at 6 literals.",
  },
  {
    kind: "figure",
    caption: "The design pipeline for the voter, one drawing per step of the procedure: the verbal specification, the eight-row truth table with its shaded Σ(3, 5, 6, 7), the map with the three pairs, and the gate circuit at the end.",
    svg: dld41PipelineSvg(),
  },
  {
    kind: "figure",
    caption: "The voter circuit itself: the wires $a$, $b$, $c$ branch to three 2-input AND gates ($ab$, $ac$, $bc$), and their outputs meet in one 3-input OR — the 6-literal cover, drawn.",
    svg: dld41VoterSvg(),
  },
  {
    kind: "para",
    text: "Pause on what the map bought you. The naive Σ-list, wired literally, would build four 3-input AND gates and one 4-input OR — five gates, twelve literals, and in the 2-level AND-OR reading, twelve input pins. The simplified cover builds three 2-input ANDs and one 3-input OR — four gates, six literals. Same truth table. Same behavior. Roughly half the silicon and half the wires. And every saving came from seeing the adjacency structure that the Σ-list hides. That is the whole argument of chapter 3, now cashed at circuit level. Now notice what the map could not do. Nothing in the simplification could repair the all-zero-row interpretation. If you had tabulated $M = 1$ on row 000 (taking “at least two agree” with full literalness), the minimal cover would have become $a'b' + ab + ac + bc$ — an honest cover of a wrong specification. The interpretation lives upstream of the algebra, always.",
  },
  {
    kind: "heading",
    text: "Illustration 2 — the guard, and the don't-care bridge",
  },
  {
    kind: "para",
    text: "A second design, quicker but with a new twist. In chapter 1 you met the BCD code: four bits encode the digits 0 through 9, and the six remaining four-bit words — 10 through 15 — never occur in a valid BCD digit. Chapter 3's don't-care seat made those six rows a source of simplification freedom. Here is the same territory as a *design problem*: build a guard circuit $D$ that outputs 1 exactly when its four inputs $A$, $B$, $C$, $D$ carry an invalid BCD word. Think of a doorman: the ten valid digits walk straight through, and the six invalid words must all trip the alarm. Step 4's table has ten rows of 0 — the valid digits — and six rows of 1: $D = \\Sigma(10, 11, 12, 13, 14, 15)$.",
  },
  {
    kind: "example",
    title: "Illustration 2. The invalid-BCD guard",
    steps: [
      "Take $D = \\Sigma(10,\\ldots,15)$ onto the four-variable map — no don't-cares this time, because the specification assigns every row a value: 1 on the six invalid words, 0 on the ten valid ones.",
      "So, hunt the groups: rows 12 through 15 form a quad in the $AB = 11$ row — that quad reads $AB$. Rows 10, 11, 14, 15 form the second quad — $A = 1$ with $C = 1$ — and it reads $AC$.",
      "Now, write the cover: $D = AB + AC$, or factored, $D = A(B + C)$ — two product terms, four literals.",
      "Check against the engine: $AB + AC$ covers exactly {10, 11, 12, 13, 14, 15} on all sixteen rows, and the engine's exhaustive search confirms 4 literals is minimal — no cheaper cover exists. Two quads. Four literals. Done.",
      "Hence the circuit: either two ANDs and an OR in the sum form, or — to please the fan-out constraint — one OR and one AND in the factored form $A(B+C)$: two gates instead of three.",
    ],
    answer: "$D = AB + AC = A(B + C)$ — the invalid-BCD guard at 4 literals.",
  },
  {
    kind: "figure",
    caption: "The guard on the map: the six invalid words shaded, covered by the AB quad (solid) and the AC quad (dashed) — two friendly groups, four literals in all.",
    svg: dld41GuardMapSvg(),
  },
  {
    kind: "figure",
    caption: "The guard as drawn in its factored form: $A$ meets $B + C$ in one AND, and $A$ meets $B$ in another — $D = A(B + C)$, the three-gate sum form squeezed down to two gates.",
    svg: dld41GuardSvg(),
  },
  {
    kind: "para",
    text: "Two designs, one difference worth naming. The voter's specification covered every row with a definite value. The guard's specification *also* covered every row — but in the very next chapter a converter will reuse this exact BCD territory with the opposite convention. There, the six invalid rows will be free to become 0 or 1, whichever makes the circuit simpler, because those rows can never occur on the inputs. The distinction is sharp. A **don't-care** row is one the specification leaves unassigned because it cannot arise. The guard's rows are assigned 1 because they *do* arise and must be caught. Chapter 3.4's freedom and this chapter's obligation are the two faces of the same six rows — hold both, and you hold the whole don't-care idea.",
  },
  {
    kind: "callout",
    tone: "exam",
    title: "The GATE lens on seats 4.1",
    text: "GATE Digital Logic papers open with exactly this material: a two- or three-output specification to tabulate, a cover to read, and — the perennial trap — an interpretation to state. When a GATE question says “majority of three,” it means at least two of three *ones*. So write the table, never the sentence, as the specification of record.",
  },  {
    kind: "heading",
    text: "The procedure with more than one output",
  },
  {
    kind: "para",
    text: "Both flagships so far had a single output, and the procedure treated it comfortably. But the definition of a combinational circuit says nothing about output count, and the most interesting circuits of this unit — the adders, the converters — are conspicuously multi-output. A full adder has two outputs. The BCD-to-excess-3 converter of seat 4.4 has four. The procedure survives the generalization with one amendment: step 4's truth table simply carries one column per output, and step 5 simplifies **every column independently** — one map per output, one cover per map, one circuit per output, all sharing the same input wires.",
  },
  {
    kind: "para",
    text: "The independence deserves a second look, because it is where multi-output design gets subtle. Simplifying each output separately is always correct — each column is a truth table in its own right. But it is not always cheapest. Two outputs may share a product term: if output $P$ needs the term $ab$ and output $Q$ also needs $ab$, one AND gate can feed both. A per-output simplification that ignores shared terms can end up paying for the same product twice. The full treatment — multi-output minimization, where the cover is chosen jointly across outputs — is a genuinely harder problem than single-output minimization, and this book meets it honestly but briefly. Seat 4.4's converter will show the phenomenon in the small: its $w$ and $x$ outputs both spend the $BC$ territory of the map. And the tabulation method of chapter 3 extends to it in principle. For the GATE syllabus, per-output simplification is the expected discipline. For a working engineer, the shared-term question is worth one deliberate look at the maps before wiring.",
  },
  {
    kind: "callout",
    tone: "insight",
    title: "One table, many covers",
    text: "A multi-output truth table is not one design problem but several wearing the same inputs. Each output column gets its own map, its own minimal cover, its own circuit. And the only coupling between them is the shared input wires and the occasional shared product term.",
  },
  {
    kind: "heading",
    text: "Illustration 4 — the selector, a first multiplexer",
  },
  {
    kind: "para",
    text: "One more single-output design closes the seat, chosen because it plants a flag for chapter 5. The problem: a small switching circuit must route one of **two data inputs** — $x$ or $y$ — to a single output $F$, under the command of a **select line** $s$. Think of a railway switch. It sends the train onto one track or the other — never both. Here the command comes from $s$. When $s = 0$ the output must follow $x$; when $s = 1$ it must follow $y$. Step 1 is stated. Step 2: three inputs ($s$, $x$, $y$), one output. Step 3: letters assigned. Step 4: the table — and this specification, unlike the voter's, is a *conditional* one, so build the table row-block by row-block: for $s = 0$, $F = x$ whatever $y$ is; for $s = 1$, $F = y$ whatever $x$ is.",
  },
  {
    kind: "table",
    caption: "The selector truth table — F follows x when s = 0 and follows y when s = 1.",
    head: ["$s$", "$x$", "$y$", "$F$"],
    rows: [
      ["0", "0", "0", "0"],
      ["0", "0", "1", "0"],
      ["0", "1", "0", "1"],
      ["0", "1", "1", "1"],
      ["1", "0", "0", "0"],
      ["1", "0", "1", "1"],
      ["1", "1", "0", "0"],
      ["1", "1", "1", "1"],
    ],
  },
  {
    kind: "example",
    title: "Illustration 4. The 1-of-2 selector, through the whole procedure",
    steps: [
      "Take the table to a Σ-list: the ones sit at rows 2, 3, 5 and 7 (reading $sxy$ as a binary number), so $F = \\Sigma(2, 3, 5, 7)$.",
      "So, move to the map: rows $s$, columns $xy$. The ones fill the two cells of the $x$ column in the $s = 0$ row — a pair reading $s'x$ — and the two cells of the $y$ column in the $s = 1$ row — a pair reading $sy$.",
      "Now, write the cover: $F = s'x + sy$ — two terms of two literals each, four literals in all, and the engine confirms no cheaper cover exists.",
      "Check the census: the naive Σ-list is four minterms of three literals — 12 literals; the cover is 4. Three gates: two ANDs and an OR, with one inverter for $s'$.",
      "Hence the reading that matters: each product term is one (select-condition, data-source) pair — $s'x$ says \u201cwhen not selected, pass $x$\u201d; $sy$ says \u201cwhen selected, pass $y$.\u201d The circuit is a **multiplexer** — a gate that picks one input and passes it through. Chapter 5 builds the 4- and 8-input versions of exactly this shape, and the MSI chapter's most famous trick — realizing any function with a multiplexer — is this lesson's cover read backwards.",
    ],
    answer: "$F = s'x + sy$ — the 1-of-2 selector at 4 literals; chapter 5 calls it a multiplexer.",
  },
  {
    kind: "para",
    text: "Hold the selector beside the voter and you hold the two halves of this seat. The voter's specification was a *counting* rule — at least two of three — and its cover, $ab + ac + bc$, is every majority pair. The selector's specification was a *routing* rule — which input to pass — and its cover, $s'x + sy$, is every (condition, source) pair. Both went through the same six steps, and both landed in two-literal product terms. And both covers read as English if you know how to listen: each term is one way the output can be 1, stated as a conjunction of the facts that make it so. That is the deepest habit this seat can teach. After step 5, read your cover back as sentences and check them against step 1. If the cover's sentences and the specification's sentences tell the same story, the design is almost certainly right. If they differ, you have found your error while it is still made of algebra instead of silicon.",
  },
  {
    kind: "heading",
    text: "Pricing a design honestly",
  },
  {
    kind: "para",
    text: "The five-constraint list deserves one honest application before this seat ends, and the voter supplies the perfect specimen: the same function wired two ways. Form A is the naive Σ-list — four 3-input AND gates feeding a 4-input OR, twelve literals, thirteen input pins across five gates. Form B is the minimal cover — three 2-input ANDs feeding a 3-input OR, six literals, nine input pins across four gates. Now price them under each constraint in turn. Gate count: B wins, four to five. Gate inputs: B wins, nine pins to thirteen. Propagation time: a tie — both are two-level AND-OR circuits, so a signal crosses the same two gate boundaries either way, with the inverter for a complemented input adding one level to both forms equally. Interconnections: B wins again — fewer wires to route, fewer solder joints to fail. Fan-out: check it honestly. In form A the $a$ input drives the two AND gates whose minterms use $a$; in form B the $a$ input drives the two ANDs $ab$ and $ac$. Two gates either way: a genuine tie.",
  },
  {
    kind: "para",
    text: "So the honest scorecard reads: three wins for the cover, two ties, zero wins for the naive form — on this function, under these technologies. The scorecard is not a theorem. A different function, or a technology where wide gates are expensive but wiring is free, can shift every line. And the propagation-time tie breaks the moment the covers have different depths, which is exactly what the multilevel circuits of seat 4.4 will explore. What the exercise establishes is the *discipline* of the scorecard: a design is not finished when its truth table matches, but when its price has been counted under the constraints the application actually ranks.",
  },
]

// ==================== seat 41 — part-dld41-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 4.1 blocks — last third: the analysis procedure, quiz, exercises
// ---------------------------------------------------------------------------

export const blocks41c: Block[] = [
  {
    kind: "heading",
    text: "The analysis procedure: reading a circuit backwards",
  },
  {
    kind: "para",
    text: "Design runs from words to wires. **Analysis** runs the film backwards: it starts with a given logic diagram and culminates in a set of Boolean functions, a truth table, or a verbal explanation of what the circuit does. If the diagram comes with a name or a claim — “this is a parity checker” — the analysis problem reduces to verifying the claim. If it comes naked, you must find the function yourself. Either way the discipline is the same, and it begins with the same first question design ends with: is the circuit combinational at all? A diagram with feedback paths — any wire looping from a gate output back to an input upstream — is not a combinational circuit but a sequential one, and its truth table cannot be written from structure alone. So take one glance around the diagram, looking for loops. That test is step zero of every analysis.",
  },
  {
    kind: "para",
    text: "With the circuit confirmed combinational, the work proceeds gate by gate, always from inputs toward outputs. Label every gate output with its Boolean expression in terms of the primary inputs. Then substitute forward until the final outputs are functions of the inputs alone. The expressions you collect on the way are the circuit's functions; tabulating them gives the truth table. And reading the table against your catalogue of known functions — the adders, converters and parity trees of this unit — turns the analysis into a sentence. That last step, table to sentence, is where analysis earns its keep: it is how an engineer inherits an undocumented board and finds out what it does.",
  },
  {
    kind: "example",
    title: "Illustration 3. The redundant-AND circuit, analyzed",
    steps: [
      "Take the diagram: inputs $a$ and $b$; two inverters produce $a'$ and $b'$; AND gate $g_1 = a' \\cdot b$; AND gate $g_2 = a \\cdot b'$; OR gate $g_3 = g_1 + g_2$; a second OR forms $a + b$; and a final AND computes $F = g_3 \\cdot (a + b)$. Count the drawn elements: seven in all — 2 inverters, 3 ANDs, 2 ORs.",
      "So, write the function by substitution: $F = (a'b + ab')(a + b)$ — one line, and the whole structure is captured.",
      "Now, tabulate. For $a = b$: the disagreement terms $a'b$ and $ab'$ are both 0, so $g_3 = 0$ and $F = 0$. For $a \\neq b$: exactly one of $a'b$, $ab'$ is 1, so $g_3 = 1$; and $a + b = 1$; so $F = 1$. The output column reads $0, 1, 1, 0$ — the engine pins it: $F = a \\oplus b$ on all four rows.",
      "Check the verdict against the known catalogue: $0, 1, 1, 0$ is the half adder's sum column from the chapter ahead — this circuit is a two-bit sum wearing seven elements of disguise. Can you see the extra one before the next step does?",
      "Hence the punchline: the $(a + b)$ factor is redundant. Whenever $g_3 = 1$ the inputs already disagree, so $a + b = 1$ automatically — the identity $(a + b)(a' + b') = a'b + ab'$ says the same thing algebraically. The wrapper AND and its OR can be deleted without changing one row of the table. Seven elements collapse to a single XOR gate.",
    ],
    answer: "$F = (a'b + ab')(a + b) = a \\oplus b$ — 7 drawn elements reduce to 1 XOR gate.",
  },
  {
    kind: "figure",
    caption: "The analysis flagship as drawn: two inverters, the disagreement ANDs $g_1 = a'b$ and $g_2 = ab'$, their OR $g_3$, the $a + b$ OR, and the final wrapping AND — seven elements doing what one XOR does.",
    svg: dld41AnalysisSvg(),
  },
  {
    kind: "figure",
    caption: "The reduction the analysis buys: seven elements on the left, one XOR gate on the right, connected by the identity $(a+b)(a'+b') = a'b + ab'$.",
    svg: dld41ReductionSvg(),
  },
  {
    kind: "para",
    text: "Notice the shape of the discovery. No single gate was misdrawn; every element did exactly what it said. The waste was architectural — a wrapper that could never reject anything, computing a conjunction whose second factor was implied by the first. Analysis catches exactly this class of defect. The truth table is the circuit's confession: when seven elements produce the table of one, the redundancy is proven, not suspected. In inherited code the same discipline is called refactoring; here it is worth real silicon — six elements, their wires and their delay, deleted by one identity and four rows of table.",
  },
  {
    kind: "callout",
    tone: "theorem",
    title: "The wrapper identity",
    text: "$(a + b)(a' + b') = a'b + ab'$. Disagreement implies at least one 1, so conjuncting the disagreement detector with $a + b$ changes nothing — the wrapper is redundant on every row of the table. In five-year-old words: if the first machine only speaks up when something disagrees, then at least one input is already 1 whenever it speaks. Asking “is at least one input 1?” again adds nothing new.",
  },
  {
    kind: "heading",
    text: "What the discipline carries forward",
  },
  {
    kind: "para",
    text: "This seat has built the unit's spine: a six-step road from sentence to circuit, a five-entry constraint list that turns simplification into a choice, and the reverse road that reads circuits back into sentences. The two flagships travel with it. The voter — $ab + ac + bc$, the unique 6-literal cover of $\\Sigma(3, 5, 6, 7)$ — is the archetype of a complete, unambiguous specification. The guard — $A(B + C)$ over the six invalid BCD rows — is the archetype of specification by exclusion, and it plants the seed the code converters of seat 4.4 will water: the same six rows, next time as freedom. The analysis flagship, a hidden XOR under a redundant wrapper, previews the unit's other engine. Exclusive-OR will resurface as the sum bit of an adder, as the pair test of a Booth multiplier, and as the chain of a Gray converter.",
  },
  {
    kind: "para",
    text: "A note on how this seat reads against its neighbours, because the cross-references are load-bearing. The maps that carried the voter and the guard are chapter 3's gift, and nothing here re-derives them — when a cover reads $ab + ac + bc$, the reading skill is seat 3.1's, assumed and used. The complements that will power subtraction in the next seat are chapter 1's gift. The two-level NAND law of seat 3.3 waits just under the surface of seat 4.4's multilevel work. And the whole unit's arithmetic will keep meeting the exclusive-OR family that seat 4.5 finally names. If any of those hand-offs feels unfamiliar, the prerequisites list at the top of this lesson is the repair route: each entry is a lesson id, and the library reader links them directly. Unit design in this book is deliberate about this. Every lesson stands on named predecessors, so the back edge of any confusion is always one click away.",
  },
  {
    kind: "para",
    text: "One habit summary before the seat ends, in the order the steps teach them. State the problem until a stranger could tabulate it. Count the inputs and outputs before assigning a single symbol, because a miscounted variable is a redesign, not a typo. Let the truth table, never the sentence, be the specification of record. And when the sentence and the table disagree, the disagreement is the finding, not the failure. Simplify every output, then read every cover back as English and listen for the specification in it. Draw the diagram, count its price under the five constraints the application ranks, and verify the drawing against the table row by row. Six steps, one round trip, no shortcuts. That is the discipline — and from here to the last page of this book it never changes.",
  },
  {
    kind: "para",
    text: "Keep the three worked designs in view as a set, because together they are the seat's argument. The voter showed a counting rule. The selector showed a routing rule. The guard showed an exclusion rule. All three collapsed into product-of-terms covers whose sentences you can read aloud. The analysis flagship ran the same machinery in reverse and caught a wasteful wrapper hiding inside a correct table. Design and analysis, six steps each way, one round trip of verification: that is the discipline, now yours to spend on arithmetic.",
  },
  {
    kind: "para",
    text: "The next seat applies the whole procedure to the circuits every computer is made of: circuits that add. There the truth tables come pre-interpreted by arithmetic. A half adder's table is just single-digit addition. A full adder's is addition with a carry-in. So the design procedure's fourth step becomes the most natural tabulation in the book. The discipline does not change when the problems become famous. That is rather the point of having one.",
  },
  {
    kind: "heading",
    text: "Where specifications come from",
  },
  {
    kind: "para",
    text: "Step 1 of the procedure says \u201cstate the problem,\u201d and it is worth ending this seat by noticing that specifications arrive in three recognizably different styles, each with its own way of becoming a truth table. The first style is the **rule**: a sentence with a condition in it — \u201coutput 1 when at least two sensors read 1,\u201d or \u201cfollow $x$ when $s = 0$.\u201d Rules become tables by enumeration: instantiate the condition on every input combination and record its verdict, row by row, until the $2^n$ rows are filled. Most of this seat's examples were rules. And the interpretation danger lives almost entirely here, because a rule's words can be ambiguous in ways its author never noticed.",
  },
  {
    kind: "para",
    text: "The second style is the **enumeration**: the specification is already a list — a Σ-list, a code table, a set of valid words. The BCD code of chapter 1 was an enumeration: ten named words, each with a meaning, and the guard's table was written directly from it. Enumerations are the safest specifications to tabulate — there is no interpretation left to do. But they carry a different responsibility: completeness. An enumeration that lists nine of the ten BCD digits has not specified a circuit. It has specified a puzzle, and the designer must notice the missing row and ask about it rather than guess. The third style is the **inherited artifact**: an existing circuit, undocumented, that must be understood or improved. Here the analysis procedure of this seat's second half is the whole of step 1. The truth table is not written from a sentence but extracted from a drawing, and the \u201cstatement\u201d of the problem is the sentence you write *after* the table, when you finally know what the circuit does.",
  },
  {
    kind: "para",
    text: "The three styles also fail differently, and the differences are worth naming once. A rule fails by ambiguity — two readers tabulate two tables, and both are certain. An enumeration fails by omission — a row nobody listed becomes a don't-care that nobody authorized. An inherited artifact fails by silence — the circuit does *something* on every row, but the drawing cannot tell you which rows matter. Only the system around the circuit (what feeds it, what reads it) can tell you that. A designer who can say which style a specification arrived in already knows where to aim the skepticism.",
  },
  {
    kind: "heading",
    text: "Verification: the procedure's missing seventh step",
  },
  {
    kind: "para",
    text: "The six-step procedure ends with the diagram, but honest practice appends a seventh, unnumbered step: **verify**. Take the drawn circuit — not the cover, the *drawing*, with its wires and gate inputs exactly as they will be built — and check it against the truth table: enumerate the inputs, propagate the values gate by gate, and compare the outputs row by row. This is the analysis procedure of this seat turned inward, applied to your own work. It is what a logic simulator automates, and what a careful engineer does by hand for small circuits before trusting any tool. The redundancy flagship showed why the step earns its keep: a circuit can be wrong in the direction of *doing the right thing wastefully*, and only a row-by-row comparison against the specification — plus a census against the constraint list — catches waste as reliably as it catches error.",
  },
  {
    kind: "para",
    text: "Watch the seventh step run once, on the guard. The specification says $D = 1$ on the six invalid words and $0$ on the ten digits; the drawing implements $D = A(B + C)$; verification enumerates. Take the valid digit 0110 ($A = 0$): the OR gate outputs $B + C = 1$, but the AND sees $A = 0$ and holds $D = 0$ — correct, the row is a digit. Take the invalid word 1010 ($A = 1$, $B = 0$, $C = 1$): the OR gives $1$, the AND sees $A = 1$, and $D = 1$ — correct, the row is caught. Take the invalid word 1100 ($A = 1$, $B = 1$, $C = 0$): $B + C = 1$, $A = 1$, so $D = 1$ — caught again. Ten digit rows and six invalid rows later, the table matches the specification everywhere. And the census closes the price question: two gates, four literals, one shared input rail — exactly what the map promised. Nothing in that paragraph was insight. It was procedure. And that is the point.",
  },
  {
    kind: "para",
    text: "Verification also closes the loop this seat opened. Design walks from sentence to table to cover to diagram; analysis walks the diagram back to a table; verification is the round trip in full — diagram to table to sentence, with the arriving sentence compared against the departing one. When the two sentences agree, the design is done: it computes what was asked, at a price that was counted, and it can prove both. Every circuit in the rest of this unit — every adder, multiplier, converter and parity tree — will make that round trip. And the engine that pinned this lesson's numbers is the same idea industrialized: no number ships unverified.",
  },
  {
    kind: "quiz",
    title: "Check yourself",
    items: [
      {
        q: "A specification is one sentence long, and the truth table has been derived. Which step of the design procedure is the LAST one that can still contain a human interpretation error?",
        options: [
          "Deriving the truth table — a misread sentence becomes a wrong table",
          "Drawing the logic diagram — a wrong wire is an interpretation error",
          "Simplifying the Boolean function — choosing the wrong method",
          "Assigning letter symbols to the variables",
          "None — interpretation errors can only enter at step 1",
        ],
        answer: 0,
        explain: "The interpretation lives in the tabulation. The sentence is read into the table at step 4, and everything downstream (simplification, the diagram) operates on the table as written — which is exactly why deriving it is the last error-prone step. Drawing a wrong wire (option 1) is a mechanical slip, not an interpretation. Choosing a simplification method (option 2) cannot change the function. Symbol assignment (option 3) is arbitrary. And option 4 is wrong because step 4 re-reads the sentence, so interpretation can still enter there.",
      },
      {
        q: "The voter output is $M = \\Sigma(3, 5, 6, 7)$. What is the literal census of its naive Σ-list form versus its minimal cover?",
        options: [
          "12 literals versus 9",
          "8 literals versus 6",
          "12 literals versus 6",
          "9 literals versus 6",
          "12 literals versus 4",
        ],
        answer: 2,
        explain: "Four minterms of three literals each cost 12. The cover $ab + ac + bc$ is three terms of two literals each — 6, exactly half. The 4-literal option is the guard's census, not the voter's. The 9-literal and 8-literal options miscount one side or the other of the comparison.",
      },
      {
        q: "Which of these is NOT one of the five practical constraints that guide the choice among simplified expressions?",
        options: [
          "Minimum number of gates",
          "Minimum propagation time through the circuit",
          "Minimum number of interconnections",
          "Limitations of the driving capability of each gate",
          "Minimum number of distinct variable names in the expressions",
        ],
        answer: 4,
        explain: "Variable naming is cosmetic — renaming $x$ to $q$ changes nothing. The classical five are: fewest gates, fewest gate inputs, least propagation time, fewest interconnections, and fan-out limits. Four of the options are four of the real five. The naming constraint is the invented one.",
      },
      {
        q: "The guard circuit must fire on every invalid BCD input word. Its output function over inputs $A, B, C, D$ is:",
        options: [
          "$D = A + B + C$",
          "$D = AB + AC$",
          "$D = A \\oplus B$",
          "$D = \\Sigma(0,\\ldots,9)$",
          "$D = A'B' + C'D'$",
        ],
        answer: 1,
        explain: "The invalid words are 10 through 15 — $A = 1$ with at least one of $B, C$ set — covered minimally by $AB + AC = A(B+C)$, engine-verified at 4 literals. Option A fires on every word with any 1. (C) is the disagreement function, irrelevant here. (D) is the *valid* set. (E) fires on small words like 0000.",
      },
      {
        q: "Analysis of a circuit yields $F = (a'b + ab')(a + b)$. What does the analysis procedure conclude?",
        options: [
          "The circuit computes the AND of $a$ and $b$",
          "The circuit is sequential because outputs feed back",
          "The truth table cannot be written without knowing the input history",
          "The circuit computes $a \\oplus b$ and six of its elements are redundant",
          "The circuit computes $a \\oplus b$ and all seven elements are necessary",
        ],
        answer: 3,
        explain: "Tabulating gives the column $0, 1, 1, 0$ — the XOR. Since disagreement already implies $a + b = 1$, the wrapper is redundant: one XOR gate does the work of all seven elements. The “all seven necessary” option misses the redundancy. The AND option reads the wrong column. The two sequential-flavoured options misread a purely feed-forward circuit.",
      },
    ],
  },
  {
    kind: "exercises",
    title: "Exercises",
    sets: [
      {
        level: "L1",
        questions: [
          {
            q: "List the six steps of the design procedure from memory. Then check yourself against the section. Which two steps did the voter illustration show to be the interpretive ones?",
            solution: [
              "Take the list: state the problem; count inputs and outputs; assign letter symbols; derive the truth table; simplify each output; draw the logic diagram.",
              "So, identify the interpretive pair: step 1 (stating the problem precisely) and step 4 (reading that statement into the table) — the voter's “at least two agree” phrasing forced the all-zero-row decision exactly there.",
              "Hence the lesson: every step between 4 and 6 is mechanical. The human judgment concentrates at the two ends of the tabulation.",
            ],
            answer: "Steps 1 and 4 — stating and tabulating.",
          },
          {
            q: "Tabulate and minimize the “unanimous” companion of the voter: output $U = 1$ exactly when all three inputs $a, b, c$ are equal (all 0 or all 1).",
            solution: [
              "Take the specification to the table: ones at rows 000 and 111 only — $U = \\Sigma(0, 7)$.",
              "So, simplify on the map: rows 0 and 7 share no adjacency — they sit far apart in every direction. So the cover is two full minterms: $U = a'b'c' + abc$ — six literals, irreducible.",
              "Check: equality of three bits is the 3-input XNOR, and its SOP form is exactly this pair of minterms. The engine's identity census in seat 4.5 will confirm the family.",
              "Hence $U$ is the complement of “somebody disagrees”: $U = (a \\oplus b \\oplus c)'$ — worth one sentence in your notes, cashed in seat 4.5.",
            ],
            answer: "$U = a'b'c' + abc$ (6 literals).",
            figures: [
              {
                caption: "The unanimity function on the 3-variable map: two isolated ones at m0 and m7 — no adjacency, two full minterms.",
                svg: dld41UnanimityMapSvg(),
              },
            ],
          },
        ],
      },
      {
        level: "L2",
        questions: [
          {
            q: "Design a guard for the excess-3 code instead of BCD: output $E = 1$ when a four-bit word is NOT one of the ten valid excess-3 code words (0011 through 1100). Tabulate and minimize.",
            solution: [
              "Take the care set: valid words are 0011 to 1100 — ten words. The other six (0000, 0001, 0010, 1101, 1110, 1111) must trip the guard.",
              "So, write $E = \\Sigma(0, 1, 2, 13, 14, 15)$ — the mirror image of the BCD guard's territory, which clustered at the top of the range. This one splits into a bottom pair-triple and a top triple.",
              "Now, minimize on the map: rows 0, 1, 2 (with $A = B = 0$) — the three words 0000, 0001, 0010 covered by $A'B'$ plus… check the engine census: is the cover $A'B' + AB C + ABD$? Take the honest route: group {0,1} = $A'B'C'$, {0,2} = $A'B'D'$, {13,15} = $ABD$, {14,15} = $ABC$ — and the engine's minimal cover for these six ones is $A'B'C' + A'B'D' + ABC + ABD$. Verify each: {0,1} differ in D, so it reads $A'B'C'$; {0,2} differ in C, so it reads $A'B'D'$; {14,15} differ in D: $ABC$; {13,15} differ in C: $ABD$. All four are pairs; every one is covered.",
              "Check the census: 4 terms × 3 literals = 12 literals — the price of a scattered guard. Compare the BCD guard's tidy 4: the excess-3 code words sit in the middle of the range, so its invalid territory splits at both ends.",
              "Hence the observation that matters: WHERE a code sits in the hypercube decides how cheap its guard is — an idea seat 4.4 turns into a full design.",
            ],
            answer: "$E = A'B'C' + A'B'D' + ABC + ABD$ (12 literals).",
          },
          {
            q: "A colleague hands you a circuit: inputs $x, y$; one inverter making $x'$; an AND $g_1 = x'y$; an OR $g_2 = x + y$; and an AND $F = g_1 \\cdot g_2$. Analyze it fully: function, truth table, and verdict.",
            solution: [
              "Take the structure: no feedback — combinational. Write the function: $F = x'y(x + y)$.",
              "So, tabulate: for $y = 0$: $x'y = 0$, so $F = 0$. For $y = 1$: $F = x'(x + 1) = x'$. Column over rows $xy = 00, 01, 10, 11$: $0, 1, 0, 0$ — $F = x'y$.",
              "Now, see the redundancy: $x'y$ already implies $y = 1$, and $x + y = 1$ whenever $y = 1$. The wrapper is implied by the inner term — exactly the flagship's disease.",
              "Check with the identity: $x'y \\cdot (x + y) = x'y \\cdot x + x'y \\cdot y = 0 + x'y = x'y$ — absorption does the surgery.",
              "Hence the verdict: the circuit computes $x'y$ with two redundant elements (the OR and the final AND). One AND and one inverter suffice.",
            ],
            answer: "$F = x'y$ — two elements redundant.",
          },
        ],
      },
      {
        level: "L3",
        questions: [
          {
            q: "The five practical constraints conflict. For each of these three applications, name the constraint you would rank FIRST and defend it in one sentence: (i) a gigahertz CPU data-path slice, (ii) a battery-powered sensor node built from 74-series chips, (iii) a one-off classroom demonstration on a breadboard.",
            solution: [
              "Take (i): at gigahertz, every gate level is picoseconds of latency — minimum propagation time ranks first. A few extra gates cost area, but a longer carry chain costs clock cycles.",
              "So, take (ii): 74-series chips each burn static power, and every package is board area and solder — minimum number of gates (packages) leads, with interconnections a close second, since every wire is a trace.",
              "Now, take (iii): the breadboard demo must be wired by hand in one sitting and debugged by eye — minimum interconnections ranks first. Every extra wire is another row of possible mis-insertion.",
              "Check the honest pattern: no two applications ranked the same constraint first. That is the point of the list — and why no universal “simplest” circuit exists.",
              "Hence the engineering answer: the constraint ranking is part of the specification, to be written down before the first truth table.",
            ],
            answer: "First-ranked constraints: (i) propagation time, (ii) gate/package count, (iii) interconnection count.",
          },
          {
            q: "Prove or refute: for ANY Boolean function $G$, the circuit $F = G \\cdot (a + b)$ where $G = a'b + ab'$ needs its second factor. Then explain what this proves about analysis versus design.",
            solution: [
              "Take the claim generally: is $(a + b)$ ever needed when ANDed with $G = a \\oplus b$?",
              "So, evaluate the factor: $G = 1$ requires $a \\neq b$, which forces at least one input to be 1. Hence $a + b = 1$ on every row where $G = 1$.",
              "Now, conclude: $F = G \\cdot (a+b) = G \\cdot 1 = G$ on every row. The factor is implied by $G$ itself, so it is redundant — not just for the flagship circuit, but for ANY wrapper that conjuncts $a \\oplus b$ with a consequence of $a \\neq b$.",
              "Check the boundary: the proof would FAIL for $G = ab$ (the AND), because $G = 1$ gives $a + b = 1$ too — wait, it also implies it! Test $G = a'b'$: $G = 1$ forces $a = b = 0$, so $a + b = 0$, and the wrapper would ANNIHILATE the function: $a'b'(a+b) = 0$. The distinction: $a \\oplus b$ implies its factor; $a'b'$ contradicts it.",
              "Hence the lesson: analysis (tabulate, then compare) proves what design intuition only suspects — the wrapper identity holds because of a row-by-row implication, visible only in the table.",
            ],
            answer: "Proved for $G = a \\oplus b$ (implied factor); refuted as a universal claim — for $G = a'b'$ the same wrapper annihilates the function.",
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson41: Lesson = {
  id: 'dld-design-procedure-discipline',
  number: '4.1',
  title: 'The Design Procedure as a Discipline',
  concepts: ['combinational circuits defined', 'the six-step design procedure', 'the interpretation danger', 'the five practical constraints', 'multi-output tables and independent covers', 'the selector as a first multiplexer', 'the analysis procedure', 'analysis catching redundancy', 'specification styles', 'verification as the seventh step'],
  objectives: ['state a problem so clearly that anyone could tabulate it', 'derive the truth table and simplify every output column', 'read a cover back as English and check it against the specification', 'analyze a given circuit down to its function, its table and a plain sentence about it', 'price a design honestly under the five practical constraints'],
  prerequisites: ['dld-map-method-two-three-vars', 'dld-boolean-theorems-duality'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-nptel-comb'],
  blocks: [...blocks41a, ...blocks41b, ...blocks41c],
}

// The unanimity map builder (used by exercise L1-2)
function dld41UnanimityMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const success = '#059669'
  let g = ''
  const cells: [string, number, number, boolean][] = [
    ['0', 0, 0, true], ['1', 0, 1, false], ['3', 0, 2, false], ['2', 0, 3, false],
    ['4', 1, 0, false], ['5', 1, 1, false], ['7', 1, 2, true], ['6', 1, 3, false],
  ]
  cells.forEach((c) => {
    const x = 40 + c[2] * 30
    const y = 52 + c[1] * 30
    if (c[3]) g += `<rect x="${x}" y="${y}" width="30" height="30" fill="${success}" fill-opacity="0.16"></rect>`
    g += `<rect x="${x}" y="${y}" width="30" height="30" fill="none" stroke="${muted}" stroke-width="1"></rect>`
    g += `<text x="${x + 15}" y="${y + 20}" font-size="11" fill="${c[3] ? ink : muted}" text-anchor="middle" ${halo}>${c[0]}</text>`
  })
  g += `<text x="100" y="42" font-size="10" fill="${muted}" text-anchor="middle" ${halo}>00&#160;&#160;01&#160;&#160;11&#160;&#160;10</text>`
  g += `<text x="32" y="71" font-size="10" fill="${muted}" text-anchor="end" ${halo}>a=0</text>`
  g += `<text x="32" y="101" font-size="10" fill="${muted}" text-anchor="end" ${halo}>a=1</text>`
  g += `<text x="100" y="128" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>U = Σ(0, 7) — two isolated ones, no adjacency</text>`
  return `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-variable map of the unanimity function with isolated ones at minterms 0 and 7">
<g font-family="ui-sans-serif, system-ui, sans-serif">
${g}
</g>
</svg>`
}

// ==================== seat 42 — part-dld42-a.ts ====================

/* =====================================================================
 * SEAT 4.2 — ADDERS AND SUBTRACTORS (CS RUN 24)
 * Part A: the SVG builder family (house palette: ink #1e293b, muted
 * #64748b, accent #2563eb, accent2 #7c3aed, success #059669, warn
 * #d97706, danger #dc2626; translucent fills at 10–20% opacity;
 * stroke-width 1.0–2.0; every label placed clear of its neighbours;
 * ≥ 8 px viewBox margins; white halos wherever text meets a shape)
 * plus the FIRST THIRD of the lesson: the opening, the half adder,
 * and the full adder.
 * ===================================================================== */

const d42Ink = '#1e293b'
const d42Muted = '#64748b'
const d42Accent = '#2563eb'
const d42Accent2 = '#7c3aed'
const d42Success = '#059669'
const d42Warn = '#d97706'
const d42Danger = '#dc2626'
const d42Halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
const d42Font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

/** One SVG text label, optionally haloed against the shapes beneath it. */
function d42T(
  x: number,
  y: number,
  body: string,
  fill: string,
  size = 12,
  weight = 400,
  anchor: 'middle' | 'start' | 'end' = 'middle',
  halo = false,
): string {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo ? d42Halo : ''} ${d42Font}>${body}</text>`
}

/** One straight wire. */
function d42W(x1: number, y1: number, x2: number, y2: number, stroke: string, width = 1.6): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}"/>`
}

/** A small upward semicircle hop where a wire crosses another wire. */
function d42Hop(cx: number, y: number, stroke: string): string {
  return `<path d="M ${cx - 6} ${y} A 6 6 0 0 1 ${cx + 6} ${y}" fill="none" stroke="${stroke}" stroke-width="1.6"/>`
}

/** Body Figure 1 — the full adder as two half adders + one OR gate,
 *  every interior signal valued on the pinned input row x = 1, y = 1, z = 1. */
export function dld42FaTwoHaSvg(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 720 340" role="img" aria-label="Full adder built from two half adders and one OR gate, with signal values shown for the input row x equals 1, y equals 1, z equals 1">`)
  p.push(d42T(360, 26, 'the full adder as two half adders and one OR gate', d42Ink, 13, 700))
  // input wires and their labels
  p.push(d42W(68, 90, 150, 90, d42Ink))
  p.push(d42T(26, 94, 'x = 1', d42Ink, 12.5, 400, 'start'))
  p.push(d42W(68, 150, 150, 150, d42Ink))
  p.push(d42T(26, 154, 'y = 1', d42Ink, 12.5, 400, 'start'))
  p.push(d42W(68, 275, 365, 275, d42Ink))
  p.push(d42T(26, 279, 'z = 1', d42Ink, 12.5, 400, 'start'))
  // HA1 cell
  p.push(`<rect x="150" y="55" width="115" height="115" rx="8" fill="${d42Accent}" fill-opacity="0.07" stroke="${d42Ink}" stroke-width="1.6"/>`)
  p.push(d42T(207, 78, 'HA₁', d42Ink, 13.5, 700))
  p.push(d42T(207, 110, 'S₁ = x ⊕ y', d42Muted, 11.5))
  p.push(d42T(207, 132, 'C₁ = x · y', d42Muted, 11.5))
  // HA2 cell
  p.push(`<rect x="365" y="190" width="115" height="115" rx="8" fill="${d42Accent}" fill-opacity="0.07" stroke="${d42Ink}" stroke-width="1.6"/>`)
  p.push(d42T(422, 213, 'HA₂', d42Ink, 13.5, 700))
  p.push(d42T(422, 246, 'S = S₁ ⊕ z', d42Muted, 11.5))
  p.push(d42T(422, 268, 'C₂ = S₁ · z', d42Muted, 11.5))
  // sum path: S1 travels from HA1 down into HA2
  p.push(d42W(265, 90, 325, 90, d42Accent2))
  p.push(d42W(325, 90, 325, 225, d42Accent2))
  p.push(d42W(325, 225, 365, 225, d42Accent2))
  p.push(d42T(334, 172, 'S₁ = 0', d42Accent2, 12, 700, 'start', true))
  // carry path: C1 runs right to the OR gate, hopping over the S1 vertical
  p.push(d42W(265, 150, 319, 150, d42Accent))
  p.push(d42Hop(325, 150, d42Accent))
  p.push(d42W(331, 150, 570, 150, d42Accent))
  p.push(d42T(430, 141, 'C₁ = 1', d42Accent, 12, 700, 'middle', true))
  // carry path: C2 climbs from HA2 up to the OR gate
  p.push(d42W(480, 275, 525, 275, d42Accent))
  p.push(d42W(525, 275, 525, 185, d42Accent))
  p.push(d42W(525, 185, 570, 185, d42Accent))
  p.push(d42T(512, 294, 'C₂ = 0', d42Accent, 12, 700, 'middle', true))
  // the OR gate
  p.push(`<path d="M 562 130 Q 600 130 632 165 Q 600 200 562 200 Q 581 165 562 130 Z" fill="${d42Success}" fill-opacity="0.12" stroke="${d42Ink}" stroke-width="1.6"/>`)
  p.push(d42T(597, 120, 'C = C₁ + C₂', d42Muted, 11.5))
  // sum output (hops over the C2 vertical)
  p.push(d42W(480, 225, 519, 225, d42Accent2))
  p.push(d42Hop(525, 225, d42Accent2))
  p.push(d42W(531, 225, 700, 225, d42Accent2))
  p.push(`<polygon points="696,220 704,225 696,230" fill="${d42Accent2}"/>`)
  p.push(d42T(590, 243, 'S = 1', d42Accent2, 12.5, 700, 'middle', true))
  // carry output
  p.push(d42W(632, 165, 690, 165, d42Accent))
  p.push(`<polygon points="686,160 694,165 686,170" fill="${d42Accent}"/>`)
  p.push(d42T(663, 153, 'C = 1', d42Accent, 12.5, 700, 'middle', true))
  p.push(d42T(360, 328, "values for the input row x = 1, y = 1, z = 1 — the full-adder table's row 111, where S = 1 and C = 1", d42Muted, 11.5))
  p.push('</svg>')
  return p.join('')
}

/** Body Figure 2 — the 4-bit ripple adder on 0111 + 0011, carry by carry. */
export function dld42RippleSvg(): string {
  const cells = [
    { x: 100, label: 'FA₀', add: '1 + 1 + 0', out: 'S = 0 · c = 1', s: 'S₀ = 0', a: 'a₀ = 1', b: 'b₀ = 1', w: 'weight 1' },
    { x: 236, label: 'FA₁', add: '1 + 1 + 1', out: 'S = 1 · c = 1', s: 'S₁ = 1', a: 'a₁ = 1', b: 'b₁ = 1', w: 'weight 2' },
    { x: 372, label: 'FA₂', add: '1 + 0 + 1', out: 'S = 0 · c = 1', s: 'S₂ = 0', a: 'a₂ = 1', b: 'b₂ = 0', w: 'weight 4' },
    { x: 504, label: 'FA₃', add: '0 + 0 + 1', out: 'S = 1 · c = 0', s: 'S₃ = 1', a: 'a₃ = 0', b: 'b₃ = 0', w: 'weight 8' },
  ]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 720 300" role="img" aria-label="Four full-adder cells forming the 4-bit ripple adder on 0111 plus 0011, with the carry values 1, 1, 1 annotated between the cells and 0 leaving the top">`)
  p.push(d42T(360, 26, 'four full-adder cells in a row — the carry is the only cell-to-cell wire', d42Ink, 13, 700))
  // carry-in c0
  p.push(d42W(44, 150, 100, 150, d42Ink))
  p.push(d42T(72, 139, 'c₀ = 0', d42Ink, 12, 700, 'middle', true))
  // the three inter-cell carry wires (all value 1 on this trace)
  const gaps: Array<[number, number]> = [[196, 236], [332, 372], [468, 504]]
  gaps.forEach(([a, b]) => {
    p.push(d42W(a, 150, b - 8, 150, d42Accent, 2))
    p.push(`<polygon points="${b - 13},145.5 ${b - 5},150 ${b - 13},154.5" fill="${d42Accent}"/>`)
    p.push(d42T((a + b) / 2, 139, '1', d42Accent, 12.5, 700, 'middle', true))
  })
  // carry-out c4
  p.push(d42W(600, 150, 652, 150, d42Accent, 2))
  p.push(`<polygon points="648,145.5 656,150 648,154.5" fill="${d42Accent}"/>`)
  p.push(d42T(628, 139, 'c₄ = 0', d42Accent, 12, 700, 'middle', true))
  // the cells
  cells.forEach((c) => {
    const cx = c.x + 48
    p.push(`<rect x="${c.x}" y="105" width="96" height="95" rx="6" fill="${d42Accent}" fill-opacity="0.07" stroke="${d42Ink}" stroke-width="1.6"/>`)
    p.push(d42T(cx, 126, c.label, d42Ink, 13, 700))
    p.push(d42T(cx, 150, c.add, d42Ink, 12))
    p.push(d42T(cx, 172, c.out, d42Ink, 11))
    p.push(d42W(cx, 105, cx, 78, d42Accent2))
    p.push(d42T(cx, 66, c.s, d42Accent2, 12.5, 700))
    p.push(d42W(cx - 26, 200, cx - 26, 214, d42Ink, 1.4))
    p.push(d42W(cx + 26, 200, cx + 26, 214, d42Ink, 1.4))
    p.push(d42T(cx - 26, 231, c.a, d42Ink, 11))
    p.push(d42T(cx + 26, 231, c.b, d42Ink, 11))
    p.push(d42T(cx, 256, c.w, d42Muted, 11))
  })
  p.push(d42T(360, 284, 'S₃S₂S₁S₀ = 1010 — the chain computes 0111 + 0011 = 1010', d42Ink, 12.5, 700))
  p.push('</svg>')
  return p.join('')
}

/** Body Figure 3 — the borrow cascade of 0110 − 0011 as a vertical chain. */
export function dld42BorrowSvg(): string {
  const cells = [
    { y: 60, label: 'FS₃', head: '(x₃, y₃, z)', vals: '(0, 0, 0)', x: 'x₃ = 0', yv: 'y₃ = 0', d: 'D₃ = 0' },
    { y: 160, label: 'FS₂', head: '(x₂, y₂, z)', vals: '(1, 0, 1)', x: 'x₂ = 1', yv: 'y₂ = 0', d: 'D₂ = 0' },
    { y: 260, label: 'FS₁', head: '(x₁, y₁, z)', vals: '(1, 1, 1)', x: 'x₁ = 1', yv: 'y₁ = 1', d: 'D₁ = 1' },
    { y: 360, label: 'FS₀', head: '(x₀, y₀, z)', vals: '(0, 1, 0)', x: 'x₀ = 0', yv: 'y₀ = 1', d: 'D₀ = 1' },
  ]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 640 520" role="img" aria-label="Four full-subtractor cells stacked as the borrow cascade of 0110 minus 0011, the borrow rippling upward with values 1, 1, 0">`)
  p.push(d42T(320, 26, '0110 − 0011 — the borrow cascades upward, column by column', d42Ink, 13, 700))
  cells.forEach((c) => {
    p.push(`<rect x="200" y="${c.y}" width="150" height="80" rx="6" fill="${d42Warn}" fill-opacity="0.08" stroke="${d42Ink}" stroke-width="1.6"/>`)
    p.push(d42T(275, c.y + 24, c.label, d42Ink, 13, 700))
    p.push(d42T(275, c.y + 44, c.head + '  →', d42Muted, 10.5))
    p.push(d42T(275, c.y + 62, c.vals, d42Ink, 12.5, 700))
    p.push(d42W(150, c.y + 30, 200, c.y + 30, d42Ink))
    p.push(d42T(142, c.y + 34, c.x, d42Ink, 11.5, 400, 'end'))
    p.push(d42W(150, c.y + 60, 200, c.y + 60, d42Ink))
    p.push(d42T(142, c.y + 64, c.yv, d42Ink, 11.5, 400, 'end'))
    p.push(d42W(350, c.y + 45, 410, c.y + 45, d42Warn, 1.8))
    p.push(`<polygon points="410,${c.y + 41} 418,${c.y + 45} 410,${c.y + 49}" fill="${d42Warn}"/>`)
    p.push(d42T(424, c.y + 49, c.d, d42Ink, 12, 700, 'start'))
  })
  // the borrow chain, bottom to top
  const chain: Array<[number, number, string]> = [[358, 344, '1'], [258, 244, '1'], [158, 144, '0']]
  chain.forEach(([from, to, v]) => {
    p.push(d42W(275, from, 275, to + 4, d42Warn, 2))
    p.push(`<polygon points="271,${to + 7} 279,${to + 7} 275,${to + 1}" fill="${d42Warn}"/>`)
    p.push(d42T(286, (from + to) / 2 + 3, v, d42Warn, 12.5, 700, 'start', true))
  })
  // borrow-out at the top, borrow-in at the bottom
  p.push(d42W(275, 58, 275, 36, d42Warn, 2))
  p.push(`<polygon points="271,39 279,39 275,33" fill="${d42Warn}"/>`)
  p.push(d42T(287, 48, 'borrow-out = 0', d42Warn, 12, 700, 'start', true))
  p.push(d42W(275, 476, 275, 444, d42Warn, 2))
  p.push(`<polygon points="271,447 279,447 275,441" fill="${d42Warn}"/>`)
  p.push(d42T(287, 468, 'borrow-in = 0', d42Warn, 12, 700, 'start', true))
  p.push(d42T(320, 506, 'D₃D₂D₁D₀ = 0011 — 6 − 3 = 3 with borrow-out 0', d42Ink, 12.5, 700))
  p.push('</svg>')
  return p.join('')
}

/** Solution figure — the half adder's four rows beside their arithmetic. */
export function dld42HaGridSvg(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 560 250" role="img" aria-label="Half adder truth table grid showing the sum and carry outputs as the two bits of x plus y">`)
  p.push(d42T(280, 28, "the half adder's four rows — S and C are the two bits of x + y", d42Ink, 13, 700))
  p.push(`<rect x="40" y="48" width="480" height="32" fill="${d42Accent}" fill-opacity="0.1"/>`)
  p.push(`<rect x="40" y="176" width="480" height="32" fill="${d42Success}" fill-opacity="0.1"/>`)
  for (const x of [90, 130, 270, 390]) p.push(d42W(x, 48, x, 208, d42Muted, 1))
  for (const y of [80, 112, 144, 176]) p.push(d42W(40, y, 520, y, d42Muted, 1))
  p.push(`<rect x="40" y="48" width="480" height="160" fill="none" stroke="${d42Ink}" stroke-width="1.6"/>`)
  p.push(d42T(70, 69, 'x', d42Ink, 12, 700))
  p.push(d42T(110, 69, 'y', d42Ink, 12, 700))
  p.push(d42T(200, 69, 'x + y (two bits)', d42Ink, 12, 700))
  p.push(d42T(330, 69, 'S = x ⊕ y', d42Ink, 12, 700))
  p.push(d42T(470, 69, 'C = x · y', d42Ink, 12, 700))
  const rows = [
    ['0', '0', '00', '0', '0'],
    ['0', '1', '01', '1', '0'],
    ['1', '0', '01', '1', '0'],
    ['1', '1', '10', '0', '1'],
  ]
  rows.forEach((r, i) => {
    const by = 101 + i * 32
    const bold = i === 3
    p.push(d42T(70, by, r[0], d42Ink, 12.5, bold ? 700 : 400))
    p.push(d42T(110, by, r[1], d42Ink, 12.5, bold ? 700 : 400))
    p.push(d42T(200, by, r[2], d42Ink, 12.5, bold ? 700 : 400))
    p.push(d42T(330, by, r[3], d42Accent2, 12.5, 700))
    p.push(d42T(470, by, r[4], i === 3 ? d42Success : d42Ink, 12.5, 700))
  })
  p.push(d42T(280, 234, 'only x = y = 1 writes the two-bit result 10 — the one row where the carry fires', d42Muted, 11.5))
  p.push('</svg>')
  return p.join('')
}

/** Solution figure — the three panels of 2's-complement subtraction. */
export function dld42TwosCompSvg(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 720 260" role="img" aria-label="Three panels of 2's complement subtraction: complement 0011 to 1101, add to 0111 giving 1 0100, then discard the carry worth 16 to leave 0100 equals 4">`)
  p.push(d42T(360, 26, 'subtracting by adding: 7 − 3 on the 4-bit chain', d42Ink, 13, 700))
  p.push(`<rect x="16" y="44" width="230" height="198" rx="8" fill="${d42Accent}" fill-opacity="0.05" stroke="${d42Muted}" stroke-width="1.2"/>`)
  p.push(`<rect x="258" y="44" width="200" height="198" rx="8" fill="${d42Accent}" fill-opacity="0.05" stroke="${d42Muted}" stroke-width="1.2"/>`)
  p.push(`<rect x="470" y="44" width="234" height="198" rx="8" fill="${d42Accent}" fill-opacity="0.05" stroke="${d42Muted}" stroke-width="1.2"/>`)
  // panel 1: complement
  p.push(d42T(131, 68, 'step 1 · complement', d42Ink, 12, 700))
  p.push(d42T(120, 102, '0011', d42Ink, 15, 700))
  p.push(d42T(120, 120, '(the subtrahend 3)', d42Muted, 10.5))
  p.push(d42W(120, 132, 120, 146, d42Muted, 1.4))
  p.push(`<polygon points="116,143 124,143 120,150" fill="${d42Muted}"/>`)
  p.push(d42T(146, 142, 'invert each bit', d42Muted, 10.5, 400, 'start'))
  p.push(d42T(120, 172, '1100', d42Ink, 15, 700))
  p.push(d42T(120, 190, "(1's complement)", d42Muted, 10.5))
  p.push(d42W(120, 200, 120, 214, d42Muted, 1.4))
  p.push(`<polygon points="116,211 124,211 120,218" fill="${d42Muted}"/>`)
  p.push(d42T(146, 210, '+ 1', d42Accent, 11.5, 700, 'start'))
  p.push(d42T(120, 230, '1101', d42Accent, 15, 700))
  p.push(d42T(168, 230, "2's complement", d42Muted, 10.5))
  // panel 2: add
  p.push(d42T(358, 68, 'step 2 · add', d42Ink, 12, 700))
  p.push(d42T(400, 104, '0111', d42Ink, 15, 700, 'end'))
  p.push(d42T(358, 126, '(the minuend 7)', d42Muted, 10.5))
  p.push(d42T(322, 146, '+', d42Ink, 13, 700))
  p.push(d42T(400, 146, '1101', d42Accent, 15, 700, 'end'))
  p.push(d42W(330, 156, 400, 156, d42Ink, 1.6))
  p.push(d42T(338, 184, '1', d42Danger, 15, 700))
  p.push(d42T(400, 184, '0100', d42Ink, 15, 700, 'end'))
  p.push(d42T(358, 206, 'the raw five-bit sum', d42Muted, 10.5))
  p.push(d42T(358, 228, '7 + 13 = 16 + 4', d42Ink, 11.5, 700))
  // panel 3: discard
  p.push(d42T(587, 68, 'step 3 · discard the carry', d42Ink, 12, 700))
  p.push(`<rect x="529" y="102" width="24" height="26" rx="4" fill="none" stroke="${d42Danger}" stroke-width="1.4" stroke-dasharray="4 3"/>`)
  p.push(d42T(541, 121, '1', d42Danger, 16, 700))
  p.push(d42T(600, 121, '0100', d42Ink, 16, 700))
  p.push(d42W(553, 138, 553, 150, d42Muted, 1.4))
  p.push(`<polygon points="549,147 557,147 553,154" fill="${d42Muted}"/>`)
  p.push(d42T(571, 148, 'drop the 16', d42Muted, 10.5, 400, 'start'))
  p.push(d42T(587, 182, '0100 = 4', d42Success, 15, 700))
  p.push(d42T(587, 210, '= 7 − 3', d42Ink, 13, 700))
  p.push(d42T(587, 232, "the engine's pinned identity", d42Muted, 10.5))
  p.push('</svg>')
  return p.join('')
}

/** Solution figure — the gate census of the two full-adder forms. */
export function dld42CensusSvg(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 640 300" role="img" aria-label="Bar chart of the gate census: the XOR form spends 2 XOR, 2 AND and 1 OR gates against the SOP form's 7 AND and 2 OR gates">`)
  p.push(d42T(320, 20, 'the same eight rows, two price tags — 5 gates vs 9', d42Ink, 13, 700))
  p.push(`<rect x="150" y="30" width="12" height="12" fill="${d42Accent}" fill-opacity="0.18" stroke="${d42Accent}" stroke-width="1.4"/>`)
  p.push(d42T(168, 40, 'XOR form: 2 XOR + 2 AND + 1 OR = 5 gates', d42Ink, 11.5, 400, 'start'))
  p.push(`<rect x="150" y="48" width="12" height="12" fill="${d42Warn}" fill-opacity="0.18" stroke="${d42Warn}" stroke-width="1.4"/>`)
  p.push(d42T(168, 58, 'SOP form: 7 AND + 2 OR = 9 gates', d42Ink, 11.5, 400, 'start'))
  const rows: Array<{ label: string; cy: number; xorCount: number; sopCount: number }> = [
    { label: 'XOR gates', cy: 116, xorCount: 2, sopCount: 0 },
    { label: 'AND gates', cy: 172, xorCount: 2, sopCount: 7 },
    { label: 'OR gates', cy: 228, xorCount: 1, sopCount: 2 },
  ]
  rows.forEach((r) => {
    p.push(d42T(170, r.cy + 4, r.label, d42Ink, 12, 400, 'end'))
    p.push(`<rect x="180" y="${r.cy - 23}" width="${r.xorCount * 38}" height="20" fill="${d42Accent}" fill-opacity="0.18" stroke="${d42Accent}" stroke-width="1.4"/>`)
    p.push(d42T(180 + r.xorCount * 38 + 14, r.cy - 8, String(r.xorCount), d42Accent, 12, 700, 'start', true))
    if (r.sopCount > 0) {
      p.push(`<rect x="180" y="${r.cy + 3}" width="${r.sopCount * 38}" height="20" fill="${d42Warn}" fill-opacity="0.18" stroke="${d42Warn}" stroke-width="1.4"/>`)
      p.push(d42T(180 + r.sopCount * 38 + 14, r.cy + 18, String(r.sopCount), d42Warn, 12, 700, 'start', true))
    } else {
      p.push(d42T(196, r.cy + 18, 'SOP: none', d42Muted, 11, 400, 'start', true))
    }
  })
  p.push(d42T(320, 268, 'the SOP form pays 4×3-input AND for S = Σ(1,2,4,7)', d42Muted, 11.5))
  p.push(d42T(320, 286, 'and 3×3-input AND for C = Σ(3,5,6,7) — plus the two ORs', d42Muted, 11.5))
  p.push('</svg>')
  return p.join('')
}

/* =====================================================================
 * LESSON BLOCKS — FIRST THIRD
 * ===================================================================== */

export const blocks42a: Block[] = [
  {
    kind: 'heading',
    text: 'The First Circuits That Compute',
  },
  {
    kind: 'para',
    text: "Lesson 4.1 made design into a step-by-step recipe: say the problem in words, count the inputs and the outputs, assign symbols, derive the truth table, simplify every output, and only then draw the diagram. Its practice circuits were a voter and a guard. Useful — but nobody would call them arithmetic. This lesson points the same six-step machinery at the oldest computing job of all: addition. Think of two toy boxes of counting blocks. Pour one box into the other. The total is the answer. The result is a family of small circuits — the **half adder**, the **full adder**, the **ripple carry adder**, and their subtractor mirrors — that genuinely compute. In the strict sense, the bit patterns on their outputs are the binary digits of an arithmetic answer. Everything here remains **combinational**: no clocks, no feedback, no memory. Just truth tables and gates. Exactly the equipment that chapter 2 and chapter 3 issued to us.",
  },
  {
    kind: 'para',
    text: "One structural novelty deserves the stage before any circuit does: a design may have several outputs. The voter of 4.1 had a single output line. So its truth table carried a single result column. An adder cannot live with one column. Why? Because binary addition overflows a single bit: adding two bits can produce the two-bit answer $10$. One little box cannot hold it; you need two. The discipline that survives the generalization is simple, and worth stating precisely. Every output gets its own column in the same truth table. Every column is simplified as its own Boolean function. All the resulting expressions are drawn together in one shared diagram. The half adder will carry two output columns, the full adder two. And the 4-bit parallel adder we build toward carries nine inputs — eight operand bits plus the incoming carry — and five outputs: four sum bits and the final carry. The truth table grows wide; it never grows dishonest.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The same bits, read two ways',
    text: "A wire inside an adder lives a double life. Physically it carries a Boolean value — a 0 or a 1 that logic gates consume. Arithmetically it is a digit with a weight. The S output of the cell in column i is worth $2^i$. The carry out of that column is worth $2^{i+1}$. The engine that pinned this lesson's tables checked both readings at once. Every row of the full adder's table was verified as Boolean algebra and, separately, as the exact arithmetic of $x + y + z$ — a count check on all eight rows. Nothing in the gates knows any arithmetic. The arithmetic is a property of how we wire and read them. Hold both readings in view at once. It is the deepest habit of this chapter, and computer architecture later builds on it wholesale.",
  },
  {
    kind: 'para',
    text: "There is also a promissory note to cash. Lesson 4.1's analysis flagship was the function $F = (a'b + ab')(a + b)$, and the engine collapsed it to a single **exclusive-OR** — the gate that answers 1 when its two inputs disagree. It remarked that the circuit was 'a half adder's sum' and moved on. This lesson is where that remark becomes a design. This time we approach from the specification side: not 'here is a diagram, what does it do' but 'here is an arithmetic task, what is the diagram'. Analysis and design are the two directions of the same street. The adder is the canonical address on that street.",
  },
  {
    kind: 'heading',
    text: 'The Half Adder: Two Outputs From Four Rows',
  },
  {
    kind: 'para',
    text: "Take the verbal specification first, exactly as the design procedure demands: add two binary digits. Picture two light switches. Each one is off (0) or on (1). Now add them. There are four cases — $0 + 0 = 0$, $0 + 1 = 1$, $1 + 0 = 1$, and $1 + 1 = 10$. The first three results fit in a single bit; the fourth does not. So the specification itself forces the output count: two inputs, call them x and y, and two outputs — S for the **sum bit**, the low-order digit of the answer, and C for the **carry bit**, the high-order digit. No simplification trick can dodge this. The information content of 'the answer is 2' is one bit more than a single wire can hold. Assign the symbols, and the truth table writes itself down in four rows.",
  },
  {
    kind: 'table',
    caption: "The half adder's truth table: the S column [0, 1, 1, 0] and the C column [0, 0, 0, 1], engine-pinned. Every row is the arithmetic x + y written as the two bits C S.",
    head: ['x', 'y', 'S (sum bit)', 'C (carry bit)'],
    rows: [
      ['0', '0', '0', '0'],
      ['0', '1', '1', '0'],
      ['1', '0', '1', '0'],
      ['1', '1', '0', '1'],
    ],
  },
  {
    kind: 'para',
    text: "Now read the two output columns as Boolean functions, one at a time. The S column is 1 exactly on the rows where precisely one input is 1 — the signature of the exclusive-OR. Chapter 2 first built that pattern as $x'y + xy'$ and then compressed it to a single gate. The C column is 1 exactly when both inputs are 1 — the plain AND. In the Σ-language of lesson 2.3, $S = \\Sigma(1, 2)$ and $C = \\Sigma(3)$ on the two-variable minterm numbering. The maps of lesson 3.1 confirm the prices. S's two 1s sit on a diagonal, adjacent to nothing, so nothing simplifies. C's single 1 sits alone in its cell. The half adder is the rare circuit whose minimal form you can read off without lifting a pencil.",
  },
  {
    kind: 'equation',
    latex: "S = x \\oplus y = x'y + xy', \\qquad C = x \\cdot y",
    note: "The half adder: one XOR gate, one AND gate — two gates for two outputs. Whenever the parts bin stocks only NANDs, the XOR is available as the 4-NAND construction of lesson 2.4.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Design the half adder from its verbal specification.',
    steps: [
      "Take the specification — add the bits x and y — and count. Two inputs. And an answer that can reach the value 2, so two outputs: S and C.",
      "So list the four rows: (0, 0) gives S = 0, C = 0; (0, 1) gives S = 1, C = 0; (1, 0) gives S = 1, C = 0; (1, 1) gives S = 0, C = 1 — the pinned columns [0, 1, 1, 0] and [0, 0, 0, 1].",
      "Now read each column separately: S fires on exactly one 1 among the inputs — $S = x \\oplus y$; C fires only when both inputs are 1 — $C = xy$.",
      "Check the arithmetic row by row: the two output bits read as the binary numbers 00, 01, 01 and 10. That is 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and 1 + 1 = 2 — high bit first, every single time.",
      "Hence the diagram is one XOR and one AND fed in parallel from the same two wires — the smallest circuit in this book that computes a number.",
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'half adder', def: "A combinational circuit — just gates, no memory — that adds two bits x and y. It reports the two-bit result through the outputs S = x ⊕ y and C = xy." },
      { term: 'sum bit', def: 'The low-order digit of an adding circuit\u2019s answer — for the half adder, the XOR of the two inputs.' },
      { term: 'carry bit', def: 'The high-order digit of an adding circuit\u2019s answer, handed to the next-higher column — for the half adder, the AND of the two inputs.' },
      { term: 'two-output discipline', def: 'The rule for a circuit with several outputs: one truth-table column per output. Each column is simplified as its own function, and all are drawn in one shared diagram.' },
      { term: 'full adder', def: 'The combinational circuit that adds three bits — the operands x and y plus the incoming carry z. It produces S = x ⊕ y ⊕ z and C = xy + xz + yz.' },
      { term: 'gate census', def: 'The counted bill of gates an implementation spends, compared across implementations of the same table — the designer\u2019s honest price tag. Count it, and you know which circuit is cheaper.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why "half"?',
    text: "The name is bookkeeping, not an insult. A half adder is a complete, correct circuit for its two-input job. What it lacks is the third input — the carry arriving from the next-lower column. And that lack is exactly what disqualifies it from serving inside a multi-column addition. The 'half' is settled in the very next section: two half adders, wired with a single OR gate, make one full adder. The naming pattern repeats across digital design — half subtractor and full subtractor follow the same arithmetic. Read each 'half' as 'missing the incoming link of the chain'.",
  },
  {
    kind: 'para',
    text: "Notice, too, what the two forms of the half adder say about the theory we already own. The sum-of-products form $S = x'y + xy'$ is a two-level circuit — an AND plane feeding an OR plane. Lesson 3.3's law manufactures its NAND–NAND twin, gate for gate. The XOR form is multilevel: the exclusive-OR gate is itself a small network — the four NANDs of lesson 2.4 — and it beats the flat form on both gate count and wiring. Chapter 3 promised minimality within two levels. The adder is the first place where leaving two levels pays. Lesson 4.4 will raise multilevel design to a discipline of its own. Arithmetic, it turns out, is where the flat theory meets its honest limits.",
  },
  {
    kind: 'formula',
    name: 'Half adder',
    latex: "S = x \\oplus y, \\quad C = x\\,y",
    note: "Two inputs, two outputs: the XOR is the sum, the AND is the carry. With NAND stock only, lesson 2.4's four-NAND XOR builds S. One more NAND makes C from the same two wires.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two columns, two functions — do not merge them',
    text: "The classic beginner error treats S and C as one answer written sideways, and then 'simplifies' them together. They are independent functions. They share inputs and nothing else: S = [0, 1, 1, 0] against C = [0, 0, 0, 1] — in agreement on exactly one row of four. Each column gets its own map, its own equation and its own gate group. The second classic error writes S = x + y with an OR gate. On x = y = 1 the OR answers 1, but the arithmetic answers 10 — the OR loses the very carry the AND is busy producing. The two gates together are not redundant. They are the two halves of the number.",
  },
  {
    kind: 'heading',
    text: 'The Full Adder: Two Forms of One Carry',
  },
  {
    kind: 'para',
    text: "A single column of a real addition never stands alone. Column i of an n-bit sum must add three bits: its own operand bits $a_i$ and $b_i$, plus the carry produced by column $i - 1$. It is like sharing candy between columns: one column may owe the next, and the debt must be paid before that next column can finish. The half adder has no socket for that third bit. And wiring two half adders side by side will not create one — a genuine three-input circuit is needed. So the specification grows: inputs x, y and z (z for the incoming carry), outputs S and C as before. The arithmetic now ranges from $0 + 0 + 0 = 0$ up to $1 + 1 + 1 = 11$ — every value from 0 to 3. The two output digits C and S spell that value in binary. Eight input rows, one per combination, and the table fills itself by arithmetic.",
  },
  {
    kind: 'table',
    caption: "The full adder's eight rows, engine-verified twice over — once as Boolean columns, once as the exact arithmetic of x + y + z (a count check on every row): S = [0, 1, 1, 0, 1, 0, 0, 1], C = [0, 0, 0, 1, 0, 1, 1, 1].",
    head: ['x', 'y', 'z (carry-in)', 'S (sum)', 'C (carry-out)'],
    rows: [
      ['0', '0', '0', '0', '0'],
      ['0', '0', '1', '1', '0'],
      ['0', '1', '0', '1', '0'],
      ['0', '1', '1', '0', '1'],
      ['1', '0', '0', '1', '0'],
      ['1', '0', '1', '0', '1'],
      ['1', '1', '0', '0', '1'],
      ['1', '1', '1', '1', '1'],
    ],
  },
  {
    kind: 'para',
    text: "Read the columns with 2.3's minterm lists in hand. The S column is 1 exactly where an odd number of inputs is 1 — the rows 001, 010, 100 and 111, which is $S = \\Sigma(1, 2, 4, 7)$ on the three-variable numbering. That is the parity pattern — the exclusive-OR of all three inputs. The C column is 1 exactly where two or more inputs are 1 — $C = \\Sigma(3, 5, 6, 7)$. That is the majority pattern: most of the inputs win. And majority should ring a bell from two sections away in this chapter. 4.1's design flagship was the voter $M = ab + ac + bc = \\Sigma(3, 5, 6, 7)$, engine-verified there on all eight rows. The full adder's carry is that same voter wearing arithmetic clothes: any two of the three inputs carry the vote.",
  },
  {
    kind: 'equation',
    latex: "S = x \\oplus y \\oplus z = \\Sigma(1,2,4,7), \\qquad C = xy + xz + yz = \\Sigma(3,5,6,7)",
    note: "The full adder's pinned pair. S is the odd-count pattern that lesson 4.5 will claim for the parity family. C is the majority vote — lesson 4.1's voter on the wires (x, y, z).",
  },
  {
    kind: 'para',
    text: "The maps of 3.1 and 3.2 price both readings. On S's map the four 1s stand at a checkerboard's spacing: $m_1$ touches none of $m_2$, $m_4$ or $m_7$, and likewise all around. No two are adjacent, no group forms, and S keeps all four of its three-literal minterms in any two-level form. Lesson 4.5 will return to this very pattern as the odd function. It is the same odd-versus-even head-count that lesson 1.5's parity bit kept over data words, now doing addition. On C's map the four 1s close three overlapping pairs — $m_3$ with $m_7$ across the constant x, $m_5$ with $m_7$ across y, $m_6$ with $m_7$ across z — reading $C = xy + xz + yz$ at six literals. That is exactly the voter's factored price, which 4.1's engine measured as a halving from the Σ-list's twelve literals. One table, two map personalities: a column that refuses to simplify, and a column that simplifies halfway. The circuit's best implementation comes from respecting both.",
  },
  {
    kind: 'para',
    text: "There is a second, factored way to write the carry, and it is the one hardware prefers. Instead of the voter's three symmetric products, collect the terms that mention z and write $C = xy + z(x \\oplus y)$. Read it as a sentence. The column carries if both operand bits are 1 — that product needs no help from anyone. Or it carries if the incoming carry z meets operands that disagree. Disagreeing operands sum to 1, and $1 + 1 = 10$ makes a carry. The identity between the two dresses is pure chapter-2 algebra. It is worth one derivation block of its own, and the engine has certified it row by row on all eight rows.",
  },
  {
    kind: 'derivation',
    title: 'One carry, two dresses',
    statement: "Show that the voter form and the factored form of the full adder's carry are the same function: $xy + z(x \\oplus y) = xy + xz + yz$.",
    steps: [
      {
        label: 'Expand the XOR',
        formula: "z(x \\oplus y) = z(x'y + xy') = x'yz + xy'z",
        explanation: "Swap in the sum-of-products shape of the exclusive-OR from chapter 2, then spread z across both minterm-shaped products.",
      },
      {
        label: 'Absorb the x-pair',
        formula: "xy + x'yz = xy + yz",
        explanation: "The absorption law $A + A'B = A + B$ of chapter 2, with A = xy and B = yz. A product already covered needs no help from its complemented cousin.",
      },
      {
        label: 'Absorb the y-pair',
        formula: "xy + xy'z = xy + xz",
        explanation: "The same law, with the roles of x and y exchanged. The second complemented product also collapses into a two-literal term.",
      },
      {
        label: 'Collect',
        formula: "xy + yz + xz",
        explanation: "Both survivors are two-literal terms. Together with the untouched xy they are exactly the voter form, term for term.",
      },
    ],
    result: "$C = xy + z(x \\oplus y) = xy + xz + yz$ — one function in two dresses, agreeing on all eight rows (engine-checked); the factored dress is the wiring the next construction wears.",
  },
  {
    kind: 'para',
    text: "The factored form is more than algebra — it is a wiring instruction. Split it at the parentheses. A first circuit computes $S_1 = x \\oplus y$ and $C_1 = xy$, which is a half adder verbatim. A second circuit computes $S = S_1 \\oplus z$ and $C_2 = S_1 \\cdot z$ — a second half adder, taking the first one's sum and the incoming carry. And one OR gate finishes the job with $C = C_1 + C_2$. Two half adders and an OR gate: the 'half' of the half adder is paid off, and the name 'full adder' is earned. The engine has verified the whole five-signal chain — $S_1$, $C_1$, $S$, $C_2$, $C$ — on all eight input rows. Figure 1 draws the construction with every interior signal labelled on a real input row.",
  },
  {
    kind: 'figure',
    caption: "Figure 1. The full adder as two half adders and one OR gate, evaluated on the input row x = 1, y = 1, z = 1. HA₁ produces S₁ = 0 and C₁ = 1. HA₂ produces S = 1 and C₂ = 0. The OR gate melds C₁ + C₂ = 1 — the table's row 111, where the whole carry is the generated C₁.",
    svg: dld42FaTwoHaSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Evaluate the two-half-adder construction on the row x = 1, y = 1, z = 1.',
    steps: [
      "Take HA₁ on the operands: $S_1 = x \\oplus y = 1 \\oplus 1 = 0$ and $C_1 = x \\cdot y = 1$. The operands agree, so their sum bit is 0 — and they generate a carry on their own.",
      "Now HA₂ on the half-sum and the carry: $S = S_1 \\oplus z = 0 \\oplus 1 = 1$ and $C_2 = S_1 \\cdot z = 0 \\cdot 1 = 0$. The incoming carry meets a settled 0, so it lands in the sum and generates nothing.",
      "Check the OR: $C = C_1 + C_2 = 1 + 0 = 1$. On this row the entire carry is the generated $C_1$.",
      "Hence the chain answers S = 1, C = 1 on the inputs (1, 1, 1), and the arithmetic agrees: $1 + 1 + 1 = 11$ in binary — sum digit 1, carry digit 1, the table's bottom row.",
    ],
  },
  {
    kind: 'para',
    text: "Count the hardware, because the two implementations of the same eight-row table price very differently. The two-half-adder form spends two exclusive-OR gates, two AND gates and one OR gate — five gates in all, with the signal $S_1$ shared. HA₁'s sum output feeds both HA₂'s input and the $C_2$ product. That sharing is where the savings live. The two-level SOP form that 3.3's law would ship spends nine: S's four minterms $\\Sigma(1, 2, 4, 7)$ need four 3-input AND gates into one 4-input OR, and C's $\\Sigma(3, 5, 6, 7)$ needs three 3-input AND gates into one 3-input OR. Nothing is wrong with either circuit — both match the table on all eight rows. But the **gate census** is the census: five beats nine. And the beating is done by a multilevel trick, the shared XOR, that no two-level law can express.",
  },
  {
    kind: 'table',
    caption: "Two implementations of the full adder's table, censused: the multilevel XOR form shares S₁ and spends 5 gates; the two-level SOP form honors 3.3's law and spends 9.",
    head: ['Implementation', 'Sum circuit S', 'Carry circuit C', 'Census'],
    rows: [
      ['XOR form — two half adders + one OR', '$S_1 = x \\oplus y$ shared; $S = S_1 \\oplus z$', '$C_1 = xy$; $C_2 = S_1 z$; $C = C_1 + C_2$', '2 XOR + 2 AND + 1 OR = 5 gates'],
      ['SOP form — two-level, per 3.3', '$\\Sigma(1,2,4,7)$: 4×3-input AND + 1×4-input OR', '$\\Sigma(3,5,6,7)$: 3×3-input AND + 1×3-input OR', '7 AND + 2 OR = 9 gates'],
    ],
  },
  {
    kind: 'para',
    text: "One cell adds one column. Numbers have many columns. So the next question is mechanical: how do the cells cooperate? The answer is the simplest possible contract. Like teammates standing in a line: each one passes exactly one note to the next, and that is the whole conversation. The carry-out of each cell becomes the carry-in of the cell one weight higher. Nothing else crosses between cells. That single wire per boundary is the whole interconnect, and it gives the architecture its name: the carry ripples from column to column. How fast it ripples, and why that speed is the honest price of the simplicity — that is the subject of the next section.",
  },
]

// ==================== seat 42 — part-dld42-b.ts ====================

/* =====================================================================
 * SEAT 4.2 — ADDERS AND SUBTRACTORS (CS RUN 24)
 * Part B: the MIDDLE THIRD — the 4-bit ripple flagship with its delay
 * derivation, the subtractor family with the borrow cascade, and the
 * opening of the 2's-complement reading.
 * ===================================================================== */

export const blocks42b: Block[] = [
  {
    kind: 'heading',
    text: 'The Ripple Flagship: Four Cells, One Number',
  },
  {
    kind: 'para',
    text: "Wire four full adders in a row and you can add two 4-bit numbers. Picture four friends in a line, passing one small box from hand to hand. A friend cannot pass the box before receiving it. That is exactly how the carry will travel. Cell i receives the operand bits $a_i$ and $b_i$ plus the carry $c_i$ from the cell of the next lower weight. It produces the sum bit $S_i$ and the carry $c_{i+1}$ for the cell of the next higher weight. The only wires that cross cell boundaries are these carries — three of them inside a 4-bit chain, plus the carry-in $c_0$ entering at the bottom and the carry-out $c_4$ leaving at the top. The operand bits all arrive at once. That is why the architecture is called a **parallel adder**; the answer's digits all leave at once too. But honest advertising would print the second name at the same font size: ripple carry adder. Why? Because the one quantity no cell can compute alone — the chain's carry — must travel through every cell between its birth and the top.",
  },
  {
    kind: 'para',
    text: "Fix the witness numbers now; the engine has pinned every row. Add $a = 0111$ (that is 7) to $b = 0011$ (that is 3) on a 4-bit chain with $c_0 = 0$. Column by column: bit 0 adds (1, 1, 0); bit 1 adds (1, 1, 1); bit 2 adds (1, 0, 1); bit 3 adds (0, 0, 1). Expected answer: $1010$, which is 10, with no carry escaping past the top. Figure 2 shows the four cells with their input rows and outputs. The carry wires — 1, then 1, then 1 again, then 0 out — are the entire story of the machine's patience.",
  },
  {
    kind: 'figure',
    caption: "Figure 2. The 4-bit ripple adder computing 0111 + 0011. Each cell shows its column's inputs (aᵢ, bᵢ, carry-in) and its outputs. The carry values 1, 1, 1 ripple rightward cell by cell; the final carry-out is 0; and the sum reads S₃S₂S₁S₀ = 1010.",
    svg: dld42RippleSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Run 0111 + 0011 through the four-cell ripple, column by column.',
    steps: [
      "Take bit 0, weight 1: the row is $(a_0, b_0, c_0) = (1, 1, 0)$, and $1 + 1 + 0 = 2 = 10_2$ — so $S_0 = 0$ and the carry $c_1 = 1$ leaves the cell.",
      "So bit 1, weight 2, receives it: $(1, 1, 1)$ adds to $3 = 11_2$ — $S_1 = 1$, and $c_2 = 1$ again.",
      "Now bit 2, weight 4: $(1, 0, 1)$ adds to $2 = 10_2$ — $S_2 = 0$, and $c_3 = 1$ keeps rippling.",
      "Check bit 3, weight 8: $(0, 0, 1)$ adds to 1 — $S_3 = 1$, and $c_4 = 0$: the ripple dies at the top with nothing left to carry.",
      "Hence the chain answers $S_3S_2S_1S_0 = 1010$ with final carry-out 0 — $7 + 3 = 10$, engine-verified row by row. Notice: every cell after the first needed its predecessor's answer before it could even begin.",
    ],
  },
  {
    kind: 'table',
    caption: "The ripple trace of 0111 + 0011 as a table: each row is one cell's moment, and each carry-out is the next row's carry-in.",
    head: ['Column', 'Inputs (a, b, carry-in)', 'Sum bit', 'Carry-out', "The column's arithmetic"],
    rows: [
      ['bit 0 · weight 1', '(1, 1, 0)', 'S₀ = 0', 'c₁ = 1', '1 + 1 + 0 = 2 = 10₂'],
      ['bit 1 · weight 2', '(1, 1, 1)', 'S₁ = 1', 'c₂ = 1', '1 + 1 + 1 = 3 = 11₂'],
      ['bit 2 · weight 4', '(1, 0, 1)', 'S₂ = 0', 'c₃ = 1', '1 + 0 + 1 = 2 = 10₂'],
      ['bit 3 · weight 8', '(0, 0, 1)', 'S₃ = 1', 'c₄ = 0', '0 + 0 + 1 = 1'],
    ],
  },
  {
    kind: 'para',
    text: "Now the question every examiner asks about this circuit: what does the ripple cost in time? The unit is the **gate level** — one gate crossed, one level spent. Think of doorways in a hallway: every doorway you walk through costs one level. A path's level count is the honest structural delay, independent of any particular chip's speed. In the two-half-adder cell, look at what the incoming carry must cross. The operand-only signals settle first: $S_1 = a \\oplus b$ and $C_1 = ab$ depend on no carry, so they are ready before any ripple begins. When $c_i$ then arrives, it enters the product $C_2 = S_1 c_i$ — one AND. The result joins $C_1$ at the OR gate — one more level. Two gates per cell. Only the carry path matters for the chain's worst case, because it is the only path that repeats across cells.",
  },
  {
    kind: 'derivation',
    title: 'The honest price of rippling',
    statement: "Derive, structurally, the worst-case gate-level price of the carry-out of a 4-stage ripple adder built from two-half-adder cells — a derivation about the wiring, not a datasheet about any chip.",
    steps: [
      {
        label: 'Operand front end',
        formula: "S_1 = a \\oplus b, \\;\\; C_1 = ab",
        explanation: "Each cell's first half adder sees only its own operand bits. So these signals settle once, ahead of the ripple — they are not on the carry-in to carry-out path.",
      },
      {
        label: 'The carry crosses two gates',
        formula: "C_{\\text{out}} = C_1 + S_1 \\cdot c_{\\text{in}}",
        explanation: "The incoming carry passes one AND — forming the product with the already-settled S₁ — and then one OR, joining C₁. That is 2 gate levels per cell, on the worst path.",
      },
      {
        label: 'Chain four cells',
        formula: "c_4 \\;\\text{waits}\\; 4 \\times 2 = 8 \\;\\text{levels}",
        explanation: "The worst case is a carry born at bit 0 — the (1, 1, 0) row of our trace. It must exit at the top, paying 2 levels in each of the four cells it crosses.",
      },
      {
        label: 'The topmost sum waits longer still',
        formula: "S_3 = S_{1,3} \\oplus c_3",
        explanation: "The last sum bit XORs the settled half-sum with $c_3$. That carry has already paid $3 \\times 2$ levels inside the first three cells. So the top sum is the chain's last honest output.",
      },
    ],
    result: "A 4-stage ripple prices its worst-case carry-out at $4 \\times 2 = 8$ gate levels, and its topmost sum bit can wait on $3 \\times 2$ levels plus a final XOR — the structural price of carrying one bit at a time.",
  },
  {
    kind: 'para',
    text: "The number 8 deserves its box, but the shape of the argument deserves more: the price is linear in the width. The same derivation prices an n-cell chain at 2n levels — double the digits, double the wait — and linear waits do not scale to wide machines. The escape is the **carry look-ahead adder**, previewed in the NPTEL combinational lectures (L19) and priced fully in chapter 5 and in Computer Organization and Architecture. Observe that the factored form $C = C_1 + S_1 c_{\\text{in}}$ already names each cell's two contributions. $C_1$ generates a carry regardless of the neighbor. $S_1$ propagates an incoming carry. So compute all the carries at once from the operand pairs, instead of waiting for them to walk. The ripple adder remains the canonical trade: the fewest wires and the simplest control, bought with the slowest carry in the business.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE reflex: count levels, not nanoseconds',
    text: "Examinations ask this circuit's delay question in exactly one honest form — gate levels — and the ripple adder is the standard prop. Train three reflexes. First, only the carry path repeats across cells; the operand front end settles once. Second, per cell the carry crosses an AND and then an OR — 2 levels — so n cells price at 2n, and the pinned 4-bit case answers 8. Third, the slowest output is not the final carry but the top sum bit, which waits for the carry into the last cell and then pays its own XOR. A fourth reflex guards the wording: 'the propagation delay of which output' — read carefully, because $c_4$ and $S_3$ price differently. Combinational arithmetic is among the most-asked circuit skills in the GATE examination's Digital Logic section. This one derivation covers half of it.",
  },
  {
    kind: 'heading',
    text: 'Subtractors and the Borrow Cascade',
  },
  {
    kind: 'para',
    text: "Subtraction on paper is addition's mirror with one new move: the **borrow** — a column asking its higher neighbor for help. A column holding 0 cookies that must give away 1 turns to the richer neighbor above; 1 up there is worth 2 down here. Work column by column, lowest weight first. The **minuend** is the number you start from; the **subtrahend** is the number you take away. When the minuend bit cannot pay the subtrahend bit — 0 minus 1 — take 1 from the next-higher column, where it is worth 2. The debt travels upward as a signal, exactly as the carry did. So the design procedure produces a mirror family. The **half subtractor** has two inputs and two outputs — difference D and borrow B. The **full subtractor** adds the third input z, for the borrow arriving from the column below. Nothing about the procedure changes. Only the arithmetic inside the rows does, and the engine has pinned those rows too.",
  },
  {
    kind: 'table',
    caption: "The half subtractor's four rows, engine-pinned: D = [0, 1, 1, 0] — the same column as the half adder's S — and B = [0, 1, 0, 0], the borrow firing only on 0 − 1.",
    head: ['x (minuend)', 'y (subtrahend)', 'D (difference)', 'B (borrow)'],
    rows: [
      ['0', '0', '0', '0'],
      ['0', '1', '1', '1'],
      ['1', '0', '1', '0'],
      ['1', '1', '0', '0'],
    ],
  },
  {
    kind: 'para',
    text: "Read the columns. D is 1 exactly when the inputs disagree — $D = x \\oplus y$, the very same function as the half adder's sum. One logic, two meanings — and the gate neither knows nor cares. B is 1 exactly on the row x = 0, y = 1 — $B = x'y$. The borrow is the AND of 'the minuend is short' with 'the subtrahend demands'. The arithmetic checks out row by row through the identity $D = 2B + x - y$. On the borrowing row, $2 \\cdot 1 + 0 - 1 = 1 = D$. On every other row B = 0 and D is simply $x - y$. Notice how the two-output discipline carries the whole story: the pair (D, B) is a two-bit sentence — 'here is this column's answer, and here is what it owes its neighbor'.",
  },
  {
    kind: 'para',
    text: "The full subtractor adds the third input — z, the borrow already owed by the column below — and subtracts all three at once: $x - y - z$. The engine's eight rows are pinned, and they hide one identity and one difference. Each is worth its own headline. The identity: the D column is [0, 1, 1, 0, 1, 0, 0, 1] — bit for bit the full adder's S column. Why? Because $x - y - z$ leaves the same odd-count footprint on the low bit that $x + y + z$ does. The difference: the B column is [0, 1, 1, 1, 0, 0, 0, 1]. That is NOT the full adder's C column [0, 0, 0, 1, 0, 1, 1, 1] — the two output columns disagree on four of the eight rows: 001, 010, 101 and 110.",
  },
  {
    kind: 'table',
    caption: "The full subtractor's eight rows, engine-pinned. The D column repeats the full adder's S exactly; the B column [0, 1, 1, 1, 0, 0, 0, 1] is a different function from the carry column [0, 0, 0, 1, 0, 1, 1, 1] — compare rows 001, 010, 101 and 110.",
    head: ['x', 'y', 'z (borrow-in)', 'D (difference)', 'B (borrow-out)'],
    rows: [
      ['0', '0', '0', '0', '0'],
      ['0', '0', '1', '1', '1'],
      ['0', '1', '0', '1', '1'],
      ['0', '1', '1', '0', '1'],
      ['1', '0', '0', '1', '0'],
      ['1', '0', '1', '0', '0'],
      ['1', '1', '0', '0', '0'],
      ['1', '1', '1', '1', '1'],
    ],
  },
  {
    kind: 'para',
    text: "Algebra explains the difference precisely. The borrow simplifies to $B = x'y + x'z + yz$ — the voter's three pairs, with the minuend's complement standing in for the minuend in the two products that mention it. So B is exactly the carry formula evaluated with x complemented where x appears. The mismatch rows follow from that polarity. When x = 1, the carry counts x as a vote in favor of carrying. The borrow counts x = 1 as money in the bank — a vote against borrowing. The four rows where this shows are exactly 001 and 010, where the subtractor must borrow although the adder does not carry, and 101 and 110, where the adder carries but the subtractor, being rich in minuend, needs nothing. One complemented input, four flipped rows — that is the entire distance between the two circuits.",
  },
  {
    kind: 'equation',
    latex: "D = x \\oplus y \\oplus z = \\Sigma(1,2,4,7), \\qquad B = x'y + x'z + yz",
    note: "The full subtractor's pinned pair. The difference is the full adder's sum to the last bit. The borrow is the carry's algebra with the minuend complemented — a different function on four of eight rows.",
  },
  {
    kind: 'figure',
    caption: "Figure 3. The borrow cascade of 0110 − 0011 as a vertical chain of four full subtractors. The borrow-in is 0 at the bottom. The values 1 and 1 ripple upward through the first two cells, 0 through the third, and the borrow-out is 0 at the top. The difference reads D₃D₂D₁D₀ = 0011.",
    svg: dld42BorrowSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Run 0110 − 0011 through the full-subtractor cascade.',
    steps: [
      "Take bit 0, weight 1: $(x_0, y_0, z) = (0, 1, 0)$ — 0 cannot pay 1, so the column borrows: $D_0 = 1$ and a borrow of 1 goes up.",
      "So bit 1 receives the debt: $(1, 1, 1)$ — $1 - 1 - 1 = -1$, borrow again: $D_1 = 1$, and the borrow of 1 continues upward.",
      "Now bit 2: $(1, 0, 1)$ — $1 - 0 - 1 = 0$ exactly: $D_2 = 0$, the outgoing borrow is 0, and the cascade heals.",
      "Check bit 3: $(0, 0, 0)$ — nothing to subtract, nothing owed: $D_3 = 0$, final borrow-out 0.",
      "Hence $D_3D_2D_1D_0 = 0011$ with no outstanding debt — $6 - 3 = 3$, engine-pinned row by row. The borrow's upward walk mirrors the carry's exactly.",
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The borrow is not the carry',
    text: "Two slips account for most lost marks here. The first: 'the full subtractor is a full adder with relabelled ports' — false on four of eight rows. The D column matches S, but B does not match C. So a circuit built to carry will mis-borrow exactly on rows 001, 010, 101 and 110. The second slip is directional. In the cascade the borrow travels from lower weight to higher weight — upward in Figure 3, rightward in a horizontal drawing. That is the same direction as the carry, because both signals address the next-higher column. But they mean opposite things. A carry is value a column sends up because it cannot hold it. A borrow is value a column takes from above because it cannot pay. Same wire direction, opposite arithmetic sign — the double reading of one cascade.",
  },
  {
    kind: 'para',
    text: "There is a second, deeper way to subtract, and chapter 1 promised it. Lesson 1.3 established that subtraction can be replaced by addition of the complement — no borrows anywhere, at the price of one complementation. Now that a real adding machine exists, that promise becomes wiring. And it is the wiring real machines chose. The next section spends it.",
  },
  {
    kind: 'heading',
    text: 'Subtraction as Addition: The Adder-Subtractor',
  },
  {
    kind: 'para',
    text: "Fix the witness again: $7 - 3$ on 4-bit words. The subtrahend is 0011; its 4-bit **2's complement** is 1101 — engine-pinned, and derivable two ways that must agree. The procedural way: invert every bit, 0011 → 1100, then add 1, so $1100 + 1 = 1101$. The value way: a 4-bit word measures value mod $2^4 = 16$, and the complement of 3 is $16 - 3 = 13 = 1101$. Now add instead of subtracting: $0111 + 1101 = 7 + 13 = 16 + 4$. That is a five-bit raw sum whose leading bit is worth exactly 16. Think of a ride that holds exactly 16: one full lap brings you back to where you started, so a full 16 can be dropped. In mod-16 arithmetic that bit is discarded, leaving $0100 = 4 = 7 - 3$. The engine pins the identity complete: 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3. No borrow was ever computed. The cascade of Figure 3 and this addition are two machines for the same difference.",
  },
  {
    kind: 'example',
    title: 'Illustration 5. Compute 7 − 3 by complement addition on the 4-bit chain.',
    steps: [
      "Take the subtrahend 0011 and complement it: invert each bit to reach 1100, then add 1 to reach 1101 — the engine-pinned 2's complement, equivalently $16 - 3 = 13$.",
      "So feed the adder 0111 and 1101 instead of 0111 and 0011. The chain runs its ordinary ripple, exactly as in Figure 2.",
      "Now read the raw result: $7 + 13 = 16 + 4$, so the five wires carry 1 0100 — the sum string 0100 plus a carry-out 1 worth 16.",
      "Check the discard: mod-16 arithmetic drops the 16, and $0100 = 4$ remains.",
      "Hence the same four cells that answered 1010 for $7 + 3$ now answer 0100 for $7 - 3$ — one machine, two operations, zero extra cells.",
    ],
  },
  {
    kind: 'para',
    text: "How does a machine switch between the two readings without rewiring? The **adder-subtractor** adds one XOR gate per bit and one wire. Each subtrahend bit $b_i$ passes through $b_i \\oplus M$ before reaching its cell, where M is the **mode line** — the switch that picks the job. One lever, two jobs — like a toy train's forward/reverse switch on the same loop of track. And M also feeds the chain's carry-in $c_0$. With M = 0, every XOR passes its bit through unchanged and $c_0 = 0$: the box adds. On our operands it produces the flagship trace 1010. With M = 1, every XOR inverts its bit — 0011 becomes 1100, the **1's complement** — and the $c_0 = 1$ supplies the increment. The chain effectively adds $0111 + 1100 + 1 = 0111 + 1101$, the pinned complement sum, and answers 0100. The XOR as a controlled inverter is lesson 4.5's territory — the engine pins the word-level law that any 4-bit word XOR 1111 is its own bitwise complement — and here it is doing arithmetic duty on the subtrahend bus.",
  },
  {
    kind: 'algorithm',
    title: "The adder-subtractor's mode switch",
    lines: [
      { code: 'M ← 0 for addition, 1 for subtraction', note: 'One line chooses the operation for the whole chain.' },
      { code: 'b*ᵢ ← bᵢ ⊕ M, for every column i', note: 'The controlled inverter: M = 0 passes bits through untouched; M = 1 complements them — 0011 becomes 1100.' },
      { code: 'c₀ ← M', note: 'The mode bit enters as the bottom carry, supplying the +1 that turns the 1\u2019s complement into the 2\u2019s complement: 1100 + 1 = 1101.' },
      { code: '(Sᵢ, cᵢ₊₁) ← FA(aᵢ, b*ᵢ, cᵢ)', note: 'The same four full-adder cells ripple exactly as in pure addition — nothing else changes.' },
      { code: 'answer ← S₃S₂S₁S₀; discard c₄', note: 'In subtract mode a c₄ of 1 is the discarded 16 of mod-16 arithmetic; in add mode it is overflow information for a wider story.' },
    ],
    note: 'On the pinned operands: M = 0 gives the ripple trace 0111 + 0011 = 1010; M = 1 gives 0111 + 1101 = 0100 (mod 16) — that is, 7 + 3 = 10 or 7 − 3 = 4 from one box.',
  },
]

// ==================== seat 42 — part-dld42-c.ts ====================

/* =====================================================================
 * SEAT 4.2 — ADDERS AND SUBTRACTORS (CS RUN 24)
 * Part C: the LAST THIRD — the COA bridge and the close, the recap
 * terms and formula cards, the quiz (key V-DLD42: [2, 4, 0, 3, 1])
 * and the exercises with their three solution figures.
 * ===================================================================== */

export const blocks42c: Block[] = [
  {
    kind: 'para',
    text: "Stallings frames exactly this reading one level up, in Computer Organization and Architecture. The ALU keeps one adder and manufactures subtraction as complement addition. One adder plus a bank of inverters is cheaper than an adder and a subtractor. The mode line M of our algorithm is the ancestor of the ALU's function-select lines. What the 4-bit box does not yet decide is signed arithmetic. When the minuend is smaller than the subtrahend, the same wiring still runs — the complement addition simply ends without the discardable carry. The answer stands there in 2's-complement dress, a negative number waiting for its sign story. That story — overflow, signed results, the flags a processor really tests — belongs to chapter 5's MSI view and to computer organization proper. The wiring itself is already finished here.",
  },
  {
    kind: 'para',
    text: "Step back and read the adder as the design procedure's canonical walkthrough, because it touches every motif of this book in one circuit. A verbal specification became a counted input and output list. The list became a two-output truth table. The columns became Σ-lists by 2.3's recipe. Maps from 3.1 priced the simplification. The voter of 4.1 reappeared as the carry. A multilevel construction beat the two-level law of 3.3 on gate census — 5 gates against 9 — and the saving compounded when four cells chained into a 4-bit machine of twenty XOR-form gates. Then the machine was measured: 8 gate levels of worst-case carry ripple, derived rather than asserted. And finally the machine was re-read as a subtractor without touching a single cell. Specification, table, algebra, minimization, census, delay, semantics — seven moves, one circuit.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One box, two operations — the seed of the ALU',
    text: "The adder-subtractor is the first circuit in this book whose behavior is selected by an input rather than fixed by the wiring. M = 0 adds. M = 1 subtracts. The same gates obey either command. That is the whole idea of an arithmetic logic unit, compressed to one bit of control: hardware that computes a family of functions, chosen by control lines. One remote button, same machine inside — M is that button. When chapter 5 and Computer Organization and Architecture widen the family — increment, negate, AND, OR, shift — the pattern stays: data paths fixed, meaning chosen. If you keep one conceptual image from this lesson, let it be Figure 2's four cells computing 1010 and then, with M flipped, computing 0100. Identical gates, opposite arithmetic.",
  },
  {
    kind: 'para',
    text: "The road ahead bends in four directions at once. Lesson 4.3 builds the multiplication machine on this very adder: shift-and-add multiplies by repeated addition — its pinned witness 0111 × 0011 = 00010101 runs on adder passes — and restoring division mirrors it with subtractions. Chapter 5 packages what we hand-built: the MSI 4-bit parallel adder as a single catalog part, the BCD adder that corrects the sum when decimal digits overflow (the BCD code of 1.6 meeting the carry of 4.2; NPTEL L21), the carry look-ahead adder that breaks the 2n-level barrier (L19), and the decoder–multiplexer–ROM family that will re-express combinational design itself. Computer Organization and Architecture receives the adder as the ALU's heart and asks the signed questions we deferred. And for the GATE examination this lesson is bankable. Adders, subtractors and their delays are the most-asked combinational skills on the digital logic syllabus. Every one of them traces back to a table in these sections.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'ripple carry adder', def: 'A parallel adder built from full-adder cells whose only inter-cell wires are the carries. Each carry must pass through every cell between its origin and the top.' },
      { term: 'gate level', def: 'One gate crossing on a signal\u2019s path; level counts give the structural delay. A 4-cell ripple prices its worst-case carry-out at 2 levels per cell — 8 in all.' },
      { term: 'half subtractor', def: 'The combinational circuit computing D = x ⊕ y and B = x′y — the difference and the borrow for x − y.' },
      { term: 'full subtractor', def: 'The combinational circuit computing D = x ⊕ y ⊕ z and B = x′y + x′z + yz for x − y − z. Here z is the borrow arriving from the next-lower column.' },
      { term: 'borrow', def: 'The upward-traveling signal meaning \u2018this column took 1 from its higher neighbor\u2019. It is worth 2 at the next weight, mirroring the carry\u2019s worth.' },
      { term: "2's-complement subtraction", def: 'Computing a − b as a + (2⁴ − b) on 4-bit words. Complement the subtrahend\u2019s bits, add 1 through the carry input, add, and discard the final carry.' },
      { term: 'adder-subtractor', def: 'A ripple adder with a mode line M. XOR gates conditionally complement the b inputs, and M feeds c₀ — so one chain serves both operations.' },
    ],
  },
  {
    kind: 'formula',
    name: 'Full adder sum',
    latex: "S = x \\oplus y \\oplus z = \\Sigma(1,2,4,7)",
    note: "Fires on an odd count of 1s — the parity pattern that lesson 4.5 develops. No two of its map 1s are adjacent, so no two-level form simplifies it.",
  },
  {
    kind: 'formula',
    name: 'Full adder carry — both forms',
    latex: "C = xy + xz + yz = xy + z(x \\oplus y)",
    note: "The majority vote — lesson 4.1's voter on (x, y, z). The factored form is the two-half-adder wiring. An incoming carry crosses only the AND and the OR: 2 gate levels per cell.",
  },
  {
    kind: 'formula',
    name: 'Full subtractor borrow',
    latex: "B = x'y + x'z + yz",
    note: "The carry's algebra with the minuend complemented. Column [0, 1, 1, 1, 0, 0, 0, 1] against the carry's [0, 0, 0, 1, 0, 1, 1, 1] — four rows differ.",
  },
  {
    kind: 'formula',
    name: 'Ripple carry delay',
    latex: "T_{\\text{carry-out}} = 2n \\text{ gate levels} \\;\\Rightarrow\\; n = 4: 8",
    note: "Structural derivation: each cell's carry path is an AND then an OR. The topmost sum bit additionally waits on the carry into the last cell plus a final XOR.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A half adder receives x = 1 and y = 1. What do its two outputs report?',
        options: [
          '$S = 1$ and $C = 0$ — the OR reading',
          '$S = 1$ and $C = 1$ — one output echoes each input',
          '$S = 0$ and $C = 1$ — the arithmetic is 1 + 1 = 10: low bit 0, high bit 1',
          '$S = 0$ and $C = 0$ — equal inputs cancel',
          'The question is ill-posed — a half adder has only one output wire',
        ],
        answer: 2,
        explain: "Row (1, 1) of the pinned table gives S = 0 and C = 1. Why? $1 + 1 = 10$ in binary, and the two outputs are that two-bit answer: the sum bit holds the 0, the carry bit holds the 1. Option 0 is the classic OR slip. The Boolean OR answers 1 on this row, but the arithmetic answers 10 — and the lost carry is exactly the information C exists to carry. Option 1 double-counts: it would make the pair report 11, which is 3, not any sum of two bits. Option 3 reports 00, which is the correct pair only for the row (0, 0). On (1, 1) the answer is 2, not 0. Option 4 denies the two-output discipline itself. The half adder is its standard counterexample — one column per output, both defined on all four rows.",
      },
      {
        q: 'In the two-half-adder construction, HA₁ produces S₁ = x ⊕ y and C₁ = xy. HA₂ combines S₁ with the carry-in z. The signal C₂ that feeds the final OR gate is:',
        options: [
          '$C_2 = xy$ — the same product HA₁ already computed',
          '$C_2 = xz$ — one term of the SOP carry',
          '$C_2 = z$ — the incoming carry passes straight to the OR',
          '$C_2 = x \\oplus z$ — HA₂\u2019s sum output, borrowed for carry duty',
          '$C_2 = S_1 \\cdot z = (x \\oplus y)z$ — HA₂\u2019s own carry output',
        ],
        answer: 4,
        explain: "HA₂ is a half adder on the inputs S₁ and z. So its carry output is the product of its inputs, $C_2 = S_1 z = (x \\oplus y)z$ — and the engine verified the whole five-signal chain on all eight rows. Option 0 duplicates C₁; the construction shares S₁ between the stages, never C₁. Option 1 names a piece of the SOP expansion, but one wire carries both of its products at once: $(x \\oplus y)z$ covers $x'yz$ and $xy'z$ together. Option 2 removes HA₂'s AND gate entirely. On the pinned row (0, 0, 1) it would force C = 0 + 1 = 1 while the table says C = 0 for that row — a genuine malfunction, not a style choice. Option 3 confuses the stages. $x \\oplus z$ is computed nowhere in the chain, and HA₂'s sum output is S itself — the machine's answer, not a carry.",
      },
      {
        q: 'The 4-bit ripple adder is computing 0111 + 0011. The carry c₂ — the one entering the bit-2 cell — is:',
        options: [
          '1 — the bit-1 column (1, 1, 1) produces sum 1 and carry-out 1',
          '0 — no column below bit 2 holds two 1s',
          '1 only in the worst case; the settled value depends on gate delays',
          'the borrow b₂, supplied by the subtractor side of the chain',
          '$a_2 \\oplus b_2$ — the bit-2 cell\u2019s propagate term',
        ],
        answer: 0,
        explain: "Walk the pinned trace: bit 0 adds (1, 1, 0) and emits carry 1. Bit 1 adds (1, 1, 1) — three 1s — and emits carry 1 again. That second carry is c₂, so c₂ = 1. Option 1 miscounts the columns below: bit 0 held a pair of 1s, and bit 1 held three of them. Option 2 mistakes timing for value. Gate delays decide when a combinational circuit settles, never what it settles to. The trace is a fact about arithmetic, not about speed. Option 3 imports the wrong machine: borrows belong to the subtractor cascade, and no subtractor is wired into this question. Option 4 names a real signal of the bit-2 cell — its operand pair is (1, 0), so the propagate term is 1. But propagate describes what the cell would do with an arriving carry, not the value arriving on the carry wire. The arriving value is c₂ = 1.",
      },
      {
        q: 'Compare the pinned 8-row tables of the full adder and the full subtractor. Which statement is exactly right?',
        options: [
          'The two circuits are identical: S matches D and C matches B on every row',
          'Everything differs: S disagrees with D on most rows, and C with B',
          'S and D agree everywhere, and C and B agree everywhere — only the names changed',
          'S and D agree on all eight rows (both are [0, 1, 1, 0, 1, 0, 0, 1]), but C = [0, 0, 0, 1, 0, 1, 1, 1] and B = [0, 1, 1, 1, 0, 0, 0, 1] differ on rows 001, 010, 101 and 110',
          'D differs from S exactly on the rows where the borrow fires',
        ],
        answer: 3,
        explain: "Both D and S equal $x \\oplus y \\oplus z$ — subtraction and addition leave the same odd-count footprint on the low bit — so their columns are identical, [0, 1, 1, 0, 1, 0, 0, 1]. The high columns differ. C is the majority vote of (x, y, z). But B = x′y + x′z + yz votes with the minuend complemented. Exactly the four rows 001, 010, 101 and 110 — the rows where the polarity of x decides — flip between them. That kills options 0 and 2, which both claim C matches B; on row 001 the carry is 0 but the borrow is 1. Option 1 overshoots in the other direction: the sum half of the table is a perfect match. Option 4 invents sum-side differences — D never differs from S, on borrowing rows or anywhere else. The borrow's whole effect lives in the B column.",
      },
      {
        q: 'A 4-bit adder-subtractor computes 7 − 3 with the minuend 0111 on the a inputs. With mode M = 1, what do the b inputs and the carry-in c₀ together present to the chain?',
        options: [
          '0011 with c₀ = 0 — subtraction mode leaves the subtrahend untouched',
          'The inverted word 1100 with c₀ = 1 — together the addend 1100 + 1 = 1101, and the chain answers 0111 + 1101 = 0100 with the carry worth 16 discarded',
          'The inverted word 1100 with c₀ = 0 — the chain adds the 1\u2019s complement alone',
          '1101 with c₀ = 1 — the 2\u2019s complement on the b inputs and the +1 again through the carry',
          '0000 with c₀ = 1 — subtracting means clearing the subtrahend',
        ],
        answer: 1,
        explain: "Mode M = 1 does exactly two things. Every $b_i$ passes through $b_i \\oplus 1$ and flips — 0011 becomes 1100, the 1's complement, by the word-level law that any 4-bit word XOR 1111 is its bitwise complement. And M itself enters as $c_0$, supplying the +1 that finishes the 2's complement: the effective addend is 1101. The chain then computes the pinned identity 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3, discarding the carry worth 16. Option 0 is add mode — it would replay the ripple trace and answer 1010. Option 2 forgets the increment: the 1's complement 1100 stands one short of 1101, so its answer lands one below the true difference. Option 3 double-counts the +1 — with 1101 already on the b inputs, the extra $c_0 = 1$ makes the effective addend $1101 + 1$, one past the complement, and the answer overshoots by one. Option 4 clears the subtrahend and injects the 1: the chain computes $7 + 1 = 8$, an increment, not $7 - 3$.",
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
            q: 'Build the half adder from scratch. Write the verbal specification as a four-row truth table. Derive both output equations from their columns. Then confirm that every row is the arithmetic x + y.',
            solution: [
              "Take the specification — add the bits x and y — and count. Two inputs. And an answer that can reach the value 2, so two outputs: the sum bit S and the carry bit C.",
              "So write the four rows: (0, 0) gives S = 0, C = 0; (0, 1) gives S = 1, C = 0; (1, 0) gives S = 1, C = 0; (1, 1) gives S = 0, C = 1 — the engine-pinned columns [0, 1, 1, 0] and [0, 0, 0, 1].",
              "Now read the columns separately: S fires on exactly one 1 among the inputs — $S = x \\oplus y = x'y + xy'$; C fires only when both are 1 — $C = xy$.",
              "Check the arithmetic row by row: the two output bits read as 00, 01, 01 and 10. That is 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and 1 + 1 = 2 — high bit first, in every row.",
              "Hence the half adder is one XOR gate and one AND gate on the same two wires — two outputs from four rows, the smallest circuit in this book that computes a number.",
            ],
            answer: '$S = x \\oplus y$ and $C = xy$ — columns [0, 1, 1, 0] and [0, 0, 0, 1], each row the two-bit arithmetic of x + y.',
            figures: [
              {
                caption: "The half adder's four rows beside their arithmetic column. Only x = y = 1 writes the two-bit result 10 — which is why the carry column fires exactly once.",
                svg: dld42HaGridSvg(),
              },
            ],
          },
          {
            q: 'Evaluate the full adder on the input row x = 1, y = 1, z = 1 twice. Go once through the SOP equations S = Σ(1, 2, 4, 7) and C = Σ(3, 5, 6, 7). Go once through the two-half-adder chain. Then confirm both routes land on the pinned row.',
            solution: [
              "Take the SOP route first: the row xyz = 111 is minterm $m_7$, and 7 appears in both Σ-lists. $S = \\Sigma(1, 2, 4, 7)$ contains it, so S = 1. And $C = \\Sigma(3, 5, 6, 7)$ contains it, so C = 1.",
              "So the two-level form fires the term xyz for both outputs: $1 \\cdot 1 \\cdot 1 = 1$ sends S to 1, and the same product sends C to 1.",
              "Now the two-half-adder route: HA₁ gives $S_1 = x \\oplus y = 1 \\oplus 1 = 0$ and $C_1 = xy = 1$; HA₂ gives $S = S_1 \\oplus z = 0 \\oplus 1 = 1$ and $C_2 = S_1 z = 0 \\cdot 1 = 0$.",
              "Check the OR: $C = C_1 + C_2 = 1 + 0 = 1$.",
              "Hence both implementations answer S = 1, C = 1 on row 111 — the arithmetic $1 + 1 + 1 = 11$. And the engine certifies the agreement on all eight rows, not just this one.",
            ],
            answer: 'Row 111: S = 1 and C = 1 by both routes — m₇ belongs to both Σ-lists, and the chain gives S₁ = 0, C₁ = 1, S = 1, C₂ = 0, C = 1.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Run 0111 + 0011 through the 4-bit ripple adder, cell by cell. For each column, give the input row (aᵢ, bᵢ, cᵢ) and the outputs (Sᵢ, cᵢ₊₁). State the final sum and carry-out. Then identify which cell waits longest for its inputs.',
            solution: [
              "Take the operands bit by bit: a = 0111 gives $a_0 = 1$, $a_1 = 1$, $a_2 = 1$, $a_3 = 0$; b = 0011 gives $b_0 = 1$, $b_1 = 1$, $b_2 = 0$, $b_3 = 0$; the chain starts with $c_0 = 0$.",
              "So bit 0 adds (1, 1, 0): $1 + 1 + 0 = 2 = 10_2$ — $S_0 = 0$ and $c_1 = 1$.",
              "Now bit 1 adds (1, 1, 1): $1 + 1 + 1 = 3 = 11_2$ — $S_1 = 1$ and $c_2 = 1$.",
              "Now bit 2 adds (1, 0, 1): $1 + 0 + 1 = 2 = 10_2$ — $S_2 = 0$ and $c_3 = 1$.",
              "Check bit 3, the last column: (0, 0, 1) adds to 1 — $S_3 = 1$ and the final carry-out $c_4 = 0$.",
              "Hence the chain answers $S_3S_2S_1S_0 = 1010$ with carry-out 0 — $7 + 3 = 10$, engine-verified row by row. The bit-3 cell waits longest: its incoming carry $c_3$ had to be produced by all three cells below it.",
            ],
            answer: 'Rows: bit0 (1, 1, 0) → S₀ = 0, c₁ = 1; bit1 (1, 1, 1) → S₁ = 1, c₂ = 1; bit2 (1, 0, 1) → S₂ = 0, c₃ = 1; bit3 (0, 0, 1) → S₃ = 1, c₄ = 0; sum 1010, carry-out 0; the top cell is the last to settle.',
          },
          {
            q: "Run 0110 − 0011 through the full-subtractor cascade. Give each column's row (xᵢ, yᵢ, z) and outputs (Dᵢ, borrow-out). Verify the difference and the final borrow-out. Then cross-check the answer against the complement addition 0110 + 1101.",
            solution: [
              "Take the operands by column: x = 0110 gives $x_0 = 0$, $x_1 = 1$, $x_2 = 1$, $x_3 = 0$; y = 0011 gives $y_0 = 1$, $y_1 = 1$, $y_2 = 0$, $y_3 = 0$; the chain starts with borrow-in 0.",
              "So bit 0 subtracts (0, 1, 0): 0 cannot pay 1 — $D_0 = 1$ and a borrow of 1 goes up. This is the half subtractor's pinned borrowing row.",
              "Now bit 1 receives the debt: (1, 1, 1) — $1 - 1 - 1 = -1$ borrows again: $D_1 = 1$, borrow 1 continues.",
              "Now bit 2: (1, 0, 1) — $1 - 0 - 1 = 0$ exactly: $D_2 = 0$, borrow 0, and the cascade heals.",
              "Check bit 3: (0, 0, 0) — $D_3 = 0$, final borrow-out 0.",
              "Hence $D_3D_2D_1D_0 = 0011$ with borrow-out 0 — $6 - 3 = 3$, engine-pinned row by row. The complement cross-check agrees: adding the pinned 2's complement 1101 to 0110 wraps past 16 — $6 + 13 = 16 + 3$ — and discarding the 16 leaves 0011, the same difference the cascade produced.",
            ],
            answer: 'Rows: bit0 (0, 1, 0) → D₀ = 1, borrow 1; bit1 (1, 1, 1) → D₁ = 1, borrow 1; bit2 (1, 0, 1) → D₂ = 0, borrow 0; bit3 (0, 0, 0) → D₃ = 0, borrow 0; difference 0011, borrow-out 0 — and 6 + 13 = 16 + 3 confirms it.',
          },
          {
            q: "Compute 7 − 3 on the adder-subtractor. Derive the 4-bit 2's complement of the subtrahend twice: by the invert-then-add-1 procedure, and by the subtraction 2⁴ − 3. Run the addition, discard the carry, and confirm the engine's pinned identity.",
            solution: [
              "Take the subtrahend 0011. The procedural route inverts every bit — 0011 → 1100 — then adds 1: $1100 + 1 = 1101$.",
              "So the value route agrees: a 4-bit word holds values mod $2^4 = 16$, and $16 - 3 = 13 = 1101$ — the same word the engine pinned as the 2's complement of 0011.",
              "Now run the adder: $0111 + 1101 = 7 + 13 = 16 + 4$ — a five-bit raw sum 1 0100 whose leading bit is worth 16.",
              "Check the discard: mod-16 arithmetic drops the 16, leaving $0100 = 4$.",
              "Hence $7 - 3 = 4$ through the very same four cells that computed $7 + 3 = 1010$ — the engine's pinned identity 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3.",
            ],
            answer: '1101 by both routes (invert-and-increment; 16 − 3 = 13); 0111 + 1101 = 1 0100 → discard the 16 → 0100 = 4 = 7 − 3.',
            figures: [
              {
                caption: "The three panels of complement subtraction. Invert-and-increment builds 1101 from 0011. The adder forms the raw 1 0100. Discarding the carry worth 16 leaves 0100 = 4.",
                svg: dld42TwosCompSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the full adder twice. Count the gates of the SOP implementation that lesson 3.3\u2019s two-level law blesses, reading from the two Σ-lists. Then count the XOR-form implementation. Then explain why the S map refuses to simplify while the C map groups.',
            solution: [
              "Take the sum first: $S = \\Sigma(1, 2, 4, 7)$ — four minterms, and on the three-variable map they sit at a checkerboard's spacing ($m_1$ touches none of $m_2$, $m_4$, $m_7$). No two are adjacent, no group forms, and S keeps all four of its 3-input AND terms into one 4-input OR.",
              "So the carry: $C = \\Sigma(3, 5, 6, 7)$ — the majority pattern — closes three overlapping pairs on its map: $xy$ over $m_3$ and $m_7$, $xz$ over $m_5$ and $m_7$, $yz$ over $m_6$ and $m_7$: three 3-input ANDs into one 3-input OR.",
              "Now total the SOP form: $4 + 3 = 7$ AND gates and 2 OR gates — 9 gates, all two levels deep, exactly what 3.3's law prescribes.",
              "Check the XOR form: $S_1 = x \\oplus y$ is computed once and shared. The second XOR makes S. The carry costs two ANDs ($C_1 = xy$ inside HA₁, $C_2 = S_1 z$ inside HA₂) and one OR — 2 XOR + 2 AND + 1 OR = 5 gates.",
              "Hence the multilevel form wins 5 to 9. The sharing of $S_1$ and the XOR's compression of the checkerboard are precisely what no two-level form can express — the theme lesson 4.4 generalizes into a discipline.",
            ],
            answer: 'SOP form: 7 AND + 2 OR = 9 gates (S: 4×3-input AND + 1×4-input OR; C: 3×3-input AND + 1×3-input OR); XOR form: 2 XOR + 2 AND + 1 OR = 5 gates with S₁ shared.',
            figures: [
              {
                caption: 'The gate census side by side: the XOR form\u2019s 2 + 2 + 1 = 5 gates against the SOP form\u2019s 7 AND + 2 OR = 9 — the same eight rows, two very different bills.',
                svg: dld42CensusSvg(),
              },
            ],
          },
          {
            q: 'Program the 4-bit adder-subtractor for both operations on the same operands 0111 and 0011. Say what the mode line M does to the b inputs and to c₀ in each mode. Then give the chain\u2019s answer in each case.',
            solution: [
              "Take addition mode, M = 0: each $b_i \\oplus 0 = b_i$ passes its bit through untouched — the pinned identity $x \\oplus 0 = x$ — and $c_0 = 0$. So the chain adds 0111 + 0011: the flagship ripple trace, answer 1010 with carry-out 0.",
              "So subtraction mode, M = 1: each $b_i \\oplus 1$ flips its bit — the word 0011 becomes 1100, since any 4-bit word XOR 1111 is its bitwise complement — and $c_0 = M = 1$ injects the increment.",
              "Now the effective addend: $1100 + 1 = 1101$ — the engine-pinned 2's complement of the subtrahend.",
              "Check the chain: it computes 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3, the pinned identity, with the discarded carry worth 16.",
              "Hence one chain answers 1010 in add mode and 0100 in subtract mode. The mode line's XOR bank plus the $c_0$ wire is the entire difference between the two operations.",
            ],
            answer: 'M = 0: 0111 + 0011 = 1010 with carry-out 0; M = 1: complement to 1100 with c₀ = 1 — effectively 0111 + 1101 — and the answer is 0100 (mod 16), that is, 7 − 3 = 4.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson42: Lesson = {
  id: 'dld-adders-subtractors',
  number: '4.2',
  title: 'Adders and Subtractors',
  concepts: ['the half adder', 'the full adder and its two carry forms', 'the two-half-adder construction', 'gate censuses XOR-form versus SOP-form', 'the ripple carry chain and its structural delay', 'half and full subtractors', 'the borrow cascade', 'subtraction as two-complement addition', 'the adder-subtractor'],
  objectives: ['build the half adder and the full adder, step by step from words to circuit', 'trace carries and borrows through a multi-bit chain, bit by bit', 'explain the two carry forms and the shared-XOR construction', 'subtract by adding complements, and name the parts of the adder-subtractor'],
  prerequisites: ['dld-complements-and-signed-representation', 'dld-design-procedure-discipline'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-nptel-comb', 'cs-dld-stallings-ch11'],
  blocks: [...blocks42a, ...blocks42b, ...blocks42c],
}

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

// ==================== seat 44 — part-dld44-a.ts ====================

/* =====================================================================
 * SEAT 4.4 — Code Converters and Multilevel Circuits (CS RUN 24)
 * Part A: the six SVG builders (used anywhere in the lesson) + the
 * FIRST third of the blocks (the opening + the BCD→excess-3 flagship).
 * House palette: ink #1e293b, muted #64748b, accent #2563eb,
 * accent2 #7c3aed, success #059669, warn #d97706, danger #dc2626;
 * thin lines 1.0–2.0; viewBox margins ≥ 8 px; every figure aria-labelled.
 * ===================================================================== */

const DLD44_FONT = 'ui-sans-serif, system-ui, sans-serif'
const DLD44_HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'

const dld44T = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD44_HALO}>${s}</text>`

/** AND-shape body: rectangle with a right semicircular cap. */
export function dld44And(x: number, y: number, w: number, h: number): string {
  const r = h / 2
  return `<path d="M ${x} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x} Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>`
}

/** OR-shape body: concave left edge, curved flanks meeting at a right tip. */
export function dld44Or(x: number, y: number, w: number, h: number): string {
  return `<path d="M ${x} ${y} Q ${x + 0.62 * w} ${y} ${x + w} ${y + h / 2} Q ${x + 0.62 * w} ${y + h} ${x} ${y + h} Q ${x + 0.42 * h} ${y + h / 2} ${x} ${y} Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>`
}

/** Inversion bubble — the small circle that marks complementation. */
export function dld44Bubble(cx: number, cy: number): string {
  return `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>`
}

/** NOT gate: triangle plus output bubble, input at (x, y). */
export function dld44Not(x: number, y: number, s = 24): string {
  return (
    `<path d="M ${x} ${y - s / 2} L ${x + s} ${y} L ${x} ${y + s / 2} Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>` +
    dld44Bubble(x + s + 4.5, y)
  )
}

/** Wire through points (right-angle elbows). */
export function dld44Wire(pts: number[][]): string {
  return `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#1e293b" stroke-width="1.4"/>`
}

/** Junction dot: one wire genuinely branching into two. */
export function dld44Dot(cx: number, cy: number): string {
  return `<circle cx="${cx}" cy="${cy}" r="2.6" fill="#1e293b"/>`
}

/** NAND package: AND shape with an output bubble. */
function dld44Nand(x: number, y: number, w: number, h: number): string {
  return dld44And(x, y, w, h) + dld44Bubble(x + w + 4.5, y + h / 2)
}

/** NOR package: OR shape with an output bubble. */
function dld44Nor(x: number, y: number, w: number, h: number): string {
  return dld44Or(x, y, w, h) + dld44Bubble(x + w + 4.5, y + h / 2)
}

/* ------------------------------------------------------------------ */
/* The K-map quartet engine: one shared mini-map renderer for the      */
/* forward (BCD→excess-3) and reverse (excess-3→BCD) solution figures. */
/* ------------------------------------------------------------------ */

const DLD44_GRAY = [0, 1, 3, 2] // Gray-order display index for rows/columns
const DLD44_GROUP_COLORS = ['#2563eb', '#7c3aed', '#059669'] // term 1, 2, 3
const DLD44_GROUP_INSETS = [2.5, 6, 4]

/**
 * One 4-variable mini map: cell grid 4×4 (cell 34×30), ones / zeros / X
 * content, group outlines in term order, title and expression lines.
 * groups: per term, a list of [col, row, colSpan, rowSpan] cell blocks.
 */
function dld44MiniMap(
  x0: number, y0: number, title: string, ones: number[], dcs: number[],
  groups: number[][][], expr: string,
): string {
  const cw = 34, chh = 30
  let s = ''
  // column headers (CD) and row headers (AB), Gray order
  for (let c = 0; c < 4; c++) {
    s += dld44T(x0 + c * cw + cw / 2, y0 - 8, ['00', '01', '11', '10'][c], '#2563eb', 10.5, 600)
  }
  for (let r = 0; r < 4; r++) {
    s += dld44T(x0 - 9, y0 + r * chh + 19, ['00', '01', '11', '10'][r], '#2563eb', 10.5, 600, 'end')
  }
  // cells
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = DLD44_GRAY[r] * 4 + DLD44_GRAY[c]
      const cx = x0 + c * cw, cy = y0 + r * chh
      const isOne = ones.includes(m), isDc = dcs.includes(m)
      const fill = isOne ? '#2563eb' : isDc ? '#d97706' : '#ffffff'
      const op = isOne ? 0.13 : isDc ? 0.13 : 1
      s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${chh}" fill="${fill}" fill-opacity="${op}" stroke="#1e293b" stroke-width="1"/>`
      const label = isOne ? '1' : isDc ? 'X' : '0'
      const color = isOne ? '#1e293b' : isDc ? '#d97706' : '#94a3b8'
      s += dld44T(cx + cw / 2, cy + 19, label, color, isOne || isDc ? 11 : 10.5, isOne || isDc ? 700 : 400)
    }
  }
  // group outlines, colored by term order
  groups.forEach((term, ti) => {
    for (const [c, r, sc, sr] of term) {
      const ins = DLD44_GROUP_INSETS[ti]
      s += `<rect x="${x0 + c * cw + ins}" y="${y0 + r * chh + ins}" width="${sc * cw - 2 * ins}" height="${sr * chh - 2 * ins}" fill="none" stroke="${DLD44_GROUP_COLORS[ti]}" stroke-width="2"/>`
    }
  })
  s += dld44T(x0 + 68, y0 - 32, title, '#1e293b', 12, 700)
  s += dld44T(x0 + 68, y0 + 138, expr, '#1e293b', 11, 700)
  return s
}

/** BODY FIGURE 1 — the BCD→excess-3 map quartet with the minimal groups. */
export function dld44ForwardMapsSvg(): string {
  const dc = [10, 11, 12, 13, 14, 15]
  const wMap = dld44MiniMap(46, 84, 'w — ones at 5, 6, 7, 8, 9', [5, 6, 7, 8, 9], dc,
    [[[1, 1, 2, 2]], [[2, 1, 2, 2]], [[0, 2, 4, 2]]], 'w = BD + BC + A · 5 literals')
  const xMap = dld44MiniMap(270, 84, 'x — ones at 1, 2, 3, 4, 9', [1, 2, 3, 4, 9], dc,
    [[[1, 0, 2, 1], [1, 3, 2, 1]], [[2, 0, 2, 1], [2, 3, 2, 1]], [[0, 1, 1, 2]]], 'x = B′D + B′C + BC′D′ · 7 literals')
  const yMap = dld44MiniMap(46, 272, 'y — ones at 0, 3, 4, 7, 8', [0, 3, 4, 7, 8], dc,
    [[[0, 0, 1, 4]], [[2, 0, 1, 4]]], 'y = C′D′ + CD · 4 literals')
  const zMap = dld44MiniMap(270, 272, 'z — ones at 0, 2, 4, 6, 8', [0, 2, 4, 6, 8], dc,
    [[[0, 0, 1, 4], [3, 0, 1, 4]]], 'z = D′ · 1 literal')
  const head = dld44T(235, 20, 'The BCD→excess-3 map quartet', '#1e293b', 13.5, 700)
  const sub = dld44T(235, 38, 'rows AB, columns CD, Gray order; X = don\'t-care', '#64748b', 11)
  const tail = dld44T(235, 428, 'group colors in term order: blue, purple, green', '#64748b', 10.5)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 440" role="img" aria-label="Four Karnaugh maps for the BCD to excess-3 converter, one per output w, x, y and z, each with ones, zeros and six don't-care marks in the bottom rows, and group outlines colored by term order: w reads BD plus BC plus A at five literals, x reads B-prime D plus B-prime C plus B C-prime D-prime at seven literals, y reads C-prime D-prime plus C D at four literals, and z reads D-prime at a single literal." font-family="${DLD44_FONT}">${head}${sub}${wMap}${xMap}${yMap}${zMap}${tail}</svg>`
}

/** BODY FIGURE 2 — the NAND transformation panel for F, wire for wire. */
export function dld44NandPanelSvg(): string {
  const p: string[] = []
  p.push(dld44T(280, 20, 'The NAND transformation of F = (A + B′)(C + D) + AC′', '#1e293b', 13.5, 700))
  p.push(dld44T(280, 35, 'wire-for-wire — census 7 → 9 → 5, engine-equal on all 16 rows', '#64748b', 11))
  // ---------- panel A: AND-OR-NOT, 7 gates ----------
  p.push(dld44T(36, 53, 'AND-OR-NOT — 2 OR + 2 AND + 1 OR + 2 NOT = 7 gates', '#2563eb', 12, 600, 'start'))
  p.push(dld44T(36, 84, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 112, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 154, 'C', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 182, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44Wire([[42, 80], [158, 80], [158, 72], [172, 72]]))
  p.push(dld44Wire([[42, 108], [100, 108]]))
  p.push(dld44Wire([[133, 108], [158, 108], [158, 94], [172, 94]]))
  p.push(dld44Wire([[42, 150], [158, 150], [158, 144], [172, 144]]))
  p.push(dld44Wire([[42, 178], [158, 178], [158, 166], [172, 166]]))
  p.push(dld44Wire([[236, 82], [264, 82], [264, 106], [290, 106]]))
  p.push(dld44Wire([[236, 154], [264, 154], [264, 134], [290, 134]]))
  p.push(dld44Dot(64, 80))
  p.push(dld44Wire([[64, 80], [64, 200], [290, 200]]))
  p.push(dld44Dot(96, 150))
  p.push(dld44Wire([[96, 150], [96, 222], [196, 222]]))
  p.push(dld44Wire([[229, 222], [262, 222], [262, 228], [290, 228]]))
  p.push(dld44Wire([[354, 120], [380, 120], [380, 148], [402, 148]]))
  p.push(dld44Wire([[354, 214], [380, 214], [380, 180], [402, 180]]))
  p.push(dld44Wire([[470, 164], [500, 164]]))
  p.push(dld44Not(100, 108))
  p.push(dld44Or(172, 58, 64, 48))
  p.push(dld44Or(172, 130, 64, 48))
  p.push(dld44And(290, 92, 64, 56))
  p.push(dld44Not(196, 222))
  p.push(dld44And(290, 186, 64, 56))
  p.push(dld44Or(402, 132, 68, 64))
  p.push(dld44T(204, 86, 'g1', '#64748b', 9.5, 600))
  p.push(dld44T(204, 158, 'g2', '#64748b', 9.5, 600))
  p.push(dld44T(322, 124, 'g3', '#64748b', 9.5, 600))
  p.push(dld44T(322, 218, 'g4', '#64748b', 9.5, 600))
  p.push(dld44T(436, 168, 'g5', '#64748b', 9.5, 600))
  p.push(dld44T(508, 168, 'F', '#1e293b', 13, 700, 'start'))
  p.push(dld44T(280, 258, 'the algebra\'s drawing — two NOT gates make B′ and C′', '#64748b', 11.5))
  // ---------- panel B: NAND-only, 5 gates ----------
  p.push(dld44T(36, 288, 'NAND-only — 5 NAND gates, complemented inputs A′, C′, D′', '#7c3aed', 12, 600, 'start'))
  p.push(dld44T(36, 320, 'A′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 344, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 376, 'C′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 400, 'D′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 428, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44Wire([[42, 316], [158, 316], [158, 308], [172, 308]]))
  p.push(dld44Wire([[42, 340], [158, 340], [158, 332], [172, 332]]))
  p.push(dld44Wire([[42, 372], [172, 372]]))
  p.push(dld44Wire([[42, 396], [172, 396]]))
  p.push(dld44Dot(96, 372))
  p.push(dld44Wire([[96, 372], [96, 442], [290, 442]]))
  p.push(dld44Wire([[42, 424], [158, 424], [158, 414], [290, 414]]))
  p.push(dld44Wire([[245, 318], [268, 318], [268, 338], [290, 338]]))
  p.push(dld44Wire([[245, 382], [268, 382], [268, 366], [290, 366]]))
  p.push(dld44Wire([[363, 352], [384, 352], [384, 380], [402, 380]]))
  p.push(dld44Wire([[363, 428], [384, 428], [384, 412], [402, 412]]))
  p.push(dld44Wire([[479, 396], [500, 396]]))
  p.push(dld44Nand(172, 294, 64, 48))
  p.push(dld44Nand(172, 358, 64, 48))
  p.push(dld44Nand(290, 324, 64, 56))
  p.push(dld44Nand(290, 400, 64, 56))
  p.push(dld44Nand(402, 364, 68, 64))
  p.push(dld44T(204, 322, 'n1', '#64748b', 9.5, 600))
  p.push(dld44T(204, 386, 'n2', '#64748b', 9.5, 600))
  p.push(dld44T(322, 356, 'n3', '#64748b', 9.5, 600))
  p.push(dld44T(322, 432, 'n4', '#64748b', 9.5, 600))
  p.push(dld44T(436, 400, 'n5', '#64748b', 9.5, 600))
  p.push(dld44T(508, 400, 'F', '#1e293b', 13, 700, 'start'))
  p.push(dld44T(548, 418, '(same F)', '#64748b', 10, 400, 'end'))
  p.push(dld44T(280, 482, 'the silicon\'s drawing — double inversions cancelled', '#64748b', 11.5))
  p.push(dld44T(280, 504, 'engine-simulated: both nets equal on all 16 rows', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 516" role="img" aria-label="The NAND transformation panel for F equals the product of A plus B-prime and C plus D, plus A C-prime. Above: the seven-gate AND-OR-NOT drawing with gates g1 through g5 plus two NOT gates, A and C fanning out to two gates each. Below: the five-NAND network n1 through n5 with complemented inputs A-prime, C-prime and D-prime wired in, engine-equal on all sixteen rows." font-family="${DLD44_FONT}">${p.join('')}</svg>`
}

/** BODY FIGURE 3 — the Gray cycle ring versus the natural-binary ring. */
export function dld44GrayRingsSvg(): string {
  const grayWords = ['0000', '0001', '0011', '0010', '0110', '0111', '0101', '0100', '1100', '1101', '1111', '1110', '1010', '1011', '1001', '1000']
  const binWords = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1001', '1010', '1011', '1100', '1101', '1110', '1111']
  const binFlips = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1, 4]
  const colorOf = (n: number) => (n === 1 ? '#059669' : n === 2 ? '#d97706' : n === 3 ? '#dc2626' : '#7c3aed')
  const ring = (cx: number, cy: number, words: string[], flips: number[]) => {
    let s = ''
    const pt = (i: number, r: number) => {
      const a = ((-90 + i * 22.5) * Math.PI) / 180
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
    }
    for (let i = 0; i < 16; i++) {
      const j = (i + 1) % 16
      const [x1, y1] = pt(i, 92), [x2, y2] = pt(j, 92)
      const sw = flips[i] === 4 ? 2.2 : 1.6
      s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${colorOf(flips[i])}" stroke-width="${sw}"/>`
    }
    for (let i = 0; i < 16; i++) {
      const [nx, ny] = pt(i, 92), [lx, ly] = pt(i, 116)
      s += `<circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="3.2" fill="#1e293b"/>`
      s += dld44T(Number(lx.toFixed(1)), Number(ly.toFixed(1)) + 3.5, words[i], '#1e293b', 9.5, 600)
    }
    return s
  }
  const left = ring(140, 176, grayWords, Array(16).fill(1))
  const right = ring(420, 176, binWords, binFlips)
  const heads =
    dld44T(140, 18, 'Gray cycle — every step 1 bit', '#1e293b', 12, 700) +
    dld44T(140, 34, 'census: 16 of 16 one-bit steps', '#059669', 11, 600) +
    dld44T(420, 18, 'Natural binary — mixed flips', '#1e293b', 12, 700) +
    dld44T(420, 34, 'census: 8 of 16 one-bit steps', '#d97706', 11, 600)
  const centers =
    dld44T(140, 172, '16/16', '#059669', 14, 700) +
    dld44T(140, 188, 'one-bit steps', '#64748b', 10) +
    dld44T(420, 172, '8/16', '#d97706', 14, 700) +
    dld44T(420, 188, 'one-bit steps', '#64748b', 10)
  const badges = dld44T(434, 240, '4', '#7c3aed', 10, 700) + dld44T(406, 102, '4', '#7c3aed', 10, 700)
  const legend =
    `<line x1="58" y1="316" x2="84" y2="316" stroke="#059669" stroke-width="1.8"/>` + dld44T(100, 320, '1 bit', '#1e293b', 11, 600, 'start') +
    `<line x1="152" y1="316" x2="178" y2="316" stroke="#d97706" stroke-width="1.8"/>` + dld44T(194, 320, '2 bits', '#1e293b', 11, 600, 'start') +
    `<line x1="248" y1="316" x2="274" y2="316" stroke="#dc2626" stroke-width="1.8"/>` + dld44T(290, 320, '3 bits', '#1e293b', 11, 600, 'start') +
    `<line x1="344" y1="316" x2="370" y2="316" stroke="#7c3aed" stroke-width="2.2"/>` + dld44T(386, 320, '4 bits', '#1e293b', 11, 600, 'start')
  const note = dld44T(280, 334, 'the two 4-bit steps: 0111 → 1000 and the wrap 1111 → 0000', '#64748b', 11)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 348" role="img" aria-label="Two cycles of sixteen words drawn as rings. Left: the Gray cycle, in which every one of the sixteen steps between neighbouring words flips exactly one bit, all edges green, census sixteen of sixteen. Right: the natural binary cycle, in which only eight of the sixteen steps flip one bit, four flip two bits, two flip three bits, and two purple steps flip all four bits: the step 0111 to 1000 and the wrap 1111 to 0000." font-family="${DLD44_FONT}">${heads}${left}${right}${centers}${badges}${legend}${note}</svg>`
}

/** SOLUTION FIGURE — the reverse converter's map quartet. */
export function dld44ReverseMapsSvg(): string {
  const dc = [0, 1, 2, 13, 14, 15]
  const aMap = dld44MiniMap(46, 84, 'A — ones at 11, 12', [11, 12], dc,
    [[[2, 2, 1, 2]], [[0, 2, 4, 1]]], 'A = wyz + wx · 5 literals')
  const bMap = dld44MiniMap(270, 84, 'B — ones at 7, 8, 9, 10', [7, 8, 9, 10], dc,
    [[[0, 0, 1, 1], [3, 0, 1, 1], [0, 3, 1, 1], [3, 3, 1, 1]], [[0, 0, 2, 1], [0, 3, 2, 1]], [[2, 1, 1, 2]]], 'B = x′z′ + x′y′ + xyz · 7 literals')
  const cMap = dld44MiniMap(46, 272, 'C — ones at 5, 6, 9, 10', [5, 6, 9, 10], dc,
    [[[1, 0, 1, 4]], [[3, 0, 1, 4]]], 'C = y′z + yz′ · 4 literals')
  const dMap = dld44MiniMap(270, 272, 'D — ones at 4, 6, 8, 10, 12', [4, 6, 8, 10, 12], dc,
    [[[0, 0, 1, 4], [3, 0, 1, 4]]], 'D = z′ · 1 literal')
  const head = dld44T(235, 20, 'The reverse quartet — excess-3 in, BCD out', '#1e293b', 13.5, 700)
  const sub = dld44T(235, 38, 'care rows 0011…1100 — the other six words are the X rows', '#64748b', 11)
  const tail = dld44T(235, 428, 'rows wx, columns yz — group colors in term order as above', '#64748b', 10.5)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 440" role="img" aria-label="Four Karnaugh maps for the reverse excess-3 to BCD converter, one per output A, B, C and D, with care rows 0011 through 1100 and don't-care marks at 0000, 0001, 0010, 1101, 1110 and 1111. The minimal covers: A equals w y z plus w x at five literals, B equals x-prime z-prime plus x-prime y-prime plus x y z at seven literals, C equals y-prime z plus y z-prime at four literals, and D equals z-prime at one literal." font-family="${DLD44_FONT}">${head}${sub}${aMap}${bMap}${cMap}${dMap}${tail}</svg>`
}

/** SOLUTION FIGURE — the NOR transformation panel for G. */
export function dld44NorPanelSvg(): string {
  const p: string[] = []
  p.push(dld44T(280, 20, 'The NOR transformation of G = (AB + C′)(A + D)', '#1e293b', 13.5, 700))
  p.push(dld44T(280, 38, 'mirror discipline: census 5 → 4, engine-equal on all 16 rows', '#64748b', 11))
  // ---------- panel A: AND-OR-NOT, 5 gates ----------
  p.push(dld44T(36, 64, 'AND-OR-NOT — 1 AND + 1 NOT + 2 OR + 1 AND = 5 gates', '#2563eb', 12, 600, 'start'))
  p.push(dld44T(36, 88, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 112, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 150, 'C', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 220, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44Wire([[42, 84], [128, 84], [128, 76], [150, 76]]))
  p.push(dld44Wire([[42, 108], [128, 108], [128, 100], [150, 100]]))
  p.push(dld44Wire([[42, 146], [104, 146]]))
  p.push(dld44Wire([[137, 146], [222, 146], [222, 138], [240, 138]]))
  p.push(dld44Wire([[212, 88], [224, 88], [224, 114], [240, 114]]))
  p.push(dld44Dot(64, 84))
  p.push(dld44Wire([[64, 84], [64, 190], [150, 190]]))
  p.push(dld44Wire([[42, 216], [128, 216], [128, 214], [150, 214]]))
  p.push(dld44Wire([[214, 200], [316, 200], [316, 164], [330, 164]]))
  p.push(dld44Wire([[304, 126], [316, 126], [316, 132], [330, 132]]))
  p.push(dld44Wire([[394, 148], [424, 148]]))
  p.push(dld44And(150, 62, 62, 52))
  p.push(dld44Not(104, 146))
  p.push(dld44Or(240, 100, 64, 52))
  p.push(dld44Or(150, 176, 64, 48))
  p.push(dld44And(330, 118, 64, 60))
  p.push(dld44T(181, 92, 'a1', '#64748b', 9.5, 600))
  p.push(dld44T(272, 130, 'o1', '#64748b', 9.5, 600))
  p.push(dld44T(182, 204, 'o2', '#64748b', 9.5, 600))
  p.push(dld44T(362, 152, 'a2', '#64748b', 9.5, 600))
  p.push(dld44T(432, 152, 'G', '#1e293b', 13, 700, 'start'))
  p.push(dld44T(280, 252, 'the algebra\'s drawing — one NOT manufactures C′; A fans out to two gates', '#64748b', 11.5))
  // ---------- panel B: NOR-only, 4 gates ----------
  p.push(dld44T(36, 282, 'NOR-only — 4 NOR gates, complemented inputs A′, B′, C′', '#7c3aed', 12, 600, 'start'))
  p.push(dld44T(36, 314, 'A′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 338, 'B′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 382, 'C′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 406, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 430, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44Wire([[42, 310], [128, 310], [128, 302], [150, 302]]))
  p.push(dld44Wire([[42, 334], [128, 334], [128, 326], [150, 326]]))
  p.push(dld44Wire([[42, 378], [224, 378], [224, 326], [240, 326]]))
  p.push(dld44Wire([[42, 402], [128, 402], [128, 378], [150, 378]]))
  p.push(dld44Wire([[42, 426], [128, 426], [128, 402], [150, 402]]))
  p.push(dld44Wire([[221, 314], [230, 314], [230, 302], [240, 302]]))
  p.push(dld44Wire([[313, 314], [322, 314], [322, 336], [330, 336]]))
  p.push(dld44Wire([[223, 390], [316, 390], [316, 368], [330, 368]]))
  p.push(dld44Wire([[403, 352], [424, 352]]))
  p.push(dld44Nor(150, 288, 62, 52))
  p.push(dld44Nor(240, 288, 64, 52))
  p.push(dld44Nor(150, 364, 64, 48))
  p.push(dld44Nor(330, 322, 64, 60))
  p.push(dld44T(181, 318, 'o1', '#64748b', 9.5, 600))
  p.push(dld44T(272, 318, 'o2', '#64748b', 9.5, 600))
  p.push(dld44T(182, 392, 'o3', '#64748b', 9.5, 600))
  p.push(dld44T(362, 356, 'o4', '#64748b', 9.5, 600))
  p.push(dld44T(432, 356, 'G', '#1e293b', 13, 700, 'start'))
  p.push(dld44T(548, 374, '(same G)', '#64748b', 10, 400, 'end'))
  p.push(dld44T(280, 452, 'the silicon\'s drawing — the NOT gate is gone: C′ rides in', '#64748b', 11.5))
  p.push(dld44T(280, 474, 'engine-simulated: the 4-NOR net equals G — Σ(1, 5, 8, 9, 12, 13, 14, 15)', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 486" role="img" aria-label="The NOR transformation panel for G equals the product of A B plus C-prime and A plus D. Above: the five-gate AND-OR-NOT drawing with gates a1, o1, o2, a2 and one NOT gate making C-prime. Below: the four-NOR network o1 through o4 with complemented inputs A-prime, B-prime and C-prime wired in, engine-equal to G on all sixteen rows." font-family="${DLD44_FONT}">${p.join('')}</svg>`
}

/** SOLUTION FIGURE — the adjacency comparison chart, step by step. */
export function dld44AdjacencyChartSvg(): string {
  const grayWords = ['0000', '0001', '0011', '0010', '0110', '0111', '0101', '0100', '1100', '1101', '1111', '1110', '1010', '1011', '1001', '1000']
  const binWords = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1001', '1010', '1011', '1100', '1101', '1110', '1111']
  const binFlips = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1, 4]
  const colorOf = (n: number) => (n === 1 ? '#059669' : n === 2 ? '#d97706' : n === 3 ? '#dc2626' : '#7c3aed')
  let s = ''
  s += dld44T(280, 18, 'The adjacency census, step by step — leaving each word', '#1e293b', 13, 700)
  s += dld44T(280, 36, 'bar = bits flipped from each word to its successor (16 cyclic steps)', '#64748b', 11)
  // Gray block
  s += dld44T(280, 64, 'Gray cycle — 16 of 16 steps flip exactly 1 bit', '#059669', 12, 600)
  s += `<line x1="76" y1="138" x2="524" y2="138" stroke="#64748b" stroke-width="1"/>`
  for (let i = 0; i < 16; i++) {
    const x = 82 + i * 28
    s += `<rect x="${x}" y="125" width="18" height="13" fill="#059669" fill-opacity="0.25" stroke="#059669" stroke-width="1.2"/>`
    s += dld44T(x + 9, 120, '1', '#059669', 9.5, 700)
    s += dld44T(x + 9, 154, grayWords[i], '#1e293b', 8, 600)
  }
  // binary block
  s += dld44T(280, 196, 'Natural binary cycle — 8 of 16 steps flip 1 bit', '#d97706', 12, 600)
  s += `<line x1="76" y1="270" x2="524" y2="270" stroke="#64748b" stroke-width="1"/>`
  for (let i = 0; i < 16; i++) {
    const x = 82 + i * 28
    const h = 13 * binFlips[i]
    s += `<rect x="${x}" y="${270 - h}" width="18" height="${h}" fill="${colorOf(binFlips[i])}" fill-opacity="0.25" stroke="${colorOf(binFlips[i])}" stroke-width="1.2"/>`
    s += dld44T(x + 9, 270 - h - 5, String(binFlips[i]), colorOf(binFlips[i]), 9.5, 700)
    s += dld44T(x + 9, 286, binWords[i], '#1e293b', 8, 600)
  }
  s += dld44T(280, 308, 'purple steps: 0111 → 1000 and 1111 → 0000 flip all 4 bits', '#64748b', 11)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 326" role="img" aria-label="The adjacency census as two bar charts. Top: the Gray cycle, where each of the sixteen steps from one word to its successor flips exactly one bit, sixteen green bars of height one. Bottom: the natural binary cycle, where the steps from 0000, 0010, 0100, 0110, 1000, 1010, 1100 and 1110 flip one bit, four steps flip two bits, two steps flip three bits, and the steps leaving 0111 and 1111 flip all four bits, drawn in purple." font-family="${DLD44_FONT}">${s}</svg>`
}

/* ===================================================================== */
/* FIRST THIRD — the opening and the BCD→excess-3 flagship.              */
/* ===================================================================== */

export const blocks44a: Block[] = [
  {
    kind: 'heading',
    text: 'One value, two codes — and the translator between them',
  },
  {
    kind: 'para',
    text: "Chapter 1 ended with a quiet fact about codes. Different machines often speak different binary languages for the very same information. One instrument writes each decimal digit in 8421 BCD. Its neighbor stores the same digit in excess-3. A shaft encoder reports its angle in Gray code. Three honest encodings. Three wire languages that do not match. So what happens when one machine's output must become another machine's input? The bits arrive speaking the wrong language. The fix is not to rebuild either machine. The fix is to insert a small translation circuit between them. That translator, and the design discipline it demands, is the first half of this lesson.",
  },
  {
    kind: 'para',
    text: "A code converter is a combinational circuit that makes two systems compatible even though each uses a different binary code for the same information. In five-year-old words: it is a little friend standing between two machines. One machine whispers in code A. The other listens only in code B. The friend hears A and repeats the message in B. To convert from code A to code B, the input lines carry the bit combinations of A, the output lines must generate the corresponding combinations of B, and gates in between perform the translation. Both of our headline decimal codes use four bits per digit. So the flagship converters have four inputs and four outputs — and that is the first structural surprise of this seat. The design procedure of section 4.1 was demonstrated there on circuits with one or two outputs. A converter asks us to simplify four output functions of the same four input variables at once, on four maps that share one don't-care set.",
  },
  {
    kind: 'para',
    text: "Say the six steps of 4.1 again, shaped for this seat. State the problem (translate code A into code B). Count the terminals (four in, four out). Assign symbols (A, B, C, D in; w, x, y, z out). Derive the truth table (from the code definitions, never by guesswork). Simplify each output separately. Draw the diagram. Nothing in the procedure changes because there are four outputs. But the work quadruples — and a new temptation arrives: the temptation to share gates between outputs. We will simplify each output on its own map and resist joint factoring, noting honestly where a shared gate would save silicon. The five practical constraints of 4.1 stay the scoreboard the whole way: fewest gates, fewest gate inputs, least propagation time, fewest interconnections, sane fan-out.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'code converter',
        def: "A translator circuit between two machines that speak different binary codes for the same information. It reads the input code's bit patterns and answers with the matching patterns of the output code, so the two machines can work together.",
      },
      {
        term: 'excess-3 code',
        def: "The four-bit decimal code that writes each digit d as the binary of d + 3, so its ten words run 0011…1100. It is self-complementing: flip every bit of a digit's word and you get the word of its 9's complement.",
      },
      {
        term: "don't-care rows",
        def: "Input combinations the specification promises will never occur. The design may answer 0 or 1 on those rows — whichever makes the covers cheaper. This is chapter 3's freedom, spent here six rows at a time.",
      },
      {
        term: 'multilevel circuit',
        def: "A gate network whose longest input-to-output path crosses three or more gates. That is beyond the two-level AND-OR and OR-AND shapes chapter 3's laws were built for. Multilevel shapes need the block diagram method of this lesson's second half.",
      },
    ],
  },
  {
    kind: 'para',
    text: "This lesson runs in two movements. The first designs code converters: the BCD→excess-3 flagship, then — as this book's own addition to the classic arc — the reverse excess-3→BCD converter with its different don't-care freedom, and finally the binary↔Gray converters, where four output functions collapse into chains of exclusive-OR gates. The second movement changes gate families: chapter 3's two-level NAND law is replaced by the general block diagram method for multilevel circuits, first for NAND, then dually for NOR. Why do the two movements belong together? Because they are the same craft — read a specification honestly, then redraw it in the dialect the silicon prefers.",
  },
  {
    kind: 'heading',
    text: 'The flagship: BCD to excess-3',
  },
  {
    kind: 'para',
    text: "Excess-3 earned its place in the chapter 1 catalogue through two properties. First, it is an offset code: each decimal digit d is written as the four-bit binary of d + 3. So the ten code words run from 0011 (digit 0) up to 1100 (digit 9). The addition of 3 is the entire code definition — which is why the converter's truth table can be copied almost mechanically. Second, it is self-complementing: flip every bit of a digit's word and you hold the word of its 9's complement. Watch it once: 0100 (digit 1) complements to 1011 (digit 8). That property made excess-3 the classic code for 9's-complement decimal arithmetic hardware. Neither property changes the design procedure. Both explain why anyone would want this translation at all.",
  },
  {
    kind: 'table',
    caption: 'The engine-pinned BCD→excess-3 truth table: ten care rows, each output word = digit + 3, output range 0011…1100.',
    head: ['A', 'B', 'C', 'D', 'digit', 'w', 'x', 'y', 'z'],
    rows: [
      ['0', '0', '0', '0', '0', '0', '0', '1', '1'],
      ['0', '0', '0', '1', '1', '0', '1', '0', '0'],
      ['0', '0', '1', '0', '2', '0', '1', '0', '1'],
      ['0', '0', '1', '1', '3', '0', '1', '1', '0'],
      ['0', '1', '0', '0', '4', '0', '1', '1', '1'],
      ['0', '1', '0', '1', '5', '1', '0', '0', '0'],
      ['0', '1', '1', '0', '6', '1', '0', '0', '1'],
      ['0', '1', '1', '1', '7', '1', '0', '1', '0'],
      ['1', '0', '0', '0', '8', '1', '0', '1', '1'],
      ['1', '0', '0', '1', '9', '1', '1', '0', '0'],
    ],
  },
  {
    kind: 'para',
    text: "Read the table the way the procedure dictates. Four input variables A, B, C, D (A the most significant bit) and four output variables w, x, y, z. Ten specified rows, because a decimal digit only ever takes ten values. The remaining six input words — 1010, 1011, 1100, 1101, 1110, 1111, minterms 10 through 15 — never occur, and the specification says so. Section 3.4 taught what such a promise is worth: those rows are don't-cares, free to be answered 0 or 1, whichever makes the covers cheaper. And section 4.1 built the perfect companion piece. Its guard circuit D = ab + ac, with the engine-pinned cover Σ(10, 11, 12, 13, 14, 15), fires on exactly these six words. The same six rows are freedom inside the converter and alarm conditions outside it.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One set of rows, two roles',
    text: "The six words 1010…1111 play two roles at once. Inside the BCD→excess-3 design they are don't-care rows: the maps fill them with X, and every cover may answer arbitrarily there. Outside it they are illegal inputs. And 4.1's guard D = ab + ac — 2 terms, 4 literals, engine-pinned over Σ(10, 11, 12, 13, 14, 15) — exists to catch them. A careful system wires the guard's alarm alongside the converter, so a stray word is caught rather than silently mistranslated. Freedom and fault detection: the same six rows, seen from two directions.",
  },
  {
    kind: 'para',
    text: "With the table pinned, the output columns are read one at a time — chapter 2's minterm discipline, applied four times in parallel. Output w carries 1s at the BCD inputs [5, 6, 7, 8, 9]; x at [1, 2, 3, 4, 9]; y at [0, 3, 4, 7, 8]; z at [0, 2, 4, 6, 8]. Each list becomes one four-variable map. Each map carries the same six X's in its bottom rows. And the map method of chapter 3 reads each one. Figure 1 shows the quartet with its minimal groups drawn.",
  },
  {
    kind: 'figure',
    caption: "The BCD→excess-3 map quartet: four outputs of the same four inputs, one shared don't-care set (X) on rows 1010…1111. Group outlines are colored in term order — the first term of each cover in blue, the second in purple, the third in green. The literal census runs 5, 7, 4, 1: w = BD + BC + A, x = B′D + B′C + BC′D′, y = C′D′ + CD, z = D′.",
    svg: dld44ForwardMapsSvg(),
  },
  {
    kind: 'para',
    text: "The four maps deserve an honest, uneven reading. The z map is almost embarrassing: its ones sit at 0, 2, 4, 6, 8 — every care row whose D bit is 0. So the two D′ columns cover the whole story, and the engine's minimal form is the single literal z = D′. One inverter, done. The y map is the tidy equivalence shape: ones exactly where C and D agree. It reads C′D′ + CD at 4 literals — a form chapter 2 would call the complement of exclusive-OR, and one that seat 4.5 will reunite with its family. The w map reads three groups — BD, BC and the broad A block — for 5 literals. And x is the expensive one: 7 literals in three groups, B′D + B′C + BC′D′. Its ones scatter across the map, and the bottom-row don't-cares only partially rescue them.",
  },
  {
    kind: 'table',
    caption: "The forward converter's four outputs: engine-pinned ones lists, minimal covers and literal counts.",
    head: ['Output', 'Ones over BCD inputs', 'Engine-minimal cover', 'Literals'],
    rows: [
      ['w', '5, 6, 7, 8, 9', 'BD + BC + A', '5'],
      ['x', '1, 2, 3, 4, 9', 'B′D + B′C + BC′D′', '7'],
      ['y', '0, 3, 4, 7, 8', 'C′D′ + CD', '4'],
      ['z', '0, 2, 4, 6, 8', 'D′', '1'],
    ],
  },
  {
    kind: 'formula',
    name: 'BCD to excess-3: the four minimal covers',
    latex: "w = BD + BC + A \\qquad x = B'D + B'C + BC'D' \\qquad y = C'D' + CD \\qquad z = D'",
    note: "Engine-minimal over the ten care rows 0000…1001; the literal census runs 5 + 7 + 4 + 1, with the six don't-care words 1010…1111 spent as the maps chose.",
  },
  {
    kind: 'para',
    text: "Two remarks complete the reading. First, every cover here is a two-level sum of products, so chapter 3's implementation laws already suffice for the converter itself. The multilevel machinery of this lesson's second half is not needed yet — and we say so plainly. Second, the covers are engine-verified over the care rows: each matches its output column exactly on the ten specified rows, with the X's spent wherever the maps chose. The don't-cares were not decoration. Without the X at cell 12, x's third group BC′D′ could not exist — the group pairs care cell 4 with don't-care cell 12. A cover forbidden from that pairing would need the full four-literal minterm B·C′·D′ on its own.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. The BCD→excess-3 walkthrough: table, maps, forms',
    steps: [
      "Take the specification: four inputs A, B, C, D carrying a BCD digit, four outputs w, x, y, z carrying the same digit in excess-3 — and the code definition is simply digit + 3, so the output range is 0011…1100.",
      "So, copy the ten rows straight from the code definition: 0000→0011, 0001→0100, 0010→0101, 0011→0110, 0100→0111, 0101→1000, 0110→1001, 0111→1010, 1000→1011, 1001→1100 — and mark the six unlisted words 1010…1111 as don't-cares.",
      "Now, read each output's ones off its column: w at [5, 6, 7, 8, 9], x at [1, 2, 3, 4, 9], y at [0, 3, 4, 7, 8], z at [0, 2, 4, 6, 8] — four maps, six X's each, as in figure 1.",
      "Check the map readings against the engine's minimal covers: $w = BD + BC + A$, $x = B'D + B'C + BC'D'$, $y = C'D' + CD$, $z = D'$ — literal census 5, 7, 4, 1.",
      "Hence the circuit: three covers of ordinary two-level size and one bare wire-plus-inverter — z is a single NOT gate on D — and the whole converter prices at seventeen literals before any gate sharing.",
    ],
    answer: 'w = BD + BC + A, x = B′D + B′C + BC′D′, y = C′D′ + CD, z = D′ — census 5 + 7 + 4 + 1',
  },
  {
    kind: 'para',
    text: "One full row is worth tracing end to end, because it exercises all four covers at once. Feed the digit 7, word 0111. w's cover gives BD = 1·1 = 1, so w = 1. x's cover gives B′D = 0·1 = 0, B′C = 0·1 = 0 and BC′D′ = 1·0·0 = 0, so x = 0. y's cover gives C′D′ = 0·0 = 0 but CD = 1·1 = 1, so y = 1. And z = D′ = 0. The outputs read 1010 — ten, which is 7 + 3, exactly the row the pinned table promises. Walking one row is the cheapest simulation there is. It caught nothing, because the engine already walked all ten.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "The classic trap: filling in the don't-cares",
    text: "A truth table for a BCD-input device must never list outputs for rows 1010…1111 as if they were specified — those rows are the converter's freedom, not its specification. If a table shows all sixteen rows with X-free outputs, six answers have been silently invented, and the covers built on them are needlessly expensive or outright wrong. The discipline is short. Ten care rows in the table. X's in the six bottom map rows. Covers verified on the care rows only. That is exactly what the engine pins for all four outputs of this converter.",
  },
  {
    kind: 'para',
    text: "The circuit that follows from the four covers is a two-level AND-OR network: three product terms for w, three for x, two for y, and a single wire through an inverter for z. Inputs B, C and D fan out to several first-level gates. And y's C′D′ and CD terms reuse the very literals that x's groups consume, so a real drawing shares inverters rather than duplicating them — the honest multiple-output observation, even though we minimized each output alone. What the forward converter cannot do is run backwards. Feeding excess-3 words in and hoping for BCD out is a different specification, with a different truth table, a different freedom and — as we will now see — a strikingly similar invoice. Building that reverse converter is our next move.",
  },
]

// ==================== seat 44 — part-dld44-b.ts ====================

/* =====================================================================
 * SEAT 4.4 — Code Converters and Multilevel Circuits (CS RUN 24)
 * Part B: the MIDDLE third — the reverse excess-3→BCD converter (this
 * book's own addition), the binary↔Gray XOR chains, and the adjacency
 * census with its ring figure.
 * ===================================================================== */

export const blocks44b: Block[] = [
  {
    kind: 'heading',
    text: 'The reverse direction: excess-3 to BCD',
  },
  {
    kind: 'para',
    text: "Every converter begs a question the classic reference leaves unanswered: what does the translation look like in the other direction? A receiver that stores excess-3 and must display BCD, or hand BCD to a neighboring unit, needs the reverse map. And the honest answer is this: the reverse converter is not the same circuit read backwards. It is a fresh design with its own truth table, its own maps, and — the interesting part — its own don't-care freedom. The classic chapter works only the forward direction. This section works the reverse, because the comparison is where the understanding lives.",
  },
  {
    kind: 'para',
    text: "Write the reverse specification. The inputs are now the excess-3 word, carried on variables w, x, y, z (w the most significant bit). The outputs are the BCD digit A, B, C, D. In five-year-old words: the mirror design reads the same friendship from the other side — who speaks first and who listens just swap chairs. The care inputs are the ten legal excess-3 words 0011 through 1100 — minterms 3 through 12 — because those, and only those, are the words the code produces. The other six four-bit words are this design's don't-cares: 0000, 0001 and 0010 lie below the excess-3 range, and 1101, 1110, 1111 lie above it. Compare that with the forward design. Its don't-cares were 1010…1111 — a different six, overlapping the reverse set only in 1101, 1110 and 1111.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two codes, three fates for sixteen words',
    text: "Lay the two legality sets side by side. Seven words — 0011 through 1001 — are legal in both codes: they are at once BCD digits 3…9 and excess-3 digits 0…6, so they are care rows in both designs. Six words are legal in exactly one code: 0000, 0001, 0010 are BCD-only, and 1010, 1011, 1100 are excess-3-only — care rows in one converter, don't-cares in the other. The last three words — 1101, 1110, 1111 — are legal in neither code, don't-cares in both designs. Sixteen words, three fates. Draw the picture once and remember it.",
  },
  {
    kind: 'table',
    caption: 'The reverse table, engine-pinned row by row: each excess-3 input word maps to the BCD digit that is word − 3.',
    head: ['w', 'x', 'y', 'z', 'digit', 'A', 'B', 'C', 'D'],
    rows: [
      ['0', '0', '1', '1', '0', '0', '0', '0', '0'],
      ['0', '1', '0', '0', '1', '0', '0', '0', '1'],
      ['0', '1', '0', '1', '2', '0', '0', '1', '0'],
      ['0', '1', '1', '0', '3', '0', '0', '1', '1'],
      ['0', '1', '1', '1', '4', '0', '1', '0', '0'],
      ['1', '0', '0', '0', '5', '0', '1', '0', '1'],
      ['1', '0', '0', '1', '6', '0', '1', '1', '0'],
      ['1', '0', '1', '0', '7', '0', '1', '1', '1'],
      ['1', '0', '1', '1', '8', '1', '0', '0', '0'],
      ['1', '1', '0', '0', '9', '1', '0', '0', '1'],
    ],
  },
  {
    kind: 'para',
    text: "The reverse table is the forward table read upside down — input 0011 maps to output 0000, input 1100 to output 1001 — because excess-3 minus 3 is the digit. Reading the output columns gives four new ones lists: A carries 1s at the inputs [11, 12]; B at [7, 8, 9, 10]; C at [5, 6, 9, 10]; D at [4, 6, 8, 10, 12]. Four maps again. But now the X's sit in the top-left corner cells 0, 1, 2 and the bottom rows 13, 14, 15 — a visibly different freedom from the forward quartet's uniform bottom block. The proofs of it wait in the exercise set's map quartet.",
  },
  {
    kind: 'para',
    text: "The engine's minimal covers for the reverse direction: A = wyz + wx at 5 literals, B = x′z′ + x′y′ + xyz at 7, C = y′z + yz′ at 4, and D = z′ at 1 — every cover engine-verified over its care rows. And now the payoff. Hold the two censuses side by side. Forward w, x, y, z cost 5, 7, 4, 1 literals. Reverse A, B, C, D cost 5, 7, 4, 1. The same census, position by position. The two directions of translation price identically — which nobody would have dared to assume before checking.",
  },
  {
    kind: 'table',
    caption: "The reverse converter's four outputs: engine-pinned ones lists, minimal covers and literal counts — the forward census, exactly.",
    head: ['Output', 'Ones over excess-3 inputs', 'Engine-minimal cover', 'Literals'],
    rows: [
      ['A', '11, 12', 'wyz + wx', '5'],
      ['B', '7, 8, 9, 10', 'x′z′ + x′y′ + xyz', '7'],
      ['C', '5, 6, 9, 10', 'y′z + yz′', '4'],
      ['D', '4, 6, 8, 10, 12', 'z′', '1'],
    ],
  },
  {
    kind: 'formula',
    name: 'Excess-3 to BCD: the four minimal covers',
    latex: "A = wyz + wx \\qquad B = x'z' + x'y' + xyz \\qquad C = y'z + yz' \\qquad D = z'",
    note: "Engine-minimal over the ten care inputs 0011…1100; the literal census 5 + 7 + 4 + 1 mirrors the forward direction exactly.",
  },
  {
    kind: 'para',
    text: "The symmetry goes deeper than the count. The forward converter's cheapest output was z = D′ — the low input bit, complemented. The reverse converter's cheapest output is D = z′ — again the low input bit, complemented. Each direction's one-literal output is the complement of the other direction's low bit. The forward y = C′D′ + CD is the equivalence function of C and D. The reverse C = y′z + yz′ is the exclusive-OR of y and z — the two shapes that seat 4.5 will marry as a family. Even the expensive middles rhyme: x = B′D + B′C + BC′D′ forward, B = x′z′ + x′y′ + xyz reverse. Why does the mirror hold? Both converters translate between the same two sets of ten words, so their information content — and roughly their circuit prices — must agree.",
  },
  {
    kind: 'para',
    text: "One caution keeps the symmetry honest: identical literal censuses do not mean identical circuits. The forward x cover and the reverse B cover cost 7 literals each, but they group different cells on different maps. The wires do not rhyme — only the invoices. Multiple-output sharing could shift either price: a designer allowed to share terms between B and C might beat the 7 + 4 split. But the engine's per-output minimums are the honest baseline, and both directions stand on it. The mirror is a census symmetry, not a wiring identity. Saying that plainly is the difference between admiring a coincidence and understanding one.",
  },
  {
    kind: 'heading',
    text: 'Binary and Gray: the XOR chains',
  },
  {
    kind: 'para',
    text: "The BCD↔excess-3 converters are general-purpose designs: four arbitrary-looking output functions, four maps, no structural shortcut. The binary↔Gray converters are the opposite extreme. Why? The answer sits in chapter 1's definition of the Gray code: successive code words differ in exactly one bit position. That property cannot be an accident of a lucky word list. It must be built into the encoding rule — and the rule that builds it is a chain of exclusive-ORs. Chapter 2 introduced ⊕ as the complement-friendly odd function of two variables. Here it earns its keep as a machine instruction.",
  },
  {
    kind: 'para',
    text: "The binary-to-Gray rule, engine-verified on all 16 rows for four-bit words: G3 = B3, G2 = B3 ⊕ B2, G1 = B2 ⊕ B1, G0 = B1 ⊕ B0. In five-year-old words: the top bit walks straight across. Every other bit asks its left-hand neighbor one tiny question — are we different? Yes or no. The most significant Gray bit is simply passed through. Every other Gray bit compares a binary bit with its left-hand neighbor. Compactly: the Gray word of n is n ⊕ (n shifted right one place) — the same rule at any bit width. Three XOR gates and one wire convert a four-bit binary word to Gray. No maps, no covers, no don't-cares. Some functions are born factored, and the honest response is to not factor them further.",
  },
  {
    kind: 'formula',
    name: 'Binary to Gray (4-bit)',
    latex: "G_3 = B_3 \\qquad G_2 = B_3 \\oplus B_2 \\qquad G_1 = B_2 \\oplus B_1 \\qquad G_0 = B_1 \\oplus B_0",
    note: "Engine-verified on all 16 rows. Compactly, the Gray word of n is n XOR (n shifted right one place) — three XOR gates and a wire.",
  },
  {
    kind: 'table',
    caption: 'All sixteen binary↔Gray rows, engine-verified in both directions — read left to right for binary→Gray, right to left for Gray→binary.',
    head: ['Binary B3…B0', 'n', 'Gray G3…G0'],
    rows: [
      ['0000', '0', '0000'],
      ['0001', '1', '0001'],
      ['0010', '2', '0011'],
      ['0011', '3', '0010'],
      ['0100', '4', '0110'],
      ['0101', '5', '0111'],
      ['0110', '6', '0101'],
      ['0111', '7', '0100'],
      ['1000', '8', '1100'],
      ['1001', '9', '1101'],
      ['1010', '10', '1111'],
      ['1011', '11', '1110'],
      ['1100', '12', '1010'],
      ['1101', '13', '1011'],
      ['1110', '14', '1001'],
      ['1111', '15', '1000'],
    ],
  },
  {
    kind: 'para',
    text: "Reading the table left to right performs the forward conversion. Reading it right to left raises the reverse question — and the reverse chain is an accumulator: B3 = G3, B2 = B3 ⊕ G2, B1 = B2 ⊕ G1, B0 = B1 ⊕ G0. Each binary bit is the running XOR of the Gray bits from the top down. Recover the top bit. Then fold in one Gray bit at a time. The engine pins equality on all 16 rows, and the proof of correctness is a one-line unwinding: since G2 = B3 ⊕ B2, we have B2 = B3 ⊕ G2 once B3 is known. Likewise down the chain: each recovered bit unlocks the next.",
  },
  {
    kind: 'formula',
    name: 'Gray to binary (4-bit)',
    latex: "B_3 = G_3 \\qquad B_2 = B_3 \\oplus G_2 \\qquad B_1 = B_2 \\oplus G_1 \\qquad B_0 = B_1 \\oplus G_0",
    note: "The accumulator pattern: each binary bit folds in one more Gray bit from the top; engine-verified on all 16 rows.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Binary to Gray by the XOR chain',
    steps: [
      "Take the word $B = 1010$ and the chain $G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$.",
      "So, compute bit by bit: $G_3 = 1$, then $G_2 = 1 \\oplus 0 = 1$, then $G_1 = 0 \\oplus 1 = 1$, then $G_0 = 1 \\oplus 0 = 1$ — the Gray word is $1111$.",
      "Now, check it against the engine's 16-row table: the row $1010 \\to 1111$ is pinned there, so the chain and the table agree on this word as on all fifteen others.",
      "Check the neighbours too: in the Gray cycle the word $1111$ sits between $1101$ and $1110$, and each neighbour differs from it in exactly one bit — the adjacency property doing its job in the wild.",
      "Hence the whole converter is three XOR gates and a wire — $G_3$ is $B_3$ passed straight through — and the reverse direction is the same three gates re-chained as an accumulator.",
    ],
    answer: 'Gray(1010) = 1111, with cycle neighbours 1101 and 1110 at one bit each — three XORs and a wire',
  },
  {
    kind: 'para',
    text: "Why would anyone want this code? Count what a counter does. Step a four-bit register through natural binary from 0000 upward and watch the bits. Sixteen cyclic transitions, counting the wrap from 1111 back to 0000. The bits flip in mixed handfuls. The engine's census: only 8 of the 16 transitions flip exactly one bit — the even-to-odd steps. Four transitions flip two bits. Two flip three bits. And two flip all four: the step 0111→1000 and the wrap 1111→0000. Now picture a physical encoder — brushes on a commutator segment, optical slots on a disk — reading out raw binary. On those wide flips it would chatter through every intermediate combination, and a controller sampling mid-transition could read a word that belongs to neither endpoint.",
  },
  {
    kind: 'para',
    text: "Now count the Gray cycle. Order the sixteen words as the Gray column of the table reads them — 0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101, 1111, 1110, 1010, 1011, 1001, 1000, and back to 0000. Every one of the sixteen cyclic steps flips exactly one bit: the census is 16 of 16. That single-bit property is not a lucky inspection of sixteen pairs. It is a theorem of the XOR chain, and it deserves a proof rather than a spot check.",
  },
  {
    kind: 'table',
    caption: 'The adjacency census: bits flipped per cyclic step — Gray 16 of 16 single-bit; natural binary 8 of 16, with the two all-four transitions pinned.',
    head: ['Bits flipped per step', 'Cyclic steps (of 16)', 'Which binary steps'],
    rows: [
      ['exactly 1 bit', '8', '0→1, 2→3, 4→5, 6→7, 8→9, 10→11, 12→13, 14→15'],
      ['exactly 2 bits', '4', '1→2, 5→6, 9→10, 13→14'],
      ['exactly 3 bits', '2', '3→4, 11→12'],
      ['all 4 bits', '2', '0111→1000, and the wrap 1111→0000'],
    ],
  },
  {
    kind: 'derivation',
    title: 'Why the Gray chain steps exactly one bit',
    statement: 'Incrementing a binary word moves its Gray image by exactly one bit — including the 1111→0000 wrap.',
    steps: [
      {
        label: 'Where the flip lands',
        formula: 'n \\to n + 1',
        explanation: "When a binary word increments, let k be the position of its lowest 0-bit. Bits 0 through k−1 were all 1 and fall to 0. Bit k rises to 1. Every bit above k stands completely still.",
      },
      {
        label: 'Both or neither, below k',
        formula: "G_j = B_{j+1} \\oplus B_j \\quad (j < k)",
        explanation: "For every j below k, both operands $B_{j+1}$ and $B_j$ lie inside the flipped block, and XOR of two complemented bits keeps its value — $(x' \\oplus y') = x \\oplus y$ — so those Gray bits hold still.",
      },
      {
        label: 'The lone flip at k',
        formula: "G_k = B_{k+1} \\oplus B_k",
        explanation: "At position k the upper operand $B_{k+1}$ stands still while $B_k$ flips, so $G_k$ flips; and for every j above k neither operand moves at all. Exactly one Gray bit changes.",
      },
      {
        label: 'The wrap',
        formula: '1111 \\to 0000',
        explanation: "At the wrap every binary bit flips at once. $G_0$ through $G_2$ each see both operands flip and hold their value; $G_3 = B_3$ has no upper partner and flips alone — Gray 1000 steps to 0000, again one bit.",
      },
    ],
    result: 'Every cyclic step of the binary count — all sixteen of them, wrap included — moves the Gray word by exactly one bit: the 16-of-16 census, engine-verified.',
  },
  {
    kind: 'figure',
    caption: 'Two cycles of sixteen words. Left: the Gray cycle — every one of the 16 steps (edges) flips exactly one bit, so all edges are green. Right: the natural binary cycle — 8 of 16 steps flip one bit (green), four flip two (amber), two flip three (red), and the two purple steps flip all four: 0111→1000 and the wrap 1111→0000.',
    svg: dld44GrayRingsSvg(),
  },
  {
    kind: 'para',
    text: "The engineering story follows straight from the census. An encoder disk cut in Gray code presents its sensor array with words that never differ by more than one bit between neighboring positions. So a read taken mid-transition can be wrong in at most that one undecided bit — never garbled across four positions at once, as raw binary would be at the 0111→1000 boundary. That is why shaft encoders speak Gray. It is also why asynchronous interfaces that must cross clock domains hand over Gray-coded counters. And there is a quieter family tie: the Karnaugh maps of chapter 3 label their rows and columns in Gray order precisely so that adjacent cells differ in one variable. The map's whole grouping law is this adjacency property wearing a pedagogical hat.",
  },
  {
    kind: 'para',
    text: "The Gray converters also close an exclusive-OR family album that this chapter has been filling page by page. Chapter 2 built XOR from four NAND gates. Chapter 3's map cells owed their adjacency to Gray ordering. Seat 4.2's sum bits were XORs of the operand bits. Seat 4.3's Booth rule tested a bit pair with XOR logic. And now an entire converter family is three XOR gates and a wire. Seat 4.5 gathers the family properly — parity, the odd function, equality detection and the controlled inverter — and the Gray chain will sit in the reunion photograph. For now, note the census: XOR has stopped being a curiosity and started being a workload.",
  },
]

// ==================== seat 44 — part-dld44-c.ts ====================

/* =====================================================================
 * SEAT 4.4 — Code Converters and Multilevel Circuits (CS RUN 24)
 * Part C: the LAST third — multilevel NAND beyond the two-level law,
 * the mirror NOR discipline, the close, terms, the quiz (key
 * 1, 3, 2, 4, 0) and the exercises with three solution figures.
 * ===================================================================== */

export const blocks44c: Block[] = [
  {
    kind: 'heading',
    text: 'Multilevel NAND beyond the two-level law',
  },
  {
    kind: 'para',
    text: "Chapter 3's section 3.3 taught exactly one NAND law: a two-level AND-OR circuit for a sum of products becomes a NAND-NAND circuit, gate for gate, because the double inversion at the level boundary cancels. That law is complete for two-level circuits — and useless beyond them. A multilevel circuit has inversions scattered through its interior, not stacked at one boundary, and the two-level law has nothing to say about them. Real specifications keep producing multilevel shapes anyway: factored covers, product-of-sums wrappers, converter expressions with shared terms. What is needed is a method that converts any AND-OR-NOT drawing to NAND-only, level by level, without algebraic heroics.",
  },
  {
    kind: 'para',
    text: "The block diagram method is that procedure, and its steps are worth quoting almost verbatim, because they are the entire algorithm. In five-year-old words: it is a costume change for a drawing. Every gate swaps its costume for a NAND one. Then we snip the ribbons — the doubled inverters that cancel. First: draw the logic diagram with AND, OR and NOT gates, assuming both the normal and the complemented form of every input variable are available. Second: substitute the NAND equivalent for every gate. An AND gate becomes a NAND followed by an inverter. An OR gate becomes a NAND preceded by an inverter on each input. A NOT gate stays an inverter. Third: cancel. Remove any two cascaded inverters, since double inversion performs no logic. And remove any inverter sitting on a single external input by complementing that input variable instead. The substitutions are seat 2.4's universality identities wearing circuit clothes. The cancellations are nothing more than double negation.",
  },
  {
    kind: 'algorithm',
    title: 'The block diagram method (NAND form)',
    lines: [
      { code: '1  draw the AND-OR-NOT diagram; assume normal + complemented inputs', note: 'the baseline drawing, gates counted honestly' },
      { code: '2  substitute per gate: AND → NAND + inverter; OR → input inverters + NAND; NOT → inverter', note: 'each substitution is a De Morgan identity from seat 2.4' },
      { code: '3  cancel cascaded inverter pairs; absorb single-input inverters by complementing the variable', note: 'double inversion is not a logic function' },
    ],
    note: 'The mirror procedure — the same three steps with the dual substitutions — converts an AND-OR-NOT drawing to NOR-only form.',
  },
  {
    kind: 'para',
    text: "Our flagship is deliberately not the classic reference's worked function. Take F = (A + B′)(C + D) + AC′ — a factored, genuinely multilevel shape: a product of two sums, OR-ed with a third product. The engine pins its truth table as the Σ-list Σ(1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15) — eleven 1s out of sixteen words. Drawn in AND-OR-NOT form, the function costs 7 gates: two first-level ORs (for A + B′ and for C + D), two ANDs, one output OR, and two NOT gates manufacturing B′ and C′. The longest path — say from A through the first OR, the first AND and the output OR — crosses three gates. This is multilevel country by definition.",
  },
  {
    kind: 'example',
    title: 'Illustration 3. The NAND transformation of F = (A + B′)(C + D) + AC′',
    steps: [
      "Take the expression and draw it with AND, OR and NOT: OR(A, B′), OR(C, D), the AND of those two, AND(A, C′), and the output OR — plus two NOT gates for B′ and C′ — a census of 2 OR + 2 AND + 1 OR + 2 NOT = 7 gates.",
      "So, substitute gate by gate: every OR becomes a NAND with inverted inputs, every AND becomes a NAND followed by an inverter, every NOT stays an inverter — and the drawing inflates to 9 NAND-family packages.",
      "Now, cancel the cascades: the two AND-output inverters die against the output stage's input inversions, and the B chain's NOT dies against its own input inversion — pairs of inversions in series, gone.",
      "Check the last law: every remaining inverter sits on a single external input, so complement the variable instead — A′, C′ and D′ ride in as complemented inputs, and B wires straight into its NAND because the B′ inversion cancelled.",
      "Hence five NANDs: $n_1 = (A'B)'$, $n_2 = (C'D')'$, $n_3 = (n_1 n_2)'$, $n_4 = (AC')'$ and $n_5 = (n_3 n_4)' = F$ — engine-simulated equal to the original net on all 16 rows.",
    ],
    answer: 'Census 7 → 9 → 5: n1 = (A′B)′, n2 = (C′D′)′, n3 = (n1n2)′, n4 = (AC′)′, n5 = (n3n4)′ = F',
  },
  {
    kind: 'figure',
    caption: 'The NAND transformation panel for F = (A + B′)(C + D) + AC′. Above: the 7-gate AND-OR-NOT drawing (2 OR + 2 AND + 1 OR + 2 NOT), with A and C fanning out and the two NOT gates making B′ and C′. Below: the 5-NAND net, wire for wire — n1 = NAND(A′, B) replaces the first OR, n2 = NAND(C′, D′) the second, n3 and n4 replace the two ANDs with their boundary inversions absorbed, and n5 replaces the output OR. The census runs 7 → 9 → 5, engine-equal on all 16 rows.',
    svg: dld44NandPanelSvg(),
  },
  {
    kind: 'para',
    text: "Walk the census once more, slowly, because the numbers are the method's advertisement. The AND-OR-NOT drawing: 7 gates. The mechanical substitution of step 2: each of the three ORs becomes one NAND with its input inversions riding the symbol as bubbles; each of the two ANDs becomes a NAND plus an output inverter; the two NOTs stay — 9 NAND-family packages in all. Step 3 then deletes four packages. The two AND-output inverters die against the output NAND's input bubbles. The B chain's NOT dies against its own input bubble. And the C chain's NOT is absorbed by declaring C′ an available input. Five NANDs remain, wired exactly as the figure's lower panel, with A′, C′ and D′ riding in as complemented inputs.",
  },
  {
    kind: 'para',
    text: "Notice what the census teaches in general. The final NAND count equals the number of AND and OR gates in the original drawing — five here — provided the complemented inputs really are available. The NOT gates and the substitution's inverters all vanish into the two cancellation laws. If only normal inputs arrive, each genuinely needed complement costs one more package wired as a one-input NAND, and the honest census says so. The engine simulates both nets across all 16 input rows and reports equality. That is the modern form of the oldest verification promise in this book: the drawing and the algebra agree, because both were checked against the same truth table.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two-level law is a special case, not the method',
    text: "Students who memorize only chapter 3's law try to flatten every function to a sum of products before converting. That is wasteful and sometimes backwards. The multilevel form F = (A + B′)(C + D) + AC′ is already factored; its 7-gate AND-OR-NOT drawing is cheaper than a flattened two-level realization; and the block method converts it without any algebra at all. Use the two-level law when the drawing is two-level. Use the block method when it is not. The tell is simple: if any input-to-output path crosses three or more gates, you are in multilevel country.",
  },
  {
    kind: 'heading',
    text: 'The mirror discipline: multilevel NOR',
  },
  {
    kind: 'para',
    text: "Every NAND rule has a dual NOR rule, because De Morgan's two theorems are themselves duals. The mirror block method runs the same three steps with the dual substitutions. An OR gate becomes a NOR followed by an inverter. An AND gate becomes a NOR preceded by an inverter on each input. A NOT gate stays an inverter. Then cancel cascaded pairs, and absorb single-input inverters by complementing variables. NOR is universal exactly as NAND is — seat 2.4 pinned that — so the procedure must terminate in a NOR-only net. The mirror flagship is again our own: G = (AB + C′)(A + D), engine-pinned at the Σ-list Σ(1, 5, 8, 9, 12, 13, 14, 15).",
  },
  {
    kind: 'para',
    text: "The AND-OR-NOT drawing of G counts 5 gates: one AND for AB, one NOT for C′, two ORs (for AB + C′ and for A + D), and the output AND. The NOR-only net the method delivers counts 4 NOR gates with A′, B′ and C′ as complemented inputs. In five-year-old words: NOR's party trick is opposite day — it says yes only when everyone says no. Hand it upside-down inputs and the trick turns the whole world right side up. That is why the complemented inputs work: o1 = NOR(A′, B′), which is (A′ + B′)′ = AB by De Morgan; o2 = NOR(o1, C′) = (AB + C′)′; o3 = NOR(A, D) = (A + D)′; and o4 = NOR(o2, o3), which expands as (o2 + o3)′ = (AB + C′)(A + D) = G. Why does the census fall from 5 to 4? Because the product-of-sums shape already speaks NOR's dialect — every OR the expression contains becomes one NOR, and the lone input AND collapses into complemented inputs.",
  },
  {
    kind: 'example',
    title: 'Illustration 4. The NOR transformation of G = (AB + C′)(A + D)',
    steps: [
      "Take the AND-OR-NOT drawing: AND(A, B), NOT(C) making C′, OR(AB, C′), OR(A, D), and the output AND — 1 AND + 1 NOT + 2 OR + 1 AND = 5 gates.",
      "So, apply the mirror substitutions: the input AND becomes a NOR over complemented inputs, $o_1 = (A' + B')' = AB$; the NOT is absorbed by declaring C′ available; each OR becomes a NOR — $o_2 = (AB + C')'$ and $o_3 = (A + D)'$.",
      "Now, the output AND becomes $o_4 = (o_2 + o_3)'$, and De Morgan finishes the job: $(o_2 + o_3)' = (AB + C')(A + D) = G$, the cascaded inversions cancelling exactly as the third step promises.",
      "Hence four NOR gates with A′, B′ and C′ as complemented inputs, engine-simulated equal to G on all 16 rows — the census falls 5 → 4, and the exercise set draws the panel wire for wire.",
    ],
    answer: 'o1 = (A′ + B′)′ = AB, o2 = (AB + C′)′, o3 = (A + D)′, o4 = (o2 + o3)′ = G — 4 NOR',
  },
  {
    kind: 'para',
    text: "The NOR mirror also explains a small asymmetry worth noticing. The NAND flagship needed its two NOT gates absorbed to reach five packages. The NOR flagship absorbs its single NOT the same way but also loses a gate outright: an AND over two literals becomes one NOR over complemented inputs, while the surrounding ORs map one-for-one. Neither family wins in general — the spec's shape decides. A factoring that leans sum-of-products favors NAND. A factoring that leans product-of-sums favors NOR. And chapter 3's original advice still rules the first decision, before any of this multilevel machinery is even reached: pick the gate family matching the cheaper canonical cover.",
  },
  {
    kind: 'heading',
    text: 'The close: the bridge to chapter 5',
  },
  {
    kind: 'para',
    text: "Stand back and the lesson's two halves are one idea: a specification becomes a truth table becomes silicon — through maps when the functions are arbitrary, through XOR chains when the structure is regular, through the block method when the silicon must be a single gate family. Chapter 5 industrializes exactly this pipeline. A decoder is a truth-table-line generator. A multiplexer is a truth table you program with wires. A ROM stores the whole table as bits. A PLA stores the covers themselves as product terms. Every converter of this lesson — both BCD↔excess-3 directions, both Gray directions — is two or three medium-scale packages in chapter 5's currency, and the programmable versions need no maps at all. What chapter 4 sells as craft, chapter 5 sells as product.",
  },
  {
    kind: 'para',
    text: "The examination lens is equally concrete. Code-converter problems — complete the table, exploit the don't-cares, read the maps, count the literals — and multilevel NAND or NOR transformations are staples of the GATE Digital Logic section and of university problem sets across this subject's orbit. They test precisely the two skills this lesson drilled: honest truth-table work and disciplined redrawing. Computer Organization and Architecture will meet the Gray code again in asynchronous interface pointers, and the excess-3 code's self-complementing property in decimal arithmetic units. The craft travels. The next seat gathers the exclusive-OR family that the Gray converters just promoted into a workload.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'block diagram method',
        def: "The three-step procedure that turns an AND-OR-NOT drawing into a NAND-only (or, dually, NOR-only) drawing. Draw it. Substitute per gate. Then cancel cascaded inverter pairs and absorb single-input inverters by complementing the input variables.",
      },
      {
        term: 'complemented input',
        def: "An input wire that arrives already inverted — A′ alongside A. The method's third step lets any inverter on a single external input be replaced by such a wire. That is why the final NAND census assumes both forms are available.",
      },
      {
        term: 'cascaded inverters',
        def: "Two NOT gates in series. They compute the identity, so the method deletes the pair wherever it appears — including a NOT gate feeding a gate input drawn with an inversion bubble.",
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The BCD→excess-3 converter receives the input ABCD = 0111. Its outputs wxyz are —',
        options: [
          '1001 — the excess-3 word is the digit plus 2',
          '1010 — the digit is 7, and 7 + 3 = 10, written 1010',
          '1011 — the excess-3 word is the digit plus 4',
          '0100 — excess-3 is the digit minus 3',
          '1100 — the largest excess-3 word, since 0111 is the largest BCD digit',
        ],
        answer: 1,
        explain: "The rule is pinned in the ten-row table: excess-3 writes digit + 3. So the digit 7 (word 0111) becomes 10, written 1010 — option 1. Option 0 adds 2 instead of 3 and lands on 9 = 1001. Option 2 adds 4 and lands on 11 = 1011. Option 3 subtracts — that is the reverse direction's arithmetic, not this one. Option 4 confuses 0111 with 1001: the largest BCD digit is 9, whose excess-3 word 1100 belongs to input 1001, not 0111.",
      },
      {
        q: "The reverse converter (excess-3→BCD) enjoys its own don't-care freedom. Which six input words are its don't-cares?",
        options: [
          '1010…1111 — the same six words as the forward design',
          'None — a converter must answer on all sixteen words',
          '0011…1100 — the ten excess-3 words themselves',
          '0000, 0001, 0010, 1101, 1110, 1111 — the six words outside the excess-3 range 0011…1100',
          'Whichever six words the chosen minimal cover happens to leave uncovered',
        ],
        answer: 3,
        explain: "The reverse design's care inputs are exactly the words the excess-3 code can produce — 0011 through 1100, minterms 3 through 12. So its don't-cares are the other six: 0000, 0001 and 0010 below the range, and 1101, 1110 and 1111 above it — option 3. Option 0 names the forward design's set, the words BCD never produces. Option 1 denies the freedom, but don't-cares come from the code's promise about what will never arrive. Option 2 names the care set, not the free set. Option 4 reverses the logic: a legal cover must answer on every care row, and the freedom is fixed by the code before any cover is chosen.",
      },
      {
        q: 'A four-bit counter steps from 0111 to its successor. In natural binary, how many flip-flop outputs change on that step?',
        options: [
          'Exactly one — every counting step changes a single bit',
          'Exactly two — the low pair swaps',
          'All four — 0111 → 1000 flips every bit, one of the two worst transitions in the census',
          'Exactly three — the carry ripples through the low three positions',
          'None — 0111 is the final word, so the counter wraps',
        ],
        answer: 2,
        explain: "Adding 1 to 0111 gives 1000: the low three 1s fall to 0 and the top 0 rises to 1, so all four positions flip — option 2. It is one of the two all-four transitions the engine pins; the other is the wrap 1111 → 0000. Option 0 describes Gray counting, where all sixteen cyclic steps flip exactly one bit. Option 1 names the two-bit steps (1→2, 5→6, 9→10, 13→14). Option 3 names the three-bit steps (3→4 and 11→12). Option 4 misreads the successor: 0111 is followed by 1000, and only 1111 wraps to 0000.",
      },
      {
        q: "The block method takes F = (A + B′)(C + D) + AC′ from its 7-gate AND-OR-NOT drawing through a 9-package NAND substitution. The two cancellation laws deliver —",
        options: [
          '7 NAND — each law removes exactly one gate',
          '6 NAND — one cascaded pair drops, but an inverter must stay to make B′',
          '4 NAND — one package per input variable',
          '9 NAND unchanged — the laws only relabel the gates',
          '5 NAND gates with A′, C′ and D′ as complemented inputs, engine-equal to F on all 16 rows',
        ],
        answer: 4,
        explain: "The engine counts 9 → 5. The cascaded-inverter law deletes the AND-output inverters against the output stage's input inversions. The single-input law absorbs the remaining inverters by complementing their variables. What remains is n1 = (A′B)′, n2 = (C′D′)′, n3 = (n1n2)′, n4 = (AC′)′ and n5 = (n3n4)′ = F, engine-equal on all 16 rows: option 4. Options 0 and 1 miscount the deletions. Option 2 invents a rule — the package count follows the AND and OR gate count, not the variable count. Option 3 is wrong because the laws genuinely remove packages: double inversion performs no logic. Note that B′ is not among the final complemented inputs — the B chain's double inversion cancelled, so B wires in directly.",
      },
      {
        q: 'The NOR flagship G = (AB + C′)(A + D) is converted by the mirror block method. The NOR-only net counts —',
        options: [
          '4 NOR gates with A′, B′ and C′ as complemented inputs — engine-equal to G on all 16 rows',
          '5 NOR — one per AND-OR-NOT gate, with no cancellation available',
          '3 NOR — the NOT gate and one of the ORs merge into a single package',
          '6 NOR — the mirror always costs one package more than the original drawing',
          'No NOR-only net exists — the product-of-sums shape forces an AND into the drawing',
        ],
        answer: 0,
        explain: "The mirror substitutions give o1 = NOR(A′, B′) = AB by De Morgan, o2 = NOR(o1, C′) = (AB + C′)′, o3 = NOR(A, D) = (A + D)′, and o4 = NOR(o2, o3) = (o2 + o3)′ = (AB + C′)(A + D) = G — four NORs with A′, B′ and C′ as complemented inputs, engine-simulated equal on all 16 rows: option 0. Option 1 misses that the census falls 5 → 4, with the NOT absorbed into the C′ input. Option 2 invents a merger; each original gate maps to at most one NOR. Option 3 invents a surcharge. Option 4 contradicts seat 2.4's universality census — NOR alone can build anything, and the product-of-sums shape is precisely the form NOR speaks natively.",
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
            q: 'A decimal instrument outputs the BCD words 0100 and then 1001. Give the excess-3 word for each, and confirm the one-literal law z = D′ on both rows.',
            solution: [
              "Take the two digits: BCD 0100 is the digit 4, and excess-3 writes digit + 3, so the output word is 7 = $0111$. BCD 1001 is the digit 9, and 9 + 3 = 12 = $1100$. Both rows sit verbatim in the engine-pinned ten-row table.",
              "Now, check the z column. For input 0100 the low bit is $D = 0$ and the output 0111 has $z = 1$. For input 1001 the low bit is $D = 1$ and the output 1100 has $z = 0$.",
              "Hence $z = D'$ holds on both rows — the engine's one-literal minimal cover for z, the cheapest of the four outputs and the one the whole map quartet is honest about.",
            ],
            answer: '0100 → 0111 and 1001 → 1100; z = D′ confirmed on both rows',
          },
          {
            q: 'Convert the binary word 1011 to Gray by the XOR chain, then bring the Gray word back to binary by the accumulator chain, showing every partial bit.',
            solution: [
              "Take the chain $G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$ on $B = 1011$: $G_3 = 1$, $G_2 = 1 \\oplus 0 = 1$, $G_1 = 0 \\oplus 1 = 1$, $G_0 = 1 \\oplus 1 = 0$.",
              "So, the Gray word is $G = 1110$ — the row 1011 → 1110 of the engine-pinned 16-row table.",
              "Now, run the accumulator chain $B_3 = G_3$, $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$ on $G = 1110$: $B_3 = 1$, $B_2 = 1 \\oplus 1 = 0$, $B_1 = 0 \\oplus 1 = 1$, $B_0 = 1 \\oplus 0 = 1$.",
              "Check the round trip: the recovered word is $1011$, the original. The two chains are inverse transformations, engine-verified on all 16 rows.",
            ],
            answer: 'Gray(1011) = 1110, and the accumulator chain returns 1011 — a clean round trip',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Derive the reverse converter's two cheapest outputs: write its ten care rows, collect the ones lists for D and C, then read the maps for the minimal forms D = z′ and C = y′z + yz′.",
            solution: [
              "Take the care inputs — the ten excess-3 words 0011 through 1100 — and invert the forward table row by row: 0011 → 0000, 0100 → 0001, 0101 → 0010, 0110 → 0011, 0111 → 0100, 1000 → 0101, 1001 → 0110, 1010 → 0111, 1011 → 1000, 1100 → 1001.",
              "So, collect the D column. D = 1 exactly at the inputs 0100, 0110, 1000, 1010 and 1100 — the pinned ones list [4, 6, 8, 10, 12]. Every one of them has z = 0. And every care input with z = 1 (0011, 0101, 0111, 1001, 1011) has D = 0.",
              "Hence $D = z'$: one literal, the exact mirror of the forward converter's $z = D'$.",
              "Now, the C column. C = 1 at the inputs 0101, 0110, 1001 and 1010 — the pinned list [5, 6, 9, 10]. On the map these pair into the column groups reading $y'z$ (covering 0101 and 1001) and $yz'$ (covering 0110 and 1010), each pair completed by don't-cares — four literals.",
              "Check against the engine: the covers $D = z'$ and $C = y'z + yz'$ match their care rows exactly, at literal counts 1 and 4, as the quartet below shows.",
            ],
            answer: 'D = z′ (1 literal, ones at 4, 6, 8, 10, 12) and C = y′z + yz′ (4 literals, ones at 5, 6, 9, 10)',
            figures: [
              {
                caption: "The reverse converter's map quartet: care rows 0011…1100, don't-cares at 0000, 0001, 0010, 1101, 1110, 1111. D collapses to the single literal z′ (the two z = 0 columns, blue); C pairs into y′z + yz′ (four literals); A and B price at 5 and 7 — the forward census exactly.",
                svg: dld44ReverseMapsSvg(),
              },
            ],
          },
          {
            q: "Show that the six never-occurring BCD input words are exactly the rows covered by 4.1's guard D = ab + ac, and explain what the guard buys the converter.",
            solution: [
              "Take the guard from seat 4.1: $D = ab + ac$ with the engine-pinned cover $\\Sigma(10, 11, 12, 13, 14, 15)$ — it fires on exactly the six words 1010 through 1111, at a minimal cost of 2 terms and 4 literals.",
              "So, compare the sets: the BCD→excess-3 design's don't-cares are the input rows 1010…1111 — the same six words, because a BCD digit only ever produces 0000…1001.",
              "Now, read the two roles. Inside the converter those rows are freedom, so the maps fill them with X and the covers may answer 0 or 1 there. Outside it they are errors, and the guard is the small second circuit whose whole job is to detect them.",
              "Hence the pairing: the guard flags exactly the words on which the converter is allowed to be arbitrary. A careful system wires the guard's alarm alongside the converter, so a stray word is caught rather than silently mistranslated.",
            ],
            answer: 'The guard covers Σ(10, 11, 12, 13, 14, 15) = the six don\'t-care rows 1010…1111 — it detects what the converter is free to ignore',
          },
          {
            q: 'Transform G = (AB + C′)(A + D) into a NOR-only net by the mirror block method, naming each gate\'s output, and give the census.',
            solution: [
              "Take the AND-OR-NOT drawing — 1 AND + 1 NOT + 2 OR + 1 AND = 5 gates: AND(A, B), NOT(C) making C′, OR(AB, C′), OR(A, D), and the output AND.",
              "So, substitute per the mirror rules: the input AND becomes a NOR over complemented inputs, $o_1 = (A' + B')' = AB$; the NOT is absorbed by declaring the complemented input C′ available; the two ORs become $o_2 = (AB + C')'$ and $o_3 = (A + D)'$.",
              "Now, the output AND becomes $o_4 = (o_2 + o_3)'$, and De Morgan finishes it: $(o_2 + o_3)' = (AB + C')(A + D) = G$, the cascaded inversions cancelling exactly as the third step promises.",
              "Check the census: 4 NOR gates with A′, B′ and C′ as complemented inputs — engine-simulated equal to G on all 16 rows, with the pinned Σ-list $\\Sigma(1, 5, 8, 9, 12, 13, 14, 15)$.",
            ],
            answer: 'o1 = NOR(A′, B′) = AB, o2 = NOR(o1, C′), o3 = NOR(A, D), o4 = NOR(o2, o3) = G — 4 NOR, engine-equal on all 16 rows',
            figures: [
              {
                caption: 'The NOR panel for G = (AB + C′)(A + D): above, the 5-gate AND-OR-NOT drawing with its lone NOT making C′; below, the 4-NOR net with complemented inputs A′, B′, C′ — the NOT gate absorbed, each OR mapped to one NOR, census 5 → 4.',
                svg: dld44NorPanelSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the adjacency census: list the sixteen cyclic steps of the Gray cycle and count the single-bit transitions; then do the same for natural binary, naming the two all-four transitions.',
            solution: [
              "Take the Gray cycle in order: 0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101, 1111, 1110, 1010, 1011, 1001, 1000, and back to 0000.",
              "So, compare each word with its successor bit by bit: every one of the sixteen steps changes exactly one position. 0000→0001 flips the low bit. 0001→0011 flips the next. 0011→0010 flips the low bit again. And so on around the ring: the census is 16 of 16.",
              "Now, natural binary: the steps 0→1, 2→3, 4→5, 6→7, 8→9, 10→11, 12→13 and 14→15 each add one and flip exactly the low bit — 8 single-bit steps of sixteen. The steps 1→2, 5→6, 9→10 and 13→14 flip two bits. The steps 3→4 and 11→12 flip three.",
              "Hence the two worst: 0111→1000 and the wrap 1111→0000 flip all four bits — the engine-pinned worst transitions, and the entire reason Gray encoding exists for one-bit-per-step hardware.",
            ],
            answer: 'Gray: 16 of 16 steps single-bit; binary: 8 of 16 — with 0111→1000 and 1111→0000 flipping all four bits',
            figures: [
              {
                caption: 'The adjacency census as two step charts: above, the Gray cycle — every one of the 16 steps flips exactly one bit; below, natural binary — 8 steps of one bit, 4 of two, 2 of three, and the two purple all-four steps leaving 0111 and 1111.',
                svg: dld44AdjacencyChartSvg(),
              },
            ],
          },
          {
            q: 'Spot-check the NAND flagship\'s Σ-list: evaluate F = (A + B′)(C + D) + AC′ on the rows 0, 1, 8 and 12, confirming the membership of 1, 8 and 12 and the exclusion of 0.',
            solution: [
              "Take row 0, ABCD = 0000: $A + B' = 0 + 1 = 1$ but $C + D = 0 + 0 = 0$, so the product term dies; $AC' = 0 \\cdot 1 = 0$; therefore $F = 0$ — row 0 is excluded, just as the pinned list $\\Sigma(1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15)$ says.",
              "Now, row 1, ABCD = 0001: $A + B' = 1$ and $C + D = 0 + 1 = 1$, so the product term is 1 and $F = 1$ — minterm 1 is a member, the smallest index in the list.",
              "So, row 8, ABCD = 1000: $A + B' = 1$ but $C + D = 0$, so the product term dies again — while $AC' = 1 \\cdot 1 = 1$ carries the row, and $F = 1$: minterm 8 is a member.",
              "Check row 12, ABCD = 1100: $A + B' = 1$ and $C + D = 0 + 0 = 0$, so the OR term dies, while $AC' = 1 \\cdot 1 = 1$ again carries the row: minterm 12 is a member.",
              "Hence the pattern the net wires: the product-of-sums term owns the low block 1, 2, 3 and most of the top half, while the $AC'$ term rescues exactly the C = 0 rows 8, 9, 12 and 13. The engine's equality on all 16 rows is this same fact, counted wholesale.",
            ],
            answer: 'F(0000) = 0, while F(0001) = F(1000) = F(1100) = 1 — matching Σ(1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15)',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson44: Lesson = {
  id: 'dld-code-converters-multilevel',
  number: '4.4',
  title: 'Code Converters and Multilevel Circuits',
  concepts: ['code converters as compatibility circuits', 'BCD to excess-3 with don-t-care freedom', 'the reverse converter and its different freedom', 'binary to Gray and back', 'the adjacency census', 'multilevel NAND beyond the two-level law', 'the block-method steps', 'multilevel NOR'],
  objectives: ['tabulate a code converter and minimize every output over its care set', 'derive both XOR chains of the binary-Gray pair', 'explain why the two converter directions carry different don-t-cares', 'transform a multilevel AND-OR circuit to NAND-only or NOR-only with the block method'],
  prerequisites: ['dld-binary-codes-and-storage-registers', 'dld-nand-nor-implementation'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-nptel-comb'],
  blocks: [...blocks44a, ...blocks44b, ...blocks44c],
}

// ==================== seat 45 — part-dld45-a.ts ====================

/* ------------------------------------------------------------------ */
/* SVG builders — seat 4.5 house design system (COMMON_SPEC):          */
/* transparent background, ink #1e293b, muted #64748b, accent          */
/* #2563eb, accent2 #7c3aed, success #059669, danger #dc2626, thin     */
/* strokes, halo'd labels over shapes, >= 8 px viewBox margins,        */
/* dark-mode-safe palette. XML escapes only ever inside these SVG      */
/* strings; RichText fields use real Unicode characters.               */
/* ------------------------------------------------------------------ */

const INK = '#1e293b'
const MUTED = '#64748b'
const ACCENT = '#2563eb'
const ACCENT2 = '#7c3aed'
const SUCCESS = '#059669'
const DANGER = '#dc2626'

interface TxtOpts {
  size?: number
  fill?: string
  anchor?: 'start' | 'middle' | 'end'
  bold?: boolean
  halo?: boolean
}

function txt(x: number, y: number, s: string, o: TxtOpts = {}): string {
  const size = o.size ?? 12
  const fill = o.fill ?? INK
  const anchor = o.anchor ?? 'start'
  const weight = o.bold ? ' font-weight="700"' : ''
  const halo = o.halo
    ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
    : ''
  return `<text x="${x}" y="${y}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}${halo}>${s}</text>`
}

function wire(pts: Array<[number, number]>, color = INK, sw = 1.5): string {
  const p = pts.map((q) => `${q[0]},${q[1]}`).join(' ')
  return `<polyline points="${p}" fill="none" stroke="${color}" stroke-width="${sw}"/>`
}

function nodeDot(x: number, y: number, color = ACCENT): string {
  return `<circle cx="${x}" cy="${y}" r="3" fill="${color}"/>`
}

/** Distinctive XOR gate: curved back, pointed output, extra input arc.
 *  (x, y) = top-left of the body box, w x h = body size. */
function xorGatePaths(x: number, y: number, w: number, h: number): string {
  const cy = y + h / 2
  const body =
    `M ${x} ${y} Q ${x + w * 0.32} ${y} ${x + w} ${cy}` +
    ` Q ${x + w * 0.32} ${y + h} ${x} ${y + h} Q ${x - w * 0.2} ${cy} ${x} ${y} Z`
  const arc = `M ${x - 7} ${y - 2} Q ${x - 7 - w * 0.25} ${cy} ${x - 7} ${y + h + 2}`
  return (
    `<path d="${body}" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
    `<path d="${arc}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
  )
}

/** Distinctive AND gate: flat left edge, semicircular right side. */
function andGatePaths(x: number, y: number, w: number, h: number): string {
  const r = h / 2
  const body = `M ${x} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x} Z`
  return `<path d="${body}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
}

/** Body figure 1 — the 4-input parity tree with the word 1011 flowing
 *  through it: G1 computes A⊕B = 1, G2 computes C⊕D = 0, G3 gives 1. */
export function dld45ParityTreeSvg(): string {
  const p: string[] = []
  // gates
  p.push(xorGatePaths(150, 66, 64, 48)) // G1, cy = 90
  p.push(xorGatePaths(150, 166, 64, 48)) // G2, cy = 190
  p.push(xorGatePaths(340, 116, 64, 48)) // G3, cy = 140
  // input wires (end at the gate input arc)
  p.push(wire([[70, 78], [140, 78]]))
  p.push(wire([[70, 102], [140, 102]]))
  p.push(wire([[70, 178], [140, 178]]))
  p.push(wire([[70, 202], [140, 202]]))
  // internal routing G1 -> G3 top pin, G2 -> G3 bottom pin
  p.push(wire([[214, 90], [260, 90], [260, 128], [330, 128]]))
  p.push(wire([[214, 190], [300, 190], [300, 152], [330, 152]]))
  // output wire + node
  p.push(wire([[404, 140], [460, 140]]))
  p.push(nodeDot(460, 140))
  // input labels
  p.push(txt(64, 82, 'A = 1', { anchor: 'end' }))
  p.push(txt(64, 106, 'B = 0', { anchor: 'end' }))
  p.push(txt(64, 182, 'C = 1', { anchor: 'end' }))
  p.push(txt(64, 206, 'D = 1', { anchor: 'end' }))
  // intermediate values on the wires
  p.push(txt(237, 84, '1', { size: 13, bold: true, fill: ACCENT }))
  p.push(txt(257, 184, '0', { size: 13, bold: true, fill: ACCENT }))
  // gate labels (over shapes: halo)
  p.push(txt(182, 94, 'XOR', { size: 10, anchor: 'middle', halo: true }))
  p.push(txt(182, 194, 'XOR', { size: 10, anchor: 'middle', halo: true }))
  p.push(txt(372, 144, 'XOR', { size: 10, anchor: 'middle', halo: true }))
  // output labels
  p.push(txt(476, 128, 'A⊕B⊕C⊕D'))
  p.push(txt(476, 150, '= 1 (odd)', { size: 12, bold: true, fill: SUCCESS }))
  // title and footnotes
  p.push(txt(320, 30, 'The 4-input parity tree — the word 1011 flows through', { size: 13, anchor: 'middle' }))
  p.push(txt(320, 264, 'Three 1s — odd weight — so the tree outputs 1.', { size: 12, fill: MUTED, anchor: 'middle' }))
  p.push(txt(320, 284, 'Exactly eight of the sixteen words end this way.', { size: 12, fill: MUTED, anchor: 'middle' }))
  return `<svg viewBox="0 0 640 300" role="img" aria-label="Four-input parity tree of three XOR gates evaluating the word 1011 to 1">${p.join('')}</svg>`
}

/** Body figure 2 — the 4-bit equality detector: an equal pair (A = B =
 *  1011, AND fires) and an unequal near miss (B = 1010, fails at bit 0). */
export function dld45EqualitySvg(): string {
  const drawPanel = (
    dx: number,
    bBits: string[],
    title: string,
    titleX: number,
    verdict: string,
    verdictColor: string,
  ): string => {
    const p: string[] = []
    const cys = [72, 122, 172, 222]
    const aBits = ['1', '0', '1', '1'] // A = 1011, MSB first
    const aNames = ['A₃', 'A₂', 'A₁', 'A₀']
    const bNames = ['B₃', 'B₂', 'B₁', 'B₀']
    const routes: Array<Array<[number, number]>> = [
      [[184, 72], [246, 72], [246, 126], [250, 126]],
      [[184, 122], [238, 122], [238, 140], [250, 140]],
      [[184, 172], [222, 172], [222, 154], [250, 154]],
      [[184, 222], [230, 222], [230, 168], [250, 168]],
    ]
    const failRow = bBits[3] === '0' ? 3 : -1 // bit 0 mismatches in the near-miss panel
    for (let r = 0; r < 4; r++) {
      const cy = cys[r]
      const agrees = aBits[r] === bBits[r]
      p.push(xorGatePaths(120 + dx, cy - 18, 56, 36))
      p.push(`<circle cx="${179.5 + dx}" cy="${cy}" r="3.5" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
      // input wires
      p.push(wire([[64 + dx, cy - 9], [110 + dx, cy - 9]]))
      p.push(wire([[64 + dx, cy + 9], [110 + dx, cy + 9]]))
      // XNOR output -> AND pin
      const routeColor = r === failRow ? DANGER : INK
      p.push(wire(routes[r].map((q) => [q[0] + dx, q[1]] as [number, number]), routeColor))
      // input labels
      p.push(txt(58 + dx, cy - 5, `${aNames[r]} = ${aBits[r]}`, { size: 11, anchor: 'end' }))
      p.push(txt(58 + dx, cy + 13, `${bNames[r]} = ${bBits[r]}`, {
        size: 11,
        anchor: 'end',
        bold: r === failRow,
        fill: r === failRow ? DANGER : INK,
      }))
      // XNOR output value
      p.push(txt(196 + dx, cy - 6, agrees ? '1' : '0', {
        size: 12,
        bold: true,
        fill: agrees ? ACCENT : DANGER,
      }))
      // gate label
      p.push(txt(148 + dx, cy + 4, 'XNOR', { size: 9, anchor: 'middle', halo: true }))
    }
    // AND gate + label + output
    p.push(andGatePaths(250 + dx, 115, 56, 64))
    p.push(txt(278 + dx, 151, 'AND', { size: 10, anchor: 'middle', halo: true }))
    p.push(wire([[306 + dx, 147], [322 + dx, 147]], INK))
    p.push(nodeDot(322 + dx, 147, verdictColor))
    p.push(txt(328 + dx, 136, verdict, { size: 10, bold: true, fill: verdictColor }))
    p.push(txt(328 + dx, 158, verdict === 'EQUAL' ? '1' : '0', { size: 15, bold: true, fill: verdictColor }))
    // panel title
    p.push(txt(titleX, 36, title, { size: 12, bold: true, anchor: 'middle' }))
    return p.join('')
  }
  const p: string[] = []
  p.push(drawPanel(0, ['1', '0', '1', '1'], 'The equal pair: A = B = 1011', 186, 'EQUAL', SUCCESS))
  p.push(drawPanel(368, ['1', '0', '1', '0'], 'The unequal pair: A = 1011, B = 1010', 561, 'UNEQUAL', DANGER))
  p.push(
    txt(384, 316, 'Sixteen of the 256 ordered pairs — exactly one A per B word — drive the AND high.', {
      size: 12,
      fill: MUTED,
      anchor: 'middle',
    }),
  )
  p.push(
    txt(384, 336, 'Every unequal pair fails at least one XNOR, and the AND stays dark.', {
      size: 12,
      fill: MUTED,
      anchor: 'middle',
    }),
  )
  return `<svg viewBox="0 0 768 356" role="img" aria-label="Four-bit equality detector on an equal pair that fires and a near-miss pair that fails at bit 0">${p.join('')}</svg>`
}

/** Body figure 3 — the controlled-inverter panel: the word 0111 through
 *  control 0000 (passes) and control 1111 (complements to 1000). */
export function dld45ControlledInverterSvg(): string {
  const drawPanel = (
    dx: number,
    inv: string,
    outBits: string[],
    outWord: string,
    title: string,
    titleX: number,
    railX: number,
  ): string => {
    const p: string[] = []
    const cys = [70, 110, 150, 190]
    const inBits = ['0', '1', '1', '1'] // the word 0111, MSB first
    const names = ['b₃', 'b₂', 'b₁', 'b₀']
    for (let r = 0; r < 4; r++) {
      const cy = cys[r]
      p.push(xorGatePaths(150 + dx, cy - 15, 56, 30))
      p.push(wire([[64 + dx, cy - 8], [140 + dx, cy - 8]]))
      p.push(wire([[railX, cy + 8], [140 + dx, cy + 8]], ACCENT2))
      p.push(txt(58 + dx, cy - 4, `${names[r]} = ${inBits[r]}`, { size: 11, anchor: 'end' }))
      p.push(txt(246 + dx, cy - 6, outBits[r], { size: 12, bold: true, fill: ACCENT }))
      p.push(txt(178 + dx, cy + 4, 'XOR', { size: 9, anchor: 'middle', halo: true }))
      p.push(wire([[206 + dx, cy], [240 + dx, cy]]))
    }
    // control rail
    p.push(wire([[68 + dx, 224], [railX, 224]], ACCENT2))
    p.push(wire([[railX, 78], [railX, 224]], ACCENT2))
    p.push(txt(63 + dx, 228, `INV = ${inv}`, { size: 12, bold: true, fill: ACCENT2, anchor: 'end' }))
    // result block
    p.push(txt(272 + dx, 132, 'word out', { size: 11, fill: MUTED }))
    p.push(txt(272 + dx, 152, outWord, { size: 14, bold: true }))
    p.push(txt(titleX, 36, title, { size: 12, bold: true, anchor: 'middle' }))
    return p.join('')
  }
  const p: string[] = []
  p.push(drawPanel(0, '0', ['0', '1', '1', '1'], '0111', 'Control 0 — every gate passes its bit', 170, 120))
  p.push(drawPanel(300, '1', ['1', '0', '0', '0'], '1000', 'Control 1 — every gate complements its bit', 466, 420))
  p.push(
    txt(380, 272, 'Word ⊕ 1111 = the bitwise complement, on all sixteen words — here 0111 becomes 1000.', {
      size: 12,
      fill: MUTED,
      anchor: 'middle',
    }),
  )
  return `<svg viewBox="0 0 760 300" role="img" aria-label="Controlled inverter: the word 0111 passing unchanged under control 0 and complementing to 1000 under control 1">${p.join('')}</svg>`
}

/** Solution figure — the identity ladder: all eight pinned laws, each
 *  evaluated on a live witness point. */
export function dld45IdentityLadderSvg(): string {
  const rows: Array<[string, string, string]> = [
    ['x ⊕ 0 = x', 'x = 1', '1 ⊕ 0 = 1'],
    ['x ⊕ 1 = x′', 'x = 0', '0 ⊕ 1 = 1'],
    ['x ⊕ x = 0', 'x = 1', '1 ⊕ 1 = 0'],
    ['x ⊕ x′ = 1', 'x = 0', '0 ⊕ 1 = 1'],
    ['x ⊕ y = y ⊕ x', '(x, y) = (1, 0)', '1 ⊕ 0 = 1 = 0 ⊕ 1'],
    ['(x ⊕ y) ⊕ z = x ⊕ (y ⊕ z)', '(1, 1, 0)', '(1⊕1)⊕0 = 1⊕(1⊕0) = 0'],
    ['x ⊕ y = x′y + xy′', '(x, y) = (1, 0)', '1 = 0·0 + 1·1 = 1'],
    ['x ⊙ y = xy + x′y′', '(x, y) = (0, 0)', '0 ⊙ 0 = 0 + 1 = 1'],
  ]
  const p: string[] = []
  p.push(txt(380, 22, 'The identity ladder — eight laws, each on a live witness', { size: 13, anchor: 'middle' }))
  p.push(txt(90, 44, 'Identity', { size: 11, bold: true, fill: MUTED }))
  p.push(txt(320, 44, 'Point tried', { size: 11, bold: true, fill: MUTED }))
  p.push(txt(480, 44, 'Evaluation', { size: 11, bold: true, fill: MUTED }))
  p.push(txt(700, 44, 'Check', { size: 11, bold: true, fill: MUTED, anchor: 'middle' }))
  rows.forEach((row, i) => {
    const y = 70 + i * 38
    if (i % 2 === 0) {
      p.push(`<rect x="56" y="${y - 24}" width="676" height="32" fill="${ACCENT}" fill-opacity="0.06"/>`)
    }
    p.push(txt(90, y, row[0], { size: 12, halo: true }))
    p.push(txt(320, y, row[1], { size: 12, halo: true }))
    p.push(txt(480, y, row[2], { size: 12, halo: true }))
    p.push(txt(700, y, '✓', { size: 13, bold: true, fill: SUCCESS, anchor: 'middle' }))
  })
  p.push(txt(380, 366, 'Every row is one engine-pinned check — the same witnesses the identity table prints.', { size: 11, fill: MUTED, anchor: 'middle' }))
  return `<svg viewBox="0 0 760 380" role="img" aria-label="Identity ladder: eight exclusive-OR laws each verified on a concrete witness point">${p.join('')}</svg>`
}

/** Solution figure — the odd-function census grid: all sixteen 4-bit
 *  words shaded by the output F = A⊕B⊕C⊕D they produce. */
export function dld45OddCensusSvg(): string {
  const p: string[] = []
  p.push(txt(294, 36, 'The odd function on all sixteen words — exactly eight light up', { size: 13, anchor: 'middle' }))
  for (let i = 0; i < 16; i++) {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 110 + col * 92
    const y = 64 + row * 92
    const cx = x + 46
    const cy = y + 46
    const word = i.toString(2).padStart(4, '0')
    const weight = (word.match(/1/g) ?? []).length
    const odd = weight % 2 === 1
    if (odd) {
      p.push(`<rect x="${x}" y="${y}" width="92" height="92" fill="${ACCENT}" fill-opacity="0.12" stroke="${MUTED}" stroke-width="1"/>`)
    } else {
      p.push(`<rect x="${x}" y="${y}" width="92" height="92" fill="none" stroke="${MUTED}" stroke-width="1"/>`)
    }
    p.push(txt(cx - 38, cy - 28, String(i), { size: 9, fill: MUTED }))
    p.push(txt(cx, cy - 2, word, { size: 15, bold: true, fill: odd ? ACCENT : INK, anchor: 'middle' }))
    p.push(txt(cx, cy + 18, `w = ${weight} · F = ${odd ? 1 : 0}`, { size: 10, fill: MUTED, anchor: 'middle' }))
  }
  p.push(`<rect x="120" y="442" width="14" height="14" fill="${ACCENT}" fill-opacity="0.18" stroke="${ACCENT}" stroke-width="1"/>`)
  p.push(txt(142, 454, 'odd weight — F = 1 (8)', { size: 11, fill: MUTED }))
  p.push(`<rect x="330" y="442" width="14" height="14" fill="none" stroke="${MUTED}" stroke-width="1"/>`)
  p.push(txt(352, 454, 'even weight — F = 0 (8)', { size: 11, fill: MUTED }))
  return `<svg viewBox="0 0 560 470" role="img" aria-label="Sixteen-cell census grid with the eight odd-weight words shaded as the ones where the four-input XOR outputs 1">${p.join('')}</svg>`
}

/** Solution figure — the Hamming bridge: this seat's single check bit
 *  versus seat 1.5's positioned check bits (structural, no codewords). */
export function dld45HammingBridgeSvg(): string {
  const p: string[] = []
  // ---- left panel: one check bit over three data bits ----
  const lx = [90, 134, 178, 222]
  const lnames = ['d₂', 'd₁', 'd₀', 'P']
  const lvals = ['1', '0', '1', '0']
  for (let j = 0; j < 4; j++) {
    if (j === 3) {
      p.push(`<rect x="${lx[j]}" y="90" width="44" height="44" fill="${ACCENT}" fill-opacity="0.15" stroke="${INK}" stroke-width="1.5"/>`)
    } else {
      p.push(`<rect x="${lx[j]}" y="90" width="44" height="44" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
    }
    p.push(txt(lx[j] + 22, 82, lnames[j], { size: 11, fill: MUTED, anchor: 'middle' }))
    p.push(txt(lx[j] + 22, 120, lvals[j], { size: 16, bold: true, fill: j === 3 ? ACCENT : INK, anchor: 'middle' }))
  }
  const larc = (x2: number, depth: number) =>
    `<path d="M 244 136 Q ${(244 + x2) / 2} ${depth} ${x2} 136" fill="none" stroke="${ACCENT}" stroke-width="1.5"/>`
  p.push(larc(200, 160))
  p.push(larc(156, 178))
  p.push(larc(112, 198))
  p.push(txt(178, 40, 'This seat — one check bit, one watch', { size: 12, bold: true, anchor: 'middle' }))
  p.push(txt(178, 216, 'P = d₂ ⊕ d₁ ⊕ d₀ = 0 — word 1010 is even', { size: 11, fill: MUTED, anchor: 'middle' }))
  p.push(txt(178, 238, 'the checker C reads 0 — clean — on all 16 rows', { size: 11, fill: MUTED, anchor: 'middle' }))
  // ---- divider ----
  p.push(`<line x1="352" y1="60" x2="352" y2="250" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 3"/>`)
  // ---- right panel: 1.5's positioned checks (structural) ----
  const rnames = ['p₁', 'p₂', 'd₁', 'p₄', 'd₂', 'd₃', 'd₄']
  const rfill = [ACCENT, ACCENT2, 'none', SUCCESS, 'none', 'none', 'none']
  for (let j = 0; j < 7; j++) {
    const x = 390 + j * 44
    if (rfill[j] === 'none') {
      p.push(`<rect x="${x}" y="90" width="44" height="44" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
    } else {
      p.push(`<rect x="${x}" y="90" width="44" height="44" fill="${rfill[j]}" fill-opacity="0.12" stroke="${INK}" stroke-width="1.5"/>`)
    }
    p.push(txt(x + 22, 82, rnames[j], { size: 11, fill: MUTED, anchor: 'middle' }))
  }
  const rarc = (x1: number, x2: number, depth: number, color: string) =>
    `<path d="M ${x1} 136 Q ${(x1 + x2) / 2} ${depth} ${x2} 136" fill="none" stroke="${color}" stroke-width="1.5"/>`
  p.push(rarc(412, 500, 170, ACCENT))
  p.push(rarc(412, 588, 194, ACCENT))
  p.push(rarc(412, 676, 218, ACCENT))
  p.push(rarc(456, 500, 158, ACCENT2))
  p.push(rarc(456, 632, 182, ACCENT2))
  p.push(rarc(544, 588, 158, SUCCESS))
  p.push(rarc(544, 632, 182, SUCCESS))
  p.push(rarc(544, 676, 206, SUCCESS))
  p.push(txt(544, 40, 'Seat 1.5 — three check bits, split watches', { size: 12, bold: true, anchor: 'middle' }))
  p.push(txt(544, 216, 'each tinted cell checks what its arcs touch', { size: 11, fill: MUTED, anchor: 'middle' }))
  p.push(txt(544, 238, "the locate-the-flip procedure is 1.5's story", { size: 11, fill: MUTED, anchor: 'middle' }))
  // ---- shared bottom lines ----
  p.push(
    txt(360, 272, "One check bit buys detection; 1.5's split watches buy location.", {
      size: 12,
      anchor: 'middle',
    }),
  )
  p.push(txt(360, 292, "Parity is Hamming's one-check-bit case.", { size: 12, anchor: 'middle' }))
  return `<svg viewBox="0 0 720 310" role="img" aria-label="Hamming bridge: a single parity bit watching all data bits versus seat 1.5's three positioned check bits each watching a subset">${p.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 4.5 — Exclusive-OR and Equivalence Functions                  */
/* Part A: the family album + the identity set (first third)          */
/* ------------------------------------------------------------------ */

export const blocks45a: Block[] = [
  {
    kind: 'heading',
    text: 'The Family Album: One Gate, Five Photographs',
  },
  {
    kind: 'para',
    text: "Think of a big family album. One relative hides in every photograph. Nobody ever says this relative's name. In this book, that relative is the **exclusive-OR** — its nickname is XOR, a tiny logic gate. Chapter 2 built it from four NAND gates and moved on. Chapter 3 kept finding its footprints between map cells that differ in exactly one variable. Unit 4 has leaned on it in seat after seat. Always a helper. Never the star. This lesson finally turns the album face out. We will name the family. We will pin its algebra with the engine. Then we will cash the four jobs the gate has quietly done since chapter 1. By the end, the operator you have been trusting on faith will carry a complete identity card.",
  },
  {
    kind: 'para',
    text: "Start with the older photographs. Seat 2.4 proved NAND universal. As a working demonstration, it wired four NAND gates into a network that outputs 1 exactly when its two inputs disagree — the exclusive-OR. The engine re-verified that bridge for this seat. The four-NAND network still equals XOR on all four input points. Then seat 4.1 analyzed the flagship $F = (a'b + ab')(a + b)$ and watched it collapse into a single exclusive-OR whose output column is 0, 1, 1, 0. The pinned identity $(a + b)(a' + b') = a'b + ab'$ was the bridge it crossed. Two different doorways, one room. Whenever a circuit cares whether bits differ, XOR is where it arrives.",
  },
  {
    kind: 'para',
    text: "Unit 4 added the newer photographs. The half adder of 4.2 produces its sum bit as $S = x \\oplus y$. The full adder stacks a third input on top: $S = x \\oplus y \\oplus z$, with the engine-pinned column 0, 1, 1, 0, 1, 0, 0, 1. Seat 4.2 also showed that the full subtractor's difference bit is the very same function of its three inputs. Booth's algorithm in 4.3 decides between add, subtract and pure shift by reading the pair $(Q_0, Q_{-1})$ — at heart a tiny two-bit comparison. And the code converters of 4.4 are XOR chains in a different uniform. The binary-to-Gray rule $G_2 = B_3 \\oplus B_2$ — with $G_1 = B_2 \\oplus B_1$ and $G_0 = B_1 \\oplus B_0$ — is exactly why adjacent Gray words from 1.6 differ in a single bit. All sixteen cyclic neighbour pairs of them.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why one gate keeps winning',
    text: "A circuit asks XOR's question whenever 'how do these bits differ?' matters more than 'what are these bits?'. Addition asks it — a sum bit is the difference of two bits. Subtraction asks it — a complement is the difference from a word of 1s. Coding asks it — Gray adjacency is disagreement planted on purpose, in exactly one position. Transmission asks it — parity is the difference count mod 2. Comparison asks it — equality is simply the absence of difference. Five questions, one operator. That is the whole family album in a sentence.",
  },
  {
    kind: 'list',
    items: [
      "Seat 2.4 — the four-NAND build: XOR assembled from cheaper parts, re-verified on all four points for this seat.",
      "Seat 4.1 — the analysis flagship $(a'b + ab')(a + b)$, which collapsed to a lone XOR with the column 0, 1, 1, 0.",
      "Seat 4.2 — the sum bits: $S = x \\oplus y$ at the half adder, $S = x \\oplus y \\oplus z$ at the full adder.",
      "Seat 4.3 — Booth's pair test on $(Q_0, Q_{-1})$: the 10 pair subtracts, the 01 pair adds, the others only shift.",
      "Seat 4.4 — the Gray chains: $G_2 = B_3 \\oplus B_2$ and its siblings, the engine of one-bit adjacency.",
    ],
  },
  {
    kind: 'para',
    text: "One small word about names, because books spell them untidily. **Exclusive-OR** is also written EX-OR or XOR, and its operator symbol ⊕ is read simply 'ex-or'. Its complement wears four hats: equivalence, XNOR, coincidence, and the equality function. We will write it $x \\odot y$ and mostly say 'equivalence'. Why is that the honest name? Because $x \\odot y$ outputs 1 exactly when the two statements x and y carry the same truth value. Agreeing is what equivalence means. The five sightings above are the album. The algebra below is the identity card. The four jobs in the rest of the lesson are the cash the album pays.",
  },
  {
    kind: 'para',
    text: "Why 'exclusive'? Play a tiny game first. A bell rings when exactly one friend raises a hand. One hand: ring. Two hands: quiet. No hands: quiet. That is the 'exclusive' part. Now put the operator beside its close relative. The inclusive OR of chapter 2 outputs 1 when at least one input is 1. There, the both-1 case is welcome. Exclusive-OR keeps the same two disagreement cases but excludes the both-1 case. Two 1s cancel instead of merging. That is the self-cancel law making its first appearance as behavior. That single exclusion is why $x \\oplus y$ is the sum bit of a half adder rather than its carry. When both inputs are 1, the sum goes to 0 and the carry absorbs the collision. So read 4.2's half adder this way. It is the smallest photograph of the whole family. Sum and carry are the two different ways a circuit can react to a pair of colliding 1s.",
  },
  {
    kind: 'para',
    text: "The plan follows the album's logic. First comes the algebra: eight engine-pinned identities that make ⊕ a full citizen of Boolean algebra, standing beside its twin ⊙. Then come the jobs, one section each. The odd function carries the parity application — the transmission job. The **equality detector** carries the comparison job. The **controlled inverter** carries the arithmetic job. The fourth job, the sum and difference bits of seat 4.2, is already banked. We close with the unit's census and the bridges forward. Chapter 5 holds the magnitude comparator and parity inside stored ROM and PLA data. The ALU's difference machinery lives over in Computer Organization and Architecture.",
  },
  {
    kind: 'heading',
    text: 'The Identity Set: Eight Laws, All Pinned',
  },
  {
    kind: 'para',
    text: "Fix the definition first. Two bits stand in front of the gate. If they disagree, the gate says 1. If they agree, it says 0. That gate is the exclusive-OR of two bits, written $x \\oplus y$. Its column reads 0 on 00, 1 on 01, 1 on 10, 0 on 11 — the column 0, 1, 1, 0 that has followed us since the half adder. Its complement is the equivalence function, written $x \\odot y$. It says 1 exactly when the inputs agree: the column 1, 0, 0, 1. Chapter 2 treated ⊕ as a convenient shorthand. From this seat on, it is an operator with rights. The eight laws below are its identity card. The engine verified every one of them on every point of its domain. The witness column records a live point each law was checked on.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Exclusive-OR (XOR)',
        def: "The function that outputs 1 exactly when its two inputs disagree; algebraic form $x'y + xy'$, operator symbol ⊕. On two inputs its column is 0, 1, 1, 0.",
      },
      {
        term: 'Equivalence (XNOR)',
        def: "The complement of XOR — it outputs 1 exactly when its inputs agree; form $xy + x'y'$, symbol ⊙. Some books call it the equality or coincidence function; its column is 1, 0, 0, 1.",
      },
      {
        term: 'Odd function',
        def: "An n-input exclusive-OR: it outputs 1 exactly when an odd number of its inputs are 1. With four inputs, exactly 8 of the 16 words qualify — the odd-weight words.",
      },
      {
        term: 'Even function',
        def: "The odd function's complement: it outputs 1 on even-weight words. It is built most naturally with the equivalence operator ⊙ instead of ⊕.",
      },
      {
        term: 'Parity generator',
        def: "The transmitter's circuit. It computes the extra parity bit, here $P = d_0 \\oplus d_1 \\oplus d_2$, so that the whole traveling word carries even weight.",
      },
      {
        term: 'Parity checker',
        def: "The receiver's circuit $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$. It reads 0 exactly when the received word is even-parity clean, and 1 when the parity is broken.",
      },
      {
        term: 'Controlled inverter',
        def: "A row of XOR gates that share one control word. Control 0000 passes every data bit ($b \\oplus 0 = b$); control 1111 complements every bit ($b \\oplus 1 = b'$).",
      },
      {
        term: 'Equality detector',
        def: "Four XNOR gates feeding one AND gate. It fires exactly when two 4-bit words agree in every position — on exactly 16 of the 256 ordered pairs of words.",
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The engine-pinned identity set of the exclusive-OR',
    head: ['Law', 'Statement', 'Witness', 'Reading'],
    rows: [
      ['Null law', "$x \\oplus 0 = x$", '$x = 1$', '0 is the pass-constant'],
      ['Complement law', "$x \\oplus 1 = x'$", '$x = 0$', '1 is the complement-constant'],
      ['Self-cancel law', "$x \\oplus x = 0$", '$x = 1$', 'a repeated bit cancels itself'],
      ['Excluded middle', "$x \\oplus x' = 1$", '$x = 0$', 'a bit and its complement always disagree'],
      ['Commutativity', "$x \\oplus y = y \\oplus x$", '$(1, 0)$', 'disagreement works both ways round'],
      ['Associativity', "$(x \\oplus y) \\oplus z = x \\oplus (y \\oplus z)$", '$(1, 1, 0)$', 'grouping is free, parentheses drop'],
      ['Sum-of-products form', "$x \\oplus y = x'y + xy'$", '$(1, 0)$', 'the two disagreement minterms, ORed'],
      ['Equivalence form', "$x \\odot y = xy + x'y'$", '$(0, 0)$', 'the two agreement minterms, ORed'],
    ],
  },
  {
    kind: 'para',
    text: "Two of these laws have no twin among the AND-OR identities of chapter 2. They change the operator's whole character. The self-cancel law $x \\oplus x = 0$ says a repeated input annihilates itself. OR merely absorbs a repeat, since $x + x = x$. XOR eats it. The excluded middle $x \\oplus x' = 1$ says a bit and its complement are guaranteed to disagree. Under AND the same pair annihilates ($x x' = 0$). Under OR it saturates ($x + x' = 1$). Only under XOR is the answer 1 for the reason we keep needing: the two sides differ. That is why XOR, and not OR, is the book's natural difference detector.",
  },
  {
    kind: 'para',
    text: "The discipline behind the table deserves one sentence before the algebra starts. The engine checked each law on its whole domain, not on a symbolic sketch. The one-variable laws: both points. The two-variable laws: all four points. The three-variable associativity law: all eight points. A law that survives its entire domain is pinned. Nothing in this seat quotes an unverified identity. That is the same standard every seat of the unit has been held to since 4.1's voter.",
  },
  {
    kind: 'derivation',
    title: 'The sum-of-products form of exclusive-OR',
    statement: "Write $x \\oplus y$ as a sum of minterms, then check it against the disagreement column.",
    steps: [
      {
        label: 'Read the 1-rows',
        formula: "x \\oplus y = \\Sigma(1, 2)",
        explanation: "In 2.3's minterm numbering, x carries weight 2 and y weight 1. So the 1-rows are 01 (minterm 1) and 10 (minterm 2) — exactly the two disagreement rows.",
      },
      {
        label: 'Expand each minterm',
        formula: "m_1 = x'y, \\quad m_2 = xy'",
        explanation: "Minterm 1 has x low and y high, so it is x′y. Minterm 2 has x high and y low, so it is xy′. One product per way of disagreeing.",
      },
      {
        label: 'OR the minterms',
        formula: "x \\oplus y = x'y + xy'",
        explanation: "The sum-of-products form ORs the two minterms, exactly as 2.3's Σ-notation promised. The list was the algebra waiting to be written out.",
      },
      {
        label: 'Cross-check the column',
        formula: "00 \\to 0,\\; 01 \\to 1,\\; 10 \\to 1,\\; 11 \\to 0",
        explanation: "Evaluate the form on the four points. It reproduces the engine column 0, 1, 1, 0 — the same column the half adder's sum bit and 4.1's collapsed flagship produced.",
      },
    ],
    result: "$x \\oplus y = x'y + xy'$ — the disagreement form: exactly one input high. The two products can never be 1 together. So the minterms never overlap, and no term is redundant.",
  },
  {
    kind: 'derivation',
    title: 'The equivalence form',
    statement: "Complement the disagreement form, then simplify to the agreement form of the equivalence function.",
    steps: [
      {
        label: 'Complement and apply De Morgan',
        formula: "(x'y + xy')' = (x + y')(x' + y)",
        explanation: "De Morgan turns the complement of an OR into an AND of complements. Each product flips term by term.",
      },
      {
        label: 'Multiply out',
        formula: "xx' + xy + x'y' + y'y",
        explanation: "Four products appear when the AND is expanded. Two of them are headed for the door.",
      },
      {
        label: 'Drop the impossible terms',
        formula: "xx' = 0, \\quad y'y = 0",
        explanation: "A variable ANDed with its own complement is 0. That is chapter 2's complement law, so those two products vanish.",
      },
      {
        label: 'Collect what survives',
        formula: "x \\odot y = xy + x'y'",
        explanation: "What remains is the agreement form. One product for 'both bits 1'. One for 'both bits 0'.",
      },
    ],
    result: "$x \\odot y = xy + x'y' = (x \\oplus y)'$ — agreement is the exact complement of disagreement. One law, two readings. The XNOR gate is born with its own SOP form.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Exclusive-OR is its own inverse',
    text: "Flip a light switch twice and the lamp is back where it started. In five-year-old words: XOR is that switch. Tap it twice and you are home. Stack associativity on the self-cancel law and XOR does the same trick: $x \\oplus y \\oplus y = x \\oplus (y \\oplus y) = x \\oplus 0 = x$. XOR-ing twice with the same word restores the original. The operator undoes itself. One honest sentence of intuition, no more. This self-inverse character is why re-encrypting with the same one-time pad restores the plaintext, and why a second identical parity pass cancels the first. The cipher analogy stops there. The algebra does not.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Try the eight laws on live points.',
    steps: [
      "Take $x = 1$ and $y = 0$ as the live witnesses. So $x' = 0$ and $y' = 1$.",
      "So, the null law gives $x \\oplus 0 = 1 \\oplus 0 = 1$ — the operand came back unchanged.",
      "Now, the complement law at $x = 0$: $0 \\oplus 1 = 1$, which is $x'$ at that point — the constant 1 flips the bit.",
      "Now, the self-cancel law at $x = 1$: $1 \\oplus 1 = 0$ — the bit cancels its own copy.",
      "Now, the excluded middle at $x = 1$: $x \\oplus x' = 1 \\oplus 0 = 1$ — a bit and its complement never agree.",
      "Check the pair laws on the same witnesses: $1 \\oplus 0 = 0 \\oplus 1 = 1$ for commutativity, and $(1 \\oplus 1) \\oplus 0 = 1 \\oplus (1 \\oplus 0) = 0$ for associativity.",
      "Hence the SOP form closes the sweep at $(x, y) = (1, 0)$: $x'y + xy' = 0 \\cdot 0 + 1 \\cdot 1 = 1$. The direct operator reads $1 \\oplus 0 = 1$ — agreement.",
    ],
    answer: "All eight laws hold on their witnesses. The four one-variable laws return 1, 1, 0, 1. Commutativity and associativity agree at every grouping. The SOP form matches the direct XOR at $(1, 0)$.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: '⊕ is not OR — the two classic slips',
    text: "Two slips catch almost everyone. Slip one: $1 \\oplus 1 = 0$, not 1. Exclusive-OR forbids double occupancy — which is precisely why it can model a sum bit that carries. Slip two: $x \\oplus 1 = x'$, not $x$. A constant 1 on one input does not vanish, the way $x + 1 = 1$ or $x \\cdot 1 = x$ might train you to expect. It complements. Whenever a simplification involving ⊕ feels slippery, fall back on the eight-law table. Or fall back on the SOP form, which converts ⊕ back into the familiar AND-OR territory of chapter 3.",
  },
  {
    kind: 'para',
    text: "Associativity earns its row in the table by deleting parentheses. $A \\oplus B \\oplus C \\oplus D$ needs no grouping convention, because both parenthesizations agree. The engine pins that agreement point by point. Associativity also tempts us to order three- and four-input XOR gates from a catalogue. Hardware is honest about the temptation. Wide XOR gates are uneconomical to fabricate. Even the two-input gate is usually assembled from cheaper parts — seat 2.4's four-NAND construction is our standing example. In practice a 4-input XOR becomes a tree of three two-input gates. Two gates work in parallel; one gate combines their answers. That is the drawing the parity tree uses below. A straight chain of the same three gates computes the identical function one level deeper. The algebra does not care which you pick. The clock does.",
  },
  {
    kind: 'para',
    text: "The two sum-of-products forms fix the vocabulary for everything that follows. Because $x \\oplus y$ fires on exactly-one-high inputs, an n-input XOR fires on words carrying an odd count of 1s. That is the odd function — proved properly in the next section. Its complement, naturally written with ⊙, fires on even counts. Disagreement, agreement, odd, even. Four small words for two columns of a truth table. Every application in the remainder of this seat grows out of them.",
  },
  {
    kind: 'para',
    text: "One more reading of the table earns its keep later. The null and complement laws together say this: XOR-ing with a constant k leaves a bit alone when k = 0 and flips it when k = 1. One gate, two personalities, selected by a wire. The self-cancel and excluded-middle laws say this: a bit XOR-ed with a known partner reads 0 when the partners match and 1 when they differ. One gate, a built-in comparator. The controlled-inverter section cashes the first reading. The equality-detector section cashes the second. Nothing in the applications that follow is more than these laws plus AND and OR.",
  },
  {
    kind: 'formula',
    name: 'Exclusive-OR, sum-of-products form',
    latex: "x \\oplus y = x'y + xy'",
    note: "The disagreement form: one product for x low, one for y low. They can never both be 1 at once.",
  },
  {
    kind: 'formula',
    name: 'Equivalence (XNOR), sum-of-products form',
    latex: "x \\odot y = xy + x'y' = (x \\oplus y)'",
    note: "The agreement form — and the exact complement of the disagreement form.",
  },
]

// ==================== seat 45 — part-dld45-b.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 4.5 — Exclusive-OR and Equivalence Functions                  */
/* Part B: the odd function, parity, the equality detector (middle)   */
/* ------------------------------------------------------------------ */

export const blocks45b: Block[] = [
  {
    kind: 'heading',
    text: 'The Odd Function: Eight Words of Sixteen',
  },
  {
    kind: 'para',
    text: "Feed an exclusive-OR tree more than two inputs, and a pattern appears that deserves its own name. Watch the output as the inputs arrive one at a time. Each new 1 toggles the running value, like flicking a light switch. Each new 0 leaves it alone. That is the complement law and the null law doing shift work. When the last input has been absorbed, the output is 1 exactly when the input word contains an odd number of 1s. Count the 1s like cookies and pair them up. A leftover cookie means the count is odd. A function with that property is called an **odd function**. Its complement, which fires on even-weight words, is the **even function**. For four inputs the engine census is exact. Of the sixteen 4-bit words, exactly eight — the odd-weight ones — drive $A \\oplus B \\oplus C \\oplus D$ to 1.",
  },
  {
    kind: 'equation',
    latex: 'F = A \\oplus B \\oplus C \\oplus D',
    note: "The odd function on four inputs: it reads 1 exactly on the eight odd-weight words — indices 1, 2, 4, 7, 8, 11, 13, 14 — and 0 on the other eight.",
  },
  {
    kind: 'derivation',
    title: 'Why an n-input exclusive-OR is the odd function',
    statement: "Show that a tree of exclusive-OR gates over n inputs fires exactly on odd-weight words.",
    steps: [
      {
        label: 'Two inputs first',
        formula: "x \\oplus y = x'y + xy'",
        explanation: "The disagreement form fires on 01 and 10 — the two weight-1 words. The weight-0 word 00 and the weight-2 word 11 stay dark.",
      },
      {
        label: 'Extend by one input',
        formula: "(x \\oplus y) \\oplus z",
        explanation: "By associativity, growing the tree by one input just XORs the previous output with the new bit. No regrouping is ever needed.",
      },
      {
        label: 'Watch the toggle',
        formula: "F \\oplus 0 = F, \\qquad F \\oplus 1 = F'",
        explanation: "The null and complement laws do all the work. A 0 input preserves the running value. A 1 input flips it.",
      },
      {
        label: 'Count the flips',
        formula: "\\text{output} = \\text{weight} \\bmod 2",
        explanation: "Start from 0. Each 1 in the word flips the running value exactly once. So the output ends on 1 precisely when the number of flips — the weight — is odd.",
      },
    ],
    result: "An $n$-input exclusive-OR is the odd function: output 1 exactly on odd-weight words. For four inputs the census is pinned — eight of the sixteen words, indices 1, 2, 4, 7, 8, 11, 13, 14.",
  },
  {
    kind: 'figure',
    caption:
      "The 4-input parity tree: three two-input XOR gates in the tree shape. The word 1011 flows left to right. The top gate computes $1 \\oplus 0 = 1$. The bottom gate computes $1 \\oplus 1 = 0$. The output gate computes $1 \\oplus 0 = 1$. Three 1s in — odd weight — output 1. Exactly eight of the sixteen words end this way.",
    svg: dld45ParityTreeSvg(),
  },
  {
    kind: 'para',
    text: "Read the drawing from the inputs. The word 1011 arrives. The top gate takes $A$ and $B$ and produces $1 \\oplus 0 = 1$. The bottom gate takes $C$ and $D$ and produces $1 \\oplus 1 = 0$. The output gate combines $1 \\oplus 0 = 1$. The tree shape matters only for speed. Two gates work in parallel, and the third waits on both. So a four-input word is judged in two gate levels. A straight chain of the same three gates — 4.2's full-adder sum $S = x \\oplus y \\oplus z$ is exactly a three-input chain — needs one level per extra input. Associativity guarantees that the two drawings compute the same function. Only the stopwatch can tell them apart.",
  },
  {
    kind: 'para',
    text: "The tree also explains a coincidence you met in 4.2. The full adder's sum column is 0, 1, 1, 0, 1, 0, 0, 1. That is the odd function on three variables in disguise. Read the eight rows as 3-bit words, and the 1s sit exactly on 001, 010, 100 and 111 — the four odd-weight words, $\\Sigma(1, 2, 4, 7)$ in 2.3's notation. That is no accident. A sum bit answers one question: did an odd number of 1s arrive at this position? And that question is the odd function's whole personality. The half adder's 0, 1, 1, 0 is the two-variable case. There, odd weight and plain disagreement coincide.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The checkerboard no map can group',
    text: "Draw the odd function on a four-variable Karnaugh map from 3.1, and the 1s form a checkerboard. No two of them share an edge. Why? Two odd-weight words always differ in an even, nonzero number of positions — at least two. Grouping is impossible, and two-level simplification is powerless. Seat 4.2's engine census priced the three-input odd function — the full-adder sum $\\Sigma(1, 2, 4, 7)$ — at four 3-input ANDs plus one 4-input OR for that single output. The XOR realization needs just two XOR gates. 3.3's two-level NAND/NOR law and 3.4's tabulation method both hunt for smaller AND-OR covers. The odd function is the standing proof that sometimes the winning move is a different operator, not a smaller cover.",
  },
  {
    kind: 'para',
    text: "The even function is the odd function's complement, and it is where the equivalence gate comes home. On four inputs the even function fires on the eight even-weight words. That includes 0000, which the odd function never touches. It is written most naturally with ⊙. For an even number of inputs the two functions are complements, exactly as $x \\odot y = (x \\oplus y)'$ states. For an odd number of inputs the roles merge. A three-bit word with an even number of 0s necessarily holds an odd number of 1s. So the equivalence and the exclusive-OR of three inputs land on the same truth table. Give that merger one slow read. It is the reason a three-input XNOR is not simply 'the complement of a three-input XOR'. A two-input XNOR always is.",
  },
  {
    kind: 'heading',
    text: 'Parity: The Generator and the Checker',
  },
  {
    kind: 'para',
    text: "Think of getting dressed in the morning. One tiny check: both shoes on. That little check is what **parity** gives a binary message. Chapter 1.5 introduced parity as the cheapest insurance a binary message can carry. Append one extra bit, chosen so that the whole word always holds an even number of 1s. Or always an odd number — so long as both ends agree on the convention. Then a single flip in transit breaks the invariant where the receiver can see it. What 1.5 stated as a coding idea, this section builds as a circuit. The builder is the odd function wearing its work clothes. The transmitter's circuit is the **parity generator**. The receiver's is the **parity checker**. Both are XOR trees with modest makeovers.",
  },
  {
    kind: 'equation',
    latex: 'P = d_0 \\oplus d_1 \\oplus d_2',
    note: "The even-parity generator on three data bits: P lands so that the traveling word $d_0 d_1 d_2 p$ always carries even weight.",
  },
  {
    kind: 'table',
    caption: 'The even-parity generator over all eight data triples — the traveling word never weighs odd.',
    head: ['$d_0$', '$d_1$', '$d_2$', '$P$', 'Word $d_0 d_1 d_2 p$', 'Weight'],
    rows: [
      ['0', '0', '0', '0', '0000', '0 — even'],
      ['0', '0', '1', '1', '0011', '2 — even'],
      ['0', '1', '0', '1', '0101', '2 — even'],
      ['0', '1', '1', '0', '0110', '2 — even'],
      ['1', '0', '0', '1', '1001', '2 — even'],
      ['1', '0', '1', '0', '1010', '2 — even'],
      ['1', '1', '0', '0', '1100', '2 — even'],
      ['1', '1', '1', '1', '1111', '4 — even'],
    ],
  },
  {
    kind: 'para',
    text: "Read the two rightmost columns, and the design intent is visible. Whatever the data, the traveling word always weighs 0, 2 or 4 — never odd. The generator computes nothing about the data as a number. It tracks only the parity of the weight. That is why two two-input XOR gates in a chain suffice for three data bits. The checker at the far end is the same tree with one more input. It XORs the three received data bits together with the received parity bit. Then it lets the single output speak.",
  },
  {
    kind: 'equation',
    latex: 'C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p',
    note: "The even-parity checker: C = 0 exactly when the received word is clean — the engine verified this law on all sixteen received words.",
  },
  {
    kind: 'para',
    text: "A note on conventions, because both live in the wild. This seat uses even parity. So the generator is the bare XOR tree, and a clean word reads $C = 0$. Odd parity flips both readings. The generator complements the tree — it fires when the data weighs even, so that data plus parity weighs odd — and a clean word then reads $C = 1$. The hardware is the same XOR tree either way. Only the interpretation of one output changes. Examination papers always state the convention. Read it before the first line of the solution, not after.",
  },
  {
    kind: 'para',
    text: "One small economy closes the section. The checker is the generator plus one input. Hold the checker's parity input at 0, and the null law erases that input. The checker then computes exactly the generator's P. So one XOR tree, wired once, serves both ends of the link. The transmitter drives it with the three data bits and reads P. The receiver drives it with the three data bits plus the received p and reads C. Designers love this kind of doubling. It is the same instinct that made 4.2's adder-subtractor one machine instead of two. And it reappears in chapter 5's MSI parity parts, where a single catalogue block is strung to generate on transmit and to check on receive.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Generate, send, flip, and catch.',
    steps: [
      "Take the data $d_0 = 1$, $d_1 = 1$, $d_2 = 0$ — weight 2, already even.",
      "So, the generator computes $P = 1 \\oplus 1 \\oplus 0 = 0$. The word that travels is 1100, weighing 2 — even, exactly as the contract demands.",
      "Now, the clean delivery: the checker reads $C = 1 \\oplus 1 \\oplus 0 \\oplus 0 = 0$ — no complaint.",
      "Now, let the parity bit itself flip in transit: the receiver sees 1101, which weighs 3 — odd.",
      "Check: $C = 1 \\oplus 1 \\oplus 0 \\oplus 1 = 1$ — the flag rises. The engine verified this exact law on all sixteen possible received words.",
    ],
    answer: "$P = 0$ for data 110; the clean word 1100 gives $C = 0$; the flipped word 1101 gives $C = 1$ — one flip, caught.",
  },
  {
    kind: 'para',
    text: "Two honest limits keep the picture true. First, parity detects any odd number of flips — one flip, or three. But an even number of flips restores the invariant and slips through unnoticed. Single-flip detection is the contract. It is the contract that healthy buses and memories overwhelmingly sign. Second, detection is not correction. The checker announces that something is wrong. It never says which bit fell. Both limits are exactly where 1.5's Hamming code picks up the story. Several check bits, each watching its own subset of positions. The pattern of broken checks then names the flipped position. The single parity bit of this section is the one-check-bit case of that bigger machine. One watch over everything buys detection. Split watches buy location. We cross-reference and leave the positioning to 1.5, where it belongs.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Detection buys one bit of insurance',
    text: "A parity system is a small bet. You spend one extra bit of bandwidth. You bet that flips are rare and solitary. When that assumption holds, every single-bit error in a word of any length is caught. The cost is one XOR tree at each end of the link. When the bet fails, it fails silently — two flips cancel exactly. Hamming's move in 1.5 was to stop trusting the channel and start interrogating positions.",
  },
  {
    kind: 'formula',
    name: 'Even-parity generator and checker',
    latex: 'P = d_0 \\oplus d_1 \\oplus d_2 \\qquad C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p',
    note: 'The generator lands P so the word weighs even. The checker reads 0 exactly on clean words — all sixteen rows engine-verified.',
  },
  {
    kind: 'heading',
    text: 'The Equality Detector: Agreement as a Signal',
  },
  {
    kind: 'para',
    text: "Here is a game you already play. Two socks come out of the laundry. You hold them up and ask: do these match? Turn the equivalence form around, and it stops being algebra and becomes the same question: do these two bits match? The XNOR gate answers it — 1 for a match, 0 for a mismatch. Its form $xy + x'y'$ lists the two ways of matching: both 1, or both 0. Two words match bit for bit exactly when every one of their bit pairs matches. So a word comparator is a row of XNOR gates whose outputs must all read 1 at once. And 'all 1 at once' is precisely the question an AND gate exists to ask.",
  },
  {
    kind: 'table',
    caption: 'Disagreement and agreement as complementary columns.',
    head: ['$x$', '$y$', '$x \\oplus y$', '$x \\odot y$'],
    rows: [
      ['0', '0', '0', '1'],
      ['0', '1', '1', '0'],
      ['1', '0', '1', '0'],
      ['1', '1', '0', '1'],
    ],
  },
  {
    kind: 'para',
    text: "The naming is untidy again. XNOR reads as 'not exclusive-OR'. The gate is drawn as an XOR body with a small inversion bubble on its output — the same bubble convention that NAND and NOR borrow from NOT in 2.4's gate zoo. For design purposes, the form is what matters. Two products, one per way of agreeing, with the 1s of the truth table sitting exactly where the XOR's 0s sit. Every XNOR below can be read as 'XOR then invert'. The drawings mark the bubble explicitly, so that the reading stays mechanical.",
  },
  {
    kind: 'para',
    text: "Before wiring the detector, notice what the row of XNOR outputs is besides a checklist: it is a mask of agreement. Wherever the two words match, the mask reads 1. Wherever they differ, it reads 0. Its complement — the row of XOR outputs — marks the differing positions with 1s. A comparator that must report not just whether two words differ but where can read that mask directly. One that only needs the whether collapses it with the AND. The same mask idea returns in Computer Organization and Architecture as the ALU's first move in subtraction — find where the words differ. And it returns in chapter 5's comparator, which ranks the differing positions by weight.",
  },
  {
    kind: 'para',
    text: "The 4-bit **equality detector** wires four XNOR gates — one per bit position — into a single AND gate. The engine has exercised the whole circuit across all 256 ordered pairs of 4-bit words, and the AND fires on exactly 16 of them. The count deserves a moment's thought, because it explains the detector's character. For each of the sixteen words the right input might hold, there is exactly one left input that agrees with it in every position — the same word. Sixteen possible matches, sixteen hits. Every other pair fails at least one XNOR. And the AND, being unforgiving by nature, stays dark.",
  },
  {
    kind: 'figure',
    caption:
      "The 4-bit equality detector on two live pairs. Left: $A = B = 1011$ — all four XNORs read 1 and the AND fires. It is one of the 16 firing pairs among 256. Right: the near miss $A = 1011$, $B = 1010$ fails only at bit 0 (the red path). So the AND reads 0, and the words are declared unequal.",
    svg: dld45EqualitySvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Run the equality detector on a near miss.',
    steps: [
      "Take $A = 1011$ and $B = 1010$ — a near miss that differs only in bit 0.",
      "So, the top three positions agree: $1 \\odot 1 = 1$, $0 \\odot 0 = 1$, $1 \\odot 1 = 1$.",
      "Now, bit 0 disagrees: $1 \\odot 0 = 0$. The agreement form confirms it — $xy + x'y' = 1 \\cdot 0 + 0 \\cdot 1 = 0$.",
      "So, the AND collects the four values $1 \\cdot 1 \\cdot 1 \\cdot 0 = 0$. The detector declares the words unequal. The single failing position is visible in the gate outputs themselves.",
      "Check the twin case $B = 1011$: all four XNORs read 1, the AND fires, and the pair counts among the engine's 16 firing pairs out of 256.",
    ],
    answer: "The near miss fails at bit 0 — XNOR outputs 1, 1, 1, 0 and the AND reads 0; the true equal pair lights all four XNORs and fires, one of 16 hits in 256.",
  },
  {
    kind: 'para',
    text: "Equality is the middle slice of a bigger machine. A magnitude comparator — one of chapter 5's MSI showcase blocks — must report $A > B$, $A = B$ or $A < B$. Its equal output is precisely this detector: the XNOR row and the collecting AND. The greater-than and less-than slices demand more. They need weighted comparisons from the most significant position downward. Chapter 5 builds them with decoders and multiplexers already in the toolkit. What this seat contributes is the finished middle slice, engine-counted and ready to be lifted. When you meet the comparator there, recognize the family photograph.",
  },
  {
    kind: 'formula',
    name: 'The 4-bit equality detector',
    latex: 'E = (a_3 \\odot b_3)(a_2 \\odot b_2)(a_1 \\odot b_1)(a_0 \\odot b_0)',
    note: 'Four agreements ANDed into one signal — fires on exactly 16 of the 256 ordered pairs of 4-bit words.',
  },
]

// ==================== seat 45 — part-dld45-c.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 4.5 — Exclusive-OR and Equivalence Functions                  */
/* Part C: the controlled inverter, the unit census, quiz, exercises  */
/* ------------------------------------------------------------------ */

export const blocks45c: Block[] = [
  {
    kind: 'heading',
    text: 'The Controlled Inverter: Pass or Complement',
  },
  {
    kind: 'para',
    text: "The last job is the strangest and the most useful. Imagine a mirror with a switch. Switch off: it shows you exactly as you are. Switch on: it shows you back-to-front. Take the identity pair $b \\oplus 0 = b$ and $b \\oplus 1 = b'$ and read it backwards, as a promise. Wire a data bit into one input of an XOR gate and a control line into the other. The gate becomes a programmable inverter — a **controlled inverter**. Control 0 delivers the bit unchanged. Control 1 delivers its complement. Replicate that gate once per bit of a word, and drive every control input from one shared line. Now the whole word passes or complements on a single signal. The engine has checked the extreme case across the whole space. Word ⊕ 1111 lands on the bitwise complement for all sixteen 4-bit words. The running example: 0111 lands on 1000.",
  },
  {
    kind: 'equation',
    latex: "b \\oplus 0 = b \\qquad b \\oplus 1 = b'",
    note: 'One bit of the controlled inverter: the control line chooses between the null law and the complement law.',
  },
  {
    kind: 'figure',
    caption:
      "The controlled inverter as a panel. Left: control 0 — every XOR gate passes its bit, and the word 0111 arrives unchanged. Right: control 1 — the same word through the same gates comes out complemented as 1000. One instance of the engine census that holds for all sixteen words.",
    svg: dld45ControlledInverterSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Drive the controlled inverter.',
    steps: [
      "Take the word 0111 on the data lines and the control word 0000 — INV de-asserted.",
      "So, every gate applies the null law $b \\oplus 0 = b$: the word 0111 passes through unchanged.",
      "Now, assert INV: the control word becomes 1111 and every gate applies the complement law $b \\oplus 1 = b'$.",
      "So, bit by bit: $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $1 \\oplus 1 = 0$, $1 \\oplus 1 = 0$ — the output word is 1000.",
      "Check the census: the engine drove word ⊕ 1111 through all sixteen 4-bit words. Every one landed on its bitwise complement; 0111 lands on 1000.",
    ],
    answer: "Control 0000 passes 0111; control 1111 complements it to 1000 — and the census covers all sixteen words.",
  },
  {
    kind: 'para',
    text: "Now the honest paragraph that ties three seats together, because this small panel has been working inside the unit all along. Chapter 1.3 taught complement subtraction as a paper method. Complement the subtrahend. Add. Settle the end carry. Seat 4.2 mechanized it. In the 4-bit adder-subtractor, one mode line feeds the XOR bank in front of the adder. Mode 0 passes the word B for plain addition. Mode 1 complements every B bit while the carry-in supplies the +1. So a single adder performs both operations. The engine witnessed $0111 + 1101 = 0100 = 4 = 7 - 3$ flowing through exactly this path. Seat 4.3 then leaned on the same machinery in software rhythm. Booth's subtract step — the A -= B move on a 10 pair — is executed by that very negate-and-add path inside the datapath. One identity pair, one gate bank, three appearances. Paper method, wired datapath, sequenced algorithm.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Subtraction is addition under controlled inversion',
    text: "In two's-complement arithmetic, $x - y$ is computed as $x + (y \\oplus 1111) + 1$. Complement the subtrahend word with the XOR bank. Let the carry-in add the one. The adder never learns that subtraction happened. The identity $b \\oplus 1 = b'$ is the entire mechanism. Every subtraction in unit 4's machines — whether paper (1.3), wired (4.2) or sequenced (4.3) — is this one law wearing different clothes.",
  },
  {
    kind: 'para',
    text: "One more pass over the panel sharpens the picture. Complementing twice must return the original — that is the self-inverse character from the identity set. Indeed, control 1111 applied twice delivers the word back: w ⊕ 1111 ⊕ 1111 = w. So the bank is safe to pulse. An inverter asserted for one cycle and released leaves no residue. And because the bank complements all bits at once, it is the word-level version of the one-bit complement law. The parity tree was the word-level version of the toggle argument in just the same way. Unit 4 keeps handing us the same trade. A law about bits, lifted by repetition into a law about words.",
  },
  {
    kind: 'para',
    text: "Close the album with the census this seat promised at the opening. Exclusive-OR ran unit 4 as four different workers. Each worker's engine receipt is printed somewhere above. One line each, in the order the jobs appeared:",
  },
  {
    kind: 'list',
    items: [
      "The odd function and parity: the n-input XOR flags odd weight — 8 of the 16 four-bit words — and the generator P with its checker C ride it, with C = 0 exactly on clean even-parity words.",
      "The equality detector: four XNORs into one AND, firing on exactly 16 of the 256 ordered pairs — the finished middle slice of chapter 5's magnitude comparator.",
      "The controlled inverter: control word 0000 passes and 1111 complements — word ⊕ 1111 = the bitwise complement on all sixteen words — and negate-and-add subtraction lives inside it.",
      "The sum and difference bits: $S = x \\oplus y$ at the half adder and $S = x \\oplus y \\oplus z$ at the full adder (4.2), with the Gray chains $G_i = B_{i+1} \\oplus B_i$ (4.4) as disagreement turned into adjacency.",
    ],
  },
  {
    kind: 'para',
    text: "Forward, the family keeps growing. Chapter 5's MSI blocks put these circuits into catalogue form. The magnitude comparator carries this seat's detector at its core. Parity bits are stored and re-checked inside ROM and PLA data words. Decoders and multiplexers are assembled from the same gate stock. Computer Organization and Architecture meets the XOR bank again as the ALU's difference machinery. There, the mode line of the adder-subtractor is, at the architecture level, one bit of an instruction. And for the GATE candidate the message is blunt. XOR identities, odd-function minterm counts and parity questions are quick marks. The laws are eight. The censuses are small. Both fit in memory the night before the paper.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE lens: the exclusive-OR quick marks',
    text: "In the GATE Digital Logic paper, exclusive-OR returns in three repeatable shapes. Simplification items: the eight laws do all the work. Watch especially for the $x \\oplus x = 0$ cancel hiding inside longer chains. Count-the-minterms items: an n-input XOR carries exactly half the truth table as 1s — the odd-weight words, 8 of 16 at four variables. Parity items: generator plus checker, one flip flagged, two flips invisible. All three shapes are one-step questions once the identity card is memorized. That is why this seat's table is worth committing outright.",
  },
  {
    kind: 'para',
    text: "Before the quiz, check the exit criteria. You should now be able to state all eight identities and verify each on a live point. You should be able to convert between the ⊕ form and the SOP form in either direction. You should be able to explain why an n-input XOR is the odd function and count its minterms — 8 of 16 at four variables. You should be able to wire the generator-checker pair and say exactly what C = 0 and C = 1 mean. You should be able to drive a controlled inverter and trace negate-and-add subtraction through it. And you should be able to build the 4-bit equality detector with its 16-of-256 census. Every one of those sentences is a job XOR was already doing for you elsewhere in this book. The only change is that now you can do it back.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Simplify $x \\oplus x \\oplus x'$ completely.",
        options: ['$x$', '$0$', '$1$', "$x'$", "$x \\oplus x'$"],
        answer: 3,
        explain:
          "Group the left pair first — associativity lets us choose. The self-cancel law gives $x \\oplus x = 0$, so the expression becomes $0 \\oplus x'$. Now read the null law $x \\oplus 0 = x$ right-to-left, with $x'$ as the operand. It turns $0 \\oplus x'$ into $x'$, so the whole expression equals $x'$. Why do the other options fail? The option $x$ would follow from $x \\oplus 0$, not from $x \\oplus x$. The option $0$ is only the value of $x \\oplus x$ alone, before the third term arrives. The option $1$ is only the value of $x \\oplus x'$ alone. And the last option merely restates an unsimplified subexpression — it equals 1, not $x'$.",
      },
      {
        q: 'The 4-input exclusive-OR $A \\oplus B \\oplus C \\oplus D$ is fed all sixteen 4-bit words in turn. For how many of them does it output 1?',
        options: [
          '8 — the odd-weight words',
          '4 — only the weight-1 words',
          '6 — the words with index 1 through 6',
          '10 — the words of weight 2 or 3',
          '16 — every word',
        ],
        answer: 0,
        explain:
          'The engine census for this exact function pins the answer. The 4-input exclusive-OR is the odd function, and exactly 8 of the 16 words carry odd weight — as indices, 1, 2, 4, 7, 8, 11, 13, 14. The weight-1 words are only four of those eight; their partners are the four weight-3 words. Six matches no structural cut here. Indices 1 through 6 include even-weight words such as 0011 and exclude odd-weight words such as 1000. Ten counts the words of weight 2 or 3. But the weight-2 words drive the output to 0, so ten is not a count of 1-outputs. And sixteen would require every word to fire. The word 0000 already disproves that.',
      },
      {
        q: 'An even-parity link sends $P = d_0 \\oplus d_1 \\oplus d_2$ alongside the data, and the receiver computes $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$. The link is healthy when the checker reads:',
        options: [
          '$C = 1$ — an odd number of received bits are 1',
          '$C = 0$ — the received word $d_0 d_1 d_2 p$ carries even weight',
          '$C = 0$ — only when all four received bits are 0',
          '$C = 1$ — the checker complements the parity bit',
          '$C = 0$ — the checker ignores the parity bit',
        ],
        answer: 1,
        explain:
          'The engine-verified law reads: $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$ equals 0 exactly when the received word is even-parity clean. The generator chose $P$ precisely so that the four-bit word would weigh even. A clean delivery therefore weighs even, and the checker stays silent at $C = 0$. The two options claiming $C = 1$ describe the error case — an odd number of received 1s. No complementing happens anywhere in the checker. The all-zeros option names just one of the eight clean words. It mistakes a special case for the rule. And the checker ignores nothing. Remove $p$ from the formula and no check remains to read.',
      },
      {
        q: 'A 4-bit controlled inverter drives every data bit $b_i$ through $b_i \\oplus k_i$. With the word 0111 on the data lines and the control word $k = 1111$, the output word is:',
        options: [
          '0111 — a control of all 1s passes the word',
          '1111 — the output copies the control word',
          '1000 — every bit is complemented',
          '0000 — an XOR with all 1s clears the word',
          '0110 — only the lowest bit is complemented',
        ],
        answer: 2,
        explain:
          'Run it bit by bit: $0 \\oplus 1 = 1$, then $1 \\oplus 1 = 0$ three times. The output is 1000 — the pinned census says word ⊕ 1111 is the bitwise complement on all sixteen words, and 0111 is one of them. Passing requires the control word 0000, not 1111. The pass case is the null law, and all-1s is the complement law. The output never copies the control word — XOR is not a multiplexer. The clears-the-word option confuses XOR with AND against 0000. Complementing only the lowest bit would take the control 0001. That different question would answer 0110.',
      },
      {
        q: 'A 4-bit equality detector — four XNOR gates into one AND — is exercised with all 256 ordered pairs of 4-bit words $(A, B)$. Its output fires for exactly:',
        options: [
          '1 pair — only $A = B = 0000$',
          '4 pairs — one per bit position',
          '15 pairs — one per nonzero word',
          '32 pairs — two per word',
          '16 pairs — exactly one $A$ for every $B$',
        ],
        answer: 4,
        explain:
          'The engine ran the full detector over all 256 ordered pairs, and the AND fired on exactly 16. Here is the counting argument. For each of the sixteen possible words on the B side there is exactly one word on the A side that agrees with it in all four positions — the same word. And agreement in all four positions is precisely what lights all four XNORs and the AND behind them. Only 0000 against 0000 is one special case of the sixteen, not the answer. The one-per-bit-position option mistakes a single XNOR job for the whole detector job. Fifteen excludes the all-zero agreement, which certainly fires. Thirty-two has no mechanism behind it. Agreement is all-or-nothing per word, never two hits per word.',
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
            q: "Put the pinned identity set on live witnesses. (a) At $x = 1$, compute $x \\oplus 0$, $x \\oplus 1$, $x \\oplus x$ and $x \\oplus x'$. (b) At $(x, y) = (0, 1)$, check the commutative law. (c) At $(x, y) = (1, 0)$, evaluate the SOP form $x'y + xy'$ and compare it with $x \\oplus y$.",
            solution: [
              "Take $x = 1$. The null law gives $1 \\oplus 0 = 1$. The complement law gives $1 \\oplus 1 = 0$, which is $x'$ at this point. The self-cancel law gives $1 \\oplus 1 = 0$. The excluded middle gives $1 \\oplus 0 = 1$, since $x' = 0$ here.",
              'So, the four one-variable laws return 1, 0, 0, 1 on this witness: pass, complement, cancel, saturate.',
              'Now, commutativity at $(0, 1)$: $0 \\oplus 1 = 1$ and $1 \\oplus 0 = 1$ — the same value from both orderings.',
              "Now, the SOP form at $(1, 0)$: $x'y + xy' = 0 \\cdot 0 + 1 \\cdot 1 = 1$.",
              'Check against the direct evaluation: $1 \\oplus 0 = 1$ — the form and the operator agree on the witness.',
            ],
            answer: "At $x = 1$: 1, 0, 0, 1. Commutativity holds at $(0, 1)$. The SOP form gives $0 \\cdot 0 + 1 \\cdot 1 = 1 = 1 \\oplus 0$.",
            figures: [
              {
                caption: 'The identity ladder: all eight pinned laws, each evaluated on a live witness point.',
                svg: dld45IdentityLadderSvg(),
              },
            ],
          },
          {
            q: 'List all eight 4-bit words of odd weight, give the weight of each, and evaluate $F = A \\oplus B \\oplus C \\oplus D$ for the words 1011 and 0110.',
            solution: [
              'Take the weights in order. A 4-bit word weighs odd exactly when it holds one or three 1s.',
              'So, the weight-1 words are 0001, 0010, 0100 and 1000, and the weight-3 words are 0111, 1011, 1101 and 1110. Eight words in all, matching the engine census of 8 out of 16.',
              'Now, 1011 holds three 1s — odd — so $F(1011) = 1$. Through the tree: $1 \\oplus 0 = 1$, then $1 \\oplus 1 = 0$, then $1 \\oplus 0 = 1$.',
              'Now, 0110 holds two 1s — even — so $F(0110) = 0$.',
              'Check the pairing: every word not on the list weighs 0, 2 or 4 — even — and lands on $F = 0$. Eight dark words against eight lit.',
            ],
            answer: 'Odd-weight words: 0001, 0010, 0100, 1000, 0111, 1011, 1101, 1110 (weights 1, 1, 1, 1, 3, 3, 3, 3); $F(1011) = 1$ and $F(0110) = 0$.',
            figures: [
              {
                caption: 'The odd-function census grid: all sixteen words shaded by the output they produce — eight lit, eight dark.',
                svg: dld45OddCensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'An even-parity link carries three data bits. For the data $d_0 = 1$, $d_1 = 0$, $d_2 = 1$: (a) compute the generator bit $P = d_0 \\oplus d_1 \\oplus d_2$ and the traveling word; (b) evaluate the checker $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$ on a clean delivery; (c) evaluate $C$ after the bit $d_1$ flips in transit.',
            solution: [
              'Take the generator: $P = 1 \\oplus 0 \\oplus 1$. Pair left to right: $1 \\oplus 0 = 1$, then $1 \\oplus 1 = 0$. So $P = 0$.',
              'So, the traveling word $d_0 d_1 d_2 p$ is 1010, which weighs 2 — even, exactly as the parity contract demands.',
              'Now, the clean delivery: $C = 1 \\oplus 0 \\oplus 1 \\oplus 0 = 0$. The checker stays silent. The engine verified this silence rule on all sixteen received words.',
              'Now, the flip: $d_1$ arrives as 1, so the receiver sees 1110, which weighs 3 — odd.',
              'Check: $C = 1 \\oplus 1 \\oplus 1 \\oplus 0 = 1$. The error flag rises, and the single flip is caught.',
            ],
            answer: '$P = 0$ and the traveling word is 1010; a clean delivery gives $C = 0$; after $d_1$ flips, $C = 1$ — detected.',
            figures: [
              {
                caption: "The Hamming bridge: this seat's single check bit over everything, versus 1.5's split watches that buy location.",
                svg: dld45HammingBridgeSvg(),
              },
            ],
          },
          {
            q: 'Feed the 4-bit equality detector $A = 1011$ and $B = 1010$. Compute all four XNOR outputs, the AND output, and state how many of the 256 ordered pairs of 4-bit words make the detector fire.',
            solution: [
              'Take the bit pairs in position order: bit 3 sees $(1, 1)$, bit 2 sees $(0, 0)$, bit 1 sees $(1, 1)$, bit 0 sees $(1, 0)$.',
              'So, the XNORs read $1 \\odot 1 = 1$, $0 \\odot 0 = 1$, $1 \\odot 1 = 1$ and $1 \\odot 0 = 0$. The agreement form gives $1 \\cdot 0 + 0 \\cdot 1 = 0$ at bit 0.',
              'Now, the AND collects the four values: $1 \\cdot 1 \\cdot 1 \\cdot 0 = 0$. The detector declares the words unequal, failing at exactly one position.',
              'Check the census: for each of the sixteen possible words on the B side, exactly one A-side word — the same word — lights all four XNORs. So exactly 16 of the 256 ordered pairs fire.',
            ],
            answer: 'XNOR outputs 1, 1, 1, 0; AND output 0 — unequal; exactly 16 of the 256 pairs fire the detector.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Inside the 4-bit adder-subtractor of seat 4.2, subtraction runs as negate-and-add: an XOR bank complements the subtrahend word and the carry-in supplies the +1. Trace the computation $0111 - 0011$: give the bank's output on 0011, the two's complement it becomes, and the final sum.",
            solution: [
              'Take the subtrahend 0011 and drive the bank with the control word 1111: bit by bit, $0 \\oplus 1 = 1$, $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $1 \\oplus 1 = 0$.',
              'So, the bank outputs 1100 — the bitwise complement of 0011. One instance of the census that holds for all sixteen words.',
              "Now, the carry-in adds the 1: $1100 + 1 = 1101$, the engine-pinned two's complement of 0011.",
              'Now, the adder finishes: $0111 + 1101 = 0100$ in 4-bit arithmetic — the pinned witness — which is 4, and indeed $7 - 3 = 4$.',
              'Check the pass case: with control 0000 the bank delivers 0011 unchanged and the carry-in stays 0. The same hardware then performs the plain addition $0111 + 0011 = 1010$, the pinned ripple witness of seat 4.2.',
            ],
            answer: '$0011 \\oplus 1111 = 1100$; with the carry-in it becomes 1101; and $0111 + 1101 = 0100 = 4 = 7 - 3$.',
          },
          {
            q: "Seat 2.4 wired exclusive-OR from four NAND gates: $n_1 = \\overline{xy}$, $n_2 = \\overline{x n_1}$, $n_3 = \\overline{y n_1}$, output $= \\overline{n_2 n_3}$. Verify the construction on all four input points and confirm the pinned bridge that it equals XOR.",
            solution: [
              'Take $(x, y) = (0, 0)$: $n_1 = \\overline{0 \\cdot 0} = 1$, $n_2 = \\overline{0 \\cdot 1} = 1$, $n_3 = \\overline{0 \\cdot 1} = 1$, output $= \\overline{1 \\cdot 1} = 0$ — and $0 \\oplus 0 = 0$, a match.',
              'Now, $(0, 1)$: $n_1 = \\overline{0 \\cdot 1} = 1$, $n_2 = \\overline{0 \\cdot 1} = 1$, $n_3 = \\overline{1 \\cdot 1} = 0$, output $= \\overline{1 \\cdot 0} = 1$ — and $0 \\oplus 1 = 1$, a match.',
              'Now, $(1, 0)$: swapping x and y merely swaps $n_2$ and $n_3$, and the output gate cannot tell, so the output is 1 — and $1 \\oplus 0 = 1$, a match.',
              'Now, $(1, 1)$: $n_1 = \\overline{1 \\cdot 1} = 0$, $n_2 = \\overline{1 \\cdot 0} = 1$, $n_3 = \\overline{1 \\cdot 0} = 1$, output $= \\overline{1 \\cdot 1} = 0$ — and $1 \\oplus 1 = 0$, a match.',
              'Hence the network reproduces the column 0, 1, 1, 0 on all four points — exactly the XOR column, the pinned bridge to seat 2.4.',
            ],
            answer: 'The four-NAND network outputs 0, 1, 1, 0 on the four points in order — the exclusive-OR column, re-verified point by point.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson45: Lesson = {
  id: 'dld-xor-equivalence-functions',
  number: '4.5',
  title: 'Exclusive-OR and Equivalence Functions',
  concepts: ['the XOR identity set', 'odd and even functions', 'parity generator and checker', 'the controlled inverter', 'equivalence as agreement', 'the multi-bit equality detector', 'the XOR family census across the book'],
  objectives: ['state and use the eight XOR identities on live points', 'build parity generation and checking for any word length', 'use XOR as a controlled inverter and tie it to complement arithmetic', 'build an equality detector from equivalence functions and count its hits'],
  prerequisites: ['dld-canonical-standard-forms', 'dld-error-detection-and-correction'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-nptel-comb'],
  blocks: [...blocks45a, ...blocks45b, ...blocks45c],
}

// ==================== seat 4R — part-dld4R-a.ts ====================

function dld4RConceptMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const nodes: Array<{ x: number; y: number; w: number; h: number; l1: string; l2: string; outer?: boolean }> = [
    { x: 30, y: 70, w: 150, h: 54, l1: 'Ch. 3', l2: 'simplification', outer: true },
    { x: 30, y: 330, w: 150, h: 54, l1: 'Ch. 1 · §1.6', l2: 'the code lands', outer: true },
    { x: 285, y: 40, w: 140, h: 50, l1: '4.1 · Design', l2: 'procedure' },
    { x: 285, y: 235, w: 140, h: 50, l1: '4.4 · Converters', l2: '+ multilevel' },
    { x: 285, y: 405, w: 140, h: 50, l1: '4.5 · XOR', l2: 'family' },
    { x: 535, y: 40, w: 140, h: 50, l1: '4.2 · Adders', l2: '+ subtractors' },
    { x: 535, y: 200, w: 140, h: 50, l1: '4.3 · Multiply', l2: '/ divide' },
    { x: 300, y: 505, w: 150, h: 54, l1: 'Ch. 5 — MSI blocks', l2: 'decoders · MUX · ROM', outer: true },
    { x: 530, y: 505, w: 150, h: 54, l1: 'COA', l2: "the ALU's arithmetic", outer: true },
  ]
  const nodeSvg = nodes
    .map((n) => {
      const cx = n.x + n.w / 2
      const col = n.outer ? '#7c3aed' : '#2563eb'
      return (
        `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="8" fill="${col}" fill-opacity="0.08" stroke="${col}" stroke-width="1.4"></rect>` +
        `<text x="${cx}" y="${n.y + n.h / 2 - 5}" font-size="12.5" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${n.l1}</text>` +
        `<text x="${cx}" y="${n.y + n.h / 2 + 13}" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>${n.l2}</text>`
      )
    })
    .join('')
  const edges: Array<[number, number, number, number]> = [
    [180, 88, 282, 69],
    [180, 112, 282, 247],
    [180, 345, 282, 264],
    [425, 65, 532, 65],
    [585, 90, 585, 197],
    [425, 420, 552, 93],
    [425, 435, 532, 247],
    [352, 402, 352, 287],
    [358, 287, 358, 402],
    [375, 474, 375, 502],
    [605, 474, 605, 502],
  ]
  const edgeSvg = edges
    .map(
      (e) =>
        `<line x1="${e[0]}" y1="${e[1]}" x2="${e[2]}" y2="${e[3]}" stroke="#64748b" stroke-width="1.3" marker-end="url(#dld4RcmArr)"></line>`
    )
    .join('')
  const labels: Array<[number, number, string, string]> = [
    [222, 62, 'simplify step', 'middle'],
    [225, 237, 'two-level law', 'middle'],
    [225, 353, 'codes return', 'middle'],
    [479, 45, 'the procedure', 'middle'],
    [479, 58, 'meets x + y', 'middle'],
    [592, 128, 'shift-and-add', 'start'],
    [592, 144, 'x−y = x+y′+1', 'start'],
    [505, 122, 'sum bits', 'middle'],
    [490, 400, 'Booth pairs', 'middle'],
    [363, 352, 'codes ↔ XOR', 'start'],
    [365, 484, 'hand-built circuits', 'end'],
    [365, 497, 'become catalogue parts', 'end'],
    [615, 492, 'ALU arithmetic', 'start'],
  ]
  const labelSvg = labels
    .map(
      (l) =>
        `<text x="${l[0]}" y="${l[1]}" font-size="11" fill="#64748b" text-anchor="${l[3]}" ${halo}>${l[2]}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 710 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of unit 4: five seat nodes inside a dashed unit container, chapter 3 and chapter 1 section 1.6 feeding in from the left, chapter 5 and computer organization and architecture receiving below, and every edge labelled with the bridge it carries.">
<defs><marker id="dld4RcmArr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"></path></marker></defs>
<g font-family="ui-sans-serif, system-ui, sans-serif">
<rect x="270" y="16" width="420" height="456" rx="10" fill="#2563eb" fill-opacity="0.05" stroke="#2563eb" stroke-opacity="0.45" stroke-width="1.1" stroke-dasharray="5 4"></rect>
<text x="285" y="29" font-size="11" font-style="italic" fill="#64748b" ${halo}>Unit 4 — combinational design</text>
${nodeSvg}${edgeSvg}${labelSvg}
</g>
</svg>`
}

export const blocks4Ra: Block[] = [
  {
    kind: 'heading',
    text: 'Where the Unit Sits: The First Circuits That Really Compute',
  },
  {
    kind: 'para',
    text: "Picture a toy box filling up, chapter by chapter. Chapter 1 dropped in ways to write numbers and codes: the complement methods of section 1.3, the parity and Hamming ideas of section 1.5, and the code lands of section 1.6 — BCD, excess-3 and Gray. Chapter 2 dropped in the algebra of switching circuits: minterms and Σ-lists, plus NAND and NOR gates. Those gates are so universal that one gate kind alone can build any circuit. Chapter 3 dropped in the shrinking tricks: the map readings, the two-level NAND/NOR law, the don't-cares (inputs whose answer the problem never asks for), and the tabulation method. Now count the machines in the box. Zero. Not one circuit that adds, translates, votes or checks. Unit 4 changed that — it built circuits that really compute. Seat 4.1 installed the **design procedure** — a six-step recipe for building any circuit. Seat 4.2 aimed that recipe at addition and subtraction. Seat 4.3 raised multiplication and division on top of the adder. Seat 4.4 mapped the code translators and pushed two-level logic into multilevel NAND and NOR territory. Seat 4.5 closed the XOR family album. Five seats, one arc: from *simplify this expression* to *this machine computes*.",
  },
  {
    kind: 'para',
    text: "Let us be honest about where this leaves you. The tools are now spent. Every map reading, every universality trick and every don't-care from chapter 3 was cashed in somewhere in this unit. The receipts are the circuits themselves. Chapter 5 will industrialise the spend — think hand-made becoming shop-bought. The adder you wired by hand becomes a catalogue line item. The **code converter** (a circuit that translates one code into another) becomes a stored table. Whole families of unit 4 circuits arrive as MSI and LSI blocks: decoders, multiplexers, magnitude comparators, ROM and PLA. This review sits between the spending and the industrialisation. Its only job is to make sure nothing you paid for in unit 4 leaks away before chapter 5 collects the dividend. Why does a review seat exist at all? The honest answer has two halves. The GATE paper's digital-logic section draws its combinational-design and arithmetic questions from exactly this material. And Computer Organization and Architecture will assume every adder and every parity trick below without re-explaining a single one.",
  },
  {
    kind: 'para',
    text: "One rule governs everything you are about to read, and it is short: this review introduces no new material. Not one new fact. Every cover, table, trace and rule below re-derives or re-censuses something a seat 4.1-through-4.5 lesson already shipped. Every number is an engine-verified pin from the chapter's verification run — the same pins the original lessons printed. A derivation below? You have seen it already. A census below? It counts witnesses you already own. So what does the review add? The linking. The census lines the seats up side by side. The concept map wires them together. The self-test at the very end asks you to produce — not recognise — the unit's flagships from memory. And the closing schedule tells you which of them to re-practise before they fade.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A review re-derives. It does not reread.',
    text: "There is a comfy way to read this lesson: nod as each witness scrolls past. That way is worth almost nothing. Recognition fades within days. This lesson is built for doing instead. Say the covers aloud before you look. Re-trace the ladders with your own pencil. Then let the ten questions at the end tell you the truth about what you really own. Everything below is built for that second, harder, longer-lasting kind of reading.",
  },
  {
    kind: 'para',
    text: "One quiet fact hides in the unit's title, and it matters. **Combinational** design means the outputs are functions of the inputs alone: no clock, no memory, no state. Think of a vending machine. Press the same buttons twice. It gives you the same snack twice — right away, every time. Every circuit in this unit, from the voter to the parity tree, answers like that. It answers the same instant it is asked. And it answers the same way every time it is asked the same question. That is why the truth table is the unit's native document. And that is why the procedure's truth-table step is the hinge the whole discipline turns on. Chapter 5 stays on this side of the line with bigger blocks. The sequential half of the machine — the half that remembers — waits in a later chapter. When it arrives, it will assume this unit cold. The review you are holding is the insurance policy that it arrives cold and stays cold.",
  },
  {
    kind: 'heading',
    text: 'The Unit Census: Five Seats, Five Flagships',
  },
  {
    kind: 'para',
    text: "First, a word this lesson leans on: a **census**. In this book a census is a roll call with receipts. Remember the teacher calling names at school? Each child answers, and a list proves it. The table below does that for the unit. It lines up the five seats. It gives each a one-sentence contribution. It names the engine-verified flagship witness each seat shipped. And it says why the GATE examination cares. Read it as the unit's balance sheet. The contributions are what the seats did. The witnesses are what they left behind. And the verification engine checked every witness on every row before any lesson was allowed to print it. Nothing in the table is new. Everything in it is load-bearing. The illustration walks the five flagships in one pass, before the table freezes them into rows.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the five flagships in one pass',
    steps: [
      "Take seat 4.1's witness first: the **majority voter** $M = ab + ac + bc$ — three terms, each naming one way a pair of inputs can agree. Run the design procedure honestly — state the problem, count the inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram. And this cover is where the simplify step lands.",
      "So, move to seat 4.2's full adder: two half adders and an OR gate, sharing the signal $S_1 = x \\oplus y$ between them. The engine's receipt is the sum column $[0, 1, 1, 0, 1, 0, 0, 1]$, confirmed on all eight rows of the truth table.",
      "Now, seat 4.3's ladder: $55 = 1011 \\times 0101$, built by **shift-and-add**. The multiplier bits read LSB first as 1, 0, 1, 0. So the rungs are the partial products 1011, 0, 101100 and 0. The zero rungs are the multiplier's 0 bits doing their honest nothing. The **Booth pair rule** reads the very same product off run boundaries instead: 01 adds, 10 subtracts.",
      "Now, seat 4.4's translator: BCD → excess-3 is digit + 3. Ten care rows run from 0000 → 0011 up to 1001 → 1100. And the map quartet that reads them off lands $w = BD + BC + A$, with its three partners close behind.",
      "Check seat 4.5's census: the 4-input XOR is the **odd function**, firing on exactly 8 of the 16 input words. That is the family's formal portrait. It is also the reason a parity checker is a tree of these gates rather than a pile of clauses.",
      "Hence the unit in one sentence: a procedure, an engine, a translator and a parity gate — five seats, five witnesses, one discipline.",
    ],
    answer:
      "The five flagships: $M = ab + ac + bc$; the two-half-adder full adder sharing $S_1 = x \\oplus y$; $55 = 1011 \\times 0101$ with the Booth pair rule; the digit + 3 quartet led by $w = BD + BC + A$; and the odd function's 8-of-16 census.",
  },
  {
    kind: 'table',
    caption: 'The unit 4 census — five seats, what each seat did, the engine-verified witness each shipped, and the GATE angle on each.',
    head: ['Seat', 'Contribution in one sentence', 'Flagship witness (engine-verified)', 'GATE relevance'],
    rows: [
      [
        '4.1 — the design procedure',
        "Made *design a circuit* a six-step recipe: state the problem, count inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram.",
        'The voter $M = ab + ac + bc$',
        'Minimal-cover items ask for exactly this kind of two-level reading.',
      ],
      [
        '4.2 — adders and subtractors',
        "Aimed the procedure at $x + y$ and $x - y$: half adder, then ripple chain, then the 2's-complement reading of subtraction.",
        'The full adder from two half adders, sharing $S_1 = x \\oplus y$',
        'Arithmetic circuits are the most-asked GATE combinational skills.',
      ],
      [
        '4.3 — multiply and divide',
        'Built multiplication and division out of add, subtract and shift sequences — plus one all-combinational array that needs no cycles at all.',
        '$55 = 1011 \\times 0101$ by shift-and-add, plus the Booth pair rule (01 adds, 10 subtracts)',
        'Array and recoding items trace these very ladders and rules.',
      ],
      [
        '4.4 — codes and multilevel circuits',
        "Read code converters off don't-care-rich maps, and pushed two-level logic into multilevel NAND and NOR networks.",
        'BCD → excess-3 = digit + 3, with $w = BD + BC + A$ leading the quartet',
        "Code-converter maps are standard fare; the block method extends chapter 3's law.",
      ],
      [
        '4.5 — XOR and equivalence',
        'Closed the XOR family album: odd functions, parity, controlled inversion, equality detection.',
        'The odd function — 8 of the 16 words',
        'XOR identities make fast one-mark items.',
      ],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Design procedure',
        def: "Seat 4.1's six-step recipe: state the problem, count the inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram.",
      },
      {
        term: 'Majority voter',
        def: 'A little voting circuit: its output is 1 exactly when at least two of its three inputs are 1 — majority wins. The unit\u2019s first witness, $M = ab + ac + bc$.',
      },
      {
        term: 'Half adder and full adder',
        def: 'Two meeting rooms for bits. The half adder seats two bits and reports $x \\oplus y$ and $xy$. The full adder seats three: it chains two half adders to swallow the incoming carry.',
      },
      {
        term: 'Ripple carry',
        def: 'The wiring that hands each full adder\u2019s carry-out to the next stage\u2019s carry-in. The carry climbs stage by stage, from the LSB stage to the MSB stage.',
      },
      {
        term: 'Shift-and-add',
        def: "The multiplier's discipline: read the multiplier LSB first, add the shifted multiplicand on a 1, just shift along on a 0.",
      },
      {
        term: 'Booth recoding',
        def: 'A shortcut for runs of ones: a run is worth its top minus its bottom. So each run costs one add and one subtract instead of one add per bit — the pair rule 01 adds, 10 subtracts.',
      },
      {
        term: 'Code converter',
        def: 'A circuit that translates one code into another — like a friend who speaks both languages. The unit\u2019s example moved BCD to excess-3: digit + 3 at every position of the decade.',
      },
      {
        term: "Don't-care",
        def: "An input whose output the problem never asks about — the circuit may answer either way. For the converter, the six words outside the BCD decade. They are exactly what lets the minimal covers shrink.",
      },
      {
        term: 'Multilevel circuit',
        def: "A circuit whose gates stack more than two levels deep. Seat 4.4's block method converts it to NAND-only or NOR-only form, by substitution and inverter cancellation.",
      },
      {
        term: 'Odd function',
        def: 'The XOR of several variables — output 1 exactly when an odd number of inputs is 1. The 4-input version fires on 8 of the 16 words.',
      },
    ],
  },
  {
    kind: 'para',
    text: "Two patterns hide in the census. Spot them before you move on. First: every seat pairs a procedure with a witness. The design procedure with the voter's cover. The adder construction with the shared XOR signal. The shift-and-add discipline with the 55 ladder and the Booth pair rule. The map method with the excess-3 quartet. The XOR algebra with the odd-function census. Procedures are how the seats worked. Witnesses are what they left behind. And witnesses are what you carry forward — which is why the self-test at the end of this lesson asks for them by name. Second: the witnesses are portable — you can carry them to new problems. The voter's cover is a two-level minimisation pattern that reappears in any majority-flavoured question. The two-half-adder construction is the inside of every catalogue adder ever shipped. The Booth rule is the recoding behind hardware multiplication. The converter quartet is the shape of every don't-care-rich map you will ever be handed. And the odd function is a parity checker waiting to be asked for.",
  },
  {
    kind: 'para',
    text: "The census is also honest about where its facts came from. These flagships are this book's own. The engine checked the voter's cover row by row. It confirmed the full adder's sum column on all eight rows. It re-computed the 55 ladder and the Booth rule's cycle behaviour. It matched the excess-3 quartet against its ten care rows. It counted the odd function's eight words of sixteen. Where a classic construction exists in every textbook — the half adder, the Booth rule, the BCD-to-excess-3 converter — this book composed its own derivation paths. And it pinned its own numbers on purpose. Why? So that when you rehearse a witness below, you rehearse a checked fact, not a folk memory. That is also why the review can afford to be confident: it re-censuses only what the engine already verified.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the census leans GATE-ward',
    text: "Combinational design and arithmetic are the most-asked GATE circuit skills. The census's right-hand column says so, seat by seat. Notice the pattern: GATE items rarely ask for a procedure by name. They hand you the procedure's output and ask you to recognise where it came from. That is exactly the recognition-versus-production gap the self-test trains. And that is exactly why the witnesses — not the seat stories — are the things to keep.",
  },
  {
    kind: 'heading',
    text: 'The Concept Map: Six Bridges Between the Seats',
  },
  {
    kind: 'para',
    text: "The census lists the seats. The concept map explains why they had to meet. Think of the unit as a little town with five workshops — the map below is its street plan. The five seats sit inside the dashed unit container. Chapter 3 and chapter 1's code lands feed in from the left. Chapter 5 with Computer Organization and Architecture receive at the bottom. Every edge carries a label naming the bridge it stands for. There are no decorative lines here. There are no arrows without cargo. Try this: narrate each edge aloud. Say what travels across it, and why the destination needs it. If you can do that, the unit is yours as a structure — not as a list of five unrelated lessons.",
  },
  {
    kind: 'para',
    text: "Three reading paths through the map repay the walk. The arithmetic path runs left to right along the top. The design procedure meets $x + y$ in seat 4.2. The adder then feeds seat 4.3's shift-and-add ladder, along with the 2's-complement reading of subtraction. The translation path crosses the middle. Chapter 1's codes return as seat 4.4's converters. The converters lean on seat 4.5's XOR family. And the XOR family pays the favour back three times — into the adder's sum bits, into the Booth pair test, and into the Gray chains. The industrial path runs out of the bottom. The whole container drains into chapter 5's MSI blocks and into the ALU of Computer Organization and Architecture. The next section walks all six bridges slowly, one paragraph each. The bridges are the review.",
  },
  {
    kind: 'figure',
    caption:
      "The unit 4 concept map: the five seats inside the dashed container. Chapter 1's code lands and chapter 3 feed in from the left. Chapter 5 and COA receive at the bottom. Every edge is labelled with the bridge it carries.",
    svg: dld4RConceptMapSvg(),
  },
]

// ==================== seat 4R — part-dld4R-b.ts ====================

function dld4RCensusBarSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const levels: Record<string, string> = { L1: '#059669', L2: '#2563eb', L3: '#7c3aed' }
  const rows = [
    { seat: '4.1', a: 'R1', la: 'L1', b: 'R10', lb: 'L1', note: 'L1 + L1 — voter cover + the six steps' },
    { seat: '4.2', a: 'R2', la: 'L2', b: 'R6', lb: 'L3', note: 'L2 + L3 — FA sum column + ripple trace' },
    { seat: '4.3', a: 'R3', la: 'L3', b: 'R7', lb: 'L2', note: 'L3 + L2 — Booth pair rule + array ANDs' },
    { seat: '4.4', a: 'R4', la: 'L2', b: 'R8', lb: 'L2', note: 'L2 + L2 — excess-3 quartet + Gray chain' },
    { seat: '4.5', a: 'R5', la: 'L1', b: 'R9', lb: 'L3', note: 'L1 + L3 — odd census + equivalence form' },
  ]
  let body = ''
  rows.forEach((r, i) => {
    const y = 56 + i * 40
    body += `<text x="130" y="${y + 17}" font-size="12" fill="#1e293b" text-anchor="end" ${halo}>${r.seat}</text>`
    body += `<rect x="150" y="${y}" width="60" height="24" rx="3" fill="${levels[r.la]}" fill-opacity="0.16" stroke="${levels[r.la]}" stroke-width="1.2"></rect>`
    body += `<text x="180" y="${y + 16}" font-size="11" fill="#1e293b" text-anchor="middle" ${halo}>${r.a}</text>`
    body += `<rect x="214" y="${y}" width="60" height="24" rx="3" fill="${levels[r.lb]}" fill-opacity="0.16" stroke="${levels[r.lb]}" stroke-width="1.2"></rect>`
    body += `<text x="244" y="${y + 16}" font-size="11" fill="#1e293b" text-anchor="middle" ${halo}>${r.b}</text>`
    body += `<text x="290" y="${y + 16}" font-size="11" fill="#64748b" ${halo}>${r.note}</text>`
  })
  const legend: Array<[number, string, string]> = [
    [150, '#059669', 'L1 — recall · apply'],
    [330, '#2563eb', 'L2 — combine'],
    [470, '#7c3aed', 'L3 — synthesize'],
  ]
  const legendSvg = legend
    .map(
      (l) =>
        `<rect x="${l[0]}" y="260" width="16" height="12" rx="2" fill="${l[1]}" fill-opacity="0.16" stroke="${l[1]}" stroke-width="1.2"></rect>` +
        `<text x="${l[0] + 22}" y="270" font-size="11" fill="#64748b" ${halo}>${l[2]}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 620 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of the whole-unit self-test census: five rows, one per seat, each with two question segments coloured by level, plus a legend for L1, L2 and L3.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>The whole-unit self-test — ten questions, two per seat</text>
${body}${legendSvg}
<text x="150" y="302" font-size="11" fill="#64748b" ${halo}>3 × L1 + 4 × L2 + 3 × L3 — ten questions, every answer a pinned witness</text>
</g>
</svg>`
}

export const blocks4Rb: Block[] = [
  {
    kind: 'para',
    text: "Here is the first bridge, and it is the plainest on the map: seat 4.1's procedure feeds seat 4.2's adder. The adder was the procedure's first real customer. The problem was small enough to tabulate by hand. Yet it was rich enough to reward the simplify step — exactly where chapter 3's map readings go to work inside chapter 4. What came out of the far end of the procedure? The two-half-adder construction, with its shared signal $S_1 = x \\oplus y$. Now the second bridge: it runs from the adder into seat 4.3. **Shift-and-add** is just adders under a shifting discipline. Every rung of the $55 = 1011 \\times 0101$ ladder is the same adder, re-employed. The rungs are worth naming again: partial products 1011, 0, 101100 and 0. They match the multiplier bits 1, 0, 1, 0, read LSB first. The same edge carries a second cable: the 2's-complement reading of subtraction. That cable is why one adder can serve both $x + y$ and $x - y$. And it deserves its own re-derivation:",
  },
  {
    kind: 'derivation',
    title: 'Why subtraction rides the adder',
    statement:
      "Re-derive the trick that lets a single ripple adder serve both $x + y$ and $x - y$ — the second cable on the map's adder-to-multiplier edge.",
    steps: [
      {
        label: 'Complement',
        formula: "y \\rightarrow y'",
        explanation:
          "When subtraction is ordered, the add/subtract control line complements every bit of y. Which gate does that job? Seat 4.5's controlled inverter — a word XORed with all ones — is precisely the gate for it.",
      },
      {
        label: 'Add one',
        explanation:
          "The same control line injects a 1 into the ripple chain's initial carry-in. That completes the two's complement of y on the fly. Complement first, then plus one.",
      },
      {
        label: 'Add',
        formula: "x + y' + 1",
        explanation:
          'The adder now performs an ordinary ripple addition of x, the complemented subtrahend and the injected one. Nothing about the hardware has changed at all.',
      },
      {
        label: 'Discard',
        explanation:
          "The final carry-out is dropped. The bits that remain equal $x - y$ whenever the answer fits the word. The adder never even knew it was subtracting.",
      },
    ],
    result:
      "$x - y = x + y' + 1$ with the carry-out discarded — one adder, two operations, and the XOR family doing the switching.",
  },
  {
    kind: 'para',
    text: "The third and fourth bridges cross the map's middle. Both pass through seat 4.4. Run the codes bridge backwards and you reach chapter 1: BCD, excess-3 and Gray are section 1.6's residents. Seat 4.4's converters are what happens when chapter 3's map machinery is aimed at chapter 1's code table. The six words outside the BCD decade become don't-cares. And those don't-cares are precisely what let the quartet's covers shrink to their minimal sizes. Run it forwards and the converters bridge to seat 4.5's XOR family. Why? A Gray converter is an XOR cascade wearing a code's name. The recovery link $B_2 = B_3 \\oplus G_2$ is a two-input XOR job, nothing more. And the XOR family repays the bridge three separate times across the map. The adder's sum bits are XORs. The Booth window's test is an XOR — the cycle acts exactly when $Q_0 \\oplus Q_{-1} = 1$. And the Gray chains are XOR links all the way down. One gate family, three engines:",
  },
  {
    kind: 'equation',
    latex: 'S_1 = x \\oplus y \\qquad Q_0 \\oplus Q_{-1} \\qquad B_2 = B_3 \\oplus G_2',
    note: 'The XOR spine in three seats: the half adder\u2019s shared sum signal, the Booth window\u2019s difference test, and the Gray chain\u2019s recovery link. One little two-input gate, three engines — the thickest bundle of edges on the concept map.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The XOR spine',
    text: "Every seat in the unit except the first leans on the same two-input gate. In five-year-old words: one tiny gate, asked the same small question everywhere — are these two different? The adder's sums are XORs. The Booth test is an XOR of the window pair. The Gray converters are XOR cascades. Parity is XOR all the way down. Chapter 2 built the gate from NANDs alone. Chapter 3 met it again in the map cells. Unit 4 gave it a job in every engine it shipped. When a circuit in this book genuinely computes, an XOR is usually near the centre of the drawing.",
  },
  {
    kind: 'para',
    text: "The fifth bridge runs from chapter 3 straight into seat 4.4. It gets its own paragraph because it is the unit's one explicit extension of earlier law. Chapter 3's two-level NAND/NOR law covers two-level circuits: an AND-OR network becomes a NAND-NAND network in a single substitution stroke. And that is where chapter 3 stopped. Seat 4.4 went beyond it. Some circuits stack gates more than two levels deep — the book calls them **multilevel circuits**. Seat 4.4's block method converts them to NAND-only or NOR-only form. Draw the network with normal and complemented inputs. Substitute the NAND or NOR equivalents gate by gate. Then cancel cascaded inverter pairs, and absorb single-input inverters by complementing their input variables. The cancellation steps are where the multilevel economy actually lives. So when the concept map labels this edge *two-level law*, it is labelling an extension, not a repetition. The law grew a storey in this unit. Chapter 5 will keep building on the upper floor.",
  },
  {
    kind: 'para',
    text: "The sixth bridge is the exit, and the map draws it twice. The whole unit drains downwards into chapter 5 and into Computer Organization and Architecture. What crosses? The hand-built adder becomes the ALU's heart. The array multiplier's 16 AND gates and its carry-save tree become a datapath component. The converter quartet becomes the shape of a decoder's truth table or a ROM's stored pattern. The parity tree becomes an error-checking line item. Chapter 5 will hand you all of this as MSI and LSI catalogue parts — decoders, multiplexers, magnitude comparators, ROM and PLA. The courses beyond this book will assume them without comment. The map's bottom edges are labelled *hand-built circuits become catalogue parts* and *ALU arithmetic*. That is the entire transaction: unit 4 builds, chapter 5 buys, and Computer Organization and Architecture moves in. Walking the map aloud — every node, every edge, every label — remains the best short review the unit offers. If an edge refuses to be narrated, that edge is your revision homework.",
  },
  {
    kind: 'heading',
    text: 'The Whole-Unit Self-Test: Ten Questions, Three Levels',
  },
  {
    kind: 'para',
    text: "The self-test is the unit's exit examination, and it is built to be audited. Ten questions, labelled R1 through R10. Each is pinned to one seat witness from the chapter's verification run. The first five: the voter's cover, the full adder's sum column, the Booth pair rule, the digit + 3 quartet, and the odd-function census. The last five: the ripple trace, the array's AND census, the Gray chain link, the equivalence form, and the six-step procedure itself. The levels split three ways. Three L1 items ask you to recall or apply a witness directly. Four L2 items ask you to combine two ideas from inside one seat. Three L3 items ask you to synthesise across seats. And the census is perfectly even: every seat owns exactly two questions. The bar chart below is the census at a glance. The roster beneath it is the whole test on one screen.",
  },
  {
    kind: 'figure',
    caption:
      'The self-test census: ten questions, exactly two per seat, coloured by level — green L1 recall · apply, blue L2 combine, violet L3 synthesise. Every answer is a pinned seat witness.',
    svg: dld4RCensusBarSvg(),
  },
  {
    kind: 'list',
    items: [
      'R1 — seat 4.1: produce the voter\u2019s minimal cover from memory.',
      'R2 — seat 4.2: rebuild the full adder from two half adders and name the shared signal.',
      'R3 — seat 4.3: state the Booth pair rule and say why 10 subtracts while 01 adds.',
      'R4 — seat 4.4: verify digit + 3 at the endpoints and write the output quartet.',
      'R5 — seat 4.5: give the odd function\u2019s census and prove the count.',
      'R6 — seat 4.2: trace the ripple $0111 + 0011$ stage by stage, LSB first.',
      'R7 — seat 4.3: justify the array\u2019s 16 AND gates at 4 × 4.',
      'R8 — seat 4.4: write the Gray → binary chain and prove $B_2 = B_3 \\oplus G_2$.',
      'R9 — seat 4.5: derive $xy + x\'y\'$ from the XOR.',
      'R10 — seat 4.1: recite the six steps and name chapter 3\u2019s.',
    ],
  },
  {
    kind: 'para',
    text: "Take it honestly. No notes. No scrolling back. No half-answers. Write each response down before you unfold its solution. Why so strict? The solutions below do not merely state answers. They re-derive them — in the Take / So, / Now, / Check / Hence chains this book has used since chapter 1. And a solution that surprises you is a witness you do not yet own. Grade yourself on the chain, not the final line. An answer that arrives without its derivation is a coin flip wearing a verdict. And note which three questions carry solution figures: the ripple re-trace, the Booth decision box and the excess-3 map. Those three artefacts are the unit's most forgettable — which is precisely why they get pictures.",
  },
  {
    kind: 'para',
    text: "Before you begin, one full solution is narrated below at L3 depth. Read it to see what full credit looks like. It is the ripple trace — question R6 in the set at the end of this lesson. Why narrate this one? It is the unit's most representative synthesis item. It demands a stage-by-stage production, not a recalled sentence. Read the narration once. Then take the whole test cold anyway. The narration is the model, not the memory.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. A full-credit L3 solution, narrated — the ripple trace',
    steps: [
      'Take what the question actually demands. Not the answer — the answer is a single addition. It wants the stage-by-stage proof that a ripple adder produces it. Full credit lives in the stages, and the stages must be written in order.',
      'So, set the stage order LSB first. The carry is born at the bottom and climbs. The operands read $a = 1, 1, 1, 0$ and $b = 1, 1, 0, 0$ from bit 0 upward, with carry-in 0.',
      'Now, stage bit 0: $1 + 1 + 0$ gives sum 0 and carry-out 1. Write the row before moving on. The next stage\u2019s input depends on it.',
      'Now, stage bit 1: $1 + 1 + 1$ gives sum 1 and carry-out 1. The absorbed carry does not silence the stage\u2019s own overflow.',
      'Now, stage bit 2: $1 + 0 + 1$ gives sum 0 and carry-out 1. Then stage bit 3: $0 + 0 + 1$ gives sum 1 and carry-out 0. The ripple dies at the top.',
      'Check: reading the sum column from bit 3 down to bit 0 gives 1010. And the final carry-out 0 says the four result bits hold the entire answer.',
      'Hence $0111 + 0011 = 1010$ — and when question R6 asks for exactly this trace below, you already know what full credit looks like.',
    ],
    answer: '$0111 + 0011 = 1010$ with carry-out 0 — four stages, three riding carries, one dying at the top.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Recognition is not recall',
    text: "The self-test will feel easy while you read this lesson — every witness sits one paragraph away. But the feeling is not the passing. Write each answer before unfolding its solution. If the solution's chain surprises you, the witness was never yours. And the spaced-repetition schedule in the next section is aimed at exactly those surprises.",
  },
]

// ==================== seat 4R — part-dld4R-c.ts ====================

function dld4RRipplePanelSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const colX = [140, 240, 340, 440]
  const colW = 85
  const colHeads = ['bit 0', 'bit 1', 'bit 2', 'bit 3']
  const rows = [
    { label: 'a', y: 56, h: 28, vals: ['1', '1', '1', '0'], tint: '' },
    { label: 'b', y: 84, h: 28, vals: ['1', '1', '0', '0'], tint: '' },
    { label: 'carry in', y: 112, h: 32, vals: ['0', '1', '1', '1'], tint: '#d97706' },
    { label: 'sum S', y: 144, h: 32, vals: ['0', '1', '0', '1'], tint: '#059669' },
    { label: 'carry out', y: 176, h: 32, vals: ['1', '1', '1', '0'], tint: '#d97706' },
  ]
  let body = ''
  colX.forEach((x, i) => {
    body += `<text x="${x + colW / 2}" y="50" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>${colHeads[i]}</text>`
  })
  rows.forEach((r) => {
    if (r.tint) {
      body += `<rect x="140" y="${r.y}" width="385" height="${r.h}" fill="${r.tint}" fill-opacity="0.10"></rect>`
    }
    body += `<text x="130" y="${r.y + r.h / 2 + 4}" font-size="11" fill="#64748b" text-anchor="end" ${halo}>${r.label}</text>`
    colX.forEach((x, i) => {
      body += `<rect x="${x}" y="${r.y}" width="${colW}" height="${r.h}" fill="none" stroke="#64748b" stroke-opacity="0.4" stroke-width="0.9"></rect>`
      body += `<text x="${x + colW / 2}" y="${r.y + r.h / 2 + 4.5}" font-size="13" fill="#1e293b" text-anchor="middle" ${halo}>${r.vals[i]}</text>`
    })
  })
  return `<svg viewBox="0 0 550 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panel re-tracing the ripple addition of 0111 and 0011: five rows of four columns running from bit 0 to bit 3, with the carry-in, sum and carry-out rows tinted, and the final sum 1010 with carry-out 0.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>Ripple re-trace — 0111 + 0011, columns run LSB → MSB</text>
${body}
<text x="20" y="232" font-size="11" fill="#64748b" ${halo}>each stage\u2019s carry-out becomes the next stage\u2019s carry-in — the ripple rides right</text>
<text x="20" y="248" font-size="11" fill="#64748b" ${halo}>it dies at bit 3: the sum reads 1010 with final carry-out 0</text>
</g>
</svg>`
}

function dld4RBoothBoxSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const cells = [
    { x: 160, y: 66, pair: '00', act: 'shift only', kind: 'neutral' },
    { x: 290, y: 66, pair: '10', act: 'subtract B', kind: 'warn' },
    { x: 160, y: 156, pair: '01', act: 'add B', kind: 'ok' },
    { x: 290, y: 156, pair: '11', act: 'shift only', kind: 'neutral' },
  ]
  const cellSvg = cells
    .map((c) => {
      const cx = c.x + 55
      const stroke = c.kind === 'warn' ? '#d97706' : c.kind === 'ok' ? '#059669' : '#64748b'
      const fill = c.kind === 'warn' ? '#d97706' : c.kind === 'ok' ? '#059669' : '#2563eb'
      const actFill = c.kind === 'neutral' ? '#64748b' : stroke
      const sw = c.kind === 'neutral' ? 1.1 : 1.5
      const fop = c.kind === 'neutral' ? 0.06 : 0.14
      return (
        `<rect x="${c.x}" y="${c.y}" width="110" height="80" rx="8" fill="${fill}" fill-opacity="${fop}" stroke="${stroke}" stroke-width="${sw}"></rect>` +
        `<text x="${cx}" y="${c.y + 38}" font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle" ${halo}>${c.pair}</text>` +
        `<text x="${cx}" y="${c.y + 60}" font-size="11" fill="${actFill}" text-anchor="middle" ${halo}>${c.act}</text>`
      )
    })
    .join('')
  return `<svg viewBox="0 0 560 292" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Booth decision box: a two-by-two grid indexed by the multiplier bit Q0 and the history bit Q minus one, with cells 00 shift only, 10 subtract B, 01 add B and 11 shift only.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>The Booth decision box — the (Q0, Q−1) pair rules the cycle</text>
<text x="215" y="56" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>Q0 = 0</text>
<text x="345" y="56" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>Q0 = 1</text>
<text x="170" y="110" font-size="11" fill="#64748b" text-anchor="end" ${halo}>Q−1 = 0</text>
<text x="170" y="200" font-size="11" fill="#64748b" text-anchor="end" ${halo}>Q−1 = 1</text>
${cellSvg}
<text x="20" y="262" font-size="11" fill="#64748b" ${halo}>the pair watches run boundaries: 01 opens a run of ones (add B), 10 closes it (subtract B)</text>
<text x="20" y="278" font-size="11" fill="#64748b" ${halo}>00 and 11 sit inside or outside a run — nothing to correct, so the cycle just shifts</text>
</g>
</svg>`
}

function dld4RQuartetSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const colX = [120, 158, 196, 234]
  const rowY = [60, 98, 136, 174]
  const cw = 38
  const ch = 38
  const colLab = ['00', '01', '11', '10']
  const rowLab = ['00', '01', '11', '10']
  const idx = [
    ['0', '1', '3', '2'],
    ['4', '5', '7', '6'],
    ['12', '13', '15', '14'],
    ['8', '9', '11', '10'],
  ]
  const val = [
    ['0', '0', '0', '0'],
    ['0', '1', '1', '1'],
    ['X', 'X', 'X', 'X'],
    ['1', '1', 'X', 'X'],
  ]
  let body = ''
  colX.forEach((x, i) => {
    body += `<text x="${x + cw / 2}" y="54" font-size="11" fill="#64748b" text-anchor="middle" ${halo}>${colLab[i]}</text>`
  })
  rowY.forEach((y, i) => {
    body += `<text x="112" y="${y + ch / 2 + 5}" font-size="11" fill="#64748b" text-anchor="end" ${halo}>${rowLab[i]}</text>`
  })
  body += `<text x="139" y="40" font-size="11" font-style="italic" fill="#64748b" text-anchor="middle" ${halo}>CD</text>`
  body += `<text x="112" y="70" font-size="11" font-style="italic" fill="#64748b" text-anchor="end" ${halo}>AB</text>`
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      body += `<rect x="${colX[c]}" y="${rowY[r]}" width="${cw}" height="${ch}" fill="none" stroke="#64748b" stroke-opacity="0.4" stroke-width="0.9"></rect>`
    }
  }
  body += `<rect x="156" y="96" width="82" height="80" rx="6" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-width="1.6"></rect>`
  body += `<rect x="194" y="96" width="82" height="80" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-width="1.6"></rect>`
  body += `<rect x="118" y="134" width="158" height="82" rx="6" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.6"></rect>`
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const vcol = val[r][c] === 'X' ? '#d97706' : '#1e293b'
      body += `<text x="${colX[c] + 4}" y="${rowY[r] + 11}" font-size="10" fill="#64748b" ${halo}>${idx[r][c]}</text>`
      body += `<text x="${colX[c] + cw / 2}" y="${rowY[r] + 28}" font-size="13" fill="${vcol}" text-anchor="middle" ${halo}>${val[r][c]}</text>`
    }
  }
  const legend: Array<[number, string, string, string]> = [
    [66, '#2563eb', 'BD', 'B = 1 rows · D = 1 cols'],
    [111, '#7c3aed', 'BC', 'B = 1 rows · C = 1 cols'],
    [156, '#059669', 'A', 'A = 1 rows — the bottom half'],
  ]
  legend.forEach((l) => {
    body += `<rect x="310" y="${l[0]}" width="18" height="12" rx="2" fill="${l[1]}" fill-opacity="0.14" stroke="${l[1]}" stroke-width="1.4"></rect>`
    body += `<text x="336" y="${l[0] + 10}" font-size="12" font-weight="600" fill="#1e293b" ${halo}>${l[2]}</text>`
    body += `<text x="336" y="${l[0] + 25}" font-size="11" fill="#64748b" ${halo}>${l[3]}</text>`
  })
  body += `<text x="310" y="218" font-size="13" font-weight="600" fill="#1e293b" ${halo}>w = BD + BC + A</text>`
  body += `<text x="310" y="234" font-size="11" fill="#64748b" ${halo}>the care-set ones sit at 5, 6, 7, 8, 9</text>`
  body += `<text x="310" y="250" font-size="11" fill="#64748b" ${halo}>each group borrows don\u2019t-cares</text>`
  return `<svg viewBox="0 0 560 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Karnaugh map for output w of the BCD to excess-3 converter: a four by four grid with row and column headers in Gray order, cell values of 0, 1 and X, and three overlaid groups labelled BD, BC and A landing the cover w equals BD plus BC plus A.">
<g font-family="ui-sans-serif, system-ui, sans-serif">
<text x="20" y="30" font-size="12.5" fill="#1e293b" ${halo}>R4\u2019s map — output w of the BCD → excess-3 converter</text>
${body}
</g>
</svg>`
}

export const blocks4Rc: Block[] = [
  {
    kind: 'heading',
    text: 'Spaced Repetition: What to Re-Practise, and When',
  },
  {
    kind: 'para',
    text: "Every unit leaves two kinds of residue behind: keepers and forgettables. Think of learning to ride a bike. You learn it once, and it stays for years. Now think of memorising a shopping list. Leave it alone for a week, and it fades. The unit's knowledge splits the same way. The keepers are the identities and covers that re-derive in seconds — the XOR identities, the majority cover, the equivalence form, the six steps in their order. Learned once, they survive neglect. Why? Each is a short sentence with a logical anchor holding it down. The forgettables are different in kind. The Booth traces and the don't-care-rich map quartets are procedures with state. Register windows, run boundaries, care-sets — groups that lean on don't-cares to stay minimal. Procedures with state are what human memory lets fade first. There is a sequence to lose, not just a sentence. This unit has exactly two forgettables — the Booth pair rule with its traces, and the excess-3 quartet with its map. And the self-test knows it: they are the subjects of two of the three solution figures, with the ripple trace as their close cousin.",
  },
  {
    kind: 'para',
    text: "The schedule is the simple part, and it is deliberately unglamorous. Take the quiz in this lesson today. It is the recognition check: five items, fast. It warms the witnesses without straining them. Take the self-test the same day, cold. Mark every question whose solution chain surprised you. Those surprises are the week's entire homework. Before the week is out, re-take only the surprised items. When chapter 5 opens, re-take all ten. The spacing is the point. A witness re-produced after a gap is worth several re-readings at zero gap. And the two forgettables are exactly the ones the gaps will steal, if you let them. The roster below is the priority order.",
  },
  {
    kind: 'list',
    items: [
      'Re-run the Booth pair rule until the 01-adds / 10-subtracts reading is a reflex. Say the recoding witness $0111 = 1000 - 0001$ out loud.',
      "Re-draw the excess-3 quartet's w-map from memory. Ones at 5, 6, 7, 8 and 9; don't-cares on the six words outside the decade. Then read off $w = BD + BC + A$.",
      'Re-walk the six design steps on a problem you have never seen. The procedure is the unit\u2019s spine, and it must survive outside its home examples.',
      "Re-derive $xy + x'y\'$ from the XOR with De Morgan. The equivalence form is a keeper — but only if you can rebuild it.",
      'Re-trace the ripple $0111 + 0011$ once more, stage by stage, and watch the carry die at bit 3.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The two forgettables are the GATE\u2019s favourites',
    text: "Be honest about the stakes. The GATE paper loves precisely the two things this unit lets fade: Booth-style recoding questions and don't-care-rich converter maps. The identities will carry you through the quick items. The forgettables are what separate the strong papers from the rest. Re-practise them first. Re-practise them often. Let the keepers look after themselves.",
  },
  {
    kind: 'heading',
    text: 'The Doorstep: Chapter 5 and the Catalogue',
  },
  {
    kind: 'para',
    text: "Chapter 5 is titled *Combinational MSI and LSI Blocks*. Its promise is exactly the concept map's bottom edge: the circuits you built by hand in this unit arrive as catalogue parts. Decoders — your code converter's truth table, packaged and pinned. Multiplexers — the selector circuits the design procedure kept producing whenever a problem asked one wire to choose among many. Magnitude comparators — the equality detector's bigger sibling, with the equivalence cell $xy + x'y'$ at the heart of each bit pair. ROM and PLA — the converter quartet's covers, frozen into a stored pattern and an AND plane. The hand-wired adder, the array's 16 AND gates, the parity tree: all of it becomes line items with datasheets. And the design question shifts from *how do I build this gate by gate* to *which part do I select*.",
  },
  {
    kind: 'para',
    text: "But feel the step down with your foot before you take it. The catalogue does not retire the hand-built understanding. The GATE paper still asks what is inside the package. Computer Organization and Architecture still needs you to know why a carry climbs a ripple chain stage by stage. And every MSI block's behaviour is nothing but a unit 4 truth table wearing a catalogue label. You are not graduating from this material. You are being handed the means of production for it. The quiz below is the last gate before the door. The ten questions after it are the unit signing its name. Take both cold. Grade yourself honestly. And carry the two forgettables into next week on purpose.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Catalogue parts do not retire the hand-built ones',
    text: 'Every MSI block in chapter 5 is a unit 4 circuit that someone else wired for you. The exam questions still ask what is inside the package. The architecture course still asks why the delay is what it is. Buying from the catalogue is cheap — and you already own the factory that makes everything in it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Look at this unit's concept map. Which edge carries the Booth pair test?",
        options: [
          '4.1 → 4.2 — the procedure meets the adder',
          '4.2 → 4.3 — adders feed shift-and-add',
          '4.3 → 4.4 — arrays feed the converters',
          '4.5 → 4.2 — XOR as the sum bit',
          '4.5 → 4.3 — XOR as the pair test',
        ],
        answer: 4,
        explain:
          "The Booth window's test is an XOR. The cycle acts exactly when $Q_0$ and $Q_{-1}$ differ. So the bridge runs from the XOR family of seat 4.5 into the multiply/divide engine of seat 4.3 — the last option. The first option names the procedure-to-adder edge, where 4.1's six steps meet $x + y$. The second names the adder-to-multiplier edge, which carries shift-and-add and the 2's-complement reading. The third is not an edge of the map at all — the array never feeds the converters. And the fourth is the XOR family's other bridge: the sum-bit signal $S_1 = x \\oplus y$ that lives inside every half adder.",
      },
      {
        q: "Seat 4.1's design procedure has six steps. Which step is the fourth?",
        options: [
          'Derive the truth table',
          'Simplify each output',
          'Draw the logic diagram',
          'Count the inputs and outputs',
          'Assign input and output symbols',
        ],
        answer: 0,
        explain:
          "The six steps run: state the problem, count the inputs and outputs, assign symbols, derive the truth table, simplify each output, draw the diagram. So the truth table is the fourth step — the first option, and the hinge every later step hangs from. Simplify-each-output is the fifth step, and it is the one chapter 3 owns. Drawing the diagram is the sixth and last. Counting the inputs and outputs is the second. Assigning symbols is the third. Miss the order and you miss the discipline: the truth table must exist before anything can be simplified.",
      },
      {
        q: 'Watch the ripple trace $0111 + 0011$. The carry-out of bit 1 becomes…',
        options: [
          'the sum bit $S_2$',
          'the final carry-out of the whole adder',
          'the carry-in of bit 2',
          'a don\u2019t-care for the next stage',
          'the overflow flag of the COA reading',
        ],
        answer: 2,
        explain:
          "Ripple wiring is the whole point of the trace: each full adder's carry-out is soldered to the next stage's carry-in. So the carry minted at bit 1 arrives as bit 2's carry-in — the third option. Check the pinned trace: its bit 2 row indeed reads carry-in 1. The sum bit $S_2$ is bit 2's own output, produced after that carry lands — not the carry itself. The final carry-out is bit 3's carry-out, which reads 0 in this trace. No carry in a ripple chain is ever a don't-care — every one is consumed by the next stage. And an overflow flag belongs to the processor-level story, not to a wire inside this four-stage adder.",
      },
      {
        q: 'The Booth window reads $(Q_0, Q_{-1}) = 10$. What does the cycle do?',
        options: [
          'Shift only',
          'Add the multiplicand B',
          'Add B, then shift twice',
          'Subtract the multiplicand B',
          'Halt — the product is complete',
        ],
        answer: 3,
        explain:
          'The window 10 means the algorithm is sliding out of a run of ones. The run\u2019s bottom is leaving. So the cycle subtracts the multiplicand B — the fourth option. It is paying for the single add that will settle the whole run. The recoding witness $0111 = 1000 - 0001$ says exactly that: a run is its top minus its bottom. Shift-only is the 00 and 11 answer, for windows inside or outside a run. Add-B is the 01 answer, for a run opening at its top. Add-then-shift-twice invents a rule that does not exist — every acting cycle adds or subtracts once, then shifts once. And the algorithm stops on a cycle count, never on a pair reading.',
      },
      {
        q: 'Output $w$ of the BCD → excess-3 converter simplifies to…',
        options: ['$BD + BC$', '$BD + BC + A$', '$A + B + C$', "$C'D' + CD$", "$D'$"],
        answer: 1,
        explain:
          "The engine-verified cover of the high output is $w = BD + BC + A$ — the second option. The two product terms catch the mid-decade rows where B is high together with D or C. The single-literal term A catches the decade's whole top end. So the cover fires exactly on the care-set ones at 5, 6, 7, 8 and 9. $BD + BC$ alone misses the rows 1000 and 1001, where B is 0 but the output must still be 1. $A + B + C$ is neither minimal nor correct — it fires on rows where w is 0. $C'D\' + CD$ is a real cover from the same converter, but it belongs to output y. And $D\'$ likewise belongs to output z — both honest quartet members, offered as the wrong answer.",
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
            q: "(R1 · seat 4.1) State the majority voter's minimal cover. Then justify, in one sentence, why each term earns its place.",
            solution: [
              "Take the voter's specification: $M$ must be 1 exactly when at least two of the three inputs are 1. Majority rules. And with an odd panel, no tie is possible.",
              'So, list the ways a majority can form: $ab$ when a and b agree on 1, $ac$ when a and c agree, $bc$ when b and c agree. Three patterns — and there are no others.',
              'Now, check the unanimous case: $a = b = c = 1$ fires all three terms at once. That is fine — an OR never overcounts.',
              'Check the sparse cases: whenever two or more inputs sit at 0, no product of two uncomplemented literals can survive. So $M$ correctly stays 0.',
              'Hence the minimal cover $M = ab + ac + bc$ — the engine\u2019s unique minimal form. Each term is one two-way agreement, and the three terms together exhaust every majority.',
            ],
            answer: '$M = ab + ac + bc$ — three agreement terms, the unique minimal cover.',
          },
          {
            q: '(R5 · seat 4.5) The 4-input exclusive-OR is the odd function. State its census and prove the count.',
            solution: [
              'Take the 4-input XOR, $f = a \\oplus b \\oplus c \\oplus d$. By associativity, it fires exactly when an odd number of inputs is 1.',
              'So, pair up the 16 input words by flipping the first bit. Every word of the form $0bcd$ pairs with $1bcd$, and no word pairs with itself.',
              'Now, within each pair the weights differ by exactly one. So precisely one member carries odd weight — the flip changes the count by one, never by zero or two.',
              'Check that the pairing covers everything. The 16 words split into 8 disjoint pairs. So the odd population is exactly 8.',
              'Hence the census: the odd function fires on 8 of the 16 words — the engine\u2019s count, and the reason a parity checker is just a tree of XOR gates.',
            ],
            answer: '8 of the 16 words — one odd word per first-bit pair.',
          },
          {
            q: '(R10 · seat 4.1) Recite the six steps of the design procedure in order, and name the step that chapter 3 owns.',
            solution: [
              'Take the procedure as seat 4.1 shipped it — a discipline with six named steps, not a suggestion.',
              'So, recite in order: state the problem; count the inputs and outputs; assign symbols; derive the truth table; simplify each output; draw the diagram.',
              'Now, ask which step could not exist before chapter 3. The simplify step — map readings and the tabulation method are precisely the tools that step spends.',
              'Check the ordering logic. Nothing downstream can begin before the truth table exists. And nothing upstream cares how minimal the final circuit turns out to be.',
              'Hence the six steps — state, count, assign, tabulate, simplify, draw — with simplify-each-output as chapter 3\u2019s contribution and chapter 4\u2019s constant companion.',
            ],
            answer: 'State, count, assign, tabulate, simplify, draw — the simplify step belongs to chapter 3.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "(R2 · seat 4.2) Rebuild the full adder from two half adders, name the signal they share, and give the engine's sum column.",
            solution: [
              'Take the half adder\u2019s two confessions: sum $S_1 = x \\oplus y$ and carry $C_1 = xy$. That is everything a two-bit meeting can say.',
              'So, stand a second half adder on top of the first. Feed it the partial sum and the incoming carry. The final sum is $S = S_1 \\oplus z$.',
              'Now, the second half adder mints its own carry $C_2 = S_1 z$. It fires when the partial sum already overflowed and the incoming carry piles on.',
              'Check that the merge is honest: $C_1$ and $C_2$ can never fire together. Why? $C_1$ demands $x = y = 1$, which forces $S_1 = 0$ and kills $C_2$. So a plain OR suffices: $C = C_1 + C_2$.',
              'Hence the construction: two half adders and one OR, sharing $S_1 = x \\oplus y$. The engine\u2019s sum column down the eight rows reads $[0, 1, 1, 0, 1, 0, 0, 1]$.',
            ],
            answer: 'Two half adders plus one OR; the shared signal is $S_1 = x \\oplus y$; sum column $[0, 1, 1, 0, 1, 0, 0, 1]$.',
          },
          {
            q: '(R4 · seat 4.4) BCD → excess-3 is digit + 3. Check the rule at both endpoints of the care set, then write the full output quartet.',
            solution: [
              'Take the rule as a code sentence: excess-3 is BCD pushed up by 3. So the ten care words run from 0011 to 1100 — digit + 3, at every position of the decade.',
              'So, check the endpoints: BCD 0000 maps to 0011, and BCD 1001 maps to 1100. Three added at both ends of the care set, exactly as promised.',
              "Now, drop the ten rows onto four output maps. Read the minimal covers off the don't-care-rich grid: $w = BD + BC + A$, $x = B'D + B'C + BC'D\'$, $y = C'D\' + CD$, $z = D\'$.",
              'Check the cheapest output by hand. Adding three flips the low bit\u2019s parity every single time — an odd amount added to the digit. So $z = D\'$ is the rule made visible in one literal.',
              'Hence the quartet — four outputs, four covers, one rule — with $w = BD + BC + A$ leading and the other three one map away.',
            ],
            answer:
              "Endpoints 0000 → 0011 and 1001 → 1100; the quartet $w = BD + BC + A$, $x = B'D + B'C + BC'D\'$, $y = C'D\' + CD$, $z = D\'$.",
            figures: [
              {
                caption:
                  "The R4 map for output w: ones at 5, 6, 7, 8 and 9. Don't-cares on the six words outside the decade. The three groups — BD in blue, BC in violet, A in green — land the engine-verified cover $w = BD + BC + A$.",
                svg: dld4RQuartetSvg(),
              },
            ],
          },
          {
            q: '(R7 · seat 4.3) Why does the all-combinational 4 × 4 multiplier need 16 AND gates for its partial products? And what does the array trade for its speed?',
            solution: [
              'Take the shift-and-add view: a product is a sum of shifted multiplicands, one offered by each multiplier bit.',
              'So, go combinational: let every multiplier bit meet every multiplicand bit at once, each meeting gated by an AND.',
              'Now, count the meetings: 4 multiplier bits × 4 multiplicand bits = 16 AND gates. Each produces one partial-product bit in its proper position.',
              'Check what the ANDs buy. With all partial products present simultaneously, a carry-save adder tree compresses them in one propagation. No accumulator loop. No shift cycles. No cycle counter.',
              'Hence the trade the array makes: 16 AND gates plus the adder tree, spent to turn a sequence of cycles into a single combinational delay.',
            ],
            answer: '16 AND gates — the 4 × 4 meetings — feeding a carry-save tree: one propagation instead of a cycle sequence.',
          },
          {
            q: '(R8 · seat 4.4) Write the Gray → binary decoding chain and prove its key link, $B_2 = B_3 \\oplus G_2$.',
            solution: [
              'Take the encoder\u2019s chain as shipped: $G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$. Each Gray bit is the XOR of neighbouring binary bits.',
              'So, start the recovery at the top: $B_3 = G_3$, because the encoder passes the leading bit through untouched.',
              'Now, use XOR\u2019s self-inverse law on the next link. From $G_2 = B_3 \\oplus B_2$, XOR both sides with $B_3$. The two $B_3$s annihilate, leaving $B_2 = B_3 \\oplus G_2$ — the R8 link.',
              'Check that the pattern cascades: $B_1 = B_2 \\oplus G_1$ and $B_0 = B_1 \\oplus G_0$. Each binary bit is recovered by XORing the running binary value with the next Gray bit.',
              'Hence the decoding chain $B_3 = G_3$, $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$ — the encoder run backwards, an XOR cascade exactly of the family seat 4.5 catalogued.',
            ],
            answer:
              '$B_3 = G_3$, then $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$ — self-inverse XOR undoes the encoder link by link.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: '(R3 · seat 4.3) State the Booth pair rule and justify it: why does the window 10 subtract while 01 adds?',
            solution: [
              'Take the window the algorithm watches: the current multiplier bit $Q_0$ and the one-bit history $Q_{-1}$. A two-bit glance at where the multiplier string is going and where it has been.',
              'So, the rule as shipped: 00 and 11 shift only; 10 subtracts the multiplicand B; 01 adds B — and every acting cycle shifts afterwards.',
              'Now, the justification is a recoding fact. A run of ones is worth its top minus its bottom — the pinned witness $0111 = 1000 - 0001$.',
              'So, when the window reads 01, the string is entering a run. The run\u2019s top bit is arriving now. So the cycle adds B once, at the top — one add standing for the whole run.',
              'Now, when the window reads 10, the string is leaving the run. The run\u2019s bottom must be paid back. So the cycle subtracts B once — the correction that makes the single top-add honest.',
              'Check on the longer pinned witness: $01110 = 10000 - 00010$. Even a run buried mid-string is one top minus one bottom. So the rule needs no special cases.',
              'Hence the economy: at most one add and one subtract per run instead of one add per one-bit — and no sign correction when the string ends.',
            ],
            answer: '00 and 11 shift; 01 adds B at a run\u2019s opening top; 10 subtracts B at its closing bottom — run recoding, one correction per run.',
            figures: [
              {
                caption:
                  'The R3 decision box: the $(Q_0, Q_{-1})$ window rules every cycle — 01 adds B as a run of ones opens, 10 subtracts B as it closes, and 00 or 11 shifts only. The recoding underneath: a run is worth its top minus its bottom, $0111 = 1000 - 0001$.',
                svg: dld4RBoothBoxSvg(),
              },
            ],
          },
          {
            q: '(R6 · seat 4.2) Trace the ripple addition $0111 + 0011$ stage by stage, LSB first, and give the sum and the final carry-out.',
            solution: [
              'Take the operands apart LSB first: $a = 1, 1, 1, 0$ and $b = 1, 1, 0, 0$, with the initial carry-in 0. The ripple is born at the bottom.',
              'So, stage bit 0: $1 + 1 + 0$ gives sum 0 and carry-out 1 — the very first stage overflows.',
              'Now, stage bit 1: $1 + 1 + 1$ gives sum 1 and carry-out 1. The incoming carry is absorbed, and a fresh one is minted.',
              'Now, stage bit 2: $1 + 0 + 1$ gives sum 0 and carry-out 1. The ripple rides on through a column with no new operands of its own.',
              'Now, stage bit 3: $0 + 0 + 1$ gives sum 1 and carry-out 0. The last carry is absorbed, and the ripple dies at the top.',
              'Check against the engine\u2019s trace: the carry column reads 1, 1, 1, 0 riding right, exactly the four rows the panel redraws.',
              'Hence $0111 + 0011 = 1010$ with final carry-out 0 — the sum assembled one stage at a time, which is the entire meaning of ripple.',
            ],
            answer: '$0111 + 0011 = 1010$, carry-out 0.',
            figures: [
              {
                caption:
                  'The R6 ripple re-trace of $0111 + 0011$: columns run LSB → MSB, and the tinted rows are the carry river. Each stage\u2019s carry-out becomes the next stage\u2019s carry-in, dying at bit 3 to leave sum 1010 and carry-out 0.',
                svg: dld4RRipplePanelSvg(),
              },
            ],
          },
          {
            q: "(R9 · seat 4.5) Derive the equivalence function's sum form $xy + x'y'$ from the XOR, and say what the function detects.",
            solution: [
              'Take equivalence as XOR\u2019s mirror: $x \\odot y = (x \\oplus y)\u2019$. It is the function that fires when two bits agree.',
              "So, expand the XOR into its two disagreement patterns: $x \\oplus y = x'y + xy\'$.",
              "Now, complement with De Morgan, factor by factor: $(x'y + xy\')' = (x'y)' \\cdot (xy\')' = (x + y\')(x\' + y)$. Each factor flips only its own literals.",
              "Now, multiply out: $(x + y\')(x\' + y) = xy + x'y\'$ — the two agreement patterns remain, with the annihilating terms $xx\'$ and $y'y$ falling to zero.",
              'Check the reading: the result is 1 exactly when both bits are 1 or both are 0. Agreement! That is why an equality detector XNORs each bit pair and ANDs the verdicts together.',
              "Hence $x \\odot y = xy + x'y\'$: the equivalence form as a two-pattern sum, the exact mirror of XOR's two disagreements.",
            ],
            answer: "$(x \\oplus y)' = xy + x'y'$ — it detects agreement, the equality detector\u2019s per-bit cell.",
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson4R: Lesson = {
  id: 'dld-unit-4-completion-review',
  number: '4.R',
  title: 'Unit 4 Completion Review',
  concepts: ['the unit census', 'the concept map', 'the whole-unit self-test', 'spaced repetition for the two forgettables', 'the GATE lens on unit 4'],
  objectives: ['re-derive the five seats\u2019 flagship witnesses from memory', 'connect every cross-link of the unit concept map', 'score yourself honestly on the ten-question self-test with its worked solutions', 'plan a revision week around the Booth traces and the map quartets'],
  prerequisites: ['dld-design-procedure-discipline', 'dld-adders-subtractors', 'dld-multiplication-division-shift-add', 'dld-code-converters-multilevel', 'dld-xor-equivalence-functions'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-mano-ch8', 'cs-dld-stallings-ch11', 'cs-dld-nptel-comb'],
  blocks: [...blocks4Ra, ...blocks4Rb, ...blocks4Rc],
}

export const chapter4: Chapter = {
  number: 4,
  slug: 'combinational-design',
  title: 'Combinational Design',
  summary:
    'Here the little reader meets the first circuits that genuinely compute. See the craft: a wish becomes a truth table, the maps shave it to its cheapest form, and gates wire the answer. Then watch it add (half and full adders, the borrow cascade), multiply and divide (the shift-and-add discipline and the Booth signed reading — COA prices the architectural view), translate between codes, and fold into NAND-only, NOR-only and exclusive-OR shapes — every step home-first, every number kept.',
  status: 'complete',
  lessons: [
    lesson41,
    lesson42,
    lesson43,
    lesson44,
    lesson45,
    lesson4R,
  ],
  plannedLessons: [],
}
