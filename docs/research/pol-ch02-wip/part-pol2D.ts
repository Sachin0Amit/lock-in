import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat D palette + font — the DLD slate 11-hex set ONLY               */
/* ------------------------------------------------------------------ */
const c2D = {
  ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155',
  amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb',
  panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8',
  white: '#ffffff', paper: '#ffffff',
}
const f2D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2D = (v: number): number => Math.round(v * 10) / 10

const pol2DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2D(x)}" y="${r2D(y)}" font-family="${f2D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol2DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2D(x1)}" y1="${r2D(y1)}" x2="${r2D(x2)}" y2="${r2D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol2DDot = (x: number, y: number, color = c2D.ink, r = 4): string =>
  `<circle cx="${r2D(x)}" cy="${r2D(y)}" r="${r}" fill="${color}"/>`

const pol2DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2D(x)}" y="${r2D(y)}" width="${r2D(w)}" height="${r2D(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2D(x)}" y="${r2D(y)}" width="${r2D(w)}" height="${r2D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2DBar = pol2DRect

const pol2DArrow = (x1: number, y1: number, x2: number, y2: number, color = c2D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol2DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2D(x2)},${r2D(y2)} ${r2D(bx + px * 4.5)},${r2D(by + py * 4.5)} ${r2D(bx - px * 4.5)},${r2D(by - py * 4.5)}" fill="${color}"/>`
}

const pol2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* computed-width pill: width derived from the label so text never overflows */
const pol2DPill = (x: number, y: number, label: string, size = 9.5, fill = c2D.white, stroke = c2D.sep, txtColor = c2D.ink, weight = '700'): string => {
  const w = Math.round(label.length * size * 0.62 + 14)
  const h = Math.round(size + 10)
  return pol2DRrect(x, y, w, h, h / 2, fill, stroke, 1.6) +
    `<text x="${r2D(x + w / 2)}" y="${r2D(y + h / 2 + size * 0.36)}" font-family="${f2D}" font-size="${size}" fill="${txtColor}" text-anchor="middle" font-weight="${weight}">${label}</text>`
}

/* number badge: dark ink on a light disc, the semantic colour on the RING */
const pol2DBadge = (cx: number, cy: number, n: string, ring = c2D.amber, rad = 12): string =>
  `<circle cx="${r2D(cx)}" cy="${r2D(cy)}" r="${rad}" fill="${c2D.white}" stroke="${ring}" stroke-width="2.4"/>` +
  `<text x="${r2D(cx)}" y="${r2D(cy + 4.2)}" font-family="${f2D}" font-size="11" fill="${c2D.ink}" text-anchor="middle" font-weight="700">${n}</text>`

/* ------------------------------------------------------------------ */
/* Fig1 — the two models panel: the wall vs the equal-distance ruler   */
/* ------------------------------------------------------------------ */
const pol2DFig1 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'two models of the secular state: the wall and the ruler', 13.5, c2D.ink, 'middle', '700'))
  /* LEFT: the wall */
  p.push(pol2DRrect(55, 60, 390, 272, 12, c2D.panel, c2D.red, 2))
  p.push(pol2DTxt(250, 88, 'THE WALL — strict separation', 12.5, c2D.red, 'middle', '700'))
  p.push(pol2DRect(85, 120, 120, 44, c2D.white, c2D.ink, 1.8))
  p.push(pol2DTxt(145, 146, 'THE STATE', 12, c2D.ink, 'middle', '700'))
  p.push(pol2DRect(295, 120, 120, 44, c2D.white, c2D.ink, 1.8))
  p.push(pol2DTxt(355, 146, 'RELIGION', 12, c2D.ink, 'middle', '700'))
  const bricks: string[] = []
  for (let i = 0; i < 8; i++) {
    bricks.push(pol2DRect(220, 118 + i * 17, 60, 15, c2D.red, c2D.white, 1.2))
  }
  p.push(bricks.join(''))
  p.push(pol2DPill(85, 200, 'fund: no', 9.5, c2D.white, c2D.red, c2D.red))
  p.push(pol2DPill(295, 200, 'teach: no', 9.5, c2D.white, c2D.red, c2D.red))
  p.push(pol2DTxt(250, 268, 'no law, no coin, no classroom crosses', 11, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(250, 290, 'one verdict, every case: hands off both', 11, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(250, 306, 'ratified into text: 15 December 1791 (US);', 10.5, c2D.mid, 'middle'))
  p.push(pol2DTxt(250, 322, '9 December 1905 (France, Article 2)', 10.5, c2D.mid, 'middle'))
  /* RIGHT: principled distance */
  p.push(pol2DRrect(445, 60, 380, 272, 12, c2D.panel, c2D.teal, 2))
  p.push(pol2DTxt(635, 88, 'PRINCIPLED DISTANCE — the ruler', 12.5, c2D.teal, 'middle', '700'))
  p.push(`<circle cx="635" cy="160" r="27" fill="${c2D.white}" stroke="${c2D.ink}" stroke-width="2.4"/>`)
  p.push(pol2DTxt(635, 164, 'STATE', 11.5, c2D.ink, 'middle', '700'))
  /* three equal spokes from the disc EDGE (r = 27) outward, length 130 - 27 = 103 */
  p.push(pol2DLine(625.8, 185.4, 590.5, 282.2, c2D.teal, 1.8, '6 4'))
  p.push(pol2DLine(635, 187, 635, 290, c2D.teal, 1.8, '6 4'))
  p.push(pol2DLine(644.2, 185.4, 679.5, 282.2, c2D.teal, 1.8, '6 4'))
  p.push(`<circle cx="590.5" cy="282.2" r="16" fill="${c2D.white}" stroke="${c2D.ink}" stroke-width="1.8"/>`)
  p.push(`<circle cx="635" cy="290" r="16" fill="${c2D.white}" stroke="${c2D.ink}" stroke-width="1.8"/>`)
  p.push(`<circle cx="679.5" cy="282.2" r="16" fill="${c2D.white}" stroke="${c2D.ink}" stroke-width="1.8"/>`)
  p.push(pol2DTxt(590.5, 286.4, 'R1', 11, c2D.ink, 'middle', '700'))
  p.push(pol2DTxt(635, 294.2, 'R2', 11, c2D.ink, 'middle', '700'))
  p.push(pol2DTxt(679.5, 286.4, 'R3', 11, c2D.ink, 'middle', '700'))
  p.push(pol2DPill(544, 224, 'intervene', 9.5, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DPill(668, 224, 'equal aid', 9.5, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DTxt(635, 216, 'd1 = d2 = d3, judged context by context', 10.5, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(635, 318, 'equal distance from every religion — never hostile, never merged', 10.5, c2D.tealInk, 'middle'))
  /* verdict pills */
  p.push(pol2DPill(150, 366, 'the wall: one hand, every case', 10, c2D.white, c2D.red, c2D.red))
  p.push(pol2DPill(507, 366, 'the ruler: equal distance, case by case', 10, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DTxt(440, 430, 'both are secular: the wall forbids the contact, the ruler prices the contact by context', 12.5, c2D.orange, 'middle', '700'))
  p.push(pol2DTxt(440, 452, 'the ledger below runs 4 scenarios × 2 models = 8 verdict cells', 11, c2D.mid, 'middle'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Fig2 — the Articles 25–28 map with the Art-28 three-part ladder     */
/* ------------------------------------------------------------------ */
const pol2DFig2 = (o: { aria: string }): string => {
  const W = 880, H = 500
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'the Articles 25–28 census: what each article does', 13.5, c2D.ink, 'middle', '700'))
  const arts: Array<[number, string, string, string, string, string, string]> = [
    [50, '25', 'freedom of conscience —', 'profess, practise, propagate', 'freely, and in community', 'the liberty line', c2D.teal],
    [260, '26', 'every denomination manages', 'its religious affairs: matters,', 'institutions, and property', 'the management line', c2D.green],
    [470, '27', 'no person is compelled to', 'pay taxes whose proceeds', 'promote any religion', 'the money line', c2D.amber],
    [680, '28', 'religious instruction in', 'state-funded institutions:', 'the three-part rule (below)', 'the instruction line', c2D.orange],
  ]
  for (const [x, n, l1, l2, l3, role, ring] of arts) {
    p.push(pol2DRrect(x, 64, 200, 150, 12, c2D.panel, ring, 2))
    p.push(pol2DBadge(x + 26, 92, n, ring))
    p.push(pol2DTxt(x + 100, 118, l1, 11, c2D.tealInk, 'middle'))
    p.push(pol2DTxt(x + 100, 136, l2, 11, c2D.tealInk, 'middle'))
    p.push(pol2DTxt(x + 100, 154, l3, 11, c2D.tealInk, 'middle'))
    p.push(pol2DTxt(x + 100, 186, role, 10, c2D.mid, 'middle', '700'))
  }
  /* the Article 28 ladder */
  p.push(pol2DTxt(440, 254, 'ARTICLE 28 — the three-part religious-instruction ladder', 12.5, c2D.orange, 'middle', '700'))
  const rungs: Array<[number, string, string]> = [
    [276, '1', 'institutions wholly maintained out of State funds — religious instruction is prohibited outright'],
    [324, '2', 'State-aided institutions — attendance is voluntary; nobody takes part without their own consent'],
    [372, '3', 'recognised or aided, a child under 14 — no religious instruction without the guardian\u2019s consent'],
  ]
  for (const [y, n, text] of rungs) {
    p.push(pol2DRect(100, y, 680, 40, c2D.white, c2D.sep, 1.4))
    p.push(pol2DBadge(132, y + 20, n, c2D.orange, 11))
    p.push(pol2DTxt(160, y + 24, text, 11.5, c2D.tealInk, 'start'))
  }
  p.push(pol2DArrow(440, 316, 440, 320, c2D.orange, 2))
  p.push(pol2DPill(180, 434, 'Articles 29–30(2): minority cultural-educational rights; equal aid, no discrimination', 9.5, c2D.white, c2D.amber, c2D.amber))
  p.push(pol2DTxt(440, 484, 'read the four articles as one instrument: conscience open, affairs managed inside, money out, instruction tiered', 12, c2D.tealInk, 'middle', '700'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Fig3 — the theorists register: five cards on one arc                */
/* ------------------------------------------------------------------ */
const pol2DFig3 = (o: { aria: string }): string => {
  const W = 880, H = 392
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'nationalism\u2019s theorists: the register, 1780 \u2192 2000', 13.5, c2D.ink, 'middle', '700'))
  p.push(pol2DArrow(60, 66, 820, 66, c2D.mid, 1.8))
  p.push(pol2DTxt(440, 54, 'the long arc: grown \u2192 willed \u2192 demanded \u2192 imagined \u2192 inherited', 10.5, c2D.mid, 'middle'))
  const cards: Array<[number, string, string, string[], string, string]> = [
    [55, 'Herder', '1744\u20131803', ['the Volksgeist: each nation\u2019s', 'spirit lives in its language —', 'nations are grown, not built'], 'the romantic source', c2D.amber],
    [215, 'Renan', 'Sorbonne, 11 March 1882', ['a daily plebiscite: memories', 'kept, forgetting consented —', 'the will makes the nation'], 'the will', c2D.teal],
    [375, 'Gellner', 'Nations and Nationalism, 1983', ['industrial society demands one', 'shared high culture: political', 'and national unit congruent'], 'the industrial need', c2D.orange],
    [535, 'Anderson', 'Imagined Communities, 1983', ['print-capitalism: strangers', 'imagine one community via', 'the paper\u2019s simultaneity'], 'the media', c2D.green],
    [695, 'Smith', 'ethno-symbolism', ['nations draw on pre-existing', 'ethnic cores: symbols, myths', 'and memories, recycled'], 'the middle path', c2D.mid],
  ]
  for (const [x, name, dates, lines, pill, ring] of cards) {
    p.push(pol2DRrect(x, 92, 150, 208, 12, c2D.white, ring, 2))
    p.push(pol2DTxt(x + 75, 122, name, 12.5, c2D.ink, 'middle', '700'))
    p.push(pol2DTxt(x + 75, 144, dates, 9.5, c2D.mid, 'middle'))
    p.push(pol2DLine(x + 20, 158, x + 130, 158, ring, 1.4))
    lines.forEach((l, k) => p.push(pol2DTxt(x + 75, 180 + k * 17, l, 10.5, c2D.tealInk, 'middle')))
    p.push(pol2DPill(x + 9, 262, pill, 9.5, c2D.white, ring, ring))
  }
  p.push(pol2DTxt(440, 336, 'the register reads left to right: the nation is GROWN, WILLED, DEMANDED, IMAGINED, INHERITED', 12, c2D.orange, 'middle', '700'))
  p.push(pol2DTxt(440, 362, 'the standing grid runs across all five: civic versus ethnic — every theory takes a side on the glue question', 11, c2D.tealInk, 'middle'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Fig4 — the morning-paper census grid                                */
/* ------------------------------------------------------------------ */
const pol2DFig4 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'the morning paper, censused: 10 stories, 8 unknown, 1 shared ritual', 13.5, c2D.ink, 'middle', '700'))
  const cells: Array<[number, string, string, string]> = [
    [1, 'the monsoon', 'front', 'unk'], [2, 'a foreign', 'election', 'unk'], [3, 'the rupee\u2019s', 'week', 'unk'], [4, 'an opera', 'premiere', 'unk'], [5, 'a railway', 'bill', 'unk'],
    [6, 'a cricket', 'score', 'unk'], [7, 'a border', 'talks row', 'unk'], [8, 'the budget\u2019s', 'numbers', 'unk'], [9, 'your street\u2019s', 'market day', 'local'], [10, 'the reading', 'itself', 'ritual'],
  ]
  for (const [n, l1, l2, kind] of cells) {
    const col = (n - 1) % 5, row = Math.floor((n - 1) / 5)
    const x = 108 + col * 136, y = 70 + row * 106
    const fill = kind === 'unk' ? c2D.panel : c2D.white
    const ring = kind === 'unk' ? c2D.sep : kind === 'local' ? c2D.green : c2D.teal
    const ink = kind === 'unk' ? c2D.tealInk : ring
    p.push(pol2DRrect(x, y, 120, 90, 10, fill, ring, kind === 'unk' ? 1.4 : 2.4))
    p.push(pol2DBadge(x + 20, y + 20, String(n), ring, 10))
    p.push(pol2DTxt(x + 60, y + 50, l1, 11, ink, 'middle', kind === 'unk' ? '600' : '700'))
    p.push(pol2DTxt(x + 60, y + 66, l2, 11, ink, 'middle', kind === 'unk' ? '600' : '700'))
    if (kind !== 'unk') p.push(pol2DTxt(x + 60, y + 82, kind === 'local' ? 'yours' : 'everybody\u2019s, at once', 9.5, c2D.mid, 'middle', '700'))
  }
  /* legend + the subtraction */
  p.push(pol2DPill(128, 306, '8 unknown — shared by situation', 9.5, c2D.panel, c2D.sep, c2D.tealInk))
  p.push(pol2DPill(352, 306, '1 local — yours', 9.5, c2D.white, c2D.green, c2D.green))
  p.push(pol2DPill(478, 306, '1 ritual — everybody\u2019s, at once', 9.5, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DTxt(440, 372, '10 \u2212 8 = 2 stories touch the reader directly; the other 8 are shared', 12.5, c2D.tealInk, 'middle', '700'))
  p.push(pol2DTxt(440, 398, 'the paper does not inform you about the 8 — it makes you read them at the same time as strangers do', 11.5, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(440, 444, 'simultaneity, not acquaintance, is the glue: the imagined community\u2019s arithmetic', 12.5, c2D.orange, 'middle', '700'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Fig5 — the INC founding card                                        */
/* ------------------------------------------------------------------ */
const pol2DFig5 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'the INC founding census: 28–31 December 1885, Bombay', 13.5, c2D.ink, 'middle', '700'))
  p.push(pol2DRrect(150, 60, 580, 92, 12, c2D.white, c2D.amber, 2))
  p.push(pol2DTxt(440, 94, 'GOKULDAS TEJPAL SANSKRIT COLLEGE, BOMBAY', 12.5, c2D.ink, 'middle', '700'))
  p.push(pol2DTxt(440, 120, 'first session: 28 December 1885 — 31 December 1885 (four days)', 11.5, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(440, 180, 'the delegates: 72 dots, one per delegate', 11.5, c2D.tealInk, 'middle'))
  const cols = ['#059669', '#2563eb', '#d97706', '#7c3aed']
  for (let i = 0; i < 72; i++) {
    const x = 232 + (i % 12) * 36, y = 210 + Math.floor(i / 12) * 28
    p.push(pol2DDot(x, y, cols[i % 4], 6))
  }
  p.push(pol2DPill(198, 388, 'W. C. Bonnerjee — first president', 10.5, c2D.white, c2D.amber, c2D.amber))
  p.push(pol2DPill(467, 388, 'A. O. Hume — founder-secretary', 10.5, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DTxt(440, 444, 'a civic claim from the start: delegates from across the country, one organisation, one platform', 12, c2D.orange, 'middle', '700'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Sol1 — theorists placement (the L2 worked solution)                 */
/* ------------------------------------------------------------------ */
const pol2DSol1 = (o: { aria: string }): string => {
  const W = 780, H = 380
  const p: string[] = []
  p.push(pol2DTxt(390, 30, 'placement: the four claims to their theorists', 13.5, c2D.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['language carries the nation\u2019s spirit', 'Herder · the Volksgeist', c2D.amber],
    ['the political and the national unit should be congruent', 'Gellner · 1983', c2D.orange],
    ['imagined communities via print-capitalism', 'Anderson · 1983', c2D.green],
    ['nations grown from pre-existing ethnic cores', 'Smith · ethno-symbolism', c2D.mid],
  ]
  let y = 70
  for (let i = 0; i < rows.length; i++) {
    const [quote, theorist, ring] = rows[i]
    p.push(pol2DRect(50, y, 680, 56, c2D.panel, c2D.sep, 1.4))
    p.push(pol2DBadge(80, y + 28, String(i + 1), ring, 11))
    p.push(pol2DTxt(100, y + 33, '\u201c' + quote + '\u201d', 11.5, c2D.tealInk, 'start'))
    p.push(pol2DPill(480, y + 13, theorist, 9.5, c2D.white, ring, ring))
    y += 66
  }
  p.push(pol2DTxt(390, 356, 'the register holds five slots — these four, plus Renan\u2019s daily plebiscite', 12, c2D.orange, 'middle', '700'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Sol2 — the ledger verdicts (the L3 worked solution)                 */
/* ------------------------------------------------------------------ */
const pol2DSol2 = (o: { aria: string }): string => {
  const W = 900, H = 400
  const p: string[] = []
  p.push(pol2DTxt(450, 30, 'the four-scenario ledger: 4 scenarios × 2 models = 8 verdict cells', 13.5, c2D.ink, 'middle', '700'))
  p.push(pol2DTxt(180, 90, 'SCENARIO', 11, c2D.mid, 'middle', '700'))
  p.push(pol2DTxt(476, 90, 'THE WALL', 11, c2D.red, 'middle', '700'))
  p.push(pol2DTxt(702, 90, 'PRINCIPLED DISTANCE', 11, c2D.teal, 'middle', '700'))
  const rows: Array<[string, string, string, string, string]> = [
    ['a school lunch that ignores', 'a religious fast day', 'no exception: one menu for all', 'a fast-day menu — accommodation', c2D.green],
    ['an annual grant to a', 'temple\u2019s festival', 'no grant to any cult', 'grant it — and equally to others', c2D.amber],
    ['a religious procession', 'on a public road', 'close nothing for worship', 'regulate traffic, not faith', c2D.orange],
    ['reforming the personal', 'laws of one community', 'silence — law cannot touch it', 'reform, on uniform-justice grounds', c2D.teal],
  ]
  let y = 104
  for (const [s1, s2, wall, dist, ring] of rows) {
    p.push(pol2DRect(40, y, 830, 50, y % 2 === 0 ? c2D.panel : c2D.white, c2D.sep, 1.2))
    p.push(pol2DTxt(60, y + 20, s1, 11, c2D.tealInk, 'start'))
    p.push(pol2DTxt(60, y + 36, s2, 11, c2D.tealInk, 'start'))
    p.push(pol2DPill(380, y + 9, wall, 9.5, c2D.white, c2D.red, c2D.red))
    p.push(pol2DPill(600, y + 9, dist, 9.5, c2D.white, c2D.teal, c2D.teal))
    y += 58
  }
  p.push(pol2DTxt(450, 356, 'the wall prices ONE answer four times; the ruler prices four answers — 8 cells, 2 models', 12, c2D.orange, 'middle', '700'))
  p.push(pol2DTxt(450, 380, 'both verdict columns are secular; they differ only on what the state\u2019s hands may do', 11, c2D.tealInk, 'middle'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Sol3 — the plebiscite ledger (the L4 worked solution)               */
/* ------------------------------------------------------------------ */
const pol2DSol3 = (o: { aria: string }): string => {
  const W = 780, H = 420
  const p: string[] = []
  p.push(pol2DTxt(390, 30, 'the plebiscite ledger: 6 daily renewals', 13.5, c2D.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['tax', 'the citizen funds the state again — voluntarily, annually', c2D.teal],
    ['ballot', 'the vote is cast again, counting every adult anew', c2D.green],
    ['language', 'the tongue is spoken at home and in the street alike', c2D.amber],
    ['road', 'the same streets are walked, shared with strangers', c2D.orange],
    ['anthem', 'the same verse is sung, knowing strangers sing it too', c2D.mid],
    ['law', 'the same rules are obeyed as one\u2019s own, not imposed', c2D.red],
  ]
  let y = 64
  for (let i = 0; i < rows.length; i++) {
    const [name, gloss, ring] = rows[i]
    p.push(pol2DRect(60, y, 660, 42, i % 2 === 0 ? c2D.panel : c2D.white, c2D.sep, 1.2))
    p.push(pol2DBadge(90, y + 21, String(i + 1), ring, 11))
    p.push(pol2DTxt(112, y + 20, name.toUpperCase(), 11.5, ring, 'start', '700'))
    p.push(pol2DTxt(112, y + 35, gloss, 10.5, c2D.tealInk, 'start'))
    y += 50
  }
  p.push(pol2DTxt(390, 382, 'none of the six is a birthright — each is a daily act, renewed or lost', 12.5, c2D.orange, 'middle', '700'))
  p.push(pol2DTxt(390, 404, 'the ledger is Renan\u2019s plebiscite made countable: 6 renewals, every day', 11, c2D.tealInk, 'middle'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonPol2D: Lesson = {
  id: 'pol-secularism-nationalism',
  number: '2.4',
  title: 'Secularism and Nationalism',
  concepts: [
    'the wall versus principled distance',
    'the 1905 verbs of refusal: recognise, salary, subsidise',
    'Articles 25\u201328: the conscience census',
    'the daily plebiscite (Renan 1882)',
    'the imagined community and print-capitalism',
    'the congruence principle (Gellner 1983)',
    'the Volksgeist (Herder)',
    'the anti-colonial civic nation',
  ],
  objectives: [
    'Contrast strict-separation and principled-distance secularism on the four-scenario ledger',
    'Complete the Articles 25\u201328 census and the 42nd Amendment\u2019s Preamble insertion',
    'Run Renan\u2019s daily-plebiscite test and Anderson\u2019s imagined-community census on fresh material',
    'Place Herder, Gellner, Anderson and Smith in nationalism\u2019s-theory register',
    'Recount the INC founding census and argue the anti-colonial civic nation against Tagore\u2019s critique',
  ],
  prerequisites: ['pol-authority-and-legitimacy', 'pol-state-and-sovereignty'],
  sources: ['us-first-amendment', 'france-laicite', 'bhargava-principled-distance', 'india-constitution', 'renan-1882', 'gellner-1983', 'anderson-1983', 'herder-volksgeist', 'tagore-1917'],
  blocks: [
    { kind: 'heading', text: 'Two words with two arguments' },
    {
      kind: 'para',
      text: 'Two words organise the last mile of this chapter — SECULARISM and NATIONALISM — and an honest opening refuses to treat them as separate syllabuses. Secularism asks how a STATE should stand to RELIGION. Nationalism asks how a PEOPLE should stand to ITSELF. Different questions, yes — but they share one engine underneath: what holds a polity together when it does not share a faith and does not share a blood? Every constitution that has ever governed a large, divided population is an answer to that question. The answers divide into two families. One family says the glue is a WALL: keep the state and religion apart, and let the nations that want their own state have one. The other family says the glue is a PRACTICE: an equal-distance discipline the state performs daily, and a membership the people renew daily. This lesson walks both families — the wall and the ruler first, the Volksgeist and the daily plebiscite second — and then prices the version of the answer that India\u2019s freedom movement wrote and India\u2019s Constitution keeps.',
    },
    {
      kind: 'para',
      text: 'The two words also share a habit of deceiving examination candidates, and the deception has the same shape in both debates. Candidates learn ONE model and project it everywhere: they write \u201csecularism means the state has no religion\u201d as if a French wall were the only secularism on offer, or \u201ca nation is a people with a common ancestry\u201d as if Herder\u2019s romantic reading were the only nation on offer. Both shortcuts collapse the moment the evidence is varied — a school lunch in Bombay, a temple grant in Tamil Nadu, a procession in Lucknow, a morning paper anywhere. The discipline this lesson teaches is the habit of testing each model against a LEDGER of fresh cases rather than reciting its slogan. By the end you should be able to run any religious-state contact through four scenarios and two models, and any population through one plebiscite test and one imagined-community census — eight verdict cells, one shared ritual, six daily renewals.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One question, two debates',
      text: 'Secularism and nationalism are the same question wearing two coats: WHAT GLUES A POLITY WITHOUT A SHARED FAITH OR A SHARED BLOOD? The state-religion debate answers with a distance rule (a wall, or a context-sensitive equal distance). The people-nation debate answers with a glue theory (blood, memory, will, industry, print). Every answer in this lesson is a glue answer — judge it by what it does to the citizen who does not fit.',
    },
    {
      kind: 'para',
      text: 'A word on method before the wall. Both debates are fought with THOUGHT EXPERIMENTS and LEDGERS, not with slogans, and the examiner\u2019s case-study questions are built exactly that way: a fact pattern — a grant, a lunch, a procession, a paper — and two rival readings of it. So this lesson builds its own instruments and reuses them everywhere: a four-scenario ledger for the secularism debate (a school lunch, a temple grant, a procession, a personal-law reform, each run against two models), a morning-paper census for the imagined community (ten stories, eight unknown, one shared ritual), and a six-row plebiscite ledger for Renan\u2019s daily test (tax, ballot, language, road, anthem, law). The instruments are ours; the theories they price are the discipline\u2019s. The wall-and-ruler panel below is the first instrument\u2019s map.',
    },
    { kind: 'heading', text: 'The wall: strict separation' },
    {
      kind: 'para',
      text: 'The strict-separation model begins in the United States, and it begins in a sentence. The First Amendment — ratified with the Bill of Rights on 15 December 1791 — opens its religion clause with the sixteen most-examined words in constitutional history: \u201cCongress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof.\u201d Two prohibitions in one breath. The first — the establishment clause — forbids the state to erect, endorse or finance a religion. The second — the free-exercise clause — forbids the state to obstruct anyone\u2019s worship. Read together they draw a line with a clean geometry: the state keeps its hands off religion, and religion keeps its hands off the state. The wall is mutual. Nothing crosses it in either direction — no tax to a church, no doctrine into a classroom, no test for any office.',
    },
    {
      kind: 'para',
      text: 'Notice what the wall does NOT say, because the omission is where most marks are lost. The clause does not say the state must be hostile to religion; it says the state must make no law establishing one — hostility is a stance, and the wall\u2019s grammar is not hostility but EXCLUSION. Nor does the clause nationalise the principle in one blow: the sixteen words bind CONGRESS (and, through later doctrine, the states), and the American wall has always been a court-built structure — its height measured case by case, its bricks (school prayers, displays, vouchers) argued for two centuries. But the geometry never changes, and it is the geometry the examiner wants: state and religion occupy SEPARATE jurisdictions, contact between them is presumptively suspect, and the same hand that may not fund a church may not ban a synagogue.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Strict separation (the wall)',
      text: 'The secular state as MUTUAL EXCLUSION: the state neither establishes nor finances any religion, and no religion governs the state. Thus, $\\text{state} \\cap \\text{religion} = \\varnothing$ — the two jurisdictions do not intersect, and the intersection is the only thing forbidden. The model\u2019s one verdict rule: any state\u2013religion contact is presumptively unconstitutional, whoever benefits and whatever the context. Its price: identical treatment of unequal situations, because the wall cannot see context.',
    },
    {
      kind: 'example',
      title: 'The 16-word clause, dissected',
      steps: [
        'Sol. Quote, count, split — the three moves an examiner pays for.',
        'Quote in full: \u201cCongress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof.\u201d',
        'Now count: 16 words — Congress, shall, make, no, law, respecting, an, establishment, of, religion, or, prohibiting, the, free, exercise, thereof.',
        'So the sentence carries TWO prohibitions: no establishment (the state may not found, fund or favour a religion) and no obstruction of free exercise (the state may not block worship).',
        'Hence the geometry: a mutual wall — the same sixteen words that defund the church also protect the synagogue; the date to pin is 15 December 1791.',
      ],
      answer: '16 words; two prohibitions (no establishment, free exercise); ratified 15 December 1791 — a mutual wall.',
    },
    {
      kind: 'para',
      text: 'France built the second wall, out of a different crisis and into a different architecture. The law of 9 December 1905 — the separation law that defines la\u00efcit\u00e9 — reaches past Congress to the Republic itself, and its Article 2 declines the establishment question with three verbs of refusal: the Republic neither recognises, nor salaries, nor subsidises any cult. Each verb kills a whole pre-1905 institution. Not to RECOGNISE dissolves the officially acknowledged cults of the concordat era; not to SALARIE ends the state payroll on which clergy had stood; not to SUBSIDISE ends the public money that had kept cathedrals roofed. One sentence, three verbs, an entire settlement unwound — which is why French schoolchildren memorise Article 2 the way Indian students memorise the Preamble.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'La\u00efcit\u00e9: 1905, then 2004',
      text: 'France\u2019s la\u00efcit\u00e9 has two dates. The law of 9 December 1905 separates: freedom of conscience guaranteed, free exercise organised — and Article 2\u2019s three verbs (neither recognises, nor salaries, nor subsidises any cult) ending the concordat settlement. The law of 15 March 2004 extends the wall into the classroom: conspicuous religious symbols barred from state schools, in force from September 2004. Nearly a century apart, one doctrine: the public sphere belongs to the Republic alone.',
    },
    {
      kind: 'para',
      text: 'The 2004 law shows the wall moving, and the movement teaches the model\u2019s deepest habit. Where the American wall guards the state from CHURCH, the French wall guards the REPUBLIC from DISPLAY: a pupil\u2019s headscarf, a large cross, a kippah — conspicuous religious symbols — leave the state school because the school is the Republic\u2019s temple, and the Republic displays nothing, not even a pupil\u2019s faith. Enacted on 15 March 2004 and in force from September 2004, the law completed the turn: the wall no longer merely separates jurisdictions; it sweeps the public square of religious signage. That is the strict-separation ledger\u2019s signature — ONE verdict, applied every case, in both directions: no exception for popularity, no exception for a fast day, no exception for a century-old festival. Both walls are honest about this; the ledger example at the end of the next section shows exactly what the honesty costs.',
    },
    {
      kind: 'figure',
      caption: 'Two models of the secular state side by side. On the left, the wall: a mutual-exclusion barrier between THE STATE and RELIGION, funding and teaching both forbidden. On the right, the ruler: the state disc held at an equal distance from every religion, the intervention verdicts — intervene, aid, refrain — varying case by case. The ledger beneath runs the four scenarios against both models.',
      svg: pol2DFig1({ aria: 'Two panels. Left, the wall: THE STATE and RELIGION boxes separated by a red brick wall with pills reading fund no and teach no. Right, principled distance: a STATE disc with three equal dashed spokes to R1, R2, R3, pills reading intervene and equal aid, and the note d1 = d2 = d3 judged context by context. Verdict pills beneath: the wall one hand every case; the ruler equal distance case by case.' }),
    },
    { kind: 'heading', text: 'Principled distance: the Indian model' },
    {
      kind: 'para',
      text: 'The Indian Constitution refuses the wall\u2019s geometry, and Rajeev Bhargava gave the refusal its name of art: PRINCIPLED DISTANCE. The idea is not a lukewarm wall and not a polite merger — it is a different discipline altogether. The state keeps an equal distance from EVERY religion, but what that distance MEANS is judged context by context. Sometimes the principled distance is a refusal: no compelled taxes for promoting a religion, no religious instruction where the state pays every rupee. Sometimes it is an engagement: the state running Hindu temples\u2019 administration, subsidising Muslim pilgrimage travel, regulating religious institutions\u2019 finances in the public interest. The wall calls both engagements betrayals; principled distance calls them the point. What the state must never do is what the wall\u2019s twin dangers are — merge with one faith (distance zero for the majority) or turn on all faiths (hostility as policy). Equal distance is the principle; context sets the direction.',
    },
    {
      kind: 'para',
      text: 'The arithmetic shows why this is a genuinely different machine and not a compromise. A state can intervene in religion or refrain, for the majority\u2019s institutions or for the minorities\u2019 — two choices, twice: four intervention patterns in all. The wall can live with only TWO of the four: intervene in both (hostility, if it must) or refrain from both (the clean wall). It has no vocabulary for the other two — intervene for the minority while refraining from the majority\u2019s affairs, or the reverse — because its one rule cannot see WHO is being touched. Principled distance speaks all four fluently, and the choice among them is what the principle governs: interventions must be justifiable to every religion\u2019s adherents on public reasons, or they are not principled, only partisan. That is the model\u2019s whole machinery: a value (equal respect), a discipline (context-sensitive distance), and a public-reasons test on every intervention.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Principled distance (Bhargava)',
      text: 'The secular state keeps an EQUAL DISTANCE from every religion, the distance judged CONTEXT BY CONTEXT: sometimes non-intervention, sometimes principled intervention. Thus, $d_{\\text{state}}(R_1) = d_{\\text{state}}(R_2)$ for every religion $R_i$ — the distances equal, the MEANINGS free. The wall forbids contact; the ruler prices contact. An intervention passes only if its reasons are public — reasons every religion\u2019s adherents could accept.',
    },
    {
      kind: 'para',
      text: 'The Constitution turns this discipline into the four-article census that every examination expects. Article 25 opens the interior: all persons equally entitled to FREEDOM OF CONSCIENCE and the right freely to PROFESS, PRACTISE and PROPAGATE religion — subject, from the first line, to public order, morality and health, and to the other fundamental rights. Article 26 hands the exterior to the denominations: every religious denomination may manage its own affairs in matters of religion, establish and maintain institutions for religious and charitable purposes, and own and administer property acquired by law. Liberty inside, management outside — and both articles bind the state\u2019s hands while leaving the state\u2019s reforming eyes open, which is exactly the principled-distance blend.',
    },
    {
      kind: 'para',
      text: 'Articles 27 and 28 carry the money and the classroom. Article 27 is the coin line: no person shall be COMPELLED to pay any taxes, the proceeds of which are specifically appropriated in payment of expenses for the promotion or maintenance of any particular religion — the wall\u2019s no-subsidy rule, written as a personal freedom rather than a state prohibition, which is precisely how a principled-distance constitution prefers its walls. Article 28 is the instruction line, and it is a THREE-PART rule keyed to funding: in institutions wholly maintained out of state funds, religious instruction is prohibited outright; in state-aided institutions, nobody attending shall be required to take part in religious instruction or worship without consent; and in any institution recognised by the state or receiving aid, a child under fourteen may not be made to attend religious instruction without the guardian\u2019s consent. Funding sets the tier; consent sets the rest. Alongside ride Articles 29 and 30 — the minorities\u2019 cultural and educational rights — with Article 30(2) adding the state\u2019s own discipline: aid to educational institutions must not discriminate on religion alone.',
    },
    {
      kind: 'table',
      caption: 'The Articles 25\u201328 census, with the minority rider. Read down the rows: liberty, management, money, instruction — the four lines of the principled-distance settlement.',
      head: ['Article', 'What it grants or commands', 'The rule in one line', 'The principled-distance reading'],
      rows: [
        ['Article 25', 'freedom of conscience; freely profess, practise, propagate', 'all persons, subject to public order, morality, health', 'liberty inside — the state\u2019s hands bound, its reforming eyes open'],
        ['Article 26', 'manage religious affairs, institutions, property', 'every denomination, subject to law and morality', 'management inside — external affairs subject to reform'],
        ['Article 27', 'no compelled taxes for promoting a religion', 'no tax whose proceeds fund any particular faith', 'the money line — the wall\u2019s rule as a personal freedom'],
        ['Article 28', 'religious instruction, three-part rule', 'state-funded: prohibited; aided: consent; under 14: guardian', 'the instruction line — funding sets the tier'],
        ['Articles 29\u201330(2)', 'minority cultural-educational rights; equal aid', 'minorities run institutions; aid without discrimination', 'the minority rider — protection plus the state\u2019s discipline'],
      ],
    },
    {
      kind: 'para',
      text: 'One more constitutional pin completes the census, and it is the pin examiners love because it carries a date. For the Republic\u2019s first quarter-century the Preamble did not contain the word \u201csecular\u201d — the discipline lived in the articles, unspoken. The 42nd Amendment, carried on 18 December 1976 at the Emergency\u2019s height, inserted two words into the Preamble: \u201csocialist\u201d and \u201csecular\u201d, making the sovereign democratic republic \u201csovereign socialist secular democratic republic\u201d. The insertion changed nothing in Articles 25\u201328 and changed everything in the slogan war: the state now DECLARES the discipline rather than merely performing it. Note what was NOT inserted — no wall clause, no French verbs of refusal. The Indian secularism the Preamble now advertises is the one the articles had always practised: equal distance, context-sensitive, minority-protecting.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Preamble\u2019s \u201csecular\u201d is not the wall',
      text: 'Writing \u201cthe 42nd Amendment made India secular\u201d is a mark-loser: Articles 25\u201328 made the Republic secular in 1950; the 42nd Amendment of 18 December 1976 only wrote the word into the Preamble. And the word does not import the American or French wall — the Indian settlement is principled distance, whose interventions the wall would call unconstitutional.',
    },
    {
      kind: 'figure',
      caption: 'The Articles 25\u201328 census as one instrument. Article 25 opens conscience \u2014 profess, practise, propagate; Article 26 hands religious affairs to the denominations; Article 27 bars compelled taxes; Article 28 tiers religious instruction by funding, climbing the three-part ladder beneath. Articles 29\u201330(2) ride alongside: minority cultural-educational rights with equal aid, no discrimination.',
      svg: pol2DFig2({ aria: 'Four article panels labelled 25 to 28 with their rules and role lines the liberty line, the management line, the money line, the instruction line; beneath, the Article 28 three-part ladder with rungs one to three on wholly state-funded, state-aided and recognised institutions; a pill notes Articles 29 to 30(2).' }),
    },
    { kind: 'heading', text: 'Nationalism\u2019s theories: the Volksgeist to the imagined community' },
    {
      kind: 'para',
      text: 'Turn now to the second debate, where the glue is blood, memory, will or print instead of a distance rule. The first theory is also the oldest: Johann Gottfried Herder\u2019s VOLKSGEIST — the spirit of a people — plants nationalism in LANGUAGE. Every people, Herder argued, carries its spirit in its tongue; the nation is not built by kings or treaties but GROWN, as a forest grows, from the shared speech, songs and stories of a people who can hear themselves as one. The theory\u2019s power is romantic and its politics are explosive: if nations are grown, borders drawn without consulting the growing are violence, and every language community carries a latent claim to political form. Herder himself wanted each flower left to bloom in its own bed; his heirs in the nineteenth century turned the Volksgeist into a programme — and, in its darkest readings, into blood-and-soil. When an answer sheet says \u201cnations are natural, ancient, organic\u201d, it is quoting Herder, usually without knowing it.',
    },
    {
      kind: 'para',
      text: 'The modern counterblast came at the Sorbonne on 11 March 1882, in a lecture whose title is still the question: \u201cQu\u2019est-ce qu\u2019une nation?\u201d — what is a nation? Ernest Renan\u2019s answer dismantled every organic account in a page. A nation is not race (France is Celtic, Germanic, Latin mixed); not language (English-speakers and French-speakers are each one nation and one language can span several); not religion, geography or dynasty. A nation is \u201cun pl\u00e9biscite de tous les jours\u201d — A DAILY PLEBISCITE — a membership renewed day by day by the collective WILL of people who share two things: a rich heritage of memories, and the consent to forget. The forgetting is Renan\u2019s genius and his scandal: France\u2019s unity, he said, was built \u201con forgettings\u201d — St Bartholomew\u2019s, the massacres of the South — \u201cto forget is a great thing\u201d. The nation is thus an ARTIFACT of collective will: held together not by what its members are but by what they choose, daily, to remember and to let go.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Volksgeist', def: 'Herder\u2019s \u201cspirit of the people\u201d: each nation\u2019s essence carried in its language and folk culture; nations are grown, not built. The romantic source of ethnic nationalism.' },
        { term: 'the daily plebiscite', def: 'Renan\u2019s 1882 formula: the nation exists only as its members renew it day by day, out of shared memories and CONSENTED forgetting. Will, not blood, is the glue.' },
        { term: 'consented forgetting', def: 'The deliberate letting-go of a shared past\u2019s injuries (Renan: \u201cto forget is a great thing\u201d) so that unity can stand. The plebiscite\u2019s second, darker term.' },
        { term: 'the congruence principle', def: 'Gellner\u2019s 1983 law of industrial nationalism: the POLITICAL unit and the NATIONAL unit should be congruent — rulers and ruled of one culture.' },
        { term: 'the imagined community', def: 'Anderson\u2019s 1983 definition of the nation: a community imagined because members never meet most of their fellow-members, yet each lives with the image of their communion.' },
        { term: 'print-capitalism', def: 'Anderson\u2019s engine: mass printing and markets in vernacular languages, the morning paper\u2019s SIMULTANEITY letting strangers imagine one world at one time.' },
        { term: 'ethno-symbolism', def: 'Smith\u2019s middle path: modern nations are real constructions that draw their force from PRE-MODERN ethnic cores — symbols, memories, myths, reused by the modern state.' },
        { term: 'principled distance', def: 'Bhargava\u2019s name for the Indian secular settlement: equal distance from every religion, the meaning judged context by context, interventions on public reasons.' },
      ],
    },
    {
      kind: 'para',
      text: 'The twentieth century industrialised the debate. Ernest Gellner — Nations and Nationalism, 1983 — states the CONGRUENCE PRINCIPLE: nationalism is \u201cprimarily a political principle, which holds that the political and the national unit should be congruent\u201d. Behind the principle stands an industrial sociology: agrarian empires could rule heterogeneous peoples through local dialects and customs, but industrial society needs ONE shared, standardised, school-delivered high culture — a mobile workforce that can read the same manual, file the same forms, live under the same law. Where culture and state diverge, the mismatch trains its own nationalists; where they converge, Gellner says, the nation-state looks so natural we forget it was manufactured. Nationalism, on this account, invents nations where none existed, then retro-claims them as eternal — the mirror image of Herder, with industry where spirit had been.',
    },
    {
      kind: 'para',
      text: 'Benedict Anderson — Imagined Communities, also 1983 — answers the mechanics question Gellner leaves open: HOW does a member of a nation carry an image of a communion of millions he will never meet? His answer: every community larger than a face-to-face village is IMAGINED (not imagined-false, he insists — imagined), and the modern nation was made imaginable by PRINT-CAPITALISM. Printers chasing markets standardised vernaculars; the newspaper and the novel taught readers a new time — calendrical, simultaneous — in which a million strangers read the same page on the same morning, each performing the same private rite. The morning paper is the nation\u2019s daily mass, and its census — ten stories, eight unknown, one shared ritual — is run as an example below. Anthony D. Smith\u2019s ethno-symbolism then mediates the two camps: nations are modern constructions, but they run on PRE-EXISTING ethnic cores — symbols, myths, memories that centuries of community deposited and the modern state recycles. The register and the civic-versus-ethnic grid now stand complete: grown (Herder), willed (Renan), demanded (Gellner), imagined (Anderson), inherited (Smith); civic-leaning (Renan, Gellner, Anderson) against ethnic-leaning (Herder, and Smith\u2019s cores) on the glue question.',
    },
    {
      kind: 'table',
      caption: 'The nationalism\u2019s-theory register. The last column is the exam\u2019s favourite: each theory\u2019s glue, named in one word.',
      head: ['Theorist', 'Work and moment', 'One-line claim', 'The glue'],
      rows: [
        ['J. G. Herder', 'the Volksgeist, 1744\u20131803', 'each nation\u2019s spirit lives in its language; nations grow', 'blood and speech'],
        ['Ernest Renan', '\u201cQu\u2019est-ce qu\u2019une nation?\u201d, Sorbonne, 11 March 1882', 'a daily plebiscite of shared memories and consented forgetting', 'will'],
        ['Ernest Gellner', 'Nations and Nationalism, 1983', 'the political and the national unit should be congruent; industry needs one culture', 'industry'],
        ['Benedict Anderson', 'Imagined Communities, 1983', 'strangers imagine one community through print-capitalism\u2019s simultaneity', 'print'],
        ['Anthony D. Smith', 'ethno-symbolism', 'modern nations recycle pre-modern ethnic cores: symbols, myths, memories', 'the ethnic core'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Nationalism\u2019s theorists in five cards on one arc: Herder\u2019s Volksgeist, Renan\u2019s daily plebiscite (Sorbonne, 11 March 1882), Gellner\u2019s congruence principle (1983), Anderson\u2019s imagined community (1983), Smith\u2019s ethno-symbolism. The register reads: grown, willed, demanded, imagined, inherited \u2014 and the civic-versus-ethnic grid runs across all five.',
      svg: pol2DFig3({ aria: 'Five cards along an arc: Herder the romantic source, Renan the will, Gellner the industrial need, Anderson the media, Smith the middle path, each with dates and a one-line claim; footnote: the nation is grown, willed, demanded, imagined, inherited.' }),
    },
    {
      kind: 'para',
      text: 'The register earns its keep only when it is RUN, so the lesson builds two instruments on it. The first is the imagined-community census, which prices Anderson\u2019s claim in one morning: take any newspaper, count its stories, and count what the reader actually KNOWS. The second is the plebiscite ledger, which prices Renan\u2019s claim in one day: list the acts by which a citizen renews the membership, and count them. Both instruments convert a grand theory into countable rows — and both are designed to be re-run by you, on any paper and any Tuesday, because the theories\u2019 whole content is that the counts come out the same everywhere. Run the first now.',
    },
    {
      kind: 'example',
      title: 'The imagined-community census, run',
      steps: [
        'Sol. One morning paper, ten stories — count the reader\u2019s share.',
        'Census: the paper carries 10 stories; the reader is a stranger to 8 of them — the foreign election, the opera premiere, the border talks row, the budget\u2019s numbers, and the rest.',
        'Now the arithmetic: 10 \u2212 8 = 2 stories touch the reader directly — one local story (the street\u2019s market day) and the reading itself.',
        'So the reader consumes 8 stories about strangers as a matter of routine — consuming them as OURS: the same page, the same hour, the same silent room.',
        'Hence the verdict: the 1 shared ritual (reading the paper at all) is the community\u2019s daily mass — simultaneity, not acquaintance, glues the strangers into co-nationals, exactly Anderson\u2019s imagined community at print-capitalism\u2019s work.',
      ],
      answer: '10 stories, 8 unknown, 1 shared ritual: 10 \u2212 8 = 2 touch the reader — the glue is simultaneity (Anderson 1983).',
    },
    {
      kind: 'para',
      text: 'The second instrument turns from reading to renewing. Renan said the nation is a daily plebiscite; a plebiscite, taken seriously, needs a ballot paper — so this lesson writes one with SIX renewals on it, the six acts by which an ordinary citizen re-votes the nation into being on any given day. The list is deliberately banal: Renan\u2019s whole point is that the glue is not made on ceremonial days but on Tuesdays. The morning-paper census caught the imagination at work; the plebiscite ledger catches the will at work. Run both on the same day and you have priced Anderson and Renan in one sitting — which is the exercise set\u2019s task, and the essay question\u2019s skeleton.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'TAX — the citizen funds the state again, voluntarily, out of an income the state records; the fiscal covenant re-signed.',
        'BALLOT — where an election or a poll falls, the vote is cast again; and where none falls, the citizen accepts the counting as one\u2019s own.',
        'LANGUAGE — the tongue is spoken at home and in the street alike, in the standard the schools set and the neighbours share.',
        'ROAD — the same streets are walked, shared with strangers who need no introduction because the city\u2019s rules do the introducing.',
        'ANTHEM — the same verse is sung when called for, knowing that strangers in a hundred rooms are singing it too.',
        'LAW — the same rules are obeyed as one\u2019s own, not as an occupier\u2019s — the deepest of the six, because it is the plebiscite\u2019s quiet form.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The morning-paper census. Ten stories reach the reader at once: eight unknown (grey), one the street\u2019s own (blue ring), and one \u2014 cell ten \u2014 the reading itself, the shared ritual. The subtraction 10 \u2212 8 = 2 is the lesson: simultaneity, not acquaintance, glues strangers into co-nationals.',
      svg: pol2DFig4({ aria: 'A grid of ten numbered story cells, eight grey unknown, one blue-ringed local story, one teal-ringed ritual cell; legend pills for the three kinds; the subtraction 10 minus 8 equals 2; footnote: simultaneity not acquaintance is the glue.' }),
    },
    { kind: 'heading', text: 'The anti-colonial register and the doorstep' },
    {
      kind: 'para',
      text: 'Every theory in the register so far was written about European nations, watched from a European study. The lesson\u2019s last section moves the workshop to a colonised country where the question arrived in its hardest form: can a NATION be built across a subcontinent of faiths and tongues, by people who did not yet rule themselves, against an empire that ruled by dividing? The Indian National Congress is the founding exhibit, and its first session is a census worth taking precisely. It met from 28 December 1885 — the session running 28 to 31 December — in Gokuldas Tejpal Sanskrit College, Bombay, with 72 delegates in the hall; W. C. Bonnerjee, a Calcutta barrister, presided as the first president; and A. O. Hume, a retired British civil servant, served as founder-secretary, the emigre midwife of a nationalist body the empire had not licensed.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The INC founding census, 28\u201331 December 1885',
      text: 'Gokuldas Tejpal Sanskrit College, Bombay; 72 delegates; four days (28\u201331 December 1885); W. C. Bonnerjee the first president; A. O. Hume the founder-secretary. Read the census as a claim: a delegation from across the country — lawyers, journalists, teachers of several faiths and provinces — meeting under one roof, one presidency, one platform: the civic nation\u2019s first institutional breath.',
    },
    {
      kind: 'para',
      text: 'The census repays one more reading, and it is the reading this lesson exists to teach. Look at what the 72 delegates were CLAIMING by meeting at all: that the relevant political unit was not a province, not a faith community, not a caste cluster, but the population of India as such — a \u201cpeople\u201d that did not yet exist as a state, and had to be summoned into political being by invitation lists, train fares and a rented college hall. That is Renan\u2019s plebiscite performed under colonial conditions, and it is Anderson\u2019s imagined community built on purpose: the delegates read the same proceedings, debated the same platform, and left Bombay imagining a nation-sized fellowship none of them would ever meet in full. Against it stood the empire\u2019s counter-claim — the TWO-NATION thesis in all its later forms — that the subcontinent\u2019s glue was blood and faith, Hindus and Muslims as separate nations requiring separate arrangements. The constitutional answer arrived in the Preamble\u2019s first two words: \u201cWE, THE PEOPLE\u201d — a civic nation constituted by citizenship, not pedigree; and the answer\u2019s working parts are the articles this lesson has already censused: equal-distance secularism (Articles 25\u201328) plus minority protection (Articles 29\u201330(2)) as the civic nation\u2019s daily discipline.',
    },
    {
      kind: 'figure',
      caption: 'The INC founding card. Gokuldas Tejpal Sanskrit College, Bombay, 28\u201331 December 1885: 72 dots for 72 delegates, W. C. Bonnerjee the first president, A. O. Hume the founder-secretary \u2014 the anti-colonial civic nation\u2019s founding census.',
      svg: pol2DFig5({ aria: 'A founding card reading Gokuldas Tejpal Sanskrit College Bombay, first session 28 to 31 December 1885, four days; a grid of 72 delegate dots; pills naming W. C. Bonnerjee first president and A. O. Hume founder-secretary.' }),
    },
    {
      kind: 'para',
      text: 'The civic nation\u2019s sharpest critic was one of its own — Rabindranath Tagore, whose Nationalism gathered the lectures he had delivered in Japan and the United States in 1916 into a book published in 1917. Tagore\u2019s definition is a blade: the nation, he says, is \u201cthe organisation of politics and commerce\u201d — a MACHINE for organising power and profit, not a home for the human spirit. His Japan lectures watched the same machinery he had watched in the West: a people welded into one competitive will, mobilised for production and war, taught to measure itself against neighbours; his conclusion is that nationalism, whatever its civic grammar, ends by eating the very social life it claims to serve. The critique must be priced honestly, as this lesson prices everything. What Tagore SEES is real: Gellner\u2019s homogenising culture and Anderson\u2019s print machinery are exactly the organisation of politics and commerce in modern dress; the mechanical unity is observable, and the twentieth century\u2019s nationalisms gave his warning its terrible footnotes.',
    },
    {
      kind: 'para',
      text: 'What Tagore\u2019s critique MISSES is the civic nation\u2019s reply, and the reply is not a slogan but the ledger\u2019s arithmetic. The anti-colonial civic nation is not the organisation of politics and commerce; it is a MEMBERSHIP RULE — anyone may belong — with a distance discipline (Articles 25\u201328) that keeps the machine from fusing with any faith, and a plebiscite (Renan\u2019s six renewals) that keeps the membership voluntary, renewable, dissoluble. Tagore attacks nationalism at its organisational peak and its moral worst — the competitive, martial, commercial West — and the Indian settlement agrees with him there, which is why it forbids the state a religion and the nation a blood. The honest verdict: Tagore is the exam\u2019s best counter-voice, the civic nation\u2019s standing cross-examiner; the answer is that his machine description fits ethnic nationalism far better than civic nationalism, and the Constitution\u2019s text — the civic nation written down — is the document where his critique was metabolised into safeguards.',
    },
    {
      kind: 'para',
      text: 'And the doorstep, because this lesson is a door. Forward one chapter, the IDEOLOGIES REGISTER takes the two families this lesson separated and gives them their full historical arcs: liberalism\u2019s long argument from rights, and nationalism\u2019s long argument from belonging — the wall and the plebiscite each get a whole chapter there. Forward several more, the Indian Constitution appears as the CIVIC NATION\u2019S TEXT: the Preamble\u2019s \u201cWe, the people\u201d, the articles censused above, and the amendment story (including the 42nd\u2019s insertion) treated in their legal home. This lesson\u2019s instruments — the four-scenario ledger, the morning-paper census, the plebiscite ledger — travel with you: the ideologies chapter reuses them as tests, and the constitutional chapter cites them as evidence.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam corner',
      text: 'UPSC GS-II asks secularism as a compare-and-contrast every cycle: strict separation against the Indian model, with Articles 25\u201328 and the 42nd Amendment (18 December 1976) as the citation backbone — lead with the four-scenario ledger, not with definitions. CUET and UGC-NET pin the census items: the 16-word clause (15 December 1791), 9 December 1905\u2019s three verbs, 15 March 2004 in force September 2004, Renan\u2019s 11 March 1882 Sorbonne lecture, Gellner and Anderson both 1983, and the INC founding (28 December 1885, 72 delegates, Bonnerjee president, Hume founder-secretary).',
    },
    {
      kind: 'para',
      text: 'Close where the lesson opened, because the two debates now share their answer. Secularism\u2019s question and nationalism\u2019s question are one question — what holds a polity together without a shared faith or a shared blood? — and the working answer is the same in both: a PRACTICE, not a substance. The state renews its equal distance case by case; the people renew their membership day by day; the paper is read, the tax is paid, the law is obeyed as one\u2019s own. The wall is one honest version of the practice, the ruler another, and the civic nation is the practice\u2019s widest form. What holds the polity together is that the renewing never stops — which is why the exam\u2019s hardest question, can a civic nation hold a deeply religious polity together, is exactly the exercise set\u2019s final task.',
    },
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'Secularism and Nationalism — five questions',
      items: [
        {
          q: 'The American establishment clause, part of the First Amendment ratified on 15 December 1791, reads in full:',
          options: [
            'Congress shall make no law respecting an establishment of religion',
            'the Congress and the States shall keep religion and governance forever apart',
            'no religious test shall ever be required as a qualification to any office',
            'Congress shall make no law abridging the freedom of speech, or of the press',
            'Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof',
          ],
          answer: 4,
          explain: 'Option (4) is the complete 16-word clause, pairing the establishment prohibition with free exercise. Option (0) truncates it to 10 words and drops free exercise; (1) is a paraphrase, never enacted text; (2) is Article VI\u2019s no-religious-test clause, not the First Amendment; (3) is the adjacent speech-and-press clause of the same amendment.',
        },
        {
          q: 'Article 2 of France\u2019s law of 9 December 1905 commands, of any cult, that the Republic:',
          options: [
            'neither recognises, nor salaries, nor subsidises any cult',
            'bans all outward signs of religion in state schools',
            'places all recognised clergy on the state payroll',
            'recognises four cults and salaries their ministers',
            'requires every religion to register before it may worship openly',
          ],
          answer: 0,
          explain: 'Option (0) is Article 2\u2019s verbatim triple — the three verbs of refusal. Option (1) is the 15 March 2004 law\u2019s work (conspicuous symbols, in force September 2004), a different statute; (2) and (3) describe the pre-1905 concordat settlement the 1905 law dismantled; (4) is invented — the law deregisters rather than registers.',
        },
        {
          q: 'Bhargava\u2019s principled distance, the Indian model of secularism, holds that the state must:',
          options: [
            'build a wall of mutual exclusion between state and religion',
            'withdraw from all religious affairs equally and permanently',
            'keep an equal distance from every religion, judged context by context — intervening or refraining on public reasons',
            'recognise the majority religion while tolerating the minorities',
            'fund every religion in identical amounts every year',
          ],
          answer: 2,
          explain: 'Option (2) is the principle: equal distance whose meaning is context-sensitive, interventions justifiable on public reasons. Option (0) is the strict-separation wall; (1) is hostility-as-policy, which the model also rejects; (3) is majoritarianism — distance zero for one faith; (4) turns the principle into a quota rule the principle never states.',
        },
        {
          q: 'Renan, at the Sorbonne on 11 March 1882, said a nation exists because:',
          options: [
            'a shared ethnicity precedes and produces the nation',
            'dynastic treaties drew its borders in the past',
            'its members renew it daily — the daily plebiscite — out of shared memories and consented forgetting',
            'industrial society requires one homogenised culture',
            'print-capitalism lets strangers imagine themselves together',
          ],
          answer: 2,
          explain: 'Option (2) is Renan\u2019s formula, forgetting included. Option (0) is the Herder line Renan explicitly denies; (1) is the dynastic account he dismisses; (3) is Gellner\u2019s 1983 congruence argument; (4) is Anderson\u2019s 1983 imagined community — both arrived a century after the Sorbonne lecture.',
        },
        {
          q: 'Anderson\u2019s imagined community (1983) becomes possible above all because:',
          options: [
            'kings rule by divine right over sacred peoples',
            'every citizen can meet every other citizen in person',
            'language families determine political frontiers',
            'print-capitalism publishes the same morning paper everywhere — strangers read one world simultaneously',
            'the army conscripts all young men into one institution',
          ],
          answer: 3,
          explain: 'Option (3) is Anderson\u2019s engine: print-capitalism\u2019s simultaneity — the paper as the community\u2019s daily mass. Option (0) is the sacred monarchy Anderson says print displaced; (1) is false by definition, since the nation exceeds all meetings; (2) is a Herder-flavoured determinism Anderson rejects; (4) names a real institution but not the mechanism Anderson names.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Secularism and Nationalism — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define secularism as this lesson uses the word, and state the shared question that secularism and nationalism both answer.',
              solution: [
                'Sol. Define by function, then by question.',
                'Secularism is the discipline by which a state stands to religion: an equal-distance rule — strict separation\u2019s wall, or principled distance\u2019s context-sensitive ruler — that prevents either from swallowing the other.',
                'Now the shared question: both debates ask what holds a polity together WITHOUT a shared faith or a shared blood.',
                'Hence the definition\u2019s point: secularism is not the absence of religion but a glue technology — one half of the answer.',
              ],
              answer: 'A distance discipline for state and religion; the shared glue question, answered without faith or blood.',
            },
            {
              q: 'Distinguish the nation from the state, and name the glue each relies on.',
              solution: [
                'Sol. Two concepts, one distinction.',
                'The state is the institution-set — territory, population, government, sovereignty; it can exist without any nation beneath it.',
                'The nation is the people-side bond: a community imagined as one (Anderson), renewed by will (Renan) or grown in language (Herder).',
                'So the state commands; the nation BELONGS — the state\u2019s glue is coercion converted to authority, the nation\u2019s glue is memory, will, industry or print.',
                'Hence the asymmetry: a state can survive nation-less, but every durable modern state borrows the nation\u2019s glue.',
              ],
              answer: 'State = institutions with sovereignty; nation = the imagined, renewed people; glue = authority versus belonging.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Place each claim with its theorist: (a) language carries the nation\u2019s spirit; (b) the political and the national unit should be congruent; (c) imagined communities via print-capitalism; (d) nations grown from pre-existing ethnic cores.',
              solution: [
                'Sol. Each claim names its maker in the register.',
                '(a) Herder — the Volksgeist: language carries the nation\u2019s grown spirit.',
                '(b) Gellner (1983) — the congruence principle: political unit and national unit of one culture.',
                '(c) Anderson (1983) — print-capitalism\u2019s simultaneity makes the imagined community.',
                '(d) Smith — ethno-symbolism: modern nations recycle pre-existing ethnic cores.',
                'So the placement is complete; Renan\u2019s daily plebiscite holds the register\u2019s fifth slot.',
              ],
              answer: '(a) Herder; (b) Gellner; (c) Anderson; (d) Smith.',
              figures: [
                {
                  caption: 'The theorists\u2019 placement: each claim read against its register slot — Herder, Gellner, Anderson, Smith, with Renan\u2019s daily plebiscite the fifth slot.',
                  svg: pol2DSol1({ aria: 'Four rows pairing each claim in quotes with its theorist pill: language carries the nation\u2019s spirit to Herder the Volksgeist, the congruence principle to Gellner 1983, imagined communities to Anderson 1983, ethnic cores to Smith ethno-symbolism; footnote: the register\u2019s fifth slot is Renan\u2019s daily plebiscite.' }),
                },
              ],
            },
            {
              q: 'Quote the American establishment clause in full, verify its word count, and name the two protections it pairs.',
              solution: [
                'Sol. Quote, count, pair.',
                'The clause, ratified with the First Amendment on 15 December 1791: \u201cCongress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof.\u201d',
                'Now count: Congress, shall, make, no, law, respecting, an, establishment, of, religion, or, prohibiting, the, free, exercise, thereof — 16 words.',
                'So the two protections are: no establishment (the state may not found, fund or favour) and free exercise (the state may not obstruct worship).',
                'Hence the pairing is the wall\u2019s mutuality: the same sixteen words bind and protect in one breath.',
              ],
              answer: '16 words; no establishment plus free exercise; ratified 15 December 1791.',
            },
            {
              q: 'Recount the INC founding census — date, venue, session length, delegates, president, founder-secretary — and state what the census claims.',
              solution: [
                'Sol. Six facts, one claim.',
                'The date: 28 December 1885, the session running 28\u201331 December — four days.',
                'The venue: Gokuldas Tejpal Sanskrit College, Bombay.',
                'Now the personnel: 72 delegates; W. C. Bonnerjee the first president; A. O. Hume the founder-secretary.',
                'So the claim: a civic summons — delegates of several provinces and faiths under one roof, one presidency, one platform, constituting a nation-sized \u201cpeople\u201d before any state existed.',
                'Hence the census is the anti-colonial civic nation\u2019s institutional birth certificate.',
              ],
              answer: '28 Dec 1885 (session 28\u201331 Dec), Gokuldas Tejpal Sanskrit College Bombay, 72 delegates, Bonnerjee president, Hume founder-secretary.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Run the four-scenario ledger: a school lunch that ignores a religious fast day; an annual grant to a temple\u2019s festival; a religious procession on a public road; reforming one community\u2019s personal laws. Give the wall verdict and the principled-distance verdict for each — 8 cells.',
              solution: [
                'Sol. Two models, four scenarios, eight cells.',
                'Lunch — wall: no exception, one menu for all; principled distance: a fast-day menu, accommodation argued on public reasons.',
                'Grant — wall: no grant to any cult; principled distance: grant it, and equally to the other communities\u2019 festivals.',
                'Procession — wall: close nothing for worship; principled distance: regulate traffic and safety, not the faith itself.',
                'Personal law — wall: silence, law cannot touch religious law; principled distance: reform, argued on uniform-justice grounds.',
                'Hence the pattern: the wall prices ONE answer four times; the ruler prices four answers — 8 cells, 2 models, both secular.',
              ],
              answer: '8 verdict cells: the wall repeats one verdict; principled distance varies it — accommodate, grant equally, regulate, reform.',
              figures: [
                {
                  caption: 'The ledger\u2019s 8 verdict cells: four scenarios down, two models across — the wall\u2019s repeated verdict against the ruler\u2019s four context-sensitive ones.',
                  svg: pol2DSol2({ aria: 'A four-row ledger with two verdict columns: the wall prices no exception, no grant, close nothing, silence; principled distance prices a fast-day menu, equal grants, traffic regulation, uniform-justice reform; footnote: one answer repeated against four answers.' }),
                },
              ],
            },
            {
              q: 'Climb the Article-28 ladder: state the three-part rule on religious instruction, keyed to funding.',
              solution: [
                'Sol. The funding tier sets the rule.',
                'Rung 1 — institutions wholly maintained out of State funds: religious instruction is prohibited outright.',
                'Rung 2 — State-aided institutions: attendance is voluntary; nobody is required to take part in instruction or worship without their own consent.',
                'Rung 3 — recognised or aided institutions, a child under 14: no religious instruction without the guardian\u2019s consent.',
                'Hence the ladder\u2019s logic: the more state money, the stronger the protection — funding decides, consent completes.',
              ],
              answer: 'Wholly state-funded: prohibited; aided: voluntary consent; under 14: guardian\u2019s consent.',
            },
            {
              q: 'Run the morning-paper census: 10 stories, 8 unknown, 1 shared ritual — compute the reader\u2019s share and name the glue.',
              solution: [
                'Sol. The subtraction is the theory.',
                'The census: 10 stories in the morning paper; the reader is a stranger to 8 of them.',
                'Now compute: 10 \u2212 8 = 2 stories touch the reader directly — one local story and the reading itself.',
                'So the reader spends the morning inside 8 lives about which it knows nothing, reading them as OURS — the same page, the same hour.',
                'Hence the verdict: the 1 shared ritual glues the strangers; simultaneity, not acquaintance — Anderson\u2019s imagined community counted.',
              ],
              answer: '10 \u2212 8 = 2 touch the reader; the glue is the shared ritual of simultaneous reading (Anderson 1983).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Build the plebiscite ledger: state Renan\u2019s six daily renewals and gloss each.',
              solution: [
                'Sol. Six rows, one day.',
                'Tax — the citizen funds the state again, voluntarily; the fiscal covenant re-signed.',
                'Ballot — the vote cast again, or the counting accepted as one\u2019s own between elections.',
                'Language — the tongue spoken at home and street alike, in the shared standard.',
                'Road — the same streets walked with strangers, the city\u2019s rules doing the introducing.',
                'Anthem — the same verse sung, knowing strangers sing it too; and law — the rules obeyed as one\u2019s own.',
                'Hence Renan\u2019s point made countable: none of the six is a birthright; each is a daily act, renewed or lost.',
              ],
              answer: 'Six renewals — tax, ballot, language, road, anthem, law — each a daily act of re-membership.',
              figures: [
                {
                  caption: 'The plebiscite ledger\u2019s six rows: tax, ballot, language, road, anthem, law — one day, six renewals, no birthright among them.',
                  svg: pol2DSol3({ aria: 'Six numbered ledger rows: tax the fiscal covenant re-signed, ballot the vote cast again, language the shared standard, road streets walked with strangers, anthem the verse sung with strangers, law the rules obeyed as one\u2019s own; footnote: none is a birthright, each a daily act.' }),
                },
              ],
            },
            {
              q: 'Argue the congruence case: a province whose language-X speakers form a minority split across two states — what does Gellner\u2019s congruence principle demand, and at what price?',
              solution: [
                'Sol. State the principle, apply, price.',
                'The principle: the political and the national unit should be congruent — one culture, one state, one school system.',
                'Now apply: the language-X minority fails congruence twice over — its culture spans two political units, and neither unit is \u201cits\u201d.',
                'So the principle demands either a language-X political unit or a culture transfer — schooling the minority into the majority\u2019s high culture.',
                'Hence the price: the first route redraws borders (secession), the second dissolves a tongue (homogenisation) — Gellner\u2019s law is also its warning.',
              ],
              answer: 'Congruence demands one unit or one culture; the price is a border or a tongue — the law cuts both ways.',
            },
            {
              q: 'Place the 42nd Amendment: what was inserted, when, where — and why the insertion matters for the Indian meaning of secularism.',
              solution: [
                'Sol. Three facts, one meaning.',
                'What: two words — \u201csocialist\u201d and \u201csecular\u201d. Where: the Preamble of the Constitution.',
                'Now the date: 18 December 1976, at the Emergency\u2019s height, by the 42nd Amendment.',
                'So the meaning: Articles 25\u201328 had practised equal-distance secularism since 1950; 1976 wrote the DECLARATION in — the state now advertises the discipline it already performed.',
                'Hence the trap avoided: the word did not import the French or American wall; the Preamble names the principled-distance settlement.',
              ],
              answer: '\u201cSocialist\u201d and \u201csecular\u201d inserted into the Preamble, 18 December 1976 — a declaration of the already-practised equal distance.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Essay — the wall versus principled distance. State the strongest case for each model, and give the exam-honest verdict on the four-scenario ledger.',
              solution: [
                'Sol. Steel-man both, then judge by the ledger.',
                'The wall\u2019s strongest case: a bright-line rule needs no case-by-case judging — no aid ever means no unequal aid, minorities are protected from the majority\u2019s generosity, and France\u2019s 1905 settlement shows the wall can last a century.',
                'Now the ruler\u2019s strongest case: identical treatment of unequal situations is not equality — a fast-day menu, an equal grant, a regulated procession serve the least-advantaged community, which the wall leaves unaided.',
                'So run the ledger: on all 8 cells the ruler\u2019s verdicts are arguable on public reasons, while the wall\u2019s 4 repeats are either over- or under-inclusive.',
                'Hence the verdict: both are secular; the wall cannot see context and the ruler must justify it — India\u2019s articles chose the ruler and fitted the public-reasons leash.',
              ],
              answer: 'Wall: bright-line protection at the price of context-blindness; ruler: contextual equality at the price of justification.',
            },
            {
              q: 'Essay — argue Tagore\u2019s critique of nationalism priced honestly: what it sees, what it misses, and the civic nation\u2019s reply.',
              solution: [
                'Sol. See, miss, reply.',
                'What Tagore sees: the nation as \u201cthe organisation of politics and commerce\u201d — a machine of power and profit; Gellner\u2019s homogenised high culture and Anderson\u2019s print machinery are that machine in modern dress, and the century\u2019s wars were its footnotes.',
                'Now what he misses: the civic nation\u2019s membership rule — anyone may belong — plus a distance discipline (Articles 25\u201328) that refuses the state a faith, and a plebiscite that keeps membership renewable.',
                'So the critique lands hardest on ethnic and martial nationalism, least on the constitutional civic form that forbids exactly the fusion Tagore feared.',
                'Hence the priced verdict: Tagore is the standing cross-examiner, not the refutation — the Indian settlement metabolised his warning into safeguards.',
              ],
              answer: 'Tagore sees the machine and history confirms it; he misses the civic form\u2019s safeguards — critique priced, not refuted.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Synthesis — can a civic nation hold a deeply religious polity together? State the Preamble\u2019s answer against the two-nation counter.',
              solution: [
                'Sol. The Preamble argues, the counter argues back.',
                'The Preamble\u2019s answer: \u201cWE, THE PEOPLE\u201d constitutes membership by citizenship, not creed; Articles 25\u201328 give every faith liberty inside and reform outside; Article 30(2) protects the minorities\u2019 institutions.',
                'Now the counter: the two-nation thesis says faith IS the glue, and a polity of two faiths is two nations — partition is the thesis\u2019s verdict.',
                'So the civic nation\u2019s reply is not denial but displacement: faith belongs to citizens, not to the state\u2019s structure — the ledger\u2019s interventions run on public reasons, so no faith is the constitution\u2019s faith.',
                'Hence the verdict: a civic nation can hold a religious polity together precisely BECAUSE its glue is a daily practice — the plebiscite\u2019s six renewals; the price is permanent justification, and that price is the point.',
              ],
              answer: 'Yes — by citizenship plus equal distance plus the daily plebiscite; the price is permanent public justification.',
            },
            {
              q: 'Prove that secularism and nationalism are complements, not rivals, using the four-scenario ledger and the daily plebiscite — the two debates share one glue question.',
              solution: [
                'Sol. Two instruments, one question, one proof.',
                'First the ledger: the state\u2019s equal-distance discipline is what makes the polity SAFE for every faith — without it, one faith\u2019s capture turns co-faithers into co-nationals only by conversion or exclusion.',
                'Now the plebiscite: the people\u2019s daily renewals (tax, ballot, language, road, anthem, law) are what make the polity OWNED by every citizen — without them, the nation collapses into blood and soil.',
                'So each instrument supplies what the other cannot: secularism disciplines faith\u2019s claim, the civic nation supplies belonging\u2019s claim — and both answer ONE question: what glues a polity without a shared faith or blood.',
                'Hence the proof: complements — the Preamble plus Articles 25\u201328 and 29\u201330(2) is the two instruments written as one constitution.',
              ],
              answer: 'Complements: secularism disciplines faith\u2019s claim, civic nationalism supplies belonging\u2019s claim — one glue question, two instruments.',
            },
          ],
        },
      ],
    },
  ],
}
