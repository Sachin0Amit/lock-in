import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 4 "Database Design and E-R Modeling"
 * (whole-chapter 3-of-3: EXAM-GAP LANE RUN 26, 2026-12-16 - the ALL-SUBJECTS
 * rotation slot 8's DBMS visit. The gateway wall killed the three-seat launch
 * empty (the eighth consecutive fire) - all three lessons ORCHESTRATOR-WRITTEN
 * per the amendment-5 ladder and the standing run-25 precedent. The film-club
 * world continues from ch.1-3; every number pinned by pin_check_db4.py 99/99
 * pre-prose and recomputed in the three engines (db4A 45/45, db4B 45/45,
 * db4C 44/44): 4.1 'The E-R Model and Cardinality' (the vocabulary, the four
 * cardinality shapes priced on the club, participation claimed with witnesses,
 * the weak COMPANION machinery, Chen 1976 TODS 1(1) 9-36); 4.2 'Reducing
 * Diagrams to Relations' (the nine-card recipe, the two route censuses 10/31
 * unfolded vs 9/30 folded recomputed from per-table primitives, the union-key
 * arithmetic loan 3 / screening 3 / fee 4, the genre relocation loan 4->3 /
 * film 3->4, the shipped-DDL reckoning); 4.3 'The Design-Issues Census' (the
 * own-facts test, the SITS phantom census 8 admitted / 4 witnessed / 4
 * phantoms computed from the witness, the aggregation box reducing to
 * screening_eval 4 columns, the identity test COMPANION weak vs CARD strong,
 * the null's ledger on Farid's city, the seven-question design gate). Quiz
 * keys [0,0,4,1,3] / [0,1,0,4,2] / [0,1,1,2,4] - one-repeat class, pairwise
 * distinct, probed FREE against the LIVE 926-tuple shipped census. The palette
 * is the DLD slate scheme - the library-wide standard.
 *
 * PROVENANCE: ground = cs-db-sks7e-ch7 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e ch.7 'Entity-Relationship Model', absorbed,
 * never reproduced) + cs-db-chen1976 (Chen, ACM TODS 1(1) March 1976,
 * pp. 9-36, web-verified 2026-12-16 at dl.acm.org) + cs-db-gate-s9 (the GATE
 * CSE Section 9 line) + cs-db-ugc-net-u4 (the UGC-NET unit 4 line). OUR OWN
 * film-club world replaces the book's examples throughout. STUDY-NEVER-
 * REPRODUCE: every figure, Illustration, quiz item and exercise is OUR OWN.
 */
// ---------------------------------------------------------------------------
// seat A part part-db4A.ts (the lesson object: lessonDb4A)
// seat B part part-db4B.ts (the lesson object: lessonDb4B)
// seat C part part-db4C.ts (the lesson object: lessonDb4C)
// ---------------------------------------------------------------------------



// ===================== SEAT A — lesson 4.1 =====================

/* ==================================================================
 * seat A — lesson 4.1 'The E-R Model and Cardinality'
 * Database Management Systems ch.4 'Database Design and E-R Modeling'
 * (the EXAM-GAP LANE RUN 26 fire, the ALL-SUBJECTS rotation slot 8's
 * DBMS visit). Orchestrator-writes per the standing gateway-wall
 * precedent (runs 5/6/7/12/13/22/23/24/25 — the 26th fire's three-seat
 * launch died empty too, the amendment-5 ladder invoked).
 *
 * Every arithmetic fact is pinned in
 * docs/research/dbms-ch04-wip/pin_check_db4.py (99/99 GREEN pre-prose);
 * the TS engine v-db4A.ts recomputes every derived line again (engine
 * wins over prose). The film-club world is the one ch.1-3 shipped:
 * member m1..m6, the loan/fee/screening DDLs, the fee census
 * sum 510 / count 5 / avg 102 / max 260 / min 0.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN; the SKS 7e ch.7 ground is absorbed, not
 * copied (provenance: cs-db-sks7e-ch7, cs-db-chen1976, cs-db-gate-s9).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c4A = {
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
const f4A = 'ui-sans-serif, system-ui, sans-serif'
const r4A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db4A SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db4ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c4A.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4A(x)}" y="${r4A(y)}" font-family="${f4A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db4ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4A.ink, w = 2, dash = '',
): string =>
  `<line x1="${r4A(x1)}" y1="${r4A(y1)}" x2="${r4A(x2)}" y2="${r4A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db4ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2, dash = ''): string =>
  `<rect x="${r4A(x)}" y="${r4A(y)}" width="${r4A(w)}" height="${r4A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db4ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 2, double = false): string => {
  const base = `<rect x="${r4A(x)}" y="${r4A(y)}" width="${r4A(w)}" height="${r4A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  if (!double) return base
  return base + `<rect x="${r4A(x + 4)}" y="${r4A(y + 4)}" width="${r4A(w - 8)}" height="${r4A(h - 8)}" rx="${Math.max(rad - 3, 2)}" fill="none" stroke="${stroke}" stroke-width="1.6"/>`
}

const db4ADiamond = (cx: number, cy: number, w: number, h: number, fill: string, stroke: string, sw = 2, double = false): string => {
  const pts = `${r4A(cx)},${r4A(cy - h / 2)} ${r4A(cx + w / 2)},${r4A(cy)} ${r4A(cx)},${r4A(cy + h / 2)} ${r4A(cx - w / 2)},${r4A(cy)}`
  const base = `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
  if (!double) return base
  const k = 0.68
  const inner = `${r4A(cx)},${r4A(cy - (h * k) / 2)} ${r4A(cx + (w * k) / 2)},${r4A(cy)} ${r4A(cx)},${r4A(cy + (h * k) / 2)} ${r4A(cx - (w * k) / 2)},${r4A(cy)}`
  return base + `<polygon points="${inner}" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>`
}

const db4AOval = (cx: number, cy: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, style: 'solid' | 'dashed' | 'double' | 'double-dashed' = 'solid'): string => {
  const dash = style === 'dashed' || style === 'double-dashed' ? ` stroke-dasharray="5 4"` : ''
  const base = `<ellipse cx="${r4A(cx)}" cy="${r4A(cy)}" rx="${r4A(w / 2)}" ry="${r4A(h / 2)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash}/>`
  if (style !== 'double' && style !== 'double-dashed') return base
  return base + `<ellipse cx="${r4A(cx)}" cy="${r4A(cy)}" rx="${r4A(w / 2 - 4)}" ry="${r4A(h / 2 - 3.5)}" fill="none" stroke="${stroke}" stroke-width="1.4"${dash}/>`
}

const db4ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the club's first E-R diagram */
const db4AFig1 = (): string => {
  const p: string[] = []
  p.push(db4ATxt(390, 26, 'THE FILM CLUB DRAWS ITS FIRST E-R DIAGRAM', 13, c4A.slate, 'middle', '700'))
  // entities
  p.push(db4ARrect(30, 150, 118, 54, 8, c4A.panel, c4A.slate, 2.4))
  p.push(db4ATxt(89, 182, 'MEMBER', 13, c4A.ink, 'middle', '700'))
  p.push(db4ARect(318, 52, 106, 54, c4A.panel, c4A.slate, 2.4))
  p.push(db4ATxt(371, 84, 'FILM', 13, c4A.ink, 'middle', '700'))
  p.push(db4ARect(600, 52, 104, 54, c4A.panel, c4A.slate, 2.4))
  p.push(db4ATxt(652, 84, 'HALL', 13, c4A.ink, 'middle', '700'))
  // relationship diamonds
  p.push(db4ADiamond(210, 200, 108, 60, '#ffffff', c4A.teal, 2.2))
  p.push(db4ATxt(210, 196, 'BORROWS', 11.5, c4A.teal, 'middle', '700'))
  p.push(db4ATxt(210, 212, 'due ⌄', 10, c4A.mid, 'middle', '600'))
  p.push(db4ADiamond(210, 312, 108, 60, '#ffffff', c4A.violet, 2.2))
  p.push(db4ATxt(210, 308, 'SETTLES', 11.5, c4A.violet, 'middle', '700'))
  p.push(db4ATxt(210, 324, 'amount · paid_on', 9.5, c4A.mid, 'middle', '600'))
  p.push(db4ADiamond(500, 160, 112, 60, '#ffffff', c4A.amber, 2.2))
  p.push(db4ATxt(500, 156, 'SCREENS', 11.5, c4A.amber, 'middle', '700'))
  p.push(db4ATxt(500, 172, 'hour ⌄', 10, c4A.mid, 'middle', '600'))
  // edges with cardinality labels
  p.push(db4ALine(140, 172, 162, 182, c4A.slate, 2))
  p.push(db4ATxt(148, 166, 'M', 12, c4A.ink, 'middle', '700'))
  p.push(db4ALine(258, 182, 318, 100, c4A.slate, 2))
  p.push(db4ATxt(296, 128, 'N', 12, c4A.ink, 'middle', '700'))
  p.push(db4ALine(140, 296, 170, 286, c4A.slate, 2))
  p.push(db4ATxt(150, 302, 'M', 12, c4A.ink, 'middle', '700'))
  p.push(db4ALine(250, 300, 326, 106, c4A.slate, 2))
  p.push(db4ATxt(310, 216, 'N', 12, c4A.ink, 'middle', '700'))
  p.push(db4ALine(424, 88, 448, 140, c4A.slate, 2))
  p.push(db4ATxt(430, 116, 'M', 12, c4A.ink, 'middle', '700'))
  p.push(db4ALine(554, 130, 600, 92, c4A.slate, 2))
  p.push(db4ATxt(580, 106, 'N', 12, c4A.ink, 'middle', '700'))
  p.push(db4ATxt(390, 348, 'rectangles hold the things the club remembers; diamonds name the things they DO together', 11.5, c4A.mid))
  p.push(db4ATxt(390, 366, 'every diamond leg carries its M or N', 11.5, c4A.mid))
  return db4ASvg(780, 380, 'The club E-R diagram: rectangles MEMBER, FILM and HALL; diamonds BORROWS with the descriptive due date, SETTLES with amount and paid on, and SCREENS with hour; cardinality letters M and N on every leg', p)
}

/* Fig 2 — the attribute census on MEMBER */
const db4AFig2 = (): string => {
  const p: string[] = []
  p.push(db4ATxt(420, 26, 'THE ATTRIBUTE CENSUS: FIVE KINDS OF FACT ONE MEMBER CARRIES', 13, c4A.slate, 'middle', '700'))
  // central entity
  p.push(db4ARrect(340, 160, 160, 64, 8, c4A.panel, c4A.slate, 2.6))
  p.push(db4ATxt(420, 188, 'MEMBER', 14, c4A.ink, 'middle', '700'))
  p.push(db4ATxt(420, 208, 'm1 · Ana', 11, c4A.mid, 'middle', '600'))
  // simple key attribute
  p.push(db4AOval(120, 90, 96, 40, '#ffffff', c4A.teal, 2))
  p.push(db4ATxt(120, 94, 'mid', 12, c4A.teal, 'middle', '700'))
  p.push(db4ALine(164, 112, 350, 164, c4A.teal, 1.6))
  p.push(db4ATxt(96, 66, 'key (underlined)', 9.5, c4A.teal, 'middle', '600'))
  // simple
  p.push(db4AOval(90, 180, 104, 40, '#ffffff', c4A.slate, 1.8))
  p.push(db4ATxt(90, 184, 'name', 12, c4A.ink, 'middle', '600'))
  p.push(db4ALine(142, 180, 340, 186, c4A.slate, 1.6))
  // composite (address -> 3)
  p.push(db4AOval(700, 110, 110, 42, '#ffffff', c4A.amber, 1.8))
  p.push(db4ATxt(700, 114, 'address', 12, c4A.amber, 'middle', '700'))
  p.push(db4ALine(648, 126, 490, 170, c4A.amber, 1.6))
  for (const [i, sub] of ['street', 'city', 'pin'].entries()) {
    const y = 186 + i * 40
    p.push(db4AOval(702, y, 86, 30, '#ffffff', c4A.sep, 1.5))
    p.push(db4ATxt(702, y + 4, sub, 10.5, c4A.mid, 'middle', '600'))
    p.push(db4ALine(660, y - 8, 682, y - 16, c4A.sep, 1.3))
  }
  p.push(db4ATxt(736, 322, 'composite → columns', 9.5, c4A.amber, 'middle', '600'))
  // multivalued (double ovals)
  p.push(db4AOval(160, 300, 112, 44, '#ffffff', c4A.blue, 1.8, 'double'))
  p.push(db4ATxt(160, 296, 'phone', 12, c4A.blue, 'middle', '700'))
  p.push(db4ATxt(160, 312, '98… · 91…', 9.5, c4A.mid, 'middle', '600'))
  p.push(db4ALine(206, 282, 348, 224, c4A.blue, 1.6))
  p.push(db4ATxt(64, 262, 'multivalued', 9.5, c4A.blue, 'middle', '600'))
  // derived (dashed)
  p.push(db4AOval(430, 306, 140, 44, '#ffffff', c4A.violet, 1.8, 'dashed'))
  p.push(db4ATxt(430, 310, 'years_in_club', 12, c4A.violet, 'middle', '700'))
  p.push(db4ALine(430, 284, 424, 224, c4A.violet, 1.6))
  p.push(db4ATxt(500, 322, 'derived: 2026 − joined', 9.5, c4A.violet, 'middle', '600'))
  p.push(db4ATxt(420, 366, 'the census: key, simple, composite, multivalued, derived — five kinds, one rectangle', 11.5, c4A.mid))
  return db4ASvg(840, 384, 'The MEMBER entity with five attribute kinds around it: key mid, simple name, composite address splitting into street city and pin, multivalued phone as a double oval, and derived years_in_club as a dashed oval', p)
}

/* Fig 3 — the four cardinality shapes */
const db4AFig3 = (): string => {
  const p: string[] = []
  p.push(db4ATxt(400, 26, 'THE FOUR MAPPING CARDINALITIES, PRICED ON THE CLUB', 13, c4A.slate, 'middle', '700'))
  const cell = (x: number, y: number, left: string, rel: string, right: string, lLab: string, rLab: string, cap: string, col: string) => {
    p.push(db4ARect(x, y, 64, 30, c4A.panel, c4A.slate, 1.8))
    p.push(db4ATxt(x + 32, y + 19, left, 9.5, c4A.ink, 'middle', '700'))
    p.push(db4ADiamond(x + 122, y + 15, 80, 40, '#ffffff', col, 1.8))
    p.push(db4ATxt(x + 122, y + 19, rel, 8.5, col, 'middle', '700'))
    p.push(db4ARect(x + 220, y, 64, 30, c4A.panel, c4A.slate, 1.8))
    p.push(db4ATxt(x + 252, y + 19, right, 9.5, c4A.ink, 'middle', '700'))
    p.push(db4ALine(x + 64, y + 15, x + 88, y + 15, c4A.slate, 1.8))
    p.push(db4ALine(x + 162, y + 15, x + 220, y + 15, c4A.slate, 1.8))
    p.push(db4ATxt(x + 76, y + 10, lLab, 11, c4A.ink, 'middle', '700'))
    p.push(db4ATxt(x + 208, y + 10, rLab, 11, c4A.ink, 'middle', '700'))
    p.push(db4ATxt(x + 142, y + 58, cap, 9.5, c4A.mid, 'middle', '600'))
  }
  cell(6, 44, 'MEMBER', 'HOLDS', 'CARD', '1', '1', 'one card per member — 1:1', c4A.teal)
  cell(406, 44, 'CARER', 'CARES', 'HALL', '1', 'N', 'one caretaker, many halls — 1:N', c4A.blue)
  cell(6, 132, 'HALL', 'SERVED', 'CARER', 'N', '1', 'the mirror — N:1', c4A.blue)
  cell(406, 132, 'MEMBER', 'BORROWS', 'FILM', 'M', 'N', 'both sides many — M:N', c4A.violet)
  p.push(db4ATxt(400, 220, 'read the letter at the FAR end of each leg: it counts how many of', 11.5, c4A.mid))
  p.push(db4ATxt(400, 238, 'that far entity one instance of the near entity may touch', 11.5, c4A.mid))
  p.push(db4ATxt(400, 262, 'the M:N verdict: neither side can carry the other’s key alone — the pair is the key', 11.5, c4A.slate, 'middle', '700'))
  return db4ASvg(800, 282, 'A two-by-two grid of the four cardinality shapes: HOLDS one-to-one, CARES one-to-many, SERVED many-to-one and BORROWS many-to-many, each drawn as two rectangles joined by a labelled diamond', p)
}

