
// ===================== SEAT D — lesson 5.4 =====================

/* ==================================================================
 * seat D — lesson 5.4 'When to Stop Normalizing'
 * Database Management Systems ch.5 'Normalization'
 * (the EXAM-GAP LANE RUN 38 whole-chapter swarm, job 3-d; the part
 * file authored against the staged engine v-db5D.ts, whose F-bank
 * checks are the contract).
 *
 * Every number below is recomputed by docs/research/dbms-ch05-wip/
 * v-db5D.ts (45 checks) from COMMON_SPEC's pinned world:
 *   - Ana's sheet: member_sheet(mid, mname, phone, companion) folds
 *     2 phones (555-0101 landline, 555-0102 mobile) x 2 companions
 *     (Ria, Tavish) = 4 rows; 8 fact cells; 4 unearned pairing
 *     claims; the true facts are 2 + 2 = 4;
 *   - the MVD census: mid ->-> phone and mid ->-> companion hold and
 *     are INDEPENDENT; mid+ = {mid, mname} is not a superkey, so 4NF
 *     is violated; the split member_phone(mid, phone) +
 *     member_companion(mid, name) stores 2 + 2 = 4 rows with zero
 *     co-occurrence, rejoins losslessly, and RECOVERS the shipped
 *     ch.4 tables;
 *   - the growth law: rows k x m vs facts k + m = 4/4, 6/5, 9/6,
 *     16/8 (ratio to 2.0);
 *   - the 5NF sponsor witness: 9 pair facts, 4 witnessed triples,
 *     every pairwise join 5 rows with one phantom, the three-way
 *     join restoring exactly 4, no FD in disguise, the triple the
 *     only key;
 *   - the stopping rule's three branches, the arc census 13 ->
 *     3+5+3+5, the door-desk VIEW rebuilding the 5 x 13 ledger with
 *     zero drift, the 17 fact-copies, the anomalies, the 2.6x
 *     scaling, the seasonal probe, the 1NF anti-example echo.
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e ch.7 ground is absorbed, not
 * copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9, cs-db-ugcnet-u4).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c5D = {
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
const f5D = 'ui-sans-serif, system-ui, sans-serif'
const r5D = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db5D SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db5DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c5D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c5D.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5D(x)}" y="${r5D(y)}" font-family="${f5D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db5DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5D.ink, w = 2, dash = '',
): string =>
  `<line x1="${r5D(x1)}" y1="${r5D(y1)}" x2="${r5D(x2)}" y2="${r5D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5DRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r5D(x)}" y="${r5D(y)}" width="${r5D(w)}" height="${r5D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — Ana's 4-row sheet: the cartesian signature */
