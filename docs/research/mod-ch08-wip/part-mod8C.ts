import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT C — lesson 8.3 "The Deep Map" (id mod-the-deep-map, export
 * lessonMod8C). EXAM-GAP LANE RUN 68 whole-chapter swarm, job 555249,
 * THE BOOK CLOSE: modern-physics ch.8 'The Modern Synthesis', part file
 * for the orchestrator to assemble into ch-08.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch08-wip/
 * GROUND.md (the census of pin_check_mod8.py, 152/152 GREEN pre-prose) and
 * recomputed by docs/research/mod-ch08-wip/v-mod8C.ts (94/94 GREEN) — the
 * engine wins over prose. THE SEAT C REGISTER: door one, quantum mechanics,
 * the particle in a box E_n = n²h²/(8mL²) at L = 1 nm — E₁ = 0.376030 eV,
 * E₂ = 4E₁ = 1.504121 eV, E₃ = 9E₁ = 3.384271 eV, the 1→2 jump ΔE = 3E₁ =
 * 1.1280904878502123 eV → photon λ = 1099.06 nm (infrared, named honestly —
 * a box emits no visible line); door two, atomic physics — α =
 * 7.2973525693e-3 (1/α = 137.035999084), μ_B = 9.2740100783e-24 J/T =
 * 5.788382e-5 eV/T, the 21 cm register ν = 1.42040575177e9 Hz → λ =
 * 21.106114 cm, E = 5.874326e-6 eV; door three, nuclear physics — the
 * liquid-drop Fe 56 walk (cube root of 56 = 3.825862365544778, surface
 * 4.391167, Coulomb 468/214.248 = 2.184381, asymmetry 368/3136 = 0.117347,
 * B/A = 15.5 − ... = 8.807105 vs measured 8.7904, the 0.0167 gap named),
 * magic numbers 2, 8, 20, 28, 50, 82, 126, R = 1.2 × the cube root of A
 * giving 3.6 fm at A = 27; door four, solid-state physics — Si 1.12 /
 * Ge 0.72 eV, n_i(Si) = 1.0e10 per cm³, kT(300 K) = 0.025852 eV = V_T
 * 25.852 mV. The deep books are NAMED as books (quantum-mechanics,
 * atomic-physics, nuclear-physics, solid-state-physics — the library's own
 * next rungs), never as lesson ids. The taste registers are ALREADY-SHIPPED
 * numbers re-read; the box is the one NEW computed register. The survey's
 * not-priced list is named honestly.
 *
 * Quiz key [3, 0, 2, 0, 1] (pinned in spec-mod8C.md, probed FREE against
 * the live shipped library; pairwise distinct book-wide). Prerequisites:
 * mod-complementarity-read, mod-size-of-nuclei (both WRITTEN). Sources:
 * codata-2018, jee-main-2026-syllabus, neet-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m8Cp = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — accents
  green: '#16a34a', // structure strokes — trail, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — waves, guides
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // doors, connectors
  orange: '#ea580c', // accent — key values, tall bars
  red: '#dc2626', // gaps, taxes, measured lines
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const m8Cf = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* svg helpers (every <text> carries the white halo; strokes >= 1.2;   */
/* labels >= 11px; minus is U+2212; no hyphens inside text content)    */
/* ------------------------------------------------------------------ */
const m8Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" font-family="${m8Cf}">` +
  (Array.isArray(body) ? body.join('') : body) +
  '</svg>'

const m8Ctxt = (x: number, y: number, s: string, size = 13, color = m8Cp.ink, anchor = 'middle', weight = 'normal'): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s}</text>`

const m8Cline = (x1: number, y1: number, x2: number, y2: number, color = m8Cp.ink, w = 2, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round" />`

const m8Crect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''} />`

const m8Cdot = (x: number, y: number, color = m8Cp.ink, r = 3.5): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#ffffff" stroke-width="1.4" />`

const m8Cpath = (d: string, color: string, w = 2.2, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round" stroke-linecap="round" />`

const m8Carrow = (x1: number, y1: number, x2: number, y2: number, color = m8Cp.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L
  const uy = dy / L
  const s = 9
  const bx = x2 - s * ux
  const by = y2 - s * uy
  const px = -uy
  const py = ux
  const head =
    `<polygon points="${x2},${y2} ${bx - 0.45 * s * px},${by - 0.45 * s * py} ${bx + 0.45 * s * px},${by + 0.45 * s * py}" fill="${color}" stroke="#ffffff" stroke-width="1.2" />`
  return m8Cline(x1, y1, bx, by, color, w, dash) + head
}

const m8Cvmeasure = (x: number, y1: number, y2: number, color = m8Cp.red, w = 1.8): string => {
  const mid = (y1 + y2) / 2
  return m8Carrow(x, mid, x, y2, color, w) + m8Carrow(x, mid, x, y1, color, w)
}

/** a wave path: fn maps the normalized run t in [0,1] to a value in [−1,1] */
const m8Cwave = (x0: number, x1: number, yMid: number, amp: number, fn: (t: number) => number, color: string, w = 2.4): string => {
  const n = 220
  let d = ''
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = x0 + t * (x1 - x0)
    const y = yMid - fn(t) * amp
    d += (i === 0 ? 'M ' : ' L ') + x.toFixed(1) + ' ' + y.toFixed(1)
  }
  return m8Cpath(d, color, w)
}

/** one door card for the junction map (title row, name row, register row) */
const m8Cdoor = (x: number, y: number, tag: string, name: string, reg: string, edge: string): string =>
  m8Crect(x, y, 340, 56, m8Cp.panel, edge, 2, 6) +
  m8Ctxt(x + 170, y + 15, tag, 11, m8Cp.greenInk, 'middle', '600') +
  m8Ctxt(x + 170, y + 34, name, 15, m8Cp.ink, 'middle', '600') +
  m8Ctxt(x + 170, y + 50, reg, 12, m8Cp.tealInk, 'middle', '600')

