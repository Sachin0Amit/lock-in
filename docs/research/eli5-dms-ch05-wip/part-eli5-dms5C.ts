
// ===================== SEAT C — lesson 5.3 =====================

/* ==================================================================
 * seat C — lesson 5.3 'The Normal-Form Ladder'
 * Database Management Systems ch.5 'Normalization'
 * (the EXAM-GAP LANE RUN 38 whole-chapter swarm, job 3-c — authored
 * whole by the proven seat-A agent under the amendment-5 ladder).
 *
 * Every number below is recomputed by the seat-C engine
 * docs/research/dbms-ch05-wip/v-db5C.ts (48 checks) from the pinned
 * six-rule FD set: exactly 2 candidate keys ({slip}, {mid, ftitle}),
 * prime 3 / non-prime 10; the 2NF census of 3 partial rules carrying
 * 6 non-prime RHS columns; the split member2(3) + film2(7) + fee2(5)
 * with the lossless-join pairwise test computed per pair (member/fee
 * TRUE via mid, film/fee TRUE via ftitle, the direct member/film pair
 * FALSE — the fee bridge carries the union); the 3NF census (film2
 * exactly ONE violation: hall -> seats, cname) and the hallinfo split
 * lossless via hall; the BCNF audit (4 tables, 3+5+3+5 = 16 slots,
 * fee2's dual key, preservation 6 of 6); and the circle witness
 * (keys {mid, genre} + {mid, cid}, all attrs prime, one BCNF
 * violation, R1+R2 lossless via cid, preservation 1 of 2).
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e ch.7 ground is absorbed, not
 * copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9, cs-db-ugcnet-u4).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c5C = {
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
const f5C = 'ui-sans-serif, system-ui, sans-serif'
const r5C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db5C SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db5CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c5C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c5C.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5C(x)}" y="${r5C(y)}" font-family="${f5C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db5CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5C.ink, w = 2, dash = '',
): string =>
  `<line x1="${r5C(x1)}" y1="${r5C(y1)}" x2="${r5C(x2)}" y2="${r5C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r5C(x)}" y="${r5C(y)}" width="${r5C(w)}" height="${r5C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — the four-rung ladder, stamped with the ledger's verdicts */
const db5CFig1 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'THE FOUR-RUNG LADDER, STAMPED WITH THE LEDGER’S VERDICTS', 13, c5C.slate, 'middle', '700'))
  const rungs: [number, string, string, string, string, string, string][] = [
    [48, 'rung 4', 'BCNF', 'every FD’s LHS is a superkey of its table', 'PASS', c5C.teal, 'all four tables clean'],
    [138, 'rung 3', '3NF', 'no transitive dependence: X → A needs a superkey, a prime, or a key’s subset', 'SPLIT', c5C.amber, 'film2 → film3 + hallinfo'],
    [228, 'rung 2', '2NF', 'no partial dependency: non-prime attrs follow the WHOLE key', 'SPLIT', c5C.amber, '3 tables: 3 + 7 + 5'],
    [318, 'rung 1', '1NF', 'every cell atomic — one value of one type', 'PASS', c5C.teal, 'every cell atomic'],
  ]
  for (const [y, tag, name, law, verdict, vc, detail] of rungs) {
    p.push(db5CRect(60, y, 560, 76, c5C.panel, c5C.slate, 2))
    p.push(db5CTxt(100, y + 28, tag, 11, c5C.mid))
    p.push(db5CTxt(340, y + 28, name, 14, c5C.ink, 'middle', '700'))
    p.push(db5CTxt(340, y + 52, law, 11.5, c5C.mid))
    const cy = y + 38
    p.push(db5CLine(620, cy, 660, cy, c5C.slate, 1.5))
    p.push(db5CRect(660, cy - 28, 170, 56, c5C.white, vc, 2.2))
    p.push(db5CTxt(745, cy - 8, verdict, 12.5, vc, 'middle', '700'))
    p.push(db5CTxt(745, cy + 12, detail, 11, c5C.mid))
  }
  p.push(db5CLine(44, 394, 44, 64, c5C.ink, 2))
  p.push(`<polygon points="40,66 48,66 44,56" fill="${c5C.ink}"/>`)
  p.push(db5CTxt(28, 414, 'read bottom-up', 11.5, c5C.mid, 'start'))
  p.push(db5CTxt(430, 414, 'each rung is a law; each stamp is the ledger’s computed verdict', 12, c5C.mid))
  return db5CSvg(860, 432, 'The four-rung normal-form ladder read bottom-up: 1NF atomic cells passes, 2NF no partial dependency splits the ledger into three tables, 3NF no transitive dependence splits film2 into film3 plus hallinfo, and BCNF every LHS a superkey passes with all four tables clean', p)
}

/* Fig 2 — the 2NF partial map of the composite key */
const db5CFig2 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'THE 2NF PARTIAL MAP: ONE COMPOSITE KEY, THREE PARTIAL ARROWS', 13, c5C.slate, 'middle', '700'))
  p.push(db5CRect(40, 150, 170, 64, c5C.panel, c5C.slate, 2.2))
  p.push(db5CTxt(125, 172, 'the composite key', 11.5, c5C.mid))
  p.push(db5CTxt(125, 196, '{mid, ftitle}', 13, c5C.ink, 'middle', '700'))
  p.push(db5CRect(40, 296, 170, 64, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(125, 318, 'the other key', 11.5, c5C.mid))
  p.push(db5CTxt(125, 342, '{slip}', 13, c5C.teal, 'middle', '700'))
  const chips: [number, string, string][] = [
    [76, 'F1 → mname, mcity', c5C.teal],
    [166, 'F2 → fgenre, fminutes', c5C.blue],
    [256, 'F6 → hall, hour', c5C.violet],
  ]
  for (const [y, txt, col] of chips) {
    p.push(db5CRect(500, y, 220, 34, c5C.white, c5C.slate, 1.8))
    p.push(db5CTxt(610, y + 22, txt, 12, col, 'middle', '700'))
  }
  p.push(db5CLine(210, 172, 494, 96, c5C.teal, 2))
  p.push(`<polygon points="494,92 502,96 494,100" fill="${c5C.teal}"/>`)
  p.push(db5CLine(210, 192, 494, 186, c5C.blue, 2))
  p.push(`<polygon points="494,182 502,186 494,190" fill="${c5C.blue}"/>`)
  p.push(db5CLine(210, 196, 494, 270, c5C.violet, 2))
  p.push(`<polygon points="494,266 502,270 494,274" fill="${c5C.violet}"/>`)
  p.push(db5CTxt(228, 158, 'mid', 11, c5C.teal, 'start', '700'))
  p.push(db5CTxt(228, 212, 'ftitle', 11, c5C.blue, 'start', '700'))
  p.push(db5CTxt(230, 322, 'single-attribute — no proper subset exists, so no partial can even form', 11.5, c5C.mid, 'start'))
  p.push(db5CTxt(430, 370, 'the key columns and slip are PRIME — exempt from the partial ban', 11.5, c5C.mid))
  p.push(db5CTxt(430, 384, 'census: 3 partial rules, 6 non-prime RHS columns — the ledger is NOT 2NF', 12.5, c5C.red, 'middle', '700'))
  return db5CSvg(860, 400, 'The 2NF partial map: the composite key mid and ftitle fires three partial arrows to six non-prime columns — mname and mcity via F1, fgenre and fminutes via F2, hall and hour via F6 — while the single-attribute key slip can form no partial at all', p)
}