const db5DFig1 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'ANA’S SHEET: TWO PHONES × TWO COMPANIONS = FOUR ROWS', 13, c5D.slate, 'middle', '700'))
  const rows: [string, string, boolean, boolean][] = [
    ['555-0101', 'Ria', true, true],
    ['555-0101', 'Tavish', true, false],
    ['555-0102', 'Ria', false, true],
    ['555-0102', 'Tavish', false, false],
  ]
  p.push(db5DRect(30, 64, 460, 222, c5D.white, c5D.slate, 2))
  for (const x of [90, 190, 330, 360, 490]) p.push(db5DLine(x, 64, x, 286, c5D.sep, 1.4))
  for (const y of [94, 142, 190, 238]) p.push(db5DLine(30, y, 490, y, c5D.sep, 1.4))
  p.push(db5DTxt(60, 82, 'mid', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(140, 82, 'mname', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(260, 82, 'phone', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(425, 82, 'companion', 11.5, c5D.mid, 'middle', '700'))
  for (const [i, [ph, co, phNew, coNew]] of rows.entries()) {
    const y = 94 + i * 48
    p.push(db5DTxt(60, y + 30, 'm1', 12, c5D.mid))
    p.push(db5DTxt(140, y + 30, 'Ana', 12, c5D.mid))
    p.push(db5DTxt(260, y + 30, ph, 12, phNew ? c5D.teal : c5D.ink, 'middle', phNew ? '700' : '600'))
    p.push(db5DTxt(425, y + 30, co, 12, coNew ? c5D.teal : c5D.ink, 'middle', coNew ? '700' : '600'))
    /* the unearned pairing claim: an amber diamond in the claim zone */
    p.push(`<polygon points="${345},${y + 15} ${352},${y + 24} ${345},${y + 33} ${338},${y + 24}" fill="${c5D.amber}"/>`)
  }
  p.push(db5DRect(530, 64, 300, 130, c5D.panel, c5D.teal, 2))
  p.push(db5DTxt(680, 90, 'the true facts: 2 + 2 = 4', 12.5, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(680, 116, 'phones: 555-0101 landline', 11.5, c5D.teal))
  p.push(db5DTxt(680, 136, '555-0102 mobile', 11.5, c5D.teal))
  p.push(db5DTxt(680, 158, 'companions: Ria and Tavish', 11.5, c5D.teal))
  p.push(db5DTxt(680, 180, 'four facts the club actually knows', 11, c5D.mid))
  p.push(db5DRect(530, 214, 300, 110, c5D.panel, c5D.amber, 2))
  p.push(db5DTxt(680, 240, 'the pairing claims: 4, none earned', 12.5, c5D.amber, 'middle', '700'))
  p.push(db5DTxt(680, 264, 'each row asserts a phone-companion', 11.5, c5D.mid))
  p.push(db5DTxt(680, 284, 'pairing nobody stated — the sheet', 11.5, c5D.mid))
  p.push(db5DTxt(680, 302, 'cannot even say which is true', 11.5, c5D.mid))
  p.push(db5DTxt(430, 320, '8 fact cells, 4 unearned pairing claims — the same 4 facts, forced into a pairing lie', 12, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 340, 16, 16, c5D.teal, c5D.teal, 1.5))
  p.push(db5DTxt(52, 353, 'first stored copy — a true fact', 11.5, c5D.teal, 'start'))
  p.push(`<polygon points="320,341 327,348 320,355 313,348" fill="${c5D.amber}"/>`)
  p.push(db5DTxt(336, 353, 'a pairing claim the club never made', 11.5, c5D.amber, 'start'))
  return db5DSvg(860, 380, 'Ana sheet as a four-row grid: mid m1 and mname Ana repeat down every row while the two phone values pair with both companion values; teal marks the four first-stored true facts and an amber diamond on each row marks the unearned pairing claim between phone and companion', p)
}

/* Fig 2 — the MVD arrows and the split that recovers ch.4 */
const db5DFig2 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'TWO INDEPENDENT FACT SETS, ONE SPLIT: THE 4NF MOVE', 13, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 170, 190, 96, c5D.panel, c5D.slate, 2))
  p.push(db5DTxt(125, 196, 'member_sheet', 12.5, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(125, 218, 'mid, mname,', 11.5, c5D.mid))
  p.push(db5DTxt(125, 236, 'phone, companion', 11.5, c5D.mid))
  p.push(db5DTxt(125, 254, '4 rows — 4NF violated', 11.5, c5D.red, 'middle', '700'))
  p.push(db5DLine(224, 196, 366, 126, c5D.teal, 2))
  p.push(`<polygon points="366,126 355,129 361,118" fill="${c5D.teal}"/>`)
  p.push(`<polygon points="374,122 363,125 369,114" fill="${c5D.teal}"/>`)
  p.push(db5DLine(224, 240, 366, 244, c5D.violet, 2))
  p.push(`<polygon points="374,244 363,247 363,240" fill="${c5D.violet}"/>`)
  p.push(`<polygon points="366,247 355,241 361,236" fill="${c5D.violet}"/>`)
  p.push(db5DTxt(300, 152, 'mid →→ phone', 12, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(300, 268, 'mid →→ companion', 12, c5D.violet, 'middle', '700'))
  p.push(db5DRect(380, 84, 220, 72, c5D.white, c5D.teal, 2))
  p.push(db5DTxt(490, 106, 'the phone facts', 12, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(490, 128, '555-0101, 555-0102', 11.5, c5D.mid))
  p.push(db5DTxt(490, 146, '2 facts — mid →→ phone', 11, c5D.teal))
  p.push(db5DRect(380, 208, 220, 72, c5D.white, c5D.violet, 2))
  p.push(db5DTxt(490, 230, 'the companion facts', 12, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(490, 252, 'Ria, Tavish', 11.5, c5D.mid))
  p.push(db5DTxt(490, 270, '2 facts — mid →→ companion', 11, c5D.violet))
  p.push(db5DTxt(490, 194, 'INDEPENDENT — neither set derives the other', 11.5, c5D.slate, 'middle', '700'))
  p.push(db5DLine(600, 120, 642, 118, c5D.teal, 2))
  p.push(`<polygon points="648,118 638,122 638,113" fill="${c5D.teal}"/>`)
  p.push(db5DLine(600, 244, 642, 248, c5D.violet, 2))
  p.push(`<polygon points="648,248 638,252 638,243" fill="${c5D.violet}"/>`)
  p.push(db5DRect(650, 70, 180, 96, c5D.white, c5D.teal, 2))
  p.push(db5DTxt(740, 94, 'member_phone', 12, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(740, 116, '(mid, phone)', 11.5, c5D.mid))
  p.push(db5DTxt(740, 136, 'm1 · 555-0101', 11, c5D.ink))
  p.push(db5DTxt(740, 154, 'm1 · 555-0102', 11, c5D.ink))
  p.push(db5DRect(650, 200, 180, 96, c5D.white, c5D.violet, 2))
  p.push(db5DTxt(740, 224, 'member_companion', 12, c5D.violet, 'middle', '700'))
  p.push(db5DTxt(740, 246, '(mid, name)', 11.5, c5D.mid))
  p.push(db5DTxt(740, 266, 'm1 · Ria', 11, c5D.ink))
  p.push(db5DTxt(740, 284, 'm1 · Tavish', 11, c5D.ink))
  p.push(db5DTxt(430, 346, 'the split: 2 + 2 = 4 rows, zero pairing claims — the mid-join rebuilds the sheet exactly', 12, c5D.slate, 'middle', '700'))
  p.push(db5DTxt(430, 370, 'and these ARE the shipped ch.4 tables — the arc closes', 12, c5D.teal, 'middle', '700'))
  return db5DSvg(860, 400, 'The 4NF move: member_sheet emits two independent multivalued dependencies, mid two-arrow phone and mid two-arrow companion, into the phone fact set and the companion fact set; the split stores member_phone with two rows and member_companion with two rows, recovering the shipped chapter 4 tables', p)
}

/* Fig 3 — the stopping-rule flowchart with the door-desk VIEW loop */
const db5DFig3 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'THE STOPPING RULE, AS A FLOWCHART THE CLUB CAN RUN', 13, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 60, 150, 60, c5D.panel, c5D.slate, 2))
  p.push(db5DTxt(105, 84, 'the relation', 12, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(105, 104, 'to climb', 11.5, c5D.mid))
  const q = (y: number, l1: string, l2: string): void => {
    p.push(db5DRect(220, y, 230, 56, c5D.white, c5D.slate, 2))
    p.push(db5DTxt(335, y + 24, l1, 12, c5D.ink, 'middle', '700'))
    p.push(db5DTxt(335, y + 44, l2, 11.5, c5D.mid))
  }
  q(48, 'independent MVDs', 'present?')
  q(136, 'BCNF clean', 'after the climb?')
  q(224, 'all six rules', 'preserved?')
  p.push(db5DLine(180, 90, 214, 90, c5D.slate, 2))
  p.push(`<polygon points="214,85 222,90 214,95" fill="${c5D.slate}"/>`)
  p.push(db5DLine(335, 104, 335, 132, c5D.slate, 2))
  p.push(`<polygon points="330,132 335,140 340,132" fill="${c5D.slate}"/>`)
  p.push(db5DTxt(343, 122, 'no', 11, c5D.slate, 'start', '700'))
  p.push(db5DLine(335, 192, 335, 220, c5D.slate, 2))
  p.push(`<polygon points="330,220 335,228 340,220" fill="${c5D.slate}"/>`)
  p.push(db5DTxt(343, 210, 'no', 11, c5D.slate, 'start', '700'))
  p.push(db5DLine(450, 76, 502, 76, c5D.violet, 2))
  p.push(`<polygon points="502,71 510,76 502,81" fill="${c5D.violet}"/>`)
  p.push(db5DTxt(474, 68, 'yes', 11, c5D.violet, 'middle', '700'))
  p.push(db5DLine(450, 164, 502, 164, c5D.amber, 2))
  p.push(`<polygon points="502,159 510,164 502,169" fill="${c5D.amber}"/>`)
  p.push(db5DTxt(474, 156, 'no', 11, c5D.amber, 'middle', '700'))
  p.push(db5DLine(450, 240, 475, 240, c5D.amber, 2))
  p.push(db5DLine(475, 240, 475, 180, c5D.amber, 2))
  p.push(db5DLine(475, 180, 502, 180, c5D.amber, 2))
  p.push(`<polygon points="502,175 510,180 502,185" fill="${c5D.amber}"/>`)
  p.push(db5DTxt(461, 232, 'no', 11, c5D.amber, 'start', '700'))
  p.push(db5DLine(450, 260, 502, 260, c5D.teal, 2))
  p.push(`<polygon points="502,255 510,260 502,265" fill="${c5D.teal}"/>`)
  p.push(db5DTxt(474, 276, 'yes', 11, c5D.teal, 'middle', '700'))
  p.push(db5DRect(510, 40, 220, 72, c5D.white, c5D.violet, 2))
  p.push(db5DTxt(620, 62, 'the 4NF check', 12.5, c5D.violet, 'middle', '700'))
  p.push(db5DTxt(620, 84, 'split at each MVD', 11.5, c5D.mid))
  p.push(db5DTxt(620, 102, 'Ana’s sheet lands here', 11, c5D.ink))
  p.push(db5DRect(510, 128, 220, 72, c5D.white, c5D.amber, 2))
  p.push(db5DTxt(620, 150, 'STOP AT 3NF', 12.5, c5D.amber, 'middle', '700'))
  p.push(db5DTxt(620, 172, 'keep the whole relation', 11.5, c5D.mid))
  p.push(db5DTxt(620, 190, 'the circle lands here — 1 of 2', 11, c5D.ink))
  p.push(db5DRect(510, 224, 220, 72, c5D.white, c5D.teal, 2))
  p.push(db5DTxt(620, 246, 'STOP AT BCNF', 12.5, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(620, 268, 'all rules enforced', 11.5, c5D.mid))
  p.push(db5DTxt(620, 286, 'the ledger lands here — 6 of 6', 11, c5D.ink))
  /* the door-desk VIEW loop */
  p.push(db5DLine(620, 296, 620, 336, c5D.teal, 2))
  p.push(db5DLine(620, 336, 105, 336, c5D.teal, 2, '6 4'))
  p.push(db5DLine(105, 336, 105, 128, c5D.teal, 2, '6 4'))
  p.push(`<polygon points="100,130 105,120 110,130" fill="${c5D.teal}"/>`)
  p.push(db5DTxt(140, 330, 'the door-desk VIEW: denormalize on demand — the print artifact, never the system of record', 11.5, c5D.teal, 'start', '700'))
  return db5DSvg(860, 372, 'The stopping rule flowchart: independent MVDs present leads to the 4NF check; otherwise BCNF clean is tested, and all six rules preserved leads to stop at BCNF for the ledger while a dropped rule leads to stop at 3NF for the circle; a dashed teal loop carries the door-desk view arrow back to the normalized tables', p)
}

/* Fig 4 — the chapter arc: four stations, one machine */
const db5DFig4 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'THE CHAPTER’S ARC: FOUR LESSONS, ONE MACHINE', 13, c5D.slate, 'middle', '700'))
  const stations: [number, string, string, string, string][] = [
    [40, '5.1 the census', '17 copies, 3 anomalies', 'the disease counted', c5D.amber],
    [250, '5.2 the language', '6 rules, closures, keys', '2 candidate keys found', c5D.blue],
    [460, '5.3 the ladder', 'test, split, certify', 'preservation 6 of 6', c5D.violet],
    [670, '5.4 the stop', 'MVDs, 4NF, the VIEW', 'the honest ending', c5D.teal],
  ]
  for (const [x, name, l1, l2, col] of stations) {
    p.push(db5DRect(x, 90, 180, 96, c5D.panel, col, 2.2))
    p.push(db5DTxt(x + 90, 116, name, 12.5, c5D.ink, 'middle', '700'))
    p.push(db5DTxt(x + 90, 140, l1, 11.5, c5D.mid))
    p.push(db5DTxt(x + 90, 160, l2, 11, col, 'middle', '700'))
  }
  for (const x of [222, 432, 642]) {
    p.push(db5DLine(x, 138, x + 24, 138, c5D.slate, 2))
    p.push(`<polygon points="${x + 24},133 ${x + 32},138 ${x + 24},143" fill="${c5D.slate}"/>`)
  }
  p.push(db5DRect(60, 220, 160, 44, c5D.white, c5D.slate, 2))
  p.push(db5DTxt(140, 240, 'the ledger', 12, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(140, 258, '13 attrs', 11.5, c5D.mid))
  p.push(db5DLine(222, 242, 272, 242, c5D.slate, 2))
  p.push(`<polygon points="272,237 280,242 272,247" fill="${c5D.slate}"/>`)
  const bcnf: [number, string, string, string][] = [
    [280, 'member2', '3 attrs', c5D.teal],
    [400, 'film3', '5 attrs', c5D.blue],
    [520, 'hallinfo', '3 attrs', c5D.violet],
    [640, 'fee2', '5 attrs', c5D.amber],
  ]
  for (const [x, name, attrs, col] of bcnf) {
    p.push(db5DRect(x, 220, 110, 44, c5D.white, col, 1.8))
    p.push(db5DTxt(x + 55, 240, name, 11.5, col, 'middle', '700'))
    p.push(db5DTxt(x + 55, 258, attrs, 11, c5D.mid))
  }
  p.push(db5DTxt(430, 286, '13 attrs land as 3 + 5 + 3 + 5 = 16 slots — the union rejoins to the original 13', 11.5, c5D.mid))
  const chips: [number, string, string, string][] = [
    [60, 'cells at S = 5', '65 vs 61', c5D.teal],
    [320, 'per new slip', '13 vs 5 = 2.6x', c5D.amber],
    [580, 'crossover', 'S = 4.5', c5D.violet],
  ]
  for (const [x, l1, l2, col] of chips) {
    p.push(db5DRect(x, 300, 220, 46, c5D.panel, c5D.slate, 1.6))
    p.push(db5DTxt(x + 110, 320, l1, 11.5, c5D.mid))
    p.push(db5DTxt(x + 110, 338, l2, 12, col, 'middle', '700'))
  }
  p.push(db5DTxt(430, 368, 'the design now DERIVED, not just declared — and the door desk keeps its one-page print', 12, c5D.slate, 'middle', '700'))
  return db5DSvg(860, 388, 'The chapter arc as four stations: 5.1 counts seventeen copies and three anomalies, 5.2 finds two candidate keys with six rules, 5.3 climbs to BCNF with six of six rules preserved, 5.4 handles MVDs and the honest stop; below, the thirteen-attribute ledger lands as member2 film3 hallinfo and fee2 totalling sixteen slots, with the scaling numbers 65 versus 61, 2.6x per slip and crossover S equals 4.5', p)
}

/* ================================================================== */
/* solution figures                                                    */
/* ================================================================== */

/* Sol Fig 1 — the 4NF split's storage bars */
const db5DSol1 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(380, 24, 'THE 4NF SPLIT’S STORAGE: SAME 4 ROWS, HALF THE CLAIMS', 13, c5D.slate, 'middle', '700'))
  p.push(db5DTxt(150, 72, 'the sheet — 4 rows', 12, c5D.ink, 'start', '700'))
  p.push(db5DRect(150, 84, 320, 34, c5D.teal, c5D.slate, 1.5))
  p.push(db5DTxt(462, 106, '8 fact cells', 12, c5D.white, 'end', '700'))
  p.push(db5DRect(150, 128, 160, 34, c5D.amber, c5D.slate, 1.5))
  p.push(db5DTxt(302, 150, '4 pairing claims', 12, c5D.white, 'end', '700'))
  p.push(db5DTxt(140, 106, 'fact cells', 11.5, c5D.mid, 'end'))
  p.push(db5DTxt(140, 150, 'pairing claims', 11.5, c5D.mid, 'end'))
  p.push(db5DTxt(500, 106, 'every fact written twice', 11.5, c5D.mid, 'start'))
  p.push(db5DTxt(500, 150, 'every pairing invented', 11.5, c5D.amber, 'start', '700'))
  p.push(db5DTxt(150, 212, 'the split — 2 + 2 = 4 rows', 12, c5D.ink, 'start', '700'))
  p.push(db5DRect(150, 224, 160, 34, c5D.teal, c5D.slate, 1.5))
  p.push(db5DTxt(302, 246, '4 fact cells', 12, c5D.white, 'end', '700'))
  p.push(db5DRect(150, 268, 160, 34, c5D.white, c5D.red, 2, '5 4'))
  p.push(db5DTxt(230, 290, '0 pairing claims', 12, c5D.red, 'middle', '700'))
  p.push(db5DTxt(140, 246, 'fact cells', 11.5, c5D.mid, 'end'))
  p.push(db5DTxt(140, 290, 'pairing claims', 11.5, c5D.mid, 'end'))
  p.push(db5DTxt(500, 246, 'each fact written once', 11.5, c5D.mid, 'start'))
  p.push(db5DTxt(500, 290, 'zero invented pairings', 11.5, c5D.teal, 'start', '700'))
  p.push(db5DTxt(380, 320, 'bar length = cells the design writes — same scale, same row count, half the stored claims', 11.5, c5D.slate))
  return db5DSvg(760, 340, 'The 4NF split storage as paired bars: the sheet writes 8 fact cells and 4 invented pairing claims while the split writes 4 fact cells and zero pairing claims, at the same 4 rows and the same bar scale', p)
}