/* ------------------------------------------------------------------ */
/* FIGURE 1 — the four-signpost junction (the deep map)                */
/* ------------------------------------------------------------------ */
const m8Cfig1 = m8Csvg(760, 384, 'The deep map: a survey trail arrives at a junction, and four arrows fan out to four door cards, one per deep book, each card naming its taste register: the box at 0.376030 electron volts, the 21 cm line, B over A at 8.807105, and silicon at 1.12 electron volts', [
  m8Crect(0, 0, 760, 384, m8Cp.paper),
  m8Ctxt(380, 26, 'The deep map: the survey trail ends where four doors begin', 16, m8Cp.greenInk, 'middle', '600'),
  m8Cline(30, 200, 138, 200, m8Cp.green, 3),
  m8Ctxt(84, 189, 'the survey trail', 12, m8Cp.tealInk, 'middle', '600'),
  m8Ctxt(84, 217, 'seven chapters behind', 11, m8Cp.ink, 'middle'),
  m8Cdot(150, 200, m8Cp.ink, 5.5),
  m8Cline(150, 200, 150, 178, m8Cp.ink, 2),
  m8Ctxt(150, 170, 'the junction', 12, m8Cp.ink, 'middle', '600'),
  m8Carrow(150, 200, 374, 82, m8Cp.amber, 2.4),
  m8Carrow(150, 200, 374, 162, m8Cp.amber, 2.4),
  m8Carrow(150, 200, 374, 242, m8Cp.amber, 2.4),
  m8Carrow(150, 200, 374, 322, m8Cp.amber, 2.4),
  m8Cdoor(380, 52, 'door one', 'quantum mechanics', 'the box: E₁ = 0.376030 eV', m8Cp.amber),
  m8Cdoor(380, 132, 'door two', 'atomic physics', 'the 21 cm line: λ = 21.106114 cm', m8Cp.teal),
  m8Cdoor(380, 212, 'door three', 'nuclear physics', 'B/A = 8.807105 vs 8.7904', m8Cp.orange),
  m8Cdoor(380, 292, 'door four', 'solid state physics', 'Si 1.12 eV, Ge 0.72 eV', m8Cp.green),
  m8Ctxt(550, 372, 'each door is a book in this library', 12, m8Cp.greenInk, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 2 — the box ladder (E₁, 4E₁, 9E₁)                            */
/* ------------------------------------------------------------------ */
const m8Cfig2 = m8Csvg(760, 360, 'The box ladder: three bars grow as the square of the level number, from the floor at 0.376030 electron volts to 1.504121 at level two to 3.384271 at level three, with dashed ties marking the times four and times 2.25 jumps and a note that the level one to two photon would emit at 1099.06 nanometers', [
  m8Crect(0, 0, 760, 360, m8Cp.paper),
  m8Ctxt(380, 26, 'The box ladder: every level rides the square of n', 16, m8Cp.greenInk, 'middle', '600'),
  m8Carrow(90, 300, 90, 60, m8Cp.ink, 2),
  m8Ctxt(104, 68, 'E', 14, m8Cp.ink, 'start', '600'),
  m8Cline(80, 300, 730, 300, m8Cp.ink, 2),
  m8Crect(140, 274.7, 110, 25.3, m8Cp.panel, m8Cp.amber, 2),
  m8Ctxt(195, 264, '0.376030 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(195, 320, 'n = 1', 13, m8Cp.ink, 'middle', '600'),
  m8Crect(330, 198.7, 110, 101.3, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(385, 188, '1.504121 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(385, 320, 'n = 2', 13, m8Cp.ink, 'middle', '600'),
  m8Crect(520, 72, 110, 228, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(575, 62, '3.384271 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(575, 320, 'n = 3', 13, m8Cp.ink, 'middle', '600'),
  m8Cline(250, 274.7, 330, 274.7, m8Cp.red, 1.6, '5 4'),
  m8Cline(330, 274.7, 330, 198.7, m8Cp.red, 1.6, '5 4'),
  m8Ctxt(292, 244, '× 4', 14, m8Cp.red, 'middle', '600'),
  m8Cline(440, 198.7, 520, 198.7, m8Cp.red, 1.6, '5 4'),
  m8Cline(520, 198.7, 520, 72, m8Cp.red, 1.6, '5 4'),
  m8Ctxt(486, 140, '× 2.25', 14, m8Cp.red, 'middle', '600'),
  m8Ctxt(380, 110, 'the ladder spreads as n grows', 12, m8Cp.greenInk, 'middle', '600'),
  m8Ctxt(380, 344, 'the 1 to 2 jump would emit at 1099.06 nm, in the infrared', 12, m8Cp.orange, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 3 — the liquid-drop walk for Fe 56 (waterfall)               */
/* ------------------------------------------------------------------ */
const m8Cfig3 = m8Csvg(760, 370, 'The liquid drop walk for iron 56: a tall volume bar at 15.5 MeV per nucleon is bitten by the surface term 4.391167, the Coulomb term 2.184381 and the asymmetry term 0.117347, leaving a final bar at 8.807105 beside a dashed red line at the measured 8.7904, with the honest gap of 0.0167 named', [
  m8Crect(0, 0, 760, 370, m8Cp.paper),
  m8Ctxt(380, 26, 'The liquid drop walk for iron 56', 16, m8Cp.greenInk, 'middle', '600'),
  m8Cline(60, 310, 730, 310, m8Cp.ink, 2),
  m8Crect(90, 77.5, 90, 232.5, m8Cp.panel, m8Cp.amber, 2),
  m8Ctxt(135, 100, '15.5', 14, m8Cp.ink, 'middle', '600'),
  m8Ctxt(135, 328, 'volume', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(180, 77.5, 230, 77.5, m8Cp.sep, 1.6, '5 4'),
  m8Crect(230, 77.5, 90, 65.9, m8Cp.panel2, m8Cp.red, 1.8),
  m8Ctxt(275, 68, 'surface 4.391167', 12, m8Cp.red, 'middle', '600'),
  m8Ctxt(275, 328, 'surface', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(320, 143.4, 370, 143.4, m8Cp.sep, 1.6, '5 4'),
  m8Crect(370, 143.4, 90, 32.7, m8Cp.panel2, m8Cp.red, 1.8),
  m8Ctxt(415, 136, 'coulomb 2.184381', 12, m8Cp.red, 'middle', '600'),
  m8Ctxt(415, 328, 'coulomb', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(460, 176.1, 510, 176.1, m8Cp.sep, 1.6, '5 4'),
  m8Crect(510, 176.1, 90, 2.8, m8Cp.panel2, m8Cp.red, 1.8),
  m8Ctxt(545, 168, 'asymmetry 0.117347', 12, m8Cp.red, 'middle', '600'),
  m8Ctxt(555, 328, 'asymmetry', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(640, 177.9, 80, 132.1, m8Cp.sep, m8Cp.orange, 2.2),
  m8Ctxt(680, 205, '8.807105', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(680, 240, 'gap 0.0167', 12, m8Cp.red, 'middle', '600'),
  m8Ctxt(680, 328, 'B/A', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(628, 178.14, 735, 178.14, m8Cp.red, 1.6, '6 4'),
  m8Ctxt(740, 166, 'measured 8.7904', 12, m8Cp.red, 'end', '600'),
  m8Ctxt(380, 356, 'each step is one term of the model', 12, m8Cp.greenInk, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 4 — the same hydrogen, two voices (21 cm vs Balmer)          */
/* ------------------------------------------------------------------ */
const m8Cfig4 = m8Csvg(760, 330, 'The same hydrogen, two voices: a left panel shows the long lazy 21 centimeter radio wave with its price of 5.874326e-6 electron volts, a right panel shows the tight Balmer alpha wave at 656.47 nanometers with its price of 1.888650 electron volts, and a caption notes the radio photon is about 3.2e5 times cheaper', [
  m8Crect(0, 0, 760, 330, m8Cp.paper),
  m8Ctxt(380, 26, 'The same hydrogen, two voices', 16, m8Cp.greenInk, 'middle', '600'),
  m8Crect(40, 56, 320, 200, m8Cp.panel, m8Cp.teal, 2, 6),
  m8Ctxt(200, 84, 'the radio voice', 14, m8Cp.greenInk, 'middle', '600'),
  m8Cline(70, 150, 330, 150, m8Cp.sep, 1.4, '4 5'),
  m8Cwave(70, 330, 150, 26, (t) => Math.sin(2 * Math.PI * 2 * t), m8Cp.teal, 2.4),
  m8Ctxt(200, 196, 'λ = 21.106114 cm', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(200, 224, 'E = 5.874326 × 10⁻⁶ eV', 13, m8Cp.orange, 'middle', '600'),
  m8Crect(400, 56, 320, 200, m8Cp.panel2, m8Cp.orange, 2, 6),
  m8Ctxt(560, 84, 'the visible voice', 14, m8Cp.greenInk, 'middle', '600'),
  m8Cline(430, 150, 690, 150, m8Cp.sep, 1.4, '4 5'),
  m8Cwave(430, 690, 150, 26, (t) => Math.sin(2 * Math.PI * 8 * t), m8Cp.orange, 2.2),
  m8Ctxt(560, 196, 'λ = 656.47 nm', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(560, 224, 'E = 1.888650 eV', 13, m8Cp.orange, 'middle', '600'),
  m8Ctxt(380, 300, 'one atom, one register: the radio photon is about 3.2 × 10⁵ times cheaper', 13, m8Cp.greenInk, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 5 — the band gap ladder against the thermal penny            */
/* ------------------------------------------------------------------ */
const m8Cfig5 = m8Csvg(760, 300, 'The band gap ladder: germanium stands at 0.72 electron volts, silicon at 1.12 electron volts, and the thermal penny kT at room heat is a 0.025852 electron volt sliver, with notes that papers round the pair to 1.1 and 0.7 and that room heat sits about 43 times below the silicon gap', [
  m8Crect(0, 0, 760, 300, m8Cp.paper),
  m8Ctxt(380, 26, 'The band gap ladder and the thermal penny', 16, m8Cp.greenInk, 'middle', '600'),
  m8Carrow(90, 240, 90, 90, m8Cp.ink, 2),
  m8Ctxt(104, 98, 'gap', 13, m8Cp.ink, 'start', '600'),
  m8Cline(80, 240, 730, 240, m8Cp.ink, 2),
  m8Crect(150, 130.7, 110, 109.3, m8Cp.panel, m8Cp.teal, 2),
  m8Ctxt(205, 118, '0.72 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(205, 190, 'Ge', 15, m8Cp.ink, 'middle', '600'),
  m8Ctxt(205, 262, 'germanium', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(330, 70, 110, 170, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(385, 58, '1.12 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(385, 150, 'Si', 15, m8Cp.ink, 'middle', '600'),
  m8Ctxt(385, 262, 'silicon', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(510, 236, 110, 4, m8Cp.sep, m8Cp.amber, 1.8),
  m8Ctxt(565, 224, 'kT = 0.025852 eV', 12, m8Cp.ink, 'middle', '600'),
  m8Ctxt(565, 262, 'the thermal penny', 12, m8Cp.ink, 'middle', '600'),
  m8Ctxt(600, 96, 'papers round the pair to 1.1 and 0.7', 12, m8Cp.greenInk, 'middle', '600'),
  m8Ctxt(565, 284, 'about 43 times below the silicon gap', 12, m8Cp.red, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the box ladder at L = 1 nm (mini bars)         */
/* ------------------------------------------------------------------ */
const m8CfigS1 = m8Csvg(440, 220, 'Two mini bars for the box at one nanometer: the level one bar stands at 0.376030 electron volts and the level two bar at 1.504121 electron volts, exactly four times taller, with a dashed tie marking the quadrupling', [
  m8Crect(0, 0, 440, 220, m8Cp.paper),
  m8Ctxt(220, 24, 'The box ladder at L = 1 nm', 15, m8Cp.greenInk, 'middle', '600'),
  m8Cline(40, 190, 410, 190, m8Cp.ink, 2),
  m8Crect(80, 175, 90, 15, m8Cp.panel, m8Cp.amber, 2),
  m8Ctxt(125, 163, '0.376030 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(125, 208, 'n = 1', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(250, 130, 90, 60, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(295, 118, '1.504121 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(295, 208, 'n = 2', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(170, 175, 250, 175, m8Cp.red, 1.5, '5 4'),
  m8Cline(250, 175, 250, 130, m8Cp.red, 1.5, '5 4'),
  m8Ctxt(212, 156, '× 4', 13, m8Cp.red, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 21 cm photon, priced (mini wave)           */
/* ------------------------------------------------------------------ */
const m8CfigS2 = m8Csvg(440, 210, 'A mini wave of the 21 cm line: one long lazy oscillation along a dashed zero line, labeled with the wavelength 21.106114 centimeters and the photon price 5.874326e-6 electron volts', [
  m8Crect(0, 0, 440, 210, m8Cp.paper),
  m8Ctxt(220, 22, 'The 21 cm photon, priced', 15, m8Cp.greenInk, 'middle', '600'),
  m8Cline(50, 110, 410, 110, m8Cp.sep, 1.4, '4 5'),
  m8Cwave(60, 400, 110, 28, (t) => Math.sin(2 * Math.PI * 2 * t), m8Cp.teal, 2.4),
  m8Ctxt(220, 172, 'λ = 21.106114 cm', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(220, 194, 'E = 5.874326 × 10⁻⁶ eV', 13, m8Cp.orange, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the model beside the measurement (mini bars)   */
/* ------------------------------------------------------------------ */
const m8CfigS3 = m8Csvg(440, 240, 'Two nearly equal mini bars: the liquid drop model stands at 8.807105 MeV per nucleon and the measured iron 56 curve at 8.7904, with the honest gap of 0.0167 named below', [
  m8Crect(0, 0, 440, 240, m8Cp.paper),
  m8Ctxt(220, 24, 'The model beside the measurement', 15, m8Cp.greenInk, 'middle', '600'),
  m8Cline(50, 190, 410, 190, m8Cp.ink, 2),
  m8Crect(110, 40.3, 90, 149.7, m8Cp.panel, m8Cp.amber, 2),
  m8Ctxt(155, 62, '8.807105', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(155, 208, 'the model', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(250, 40.6, 90, 149.4, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(295, 62, '8.7904', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(295, 208, 'measured', 12, m8Cp.ink, 'middle', '600'),
  m8Ctxt(220, 230, 'the honest gap: 0.0167', 12, m8Cp.red, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const lessonMod8C: Lesson = {
  id: 'mod-the-deep-map',
  number: '8.3',
  title: 'The Deep Map',
  concepts: [
    'the deep map: four doors past the survey',
    'one taste register per door',
    'particle in a box: E₁ = 0.376030 eV at L = 1 nm',
    'the 21 cm line at 1.42040575177 × 10⁹ Hz',
    'the liquid-drop walk for Fe 56',
    'magic numbers 2, 8, 20, 28, 50, 82, 126',
    'band gaps Si 1.12 and Ge 0.72 eV beside kT = 0.025852 eV',
  ],
  objectives: [
    'by the end you will name the four deep doors and say what each one deepens',
    'by the end you will compute the box ladder: E₁ = 0.376030 eV, E₂ = 1.504121 eV, E₃ = 3.384271 eV, and its 1099.06 nm photon',
    'by the end you will price hydrogen at both doors: the 21 cm radio register and the Balmer-alpha visible register',
    'by the end you will walk the liquid-drop model through Fe 56 and name the honest 0.0167 gap',
    'by the end you will say which exam units feed which door, from the ground floor this book priced',
  ],
  prerequisites: ['mod-complementarity-read', 'mod-size-of-nuclei'],
  sources: ['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The Junction Where the Survey Ends' },
    { kind: 'para', text: 'Picture a long hiking trail. Seven chapters long. You have walked every step of it: hot glowing rooms, light that kicks electrons out of metal, atoms that speak in colored lines, X-ray tubes, waves that behave like particles, the hearts of atoms, and chips that think. Now the dirt path ends. It ends at a junction with four signposts. This lesson reads the signposts. It does not take you down any road — not yet. It shows what waits behind each door, with one small worked number per door. We will call each number a taste register: one honest sample of a deep subject, small enough to check, big enough to trust.' },
    { kind: 'para', text: "Each signpost names a book. Not a made-up land — a real shelf in this library. Door one is the book called quantum-mechanics. Door two is atomic-physics. Door three is nuclear-physics. Door four is solid-state-physics. Those four books are the library's own next rungs. Behind them waits the deep water: the full formalism, the full spectra, the full nucleus, the full bands. This survey priced their ground floors. Lesson 8.4 will name which exam units feed each door. Today we look through the keyholes — and we read honestly." },
    { kind: 'figure', caption: 'The deep map in one picture. The survey trail — seven chapters of it — ends at a junction. Four doors wait: quantum mechanics (the box: E₁ = 0.376030 eV), atomic physics (the 21 cm line: λ = 21.106114 cm), nuclear physics (B/A = 8.807105 against a measured 8.7904), and solid-state physics (Si 1.12 eV, Ge 0.72 eV). Each door is a book in this library, and the number on its card is the taste register this lesson works.', svg: m8Cfig1 },
    { kind: 'callout', tone: 'definition', title: "The map's contract", text: "A survey map is said to be complete if every deep road it names has its ground floor priced: each door shows one worked register — computed fresh where the survey must compute, re-read honestly where earlier chapters already shipped the number — and the map states, in plain words, what it did not price and which book prices it next. In five-year-old words: you walked a long trail and reached four big doors. Before you pick one, the map shows you one small toy from behind each door — so you can choose your favorite room with open eyes." },
    { kind: 'para', text: 'Read the contract slowly, because it is also a promise about honesty. Every number on a door card is earned twice: once by the engine that computes it, once by the prose that explains it. If a digit cannot be recomputed from the pinned constants, it does not ship. That rule held for all seven chapters behind you. It holds here too. Exactly one door gets a fresh computation — the box, door one — because confinement is new here. The other three doors re-read numbers you already own. And the re-reading is the point: same numbers, deeper rooms.' },

    { kind: 'heading', text: 'Door One: Quantum Mechanics and the Box' },
    { kind: 'para', text: "Door one is the formalism book. It takes the grammar you learned in 8.2 — two faces, never seen together — and gives that grammar a machine. The machine's central object is the wavefunction, written Ψ (say psi). Think of it as a big squiggle of numbers spread over space. The squiggle itself is not a thing you can touch. But its size, squared, is: |Ψ|² tells you how likely you are to find the particle at each spot. That is the born rule, and every quantum prediction in this book leans on it." },
    { kind: 'para', text: "The cleanest demo of the machine is a bead on a wire — a particle locked between two walls a distance L apart. Physicists call it the particle in a box. The bead's wave must fit between the walls, like a guitar string pinned at both ends. A string that must fit can only hum certain notes. The same law holds for the bead: only certain energies are allowed. The allowed ladder is E_n = n²h²/(8mL²) — every level rides the square of its label n. Move the walls closer and the whole ladder rises as 1/L²." },
    { kind: 'equation', latex: 'E_n = \\frac{n^2 h^2}{8 m L^2}, \\qquad n = 1, 2, 3, \\ldots', note: 'The confinement ladder. The floor is level n = 1, and level n costs n² times the floor. The mass m and the wall gap L set the scale: halve the box and every level rises by a factor of 4; quarter the box and the rise is 16.' },
    { kind: 'derivation', title: 'The box floor, computed from the constants', statement: 'One electron, one nanometer of walls, three constants: h, m_e, and the charge e for the coin change. Four moves take them to the register.', steps: [
      { label: 'Write the floor price', formula: 'E_1 = \\frac{h^2}{8 m_e L^2}', explanation: 'The standing wave must fit the box: λ = 2L at the floor. Then p = h/λ and the energy is all kinetic, p²/2m — the floor is the square of one half-wave of momentum.' },
      { label: 'Feed the CODATA values', formula: '\\frac{(6.62607015 \\times 10^{-34})^2}{8 \\times 9.1093837015 \\times 10^{-31} \\times (10^{-9})^2}', explanation: 'h in J·s, m_e in kg, L = 1 nm = 10⁻⁹ m. The walk squares h (4.39048056e-67) and builds the denominator 8 m_e L² = 7.28750696e-48.' },
      { label: 'Divide to joules', formula: 'E_1 = 6.024667 \\times 10^{-20}\\ \\text{J}', explanation: 'One clean division: the floor price is 6.024667e-20 J. A tiny energy — but a thousand times the thermal penny kT at room temperature, as we will see at door four.' },
      { label: 'Change the coin to eV', formula: 'E_1 = \\frac{6.024667 \\times 10^{-20}}{1.602176634 \\times 10^{-19}} = 0.376030\\ \\text{eV}', explanation: 'Divide by the elementary charge: 0.376030 eV, quoted to six decimals. The engine carries the fuller run 0.37603016261673744; the register ships at six.' },
    ], result: '$E_1 = 0.376030$ eV at $L = 1$ nm — and every level above rides the square of $n$' },
    { kind: 'para', text: "Now climb the ladder. Level two costs four times the floor: E₂ = 4 × 0.376030 = 1.504121 eV. Level three costs nine times: E₃ = 9 × 0.376030 = 3.384271 eV. Feel the spacing: the gap from level 1 to 2 is 1.128090 eV, and from 2 to 3 it is 1.880151 eV. The rungs spread as you climb — that is the n² law showing its shape. Other ladders spread differently. The hydrogen atom crowds its levels near the top. Each ladder has a fingerprint, and this spreading is the box's." },
    { kind: 'figure', caption: "The box ladder at L = 1 nm for an electron. The floor sits at E₁ = 0.376030 eV; level two at 1.504121 eV is exactly four times higher; level three at 3.384271 eV is nine times the floor. The red dashed ties mark the multipliers: × 4 from n = 1 to n = 2, then × 2.25 from n = 2 to n = 3, because 9/4 = 2.25. The rungs spread as n grows — that spreading is the fingerprint of the n² law.", svg: m8Cfig2 },
    { kind: 'para', text: "Can the bead glow when it hops down? Yes — but listen to the color. The hop from level 2 to level 1 costs ΔE = 3E₁ = 1.128090 eV (the engine's full run: 1.1280904878502123 eV). The photon that carries it away has wavelength λ = hc/ΔE = 1239.841984/1.128090 = 1099.06 nm. That is far past the red edge of vision at 700 nm. The box's light is infrared — a heat-lamp photon, not a glow. Say it honestly: a one-nanometer box emits no visible line. The survey never pretends a door is prettier than it is." },
    { kind: 'callout', tone: 'insight', title: 'Why walls cost energy', text: 'Squeeze a wave into a smaller room and it must wiggle harder. Harder wiggle means shorter wavelength, bigger momentum, bigger energy. The ladder says it exactly: E rises as 1/L². Shrink the box from 1 nm to 0.25 nm — four times tighter — and the floor jumps sixteen-fold, from 0.376030 eV to 6.016483 eV. Confinement is not free. The box is the first place the price tag shows its arithmetic, and every deep quantum idea later — wells, barriers, bands — is this ladder wearing different walls.' },

    { kind: 'heading', text: 'Door Two: Atomic Physics and the Fine Print' },
    { kind: 'para', text: 'Door two is the spectra deep. You already own its ground floor: ch.3 shipped Lyman-alpha at 121.57 nm and the Balmer census — 656.47 nm in vacuum (656.28 in air, honestly named), then 486.27, 434.17 and 410.29. Those lines are the visible voice of hydrogen, and the ground-state register E₁ = 13.605693 eV prices the ladder they come from. The deep book asks the next questions. Why is each line really a bundle of hair-thin lines? Why do levels split in a magnetic field? What flips when hydrogen whispers at radio wavelengths? The fine print has its own coins, and the door lends you three.' },
    { kind: 'para', text: "Coin one is the fine-structure constant, α = 7.2973525693 × 10⁻³. Flip it over: 1/α = 137.035999084. That little number prices how strongly light couples to charge. It sets the Bohr speed α·c = 2.1877 × 10⁶ m/s that ch.3 shipped, and it splits the lines into their hair-thin fine structure. It is small, dimensionless, and made of nothing but the pinned constants. Why it takes exactly that value is one of physics's honest open questions. The door names it, prices with it, and moves on." },
    { kind: 'para', text: 'Coin two is the Bohr magneton, μ_B = 9.2740100783 × 10⁻²⁴ J/T. In electron-volts per tesla that is 5.788382 × 10⁻⁵ eV/T. It is the energy coin a magnetic field pays an electron spin. A level with g-factor g sitting in field B shifts by g μ_B B — so at one tesla, one unit of g costs exactly 5.788382 × 10⁻⁵ eV. That is the Zeeman shift: the reason spectral lines split into triplets when the light source sits between magnet poles. Tiny money. But spectrometers see it, and the exams price it.' },
    { kind: 'para', text: "Coin three is hydrogen's radio voice: the 21 cm line. The electron and the proton in a hydrogen atom each spin, like two tiny tops. Spin-aligned costs slightly more energy than spin-opposed. The flip between the two releases a photon at ν = 1.42040575177 × 10⁹ Hz. The wavelength is λ = c/ν = 21.106114 cm, and the price is E = hν = 5.874326 × 10⁻⁶ eV. Hydrogen is the galaxy's most common atom, so this exact whisper is the census line astronomers ride to map the Milky Way's arms." },
    { kind: 'figure', caption: 'The same atom, two voices. Left: the 21 cm radio wave — λ = 21.106114 cm, E = 5.874326 × 10⁻⁶ eV, one long lazy oscillation. Right: the Balmer-alpha wave — λ = 656.47 nm, E = 1.888650 eV, a tight wiggle. One hydrogen, one photon register (E = hc/λ), two rooms of it: the radio photon costs about 3.2 × 10⁵ times less. Radio telescopes ride the left voice; your eyes ride the right one.', svg: m8Cfig4 },
    { kind: 'para', text: "Put the two voices side by side and the door's lesson lands. Both photons come from the same atom and obey the same register E = hc/λ. The visible line costs 1.888650 eV; the radio line costs 5.874326 × 10⁻⁶ eV — a factor of about 3.2 × 10⁵. Nothing new was computed for the radio voice's price. The register you priced in ch.2 prices it. That is what a re-read is: the old machine, a new room. Walk it once slowly, in the derivation below, and the register is yours." },
    { kind: 'derivation', title: 'The 21 cm photon, priced from the frequency', statement: "Hydrogen broadcasts at ν = 1.42040575177 × 10⁹ Hz. Three moves take the frequency to the door's full register: the wavelength, the energy, and the honest size of each.", steps: [
      { label: 'Name the line', formula: '\\nu = 1.42040575177 \\times 10^{9}\\ \\text{Hz}', explanation: 'The hyperfine flip: the electron and proton spins agree or disagree, and the flip radiates. The frequency is measured, not guessed — it IS the register.' },
      { label: 'Wavelength from c', formula: '\\lambda = \\frac{c}{\\nu} = \\frac{2.99792458 \\times 10^{8}}{1.42040575177 \\times 10^{9}} = 0.21106114054\\ \\text{m}', explanation: 'One division. In centimeters that is 21.106114 cm — the line is named after its own size, as radio lines usually are.' },
      { label: 'Energy in joules', formula: 'E = h\\nu = 9.41170815 \\times 10^{-25}\\ \\text{J}', explanation: "Multiply by Planck's constant: 9.41170815e-25 J of radio money. Keep the joule run on the table — the coin change is the next move." },
      { label: 'Change the coin', formula: 'E = \\frac{9.41170815 \\times 10^{-25}}{1.602176634 \\times 10^{-19}} = 5.874326 \\times 10^{-6}\\ \\text{eV}', explanation: 'Divide by the charge: 5.874326e-6 eV. Beside Balmer-alpha at 1.888650 eV, the radio voice is about 3.2 × 10⁵ times cheaper — the same register, the deep room.' },
    ], result: 'λ = 21.106114 cm and the photon costs 5.874326 × 10⁻⁶ eV — hydrogen\'s radio voice, priced' },
    { kind: 'example', title: 'The Zeeman shift, tasted', steps: [
      'Sol. Take the coin: μ_B = 5.788382 × 10⁻⁵ eV/T — the energy a field pays per tesla, per unit of g-factor.',
      'Take the level: a state with g = 1, sitting in a field of B = 1 tesla.',
      'Now, price the shift: ΔE = g μ_B B = 1 × 5.788382 × 10⁻⁵ × 1 = 5.788382 × 10⁻⁵ eV.',
      'So, double the field to 2 tesla and the shift doubles to 1.1576764 × 10⁻⁴ eV — the shift is linear in B.',
      'Check the size against the lines: Balmer-alpha costs 1.888650 eV, so the shift is about 3 × 10⁻⁵ of it — hair-thin, but real.',
      'Hence one tesla moves a g = 1 level by 5.788382 × 10⁻⁵ eV — the Zeeman register, quoted and owned.',
    ], answer: 'ΔE = g μ_B B = 5.788382 × 10⁻⁵ eV at B = 1 T; doubling B doubles it; hair-thin against the 1.888650 eV line, but real.' },

    { kind: 'heading', text: 'Door Three: Nuclear Physics and the Liquid Drop' },
    { kind: 'para', text: "Door three is the nucleus deep. Ch.6 shipped its ground floor: binding energies per nucleon, the curve that climbs to a peak near 8.7946 MeV at nickel-62, and the radius law R = 1.2 × the cube root of A. The deep book asks where the curve's SHAPE comes from. The first honest answer is a picture: the liquid-drop model. Picture the nucleus as a charged water droplet. Its binding energy is the droplet's economy: a bulk bonus, a skin tax, an electric tax, a mixing tax. Four terms, one walk, and the curve falls out." },
    { kind: 'para', text: 'Name the four terms with their coins (the Krane register). Volume: a_v = 15.5 MeV per nucleon — the bulk bonus of being surrounded on all sides. Surface: a_s = 16.8 MeV — the skin tax, paid by nucleons at the edge who miss neighbors. Coulomb: a_c = 0.72 MeV — the electric tax every proton pair levies. Asymmetry: a_a = 23.0 MeV — the mixing tax when neutrons and protons fall out of balance. The walk divides the taxes out over A, so the answer is a binding energy PER NUCLEON.' },
    { kind: 'example', title: 'The Fe 56 walk, step by step', steps: [
      'Sol. Take the nucleus: iron 56 — A = 56 nucleons, Z = 26 protons, so 26 × 25 charged pairs and 30 excess neutrons.',
      'Take the cube root: the cube root of 56 is 3.825862365544778 — the drop\'s size knob for both the skin and the electric tax.',
      'Now, the surface term: 16.8/3.825862365544778 = 4.391167 — the skin tax, first bite out of 15.5.',
      'Now, the Coulomb term: 0.72 × 26 × 25 = 468, divided by 56 to the four-thirds power = 214.248, gives 2.184381 — the electric tax, second bite.',
      'So, the asymmetry term: 23 × (56 − 52)²/56² = 368/3136 = 0.117347 — the mixing tax, small here because iron is nearly balanced.',
      'Check the walk: B/A = 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 — the model\'s answer for iron 56.',
      'Hence compare honestly: the measured curve says 8.7904. The model sits 0.0167 high. Name the gap; never hide it.',
    ], answer: 'B/A = 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 MeV, against a measured 8.7904 MeV — an honest gap of 0.0167.' },
    { kind: 'figure', caption: 'The liquid-drop walk for iron 56 as a waterfall. The volume term stands at 15.5 MeV per nucleon. The surface term bites 4.391167, the Coulomb term bites 2.184381, and the asymmetry term nibbles 0.117347. What remains is the final bar: B/A = 8.807105. The dashed red line is the measured 8.7904 — the model sits just above it, and the honest gap of 0.0167 is printed on the bar, not swept under it.', svg: m8Cfig3 },
    { kind: 'para', text: "The model is more than a curve-fitter; it explains the curve's whole story. Small nuclei lose proportionally more to the skin, so the curve climbs at first. Big nuclei lose proportionally more to the electric tax, so the curve leans over later. In between sits the sweet middle — iron and nickel — where the two taxes balance. And the walk's terms hint at deeper structure: nuclei with proton or neutron counts 2, 8, 20, 28, 50, 82, 126 bind extra tightly. Those are the magic numbers — the nucleus's own octets, the hint that shells wait behind door three's deep book." },
    { kind: 'para', text: "One size register before we leave the door. The radius law re-anchors here: R = 1.2 × the cube root of A. At A = 27 the cube root is 3 exactly, so R = 3.6 fm — the same EXACT register ch.6 shipped. Cube roots of perfect cubes give perfect numbers; that is why aluminum 27 is the textbook's favorite radius example. Bigger nuclei grow as the cube root, not as A — the droplet picture again, and the reason nuclei all sit near the same density." },
    { kind: 'callout', tone: 'warn', title: "The gap is the model's honesty", text: "The walk lands at 8.807105; the measured curve says 8.7904. Do NOT tune the four coefficients to force the gap shut — the coefficients are the model's measured constants, and a model tuned to flattery predicts nothing. The 0.0167 gap is the named price of four smooth terms: no pairing correction, no shell structure, no deformation. The deep book adds exactly those. Quote the gap wherever you quote the walk — papers ask for the honest version." },

    { kind: 'heading', text: 'Door Four: Solid-State Physics and the Bands' },
    { kind: 'para', text: "Door four is the bands deep — the room your last chapter lived in. Ch.7 shipped its ground floor: doped crystals, junctions, rectifiers, transistors. The deep book asks where the bands came from in the first place. The honest answer: a crystal is a box with a trillion rooms. Put one of ch.5's matter waves on a lattice and the box ladder of door one splits into dense streets — the bands — with gaps between them. The devices you built in ch.7 are the gaps' electrical doors. Same physics, one room deeper." },
    { kind: 'para', text: "The taste register is a ladder you already own, re-read. Silicon's band gap is 1.12 eV; germanium's is 0.72 eV — and the exams round them to 1.1 and 0.7, roundings the door names as roundings, never as the engine values. Beside them sits the same thermal penny this book priced twice: kT(300 K) = 0.025852 eV, which is V_T = 25.852 mV. Room heat against the silicon gap: the gap wins by about 43 times. Against germanium's: about 28 times. That ladder is why germanium leaks carriers while silicon holds its floor — n_i(Si) = 1.0e10 per cm³ is the leak meter." },
    { kind: 'figure', caption: "The band gap ladder beside the thermal penny. Germanium stands at 0.72 eV, silicon at 1.12 eV, and kT at room heat is the tiny sliver at 0.025852 eV — about 43 times below the silicon gap and about 28 times below germanium's. Papers round the pair to 1.1 and 0.7; the door names the roundings honestly. The sliver is small, but it is the whole reason germanium leaks carriers and silicon mostly does not.", svg: m8Cfig5 },
    { kind: 'para', text: "Read the ladder as the door's first exam question. A gap is a locked door between streets; kT is the pocket change that rattles the lock. Germanium's gap is low enough that room heat rattles a few carriers across — that leak is germanium's gift to early transistors and its curse in hot circuits. Silicon's gap sits high enough to hold, so silicon devices wait for deliberate nudges: doping, bias, light. Every ch.7 register — the 25.852 mV turn-on ledger, the 1.0e10 leak meter — hangs on this one comparison, and the deep book grows both from the wave mechanics of door one." },

    { kind: 'heading', text: 'The Map Read Honestly' },
    { kind: 'para', text: "Now stand back and read the whole map at once. Each door owns the ground floor this survey priced, and no two doors own the same deep water. The formalism door owns ladders and probability. The spectra door owns lines and their fine print. The nuclear door owns binding curves and shells. The bands door owns gaps and devices. The taste registers never overlap — a box, a whisper, a droplet, a gap — and that is deliberate. One number per door, chosen so the four together span the whole modern floor." },
    { kind: 'para', text: "Honesty has a second half: the map must say what it did NOT price. This survey never solved the Schrödinger equation, never derived a selection rule, never built a shell model, never grew a band from the wave equation. It quoted the box ladder and walked the drop; it listed the lines and rounded the gaps. The deep rooms that earn those results belong to the four books — quantum-mechanics, atomic-physics, nuclear-physics, solid-state-physics — named here as the library's own next rungs. Here is the not-priced list, door by door." },
    { kind: 'table', caption: "The map's honesty table: what this survey did NOT price, and which book prices it next. Read it as the table of contents for the deep rungs.", head: ['Door', 'What the survey did NOT price', 'Which book prices it next'], rows: [
      ['door one', 'no Schrödinger equation solved — the box ladder was quoted, not derived from Ψ', 'the quantum-mechanics book solves the equation and earns every ladder'],
      ['door two', 'no selection rules derived — the lines were listed, not legislated', 'the atomic-physics book derives the rules that make lines bright or forbidden'],
      ['door three', 'no shell model built — the magic numbers were named, not explained', 'the nuclear-physics book builds shells and pairing, closing most of the 0.0167 gap'],
      ['door four', 'no band theory derived — the gaps were quoted, not grown from waves on a lattice', 'the solid-state-physics book grows the bands and owns the devices deep'],
    ] },
    { kind: 'para', text: "Notice what the table is really saying. A survey that hides its limits is a brochure; a survey that names them is a map. The box ladder was computed fresh from the pinned constants — that was the survey's one new computation, and the derivation shows every digit. Everything else on the door cards is an already-shipped register re-read: the 21 cm line, the Krane walk, the gap ladder, the thermal penny. The re-reads are honest because their sources are named, and the not-priced list is honest because it is printed." },
    { kind: 'list', marker: 'roman', items: [
      'door one owns the formal grammar: the wavefunction Ψ, |Ψ|², and the ladder arithmetic the box priced fresh at 0.376030 eV',
      'door two owns the fine print: α, μ_B and the 21 cm register re-read from the ch.2 and ch.3 lines',
      'door three owns the curve: the liquid-drop walk re-reading the ch.6 binding peak, the magic numbers and the radius law',
      'door four owns the bands: the gap ladder re-reading the ch.7 silicon and germanium registers with the same thermal penny',
      'and the map itself owns only the junction — the promise that every number it shows is engine-checked and honestly named',
    ] },
    { kind: 'para', text: "Carry the roman list as the map's whole cargo. If someone asks what this book owns and what it does not, the five lines answer it: four ground floors plus one promise. The next section turns the same map toward the exam hall, because the doors are also syllabus units — and knowing which door a paper's unit feeds is worth real marks." },

    { kind: 'heading', text: 'The Exam Register: Which Door Feeds Which Paper' },
    { kind: 'para', text: "The four doors are not just library shelves; they are how the exam boards carve the syllabus. JEE Main's 'Dual Nature of Matter and Radiation' unit feeds door one and door two from this book's ground floor — the matter-wave ledger and the spectra. 'Atoms and Nuclei' feeds doors two and three: the series census, the binding curve, the radius law. 'Electronic Devices' feeds door four straight out of ch.7. NEET carves the same map at school depth, and the board papers walk the same units with gentler numbers." },
    { kind: 'para', text: "Read the feed like a bus map before the table below. One door can feed two units; one unit can lean on two doors. The duality ledger you priced in 8.1 and the grammar of 8.2 ride along to every unit — they are the passport, not a room. What the table adds is the tasting number each unit will hand you first, so you can walk into 8.4 recognizing the terrain." },
    { kind: 'table', caption: "The exam-feed table: each door, what it deepens, its taste register, and the exam units it feeds. This is lesson 8.4's preview, compressed to one glance.", head: ['Door', 'What it deepens', 'The taste register', 'The exam feed'], rows: [
      ['quantum mechanics', 'the wavefunction Ψ and the formal grammar behind 8.2', 'the box: E₁ = 0.376030 eV at L = 1 nm, photon 1099.06 nm', 'JEE Main dual-nature units lean here; university papers start at this door'],
      ['atomic physics', 'the fine print of the spectra: fine structure, Zeeman splits, spin flips', 'α = 7.2973525693 × 10⁻³; μ_B = 5.788382 × 10⁻⁵ eV/T; the 21 cm line', "JEE Main and NEET 'Atoms and Nuclei' units, from this book's ground floor"],
      ['nuclear physics', "the liquid drop behind ch.6's binding curve", 'the Fe 56 walk: B/A = 8.807105 vs measured 8.7904; magic numbers', 'JEE Main and NEET nuclei units; the B/A walk is the board favorite'],
      ['solid-state physics', "where ch.7's bands and devices come from", 'Si 1.12 / Ge 0.72 eV; kT = 0.025852 eV; n_i = 1.0e10 per cm³', "'Electronic Devices' units; the same register priced twice"],
    ] },
    { kind: 'para', text: "One deliberate arc note before the drill. This chapter put the map BEFORE the exam-facing doors: 8.3 understands, 8.4 aims. That order is a study strategy, not a formality. A student who owns the taste registers reads 8.4's unit list as familiar rooms, not new jargon — every syllabus phrase lands on a number they have already walked. Understand first, then aim; the marks follow the map, not the other way round." },
    { kind: 'callout', tone: 'exam', title: 'What the papers ask from 8.3', text: "Papers price this lesson as recognition, fast. The box ladder: E₁ = 0.376030 eV at L = 1 nm, E₂ = 4E₁, E₃ = 9E₁, the 1099.06 nm infrared photon. The door coins: α = 7.2973525693 × 10⁻³ with 1/α = 137.035999084, μ_B = 5.788382 × 10⁻⁵ eV/T, the 21 cm register at λ = 21.106114 cm and E = 5.874326 × 10⁻⁶ eV. The walk: 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 against 8.7904. The ladder: Si 1.12, Ge 0.72, kT = 0.025852 eV. Wrong options are always a neighbor's register — the map is your defense." },
    { kind: 'para', text: "Compress the lesson once more before the terms. Four doors, four numbers: a box that prices confinement at 0.376030 eV; an atom that whispers at 21.106114 cm; a droplet that walks to 8.807105; a gap ladder that stands 43 times above room heat. Say each number's gloss aloud once — the papers phrase questions in the gloss, and the vocabulary below is the question paper's own index." },
    { kind: 'terms', items: [
      { term: 'The deep map', def: "This lesson's one-page guide: the survey's ground floors, then four doors, each with one taste register and one named book." },
      { term: 'Taste register', def: 'One small worked number per door — computed or re-read honestly — so you can feel the door\'s floor before you enter.' },
      { term: 'Particle in a box', def: 'A quantum particle confined to a segment of length L. Allowed energies E_n = n²h²/(8mL²); at L = 1 nm the electron\'s floor is 0.376030 eV and the 1→2 photon is 1099.06 nm, infrared.' },
      { term: 'Fine-structure constant', def: 'α = 7.2973525693 × 10⁻³, so 1/α = 137.035999084. The dimensionless number that prices how strongly light couples to charge.' },
      { term: 'Bohr magneton', def: 'μ_B = 9.2740100783 × 10⁻²⁴ J/T = 5.788382 × 10⁻⁵ eV/T — the energy coin a magnetic field pays per tesla, per unit of g-factor.' },
      { term: 'The 21 cm line', def: "Hydrogen's radio voice at ν = 1.42040575177 × 10⁹ Hz: λ = 21.106114 cm, photon energy 5.874326 × 10⁻⁶ eV — the galaxy's census line." },
      { term: 'Liquid-drop model', def: 'The nucleus as a charged droplet: B/A = 15.5 − surface − Coulomb − asymmetry. The Fe 56 walk lands at 8.807105 against a measured 8.7904 — the honest 0.0167 gap.' },
      { term: 'Magic numbers', def: '2, 8, 20, 28, 50, 82, 126 — proton or neutron counts where nuclei bind extra tightly, the hint that shells wait in the deep book.' },
    ] },
    { kind: 'para', text: "Four formula cards below are the whole lesson's armor. Each card is one door's register, and each note is the walk that earns it. If you can rebuild the box floor from the first card, and the 8.807105 from the third, you own the map — everything else is reading the question carefully." },
    { kind: 'formula', name: 'The box ladder (door one)', latex: 'E_n = \\frac{n^2 h^2}{8 m L^2}, \\qquad E_1 = 0.376030\\ \\text{eV} \\ (m = m_e,\\ L = 1\\ \\text{nm})', note: 'Electron, one nanometer: E₂ = 4E₁ = 1.504121 eV, E₃ = 9E₁ = 3.384271 eV; the 1→2 jump costs 1.128090 eV and emits at 1099.06 nm — infrared, honestly named.' },
    { kind: 'formula', name: 'The atomic door coins (door two)', latex: '\\alpha = 7.2973525693 \\times 10^{-3}, \\quad \\frac{1}{\\alpha} = 137.035999084, \\quad \\mu_B = 5.788382 \\times 10^{-5}\\ \\text{eV/T}', note: "The 21 cm register rides the same photon law: ν = 1.42040575177 × 10⁹ Hz gives λ = 21.106114 cm and E = 5.874326e-6 eV — hydrogen's radio voice, about 3.2 × 10⁵ times cheaper than Balmer-alpha's 1.888650 eV." },
    { kind: 'formula', name: 'The liquid-drop walk (door three)', latex: '\\frac{B}{A} = a_v - \\frac{a_s}{A^{1/3}} - \\frac{a_c Z (Z-1)}{A^{4/3}} - a_a \\frac{(A - 2Z)^2}{A^2}', note: 'Krane coins: a_v 15.5, a_s 16.8, a_c 0.72, a_a 23.0 MeV. The Fe 56 walk: 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105, beside the measured 8.7904 — the 0.0167 gap named.' },
    { kind: 'formula', name: 'The band-gap ladder (door four)', latex: 'E_g(\\text{Si}) = 1.12\\ \\text{eV}, \\quad E_g(\\text{Ge}) = 0.72\\ \\text{eV}, \\quad kT(300\\ \\text{K}) = 0.025852\\ \\text{eV}', note: 'The exam rounds to 1.1 and 0.7 — name them as roundings. Room heat sits about 43 times below the Si gap; n_i(Si) = 1.0e10 per cm³; V_T = 25.852 mV, the register priced twice.' },
    { kind: 'equation', latex: '\\frac{B}{A} = 15.5 - 4.391167 - 2.184381 - 0.117347 = 8.807105', note: "The one-line ledger of door three: the volume bonus minus the three taxes, landing beside the measured 8.7904 with the 0.0167 gap named. The deep map's honest bookkeeping, in a single line." },
    { kind: 'para', text: "One last framing before the drill. This lesson taught a reading skill, not a new machine: how to stand at a junction and price each road with one honest number. The quiz below checks the reading; the exercises check the arithmetic. Both use only the registers on the door cards — so if an exercise ever feels like a stranger, walk back to its door card before computing." },
    { kind: 'quiz', title: 'Check your grip on the deep map', items: [
      {
        q: 'The particle in a box register — E₁ = 0.376030 eV for an electron at L = 1 nm — is the taste register of which door?',
        options: [
          'the atomic-physics door, which owns the spectra fine print',
          'the nuclear-physics door, which owns the liquid drop',
          'the solid-state door, which owns the bands',
          "the quantum-mechanics door — the box is the formalism's cleanest ladder, E_n = n²h²/(8mL²)",
          "none of them: the box belongs to lesson 8.1's duality ledger alone",
        ],
        answer: 3,
        explain: "The box is the quantum-mechanics door's register: a particle confined between walls, allowed energies E_n = n²h²/(8mL²), computed fresh at E₁ = 0.376030 eV. The spectra door prices lines with α and μ_B; the nuclear door walks the liquid drop; the solid-state door prices gaps. And the box is the map's one NEW computation, not a re-read of the duality ledger — that is exactly why the derivation walks every digit.",
      },
      {
        q: "Hydrogen's 21 cm line broadcasts at ν = 1.42040575177 × 10⁹ Hz. The photon it releases costs...",
        options: [
          '5.874326 × 10⁻⁶ eV — the radio face of the same photon register',
          '1.888650 eV, the Balmer-alpha price',
          '13.605693 eV, the hydrogen ground state',
          '0.376030 eV, the box floor',
          '10.198585 eV, the Lyman-alpha price',
        ],
        answer: 0,
        explain: "E = hν = 5.874326 × 10⁻⁶ eV, and λ = c/ν = 21.106114 cm — the line is named after its own size. The 1.888650 eV row is Balmer-alpha, the visible voice; 13.605693 eV is the atom's ground-state binding; 0.376030 eV is the box floor from door one; 10.198585 eV is Lyman-alpha. Four real registers, one wrong room each — the map's whole discipline is keeping registers in their own doors.",
      },
      {
        q: 'In the liquid-drop walk for Fe 56, the Coulomb term — 0.72 × 26 × 25 divided by 56 to the four-thirds power — lands on...',
        options: [
          '4.391167, the surface term',
          '0.117347, the asymmetry term',
          '2.184381 — the walk form is 468 divided by 214.248',
          '8.807105, the final B/A',
          '15.5, the volume coefficient',
        ],
        answer: 2,
        explain: "The numerator 0.72 × 26 × 25 = 468; the divisor 56 to the four-thirds power = 56 × 3.825862 = 214.248; the quotient is 2.184381 MeV per nucleon. The 4.391167 row is the surface term (16.8 divided by the cube root of 56), 0.117347 is the asymmetry nibble 368/3136, 8.807105 is the whole walk's result, and 15.5 is the untouched volume bonus — every wrong option is a different step of the same walk.",
      },
      {
        q: 'The liquid-drop walk for Fe 56 gives B/A = 8.807105, while the measured curve says 8.7904. The honest reading is...',
        options: [
          'the model sits 0.0167 high — four smooth terms missing pairing and shells, and the gap is named, not hidden',
          'the measurement must be wrong, since a model this tidy cannot miss',
          'the four coefficients should be nudged until the gap closes exactly',
          'the gap proves the liquid-drop model is useless',
          'the walk is invalid for iron and should only be run on light nuclei',
        ],
        answer: 0,
        explain: "A four-term model prices averages: no pairing correction, no shell structure, no deformation — so it lands 0.0167 above the measured 8.7904, and the deep book closes most of that gap. Tuning the coefficients to erase the gap is flattery, not physics. The model is far from useless — it explains the binding curve's whole shape — and it runs fine on iron; the gap is simply its honesty, quoted wherever the walk is quoted.",
      },
      {
        q: "Which line names the solid-state door's taste register exactly?",
        options: [
          'Si 2.72 eV against Ge 1.12 eV, with n_i = 1.0e10 per cm³',
          'Si 1.12 eV against Ge 0.72 eV, beside kT(300 K) = 0.025852 eV — the register ch.7 priced twice',
          'Ge 1.12 eV against Si 0.72 eV, with V_T = 2.5852 mV',
          'Si 0.72 eV against Ge 1.12 eV, beside kT = 0.25852 eV',
          'Si 1.12 eV alone, since germanium has no gap',
        ],
        answer: 1,
        explain: "The ladder is Si 1.12 eV and Ge 0.72 eV (papers round to 1.1 and 0.7), with the thermal penny kT(300 K) = 0.025852 eV — the same register ch.7 priced as V_T = 25.852 mV. The other lines swap the gaps, inflate V_T a thousandfold, or invent a gapless germanium — germanium leaks, it does not vanish, and that leak is exactly why its lower gap matters.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises on the deep map', sets: [
      { level: 'L1', questions: [
        {
          q: "In your own words: what does this lesson's map own, and what does each door own? Name the four doors, and say what a taste register is for.",
          solution: [
            "Sol. The map's contract is a promise about ground floors: the survey prices one honest register per door and names what it did not price.",
            "Take the four doors: quantum-mechanics, atomic-physics, nuclear-physics and solid-state-physics — the library's own next books, named as books.",
            "Now, the deep water: the formalism, the fine print, the shells, the bands — each door keeps its own deep room, and no two overlap.",
            "So, the map owns the junction and the four ground floors; the doors own the deep rooms behind them.",
            "Hence a taste register is a sample, not a syllabus: one worked number per door, small enough to check, big enough to trust before you commit to a room.",
          ],
          answer: "The map owns the junction plus one priced ground floor per door; each of the four doors (quantum mechanics, atomic physics, nuclear physics, solid-state physics) owns its own deep water; a taste register is one worked number per door that lets you feel the floor.",
        },
        {
          q: "Name the one NEW computed register this lesson adds, and list the registers it re-reads from the already-shipped chapters.",
          solution: [
            "Sol. The new computation is the box: E₁ = h²/(8 m_e L²) at L = 1 nm, walked from the CODATA constants in the derivation.",
            "Take the ladder it prices: E₁ = 0.376030 eV, E₂ = 4E₁ = 1.504121 eV, E₃ = 9E₁ = 3.384271 eV, and the 1→2 photon at 1099.06 nm.",
            "Now, the re-reads: the 21 cm register (ν = 1.42040575177 × 10⁹ Hz, λ = 21.106114 cm, E = 5.874326 × 10⁻⁶ eV), the liquid-drop walk (B/A = 8.807105 vs 8.7904), and the gap ladder (Si 1.12, Ge 0.72, kT = 0.025852 eV) — all already-shipped numbers re-read at the doors.",
            "So, the box is the one register computed fresh; everything else on the door cards is an honest re-read.",
            "Hence quote the box as the new register and the door cards as re-reads, exactly as the map's honesty law asks.",
          ],
          answer: "New: the box ladder (0.376030 / 1.504121 / 3.384271 eV, photon 1099.06 nm). Re-read: the 21 cm register, the liquid-drop walk, the gap ladder and kT(300 K).",
        },
      ] },
      { level: 'L2', questions: [
        {
          q: "The box: an electron sits between walls one nanometer apart. Compute E₁ from h, m_e and L, and quote the register to six decimal places.",
          solution: [
            "Sol. The floor price is E₁ = h²/(8 m_e L²), with h = 6.62607015 × 10⁻³⁴ J·s, m_e = 9.1093837015 × 10⁻³¹ kg and L = 1 nm = 10⁻⁹ m.",
            "Take the walk's two pieces: h² = 4.39048056 × 10⁻⁶⁷ and the denominator 8 m_e L² = 7.28750696 × 10⁻⁴⁸.",
            "Now, divide to joules: E₁ = 4.39048056 × 10⁻⁶⁷ / 7.28750696 × 10⁻⁴⁸ = 6.024667 × 10⁻²⁰ J.",
            "So, change the coin: divide by e = 1.602176634 × 10⁻¹⁹ to get E₁ = 0.376030 eV (the engine's fuller run: 0.37603016261673744).",
            "Hence the box floor reads E₁ = 0.376030 eV at L = 1 nm — the confinement register, quoted to six decimals.",
          ],
          answer: "E₁ = h²/(8 m_e L²) = 6.024667 × 10⁻²⁰ J = 0.376030 eV.",
          figures: [{ caption: "The box ladder at one nanometer as mini bars: the floor at 0.376030 eV and the level-two bar at 1.504121 eV, exactly four times taller — the dashed tie marks the × 4 that the n² law forces.", svg: m8CfigS1 }],
        },
        {
          q: "Use the n² law to show that E₂ = 4E₁, then compute E₂ and E₃ for the 1 nm box, and state the two gaps between the first three levels.",
          solution: [
            "Sol. The box ladder is E_n = n²E₁ — every level rides the square of its label, so E₂ = 4E₁ and E₃ = 9E₁ fall straight out of the law.",
            "Take level two: E₂ = 4 × 0.376030 = 1.504121 eV (the engine's full run: 1.5041206504669498).",
            "Now, level three: E₃ = 9 × 0.376030 = 3.384271 eV.",
            "Check the gaps: from level 1 to 2 the hop costs 3E₁ = 1.128090 eV; from 2 to 3 it costs 5E₁ = 1.880151 eV — the rungs spread as you climb.",
            "Hence E₂ = 1.504121 eV and E₃ = 3.384271 eV, with gaps 1.128090 and 1.880151 eV — the n² fingerprint, priced.",
          ],
          answer: "E₂ = 4E₁ = 1.504121 eV; E₃ = 9E₁ = 3.384271 eV; the gaps run 1.128090 eV (1→2) and 1.880151 eV (2→3).",
        },
        {
          q: "exam-style (JEE Main pattern): an electron in a 1 nm box drops from the n = 2 level to the n = 1 level. Compute the photon's energy and its wavelength, and name the band honestly.",
          solution: [
            "Sol. The hop's price is the gap: ΔE = E₂ − E₁ = 4E₁ − E₁ = 3E₁.",
            "Take the number: ΔE = 3 × 0.376030 = 1.128090 eV (the engine's full run: 1.1280904878502123).",
            "Now, the wavelength: λ = hc/ΔE = 1239.841984/1.128090 = 1099.06 nm.",
            "Check the band: 1099.06 nm sits far past the red edge of vision at 700 nm — the photon is infrared, and no visible line exists for this box.",
            "Hence ΔE = 1.128090 eV and λ = 1099.06 nm, in the infrared — say the band honestly, exactly as the register names it.",
          ],
          answer: "ΔE = 3E₁ = 1.128090 eV; λ = 1099.06 nm — infrared; a 1 nm box emits no visible line.",
        },
      ] },
      { level: 'L3', questions: [
        {
          q: "exam-style (NEET pattern): state the Bohr magneton in J/T and in eV/T, and compute the Zeeman shift of a g = 1 level at B = 1 tesla. Then say what doubling the field does.",
          solution: [
            "Sol. The coin: μ_B = 9.2740100783 × 10⁻²⁴ J/T, which in electron-volts per tesla is 5.788382 × 10⁻⁵ eV/T — the atomic door's spin coin.",
            "Take the shift law: a level with g-factor g in field B moves by ΔE = g μ_B B.",
            "Now, at g = 1 and B = 1 tesla: ΔE = 1 × 5.788382 × 10⁻⁵ × 1 = 5.788382 × 10⁻⁵ eV.",
            "Check the scaling: the shift is linear in B, so doubling the field to 2 tesla doubles it to 1.1576764 × 10⁻⁴ eV.",
            "So, the shift is hair-thin — about 3 × 10⁻⁵ of the 1.888650 eV Balmer-alpha line — but spectrometers see it and papers price it.",
            "Hence μ_B = 9.2740100783 × 10⁻²⁴ J/T = 5.788382 × 10⁻⁵ eV/T, and the g = 1 shift at 1 T is 5.788382 × 10⁻⁵ eV.",
          ],
          answer: "μ_B = 9.2740100783 × 10⁻²⁴ J/T = 5.788382 × 10⁻⁵ eV/T; ΔE = g μ_B B = 5.788382 × 10⁻⁵ eV at 1 T; doubling B doubles the shift.",
        },
        {
          q: "Hydrogen's 21 cm line broadcasts at ν = 1.42040575177 × 10⁹ Hz. Compute the wavelength in centimeters, and name the register the galaxy's census rides.",
          solution: [
            "Sol. The wavelength rides c: λ = c/ν, the same division the photon register has used all book.",
            "Take the numbers: λ = 2.99792458 × 10⁸ / 1.42040575177 × 10⁹ = 0.21106114054130082 m.",
            "Now, convert to centimeters: × 100 gives 21.106114 cm — the pinned register.",
            "Check the name: 21 centimeters is microwave radio, the line's own name and the census line astronomers ride to map the Milky Way.",
            "Hence λ = 21.106114 cm — hydrogen's radio register, earned by one division.",
          ],
          answer: "λ = c/ν = 21.106114 cm — hydrogen's radio voice, the galaxy's census line.",
          figures: [{ caption: "The 21 cm photon as a mini wave: one long lazy oscillation along the zero line, carrying λ = 21.106114 cm and a price of 5.874326 × 10⁻⁶ eV — the radio register the division lands on.", svg: m8CfigS2 }],
        },
        {
          q: "Price the 21 cm photon in eV and compare it with the Balmer-alpha photon at 1.888650 eV: how many times cheaper is the radio voice?",
          solution: [
            "Sol. The photon price is E = hν, the same register door two just walked.",
            "Take the joule run: E = 6.62607015 × 10⁻³⁴ × 1.42040575177 × 10⁹ = 9.41170815 × 10⁻²⁵ J.",
            "Now, change the coin: divide by e = 1.602176634 × 10⁻¹⁹ to get E = 5.874326 × 10⁻⁶ eV.",
            "Check the comparison: 1.888650 / 5.874326 × 10⁻⁶ = 321509 — about 3.2 × 10⁵ times cheaper.",
            "So, the same hydrogen speaks visible light at 1.888650 eV and radio at 5.874326 × 10⁻⁶ eV — one register, two rooms.",
            "Hence the 21 cm photon costs 5.874326 × 10⁻⁶ eV, and the radio voice is about 3.2 × 10⁵ times cheaper than the visible one.",
          ],
          answer: "E = hν = 9.41170815 × 10⁻²⁵ J = 5.874326 × 10⁻⁶ eV; the Balmer-alpha photon is about 3.2 × 10⁵ times more expensive.",
        },
      ] },
      { level: 'L4', questions: [
        {
          q: "Walk the surface term of the liquid drop for Fe 56: compute the cube root of 56, then the surface term 16.8 divided by it.",
          solution: [
            "Sol. The surface term prices the drop's skin: a_s = 16.8 MeV divided by the cube root of A.",
            "Take the size knob: the cube root of 56 is 3.825862365544778.",
            "Now, divide: 16.8 / 3.825862365544778 = 4.391167 MeV per nucleon.",
            "So, the skin tax is 4.391167 — the first bite out of the volume bonus of 15.5.",
            "Hence the surface term reads 4.391167 MeV, earned by one cube root and one division.",
          ],
          answer: "The cube root of 56 = 3.825862365544778; surface term = 16.8/3.825862... = 4.391167 MeV.",
        },
        {
          q: "Walk the Coulomb term for Fe 56 (Z = 26): show that the numerator is exactly 468, then divide by 56 to the four-thirds power.",
          solution: [
            "Sol. The Coulomb term prices proton-proton repulsion: a_c × Z × (Z − 1) divided by A to the four-thirds power.",
            "Take the numerator: 0.72 × 26 × 25 = 468 exactly — 26 protons, each repelled by the other 25.",
            "Now, the divisor: 56 to the four-thirds power equals 56 × the cube root of 56 = 56 × 3.825862 = 214.248.",
            "So, the term is 468 / 214.248 = 2.184381 MeV per nucleon — the electric tax, the second bite out of 15.5.",
            "Hence the Coulomb term reads 2.184381 MeV, with the walk form 468/214.248 worth remembering.",
          ],
          answer: "Numerator 0.72 × 26 × 25 = 468; divisor 56 × 3.825862 = 214.248; Coulomb term = 2.184381 MeV.",
        },
        {
          q: "exam-style (JEE Main pattern): complete the liquid-drop walk for Fe 56 — add the asymmetry term and assemble B/A from the volume coefficient — and compare the model with the measured 8.7904. Name the gap.",
          solution: [
            "Sol. The walk: B/A = a_v − surface − Coulomb − asymmetry, with the first two bites already priced at 4.391167 and 2.184381.",
            "Take the asymmetry term: a_a (A − 2Z)²/A² = 23 × (56 − 52)²/56² = 368/3136 = 0.117347 — the mixing tax, small because iron is nearly balanced.",
            "Now, assemble: B/A = 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 MeV per nucleon.",
            "Check against the measurement: the measured curve says 8.7904, so the model sits 8.807105 − 8.7904 = 0.0167 high.",
            "So, the honest read: a four-term model with no pairing and no shells, its gap named — never tuned away.",
            "Hence B/A = 8.807105 against the measured 8.7904; the honest gap is 0.0167.",
          ],
          answer: "B/A = 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 MeV; measured 8.7904 MeV; the model's honest gap is 0.0167.",
          figures: [{ caption: "The model beside the measurement as mini bars: the liquid-drop walk at 8.807105 and the measured iron 56 curve at 8.7904 — nearly the same height, with the honest gap of 0.0167 named below.", svg: m8CfigS3 }],
        },
      ] },
      { level: 'L5', questions: [
        {
          q: "exam-style (NEET pattern): recite the magic-number census and say what it hints at. Then re-anchor the nuclear radius law at A = 27 and give the radius exactly.",
          solution: [
            "Sol. The census: 2, 8, 20, 28, 50, 82, 126 — seven counts, seven stability peaks.",
            "Take the hint: nuclei with these proton or neutron counts bind extra tightly — shells closing, the nucleus's own octets, a pointer to the deep book.",
            "Now, the radius law: R = 1.2 × the cube root of A, in femtometers.",
            "Check at A = 27: the cube root of 27 is 3 exactly, so R = 1.2 × 3 = 3.6 fm — the EXACT register ch.6 shipped.",
            "Hence the census 2, 8, 20, 28, 50, 82, 126, and R(A = 27) = 3.6 fm exactly — stability hinted, size priced.",
          ],
          answer: "Magic numbers 2, 8, 20, 28, 50, 82, 126; R = 1.2 × the cube root of 27 = 3.6 fm exactly.",
        },
        {
          q: "exam-style (board pattern): quote the band-gap ladder for silicon and germanium, name the exam roundings, and place kT(300 K) on the same ladder. Say why germanium leaks carriers.",
          solution: [
            "Sol. The ladder: Si 1.12 eV and Ge 0.72 eV — ch.7's own register, now owned by the bands deep.",
            "Take the roundings: papers quote 1.1 and 0.7 — name them as roundings, never as the engine values.",
            "Now, the thermal penny: kT(300 K) = 0.025852 eV, which is V_T = 25.852 mV — the register this book priced twice.",
            "Check the separations: 1.12/0.025852 = 43.3 — about 43 times; 0.72/0.025852 = 27.9 — about 28 times.",
            "So, room heat rattles a few carriers across germanium's lower gap, while silicon's taller gap mostly holds — n_i(Si) = 1.0e10 per cm³ is the leak meter.",
            "Hence Si 1.12 (round 1.1), Ge 0.72 (round 0.7), kT = 0.025852 eV — and germanium leaks because its gap gives room heat a shorter climb.",
          ],
          answer: "Si 1.12 eV (exam 1.1), Ge 0.72 eV (exam 0.7); kT(300 K) = 0.025852 eV = 25.852 mV; Ge leaks carriers because its gap is the lower, easier climb.",
        },
      ] },
      { level: 'L6', questions: [
        {
          q: "Derive the box ladder from standing waves: start from the de Broglie wave fitting the box, apply p = h/λ, and arrive at E_n = n²h²/(8mL²). Verify the floor at L = 1 nm.",
          solution: [
            "Sol. A confined wave must fit the box: the walls hold a whole number of half-wavelengths, so λ = 2L/n for the n-th standing wave.",
            "Take the momentum: the de Broglie relation prices it as p = h/λ = nh/2L.",
            "Now, the energy: the walls do no work, so the energy is all kinetic, E = p²/2m = (nh/2L)²/2m = n²h²/(8mL²) — the ladder with the n² law built in.",
            "Check the floor: at n = 1, L = 1 nm, E₁ = (6.62607015 × 10⁻³⁴)²/(8 × 9.1093837015 × 10⁻³¹ × (10⁻⁹)²) = 6.024667 × 10⁻²⁰ J = 0.376030 eV.",
            "So, the ladder is confinement priced: squeeze L and every level rises as 1/L² — four times tighter means sixteen times dearer.",
            "Hence E_n = n²h²/(8mL²) with E₁ = 0.376030 eV at L = 1 nm — the derivation behind the door one register.",
          ],
          answer: "λ = 2L/n → p = nh/2L → E = p²/2m = n²h²/(8mL²); at L = 1 nm the floor verifies at 0.376030 eV.",
        },
        {
          q: "The honesty question: the liquid-drop walk for Fe 56 lands at B/A = 8.807105, but the measured curve says 8.7904. Explain, term by term, why the model misses by 0.0167 and what the deep book adds.",
          solution: [
            "Sol. Each term of the walk is a law of averages, and nuclei are individuals — the gap is the difference between the two.",
            "Take the volume term: 15.5 prices a perfectly uniform interior, but nuclear saturation is only approximately uniform.",
            "Now, the surface term: the cube-root law treats the skin as smooth, while real surfaces are lumpy and diffuse.",
            "Check the Coulomb term: it prices the charge as a uniform ball, but real charge clusters, deforms, and drips toward the surface.",
            "So, the asymmetry term averages the neutron-proton balance — and the walk prices NO pairing and NO shell structure at all, the two effects the magic numbers hint at.",
            "Hence the 0.0167 gap is the named price of four smooth terms; the deep book adds pairing, shells and deformation, closing most of the gap without flattery.",
          ],
          answer: "The four smooth terms miss pairing and shell corrections (and smooth-average the skin, charge and balance); the 0.0167 gap is named honestly, and the deep nuclear book prices the missing fine structure.",
        },
      ] },
    ] },
  ],
}
export { lessonMod8C }
