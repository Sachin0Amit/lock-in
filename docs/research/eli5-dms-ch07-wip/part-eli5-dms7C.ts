
/* ==================================================================
 * Database Management Systems — chapter 7 "Query Processing and
 * Optimization", lesson 7.3 "The Optimizer’s Transformation Rules"
 * (EXAM-GAP LANE RUN 64, job 555249 — SEAT C, wave 2 retry).
 *
 * The chapter arc closes here. Lesson 7.1 priced every operator.
 * Lesson 7.2 priced the join. This lesson names the piece that
 * ASSEMBLES the plan: the query optimizer. It rewrites the algebra
 * with equivalence rules, prices the rewritten plans with the 7.1/7.2
 * cost formulas, and keeps the cheapest.
 *
 * Every number below is recomputed by the seat-C engine
 * docs/research/dbms-ch07-wip/v-db7C.ts (65 numeric checks + section K
 * part audits) from the pinned census: fee 10,000 rows / 79 pages on
 * 32-B records clustered on slip; member 400 rows / 4 pages on 36-B
 * records in mid order; page 4096 B with 4072 usable; buffer pool
 * M = 64 pages; the amount histogram 27 bars of 370 with 380 at 0;
 * amount > 200 selects 6 × 370 = 2,220 rows (selectivity 0.222); the
 * city census Pune 120 / Delhi 110 / Nashik 90 / Mumbai 80.
 *
 * The four priced plans of the spine query
 * pi_mname(sigma_amount>200(fee join member)):
 *   P0 join-first materialized 87 + 158 = 245 (pipelined 87);
 *   P1 selection pushdown, pipelined tuple-wise 79 + 2,220×4 = 8,959
 *      (4.47x over the unpushed 40,079 — a rule is not a discount);
 *   P2 the amount tree path 9 index reads + 2,220 fetches = 2,229,
 *      priced and REJECTED (the 79-read scan wins);
 *   P3 projection pushdown materialized 87 + 120 = 207 (the tax cut
 *      158 → 120 at 24-B rows, 169/page, 60 pages).
 * The Pune variant: sigma_mcity='Pune' keeps 120 of 400 (0.3); the
 * mcity tree (203 entries/leaf, 2 leaves, Pune on 1 leaf) costs
 * 2 + 1 + 120 = 123 reads, so the optimizer keeps the 4-page scan.
 * The estimate law: n1×n2/max(V1,V2) = 10,000×400/400 = 10,000 —
 * exact on the uniform census. Plan space: 6 left-deep orders and
 * 12 join trees for 3 relations (3! × Catalan(2)). Historical anchor:
 * Selinger et al. 1979, System R. Quiz key pinned [0, 3, 2, 4, 0].
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e query-processing ground is
 * absorbed, not copied (provenance: cs-db-sks7e-ch9-10,
 * cs-db-gate-s9, cs-db-ch07-ground).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c7C = {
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
const f7C = 'ui-sans-serif, system-ui, sans-serif'
const r7C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db7C SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db7CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c7C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c7C.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r7C(x)}" y="${r7C(y)}" font-family="${f7C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db7CFill = (
  x: number, y: number, s: string,
  size = 12.5, anchor = 'middle', weight = '700',
): string =>
  `<text x="${r7C(x)}" y="${r7C(y)}" font-family="${f7C}" font-size="${size}" fill="${c7C.white}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db7CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c7C.ink, w = 2, dash = '',
): string =>
  `<line x1="${r7C(x1)}" y1="${r7C(y1)}" x2="${r7C(x2)}" y2="${r7C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db7CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r7C(x)}" y="${r7C(y)}" width="${r7C(w)}" height="${r7C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db7CCircle = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${r7C(cx)}" cy="${r7C(cy)}" r="${r}" fill="${fill}" stroke="${c7C.slate}" stroke-width="1.5"/>`

const db7CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* a small plan-tree node: white box with a label */
const db7CNode = (x: number, y: number, w: number, h: number, s: string, stroke = c7C.slate): string[] => [
  db7CRect(x, y, w, h, c7C.white, stroke, 1.5),
  db7CTxt(x + w / 2, y + h / 2 + 4.5, s, 12, c7C.ink, 'middle', '600'),
]

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — selection pushdown: the plan tree before and after */
const db7CFig1 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(430, 26, 'PUSHDOWN: THE SAME ANSWER, A SMALLER JOIN', 14, c7C.slate, 'middle', '700'))
  /* left panel — before */
  p.push(db7CRect(30, 66, 380, 400, c7C.panel, c7C.sep, 1.5))
  p.push(db7CTxt(220, 58, 'BEFORE — join first, filter later', 12.5, c7C.mid, 'middle', '700'))
  p.push(...db7CNode(160, 90, 120, 40, 'π mname'))
  p.push(...db7CNode(160, 170, 120, 40, 'σ amount > 200'))
  p.push(...db7CNode(190, 250, 60, 40, '⋈'))
  p.push(...db7CNode(120, 340, 90, 40, 'fee'))
  p.push(...db7CNode(230, 340, 90, 40, 'member'))
  p.push(db7CLine(220, 130, 220, 170, c7C.slate, 2))
  p.push(db7CLine(220, 210, 220, 250, c7C.slate, 2))
  p.push(db7CLine(220, 290, 165, 340, c7C.slate, 2))
  p.push(db7CLine(220, 290, 275, 340, c7C.slate, 2))
  p.push(db7CTxt(220, 440, 'the join reads all 10,000 fee rows', 11.5, c7C.red, 'middle', '700'))
  p.push(db7CTxt(220, 456, 'then throws 7,780 of them away', 11.5, c7C.red, 'middle', '600'))
  /* arrow between panels */
  p.push(db7CTxt(440, 275, '→', 20, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(440, 300, 'rule iii', 11, c7C.mid, 'middle', '600'))
  /* right panel — after */
  p.push(db7CRect(470, 66, 380, 400, c7C.panel, c7C.sep, 1.5))
  p.push(db7CTxt(660, 58, 'AFTER — the filter rides its own scan', 12.5, c7C.teal, 'middle', '700'))
  p.push(...db7CNode(600, 90, 120, 40, 'π mname'))
  p.push(...db7CNode(630, 170, 60, 40, '⋈'))
  p.push(...db7CNode(540, 260, 120, 40, 'σ amount > 200'))
  p.push(...db7CNode(510, 350, 90, 40, 'fee'))
  p.push(...db7CNode(720, 350, 90, 40, 'member'))
  p.push(db7CLine(660, 130, 660, 170, c7C.slate, 2))
  p.push(db7CLine(660, 210, 600, 260, c7C.slate, 2))
  p.push(db7CLine(660, 210, 765, 350, c7C.slate, 2))
  p.push(db7CLine(600, 300, 555, 350, c7C.slate, 2))
  p.push(db7CTxt(555, 440, '2,220 rows reach the join', 11.5, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(765, 440, '400 rows, as always', 11.5, c7C.mid, 'middle', '600'))
  /* bottom strip */
  p.push(db7CTxt(430, 505, 'the selection cites only fee’s own columns, so it may slide down the tree to sit on the fee scan', 12, c7C.ink, 'middle', '600'))
  p.push(db7CTxt(430, 528, 'same answer either way — the prices are for this lesson’s ladder', 11.5, c7C.mid, 'middle', '600'))
  return db7CSvg(860, 552, 'Selection pushdown before and after: on the left the filter sits above the join, which reads all ten thousand fee rows; on the right the filter sits directly on the fee scan, so only 2,220 rows reach the join', p)
}

/* Fig 2 — the six left-deep orders (the plan space) */
const db7CFig2 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(430, 26, 'THE SIX LEFT-DEEP ORDERS FOR THREE RELATIONS', 14, c7C.slate, 'middle', '700'))
  const orders: Array<[string, string, string]> = [
    ['fee', 'member', 'film'],
    ['fee', 'film', 'member'],
    ['member', 'fee', 'film'],
    ['member', 'film', 'fee'],
    ['film', 'fee', 'member'],
    ['film', 'member', 'fee'],
  ]
  const colX = [160, 430, 700]
  const leafCol: Record<string, string> = { fee: c7C.teal, member: c7C.violet, film: c7C.blue }
  for (let i = 0; i < 6; i++) {
    const [a, b, c] = orders[i]
    const cx = colX[i % 3]
    const y0 = i < 3 ? 100 : 320
    /* root join, inner join, three leaves */
    p.push(db7CCircle(cx, y0, 17, c7C.white))
    p.push(db7CTxt(cx, y0 + 4.5, '⋈', 13.5, c7C.ink, 'middle', '700'))
    p.push(db7CCircle(cx - 38, y0 + 55, 15, c7C.white))
    p.push(db7CTxt(cx - 38, y0 + 59, '⋈', 12.5, c7C.ink, 'middle', '700'))
    p.push(db7CCircle(cx + 55, y0, 13, c7C.panel))
    p.push(db7CCircle(cx - 68, y0 + 105, 13, c7C.panel))
    p.push(db7CCircle(cx - 10, y0 + 105, 13, c7C.panel))
    /* edges trimmed at the circle rims so they never run under a node glyph */
    p.push(db7CLine(cx - 11.4, y0 + 16.5, cx - 27.8, y0 + 40.2, c7C.slate, 1.5))
    p.push(db7CLine(cx + 20, y0, cx + 39, y0, c7C.slate, 1.5))
    p.push(db7CLine(cx - 47.3, y0 + 70.4, cx - 59.8, y0 + 91.3, c7C.slate, 1.5))
    p.push(db7CLine(cx - 29.2, y0 + 70.7, cx - 17.8, y0 + 91.0, c7C.slate, 1.5))
    p.push(db7CTxt(cx + 55, y0 + 30, c, 11, leafCol[c], 'middle', '700'))
    p.push(db7CTxt(cx - 68, y0 + 133, a, 11, leafCol[a], 'middle', '700'))
    p.push(db7CTxt(cx - 10, y0 + 133, b, 11, leafCol[b], 'middle', '700'))
    p.push(db7CTxt(cx, y0 + 165, `order ${i + 1}: ${a}, then ${b}, then ${c}`, 11.5, c7C.slate, 'middle', '600'))
  }
  p.push(db7CTxt(430, 508, '3 × 2 × 1 = 6 orders · each order carries 2 parenthesis shapes → 12 join trees in all', 12.5, c7C.ink, 'middle', '700'))
  return db7CSvg(860, 528, 'Six small left-deep join trees over fee, member and film: any of the three tables may join first, then either of the two remaining, then the last — three times two times one equals six', p)
}