/* Fig 4 — participation census */
const db4AFig4 = (): string => {
  const p: string[] = []
  p.push(db4ATxt(390, 26, 'PARTICIPATION: WHO MUST SHOW UP, WHO MAY STAY HOME', 13, c4A.slate, 'middle', '700'))
  p.push(db4ARect(40, 110, 110, 48, c4A.panel, c4A.slate, 2.2))
  p.push(db4ATxt(95, 138, 'FILM', 12.5, c4A.ink, 'middle', '700'))
  p.push(db4ADiamond(250, 134, 110, 52, '#ffffff', c4A.amber, 2.2))
  p.push(db4ATxt(250, 138, 'SCREENS', 11, c4A.amber, 'middle', '700'))
  p.push(db4ARect(380, 110, 100, 48, c4A.panel, c4A.slate, 2.2))
  p.push(db4ATxt(430, 138, 'HALL', 12.5, c4A.ink, 'middle', '700'))
  // total participation: double line
  p.push(db4ALine(150, 128, 196, 130, c4A.amber, 2))
  p.push(db4ALine(150, 136, 196, 138, c4A.amber, 2))
  p.push(db4ATxt(172, 118, 'M', 11, c4A.ink, 'middle', '700'))
  p.push(db4ALine(306, 136, 380, 132, c4A.amber, 2))
  p.push(db4ATxt(344, 126, 'N', 11, c4A.ink, 'middle', '700'))
  p.push(db4ATxt(173, 158, 'double line = total', 9.5, c4A.amber, 'middle', '700'))
  p.push(db4ATxt(345, 158, 'every film screens somewhere', 9.5, c4A.mid, 'middle', '600'))
  // partial
  p.push(db4ARect(40, 240, 110, 48, c4A.panel, c4A.slate, 2.2))
  p.push(db4ATxt(95, 268, 'MEMBER', 12.5, c4A.ink, 'middle', '700'))
  p.push(db4ADiamond(250, 264, 110, 52, '#ffffff', c4A.teal, 2.2))
  p.push(db4ATxt(250, 268, 'BORROWS', 11, c4A.teal, 'middle', '700'))
  p.push(db4ARect(380, 240, 100, 48, c4A.panel, c4A.slate, 2.2))
  p.push(db4ATxt(430, 268, 'FILM', 12.5, c4A.ink, 'middle', '700'))
  p.push(db4ALine(150, 264, 196, 264, c4A.teal, 2))
  p.push(db4ATxt(172, 254, 'M', 11, c4A.ink, 'middle', '700'))
  p.push(db4ALine(306, 264, 380, 264, c4A.teal, 2))
  p.push(db4ATxt(344, 254, 'N', 11, c4A.ink, 'middle', '700'))
  p.push(db4ATxt(173, 288, 'single line = partial', 9.5, c4A.teal, 'middle', '700'))
  p.push(db4ATxt(345, 288, 'm6 borrowed nothing yet', 9.5, c4A.mid, 'middle', '600'))
  p.push(db4ATxt(390, 330, 'the participation census: SCREENS total on the film side, BORROWS partial', 11.5, c4A.mid))
  p.push(db4ATxt(390, 350, 'the fee ledger’s five settled rows against six members price SETTLES partial too', 11.5, c4A.mid))
  return db4ASvg(780, 366, 'Two relationship diagrams comparing participation: FILM joins SCREENS with a double line meaning total, MEMBER joins BORROWS with a single line meaning partial, with the note that member m6 has borrowed nothing', p)
}

