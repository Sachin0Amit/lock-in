
/* ------------------------------------------------------------------ */
/* exercise-embedded solution figure builders                          */
/* ------------------------------------------------------------------ */
function db4BSolF1(): string {
  const p: string[] = []
  for (const row of db4BTableCard(60, 40, 300, 'fee', ['mid', 'film', 'amount', 'paid_on'], 2, c4B.violet)) p.push(row)
  p.push(db4BTxt(210, 104, 'PK (mid, film) — the pair; 1 + 1 + 2 = 4 columns', 10.5, c4B.slate, 'middle', '700'))
  p.push(db4BTxt(210, 128, 'the shipped ch.3 DDL reproduced by rule three', 10.5, c4B.mid))
  return db4BSvg(420, 150, 'The fee table with mid and film underlined as the pair key and the note that rule three reproduces the shipped four-column DDL', p)
}
function db4BSolF2(): string {
  const p: string[] = []
  for (const row of db4BTableCard(60, 40, 300, 'member + phone1 + phone2 (TRAP)', ['mid', 'phone1', 'phone2'], 1, c4B.red)) p.push(row)
  const rows: [string, string, string][] = [['m1', '98…', '91…'], ['m6', '77…', '—']]
  for (const [i, r] of rows.entries()) {
    const y = 104 + i * 26
    p.push(db4BRrect(60, y, 300, 26, 3, '#ffffff', c4B.sep, 1.2))
    p.push(db4BTxt(110, y + 17, r[0], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(200, y + 17, r[1], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(285, y + 17, r[2], 10, r[2] === '—' ? c4B.red : c4B.mid, 'middle', '600'))
  }
  p.push(db4BTxt(210, 170, 'a third number has no home; the second column forces a null', 10.5, c4B.red, 'middle', '700'))
  return db4BSvg(420, 192, 'The trap design with phone1 and phone2 columns showing m1 with two numbers and m6 with one number and a red dash for the forced null', p)
}
function db4BSolF3(): string {
  const p: string[] = []
  p.push(db4BRrect(30, 40, 200, 120, 8, c4B.panel, c4B.slate, 2))
  p.push(db4BTxt(130, 62, 'UNFOLDED', 11, c4B.slate, 'middle', '700'))
  p.push(db4BTxt(130, 84, '10 tables', 10.5, c4B.mid))
  p.push(db4BTxt(130, 102, '4+2+3+4+4+2+3+3+4+2', 9.5, c4B.mid))
  p.push(db4BTxt(130, 124, '= 31 columns', 11, c4B.slate, 'middle', '700'))
  p.push(db4BArrow(240, 100, 285, 100, c4B.amber, 2.2))
  p.push(db4BTxt(262, 90, 'fold', 10, c4B.amber, 'middle', '700'))
  p.push(db4BRrect(295, 40, 200, 120, 8, c4B.panel, c4B.teal, 2))
  p.push(db4BTxt(395, 62, 'FOLDED', 11, c4B.teal, 'middle', '700'))
  p.push(db4BTxt(395, 84, '9 tables (card gone)', 10.5, c4B.mid))
  p.push(db4BTxt(395, 102, '6+2+4+4+2+3+3+4+2', 9.5, c4B.mid))
  p.push(db4BTxt(395, 124, '= 30 columns', 11, c4B.teal, 'middle', '700'))
  p.push(db4BTxt(262, 186, 'delta: exactly 1 table + 1 column', 11, c4B.slate, 'middle', '700'))
  return db4BSvg(530, 206, 'The two-route reconciliation boards: unfolded totalling 31 columns across ten tables, folded totalling 30 across nine, with the delta of one table and one column', p)
}

// ===================== SEAT C — lesson 4.3 =====================

/* ==================================================================
 * seat C — lesson 4.3 'The Design-Issues Census'
 * Database Management Systems ch.4 'Database Design and E-R Modeling'
 * (the EXAM-GAP LANE RUN 26 fire; orchestrator-writes per the standing
 * gateway-wall precedent).
 *
 * Every number is pinned in docs/research/dbms-ch04-wip/pin_check_db4.py
 * (99/99 GREEN pre-prose); v-db4C.ts recomputes the phantom census (4
 * witnessed triples, 8 admitted by the two binaries, 4 phantoms), the
 * aggregation arithmetic (screening_eval = 4 columns) and the entity-vs-
 * attribute verdicts from primitives.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN; the SKS 7e ch.7 design-issues ground is
 * absorbed, not copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9).
 * ================================================================== */

const c4C = {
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
const f4C = 'ui-sans-serif, system-ui, sans-serif'
const r4C = (v: number): number => Math.round(v * 10) / 10

const db4CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c4C.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4C(x)}" y="${r4C(y)}" font-family="${f4C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db4CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4C.ink, w = 2, dash = '',
): string =>
  `<line x1="${r4C(x1)}" y1="${r4C(y1)}" x2="${r4C(x2)}" y2="${r4C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db4CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r4C(x)}" y="${r4C(y)}" width="${r4C(w)}" height="${r4C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db4CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r4C(x)}" y="${r4C(y)}" width="${r4C(w)}" height="${r4C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db4CDiamond = (cx: number, cy: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<polygon points="${r4C(cx)},${r4C(cy - h / 2)} ${r4C(cx + w / 2)},${r4C(cy)} ${r4C(cx)},${r4C(cy + h / 2)} ${r4C(cx - w / 2)},${r4C(cy)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`

const db4CArrow = (x1: number, y1: number, x2: number, y2: number, color = c4C.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 9, by = y2 - uy * 9
  const px = -uy, py = ux
  return db4CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4C(x2)},${r4C(y2)} ${r4C(bx + px * 4)},${r4C(by + py * 4)} ${r4C(bx - px * 4)},${r4C(by - py * 4)}" fill="${color}"/>`
}

const db4CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the entity-vs-attribute decision tree */
const db4CFig1 = (): string => {
  const p: string[] = []
  p.push(db4CTxt(400, 26, 'THE ENTITY-VS-ATTRIBUTE GATE: DOES THE FACT CARRY FACTS OF ITS OWN?', 13, c4C.slate, 'middle', '700'))
  p.push(db4CRrect(320, 44, 160, 40, 8, c4C.panel, c4C.slate, 2.2))
  p.push(db4CTxt(400, 69, 'a fact about E', 11.5, c4C.ink, 'middle', '700'))
  p.push(db4CArrow(400, 84, 400, 108, c4C.slate, 2.2))
  p.push(db4CDiamond(400, 136, 210, 56, '#ffffff', c4C.amber, 2.2))
  p.push(db4CTxt(400, 132, 'does it have its own', 10.5, c4C.amber, 'middle', '700'))
  p.push(db4CTxt(400, 148, 'facts, limits, or life?', 10.5, c4C.amber, 'middle', '700'))
  // yes branch
  p.push(db4CArrow(295, 136, 200, 136, c4C.teal, 2.2))
  p.push(db4CTxt(246, 126, 'YES', 10.5, c4C.teal, 'middle', '700'))
  p.push(db4CRrect(40, 112, 150, 48, 8, c4C.panel, c4C.teal, 2.2))
  p.push(db4CTxt(115, 132, 'entity (or its own', 10, c4C.teal, 'middle', '700'))
  p.push(db4CTxt(115, 148, 'table via a split)', 10, c4C.teal, 'middle', '700'))
  // no branch
  p.push(db4CArrow(505, 136, 600, 136, c4C.slate, 2.2))
  p.push(db4CTxt(552, 126, 'NO', 10.5, c4C.slate, 'middle', '700'))
  p.push(db4CRrect(610, 112, 170, 48, 8, c4C.panel, c4C.slate, 2.2))
  p.push(db4CTxt(695, 132, 'attribute of E', 10.5, c4C.slate, 'middle', '700'))
  p.push(db4CTxt(695, 148, '(flatten if composite)', 9.5, c4C.mid, 'middle', '600'))
  // worked rows
  const rows: [string, string, string, string][] = [
    ['phone', 'several per member; arity is the world\u2019s', 'YES', 'multivalued → member_phone'],
    ['genre', 'true of the film alone, one value', 'NO', 'attribute of FILM (the 4.2 relocation)'],
    ['guest', 'identified only through its member', 'YES', 'weak entity COMPANION'],
    ['years_in_club', 'computed from joined_on', 'NO', 'derived attribute — store nothing'],
  ]
  for (const [i, r] of rows.entries()) {
    const y = 196 + i * 34
    p.push(db4CRrect(40, y, 740, 30, 4, '#ffffff', c4C.sep, 1.2))
    p.push(db4CTxt(90, y + 20, r[0], 10.5, c4C.ink, 'middle', '700'))
    p.push(db4CTxt(300, y + 20, r[1], 9.5, c4C.mid, 'middle', '600'))
    p.push(db4CTxt(520, y + 20, r[2], 10, r[2] === 'YES' ? c4C.teal : c4C.slate, 'middle', '700'))
    p.push(db4CTxt(650, y + 20, r[3], 9.5, c4C.mid, 'middle', '600'))
  }
  p.push(db4CTxt(400, 342, 'the gate is honest because it cites evidence: a YES must name the fact\u2019s own life, a NO must name its single home', 11.5, c4C.mid))
  return db4CSvg(800, 360, 'The entity versus attribute decision tree with four worked rows: phone yes to multivalued split, genre no to film attribute, guest yes to weak entity, years in club no to derived', p)
}

/* Fig 2 — the ternary and its phantom census */
const db4CFig2 = (): string => {
  const p: string[] = []
  p.push(db4CTxt(400, 26, 'SITS PRICED: 4 WITNESSED TRIPLES vs THE TWO BINARIES\u2019 8 ADMITTED', 13, c4C.slate, 'middle', '700'))
  // left: the ternary
  p.push(db4CRect(30, 60, 100, 38, c4C.panel, c4C.slate, 2))
  p.push(db4CTxt(80, 84, 'MEMBER', 10.5, c4C.ink, 'middle', '700'))
  p.push(db4CRect(30, 190, 100, 38, c4C.panel, c4C.slate, 2))
  p.push(db4CTxt(80, 214, 'HALL', 10.5, c4C.ink, 'middle', '700'))
  p.push(db4CRect(320, 120, 90, 38, c4C.panel, c4C.slate, 2))
  p.push(db4CTxt(365, 144, 'HOUR', 10.5, c4C.ink, 'middle', '700'))
  p.push(db4CDiamond(190, 144, 110, 62, '#ffffff', c4C.amber, 2.2))
  p.push(db4CTxt(190, 148, 'SITS', 11.5, c4C.amber, 'middle', '700'))
  p.push(db4CLine(130, 79, 158, 120, c4C.slate, 1.8))
  p.push(db4CLine(130, 209, 158, 168, c4C.slate, 1.8))
  p.push(db4CLine(245, 144, 320, 144, c4C.slate, 1.8))
  p.push(db4CRrect(30, 240, 380, 78, 6, c4C.panel, c4C.teal, 1.8))
  p.push(db4CTxt(220, 262, 'the ternary stores what the club SAW', 10.5, c4C.teal, 'middle', '700'))
  p.push(db4CTxt(220, 280, '(m1, Alpha, 6) · (m1, Beta, 8)', 9.5, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(220, 296, '(m3, Alpha, 8) · (m6, Beta, 6)', 9.5, c4C.mid, 'middle', '600'))
  // right: the two binaries
  p.push(db4CRrect(450, 60, 330, 258, 8, c4C.panel, c4C.red, 2))
  p.push(db4CTxt(615, 84, 'THE TWO-BINARY RECONSTRUCTION', 11, c4C.red, 'middle', '700'))
  p.push(db4CTxt(615, 106, 'pairs hold 4 + 4 rows — and admit', 10, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(615, 124, 'every member-hall pair × that hall\u2019s hours', 10, c4C.mid, 'middle', '600'))
  p.push(db4CRrect(480, 140, 120, 34, 4, '#ffffff', c4C.teal, 1.6))
  p.push(db4CTxt(540, 162, '4 witnessed', 10.5, c4C.teal, 'middle', '700'))
  p.push(db4CRrect(620, 140, 120, 34, 4, '#ffffff', c4C.red, 1.6))
  p.push(db4CTxt(680, 162, '4 phantoms', 10.5, c4C.red, 'middle', '700'))
  p.push(db4CTxt(615, 200, 'admitted 8 = witnessed 4 + phantoms 4:', 10.5, c4C.slate, 'middle', '700'))
  p.push(db4CTxt(615, 220, 'e.g. (m1, Beta, 6) — never seen, yet the pairs', 9.5, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(615, 236, 'entitle a reader to believe it; the ternary refuses', 9.5, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(615, 262, 'the binaries never LOSE a witnessed fact —', 9.5, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(615, 278, 'they lose only the refusal', 9.5, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(400, 342, 'the honest verdict: when a fact is genuinely three-way, only the ternary carries the club\u2019s refusals', 11.5, c4C.mid))
  return db4CSvg(800, 362, 'The ternary SITS diamond with four witnessed triples beside the two-binary panel admitting eight combinations of which four are phantoms the club never saw', p)
}

/* Fig 3 — aggregation */
const db4CFig3 = (): string => {
  const p: string[] = []
  p.push(db4CTxt(400, 26, 'AGGREGATION: EVALUATES JUDGES A SCREENING — THE RELATIONSHIP ITSELF', 13, c4C.slate, 'middle', '700'))
  // the box around SCREENS
  p.push(db4CRect(150, 70, 320, 110, 'none', c4C.amber, 2.2))
  p.push(db4CTxt(310, 92, 'the aggregation box', 10, c4C.amber, 'middle', '700'))
  p.push(db4CRect(160, 110, 90, 40, c4C.panel, c4C.slate, 2))
  p.push(db4CTxt(205, 134, 'FILM', 10.5, c4C.ink, 'middle', '700'))
  p.push(db4CRect(370, 110, 90, 40, c4C.panel, c4C.slate, 2))
  p.push(db4CTxt(415, 134, 'HALL', 10.5, c4C.ink, 'middle', '700'))
  p.push(db4CDiamond(310, 130, 100, 50, '#ffffff', c4C.amber, 2.2))
  p.push(db4CTxt(310, 134, 'SCREENS', 10, c4C.amber, 'middle', '700'))
  // MEMBER + EVALUATES
  p.push(db4CRect(30, 230, 100, 40, c4C.panel, c4C.slate, 2))
  p.push(db4CTxt(80, 254, 'MEMBER', 10.5, c4C.ink, 'middle', '700'))
  p.push(db4CDiamond(300, 250, 120, 50, '#ffffff', c4C.violet, 2.2))
  p.push(db4CTxt(300, 254, 'EVALUATES', 10, c4C.violet, 'middle', '700'))
  p.push(db4CLine(80, 230, 80, 180, c4C.slate, 1.8))
  p.push(db4CLine(80, 180, 150, 150, c4C.slate, 1.8))
  p.push(db4CLine(130, 250, 240, 250, c4C.slate, 1.8))
  p.push(db4CTxt(520, 250, 'a member judges A SCREENING —', 10, c4C.violet, 'middle', '700'))
  p.push(db4CTxt(520, 268, 'film + hall + hour, not the film or hall alone', 10, c4C.mid, 'middle', '600'))
  // reduction
  p.push(db4CArrow(200, 296, 240, 322, c4C.teal, 2.2))
  p.push(db4CRrect(244, 316, 320, 44, 6, c4C.panel, c4C.teal, 2))
  p.push(db4CTxt(404, 334, 'screening_eval(mid, fid, hid, hour)', 10.5, c4C.teal, 'middle', '700'))
  p.push(db4CTxt(404, 350, '4 columns — the member key + the relationship\u2019s key', 9.5, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(400, 384, 'without the box, EVALUATES would have to pick film or hall — and judge the wrong thing', 11.5, c4C.mid))
  return db4CSvg(800, 404, 'The aggregation diagram: the SCREENS relationship boxed between FILM and HALL, MEMBER connected by the EVALUATES diamond to the box, reducing to a four-column screening_eval table', p)
}

/* Fig 4 — the null-price ledger */
const db4CFig4 = (): string => {
  const p: string[] = []
  p.push(db4CTxt(400, 26, 'THE NULL\u2019S PRICE: FARID\u2019S MISSING CITY IN TWO DESIGNS', 13, c4C.slate, 'middle', '700'))
  // one-table design
  p.push(db4CRrect(40, 56, 330, 130, 8, c4C.panel, c4C.slate, 2))
  p.push(db4CTxt(205, 80, 'ONE TABLE — member(mid, name, city)', 11, c4C.slate, 'middle', '700'))
  const rows1: [string, string, string][] = [['m1 · Ana', 'Pune', ''], ['m5 · Esha', 'Delhi', ''], ['m6 · Farid', '— null —', '']]
  for (const [i, r] of rows1.entries()) {
    const y = 94 + i * 28
    p.push(db4CTxt(80, y, r[0], 10, c4C.mid, 'start', '600'))
    p.push(db4CTxt(300, y, r[1], 10, r[1].includes('null') ? c4C.red : c4C.mid, 'end', '600'))
  }
  p.push(db4CTxt(205, 190, 'cost: one null — and ch.3\u2019s three-valued logic rides every city query', 10, c4C.red, 'middle', '700'))
  // two-table design
  p.push(db4CRrect(420, 56, 340, 130, 8, c4C.panel, c4C.teal, 2))
  p.push(db4CTxt(590, 80, 'TWO TABLES — member_core + member_city', 11, c4C.teal, 'middle', '700'))
  p.push(db4CTxt(480, 104, 'm1 · Ana → (Pune)', 10, c4C.mid, 'start', '600'))
  p.push(db4CTxt(480, 124, 'm5 · Esha → (Delhi)', 10, c4C.mid, 'start', '600'))
  p.push(db4CTxt(480, 144, 'm6 · Farid → (no row at all)', 10, c4C.teal, 'start', '700'))
  p.push(db4CTxt(590, 190, 'cost: +1 table, +1 join on every city query — but no null', 10, c4C.teal, 'middle', '700'))
  // verdict
  p.push(db4CRrect(120, 220, 560, 44, 6, '#ffffff', c4C.amber, 2))
  p.push(db4CTxt(400, 240, 'the club\u2019s verdict: keep the nullable column', 11.5, c4C.amber, 'middle', '700'))
  p.push(db4CTxt(400, 256, 'ONE unknown fact does not justify a schema-wide join tax — the E-R answer is the optional attribute', 9.5, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(400, 292, 'the design issue is priced, not feared: nulls are cheap when rare, expensive when every row carries one', 11.5, c4C.mid))
  return db4CSvg(800, 312, 'Two designs for Farid\u2019s missing city: the one-table design with a null cell, the two-table design with no row and a join cost, and the club verdict keeping the nullable column', p)
}

/* Fig 5 — the design gate flowchart */
const db4CFig5 = (): string => {
  const p: string[] = []
  p.push(db4CTxt(400, 26, 'THE SEVEN-QUESTION DESIGN GATE — RUN IT BEFORE ANY DDL', 13, c4C.slate, 'middle', '700'))
  const qs: [string, string][] = [
    ['1 · every fact classified by kind?', 'key / simple / composite / multivalued / derived'],
    ['2 · every entity earns its rectangle?', 'the own-facts test — no free rectangles'],
    ['3 · every relationship earns its diamond?', 'degree honest: binary, ternary, recursive'],
    ['4 · every cardinality letter has a witness?', 'read from BOTH sides'],
    ['5 · every participation claim has a business rule?', 'total only where the data can keep it'],
    ['6 · every weak set truly lacks identity?', 'discriminator + owner key, or make it strong'],
    ['7 · the reduction\u2019s route counted?', '10/31 unfolded vs 9/30 folded — stated, not assumed'],
  ]
  for (const [i, r] of qs.entries()) {
    const y = 48 + i * 42
    p.push(db4CRrect(60, y, 520, 34, 6, '#ffffff', i % 2 ? c4C.teal : c4C.slate, 1.8))
    p.push(db4CTxt(90, y + 21, r[0], 10.5, i % 2 ? c4C.teal : c4C.slate, 'start', '700'))
    p.push(db4CTxt(596, y + 21, r[1], 8.8, c4C.mid, 'start', '600'))
  }
  p.push(db4CArrow(580, 48 + 6 * 42 - 8, 580, 48 + 6 * 42 + 30, c4C.amber, 2.2))
  p.push(db4CRrect(200, 342, 520, 36, 8, c4C.panel, c4C.amber, 2))
  p.push(db4CTxt(460, 365, 'ALL SEVEN GREEN → the DDL may be typed (4.2\u2019s cards run themselves)', 11, c4C.amber, 'middle', '700'))
  return db4CSvg(880, 398, 'The seven question design gate as seven stacked question rows with their short answers, ending in the all-green verdict that the DDL may be typed', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb4C: Lesson = {
  id: 'db-design-issues-census',
  number: '4.3',
  title: 'The Design-Issues Census',
  concepts: [
    'entity vs attribute decision', 'binary vs ternary relationships',
    'aggregation', 'weak vs strong choice', 'the null price', 'design gate',
  ],
  objectives: [
    'Run the own-facts test yourself: pick entity or attribute, then defend your verdict with evidence.',
    'Compute the phantom census that settles binary pairs versus a ternary relationship.',
    'Spot when a relationship is ABOUT a relationship, and price the aggregation.',
    'Argue both sides of the weak-versus-strong choice for a candidate entity set.',
    'Price the null\u2019s cost against the decomposition\u2019s join tax, using the club\u2019s own witness.',
    'Run the seven-question design gate before you type any DDL.',
  ],
  prerequisites: ['db-er-model-cardinality', 'db-reducing-er-to-relations'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9'],
  blocks: [
    {
      kind: 'para',
      text: 'You and a friend draw the same club. You draw it one way. Your friend draws it another way. Both drawings are honest. Only evidence can pick the winner. Picking the winner is this lesson. Lesson 4.2\u2019s recipe was mechanical on purpose, because 4.1\u2019s drawing had already made every judgment. Here you walk the judgments themselves. They are **design issues** — choices the notation leaves open, where two honest designers can draw two honest diagrams and only evidence decides. The club\u2019s census prices each choice on its own data. The own-facts test settles entity versus attribute. A counted phantom census settles binary versus ternary. The about-relationship test settles aggregation. The identity test settles weak versus strong. The null\u2019s ledger settles the decomposition question. Each issue ends in a verdict you can defend in one sentence. That one-sentence form is exactly what the exam\u2019s design questions reward.',
    },
    { kind: 'heading', text: 'Entity or Attribute: the Own-Facts Test' },
    {
      kind: 'para',
      text: 'The first design issue is the smallest and the most frequent. A fact can live inside another thing\u2019s row, like a nickname scribbled beside a name. Or it can need a home of its own. So: is this fact an ATTRIBUTE of an entity, or does it deserve to be an ENTITY (or its own table)? The club\u2019s **own-facts test** is one question — does the fact carry facts, limits, or a life of its own? — and every verdict must cite evidence. Run it on the club. The phone fact passes. It is multivalued (Ana holds two numbers), the arity belongs to the world rather than the schema, and it reduces to its own member_phone table. The genre fact fails. Kantara is action whether or not anyone borrows it. One value, one home — an attribute of FILM, exactly the relocation 4.2 executed. The guest fact passes on identity grounds. A companion is identified only through its member; that is the weak-entity machinery of 4.1. The years_in_club fact fails doubly. It is computed, single-valued, and a lie the moment you store it.',
    },
    { kind: 'figure', caption: 'The entity-versus-attribute gate with four worked rows: phone (YES — the multivalued split), genre (NO — the film attribute), guest (YES — the weak entity), years_in_club (NO — derived, store nothing).', svg: db4CFig1() },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The attribute that secretly wants to be an entity',
      text: 'Here is the classic trap. A fact LOOKS like a plain column. Then it grows opinions. Genre sat in the loan table for three chapters, harmless — until two borrowings of one film disagreed. The gate\u2019s YES answers are cheap early and expensive late. Promote a fact to its own table before rows exist, and it costs one drawing edit. Promote it after, and it costs the migration that 4.2\u2019s reckoning priced. When in doubt, ask one thing: what happens when two rows disagree about this fact? If disagreement is possible, the fact wants a home of its own.',
    },
    { kind: 'heading', text: 'Binary or Ternary: the Phantom Census' },
    {
      kind: 'para',
      text: 'Here is a picture to hold onto. You keep two little lists. One says who sat where. One says which hall was open when. Each list is true. Now glue the lists together — they start claiming things nobody ever saw. That trap is where this issue lives. The second issue decides a relationship\u2019s DEGREE. The club\u2019s SITS question — which member sat in which hall at which hour — can be drawn two ways: one ternary diamond, or two binary pairs (Member–Hall, Hall–Hour). 4.1 deferred the choice to arithmetic; here it is. Witness the club\u2019s evening: four triples seen — (m1, Alpha, 6), (m1, Beta, 8), (m3, Alpha, 8), (m6, Beta, 6). The ternary stores exactly those four rows. The two binaries hold four member-hall pairs and four hall-hour pairs. A reader joining them is entitled to EIGHT (member, hall, hour) combinations: every witnessed member-hall pair crossed with that hall\u2019s hours. Four of the eight were never witnessed. That gap is the **phantom census** — a counted set of combinations a design admits but nobody saw: 8 admitted − 4 witnessed = 4 phantoms.',
    },
    {
      kind: 'derivation',
      title: 'The phantom census, computed from what the club saw',
      statement: 'Four SITS triples were witnessed. The two-binary reconstruction holds (member, hall) and (hall, hour) pairs. Count what the pairs admit. Then count what they refuse.',
      steps: [
        { label: 'the witness', formula: '\\text{triples} = \\{(m_1, \\alpha, 6), (m_1, \\beta, 8), (m_3, \\alpha, 8), (m_6, \\beta, 6)\\}', explanation: 'Four honest facts the club saw. It can name each one.' },
        { label: 'the pairs the binaries keep', formula: '|(m,h)| = 4,\\quad |(h,t)| = 4', explanation: 'member-hall pairs: (m1,Alpha), (m1,Beta), (m3,Alpha), (m6,Beta). Hall-hour pairs: (Alpha,6), (Alpha,8), (Beta,6), (Beta,8).' },
        { label: 'what joining the pairs admits', formula: '\\text{admitted} = \\sum_{(m,h)} |\\text{hours}(h)| = 4 \\times 2 = 8', explanation: 'each of the four member-hall pairs crosses with its hall\u2019s two hours. That makes eight combinations a reader may believe.' },
        { label: 'the phantom count', formula: '\\text{phantoms} = 8 - 4 = 4', explanation: 'combinations like (m1, Beta, 6): no eye saw them, yet the pairs entitle them, and the reconstruction cannot refuse them.' },
        { label: 'the losslessness check', formula: '\\text{witnessed} \\subseteq \\text{admitted} \\Rightarrow \\text{no fact is lost}', explanation: 'the binaries lose nothing the club saw. They lose only the REFUSAL — the power to say "this never happened".' },
      ],
      result: '8 admitted, 4 witnessed, 4 phantoms. When a fact is genuinely three-way, only the ternary carries the club\u2019s refusals.',
    },
    { kind: 'figure', caption: 'The phantom census priced: the ternary\u2019s four witnessed triples against the two binaries\u2019 eight admitted combinations — four of them phantoms the club never saw.', svg: db4CFig2() },
    {
      kind: 'para',
      text: 'The census also gives you the honest WHEN. Binary pairs suffice exactly when one participant is determined by the others. Say the club only ever recorded WHERE each member sat, never when. Then the member-hall pair is the whole fact, and the ternary would be ceremony. The judgment question is simple: does the third leg carry independent information? The phantom census prices the answer. GATE\u2019s papers love this question in its general form — "when can a ternary be replaced by binary relationships?" The counted answer (only without loss of refusals) earns the mark. The reflex answer ("never"/"always") loses it.',
    },
    { kind: 'heading', text: 'Aggregation: a Relationship About a Relationship' },
    {
      kind: 'para',
      text: 'A quick scene before the word. You do not praise movies in general. You praise that one evening — this film, in this hall, at this hour. Now the third issue can land. It surfaces when a fact is ABOUT an association rather than about its participants. The club wants members to evaluate screenings. Not films in the abstract. Not halls in general. THIS film in THIS hall at THIS hour. Draw EVALUATES(Member, Film) or EVALUATES(Member, Hall) and you judge the wrong thing. Draw a ternary EVALUATES(Member, Film, Hall) and you cannot name the hour. The E-R answer is **aggregation**: box the SCREENS relationship, treat the box as a thing, and hang EVALUATES(Member, SCREENS) off the box. The notation\u2019s promise is friendly. A relationship can be an entity when the design genuinely needs one.',
    },
    { kind: 'figure', caption: 'The aggregation diagram: SCREENS boxed as a thing, EVALUATES attached to the box, reducing to screening_eval(mid, fid, hid, hour) — four columns, the member key plus the relationship\u2019s key.', svg: db4CFig3() },
    {
      kind: 'para',
      text: 'The reduction states the aggregation\u2019s price exactly. The boxed SCREENS reduces (rule three) to screening(fid, hid, hour). The EVALUATES relationship reduces to screening_eval(mid, fid, hid, hour) — four columns, the member key concatenated with the relationship\u2019s own key. Without the aggregation, the club\u2019s two workarounds each mis-price. EVALUATES(Member, Film) loses the hall and the hour: a member judging "Kantara" after a bad projection in Alpha condemns the film everywhere. A ternary over Member–Film–Hall still misses the hour. The four-column table is the smallest honest home for the judgment. The aggregation is not decoration; it is the identity arithmetic itself.',
    },
    { kind: 'heading', text: 'Weak or Strong: the Identity Judgment' },
    {
      kind: 'para',
      text: 'Scene first. A card has a number printed on it — the world minted that number, and anyone can read it. A guest has no number at all; only the club\u2019s list names them. Two different lives. The fourth issue revisits 4.1\u2019s weak machinery as a CHOICE. COMPANION is honest as weak. A guest\u2019s identity is borrowed, and the discriminator name is only owner-unique. Invent a companion_id, and you model an identity the club never issues — the id would be an invention pretending to be a fact. CARD is honest as strong. card_no is printed on the physical card, unique across the club, an identity the world itself maintains. Here is the judgment, the **identity test**: does the world already identify this thing, or does only the DESIGN identify it? Go weak where the world borrows identity (companions, order line-items, dependent records). Go strong where the world mints it (cards, invoices with serial numbers, members with ids). 4.2\u2019s L4 exercise priced the failed CARD-as-weak proposal. The general rule stands: never borrow weakness a set does not have, and never mint strength it cannot defend.',
    },
    { kind: 'heading', text: 'The Null\u2019s Price: Decomposition Against the Join Tax' },
    {
      kind: 'para',
      text: 'One blank line in your address book. Do you buy a whole second notebook to avoid it? Hold that thought — it is the whole issue. The fifth issue is the quiet one. Farid\u2019s city is unknown — the shipped world\u2019s one null. One design keeps city nullable in member. The price is ch.3\u2019s three-valued logic riding every city query (Farid survives neither city = \u2018Pune\u2019 nor city <> \u2018Pune\u2019). The other design decomposes: member_core(mid, name) plus member_city(mid, city). Farid simply has no city row; no null exists, and every query over member_city is two-valued. The honest ledger prices BOTH. The nullable column costs one null and a three-valued caveat. The decomposition costs one table and one join on EVERY city query, forever. The club\u2019s verdict: one unknown fact does not justify a schema-wide join tax. Keep the nullable column. Document it. Reserve decomposition for columns that are null MOST of the time.',
    },
    { kind: 'figure', caption: 'The null\u2019s ledger: Farid\u2019s row under both designs — one red null against one extra table and a permanent join tax — and the club\u2019s verdict keeping the nullable column.', svg: db4CFig4() },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The design issues are a census, not a checklist',
      text: 'a checklist is run once; a census is recomputed whenever the world changes. The club\u2019s verdicts — phone splits, genre as film-fact, the ternary SITS, the boxed SCREENS, the borrowed companion identity, the nullable city — are honest FOR THIS WORLD and this data. New business (members renting projectors, city-wise fee schedules) reopens specific issues, and the gate below re-runs in minutes. That is why this lesson ships the REASONING with every verdict. The reasoning is the reusable part.',
    },
    { kind: 'heading', text: 'The Seven-Question Design Gate' },
    {
      kind: 'para',
      text: 'Before a long drive, you walk around the car once. The design gate is that walk, and it comes before you type DDL. The chapter\u2019s craft compresses into one procedure. Seven questions. Each is answerable from the drawing plus a business witness. Each maps onto a lesson of this chapter. Each is exam-checkable, because the gate IS the marking scheme of every design question. The club runs it against its own drawing. All seven answer green, and 4.2\u2019s cards may run.',
    },
    { kind: 'figure', caption: 'The seven-question design gate: kinds classified, entities earned, relationships earned, cardinalities witnessed, participation ruled, weakness defended, route counted — all green before DDL.', svg: db4CFig5() },
    {
      kind: 'algorithm',
      title: 'The design gate, as the club runs it',
      note: 'each question cites the lesson that priced it. A NO answer sends you back to that lesson — never onward.',
      lines: [
        { code: 'Q1 — every fact classified by kind?', note: 'key / simple / composite / multivalued / derived — 4.1\u2019s five-kind census' },
        { code: 'Q2 — every entity earns its rectangle?', note: 'the own-facts test of 4.3\u2019s first issue; no free rectangles' },
        { code: 'Q3 — every relationship earns its diamond?', note: 'degree honest — binary, ternary (phantom census), recursive (roles)' },
        { code: 'Q4 — every cardinality letter has a witness?', note: 'read from BOTH sides; 4.1\u2019s far-end rule' },
        { code: 'Q5 — every participation claim has a business rule?', note: 'total only where the data can keep the promise — 4.1\u2019s claim law' },
        { code: 'Q6 — every weak set truly lacks identity?', note: 'discriminator + owner key, or promote to strong — 4.1 + 4.3\u2019s identity test' },
        { code: 'Q7 — the reduction\u2019s route counted?', note: '10/31 unfolded vs 9/30 folded, STATED — 4.2\u2019s audit arithmetic' },
        { code: 'ALL GREEN → run the nine reduction cards; type the DDL', note: 'the gate is the chapter compressed into one procedure' },
      ],
    },
    {
      kind: 'example',
      title: 'Decide seat_number: attribute of SITS, or an entity SEAT?',
      steps: [
        'Take the fact: every (member, hall, hour) sitting happens in a numbered seat — 14, 15, 21.',
        'Now, run the own-facts test: does seat_number carry facts of its own?',
        'So, it does. A seat has a row and a column, an accessibility flag (the wheelchair spaces), maybe a sight-line class priced by the fee committee. The club wants to query these facts WITHOUT a sitting attached: "which seats are accessible?" must not require a witnessed sit.',
        'Check the identity: the world mints seats — the hall numbers its chairs physically, and (hid, seat_no) is a world-minted identity.',
        'Hence the verdict: SEAT(hid, seat_no, row, col, accessible) is a strong entity set owned by the hall. SITS gains a seat reference — the fact earned its rectangle, and the census below prices the table it adds.',
      ],
      answer: 'SEAT is a strong entity — the own-facts test YES with world-minted identity; SITS references it, not the bare number.',
    },
    {
      kind: 'para',
      text: 'The seat walk carries one more lesson about the gate\u2019s economics. An earned entity is never free. SEAT adds a table (the reduction\u2019s rule one prices it at five columns), a foreign key inside SITS, and one more join when the club asks "who sat where" with seat detail. The gate\u2019s Q2 therefore cuts BOTH ways: no free rectangles, but also no free refusals. If the club genuinely needs accessibility queries on quiet Tuesday afternoons with nobody sitting, the entity earns its keep. If the seat number is never queried alone, an attribute would have been the cheaper honesty. The judgment is priced, not guessed. The priced answer is why the club\u2019s fee committee could finally fix sight-line pricing without a schema migration.',
    },
    {
      kind: 'para',
      text: 'Notice, finally, how the aggregation and the seat verdict compose. The club may one day EVALUATE a seat\u2019s comfort at a screening — a judgment about (screening, seat), where the seat reference rides inside the boxed relationship. The notation permits it, because the aggregation\u2019s box can contain any relationship, including one that references entities. The reduction prices it, because the box\u2019s key grows by the seat\u2019s columns exactly as 4.2\u2019s union-key arithmetic predicts. Design issues do not live alone; they compose. The craft is running the instruments in the order the dependencies demand. Degree first. Then the box. Then the reduction\u2019s count. Then the DDL.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The reflex verdicts that lose marks',
      text: 'Three reflexes account for most lost marks on design questions. The ALWAYS-TERNARY reflex decomposes every three-way fact into pairs before counting — the phantom census exists to stop exactly that. The ALWAYS-STRONG reflex mints an id for anything a query mentions — the identity test exists to stop that (an id is a claim the world must back). And the ALWAYS-DECOMPOSE reflex splits any table containing a null — the null\u2019s ledger exists to price that honestly. Every reflex answers before the evidence speaks. The club\u2019s instruments are the discipline of counting first.',
    },
    {
      kind: 'para',
      text: 'The reflexes share an anatomy worth naming once. Each one optimises a SINGLE virtue — simplicity, or key stability, or two-valued logic — while pricing its cost to zero. The design-issues census is the standing correction. Every virtue has a price column, and the craft is reading the whole ledger before you sign. A designer who can say "this decomposition buys two-valued queries at one table and one permanent join, and our nulls are rare" has internalised the chapter. Whatever the world. Whatever the exam\u2019s costume on it.',
    },
    { kind: 'heading', text: 'The Five Verdicts, Priced in One Census' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Design issue',
      text: 'A **design issue** is a choice the E-R notation leaves open — entity or attribute, binary or ternary, box or no box, weak or strong, null or decompose. Two honest designers may draw two honest diagrams. Only EVIDENCE picks the winner: a counted census, a business witness, an identity test. In five-year-old words: it is a question the drawing cannot answer by itself, so you count things and let the numbers decide. The club\u2019s five verdicts below are that evidence, priced.',
    },
    {
      kind: 'table',
      caption: 'The design-issues census: every verdict, its instrument, and its one-sentence defence.',
      head: ['Issue', 'The choice', 'The instrument', 'The verdict and its defence'],
      rows: [
        ['phone', 'attribute or entity', 'the own-facts test', 'multivalued attribute → the member_phone split: the arity is the world\u2019s, not the schema\u2019s'],
        ['genre', 'where does it live', 'the single-home test', 'attribute of FILM: Kantara is action whether or not anyone borrows it — 4.2 relocated it'],
        ['SITS degree', 'ternary or two binaries', 'the phantom census', 'ternary: 8 admitted − 4 witnessed = 4 phantoms — only the ternary carries the refusals'],
        ['EVALUATES', 'about film, hall, or the screening', 'the about-relationship test', 'aggregation: screening_eval(mid, fid, hid, hour) — the judgment\u2019s 4-column honest home'],
        ['COMPANION vs CARD', 'weak or strong', 'the identity test', 'COMPANION weak (borrowed identity), CARD strong (card_no is world-minted)'],
        ['Farid\u2019s city', 'null or decompose', 'the null\u2019s ledger', 'keep nullable: one unknown ≠ +1 table and a permanent join — decompose only when nulls dominate'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the census as a whole and a pattern emerges. Every instrument is COUNTED or WITNESSED — a phantom count, an identity provenance, a null arithmetic, an arity fact. No verdict rests on taste. None would survive without its evidence. That is the chapter\u2019s deepest habit. The E-R notation permits anything. The design-issues census is where the club LEARNS what its world permits. The same pattern scales. Chapter 5\u2019s normalization census prices decompositions with functional dependencies, exactly as this lesson priced them with phantoms and joins.',
    },
    { kind: 'heading', text: 'Judgment in the Exam Room: the Three Question Forms' },
    {
      kind: 'para',
      text: 'A closing word on how the three question forms interleave with 4.1 and 4.2\u2019s material, because papers rarely test the issues in isolation. A single conversion question can carry a definition mark (the weak entity\u2019s definition), an application mark (reduce the drawn world correctly), and a judgment mark (justify one chosen verdict). The gate\u2019s seven questions are exactly those marks, in order. So the club\u2019s rehearsal never runs one form alone. The exercises below mix definition, application and trap in the same set. The full-mark habit is the one the chapter\u2019s engines enforce. State the instrument. Apply it. Count it. Only then answer.',
    },
    {
      kind: 'para',
      text: 'The design issues reach the exam in three stable forms, and the club rehearses all three. The definition form asks for the instrument in one line. Define aggregation. State when a ternary may be decomposed. Distinguish a weak entity from a strong one. The terms block above is your answer sheet. The application form hands you a small world and asks for a verdict with justification: "should the hostel\u2019s visitor be a weak entity?" The full-mark answer runs the test aloud, cites the witness, and states the verdict in one sentence — exactly as the club\u2019s exercises below do. The trap form ships a design and asks what breaks. The rating-on-screening proposal of the L6 exercise is the classic: one rating per screening, history overwritten, the judgment\u2019s arity violated.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'State the INSTRUMENT first (the own-facts test, the phantom census, the identity test, the null\u2019s ledger) — the examiner is marking the method, not just the verdict;',
        'apply it to the GIVEN world with the GIVEN witnesses — never the club\u2019s members when the paper\u2019s world has patients or students;',
        'COUNT where the instrument counts — phantoms, columns, joins, nulls. A number with its derivation earns the mark the adjective loses;',
        'STATE the verdict in one sentence a designer could act on — "keep the nullable column; decompose when nulls dominate" — then scope it: for THIS world, at THIS arity;',
        'NAME the chapter the wrong answer belongs to. The stored-average belongs to ch.5\u2019s anomaly census; the phantom, to the join\u2019s closure — examiners reward candidates who know WHERE each disease is formally diagnosed.',
      ],
    },
    {
      kind: 'example',
      title: 'A fresh world, one instrument: the hostel\u2019s visitor register',
      steps: [
        'Take the world: a hostel keeps VISITOR(vid, name) and ROOM(rid, floor). Each visit is a guest staying in a room over dates.',
        'Now, run the degree question: is a stay (visitor, room) or (visitor, room, date-range)?',
        'So, count the phantom. Say a visitor stayed in the same room in two different weeks. The pair (visitor, room) cannot keep both stays — the pairs admit ONE stay per pair while the club witnessed two.',
        'Check the reduction: stays(vid, rid, from, to) with the pair PLUS the date in the key — the screening-hour promotion exactly.',
        'Hence the verdict transfers. Any relationship whose pairs repeat needs its descriptive time inside the key — the instrument generalises because it is counted.',
      ],
      answer: 'stays(vid, rid, from, to), key the pair plus the dates — the phantom arithmetic drives the promotion.',
    },
    {
      kind: 'para',
      text: 'The hostel walk shows why this lesson closes the chapter. Every instrument runs on a FRESH world without modification. The own-facts test does not care whether the entity is a member or a student. The phantom census does not care whether the third leg is an hour or a week. The identity test does not care whether the world mints card numbers or bed numbers. The issues are few. The instruments are portable. The evidence is always local. That is the whole craft of database design compressed into one chapter\u2019s promise: draw honestly, reduce mechanically, judge with numbers.',
    },
    {
      kind: 'para',
      text: 'The design-issues census also earns its place in the book\u2019s spine by showing what the coming chapter inherits. Chapter 5\u2019s normalization will open with an anomaly census on a badly designed relation — and every anomaly it prices is a design issue this lesson refused. The genre column living in loan (update anomalies waiting). The stored rating (the arity violation). The invented companion_id (a candidate key the world never declares). If you ran this chapter\u2019s gate, you will recognize chapter 5\u2019s diseases on sight — the design issues are their prevention, and normalization repairs schemas that a design gate would never have shipped. The converse is the chapter\u2019s quiet warning. A schema that skipped the gate carries its design debts silently, and chapter 5 is where the interest comes due.',
    },
    {
      kind: 'para',
      text: 'One habit this lesson leaves you is the discipline of the REVISITED verdict. Every judgment in the census carries its date: the club decided phone splits, genre relocations and the nullable city for THIS world at THIS data — and the gate is designed to be re-run, not archived. When the club\u2019s world changes (a second hall, city-wise fees, guest badges with serials), the specific issue reopens. The same instrument re-prices it in minutes, and the schema changes only where the evidence moved. Databases outlive their designers\u2019 assumptions; the gate is how a design stays as honest as its data. Keep the census beside the schema — verdict, instrument, witness, date. That one page holds the design\u2019s provenance, and a provenance page is worth more at review time than any diagram.',
    },
    {
      kind: 'para',
      text: 'One last audit closes the chapter the way 4.2 closed its recipe: with the honest division of labour. 4.1 drew and witnessed. 4.2 reduced and counted. 4.3 judged and priced. The three lessons\u2019 outputs compose into the club\u2019s schema — ten tables, thirty-one columns unfolded, nine and thirty folded, every key honest, every verdict evidenced. The composition is auditable end to end. From any column in any table you can walk back through the recipe card to the diamond or oval that priced it. From there you can walk to the business witness that earned it. No column is an orphan; no key is a guess. That walkability is the design\u2019s real product. The exam\u2019s design questions — whatever world they dress it in — ask for exactly one walk. Practice the walk once on the club, and you own it for every world the papers will ever dress it in.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the exams live',
      text: 'UGC-NET\u2019s unit 4 line continues past the diagram into exactly these issues. The "data modeling: entity-relationship diagram" questions ask when an attribute becomes an entity, when a ternary is needed, what aggregation is for. GATE\u2019s section 9 folds the design judgment into its normalization questions — a wrong entity-attribute call SURFACES as an anomaly in chapter 5\u2019s census. University papers ask the three classic forms: define aggregation and when it is needed; entity vs attribute with justification; when may a ternary be decomposed. The club\u2019s counted answers are the full-mark form.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Own-facts test', def: 'the entity-vs-attribute gate. Ask: does the fact carry facts, limits, or a life of its own? Every verdict cites evidence.' },
        { term: 'Phantom', def: 'a combination the binary-pair reconstruction admits but the club never witnessed. Count it: 8 admitted − 4 witnessed = 4.' },
        { term: 'Aggregation', def: 'boxing a relationship so another relationship may be ABOUT it. It reduces by concatenating the member key onto the relationship\u2019s key.' },
        { term: 'Optional attribute', def: 'the nullable-column answer to a rare unknown (Farid\u2019s city). Price it against the decomposition\u2019s permanent join tax.' },
        { term: 'Identity test', def: 'weak where the world borrows identity; strong where the world mints it. Never borrow weakness. Never mint unearned strength.' },
        { term: 'Design gate', def: 'the seven-question procedure you run before any DDL. All seven green, or you go back to the lesson that priced the failure.' },
      ],
    },
    { kind: 'formula', name: 'The phantom census', latex: '\\text{phantoms} = \\text{admitted} - \\text{witnessed} = 8 - 4 = 4', note: 'admitted = Σ over witnessed (member, hall) pairs of that hall\u2019s hours. The ternary refuses all four' },
    { kind: 'formula', name: 'The aggregation reduction', latex: 'T_{\\text{eval}}(\\text{key}(M), \\text{key}(R)),\\; |T_{\\text{eval}}| = 1 + 3 = 4', note: 'screening_eval(mid, fid, hid, hour) — the member key plus the boxed relationship\u2019s own key' },
    { kind: 'formula', name: 'The null\u2019s ledger', latex: '1\\ \\text{null} + \\text{3VL caveat} \\;\\text{vs}\\; +1\\ \\text{table} + 1\\ \\text{join forever}', note: 'the club\u2019s verdict: one unknown fact does not buy a schema-wide join tax' },
    { kind: 'formula', name: 'The own-facts test', latex: '\\text{facts of its own} \\Rightarrow \\text{entity or split};\\quad \\text{one home} \\Rightarrow \\text{attribute}', note: 'phone YES (splits), genre NO (film\u2019s fact), guest YES (weak), age NO (derived)' },
    {
      kind: 'quiz',
      title: 'Self-check 4.3',
      items: [
        {
          q: 'The club must model each member\u2019s several phone numbers. What verdict does the own-facts test give?',
          options: [
            'YES: the arity is the world\u2019s business — a multivalued attribute that prices its own member_phone table',
            'attribute of MEMBER — phones are simple facts',
            'derived attribute — computed from the member\u2019s id',
            'a relationship between MEMBER and PHONE as a strong entity',
            'ignore it: phones change too often to store',
          ],
          answer: 0,
          explain: 'The own-facts test says the fact carries a life of its own: several values per member, and the arity is not fixed by the schema. So it prices the multivalued split of 4.2 — an attribute KIND, not a strong entity with an invented id.',
        },
        {
          q: 'The SITS witness holds 4 triples. The two binaries hold 4 + 4 pairs. How many (member, hall, hour) combinations do the pairs ADMIT — and what are the extra ones called?',
          options: [
            '4 admitted; no extras — the pairs are lossless and complete',
            '8 admitted; the 4 extras are phantoms — combinations never witnessed that the pairs cannot refuse',
            '6 admitted; the extras are join artifacts',
            '8 admitted; they are all witnessed facts stored twice',
            '16 admitted; the extras are the cross product\u2019s remainder',
          ],
          answer: 1,
          explain: 'Admitted = Σ over witnessed member-hall pairs of that hall\u2019s hours = 4 × 2 = 8. Then 8 − 4 witnessed = 4 phantoms. The binaries lose no witnessed fact — they lose only the refusal.',
        },
        {
          q: 'Members judge a SCREENING — this film in this hall at this hour. Which design prices the judgment honestly?',
          options: [
            'EVALUATES(Member, Film) — the film is what they judge',
            'AGGREGATION: box SCREENS, hang EVALUATES(Member, SCREENS) off the box — it reduces to screening_eval(mid, fid, hid, hour), 4 columns',
            'EVALUATES(Member, Hall) — the venue made the evening',
            'a ternary EVALUATES(Member, Film, Hall) — enough to name the evening',
            'a comment column on film — the cheapest home',
          ],
          answer: 1,
          explain: 'The judgment is ABOUT the relationship itself. The box carries the relationship\u2019s identity (fid, hid, hour), and the member key concatenates onto it — 4 columns. The workarounds judge the wrong thing, or they miss the hour.',
        },
        {
          q: 'A designer proposes CARD as a weak entity owned by MEMBER. What does the identity test say?',
          options: [
            'correct: a card exists only through its member',
            'correct: weak sets reduce more cheaply',
            'wrong: card_no is printed on the physical card and unique club-wide — the world mints its identity, so CARD is strong',
            'wrong: cards should be multivalued attributes of member',
            'wrong: CARD needs no table at all',
          ],
          answer: 2,
          explain: 'The test asks whether the WORLD identifies the thing. card_no is a world-minted, club-unique identity, so CARD is strong; HOLDS is an ordinary 1:1. Only COMPANION (whose name is owner-unique at best) earns the borrowed identity.',
        },
        {
          q: 'Farid\u2019s city is unknown. The club keeps city nullable in member rather than decomposing into member_core + member_city. Why is that the priced verdict?',
          options: [
            'because nulls are forbidden in the E-R model',
            'because decomposing would lose Farid\u2019s row entirely',
            'because varchar(15) cannot be split across tables',
            'because member_city would violate a foreign key',
            'because ONE unknown fact does not justify +1 table and a permanent join on every city query — the nullable column plus a documented caveat is cheaper',
          ],
          answer: 4,
          explain: 'The null\u2019s ledger prices both sides: one null and a three-valued caveat, against a schema-wide join tax. Decomposition earns its keep only when nulls DOMINATE a column — not for the club\u2019s one unknown city.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 4.3 — graded from verdict recall to design defence',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the own-facts test in one sentence and name its two verdicts.',
              solution: [
                'Sol. Split: the question, then the branches.',
                'Take the test: does the fact carry facts, limits, or a life of its own?',
                'Now, the verdicts: YES → an entity or its own table (the split). NO → an attribute of the owning entity.',
                'Hence every verdict must cite evidence — a YES names the fact\u2019s own life, a NO names its single home.',
              ],
              answer: 'own facts, limits, or life? YES → entity/own table; NO → attribute',
            },
            {
              q: 'What is a phantom, in the club\u2019s census?',
              solution: [
                'Sol. Split: define, then count.',
                'Take the definition: a combination the binary-pair reconstruction admits but the club never witnessed.',
                'Now, the count: 8 admitted − 4 witnessed = 4 phantoms.',
                'Hence the phantom is not a stored row. It is a false belief the reconstruction cannot refuse.',
              ],
              answer: 'an admitted-but-never-witnessed combination; the club counts 4',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Classify with the own-facts test: seat_number in SITS, hall_name, hours_since_release, genre.',
              solution: [
                'Sol. Split: one verdict per fact, each with evidence.',
                'Take seat_number: it has its own facts (seat rows, accessibility). YES — an entity SEAT, or at least its own table.',
                'Now, hall_name: one value, true of the hall alone — NO, attribute of HALL.',
                'So, hours_since_release: computed from release_date and now — NO, derived, store nothing.',
                'Hence genre: one value, true of the film — NO, attribute of FILM (4.2\u2019s relocation).',
              ],
              answer: 'seat_number YES, hall_name NO, hours_since_release NO (derived), genre NO',
            },
            {
              q: 'Why does EVALUATES(Member, Film) mis-price the screening judgment?',
              solution: [
                'Sol. Split: name the lost information.',
                'Take the judgment: about THIS film in THIS hall at THIS hour.',
                'Now, EVALUATES(Member, Film) keeps only the member-film pair. The hall and the hour vanish.',
                'So, a member judging Kantara after a bad projection in Alpha condemns the film EVERYWHERE. That is the wrong generalisation.',
                'Hence the honest home is the aggregation table screening_eval(mid, fid, hid, hour).',
              ],
              answer: 'it loses the hall and hour — the judgment generalises over venues it never judged',
            },
            {
              q: 'Give the one-sentence identity test and apply it to COMPANION and CARD.',
              solution: [
                'Sol. Split: the sentence, then the two applications.',
                'Take the test: does the WORLD identify this thing, or does only the DESIGN identify it?',
                'Now, COMPANION: the world identifies guests only through their member. Borrowed identity — weak.',
                'Hence CARD: card_no is printed on the physical card, club-unique. World-minted identity — strong.',
              ],
              answer: 'world-minted → strong; design-only → weak — COMPANION weak, CARD strong',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Reduce the aggregation EVALUATES(Member, SCREENS) to its table and key, and verify the column arithmetic.',
              figures: [{ caption: 'The aggregation reduction: the boxed SCREENS key (fid, hid, hour) with the member key concatenated. screening_eval(mid, fid, hid, hour) — 4 columns.', svg: db4CSolF1() }],
              solution: [
                'Sol. Split: reduce the box, then the relationship about it.',
                'Take the box: SCREENS reduces to screening(fid, hid, hour). The relationship\u2019s key is the triple.',
                'Now, EVALUATES attaches a member: the table carries the member key PLUS the relationship\u2019s key.',
                'So, screening_eval(mid, fid, hid, hour): 1 + 3 = 4 columns.',
                'Hence the key is the 4-part union — one row per (member, screening) judgment. No duplicates.',
              ],
              answer: 'screening_eval(mid, fid, hid, hour), PK the 4-part union — 1 + 3 = 4 columns',
            },
            {
              q: 'The club considers replacing SITS with the two binaries to save a table. Price the proposal with the census and give the verdict.',
              figures: [{ caption: 'The phantom verdict board: 8 admitted against 4 witnessed — the 4 phantoms are the proposal\u2019s price, and the saved table is not worth a false belief.', svg: db4CSolF2() }],
              solution: [
                'Sol. Split: compute the savings, then the cost.',
                'Take the savings: one table and three columns — sits(mid, hid, hour) disappears.',
                'Now, the cost: the pairs admit 8 combinations against 4 witnessed. 4 phantoms enter every downstream query.',
                'So, the club would save one small table and buy four false beliefs.',
                'Hence the verdict: refused — the ternary\u2019s three columns are the price of the club\u2019s refusals, and refusals are what a database is FOR.',
              ],
              answer: 'save 1 table/3 columns, buy 4 phantoms — refused',
            },
            {
              q: 'When are the two binary pairs HONEST replacements for a ternary? Give the criterion and a club example.',
              solution: [
                'Sol. Split: the criterion, then the witness.',
                'Take the criterion: binary pairs suffice exactly when one participant is determined by the others — when the third leg carries no independent information.',
                'Now, the club example: say the club recorded only WHERE each member sits (member, hall). The hour leg never varied independently for a member-hall pair. Pairs suffice, and a ternary would be ceremony.',
                'So, the phantom census of that world would count 0 phantoms: admitted = witnessed.',
                'Hence the honest test is counted, not felt: decompose when the census says phantom-free.',
              ],
              answer: 'when the third leg is determined by the others — the census reads 8 = 8, zero phantoms',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A designer wants every column NOT NULL and proposes decomposing member into member_core + member_city to kill Farid\u2019s null. Run the full ledger and give the verdict with its scope.',
              figures: [{ caption: 'The null ledger with both designs priced: one null plus a three-valued caveat against one extra table and a join on every city query, forever.', svg: db4CSolF3() }],
              solution: [
                'Sol. Split: price both designs, then scope the verdict.',
                'Take the nullable design: 1 null, the three-valued caveat on city queries (Farid survives neither = nor <>), 1 table, 4 columns, no joins.',
                'Now, the decomposition: 0 nulls, but +1 table and a JOIN on every city query. Forever — for the club\u2019s ONE unknown.',
                'So, the arithmetic: the join tax is paid by every query to buy the absence of one null.',
                'Hence the verdict: keep the nullable column FOR THIS WORLD. Then scope it honestly: decompose when a column is null MOST of the time (there the "null rows" dominate, and the join buys real two-valued queries).',
              ],
              answer: 'keep the nullable city — the join tax exceeds one null\u2019s price; decompose only when nulls dominate',
            },
            {
              q: 'Argue both sides of "COMPANION should carry a companion_id" and give the design\u2019s honest verdict.',
              solution: [
                'Sol. Split: the proposal\u2019s case, the refutation, the verdict.',
                'Take the proposal\u2019s case: an id simplifies references (a photo of a guest, a feedback row ABOUT a companion) and survives guest-name duplicates.',
                'Now, the refutation: the club never issues companion ids. The id is an INVENTION pretending to be a fact. And references ABOUT a companion are better modelled as facts about the OWNER (a guest-photo belongs to the member\u2019s visit).',
                'So, run the identity test: the world identifies a companion only through its member. The design must not mint what the world does not.',
                'Hence the verdict: stay weak — (mid, name) is the honest key. If the club someday PRINTS guest badges with serials, the world will have minted the identity, and COMPANION graduates to strong.',
              ],
              answer: 'stay weak — the id would be minted by the design, not the world; graduation awaits real badges',
            },
            {
              q: 'Run the seven-question gate against 4.1\u2019s drawing and report each question\u2019s verdict with its witness.',
              solution: [
                'Sol. Split: one line per question, one witness each.',
                'Take Q1: kinds classified — mid key, phone multivalued, years_in_club derived: green.',
                'Now, Q2/Q3: every rectangle and diamond earned by the own-facts and degree tests — the gate\u2019s own sections: green.',
                'So, Q4/Q5: every letter has a far-end reading and every participation claim a business rule (m6\u2019s empty loan row; the no-dark-halls rule): green.',
                'Hence Q6/Q7: COMPANION\u2019s weakness defended, the route counted (10/31 vs 9/30) — ALL SEVEN GREEN, the cards may run.',
              ],
              answer: 'all seven green — kinds, entities, relationships, letters, rules, weakness, route each witnessed',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The club adds PROJECTOR(xid, model) and relation RENTS(Member, Projector) with descriptive rented_on. The projector may be rented by several members over time and a member may rent several projectors. Derive the reduced table, then apply the design gate\u2019s Q3\u2013Q4 to the new diamond.',
              solution: [
                'Sol. Split: classify, then reduce, then gate.',
                'Take the shape: RENTS is M:N — derive projector (xid, model) as a strong set (xid is world-minted: the asset tag).',
                'Now, rule three: rents(mid, xid, rented_on), PK (mid, xid) with rented_on descriptive. Unless the club re-rents the same projector to the same member later — then rented_on PROMOTES into the key (the screening-hour lesson).',
                'So, Q3: the diamond is earned (renting is a life of its own, priced by RENTS\u2019s own facts). Q4: both letters have witnesses (the club rental ledger).',
                'Hence the honest reduction: rents(mid, xid, rented_on) with the pair key — or the triple if history repeats pairs. The gate forces the question BEFORE the DDL.',
              ],
              answer: 'rents(mid, xid, rented_on), PK (mid, xid) — promoted to the triple if pair-history repeats',
            },
            {
              q: 'Prove the aggregation\u2019s reduction is information-preserving: every fact EVALUATES could record, screening_eval stores, and vice versa.',
              solution: [
                'Sol. Split: both directions of the mapping.',
                'Take ER-to-table: one EVALUATES instance (member m, screening (f, h, t)) maps to exactly one screening_eval row (m, f, h, t) — injective.',
                'Now, table-to-ER: any screening_eval row names its member and its screening. That reconstructs the association exactly; no column is inert.',
                'So, the mapping is a bijection between the relationship\u2019s instances and the table\u2019s rows: information-preserving.',
                'Hence the aggregation is not a convenience but an ISOMORPHISM — the box earns its right to be reduced like any entity.',
              ],
              answer: 'a bijection instance-by-instance — the boxed relationship reduces losslessly',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Generalise the phantom census: for an n-ary relationship W(A₁…Aₙ) with witnessed tuples T, the binary decomposition into all (n−1)-ary pairs admits how many combinations? State it as a bound and prove SITS (n = 3) as the case.',
              solution: [
                'Sol. Split: define the reconstruction, then bound it.',
                'Take the decomposition: the pairs store Π over i of |T projected onto all axes but i| — each (n−1)-ary projection.',
                'Now, the reconstruction admits the JOIN of the projections: every tuple whose (n−1)-subtuples all appear in some projection. The join is ⊇ T (losslessness holds).',
                'So, the bound: admitted = |⋈ᵢ Πᵢ(T)| ≥ |T|, with equality exactly when the projections are lossless-join independent — the phantom count is admitted − witnessed.',
                'Hence SITS: n = 3, the two binary projections join to 8 ≥ 4 — 4 phantoms. The general law is the join\u2019s closure, and the census is its count.',
              ],
              answer: 'admitted = the join of the (n−1)-ary projections ≥ witnessed; equality only under lossless-join independence — SITS: 8 vs 4',
            },
            {
              q: 'The club\u2019s committee proposes storing EVALUATES as a column rating on screening (one rating per screening). Price the proposal against the aggregation and against ch.5\u2019s coming normalization craft.',
              solution: [
                'Sol. Split: the proposal\u2019s arity, its update price, and the chapter it belongs to.',
                'Take the arity: rating on screening allows ONE rating per screening. But six members judge one evening — five judgments have no home.',
                'Now, the update price: a second judgment must OVERWRITE the first. History vanishes, and who judged is unrecorded.',
                'So, the aggregation\u2019s table keeps every judgment: screening_eval(mid, fid, hid, hour) rows are per-member, append-only, and queryable (the average is computed — rule eight, not stored).',
                'Hence the verdict: refused. The proposal is the derived-and-stored trap with an arity violation. Chapter 5\u2019s functional dependencies will name the same disease (a non-key determination) when the club prices anomalies on it.',
              ],
              answer: 'refused: arity 1 vs 6 judges, lost history — the anomaly ch.5 will name',
            },
          ],
        },
      ],
    },
  ],
}