/* Fig 3 — the price ladder: 87 floor, then 207 / 245 / 2,229 / 8,959 */
const db7CFig3 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(430, 26, 'THE PRICE LADDER: FIVE PRICES, ONE FLOOR', 14, c7C.slate, 'middle', '700'))
  const rows: Array<[string, number, string, string, string]> = [
    // label, price, color, value text, note
    ['P0 pipelined', 87, c7C.teal, '87', 'pipelining erases the tax'],
    ['P3 projection pushdown', 207, c7C.blue, '207', 'cheapest materialized plan'],
    ['P0 materialized', 245, c7C.slate, '245', '87 + the 158 tax'],
    ['P2 tree path', 2229, c7C.amber, '2,229', 'priced and rejected — the 79 scan wins'],
    ['P1 pushdown + tuple-wise', 8959, c7C.red, '8,959', 'a rule is not a discount'],
  ]
  const x0 = 250
  const barH = 44
  for (let i = 0; i < rows.length; i++) {
    const [label, price, col, value, note] = rows[i]
    const y = 62 + i * 62
    const w = Math.round(Math.sqrt(price) * 5.6)
    p.push(db7CTxt(x0 - 12, y + barH / 2 + 4, label, 11.5, c7C.ink, 'end', '600'))
    p.push(db7CRect(x0, y, w, barH, col, c7C.slate, 1.5))
    if (w >= 120) {
      p.push(db7CFill(x0 + w - 14, y + barH / 2 + 4.5, value, 12.5, 'end', '700'))
    } else {
      p.push(db7CTxt(x0 + w + 10, y + barH / 2 + 4, value, 12.5, col, 'start', '700'))
    }
    if (i === 4) {
      p.push(db7CTxt(x0, y + barH + 16, note, 11.5, col, 'start', '600'))
    } else if (w >= 120) {
      p.push(db7CTxt(x0 + w + 12, y + barH / 2 + 4, note, 11.5, col, 'start', '600'))
    } else {
      p.push(db7CTxt(x0 + w + 52, y + barH / 2 + 4, note, 11.5, col, 'start', '600'))
    }
  }
  p.push(db7CTxt(430, 392, 'bar length on a square-root scale so the 87 floor stays visible · prices in page reads', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(430, 416, 'the spine query π_mname(σ_amount>200(fee ⋈ member)) — every price recomputed in this lesson', 11.5, c7C.mid, 'middle', '600'))
  return db7CSvg(860, 440, 'The price ladder for the spine query: 87 pipelined, 207 projection pushdown, 245 materialized, 2,229 rejected tree path, and 8,959 for the pushed but tuple-wise plan', p)
}

/* Fig 4 — the amount histogram: 27 bars × 370, the > 200 bars shaded */
const db7CFig4 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(430, 26, 'THE AMOUNT HISTOGRAM: 27 BARS, 370 SLIPS EACH', 14, c7C.slate, 'middle', '700'))
  const x0 = 70
  const stride = 27.5
  const barW = 26
  const baseY = 360
  for (let i = 0; i < 27; i++) {
    const v = i * 10
    const count = v === 0 ? 380 : 370
    const h = (count / 380) * 250
    const x = x0 + i * stride
    const shade = v > 200
    p.push(db7CRect(x, baseY - h, barW, h, shade ? c7C.teal : c7C.panel, c7C.slate, 1.5))
  }
  p.push(db7CLine(58, baseY + 0.75, 824, baseY + 0.75, c7C.slate, 2))
  for (const i of [0, 5, 10, 15, 20, 25]) {
    const x = x0 + i * stride + barW / 2
    p.push(db7CLine(x, baseY + 2, x, baseY + 8, c7C.slate, 1.5))
    p.push(db7CTxt(x, baseY + 24, String(i * 10), 11, c7C.mid, 'middle', '600'))
  }
  /* the > 200 cut line and its labels */
  const cutX = x0 + 21 * stride - 0.75
  p.push(db7CLine(cutX, 96, cutX, baseY, c7C.sep, 1.5, '5 4'))
  p.push(db7CTxt(cutX - 10, 92, 'the > 200 cut', 11.5, c7C.ink, 'end', '700'))
  p.push(db7CTxt(x0 + 21 * stride + 3 * stride - barW / 2 + 13, 96, '6 bars × 370 = 2,220 slips', 12, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(x0 + 21 * stride + 3 * stride - barW / 2 + 13, 114, 'selectivity 2,220 / 10,000 = 0.222', 11.5, c7C.teal, 'middle', '600'))
  p.push(db7CTxt(x0 + 13, 100, '380 at 0', 11.5, c7C.ink, 'middle', '700'))
  p.push(db7CTxt(441, 404, 'amount on a slip', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(441, 432, 'the uniform census: 26 bars × 370, plus one 380-bar at zero = 10,000 fee rows', 12.5, c7C.ink, 'middle', '700'))
  return db7CSvg(860, 452, 'The amount histogram: 27 bars of 370 slips each with 380 at zero, the six bars above 200 shaded teal totalling 2,220 slips, a selectivity of 0.222', p)
}

/* ==================================================================
 * solution figures (exactly 3 — one per selected exercise solution)
 * ================================================================== */

/* S1 — the fully pushed plan tree for the Pune + amount query */
const db7CS1 = (): string => {
  const p: string[] = []
  p.push(...db7CNode(160, 26, 120, 38, 'π mname'))
  p.push(...db7CNode(190, 94, 60, 38, '⋈'))
  p.push(...db7CNode(60, 168, 110, 38, 'σ amount > 200', c7C.teal))
  p.push(...db7CNode(270, 168, 110, 38, 'σ mcity = Pune', c7C.teal))
  p.push(...db7CNode(80, 240, 70, 34, 'fee'))
  p.push(...db7CNode(290, 240, 70, 34, 'member'))
  p.push(db7CLine(220, 64, 220, 94, c7C.slate, 2))
  p.push(db7CLine(220, 132, 115, 168, c7C.slate, 2))
  p.push(db7CLine(220, 132, 325, 168, c7C.slate, 2))
  p.push(db7CLine(115, 206, 115, 240, c7C.slate, 2))
  p.push(db7CLine(325, 206, 325, 240, c7C.slate, 2))
  p.push(db7CTxt(115, 292, '2,220 rows survive', 11, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(325, 292, '120 of 400 rows', 11, c7C.violet, 'middle', '700'))
  return db7CSvg(440, 306, 'The fully pushed plan tree: the projection on top, the join below it, and one selection sitting on each table — the amount filter on fee and the Pune filter on member', p)
}

/* S2 — the Pune decision: the scan against the tree path */
const db7CS2 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(220, 24, 'PUNE: TREE PATH 123 VS SCAN 4', 12.5, c7C.slate, 'middle', '700'))
  p.push(db7CTxt(112, 54, 'the scan', 12, c7C.teal, 'middle', '700'))
  for (let i = 0; i < 4; i++) {
    p.push(db7CRect(40, 64 + i * 30, 145, 24, c7C.panel, c7C.slate, 1.5))
    p.push(db7CTxt(112, 80 + i * 30, 'member page ' + (i + 1), 11, c7C.ink, 'middle', '600'))
  }
  p.push(db7CTxt(112, 208, '4 reads — the winner', 12.5, c7C.teal, 'middle', '700'))
  p.push(db7CLine(225, 44, 225, 224, c7C.sep, 1.5, '5 4'))
  p.push(db7CCircle(300, 68, 15, c7C.white))
  p.push(db7CTxt(300, 72, 'root', 11, c7C.ink, 'middle', '700'))
  p.push(db7CLine(300, 83, 300, 120, c7C.slate, 2))
  p.push(db7CCircle(300, 135, 15, c7C.panel))
  p.push(db7CTxt(300, 139, 'leaf', 11, c7C.ink, 'middle', '700'))
  p.push(db7CTxt(322, 72, 'descend: 2 reads', 11, c7C.amber, 'start', '600'))
  p.push(db7CTxt(322, 139, 'Pune: 1 leaf', 11, c7C.amber, 'start', '600'))
  p.push(db7CTxt(300, 178, '120 row fetches', 11.5, c7C.amber, 'middle', '700'))
  p.push(db7CTxt(300, 208, '123 reads — rejected', 12.5, c7C.amber, 'middle', '700'))
  p.push(db7CLine(225, 44, 225, 224, c7C.sep, 1.5, '5 4'))
  p.push(db7CTxt(220, 244, 'pushdown cut the rows to 120 — the pages never fell', 11.5, c7C.ink, 'middle', '600'))
  return db7CSvg(440, 258, 'The Pune decision side by side: the four member pages cost 4 reads as a scan, while the tree path costs 2 reads to descend, 1 leaf, and 120 scattered row fetches — 123 in all', p)
}

