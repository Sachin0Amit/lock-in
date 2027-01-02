
// ===================== SEAT B — lesson 5.2 =====================

/* ==================================================================
 * seat B — lesson 5.2 'Functional Dependencies and Closure'
 * Database Management Systems ch.5 'Normalization'
 * (EXAM-GAP LANE RUN 38, job 3-b)
 *
 * Every number is recomputed by docs/research/dbms-ch05-wip/v-db5B.ts
 * (52 checks; the bulk closure walks, the 8191-subset lattice census,
 * the 720-order permutation study, the minimal-cover craft, the
 * seasonal probe, the format floors). STUDY-NEVER-REPRODUCE: every
 * figure, callout, quiz item and exercise below is OUR OWN; the SKS 7e
 * closure machinery and Armstrong's 1974 axiomatization are absorbed,
 * not copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9,
 * cs-db-ugcnet-u4).
 * ================================================================== */

const c5B = {
  ink: '#1e293b',
  mid: '#64748b',
  slate: '#334155',
  sep: '#94a3b8',
  panel: '#e2e8f0',
  teal: '#059669',
  blue: '#2563eb',
  violet: '#7c3aed',
  amber: '#d97706',
  red: '#dc2626',
  white: '#ffffff',
}
const f5B = 'ui-sans-serif, system-ui, sans-serif'
const r5B = (v: number): number => Math.round(v * 10) / 10

const db5BTxt = (
  x: number, y: number, s: string,
  size = 11.5, color = c5B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c5B.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5B(x)}" y="${r5B(y)}" font-family="${f5B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db5BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5B.ink, w = 2, dash = '',
): string =>
  `<line x1="${r5B(x1)}" y1="${r5B(y1)}" x2="${r5B(x2)}" y2="${r5B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r5B(x)}" y="${r5B(y)}" width="${r5B(w)}" height="${r5B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db5BDot = (x: number, y: number, r: number, fill: string): string =>
  `<circle cx="${r5B(x)}" cy="${r5B(y)}" r="${r}" fill="${fill}"/>`

const db5BArrow = (x1: number, y1: number, x2: number, y2: number, color = c5B.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 9, by = y2 - uy * 9
  const px = -uy, py = ux
  return db5BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r5B(x2)},${r5B(y2)} ${r5B(bx + px * 4)},${r5B(by + py * 4)} ${r5B(bx - px * 4)},${r5B(by - py * 4)}" fill="${color}"/>`
}

const db5BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the FD map: 13 attribute nodes in ledger-column order,
   the six rules as labeled arrow rows */
const db5BFig1 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE FD MAP: THIRTEEN ATTRIBUTES, SIX RULES, THREE FAMILIES', 13, c5B.slate, 'middle', '700'))
  const chips = ['slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on']
  const prime = ['slip', 'mid', 'ftitle']
  for (const [i, a] of chips.entries()) {
    const x = 19 + i * 59
    const isPrime = prime.includes(a)
    p.push(db5BRrect(x, 56, 54, 32, 6, isPrime ? c5B.panel : c5B.white, isPrime ? c5B.violet : c5B.sep, isPrime ? 2 : 1.4))
    p.push(db5BTxt(x + 27, 76, a, 11, isPrime ? c5B.violet : c5B.mid, 'middle', isPrime ? '700' : '600'))
  }
  p.push(db5BTxt(400, 106, 'violet outlines mark the PRIME attributes — the two candidate keys live among them', 11, c5B.violet))
  const rows: Array<[string, string, string, string, string]> = [
    ['F1', 'mid', 'mname, mcity', 'the member card', c5B.teal],
    ['F2', 'ftitle', 'fgenre, fminutes', 'the film card', c5B.teal],
    ['F3', 'hall', 'seats, cname', 'the hall card', c5B.teal],
    ['F4', '(mid, ftitle)', 'amount, paid_on, slip', 'the fee identity', c5B.amber],
    ['F5', 'slip', 'mid, ftitle', 'the print serial', c5B.amber],
    ['F6', 'ftitle', 'hall, hour', 'the seasonal rule', c5B.violet],
  ]
  rows.forEach(([id, lhs, rhs, gloss, col], i) => {
    const yL = 136 + i * 30
    p.push(db5BRrect(40, yL - 12, 120, 24, 6, c5B.white, col, 1.8))
    p.push(db5BTxt(100, yL + 4, lhs, 11, col, 'middle', '700'))
    p.push(db5BArrow(168, yL, 400, yL, col, 2.2))
    p.push(db5BTxt(284, yL - 7, id, 11.5, col, 'middle', '700'))
    p.push(db5BTxt(412, yL + 4, rhs, 11.5, c5B.ink, 'start', '600'))
    p.push(db5BTxt(560, yL + 4, gloss, 11.5, c5B.mid, 'start', '600'))
  })
  p.push(db5BTxt(400, 322, 'teal = entity cards (F1, F2, F3) · amber = the fee pair (F4, F5) · violet = the seasonal rule (F6)', 11.5, c5B.mid))
  return db5BSvg(800, 336,
    'The FD map: a strip of the thirteen ledger attributes in column order with prime attributes outlined, and six labeled arrow rows, one per rule, from each left-hand side to its right-hand attributes', p)
}

/* Fig 2 — the closure walkways: three rails with pinned pass sizes */
const db5BFig2 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE CLOSURE WALKWAYS: THREE RAILS, EVERY PASS SIZED', 13, c5B.slate, 'middle', '700'))
  const rail = (yL: number, label: string, stations: Array<[number, string, boolean]>, ann: Array<[number, number, string, string]>) => {
    p.push(db5BTxt(50, yL - 26, label, 11.5, c5B.slate, 'start', '700'))
    p.push(db5BLine(90, yL, 720, yL, c5B.sep, 2))
    for (const [x, size, hot] of stations) {
      p.push(db5BDot(x, yL, 5, hot ? c5B.teal : c5B.ink))
      p.push(db5BTxt(x, yL - 12, size, 12, hot ? c5B.teal : c5B.ink, 'middle', '700'))
    }
    for (const [x, y, t, col] of ann) p.push(db5BTxt(x, y, t, 11, col))
  }
  rail(108, 'mid+ — the member card', [[140, '1', false], [400, '3', false], [640, '3', false]], [
    [400, 126, 'pass 1 · F1 fires — +mname, mcity', c5B.mid],
    [640, 142, 'pass 2 · nothing — converged', c5B.mid],
  ])
  rail(200, 'ftitle+ — the film card', [[140, '1', false], [300, '5', false], [480, '7', false], [660, '7', false]], [
    [300, 218, 'pass 1 · F2, F6 fire — +2 +2', c5B.mid],
    [480, 234, 'pass 2 · F3 fires — +seats, cname', c5B.mid],
    [660, 234, 'pass 3 · nothing — 7', c5B.mid],
  ])
  rail(292, '(mid, ftitle)+ — the fee identity', [[140, '2', false], [300, '11', false], [480, '13 = ALL', true], [660, '13', true]], [
    [300, 310, 'pass 1 · F1, F2, F4, F6 — +9', c5B.mid],
    [480, 326, 'pass 2 · F3 — 13 = ALL', c5B.teal],
    [660, 326, 'pass 3 · nothing', c5B.mid],
  ])
  p.push(db5BTxt(400, 340, 'the bulk census is order-free; the textbook sweep reshuffles pass boundaries across 720 orders — the closures never move', 11, c5B.mid))
  return db5BSvg(800, 352,
    'Three closure walkway rails with pass-by-pass sizes: mid plus growing 1 to 3, ftitle plus growing 1 to 5 to 7, and the pair mid ftitle growing 2 to 11 to 13, the last station marked ALL', p)
}