/* Fig 3 — the split tree: ledger to four tables, every edge lossless */
const db5CFig3 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'THE SPLIT TREE: FOUR TABLES, EVERY EDGE LOSSLESS-COMPUTED', 13, c5C.slate, 'middle', '700'))
  p.push(db5CRect(30, 170, 180, 80, c5C.panel, c5C.slate, 2))
  p.push(db5CTxt(120, 192, 'season ledger', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(120, 214, '13 attrs', 11.5, c5C.mid))
  p.push(db5CTxt(120, 234, 'not 2NF', 11.5, c5C.red, 'middle', '700'))
  p.push(db5CTxt(120, 140, 'the union covers all 13', 11.5, c5C.mid))
  p.push(db5CRect(320, 56, 240, 76, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(440, 78, 'member2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(440, 100, 'mid, mname, mcity — 3 attrs', 11, c5C.mid))
  p.push(db5CTxt(440, 118, 'left via F1 (partial)', 11, c5C.teal))
  p.push(db5CRect(320, 152, 240, 96, c5C.white, c5C.blue, 2))
  p.push(db5CTxt(440, 174, 'film2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(440, 196, 'ftitle, fgenre, fminutes,', 11, c5C.mid))
  p.push(db5CTxt(440, 214, 'hall, hour, seats, cname — 7 attrs', 11, c5C.mid))
  p.push(db5CTxt(440, 234, 'left via F2, F6 (F3 inside)', 11, c5C.blue))
  p.push(db5CRect(320, 268, 240, 76, c5C.white, c5C.slate, 2))
  p.push(db5CTxt(440, 290, 'fee2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(440, 312, 'slip, mid, ftitle, amount, paid_on', 11, c5C.mid))
  p.push(db5CTxt(440, 330, '— 5 attrs; the fee bridge stays', 11, c5C.mid))
  p.push(db5CLine(210, 200, 312, 96, c5C.slate, 2))
  p.push(`<polygon points="312,90 320,96 312,102" fill="${c5C.slate}"/>`)
  p.push(db5CLine(210, 210, 312, 200, c5C.slate, 2))
  p.push(`<polygon points="312,194 320,200 312,206" fill="${c5C.slate}"/>`)
  p.push(db5CLine(210, 220, 312, 304, c5C.slate, 2))
  p.push(`<polygon points="312,298 320,304 312,310" fill="${c5C.slate}"/>`)
  p.push(db5CRect(640, 152, 190, 76, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(735, 174, 'film3', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(735, 196, 'ftitle, fgenre, fminutes,', 11, c5C.mid))
  p.push(db5CTxt(735, 214, 'hall, hour — 5 attrs', 11, c5C.mid))
  p.push(db5CRect(640, 260, 190, 64, c5C.white, c5C.violet, 2))
  p.push(db5CTxt(735, 284, 'hallinfo', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(735, 306, 'hall, seats, cname — 3 attrs', 11, c5C.mid))
  p.push(db5CLine(560, 185, 634, 188, c5C.teal, 2))
  p.push(`<polygon points="634,183 642,188 634,193" fill="${c5C.teal}"/>`)
  p.push(db5CLine(560, 220, 634, 288, c5C.violet, 2))
  p.push(`<polygon points="633,282 641,289 631,294" fill="${c5C.violet}"/>`)
  p.push(db5CTxt(735, 140, 'the 3NF sweep, via hall', 11.5, c5C.slate, 'middle', '700'))
  p.push(db5CTxt(735, 344, 'lossless: TRUE — computed', 11.5, c5C.teal, 'middle', '700'))
  const chips: [number, string, string, string][] = [
    [30, 'member2 + fee2', 'common mid — lossless: TRUE', c5C.teal],
    [310, 'film2 + fee2', 'common ftitle — lossless: TRUE', c5C.teal],
    [590, 'member2 + film2', 'common empty — FALSE: fee bridges', c5C.red],
  ]
  for (const [x, name, verdict, col] of chips) {
    p.push(db5CRect(x, 380, 260, 48, c5C.panel, c5C.slate, 1.6))
    p.push(db5CTxt(x + 130, 398, name, 12, c5C.ink, 'middle', '700'))
    p.push(db5CTxt(x + 130, 416, verdict, 11, col, 'middle', '700'))
  }
  return db5CSvg(860, 440, 'The split tree: the 13-attribute season ledger splits into member2 with three attrs via F1, film2 with seven attrs via F2 and F6, and fee2 with five attrs staying as the fee bridge; film2 then sweeps into film3 with five attrs and hallinfo with three via hall; the pairwise lossless tests show member2 fee2 true via mid, film2 fee2 true via ftitle, and the direct member2 film2 pair false with the fee bridging', p)
}

/* Fig 4 — the circle witness: the BCNF split that loses an FD */
const db5CFig4 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'THE CIRCLE WITNESS: BCNF WINS THE SPLIT, LOSES ONE FD', 13, c5C.slate, 'middle', '700'))
  p.push(db5CRect(40, 70, 200, 110, c5C.panel, c5C.slate, 2))
  p.push(db5CTxt(140, 96, 'circle', 13, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(140, 120, 'mid, genre, cid', 11.5, c5C.mid))
  p.push(db5CTxt(140, 142, '2 FDs · 3 attrs · 5 rows', 11, c5C.mid))
  p.push(db5CTxt(140, 162, 'all 3 attrs prime', 11, c5C.teal, 'middle', '700'))
  p.push(db5CRect(300, 70, 260, 110, c5C.white, c5C.slate, 2))
  p.push(db5CTxt(430, 96, 'candidate keys: exactly 2', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(430, 120, '{mid, genre}', 12, c5C.teal, 'middle', '700'))
  p.push(db5CTxt(430, 142, '{mid, cid}', 12, c5C.violet, 'middle', '700'))
  p.push(db5CTxt(430, 162, 'cid alone: cid+ = 2 attrs — NOT a key', 11, c5C.mid))
  p.push(db5CRect(40, 206, 360, 92, c5C.white, c5C.slate, 1.8))
  p.push(db5CTxt(220, 228, 'G1: (mid, genre) → cid', 12, c5C.teal, 'middle', '700'))
  p.push(db5CLine(46, 233, 394, 233, c5C.red, 2.5))
  p.push(db5CTxt(444, 233, 'LOST by the split', 11.5, c5C.red, 'start', '700'))
  p.push(db5CTxt(220, 258, 'G2: cid → genre — the one BCNF violation', 12, c5C.red, 'middle', '700'))
  p.push(db5CTxt(220, 280, 'cid+ = {cid, genre} — 2 attrs, not a superkey', 11, c5C.mid))
  p.push(db5CRect(620, 60, 210, 64, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(725, 82, 'R1', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 104, 'cid, genre', 11.5, c5C.mid))
  p.push(db5CRect(620, 160, 210, 64, c5C.white, c5C.violet, 2))
  p.push(db5CTxt(725, 182, 'R2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 204, 'mid, cid', 11.5, c5C.mid))
  p.push(db5CLine(570, 130, 612, 92, c5C.ink, 2))
  p.push(`<polygon points="612,87 620,92 612,97" fill="${c5C.ink}"/>`)
  p.push(db5CLine(570, 130, 612, 192, c5C.ink, 2))
  p.push(`<polygon points="612,187 620,192 612,197" fill="${c5C.ink}"/>`)
  p.push(db5CTxt(548, 252, 'the BCNF split', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 252, 'common cid — cid → R1: LOSSLESS', 12, c5C.teal, 'middle', '700'))
  p.push(db5CRect(40, 320, 520, 84, c5C.panel, c5C.slate, 1.8))
  p.push(db5CTxt(300, 344, 'preservation census: 1 of 2', 13, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(300, 368, 'cid → genre survives — enforced inside R1', 11.5, c5C.teal, 'middle', '700'))
  p.push(db5CTxt(300, 388, '(mid, genre) → cid lives in no single table — LOST', 11.5, c5C.red, 'middle', '700'))
  p.push(db5CTxt(725, 350, 'the 3NF route keeps the', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 370, 'whole circle — at a price', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 390, 'genre repeats per membership', 11, c5C.mid))
  return db5CSvg(860, 420, 'The circle witness: the three-attribute relation circle with two candidate keys mid genre and mid cid, its FD G1 mid genre to cid struck red as lost by the BCNF split, G2 cid to genre marked as the one violation, the split into R1 cid genre and R2 mid cid lossless via cid, and the preservation census of 1 of 2', p)
}

/* ================================================================== */
/* solution figures                                                    */
/* ================================================================== */

/* Sol Fig 1 — film2's 3NF census: one violation, computed */
const db5CSol1 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'FILM2’S 3NF CENSUS: ONE VIOLATION, COMPUTED', 13, c5C.slate, 'middle', '700'))
  const rows: [number, string, string, string, string][] = [
    [70, 'F2: ftitle → fgenre, fminutes', c5C.ink, 'ftitle+ covers all 7 — SUPERKEY: allowed', c5C.teal],
    [132, 'F6: ftitle → hall, hour', c5C.ink, 'same superkey LHS — allowed', c5C.teal],
    [194, 'F3: hall → seats, cname', c5C.red, 'hall+ = 3 of 7 — not a superkey; RHS non-prime', c5C.red],
  ]
  for (const [y, name, nc, verdict, vc] of rows) {
    p.push(db5CRect(40, y, 480, 52, c5C.white, c5C.slate, 1.8))
    p.push(db5CTxt(280, y + 20, name, 12, nc, 'middle', '700'))
    p.push(db5CTxt(280, y + 40, verdict, 11, vc, 'middle', '700'))
  }
  p.push(db5CRect(560, 70, 270, 176, c5C.panel, c5C.slate, 2))
  p.push(db5CTxt(695, 94, 'the superkey test on hall', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(695, 118, 'hall+ = {hall, seats, cname}', 11, c5C.mid))
  p.push(db5CTxt(695, 140, '3 of film2’s 7 attrs — SHORT', 11, c5C.mid))
  p.push(db5CTxt(695, 162, 'seats, cname: non-prime', 11, c5C.mid))
  p.push(db5CTxt(695, 196, 'VERDICT: 3NF VIOLATION', 12.5, c5C.red, 'middle', '700'))
  p.push(db5CRect(40, 268, 780, 76, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(430, 296, 'the split: film3(ftitle, fgenre, fminutes, hall, hour) + hallinfo(hall, seats, cname)', 11.5, c5C.ink))
  p.push(db5CTxt(430, 324, 'common hall — hall → hallinfo: LOSSLESS, computed', 12, c5C.teal, 'middle', '700'))
  return db5CSvg(860, 360, 'Film2 at 3NF: the three FDs living in film2 are tested clause by clause — F2 and F6 pass on the ftitle superkey, F3 fails because hall closes at only three of seven attributes with non-prime RHS — and the split into film3 and hallinfo is certified lossless via hall', p)
}

/* Sol Fig 2 — fee2's dual key: two doors into the same five cells */
const db5CSol2 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'FEE2’S DUAL KEY: TWO DOORS INTO THE SAME FIVE CELLS', 13, c5C.slate, 'middle', '700'))
  p.push(db5CRect(60, 104, 190, 78, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(155, 126, 'key 1', 11.5, c5C.mid))
  p.push(db5CTxt(155, 148, '{slip}', 13, c5C.teal, 'middle', '700'))
  p.push(db5CTxt(155, 168, 'slip+ = all 13 attrs', 11, c5C.mid))
  p.push(db5CRect(330, 96, 200, 94, c5C.panel, c5C.slate, 2))
  p.push(db5CTxt(430, 120, 'fee2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(430, 142, 'slip, mid, ftitle,', 11, c5C.mid))
  p.push(db5CTxt(430, 158, 'amount, paid_on', 11, c5C.mid))
  p.push(db5CTxt(430, 176, '5 attrs', 11, c5C.mid))
  p.push(db5CRect(610, 104, 190, 78, c5C.white, c5C.violet, 2))
  p.push(db5CTxt(705, 126, 'key 2', 11.5, c5C.mid))
  p.push(db5CTxt(705, 148, '{mid, ftitle}', 13, c5C.violet, 'middle', '700'))
  p.push(db5CTxt(705, 168, 'pair+ = all 13 attrs', 11, c5C.mid))
  p.push(db5CLine(250, 143, 322, 143, c5C.teal, 2))
  p.push(`<polygon points="322,138 330,143 322,148" fill="${c5C.teal}"/>`)
  p.push(db5CLine(610, 143, 538, 143, c5C.violet, 2))
  p.push(`<polygon points="538,138 530,143 538,148" fill="${c5C.violet}"/>`)
  p.push(db5CRect(40, 216, 780, 96, c5C.white, c5C.slate, 1.8))
  p.push(db5CTxt(430, 244, 'both doors are superkeys: slip+ and (mid, ftitle)+ cover all 5 fee2 attrs', 11.5, c5C.ink))
  p.push(db5CTxt(430, 272, 'candidate keys of fee2: exactly {slip} and {mid, ftitle}', 12, c5C.teal, 'middle', '700'))
  p.push(db5CTxt(430, 298, 'F4 rides the pair; F5 rides the slip — BCNF clean from either door', 11, c5C.mid))
  return db5CSvg(860, 340, 'Fee2 holds a dual key: the slip door whose closure covers all five fee attributes and the pair door mid ftitle whose closure also covers them, making both LHS superkeys and the table BCNF-clean from either direction', p)
}

/* Sol Fig 3 — the preservation census bars: 6 of 6 vs 1 of 2 */
const db5CSol3 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(380, 24, 'PRESERVATION CENSUS: 6 OF 6 VS 1 OF 2', 13, c5C.slate, 'middle', '700'))
  p.push(db5CTxt(200, 60, 'the ledger’s BCNF — 6 of 6 survive', 12, c5C.teal, 'middle', '700'))
  const bars: [string, string][] = [
    ['F1', 'member'], ['F2', 'film3'], ['F3', 'hallinfo'],
    ['F4', 'fee2'], ['F5', 'fee2'], ['F6', 'film3'],
  ]
  for (const [i, [fd, host]] of bars.entries()) {
    const x = 60 + i * 54
    p.push(db5CRect(x, 84, 40, 120, c5C.teal, c5C.slate, 1.5))
    p.push(db5CTxt(x + 20, 222, fd, 11, c5C.ink, 'middle', '700'))
    p.push(db5CTxt(x + 20, 238, host, 11, c5C.mid))
  }
  p.push(db5CTxt(565, 60, 'the circle’s BCNF split — 1 of 2', 12, c5C.red, 'middle', '700'))
  p.push(db5CRect(500, 84, 40, 120, c5C.white, c5C.red, 2, '5 4'))
  p.push(db5CTxt(520, 148, 'LOST', 11, c5C.red, 'middle', '700'))
  p.push(db5CTxt(520, 222, 'G1', 11, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(520, 238, 'in no table', 11, c5C.red))
  p.push(db5CRect(570, 84, 40, 120, c5C.teal, c5C.slate, 1.5))
  p.push(db5CTxt(590, 222, 'G2', 11, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(590, 238, 'in R1', 11, c5C.teal))
  p.push(db5CRect(40, 268, 680, 64, c5C.panel, c5C.slate, 1.8))
  p.push(db5CTxt(380, 294, 'BCNF: lossless always, preservation not guaranteed — 3NF: both, plus redundancy', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(380, 316, 'the exam trade, stated plainly — the circle is the witness', 11.5, c5C.mid))
  return db5CSvg(760, 344, 'The preservation census as bars: the ledger BCNF schema keeps all six rules alive one per table while the circle split loses G1 mid genre to cid which no single table can enforce and keeps only G2 cid to genre inside R1', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb5C: Lesson = {
  id: 'db-normal-form-ladder',
  number: '5.3',
  title: 'The Normal-Form Ladder',
  concepts: [
    'first normal form', 'second normal form', 'partial dependency', 'third normal form',
    'BCNF', 'lossless join', 'dependency preservation', 'the circle witness',
  ],
  objectives: [
    'State each rung’s law — 1NF, 2NF, 3NF and BCNF — and test the season ledger against it clause by clause, one rung at a time.',
    'Compute the partial-dependency census and split the ledger losslessly into member2, film2 and fee2, key kept with every card.',
    'Run the 3NF per-FD test (superkey, prime, or key-subset) and sweep film2 into film3 and hallinfo without dropping a fact.',
    'Audit the finished BCNF schema: four tables, 16 attribute slots, preservation 6 of 6 — every number computed.',
    'Price the circle witness: when BCNF is lossless but loses a rule, and why 3NF keeps it at the redundancy price. Say which failure hurts more.',
  ],
  prerequisites: ['db-functional-dependencies-closure'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    {
      kind: 'para',
      text: 'Picture a tall ladder leaning against a wall. You climb it one rung at a time, and you never skip a rung. This lesson is that climb. Lesson 5.1 counted the wide sheet’s disease — 17 redundant fact-copies and three anomalies. Lesson 5.2 armed the club with the language the disease demands: functional dependencies, the closure algorithm, and the key census that found exactly two candidate keys, {slip} and {mid, ftitle}, with three prime attributes and ten non-prime ones. Now you get to treat the disease. A **normal form** is one rung of tidiness — a law your table must pass before it climbs higher. The ladder has four laws, one rung at a time. At each rung you test the ledger. You split only when the law demands it. Then you re-test, every split, every time. The climb ends at four small tables. And you have met their shape before: it is ch.4’s hand-built schema, rediscovered by machine.',
    },
    {
      kind: 'para',
      text: 'Two disciplines govern every split on the way up, and both are COMPUTED, never assumed. Discipline one: the split must be a **lossless join**. Imagine snapping a puzzle apart and back together. Every piece returns to its exact place — no lost facts and no phantom combinations. The pairwise test this lesson derives hands you the certificate. Discipline two: the split should be **dependency-preserving**. Every business rule must remain enforceable inside one table. A rule no table can check is a rule the database silently forgets. The ledger’s climb satisfies both to the end. But the lesson’s last section meets a small relation where the two finally conflict — the circle witness. There you will see what the examiners mean when they price BCNF against 3NF.',
    },
    { kind: 'figure', caption: 'The four-rung ladder, stamped with the ledger’s computed verdicts. You read it bottom-up, one rung at a time: 1NF passes, 2NF splits three ways, 3NF sweeps film2 into hallinfo, and BCNF passes with all four tables clean.', svg: db5CFig1() },
    { kind: 'heading', text: '1NF: The Atomic Domains' },
    {
      kind: 'para',
      text: 'The entry rung asks only about representation. Think of one fact per card. A relation is in first normal form when every attribute is **atomic** — each cell holds exactly one value of one type. No lists. No packed strings. No sub-tables hiding inside a cell. The season ledger clears this rung without breaking stride: its 65 cells (5 slips by 13 columns) each hold one clean value — one mid, one city, one amount, one date. Whatever else is wrong with the sheet, nothing is wrong with its cells. 5.1’s definition callout made the same point, and the census confirmed it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'First normal form (1NF)',
      text: 'A relation is in 1NF iff every attribute’s domain is atomic — each cell holds a single value of a single type. In five-year-old words: every cell is a little box, and the box holds one thing. One phone number, not two. One date, not a scribbled note. Symbolically: no cell of row t, column A contains a set, list or structure. 1NF is the relational model’s membership test: a table that fails it is not a proper relation at all.',
    },
    {
      kind: 'para',
      text: 'The anti-example shows what the rung refuses, and it comes straight from the club’s member records. Ana carries two phones — the landline 555-0101 and the mobile 555-0102. A lazy designer packs both into one member cell as the single string 555-0101, 555-0102. Two phones, one box. The packed cell breaks 1NF, and it breaks the query that mattered. The search where phone = 555-0102 can no longer find Ana by equality. No cell EQUALS 555-0102 — one cell merely contains it. Every equality predicate, every index, every join on that column now needs string surgery to work at all. The atomic-domain law is not bureaucracy. It is what makes the relational operators able to run.',
    },
    {
      kind: 'para',
      text: 'One honest clarification, because the club’s own history blurs it. The shipped loan table carries a genre column. Genre is atomic — one genre value per row — so the loan table is not a 1NF violation on genre’s account. Chapter 4 relocated genre to the film table for dependency reasons: the film decides the genre, not the loan. That repair is a 2NF-and-above concern wearing a 1NF disguise. The distinction matters, because students conflate the two repairs. Atomicity fixes HOW a value is stored. Dependency analysis fixes WHERE a value belongs. The ladder keeps them in that order.',
    },
    {
      kind: 'para',
      text: 'So the ledger passes 1NF and still lies. 5.1 counted seventeen redundant copies and three anomalies in those very cells. Tidy boxes can still hold copied facts. That is why the ladder has four rungs and not one: 1NF cures representation and nothing else. Each higher rung names one way a 1NF-legal table can still be structurally dishonest. This lesson walks the ledger up all four. The climb is monotone in effort and strictness. Each rung’s law implies the one below it. And each split the ladder performs is certified lossless before the club commits.',
    },
    {
      kind: 'example',
      title: 'You test the season ledger at 1NF',
      steps: [
        'Sol. Split: state the law, then sweep every cell.',
        'Take the law: every cell must hold exactly one atomic value of one type. One box, one thing.',
        'Now, sweep the instance: 5 slips × 13 columns = 65 cells. Each holds a single value — one mid, one mname, one city, one amount, one date string.',
        'So, the ledger PASSES 1NF. The packing anti-example (Ana’s two phones in one cell) is the violation the law refuses.',
        'Hence 1NF is the entry rung. The ledger clears it and still carries 17 redundant copies — the higher rungs exist precisely for what remains.',
      ],
      answer: 'the ledger is 1NF — 65 atomic cells; the disease is redundancy, not atomicity',
    },
    { kind: 'heading', text: '2NF: No Partial Dependency' },
    {
      kind: 'para',
      text: 'The second rung prices the composite key. Picture sorting toys into ever-tidier boxes: every toy needs the whole label on its box, never half of it. A relation is in second normal form when NO non-prime attribute depends on a PROPER SUBSET of any candidate key. The definition has three working parts, and 5.2 supplied every one. The candidate keys are {slip} and {mid, ftitle}. The prime attributes are those appearing in some key — mid, ftitle, slip, three of them. The non-prime ten are the attributes 2NF protects. A dependency of a non-prime attribute on a proper subset of a key is a PARTIAL DEPENDENCY. It is the disease of the wide sheet. Most of the sheet’s thirteen columns describe the member or the film. And the member or the film is already decided by HALF the fee key.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Partial dependency (the 2NF disease)',
      text: 'A non-prime attribute A is partially dependent on candidate key K when some PROPER SUBSET of K determines A. In five-year-old words: half a key is not the whole key. If half the label already tells you the toy, the toy is sitting in the wrong box. Partial dependencies are only possible under composite keys: a single-attribute key has no proper subsets, so it can carry no partials at all.',
    },
    {
      kind: 'para',
      text: 'Run the census on the ledger’s two keys. The slip key: single-attribute. Its only subset is itself, so no proper subset exists and no partial can even form. The composite key {mid, ftitle}: its proper subsets are {mid} and {ftitle}, and both lead rules the club declares. From {mid}: F1 says mid → mname, mcity — the member card rides half the fee key. From {ftitle}: F2 says ftitle → fgenre, fminutes (the film card). And F6 says ftitle → hall, hour (the season screening card). Three partial rules in the six-rule cover. Their RHS carries six non-prime columns — mname, mcity, fgenre, fminutes, hall, hour. One honesty note the census keeps straight. Seats and cname also follow ftitle, but only THROUGH F3 (hall → seats, cname) applied inside film2. They are hall’s dependents, not direct partials of the cover. The 3NF sweep will collect them in its own time.',
    },
    { kind: 'figure', caption: 'The 2NF partial map: the composite key {mid, ftitle} fires three partial arrows to six non-prime columns. Mid’s card rides F1; ftitle’s film card rides F2 and its screening card rides F6. Meanwhile {slip} forms no partial at all.', svg: db5CFig2() },
    {
      kind: 'para',
      text: 'The ledger therefore FAILS 2NF, and the repair is the decomposition discipline this lesson uses at every rung. Split each partial dependency into its own table, KEEPING the splitting key with it — never leave the key behind. The member card leaves with mid: member2(mid, mname, mcity) — 3 attributes. The film card and the screening card leave with ftitle: film2(ftitle, fgenre, fminutes, hall, hour, seats, cname) — 7 attributes, seats and cname riding along as hall’s dependents. The fee stays whole — slip, mid, ftitle, amount, paid_on — as fee2, 5 attributes. It is now a pure fee table whose key is the pair the club already knew. Three tables, 15 attribute slots. The union of their attributes covers all 13 of the ledger’s columns, with nothing orphaned.',
    },
    {
      kind: 'derivation',
      title: 'The lossless-join pairwise test, and the split sequence',
      statement: 'A split of R into R1 and R2 is LOSSLESS iff R1 ∩ R2 → R1 or R1 ∩ R2 → R2 — the shared columns must functionally decide one whole side. Every split the ladder makes carries this certificate, computed from the FD set.',
      steps: [
        { label: 'Test member2 against fee2', explanation: 'the common attribute is mid, and mid+ = {mid, mname, mcity} covers member2 entirely. The common column decides the member side: LOSSLESS. Ana’s row reattaches to her fees exactly — no duplicates invented.' },
        { label: 'Test film2 against fee2', explanation: 'the common attribute is ftitle, and ftitle+ = 7 attrs covers film2 entirely — LOSSLESS. Ravan’s card reattaches to every fee that names it, exactly once.' },
        { label: 'Test the DIRECT member2-film2 pair', explanation: 'member2 ∩ film2 = {} — the empty intersection determines nothing. So the pairwise test returns FALSE. The theorem says nothing here. The direct join is simply not certified.' },
        { label: 'Find the bridge', explanation: 'the fee2 table holds mid and ftitle TOGETHER, and (mid, ftitle)+ = all 13 attrs: the bridge is a key of the union. The three-way join of member2, fee2 and film2 rebuilds the ledger exactly. The certification runs through fee2, not around it.' },
        { label: 'The split sequence', explanation: 'each partial leaves with its key kept: mid’s card to member2 (lossless via mid), ftitle’s cards to film2 (lossless via ftitle), the fee whole in fee2. The result is 2NF. No non-prime attribute depends on a partial key anywhere.' },
      ],
      result: 'member2(3) + film2(7) + fee2(5); union = 13 attrs; lossless via mid and via ftitle — the direct member/film edge rides the fee bridge',
    },
    { kind: 'figure', caption: 'The split tree: the ledger divides into member2(3), film2(7) and fee2(5) at 2NF. Then film2 sweeps into film3(5) + hallinfo(3) at 3NF. The pairwise tests are computed on every edge, and the honest FALSE on the direct member/film pair shows why the fee bridge exists.', svg: db5CFig3() },
    {
      kind: 'para',
      text: 'The failed direct test deserves its honesty, because exams love it and the reasoning is subtle. The pairwise theorem certifies TWO-table splits. A three-table decomposition does not need every pair to pass. It needs the pieces to reassemble, and the assembly runs through the table that holds the participants together. fee2 is that table by construction. A fee IS a (member, film) pair with a price, so its key is exactly the bridge the join needs. Later you may ask whether member2 join film2 alone rebuilds anything. It rebuilds nothing sensible, and nothing sensible needs it to. The theorem applied honestly: test the pairs that exist. Use the bridge for the union.',
    },
    {
      kind: 'example',
      title: 'You run the pairwise test on all three pairs of the 2NF split',
      steps: [
        'Sol. Split: one certificate per pair, computed from closures.',
        'Take pair 1, member2 ∩ fee2 = {mid}: mid+ = 3 attrs covers member2. Certificate holds — LOSSLESS: TRUE.',
        'Now, pair 2, film2 ∩ fee2 = {ftitle}: ftitle+ = 7 attrs covers film2 — LOSSLESS: TRUE.',
        'So, pair 3, member2 ∩ film2 = {}: the empty common determines nothing. The test returns FALSE, honestly.',
        'Check the bridge: fee2’s key (mid, ftitle) closes at 13. The three-way join is the certified assembly.',
        'Hence the 2NF split stands on two TRUE certificates and one honest FALSE. The fee bridge answers the FALSE.',
      ],
      answer: 'member2/fee2 TRUE via mid; film2/fee2 TRUE via ftitle; member2/film2 FALSE directly — the fee bridge carries the union',
    },
    { kind: 'heading', text: '3NF: The Transitive Sweep' },
    {
      kind: 'para',
      text: 'The three tables pass 2NF — every non-prime attribute now follows a WHOLE key. Time for rung three. Picture every rule needing a signed permission slip, and three kinds of slip on offer. But 2NF watches only dependencies that start from PIECES of keys; it is silent about chains that run key → something → something else. The third rung closes that gap with a per-rule test: an FD X → A is allowed in a 3NF relation iff at least one of three clauses holds — X is a superkey of the relation (clause 1); OR A is prime (clause 2, the lenience for key attributes); OR X is contained in some candidate key (clause 3, the exam’s favourite subtlety). A relation is in 3NF when every rule it lives by passes. A rule failing all three clauses is a **transitive violation** — a non-key fact deciding another non-key fact through the side door.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Third normal form (3NF), the three-clause test',
      text: 'For EVERY non-trivial FD X → A holding in the relation: X → A is 3NF-allowed iff (1) X is a superkey, or (2) A is a prime attribute, or (3) X is a subset of some candidate key. In five-year-old words: a rule needs one of three permission slips — a superkey sign-off, a prime-attribute pass, or a key-subset pass. No slip, no rule. If any rule fails all three clauses, the relation is not in 3NF. Clause 3 is what lets a key’s own piece carry the facts it names — the fee pair (mid, ftitle) amount rule is the ledger’s natural example.',
    },
    {
      kind: 'para',
      text: 'Sweep the three tables clause by clause — the engine runs the lattice for each table’s own keys. member2: its one rule F1 has LHS mid, and mid is member2’s candidate key — a superkey, clause 1 passes. Clean. fee2: its rules F4 and F5 have LHS (mid, ftitle) and slip — both are fee2’s candidate keys, clause 1 again. Clean. film2: three rules live in it. F2 and F6 have LHS ftitle, and ftitle+ = all 7 of film2’s attributes — superkey, clause 1. F3 — hall → seats, cname — is the sweep’s catch. hall+ = {hall, seats, cname}, only 3 of film2’s 7 attributes, so hall is NOT a superkey (clause 1 fails). Seats and cname are non-prime in film2, whose only key is {ftitle} (clause 2 fails). And hall sits in no candidate key of film2 (clause 3 fails). Exactly ONE 3NF violation, pinned to one rule.',
    },
    {
      kind: 'para',
      text: 'The violation is the hall card hiding inside the film table. film2 says Ravan → Beta → 80 seats → Joseph — a chain where the middle link decides the tail without any key in sight. If Beta’s seat count changes, every film screening in Beta must be edited. That is the update anomaly reborn inside the split design, one level down. The repair follows the discipline: split the violator into its own table, keep the determinant. film3(ftitle, fgenre, fminutes, hall, hour) keeps the film and screening cards. hallinfo(hall, seats, cname) takes the hall card whole, keyed by hall itself. The common attribute is hall, and hall+ covers hallinfo exactly. The pairwise test returns TRUE: lossless, computed.',
    },
    {
      kind: 'example',
      title: 'You price film2 at 3NF and perform the sweep',
      steps: [
        'Sol. Split: test each living rule against the three clauses.',
        'Take film2’s rules: F2, F6 (LHS ftitle) and F3 (LHS hall).',
        'Now, F2 and F6: ftitle+ = 7 attrs — superkey, clause 1: allowed.',
        'So, F3: clause 1 fails (hall+ = 3 of 7). Clause 2 fails (seats, cname non-prime). Clause 3 fails (hall in no key) — ONE violation.',
        'Take the repair: film3(ftitle, fgenre, fminutes, hall, hour) + hallinfo(hall, seats, cname). The hall card leaves whole.',
        'Hence the certificate: common hall, hall+ covers hallinfo — LOSSLESS. The ledger now lands on four tables.',
      ],
      answer: 'film2 carries exactly one 3NF violation (hall → seats, cname); the sweep splits it losslessly via hall',
    },
    {
      kind: 'para',
      text: 'Worth pausing on clause 2 and clause 3, because they are 3NF’s deliberate lenience and the exam prices both. Clause 2 (A prime) permits a non-superkey to decide a key attribute. Without it, no relation could ever carry overlapping candidate keys at 3NF strictness. Clause 3 (X inside a key) permits a key’s own subset to carry its facts. Without it, fee2’s own rule (mid, ftitle) → amount would read as transitive. The ledger’s climb happens to satisfy 3NF through clause 1 alone on every surviving rule. But the club is about to meet a relation where clause 2 is the only thing standing between 3NF and a lost rule: the circle, in the penultimate section.',
    },
    { kind: 'heading', text: 'BCNF: Every LHS a Superkey' },
    {
      kind: 'para',
      text: 'The top rung deletes 3NF’s lenience. No more permission slips — ever. Boyce-Codd normal form demands ONE clause for EVERY non-trivial FD: the LHS must be a superkey of that relation — not partially excused by a prime RHS, not excused by sitting inside a key. Named for Raymond Boyce, who sharpened the normal forms that Codd’s 1971 and 1972 papers had introduced, BCNF is 3NF with the exceptions removed. Whatever 3NF forgives, BCNF refuses. A relation can be in 3NF and still fail BCNF — the circle below is the canonical witness — and the difference is always the same shape: a non-superkey determining something.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Boyce-Codd normal form (BCNF)',
      text: 'A relation is in BCNF iff for every non-trivial FD X → A that holds in it, X is a superkey of that relation. In five-year-old words: every rule must be signed by a full key of the table it lives in. No full-key signature, no rule. One clause, no exceptions. Named for Raymond Boyce; Codd’s 1971-1972 papers introduced the first three normal forms, and BCNF tightens 3NF by dropping its prime-attribute and key-subset excuses.',
    },
    {
      kind: 'para',
      text: 'Audit the four tables the climb has produced — member2(3), film3(5), hallinfo(3), fee2(5) — one superkey check per living rule. member2: F1’s LHS mid closes at exactly member2’s three attributes — superkey. film3: F2 and F6’s LHS ftitle closes at all five of film3’s attributes — superkey. Note the projection helped: hall’s dependents are gone, so ftitle+ covers film3 completely. hallinfo: F3’s LHS hall closes at hallinfo’s three attributes — superkey. The hall card finally sits under its own determinant. fee2: F4’s LHS (mid, ftitle) and F5’s LHS slip both close at all five of fee2’s attributes — BOTH are superkeys, the dual key that 5.2’s lattice found. Four tables, every rule passing, ZERO violations. The ledger has reached BCNF.',
    },
    {
      kind: 'para',
      text: 'The census line, with its arithmetic: four tables carrying 3 + 5 + 3 + 5 = 16 attribute slots for a 13-attribute world. Three slots are spent on the glue keys that make the joins lossless — mid and ftitle appear twice; hall appears twice. That is the top of the ladder, and two properties certify it. Lossless: every split edge was tested — member2 via mid, film3/hallinfo via hall, fee2 via its pair. Dependency-preserving: the next derivation walks all six rules and finds each one a single-table home. The wide sheet’s 17 copies are gone. The fee bridge is honest. The club’s rules are all machine-checkable.',
    },
    {
      kind: 'derivation',
      title: 'The preservation projection: where each rule lives after BCNF',
      statement: 'A decomposition preserves an FD when some single table holds its LHS and RHS together — the rule can be declared and checked there. Project each of the six rules onto the BCNF schema.',
      steps: [
        { label: 'F1: mid → mname, mcity', explanation: 'all three attributes sit in member2 — enforced there, one check per member row.' },
        { label: 'F2: ftitle → fgenre, fminutes', explanation: 'all three sit in film3 — enforced there.' },
        { label: 'F3: hall → seats, cname', explanation: 'all three sit in hallinfo — the swept rule finally lives under its own determinant.' },
        { label: 'F4: (mid, ftitle) → amount, paid_on, slip', explanation: 'all five sit in fee2 — the fee rule checks inside the fee table.' },
        { label: 'F5: slip → mid, ftitle', explanation: 'all three sit in fee2 — the slip bridge checks inside the same table.' },
        { label: 'F6: ftitle → hall, hour', explanation: 'all three sit in film3 — the seasonal rule rides the film card.' },
        { label: 'The census', explanation: 'six rules, six single-table homes, no rule left homeless: preservation 6 of 6. The BCNF schema is lossless AND dependency-preserving. Both properties computed, not hoped.' },
      ],
      result: 'preservation 6 of 6 — F1 member2, F2 film3, F3 hallinfo, F4 fee2, F5 fee2, F6 film3',
    },
    {
      kind: 'table',
      caption: 'The FD-preservation projection: each rule and its single-table home in the BCNF schema — one home per rule, six of six.',
      head: ['Rule', 'The business law', 'Enforced in'],
      rows: [
        ['F1', 'mid → mname, mcity', 'member2'],
        ['F2', 'ftitle → fgenre, fminutes', 'film3'],
        ['F3', 'hall → seats, cname', 'hallinfo'],
        ['F4', '(mid, ftitle) → amount, paid_on, slip', 'fee2'],
        ['F5', 'slip → mid, ftitle', 'fee2'],
        ['F6', 'ftitle → hall, hour', 'film3'],
      ],
    },
    {
      kind: 'para',
      text: 'And here is the verdict the whole climb was aimed at: the machine has REDISCOVERED ch.4’s hand-built design. member2 is the member table. film3 is the film table carrying its season screening. hallinfo is the hall table with its caretaker. fee2 is the fee table. What ch.4 produced by design judgement — rectangles, diamonds, honest cardinalities — the ladder produced by law: test, split, certify, re-test. That correspondence is the deepest argument for normalization. The two independent routes agree. So the design was never taste — it was the unique honest shape of the club’s rules. What the ladder cannot promise is that every relation ends so happily. The circle is next, precisely to show the one price BCNF can charge.',
    },
    {
      kind: 'example',
      title: 'Audit fee2 at BCNF through both of its doors',
      steps: [
        'Sol. Split: find the keys by lattice, then test every living rule.',
        'Take the lattice over fee2’s five attributes: slip+ covers all 5, and (mid, ftitle)+ covers all 5. No proper subset of either does.',
        'Now, the candidate keys: exactly {slip} and {mid, ftitle} — the dual key.',
        'So, every living rule’s LHS is a superkey: F4 rides the pair, F5 rides the slip. The clause is satisfied from either door.',
        'Hence fee2 is BCNF-clean with two keys, not one — the top rung’s strictest law, passed twice over.',
      ],
      answer: 'fee2’s keys are {slip} and {mid, ftitle}; both LHS are superkeys — BCNF-clean from either door',
    },
    { kind: 'heading', text: 'The Circle Witness: When BCNF Costs Preservation' },
    {
      kind: 'para',
      text: 'Every split so far carried both certificates — lossless AND preserving — so the top rung has looked free. It is not. One small relation shows exactly where the bill arrives. Meet the club’s film circles. Think of after-school fan clubs, one per genre. Each membership row records which genre’s circle a member belongs to, and which staff curator leads that circle. The curator is a cid, NOT a member id. Each curator leads exactly one genre’s circle. The relation is circle(mid, genre, cid) — three attributes, two rules. G1 says (mid, genre) → cid: each membership names its curator. G2 says cid → genre: each curator leads one genre. Its shipped instance holds five rows: Ana in the classic circle led by c1, Ana in the drama circle led by c2, Bala in drama under c2, Cara in classic under c1, Cara in drama under c2.',
    },
    {
      kind: 'table',
      caption: 'The circle instance, verbatim — every (mid, genre) pair names its curator, and every curator maps to one genre. Read a row like a fan-club sign-up card.',
      head: ['mid', 'genre', 'cid'],
      rows: [
        ['m1', 'classic', 'c1'],
        ['m1', 'drama', 'c2'],
        ['m2', 'drama', 'c2'],
        ['m3', 'classic', 'c1'],
        ['m3', 'drama', 'c2'],
      ],
    },
    {
      kind: 'para',
      text: 'Run the census with the same machinery. The closures: cid+ = {cid, genre} — two attributes, so cid is NOT a superkey. (mid, genre)+ = all three. (mid, cid)+ = all three, because cid hands over genre. And (cid, genre)+ stalls at two — mid never follows. The key lattice over the three attributes therefore finds EXACTLY two candidate keys, {mid, genre} and {mid, cid}. Since every attribute sits in some key, ALL THREE attributes are prime. Now the BCNF test. G1’s LHS (mid, genre) is a key — superkey, allowed. G2’s LHS cid closes at two attributes — not a superkey: EXACTLY ONE BCNF violation. And here is the subtle part: G2 still passes 3NF, because its RHS genre is PRIME — clause 2 fires. The circle as it stands is IN 3NF, one violation away from BCNF. No non-prime attribute anywhere is left to excuse or to protect.',
    },
    { kind: 'figure', caption: 'The circle witness: two keys, all attributes prime, and the one BCNF violation (cid → genre). The split makes R1(cid, genre) + R2(mid, cid) — lossless via cid. But the struck-through rule (mid, genre) → cid is enforceable in no single table: preservation 1 of 2.', svg: db5CFig4() },
    {
      kind: 'para',
      text: 'BCNF refuses the lenience, so the club splits at the violation. R1(cid, genre) carries the curator card. R2(mid, cid) carries the membership card. The lossless test: the common attribute is cid, and cid+ covers R1 exactly — TRUE, the join is safe. But now run the preservation projection on the two rules. G2 lives wholly in R1 — enforced, checked, alive. G1 needs mid, genre AND cid together. R1 holds two of the three. R2 holds two of the three. NO table holds all three, so (mid, genre) → cid can no longer be declared anywhere. The preservation census reads 1 of 2, and the lost rule is not a formality. It was the rule that stopped a membership from naming a curator who does not lead that genre. After the split, R2 happily stores (m1, c1) — Ana paired with the classic curator in the drama row. Each table looks locally perfect. Only the cross-table join could catch it, and joins do not fire on write.',
    },
    {
      kind: 'para',
      text: 'The 3NF route keeps the whole circle — one table, lossless by definition, because nothing was split. Both rules stay enforceable in one place. It pays the redundancy price instead. The genre is stored once per membership, so the instance writes five genre cells for two distinct values — three redundant copies, the familiar anomaly exposure in miniature. Here is the exam trade, stated plainly. BCNF is lossless ALWAYS — the pairwise certificate can always be earned — but dependency preservation is NOT guaranteed. 3NF is lossless AND dependency-preserving by construction, at the price of some redundancy. Which route a club ships is a business judgement about which failure hurts more. The circle’s club would rather repeat genres than store curators it cannot cross-check.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The exam trade: BCNF vs 3NF',
      text: 'BCNF: lossless always; preservation NOT guaranteed — a rule may span two tables and become undeclarable (the circle loses (mid, genre) → cid). 3NF: lossless AND dependency-preserving always; the price is tolerated redundancy wherever clause 2 or clause 3 excused a rule. The two rungs disagree exactly when a non-superkey LHS determines only prime attributes. In five-year-old words: BCNF never drops rows, but it may drop a rule; 3NF never drops a rule, but it may repeat a fact.',
    },
    {
      kind: 'example',
      title: 'Walk the circle’s census end to end',
      steps: [
        'Sol. Split: closures, keys, violations, split, preservation.',
        'Take the closures: cid+ = 2 attrs; (mid, genre)+ = 3; (mid, cid)+ = 3; (cid, genre)+ = 2.',
        'Now, the lattice: exactly two candidate keys, {mid, genre} and {mid, cid} — all three attributes prime.',
        'So, the BCNF test: G1 passes (its LHS is a key). G2 fails (cid+ = 2) — exactly one violation, which 3NF excuses because genre is prime.',
        'Take the split: R1(cid, genre) + R2(mid, cid); common cid, cid+ covers R1 — LOSSLESS.',
        'Hence preservation 1 of 2: G2 lives in R1; G1 lives nowhere. The BCNF split’s price, computed.',
      ],
      answer: 'two keys, three primes, one BCNF violation; the split is lossless via cid and costs the FD (mid, genre) → cid — preservation 1 of 2',
    },
    { kind: 'heading', text: 'The Ladder Read at a Glance' },
    {
      kind: 'para',
      text: 'The whole climb compresses into one table, and the table is the revision sheet the exam actually rewards. Each rung names its law, the ledger’s computed verdict at that rung, and the split that repaired the failure. Read it bottom-up for the climb. Read it top-down for the audit.',
    },
    {
      kind: 'table',
      caption: 'The ladder census: each rung’s law, the ledger’s verdict, and the split that carried it upward — one line per rung.',
      head: ['Rung', 'The law (one clause)', 'The ledger’s verdict', 'The split'],
      rows: [
        ['1NF', 'every cell atomic — one value of one type', 'PASS: 65 atomic cells', 'none needed'],
        ['2NF', 'no non-prime attr follows a proper subset of a composite key', 'FAIL: 3 partial rules, 6 columns', 'member2(3) + film2(7) + fee2(5)'],
        ['3NF', 'every rule: superkey, or prime RHS, or key-subset LHS', 'FAIL on film2: 1 violation', 'film3(5) + hallinfo(3), lossless via hall'],
        ['BCNF', 'every FD’s LHS a superkey of its table', 'PASS: all four tables clean', 'none — the climb ends'],
      ],
    },
    {
      kind: 'para',
      text: 'Here is the final census line, assembled from the engine’s numbers. The ledger enters 1NF clean. 2NF fails on three partial rules carrying six non-prime columns, and the split makes member2, film2 and fee2 — lossless via mid and ftitle. The direct member/film edge is honestly FALSE, and fee2 bridges it. 3NF fails exactly once, on film2’s hall rule, and the sweep produces film3 and hallinfo — lossless via hall. BCNF passes on all four tables, 3 + 5 + 3 + 5 = 16 attribute slots, with preservation 6 of 6. Then the circle prices the top rung’s only known cost: a relation where the BCNF split is lossless but drops preservation to 1 of 2, and where 3NF keeps everything at the price of three redundant genre copies. One ladder, one honest bill.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'compute the candidate keys by lattice — every later test is phrased against them (the ledger: {slip} and {mid, ftitle});',
        'test 2NF: scan the rules for non-prime RHS led by proper subsets of composite keys — split each partial into its own table, key kept;',
        'certify every split with the pairwise lossless test (R1 ∩ R2 → R1 or R2) before committing — an honest FALSE means find the bridge;',
        'sweep 3NF clause by clause per table: superkey, or prime RHS, or key-subset LHS — split at the rule that fails all three;',
        'check BCNF (every LHS a superkey of its own table) and audit preservation (each rule one single-table home) — and if preservation breaks, weigh the circle’s trade before shipping.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the exams live',
      text: 'GATE’s CSE syllabus section 9 prices “Integrity constraints, normal forms”, and UGC-NET’s Computer Science unit 4 prices “Normalization: functional dependencies, normal forms” — the ladder IS that question bank’s spine. The recurring forms: test a given relation at 2NF/3NF/BCNF (the three-clause census, clause 3 the favourite trap); prove a split lossless by the pairwise test; decide 3NF vs BCNF on a small relation and justify with preservation. Examiners reward answers that COMPUTE the keys and closures before naming the rung. Reciting the laws earns half marks. Certifying the split earns all of them. Make the computation your habit: keys first, clauses next, verdict last.',
    },
    {
      kind: 'para',
      text: 'One habit closes the lesson, and it is the habit the whole chapter has been building: never name a normal form without a certificate. “It is in 3NF” is a hope. “Every rule passes — here are the keys, here are the clauses” is an answer. The club’s ladder produced four tables, sixteen slots, six enforced rules and zero lost rules. Every one of those numbers came from a computation you can re-run yourself. What remains for 5.4 is the rung the ladder hides: facts that repeat not by dependency but by independent multiplicity — Ana’s two phones and two companions — and the fourth normal form that prices them.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'First normal form', def: 'every cell holds one atomic value of one type — the ledger passes at 65 atomic cells. 1NF cures representation, not redundancy (the packed-phones anti-example is its refusal).' },
        { term: 'Second normal form', def: 'no non-prime attribute depends on a proper subset of a composite candidate key. The ledger fails with three partial rules carrying six non-prime RHS columns.' },
        { term: 'Partial dependency', def: 'a non-prime attribute determined by a proper subset of a composite key (mid alone already decides mname, mcity) — impossible under single-attribute keys like {slip}, which have no smaller piece.' },
        { term: 'Third normal form', def: 'every FD X → A allowed iff X is a superkey, OR A is prime, OR X lies inside some candidate key. The ledger’s film2 fails exactly once (hall → seats, cname).' },
        { term: 'Boyce-Codd normal form', def: 'the strictest rung: every non-trivial FD’s LHS is a superkey of its own table — named for Raymond Boyce, tightening the normal forms Codd introduced in 1971-1972 by dropping 3NF’s two excuses. The ledger passes on all four tables.' },
        { term: 'Lossless join', def: 'a decomposition that rejoins to exactly the original rows — certified pairwise by R1 ∩ R2 → R1 or R2. Every ladder split carries the certificate (member/fee via mid, film/fee via ftitle, hallinfo via hall).' },
        { term: 'Dependency preservation', def: 'every FD enforceable inside ONE table of the decomposition. The ledger’s BCNF keeps 6 of 6; the circle’s split only 1 of 2 — the property BCNF cannot promise.' },
        { term: 'Non-prime attribute', def: 'an attribute in no candidate key — 10 of the ledger’s 13. 2NF and 3NF exist to protect them, and the circle (all prime) shows why 3NF’s clause 2 exists.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The lossless-join pairwise test',
      latex: 'R_1 \\cap R_2 \\rightarrow R_1 \\;\\text{or}\\; R_1 \\cap R_2 \\rightarrow R_2',
      note: 'a split of R into R1 and R2 is lossless iff the common columns functionally decide one whole side — the certificate every ladder split carries. No certificate, no split.',
    },
    {
      kind: 'formula',
      name: 'The 3NF three-clause test',
      latex: 'X \\rightarrow A \\text{ allowed} \\iff X \\text{ superkey} \\;\\vee\\; A \\text{ prime} \\;\\vee\\; X \\subseteq \\text{some key}',
      note: 'one clause per excuse. BCNF deletes the second and third — which is exactly where the circle’s trade lives.',
    },
    {
      kind: 'formula',
      name: 'The BCNF law and the ladder’s output',
      latex: '\\forall\\, X \\rightarrow A:\\; X^+ = \\text{all attrs of its own table}; \\quad 3 + 5 + 3 + 5 = 16 \\text{ slots}',
      note: 'the top rung’s one clause, and the census line of the climb: four tables, lossless, preservation 6 of 6. Count the slots: 16.',
    },
    {
      kind: 'quiz',
      title: 'Self-check 5.3',
      items: [
        {
          q: 'The ladder’s second rung forbids what, exactly?',
          options: [
            'any attribute depending on the whole candidate key',
            'a non-prime attribute depending on a proper subset of a composite candidate key — a partial dependency',
            'any transitive chain between non-key attributes',
            'repeating groups and packed cells inside one column',
            'a candidate key carrying more than two attributes',
          ],
          answer: 1,
          explain: '2NF is defined against candidate keys. Full-key dependencies are healthy. Prime attributes are exempt. Single-attribute keys have no proper subsets. So the ban is precisely the partial dependency of non-prime attributes. Option 2 is 3NF’s law, option 3 is 1NF’s territory, option 0 describes the dependencies every key must have, and option 4 invents a width limit no law states.',
        },
        {
          q: 'The ledger’s 2NF census with respect to {mid, ftitle} counts what?',
          options: [
            'one partial rule: F1 only',
            'two partial rules carrying four columns',
            'six partial rules, one per non-prime attribute',
            'three partial rules — F1, F2, F6 — carrying six non-prime RHS columns',
            'none: {slip} is the only key the census needs',
          ],
          answer: 3,
          explain: 'the composite key’s proper subsets are {mid} and {ftitle}. The six-rule cover fires three partial rules — the member card, the film card, the screening card — whose RHS holds six non-prime columns: mname, mcity, fgenre, fminutes, hall, hour. Option 4 forgets 2NF is tested against EVERY candidate key; {slip} merely contributes zero partials. Options 0-2 miscount the cover’s rules.',
        },
        {
          q: 'Why is the DIRECT member2-film2 join not guaranteed lossless?',
          options: [
            'because the two tables carry too many columns between them',
            'because mid and ftitle are both varchar columns',
            'because the pairwise test only works on two-table decompositions',
            'because film2 still carried a 3NF violation at that point',
            'because their intersection is EMPTY — the test has nothing to examine; only the fee bridge, keyed by (mid, ftitle), carries the two cards together',
          ],
          answer: 4,
          explain: 'the pairwise theorem needs a common attribute set that functionally determines one side. member2 ∩ film2 = {}, so the test returns FALSE — nothing is certified on that edge. The 3-way assembly runs through fee2, whose pair key closes at all 13 attributes. Options 0-3 are folklore: column counts, types, decomposition size and the later 3NF state have no bearing on the test.',
        },
        {
          q: 'The circle’s BCNF split R1(cid, genre) + R2(mid, cid) is lossless — what does it cost?',
          options: [
            'the rule (mid, genre) → cid — enforceable in no single table, so preservation falls to 1 of 2',
            'the rule cid → genre, which dies with the split',
            'the candidate key {mid, cid}, which no longer closes',
            'losslessness itself — the join can now produce phantom rows',
            'nothing: with all three attributes prime, the split is free',
          ],
          answer: 0,
          explain: 'cid → genre lives wholly inside R1 and survives. The membership rule needs all three attributes, and no table holds them together — it becomes undeclarable, the preservation census reading 1 of 2. Losslessness is computed TRUE via cid. {mid, cid} remains R2’s key. Option 4 confuses prime attributes with rule survival — primeness is exactly why 3NF kept the circle whole.',
        },
        {
          q: 'State the exam trade exactly.',
          options: [
            'BCNF is lossless always but preservation is not guaranteed; 3NF is lossless AND dependency-preserving, at the price of some redundancy',
            '3NF is stricter than BCNF in every respect',
            'BCNF guarantees preservation but can lose rows in the join',
            'the two rungs always coincide on three-attribute relations',
            'losslessness and preservation are the same property under two names',
          ],
          answer: 0,
          explain: 'BCNF demands every LHS be a superkey — maximum decomposition, lossless by construction, but a rule can end up spanning two tables (the circle’s witness, preservation 1 of 2). 3NF’s second and third clauses deliberately keep such rules enforceable in one table — the circle stays whole — while tolerating the redundancy BCNF removes. Option 2 inverts the guarantee. Option 3 is refuted by exactly that three-attribute witness. Options 1 and 4 misstate both properties.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.3 — graded from first reading to design judgement',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the 1NF law and test the season ledger against it.',
              solution: [
                'Sol. Split: state the law, then sweep the instance.',
                'Take the law: every cell holds exactly one atomic value of one type. No lists. No packed strings.',
                'Now, sweep: 5 slips × 13 columns = 65 cells, each holding one value — one mid, one city, one amount, one date.',
                'So, the ledger PASSES 1NF. Packing Ana’s two phones into one member cell is the violation the law refuses.',
                'Hence 1NF is the entry rung: the ledger clears it and still carries 17 redundant copies — the higher rungs exist for what remains.',
              ],
              answer: 'the ledger is 1NF — 65 atomic cells; the disease is redundancy, not atomicity',
            },
            {
              q: 'Name the four rungs in climbing order and give one clause of each rung’s law.',
              solution: [
                'Sol. Split: climb bottom-up, one clause per rung.',
                'Take rung 1 — 1NF: every cell atomic, one value of one type.',
                'Now, rung 2 — 2NF: no non-prime attribute depends on a proper subset of a composite candidate key.',
                'So, rung 3 — 3NF: every FD X → A needs X superkey, or A prime, or X inside some candidate key.',
                'Hence rung 4 — BCNF: every non-trivial FD’s LHS is a superkey of its own table.',
              ],
              answer: '1NF atomic cells; 2NF no partials; 3NF superkey-or-prime-or-key-subset; BCNF every LHS a superkey',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Explain why no partial dependency is possible with respect to the candidate key {slip}.',
              solution: [
                'Sol. Split: define the disease, then test the key’s shape.',
                'Take the definition: a partial dependency needs a PROPER SUBSET of a composite key determining a non-prime attribute.',
                'Now, {slip} has one attribute — its only subset is itself, and the empty set determines nothing the club declares.',
                'So, no proper subset exists, and no partial can even form: every rule touching slip involves the WHOLE key (F5 does exactly that).',
                'Hence single-attribute keys are 2NF-safe by construction — the ledger’s partials all belong to {mid, ftitle}.',
              ],
              answer: 'a single-attribute key has no proper subsets — {slip} contributes zero partials',
            },
            {
              q: 'List the partial dependencies with respect to {mid, ftitle} and count the non-prime RHS columns.',
              solution: [
                'Sol. Split: scan the six-rule cover for proper subsets of the key.',
                'Take the proper subsets: {mid} and {ftitle}.',
                'Now, the rules they lead: F1 (mid → mname, mcity), F2 (ftitle → fgenre, fminutes), F6 (ftitle → hall, hour) — three partial rules.',
                'So, their RHS carries six non-prime columns: mname, mcity, fgenre, fminutes, hall, hour.',
                'Check F3: seats and cname follow ftitle only THROUGH hall inside film2 — hall’s dependents, collected at 3NF, not direct partials.',
                'Hence the census: 3 partial rules, 6 non-prime RHS columns — the ledger is not 2NF.',
              ],
              answer: 'F1, F2, F6 — three partial rules carrying six non-prime columns',
            },
            {
              q: 'State the lossless-join pairwise theorem and apply it to the member2-fee2 split.',
              solution: [
                'Sol. Split: state the theorem, then compute both sides.',
                'Take the theorem: a split of R into R1 and R2 is lossless iff R1 ∩ R2 → R1 or R1 ∩ R2 → R2.',
                'Now, member2 ∩ fee2 = {mid} — the common attribute.',
                'So, compute mid+: {mid, mname, mcity} — it covers member2’s three attributes entirely.',
                'Hence the common column decides one whole side: the split is LOSSLESS, and the certificate is mid itself.',
              ],
              answer: 'R1 ∩ R2 → R1 or R2; mid+ covers member2 — lossless: TRUE',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Run the 3NF three-clause test on film2 and find its violation.',
              figures: [{ caption: 'Film2’s 3NF census: F2 and F6 pass on the ftitle superkey. F3 fails all three clauses — the one violation, computed.', svg: db5CSol1() }],
              solution: [
                'Sol. Split: collect the rules living in film2, then test each clause.',
                'Take film2 = (ftitle, fgenre, fminutes, hall, hour, seats, cname): F2, F6 live there (LHS ftitle) and F3 lives there (hall → seats, cname).',
                'Now, F2 and F6: ftitle+ = all 7 attrs — superkey, clause 1: allowed.',
                'So, F3: hall+ = {hall, seats, cname} — 3 of 7, not a superkey (clause 1 fails). Seats, cname are non-prime in film2, whose only key is {ftitle} (clause 2 fails). And hall sits in no candidate key (clause 3 fails).',
                'Hence film2 carries EXACTLY ONE 3NF violation — hall → seats, cname — and one split cures it.',
              ],
              answer: 'one violation: F3 (hall → seats, cname) — hall not a superkey, RHS non-prime, LHS in no key',
            },
            {
              q: 'Perform the 3NF split of film2 and certify it lossless.',
              solution: [
                'Sol. Split: split at the violator, keep the determinant, run the pairwise test.',
                'Take the split: film3(ftitle, fgenre, fminutes, hall, hour) + hallinfo(hall, seats, cname) — the hall card leaves whole.',
                'Now, the common attribute: film3 ∩ hallinfo = {hall}.',
                'So, hall+ = {hall, seats, cname} covers hallinfo exactly — the common column decides one side: LOSSLESS, computed TRUE.',
                'Hence the ledger lands on four tables: member2(3) + film3(5) + hallinfo(3) + fee2(5) — the sweep complete.',
              ],
              answer: 'film3(5) + hallinfo(3), lossless via hall — four tables now',
            },
            {
              q: 'The direct member2-film2 pairwise test returns FALSE. Explain why the 2NF decomposition is still lossless.',
              solution: [
                'Sol. Split: run the test honestly, then find the bridge.',
                'Take the direct pair: member2 ∩ film2 = {} — the empty intersection determines nothing, so the test returns FALSE.',
                'Now, that does NOT condemn the split: the theorem certifies pairs. The assembly of a three-table decomposition runs through the table holding the participants together.',
                'So, fee2 holds mid and ftitle together, and (mid, ftitle)+ = all 13 attrs — the bridge is a key of the union.',
                'Hence member2 joined with fee2 joined with film2 rebuilds the ledger exactly; the uncertified direct edge was never the assembly path.',
              ],
              answer: 'the direct test fails on the empty intersection — fee2, keyed by (mid, ftitle), is the certified bridge',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Audit fee2 at BCNF: find its candidate keys and check every rule’s LHS.',
              figures: [{ caption: 'Fee2’s dual key: slip+ and (mid, ftitle)+ both cover the five fee attributes — BCNF-clean from either door.', svg: db5CSol2() }],
              solution: [
                'Sol. Split: find the keys by lattice, then test each living rule.',
                'Take the lattice over fee2’s five attributes: slip+ covers all 5; (mid, ftitle)+ covers all 5; no proper subset of either closes.',
                'Now, the candidate keys: exactly {slip} and {mid, ftitle} — the dual key.',
                'So, the living rules: F4 ((mid, ftitle) → amount, paid_on, slip) and F5 (slip → mid, ftitle) — both LHS are candidate keys, hence superkeys.',
                'Hence fee2 is BCNF-clean through either door: the slip door and the pair door.',
              ],
              answer: 'keys {slip} and {mid, ftitle}; F4 and F5 both pass — fee2 is BCNF-clean from either door',
            },
            {
              q: 'Compute the FD-preservation projection of the BCNF schema and give the census.',
              solution: [
                'Sol. Split: for each of the six rules, find the one table holding LHS and RHS together.',
                'Take F1 (mid → mname, mcity): all three attrs sit in member2.',
                'Now, F2 and F6: ftitle’s film and screening cards sit wholly in film3.',
                'So, F3 sits in hallinfo, and F4 and F5 sit in fee2 — every rule lands in exactly one home.',
                'Hence the preservation census: 6 of 6. The BCNF schema is dependency-preserving; no rule needs a cross-table join to be enforced.',
              ],
              answer: '6 of 6 — F1 member2, F2 film3, F3 hallinfo, F4 fee2, F5 fee2, F6 film3',
            },
            {
              q: 'Reconcile the slot arithmetic: the ledger row carries 13 columns; the BCNF schema carries 3 + 5 + 3 + 5 = 16 slots. Why is the BCNF design still the storage win?',
              solution: [
                'Sol. Split: count both designs honestly, then price the difference.',
                'Take the ledger: one 13-column row shape — S slips cost 13 × S cells (5.1’s scaling law).',
                'Now, the BCNF schema: 16 slots — three MORE than 13, spent on the glue keys (mid and ftitle repeated, hall repeated) that make the joins lossless.',
                'So, the fixed entity tables cost 36 cells once and each fee costs 5: 36 + 5S — cheaper already at S = 5 (61 vs 65), the gap growing 8 cells per slip.',
                'Hence the +3 slots are the bargain of the chapter: they buy lossless joins, 6-of-6 preservation and zero fact-copies.',
              ],
              answer: '16 slots vs 13 columns — +3 glue slots buy losslessness and preservation; 36 + 5S beats 13S from 5 slips on',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Compute the circle’s key census: cid+, the lattice over its three attributes, and the prime census.',
              solution: [
                'Sol. Split: closures first, then the 7-subset lattice.',
                'Take the closures: cid+ = {cid, genre} (2 attrs — G2 fires); (mid, genre)+ = all 3; (mid, cid)+ = all 3 (cid hands over genre); (cid, genre)+ = 2 — mid never follows.',
                'Now, the superkeys: {mid, genre}, {mid, cid} and the full set; the minimal ones are the candidate keys.',
                'So, the keys are exactly {mid, genre} and {mid, cid} — and every attribute sits in some key: all 3 prime.',
                'Hence a 3-attribute relation with NO non-prime attribute — remember that for the 3NF verdict.',
              ],
              answer: 'keys {mid, genre} and {mid, cid}; cid+ = 2 attrs; all three attributes prime',
            },
            {
              q: 'Split the circle to BCNF and compute both the lossless test and the preservation census.',
              figures: [{ caption: 'The preservation census: the ledger keeps 6 of 6. The circle split keeps only G2 in R1, while G1 is enforceable in no table — 1 of 2.', svg: db5CSol3() }],
              solution: [
                'Sol. Split: split at the violation, test the join, count surviving rules.',
                'Take the violation: cid → genre (cid+ = 2, not a superkey) — BCNF demands R1(cid, genre) + R2(mid, cid).',
                'Now, the lossless test: common = {cid}, and cid+ covers R1 — TRUE, the rejoin is safe.',
                'So, preservation: G2 lives wholly in R1 and survives; G1 needs mid, genre AND cid — no table holds all three — LOST.',
                'Hence the census: preservation 1 of 2. BCNF bought the split with one rule’s enforceability; the 3NF route keeps both rules at the price of three redundant genre copies.',
              ],
              answer: 'split lossless via cid; preservation 1 of 2 — (mid, genre) → cid is lost',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove: a relation in which EVERY attribute is prime is automatically in 3NF — then show the circle satisfies the antecedent yet fails BCNF.',
              solution: [
                'Sol. Split: test the claim clause by clause, then apply the witness.',
                'Take 3NF’s test: X → A is allowed iff X is a superkey, OR A is prime, OR X lies inside some candidate key.',
                'Now, if EVERY attribute is prime, the middle clause fires unconditionally: every RHS is prime, so EVERY rule is allowed — the relation is 3NF whatever its rules say.',
                'So, the circle is the witness: all 3 attributes prime, so its one non-superkey rule (cid → genre) passes 3NF automatically — the relation IS 3NF.',
                'Hence the antecedent guarantees 3NF — but BCNF still demands each LHS be a superkey, and cid+ = 2 attrs: the circle fails BCNF, which is exactly the gap the two rungs disagree over.',
              ],
              answer: 'all-prime guarantees 3NF (clause 2 fires for every rule); BCNF still refuses cid → genre — the circle shows both facts',
            },
            {
              q: 'The club must ship the circle one way. Argue 3NF vs BCNF, and state the general condition under which the two rungs disagree.',
              solution: [
                'Sol. Split: price each route for the club, then generalize.',
                'Take the 3NF route: keep the whole circle — lossless (nothing split), preserving (both rules enforced in one table), at the redundancy price: 5 genre cells for 2 distinct values, 3 copies, the familiar anomaly exposure in miniature.',
                'Now, the BCNF route: R1 + R2 kills the copies but drops (mid, genre) → cid — a corrupt membership could then pair any curator with any genre, and no single table would refuse it.',
                'So, the club ships 3NF: a membership table that lies about curators is worse than a table that repeats genres.',
                'Hence the general condition: the rungs disagree exactly when a non-superkey LHS determines only PRIME attributes — clause 2’s territory; the exam trade: BCNF lossless always, preservation not guaranteed; 3NF both, plus redundancy.',
              ],
              answer: 'ship 3NF (preserve both rules, pay in copies); the rungs disagree iff a non-superkey LHS determines only prime attrs',
            },
          ],
        },
      ],
    },
  ],
}