/* S3 — two selectivity bars read straight off the census */
const db7CS3 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(220, 24, 'TWO SELECTIVITIES, ONE CENSUS', 12.5, c7C.slate, 'middle', '700'))
  p.push(db7CTxt(220, 54, 'fee: 2,220 of 10,000 slips are over 200', 12, c7C.ink, 'middle', '600'))
  p.push(db7CRect(40, 66, 360, 40, c7C.panel, c7C.slate, 1.5))
  p.push(db7CRect(40, 66, 80, 40, c7C.teal, c7C.slate, 1.5))
  p.push(db7CTxt(40, 126, '0', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(120, 126, '0.222', 11.5, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(400, 126, '1', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(220, 158, 'member: 120 of 400 rows live in Pune', 12, c7C.ink, 'middle', '600'))
  p.push(db7CRect(40, 170, 360, 40, c7C.panel, c7C.slate, 1.5))
  p.push(db7CRect(40, 170, 108, 40, c7C.violet, c7C.slate, 1.5))
  p.push(db7CTxt(40, 230, '0', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(148, 230, '0.3', 11.5, c7C.violet, 'middle', '700'))
  p.push(db7CTxt(400, 230, '1', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(220, 262, 'kept rows ÷ all rows — read from the census, not from a scan', 11.5, c7C.mid, 'middle', '600'))
  return db7CSvg(440, 276, 'Two selectivity bars: 2,220 of 10,000 fee slips shade to 0.222, and 120 of 400 member rows shade to 0.3 — both counted from the census before any plan is priced', p)
}

/* ==================================================================
 * lessonDb7C — assembled below; sections are appended above the export
 * ================================================================== */
const lessonDb7C: Lesson = {
  id: 'db-optimizer-transform-rules',
  number: '7.3',
  title: 'The Optimizer’s Transformation Rules',
  concepts: ['query plan', 'equivalence rules', 'selection pushdown', 'projection pushdown', 'cost-based optimization', 'selectivity estimate'],
  objectives: [
    'count the plans hiding behind a query: left-deep orders and full join trees for any small number of tables',
    'apply the six equivalence rules — especially selection pushdown and projection pushdown — without changing the answer',
    'price the four candidate plans of the chapter’s spine query and explain every difference between them',
    'decide when an index beats a scan, using selectivity, table size and clustering — not hope',
    'predict answer sizes with the estimate law and say honestly when that prediction is exact',
  ],
  prerequisites: ['db-join-algorithms-compared', 'db-operator-cost-census'],
  sources: ['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ch07-ground'],
  blocks: [
    { kind: 'para', text: 'Try a tiny game. You have three errands: the library, the bakery, and the post box. The errands are the same three every day. But the ORDER you walk them in changes everything. One order criss-crosses the town twice. One order loops the whole map once. Same errands, same bags home — a very different morning. That little game is the whole lesson. A database question can be answered many ways too. The ways differ only in order and in packing. But the time they take can differ by hundreds.' },
    { kind: 'para', text: 'Here is a secret about your morning. The smart part happens at home, before you step out. You pick the order of the three errands. You go. The club’s counter works the same way. Lesson 7.1 priced every single operator: a scan, a tree lookup, a sort. Lesson 7.2 priced the big join five different ways. Now the last piece of the chapter walks in: the piece that decides HOW to answer. It is not the librarian. It is not you. It is a quiet part of the DBMS called the **query optimizer** — the planner that tries answers in advance and keeps the cheapest. This lesson opens its toolbox.' },
    { kind: 'heading', text: 'Who Chooses the Plan?' },
    { kind: 'para', text: 'Every question the counter asks is really two questions. The first is WHAT the answer is. The second — quietly, always — is HOW to get it. Think of baking a cake. The flour and sugar are one thing. The recipe is another. A **query plan** (the recipe the DBMS actually follows) fixes the how: which table is read first, which algorithm joins what, and which access path each step uses. Here is the chapter’s spine query, the one this lesson prices to the last page read:' },
    { kind: 'para', text: 'It asks for **the name of every member whose season fees exceed 200**. In algebra the counter’s words become $\\pi_{mname}(\\sigma_{amount>200}(fee \\Join member))$. Read it from the inside out. Take the fee table. Join on the member table. Keep only the rows with amount over 200. Then keep only the name column. That is one plan. It is not the only plan. It may not even be a good plan.' },
    { kind: 'callout', tone: 'definition', title: 'Query plan and equivalence', text: 'A **query plan** is said to be a chosen sequence of physical operators — an order for the joins, an algorithm for each operator, and an access path for every input — that computes the result of one relational-algebra expression. In five-year-old words: a plan is your recipe for building the Lego castle. The same castle can be built in many orders. One order makes you cross the room a hundred times. Another keeps every brick near your hand. Same castle — very different tired legs. Two plans are **equivalent** if they return the same answer for every possible state of the database. Equivalent plans are two recipes for the same castle.' },
    { kind: 'para', text: 'The optimizer plays the whole game in three moves. Think of shopping with one coin in your pocket. **Enumerate**: list the shops worth a visit — cleverly, never all of them. **Price**: cost each candidate with the very formulas you met in 7.1 and 7.2. Page reads. Nothing fancier. **Pick**: keep the cheapest. That is the entire trade. The rest of this lesson plays the three moves slowly, on the spine query, with the archive’s own numbers.' },
    { kind: 'para', text: 'One picture first. A plan is a **tree** — a picture like a family tree stood on its head: the tables sit at the leaves, operators sit at the internal nodes, and data flows upward to the root. For the spine query the leaves are fee and member. A join node ⋈ sits above them. A selection σ sits above the join. A projection π sits at the top. The tree shape is not sacred. The rules of the next sections slide its pieces around. The prices tell the optimizer which arrangement to keep.' },
    { kind: 'figure', caption: 'Selection pushdown, the optimizer’s favourite move. Left: the filter sits above the join. The join reads all 10,000 fee rows and throws 7,780 away. Right: the same filter slid down onto the fee scan. Only 2,220 rows ever reach the join. The answer is identical. The work is not.', svg: db7CFig1() },
    { kind: 'heading', text: 'How Many Plans Are There?' },
    { kind: 'para', text: 'Before the optimizer can pick a winner, it should know how big the game is. Start with three tables — say the counter joins fee, member and film. Count the simplest plans first. Picture a staircase. You climb it one step at a time, and every step is a plain table. A **left-deep plan** is a join tree like that: every join’s right side is one plain table, so the tree leans left. Why do optimizers love these? Because one left side stays open in memory while the right side streams in, table after table. Left-deep plans are the cheap ones to run.' },
    { kind: 'para', text: 'How many left-deep plans for three tables? Count the choices. Any of the 3 tables may join first. Then 2 remain for the second spot. Then 1 is forced. So $3 \\times 2 \\times 1 = 6$ orders — three factorial, written $3!$. Figure 2 draws all six staircases. The engine below your feet lists them: fee-member-film, fee-film-member, member-fee-film, member-film-fee, film-fee-member, film-member-fee. Six little staircases, six honest plans.' },
    { kind: 'example', title: 'Enumerate the six left-deep orders — then break the staircase', steps: [
      'Sol. Set up: a left-deep order is just the table names in a row, read left to right.',
      'Take the first join: 3 choices. The second: 2. The last: 1. Multiply: $3 \\times 2 \\times 1 = 6$.',
      'Now, write them out: fee-member-film, fee-film-member, member-fee-film, member-film-fee, film-fee-member, film-member-fee.',
      'Check one: (fee ⋈ member) ⋈ film — every right side is a bare table, so it leans left. Good.',
      'So, six left-deep plans. But parentheses can nest the other way too: fee ⋈ (member ⋈ film) is NOT left-deep. Its root’s right side is itself a join.',
      'Hence the fuller count: 6 orders × 2 shapes for three leaves. The two shapes are the two ways to place one pair of parentheses. That makes 12 join trees in all.',
    ], answer: '6 left-deep orders, 12 join trees total for 3 relations' },
    { kind: 'para', text: 'That factor of 2 has a name worth keeping. Where does it come from? Two little joins can tuck into brackets two ways. The ways to parenthesize $n - 1$ joins over $n$ leaves are the **Catalan numbers**: for 3 leaves, Catalan(2) $= 2$; for 4 leaves, Catalan(3) $= 5$. The engine re-multiplies the whole ladder: 3 tables give $6 \\times 2 = 12$ trees; 4 tables give $24 \\times 5 = 120$; 5 tables give $120 \\times 14 = 1{,}680$.' },
    { kind: 'para', text: 'Feel the growth. Five tables: 1,680 plans. Ten tables: $10! \\times \\text{Catalan}(9)$. The engine computes 17,643,225,600 of them. Seventeen billion plans for one question. No machine prices seventeen billion anything — not this year, not ever. So the optimizer searches SMARTLY. It prunes to left-deep shapes. It builds big plans only from already-priced small ones. It lets the prices kill bad branches early. That trick — due, as you will see, to System R — is why real optimizers finish at all.' },
    { kind: 'figure', caption: 'The plan space for three relations: the six left-deep staircases. Any table may join first. Then either of the two remaining joins next. Then the last one — $3 \\times 2 \\times 1 = 6$. Each order also carries 2 parenthesis shapes, making 12 join trees in all.', svg: db7CFig2() },
    { kind: 'callout', tone: 'insight', title: 'The plan space explodes, the search does not', text: 'The counts grow like cookies from one cutter: orders multiply by factorial, shapes by Catalan. Twelve plans at three tables become seventeen billion at ten. An optimizer that tried everything would still be pricing when the counter closed for the decade. So the craft called **cost-based optimization** — price plans, keep the cheapest — is the art of NEVER listing most of the space. Price the little plans first. Throw away the branches they already lose. That is the whole secret.' },
    { kind: 'heading', text: 'The Equivalence Rules' },
    { kind: 'para', text: 'How can one plan become another without cheating? You can tidy your room in many orders — toys first, then books, or books first, then toys — and the room ends up tidy either way. Plans have that trick too. It has a name: **equivalence rules**, the legal moves. Each rule is a tiny theorem. It says two algebra shapes always give the same answer, for any data. The optimizer rewrites expressions with these moves, and every rewrite is a new candidate plan to price. Here is the working set, each rule with one archive instance to hold it down. Read the Greek letters as machines: σ filters rows, π keeps columns, ⋈ joins tables.' },
    { kind: 'para', text: 'Each rule sounds tiny. Together they are the search’s engine. Every plan the optimizer will ever price is the original algebra rearranged by these six moves. Nothing more. Nothing else. So the moves deserve a slow read. Take them one at a time, with a club instance beside each. Watch the same three letters keep returning: σ for sieves, π for narrow rows, ⋈ for pairing tables.' },
    { kind: 'list', marker: 'roman', items: [
      'Cascade: $\\sigma_{c1 \\wedge c2}(E) = \\sigma_{c1}(\\sigma_{c2}(E))$ — one filter with two conditions splits into two small filters. The archive’s "amount over 200 and slip below 5000" becomes two sieves, one after the other.',
      'Selections commute: $\\sigma_{c1}(\\sigma_{c2}(E)) = \\sigma_{c2}(\\sigma_{c1}(E))$ — sieving by amount then by slip is the same as slip then amount. Sieves do not care about order. Socks and shoes DO care: socks then shoes is not shoes then socks. Order matters there. It never matters for sieves.',
      'Selection pushdown: $\\sigma_{c}(E_1 \\Join E_2) = \\sigma_{c}(E_1) \\Join E_2$ when $c$ names only $E_1$’s own columns — THE workhorse. A filter that mentions only fee may slide down onto fee.',
      'The split pushdown: $\\sigma_{c1 \\wedge c2}(E_1 \\Join E_2) = \\sigma_{c1}(E_1) \\Join \\sigma_{c2}(E_2)$ — each side of a join keeps the condition it can carry alone. Pune’s filter rides member. The amount filter rides fee.',
      'Projection pushdown: $\\pi_{L}(E_1 \\Join E_2) = \\pi_{L}(\\pi_{L \\cup keys}(E_1) \\Join \\pi_{L \\cup keys}(E_2))$ — carry only the columns the answer needs, plus the join keys that hold the pairs together. Narrow rows mean narrow intermediates.',
      'Join commutativity and associativity: $E_1 \\Join E_2 = E_2 \\Join E_1$ and $(E_1 \\Join E_2) \\Join E_3 = E_1 \\Join (E_2 \\Join E_3)$ — the join order is negotiable. That is exactly what the six orders of the last section were counting.',
    ] },
    { kind: 'para', text: 'Rule iii is the one the chapter has been waiting for. The spine query’s filter mentions amount — a fee column, not a member column. So the selection may slide all the way down the tree and sit directly on the fee scan. That single slide turns "join 10,000 rows, then throw away 7,780" into "throw away 7,780 first, then join 2,220". Filter early. Join less. Figure 1 drew the slide. The price ladder below pays for it.' },
    { kind: 'equation', latex: '\\sigma_{amount>200}(fee \\Join member) \\;\\equiv\\; \\sigma_{amount>200}(fee) \\Join member', note: 'rule iii on the spine query: the filter cites only fee’s columns, so it may move below the join. Equivalence — the answer never changes, for any data.' },
    { kind: 'callout', tone: 'warn', title: 'A rule is not a discount', text: 'Here is the trap this lesson exists to disarm. An equivalence rule is free to APPLY. But the plan it produces must still be PRICED. Sliding a filter down does not always pay. The pushed plan may pair the small input with an expensive algorithm. Then it loses to a plan the rule never touched. And an index is not a discount either: 7.2’s census showed the amount tree path costing 2,229 reads against the scan’s 79. Rules rewrite. Prices decide. Never skip the second step.' },
    { kind: 'para', text: 'With the toolbox on the table, the optimizer can now generate honest candidates for the spine query. It writes four of them — four plans the archive can actually run. Then it prices each one with the 7.1/7.2 formulas. Watch every price land. Nothing below is hand-waved. Each sum is recomputed by the engine.' },
    { kind: 'heading', text: 'Four Plans, Four Prices' },
    { kind: 'para', text: 'Plan **P0** is the naive one — the algebra read literally. Join first. Filter later. Print names at the top. Which join algorithm? The pool-aware block nested loop from 7.2, fee leading: read fee in 62-page chunks, and hold all of member in the pool. The price was already computed: $79 + \\lceil 79/62 \\rceil \\times 4 = 79 + 2 \\times 4 = 87$ page reads.' },
    { kind: 'para', text: 'Now the storage question. What happens to the join’s 10,000 output rows while the filter waits above them? Think of moving house. Every box goes out to the garden, then all the way back in. If the plan MATERIALIZES the intermediate — writes it to disk, reads it back — the tax from 7.1 applies. The derivation walks it, page by page.' },
    { kind: 'derivation', title: 'Pricing plan P0 end to end', statement: 'The join-first plan must move its 10,000-row intermediate through the disk before the filter and projection above it can run. Every term below is a census number.', steps: [
      { label: 'Price the join', formula: '79 + \\lceil 79/62 \\rceil \\times 4 = 79 + 2 \\times 4 = 87', explanation: 'The pool-aware block nested loop with fee as outer: scan fee’s 79 pages, then 2 chunks × member’s 4 pages. This is 7.2’s winner, kept honest.' },
      { label: 'Weigh the intermediate', formula: '\\lceil 10{,}000 \\times 32 / 4072 \\rceil = \\lceil 78.59 \\rceil = 79 \\text{ pages}', explanation: 'The join emits 10,000 rows. The census prices the intermediate at the fee record’s 32-byte width. Ceilings only — partial rows buy whole pages, as 6.1 taught.' },
      { label: 'Charge the tax', formula: '79 + 79 = 158', explanation: 'Write the intermediate (79), read it back (79). That is 7.1’s materialization tax, unchanged.' },
      { label: 'Add the bill', formula: '87 + 158 = 245', explanation: 'Join cost plus tax. Plan P0, priced in page reads.' },
    ], result: '$P0 = 87 + 158 = 245$ I/Os — join first, materialized' },
    { kind: 'para', text: 'One change erases most of that bill. Pass the plates hand to hand, and nobody sets them on the table first. That is **pipelining**. If the filter consumes each join row the instant the join produces it, tuples flow up the tree like water in a pipe — never parked on disk. The tax is 0. The same tree now costs 87 reads. Remember that trick; P3 will buy it back another way. But note what pipelining does NOT do. It does not stop the join from reading all 10,000 fee rows in the first place. The waste is still being joined. A smarter arrangement would never join it at all.' },
    { kind: 'para', text: 'Plan **P1** applies rule iii. The selection rides the fee scan. All 79 fee pages still get read — the qualifying rows live sprinkled through every page, about 28 survivors per page. But only 2,220 rows come OUT of the scan. Then the join runs pipelined, tuple-wise from 7.2, and probes member for each survivor: $79 + 2{,}220 \\times 4 = 8{,}959$ reads. Now compare it fairly with its own unpushed twin, the tuple-wise plan from 7.2 at $79 + 10{,}000 \\times 4 = 40{,}079$: the pushdown saved 31,120 probes — a $4.47\\times$ win. The rule worked. Against its own baseline.' },
    { kind: 'para', text: 'But look up the ladder, not sideways. 8,959 is far WORSE than plain pipelined P0 at 87. Pushdown shrank the row count. The tuple-wise algorithm threw away the pool. The rule was never at fault — the join algorithm was. This is the warn-callout’s warning, now with numbers: a rule is not a discount. Every rewrite must land in a plan whose ALGORITHM is also chosen well.' },
    { kind: 'para', text: 'Plan **P2** is the ch.6 temptation, now wearing an optimizer’s hat: filter fee through a B+ tree on amount instead of a scan. The census prices the walk. Descend: 2 reads. Then $\\lceil 2{,}220/339 \\rceil = 7$ leaves of range entries — 9 index reads in all. But the tree on amount is unclustered. The 2,220 matching rows live scattered across fee’s 79 pages, and the plan must fetch each one — 2,220 more reads. Total: $9 + 2{,}220 = 2{,}229$.' },
    { kind: 'para', text: 'The optimizer does what ch.6’s librarian should have done. It PRICES the tree path. It sees 2,229 against the scan’s 79 — twenty-eight times worse, 17,832 ms against 11.24 ms in wall clock — and throws P2 away. The trap from chapter 6 is now a built-in instinct. An index is not automatically faster. The pricing is how the machine knows. Plan P2 never reaches the ladder as a candidate. It reaches it as a rejected line.' },
    { kind: 'para', text: 'Plan **P3** applies rule v, projection pushdown. The answer needs only three columns: the 4-byte mid to drive the join, the 4-byte amount for the filter, and the 16-byte name to print. Carry just those, and the intermediate’s row shrinks to 24 bytes: $4 + 16 + 4 = 24$. Lighter school bags fit more of them in the same locker. The page arithmetic follows: $\\lfloor 4072/24 \\rfloor = 169$ rows per page, so the 10,000-row intermediate now parks in $\\lceil 10{,}000/169 \\rceil = 60$ pages, and the tax falls from 158 to $2 \\times 60 = 120$ I/Os. Total: $87 + 120 = 207$.' },
    { kind: 'figure', caption: 'The price ladder for the spine query. The pipelined floor sits at 87 reads. Among the materialized plans, P3’s projection pushdown wins at 207. P0’s materialization tax lifts it to 245. The rejected tree path prices 2,229. And the pushed-but-tuple-wise P1 shows what an unpriced algorithm choice costs: 8,959.', svg: db7CFig3() },
    { kind: 'table', caption: 'The four priced plans of the spine query. Every number is recomputed by the engine.', head: ['plan', 'rule it applies', 'algorithm and access path', 'price (reads)', 'verdict'], rows: [
      ['P0 join-first', 'none — the algebra as written', 'block nested loop (fee outer), materialized', '245', 'the tax is the story'],
      ['P0 pipelined', 'none, plus pipelining', 'block nested loop, tuples stream up', '87', 'the pipelined floor'],
      ['P1 pushdown', 'iii — selection pushdown', 'filtered fee scan + tuple-wise probes', '8,959', 'right rule, wrong algorithm'],
      ['P2 tree path', 'iii, via the amount B+ tree', '9 index reads + 2,220 scattered fetches', '2,229', 'priced and REJECTED'],
      ['P3 projection pushdown', 'v — projection pushdown', 'block nested loop, 24-B rows materialized', '207', 'best materialized plan'],
    ] },
    { kind: 'para', text: 'Read Figure 3’s ladder as a lesson, not a scoreboard. 87 is the floor — pipelining erasing the tax. 207 is the best fully materialized plan. The 38-read gap from 245 is exactly the projection pushdown’s tax cut. 8,959 teaches that rules need good algorithms underneath them. 2,229 teaches that indexes need pricing on top of them. Four plans, four different morals, all from one small query.' },
    { kind: 'heading', text: 'Pushdown Saves Rows; Paths Save Pages' },
    { kind: 'para', text: 'One more variant — and it will sharpen the sharpest idea in this lesson. The counter now asks a different question: **the names of the members who live in Pune**. In algebra: $\\pi_{mname}(\\sigma_{mcity=Pune}(member))$. No join at all this time. Just one filter on the little member table. Pushdown obviously applies: the filter cites member’s own column, so it slides onto the table. The question is what it slides ONTO. The 4-page scan, or the mcity B+ tree?' },
    { kind: 'para', text: 'Price the tree first. The archive’s mcity index carries 20-byte entries, so one leaf holds $\\lfloor 4072/20 \\rfloor = 203$ entries, and the roster’s 400 rows fill $\\lceil 400/203 \\rceil = 2$ leaves. Pune’s 120 entries fit on one leaf. Walking the tree costs 2 reads to descend, plus 1 more to sweep the leaf where Pune lives — 3 index reads. Then the truth about scattered rows: the 120 Pune members live across member’s 4 pages, one fetch each. That is $3 + 120 = 123$ reads in total.' },
    { kind: 'example', title: 'Price the Pune tree against the scan — and keep the scan', steps: [
      'Sol. Set up: two candidate access paths for the same tiny filter. Price both.',
      'Take the tree path: descend 2 reads. Pune’s 120 entries sit on 1 of the 2 leaves, so 1 more. Then 120 row fetches, because the index is unclustered. Sum: $2 + 1 + 120 = 123$ reads.',
      'Now, the scan: member is 400 rows on 4 pages — the whole table in one sweep. Price: 4 reads.',
      'Check the selectivity anyway, for the record: 120 of 400 members live in Pune — $120/400 = 0.3$ of the roster.',
      'So, the optimizer compares 123 against 4 and keeps the 4-page scan. The tree loses by thirty times.',
      'Hence the moral: pushdown cut the ROWS to 120, but no PAGES. The access path still had to touch the data row by row. On a 4-page table, reading all of it is the cheapest plan there is.',
    ], answer: 'tree path 123 reads vs scan 4 reads — the optimizer keeps the scan' },
    { kind: 'para', text: 'Put the two pushdown stories side by side and the rule of thumb writes itself. On fee, pushdown cut rows from 10,000 to 2,220. But every page still held survivors, so the scan price never moved: 79. On member, pushdown cut rows to 120, and the tree path COULD skip pages in the index. But the fetches it bought back cost more than the 4-page scan saves. **Selection pushdown always cuts rows. It cuts pages only when an access path can skip pages — and then only if the pages it skips outweigh the fetches it adds.** That whole sentence is the optimizer’s decision. Only the pricing makes it.' },
    { kind: 'callout', tone: 'warn', title: 'Small tables eat indexes', text: 'The member table is 4 pages. Any B+ tree on it is at most as tall as its own overhead: 2 reads to descend, then the fetches. When the whole table fits in a handful of pages, the scan is already the best way in. The optimizer knows it. The Pune pricing is exactly this comparison, made in reads. On GATE papers the tell is table size. If the table fits in one or two pages, answer "scan" before you answer "index". Save the index enthusiasm for the 1,575-page federation archive.' },
    { kind: 'heading', text: 'The Optimizer’s Recipe' },
    { kind: 'para', text: 'Stand back and watch what the machine actually did. You now own every piece of it. First it **enumerated** — wrote down candidate plans: the literal tree, the pushed trees, the flipped join orders, the tree-path variant. It never wrote all of them. Twelve here, billions in real work. It wrote the ones its search believed promising. Then it **priced** each candidate with the only two formula families this chapter owns: the operator census of 7.1 and the join algorithms of 7.2. Then it **picked** the minimum. Enumerate. Price. Pick. Three verbs, one optimizer.' },
    { kind: 'para', text: 'Even the join order inside P0 is negotiable, and the pricing settles it. Fee leading costs $79 + \\lceil 79/62 \\rceil \\times 4 = 87$. Member leading costs $4 + \\lceil 4/62 \\rceil \\times 79 = 83$ — member’s 4 pages fit in one 62-page chunk, the outer-fits special case worth $M + N$. Same answer, 4 reads cheaper, so the optimizer flips the order and member leads. Small numbers here. At the federation’s scale the same flip was worth hundreds of reads.' },
    { kind: 'para', text: 'How does the search avoid the seventeen-billion trap? Build the tall tower from your best small towers. The search builds plans **bottom-up** the same way: price every one-table plan, then every two-table join built from the already-priced winners, then three-table joins from those. A five-table join is priced from the best four-table pieces. Never from scratch. This is **dynamic programming** — big answers built from the best little answers. It trusts one assumption: the best big plan is built from the best small plans. It can rarely be fooled. And with the statistics of the next section feeding the prices, it is right enough to run the world’s databases.' },
    { kind: 'callout', tone: 'historical', title: 'Selinger, 1979: the paper that taught machines to shop', text: 'In 1979, Patricia Selinger and her colleagues at IBM’s San Jose laboratory published "Access Path Selection in a Relational Database Management System". Those were the design notes of **System R** — the research prototype that turned relational databases from demos into products. The paper’s idea is this lesson in miniature. Treat query optimization as a SEARCH over plans. Price each plan from table statistics and access-path formulas. Choose the best bottom-up, by dynamic programming over join orders. Selinger’s team also named the estimate machinery: selectivities stored with the data, consulted before any plan is priced. Every optimizer you will ever meet — from commercial engines to the one imagined in this chapter — is Selinger’s shopping list with forty years of upgrades.' },
    { kind: 'heading', text: 'The Statistics That Feed the Prices' },
    { kind: 'para', text: 'Notice something quiet but enormous in the ladder. Several prices DEPEND on how many rows survive. P1’s 8,959 needs "2,220 survivors". P2’s rejection needs "2,220 fetches". The join-order prices need "10,000 output rows". Where does the optimizer get those numbers BEFORE running anything? You would not open every cookie tin to count the cookies. You read the labels on the tins. The DBMS does the same. It keeps **statistics** — small summaries stored beside the data. The archive’s summary for amount is a **histogram**: 27 bars, one per value 0, 10, 20 up to 260, each bar holding 370 slips — except the 0 bar, which holds 380.' },
    { kind: 'para', text: 'A histogram is a friendly thing. The data’s values get sorted into buckets. One count sits in each bucket. No rows are stored at all — just the counts. The archive’s version is nearly the simplest histogram there is: one bar per value, because the club’s slips land on multiples of 10 from 0 to 260. Figure 4 draws all 27 bars. Six of them sit above the 200 line. Those six are about to price this lesson’s biggest plans.' },
    { kind: 'figure', caption: 'The archive’s amount histogram: 27 bars of 370 slips each, with 380 at zero — one bar per multiple of 10 from 0 to 260. The filter amount > 200 shades exactly 6 bars. That is the estimate 6 × 370 = 2,220 slips, a selectivity of 0.222, read before any plan is run.', svg: db7CFig4() },
    { kind: 'para', text: 'The selection estimate is now almost embarrassing in its simplicity. "Amount > 200" shades the bars at 210, 220, 230, 240, 250, 260 — six of them. Six bars × 370 slips = 2,220. Divide by the archive’s 10,000 rows and you have the **selectivity** — the fraction of rows the filter keeps. Here it is 0.222. No rows were read. No plans were run. The optimizer counted BARS.' },
    { kind: 'derivation', title: 'The estimate laws, on the archive’s own statistics', statement: 'Two small laws turn statistics into row counts. For a selection, the kept fraction times the table size. For a join on column a, divide the product of the sizes by the more selective column’s distinct-count.', steps: [
      { label: 'Estimate the selection', formula: '0.222 \\times 10{,}000 = 2{,}220', explanation: 'The histogram shades 6 of 27 bars; each bar holds 370 slips. The estimate equals the truth here, because the census really is 370 per bar.' },
      { label: 'Read the column census', formula: 'V(fee, mid) = 400, \\quad V(member, mid) = 400', explanation: 'V counts distinct values. Every member holds slips, so fee’s mid spans all 400 members — and member has 400 rows of course.' },
      { label: 'Apply the join law', formula: '\\frac{T(fee) \\times T(member)}{\\max(V(fee, mid), V(member, mid))} = \\frac{10{,}000 \\times 400}{400} = 10{,}000', explanation: 'Divide by the LARGER distinct-count — the more selective column wins the division. One number in, one estimate out.' },
      { label: 'Grade the estimate', formula: '10{,}000 \\text{ predicted vs } 10{,}000 \\text{ true}', explanation: 'Exact — because every member holds exactly 25 slips. The census is uniform. The law is uniform. The two agree perfectly.' },
    ], result: '$T(\\sigma) = 2{,}220$ and $T(fee \\Join member) = 10{,}000$ — the estimates that priced the ladder' },
    { kind: 'para', text: 'And honesty demands the last word. That perfection was LUCK — good luck, built into the archive. The join law divides by a distinct-count and assumes the values pair up evenly. Here they truly do: every member holds exactly 25 slips, so 400 × 25 = 10,000 exactly. Real data is not so polite. The city census itself is lopsided — Pune 120, Mumbai 80, a quiet 1.5-to-1 skew. And the amount histogram carries its 380-bar at zero. When data skews, uniform formulas lie. That is precisely why histograms exist: count bars, not averages, and the estimate survives the skew.' },
    { kind: 'para', text: 'One last honesty about prices themselves. The optimizer’s numbers are ESTIMATES of page reads. CPU time, luck, and the buffer pool’s goodwill are all rounded away. That is fine, and here is why. The optimizer does not need the true price. It needs the RANKING. 87 against 8,959 is not a close call — a 100-fold estimation error cannot flip it. Estimates steer. The census arithmetic decides. The ranking holds.' },
    { kind: 'heading', text: 'The Honest Close' },
    { kind: 'para', text: 'The chapter’s arc closes where the counter’s questions live. The DBMS answers fast because it answers by PLAN. Rules rewrite the question into cheaper shapes. Statistics guess the sizes. Formulas price the candidates. The minimum wins. Nothing in that sentence is magic. Every piece is small. The ladder you priced — 87, 207, 245, 2,229, 8,959 — is five arithmetic exercises wearing a trench coat.' },
    { kind: 'para', text: 'And the exam asks this lesson in exactly three voices. "What does this plan cost?" — walk the census: 87 plus the tax, or 79 plus the fetches. "Which rewrite applies here, and what does it buy?" — name the rule, then PRICE what it buys. "How many join orders are there for n tables?" — n! left-deep, n! × Catalan(n−1) in all. Three questions. Three sections of this lesson. All answered by the same small census. The exercises below run each voice at exam depth.' },
    { kind: 'callout', tone: 'exam', title: 'The lesson’s exam surface', text: 'GATE CSE loves this material. It turns three formulas into five-mark decisions. Given two or four plan costs? Pick the minimum and SAY why — the census answers. Given an algebra tree? Name the equivalence rule that rewrites it and the cost effect — the pushdowns answer. Given n relations? Count left-deep orders or full trees — the factorial and Catalan answers. UGC-NET and university papers ask the same three in gentler words. One habit to carry into every such question: never compare a pushed plan with an unpriced algorithm under it. Price the whole plan, then compare.' },
    { kind: 'para', text: 'So the club’s counter keeps asking, and the machine keeps answering. But now you know what happens in the quiet half-second before the first page moves. A small search over priced plans, run on statistics, won by arithmetic. The counter never sees it. You will never un-see it. That is the optimizer’s transformation rules, whole.' },
    { kind: 'formula', name: 'Selection estimate', latex: 'T(\\sigma_c(R)) = \\mathrm{sel}(c) \\cdot T(R)', note: 'sel(c) comes from the histogram: shaded bars over all bars. Here 0.222 × 10,000 = 2,220' },
    { kind: 'formula', name: 'Join size estimate', latex: 'T(R \\Join S) = \\frac{T(R) \\cdot T(S)}{\\max(V(R,a),\\, V(S,a))}', note: 'divide by the larger distinct-count on the join column; exact here at 10,000 × 400 / 400' },
    { kind: 'formula', name: 'Materialization tax', latex: '2 \\cdot \\left\\lceil \\frac{T \\cdot w}{U} \\right\\rceil', note: 'write + read a T-row intermediate of width w bytes: 158 I/Os at 32 B; 120 at the projected 24 B' },
    { kind: 'formula', name: 'Pool block nested loop', latex: 'B_o + \\left\\lceil \\frac{B_o}{M-2} \\right\\rceil \\times B_i', note: 'the 87 and 83 of the join-order question; the outer-fits case M + N = 83' },
    { kind: 'formula', name: 'Plan space size', latex: 'n! \\cdot C_{n-1}', note: 'left-deep orders times Catalan shapes: 6 × 2 = 12 trees at three tables, 17,643,225,600 at ten' },
    { kind: 'terms', items: [
      { term: 'query plan', def: 'the exact recipe the DBMS runs — join order, algorithm per operator, access path per input. One candidate among many equivalent recipes.' },
      { term: 'equivalence rules', def: 'the legal rewrites of relational algebra — cascade, commute, pushdowns, join re-ordering. They change a plan’s shape without ever changing its answer.' },
      { term: 'selection pushdown', def: 'sliding a filter below a join, onto the table whose columns it cites. 10,000 rows to join becomes 2,220 — the workhorse of rule iii.' },
      { term: 'projection pushdown', def: 'carrying only the columns the answer needs, plus the join keys. Intermediates narrow: the 32-B row becomes 24 B and the tax drops 158 to 120 I/Os.' },
      { term: 'materialization tax', def: 'the write-then-read price of parking an intermediate on disk — 2 × 79 = 158 I/Os here. Pipelining erases it by consuming tuples as they stream.' },
      { term: 'cost-based optimization', def: 'Selinger’s recipe. Enumerate a pruned set of plans. Price each with the operator and join cost formulas. Keep the minimum.' },
      { term: 'selectivity estimate', def: 'the predicted fraction of rows a filter keeps — 0.222 for amount > 200, 0.3 for Pune — read from statistics before any plan runs.' },
    ] },
    { kind: 'quiz', items: [
      {
        q: 'The optimizer wants to shrink the spine query’s join before pricing anything else. Which rewrite comes first, and why that one?',
        options: [
          'Selection pushdown — the filter cites only fee’s columns, so rule iii slides it onto the fee scan. The join meets 2,220 rows instead of 10,000',
          'Projection pushdown, because removing the ftitle and paid-on columns makes the fee scan itself cheaper to run',
          'Flipping the join to member leading, because the 83-read order beats the 87-read order on every query',
          'Building a B+ tree on amount so the filter can jump straight to the qualifying rows',
          'Materializing the join output first, so the filter above it reads a tidy sorted file',
        ],
        answer: 0,
        explain: 'Rule iii applies whenever the condition names one input’s own columns. It attacks the join’s biggest input first — the row count. Option 2 narrows the ROWS’ WIDTH (that is P3’s 24-byte move, worth 38 I/Os). It does not narrow the count reaching the join. Option 3 is a real but small win (4 reads); it does not shrink the join input. Option 4 is P2, priced at 2,229 and rejected because the tree is unclustered. Option 5 is the naive P0, whose 158-I/O tax the ladder exists to beat.',
      },
      {
        q: 'A query joins fee, member and film. How large is the plan space the optimizer must search smartly rather than exhaustively?',
        options: [
          '3 plans — one per choice of the first table, since the rest is forced',
          '6 plans — the left-deep orders are the whole space',
          '9 plans — three orders times three algorithms',
          '6 left-deep orders and 12 join trees in all — 3! orders times the 2 Catalan(2) parenthesis shapes',
          '12 left-deep orders and 6 trees, because associativity doubles the orders',
        ],
        answer: 3,
        explain: 'Left-deep plans are permutations: 3 × 2 × 1 = 6. Full trees multiply by the ways to parenthesize two joins over three leaves — Catalan(2) = 2 — giving 12. Option 1 forgets that the second and third positions are still choices. Option 2 ignores the nested (fee ⋈ (member ⋈ film)) shape. Option 3 invents a 3× product that counts nothing. Option 5 swaps the two factors and miscounts both — orders are 6, not 12, and trees are 12, not 6.',
      },
      {
        q: 'The amount B+ tree path for σ_amount>200(fee) prices at 2,229 reads against the scan’s 79. What single fact makes the tree path so expensive?',
        options: [
          'The tree’s height — descending two levels costs two arm movements per query',
          'The seven leaves the range scan must sweep for the qualifying entries',
          'The 2,220 scattered record fetches — the tree on amount is unclustered. Each qualifying slip costs one more page read of its own',
          'The buffer pool evicting the index pages before the fetches can use them',
          'The histogram being skewed, so the estimate 2,220 is wrong and the true count is larger',
        ],
        answer: 2,
        explain: '9 index reads (2 to descend plus 7 leaves) are nothing. The 2,220 fetches are everything. Rows qualifying on amount live scattered across all 79 pages, because fee is clustered on slip, not on amount. Option 1 prices 2 reads of a 2,229-read bill. Option 2 prices 7 more. Option 3 is the real cost. Option 4 invents pool behaviour the census never charges. Option 5 is false here — the histogram is exact at 2,220, which is precisely what makes the fetch bill so damning.',
      },
      {
        q: 'For the Pune question on member, the tree path prices at 2 + 1 + 120 = 123 reads while the whole-table scan prices at 4. What does the optimizer do, and on what principle?',
        options: [
          'Takes the tree path, because a selectivity of 0.3 is low enough for an index to pay',
          'Takes the tree path, because an index is always at least as fast as a scan',
          'Builds a hash index on mcity first, then answers through it',
          'Takes the scan but only because the mcity tree happens to be missing today',
          'Keeps the 4-page scan — pushdown cut the ROWS to 120, but pages only fall when an access path can skip them. On a 4-page table, the sweep is the cheapest path',
        ],
        answer: 4,
        explain: 'The lesson’s sharpest rule: pushdown always cuts rows. It cuts PAGES only when the access path beneath it skips pages, without adding fetches that outweigh the saving. Here 120 unclustered fetches plus 3 index reads lose to 4 pages. Option 1 misreads 0.3 as "selective" when a third of the table qualifies. Option 2 is the ch.6 trap the pricing exists to catch. Option 3 invents a structure and a cost nobody priced. Option 4 blames absence of an index, when the index was priced and lost honestly.',
      },
      {
        q: 'fee ⋈ member runs on mid. The statistics say T(fee) = 10,000, T(member) = 400, and 400 distinct mids on both sides. What does the join estimate law predict, and when is it exact?',
        options: [
          '10,000 × 400 / 400 = 10,000 — exact here, because every member holds exactly 25 slips and the census is uniform',
          '10,000 × 400 / 25 = 160,000 — dividing by the slips-per-member gives the true outer size',
          '400 — the estimate should just return the smaller table’s size',
          '2,220 — the same selectivity law as the amount filter applies unchanged',
          '4,000,000 — the product of the sizes, since joins always multiply the inputs',
        ],
        answer: 0,
        explain: 'The law divides the product of table sizes by the LARGER distinct-count on the join column: 10,000 × 400 / 400 = 10,000. That matches the true output exactly, because each of the 400 members holds exactly 25 of the 10,000 slips. Option 2 divides by the wrong statistic. Option 3 confuses the estimate with an input size. Option 4 reuses the selection estimate where a join law belongs. Option 5 forgets the division entirely — it is the size of a cross product, not of an equijoin on mid.',
      },
    ] },
    {
      kind: 'exercises', sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the counter’s question — "the name of every member whose season fees exceed 200" — in relational algebra, and say what each symbol does.',
              solution: [
                'Sol. Set up: translate the sentence inside-out, like unpacking a bag one layer at a time.',
                'Take the data first: the fees live in fee and the names live in member. So the inside is the join $fee \\Join member$.',
                'Now, the filter "exceed 200" touches the amount column: it becomes $\\sigma_{amount>200}$ wrapped around the join.',
                'So, the printing step keeps one column only: $\\pi_{mname}$ wraps everything.',
                'Hence the full expression: $\\pi_{mname}(\\sigma_{amount>200}(fee \\Join member))$ — π keeps columns, σ keeps rows, ⋈ pairs the tables.',
              ],
              answer: 'π_mname(σ_amount>200(fee ⋈ member)) — projection keeps the name, selection keeps the big fees, join pairs the tables',
            },
            {
              q: 'Count the left-deep join orders for two tables and for three tables, and write out the three-table orders.',
              solution: [
                'Sol. Set up: a left-deep order is the table names in a row, read left to right.',
                'Take two tables: $2 \\times 1 = 2$ orders — fee first or member first.',
                'Take three: $3 \\times 2 \\times 1 = 3! = 6$ orders.',
                'Now, write the six: fee-member-film, fee-film-member, member-fee-film, member-film-fee, film-fee-member, film-member-fee.',
                'Hence 2 orders for two tables and 6 for three. These are the counts the optimizer searches before pricing.',
              ],
              answer: '2 orders for 2 tables; 3! = 6 left-deep orders for 3 tables',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Rewrite $\\sigma_{amount>200 \\wedge slip<5000}(fee)$ with the cascade rule and the commute rule, naming each move.',
              solution: [
                'Sol. Set up: the filter carries two conditions joined by AND, so rule i (the cascade) applies first.',
                'Take the cascade: $\\sigma_{amount>200 \\wedge slip<5000}(fee) = \\sigma_{amount>200}(\\sigma_{slip<5000}(fee))$ — one sieve becomes two.',
                'Now, rule ii says selections commute, so the order of the two sieves is free: $\\sigma_{slip<5000}(\\sigma_{amount>200}(fee))$ is the same expression. Like sieving flour through two nets — either net first.',
                'So, both shapes return identical rows for any fee table. The choice between them is a pricing matter, not a correctness one.',
                'Hence the rewritten tree: two small filters instead of one wide one, either order. Ready for the optimizer to price.',
              ],
              answer: 'σ_amount>200(σ_slip<5000(fee)) = σ_slip<5000(σ_amount>200(fee)) — cascade, then commute',
            },
            {
              q: 'The query $\\pi_{mname}(\\sigma_{amount>200}(fee \\Join member) \\Join \\sigma_{mcity=Pune}(member))$ has two selections. Push each one as low as it can go, name the rules you used, and draw the resulting tree.',
              solution: [
                'Sol. Set up: a selection may slide below a join exactly when it cites only that side’s own columns — rule iii and its split form, rule iv.',
                'Take the amount filter: it cites amount, a fee column, so it slides onto the fee scan — rule iii.',
                'Take the Pune filter: it cites mcity, a member column, so it slides onto the member side — the same rule from the other side.',
                'Now, the tree stands as: $\\pi_{mname}$ over the join, the join over $\\sigma_{amount>200}(fee)$ and $\\sigma_{mcity=Pune}(member)$.',
                'So, the join meets 2,220 filtered fee rows and 120 filtered member rows instead of 10,000 and 400.',
                'Hence the pushed tree below — same answer, smaller join, the optimizer’s favourite shape.',
              ],
              answer: 'both selections slide to their own scans (rules iii/iv); the join reads 2,220 fee rows and 120 member rows',
              figures: [{ caption: 'The pushed plan tree: one selection sits on each table it names. The join above meets only the survivors — 2,220 fee rows against 120 Pune members.', svg: db7CS1() }],
            },
            {
              q: 'The join emits 10,000 rows at the fee record’s 32-byte width. Compute the pages the intermediate occupies and the materialization tax in I/Os. What does pipelining charge instead?',
              solution: [
                'Sol. Set up: the tax is write plus read, and pages come from the ceiling division — 6.1’s page discipline.',
                'Take the bytes: $10{,}000 \\times 32 = 320{,}000$ bytes against the usable 4,072.',
                'Now, divide: $\\lceil 320000/4072 \\rceil = \\lceil 78.59 \\rceil = 79$ pages.',
                'So, the tax is $79 + 79 = 158$ I/Os — write the intermediate, read it back.',
                'Hence pipelining charges 0. Tuples stream from the join to the filter as they are born, and no page is ever parked.',
              ],
              answer: '79 pages; the tax is 158 I/Os; pipelining pays 0',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'exam-style (GATE CSE pattern): Plan A joins fee and member with the pool-aware block nested loop (fee leading) and materializes its 10,000-row output. Plan B runs the same join but pipelines its output to the consumer. Compute both prices in page reads.',
              solution: [
                'Sol. Set up: the join itself prices $79 + \\lceil 79/62 \\rceil \\times 4$ with fee as the outer input.',
                'Take the chunks: $\\lceil 79/62 \\rceil = 2$, so the join is $79 + 2 \\times 4 = 87$ reads.',
                'Now, Plan A must materialize: the 10,000-row intermediate at 32 B is $\\lceil 10000 \\times 32/4072 \\rceil = 79$ pages, written and read back: $79 + 79 = 158$.',
                'So, Plan A costs $87 + 158 = 245$ reads.',
                'Plan B streams: the tax is 0, so Plan B costs 87 reads.',
                'Hence 245 versus 87 — pipelining erased the entire tax. That is exactly the 7.1 lesson applied to a full plan.',
              ],
              answer: 'Plan A 245 reads; Plan B 87 reads',
            },
            {
              q: 'exam-style (GATE CSE pattern): With σ_amount>200 pushed onto the fee scan, 2,220 rows survive and the join runs tuple-wise against member (4 pages). Price the plan, compare it with the unpushed tuple-wise plan at 79 + 10,000 × 4, and state the saving.',
              solution: [
                'Sol. Set up: tuple-wise pricing from 7.2 — scan the outer once, probe the inner once per surviving row.',
                'Take the pushed plan: $79 + 2{,}220 \\times 4 = 79 + 8{,}880 = 8{,}959$ reads.',
                'Now, the unpushed twin: $79 + 10{,}000 \\times 4 = 40{,}079$ reads.',
                'So, the pushdown saved $40{,}079 - 8{,}959 = 31{,}120$ probes — a $4.47 \\times$ win against its own baseline.',
                'Check the honesty too: 8,959 is still far above the pipelined block-loop plan at 87. Tuple-wise threw away the pool.',
                'Hence the rule worked and the algorithm did not — price the whole plan, never one rule in isolation.',
              ],
              answer: '8,959 reads vs 40,079 unpushed — 31,120 probes saved, a 4.47× improvement over its own baseline',
            },
            {
              q: 'The Pune filter σ_mcity=Pune(member) can run through the mcity B+ tree (20-byte entries) or a scan of member’s 4 pages. Price both and say which the optimizer keeps, and why the pushdown alone did not win it.',
              solution: [
                'Sol. Set up: the index carries 20-byte entries, so a leaf holds $\\lfloor 4072/20 \\rfloor = 203$ of them.',
                'Take the tree: the roster’s 400 rows fill $\\lceil 400/203 \\rceil = 2$ leaves, and Pune’s 120 entries sit on 1 of them.',
                'Now, the walk: 2 reads to descend, 1 more for Pune’s leaf, then 120 scattered row fetches — $2 + 1 + 120 = 123$ reads.',
                'So, the scan: member is 400 rows on 4 pages — the sweep costs 4 reads.',
                'Check the selectivity for the record: $120/400 = 0.3$ of the roster — pushdown did cut the rows to 120.',
                'Hence the optimizer keeps the 4-page scan. The tree’s 123 reads buy page-skips in the index but pay one fetch per row. On a 4-page table, reading everything is cheapest.',
              ],
              answer: 'tree path 123 reads vs scan 4 reads — the optimizer keeps the scan',
              figures: [{ caption: 'The Pune pricing side by side: four member pages against a descent of 2, one leaf, and 120 fetches. Pushdown cut the rows to 120. The pages never fell.', svg: db7CS2() }],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'exam-style (GATE CSE pattern): Four plans for the spine query price at 245, 8,959, 2,229 and 207 reads, with a pipelined variant at 87. Rank them, name the cheapest materialized plan, and identify the single rewrite that took 245 down to 207 with its exact saving.',
              solution: [
                'Sol. Set up: rank the five prices in page reads before naming anything.',
                'Take the order: $87 < 207 < 245 < 2{,}229 < 8{,}959$.',
                'Now, the cheapest MATERIALIZED plan is 207 — projection pushdown (rule v). The intermediate’s row shrinks to 24 bytes.',
                'Check the arithmetic: $\\lfloor 4072/24 \\rfloor = 169$ rows per page, so 10,000 rows park in $\\lceil 10000/169 \\rceil = 60$ pages, and the tax is $2 \\times 60 = 120$ I/Os.',
                'So, the saving is $158 - 120 = 38$ I/Os — the tax cut is the plan cut, and $87 + 120 = 207$.',
                'Hence: 87 pipelined is the floor. P3 at 207 is the best materialized plan. And the 38-I/O move was projection pushdown.',
              ],
              answer: '87 < 207 < 245 < 2,229 < 8,959; cheapest materialized = P3 at 207 via projection pushdown, saving 38 I/Os (tax 158 → 120)',
            },
            {
              q: 'exam-style (GATE CSE pattern): A B+ tree on amount (unclustered) offers the range σ_amount>200(fee). The tree holds 339 entries per leaf. Compute the full price of the tree path, compare it with the 79-read scan in reads and in wall-clock milliseconds, and state the optimizer’s verdict.',
              solution: [
                'Sol. Set up: the histogram predicts $6 \\times 370 = 2{,}220$ qualifying rows before anything runs.',
                'Take the index work: 2 reads to descend, plus $\\lceil 2220/339 \\rceil = 7$ leaves of range entries — 9 index reads.',
                'Now, the fetches: the tree on amount is unclustered, so the 2,220 matching rows live scattered and each costs one fetch — $9 + 2{,}220 = 2{,}229$ reads.',
                'So, against the scan: $2{,}229 / 79 = 28.2 \\times$ worse in reads.',
                'In time: all-random fetches give $2{,}229 \\times 8 = 17{,}832$ ms, against the sweep’s $8 + 79 \\times 0.041 = 11.24$ ms — about $1{,}586 \\times$ worse.',
                'Hence the verdict: PRICED and REJECTED. The index loses to the scan. The optimizer’s pricing is what catches the ch.6 trap automatically.',
              ],
              answer: '2 + 7 = 9 index reads + 2,220 fetches = 2,229 reads (17,832 ms) — rejected; the 79-read scan wins',
            },
            {
              q: 'exam-style (UGC-NET pattern): Using the archive’s statistics — T(fee) = 10,000, T(member) = 400, V(mid) = 400 on both sides, and the 27-bar amount histogram with 370 slips per bar — estimate (a) the size of fee ⋈ member on mid and (b) the rows kept by σ_amount>200(fee). Give both selectivities.',
              solution: [
                'Sol. Set up: two estimate laws. Join sizes divide by the larger distinct-count. Selections multiply the kept fraction.',
                'Take the join: $\\frac{10{,}000 \\times 400}{\\max(400, 400)} = \\frac{10{,}000 \\times 400}{400} = 10{,}000$ rows.',
                'Now, grade it: the true output is exactly 10,000 — every member holds exactly 25 slips, so the law is exact on this census.',
                'Take the selection: the filter shades 6 bars of 370 — $6 \\times 370 = 2{,}220$ rows.',
                'So, the selectivities: the join keeps everything on mid ($10{,}000$ of $10{,}000$ fee rows), and the selection keeps $2{,}220/10{,}000 = 0.222$.',
                'Hence both estimates are exact here — the histogram and the uniform pairing make the statistics tell the truth.',
              ],
              answer: 'join estimate 10,000 × 400 / 400 = 10,000 (exact); selection estimate 6 × 370 = 2,220, selectivity 0.222',
              figures: [{ caption: 'Both selectivities as bars: 0.222 of the fee archive survives the amount filter. And 0.3 of the member roster lives in Pune. Both counted from the census, not from a scan.', svg: db7CS3() }],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Explain the optimizer’s three-move recipe — enumerate, price, pick — and why the plan-space counts (12 trees at three tables, 1,680 at five) force the search to be smart. Name the classical technique that prunes the space.',
              solution: [
                'Sol. Set up: enumerate means list CANDIDATE plans — pruned, never exhaustive.',
                'Take the counts: 3 tables give $6 \\times 2 = 12$ join trees; 5 tables give $120 \\times 14 = 1{,}680$; 10 tables give 17,643,225,600.',
                'Now, pricing: each candidate is costed with the 7.1 operator census and the 7.2 join algorithms — page reads only.',
                'So, picking: keep the minimum. But pricing 17.6 billion plans is impossible, so the search prunes.',
                'Take the technique: bottom-up DYNAMIC PROGRAMMING — price all one-table plans, build two-table joins only from the priced winners, and let bad branches die early.',
                'Hence Selinger’s 1979 System R design: a small, priced search beats a huge, unpriced truth.',
              ],
              answer: 'enumerate (pruned) → price (census formulas) → pick (minimum); dynamic programming over join orders keeps the search finite',
            },
            {
              q: 'The join order inside the block nested loop is negotiable. Price fee-leading and member-leading for fee ⋈ member on mid, explain why the difference exists, and say what the optimizer does with the result.',
              solution: [
                'Sol. Set up: the pool gives $M - 2 = 62$ slots for outer chunks; the inner table wants to sit in the pool whole.',
                'Take fee leading: $79 + \\lceil 79/62 \\rceil \\times 4 = 79 + 2 \\times 4 = 87$ reads.',
                'Take member leading: $4 + \\lceil 4/62 \\rceil \\times 79 = 4 + 1 \\times 79 = 83$ reads — member’s 4 pages fit in ONE chunk.',
                'Now, name the case: when the outer fits, the price collapses to $M + N = 4 + 79 = 83$, the outer-fits special case from 7.2.',
                'So, the optimizer flips the order and member leads — 4 reads saved, for free, by pricing alone.',
                'Hence join order is not taste: it is arithmetic, and the minimum wins.',
              ],
              answer: 'fee leading 87 vs member leading 83 (the M+N outer-fits case) — the optimizer flips to member leading',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Derive the plan-space formula: a query over n relations has n! left-deep orders and n! × Catalan(n−1) join trees in all. Verify the formula at n = 2, 3 and 4, and explain what the optimizer sacrifices by searching only left-deep shapes.',
              solution: [
                'Sol. Set up: left-deep plans are permutations of the n names — $n!$ by the multiplication rule.',
                'Take the shapes: the ways to parenthesize $n - 1$ joins over $n$ leaves are the Catalan numbers $C_{n-1}$, so full trees multiply out to $n! \\times C_{n-1}$.',
                'Now, verify: $n = 2$ gives $2! \\times C_1 = 2$; $n = 3$ gives $3! \\times C_2 = 6 \\times 2 = 12$; $n = 4$ gives $4! \\times C_3 = 24 \\times 5 = 120$.',
                'So, the counts match the generated spaces: 2, 12 and 120 — the formula holds.',
                'Take the sacrifice: bushy trees (both children joins) are excluded — fee ⋈ (member ⋈ film) is not left-deep. Some cheap plans live only in the bushy space. The left-deep search never sees them.',
                'Hence the trade: $n! \\times C_{n-1}$ total plans against $n!$ searched — the price of a search that finishes. System R paid it. So does every optimizer since.',
              ],
              answer: 'n! left-deep, n! × Catalan(n−1) total — verified 2, 12, 120; left-deep-only search forfeits bushy plans to stay tractable',
            },
            {
              q: 'The ladder’s strangest fact: plan P1 (pushdown applied, tuple-wise join) prices at 8,959 — a hundred times WORSE than the unpushed pipelined plan at 87. Explain exactly where P1’s price went wrong, and describe the plan an optimizer would actually keep: which rules, which algorithm, which pipeline.',
              solution: [
                'Sol. Set up: separate what the RULE bought from what the ALGORITHM cost.',
                'Take the rule’s win: pushdown cut the join’s outer input from 10,000 rows to 2,220 — against its own tuple-wise baseline of 40,079, that is a $4.47 \\times$ saving of 31,120 probes.',
                'Now, the algorithm’s loss: tuple-wise pricing probes member’s 4 pages once PER ROW — $2{,}220 \\times 4 = 8{,}880$ reads — while the block nested loop holds member in the pool and pays 4 reads per CHUNK.',
                'So, the kept plan combines every lesson at once: selection pushdown (rule iii) AND projection pushdown (rule v) feeding a pipelined, pool-aware block nested loop — the 87-read floor with the narrow 24-byte rows.',
                'Check the moral: rules rewrite, algorithms price, pipelines erase — and only the combination is cheap. P1 shipped one rule with the wrong algorithm and lost to a plan with no rules at all.',
                'Hence the optimizer’s discipline: never credit a rewrite until the whole plan — rules, algorithm, pipeline — has been priced end to end.',
              ],
              answer: 'the tuple-wise inner probes (2,220 × 4 = 8,880) sank P1; the winning plan pushes selection AND projection into a pipelined pool-aware block loop at the 87-read floor',
            },
          ],
        },
      ],
    },
  ],
}