/* Sol Fig 2 — the sponsor-sheet 5NF witness */
const db5DSol2 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'THE 5NF WITNESS: THREE PROJECTIONS, NO PAIR SUFFICES', 13, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 64, 258, 164, c5D.white, c5D.slate, 2))
  for (const x of [116, 202]) p.push(db5DLine(x, 64, x, 228, c5D.sep, 1.4))
  for (const y of [92, 126, 160, 194]) p.push(db5DLine(30, y, 288, y, c5D.sep, 1.4))
  p.push(db5DTxt(73, 82, 'member', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(159, 82, 'hall', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(245, 82, 'sponsor', 11.5, c5D.mid, 'middle', '700'))
  const triples = [['m1', 'Beta', 's1'], ['m2', 'Alpha', 's1'], ['m2', 'Beta', 's1'], ['m2', 'Beta', 's2']]
  for (const [i, t] of triples.entries()) {
    const y = 92 + i * 34
    p.push(db5DTxt(73, y + 17, t[0], 12, c5D.ink))
    p.push(db5DTxt(159, y + 17, t[1], 12, c5D.ink))
    p.push(db5DTxt(245, y + 17, t[2], 12, c5D.ink))
  }
  p.push(db5DTxt(159, 250, 'the 4 witnessed triples', 11.5, c5D.ink, 'middle', '700'))
  const chips: [number, string][] = [
    [340, 'member-hall'], [510, 'hall-sponsor'], [680, 'member-sponsor'],
  ]
  for (const [x, name] of chips) {
    p.push(db5DRect(x, 64, 150, 56, c5D.panel, c5D.slate, 1.8))
    p.push(db5DTxt(x + 75, 86, name, 11.5, c5D.ink, 'middle', '700'))
    p.push(db5DTxt(x + 75, 106, '3 pair facts', 11, c5D.teal))
  }
  const phantoms: [number, string][] = [
    [144, 'join member-hall with member-sponsor → 5 rows: phantom (m2, Alpha, s2)'],
    [182, 'join hall-sponsor with hall-member → 5 rows: phantom (m1, Beta, s2)'],
    [220, 'join member-sponsor with member-hall → 5 rows: phantom (m1, Alpha, s1)'],
  ]
  for (const [y, txt] of phantoms) {
    p.push(db5DRect(340, y, 490, 30, c5D.white, c5D.red, 1.6))
    p.push(db5DTxt(585, y + 20, txt, 11.5, c5D.red))
  }
  p.push(db5DRect(30, 268, 800, 56, c5D.panel, c5D.slate, 1.8))
  p.push(db5DTxt(430, 290, 'each pairwise join adds exactly ONE phantom — a triple the club never witnessed', 12, c5D.red, 'middle', '700'))
  p.push(db5DTxt(430, 312, 'only the THREE-way join restores exactly the 4 witnessed rows — that is the join dependency', 12, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(430, 352, 'no FD holds and the only key is the full triple — 5NF: every legal split is the whole JD', 12, c5D.slate))
  return db5DSvg(860, 372, 'The 5NF sponsor witness: the four witnessed member hall sponsor triples beside three pair projections of three facts each; every pairwise join returns five rows with one phantom triple, and only the three-way join restores exactly the four witnessed rows', p)
}

/* Sol Fig 3 — the denormalization trade panel */
const db5DSol3 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'THE DOOR-DESK TRADE: WHAT DENORMALIZATION COSTS AND BUYS', 13, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 64, 400, 200, c5D.white, c5D.red, 2))
  p.push(db5DTxt(230, 90, 'the ledger as system of record COSTS', 12.5, c5D.red, 'middle', '700'))
  p.push(db5DTxt(230, 118, '17 fact-copies re-stored', 11.5, c5D.ink))
  p.push(db5DTxt(230, 140, 'Cara’s move: 2 touches, 1 missed = a lie', 11.5, c5D.ink))
  p.push(db5DTxt(230, 162, 'inserts force 10-null ghost rows', 11.5, c5D.ink))
  p.push(db5DTxt(230, 184, 'deletes steal Nashik and Divya', 11.5, c5D.ink))
  p.push(db5DTxt(230, 206, 'the bill grows 8 cells per slip', 11.5, c5D.ink))
  p.push(db5DRect(450, 64, 380, 200, c5D.white, c5D.teal, 2))
  p.push(db5DTxt(640, 90, 'the ledger as door-desk VIEW BUYS', 12.5, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(640, 118, 'zero join latency at the desk', 11.5, c5D.ink))
  p.push(db5DTxt(640, 140, 'one page the clerk can read', 11.5, c5D.ink))
  p.push(db5DTxt(640, 162, 'rebuilt fresh from member2,', 11.5, c5D.ink))
  p.push(db5DTxt(640, 184, 'film3, hallinfo, fee2 — zero drift', 11.5, c5D.ink))
  p.push(db5DTxt(640, 206, 'storage stays normalized', 11.5, c5D.ink))
  p.push(db5DRect(30, 288, 800, 60, c5D.panel, c5D.slate, 1.8))
  p.push(db5DTxt(430, 312, 'the rule: denormalize as a CACHE with a rebuild path — never as the system of record', 12.5, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(430, 334, 'the print artifact is free; the stored lie is not', 11.5, c5D.mid))
  return db5DSvg(860, 368, 'The denormalization trade: as a system of record the wide ledger costs seventeen fact copies, missed-row lies, forced nulls, stolen deletes and eight cells per slip of growth; as a door-desk view it buys zero join latency and one readable page, rebuilt with zero drift from the four normalized tables', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb5D: Lesson = {
  id: 'db-when-to-stop-normalizing',
  number: '5.4',
  title: 'When to Stop Normalizing',
  concepts: [
    'multivalued dependency', 'fourth normal form', 'join dependency', 'fifth normal form',
    'denormalization', 'the stopping rule', 'the door-desk view',
  ],
  objectives: [
    'Define the multivalued dependency X →→ Y — then test it like a toy: swap the rows, by hand, on a real instance.',
    'Read the cartesian signature on Ana’s sheet — 4 rows, 8 fact cells, 4 unearned pairing claims, 2 + 2 = 4 true facts.',
    'Apply the 4NF law and make the split that hands back the shipped ch.4 tables, lossless.',
    'Name 5NF and 6NF honestly — the join dependency priced on the sponsor sketch, the per-attribute split named.',
    'State the stopping rule’s three branches and argue the door-desk VIEW as denormalization done right.',
  ],
  prerequisites: ['db-normal-form-ladder', 'db-identification-craft'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 5.3 ended in triumph. The ledger climbed to BCNF — four tables, all six rules preserved — and the machine rebuilt ch.4’s hand-made design. Time to declare the job done? Not yet. Picture Ana’s entryway at home. Two phones hang by the door. Two guests are coming to tonight’s screening. Two lists about one person — and neither list picks the other: a phone does not choose a guest, and a guest does not change a phone. The club keeps facts like that, and the ladder never looked at them. Functional dependencies are not the only kind of rule a database carries. Ana holds TWO phones — the shipped member_phone table has always carried two rows for m1 — and the club also knows her companions, the guests she brings to screenings. Neither fact determines the other. Neither is a copy of anything. The ladder’s machinery, built entirely on FDs, has a blind spot exactly the width of that independence.',
    },
    {
      kind: 'para',
      text: 'This lesson is the honest ending, in three movements. First, the **multivalued dependency** — a rule about whole SETS of facts, the constraint class FDs cannot see — priced on Ana’s own records. Fold two independent fact sets onto one sheet and the sheet manufactures rows nobody stated. Second, the rungs above BCNF, named and honestly bounded. **4NF** — the same superkey test, lifted to sets — cures Ana’s sheet by recovering the shipped design. 5NF and 6NF get their names, their definitions, and one small computed sketch, because the exam prices the name and the definition, not a case analysis. Third, the **stopping rule**: when to climb, when to halt at 3NF, and the reversal that closes the chapter’s oldest complaint. The door desk gets its one-page sheet BACK — as a **view** rebuilt on demand, never the **system of record**.',
    },
    { kind: 'heading', text: 'The Ladder’s Blind Spot' },
    {
      kind: 'para',
      text: 'A functional dependency says: fix X, and there is at most ONE value of Y. The multivalued dependency says: fix X, and there is a whole SET of Y values — and that set appears in full paired with every value of the rest of the row. Back home: every phone on Ana’s card goes with every guest. That is a set rule, not a one-value rule. Formally, X →→ Y holds in a relation R(X, Y, Z) when for any two tuples t1 and t2 that agree on X, the swapped tuples — t1’s Y paired with t2’s Z, and t2’s Y paired with t1’s Z — are also in R. The swap procedure is the MVD’s test, exactly as the closure algorithm was the FD’s. Nothing metaphysical — just an operation on rows. The club can run it by hand; the engine can run it by machine.',
    },
    {
      kind: 'para',
      text: 'The club’s shipped records supply the case. member_phone carries two rows for m1: the landline 555-0101 and the mobile 555-0102. The E-R drawing in ch.4 marked that multivalued fact with a double oval. The companion table carries the guests Ana brings — Ria and Tavish — another set-valued fact about the same mid. Each of these is a fact SET hanging off mid. And neither says anything about the other. The phones do not sort Ana’s companions. The companions do not change her phone numbers. FDs capture at-most-one; MVDs capture independent-many. The ladder of 5.3 tests only FD-shaped constraints, so it sails past them. The blind spot costs real rows — the next section shows it on the sheet the office actually prints.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Multivalued dependency (MVD)',
      text: 'X →→ Y holds in R iff for every pair of tuples agreeing on X, the Y-values of one pair with the Z-values of the other — both swap results, where Z is everything else — remain in R. In five-year-old words: fix X, and Y is a whole SET that rides with EVERY value of the rest of the row — Ana’s two phones ride with both guests. Trivial cases: Y a subset of X, or Y plus X the whole header. Every FD is an MVD (an at-most-one set), but MVDs reach facts FDs cannot express.',
    },
    {
      kind: 'example',
      title: 'Run the swap test on Ana’s shipped facts',
      steps: [
        'Sol. Split: name the two tuples, swap, check membership.',
        'Take t1 = (m1, Ana, 555-0101, Ria) and t2 = (m1, Ana, 555-0102, Tavish) — two rows agreeing on mid.',
        'Now, swap the phone sets: (m1, Ana, 555-0102, Ria) and (m1, Ana, 555-0101, Tavish) — if mid →→ phone holds, both must be in the relation.',
        'So, on Ana’s own sheet both swapped rows ARE present. Her phone set pairs in full with every companion.',
        'Hence mid →→ phone holds — and the same walk proves mid →→ companion. The engine’s swap checker passes both, row by row.',
      ],
      answer: 'both swaps land back in the sheet — mid →→ phone and mid →→ companion hold, tested like a closure, not asserted',
    },
    { kind: 'heading', text: 'Ana’s Sheet: The Cartesian Signature' },
    {
      kind: 'para',
      text: 'Watch the disease form. The office loves the door desk’s one-page idea, so it folds BOTH set-valued facts onto one sheet: member_sheet(mid, mname, phone, companion). One row per phone-companion combination — and a combination is FORCED whenever a relation holds two independent sets about the same key. Ana has 2 phones and 2 companions, so the sheet must carry 2 × 2 = 4 rows. Each phone co-occurs with each companion. The instance is small and completely pinned: the landline with Ria, the landline with Tavish, the mobile with Ria, the mobile with Tavish.',
    },
    {
      kind: 'table',
      caption: 'Ana’s sheet, verbatim: 2 phones × 2 companions = 4 rows — the cartesian signature of two independent fact sets.',
      head: ['mid', 'mname', 'phone', 'companion'],
      rows: [
        ['m1', 'Ana', '555-0101', 'Ria'],
        ['m1', 'Ana', '555-0101', 'Tavish'],
        ['m1', 'Ana', '555-0102', 'Ria'],
        ['m1', 'Ana', '555-0102', 'Tavish'],
      ],
    },
    { kind: 'figure', caption: 'Ana’s sheet as a grid: mid and mname repeat down every row. Teal marks the four first-stored true facts (2 phones, 2 companions). An amber diamond on each row marks the unearned pairing claim between phone and companion.', svg: db5DFig1() },
    {
      kind: 'para',
      text: 'Now count what the sheet stores against what the club knows — the census habit of 5.1, run at miniature scale. The club’s TRUE facts: 2 phone facts (m1 has 555-0101; m1 has 555-0102) plus 2 companion facts (m1 brings Ria; m1 brings Tavish) — 2 + 2 = 4 facts in total. The sheet writes 4 rows × 2 fact cells (phone and companion per row) = 8 fact cells. And every one of the 4 rows asserts a PAIRING: this phone goes with this companion. Four pairing claims, and not one is earned. Nothing in the club’s records says which phone belongs with which companion, because NO such fact exists. The sheet does not merely repeat facts; it manufactures a relationship. That is the cartesian signature: two independent sets, folded into one relation, multiplying into k × m rows that quietly pair every left value with every right value.',
    },
    {
      kind: 'derivation',
      title: 'The growth law: rows multiply where facts merely add',
      statement: 'Two independent fact sets of sizes k and m about one key: the folded sheet stores k × m rows; the truth needs only k + m facts. Walk the sizes.',
      steps: [
        { label: 'Ana’s case (k = 2, m = 2)', explanation: 'the sheet carries 4 rows for 4 true facts — ratio 1.0, no damage YET. The pairing claims exist but happen not to outnumber the facts.' },
        { label: 'Ana gains a phone (k = 3, m = 2)', explanation: 'the sheet jumps to 6 rows for 5 facts — one spare row, two spare claims. The phone itself is ONE fact; the sheet pays TWO more rows for it.' },
        { label: 'Both sets grow (k = 3, m = 3)', explanation: '9 rows for 6 facts — the sheet now stores half again the truth. Every new phone multiplies across every companion.' },
        { label: 'The general shape (k = 4, m = 4)', explanation: '16 rows for 8 facts — ratio 2.0 and climbing: the folded sheet’s cost is the PRODUCT of the set sizes while the truth is their SUM.' },
        { label: 'Read the law', explanation: 'rows = k × m vs facts = k + m: the gap widens without bound as the sets grow, and every extra row carries a pairing claim nobody earned. The 1NF sheet was legal; it was never honest.' },
      ],
      result: 'rows $k \\times m$ vs facts $k + m$: 4/4, 6/5, 9/6, 16/8 — the product outruns the sum forever',
    },
    {
      kind: 'para',
      text: 'Notice what the sheet does NOT do, because the fairness matters: it does not lie about any single fact. Both phone values are present. Both companion values are present. Ana’s name is spelled correctly on every row. The corruption is subtler — the sheet asserts COMBINATIONS the club never witnessed, and it cannot even say which combinations it means. Ask “which phone does Ana use when Tavish comes?” and the sheet offers both, with no way to choose. Redundancy that manufactures structure is worse than redundancy that copies it. The MVD is exactly the constraint that names this shape.',
    },
    { kind: 'heading', text: '4NF and the Split That Recovers ch.4' },
    {
      kind: 'para',
      text: 'The **fourth normal form** is the MVD echo of BCNF — the same one-clause shape, with sharper teeth. A relation is in 4NF when every NON-TRIVIAL multivalued dependency has a superkey for its LHS. (Trivial MVDs are exempt, as always — the right side sits inside the left, or the two cover the whole header.) The ladder’s BCNF test asked every FD for a superkey LHS. 4NF asks the same of every MVD. And since every FD IS an MVD, 4NF implies BCNF — the rung sits one step above, testing the constraint class BCNF could not see.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Fourth normal form (4NF)',
      text: 'A relation is in 4NF iff for every non-trivial MVD X →→ Y that holds in it, X is a superkey of the relation. In five-year-old words: if a table carries set facts, the thing you fix must boss the whole row — otherwise the sets multiply and the table starts guessing. 4NF = BCNF lifted from functional to multivalued dependencies: where BCNF kills transitive FD chains, 4NF kills independent fact sets folded into cartesian products.',
    },
    {
      kind: 'para',
      text: 'Run the census on Ana’s sheet. The MVDs: mid →→ phone and mid →→ companion both hold — the swap test passed them in section 1. And they are INDEPENDENT; neither implies the other. Two worlds can share every companion fact and differ on the phones — the engine constructs such worlds. And two can share every phone fact and differ on the companions. Independence is what makes the MVD non-trivial and the damage real. The 4NF test: mid is the only candidate for the LHS, and mid+ = {mid, mname} — two attributes of the sheet’s four. So mid is NOT a superkey. Both non-trivial MVDs violate 4NF: the sheet fails the rung it never knew existed.',
    },
    {
      kind: 'para',
      text: 'The cure is the move the whole chapter has taught: split each independent fact set into its own table, keeping the key. member_phone(mid, phone) takes the phone facts — 2 rows. member_companion(mid, name) takes the companion facts — 2 rows. The split stores 2 + 2 = 4 rows for the club’s 4 true facts, with ZERO co-occurrence claims. No table anywhere asserts which phone pairs with which companion, because no such fact exists. And the split is lossless. Join member_phone with member_companion on mid and the cartesian re-forms: exactly the 4-row sheet returns, every original row present, nothing lost. Losslessness here is not a virtue of the split; it is a property of the disease. The MVD is precisely the licence to decompose, the same way an FD licensed 5.3’s splits.',
    },
    {
      kind: 'para',
      text: 'And the arc closes with a click you can hear. member_phone with its two rows for m1 IS the shipped ch.4 table — the one 4.2 promised when it reduced the multivalued phone oval to its own relation. member_companion keyed (mid, name) IS the shipped companion table, the weak entity COMPANION’s reduction. The machine did not invent a new design for Ana. It RE-DERIVED the one the hand craft had already built — this time from the constraint class the hand craft could only see as a double oval. 4NF is not an exotic peak. For this club, it is home.',
    },
    { kind: 'figure', caption: 'The 4NF move: two independent MVD arrows leave member_sheet. The phone facts and the companion facts land in their own tables. The split — 2 + 2 = 4 rows, zero pairing claims — recovers the shipped ch.4 tables exactly.', svg: db5DFig2() },
    {
      kind: 'example',
      title: 'Perform the split and check it three ways',
      steps: [
        'Sol. Split: separate the sets, then certify rows, claims and losslessness.',
        'Take the split: member_phone(mid, phone) — m1 with 555-0101, m1 with 555-0102; member_companion(mid, name) — m1 with Ria, m1 with Tavish.',
        'Now, the storage: 2 + 2 = 4 rows for 4 true facts, and zero pairing claims anywhere.',
        'So, the lossless test: the mid-join of the two tables returns exactly the 4-row sheet — every original row, nothing extra.',
        'Hence the 4NF verdict: each split table carries one fact set, no non-trivial MVD remains, and the design is BCNF-clean AND 4NF-clean — the shipped ch.4 tables, derived.',
      ],
      answer: 'the split: 4 rows, 0 claims, lossless on the mid-join — 4NF clean, and the shipped ch.4 design recovered',
    },
    {
      kind: 'para',
      text: 'The growth law prices why the rung matters, not just that it exists. Ana at 2 × 2 is the benign case: 4 rows, 4 facts, ratio 1.0. Give her a third phone and the sheet pays 6 rows for 5 facts. Grow both sets to three and the sheet carries 9 rows for 6 facts. At four each it is 16 rows for 8 — the product outrunning the sum, forever. Every extra row is a fresh pairing claim the club never made and must never trust. If you remember one line from this section, remember the ratio’s direction: folding independent sets does not add cost. It MULTIPLIES it.',
    },
    { kind: 'heading', text: '5NF Named, Not Labored' },
    {
      kind: 'para',
      text: 'One constraint class sits above the MVD, and this lesson treats it the honest way: named, defined, sketched — not labored. A **join dependency** generalizes the MVD to three or more projections at once: a relation R satisfies the JD when R is EXACTLY the join of its projections — no more, no less. The MVD was the two-projection case. **5NF** — also called project-join normal form, PJNF — demands that every JD holding in a relation follows from its candidate keys. The sponsor sketch — reproduced as the Sol. figure of this section’s exercise — is the smallest honest witness: a relation that splits losslessly into THREE projections but into NO pair.',
    },
    {
      kind: 'para',
      text: 'The club’s sketch: a sponsorship sheet records which member volunteers at which hall under which sponsor’s banner. The club’s business rule is genuinely three-party — like a sleepover that needs three yeses: you say yes, your friend says yes, the grown-up driving says yes. Miss one yes and nobody goes. A sponsorship (member, hall, sponsor) is legitimate iff ALL THREE pair facts hold: the member volunteers at that hall, the hall carries that sponsor’s banner, AND that sponsor deals with that member. The club knows 9 pair facts: 3 member-hall pairs (m1-Beta, m2-Alpha, m2-Beta), 3 hall-sponsor pairs (Beta-s1, Alpha-s1, Beta-s2), 3 member-sponsor pairs (m1-s1, m2-s1, m2-s2). Applying the rule, exactly 4 triples are witnessed: (m1, Beta, s1), (m2, Alpha, s1), (m2, Beta, s1), (m2, Beta, s2).',
    },
    {
      kind: 'table',
      caption: 'The sponsor sheet’s witnessed triples: 9 pair facts combine through the three-party rule into exactly 4 legitimate rows.',
      head: ['member', 'hall', 'sponsor'],
      rows: [
        ['m1', 'Beta', 's1'],
        ['m2', 'Alpha', 's1'],
        ['m2', 'Beta', 's1'],
        ['m2', 'Beta', 's2'],
      ],
    },
    {
      kind: 'para',
      text: 'Now run the projections — the engine’s computation, worth reading twice. Each projection holds 3 pair facts (3 + 3 + 3 = 9, the club’s whole knowledge, nothing lost). Join any TWO of them and the result is 5 triples: the 4 witnessed rows PLUS one phantom. Join member-hall with member-sponsor and the phantom is (m2, Alpha, s2) — a row whose pair facts all exist (m2 volunteers at Alpha; m2 deals with s2) but whose three-way fact the club never witnessed, because Alpha does not carry s2’s banner. A phantom is a ghost row: every piece looks real, but the whole never happened. The other two pairwise joins each add their own phantom: (m1, Beta, s2) through the hall join, (m1, Alpha, s1) through the sponsor join. Only the THREE-way join — all three projections at once — restores exactly the 4 witnessed rows. The Sol. figure of this section’s exercise draws the whole failure mode: the witness grid, the three projections, and the three phantoms, computed.',
    },
    {
      kind: 'para',
      text: 'The sketch also proves the witness is genuine. No non-trivial FD holds on the 4 triples — all six single-attribute determinations fail: members appear with two halls, halls with two members, and so on. And the only candidate key is the full triple, because every attribute pair collides across rows. So the JD is not an FD in disguise, and no pair of projections can be the storage: the relation genuinely needs all three. THAT is what 5NF formalizes. When a JD follows from the keys, the key-projections suffice. Here the JD follows from the three-party RULE, not from any key, so the honest storage is the three projections plus the rule that recombines them.',
    },
    {
      kind: 'para',
      text: 'The honest note the exam needs: GATE prices 5NF by NAME and DEFINITION — “a relation is in 5NF when every join dependency is implied by its candidate keys” — and the case analysis beyond that is graduate-course material, not question-bank material. **6NF** gets the same treatment, one line further up: it is the per-attribute split — each table carries ONE non-key attribute beside its key — the atomic decomposition at which nothing further can be split. Home picture: a room tidied SO hard that every sock lives in its own tiny labeled box. You can’t find anything without opening ten boxes. Split past what the data needs, and storage turns tidy and useless at once. 6NF exists for temporal systems that version every attribute’s history independently, and the club meets it nowhere. Name both correctly, define both in one clause, sketch the 5NF witness if asked for depth — and stop. The ladder above BCNF is real, but the exam’s weight lives on the rungs below.',
    },
    { kind: 'heading', text: 'The Stopping Rule, Stated Honestly' },
    {
      kind: 'para',
      text: 'Every rung so far came with a test; the last lesson of the chapter comes with a JUDGEMENT. Remember porridge. Too hot: the wide sheet, drowning in its own copies. Too cold: the maximal split, every fact alone in its own cold little table. Just right: stop at the rung the data actually needs. The **stopping rule** has three branches, and the engine runs all three as plain boolean logic. Branch one: independent MVDs present? Then the 4NF check is mandatory, whatever else holds — Ana’s sheet lands here, and the split recovers ch.4. Branch two: BCNF clean AND every FD preserved? Then stop at BCNF — the ledger lands here: 6 of 6 rules enforced, nothing more to buy. Branch three: otherwise — BCNF reachable only by dropping an enforceable FD — stop at 3NF, keep the whole relation, and pay the redundancy. The circle lands here, preservation 1 of 2, and 5.3 already priced that trade.',
    },
    {
      kind: 'para',
      text: 'The branches are worth restating as the club would say them at a design review. “Does the relation carry independent set facts?” — check 4NF first; BCNF underneath is necessary but not sufficient. “Does the BCNF split keep every rule in one table?” — if yes, the climb is over; splitting further buys nothing and costs joins. “If the split drops a rule, can the club afford the enforcement gap?” — if no, 3NF is the honest stop. The tolerated redundancy is the PRICE of the rules, not a failure of the design. Note what the rule refuses: climbing for its own sake. Each rung above the one the data needs costs joins on every read and buys nothing the constraints demand.',
    },
    {
      kind: 'para',
      text: 'And now the reversal the whole chapter owes the door desk. Lesson 5.1 opened with the office printing one wide sheet; lessons 5.2 and 5.3 dismantled it as storage. The sheet’s comeback is this: the door-desk ledger EXISTS — as a VIEW. A view is a named query, not a stored table. The club declares the 4-way join of member2, film3, hallinfo and fee2 — fees joined to members on mid, to films on ftitle, to halls on hall. Every time the desk opens the page, the engine rebuilds the thirteen columns fresh. The engine ran the rebuild against the pinned instance: all 5 rows × 13 columns return with ZERO drift against the ledger of 5.1 — every cell identical, cell by cell. The wide sheet was never wrong about CONTENT. It was wrong about PERMANENCE.',
    },
    {
      kind: 'para',
      text: 'The **denormalization** census prices both sides of the reversal — deliberately re-folding facts for read speed — using nothing the chapter has not already computed. What the stored sheet would cost: 17 fact-copies, Cara’s two-touch update with its missed-row lie, 10-null ghost rows on insert, Nashik and Divya stolen by one delete, 8 extra cells per slip forever. What the VIEW buys instead: zero join latency at the desk (the page is assembled on open), one page the clerk can actually read, and a system of record — the BCNF tables — that never disagrees with itself. The rule that separates engineering from superstition: denormalize as a CACHE with a rebuild path, never as the system of record. If the desk needs the page instantly and the join is too slow at scale, MATERIALIZE the view — store the join result, refresh it from the tables — and the rebuild path remains the source of truth. The stored copy then owns speed; the normalized tables still own truth.',
    },
    { kind: 'figure', caption: 'The stopping rule as a flowchart: independent MVDs force the 4NF check. A clean BCNF with all rules preserved stops the climb. A dropped rule stops it at 3NF. The dashed teal loop is the door-desk VIEW, denormalized on demand, looping back to the normalized tables that remain the system of record.', svg: db5DFig3() },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The cache rule, and the one honest exception',
      text: 'A denormalized copy without a rebuild path is a second system of record. It will drift, and the drift is the missed-row lie of 5.1 wearing a new badge. Declare the BCNF tables canonical. Build the wide page as a VIEW. Materialize it only under measured read pressure — with the refresh defined, never hand-edited. The exception that proves the rule: nobody denormalizes to store NEW facts. Denormalization can only re-serve facts the normalized design already owns.',
    },
    {
      kind: 'example',
      title: 'Run the stopping rule on all three of the chapter’s relations',
      steps: [
        'Sol. Split: three relations, three verdicts, one rule.',
        'Take the ledger: no independent MVDs, BCNF clean, all 6 FDs preserved — branch two: STOP AT BCNF.',
        'Now, the circle: no MVDs, BCNF reachable only by dropping (mid, genre) → cid — branch three: STOP AT 3NF and keep the whole relation.',
        'So, Ana’s sheet: independent MVDs present — branch one: the 4NF CHECK, which splits it into the shipped tables.',
        'Hence the rule is a judgement procedure, not a race: the verdict depends on the CONSTRAINTS the relation carries, not on how far the ladder reaches.',
      ],
      answer: 'ledger → BCNF; circle → 3NF; Ana’s sheet → the 4NF check — three relations, three honest stops',
    },
    {
      kind: 'para',
      text: 'One thread from 5.2 deserves its final knot: the seasonal rule. The FD set was always an ARGUMENT, and arguments move. Drop the seasonal law (F6: ftitle → hall, hour) and let each slip carry its own screening. The engine re-ran the whole census under that probe: ftitle+ collapses to 3 attributes, slip+ reaches all 13 (the slip now bridges the screening), the two candidate keys HOLD ({slip} and {mid, ftitle} — the fee is still the fee), and the partial census drops to 2. The redesign that follows is different — hall and hour migrate to the fee’s side — and the club’s design MOVES WITH the assumption, mechanically. That is the deepest sense in which the FD set is a living argument: change the business rule, re-run the ladder, and the schema re-derives itself.',
    },
    { kind: 'heading', text: 'The Chapter’s Arc, Closed' },
    {
      kind: 'para',
      text: 'Read the chapter as one machine and the parts finally click together. 5.1 counted the disease — 17 fact-copies, three anomalies, 65 cells doing 61 cells’ work with a 2.6× tax on every new slip. 5.2 built the language — six business rules, the closure algorithm, the key lattice that found exactly two candidate keys. 5.3 climbed the ladder — 2NF’s three-way split, 3NF’s hall sweep, BCNF’s clean audit, preservation 6 of 6. And 5.4 tested the constraint classes the ladder missed, ran the honest stop, and gave the door desk its sheet back as a VIEW. At every step the numbers came from computations you can re-run, and the destination — member2, film3, hallinfo, fee2, member_phone, member_companion — is not a taste judgement but a derivation.',
    },
    { kind: 'figure', caption: 'The chapter’s arc as four stations — census, language, ladder, stop — with the ledger’s 13 attributes landing as member2(3) + film3(5) + hallinfo(3) + fee2(5) = 16 slots. The scaling numbers stamped: 65 vs 61 at S = 5, 2.6× per new slip, crossover S = 4.5.', svg: db5DFig4() },
    {
      kind: 'table',
      caption: 'The five forms at a glance — the law in one clause, and the club’s computed verdict at each.',
      head: ['Form', 'The law (one clause)', 'The club’s verdict'],
      rows: [
        ['1NF', 'every cell atomic — one value, one type', 'PASS: 65 atomic cells'],
        ['2NF', 'no partial dependency on a composite key', 'FAIL → member2 + film2 + fee2'],
        ['3NF', 'superkey, or prime RHS, or key-subset LHS', 'FAIL on film2 → film3 + hallinfo'],
        ['BCNF', 'every FD’s LHS a superkey of its table', 'PASS: 4 tables, 6 of 6 preserved'],
        ['4NF', 'every non-trivial MVD’s LHS a superkey', 'Ana’s sheet FAIL → the shipped split'],
        ['5NF / 6NF', 'every JD implied by the keys / the per-attribute split', 'named + sketched — the honest boundary'],
      ],
    },
    {
      kind: 'para',
      text: 'The exam corner, and it is the widest in the book: GATE’s CSE syllabus section 9 prices “Integrity constraints, normal forms” and UGC-NET’s Computer Science unit 4 prices “Normalization: functional dependencies, normal forms”. By this point the club has met every shape those papers ask: closure walks, key lattices, lossless-join certificates, the 3NF-vs-BCNF trade, MVD definitions and 4NF splits, with 5NF/6NF named. The question forms repeat: compute the highest normal form of a given relation; decide whether a decomposition is lossless; state the MVD and test it; choose the stop. Every one is a chapter exercise in new clothing.',
    },
    {
      kind: 'para',
      text: 'The club closes the chapter the way it opened it — at the door desk, queue forming, one page needed. The difference is that the page is now a VIEW over four honest tables, the phones live in member_phone, the companions in member_companion, and every anomaly the census once priced has a mechanical cure with a computed certificate. Normalization, the club learned, was never about tidy tables; it was about knowing exactly which facts exist, which constraints bind them, and when to stop paying for structure the data does not need. That knowledge is the chapter’s real cargo, and the reader now carries all of it.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Multivalued dependency', def: 'X →→ Y: fixing X, the Y-values pair with EVERY value of the rest of the row — independent sets, tested by the swap procedure. Ana’s mid →→ phone and mid →→ companion are the club’s examples.' },
        { term: 'Fourth normal form', def: 'every non-trivial MVD’s LHS is a superkey — BCNF lifted to MVDs. Ana’s sheet violates it (mid+ = 2 of 4 attrs), and the split into member_phone + member_companion cures it.' },
        { term: 'Join dependency', def: 'a relation equals EXACTLY the join of its projections — the general constraint class. The sponsor sheet needs all three pairwise projections rejoined, and no pair suffices.' },
        { term: 'Fifth normal form', def: 'every join dependency is implied by the candidate keys (PJNF) — named and defined here, priced on the sponsor sketch: 9 pair facts, 4 witnessed triples, one phantom per pairwise join.' },
        { term: 'Denormalization', def: 'deliberately re-folding facts for read speed — the door-desk ledger as a VIEW. The price is 5.1’s census (17 copies, the anomalies), which is why it is done on demand, not in storage.' },
        { term: 'System of record', def: 'the one storage the club treats as true — the BCNF tables. Any denormalized copy that disagrees with it is a bug, not a fact.' },
        { term: 'Materialized view', def: 'a view whose join result is physically stored and refreshed from the source tables — the honest way to keep the door-desk page fast while the normalized design keeps the truth.' },
        { term: 'The stopping rule', def: 'independent MVDs → the 4NF check; BCNF clean with every rule preserved → stop at BCNF; otherwise → stop at 3NF — then denormalize only as a cache with a rebuild path.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The MVD swap test',
      latex: 'X \\rightarrow\\rightarrow Y \\iff \\text{every swap of } Y \\text{-values between rows agreeing on } X \\text{ stays in } R',
      note: 'the MVD’s closure-algorithm: an operation on rows, run by hand or by engine. Ana’s sheet passes both of its MVDs',
    },
    {
      kind: 'formula',
      name: 'The growth law of folded sets',
      latex: 'k \\times m \\text{ rows} \\;\\text{vs}\\; k + m \\text{ facts}',
      note: '4/4, 6/5, 9/6, 16/8 — the product outruns the sum forever; the cartesian signature priced',
    },
    {
      kind: 'formula',
      name: 'The stopping rule',
      latex: '\\text{independent MVDs} \\Rightarrow \\text{4NF check}; \\quad \\text{BCNF} + \\text{preserved} \\Rightarrow \\text{stop}; \\quad \\text{else} \\Rightarrow \\text{stop at 3NF}',
      note: 'three branches as boolean logic — the ledger, the circle and Ana’s sheet each land on a different one',
    },
    {
      kind: 'quiz',
      title: 'Self-check 5.4',
      items: [
        {
          q: 'On Ana’s sheet, what does the multivalued dependency mid →→ phone actually assert?',
          options: [
            'that each phone value determines exactly one companion',
            'that mid functionally determines a single phone',
            'that the phones are stored in landline-then-mobile order',
            'that Ana’s phone SET appears in full with every companion value — each phone co-occurs with each companion',
            'that the sheet must always carry exactly two phone rows',
          ],
          answer: 3,
          explain: 'the MVD quantifies over SETS: fixing mid, the phone values pair with every companion value — no functional tie, no order. Option 1 is the FD reading the sheet refutes: two phones for one mid. Options 0 and 2 invent structure the club never declared. Option 4 pins a count the law never states — the MVD would hold at three phones too.',
        },
        {
          q: 'State the fourth normal form’s law.',
          options: [
            'every MVD’s right side must be a single attribute',
            'every MVD must also hold as an FD',
            'every non-trivial MVD’s LHS must be a superkey of its relation',
            'multivalued facts are forbidden once a relation reaches BCNF',
            '4NF requires 5NF to hold first',
          ],
          answer: 2,
          explain: '4NF is BCNF lifted to multivalued dependencies — the same one-clause shape (LHS a superkey) applied to the MVD class, non-trivial cases only. Option 1 is backwards: MVDs generalize FDs, not the reverse. Option 0 invents a width limit. Option 3 denies the phenomenon Ana’s sheet exhibits. Option 4 reverses the ladder’s order.',
        },
        {
          q: 'Why does the 4NF split count as the chapter’s arc closing?',
          options: [
            'member_phone(mid, phone) with two rows for m1 and companion keyed (mid, name) ARE the shipped ch.4 tables — the machine lands exactly where the hand design stood',
            'because the split deletes Ana’s companion facts as redundant',
            'because 4NF tables cannot be joined back together',
            'because ch.4 never stored phones or companions at all',
            'because the split stores fewer rows than there are facts',
          ],
          answer: 0,
          explain: 'the split stores 2 phone rows and 2 companion rows — 4 rows for the club’s 4 true facts, zero pairing claims — and those are precisely the shipped member_phone and companion tables of ch.4, with the weak entity’s (mid, name) key. Options 1-3 misstate the arithmetic and the history. Option 4 confuses rows with facts — the counts match exactly.',
        },
        {
          q: 'The sponsor sheet: why does NO pairwise split suffice?',
          options: [
            'because each projection holds too few pair facts to be useful',
            'because the pairwise joins lose witnessed rows',
            'because sponsors refuse two-party contracts',
            'because a hidden functional dependency needs the full triple',
            'because each pairwise join returns 5 rows — one phantom triple the club never witnessed — and only the three-way join restores exactly the 4 witnessed rows',
          ],
          answer: 4,
          explain: 'the three projections hold 9 pair facts; any two joined give 5 triples with exactly one phantom — (m2, Alpha, s2), (m1, Beta, s2) or (m1, Alpha, s1) — while the three-way join returns exactly the 4 witnessed rows. Option 1 inverts the failure mode: rows are ADDED, never lost. Option 3 is refuted by the engine — no nontrivial FD holds on the witness; the join dependency itself is the whole content.',
        },
        {
          q: 'What is the honest stop for the ledger — and what happens to the door desk’s sheet?',
          options: [
            'keep climbing to 5NF, since extra joins are cheap',
            'stop at 3NF, because BCNF would drop an enforceable rule',
            'keep the wide sheet as the system of record, guarded by triggers',
            'check 4NF first, since Ana’s phones might hide an MVD',
            'no independent MVDs, BCNF clean, all six rules preserved — stop at BCNF, and the door desk’s sheet returns as a VIEW rebuilt on demand',
          ],
          answer: 4,
          explain: 'the ledger’s census gives branch two: no independent MVDs, BCNF clean, 6 of 6 FDs preserved — the climb is over, and further rungs buy nothing the constraints demand. The wide sheet survives as the print artifact: a VIEW rebuilt from member2, film3, hallinfo and fee2 with zero drift, denormalized on demand and never the system of record. Options 1-3 misapply the other branches. Option 0 confuses cheap joins with a reason to split.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.4 — graded from first reading to design judgement',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define the multivalued dependency and give the club’s own example.',
              solution: [
                'Sol. Split: state the definition, then price it on the club.',
                'Take the definition: X →→ Y holds iff, for any two rows agreeing on X, the swapped Y-values pair with the other row’s remaining values and BOTH swaps stay in the relation.',
                'Now, the club’s case: mid →→ phone — Ana’s phone set (555-0101, 555-0102) pairs in full with every companion value.',
                'So, mid →→ companion holds the same way: the two fact sets are independent-many about one key.',
                'Hence an MVD is the constraint of independent sets — exactly what FDs (at-most-one) cannot express.',
              ],
              answer: 'X →→ Y: the Y-set pairs with every remaining value — Ana’s phones and companions are the club’s two examples',
            },
            {
              q: 'Count Ana’s sheet: rows, fact cells, pairing claims, true facts.',
              solution: [
                'Sol. Split: 2 phones × 2 companions, then the census.',
                'Take the shape: 2 × 2 = 4 rows — each phone co-occurs with each companion.',
                'Now, the cells: 4 rows × 2 fact columns = 8 fact cells (phone and companion per row).',
                'So, the claims: each of the 4 rows asserts a phone-companion pairing — 4 claims, none earned.',
                'Hence the truth: 2 phone facts + 2 companion facts = 4 — the sheet carries the same 4 facts twice over and invents the pairings.',
              ],
              answer: '4 rows, 8 fact cells, 4 unearned pairing claims, 2 + 2 = 4 true facts',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Walk the swap test by hand on Ana’s sheet and state what it proves.',
              solution: [
                'Sol. Split: pick two rows, swap, check both results.',
                'Take t1 = (m1, Ana, 555-0101, Ria) and t2 = (m1, Ana, 555-0102, Tavish) — agreeing on mid.',
                'Now, swap the phone values across the rows: (m1, Ana, 555-0102, Ria) and (m1, Ana, 555-0101, Tavish).',
                'So, both swapped rows are present on the sheet — the swap test passes for mid →→ phone.',
                'Hence the MVD holds as a matter of ROWS, not of reading: the sheet’s very shape makes the phone set travel with every companion.',
              ],
              answer: 'both swaps stay in the sheet — mid →→ phone holds, tested on rows like a closure',
            },
            {
              q: 'State the 4NF law and test member_sheet against it.',
              solution: [
                'Sol. Split: state the law, then run the superkey check.',
                'Take the law: every non-trivial MVD’s LHS must be a superkey of its relation.',
                'Now, the sheet’s MVDs: mid →→ phone and mid →→ companion — both non-trivial.',
                'So, the check: mid+ = {mid, mname} — 2 of the sheet’s 4 attributes — so mid is NOT a superkey.',
                'Hence member_sheet violates 4NF on both MVDs: the rung above BCNF catches what the FD-only ladder missed.',
              ],
              answer: 'mid+ = 2 of 4 attributes — not a superkey; the sheet violates 4NF on both non-trivial MVDs',
            },
            {
              q: 'Explain why the phone facts are NOT derivable from the companion facts, and vice versa.',
              solution: [
                'Sol. Split: construct two worlds that share one fact set and differ on the other.',
                'Take world 1: rows carrying companion Ria with phone 555-0101 AND with 555-0102 — same companion facts, two phone facts.',
                'Now, world 2: only (Ria, 555-0101) — the same single companion fact, one phone fact.',
                'So, identical companion knowledge supports different phone knowledge: the phone set is not a function of the companion set.',
                'Hence the reverse construction works too (same phones, companions differing) — the two sets are INDEPENDENT, which is what makes the MVD non-trivial and the fold dishonest.',
              ],
              answer: 'same companions can ride different phones and vice versa — the sets are independent, neither derives the other',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Perform the 4NF split of Ana’s sheet and compare the storage against the sheet.',
              figures: [{ caption: 'The 4NF split’s storage: the sheet writes 8 fact cells and 4 invented pairing claims. The split writes 4 fact cells and zero claims — same 4 rows.', svg: db5DSol1() }],
              solution: [
                'Sol. Split: separate the fact sets, then price both designs.',
                'Take the split: member_phone(mid, phone) — 2 rows; member_companion(mid, name) — 2 rows.',
                'Now, the sheet’s bill: 4 rows carrying 8 fact cells plus 4 pairing claims nobody earned.',
                'So, the split’s bill: 4 rows carrying exactly 4 fact cells and zero pairing claims — the same 4 rows, half the cells, no inventions.',
                'Hence the split is the honest storage: every fact once, no claim the club cannot back.',
              ],
              answer: 'sheet: 8 fact cells + 4 invented claims; split: 4 fact cells + 0 claims — same 4 rows',
            },
            {
              q: 'Prove the 4NF split is lossless by the join test.',
              solution: [
                'Sol. Split: run the mid-join, then compare row by row.',
                'Take the join: member_phone joined with member_companion on mid — m1 meets m1.',
                'Now, each of the 2 phone rows pairs with each of the 2 companion rows: 2 × 2 = 4 result rows.',
                'So, the result is exactly the sheet: (0101, Ria), (0101, Tavish), (0102, Ria), (0102, Tavish) — nothing lost, nothing extra.',
                'Hence the split is lossless — and that is the MVD’s licence: the independence the sheet abused is precisely the right to decompose.',
              ],
              answer: 'the mid-join returns exactly the 4-row sheet — lossless, by the MVD’s own licence',
            },
            {
              q: 'State and verify the growth law of folded fact sets.',
              solution: [
                'Sol. Split: rows multiply, facts add — walk the sizes.',
                'Take (k, m) = (2, 2): 4 rows for 4 facts — the benign case, ratio 1.0.',
                'Now, (3, 2): 6 rows for 5 facts; (3, 3): 9 rows for 6 — the sheet storing half again the truth.',
                'So, (4, 4): 16 rows for 8 facts — ratio 2.0: the folded sheet’s cost is the PRODUCT of the set sizes while the truth is their SUM.',
                'Hence the law: every new phone multiplies across every companion — folding independent sets multiplies cost where the truth merely adds it.',
              ],
              answer: 'rows k × m vs facts k + m: 4/4, 6/5, 9/6, 16/8 — the product outruns the sum',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Run the sponsor sketch: from the 9 pair facts to the witnessed triples to the pairwise-join failure.',
              figures: [{ caption: 'The 5NF witness: three projections of 3 pair facts each. Every pairwise join returns 5 rows with one phantom. The three-way join restores the 4 witnessed rows.', svg: db5DSol2() }],
              solution: [
                'Sol. Split: apply the three-party rule, project, then test the pairs.',
                'Take the rule: a sponsorship needs all three pair facts — member-hall, hall-sponsor, member-sponsor.',
                'Now, the 9 pair facts witness exactly 4 triples: (m1, Beta, s1), (m2, Alpha, s1), (m2, Beta, s1), (m2, Beta, s2).',
                'So, the projections: 3 + 3 + 3 = 9 pair facts — but any TWO joined give 5 triples with one phantom: (m2, Alpha, s2), (m1, Beta, s2) or (m1, Alpha, s1).',
                'Hence only the THREE-way join restores exactly the 4 witnessed rows: the relation needs all three projections — the join dependency’s whole content.',
              ],
              answer: '9 pair facts → 4 witnessed triples; each pairwise join 5 rows with one phantom — three projections or none',
            },
            {
              q: 'Show that the sponsor witness is not an FD story in disguise.',
              solution: [
                'Sol. Split: test all six determinations, then the keys.',
                'Take the FD test on the 4 triples: m appears with Beta and Alpha; h appears with m1 and m2; s appears with m1 and m2 — all six single-attribute determinations fail.',
                'Now, no composite determination saves it either: each attribute pair collides across rows ((m1, Beta) and (m1, s1) each appear with two values of the third).',
                'So, the only candidate key is the full triple — and all three attributes are prime.',
                'Hence the JD is genuine: no functional shortcut encodes the three-party rule, which is why 5NF exists as its own rung.',
              ],
              answer: 'all six single-attribute FDs fail and every pair collides — the triple is the only key; the JD is genuine',
            },
            {
              q: 'Name 5NF and 6NF honestly: definitions, and where each matters.',
              solution: [
                'Sol. Split: one clause each, then the honest boundary.',
                'Take 5NF (PJNF): every join dependency holding in the relation is implied by its candidate keys — the sponsor sketch is the witness of a JD that is NOT key-implied.',
                'Now, 6NF: the per-attribute split — each relation carries ONE non-key attribute beside its key; nothing further can be split.',
                'So, the boundary: GATE prices the names and the definitions; 5NF’s case analysis is graduate material, and 6NF belongs to temporal systems that version each attribute’s history.',
                'Hence the club’s honest reach: BCNF and 4NF are worked rungs; 5NF is named, defined and sketched; 6NF is named — and the climb stops where the data stops needing it.',
              ],
              answer: '5NF: every JD key-implied (PJNF); 6NF: the per-attribute split for temporal systems — named, not labored',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Run the stopping rule on the ledger, the circle and Ana’s sheet, and justify each verdict.',
              solution: [
                'Sol. Split: three relations, three branches, one rule.',
                'Take the ledger: no independent MVDs; BCNF clean; all 6 FDs preserved — branch two: STOP AT BCNF.',
                'Now, the circle: no MVDs, but the BCNF split preserves only 1 of 2 FDs — branch three: STOP AT 3NF and keep the whole relation.',
                'So, Ana’s sheet: independent MVDs present — branch one: the 4NF CHECK, which splits it into the shipped member_phone and companion tables.',
                'Hence the verdicts are constraint-driven, not ambition-driven: each relation stops at the rung its own dependencies demand.',
              ],
              answer: 'ledger → stop at BCNF; circle → stop at 3NF; Ana’s sheet → the 4NF check — three branches, three verdicts',
            },
            {
              q: 'Argue the door-desk reversal: what the VIEW buys, what denormalization would cost, and the cache rule.',
              figures: [{ caption: 'The door-desk trade: as system of record the wide ledger costs 17 copies, the missed-row lie, forced nulls and stolen deletes. As a VIEW it buys zero join latency, rebuilt with zero drift.', svg: db5DSol3() }],
              solution: [
                'Sol. Split: price the stored sheet, price the view, then state the rule.',
                'Take the stored sheet’s bill: 17 fact-copies, Cara’s 2-touch update with the missed-row lie, 10-null ghost rows, deletes that steal Nashik and Divya, 8 extra cells per slip.',
                'Now, the VIEW’s price: nothing stored — the 4-way join of member2, film3, hallinfo and fee2 rebuilds the 13 columns on demand with ZERO drift against the pinned instance.',
                'So, the buy: zero join latency at the desk, one page the clerk can read, and a system of record that never disagrees with itself.',
                'Hence the cache rule: denormalize as a cache with a rebuild path — materialize only under measured read pressure — never as the system of record.',
              ],
              answer: 'the sheet returns as a VIEW: zero drift, zero stored copies — denormalize on demand, never in the system of record',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The seasonal probe as the living argument: drop F6 (ftitle → hall, hour), add slip → hall, hour. Recompute the census and argue what it proves.',
              solution: [
                'Sol. Split: re-run the machinery under the new rule, then read the lesson.',
                'Take the probe’s closures: ftitle+ collapses to 3 attributes (the film card only); slip+ reaches all 13 — the slip now bridges the screening.',
                'Now, the keys: both candidate keys HOLD — {slip} and {mid, ftitle} — the fee is still the fee.',
                'So, the partial census drops to 2 (F1 and F2): hall and hour have migrated to the fee’s side, and the redesign follows mechanically.',
                'Hence the proof: the FD set is a living argument — change a business rule, re-run the ladder, and the schema re-derives itself; no design is pinned above its assumptions.',
              ],
              answer: 'ftitle+ = 3, slip+ = 13, keys hold at two, partials drop to 2 — the design moves with the assumption',
            },
            {
              q: 'Close the chapter: argue why the BCNF schema plus the on-demand VIEW dominates both extremes — the wide sheet and the maximal split.',
              solution: [
                'Sol. Split: price the three designs against the club’s real workload.',
                'Take the wide sheet: fastest single-table reads, but 17 copies, three anomalies, 2.6 cells per slip of growth — it fails as the system of record.',
                'Now, the maximal split (6NF thinking): every attribute its own table — the too-tidy room: no redundancy anywhere, but every desk query opens every box (a four-way-plus join) and the clerk’s one page disappears into machinery.',
                'So, the honest middle: BCNF tables (4 tables, 16 slots, 6 of 6 rules enforced) as the system of record, plus the door-desk VIEW rebuilt on demand with zero drift — porridge just right.',
                'Hence the chapter’s last law: normalize until the constraints stop demanding splits, denormalize only where the READS demand it — and keep the rebuild path so truth and speed never have to argue.',
              ],
              answer: 'BCNF as the system of record + the VIEW as the print artifact — the honest middle dominates both extremes',
            },
          ],
        },
      ],
    },
  ],
}