/* Fig 3 — the lattice key census */
const db5BFig3 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE KEY CENSUS BY LATTICE: 8191 SUBSETS WALKED, EXACTLY 2 KEYS', 13, c5B.slate, 'middle', '700'))
  /* edges first (under the boxes) */
  p.push(db5BLine(386, 366, 160, 325, c5B.sep, 1.6))
  p.push(db5BLine(390, 360, 355, 325, c5B.sep, 1.6))
  p.push(db5BLine(410, 360, 530, 325, c5B.sep, 1.6))
  p.push(db5BLine(413, 365, 700, 325, c5B.sep, 1.6))
  p.push(db5BLine(360, 283, 420, 233, c5B.sep, 1.6))
  p.push(db5BLine(530, 283, 460, 233, c5B.sep, 1.6))
  p.push(db5BLine(700, 283, 685, 233, c5B.sep, 1.6))
  p.push(db5BLine(440, 193, 440, 138, c5B.sep, 1.6))
  p.push(db5BLine(170, 283, 363, 138, c5B.teal, 2, '5 4'))
  p.push(db5BTxt(268, 347, '+slip', 11, c5B.mid))
  p.push(db5BTxt(368, 344, '+mid', 11, c5B.mid))
  p.push(db5BTxt(468, 347, '+ftitle', 11, c5B.mid))
  p.push(db5BTxt(560, 344, '+hall', 11, c5B.mid))
  p.push(db5BTxt(390, 258, '+ftitle', 11, c5B.mid))
  p.push(db5BTxt(496, 258, '+mid', 11, c5B.mid))
  p.push(db5BTxt(695, 258, '+mid', 11, c5B.mid))
  p.push(db5BTxt(240, 210, 'slip+ = 13', 11, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(240, 226, 'the F5 chain never stops', 11, c5B.teal))
  p.push(db5BTxt(470, 168, 'F4 imports slip — F5 closes the loop', 11, c5B.mid, 'start'))
  /* the ALL box */
  p.push(db5BRrect(350, 96, 180, 40, 8, c5B.white, c5B.teal, 2.4))
  p.push(db5BTxt(440, 112, 'ALL 13 ATTRS', 12.5, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(440, 128, 'closure = everything', 11, c5B.mid))
  /* level 2 */
  p.push(db5BRrect(350, 193, 180, 40, 8, c5B.white, c5B.teal, 2.6))
  p.push(db5BTxt(440, 209, '{mid, ftitle}', 12, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(440, 225, 'KEY · closure 13', 11, c5B.teal, 'middle', '700'))
  p.push(db5BRrect(610, 193, 160, 40, 8, c5B.white, c5B.sep, 1.6))
  p.push(db5BTxt(690, 209, '{mid, hall}', 11.5, c5B.ink, 'middle', '600'))
  p.push(db5BTxt(690, 225, 'closure 6 · fails', 11, c5B.red, 'middle', '600'))
  /* level 1 */
  p.push(db5BRrect(100, 283, 140, 40, 8, c5B.white, c5B.teal, 2.6))
  p.push(db5BTxt(170, 299, '{slip}', 12, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(170, 315, 'KEY · closure 13', 11, c5B.teal, 'middle', '700'))
  p.push(db5BRrect(300, 283, 120, 40, 8, c5B.white, c5B.sep, 1.6))
  p.push(db5BTxt(360, 299, '{mid}', 11.5, c5B.ink, 'middle', '600'))
  p.push(db5BTxt(360, 315, 'closure 3 · fails', 11, c5B.red, 'middle', '600'))
  p.push(db5BRrect(470, 283, 130, 40, 8, c5B.white, c5B.sep, 1.6))
  p.push(db5BTxt(535, 299, '{ftitle}', 11.5, c5B.ink, 'middle', '600'))
  p.push(db5BTxt(535, 315, 'closure 7 · fails', 11, c5B.red, 'middle', '600'))
  p.push(db5BRrect(650, 283, 110, 40, 8, c5B.white, c5B.sep, 1.6))
  p.push(db5BTxt(705, 299, '{hall}', 11.5, c5B.ink, 'middle', '600'))
  p.push(db5BTxt(705, 315, 'closure 3 · fails', 11, c5B.red, 'middle', '600'))
  /* the empty set */
  p.push(`<circle cx="400" cy="372" r="16" fill="${c5B.white}" stroke="${c5B.sep}" stroke-width="2"/>`)
  p.push(db5BTxt(400, 377, '{ }', 12, c5B.ink, 'middle', '700'))
  p.push(db5BTxt(450, 377, 'the empty set — closure 0', 11, c5B.mid, 'start'))
  p.push(db5BTxt(620, 360, '+9 more singletons — all closure 1, all fail', 11, c5B.mid))
  p.push(db5BTxt(400, 406, 'exactly two MINIMAL sets reach all 13 — the print serial {slip} and the fee identity {mid, ftitle}', 11.5, c5B.slate, 'middle', '700'))
  return db5BSvg(800, 420,
    'The subset lattice at its informative corner: the empty set at the base, singletons slip mid ftitle and hall with their closure sizes and failures, the pair mid ftitle boxed as the second key, mid hall a dead end at 6, and the ALL 13 box at the top', p)
}

/* Fig 4 — the seasonal probe panel */
const db5BFig4 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE SEASONAL PROBE: DROP F6, LET slip CARRY hall AND hour', 13, c5B.slate, 'middle', '700'))
  p.push(db5BRrect(30, 50, 340, 240, 10, c5B.panel, c5B.slate, 2.2))
  p.push(db5BRrect(430, 50, 340, 240, 10, c5B.white, c5B.violet, 2.4))
  p.push(db5BTxt(200, 74, 'WITH F6 — the ledger ships it', 12, c5B.slate, 'middle', '700'))
  p.push(db5BTxt(600, 74, 'WITHOUT F6 — slip → hall, hour', 12, c5B.violet, 'middle', '700'))
  const left = [
    [100, 'ftitle+ = 7 — the film card carries'],
    [118, 'hall, hour, seats, cname'],
    [142, 'slip+ walk: 1 → 3 → 11 → 13'],
    [160, 'pair+ walk: 2 → 11 → 13 = ALL'],
    [186, 'candidate keys: {slip}, {mid, ftitle}'],
    [204, 'partials: 3 FDs / 6 non-prime cols'],
  ] as Array<[number, string]>
  for (const [y, t] of left) p.push(db5BTxt(48, y, t, 11, c5B.slate, 'start', '600'))
  const right = [
    [100, 'ftitle+ = 3 — the film card keeps'],
    [118, 'only fgenre, fminutes'],
    [142, 'slip+ walk: 1 → 5 → 13'],
    [160, 'pair+ walk: 2 → 9 → 11 → 13'],
    [186, 'candidate keys HOLD: the same two'],
    [204, 'partials: 2 FDs / 4 non-prime cols'],
  ] as Array<[number, string]>
  for (const [y, t] of right) p.push(db5BTxt(448, y, t, 11, c5B.violet, 'start', '600'))
  p.push(db5BArrow(374, 170, 426, 170, c5B.amber, 2.4))
  p.push(db5BTxt(400, 146, 'F6', 11, c5B.amber, 'middle', '700'))
  p.push(db5BTxt(400, 162, 'dies', 11, c5B.amber, 'middle', '700'))
  p.push(db5BTxt(400, 310, 'the key census holds; the closures move — the FD set is the schema\u2019s argument', 11.5, c5B.slate, 'middle', '700'))
  return db5BSvg(800, 326,
    'The seasonal probe panel: the shipped world with ftitle plus at 7, slip plus walking 1 3 11 13 and two keys beside the no-season world with ftitle plus dropped to 3, slip plus walking 1 5 13 and the same two keys', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol Fig 1 — the slip+ walk rail */
const db5BSol1 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(50, 40, 'slip+ — the full walk, sized at every pass', 11.5, c5B.slate, 'start', '700'))
  p.push(db5BLine(90, 78, 740, 78, c5B.sep, 2))
  p.push(db5BDot(120, 78, 5, c5B.ink))
  p.push(db5BTxt(120, 66, '1', 12, c5B.ink, 'middle', '700'))
  p.push(db5BDot(300, 78, 5, c5B.ink))
  p.push(db5BTxt(300, 66, '3', 12, c5B.ink, 'middle', '700'))
  p.push(db5BDot(480, 78, 5, c5B.ink))
  p.push(db5BTxt(480, 66, '11', 12, c5B.ink, 'middle', '700'))
  p.push(db5BDot(660, 78, 5, c5B.teal))
  p.push(db5BTxt(660, 66, '13', 12, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(300, 104, 'pass 1 · F5 → +mid, ftitle', 11, c5B.mid))
  p.push(db5BTxt(486, 104, 'pass 2 · F1, F2, F4, F6 → +8', 11, c5B.mid))
  p.push(db5BTxt(486, 136, 'the two cards, the fee, the seasonal pair', 11, c5B.mid))
  p.push(db5BTxt(660, 120, 'pass 3 · F3 → +seats, cname — ALL', 11, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(400, 158, 'the serial bridges member, film, fee and screening — one attribute keys the whole ledger', 11, c5B.mid))
  return db5BSvg(800, 172,
    'The slip plus walk rail with four stations sized 1, 3, 11 and 13, each pass annotated with the rules that fired, ending at ALL in teal', p)
}

/* Sol Fig 2 — the extraneous-attribute test panel */
const db5BSol2 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE EXTRANEOUS TEST: CAN ANY LHS ATTRIBUTE OF F4 LEAVE?', 13, c5B.slate, 'middle', '700'))
  p.push(db5BRrect(40, 48, 340, 120, 8, c5B.panel, c5B.slate, 2.2))
  p.push(db5BTxt(210, 72, 'probe A — drop mid', 12, c5B.slate, 'middle', '700'))
  p.push(db5BTxt(58, 94, '(ftitle)+ under the rules without F4:', 11, c5B.mid, 'start', '600'))
  p.push(db5BTxt(58, 112, 'the 7-attr film card — no fee facts in it', 11, c5B.mid, 'start', '600'))
  p.push(db5BTxt(58, 132, 'amount, paid_on, slip all absent — mid stays', 11, c5B.red, 'start', '700'))
  p.push(db5BRrect(430, 48, 340, 120, 8, c5B.white, c5B.slate, 2.2))
  p.push(db5BTxt(600, 72, 'probe B — drop ftitle', 12, c5B.slate, 'middle', '700'))
  p.push(db5BTxt(448, 94, '(mid)+ under the rules without F4:', 11, c5B.mid, 'start', '600'))
  p.push(db5BTxt(448, 112, 'the 3-attr member card — no fee facts in it', 11, c5B.mid, 'start', '600'))
  p.push(db5BTxt(448, 132, 'amount, paid_on, slip all absent — ftitle stays', 11, c5B.red, 'start', '700'))
  p.push(db5BTxt(400, 192, 'neither attribute is extraneous — the pair (mid, ftitle) is minimal', 12, c5B.teal, 'middle', '700'))
  return db5BSvg(800, 210,
    'The extraneous attribute test panel: probe A dropping mid finds ftitle plus at 7 attributes without the fee facts, probe B dropping ftitle finds mid plus at 3, and the verdict that neither attribute is extraneous', p)
}

/* Sol Fig 3 — the axiom ladder */
const db5BSol3 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE AXIOM LADDER: THREE RULES, THREE CLUB INSTANCES', 13, c5B.slate, 'middle', '700'))
  p.push(db5BRrect(30, 50, 740, 52, 8, c5B.panel, c5B.teal, 2))
  p.push(db5BTxt(54, 72, 'REFLEXIVITY', 11.5, c5B.teal, 'start', '700'))
  p.push(db5BTxt(54, 92, '(mid, ftitle) → mid — any attribute set determines its own parts', 11.5, c5B.ink, 'start', '600'))
  p.push(db5BRrect(60, 114, 710, 52, 8, c5B.white, c5B.amber, 2))
  p.push(db5BTxt(84, 136, 'AUGMENTATION', 11.5, c5B.amber, 'start', '700'))
  p.push(db5BTxt(84, 156, 'mid → mname stretched by ftitle gives (mid, ftitle) → (mname, ftitle)', 11.5, c5B.ink, 'start', '600'))
  p.push(db5BRrect(90, 178, 680, 52, 8, c5B.panel, c5B.violet, 2))
  p.push(db5BTxt(114, 200, 'TRANSITIVITY', 11.5, c5B.violet, 'start', '700'))
  p.push(db5BTxt(114, 220, 'slip → mid ∘ mid → mname gives slip → mname — the chain that feeds slip+', 11.5, c5B.ink, 'start', '600'))
  p.push(db5BTxt(400, 244, 'sound: no false FD derivable · complete: every implied FD reachable — 89088 implied pairs audited', 11, c5B.mid))
  return db5BSvg(800, 254,
    'The axiom ladder with three rungs, one per Armstrong axiom, each carrying its club instance, and the soundness and completeness note beneath', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb5B: Lesson = {
  id: 'db-functional-dependencies-closure',
  number: '5.2',
  title: 'Functional Dependencies and Closure',
  concepts: [
    'functional dependency', 'Armstrong\u2019s axioms', 'attribute closure',
    'candidate key', 'prime attribute', 'minimal cover',
    'the seasonal rule', 'key census',
  ],
  objectives: [
    'Define a functional dependency and verify or refute one against the ledger\u2019s shipped instance.',
    'Derive new FDs with reflexivity, augmentation and transitivity, plus the derived union and decomposition rules.',
    'Compute any attribute closure X+ pass by pass with pinned intermediate sizes.',
    'Brute-force the subset lattice to certify exactly two candidate keys and the 3/10 prime split.',
    'Re-run the no-season probe and state precisely which censuses move and which hold.',
    'Produce the minimal cover by right-splitting, extraneous tests and redundancy drops.',
  ],
  prerequisites: ['db-anomaly-census', 'db-relational-algebra-proved'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 5.1 priced the symptoms. Seventeen redundant fact-copies sat on one five-row sheet. One update took two tries. One insert arrived nine cells short of a row. One delete erased Nashik. But a price list is not a cure. To cure the ledger we must name the disease — the FORCES that make the clerk copy the same facts again and again. Those forces are functional dependencies: the business rules that pin each attribute to certain others. Think of a rule like a family habit — every dog in the house has exactly one owner, so the owner\u2019s name rides with the dog. This lesson defines the rules formally, lists the club\u2019s six, builds the algebra that derives every consequence, and computes the two objects the whole chapter stands on: attribute closures and the candidate keys.',
    },
    {
      kind: 'para',
      text: 'The arena is the season ledger shipped in 5.1. Five fee slips. Thirteen columns in a fixed order: slip, mid, mname, mcity, ftitle, fgenre, fminutes, hall, hour, seats, cname, amount, paid_on. One row per fee slip. The clerk copies member facts, film facts and hall facts onto the print, so the door desk never needs a second page. Every number this lesson ships is recomputed by its engine — including the lattice walk over all 8191 nonempty attribute subsets. So the two keys, the three prime attributes and the thirteen right-hand slots you are about to meet are certified, not asserted. The plan runs in seven moves: define the dependency, list the six rules, build Armstrong\u2019s axioms, walk the closure algorithm, take the key census by lattice, probe what breaks when a rule dies, and finish the minimal cover.',
    },
    { kind: 'heading', text: 'From Symptoms to Laws' },
    {
      kind: 'para',
      text: 'A functional dependency is a statement about PAIRS of rows — and that is the whole subtlety. Not "every row has a name". Not "mid comes before mname". Instead: whenever two rows agree on the left-hand attributes, they must agree on the right-hand ones. Read it as a law the data must obey, not a summary of one printout. The arrow mid → mname says: the member id determines the member name. There is exactly one name per mid in any legal state of the club — past, present and future. Which rows the table holds today can REFUTE such a law: one contradicting pair kills it. But five rows can never fully PROVE one. Proof lives in the business, not in five rows.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Functional dependency — the formal object',
      text: 'A relation R with attribute sets X and Y satisfies the functional dependency X → Y if and only if every pair of tuples t1, t2 of R that agree on all attributes of X also agree on all attributes of Y — formally, t1[X] = t2[X] implies t1[Y] = t2[Y]. A dependency that holds for EVERY legal instance of the schema is a constraint of the business; one that holds for a single instance by luck is none. Trivial dependencies (Y ⊆ X, as in (mid, ftitle) → mid) hold in every relation whatsoever. In five-year-old words: if two children write the same dog tag on their sheets, the owner\u2019s name beside it must match — always, on every page, in every book the club will ever keep.',
    },
    {
      kind: 'para',
      text: 'Now verify one law against the shipped instance, pair by pair. Five rows give ten candidate pairs; almost all of them disagree on mid and are thereby exempt from the test. Exactly one pair of rows shares a mid: slips 3 and 4, both Cara, m3. The test therefore reduces to a single question — do the two Cara rows agree on mname? Both print Cara. The law mid → mname passes its only live examination. Notice what the instance did NOT check: Ana\u2019s name appears once, Bala\u2019s once, Divya\u2019s once — rows that appear once can never violate the dependency, which is why the m3 repetition is the whole exam.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, mid → mname: the only repeated mid is m3, and slips 3 and 4 agree on Cara — the law survives its one live test.',
        'ftitle → fminutes: Sahib repeats on slips 1 and 5 — 141 and 141; Ravan repeats on slips 2 and 4 — 128 and 128: two live pairs, both agree.',
        'hall → hour: Alpha repeats on slips 1 and 5 — hour 6 and 6; Beta repeats on slips 2 and 4 — hour 8 and 8: the hall\u2019s screening time is stable on this sheet.',
        'ftitle → amount: Sahib repeats — amount 60 on slip 1 but 0 on slip 5 — the pair DISAGREES, so the instance refutes this dependency: fees belong to the member-film pair, not to the film.',
      ],
    },
    {
      kind: 'para',
      text: 'That last refutation is as informative as the verifications. The same film carried a 60 fee from Ana and a 0 fee from Divya, so ftitle → amount is not a law of this club — which is precisely why the fee table\u2019s key is the pair (mid, film) and not film alone, a fact chapter 3 declared and this lesson will re-derive from rules. The general discipline: an instance can kill a candidate law, and repeated agreement EVIDENCES one, but the law\u2019s authority comes from the business. When the clerk\u2019s sheet and the law disagree, it is the sheet that is wrong — a missed-row update, exactly the disease 5.1 priced.',
    },
    {
      kind: 'para',
      text: 'Here is the bridge from symptoms to cure. 5.1 counted seventeen redundant fact-copies on the ledger: two copies of each member\u2019s city, three of each film\u2019s genre, and so on. Each redundant copy exists BECAUSE a law forces it to agree — mcity is copied onto two Cara slips because mid → mcity says the copies must match. It is like writing your address on every party invitation: the copies must match because they are all the one true address. The redundancy census is the shadow cast by the dependency set; learning the dependencies is learning the disease, and the normal forms of 5.3 are the surgery. Nothing in this chapter moves until the six laws below are on the table.',
    },
    { kind: 'heading', text: 'The Six Business Rules' },
    {
      kind: 'para',
      text: 'The club\u2019s dependency set ships as six rules, and they come in three families. Three entity-card rules attach descriptive facts to a single identifier: the member card (F1), the film card (F2), the hall card (F3). Two fee-pair rules encode the fee\u2019s identity and its print artifact: the pair rule (F4) and the serial rule (F5). And one seasonal rule (F6) — the odd one out, an assumption about THIS season\u2019s schedule rather than a permanent fact of membership. The map below lays the thirteen attributes in ledger-column order and draws all six rules as arrows; keep it open while the rest of the lesson walks.',
    },
    { kind: 'figure', caption: 'The FD map: thirteen attribute nodes in ledger-column order, the six rules as labeled arrows. Teal rules build entity cards, amber rules wire the fee to its print, violet is the seasonal assumption. Violet-outlined chips are the prime attributes — where the keys will live.', svg: db5BFig1() },
    {
      kind: 'table',
      caption: 'The six business rules of the season ledger — the club\u2019s minimal cover, 6 FDs carrying 13 right-hand slots.',
      head: ['rule', 'the FD', 'club gloss', 'what it feeds'],
      rows: [
        ['F1', 'mid → mname, mcity', 'the member card: one mid prints one name and one city', 'mid+ = 3 attrs'],
        ['F2', 'ftitle → fgenre, fminutes', 'the film card: one genre and one runtime per title', 'ftitle+ (the first 2)'],
        ['F3', 'hall → seats, cname', 'the hall card: capacity and caretaker live with the hall', 'hall+ = 3 attrs'],
        ['F4', '(mid, ftitle) → amount, paid_on, slip', 'the fee identity: one fee per member-film pair; the slip is 1:1 with it', 'the pair+ → 13'],
        ['F5', 'slip → mid, ftitle', 'the print serial: each slip quotes exactly one fee', 'slip+ → 13'],
        ['F6', 'ftitle → hall, hour', 'THE SEASONAL RULE: one fixed screening per film this season', 'ftitle+ (the jump to 7)'],
      ],
    },
    {
      kind: 'para',
      text: 'Read each rule as a sentence the club\u2019s manager would sign. F1: a member id determines the member\u2019s name and city — names are not unique (two members may share one), so mid, not mname, is the identifier. F2: a title determines genre and runtime — the film card, our ch.5 extension pinning minutes onto the ch.1 films. F3: a hall determines its seat count and its caretaker — one caretaker per hall, the ch.4 N:1 CARES relationship turned into a dependency. F4: the pair (mid, ftitle) determines the amount, the payment date, and the slip number — the fee\u2019s shipped key plus the fact that the door desk prints one slip per fee. F5: the slip determines the pair back — the serial\u2019s whole job is to name one fee. F6: this season, each film screens once, at one hall and one hour, so the title determines the screening.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The seasonal rule is an assumption — hold it loosely',
      text: 'F6 is not a law of cinema; it is the club\u2019s scheduling decision for 2026. The day the club adds a second screening of Sahib in Alpha at hour 8, F6 is FALSE — and, as section 6 shows, the keys\u2019 neighbourhood changes with it. Treat the rule set as the schema\u2019s argument: every conclusion in this chapter is conditional on the six rules as stated. Lesson 5.4 revisits exactly this rule when independent fact sets come apart.',
    },
    {
      kind: 'para',
      text: 'Two structural notes before the algebra. First, the six rules are already a MINIMAL cover — no rule is derivable from the other five, and no left-hand attribute can be dropped; section 7 runs the full census. Second, the six rules carry thirteen right-hand slots in total (2 + 2 + 2 + 3 + 2 + 2), and thirteen is no accident: it is the ledger\u2019s width, because F4 makes slip 1:1 with the fee and F5 hands the pair back — between them the two rules tie every attribute to the pair (mid, ftitle) one way or the other. The closures will make that exact.',
    },
    { kind: 'heading', text: 'Armstrong\u2019s Axioms' },
    {
      kind: 'para',
      text: 'A rule set implies more rules than it lists. From slip → mid and mid → mname, nobody needs new data to conclude slip → mname — the conclusion is FORCED. The craft question is which conclusions are forced and how to reach them without re-auditing rows. Armstrong\u2019s axioms answer with three inference rules — small enough to memorize, strong enough to generate EVERYTHING implied. Think of them as the grammar of the arrow: reflexivity licenses trivial arrows, augmentation lets you carry passengers, transitivity chains hops into journeys.',
    },
    {
      kind: 'derivation',
      title: 'The three axioms, priced on the club as they are stated',
      statement: 'Let X, Y, Z range over attribute sets of the thirteen-column ledger and F over its rule set. Three inference rules generate the full consequence set; two derived rules make the bookkeeping humane. Each step below states the rule formally and prices it on the club.',
      steps: [
        { label: 'reflexivity', formula: 'Y \\subseteq X \\;\\Rightarrow\\; X \\rightarrow Y', explanation: 'any attribute set determines its own parts, in every relation whatsoever. For the club: (mid, ftitle) → mid needs no rule at all — the pair contains the member. Trivial arrows cost nothing and explain why the pair\u2019s closure can never lose mid or ftitle.' },
        { label: 'augmentation', formula: 'X \\rightarrow Y \\;\\Rightarrow\\; XZ \\rightarrow YZ', explanation: 'stretch both sides by the same attributes and the arrow survives. mid → mname stretched by ftitle gives (mid, ftitle) → (mname, ftitle): appending the film to both sides changes nothing about the member fact. Augmentation is how single-card rules apply inside wider rows.' },
        { label: 'transitivity', formula: 'X \\rightarrow Y \\wedge Y \\rightarrow Z \\;\\Rightarrow\\; X \\rightarrow Z', explanation: 'the chain rule. slip → mid (F5) with mid → mname (F1) yields slip → mname; a three-hop chain slip → mid → ftitle? No — the productive chain runs slip → (mid, ftitle) via F5, then the cards open, then F3 lands: slip → seats. Chains are what let slip+ reach all thirteen.' },
        { label: 'union (derived)', formula: 'X \\rightarrow A \\wedge X \\rightarrow B \\;\\Rightarrow\\; X \\rightarrow A, B', explanation: 'two arrows with the same tail merge into one. mid → mname and mid → mcity merge into F1 exactly as shipped; the union rule is the reason a cover may be written with compound right-hand sides.' },
        { label: 'decomposition (derived)', formula: 'X \\rightarrow A, B \\;\\Rightarrow\\; X \\rightarrow A \\;\\wedge\\; X \\rightarrow B', explanation: 'and split apart again. F4 decomposes into (mid, ftitle) → amount, (mid, ftitle) → paid_on, (mid, ftitle) → slip — the right-split that section 7\u2019s cover census counts slot by slot. Union and decomposition are why compound and split forms are interchangeable.' },
      ],
      result: '$Y \\subseteq X \\Rightarrow X \\rightarrow Y$ — reflexivity, the free arrow; with augmentation and transitivity (plus union and decomposition) the axioms generate every FD the six rules imply, 89088 implied pairs on this ledger',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Armstrong, 1974 — the arrow grammar gets its proof',
      text: 'William W. Armstrong\u2019s 1974 paper on dependency structures of data relationships (written for the 1974 IFIP Congress, printed in Information Processing 74) gave functional dependencies their axiomatization. Two properties made it famous: SOUNDNESS — the rules never derive a dependency the set does not imply — and COMPLETENESS — every dependency implied by F is derivable with them, so the axioms miss nothing. The closure algorithm of the next section is the completeness theorem turned into a loop.',
    },
    {
      kind: 'para',
      text: 'Price the derived rules on the club once more, because they will carry real weight in the census. Union rebuilds F1 from two single-attribute arrows — which is why the minimal-cover census counts thirteen single-attribute slots and still calls the six-rule form a cover. Decomposition splits F4 three ways, and the split pieces are what the extraneous-attribute tests examine one slot at a time. Transitivity is the heavy lifter: slip → mname needs it, slip → seats needs a three-hop version of it, and (mid, ftitle) → hall is reflexivity (the pair contains ftitle) composed with F6. Five rules of arithmetic, endlessly reused.',
    },
    {
      kind: 'para',
      text: 'What the axioms canNOT do is invent fees out of member ids. mid → amount looks plausible — a member pays fees — but it is NOT implied: no chain from mid reaches amount, because amount is pinned to the pair, and mid alone cannot summon ftitle. The closure test of the next section draws the line mechanically: amount ∉ mid+ = 3, so mid → amount is not in F+. The engine\u2019s census gives the scale of the frontier being policed: over thirteen attributes there are 8191 possible left sides and 13 candidate right sides — 106483 candidate arrows — and the rules imply 89088 of them. Armstrong\u2019s completeness says the three axioms reach all 89088; the closure loop is the practical way to ask about any single one.',
    },
    { kind: 'heading', text: 'The Closure Algorithm, Walked' },
    {
      kind: 'para',
      text: 'The attribute closure of X, written X+, is everything the rules FORCE from X: the set of attributes reachable by firing rules whose left sides the growing set already contains. It is the single most useful object in normalization theory, because it answers the two questions everything else reduces to. Is X a superkey? Compute X+ and compare with the full attribute set. Does the rule set imply X → A? Compute X+ and look for A. One loop, two verdicts — and no data examined at all, only the rule set. Picture the detective\u2019s clue chain: each clue in hand unlocks the next card, and the loop stops when no card can be unlocked.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Attribute closure — the formal object',
      text: 'Under a set F of functional dependencies, the closure X+ of an attribute set X is the set of attributes A such that F implies X → A. It is computed by iteration: start with X; repeatedly add the right-hand side of every FD whose left-hand side is contained in the current set; stop when a full pass adds nothing. The loop terminates because the attribute universe is finite and the set only grows; the result is independent of the order in which rules are applied. In five-year-old words: it is a treasure chain — start with one clue, and every time a rule\u2019s left side is already in your hand, the rule hands you more clues, until no rule adds anything new.',
    },
    {
      kind: 'algorithm',
      title: 'Attribute closure X+ — the pass loop',
      lines: [
        { code: 'result := X', note: 'seed with the starting set' },
        { code: 'repeat', note: 'one pass per iteration' },
        { code: '  for each FD lhs -> rhs in F do', note: 'sweep the whole rule set' },
        { code: '    if lhs subset of result then result := result union rhs', note: 'the only move the loop knows' },
        { code: 'until a full pass adds nothing', note: 'the halt signal — nothing new is forced' },
        { code: 'return result', note: 'that is X+, the forced set' },
      ],
      note: 'The lesson\u2019s rails use the BULK census — each pass fires every rule whose left side the pass-start set holds, so pass counts never depend on rule order. A left-to-right sweep variant lands the same final closure with pass boundaries that shift with the listing order; the engine walks all 720 orders and the closures never move.',
    },
    {
      kind: 'para',
      text: 'Walk the smallest rail first: mid+. Seed {mid} — one attribute. Pass 1 sweeps the six rules and exactly one fits: F1 (mid → mname, mcity) adds both attributes, taking the set to 3. Pass 2 sweeps again and finds nothing — F2 and F6 want ftitle, F3 wants hall, F4 wants the pair, F5 wants slip. Halt. So mid+ = {mid, mname, mcity}, three attributes, the member card. The size 3 is worth memorizing as the member card\u2019s signature: whenever a candidate key\u2019s fate depends on what mid can summon alone, the answer is these three columns and nothing more.',
    },
    {
      kind: 'para',
      text: 'The second rail has a wrinkle the pass loop must handle honestly: ftitle+. Seed {ftitle}. Pass 1 fires TWO rules at once — F2 (ftitle → fgenre, fminutes) and F6 (ftitle → hall, hour) — because both left sides are the seed itself; the set jumps to 5. Pass 2: hall is present now, so F3 (hall → seats, cname) fires and the set reaches 7. Pass 3 confirms nothing new. So ftitle+ = {ftitle, fgenre, fminutes, hall, hour, seats, cname} — seven attributes, the film card FUSED with the screening and the hall card, because F6 hands the film its screening and F3 hands the screening\u2019s hall its capacity and caretaker. The wrinkle: the seats and cname facts must WAIT one pass, because the hall fact they depend on lands mid-walk in pass 1 — the F6 → F3 chain is the walk\u2019s one place where a dependency queues behind another.',
    },
    { kind: 'figure', caption: 'The closure walkways: mid+ converges in one productive pass (3 attrs); ftitle+ takes two (5, then 7 — the F6 → F3 chain queues the hall facts); the pair (mid, ftitle)+ reaches 11 in pass 1 and finishes at 13 = ALL in pass 2. Every intermediate size is engine-pinned.', svg: db5BFig2() },
    {
      kind: 'para',
      text: 'The third rail is the fee identity: (mid, ftitle)+. Seed {mid, ftitle} — two attributes. Pass 1 fires four rules together: F1 (+mname, mcity → 4), F2 (+fgenre, fminutes → 6), F4 (+amount, paid_on, slip → 9), and F6 (+hall, hour → 11). Pass 2 fires F3 (+seats, cname → 13). Thirteen — the whole ledger, every column. The pair is a SUPERKEY. Watch what did the work: the two entity cards opened (F1, F2), the fee paid out (F4), the seasonal rule dragged in the screening (F6), and the hall card closed the set (F3). One rule per family, all four firing within two passes.',
    },
    {
      kind: 'para',
      text: 'The fourth rail belongs to the print serial: slip+. Seed {slip}. Pass 1: only F5 fits, adding mid and ftitle — 3 attributes. Pass 2: everything opens at once — F1 and F2 open the two cards (7), F4 pays the fee (9), F6 adds hall and hour (11). Pass 3: F3 finally fires, adding seats and cname — 13 = ALL. So slip+ = 1 → 3 → 11 → 13: the serial reaches everything in three passes. This is the 1:1 bridge at work: F5 hands the slip the pair, F4 handed the pair the slip, and the round trip means the slip inherits everything the pair owns.',
    },
    {
      kind: 'table',
      caption: 'The closure walks, pass by pass — the bulk census (each pass fires every rule whose LHS the pass-start set holds). Sizes are engine-pinned.',
      head: ['start set', 'pass 1', 'pass 2', 'pass 3', 'final'],
      rows: [
        ['{mid}', '3 — F1 fires', 'nothing — converged', '—', '3'],
        ['{ftitle}', '5 — F2, F6 fire', '7 — F3 fires', 'nothing', '7'],
        ['{mid, ftitle}', '11 — F1, F2, F4, F6', '13 — F3 fires', 'nothing', '13 = ALL'],
        ['{slip}', '3 — F5 fires', '11 — F1, F2, F4, F6', '13 — F3 fires', '13 = ALL'],
        ['{hall}', '3 — F3 fires', 'nothing — converged', '—', '3'],
      ],
    },
    {
      kind: 'example',
      title: 'Price the hall card and its composite neighbour: hall+ and (mid, hall)+',
      steps: [
        'Take the seed: {hall} — the hall\u2019s own identifier, one attribute.',
        'Now, pass 1 sweeps the six rules: only F3 has a fitting LHS — hall → seats, cname fires, taking the set to 3.',
        'So, pass 2 finds nothing: F1 needs mid, F2 and F6 need ftitle, F4 needs the pair, F5 needs slip — the loop halts with {hall, seats, cname}.',
        'Check the composite neighbour: seed {mid, hall} — pass 1 fires F1 and F3 (two cards, 5 attrs), pass 2 nothing: (mid, hall)+ = 6.',
        'Hence hall+ = 3 — the hall card — while (mid, hall)+ = 6 is still far short of 13: gluing mid onto hall buys the member card and nothing more.',
      ],
      answer: 'hall+ = {hall, seats, cname} (3); (mid, hall)+ = 6 — neither is a superkey',
    },
    {
      kind: 'para',
      text: 'Two habits make the closure loop trustworthy. First, know what a pass MEANS: in the bulk census used by this lesson\u2019s rails, a pass fires every rule whose left side the pass-start set already holds, so the census is a property of the rules alone — no listing order to argue about. The classic textbook variant sweeps the rules left to right and lets later rules see earlier additions; it lands the same final closure, but its pass boundaries are bookkeeping that depends on the listing. The engine walked all 720 orderings of the six rules: mid+ and hall+ keep their census in every one of them; ftitle+ takes two shapes; slip+ takes ten, including one sweep order (F5, F6, F3, F1, F2, F4) that reaches all 13 in a single pass. The final closures never moved. Second, always run one confirming pass: halting without one is how premature "closures" happen.',
    },
    {
      kind: 'para',
      text: 'And with the loop in hand, F+ stops being abstract. The consequence set of the six rules — every (X → A) pair with A in X+ — prices out at 89088 implied arrows, reachable by Armstrong\u2019s axioms in every case (completeness). The six rules are its generator: thirteen right-hand slots, six left sides, and a closure loop turn that seed into the full law of the ledger. The next section uses the loop to do the one job the whole chapter hangs on: finding the keys.',
    },
    { kind: 'heading', text: 'The Key Census by Lattice' },
    {
      kind: 'para',
      text: 'A key is a promise of uniqueness — and the closure loop just taught us how to test uniqueness without rows: X is a superkey exactly when X+ is the full thirteen-attribute set. No two legal rows can share X\u2019s values, because those values force every other column. Among superkeys we want the MINIMAL ones, the candidate keys: a superkey none of whose proper subsets is again a superkey. Think of a house key: the fewer teeth it has while still opening the door, the better — a key with a passenger tooth is not a better key. Candidate keys are what DDLs declare; superkeys are everything else — a superkey with a passenger attribute is still a superkey, never still a candidate.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Candidate key and prime attribute — the formal objects',
      text: 'A superkey of a schema is an attribute set X with X+ = all attributes. A candidate key is a superkey K such that no proper subset of K is a superkey (minimality). An attribute is PRIME if it belongs to at least one candidate key, non-prime otherwise. On the thirteen-column ledger the engine walks all 8191 nonempty subsets: 5120 are superkeys, exactly 2 are candidate keys, and the prime set has size 3. In five-year-old words: a superkey is any bag of clues that opens the whole door; a candidate key is the smallest bag that still opens it; a prime attribute is a clue that at least one smallest bag carries.',
    },
    { kind: 'figure', caption: 'The lattice at its informative corner: the empty set fails, four of thirteen singletons drawn with their closure sizes ({slip} alone reaches 13), the fee pair boxes as the second key, {mid, hall} dies at 6, and the two keys\u2019 supersets fill out all 5120 superkeys. Red text is a closure that falls short of 13.', svg: db5BFig3() },
    {
      kind: 'para',
      text: 'The brute-force census is almost embarrassingly direct: for each of the 8191 nonempty subsets of the thirteen attributes, compute the closure and compare with 13. The engine reports 5120 superkeys — but 5120 is the count of SUPERKEYS, and most are padded: every set containing slip is a superkey, and so is every set containing the pair. The census that matters is the minimal one, and it returns exactly TWO candidate keys: {slip} and {mid, ftitle}. Two keys, two readings of the same table: the print artifact\u2019s serial (the door desk\u2019s own numbering of slips) and the fee\u2019s identity (the member-film pair the fee table already declared as its key in chapter 3). The two are 1:1 — F4 gives the pair the slip, F5 gives the slip the pair — so either identifies a fee row completely.',
    },
    {
      kind: 'para',
      text: 'Certify minimality from both ends, because that is what an examiner will ask. From {slip}: its only proper subset is the empty set, whose closure is empty — the singleton is minimal by default, and it is a superkey because slip+ = 13 in three passes. From {mid, ftitle}: both removals fail, and the failures are the card signatures — mid+ = 3 (the member card) and ftitle+ = 7 (the fused film card). Neither alone reaches 13, so nothing inside the pair is a key, so the pair is minimal. And nothing ELSE can be minimal: any superkey must contain slip or the pair (those are the only generators), and any set strictly containing a key has a proper subset that is already a superkey — so the third candidate key cannot exist at ANY size. The two keys are the whole story.',
    },
    {
      kind: 'para',
      text: 'The lattice\u2019s small tiers make the shape vivid. Of the 8191 subsets, size one contributes exactly one superkey ({slip}); size two contributes thirteen (the twelve pairs that ride slip, plus {mid, ftitle}); size three contributes seventy-six; below size four, ninety subsets already reach everything — and every one of them contains a key, which is precisely why none of them is a new candidate. At the top, the thirteen-attribute set itself closes the lattice, a superkey the trivial way. Between the tiers, instructive failures abound: (mid, hall)+ = 6 — two cards glued together still miss the fee and the screening — and hour+ = 1, the loneliest closure on the sheet: a bare hour summons nothing.',
    },
    {
      kind: 'para',
      text: 'Split the thirteen attributes by the census. PRIME — appearing in some candidate key — are slip, mid and ftitle: three attributes, and notice both keys live entirely among them. NON-PRIME — in no key at all — are the other ten: mname, mcity, fgenre, fminutes, hall, hour, seats, cname, amount, paid_on. The prime/non-prime split is not decoration: the normal forms of 5.3 judge dependencies by where their right sides land, and only non-prime attributes count against 2NF and 3NF. The ledger\u2019s 3/10 split is the verdict those forms will read.',
    },
    {
      kind: 'para',
      text: 'One more census completes the section, and it foreshadows the ladder. Partial dependencies w.r.t. a key are rules whose LEFT side is a proper part of the key but whose right sides include non-prime attributes. Against {mid, ftitle} the six rules carry three: mid → mname, mcity; ftitle → fgenre, fminutes; and — thanks to the seasonal rule — ftitle → hall, hour: six non-prime columns total. Against {slip} there are none and can be none: nothing sits properly inside a singleton. The ledger is not 2NF, and the disease is concentrated on the pair side — that is 5.3\u2019s surgery, prepared by this census.',
    },
    { kind: 'heading', text: 'The Seasonal Probe' },
    {
      kind: 'para',
      text: 'How much of the census is one rule\u2019s doing? The probe answers by surgery: DROP F6 — the seasonal rule — and replace it with its no-season counterpart slip → hall, hour, letting each printed slip carry its own screening facts. This is not vandalism; it is the counterfactual the club might enact next season (a film too popular for one showing). The probe reruns every closure under the new six-rule set and diffs the rails. What moves — and what does not — is the deepest lesson of this chapter: the FD set is the schema\u2019s argument.',
    },
    {
      kind: 'para',
      text: 'What moves, first: the film card collapses. Under the probe rules, ftitle+ = 3 — pass 1 fires only F2, because F6 is gone and nothing else reads ftitle — so the film card keeps fgenre and fminutes and LOSES hall, hour, seats, cname: four attributes evicted. The hall facts do not vanish; they migrate to the slip\u2019s side, where the new rule delivers them. Second: slip+ = 1 → 5 → 13 — pass 1 now fires F5 AND the new slip rule together (both left sides are the seed), landing the pair plus hall and hour at 5; pass 2 fires F1, F2, F3, F4 — note F3 lands a pass EARLY, because hall already arrived — and the set completes at 13. Third: (mid, ftitle)+ = 2 → 9 → 11 → 13 — the pair reaches the screening the long way, through the slip bridge (F4 imports slip, the new rule hands slip the hall facts, F3 closes).',
    },
    { kind: 'figure', caption: 'The probe panel: with F6 the film card carries seven attributes and slip walks 1 → 3 → 11 → 13; without F6 the film card keeps three, slip walks 1 → 5 → 13 (F3 a pass early), and the pair still closes at 13 via the slip bridge. The two keys hold in both worlds.', svg: db5BFig4() },
    {
      kind: 'para',
      text: 'What HOLDS is the striking part. The key census survives intact: still exactly two candidate keys, {slip} and {mid, ftitle}, still 3 prime and 10 non-prime — the slip still reaches 13 (now faster), and the pair still reaches 13 through the bridge. The hall card is untouched: hall+ = 3 in both worlds, because F3 never depended on F6. What shrinks is the PARTIAL census: with ftitle no longer determining hall and hour, the pair-side partials drop from three rules (six non-prime columns) to two (four columns) — mid → mname, mcity and ftitle → fgenre, fminutes survive, the screening partial dies. The decomposition agenda of 5.3 changes shape accordingly: the screening facts would travel with the fee, not with the film.',
    },
    {
      kind: 'para',
      text: 'Draw the lesson out explicitly, because exams love it and designs need it. Nothing about a schema is known from its columns alone — the SAME thirteen-column table is a different database under a different rule set. Keys, closures, minimal covers, partial censuses: all are THEorems of the rule set, not properties of the column list. So when a stakeholder says "just add one more screening per film", the honest answer is a re-run of this section: the probe is a five-minute engine job, and it moves four closures, holds two keys, and shrinks one partial census. Schema design is rule design; the columns merely carry the rules\u2019 consequences.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — GATE S9 and UGC-NET U4 ask exactly this machinery',
      text: 'The closure-and-keys question bank is remarkably stable, and GATE\u2019s databases slot (S9) plus UGC-NET\u2019s unit 4 mine it every cycle: compute a closure of a 2–3 attribute set over a 4–6 rule system; decide superkey/candidate key; count prime attributes; test whether a specific FD is implied. The ledger gives you a trained instance of every template: ftitle+ = 7 with a queued chain, (mid, hall)+ = 6 as the classic non-key composite, 8191 subsets walked for 5120 superkeys and 2 keys, and 89088 implied FDs behind one six-rule cover. Practise on the ledger until the loop is reflexive; the exam variants are re-skins.',
    },
    { kind: 'heading', text: 'The Minimal Cover' },
    {
      kind: 'para',
      text: 'The six rules are tidy, but tidiness must be CERTIFIED — a rule set can hide a rule that another rule makes redundant, or a left-side attribute that pulls no weight. A minimal cover of F is an equivalent rule set (same closure consequences, same F+) with nothing extraneous: no right-hand attribute derivable from the rest of its own rule\u2019s right side, no left-hand attribute whose removal changes nothing, and no rule whose right side the remaining rules already imply. The craft runs in three sweeps: right-split every rule into single-attribute consequences, squeeze each left side, drop whatever repeats. Think of tidying a toy box: split every mixed bag into single toys, check whether each toy earns its spot, and give away whatever no one needs.',
    },
    {
      kind: 'para',
      text: 'Right-splitting is pure bookkeeping by decomposition: F4 becomes three rules — (mid, ftitle) → amount, (mid, ftitle) → paid_on, (mid, ftitle) → slip — and the whole set becomes thirteen single-attribute rules, one per right-hand slot (2 + 2 + 2 + 3 + 2 + 2). Nothing is lost: the union rule reglues them. The split form is the form the next two sweeps can audit slot by slot, because each rule now makes exactly one claim.',
    },
    {
      kind: 'para',
      text: 'The left-side sweep is the interesting one. Its question: inside a rule like (mid, ftitle) → amount, can either attribute leave without the claim dying? Test mid: compute (ftitle)+ under the rules WITHOUT F4 — the answer is the 7-attribute film card, which contains no amount, no paid_on, no slip; the claim dies, so mid is NOT extraneous. Test ftitle: (mid)+ is the 3-attribute member card — all three fee facts absent again. Even the full pair, computed without F4, closes to only 10 attributes: the fee facts come from nowhere else. And the right side gets the symmetric audit: drop amount from F4 and ask whether (mid, ftitle, paid_on, slip)+ still contains amount — it does not (10 attributes, amount never appears in any other rule\u2019s right side); likewise paid_on and slip. F4 survives all five probes intact — fully minimal, both sides.',
    },
    { kind: 'figure', caption: 'The extraneous test on F4\u2019s left side: probe A drops mid and finds (ftitle)+ = 7 with no fee facts; probe B drops ftitle and finds (mid)+ = 3, equally fee-blind. Both probes fail — the pair is minimal.', svg: db5BSol2() },
    {
      kind: 'para',
      text: 'Run the two remaining sweeps over all thirteen split rules. The left-side squeeze: no attribute drops anywhere — the three singleton left sides (mid, ftitle, hall, slip) cannot shrink further, and the pair rule passed its two probes above. The redundancy sweep: dropping any single split rule orphans its attribute — amount, for instance, appears in no other right side, so no alternative route reaches it — and the engine confirms none of the thirteen drops cleanly. The verdict: the computed minimal cover IS the thirteen split rules, and merging right sides back by shared left side yields — exactly — the six rules the ledger ships. One census footnote keeps it honest: F2 and F6 share the left side ftitle, so the union rule COULD glue them into one four-slot rule (ftitle → fgenre, fminutes, hall, hour) for a five-rule canonical reading; the ledger ships six because the seasonal rule is a separate business statement, and 5.4 will want to find it quickly. Six rules or five, the cover is the same thirteen slots, the same closures, the same keys.',
    },
    {
      kind: 'example',
      title: 'Test (mid, ftitle) → amount for extraneous attributes, both sides',
      steps: [
        'Take the probe discipline: one attribute out, closure recomputed, verdict from the RHS\u2019s presence.',
        'Now, the left side: (ftitle)+ under the rules without F4 is 7 attrs — no amount; (mid)+ is 3 attrs — no amount; both removals fail.',
        'So, the right side: drop amount from F4, compute (mid, ftitle, paid_on, slip)+ under the trimmed set — 10 attrs, amount absent: no alternative route exists.',
        'Check the whole rule: (mid, ftitle)+ under F without F4 is 10 — the fee facts are unreachable without F4, so the rule is not redundant either.',
        'Hence (mid, ftitle) → amount is minimal in every direction — as are its two siblings and the other ten split rules.',
      ],
      answer: 'no extraneous attribute on either side — F4 is fully minimal',
    },
    {
      kind: 'para',
      text: 'The census closes the lesson\u2019s books. Six rules, thirteen right-hand slots, no extraneous attribute anywhere, no redundant rule — a minimal cover that is also the schema\u2019s biography: three entity cards, one fee identity with its print serial, one seasonal assumption. From those thirteen slots the axioms generated 89088 implied arrows; the closure loop sorted 8191 subsets into 5120 superkeys and exactly 2 candidate keys; the probe showed which conclusions survive a rule\u2019s death. What remains is to let the keys judge the table — the normal-form ladder of 5.3, which reads the partial census this lesson already computed and starts cutting the ledger into cards.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'functional dependency', def: 'the schema\u2019s law: X → Y holds when every two rows agreeing on X agree on Y — a business rule every legal instance must obey, refutable but never provable by one instance.' },
        { term: 'attribute closure', def: 'X+ is every attribute the rule set forces from X, computed by the pass loop; it answers both "is X a superkey?" and "is X → A implied?" in one sweep.' },
        { term: 'superkey', def: 'any attribute set whose closure is the full attribute set — 5120 of the ledger\u2019s 8191 nonempty subsets qualify, most of them padded with passengers.' },
        { term: 'candidate key', def: 'a MINIMAL superkey: none of its proper subsets is a superkey. The ledger has exactly two: {slip} and {mid, ftitle}.' },
        { term: 'prime attribute', def: 'an attribute belonging to some candidate key — slip, mid, ftitle here; the other ten are non-prime, and the normal forms judge only those.' },
        { term: 'minimal cover', def: 'an equivalent rule set with nothing extraneous and nothing redundant — the ledger\u2019s ships as six rules carrying thirteen right-hand slots (canonical union glues F2 and F6 into a five-rule reading).' },
        { term: 'Armstrong\u2019s axioms', def: 'reflexivity, augmentation, transitivity — sound (never derive a false FD) and complete (every implied FD is derivable); union and decomposition are derived corollaries.' },
        { term: 'the seasonal rule', def: 'F6: ftitle → hall, hour — one fixed screening per film this season; an assumption, not a law of nature, and the probe shows exactly what moves when it dies.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Self-check 5.2',
      items: [
        {
          q: 'On the shipped ledger instance, which observation is EXACTLY the test the FD mid → mname passes?',
          options: [
            'every row has a non-null mname cell',
            'mid and mname are printed next to each other on the slip',
            'mname values never repeat across rows',
            'each mid appears exactly once in the table',
            'the only two rows sharing a mid (Cara, slips 3 and 4) agree on mname — and on mcity',
          ],
          answer: 4,
          explain: 'the FD quantifies over PAIRS of rows agreeing on the left side: only m3 repeats, and it agrees on both name and city, so the law passes its one live exam. Nulls, adjacency, uniqueness of names and single occurrences are none of them the test — mname repeats all over the sheet (Pune repeats too) and m3 appearing twice is precisely what the quantifier needs.',
        },
        {
          q: 'hall+ under the shipped six rules is which set?',
          options: [
            'all 13 attributes — every closure ends at 13',
            '{hall, seats, cname} — one productive pass fires F3, the second confirms',
            '{hall, hour, seats, cname} — the whole screening block',
            '{hall, seats, cname, mid, ftitle} — five attrs through F5',
            '{hall} alone — nothing determines seats and cname',
          ],
          answer: 1,
          explain: 'hall seeds at 1; pass 1 fires F3 (+seats, cname) = 3; pass 2 finds no fitting LHS and halts. Option 0 confuses hall+ with slip+ or the pair; option 2 borrows F6 backwards — hour rides ftitle → hall, not hall → hour; option 3 invents a rule (nothing leads from hall to mid or ftitle); option 4 denies the hall card the engine walks in one pass.',
        },
        {
          q: 'Why is {mid, ftitle} a candidate key rather than merely a superkey?',
          options: [
            'because it is the smallest set containing mid',
            'because ftitle+ alone already reaches 7 of 13 attrs — close enough',
            'because slip is a print artifact, not a real attribute',
            'because both proper subsets FAIL: mid+ = 3 and ftitle+ = 7 — nothing inside the pair reaches all 13',
            'because it contains only prime attributes',
          ],
          answer: 3,
          explain: 'candidate = minimal superkey, and minimality is exactly the failure of every single-attribute removal: mid+ = 3 and ftitle+ = 7 both fall short of 13. Option 0 is meaningless (there is no ordering of sets by containment of mid); option 1 mistakes near-miss for key; option 2 is folklore — the slip is a stored column like any other and the STRONGEST single key here; option 4 reverses cause and effect — prime membership is the consequence of being key attributes.',
        },
        {
          q: 'The seasonal probe drops F6 and lets slip → hall, hour. What moves?',
          options: [
            'the key census collapses to one key — {slip}',
            'ftitle+ grows — the film card absorbs the screening',
            'ftitle+ drops 7 → 3; hall and hour ride the slip\u2019s side; the two keys SURVIVE',
            'hall+ changes — the hall card loses seats and cname',
            'nothing moves — closures never depend on the rule set',
          ],
          answer: 2,
          explain: 'F6 was the ONLY rule feeding hall, hour from ftitle: kill it and the film card falls back to fgenre, fminutes (3 attrs). The slip imports the screening directly via the new rule, so slip+ still ends at 13 — the keys hold at exactly two. hall+ = 3 is untouched (F3 never read F6), and the probe exists precisely because closures DO depend on the rule set.',
        },
        {
          q: 'In the minimal-cover census, which LHS attribute of (mid, ftitle) → amount is extraneous?',
          options: [
            'mid — ftitle already names the film, so the fee follows',
            'ftitle — mid alone identifies the member who pays',
            'neither — (ftitle)+ = 7 and (mid)+ = 3 both lack amount, so no removal survives',
            'both — the FD should key on slip alone',
            'the test does not apply to composite LHS',
          ],
          answer: 2,
          explain: 'the extraneous test drops ONE attribute and recomputes: (ftitle)+ = 7 and (mid)+ = 3, neither containing amount — both removals kill the claim, so the pair is minimal. Option 3 trips a real subtlety: slip → amount IS implied (F5 then F4), but swapping the pair rule for slip-keyed rules would change the cover\u2019s shape, not refute this rule\u2019s minimality — the extraneous question concerns the pair\u2019s own two attributes. Option 5 is false: composite LHS are exactly where the test earns its keep.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.2 — graded from definition recall to the full lattice walk',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State what mid → mname claims, and verify it against the ledger\u2019s five rows.',
              solution: [
                'Sol. Split: read the definition, then test the only repeated LHS value.',
                'Take the claim: every two rows agreeing on mid must agree on mname.',
                'Now, scan the instance: m1, m2, m4 appear once each — exempt from the test; m3 (Cara) appears on slips 3 and 4, and both print Cara.',
                'Hence the FD passes its only live examination — Cara\u2019s pair agrees, and no other pair is even on trial.',
              ],
              answer: 'holds on the instance: the m3 pair agrees on Cara',
            },
            {
              q: 'Compute mcity+ and state what the result means for the member card.',
              solution: [
                'Sol. Split: run the pass loop from {mcity}.',
                'Take pass 1: no rule has mcity in its LHS — F1, F2, F3, F4, F5, F6 all want mid, ftitle, hall, the pair, or slip.',
                'Now, pass 2 confirms: nothing fired, nothing will — the loop halts with {mcity} alone.',
                'Hence mcity+ = 1: the city is a leaf of the dependency graph — it determines nothing, so it can never lead a key or anchor a chain.',
              ],
              answer: 'mcity+ = {mcity} — a leaf: it determines nothing',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Walk hall+ pass by pass and name the table card it draws.',
              solution: [
                'Sol. Split: seed the loop and sweep the six rules.',
                'Take pass 1 from {hall}: only F3 fits — hall → seats, cname fires, and the set reaches 3 attrs.',
                'Now, pass 2: no LHS fits {hall, seats, cname} — F1 needs mid, F2 and F6 need ftitle, F4 needs the pair, F5 needs slip — nothing fires.',
                'Hence hall+ = {hall, seats, cname}, converged in one productive pass: the hall card — capacity and caretaker are hall facts and nothing else.',
              ],
              answer: 'hall+ = {hall, seats, cname} (3) — the hall card',
            },
            {
              q: 'Use the decomposition rule on F4 and verify one piece by closure.',
              solution: [
                'Sol. Split: decomposition says a compound right side splits into single-attribute FDs.',
                'Take F4: (mid, ftitle) → amount, paid_on, slip splits three ways — one rule per slot.',
                'Now, verify the amount piece: amount ∈ (mid, ftitle)+ = 13 — the pair\u2019s closure contains it, so the split rule is implied.',
                'So, the split loses nothing: the union rule reglues the three pieces into F4 whenever the compound form is wanted.',
                'Hence decomposition is the bookkeeping that makes right-splitting safe — the cover census counts 13 single-RHS slots and calls it equivalent.',
              ],
              answer: '(mid, ftitle) → amount alone holds; the split is lossless',
            },
            {
              q: 'Show slip → mname by transitivity alone, naming every rule used.',
              solution: [
                'Sol. Split: transitivity chains X → Y → Z into X → Z.',
                'Take the first hop: slip → mid is F5 — the serial names its member.',
                'Now, the second hop: mid → mname is F1 — the member card.',
                'So, slip → mname follows by transitivity — and the closure test agrees: mname ∈ slip+ = 13.',
                'Hence two hops move the slip from the print world into the member card — the chain is the same move that carries slip+ to all thirteen in three passes.',
              ],
              answer: 'F5 then F1: slip → mname (mname ∈ slip+)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute ftitle+ in full and explain the one place the walk must wait.',
              solution: [
                'Sol. Split: seed {ftitle} and sweep pass by pass.',
                'Take pass 1: F2 fires (fgenre, fminutes) AND F6 fires — its LHS is the seed ftitle itself — so the set jumps to 5.',
                'Now, pass 2: hall is present, so F3 fires — seats, cname join: 7 attrs.',
                'So, pass 3 confirms nothing new: ftitle+ = {ftitle, fgenre, fminutes, hall, hour, seats, cname}.',
                'Hence the walk\u2019s one wait is the F6 → F3 chain: the hall fact lands mid-walk in pass 1, so capacity and caretaker ride a pass behind it — the fused film-plus-screening card, 7 attrs.',
              ],
              answer: 'ftitle+ = 7 — the F6 → F3 chain costs one extra pass',
            },
            {
              q: 'Walk slip+ all the way to 13, pass by pass, and say what the result makes slip.',
              figures: [{ caption: 'The slip+ rail: four stations sized 1, 3, 11, 13 with the firing rules annotated under each pass — the serial\u2019s three-pass journey to the whole ledger.', svg: db5BSol1() }],
              solution: [
                'Sol. Split: seed {slip} — the print serial.',
                'Take pass 1: F5 fires → +mid, ftitle: 3 attrs.',
                'Now, pass 2: the two cards open — F1 (+mname, mcity), F2 (+fgenre, fminutes) — the fee pays out — F4 (+amount, paid_on) — and F6 (+hall, hour): 3 + 8 = 11.',
                'So, pass 3: F3 finally fires (hall arrived last pass) → +seats, cname: 13 = ALL.',
                'Hence slip+ = 1 → 3 → 11 → 13 — the slip bridges member, film, fee and screening, which makes it a one-attribute candidate key.',
              ],
              answer: 'slip+: 1 → 3 → 11 → 13 — slip is a one-attribute key',
            },
            {
              q: 'Prove {mid, ftitle} is a candidate key: closure up, minimality down.',
              solution: [
                'Sol. Split: a candidate key needs superkey-ness AND minimality.',
                'Take the superkey half: (mid, ftitle)+ = 13 — pass 1 fires F1, F2, F4, F6 (11 attrs), pass 2 fires F3 (13).',
                'Now, the minimality half: mid+ = 3 (the member card) and ftitle+ = 7 (the fused film card) — both proper subsets fall short of 13.',
                'So, the pair reaches everything and nothing inside it does: minimal superkey = candidate key.',
                'Hence {mid, ftitle} is the ledger\u2019s fee-identity key — chapter 3\u2019s shipped fee key, re-derived from rules instead of declared.',
              ],
              answer: 'superkey (13) + both removals fail (3, 7) → candidate key',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Run the extraneous-attribute test on the LHS of (mid, ftitle) → amount, paid_on, slip.',
              figures: [{ caption: 'The extraneous test panel: probe A drops mid (ftitle+ = 7, no fee facts), probe B drops ftitle (mid+ = 3, equally fee-blind) — both probes fail, the pair is minimal.', svg: db5BSol2() }],
              solution: [
                'Sol. Split: test each LHS attribute by dropping it and recomputing the closure under the remaining rules.',
                'Take mid: (ftitle)+ without F4 is the 7-attr film card — amount, paid_on and slip are absent, so mid is NOT extraneous.',
                'Now, ftitle: (mid)+ is the 3-attr member card — all three fee facts absent again.',
                'So, even the pair itself, computed under F without F4, closes to only 10 — the fee facts come from nowhere else.',
                'Hence neither LHS attribute is extraneous: the pair is minimal, exactly as the engine\u2019s cover census certifies.',
              ],
              answer: 'neither — (ftitle)+ = 7 and (mid)+ = 3 both lack the fee facts',
            },
            {
              q: 'Verify that no singleton other than slip can key the ledger, using closures of three contrasting attributes.',
              solution: [
                'Sol. Split: a singleton {a} keys iff a+ = 13.',
                'Take slip: slip+ = 13 in three passes — the ONLY singleton key.',
                'Now, the contrasts: mid+ = 3 (the member card), ftitle+ = 7 (the fused film card), hour+ = 1 (a bare hour summons nothing).',
                'So, nine of the thirteen singletons are leaves with closure 1, and only mid, ftitle, hall even move the needle (3, 7, 3).',
                'Hence exactly one singleton key exists — the lattice\u2019s first tier holds a single survivor: {slip}.',
              ],
              answer: 'slip+ = 13 is the lone singleton key; every other closure falls short',
            },
            {
              q: 'Derive (mid, ftitle) → (mname, ftitle) and then (mid, ftitle) → hall by NAME, and check both by closure.',
              figures: [{ caption: 'The axiom ladder: reflexivity, augmentation and transitivity, each with its club instance — the three rules behind both derivations this exercise asks for.', svg: db5BSol3() }],
              solution: [
                'Sol. Split: two axioms, two derivations, then the closure audit.',
                'Take augmentation on F1: mid → mname stretched by ftitle gives (mid, ftitle) → (mname, ftitle).',
                'Now, reflexivity hands over (mid, ftitle) → ftitle for free — the right side sits inside the left.',
                'So, transitivity: (mid, ftitle) → ftitle (reflexivity) ∘ ftitle → hall, hour (F6) gives (mid, ftitle) → hall.',
                'Check by closure: mname and hall both sit in (mid, ftitle)+ = 13 — the axioms and the loop agree.',
                'Hence the axioms reproduce what the closure computes — derivability and membership in X+ are the same fact, which is completeness in action.',
              ],
              answer: 'augmentation, then reflexivity ∘ F6 — both land in (mid, ftitle)+',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Recompute the two headline closures under the no-season probe (F6 dead, slip → hall, hour) and state exactly what moved.',
              solution: [
                'Sol. Split: swap the rule set, rerun the loop, diff the rails.',
                'Take ftitle+: pass 1 fires only F2 (F6 is gone) → 3; pass 2 confirms — the film card shrinks from 7 to 3.',
                'Now, slip+: pass 1 fires F5 AND the new slip rule together (both LHS are the slip) → 5; pass 2 fires F1, F2, F3, F4 → 13 — F3 lands a pass EARLY because hall already arrived.',
                'So, (mid, ftitle)+ still ends at 13 (2 → 9 → 11 → 13): the pair reaches the screening through the slip bridge F4 → F5 → F6\u2019.',
                'Hence the keys survive (exactly two, prime still 3) while the cards move: hall/hour migrate from the film\u2019s side to the slip\u2019s side, and the partial census drops from 3 FDs to 2 (6 → 4 non-prime columns).',
              ],
              answer: 'ftitle+ 7 → 3; slip+ 1 → 5 → 13; keys hold at two',
            },
            {
              q: 'The probe world ships its own six-rule cover: F1, F2, F3, F4, F5, and slip → hall, hour. Produce its minimal cover and census it.',
              solution: [
                'Sol. Split: same craft, new rules — right-split, squeeze lefts, drop redundant.',
                'Take the right-split: 13 single-RHS FDs — the slot census is unchanged, because the probe swaps one 2-slot rule for another.',
                'Now, the left-side squeeze: the new rule\u2019s LHS is a singleton (slip), and F4\u2019s pair passes the same two probes as before — nothing drops.',
                'So, the redundancy sweep: dropping any split rule orphans its slot — the probe\u2019s cover = its six rules, 13 slots (the union rule glues F5 and the slip rule, both keyed on slip, into a 5-rule reading — same slots).',
                'Hence the probe world is cover-identical in shape to the ledger: 6 FDs / 13 slots — the seasonal rule moved sides without moving the count.',
              ],
              answer: 'probe cover: 6 FDs, 13 RHS slots, nothing extraneous — same shape as the ledger\u2019s',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The engine walked all 720 listing orders of the six rules under the textbook sweep. Report what varies, what cannot, and why the closure itself is order-proof.',
              solution: [
                'Sol. Split: separate the artifact (pass boundaries) from the object (the closure).',
                'Take the census: mid+ and hall+ keep [1, 3] in every order; ftitle+ takes [1, 5, 7] or [1, 7]; (mid, ftitle)+ takes [2, 11, 13] or [2, 13]; slip+ takes TEN shapes — one sweep order (F5, F6, F3, F1, F2, F4) lands all 13 in a single pass.',
                'Now, the invariant: across all 720 orders every final closure is identical — ftitle+ is 7 in each, slip+ is 13 in each.',
                'So, why: each pass only unions facts the rules force from the set it starts from; reordering changes WHEN a forced fact lands, never WHETHER it is forced — the bulk census makes this literal by firing every applicable rule per pass.',
                'Hence pass counts are bookkeeping, closures are law — quote sizes from a fixed census, never from an arbitrary sweep.',
              ],
              answer: 'pass shapes vary (ten for slip+), final closures never do',
            },
            {
              q: 'Derive the superkey census 5120 from the key lattice\u2019s shape, and prove no third candidate key can hide at any size.',
              solution: [
                'Sol. Split: count superkeys structurally, then sweep the small tiers.',
                'Take the structure: a subset is a superkey iff it contains {slip} or contains {mid, ftitle} — the keys are the only generators, and supersets of superkeys are superkeys.',
                'Now, inclusion-exclusion: 2 to the 12th + 2 to the 11th − 2 to the 10th = 4096 + 2048 − 1024 = 5120 of the 8191 nonempty subsets.',
                'So, the small tiers: size 1 gives exactly 1 ({slip}); size 2 gives 13 (twelve pairs riding slip plus the fee pair); size 3 gives 76 — 90 survivors below size 4, every one already containing a key.',
                'Hence no third candidate key exists: any superkey contains a key as a proper subset (or IS one), so minimality belongs to exactly {slip} and {mid, ftitle} — the census is structural, not anecdotal.',
              ],
              answer: '5120 = 4096 + 2048 − 1024; tiers 1 + 13 + 76; exactly two keys',
            },
          ],
        },
      ],
    },
  ],
}
