import type { Lesson } from '../../../src/data/library/types'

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
      text: 'Chapter 3 ended with the club speaking SQL fluently — views declared, triggers priced, the injection hazard fenced. Yet something was always missing from those conversations: nowhere in the DDL did the club say what its data IS. The loan table quietly carries film as a varchar column, so the question "which halls screened Kantara?" has no honest path: the club knows films only as strings inside loans, knows halls only as strings inside screenings, and knows nothing at all about guests, phone numbers or caretakers. The gap is not a syntax gap — it is a design gap, and design happens before the first create table is typed.',
    },
    {
      kind: 'para',
      text: 'The industry answers that gap with a drawing. The entity-relationship model is a notation for sketching the club as it truly is — the things it remembers, the facts it carries, the ways those things connect — and then converting the sketch, rule by rule, into the relational tables of chapter 2. The drawing comes first because a wrong table is expensive to re-shape (rows already live in it, foreign keys already reference it) while a wrong drawing costs one eraser swipe. This chapter walks the club through the whole craft in three lessons: the vocabulary and the cardinality laws here, the reduction recipe in 4.2, and the honest tradeoffs — the design issues — in 4.3.',
    },
    { kind: 'heading', text: 'Entities, Entity Sets and the Things the Club Remembers' },
    {
      kind: 'para',
      text: 'An **entity** is a thing the club can distinguish from every other thing: member m1 (Ana) is an entity, the film Kantara is an entity, the hall Alpha is an entity. An **entity set** is the family of similar entities — MEMBER is the set of all six members, FILM the set of every film the club owns, HALL the set of rooms it may book. The notation draws each entity set as a rectangle and names it in capitals. Notice the deliberate plural: the rectangle never holds one thing; it holds the SET, and each row the table will eventually store is one instance of that set. This is the same set-versus-instance honesty chapter 1 taught on the instructor relation — the E-R model simply draws the schema where chapter 1 declared it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Entity and entity set',
      text: 'An entity is a distinguishable object the club represents; an entity set is the collection of entities of the same kind. In notation: a rectangle named MEMBER. In the relational world of ch.2, the entity set becomes a relation and each entity becomes one tuple — m1 through m6 are MEMBER\'s six instances.',
    },
    {
      kind: 'para',
      text: 'Why does the club deserve five entity sets rather than one wide table? Because the club\'s facts cluster: facts about members (name, city, joined year), facts about films (title, genre, minutes), facts about halls (name, seat count) are stable, while the connections between them — who borrowed what, which hall screened which film at which hour — change weekly. Separating the stable from the changing is the whole point of the drawing. When 4.2 reduces this sketch, each cluster will price out as its own table; the connections price out as the relationship tables.',
    },
    { kind: 'heading', text: 'Attributes: the Five Kinds of Fact' },
    {
      kind: 'para',
      text: 'Every oval hanging off a rectangle is an **attribute** — one kind of fact the club keeps about that entity set. The member Ana carries five kinds at once, and the notation marks each honestly. A **key attribute** is underlined: mid identifies a member uniquely, exactly as ch.2\'s identification craft insisted. A **simple attribute** holds one atomic value: name. A **composite attribute** is a fact with internal structure — address splits into street, city and pin — and the notation draws the parts as sub-ovals. A **multivalued attribute** may hold several values per entity: Ana has a landline and a mobile, so phone is drawn as a DOUBLE oval. A **derived attribute** is computed rather than stored: years_in_club is today\'s year minus joined_on, drawn with a DASHED oval to promise the reader it is never physically stored.',
    },
    { kind: 'figure', caption: 'The attribute census on MEMBER: a key oval (mid, underlined), a simple oval (name), a composite address splitting into street, city and pin, a double multivalued phone oval, and the dashed derived years_in_club. Five kinds of fact, one rectangle.', svg: db4AFig2() },
    {
      kind: 'para',
      text: 'The five-way census is not decoration — each kind prices a different reduction decision in 4.2. Simple attributes ride their entity\'s table as plain columns. Composite attributes flatten (address becomes street, city, pin columns). Multivalued attributes get their OWN table — member_phone(mid, phone) with the pair as key — because a column may hold one value, not two phones. Derived attributes store NOTHING: the engine computes years_in_club on demand, because storing a computed age invites the staleness anomalies ch.1\'s two-file roster already priced. The rule the club will carry forward: an attribute\'s kind in the drawing is its destiny in the tables.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The derived trap',
      text: 'Storing years_in_club as a column feels convenient until the club\'s anniversary passes: every stored age is now wrong by one, and nobody knows which rows were touched. Derived means computed — the dashed oval is a contract that the database stores the source (joined_on) and derives the rest. The same law kept ch.3\'s aggregate census honest: sum 510 and count 5 were computed live, never transcribed.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Chen, 1976',
      text: 'The entity-relationship model was proposed by Peter Pin-Shan Chen in "The Entity-Relationship Model — Toward a Unified View of Data", ACM Transactions on Database Systems 1(1), March 1976, pages 9–36. Chen\'s unification argument — that entities, relationships and attributes could carry the network, relational and entity-set views of data in one notation — is why every design course since opens with the rectangle-and-diamond drawing the club now holds.',
    },
    { kind: 'heading', text: 'Relationship Sets: What Entities Do Together' },
    {
      kind: 'para',
      text: 'Between the rectangles run the verbs. A **relationship set** is a family of associations among entities from two or more sets, drawn as a diamond and named in capitals — BORROWS, SETTLES, SCREENS, HOLDS, CARES. Each association is one pair (or tuple) of entities: (m1, Kantara) is one instance of BORROWS. A relationship may carry its own **descriptive attributes**: BORROWS remembers the due date, SETTLES remembers the amount and the paid_on date, SCREENS remembers the hour. The descriptive attribute belongs to the PAIR, not to either participant — the due date is a fact about m1-and-Kantara together, which is exactly why in the shipped loan table the key is the pair (mid, film).',
    },
    {
      kind: 'table',
      caption: 'The club\'s five relationship sets, priced with degree and descriptions.',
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
      text: 'Degree counts how many entity sets a relationship joins. BORROWS joins two — a **binary** relationship, and by far the most common shape. The club also considers a **ternary** relationship, SITS(Member, Hall, Hour), to record which member sat in which hall at which hour; the notation allows any degree, but 4.3 will price exactly when a ternary is worth its extra weight. Relationships can even join an entity set to ITSELF: a REFERRAL relationship on MEMBER has one leg where a member acts as referrer and one where a member is referred — the diamond is a loop, and the two legs get role names to stay distinguishable.',
    },
    { kind: 'figure', caption: 'The club\'s first E-R diagram: MEMBER, FILM and HALL rectangles; the BORROWS, SETTLES and SCREENS diamonds with their descriptive attributes; the M and N letters that 4.1\'s next sections will teach the reader to read.', svg: db4AFig1() },
    {
      kind: 'example',
      title: 'Read the shipped loan table as a relationship set',
      steps: [
        'Take the shipped declaration: loan (mid, film, genre, due) with primary key (mid, film) and a foreign key on mid — ch.3\'s three-decision table.',
        'Now, read the key: (mid, film) identifies the row — a member may borrow two films, so mid alone fails; the PAIR is the identity.',
        'So, the pair is exactly the shape of a relationship set\'s instance: BORROWS(Member, Film) with the descriptive attribute due riding the pair.',
        'Check the genre column against the drawing: genre is a fact about the FILM — Kantara is action whether or not anyone borrows it — so the honest drawing hangs genre off FILM as an attribute, not off BORROWS.',
        'Hence the drawing already repairs a real flaw: the shipped loan carries one column it should not, and 4.2\'s reduction will relocate genre to the film table (loan loses a column, film gains one).',
      ],
      answer: 'loan is the BORROWS relationship reduced by hand; the drawing explains the pair key and exposes the misplaced genre column.',
    },
    { kind: 'heading', text: 'Mapping Cardinalities: the Four Shapes' },
    {
      kind: 'para',
      text: 'A diamond with a letter M on one leg and N on the other is making a precise claim, and the claim is called the **mapping cardinality**. For a binary relationship there are exactly four shapes. **One-to-one (1:1)**: HOLDS pairs each member with exactly one photo card and each card with exactly one member — both legs carry arrows. **One-to-many (1:N)**: CARES joins caretakers to halls, one caretaker tending several halls. **Many-to-one (N:1)**: the same fact read from the other end — many halls served by one caretaker; the mirror, not a new shape. **Many-to-many (M:N)**: BORROWS, where a member may hold several films out and a film may be out with several members across the season.',
    },
    { kind: 'figure', caption: 'The four cardinality shapes priced on the club: HOLDS at 1:1, CARES at 1:N, its N:1 mirror SERVED, and BORROWS at M:N. Read the letter at the far end of each leg.', svg: db4AFig3() },
    {
      kind: 'para',
      text: 'The reading rule keeps exams honest: the letter at the FAR end of a leg counts how many of THAT entity one instance of the near entity may touch. In CARES read from the caretaker side, the far end says N — one caretaker touches N halls. In the same diamond read from the hall side, the far end says 1 — one hall is touched by 1 caretaker. Every shape is therefore its own mirror, and exam questions that ask "what is the cardinality of CARES?" are really asking "from which side?" — the club\'s answer names both legs.',
    },
    {
      kind: 'derivation',
      title: 'Why M:N can never fold into a participant table',
      statement: 'BORROWS is M:N with the descriptive attribute due. Could the club attach due directly to MEMBER or to FILM and skip the loan table?',
      steps: [
        { label: 'Attempt the member-side fold', explanation: 'adding due to member would allow one due per member — but m1 holds Kantara and Sahib with different dues; the column silently keeps only one.' },
        { label: 'Attempt the film-side fold', explanation: 'adding due to film fails symmetrically: Kantara is out with m1, m3 and m6 at once, each with its own due.' },
        { label: 'Count what the fold loses', explanation: 'either fold stores 1 value where the club holds k — a lossy census that ch.1\'s duplicate-address anomaly already taught the club to refuse.' },
        { label: 'Read the pair as the key', explanation: 'because both sides are "many", the identity must span BOTH participants: (mid, film) — precisely the shipped loan key.' },
      ],
      result: 'an M:N relationship with a descriptive attribute must be its own table keyed by the participant pair; no fold exists',
    },
    {
      kind: 'para',
      text: 'This derivation is the chapter\'s first honest law, and it is worth restating in one line: cardinality is not decoration on the diamond — it decides where keys live. A 1:1 may fold either way, a 1:N folds its foreign key into the many side, and an M:N keeps a table of its own. Lesson 4.2 turns these three sentences into the reduction recipe; the derivation above is the recipe\'s proof of the hardest case.',
    },
    { kind: 'heading', text: 'Participation: Who Must Show Up' },
    {
      kind: 'para',
      text: 'Cardinality answers "how many"; participation answers "must they at all". An entity set\'s participation in a relationship is **total** when EVERY instance must appear in at least one association — the notation draws a double line — and **partial** when some may sit out. The club\'s business rules price each edge honestly. FILM participates TOTALLY in SCREENS (double line): the club owns no film it never schedules, so every film appears in some screening. MEMBER participates PARTIALLY in BORROWS (single line): m6 joined, pays fees, and has never taken a film out.',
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
      text: 'A double line is a promise the DATA must keep forever. If the club declares FILM total in SCREENS and later accepts a donated film nobody schedules, the design lies. Declare total only where the club\'s own business rule enforces it — and when the enforcement must be machine-checked, 4.2 will show which constraint (not-null, foreign key) carries the promise into the schema.',
    },
    { kind: 'heading', text: 'Weak Entity Sets: Identification Borrowed' },
    {
      kind: 'para',
      text: 'Some things the club remembers have no identity of their own. A companion — the guest a member brings to a screening — is one of them: two different members may each bring a guest named Ria, so "Ria" alone identifies nothing. The notation calls COMPANION a **weak entity set** and draws it as a DOUBLE rectangle. A weak set has a **discriminator** (also called the partial key) — companion\'s name — drawn with a dashed underline, and its full identification is the owner\'s key plus the discriminator: (mid, name). The diamond that does the identifying, BRINGS, is the **identifying relationship**, drawn as a DOUBLE diamond, and the weak set\'s participation in it is always TOTAL — a companion cannot exist without a member to belong to.',
    },
    { kind: 'figure', caption: 'The weak entity COMPANION: double rectangle, double identifying diamond BRINGS, the dashed discriminator name, and the owner key mid cascading into the identification (mid, name).', svg: db4AFig5() },
    {
      kind: 'para',
      text: 'The weak-set machinery is the E-R answer to a question ch.2 solved with composite keys: the identification craft said a weak tuple is identified by borrowing the owner\'s key. The drawing makes the borrowing visible and keeps the club honest about it — when 4.2 reduces COMPANION, the table companion(mid, name) with primary key (mid, name) is not a choice but a consequence. Strong entity sets that COULD have their own ids are a different case: the club could invent companion_id, but the honest model says identification by owner is what a companion IS — 4.3 returns to that choice as a design issue.',
    },
    { kind: 'heading', text: 'Reading the Diagram Aloud: the Club Walks Its Own Drawing' },
    {
      kind: 'para',
      text: 'A diagram the team cannot read aloud is a diagram nobody can audit, and the E-R notation rewards a fixed reading order. The club\'s examiner — or the GATE paper — hands over a drawing and asks what it CLAIMS; the claim lives in four places: the rectangles name the sets, the ovals name the facts, the diamonds name the associations, and the line decorations name the obligations. Reading in that order turns the drawing into sentences, and the sentences are what get graded. The club practices the walk on its own five-diamond sketch until the reading is mechanical.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'name every rectangle and count the entity sets — MEMBER, FILM, HALL, CARETAKER strong, COMPANION weak: five sets, four strong;',
        'for each rectangle, read the ovals left to right and classify each attribute into the five-kind census — mid key, name simple, address composite, phone multivalued, years_in_club derived;',
        'name every diamond and its degree — BORROWS binary, SCREENS binary, SETTLES binary, HOLDS binary, CARES binary; any ternary or recursive diamond gets read last, slowly;',
        'read the descriptive attributes ON the diamonds — due on BORROWS, amount and paid_on on SETTLES, hour on SCREENS — and note they belong to the pair, not the participants;',
        'read the letters on every leg with the far-end rule and name each shape: HOLDS 1:1, CARES 1:N from the caretaker side, BORROWS M:N;',
        'read every line\'s weight: double line means total participation, single line means partial — and cite the business witness for each verdict, the way m6\'s empty loan row prices MEMBER partial in BORROWS;',
        'find the weak machinery: double rectangle, double diamond, dashed discriminator — COMPANION identified by (mid, name) through BRINGS;',
        'close by restating the design in one sentence — the club remembers members, films, halls and caretakers; members borrow and settle, films screen in halls, every member holds a card, every hall has a tender.',
      ],
    },
    {
      kind: 'example',
      title: 'Walk the BORROWS diamond end to end and say what the drawing claims',
      steps: [
        'Take the first leg: MEMBER\'s edge into BORROWS carries the letter M — one member touches many associations.',
        'Now, the second leg: FILM\'s edge carries N — one film also touches many associations: the shape is M:N.',
        'So, the descriptive oval: due hangs on the diamond itself — the due date belongs to the PAIR (m1, Kantara), matching the shipped loan key (mid, film).',
        'Check the line weights: both edges single — the club prices BORROWS partial on both sides (m6 borrowed nothing; some films sit unborrowed).',
        'Hence the spoken claim: "a member may borrow many films over time and a film may be out with many members; each borrowing carries its own due date, and neither side is obliged to participate."',
      ],
      answer: 'BORROWS reads as a partial M:N pair-key association carrying due — exactly the shipped loan table\'s contract, restated as prose.',
    },
    {
      kind: 'para',
      text: 'The walk pays off beyond exams: it is the design review. When the club\'s committee meets to change the schema, the drawing is read aloud in this order and every sentence is challenged against a business witness — "must EVERY member hold a card? yes, the club prints one per member" — and a challenged sentence either survives with a witness or gets re-drawn. Chapter 5\'s normalization will audit the reduced tables the same way, but the drawing is where the club\'s honesty is cheapest to fix. A design flaw caught at the whiteboard costs one eraser; caught after the loan table carries six months of rows, it costs a migration.',
    },
    {
      kind: 'para',
      text: 'One more reading habit closes 4.1: the discriminator\'s uniqueness scope. The dashed underline on COMPANION\'s name does NOT promise name is unique across the club — two members may each bring a guest called Ria. The promise is narrower and precise: name is unique WITHIN one owner\'s companions, so (mid, name) pins exactly one guest. Every composite identifier carries this two-scope honesty — the member\'s mid is unique club-wide, the companion\'s name only owner-wide — and saying which scope an attribute is unique in is part of reading, not just drawing. The same scoping discipline returns in chapter 5 when functional dependencies make it algebra.',
    },
    { kind: 'heading', text: 'The Club\'s E-R Census and the Exam Ground' },
    {
      kind: 'para',
      text: 'Assembled, the drawing the club now holds is worth counting. Four entity sets carry attributes of their own: MEMBER, FILM, HALL and CARETAKER are strong sets; COMPANION is the one weak set. Five relationship sets connect them: HOLDS (1:1), CARES (1:N), BORROWS (M:N), SETTLES (M:N) and SCREENS (M:N) — plus the ternary SITS and the recursive REFERRAL the club considered for exercises. Each edge carries a participation verdict priced on the club\'s real witnesses, and each attribute carries its kind. The census is the contract 4.2 will reduce and 4.3 will interrogate; nothing in it is decoration.',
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
      text: 'GATE\'s CSE syllabus section 9 (Databases) names the ER-model as its own line, and UGC-NET\'s Computer Science unit 4 opens "Data modeling: entity-relationship diagram" — this lesson is that line\'s ground floor. University papers ask the shape-reading questions (name the four cardinalities; define total participation; when is an entity set weak?) exactly as the exercises below price them. The 4.1 census is the vocabulary every later DBMS question assumes.',
    },
    {
      kind: 'para',
      text: 'How the examiners ask is worth one careful paragraph, because the question forms are as stable as the syllabus line itself. The reading questions hand over a drawing and ask for the letters — the far-end rule answers them. The definition questions ask for the vocabulary in one line — entity set versus entity, discriminator versus key, total versus partial — and the club\'s terms block above is the one-line answer sheet. The conversion questions show a small world (a library, a clinic, a hostel) and ask for the diagram: the club\'s own five-set sketch is the pattern to copy — stable facts into rectangles, shared events into diamonds, borrowed identity into double outlines. The trap questions fold or unfold on purpose: they declare a "one-to-many BORROWS" and ask what breaks — the pair-key derivation above is the trap\'s disarmament.',
    },
    {
      kind: 'para',
      text: 'One habit the exam rewards and the club keeps: naming the WITNESS with every verdict. An answer that says "MEMBER participates partially in BORROWS" earns half the marks; "MEMBER participates partially in BORROWS — m6 has borrowed nothing" earns all of them, because the witness proves the claim was read from the data rather than recited. Every participation verdict in this lesson carries its witness, every cardinality its club instance, and every attribute kind its example. The same habit will price 4.2\'s reduction table and 4.3\'s phantom census — the exam-gap lane\'s standing law that no number ships without its computation applies to the reader\'s answers too.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Entity set', def: 'the family of similar distinguishable things the club remembers; drawn as a rectangle (MEMBER, FILM, HALL).' },
        { term: 'Multivalued attribute', def: 'a fact that may hold several values per entity (phone); drawn as a double oval and reduced in 4.2 to its own table.' },
        { term: 'Derived attribute', def: 'a computed fact (years_in_club from joined_on); drawn dashed and stored nowhere.' },
        { term: 'Mapping cardinality', def: 'the 1:1, 1:N, N:1 or M:N claim a relationship makes; read from the letter at the far end of each leg.' },
        { term: 'Total participation', def: 'every instance of the entity set appears in at least one association; drawn as a double line.' },
        { term: 'Weak entity set', def: 'a set with no key of its own (COMPANION); identified by the owner\'s key plus a discriminator, drawn with double outlines.' },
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
          explain: 'the rectangle names the entity set — MEMBER stands for all six members; one instance becomes one tuple only after 4.2\'s reduction. A diamond is the relationship, an oval the attribute, and the table is a later stage, not the drawing.',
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
          explain: 'a multivalued attribute is a double oval. Dashed means derived (computed), a rectangle is an entity set, a diamond a relationship, and the underline marks the KEY — phone identifies nobody.',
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
          explain: 'the fold derivation: any single column on member keeps only one due while the club holds several — the M:N pair-key law. The wrong options are engineering folklore: varchar width, FK rules and privacy have nothing to do with it.',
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
          explain: '"every instance must appear" is total participation — the double line. Dashed ovals are derived attributes, the M/N letters are cardinality not obligation, and double rectangles mark weak entity sets, not promises.',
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
          explain: 'the weak identification: owner key mid + discriminator name, the notation\'s double outlines promising the borrowed identity. An invented id would make COMPANION strong — 4.3 prices that choice honestly.',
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
                'Take HALL: a hall that never hosts a screening earns the club nothing — the business refuses dark halls, so every hall appears in SCREENS: total.',
                'Now, CARETAKER: the club may hire a caretaker in advance of any assignment — a caretaker with zero halls is legitimate this week: partial.',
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
                'Now, "Audience" is never screened — the SCREENS totality breaks (a shelf film contradicts the double line).',
                'So, check BORROWS: an unborrowed film was ALREADY legal — the club priced FILM partial in BORROWS, no break there.',
                'Hence the repair: the club either schedules the film (the claim survives) or re-draws FILM as partial in SCREENS — a double line is a claim the data must keep, not a wish.',
              ],
              answer: 'the SCREENS totality breaks; BORROWS was already partial — schedule the film or honestly re-draw the edge',
            },
            {
              q: 'Derive the reduced key and column count of SCREENS(Film, Hall) with the descriptive hour, and explain why the key spans three columns.',
              figures: [{ caption: 'The ternary SITS diamond reduced to (mid, hid, hour): three participant keys form the key; the same arithmetic prices SCREENS at (fid, hid, hour).', svg: db4ASol3() }],
              solution: [
                'Sol. Split: the relationship is M:N with a descriptive attribute.',
                'Take the participants: FILM keyed by fid, HALL keyed by hid.',
                'Now, both sides are many — one film in many halls, one hall with many films — so neither key alone identifies an association.',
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
                'So, CARD is strong: HOLDS is an ordinary 1:1 relationship between two strong sets, and the club may even key card rows by card_no alone.',
                'Hence the proposal fails the test — COMPANION (no identity beyond the owner) is the club\'s one honest weak set; CARD must not borrow weakness it does not have.',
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
                'Now, the two binaries: MEMBER–HALL and HALL–Hour edges hold pairs only; a triple must be RECONSTRUCTED from two pairs.',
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
                'Hence reduction 2: because nothing descriptive exists, nothing is lost if the pairs are RECONSTRUCTED elsewhere — but no fold into A or B exists either (A cannot hold its B-set as one value); the pair set must live in SOME table, so the own-table remains the only faithful reduction, and the "fold" the notation allows here is dropping the table only when the pair set is derivable from OTHER declared constraints.',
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