/* Fig 5 — the weak entity */
const db4AFig5 = (): string => {
  const p: string[] = []
  p.push(db4ATxt(400, 26, 'THE WEAK ENTITY: COMPANION BORROWS ITS IDENTITY FROM MEMBER', 13, c4A.slate, 'middle', '700'))
  p.push(db4ARrect(60, 140, 130, 60, 8, c4A.panel, c4A.slate, 2.6))
  p.push(db4ATxt(125, 166, 'MEMBER', 13, c4A.ink, 'middle', '700'))
  p.push(db4ATxt(125, 186, 'the owner', 10, c4A.mid, 'middle', '600'))
  p.push(db4ADiamond(300, 170, 130, 62, '#ffffff', c4A.teal, 2.2, true))
  p.push(db4ATxt(300, 166, 'BRINGS', 11.5, c4A.teal, 'middle', '700'))
  p.push(db4ATxt(300, 184, 'identifying', 9.5, c4A.mid, 'middle', '600'))
  p.push(db4ARrect(460, 140, 150, 60, 8, c4A.panel, c4A.blue, 2.6, true))
  p.push(db4ATxt(535, 166, 'COMPANION', 13, c4A.blue, 'middle', '700'))
  p.push(db4ATxt(535, 186, 'the weak set', 10, c4A.mid, 'middle', '600'))
  p.push(db4ALine(190, 170, 235, 170, c4A.slate, 2))
  p.push(db4ALine(365, 170, 460, 170, c4A.slate, 2))
  p.push(db4ATxt(212, 160, '1', 11.5, c4A.ink, 'middle', '700'))
  p.push(db4ATxt(415, 160, 'N', 11.5, c4A.ink, 'middle', '700'))
  // the discriminator + cascade
  p.push(db4AOval(535, 280, 120, 40, '#ffffff', c4A.blue, 1.8, 'dashed'))
  p.push(db4ATxt(535, 284, 'name (partial key)', 10.5, c4A.blue, 'middle', '700'))
  p.push(db4ALine(535, 200, 535, 260, c4A.blue, 1.6))
  p.push(db4AOval(160, 280, 130, 40, '#ffffff', c4A.slate, 1.8))
  p.push(db4ATxt(160, 284, 'mid (the owner’s key)', 10, c4A.slate, 'middle', '600'))
  p.push(db4ALine(160, 200, 160, 260, c4A.slate, 1.6))
  p.push(db4ATxt(400, 340, 'a companion is never just "Ria" — the club knows WHICH member brought Ria:', 11.5, c4A.mid))
  p.push(db4ATxt(400, 360, 'the full identification is (mid, name), and the double outlines are the notation’s promise', 11.5, c4A.mid))
  return db4ASvg(800, 380, 'The weak entity diagram: single rectangle MEMBER joined by a double diamond BRINGS to a double rectangle COMPANION, with the owner key mid and the dashed partial key name combining into the identification', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol Fig 1 — the recursive relationship with roles */
const db4ASol1 = (): string => {
  const p: string[] = []
  p.push(db4ARect(60, 60, 110, 44, c4A.panel, c4A.slate, 2.2))
  p.push(db4ATxt(115, 86, 'MEMBER', 12, c4A.ink, 'middle', '700'))
  p.push(db4ADiamond(330, 82, 120, 56, '#ffffff', c4A.violet, 2.2))
  p.push(db4ATxt(330, 86, 'REFERRAL', 11, c4A.violet, 'middle', '700'))
  p.push(db4ALine(170, 74, 270, 74, c4A.slate, 2))
  p.push(db4ALine(170, 96, 270, 94, c4A.slate, 2))
  p.push(db4ATxt(214, 68, 'referrer (1)', 9.5, c4A.slate, 'middle', '700'))
  p.push(db4ATxt(222, 92, 'referred (N)', 9.5, c4A.slate, 'middle', '700'))
  p.push(db4ATxt(330, 140, 'one diamond, TWO legs, two role names — a member refers and is referred', 11, c4A.mid))
  p.push(db4ATxt(330, 162, 'the pair (referrer, referred) is the relationship’s key; m1 = m1 is refused', 11, c4A.mid))
  return db4ASvg(660, 186, 'A recursive REFERRAL diamond on the MEMBER entity with two legs labelled referrer one and referred many, the pair forming the relationship key', p)
}

/* Sol Fig 2 — the participation repair */
const db4ASol2 = (): string => {
  const p: string[] = []
  p.push(db4ARect(40, 60, 110, 44, c4A.panel, c4A.slate, 2.2))
  p.push(db4ATxt(95, 86, 'FILM', 12, c4A.ink, 'middle', '700'))
  p.push(db4ADiamond(280, 82, 110, 52, '#ffffff', c4A.teal, 2.2))
  p.push(db4ATxt(280, 86, 'SCREENS', 10.5, c4A.teal, 'middle', '700'))
  p.push(db4ARect(450, 60, 100, 44, c4A.panel, c4A.slate, 2.2))
  p.push(db4ATxt(500, 86, 'HALL', 12, c4A.ink, 'middle', '700'))
  p.push(db4ALine(150, 76, 226, 78, c4A.teal, 2))
  p.push(db4ALine(150, 88, 226, 90, c4A.teal, 2))
  p.push(db4ALine(336, 84, 450, 82, c4A.teal, 2))
  p.push(db4ATxt(188, 68, 'TOTAL now', 9.5, c4A.teal, 'middle', '700'))
  p.push(db4ATxt(390, 74, 'M', 11, c4A.ink, 'middle', '700'))
  p.push(db4ATxt(300, 150, 'the repair rule: declare the edge total ONLY when the club’s own business says it', 11, c4A.mid))
  p.push(db4ATxt(300, 172, 'a film the club owns but never schedules would make the double line a lie', 11, c4A.mid))
  return db4ASvg(600, 196, 'The SCREENS relationship drawn with a double line from FILM showing total participation after the repair, and the note that a never-scheduled film would break the claim', p)
}

/* Sol Fig 3 — the ternary SITS diamond */
const db4ASol3 = (): string => {
  const p: string[] = []
  p.push(db4ARect(30, 40, 96, 38, c4A.panel, c4A.slate, 2))
  p.push(db4ATxt(78, 63, 'MEMBER', 10.5, c4A.ink, 'middle', '700'))
  p.push(db4ARect(30, 150, 96, 38, c4A.panel, c4A.slate, 2))
  p.push(db4ATxt(78, 173, 'HALL', 10.5, c4A.ink, 'middle', '700'))
  p.push(db4ARect(360, 95, 96, 38, c4A.panel, c4A.slate, 2))
  p.push(db4ATxt(408, 117, 'HOUR', 10.5, c4A.ink, 'middle', '700'))
  p.push(db4ADiamond(200, 115, 110, 62, '#ffffff', c4A.amber, 2.2))
  p.push(db4ATxt(200, 119, 'SITS', 11.5, c4A.amber, 'middle', '700'))
  p.push(db4ALine(126, 59, 168, 100, c4A.slate, 1.8))
  p.push(db4ALine(126, 169, 168, 130, c4A.slate, 1.8))
  p.push(db4ALine(255, 115, 360, 115, c4A.slate, 1.8))
  p.push(db4ARect(150, 196, 220, 34, c4A.panel, c4A.teal, 1.8))
  p.push(db4ATxt(260, 217, 'key = (mid, hid, hour) — 3 columns', 10.5, c4A.teal, 'middle', '700'))
  p.push(db4ATxt(260, 250, 'four witnessed triples become four rows; the key spans all three legs', 11, c4A.mid))
  return db4ASvg(480, 268, 'The ternary SITS diamond connecting MEMBER, HALL and HOUR with the key chip reading mid hid hour three columns', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb4A: Lesson = {
  id: 'db-er-model-cardinality',
  number: '4.1',
  title: 'The E-R Model and Cardinality',
  concepts: [
    'entity-relationship model', 'entity set and attribute', 'multivalued and derived attributes',
    'mapping cardinality', 'total and partial participation', 'weak entity set and discriminator',
  ],
  objectives: [
    'Read an E-R diagram the way the club reads its noticeboard: rectangles, diamonds, ovals, letters.',
    'Classify every attribute the club carries as simple, composite, multivalued, derived or key.',
    'Choose the honest mapping cardinality for a relationship and defend it in prose.',
    'Mark participation total or partial only where the club’s own business says so.',
    'Explain what a weak entity set borrows from its owner and what a discriminator is.',
  ],
  prerequisites: ['db-relations-tuples-keys', 'db-identification-craft'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-chen1976', 'cs-db-gate-s9'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 3 left the club speaking SQL well — views declared, triggers priced, the injection hazard fenced. Yet one thing was always missing from those talks. Nowhere in the DDL did the club say what its data IS. Stop and feel the gap with the loan table. It quietly carries film as a varchar column. So the question "which halls screened Kantara?" has no honest path. The club knows films only as strings inside loans. It knows halls only as strings inside screenings. It knows nothing at all about guests, phone numbers or caretakers. The gap is not a syntax gap. It is a design gap. And design happens before the first create table is typed.',
    },
    {
      kind: 'para',
      text: 'The industry answers that gap with a drawing. The **entity-relationship model** is a notation for sketching the club as it truly is — the things it remembers, the facts it carries, the ways those things connect. Then you convert the sketch, rule by rule, into the relational tables of chapter 2. Why draw before you build? A wrong table is expensive to re-shape. Rows already live in it, and foreign keys already reference it. A wrong drawing costs one eraser swipe. This chapter walks you through the whole craft in three lessons. The vocabulary and the cardinality laws come first, here. The reduction recipe comes in 4.2. The honest tradeoffs — the design issues — come in 4.3.',
    },
    { kind: 'heading', text: 'Entities, Entity Sets and the Things the Club Remembers' },
    {
      kind: 'para',
      text: 'Open a family album in your head. Every photo shows one person you can tell apart from all the others. That is the whole idea here. An **entity** is a thing the club can distinguish from every other thing — one thing it remembers by name. Member m1 (Ana) is an entity. The film Kantara is an entity. The hall Alpha is an entity. Now look at how the album groups its photos: one section per family. An **entity set** is that section — the family of similar entities. MEMBER is the set of all six members. FILM is the set of every film the club owns. HALL is the set of rooms it may book. The notation draws each entity set as a rectangle and names it in capitals. Notice the deliberate plural. The rectangle never holds one thing. It holds the SET. Each row the table will eventually store is one instance of that set. This is the same set-versus-instance honesty chapter 1 taught on the instructor relation. The E-R model simply draws the schema where chapter 1 declared it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Entity and entity set',
      text: 'An entity is a distinguishable object the club represents; an entity set is the collection of entities of the same kind. In five-year-old words: an entity is one thing you can point at; an entity set is the whole shelf those things sit on. In notation: a rectangle named MEMBER. In the relational world of ch.2, the entity set becomes a relation and each entity becomes one tuple — m1 through m6 are MEMBER\'s six instances.',
    },
    {
      kind: 'para',
      text: 'Why does the club deserve five entity sets rather than one wide table? Think of your kitchen shelves. The club\'s facts cluster, and each cluster gets its own shelf. Facts about members (name, city, joined year) are stable. Facts about films (title, genre, minutes) are stable. Facts about halls (name, seat count) are stable. The connections between them change weekly — who borrowed what, which hall screened which film at which hour. So you separate the stable from the changing. That is the whole point of the drawing. When 4.2 reduces this sketch, each cluster will price out as its own table. The connections price out as the relationship tables.',
    },
    { kind: 'heading', text: 'Attributes: the Five Kinds of Fact' },
    {
      kind: 'para',
      text: 'Picture a club member card in your hand. It carries small facts about one person, and nothing else. The drawing does the same. Every oval hanging off a rectangle is an **attribute** — one kind of fact the club keeps about that entity set. The member Ana carries five kinds at once, and the notation marks each honestly. A **key attribute** is underlined — it names one member and nobody else. mid identifies a member uniquely, exactly as ch.2\'s identification craft insisted. A **simple attribute** holds one atomic value: name. A **composite attribute** is a fact with internal structure, like an address written on two lines. Address splits into street, city and pin, and the notation draws the parts as sub-ovals. A **multivalued attribute** may hold several values per entity. Ana has a landline and a mobile, so phone is drawn as a DOUBLE oval. A **derived attribute** is computed rather than stored. years_in_club is today\'s year minus joined_on. The DASHED oval promises you it is never physically stored.',
    },
    { kind: 'figure', caption: 'The attribute census on MEMBER, read like a member card: a key oval (mid, underlined), a simple oval (name), a composite address splitting into street, city and pin, a double multivalued phone oval, and the dashed derived years_in_club. Five kinds of fact, one rectangle.', svg: db4AFig2() },
    {
      kind: 'para',
      text: 'The five-way census is not decoration. Each kind prices a different reduction decision in 4.2. Simple attributes ride their entity\'s table as plain columns. Composite attributes flatten (address becomes street, city, pin columns). Multivalued attributes get their OWN table — member_phone(mid, phone) with the pair as key — because a column may hold one value, not two phones. Derived attributes store NOTHING. The engine computes years_in_club on demand. Storing a computed age invites the staleness anomalies ch.1\'s two-file roster already priced. Carry one rule forward with you: an attribute\'s kind in the drawing is its destiny in the tables.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The derived trap',
      text: 'Storing years_in_club as a column feels convenient — until the club\'s anniversary passes. Every stored age is now wrong by one, and nobody knows which rows were touched. Derived means computed. The dashed oval is a contract: the database stores the source (joined_on) and derives the rest. The same law kept ch.3\'s aggregate census honest. Sum 510 and count 5 were computed live, never transcribed.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Chen, 1976',
      text: 'The entity-relationship model was proposed by Peter Pin-Shan Chen in "The Entity-Relationship Model — Toward a Unified View of Data", ACM Transactions on Database Systems 1(1), March 1976, pages 9–36. Chen\'s unification argument was simple and bold. Entities, relationships and attributes could carry the network, relational and entity-set views of data in one notation. That argument is why every design course since opens with the rectangle-and-diamond drawing you now hold.',
    },
    { kind: 'heading', text: 'Relationship Sets: What Entities Do Together' },
    {
      kind: 'para',
      text: 'Think of two friends wearing friendship bracelets. Each bracelet links two people, and the link itself has a story. Between the rectangles run the verbs, and each verb is one kind of bracelet. A **relationship set** is a family of associations among entities from two or more sets, drawn as a diamond and named in capitals — BORROWS, SETTLES, SCREENS, HOLDS, CARES. Each association is one pair (or tuple) of entities: (m1, Kantara) is one instance of BORROWS. A relationship may carry its own **descriptive attributes** — facts about the link itself. BORROWS remembers the due date. SETTLES remembers the amount and the paid_on date. SCREENS remembers the hour. Notice where such a fact lives. It belongs to the PAIR, not to either participant. The due date is a fact about m1-and-Kantara together. That is exactly why the shipped loan table keys on the pair (mid, film).',
    },
    {
      kind: 'table',
      caption: 'The club\'s five relationship sets — each one a bracelet, priced with degree and descriptions.',
      head: ['Relationship set', 'Joins', 'Descriptive attributes', 'One instance means'],
      rows: [
        ['BORROWS', 'MEMBER – FILM', 'due', 'a member has a film out until a date'],
        ['SETTLES', 'MEMBER – FILM', 'amount, paid_on', 'a member paid a fee for a film'],
        ['SCREENS', 'FILM – HALL', 'hour', 'a film plays in a hall at an hour'],
        ['HOLDS', 'MEMBER – CARD', 'issued', 'a member owns the club photo card'],
        ['CARES', 'CARETAKER – HALL', '—', 'a caretaker tends a hall'],
      ],
    },
    {
      kind: 'para',
      text: 'Degree counts how many entity sets a relationship joins — how many wrists one bracelet ties together. BORROWS joins two. That is a **binary** relationship — two sets joined — and by far the most common shape. The club also considers a **ternary** relationship — three sets joined: SITS(Member, Hall, Hour), recording which member sat in which hall at which hour. The notation allows any degree. But 4.3 will price exactly when a ternary is worth its extra weight. Relationships can even join an entity set to ITSELF. A REFERRAL relationship on MEMBER has one leg where a member acts as referrer and one where a member is referred. The diamond is a loop. The two legs get role names so you can tell them apart.',
    },
    { kind: 'figure', caption: 'The club\'s first E-R diagram: MEMBER, FILM and HALL rectangles; the BORROWS, SETTLES and SCREENS diamonds with their descriptive attributes; the M and N letters that the next sections will teach you to read.', svg: db4AFig1() },
    {
      kind: 'example',
      title: 'Read the shipped loan table as a relationship set',
      steps: [
        'Take the shipped declaration: loan (mid, film, genre, due) with primary key (mid, film) and a foreign key on mid — ch.3\'s three-decision table.',
        'Now, read the key: (mid, film) identifies the row. A member may borrow two films, so mid alone fails. The PAIR is the identity.',
        'So, the pair is exactly the shape of a relationship set\'s instance: BORROWS(Member, Film) with the descriptive attribute due riding the pair.',
        'Check the genre column against the drawing. Genre is a fact about the FILM — Kantara is action whether or not anyone borrows it. So the honest drawing hangs genre off FILM as an attribute, not off BORROWS.',
        'Hence the drawing already repairs a real flaw: the shipped loan carries one column it should not. In 4.2 the reduction will relocate genre to the film table (loan loses a column, film gains one).',
      ],
      answer: 'loan is the BORROWS relationship reduced by hand; the drawing explains the pair key and exposes the misplaced genre column.',
    },
    { kind: 'heading', text: 'Mapping Cardinalities: the Four Shapes' },
    {
      kind: 'para',
      text: 'Hold the member card in your mind again — one card per member. That pairing is the first shape below. Now the letters on the legs. A diamond with a letter M on one leg and N on the other is making a precise claim. The claim is called the **mapping cardinality** — how many may join, from each side. For a binary relationship there are exactly four shapes. **One-to-one (1:1)**: HOLDS pairs each member with exactly one photo card and each card with exactly one member. Both legs carry arrows. **One-to-many (1:N)**: CARES joins caretakers to halls — one caretaker tending several halls. **Many-to-one (N:1)**: the same fact read from the other end. Many halls are served by one caretaker. It is the mirror, not a new shape. **Many-to-many (M:N)**: BORROWS. A member may hold several films out. A film may be out with several members across the season.',
    },
    { kind: 'figure', caption: 'The four cardinality shapes priced on the club: HOLDS at 1:1, CARES at 1:N, its N:1 mirror SERVED, and BORROWS at M:N. Read the letter at the far end of each leg.', svg: db4AFig3() },
    {
      kind: 'para',
      text: 'Here is your reading rule. It keeps exams honest. The letter at the FAR end of a leg counts how many of THAT entity one instance of the near entity may touch. Read CARES from the caretaker side. The far end says N — one caretaker touches N halls. Now read the same diamond from the hall side. The far end says 1 — one hall is touched by 1 caretaker. So every shape is its own mirror. When an exam asks "what is the cardinality of CARES?", it is really asking "from which side?". The club\'s answer names both legs.',
    },
    {
      kind: 'derivation',
      title: 'Why M:N can never fold into a participant table',
      statement: 'BORROWS is M:N with the descriptive attribute due. Could the club attach due directly to MEMBER or to FILM and skip the loan table?',
      steps: [
        { label: 'Attempt the member-side fold', explanation: 'adding due to member would allow one due per member. But m1 holds Kantara and Sahib with different dues — the column silently keeps only one.' },
        { label: 'Attempt the film-side fold', explanation: 'adding due to film fails the same way. Kantara is out with m1, m3 and m6 at once, each with its own due.' },
        { label: 'Count what the fold loses', explanation: 'either fold stores 1 value where the club holds k. It is a lossy census — ch.1\'s duplicate-address anomaly already taught you to refuse it.' },
        { label: 'Read the pair as the key', explanation: 'because both sides are "many", the identity must span BOTH participants: (mid, film) — precisely the shipped loan key.' },
      ],
      result: 'an M:N relationship with a descriptive attribute must be its own table keyed by the participant pair; no fold exists',
    },
    {
      kind: 'para',
      text: 'This derivation is the chapter\'s first honest law. Say it in one line and keep it with you: cardinality is not decoration on the diamond — it decides where keys live. A 1:1 may fold either way. A 1:N folds its foreign key into the many side. An M:N keeps a table of its own. Lesson 4.2 turns these three sentences into the reduction recipe. The derivation above is the recipe\'s proof of the hardest case.',
    },
    { kind: 'heading', text: 'Participation: Who Must Show Up' },
    {
      kind: 'para',
      text: 'You know roll call from a club meeting. Some members must always show up; some may skip. Cardinality answers "how many". Participation answers "must they at all". An entity set\'s participation in a relationship is **total** when EVERY instance must appear in at least one association — the notation draws a double line. It is **partial** when some may sit out. The club\'s business rules price each edge honestly. FILM participates TOTALLY in SCREENS (double line): the club owns no film it never schedules, so every film appears in some screening. MEMBER participates PARTIALLY in BORROWS (single line): m6 joined, pays fees, and has never taken a film out.',
    },
    { kind: 'figure', caption: 'Participation drawn honestly: FILM joins SCREENS through a double line (total — every film screens somewhere); MEMBER joins BORROWS through a single line (partial — m6 has borrowed nothing yet).', svg: db4AFig4() },
    {
      kind: 'table',
      caption: 'The participation census on the club\'s five relationship sets.',
      head: ['Edge', 'Participation', 'The witness that prices it'],
      rows: [
        ['FILM in SCREENS', 'total', 'the club schedules everything it owns'],
        ['HALL in SCREENS', 'total', 'a dark hall earns nothing — every hall hosts something'],
        ['MEMBER in BORROWS', 'partial', 'm6 has no loan row'],
        ['FILM in BORROWS', 'partial', 'a film may sit unborrowed on the shelf'],
        ['MEMBER in SETTLES', 'partial', 'the fee ledger holds 5 rows for 6 members'],
        ['MEMBER in HOLDS', 'total', 'every member carries the club photo card'],
        ['HALL in CARES', 'total', 'no hall is left untended'],
        ['CARETAKER in CARES', 'partial', 'the club may hire a caretaker before assigning halls'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Total participation is a claim, not a wish',
      text: 'A double line is a promise the DATA must keep forever. Say the club declares FILM total in SCREENS. Then it accepts a donated film nobody schedules. Now the design lies. So declare total only where the club\'s own business rule enforces it. When the enforcement must be machine-checked, 4.2 will show which constraint (not-null, foreign key) carries the promise into the schema.',
    },
    { kind: 'heading', text: 'Weak Entity Sets: Identification Borrowed' },
    {
      kind: 'para',
      text: 'Back to your family album. A friend visits and appears in one photo. The photo has no page of its own; you find it by whose album it sits in. Some things the club remembers have no identity of their own, either. A companion — the guest a member brings to a screening — is one of them. Two different members may each bring a guest named Ria, so "Ria" alone identifies nothing. The notation calls COMPANION a **weak entity set** — a set that borrows its identity — and draws it as a DOUBLE rectangle. A weak set has a **discriminator** (also called the partial key) — companion\'s name — drawn with a dashed underline. Its full identification is the owner\'s key plus the discriminator: (mid, name). The diamond that does the identifying, BRINGS, is the **identifying relationship**, drawn as a DOUBLE diamond. The weak set\'s participation in it is always TOTAL — a companion cannot exist without a member to belong to.',
    },
    { kind: 'figure', caption: 'The weak entity COMPANION: double rectangle, double identifying diamond BRINGS, the dashed discriminator name, and the owner key mid cascading into the identification (mid, name).', svg: db4AFig5() },
    {
      kind: 'para',
      text: 'This machinery is the E-R answer to a question ch.2 solved with composite keys. The identification craft said it then: a weak tuple is identified by borrowing the owner\'s key. The drawing makes the borrowing visible and keeps the club honest about it. When 4.2 reduces COMPANION, the table companion(mid, name) with primary key (mid, name) is not a choice — it is a consequence. Strong entity sets that COULD have their own ids are a different case. The club could invent companion_id. But the honest model says identification by owner is what a companion IS. 4.3 returns to that choice as a design issue.',
    },
    { kind: 'heading', text: 'Reading the Diagram Aloud: the Club Walks Its Own Drawing' },
    {
      kind: 'para',
      text: 'Here is a habit worth stealing: read a diagram aloud. A diagram nobody can read aloud is a diagram nobody can audit. So the E-R notation rewards a fixed reading order. The club\'s examiner — or the GATE paper — hands you a drawing and asks what it CLAIMS. The claim lives in four places. The rectangles name the sets. The ovals name the facts. The diamonds name the associations. The line decorations name the obligations. Read in that order and the drawing turns into sentences, and the sentences are what get graded. The club practices the walk on its own five-diamond sketch until the reading is mechanical.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'name every rectangle and count the entity sets — MEMBER, FILM, HALL, CARETAKER strong, COMPANION weak: five sets, four strong;',
        'for each rectangle, read the ovals left to right and drop each attribute into the five-kind census — mid key, name simple, address composite, phone multivalued, years_in_club derived;',
        'name every diamond and its degree — BORROWS binary, SCREENS binary, SETTLES binary, HOLDS binary, CARES binary; read any ternary or recursive diamond last, slowly;',
        'read the descriptive attributes ON the diamonds — due on BORROWS, amount and paid_on on SETTLES, hour on SCREENS — and remind yourself they belong to the pair, not the participants;',
        'read the letters on every leg with the far-end rule and name each shape: HOLDS 1:1, CARES 1:N from the caretaker side, BORROWS M:N;',
        'read every line\'s weight: double line means total participation, single line means partial — and cite a business witness for each verdict, the way m6\'s empty loan row prices MEMBER partial in BORROWS;',
        'find the weak machinery: double rectangle, double diamond, dashed discriminator — COMPANION identified by (mid, name) through BRINGS;',
        'close by restating the design in one sentence you could say to a friend — the club remembers members, films, halls and caretakers; members borrow and settle, films screen in halls, every member holds a card, every hall has a tender.',
      ],
    },
    {
      kind: 'example',
      title: 'Walk the BORROWS diamond end to end and say what the drawing claims',
      steps: [
        'Take the first leg: MEMBER\'s edge into BORROWS carries the letter M — one member touches many associations.',
        'Now, the second leg: FILM\'s edge carries N — one film also touches many associations. The shape is M:N.',
        'So, the descriptive oval: due hangs on the diamond itself. The due date belongs to the PAIR (m1, Kantara), matching the shipped loan key (mid, film).',
        'Check the line weights: both edges single. The club prices BORROWS partial on both sides (m6 borrowed nothing; some films sit unborrowed).',
        'Hence the spoken claim: "a member may borrow many films over time and a film may be out with many members; each borrowing carries its own due date, and neither side is obliged to participate."',
      ],
      answer: 'BORROWS reads as a partial M:N pair-key association carrying due — exactly the shipped loan table\'s contract, restated as prose.',
    },
    {
      kind: 'para',
      text: 'The walk pays off beyond exams. It is the design review. When the club\'s committee meets to change the schema, the drawing is read aloud in this order. Every sentence is challenged against a business witness — "must EVERY member hold a card? yes, the club prints one per member". A challenged sentence either survives with a witness or gets re-drawn. Chapter 5\'s normalization will audit the reduced tables the same way. But the drawing is where honesty is cheapest to fix. A flaw caught at the whiteboard costs one eraser. Caught after the loan table carries six months of rows, it costs a migration.',
    },
    {
      kind: 'para',
      text: 'One more reading habit closes 4.1: the discriminator\'s uniqueness scope. The dashed underline on COMPANION\'s name does NOT promise name is unique across the club. Two members may each bring a guest called Ria. The promise is narrower and precise. Name is unique WITHIN one owner\'s companions, so (mid, name) pins exactly one guest. Every composite identifier carries this two-scope honesty. The member\'s mid is unique club-wide. The companion\'s name is only owner-wide. Say which scope an attribute is unique in — that is part of reading, not just drawing. The same scoping discipline returns in chapter 5, where functional dependencies make it algebra.',
    },
    { kind: 'heading', text: 'The Club\'s E-R Census and the Exam Ground' },
    {
      kind: 'para',
      text: 'Assembled, the drawing you now hold is worth counting, like a kit checked before you build. Four entity sets carry attributes of their own. MEMBER, FILM, HALL and CARETAKER are strong sets. COMPANION is the one weak set. Five relationship sets connect them: HOLDS (1:1), CARES (1:N), BORROWS (M:N), SETTLES (M:N) and SCREENS (M:N) — plus the ternary SITS and the recursive REFERRAL the club considered for exercises. Each edge carries a participation verdict priced on the club\'s real witnesses. Each attribute carries its kind. The census is the contract 4.2 will reduce and 4.3 will interrogate. Nothing in it is decoration.',
    },
    {
      kind: 'table',
      caption: 'The club E-R census (4.1\'s output, 4.2\'s input).',
      head: ['Component', 'Census', 'The pinned detail'],
      rows: [
        ['Strong entity sets', '4', 'MEMBER (mid, name, city, joined_on), FILM (fid, title, genre, minutes), HALL (hid, hall, seats), CARETAKER (cid, name)'],
        ['Weak entity sets', '1', 'COMPANION — owner MEMBER, discriminator name'],
        ['Relationship sets', '5', 'HOLDS 1:1, CARES 1:N, BORROWS M:N, SETTLES M:N, SCREENS M:N'],
        ['Descriptive attributes', '6', 'due; amount + paid_on; hour; issued; (SITS carries none)'],
        ['Derived attributes', '1', 'years_in_club — computed from joined_on, stored nowhere'],
        ['Multivalued attributes', '1', 'phone — double oval, its own table in 4.2'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the exams live',
      text: 'GATE\'s CSE syllabus section 9 (Databases) names the ER-model as its own line. UGC-NET\'s Computer Science unit 4 opens "Data modeling: entity-relationship diagram". This lesson is that line\'s ground floor. University papers ask the shape-reading questions (name the four cardinalities; define total participation; when is an entity set weak?) exactly as the exercises below price them. The 4.1 census is the vocabulary every later DBMS question assumes.',
    },
    {
      kind: 'para',
      text: 'How do examiners ask? Worth one careful paragraph, because the question forms are as stable as the syllabus line itself. Reading questions hand you a drawing and ask for the letters — your far-end rule answers them. Definition questions ask for the vocabulary in one line — entity set versus entity, discriminator versus key, total versus partial. The club\'s terms block above is your one-line answer sheet. Conversion questions show you a small world (a library, a clinic, a hostel) and ask for the diagram. Copy the club\'s own five-set sketch: stable facts into rectangles, shared events into diamonds, borrowed identity into double outlines. Trap questions fold or unfold on purpose. They declare a "one-to-many BORROWS" and ask what breaks. The pair-key derivation above is the trap\'s disarmament.',
    },
    {
      kind: 'para',
      text: 'One habit the exam rewards — and you should keep it too: name the WITNESS with every verdict. An answer that says "MEMBER participates partially in BORROWS" earns half the marks. "MEMBER participates partially in BORROWS — m6 has borrowed nothing" earns all of them. Why? The witness proves the claim was read from the data, not recited. Every participation verdict in this lesson carries its witness. Every cardinality carries its club instance. Every attribute kind carries its example. The same habit will price 4.2\'s reduction table and 4.3\'s phantom census. The exam-gap lane\'s standing law — no number ships without its computation — applies to your answers too.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Entity set', def: 'the family of similar distinguishable things the club remembers — one album section per kind; drawn as a rectangle (MEMBER, FILM, HALL).' },
        { term: 'Multivalued attribute', def: 'a fact that may hold several values per entity (phone) — two phones, two slots; drawn as a double oval and reduced in 4.2 to its own table.' },
        { term: 'Derived attribute', def: 'a computed fact (years_in_club from joined_on) — worked out when asked, never written down; drawn dashed and stored nowhere.' },
        { term: 'Mapping cardinality', def: 'the 1:1, 1:N, N:1 or M:N claim a relationship makes; read from the letter at the far end of each leg.' },
        { term: 'Total participation', def: 'every instance of the entity set must show up in at least one association — no sitting out; drawn as a double line.' },
        { term: 'Weak entity set', def: 'a set with no key of its own (COMPANION) — it borrows identity like a guest found in someone\'s album; identified by the owner\'s key plus a discriminator, drawn with double outlines.' },
      ],
    },
    {
      kind: 'equation',
      latex: '\\text{id(companion)} = \\underbrace{mid}_{\\text{owner key}} \\times \\underbrace{name}_{\\text{discriminator}}',
      note: 'where the weak identification is the owner\'s key paired with the partial key — the (mid, name) pair 4.2 will pin as companion\'s primary key',
    },
    { kind: 'formula', name: 'Cardinality reading rule', latex: '\\text{far-end letter} = \\text{how many of the far entity one near instance touches}', note: 'CARES read from the caretaker: far end N — one caretaker, N halls; read from the hall: far end 1' },
    { kind: 'formula', name: 'The fold law', latex: '1{:}1 \\Rightarrow \\text{fold either side};\\quad 1{:}N \\Rightarrow \\text{FK on the N side};\\quad M{:}N \\Rightarrow \\text{own table}', note: 'the three sentences 4.2 turns into the reduction recipe — proved for M:N by the pair-key derivation' },
    { kind: 'formula', name: 'Weak identification', latex: '\\text{PK(weak)} = \\text{PK(owner)} \\cup \\{\\text{discriminator}\\}', note: 'companion(mid, name) with PK (mid, name) — the cascade made mechanical' },
    {
      kind: 'quiz',
      title: 'Self-check 4.1',
      items: [
        {
          q: 'The club draws MEMBER, FILM and HALL as rectangles joined by diamonds. In the E-R notation, what does a rectangle name?',
          options: [
            'an entity SET — the family of similar things, not one instance',
            'one specific entity, such as m1 alone',
            'a relationship between two things',
            'a descriptive attribute of a relationship',
            'the database table the entity will become',
          ],
          answer: 0,
          explain: 'the rectangle names the entity set — MEMBER stands for all six members. One instance becomes one tuple only after 4.2\'s reduction. A diamond is the relationship, an oval the attribute, and the table is a later stage, not the drawing.',
        },
        {
          q: 'Ana carries a landline AND a mobile number. How does the notation draw the phone fact on MEMBER?',
          options: [
            'as a double oval — phone is multivalued, so it prices its own table in 4.2',
            'as a dashed oval, like years_in_club',
            'as a rectangle of its own',
            'as a diamond hanging off MEMBER',
            'as an underlined key attribute',
          ],
          answer: 0,
          explain: 'a multivalued attribute is a double oval. Dashed means derived (computed). A rectangle is an entity set. A diamond is a relationship. The underline marks the KEY — phone identifies nobody.',
        },
        {
          q: 'm1 holds Kantara and Sahib out at the same time, each with its own due date. Why can the club not fold due into the member table?',
          options: [
            'because mid is varchar(4) and cannot carry dates',
            'because the foreign key forbids extra columns',
            'because due would then be public while fees are private',
            'because SQL has no date type',
            'because BORROWS is M:N — one member touches many films with distinct dues, so the pair (mid, film) must be the key and the relationship needs its own table',
          ],
          answer: 4,
          explain: 'the fold derivation: any single column on member keeps only one due while the club holds several — the M:N pair-key law. The wrong options are engineering folklore. Varchar width, FK rules and privacy have nothing to do with it.',
        },
        {
          q: 'The club declares "every film we own appears in at least one screening". In the drawing, this prices which notation?',
          options: [
            'a double line on FILM\'s leg into SCREENS — total participation',
            'a dashed oval on FILM',
            'a second diamond named MUST-SCREEN',
            'an M instead of an N on the hall leg',
            'a double rectangle around FILM',
          ],
          answer: 1,
          explain: '"every instance must appear" is total participation — the double line. Dashed ovals are derived attributes. The M/N letters are cardinality, not obligation. Double rectangles mark weak entity sets, not promises.',
        },
        {
          q: 'COMPANION is identified by which pair, and why is BRINGS drawn as a DOUBLE diamond?',
          options: [
            '(companion_id, name) — the id the club invented for guests',
            '(name, hall) — because companions sit in halls',
            '(mid, film) — guests borrow films too',
            '(paid_on, amount) — guests settle fees',
            '(mid, name) — the owner\'s key plus the discriminator name; the double diamond marks the IDENTIFYING relationship on which the weak set\'s participation is total',
          ],
          answer: 3,
          explain: 'the weak identification: owner key mid + discriminator name. The double outlines promise the borrowed identity. An invented id would make COMPANION strong — 4.3 prices that choice honestly.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 4.1 — graded from first reading to design judgement',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the four mapping cardinalities of a binary relationship and give the club\'s witness for each.',
              solution: [
                'Sol. Split: one line per shape, one club witness each.',
                'Take 1:1 — HOLDS: one member, one photo card, both directions unique.',
                'Take 1:N — CARES: one caretaker tends several halls.',
                'Take N:1 — the same CARES read from the hall side.',
                'Hence M:N — BORROWS: members hold many films, films go out with many members.',
              ],
              answer: '1:1 HOLDS, 1:N CARES (caretaker side), N:1 CARES (hall side), M:N BORROWS',
            },
            {
              q: 'Which attribute kind is drawn as a dashed oval, and what does the dash promise?',
              solution: [
                'Sol. Split: name the kind, then the promise.',
                'Take the census: the five kinds are key, simple, composite, multivalued, derived.',
                'Now, the dashed oval is the DERIVED attribute — the club\'s years_in_club.',
                'Hence the promise: computed, never stored — joined_on is stored and 2026 − joined_on is computed on demand.',
              ],
              answer: 'derived — the dash promises the value is computed from stored sources, not physically kept',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Classify every attribute in the list as simple, composite, multivalued, derived or key: mid, address, phone, years_in_club, name.',
              solution: [
                'Sol. Split: one verdict per attribute, priced on the club\'s own data.',
                'Take mid: it identifies a member uniquely — key.',
                'Now, address: it splits into street, city, pin — composite.',
                'So, phone: Ana holds two numbers at once — multivalued (double oval).',
                'Take years_in_club: 2026 − joined_on — derived (dashed).',
                'Hence name: one atomic value — simple.',
              ],
              answer: 'mid = key, address = composite, phone = multivalued, years_in_club = derived, name = simple',
            },
            {
              q: 'The fee ledger holds 5 settled rows for 6 members. What does that witness price on MEMBER\'s participation in SETTLES?',
              solution: [
                'Sol. Split: read the census, then name the verdict.',
                'Take the numbers: 6 members exist, 5 appear in fee rows.',
                'Now, one member (the zero-amount row\'s neighbour) never settled — some members sit out.',
                'So, "some may sit out" is PARTIAL participation — a single line in the drawing.',
                'Hence MEMBER participates partially in SETTLES; had all 6 settled, the edge would be total (double line).',
              ],
              answer: 'partial — 5 of 6 members appear in SETTLES, so the single line is the honest verdict',
            },
            {
              q: 'Why is the identifying relationship of a weak entity set always total on the weak side?',
              solution: [
                'Sol. Split: state the definition, then the consequence.',
                'Take COMPANION: it has no key of its own — only (mid, name).',
                'Now, a companion outside any BRINGS association would carry no mid at all.',
                'So, without the owner\'s key the tuple is unidentifiable — the identification craft of ch.2 refuses it.',
                'Hence BRINGS is drawn total on the COMPANION side: a weak entity cannot exist unpinned to its owner.',
              ],
              answer: 'total — an ownerless companion would carry no mid and thus no identity at all',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The club models REFERRAL on MEMBER alone: members refer new members. Draw its structure in prose and explain why role names are unavoidable.',
              figures: [{ caption: 'The recursive REFERRAL diamond: one diamond, two legs, two role names; the pair (referrer, referred) is the key and m1 = m1 is refused.', svg: db4ASol1() }],
              solution: [
                'Sol. Split: the diamond joins MEMBER to itself.',
                'Take the loop: one MEMBER rectangle, one REFERRAL diamond, TWO legs between them.',
                'Now, the legs differ only in the role played: referrer (the 1 side) and referred (the N side).',
                'So, without role names the two legs are indistinguishable — the notation demands them.',
                'Hence the relationship\'s key is the ordered pair (referrer, referred); self-referral (m1, m1) is refused by the pair.',
              ],
              answer: 'a loop diamond with role names referrer (1) and referred (N); the ordered pair is the key',
            },
            {
              q: 'State the reading rule for cardinality letters and apply it to CARES from both sides.',
              solution: [
                'Sol. Split: the rule first, then the two readings.',
                'Take the rule: the letter at the FAR end of a leg counts how many of that far entity one near instance touches.',
                'Now, read CARES from the caretaker side: the far end says N — one caretaker touches N halls.',
                'So, read from the hall side: the far end says 1 — one hall is touched by exactly 1 caretaker.',
                'Hence CARES is 1:N from the caretaker and N:1 from the hall — the mirror law; naming both legs is the complete answer.',
              ],
              answer: 'far-end letter counts far entities per near instance; CARES = 1:N caretaker-side, N:1 hall-side',
            },
            {
              q: 'Give the club\'s reason (not the notation\'s) for pricing HALL total in SCREENS and CARETAKER partial in CARES.',
              solution: [
                'Sol. Split: each verdict cites a business rule, not a drawing habit.',
                'Take HALL: a hall that never hosts a screening earns the club nothing. The business refuses dark halls, so every hall appears in SCREENS: total.',
                'Now, CARETAKER: the club may hire a caretaker in advance of any assignment. A caretaker with zero halls is legitimate this week: partial.',
                'So, the two verdicts are the same notation marking different truths.',
                'Hence participation is a claim the data must keep forever — the club declares it only where business enforces it.',
              ],
              answer: 'HALL total (no dark halls by business rule), CARETAKER partial (hiring precedes assignment)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The club\'s donated film "Audience" sits unborrowed and unscheduled. Which two of 4.1\'s claims would it break, and what is the honest repair?',
              figures: [{ caption: 'The participation repair: SCREENS stays double-lined only where the business rule (no dark halls; no shelf films) can be enforced — the honest verdict prices each claim separately.', svg: db4ASol2() }],
              solution: [
                'Sol. Split: the film breaks one claim and fails one test.',
                'Take the claims: FILM total in SCREENS, and FILM total in BORROWS.',
                'Now, "Audience" is never screened — the SCREENS totality breaks. A shelf film contradicts the double line.',
                'So, check BORROWS: an unborrowed film was ALREADY legal. The club priced FILM partial in BORROWS, so no break there.',
                'Hence the repair: the club either schedules the film (the claim survives) or re-draws FILM as partial in SCREENS. A double line is a claim the data must keep, not a wish.',
              ],
              answer: 'the SCREENS totality breaks; BORROWS was already partial — schedule the film or honestly re-draw the edge',
            },
            {
              q: 'Derive the reduced key and column count of SCREENS(Film, Hall) with the descriptive hour, and explain why the key spans three columns.',
              figures: [{ caption: 'The ternary SITS diamond reduced to (mid, hid, hour): three participant keys form the key; the same arithmetic prices SCREENS at (fid, hid, hour).', svg: db4ASol3() }],
              solution: [
                'Sol. Split: the relationship is M:N with a descriptive attribute.',
                'Take the participants: FILM keyed by fid, HALL keyed by hid.',
                'Now, both sides are many: one film in many halls, one hall with many films. So neither key alone identifies an association.',
                'So, the identity is the participant pair (fid, hid) PLUS the descriptive hour: the same film may play the same hall twice in one evening.',
                'Hence screening carries exactly 3 columns (fid, hid, hour) with the triple as primary key — the union-key law of 4.2 previewed.',
              ],
              answer: 'screening(fid, hid, hour), PK = the 3-column triple — pair fails because hour distinguishes same-hall repeats',
            },
            {
              q: 'A designer proposes CARD as a weak entity set owned by MEMBER. Argue the honest verdict.',
              solution: [
                'Sol. Split: test the weak-set definition against CARD\'s facts.',
                'Take the definition: a weak set has NO identifying attribute of its own and exists only through its owner.',
                'Now, CARD carries card_no — a number the club prints on the card, unique across all cards: an identity of its own.',
                'So, CARD is strong. HOLDS is an ordinary 1:1 relationship between two strong sets, and the club may even key card rows by card_no alone.',
                'Hence the proposal fails the test. COMPANION (no identity beyond the owner) is the club\'s one honest weak set. CARD must not borrow weakness it does not have.',
              ],
              answer: 'CARD is strong — card_no identifies it independently; only COMPANION earns the double outlines',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The club adds MEMBER.phone as a multivalued attribute. Predict every reduction consequence (tables, columns, keys) before 4.2 formalises them.',
              solution: [
                'Sol. Split: the drawing\'s kind is the table\'s destiny.',
                'Take the kind: phone is multivalued — a column holds one value, Ana holds two.',
                'Now, folding phone into member would either lose a number or invent phone1/phone2 columns — the duplicate-column anomaly ch.1 priced.',
                'So, the honest reduction is a second table: member_phone(mid, phone), two columns, primary key the PAIR (mid, phone).',
                'Hence member keeps its 4 columns and the phone facts move to a table whose key spans owner and value — the multivalued split 4.2 prices as un-foldable.',
              ],
              answer: 'member_phone(mid, phone), PK (mid, phone); member unchanged — the split is mandatory, never a fold',
            },
            {
              q: 'Contrast the two honest models for SITS — ternary relationship vs the two-binary pairs — at the DRAWING stage (the numeric census is 4.3\'s). Which does the notation prefer and why?',
              solution: [
                'Sol. Split: price each model\'s expressive power.',
                'Take the ternary: SITS(Member, Hall, Hour) — one diamond joins three sets; each instance is a full triple (m1, Alpha, 6).',
                'Now, the two binaries: MEMBER–HALL and HALL–Hour edges hold pairs only. So a triple must be RECONSTRUCTED from two pairs.',
                'So, the reconstruction admits combinations the club never witnessed (4.3 counts 8 admitted against 4 witnessed) — the drawing cannot refuse them.',
                'Hence the notation prefers the ternary WHEN the fact is genuinely three-way; the pairs suffice only when one participant is functionally determined by the others — the judgement 4.3 prices with numbers.',
              ],
              answer: 'the ternary: it stores witnessed triples directly; binaries must reconstruct and thereby admit phantom combinations',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove: if an M:N relationship R(A, B) carries NO descriptive attributes, its information content equals the set of pairs — and state which TWO reductions remain legal.',
              solution: [
                'Sol. Split: separate the descriptive-attribute case from the bare case.',
                'Take the bare M:N: each R instance is exactly a pair (a, b) — nothing else is recorded.',
                'Now, the information content is the set of pairs itself; no attribute rides the pair.',
                'So, a dedicated R-table would be exactly that set of pairs — legal reduction 1: the own-table with key (a, b).',
                'Hence reduction 2: nothing descriptive exists, so nothing is lost if the pairs are RECONSTRUCTED elsewhere. But no fold into A or B exists either — A cannot hold its B-set as one value. The pair set must live in SOME table, so the own-table remains the only faithful reduction. The "fold" the notation allows here is dropping the table only when the pair set is derivable from OTHER declared constraints.',
              ],
              answer: 'bare M:N = the pair set; the own table keyed (a, b) is the faithful reduction — a fold exists only when other constraints derive the pairs',
            },
            {
              q: 'The club insists every future business rule must be expressible WITHOUT redesigning the schema. Rank the five relationship sets of the census by how much redesign each silent mis-pricing would cost, with reasons.',
              solution: [
                'Sol. Split: mis-pricing cardinality and participation each carries a distinct redesign bill.',
                'Take the M:N trio (BORROWS, SETTLES, SCREENS): mis-read as 1:N, the design folds away the relationship table — every future multi-borrow breaks it: the costliest error.',
                'Now, the 1:1 HOLDS mis-read as 1:N: the card table survives but a member\'s second card is refused — moderate cost, caught by the first duplicate.',
                'So, the 1:N CARES mis-read as M:N: an extra caretaker-hall table appears — wasteful but not breaking: the cheapest error.',
                'Take participation mis-pricing: a false total is enforced by a not-null/refusal the data violates at first bad row — loud, immediate, but a schema edit to undo.',
                'Hence the ranking: M:N folds (breaking), false 1:1 (refusing inserts), false 1:N (waste), false totals (loud failures) — and the club\'s guard is the census table itself, checked rule by rule before any DDL.',
              ],
              answer: 'costliest: mis-folded M:N; then false 1:1, then false 1:N, then false totals — the census check is the guard',
            },
          ],
        },
      ],
    },
  ],
}

// ===================== SEAT B — lesson 4.2 =====================

/* ==================================================================
 * seat B — lesson 4.2 'Reducing Diagrams to Relations'
 * Database Management Systems ch.4 'Database Design and E-R Modeling'
 * (the EXAM-GAP LANE RUN 26 fire; orchestrator-writes per the standing
 * gateway-wall precedent — the 3-seat launch died empty again).
 *
 * Every number is pinned in docs/research/dbms-ch04-wip/pin_check_db4.py
 * (99/99 GREEN pre-prose); v-db4B.ts recomputes the two route censuses
 * (10 tables / 31 columns unfolded vs 9 tables / 30 columns folded —
 * the fold saves exactly 1 table + 1 column) from per-table primitives.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN; the SKS 7e ch.7 reduction rules are
 * absorbed, not copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9).
 * ================================================================== */

const c4B = {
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
const f4B = 'ui-sans-serif, system-ui, sans-serif'
const r4B = (v: number): number => Math.round(v * 10) / 10

const db4BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c4B.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4B(x)}" y="${r4B(y)}" font-family="${f4B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db4BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4B.ink, w = 2, dash = '',
): string =>
  `<line x1="${r4B(x1)}" y1="${r4B(y1)}" x2="${r4B(x2)}" y2="${r4B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db4BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db4BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db4BArrow = (x1: number, y1: number, x2: number, y2: number, color = c4B.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 9, by = y2 - uy * 9
  const px = -uy, py = ux
  return db4BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4B(x2)},${r4B(y2)} ${r4B(bx + px * 4)},${r4B(by + py * 4)} ${r4B(bx - px * 4)},${r4B(by - py * 4)}" fill="${color}"/>`
}

const db4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* a mini table card: header band + column chips */
const db4BTitleTxt = (x: number, y: number, s: string, size = 11.5): string =>
  `<text x="${r4B(x)}" y="${r4B(y)}" font-family="${f4B}" font-size="${size}" fill="${c4B.white}" text-anchor="middle" font-weight="700">${s}</text>`

const db4BTableCard = (x: number, y: number, w: number, title: string, cols: string[], keySpan: number, color: string): string[] => {
  const out: string[] = []
  const headH = 26
  const colW = w / Math.max(cols.length, 1)
  out.push(db4BRrect(x, y, w, headH, 6, color, color, 1.6))
  out.push(db4BTitleTxt(x + w / 2, y + 18, title))
  out.push(db4BRrect(x, y + headH, w, 30, 4, c4B.panel, c4B.sep, 1.4))
  for (const [i, cc] of cols.entries()) {
    const cx = x + i * colW
    if (i > 0) out.push(db4BLine(cx, y + headH, cx, y + headH + 30, c4B.sep, 1))
    const underline = i < keySpan
    out.push(db4BTxt(cx + colW / 2, y + headH + 20, underline ? cc + ' ⎯' : cc, underline ? 10.5 : 10.5, underline ? c4B.slate : c4B.mid, 'middle', underline ? '700' : '600'))
  }
  return out
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the reduction pipeline */
const db4BFig1 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE REDUCTION PIPELINE: DRAWING FRAGMENTS IN, TABLES OUT', 13, c4B.slate, 'middle', '700'))
  // stage boxes
  p.push(db4BRrect(30, 60, 190, 120, 10, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(125, 84, '1 · THE DRAWING', 11.5, c4B.slate, 'middle', '700'))
  p.push(db4BTxt(125, 106, 'rectangles + diamonds', 10, c4B.mid))
  p.push(db4BTxt(125, 124, 'MEMBER — BORROWS — FILM', 9.5, c4B.mid))
  p.push(db4BTxt(125, 142, 'with due riding the diamond', 9.5, c4B.mid))
  p.push(db4BArrow(225, 120, 268, 120, c4B.teal, 2.4))
  p.push(db4BRrect(272, 60, 210, 120, 10, '#ffffff', c4B.teal, 2.2))
  p.push(db4BTxt(377, 84, '2 · THE RULE CARDS', 11.5, c4B.teal, 'middle', '700'))
  p.push(db4BTxt(377, 104, 'strong entity → own table', 9.8, c4B.mid))
  p.push(db4BTxt(377, 120, 'M:N → own table, pair key', 9.8, c4B.mid))
  p.push(db4BTxt(377, 136, 'multivalued → own table', 9.8, c4B.mid))
  p.push(db4BTxt(377, 152, 'derived → store nothing', 9.8, c4B.mid))
  p.push(db4BArrow(487, 120, 530, 120, c4B.amber, 2.4))
  p.push(db4BRrect(534, 60, 236, 120, 10, c4B.panel, c4B.amber, 2.2))
  p.push(db4BTxt(652, 84, '3 · THE TABLES', 11.5, c4B.amber, 'middle', '700'))
  for (const [i, row] of ['member (mid, name, city, …)', 'loan (mid, film, due)', 'member_phone (mid, phone)'].entries()) {
    p.push(db4BTxt(652, 108 + i * 20, row, 9.8, c4B.mid))
  }
  p.push(db4BTxt(400, 214, 'every rule card is mechanical — the craft is honest DRAWING first, then the rules run themselves', 11.5, c4B.mid))
  p.push(db4BTxt(400, 234, 'the club walks all nine cards in this lesson; the engine recomputes both route censuses from the table sums', 11.5, c4B.mid))
  return db4BSvg(800, 252, 'The reduction pipeline in three stages: the E-R drawing fragment, the rule cards that consume it, and the resulting tables member, loan and member phone', p)
}

/* Fig 2 — the M:N own-table craft */
const db4BFig2 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE M:N RULE: BORROWS BECOMES THE LOAN TABLE WITH THE PAIR KEY', 13, c4B.slate, 'middle', '700'))
  p.push(db4BRrect(40, 70, 110, 44, 6, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(95, 96, 'MEMBER', 11.5, c4B.ink, 'middle', '700'))
  p.push(`<polygon points="${r4B(240)},${r4B(58)} ${r4B(288)},${r4B(92)} ${r4B(240)},${r4B(126)} ${r4B(192)},${r4B(92)}" fill="#ffffff" stroke="${c4B.teal}" stroke-width="2"/>`)
  p.push(db4BTxt(240, 96, 'BORROWS', 10.5, c4B.teal, 'middle', '700'))
  p.push(db4BRrect(340, 70, 96, 44, 6, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(388, 96, 'FILM', 11.5, c4B.ink, 'middle', '700'))
  p.push(db4BLine(150, 86, 196, 88, c4B.slate, 2))
  p.push(db4BTxt(170, 80, 'M', 11, c4B.ink, 'middle', '700'))
  p.push(db4BLine(286, 88, 340, 88, c4B.slate, 2))
  p.push(db4BTxt(312, 80, 'N', 11, c4B.ink, 'middle', '700'))
  p.push(db4BTxt(240, 144, 'due ⌄', 10, c4B.mid, 'middle', '600'))
  p.push(db4BArrow(440, 92, 500, 92, c4B.amber, 2.4))
  p.push(db4BTxt(470, 82, 'rule 3', 10, c4B.amber, 'middle', '700'))
  // the loan table card
  p.push(db4BRrect(504, 54, 262, 96, 8, '#ffffff', c4B.teal, 2.2))
  p.push(db4BRrect(504, 54, 262, 26, 8, c4B.teal, c4B.teal, 1.6))
  p.push(db4BTitleTxt(635, 72, 'loan', 12))
  for (const [i, cc] of ['mid', 'film', 'due'].entries()) {
    const cx = 504 + i * 87.3
    p.push(db4BLine(cx, 80, cx, 150, c4B.sep, 1))
    p.push(db4BTxt(cx + 43, 96, cc, 11, i < 2 ? c4B.slate : c4B.mid, 'middle', i < 2 ? '700' : '600'))
    if (i < 2) p.push(db4BTxt(cx + 43, 114, 'key ⎯', 9, c4B.teal, 'middle', '700'))
    else p.push(db4BTxt(cx + 43, 114, 'descriptive', 9, c4B.mid, 'middle', '600'))
  }
  p.push(db4BTxt(635, 136, 'PK (mid, film) — the participant pair', 9.8, c4B.slate, 'middle', '700'))
  p.push(db4BTxt(400, 186, 'the union key: both sides are many, so the identity must span BOTH participant keys', 11.5, c4B.mid))
  p.push(db4BTxt(400, 206, 'the descriptive attribute rides the pair — one row per (member, film) pairing, exactly the shipped DDL', 11.5, c4B.mid))
  return db4BSvg(800, 226, 'The BORROWS diamond with its M and N letters converting to a loan table card whose mid and film columns are underlined as the key and due is the descriptive column', p)
}

/* Fig 3 — the multivalued split */
const db4BFig3 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE MULTIVALEUED SPLIT: PHONE LEAVES MEMBER AND GETS ITS OWN TABLE', 13, c4B.slate, 'middle', '700'))
  // member table
  for (const row of db4BTableCard(40, 60, 300, 'member', ['mid', 'name', 'city', 'joined_on'], 1, c4B.slate)) p.push(row)
  const members: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'], ['m2', 'Bala', 'Delhi'], ['m6', 'Farid', 'Pune'],
  ]
  for (const [i, r] of members.entries()) {
    const y = 124 + i * 26
    p.push(db4BRrect(40, y, 300, 26, 3, '#ffffff', c4B.sep, 1.2))
    for (const [j, v] of r.entries()) {
      p.push(db4BTxt(70 + j * 80, y + 17, v, 10, c4B.mid, 'middle', '600'))
    }
  }
  // the phone table
  p.push(db4BArrow(350, 120, 420, 120, c4B.blue, 2.4))
  p.push(db4BTxt(385, 110, 'rule 6', 10, c4B.blue, 'middle', '700'))
  for (const row of db4BTableCard(424, 60, 240, 'member_phone', ['mid', 'phone'], 2, c4B.blue)) p.push(row)
  const phones: [string, string][] = [['m1', '98…'], ['m1', '91…'], ['m2', '87…']]
  for (const [i, r] of phones.entries()) {
    const y = 124 + i * 26
    p.push(db4BRrect(424, y, 240, 26, 3, '#ffffff', c4B.sep, 1.2))
    p.push(db4BTxt(505, y + 17, r[0], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(590, y + 17, r[1], 10, c4B.mid, 'middle', '600'))
  }
  p.push(db4BTxt(400, 218, 'Ana holds two numbers, so member_phone holds two m1 rows — one value per row, the pair (mid, phone) as key', 11.5, c4B.mid))
  p.push(db4BTxt(400, 238, 'the fold is illegal: a phone column on member would silently keep only one of Ana\u2019s two numbers', 11.5, c4B.mid))
  return db4BSvg(800, 258, 'The multivalued split: the member table with columns mid name city joined_on next to the member_phone table holding two rows for m1, one per phone number', p)
}

/* Fig 4 — the fold-vs-own tradeoff board */
const db4BFig4 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE FOLD ARITHMETIC: 10 TABLES / 31 COLUMNS vs 9 TABLES / 30 COLUMNS', 13, c4B.slate, 'middle', '700'))
  // left: unfolded
  p.push(db4BRrect(40, 56, 340, 170, 10, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(210, 80, 'UNFOLDED — every set its own table', 12, c4B.slate, 'middle', '700'))
  const rowsL = [['member', '4'], ['member_phone', '2'], ['card', '3'], ['film', '4'], ['hall', '4'], ['caretaker', '2'], ['screening', '3'], ['loan', '3'], ['fee', '4'], ['companion', '2']]
  for (const [i, r] of rowsL.entries()) {
    const y = 94 + i * 22
    p.push(db4BTxt(70, y, r[0], 10.5, c4B.mid, 'start', '600'))
    p.push(db4BTxt(200, y, r[1] + ' cols', 10.5, c4B.mid, 'end', '600'))
  }
  p.push(db4BTxt(210, 330, '10 tables · 31 columns · no folding', 12, c4B.slate, 'middle', '700'))
  // right: folded
  p.push(db4BRrect(420, 56, 340, 170, 10, c4B.panel, c4B.teal, 2.2))
  p.push(db4BTxt(590, 80, 'FOLDED — the 1:1 card rides member', 12, c4B.teal, 'middle', '700'))
  const rowsR = [['member', '6'], ['member_phone', '2'], ['film', '4'], ['hall', '4'], ['caretaker', '2'], ['screening', '3'], ['loan', '3'], ['fee', '4'], ['companion', '2']]
  for (const [i, r] of rowsR.entries()) {
    const y = 94 + i * 22
    p.push(db4BTxt(450, y, r[0], 10.5, r[0] === 'member' ? c4B.teal : c4B.mid, 'start', r[0] === 'member' ? '700' : '600'))
    p.push(db4BTxt(580, y, r[1] + ' cols', 10.5, r[0] === 'member' ? c4B.teal : c4B.mid, 'end', r[0] === 'member' ? '700' : '600'))
  }
  p.push(db4BTxt(590, 330, '9 tables · 30 columns · card gone', 12, c4B.teal, 'middle', '700'))
  p.push(db4BArrow(384, 140, 416, 140, c4B.amber, 2.4))
  p.push(db4BTxt(400, 126, 'fold', 10, c4B.amber, 'middle', '700'))
  p.push(db4BTxt(400, 362, 'the honest delta: folding saves EXACTLY one table (card) and one column (card\u2019s own mid FK) — nothing else moves', 11.5, c4B.mid))
  p.push(db4BTxt(400, 382, 'the illegal folds: M:N (loan/screening/fee) and the multivalued phone NEVER fold — 4.3\u2019s phantoms show why', 11.5, c4B.mid))
  return db4BSvg(800, 402, 'Two side-by-side route boards: the unfolded route listing ten tables totalling 31 columns, and the folded route listing nine tables totalling 30 columns after card rides member', p)
}

/* Fig 5 — the final schema map */
const db4BFig5 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE CLUB\u2019S REDUCED SCHEMA: TEN TABLES AND THEIR REFERENCES', 13, c4B.slate, 'middle', '700'))
  const tables: Array<[string, number, number, string, string]> = [
    ['member', 30, 60, 'mid · name · city · joined_on', c4B.slate],
    ['member_phone', 230, 130, 'mid · phone', c4B.blue],
    ['card', 30, 160, 'mid · card_no · issued', c4B.teal],
    ['film', 300, 60, 'fid · title · genre · minutes', c4B.slate],
    ['hall', 560, 60, 'hid · hall · seats · cid', c4B.slate],
    ['caretaker', 680, 160, 'cid · name', c4B.slate],
    ['screening', 420, 200, 'fid · hid · hour', c4B.violet],
    ['loan', 160, 240, 'mid · film · due', c4B.violet],
    ['fee', 340, 300, 'mid · film · amount · paid_on', c4B.violet],
    ['companion', 600, 260, 'mid · name', c4B.blue],
  ]
  for (const [name, x, y, cols, col] of tables) {
    p.push(db4BRrect(x, y, 120, 44, 6, c4B.panel, col, 1.8))
    p.push(db4BTxt(x + 60, y + 18, name, 11, col, 'middle', '700'))
    p.push(db4BTxt(x + 60, y + 34, cols, 8.2, c4B.mid, 'middle', '600'))
  }
  // FK arrows (routed to dodge every label box)
  p.push(db4BArrow(150, 108, 228, 150, c4B.blue, 1.6))
  p.push(db4BTxt(168, 134, 'FK mid', 8.5, c4B.blue, 'middle', '700'))
  p.push(db4BArrow(404, 108, 448, 200, c4B.violet, 1.6, '4 3'))
  p.push(db4BTxt(408, 160, 'fid', 8.5, c4B.violet, 'middle', '700'))
  p.push(db4BArrow(636, 108, 484, 200, c4B.violet, 1.6, '4 3'))
  p.push(db4BTxt(580, 160, 'hid', 8.5, c4B.violet, 'middle', '700'))
  p.push(db4BArrow(150, 104, 168, 240, c4B.violet, 1.6, '4 3'))
  p.push(db4BTxt(196, 208, 'mid', 8.5, c4B.violet, 'middle', '700'))
  p.push(db4BArrow(346, 108, 232, 240, c4B.violet, 1.6, '4 3'))
  p.push(db4BTxt(310, 206, 'fid', 8.5, c4B.violet, 'middle', '700'))
  p.push(db4BTxt(400, 368, 'solid arrows are the foreign keys the reduction writes for you; the violet M:N tables carry pair or triple keys', 11.5, c4B.mid))
  return db4BSvg(800, 392, 'The full reduced schema map of ten tables with foreign key arrows from member_phone, screening, loan and fee back to their owners', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol Fig 1 — the weak-entity reduction cascade */
const db4BSol1 = (): string => {
  const p: string[] = []
  p.push(db4BRrect(40, 60, 120, 46, 6, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(100, 88, 'MEMBER', 12, c4B.ink, 'middle', '700'))
  p.push(`<polygon points="${r4B(260)},${r4B(56)} ${r4B(310)},${r4B(90)} ${r4B(260)},${r4B(124)} ${r4B(210)},${r4B(90)}" fill="none" stroke="${c4B.teal}" stroke-width="2"/>`)
  p.push(`<polygon points="${r4B(260)},${r4B(64)} ${r4B(298)},${r4B(90)} ${r4B(260)},${r4B(116)} ${r4B(222)},${r4B(90)}" fill="none" stroke="${c4B.teal}" stroke-width="1.6"/>`)
  p.push(db4BTxt(260, 94, 'BRINGS', 10.5, c4B.teal, 'middle', '700'))
  p.push(db4BRrect(360, 60, 140, 46, 6, c4B.panel, c4B.blue, 2.6))
  p.push(db4BRrect(366, 66, 128, 34, 5, 'none', c4B.blue, 1.5))
  p.push(db4BTxt(430, 88, 'COMPANION', 12, c4B.blue, 'middle', '700'))
  p.push(db4BLine(160, 84, 212, 86, c4B.slate, 2))
  p.push(db4BLine(310, 90, 360, 88, c4B.slate, 2))
  p.push(db4BArrow(500, 84, 560, 84, c4B.amber, 2.2))
  p.push(db4BTxt(530, 74, 'rule 2', 10, c4B.amber, 'middle', '700'))
  for (const row of db4BTableCard(560, 60, 210, 'companion', ['mid', 'name'], 2, c4B.blue)) p.push(row)
  p.push(db4BTxt(665, 118, 'the owner\u2019s key + the discriminator', 9.5, c4B.blue, 'middle', '600'))
  p.push(db4BTxt(400, 156, 'the double rectangle reduces to a table whose key is the OWNER\u2019S key plus the discriminator —', 11.5, c4B.mid))
  p.push(db4BTxt(400, 176, 'companion(mid, name), PK (mid, name); the identifying relationship itself stores nothing extra', 11.5, c4B.mid))
  return db4BSvg(800, 196, 'The weak entity COMPANION reducing to a companion table whose mid and name columns are both underlined as the key', p)
}

/* Sol Fig 2 — the illegal fold and its phantom */
const db4BSol2 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE ILLEGAL FOLD: PUTTING film\u2019s DUE ON member ADMITS PHANTOMS', 13, c4B.slate, 'middle', '700'))
  // member with illegal column
  for (const row of db4BTableCard(60, 60, 280, 'member + due (ILLEGAL)', ['mid', 'name', 'due'], 1, c4B.red)) p.push(row)
  const rows1: [string, string, string][] = [
    ['m1', 'Ana', '2026-03-01'], ['m2', 'Bala', '2026-03-05'],
  ]
  for (const [i, r] of rows1.entries()) {
    const y = 124 + i * 26
    p.push(db4BRrect(60, y, 280, 26, 3, '#ffffff', c4B.sep, 1.2))
    p.push(db4BTxt(100, y + 17, r[0], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(180, y + 17, r[1], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(255, y + 17, r[2], 9.5, c4B.mid, 'middle', '600'))
  }
  p.push(db4BTxt(400, 200, 'm1 holds Kantara AND Sahib — the column keeps ONE due and loses the other', 10.5, c4B.red, 'middle', '700'))
  // the phantom verdict
  p.push(db4BRrect(400, 60, 340, 118, 10, c4B.panel, c4B.red, 2.2))
  p.push(db4BTxt(570, 88, 'WHAT THE FOLD ADMITS', 11.5, c4B.red, 'middle', '700'))
  p.push(db4BTxt(570, 112, 'the second borrowing vanishes from the store —', 10, c4B.mid))
  p.push(db4BTxt(570, 130, 'no row records (m1, Sahib), no due for it, and', 10, c4B.mid))
  p.push(db4BTxt(570, 148, 'every later query about it reads a phantom:', 10, c4B.mid))
  p.push(db4BTxt(570, 166, 'the club paid a fee for a loan it cannot name', 10, c4B.mid))
  p.push(db4BTxt(400, 226, 'the rule stands: M:N keeps its own table keyed by the pair — the fold is not a tradeoff, it is a lie', 11.5, c4B.slate, 'middle', '700'))
  return db4BSvg(800, 250, 'An illegal member-plus-due table keeping one due per member beside a red verdict panel explaining the phantom borrowing the fold loses', p)
}

/* Sol Fig 3 — the genre relocation */
const db4BSol3 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE GENRE RELOCATION: loan LOSES A COLUMN, film GAINS ONE', 13, c4B.slate, 'middle', '700'))
  // before
  p.push(db4BTxt(200, 58, 'SHIPPED ch.3 (hand-made)', 11, c4B.mid, 'middle', '700'))
  for (const row of db4BTableCard(40, 70, 320, 'loan', ['mid', 'film', 'genre', 'due'], 2, c4B.slate)) p.push(row)
  p.push(db4BTxt(200, 130, '4 columns — genre rides the pair', 10, c4B.mid))
  // after
  p.push(db4BTxt(600, 58, 'REDUCED 4.2 (drawn first)', 11, c4B.teal, 'middle', '700'))
  for (const row of db4BTableCard(440, 70, 280, 'loan', ['mid', 'film', 'due'], 2, c4B.teal)) p.push(row)
  p.push(db4BTxt(600, 130, '3 columns — the pair plus due', 10, c4B.mid))
  p.push(db4BArrow(370, 96, 430, 96, c4B.amber, 2.4))
  p.push(db4BTxt(400, 86, 'move', 10, c4B.amber, 'middle', '700'))
  // film gains
  for (const row of db4BTableCard(440, 160, 280, 'film', ['fid', 'title', 'genre', 'minutes'], 1, c4B.teal)) p.push(row)
  p.push(db4BTxt(600, 220, 'genre is a FILM fact: Kantara is action', 10, c4B.teal, 'middle', '600'))
  p.push(db4BTxt(200, 220, 'shipped film had no genre column', 10, c4B.mid, 'middle', '600'))
  p.push(db4BTxt(400, 258, 'the honest test from 4.1 decides: genre is true of the film whether or not anyone borrows it —', 11.5, c4B.mid))
  p.push(db4BTxt(400, 278, 'so the reduction relocates it, and the arithmetic closes: loan 4\u21923, film 3\u21924, total columns unchanged', 11.5, c4B.mid))
  return db4BSvg(800, 298, 'Before and after boards: the shipped four-column loan table with genre, the arrow to the reduced three-column loan, and the film table gaining the genre column', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb4B: Lesson = {
  id: 'db-reducing-er-to-relations',
  number: '4.2',
  title: 'Reducing Diagrams to Relations',
  concepts: [
    'E-R to relational reduction', 'union key', 'foreign key placement',
    'multivalued attribute split', 'weak entity reduction', 'fold arithmetic',
  ],
  objectives: [
    'Reduce any strong entity set to a table of its own, with its key attribute as primary key.',
    'Reduce an M:N relationship to its own table, keyed by the participant pair.',
    'Apply the fold rules: 1:1 folds either side, 1:N folds into the many side, and M:N never folds at all.',
    'Split a multivalued attribute into its own table, and refuse the illegal fold every time.',
    'Recompute the club\u2019s two route censuses (10/31 unfolded, 9/30 folded) from the per-table column counts.',
  ],
  prerequisites: ['db-er-model-cardinality', 'db-relational-algebra-proved'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 4.1 left the club holding an honest drawing: five entity sets, five relationship sets, every cardinality and participation priced on a business witness. But you cannot store a row in a drawing. So this lesson runs the reduction — the mechanical recipe that turns every fragment of the sketch into a relational table. Here is the home picture: the drawing is a pantry, the recipe is a shopping list, and each fragment becomes one item on that list. Chapter 2 defined tables. Chapter 3 declared them by hand. Now you write them from rules. The recipe is short enough to memorise (nine rule cards) and honest enough to audit: after every card, the arithmetic must close. And this lesson\u2019s engine recomputes every column count from per-table primitives, so no number rides on trust.',
    },
    {
      kind: 'para',
      text: 'The club\u2019s full reduction prices out to two routes, and you must compute both before any DDL is typed. The UNFOLDED route gives every set its own table: ten tables carrying thirty-one columns. The FOLDED route applies the one legal fold — the 1:1 card table rides into member — and lands at nine tables carrying thirty columns. The delta is exact: one table and one column, nothing else. Picture it as moving house: the card\u2019s two data columns carry their boxes into member\u2019s rooms, and the empty card house is sold. The lesson closes with the comparison table against the shipped ch.3 DDLs. There the reduction reproduces loan and fee exactly, and it upgrades the schema in one honest place — the genre relocation.',
    },
    { kind: 'figure', caption: 'The reduction pipeline: drawing fragments go in, the nine rule cards do their work, tables come out. Draw honestly first; after that, the cards run themselves.', svg: db4BFig1() },
    { kind: 'heading', text: 'Rule One and Two: Entity Sets Become Tables' },
    {
      kind: 'para',
      text: 'Sort the club\u2019s entity sets like trading cards into a binder: every card earns its own pocket. A **strong entity set** — a card that stands on its own, asking nothing of any other card — reduces to a table of its own: one column per simple attribute, the key attribute as primary key. MEMBER reduces to member(mid, name, city, joined_on) with mid as the key — four columns, the set\u2019s four attributes, nothing invented. FILM reduces to film(fid, title, genre, minutes) and HALL to hall(hid, hall, seats, cid); that fourth column is rule five\u2019s foreign key, and it arrives below. The composite address flattens on the way in: whatever parts the drawing showed (street, city, pin) become columns directly. Why? The relational model\u2019s ch.2 honesty allows no nested structure inside a cell.',
    },
    {
      kind: 'para',
      text: 'Now the card that cannot stand alone. A **weak entity set** — a card that only makes sense tucked under a stronger card, like a guest tag pinned to a member\u2019s badge — reduces to a table that borrows its identity. That is rule two. COMPANION reduces to companion(mid, name): the owner\u2019s key mid arrives as a column (and a foreign key), the discriminator name arrives as a column, and the PAIR becomes the primary key. The identifying relationship BRINGS stores nothing extra itself — every fact it carried (which member brought which guest) already lives in companion\u2019s rows. And the double rectangle\u2019s promise survives the reduction intact: no companion row can exist without its mid, because the key would be incomplete.',
    },
    { kind: 'figure', caption: 'The weak-entity reduction: the double-outlined COMPANION becomes companion(mid, name) with the pair as key — the owner\u2019s key plus the discriminator, exactly as 4.1\u2019s weak-identification formula promised. The borrowed identity is now arithmetic, not a favour.', svg: db4BSol1() },
    { kind: 'heading', text: 'Rule Three: the M:N Relationship Keeps Its Own Table' },
    {
      kind: 'para',
      text: 'The M:N rule is the reduction\u2019s spine, and 4.1\u2019s fold derivation proved it. A many-to-many relationship reduces to its OWN table: one column for each participant\u2019s key, one column per descriptive attribute, and the **union key** — the participants\u2019 keys glued together into one primary key. Keep the shape in your head: participants build the key, descriptions fill the rest. BORROWS reduces to loan(mid, film, due) with primary key (mid, film) — the exact table ch.3 declared, now derived rather than guessed. SCREENS reduces to screening(fid, hid, hour) with the TRIPLE as key — the hour rides the key because one film may play one hall twice in an evening. SETTLES reduces to fee(mid, film, amount, paid_on) with the pair as key and two descriptive columns.',
    },
    { kind: 'figure', caption: 'The M:N craft: BORROWS\u2019s diamond becomes the loan table; mid and film are underlined as the pair key, due rides as the descriptive column. The shipped DDL was this rule executed by hand, one line at a time.', svg: db4BFig2() },
    {
      kind: 'derivation',
      title: 'The union-key arithmetic, priced column by column',
      statement: 'Three M:N relationships reduce on the club, and each carries its own key shape. Compute every table\u2019s column count from the participants plus the descriptions — nothing more.',
      steps: [
        { label: 'BORROWS', formula: '|loan| = |key(MEMBER)| + |key(FILM)| + |{due}| = 1 + 1 + 1 = 3', explanation: 'mid and film are the two participant keys. The descriptive due adds one more — three columns, pair key.' },
        { label: 'SCREENS', formula: '|screening| = |key(FILM)| + |key(HALL)| + |{hour}| = 1 + 1 + 1 = 3', explanation: 'fid, hid, hour — and because hour is what tells same-hall repeat screenings apart, the full triple is the key.' },
        { label: 'SETTLES', formula: '|fee| = |key(MEMBER)| + |key(FILM)| + |{amount, paid_on}| = 1 + 1 + 2 = 4', explanation: 'the pair (mid, film) keys the row; amount and paid_on ride as descriptions — the shipped fee DDL\u2019s four columns, reproduced by rule.' },
        { label: 'the cross-check', formula: '3 + 3 + 4 = 10 \\text{ columns across the three M:N tables}', explanation: 'the three relationship tables carry ten of the schema\u2019s thirty-one columns — a third of the whole design lives in the diamonds, so count them with care.' },
      ],
      result: 'the M:N trio reduces to loan 3, screening 3, fee 4 — ten columns, each key the union of its participants\u2019 keys plus its descriptions',
    },
    { kind: 'heading', text: 'Rules Four and Five: the Fold Law and the FK Placement' },
    {
      kind: 'para',
      text: 'Rules four and five decide where a relationship\u2019s foreign keys live, and they are where designs go wrong. Picture two housemates deciding whose address book holds a shared phone number. Rule four, the **fold law** for 1:1: the relationship needs no table of its own — pick either participant and move the OTHER\u2019s key across as a foreign key. The club\u2019s HOLDS(Member, Card) folds the card into member: card_no and issued ride member\u2019s row, the card table disappears, and the schema saves one table. The fold is optional — the unfolded route keeps card(mid, card_no, issued) and is equally honest; the club folds for economy and pays for it in independence (a member without a card yet must carry nulls, or wait). Rule five, the **FK placement** for 1:N: the foreign key ALWAYS goes on the many side — CARES\u2019s cid rides hall(hid, hall, seats, cid). This is not a fold at all: the rule is the N-side placement, and it applies in BOTH routes, which is why the unfolded hall already carries four columns.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two illegal folds',
      text: 'No M:N relationship ever folds: a due column on member would keep one due while the club holds several — the fold derivation of 4.1 priced that loss. No multivalued attribute ever folds either: a phone column would keep one of Ana\u2019s two numbers and silently drop the other. The folds that remain legal are exactly the 1:1\u2019s either-side move; everything else keeps its own table. 4.3 counts what the illegal fold admits — phantom rows the club never witnessed.',
    },
    { kind: 'figure', caption: 'The illegal fold priced: a member-plus-due table keeps one due per member and silently loses the second borrowing — the phantom that the honest loan table never admits.', svg: db4BSol2() },
    { kind: 'heading', text: 'Rule Six: the Multivalued Split' },
    {
      kind: 'para',
      text: 'Rule six gives the multivalued attribute its own table: member_phone(mid, phone), two columns, the PAIR as primary key. Ana holds two numbers, so the table holds two m1 rows — one value per row. That is the relational model\u2019s atomic-cell honesty turned into schema design. The split\u2019s cost is a join whenever you want a member with her numbers. The split\u2019s prize is that no number ever silently vanishes. The derived attribute gets the mirror rule — rule eight stores it NOWHERE — and the composite address\u2019s flattening was rule seven, already paid on the way into member.',
    },
    { kind: 'figure', caption: 'The multivalued split: member keeps its four columns; member_phone(mid, phone) takes the phones, one row per value, the pair as key. Ana\u2019s two numbers become two honest rows, and neither can vanish.', svg: db4BFig3() },
    {
      kind: 'algorithm',
      title: 'The nine-card reduction recipe',
      note: 'run the cards in order against any honest drawing; each card either moves a fact or writes a table — and the recipe stops, because the drawing is finite',
      lines: [
        { code: 'for each strong entity set E:', note: 'rules 1 + 7 — one table, flattened composite columns, E\u2019s key as PK' },
        { code: '  create table E with one column per simple or flattened attribute' },
        { code: 'for each weak entity set W owned by O:', note: 'rule 2 — owner key + discriminator, the pair as PK' },
        { code: '  create table W with key(O) + discriminator(W), PK = key(O) + disc(W)' },
        { code: 'for each M:N relationship R(A, B) with descriptions D:', note: 'rule 3 — the union key table; M:N never folds' },
        { code: '  create table R with key(A) + key(B) + D, PK = key(A) + key(B) [+ descriptive-key parts]' },
        { code: 'for each 1:N relationship R(A one, B many):', note: 'rule 5 — FK on the many side; never a relationship table' },
        { code: '  add key(A) as a FK column on B\u2019s table' },
        { code: 'for each 1:1 relationship R(A, B):', note: 'rule 4 — the one legal fold; either side, or keep the own table' },
        { code: '  EITHER fold key(B) + R\u2019s descriptions into A\u2019s table  OR create table R' },
        { code: 'for each multivalued attribute M of E:', note: 'rule 6 — the split; M never folds into E\u2019s table' },
        { code: '  create table E_M with key(E) + M, PK = the pair' },
        { code: 'for each derived attribute:', note: 'rule 8 — store nothing; compute from the source' },
        { code: '  store only its source attribute; compute on demand' },
        { code: 'for each remaining relationship with descriptive attributes at 1:1 or 1:N:', note: 'rule 9 — descriptions ride the folded side or the FK side' },
        { code: '  add D as columns on the side that already carries the FK' },
      ],
    },
    { kind: 'heading', text: 'The Two Route Censuses, Computed' },
    {
      kind: 'para',
      text: 'Run the recipe over 4.1\u2019s census, and count as you go. The UNFOLDED route: member 4 (mid, name, city, joined_on), member_phone 2, card 3, film 4, hall 4, caretaker 2, screening 3, loan 3, fee 4, companion 2 — ten tables, thirty-one columns. The FOLDED route applies rule four once: member grows to six (card_no and issued ride in), and the card table vanishes — nine tables, thirty columns. The delta is one table and one column. Pause on WHY a fold saves a column at all: card\u2019s own mid foreign key is absorbed into the row it already points at, while its two data columns simply move house. The engine below recomputes both sums from the per-table primitives, so no census in this lesson rides on assertion.',
    },
    {
      kind: 'table',
      caption: 'The club\u2019s reduction census — both routes, each computed from per-table column counts.',
      head: ['Table', 'Columns', 'Route', 'Key'],
      rows: [
        ['member', '4 (or 6 folded)', 'both', 'mid'],
        ['member_phone', '2', 'both', '(mid, phone)'],
        ['card', '3', 'unfolded only', 'mid'],
        ['film', '4', 'both', 'fid'],
        ['hall', '4 (carries the rule-5 FK cid)', 'both', 'hid'],
        ['caretaker', '2', 'both', 'cid'],
        ['screening', '3', 'both', '(fid, hid, hour)'],
        ['loan', '3', 'both', '(mid, film)'],
        ['fee', '4', 'both', '(mid, film)'],
        ['companion', '2', 'both', '(mid, name)'],
        ['UNFOLDED TOTAL', '10 tables · 31 columns', '—', '—'],
        ['FOLDED TOTAL', '9 tables · 30 columns', 'the 1:1 fold', '—'],
      ],
    },
    { kind: 'figure', caption: 'The fold arithmetic side by side: ten tables and thirty-one columns unfolded, nine tables and thirty columns folded — the honest delta of exactly one table and one column.', svg: db4BFig4() },
    { kind: 'heading', text: 'The Schema Map and the Shipped-DDL Reckoning' },
    {
      kind: 'para',
      text: 'Drawn as a map, the reduced schema shows you its architecture. The three strong-entity tables anchor the design. The M:N tables hang between them, carrying the pair and triple keys. The small tables — member_phone, companion, card, caretaker — ring the edge with their borrowed keys. The foreign keys the reduction writes are exactly the arrows ch.3 declared by hand: loan\u2019s mid references member, and fee\u2019s pair references both owners. What the reduction ADDS is honest architecture the hand-made DDL lacked: film finally carries genre, screening finally knows WHICH film played, and hall finally names its caretaker.',
    },
    { kind: 'figure', caption: 'The club\u2019s reduced schema: ten tables and their foreign-key arrows. The violet M:N tables carry the pair and triple keys; the blue tables carry borrowed keys.', svg: db4BFig5() },
    {
      kind: 'table',
      caption: 'The reckoning against the shipped ch.3 DDLs — where the drawing agrees with the hand, and the one place it upgrades.',
      head: ['Shipped DDL (ch.3)', 'The reduction\u2019s verdict', 'The delta'],
      rows: [
        ['member(mid, name, city) PK mid', 'reproduced, plus joined_on', '+1 column — the derived years_in_club\u2019s source'],
        ['loan(mid, film, genre, due) PK (mid, film)', 'reproduced MINUS genre', 'loan 4 → 3; genre moves to film'],
        ['fee(mid, film, amount, paid_on) PK (mid, film)', 'reproduced exactly', '0 — the M:N rule already knew this table'],
        ['screening(hall, hour) — the toy row', 'UPGRADED', 'screening(fid, hid, hour): the design knows which film played'],
        ['no phone, companion, card, caretaker tables', 'ADDED', 'the four tables the honest drawing demanded'],
      ],
    },
    {
      kind: 'example',
      title: 'Price the genre relocation end to end',
      steps: [
        'Take 4.1\u2019s test: genre is true of the FILM — Kantara is action whether or not anyone borrows it.',
        'Now, the shipped loan carries genre inside the pair table: the fact is copied once per borrowing, and two borrowings of one film can quietly disagree.',
        'So, the reduction relocates genre to film(fid, title, genre, minutes): stored once, keyed by the film\u2019s own identity.',
        'Check the arithmetic: loan drops from 4 columns to 3, film rises from 3 to 4 — the total across the two tables is unchanged.',
        'Hence the relocation is not an extra cost but an honesty gain: one fact, one home, no disagreement — and the loan table\u2019s meaning narrows to exactly what a borrowing is.',
      ],
      answer: 'loan 4\u21923, film 3\u21924 — the same total columns with the fact stored once where it belongs.',
    },
    {
      kind: 'para',
      text: 'The reckoning closes the lesson\u2019s craft. The reduction is not a formality that rubber-stamps the hand-made DDL — it is the audit that catches what hand-making missed. ch.3\u2019s loan carried a column that belonged elsewhere. ch.3\u2019s screening could not say which film played. Nothing anywhere remembered phones, guests, cards or caretakers. Nine rule cards and two computed censuses later, the club\u2019s schema is machine-derived from an honest drawing — every key priced, every fold argued. 4.3 interrogates the choices the recipe left open — entity versus attribute, binary versus ternary, the null\u2019s price — and then the chapter closes.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the exams live',
      text: 'GATE\u2019s section 9 pairs the ER-model line with the relational-model line, and the bridge between them IS this lesson: every year\u2019s paper asks some version of "reduce this E-R diagram to tables and give the keys". UGC-NET\u2019s unit 4 follows the diagram question with the constraint question — which columns become foreign keys, and which pairs become primary keys. University papers grade the recipe on a small world exactly like the exercises below. So rehearse the way the examiner grades: the marking scheme is the recipe\u2019s own checklist, one mark per correctly-keyed table.',
    },
    { kind: 'heading', text: 'The Reduction in the Exam Room' },
    {
      kind: 'para',
      text: 'The exam asks the reduction in one standard form: a drawing of a small world — a library, a clinic, a hostel — and the instruction "convert to tables and state the keys". The marking scheme is the recipe\u2019s own checklist read top to bottom. Practising the ORDER of the marks is as valuable as knowing the cards. The club\u2019s rehearsal below walks the mark scheme in the order most papers award it; each line names the mark, the card that earns it, and the club witness that proves the card ran.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the entity marks — one per correctly reduced strong set with its own key: member (mid), film (fid), hall (hid), caretaker (cid); the examiner looks for flattened composites and no invented columns, so keep the drawing\u2019s shape;',
        'the weak-set mark — the owner key present, the discriminator present, the PAIR declared as PK: companion(mid, name); you earn half the mark if the owner key arrives but the pair is not declared;',
        'the M:N marks — one per relationship table with the union key: loan (mid, film), screening (fid, hid, hour), fee (mid, film); the descriptive attributes must ride the table, and the surrogate reflex costs you the mark;',
        'the placement mark — the 1:N foreign key on the many side: cid in hall; a cares table here loses the mark AND a table;',
        'the fold mark — the 1:1 either folded (member 6 columns, no card table) or kept unfolded (card 3 columns); EITHER earns the mark, but the chosen route must be stated and counted;',
        'the split mark — the multivalued attribute in its own pair-keyed table: member_phone(mid, phone); a phone1/phone2 pair of columns loses it;',
        'the audit marks — the final totals: 10 tables and 31 columns unfolded, 9 and 30 folded, and the constraint list (pair uniqueness, referential integrity, the owner cascade, the never-dropped source); papers award these last marks precisely because most candidates never count — so you will.',
      ],
    },
    {
      kind: 'para',
      text: 'Two further habits convert rehearsal into marks. First, DRAW the reduced schema as a map before writing DDL: the examiner reads the foreign-key arrows, and a missing arrow is visible in three seconds while a missing clause hides in a paragraph. Second, answer the key question FIRST on every table — "what identifies a row here?" — because every other verdict (the fold, the split, the placement) follows from the key\u2019s shape. The club\u2019s exercises below grade themselves on exactly this discipline: every solution states the key before it counts the columns, and every total closes arithmetically.',
    },
    {
      kind: 'para',
      text: 'One rehearsal habit deserves its own sentence: the club grades itself on the ORACLE answers — the reduced DDLs ch.3 already shipped. When the recipe reproduces fee exactly, you know the recipe and the hand agreed. When the recipe relocates genre, you know the hand was wrong by one column — and now you know WHY. Practising against shipped answers turns every exercise from a blank page into an audit, and the audit habit is the chapter\u2019s real exam training: the L4 reconciliation below grades itself against the two route censuses, the way this lesson\u2019s engine grades the prose against the pins.',
    },
    {
      kind: 'para',
      text: 'The reduction\u2019s exam presence extends beyond the conversion question. The constraint question ("what does this schema enforce?") is the recipe read as a constraint list. The anomaly question ("what would go wrong if we folded X?") is the illegal-fold arithmetic. The design question ("why does screening key on the triple?") is the union-key derivation with a promoted description. One recipe, four question forms. That is the quiet argument of this whole chapter: the craft is small enough to carry into the hall, and rich enough to answer whatever the paper does with it.',
    },
    {
      kind: 'para',
      text: 'A closing observation ties 4.2 back to the book\u2019s spine: the recipe\u2019s outputs are the same tables ch.2\u2019s relational algebra worked over and ch.3\u2019s SQL declared. Nothing in those chapters needed the E-R model to EXIST — the algebra joins whatever rows there are, the DDL declares whatever columns are named. But everything in them needed the tables to be RIGHT. The reduction is where that rightness is manufactured: pair keys from honest cardinalities, foreign keys from honest placements, splits from honest attribute kinds. If you can run the nine cards, you can look at any create table statement and see the drawing it came from — and, more often than not, the drawing it should have come from. That reading habit — schema as evidence of design — is the exam-room skill no cramming replaces.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Reduction', def: 'the mechanical recipe that converts an E-R drawing into relational tables — nine rule cards, each one auditable by counting.' },
        { term: 'Union key', def: 'an M:N relationship table\u2019s primary key: the participants\u2019 keys united into one (plus descriptive key parts such as hour).' },
        { term: 'Fold', def: 'the 1:1 economy move: one participant\u2019s key and the descriptions ride in the other\u2019s table, saving one table and its FK column.' },
        { term: 'Multivalued split', def: 'rule six: a multivalued attribute gets its own table keyed by the pair (owner key, value) — one row per value, never a fold.' },
        { term: 'Weak reduction', def: 'rule two: a weak set\u2019s table is keyed by the owner\u2019s key plus the discriminator; the identifying relationship itself stores nothing extra.' },
        { term: 'Derived storage', def: 'rule eight: a derived attribute stores zero columns — you keep only its source and compute the value on demand.' },
      ],
    },
    { kind: 'formula', name: 'The nine cards', latex: '\\text{strong} \\to T;\\; \\text{weak} \\to T(\\text{owner key} + \\text{disc});\\; M{:}N \\to T(\\text{union key});\\; 1{:}N \\to \\text{FK on } N', note: 'the recipe\u2019s first half — entity tables, the weak cascade, the M:N own-table, the N-side FK' },
    { kind: 'formula', name: 'The fold delta', latex: '\\Delta = T_{\\text{unfolded}} - T_{\\text{folded}} = 1 \\text{ table},\\; 1 \\text{ column}', note: 'the club\u2019s exact arithmetic: 10 tables / 31 columns minus the card fold = 9 / 30' },
    { kind: 'formula', name: 'Union-key size', latex: '|T_R| = |k_A| + |k_B| + |D|', note: 'loan: 1+1+1 = 3; screening: 1+1+1 = 3 (triple key); fee: 1+1+2 = 4' },
    { kind: 'formula', name: 'Multivalued split', latex: 'T_{E.M}(\\text{key}(E), M),\\; \\text{PK} = (\\text{key}(E), M)', note: 'member_phone(mid, phone) — one row per value; the fold is illegal' },
    { kind: 'heading', text: 'Running the Cards in Order: Two Pitfalls the Recipe Pre-empts' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Reduction',
      text: 'the mechanical recipe that converts an E-R drawing into relational tables: one table per strong entity set, one per weak set with the owner\u2019s key in it, one per M:N relationship, one per multivalued attribute — and foreign keys placed on the N side of every 1:N, with the 1:1\u2019s fold as the single economy move. In five-year-old words: the drawing is boxes and lines; the recipe turns each box into a pocket and each line into a note about who points at whom. Nine cards, run in order, each auditable by counting columns.',
    },
    {
      kind: 'para',
      text: 'The first pitfall is ORDER. A designer who folds the 1:1 before reducing the M:N relationships will "helpfully" leave due columns lying around, then discover the fold is blocked. The recipe\u2019s order is not bureaucracy — it is a dependency order, and you can read it like setting the table before dinner. Entity tables first (rules one, two), because every later card writes a foreign key INTO them. M:N tables next (rule three), because they are self-contained. The 1:N placement after (rule five), because it modifies entity tables that now exist. The 1:1 fold last of the structural cards (rule four), because folding into member only makes sense once member\u2019s final shape is known. The multivalued and derived cards close (rules six, eight) because they only move facts, never keys. Run in order, the recipe never asks a card to modify a table that does not yet exist.',
    },
    {
      kind: 'para',
      text: 'The second pitfall is the SURROGATE reflex — the habit of giving every reduced table an id column "for safety". Here the reflex is wrong for a precise reason: the reduction\u2019s whole product is honest keys. The loan table\u2019s (mid, film) IS the identity the club already declared. A surrogate id would duplicate it, slow every join, and — worse — permit two rows with the same member and film under different ids, the very duplicate the pair key exists to refuse. The exam\u2019s marking scheme agrees: a reduced table with a surrogate where a natural key exists loses the key mark. The one defensible surrogate (4.2\u2019s L5 exercise) rides BESIDE a unique constraint, never instead of one.',
    },
    {
      kind: 'para',
      text: 'A third habit worth naming — the audit reflex — closes the section. After every card, COUNT: columns against attributes, keys against the drawing\u2019s underlines, foreign keys against the diamonds. The two route censuses (ten tables and thirty-one columns unfolded; nine and thirty folded) are the club\u2019s audit totals, and the engine recomputes them from per-table primitives precisely so that no count rides on assertion. The same audit closes the shipped-DDL reckoning below — where the recipe reproduces two of ch.3\u2019s tables exactly, and where it upgrades.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the recipe can be mechanical at all',
      text: 'because 4.1 did the judgment work. Every card in the recipe consumes a decision the drawing already made: the cardinality letters decide rule three versus four versus five, the attribute kinds decide rules six through eight, and the weak machinery decides rule two. The recipe is mechanical BECAUSE the drawing was honest — automation here is the reward for care there. That is why no step of this lesson could have run before 4.1\u2019s census was priced.',
    },
    {
      kind: 'example',
      title: 'Reduce the ternary SITS(Member, Hall, Hour) with the recipe\u2019s M:N card extended',
      steps: [
        'Take the participants: MEMBER (key mid), HALL (key hid), and the HOUR value — three legs into one diamond.',
        'Now, run the M:N card extended to degree three: one column per participant key plus one per descriptive attribute.',
        'So, sits(mid, hid, hour) — three columns, and because every leg is "many" and no descriptive attribute exists beyond hour itself, the TRIPLE is the key.',
        'Check against 4.3\u2019s phantom census: the ternary stores exactly the witnessed triples — (m1, Alpha, 6) is one row, and the eight-combination phantom never enters.',
        'Hence the recipe scales by degree: an n-ary relationship reduces to a table keyed by its n participant keys (plus promoted descriptions) — the same card, one more leg.',
      ],
      answer: 'sits(mid, hid, hour), PK the triple — the M:N card extended by one leg.',
    },
    {
      kind: 'para',
      text: 'The order discipline also explains why the recipe TERMINATES and why its output is unique. Each card consumes one fragment of the drawing — a set, a relationship, an attribute kind — and writes tables or columns. The drawing is finite, so the cards run out. And because every fragment is consumed exactly once, no two runs of the recipe can disagree about WHICH tables exist. What the recipe leaves open (the fold\u2019s direction, the surrogate reflex, the route choice) is precisely the judgment list 4.3 walks. The recipe\u2019s determinism is what makes the design issues WORTH arguing, because nothing else is left to taste.',
    },
    {
      kind: 'para',
      text: 'One more audit habit serves the exams directly: NAME the constraint each card implies. Rule three\u2019s table implies the pair-uniqueness constraint (no second (m1, Kantara) row). Rule five\u2019s FK implies referential integrity (no cid in hall that no caretaker owns — the shipped loan\u2019s m9 insert refusal, now derived). Rule two\u2019s weak table implies the owner-cascade (a companion row without its member is unkeyable). Rule eight implies the source column is never dropped. When a GATE question asks "which constraints does this reduction imply?", the answer sheet is the recipe itself read as a constraint list — one implication per card, each machine-checkable, each already priced on the club.',
    },
    {
      kind: 'para',
      text: 'The chapter\u2019s remaining judgment calls now have their stage. The recipe produced tables; it did not decide whether genre BELONGED to film (4.1\u2019s test did), whether the 1:1 SHOULD fold (the route census prices it), or whether the ternary SITS earns its table (4.3\u2019s phantom census decides with numbers). What the recipe DID decide — mechanically, auditably, once — is everything about keys and placement: ten tables\u2019 worth of structure that no designer may silently reshape. The craft\u2019s division of labour is the lesson\u2019s closing thought: the drawing judges, the recipe builds, and the next lesson audits the residue with numbers.',
    },
    {
      kind: 'quiz',
      title: 'Self-check 4.2',
      items: [
        {
          q: 'A strong entity set reduces to which table shape?',
          options: [
            'one table; one column per simple or flattened attribute; the key attribute as PK',
            'one table with every attribute in one text column',
            'no table until a relationship touches it',
            'two tables: one for the key, one for the rest',
            'a table only if the entity set is weak',
          ],
          answer: 0,
          explain: 'rule one plus rule seven: strong set → own table, composite attributes flattened, the key attribute as PK. The wrong shapes either break atomic cells or invent splits the drawing never priced — refuse them all.',
        },
        {
          q: 'BORROWS(Member, Film) carries the descriptive due. What is the reduced table?',
          options: [
            'member(mid, name, city, joined_on, due) — folded into the member side',
            'loan(mid, film, due), PK (mid, film) — its own table with the union key',
            'film(fid, title, genre, minutes, due) — folded into the film side',
            'no table: due lives in the drawing only',
            'borrows(id, mid, film, due) with a surrogate id key',
          ],
          answer: 1,
          explain: 'M:N keeps its own table keyed by the participant pair. The folds are illegal (4.1\u2019s derivation), and the surrogate id hides the honest pair key the shipped DDL already declared — the pair was there all along.',
        },
        {
          q: 'HOLDS(Member, Card) is 1:1 and the club folds the card into member. What is the EXACT saving?',
          options: [
            'one table and one column — the card table vanishes and its own mid FK is absorbed',
            'two tables and four columns',
            'one table and two columns',
            'no saving: folding only renames columns',
            'one column only',
          ],
          answer: 0,
          explain: 'the fold arithmetic: card(mid, card_no, issued) disappears (−1 table) and member grows by card_no + issued, while the absorbed FK column is the delta — 10/31 → 9/30. The engine recomputes both sums, so you never take a total on faith.',
        },
        {
          q: 'CARES joins CARETAKER (one) to HALL (many). Where does the reduction put the foreign key?',
          options: [
            'a cares table with both keys',
            'hid becomes a column of caretaker',
            'both tables carry both keys',
            'the FK lives in the drawing only',
            'cid becomes a column of hall — the FK rides the many side',
          ],
          answer: 4,
          explain: 'rule five: 1:N places the FK on the MANY side (hall), in BOTH routes — it is placement, not a fold. A cares table would only duplicate what the FK column already says.',
        },
        {
          q: 'Ana holds two phone numbers. Why is member_phone(mid, phone) with PK (mid, phone) the ONLY honest reduction?',
          options: [
            'because phone numbers are private',
            'because mid is varchar(4)',
            'because a column holds one value: folding would keep one number and lose the other — the multivalued fold is illegal',
            'because phones change often',
            'because member already has four columns',
          ],
          answer: 2,
          explain: 'rule six: the split gives one row per value. The fold would silently discard Ana\u2019s second number — the same phantom the illegal M:N fold admits. Column width and privacy are folklore, not reasons; the missing row is the real harm.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 4.2 — graded from rule recall to full-schema reduction',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the reduced table for COMPANION (weak, owner MEMBER, discriminator name) and its primary key.',
              solution: [
                'Sol. Split: rule two names the columns.',
                'Take the owner\u2019s key: mid arrives as a column and a foreign key.',
                'Now, the discriminator: name arrives as the second column.',
                'Hence companion(mid, name) with PK (mid, name) — the borrowed identity made mechanical.',
              ],
              answer: 'companion(mid, name), PK (mid, name)',
            },
            {
              q: 'How many columns does the reduced loan table carry, and what is its key?',
              solution: [
                'Sol. Split: count participants and descriptions.',
                'Take the participants: MEMBER\u2019s key (1 column) and FILM\u2019s key (1 column).',
                'Now, the descriptive attribute: due adds 1.',
                'Hence loan carries 1 + 1 + 1 = 3 columns with PK (mid, film).',
              ],
              answer: '3 columns; PK (mid, film)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Why does the reduced screening table key on the TRIPLE (fid, hid, hour) rather than the pair (fid, hid)?',
              solution: [
                'Sol. Split: test the pair against the club\u2019s own evenings.',
                'Take the pair: (Kantara, Alpha) identifies "Kantara in Alpha" — but the hall may run Kantara at 6 AND at 8.',
                'Now, two screenings with the same pair would collide on the key.',
                'So, the descriptive hour must ride the key to keep rows distinct.',
                'Hence screening(fid, hid, hour) with the triple as PK — the descriptive attribute promoted because the pair is not unique.',
              ],
              answer: 'the triple — the pair collides when one hall repeats a film at a second hour',
            },
            {
              q: 'The unfolded route gives hall 4 columns but caretaker only 2. Explain the asymmetry with rule five.',
              solution: [
                'Sol. Split: place the FK by the rule.',
                'Take the shape: CARES is 1:N — one caretaker, many halls.',
                'Now, rule five puts the FK on the MANY side: cid becomes hall\u2019s fourth column.',
                'So, caretaker keeps only its own attributes (cid, name) — nothing to carry.',
                'Hence hall 4, caretaker 2: the asymmetry IS the rule, not an accident.',
              ],
              answer: 'hall carries cid (the N-side FK); caretaker stays at 2 — rule five\u2019s placement',
            },
            {
              q: 'The derived years_in_club reduces to how many stored columns? Justify.',
              solution: [
                'Sol. Split: apply rule eight.',
                'Take the definition: derived means computed from stored sources.',
                'Now, the source joined_on is already a member column.',
                'So, years_in_club stores ZERO columns — 2026 − joined_on computed on demand.',
                'Hence 0: storing it would import the staleness anomaly ch.1 priced.',
              ],
              answer: '0 stored columns — the source joined_on suffices; compute on demand',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Reduce SETTLES(Member, Film) with amount and paid_on, and verify the result against the shipped fee DDL.',
              figures: [{ caption: 'The fee reduction: the M:N pair key (mid, film) with the two descriptive columns riding — the shipped fee DDL\u2019s four columns reproduced by rule.', svg: db4BSolF1() }],
              solution: [
                'Sol. Split: run rule three.',
                'Take the participants: MEMBER key 1 column, FILM key 1 column.',
                'Now, the descriptions: amount and paid_on add 2 — total 1 + 1 + 2 = 4.',
                'So, fee(mid, film, amount, paid_on) with PK (mid, film).',
                'Hence the verification: the shipped ch.3 fee DDL is EXACTLY this table — the reduction reproduced it, proving the hand-made declaration followed the rule it never knew.',
              ],
              answer: 'fee(mid, film, amount, paid_on), PK (mid, film) — the shipped DDL reproduced exactly',
            },
            {
              q: 'Explain why folding card into member saves exactly one column, not three.',
              solution: [
                'Sol. Split: account for every column the fold touches.',
                'Take card\u2019s three columns: mid (the FK), card_no, issued.',
                'Now, member grows by TWO data columns (card_no, issued) — the FK column\u2019s job is absorbed by the row it already points at.',
                'So, the schema-wide count: 31 → 30 — one column saved, the absorbed FK.',
                'Hence the delta arithmetic: one table AND one column — the engine\u2019s recomputed census.',
              ],
              answer: 'card\u2019s 3 columns = 2 that move + 1 FK absorbed: 10/31 → 9/30',
            },
            {
              q: 'A designer proposes folding the multivalued phone into member as two columns phone1 and phone2. Give the two honest objections.',
              figures: [{ caption: 'The duplicate-column trap: phone1/phone2 invent a maximum arity the world does not have — Ana\u2019s third number has no home and m6\u2019s single number leaves a null.', svg: db4BSolF2() }],
              solution: [
                'Sol. Split: object on honesty, then on schema stability.',
                'Take the honesty objection: two columns claim every member has AT MOST two phones — a business rule the club never declared, and m6\u2019s second column is a forced null.',
                'Now, the stability objection: the day Ana gets a third number, the schema itself must change — the duplicate-column anomaly ch.1 priced on the address roster.',
                'So, both objections point the same way: the arity is the world\u2019s business, not the schema\u2019s.',
                'Hence the split stands: member_phone(mid, phone), one row per number, no invented maximum.',
              ],
              answer: 'invented maximum arity + forced nulls (and a schema edit when a third number appears) — the split is the honest reduction',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Reduce the whole 4.1 census and reconcile the two route totals against the per-table primitives.',
              figures: [{ caption: 'The two-route reconciliation: the unfolded ten-table board and the folded nine-table board, each totalled from per-table column counts.', svg: db4BSolF3() }],
              solution: [
                'Sol. Split: run the nine cards, then sum both routes.',
                'Take the unfolded sum: 4 + 2 + 3 + 4 + 4 + 2 + 3 + 3 + 4 + 2 = 31 columns across 10 tables.',
                'Now, apply the single legal fold: card\u2019s 2 data columns ride member (4 → 6), the card table vanishes.',
                'So, the folded sum: 6 + 2 + 4 + 4 + 2 + 3 + 3 + 4 + 2 = 30 columns across 9 tables.',
                'Hence the reconciliation: 10/31 → 9/30 — saving exactly one table and one column; the two routes differ by the fold alone.',
              ],
              answer: 'unfolded 10 tables / 31 columns; folded 9 / 30 — the fold\u2019s exact delta',
            },
            {
              q: 'The shipped ch.3 screening table held only (hall, hour). Name everything the reduced screening(fid, hid, hour) can now answer that the toy table could not.',
              solution: [
                'Sol. Split: each added column buys a question.',
                'Take the toy table: it knew "Alpha at hour 6" — WHICH film played there is absent.',
                'Now, fid arrives: "which film screened in Alpha at hour 6?" and "which halls screened Kantara?" become honest queries.',
                'So, hid formalises the hall reference: the string "Alpha" becomes a foreign key into hall.',
                'Hence the upgrade buys join-able identity where the toy table stored opaque strings — the design\u2019s whole point, priced on one table.',
              ],
              answer: 'which film, which halls for a film, and key-able hall references — the toy table could answer none honestly',
            },
            {
              q: 'State what breaks in each illegal fold: (a) folding due into member; (b) folding phone into member; (c) folding the CARES FK into caretaker.',
              solution: [
                'Sol. Split: one verdict per proposal.',
                'Take (a): BORROWS is M:N — a due column on member keeps one due while m1 holds two films with distinct dues: silent data loss.',
                'Now, (b): phone is multivalued — the column keeps one of Ana\u2019s two numbers: the same phantom, one row short.',
                'So, (c): CARES is 1:N with the FK ALREADY on the many side (hall) — moving hid into caretaker would store a SET of halls in one caretaker row: a non-atomic cell, the ch.1 anomaly.',
                'Hence all three fail the honesty test — only the 1:1 fold survives scrutiny.',
              ],
              answer: '(a) lost dues, (b) lost phones, (c) a hall-set in one cell — the 1:1 fold is the only legal move',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A designer reduces SCREENS as screening(id, fid, hid, hour) with a surrogate id key. Price the honest objection and the one scenario where the surrogate is defensible.',
              solution: [
                'Sol. Split: the surrogate hides a key the world already owns.',
                'Take the honest objection: (fid, hid, hour) IS the identity — the surrogate adds a column, an index, and lets duplicate triples sneak in under different ids.',
                'Now, the defensible scenario: if the club later adds volatile descriptive columns (the projectionist on duty, the print condition) and UPDATE-heavy access patterns, a short stable key can earn its keep — but the triple must STILL carry a uniqueness constraint.',
                'So, the surrogate is never a REPLACEMENT for the triple; at best it is a second, constrained index.',
                'Hence the verdict: the natural triple key ships first; a surrogate, if any, rides beside it under a UNIQUE constraint.',
              ],
              answer: 'the surrogate must never replace the triple — at best a UNIQUE-constrained passenger',
            },
            {
              q: 'Derive the reduced table count for a variant club that ALSO models REFERRAL (M:N on MEMBER) and SITS (ternary Member–Hall–Hour). Both reduce on the recipe — give both tables and the new route total.',
              solution: [
                'Sol. Split: run rule three on each new set.',
                'Take REFERRAL: M:N on MEMBER alone — referral(referrer, referred), 2 columns, the ordered pair as key.',
                'Now, SITS: ternary — sits(mid, hid, hour), 3 columns, the triple as key.',
                'So, the unfolded route grows: 10 + 2 = 12 tables, 31 + 2 + 3 = 36 columns.',
                'Hence the folded route: 11 tables / 35 columns — the recipe scales mechanically; every new set prices its own table and its own key.',
              ],
              answer: 'referral(2 cols) + sits(3 cols): unfolded 12/36, folded 11/35',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove: for a 1:N relationship R(A one, B many) WITHOUT descriptive attributes, the FK-on-N reduction is information-lossless; then show it FAILS if R carries descriptions, and give the correct reduction.',
              solution: [
                'Sol. Split: prove the bare case, then break it with a description.',
                'Take the bare case: each B instance touches exactly one A, so b.a_id reconstructs the pair set exactly — every association is (b, b.a_id): lossless.',
                'Now, add a description d to R: the pair (b, a) may repeat with DIFFERENT d values — b.a_id holds one a per b, and d has no home on b\u2019s row without colliding.',
                'So, the FK reduction silently caps each (b, a) association at one description: information loss.',
                'Hence the correct reduction: when a 1:N carries descriptions that can repeat per pair, R keeps its OWN table (b\u2019s key + a\u2019s key + d) — the recipe\u2019s rule nine is conditional, and knowing WHEN it applies is the craft the recipe card only sketches.',
              ],
              answer: 'bare 1:N: FK-on-N is lossless; with repeatable descriptions R keeps its own table — rule nine is conditional',
            },
            {
              q: 'The club\u2019s committee wants ONE schema that serves both the folded and the unfolded route by adding a view. Explain which route should be the stored base and what the view reconstructs, with the audit arithmetic both ways.',
              solution: [
                'Sol. Split: choose the base by independence, then price the view.',
                'Take the stored base: the UNFOLDED route — card keeps its own rows, so a member without a card yet is a clean absence, not a null.',
                'Now, the view: member_folded = member ⋈ card reconstructs the folded shape (member columns + card_no + issued) for readers who want the wide row.',
                'So, the audit arithmetic: stored 10 tables / 31 columns; the VIEW adds 0 stored columns — the fold\u2019s 9/30 economy exists only at query time, paid in one join.',
                'Hence the honest architecture: store independence, serve economy — the reverse stores the null-price of 4.3 into the base data, and no view can un-null it.',
              ],
              answer: 'store unfolded (10/31), serve the fold as a join view — independence at the base, economy at query time',
            },
          ],
        },
      ],
    },
  ],
}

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

/* ------------------------------------------------------------------ */
/* exercise-embedded solution figure builders                          */
/* ------------------------------------------------------------------ */
function db4CSolF1(): string {
  const p: string[] = []
  p.push(db4CRrect(30, 30, 240, 60, 6, c4C.panel, c4C.amber, 1.8))
  p.push(db4CTxt(150, 52, 'the box\u2019s key', 10, c4C.amber, 'middle', '700'))
  p.push(db4CTxt(150, 70, '(fid, hid, hour) — 3 columns', 10, c4C.mid, 'middle', '600'))
  p.push(db4CArrow(276, 60, 320, 60, c4C.teal, 2.2))
  p.push(db4CRrect(326, 30, 250, 60, 6, c4C.panel, c4C.teal, 2))
  p.push(db4CTxt(451, 50, 'screening_eval', 11, c4C.teal, 'middle', '700'))
  p.push(db4CTxt(451, 70, 'mid + fid + hid + hour = 4 columns', 10, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(300, 120, 'the member key concatenates onto the relationship\u2019s key — 1 + 3 = 4', 11, c4C.slate, 'middle', '700'))
  return db4CSvg(600, 140, 'The aggregation reduction: the boxed relationship key of three columns joined by an arrow to the four column screening_eval table', p)
}
function db4CSolF2(): string {
  const p: string[] = []
  p.push(db4CRrect(40, 30, 180, 120, 8, c4C.panel, c4C.teal, 2))
  p.push(db4CTxt(130, 54, 'the ternary', 11, c4C.teal, 'middle', '700'))
  p.push(db4CTxt(130, 76, '4 witnessed triples', 10, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(130, 94, 'every refusal carried', 10, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(130, 118, '3 columns, 1 table', 10.5, c4C.teal, 'middle', '700'))
  p.push(db4CRrect(260, 30, 180, 120, 8, c4C.panel, c4C.red, 2))
  p.push(db4CTxt(350, 54, 'the two binaries', 11, c4C.red, 'middle', '700'))
  p.push(db4CTxt(350, 76, '8 admitted', 10, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(350, 94, '4 phantoms believed', 10, c4C.red, 'middle', '700'))
  p.push(db4CTxt(350, 118, 'saved: 1 table, 3 columns', 10.5, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(240, 176, 'the trade: 3 columns bought 4 false beliefs — refused', 11, c4C.slate, 'middle', '700'))
  return db4CSvg(480, 196, 'The verdict board: the ternary keeping four witnessed triples against the binaries admitting eight with four red phantoms and the saved table price', p)
}
function db4CSolF3(): string {
  const p: string[] = []
  p.push(db4CRrect(40, 30, 240, 100, 8, c4C.panel, c4C.slate, 2))
  p.push(db4CTxt(160, 52, 'nullable city', 11, c4C.slate, 'middle', '700'))
  p.push(db4CTxt(160, 74, '1 null (Farid) + 3VL caveat', 10, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(160, 96, '0 extra tables, 0 extra joins', 10, c4C.mid, 'middle', '600'))
  p.push(db4CRrect(320, 30, 240, 100, 8, c4C.panel, c4C.teal, 2))
  p.push(db4CTxt(440, 52, 'decomposed', 11, c4C.teal, 'middle', '700'))
  p.push(db4CTxt(440, 74, '0 nulls — Farid simply has no row', 10, c4C.mid, 'middle', '600'))
  p.push(db4CTxt(440, 96, '+1 table, +1 join on EVERY city query', 10, c4C.red, 'middle', '600'))
  p.push(db4CTxt(300, 158, 'verdict: one unknown ≠ a schema-wide join tax — keep the nullable column', 11, c4C.amber, 'middle', '700'))
  p.push(db4CTxt(300, 178, 'decompose only when nulls DOMINATE the column', 10, c4C.mid, 'middle', '600'))
  return db4CSvg(600, 198, 'The null ledger: the nullable design with one null against the decomposed design with an extra table and permanent join, and the verdict keeping the nullable column', p)
}

export const chapter4: Chapter = {
  number: 4,
  slug: 'database-design-and-er-modeling',
  title: 'Database Design and E-R Modeling',
  summary: 'Draw before you build: this chapter plans the film-club database on paper first, the way a family sketches a garden before planting. The entity-relationship vocabulary gets priced with small scenes — entity sets like pages in a family album, the five attribute kinds like the fields on a club member card, relationship sets like friendship bracelets joining two wrists, the four mapping cardinalities read by the far-end rule, participation claimed only where a business witness can keep it, and the weak COMPANION machinery borrowing its (mid, name) identity like a guest tag pinned to a member badge. Then the reduction recipe runs mechanically — nine rule cards; the two route censuses computed from per-table primitives (10 tables / 31 columns unfolded, 9 / 30 folded — the fold saves exactly one table and one column); the union keys loan 3, screening 3, fee 4; the genre relocation loan 4→3 and film 3→4; the shipped-DDL reckoning reproducing fee and loan’s pair while upgrading screening. Finally the design issues are judged with instruments a five-year-old can trust: the own-facts test, the SITS phantom census (8 admitted − 4 witnessed = 4 phantoms), the aggregation box reducing to screening_eval’s 4 columns, the identity test separating COMPANION from CARD, the null’s ledger keeping Farid’s city nullable, and the seven-question design gate — every number recomputed by the engines, never transcribed.',
  status: 'complete',
  lessons: [
    lessonDb4A,
    lessonDb4B,
    lessonDb4C,
  ],
}
