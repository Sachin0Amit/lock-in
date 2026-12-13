import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 2 — lesson 2.2 "The Postpositional Vibhakti Census"
 * (SEAT B of the hindi-ch02 authoring swarm; task hin2-B).
 *
 * The lesson carries the pinned postpositional register: the 7 forms /
 * 8 jobs census (से carries two jobs: with/by + from), the oblique table
 * computed as string operations — m.sg -ā→-e (लड़का→लड़के), unchanged
 * otherwise (घर, आदमी, लड़की, किताब); m.pl -े→-ों (लड़कों, घरों) else +ों
 * (किताबों); f.pl ियाँ→ियों (लड़कियों) — the genitive cascade of 4 cells
 * / 3 distinct forms (का m sg, के m pl, की f sg = f pl), the genitive
 * chain marking EVERY link (लड़के की दादी की किताब — 2× की), the ने gate
 * (3 perfective windows lit of 5; never with the intransitive लड़का सोया),
 * the double-agreement surprise (लड़के ने रोटी खाई — f object → f verb),
 * को's 3 jobs (specific-human accusative, dative-experiencer मुझे भूख है,
 * infinitive purpose) and the locatives में / पर / तक.
 *
 * Prefix law: every helper and figure function carries the hin2B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin2Bc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const hin2Bf = 'system-ui, sans-serif'
const hin2Br = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin2B SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin2BTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin2Bc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin2Br(x)}" y="${hin2Br(y)}" font-family="${hin2Bf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin2BDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin2Bc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin2Br(x)}" y="${hin2Br(y)}" font-family="${hin2Bf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Bc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin2Br(x1)}" y1="${hin2Br(y1)}" x2="${hin2Br(x2)}" y2="${hin2Br(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin2BRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin2Br(x)}" y="${hin2Br(y)}" width="${hin2Br(w)}" height="${hin2Br(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin2BArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin2Br(x)},${hin2Br(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin2BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Bc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin2BLine(x1, y1, x2, y2, color, w, dash) + hin2BArrowHead(x2, y2, a, color)
}

const hin2BPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin2Bc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin2BRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin2BTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin2BBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin2Br(cx)}" cy="${hin2Br(cy)}" r="9.5" fill="${hin2Bc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin2Br(cx)}" y="${hin2Br(cy + 4)}" font-family="${hin2Bf}" font-size="11" fill="${hin2Bc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the 4-cell oblique grid, computed before → after */
const hin2BFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 688, 418, hin2Bc.paper, hin2Bc.green, 1.6, 12))
  p.push(hin2BTxt(350, 32, 'the oblique grid: four cells, every transform computed', 13.5, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 50, 'direct → oblique, shown as string operations on the word itself', 10.5, hin2Bc.tealInk))
  const cells: Array<[number, number, string, string, Array<[string, string, string]>]> = [
    [30, 66, 'cell 1 · masculine singular', 'ā → e (else unchanged)', [
      ['लड़का', 'लड़के', 'larkā → larke'],
      ['घर', 'घर', 'ghar → ghar'],
    ]],
    [345, 66, 'cell 2 · masculine plural', '-e → -oṃ (else + oṃ)', [
      ['लड़के', 'लड़कों', 'larke → larkoṃ'],
      ['घर', 'घरों', 'ghar → gharoṃ'],
    ]],
    [30, 236, 'cell 3 · feminine singular', 'unchanged', [
      ['किताब', 'किताब', 'kitāb → kitāb'],
      ['लड़की', 'लड़की', 'larkī → larkī'],
    ]],
    [345, 236, 'cell 4 · feminine plural', 'iyāṃ → iyoṃ (eṃ → oṃ)', [
      ['लड़कियाँ', 'लड़कियों', 'larkiyāṃ → larkiyoṃ'],
      ['किताबें', 'किताबों', 'kitābeṃ → kitāboṃ'],
    ]],
  ]
  for (const [x, y, head, rule, exs] of cells) {
    p.push(hin2BRect(x, y, 325, 156, hin2Bc.white, hin2Bc.amber, 2.2, 10))
    p.push(hin2BPill(x + 10, y + 8, head, hin2Bc.orange))
    p.push(hin2BTxt(x + 162, y + 44, rule, 11.5, hin2Bc.deep, 'middle', '700'))
    exs.forEach((e, i) => {
      const ey = y + 82 + i * 44
      p.push(hin2BDev(x + 80, ey, e[0], 22))
      p.push(hin2BArrow(x + 130, ey - 7, x + 180, ey - 7, hin2Bc.orange, 2.2))
      p.push(hin2BDev(x + 240, ey, e[1], 22))
      p.push(hin2BTxt(x + 162, ey + 16, e[2], 9.5, hin2Bc.tealInk))
    })
  }
  p.push(hin2BTxt(350, 410, 'the postposition pulls the oblique: लड़के में (larke meṃ), घरों से (gharoṃ se), किताबों पर (kitāboṃ par)', 11, hin2Bc.ink, 'middle', '700'))
  return hin2BSvg(700, 430, label, p.join(''))
}

/* F2 — the 8-job wheel of the 7 forms (से carries two jobs) */
const hin2BFig2 = (label: string): string => {
  const p: string[] = []
  const cx = 350, cy = 235
  p.push(hin2BRect(6, 6, 688, 418, hin2Bc.paper, hin2Bc.green, 1.6, 12))
  p.push(hin2BTxt(350, 30, 'the postpositional wheel: 7 forms carrying 8 jobs', 13.5, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 48, 'से is the census\u2019s only double-entry form — with/by and from', 10.5, hin2Bc.tealInk))
  // the hub
  p.push(`<circle cx="${cx}" cy="${cy}" r="78" fill="${hin2Bc.panel}" stroke="${hin2Bc.amber}" stroke-width="2.4"/>`)
  p.push(hin2BTxt(cx, cy - 34, '7 forms', 16, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(cx, cy - 12, '8 jobs', 13, hin2Bc.orange, 'middle', '700'))
  p.push(hin2BDev(cx, cy + 22, 'ने को से का', 15))
  p.push(hin2BDev(cx, cy + 48, 'की के में पर तक', 15))
  // the 8 job spokes
  const jobs: Array<[string, number, string]> = [
    ['ने · the perfective doer', 270, hin2Bc.orange],
    ['को · the marked object', 315, hin2Bc.teal],
    ['से · with / by', 0, hin2Bc.amber],
    ['से · from', 45, hin2Bc.amber],
    ['का की के · possessor', 90, hin2Bc.green],
    ['में · in', 135, hin2Bc.lime],
    ['पर · on', 180, hin2Bc.lime],
    ['तक · until', 225, hin2Bc.red],
  ]
  for (const [lab, deg, col] of jobs) {
    const a = (deg * Math.PI) / 180
    const c = Math.cos(a), s = Math.sin(a)
    const x1 = cx + 84 * c, y1 = cy + 84 * s
    const x2 = cx + 118 * c, y2 = cy + 118 * s
    p.push(hin2BLine(x1, y1, x2, y2, col, 2.2))
    const px = cx + 152 * c, py = cy + 152 * s
    const w = Math.round(lab.length * 10.5 * 0.56 + 16)
    const h = Math.round(10.5 + 9)
    p.push(hin2BPill(px - w / 2, py - h / 2, lab, col))
  }
  p.push(hin2BTxt(350, 414, 'the wheel counts 8 jobs over 7 forms because से carries two: the instrument (with / by) and the source (from)', 11, hin2Bc.ink, 'middle', '700'))
  return hin2BSvg(700, 430, label, p.join(''))
}

/* F3 — the ne-window timeline: 3 lit windows of 5 */
const hin2BFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 688, 388, hin2Bc.paper, hin2Bc.green, 1.6, 12))
  p.push(hin2BTxt(350, 30, 'the ने windows: three lit of five', 13.5, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 48, 'the ergative lamp lights only in the perfective tenses of a transitive verb', 10.5, hin2Bc.tealInk))
  const wins: Array<[string, string, string, string, boolean]> = [
    ['pluperfect', 'खाया था', 'khāyā thā', 'window LIT', true],
    ['simple past', 'खाया', 'khāyā', 'window LIT', true],
    ['perfect', 'खाया है', 'khāyā hai', 'window LIT', true],
    ['present', 'खाता है', 'khātā hai', 'window dark', false],
    ['future', 'खाएगा', 'khāegā', 'window dark', false],
  ]
  wins.forEach((wd, i) => {
    const x = 24 + i * 134
    p.push(hin2BRect(x, 66, 120, 152, wd[4] ? hin2Bc.panel : hin2Bc.white, wd[4] ? hin2Bc.amber : hin2Bc.sep, wd[4] ? 2.6 : 1.6, 10))
    p.push(hin2BBadge(x + 16, 84, String(i + 1), wd[4] ? hin2Bc.orange : hin2Bc.sep))
    p.push(hin2BTxt(x + 60, 88, wd[0], 11, hin2Bc.deep, 'middle', '700'))
    p.push(hin2BDev(x + 60, 132, wd[1], 22))
    p.push(hin2BTxt(x + 60, 158, wd[2], 9.5, hin2Bc.tealInk))
    p.push(hin2BTxt(x + 60, 184, wd[3], 10, wd[4] ? hin2Bc.orange : hin2Bc.tealInk, 'middle', '700'))
    if (wd[4]) p.push(hin2BTxt(x + 60, 204, 'लड़के ने — the doer marked', 9.5, hin2Bc.ink, 'middle'))
    else p.push(hin2BTxt(x + 60, 204, 'लड़का — direct form', 9.5, hin2Bc.ink, 'middle'))
  })
  p.push(hin2BArrow(30, 246, 668, 246, hin2Bc.amber, 2.4))
  p.push(hin2BTxt(350, 268, 'time runs left to right: the three perfective windows lit, the two imperfective windows dark', 10.5, hin2Bc.tealInk))
  p.push(hin2BRect(24, 286, 652, 88, hin2Bc.white, hin2Bc.sep, 1.6, 10))
  p.push(hin2BTxt(350, 310, 'the gate: transitive + perfective — both keys, or the lamp stays dark', 12, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 334, 'लड़का सोया (larkā soyā, the boy slept) — intransitive: ने never enters, in any window', 10.5, hin2Bc.ink))
  p.push(hin2BTxt(350, 358, 'लड़के ने रोटी खाई (larke ne roṭī khāī) — transitive + past: ने enters, and the verb echoes the f object', 10.5, hin2Bc.ink))
  p.push(hin2BTxt(350, 384, 'the verb agrees with the object, not the subject: खाई (f sg), खाए (m pl), खाया (m sg default)', 10.5, hin2Bc.ink, 'middle', '700'))
  return hin2BSvg(700, 400, label, p.join(''))
}

/* F4 — the genitive cascade chain: लड़के की दादी की किताब, every link tagged */
const hin2BFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 688, 348, hin2Bc.paper, hin2Bc.green, 1.6, 12))
  p.push(hin2BTxt(350, 30, 'the genitive chain: every link marked', 13.5, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 48, 'लड़के की दादी की किताब (larke kī dādī kī kitāb) — the boy\u2019s grandmother\u2019s book', 10.5, hin2Bc.tealInk))
  // the three chain boxes
  p.push(hin2BRect(36, 70, 160, 112, hin2Bc.panel2, hin2Bc.orange, 2.2, 10))
  p.push(hin2BDev(116, 106, 'लड़के', 26))
  p.push(hin2BTxt(116, 130, 'larke', 9.5, hin2Bc.tealInk))
  p.push(hin2BTxt(116, 152, 'owner · m sg → oblique', 9.5, hin2Bc.ink, 'middle', '700'))
  p.push(hin2BRect(276, 70, 160, 112, hin2Bc.panel, hin2Bc.amber, 2.2, 10))
  p.push(hin2BDev(356, 106, 'दादी', 26))
  p.push(hin2BTxt(356, 130, 'dādī', 9.5, hin2Bc.tealInk))
  p.push(hin2BTxt(356, 152, 'possessed 1 · f sg', 9.5, hin2Bc.ink, 'middle', '700'))
  p.push(hin2BRect(506, 70, 158, 112, hin2Bc.panel, hin2Bc.amber, 2.2, 10))
  p.push(hin2BDev(585, 106, 'किताब', 24))
  p.push(hin2BTxt(585, 130, 'kitāb', 9.5, hin2Bc.tealInk))
  p.push(hin2BTxt(585, 152, 'possessed 2 · f sg', 9.5, hin2Bc.ink, 'middle', '700'))
  // the two की links between the boxes
  p.push(hin2BArrow(200, 110, 220, 110, hin2Bc.green, 2.4))
  p.push(hin2BRect(224, 94, 44, 32, hin2Bc.white, hin2Bc.green, 2, 8))
  p.push(hin2BDev(246, 116, 'की', 20))
  p.push(hin2BArrow(440, 110, 447, 110, hin2Bc.green, 2.4))
  p.push(hin2BRect(450, 94, 44, 32, hin2Bc.white, hin2Bc.green, 2, 8))
  p.push(hin2BDev(472, 116, 'की', 20))
  // the per-link tags, under the box row
  p.push(hin2BTxt(210, 196, 'link 1: की agrees with दादी (f sg)', 9.5, hin2Bc.ink, 'middle', '700'))
  p.push(hin2BTxt(500, 196, 'link 2: की — किताब (f sg); 2× की total', 9.5, hin2Bc.ink, 'middle', '700'))
  p.push(hin2BTxt(350, 216, 'the owner लड़का sits oblique → लड़के before the genitive; the possessed nouns run the agreement', 10, hin2Bc.orange, 'middle', '700'))
  // the cascade census band
  p.push(hin2BRect(36, 232, 628, 92, hin2Bc.white, hin2Bc.sep, 1.6, 10))
  const forms: Array<[string, string, string]> = [
    ['का', 'kaa', 'm sg'],
    ['के', 'ke', 'm pl'],
    ['की', 'kii', 'f sg = f pl'],
  ]
  forms.forEach((f, i) => {
    const x = 60 + i * 200
    p.push(hin2BRect(x, 248, 170, 52, hin2Bc.panel, hin2Bc.green, 1.6, 8))
    p.push(hin2BDev(x + 34, 282, f[0], 22))
    p.push(hin2BTxt(x + 100, 272, f[1], 10.5, hin2Bc.tealInk))
    p.push(hin2BTxt(x + 100, 288, f[2], 9.5, hin2Bc.ink, 'middle', '700'))
  })
  p.push(hin2BTxt(350, 340, '4 cells, 3 distinct forms: की doubles for f sg and f pl — the cascade\u2019s economy', 10.5, hin2Bc.ink, 'middle', '700'))
  return hin2BSvg(700, 360, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the m sg oblique machine as a string op */
const hin2BSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 328, 132, hin2Bc.paper, hin2Bc.teal, 1.6, 10))
  p.push(hin2BTxt(170, 30, 'the m sg oblique machine', 12, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BDev(62, 66, 'लड़का', 20))
  p.push(hin2BRect(112, 42, 100, 32, hin2Bc.panel, hin2Bc.amber, 2, 8))
  p.push(hin2BTxt(162, 62, 'ā → e', 11, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BArrow(90, 58, 110, 58, hin2Bc.orange, 2))
  p.push(hin2BArrow(214, 58, 234, 58, hin2Bc.orange, 2))
  p.push(hin2BDev(268, 66, 'लड़के', 20))
  p.push(hin2BTxt(170, 94, 'ghar (घर) has no ा — it passes through unchanged', 9.5, hin2Bc.tealInk))
  p.push(hin2BTxt(170, 118, 'one rule, one ending, every masculine singular noun', 9.5, hin2Bc.ink, 'middle'))
  return hin2BSvg(340, 144, label, p.join(''))
}

/* S2 — the ने gate audited on two sentences */
const hin2BSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 328, 168, hin2Bc.paper, hin2Bc.teal, 1.6, 10))
  p.push(hin2BTxt(170, 30, 'the ने gate, audited twice', 12, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BDev(96, 60, 'लड़का सोया', 16))
  p.push(hin2BTxt(96, 78, 'soyā — intransitive', 9.5, hin2Bc.tealInk))
  p.push(hin2BPill(178, 48, 'no ने — dark', hin2Bc.sep, 10, hin2Bc.white))
  p.push(hin2BTxt(96, 100, 'the sleeper only sleeps; nothing is eaten or done', 9.5, hin2Bc.ink))
  p.push(hin2BDev(96, 134, 'लड़के ने रोटी खाई', 16))
  p.push(hin2BTxt(96, 152, 'khāī — transitive + past', 9.5, hin2Bc.tealInk))
  p.push(hin2BPill(224, 122, 'ने — LIT', hin2Bc.orange, 10, hin2Bc.panel))
  p.push(hin2BTxt(170, 164, 'both gate keys turn: transitive + perfective', 9.5, hin2Bc.ink, 'middle'))
  return hin2BSvg(340, 180, label, p.join(''))
}

/* S3 — picking का · के · की from the possessed thing */
const hin2BSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 328, 148, hin2Bc.paper, hin2Bc.teal, 1.6, 10))
  p.push(hin2BTxt(170, 28, 'picking का · के · की: the possessed decides', 12, hin2Bc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['घर (ghar)', 'm sg → का', 'लड़के का घर'],
    ['कमरे (kamre)', 'm pl → के', 'लड़के के कमरे'],
    ['किताब (kitāb)', 'f → की', 'लड़के की किताब'],
  ]
  rows.forEach((r, i) => {
    const y = 44 + i * 34
    p.push(hin2BDev(84, y, r[2], 16))
    p.push(hin2BTxt(220, y - 4, r[0], 9.5, hin2Bc.tealInk, 'start'))
    p.push(hin2BTxt(220, y + 10, r[1], 9.5, hin2Bc.deep, 'start', '700'))
  })
  return hin2BSvg(340, 160, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */

export const lessonHin202: Lesson = {
  id: 'hin-vibhakti-census',
  number: '2.2',
  title: 'The Postpositional Vibhakti Census',
  concepts: [
    'the 7 postposition forms / 8 jobs census',
    'the direct → oblique shift',
    'the 4-cell oblique table',
    'the genitive cascade का के की',
    'the ने gate and its 3 windows',
    'the double-agreement surprise',
    'को and its 3 jobs',
  ],
  objectives: [
    'take any Hindi noun from direct to oblique across all four gender–number cells',
    'name the 7 postposition forms and assign each of the 8 census jobs to its form',
    'choose का, के or की in a genitive chain by agreeing with the possessed thing, and mark every link',
    'decide when ने enters a sentence using the transitive + perfective gate, and echo the object in the verb',
    'parse a full postpositional sentence aloud, form by form, job by job',
  ],
  prerequisites: ['hin-genders-logic'],
  sources: ['hin-ch02-ground'],
  blocks: [
    { kind: 'para', text: 'Lesson 2.1 gave you the nouns of Hindi and their genders; this lesson gives them their jobs. English does its case work with word order and tiny prepositions placed before the noun — "from the boy", "in the house", "until evening". Hindi does the same work with tiny words placed after the noun — लड़के से (larke se, from the boy), घर में (ghar meṃ, in the house), शाम तक (śām tak, until evening) — and it demands one extra step English never asks for: the noun itself changes shape before most of those little words arrive. That change of shape is the oblique, and the little words are the postpositions. Together they are the vibhakti machinery — the case system of Hindi — and this lesson runs the full census of it: seven forms carrying eight jobs, one table of four oblique cells, one cascade of three genitive forms, and one gate with three lit windows.' },
    { kind: 'callout', tone: 'definition', title: 'Vibhakti, postposition, oblique — the census\u2019s three words', text: 'Vibhakti (विभक्ति, vibhakti) is the grammar\u2019s own Sanskrit name for case — the work of saying who does what to whom, where, from where and until when. Hindi performs that work with postpositions (परसर्ग, parasarga): little words that follow the noun, the mirror image of English prepositions — घर में (ghar meṃ) is literally "house in". Before most postpositions the noun sheds its dictionary form and takes the oblique (the marked joining form): लड़का (larkā) becomes लड़के (larke) in लड़के से (larke se, "from the boy"). The census of this lesson counts the postposition forms, the jobs they carry, and the oblique shapes they demand.' },
    { kind: 'para', text: 'The engine itself is a two-step machine, and the order never varies. Step one: find the postposition — में (in), पर (on), से (from / with), तक (until), को (to), ने (the doer-mark of perfective transitive sentences), or the genitive triple का / की / के (of). Step two: before that postposition, the noun takes its oblique form from the four-cell grid. English speakers must unlearn one habit here: the little word comes AFTER the noun, so घर में reads "house-in", not "in the house". Once the order is yours, the two-step engine runs the same way for every noun you own from lesson 2.1 — लड़का, लड़की, घर, किताब — because the census is host-blind: the same seven forms serve every noun in the language.' },
    { kind: 'figure', caption: 'The oblique grid: the four gender–number cells with each transform computed from the direct form — लड़का→लड़के, घर→घर, लड़के→लड़कों, घर→घरों, किताब→किताबों, लड़कियाँ→लड़कियों.', svg: hin2BFig1('The four cell oblique grid of Hindi showing masculine singular a to e, masculine plural to on, feminine singular unchanged and feminine plural iyaam to iyon, each with a before and after example in Devanagari and IAST') },
    { kind: 'heading', text: 'The Oblique Census: Four Cells, Computed' },
    { kind: 'para', text: 'The grid of four cells is the whole singular story, and it is kinder than it looks. Cell one, masculine singular: if the noun ends in ा (the -ā of लड़का, केला, बच्चा), the oblique swaps it for े — लड़का→लड़के (larkā→larke), केला→केले (kelā→kele). If it ends in anything else — घर (ghar), आदमी (ādmī), दिन (din) — the singular oblique leaves it unchanged. Cell three, feminine singular: always unchanged, whatever the ending — लड़की stays लड़की (larkī→larkī), किताब stays किताब (kitāb→kitāb), दादी stays दादी (dādī→dādī). So in the singular, the oblique is VISIBLE exactly once: on -ā masculines. Everywhere else the singular noun walks into the postpositional phrase looking exactly as it did in the dictionary. That invisibility is a gift — but it is also why learners forget the oblique exists until the plurals arrive.' },
    { kind: 'para', text: 'The plural cells make the oblique visible on every noun, no exceptions. Cell two, masculine plural: the direct plural of -ā masculines ends in े (लड़के, larke — the boys), and the oblique swaps that े for ों — लड़के→लड़कों (larke→larkoṃ), the nasalised ं riding on the ो. Masculines that pluralise otherwise — घर→घर (ghar→ghar, unchanged in the direct plural) — simply add ों: घर→घरों (ghar→gharoṃ). Cell four, feminine plural: the direct plural ends in याँ or एं — लड़कियाँ (larkiyāṃ), किताबें (kitābeṃ) — and the oblique converts both to ओं: लड़कियाँ→लड़कियों (larkiyāṃ→larkiyoṃ), किताबें→किताबों (kitābeṃ→kitāboṃ). Notice the economy: by the time you reach the oblique plural, Hindi has funnelled every noun of the language into a single nasalised -ों ending. The plural oblique is the great flattener of the system.' },
    { kind: 'derivation', title: 'Deriving लड़कियों (larkiyoṃ) from the dictionary form लड़कियाँ (larkiyāṃ)', statement: 'Run the feminine-plural oblique machine on लड़कियाँ (the girls) and verify the result inside a real postpositional phrase.', steps: [
      { label: 'Identify the cell', explanation: 'लड़कियाँ is feminine and plural — cell four of the grid, the ियाँ → ियों cell. The dictionary form ends in याँ (yāṃ) with the nasalised ँ riding on the ा.' },
      { label: 'Apply the swap', explanation: 'Replace the याँ ending with यों: the य survives, the ा+ँ pair yields to ो+ं. As a string operation: लड़कियाँ → replace याँ with यों → लड़कियों (larkiyāṃ → larkiyoṃ).' },
      { label: 'Cross-check on the other f-pl class', explanation: 'The किताबें (kitābeṃ) class runs the same funnel: एं (eṃ) → ओं (oṃ), giving किताबों (kitāboṃ). Both feminine plural classes land on the same -ों ending — the flattener at work.' },
      { label: 'Use it in a phrase', explanation: 'Place the result before a postposition: लड़कियों के स्कूल (larkiyoṃ ke skūl, "the girls\u2019 school") — the oblique form carries the genitive, never the direct लड़कियाँ.' },
      { label: 'Verify against the direct plural', explanation: 'The direct form लड़कियाँ never appears before a postposition. If your phrase shows याँ before में, से, को, तक or the genitives, the machine has not run.' },
    ], result: 'लड़कियाँ → लड़कियों (larkiyāṃ → larkiyoṃ): the ियाँ → ियों swap, the fourth cell\u2019s whole job, verified in लड़कियों के स्कूल.' },
    { kind: 'table', caption: 'Table 1 — The oblique census: four cells, the law of each, and a worked phrase before a postposition.', head: ['Cell', 'Direct → oblique', 'The law', 'Worked phrase', 'IAST + meaning'], rows: [
      ['m sg', 'लड़का → लड़के', 'ā → e; every other singular unchanged', 'लड़के से', 'larke se — from the boy'],
      ['m pl', 'लड़के → लड़कों; घर → घरों', 'e → oṃ; else + oṃ', 'घरों में', 'gharoṃ meṃ — in the houses'],
      ['f sg', 'किताब → किताब; लड़की → लड़की', 'unchanged', 'किताब पर', 'kitāb par — on the book'],
      ['f pl', 'लड़कियाँ → लड़कियों; किताबें → किताबों', 'iyāṃ → iyoṃ; eṃ → oṃ', 'किताबों से', 'kitāboṃ se — from the books'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'The direct-form trap — the commonest error in the chapter', text: 'The postposition pulls the oblique; writing the direct form before one is the classic learner error, and examiners mark it relentlessly. लड़का में, लड़का से, लड़कियाँ के लिए are all wrong: the grid must run first, giving लड़के में (larke meṃ), लड़के से (larke se), लड़कियों के लिए (larkiyoṃ ke lie). The trap is at its worst in the singular, where only the -ā masculines show any change — घर में is correct as written, so a learner who "fixed" every noun would break it. Run the census cell by cell: ask which cell, then apply that cell\u2019s law, and let the unchanged cells stay unchanged.' },
    { kind: 'para', text: 'Two honest footnotes belong in the census, and both are the kind examiners love. First, the postposition जैसा / जैसे (jaisā / jaise, "like") is the system\u2019s polite exception: it takes the direct form — लड़का जैसा (larkā jaisā, "like a boy") — a fossil of an older stage of the language that the census simply records and moves past. Second, the oblique is a STEM form, not a full case: it is the shape the noun wears whenever a postposition holds its hand, and the postposition does the actual case work. That division of labour is why Hindi needs only two noun forms (direct and oblique) where Latin needs six or more: the little words carry the load the endings used to. The pronouns of lesson 2.3 will show the same two-step machinery working harder, because pronouns have kept more of their old shapes.' },
    { kind: 'heading', text: 'The Wheel of Eight Jobs' },
    { kind: 'para', text: 'With the oblique grid computed, the census can count its forms and their jobs. There are seven postposition forms in the school register: ने (ne), को (ko), से (se), the genitive triple का / की / के (kā / kī / ke), में (meṃ), पर (par) and तक (tak). But the census counts EIGHT jobs, not seven, because one form works double: से is both the instrument ("with", "by" — कलम से लिखो, qalam se likho, "write with a pen") and the source ("from" — दिल्ली से, dillī se, "from Delhi"). Every other form carries one head job: ने marks the doer of a completed action, को marks the specific human object, the genitive triple marks the possessor, में locates in, पर locates on, तक runs to an endpoint. The wheel is the chapter\u2019s most reused reference diagram — pin it where you can see it, because every sentence you will ever parse runs through one of its spokes.' },
    { kind: 'figure', caption: 'The postpositional wheel: the 7 forms around the hub, each carrying its census job — with से doing double duty, the wheel totals 8 jobs.', svg: hin2BFig2('The postpositional wheel of Hindi showing the seven case forms ne, ko, se, kaa kii ke, mem, par and tak around a central hub, with the form se appearing twice to carry both the instrument job and the source job') },
    { kind: 'para', text: 'Take the spokes one by one. ने (ne) is the strangest and the most powerful: it marks the doer of an action that is both transitive and complete — the ergative mark, and it gets its own section below. को (ko) marks the specific human object: अध्यापक को पुकारो (adhyāpak ko pukāro, "call the teacher") — the को appears because the teacher is a particular, living, human target; a book being read needs no को. से (se) carries its two jobs with equal weight: instrument — the thing in the doer\u2019s hand (बस से जाओ, bas se jāo, "go by bus") — and source — the point something moves away from (बाज़ार से लौटे, bāzār se laute, "returned from the market"). The same tiny syllable, two completely different census jobs; context alone decides which spoke is lit.' },
    { kind: 'para', text: 'The locative spokes are the gentlest. में (meṃ) means "in" — घर में (ghar meṃ, in the house), दिल्ली में (dillī meṃ, in Delhi) — and it also frames time spans: सुबह में (subah meṃ, in the morning). पर (par) means "on" — मेज़ पर (mez par, on the table), दीवार पर (dīvār par, on the wall) — and it stretches to "at" for stations and stops: स्टेशन पर (steśan par, at the station). तक (tak) runs an axis to its endpoint — स्कूल तक (skūl tak, up to school), रात तक (rāt tak, until night) — and pairs with से to fence a range: दिल्ली से आगरा तक (dillī se āgrā tak, "from Delhi to Agra"). Three words, the whole geography of a sentence.' },
    { kind: 'para', text: 'को deserves its full job list now, because the census counts three. Job one is the specific-human accusative you met above — लड़के को बुलाओ (larke ko bulāo, "call the boy"). Job two is the dative-experiencer, and it is one of Hindi\u2019s signature structures: the feeler stands in the dative while the feeling is the subject — मुझे भूख है (mujhe bhūkh hai, literally "to-me hunger is", i.e. "I am hungry"), उसे ठंड लगती है (use thaṇḍ lagtī hai, "he feels cold"). In job two the pronouns arrive pre-fused — मुझे (mujhe) is मैं (maiṃ) already wearing को — and lesson 2.3 will hand you that full fusion register. Job three is the infinitive-purpose job: when the purpose of an action is named by an infinitive, को can mark that purpose phrase — समझने को समय लगा (samajhne ko samay lagā, "it took time to understand", literally "for-understanding took time"). Three jobs, one form: the wheel counts को\u2019s object job in its eight, and the other two live here in the prose because the census\u2019s counting principle counts head jobs per form with से\u2019s double entry made explicit.' },
    { kind: 'callout', tone: 'insight', title: 'Why a census beats a memorised list', text: 'Eight jobs, seven forms, one wheel — and the whole case system of a language with six hundred million speakers. Compare Latin or Russian, where every noun declines through six to twelve fused endings per number: Hindi paid for its simplicity by making the oblique shift do the invisible work and letting seven little words carry all the visible case meaning. The design lesson is worth naming: keep the noun simple, push the complexity into a small closed class of function words, and make those words\u2019 jobs enumerable. That is exactly the move a good programmer makes when they replace a combinatorial explosion of noun forms with a tiny interpreter — and it is why the census fits on one wheel while a Sanskrit declension table fills a page.' },
    { kind: 'example', title: 'Parse the full postpositional sentence: लड़के ने बाज़ार से रोटी खरीदी (larke ne bāzār se roṭī kharīdī)', steps: [
      'Split the sentence into its spine: लड़के + ने + बाज़ार + से + रोटी + खरीदी — doer, doer-mark, place, source-mark, thing, action.',
      'Run the oblique grid on the doer: the dictionary form is लड़का (larkā), m sg, cell one — ा → े gives लड़के (larke). The postposition ने pulled the oblique before any parsing began.',
      'Assign ने its wheel job: the perfective-doer mark. Its gate (three lit windows) will be checked in the next section — here the verb खरीदी (kharīdī, "bought") is a completed transitive action, so the lamp is lit.',
      'Take the source: बाज़ार (bāzār) is m sg ending in a consonant — cell one says unchanged — and से carries its source job: "from the market".',
      'Now, the object: रोटी (roṭī) is f sg — cell three, unchanged, and no को appears because bread is not a specific human.',
      'Check the verb echo: खरीदी ends in ी because the verb agrees with the f object रोटी, not with the m doer — the double-agreement surprise this lesson names.',
      'Hence: "The boy bought bread (roti) from the market" — and every one of the sentence\u2019s forms is a census item you can now name.',
    ], answer: 'लड़के (oblique m sg) + ने (perfective doer) + बाज़ार (unchanged m sg) + से (source) + रोटी (f object) + खरीदी (verb echoing f object): "the boy bought bread from the market".' },
    { kind: 'heading', text: 'The Genitive Cascade: का, के, की' },
    { kind: 'para', text: 'Possession ("of", the apostrophe-s of English) is carried by the genitive triple का / के / की (kā / ke / kī) — and here the census hides its sharpest trap, because the form is chosen by the WRONG noun if you are careless. The genitive agrees with the POSSESSED thing — the noun that follows it — never with the owner. लड़के का घर (larke kā ghar) is "the boy\u2019s house": the owner लड़का is masculine, but the possessed घर is also masculine singular, so का. Swap the possession and the form follows the new possessed noun: लड़के की किताब (larke kī kitāb) — the book किताब is feminine, so की, even though the owner is still the same boy. The census prices this as four cells with only three distinct forms: का for masculine singular possessions, के for masculine plural, की for feminine — both singular and plural. The feminine\u2019s की doubles up, exactly the way the adjective -ī of lesson 2.4 will double for its feminine cells; the overlap is a family trait.' },
    { kind: 'formula', name: 'The genitive cascade: 4 cells, 3 forms', latex: '\\text{kā} \\; (\\text{m sg}) \\qquad \\text{ke} \\; (\\text{m pl}) \\qquad \\text{kī} \\; (\\text{f sg} = \\text{f pl})', note: 'The possessed noun\u2019s gender and number pick the form: का (m sg), के (m pl), की (f sg and f pl together). Four agreement cells, three distinct forms — the feminine की covers two cells. The owner stands in the oblique before any of them.' },
    { kind: 'table', caption: 'Table 2 — The genitive cascade as a computed grid: the owner stays fixed (लड़के), the possessed noun rotates, and the form follows the possessed.', head: ['Possessed noun', 'Gender + number', 'Genitive form', 'Full phrase', 'IAST + meaning'], rows: [
      ['घर (ghar)', 'm sg', 'का', 'लड़के का घर', 'larke kā ghar — the boy\u2019s house'],
      ['कमरे (kamre)', 'm pl', 'के', 'लड़के के कमरे', 'larke ke kamre — the boy\u2019s rooms'],
      ['किताब (kitāb)', 'f sg', 'की', 'लड़के की किताब', 'larke kī kitāb — the boy\u2019s book'],
      ['किताबें (kitābeṃ)', 'f pl', 'की', 'लड़के की किताबें', 'larke kī kitābeṃ — the boy\u2019s books'],
    ] },
    { kind: 'para', text: 'Notice what Table 2 holds still: the owner. लड़का (larkā) stands oblique — लड़के (larke) — in every row, because the genitive itself is a postposition and pulls the oblique just like में or से do. The owner never changes the genitive form; the possessed thing changes it every time. Now chain the constructions, and the census reveals its most elegant law: in a chain of possessions, EVERY link is marked, each genitive agreeing with the next noun down the chain. लड़के की दादी की किताब (larke kī dādī kī kitāb) — "the boy\u2019s grandmother\u2019s book" — carries the genitive twice, की twice, because two links exist: लड़के → दादी and दादी → किताब. The first की agrees with दादी (feminine singular — grandmother), the second की agrees with किताब (feminine singular — book). Two feminine possessions, two की forms; a masculine noun mid-chain would demand its own का or के at that link. Hindi never lets a link go unmarked — unlike English, which writes "the boy\u2019s grandmother\u2019s book" with two apostrophes only because apostrophes are its link-marking habit too.' },
    { kind: 'figure', caption: 'The genitive chain: लड़के की दादी की किताब drawn link by link, each की tagged with the feminine singular possessed thing it agrees with — the owner oblique, every link marked.', svg: hin2BFig4('The genitive chain of Hindi showing larke ki daadi ki kitaab as three boxes connected by two kii links, each link tagged with the feminine possessed noun it agrees with, and the cascade census of kaa ke kii below') },
    { kind: 'callout', tone: 'theorem', title: 'The every-link law of the genitive chain', text: 'In any chain of possession, each link carries its own genitive form, and each genitive agrees with the noun immediately FOLLOWING it (the possessed), never with the owner behind it. For लड़के की दादी की किताब: link 1 लड़के की दादी (की because दादी is f sg), link 2 दादी की किताब (की because किताब is f sg) — 2× की in one chain. Corollary: the owner always stands oblique (लड़के, never लड़का) because the genitive is itself a postposition; and the form changes the moment the possessed noun changes gender or number, mid-chain as much as at the end.' },
    { kind: 'callout', tone: 'historical', title: 'From eight endings to seven little words', text: 'The word vibhakti is Sanskrit, and Sanskrit is where the story starts: Classical Sanskrit worked its case system with eight fused endings per noun — nominative, accusative, instrumental, dative, ablative, genitive, locative, vocative — sewn into the word itself. Over the thousand-year passage through the Middle Indo-Aryan tongues (Prakrit and Apabhraṃśa) those endings wore down, blurred together, and finally fell away; Hindi rebuilt the case work out of independent little words, many of them grown from old participles and nouns — the genitive का descends from a Sanskrit participle meaning "done, made", and से, को, में, पर, तक each condensed from older phrase-material. The Sanskrit name विभक्ति survived for the new system, but the machinery flipped from endings to postpositions — the same eight jobs, shipped in a smaller, analytic engine. What Hindi kept of the old world is the oblique stem, the fossil the postpositions still attach to.' },
    { kind: 'heading', text: 'The ने Windows: Three Lit of Five' },
    { kind: 'para', text: 'ने (ne) is the census\u2019s most examined form and the one that looks most alien to an English eye: it marks the DOER of an action — but only under two conditions at once. Condition one: the verb is transitive (something is done to something — eating, buying, reading, breaking). Condition two: the action is perfective — complete, finished, viewed as a whole. Both conditions are a gate, and the gate opens in exactly three tenses of the five-tense line: the simple past (लड़के ने रोटी खाई, larke ne roṭī khāī — the boy ate the roti), the perfect (लड़के ने रोटी खाई है — the boy has eaten the roti), and the pluperfect (लड़के ने रोटी खाई थी — the boy had eaten the roti). The present (खाता है, khātā hai) and the future (खाएगा, khāegā) are imperfective — the action ongoing or promised — and their windows stay dark: no ने, ever. Count them: three lit windows of five.' },
    { kind: 'figure', caption: 'The ने gate as a timeline: the pluperfect, simple past and perfect windows lit, the present and future windows dark — three of five, and the intransitive never passes the gate at all.', svg: hin2BFig3('The ne gate timeline of Hindi showing five tense windows from pluperfect to future with the three perfective transitive windows lit and the present and future windows dark, plus the intransitive sentence that never takes ne') },
    { kind: 'para', text: 'The gate\u2019s second key — transitivity — is where the census meets lesson 2.1 again. The sleeper of the classic counterexample, लड़का सोया (larkā soyā, "the boy slept"), sleeps intransitively: nothing is slept, no object exists, and no window in the timeline will ever light ने for the verb सोना (sonā, to sleep). Contrast लड़के ने रोटी खाई: the roti is eaten, the verb खाना (khānā, to eat) is transitive, the past is perfective — both keys turn, ने enters, and the doer लड़का stands oblique before it. Every verb you own has a transitivity you must know the way you know its gender: सोना sleep and जाना go never take ने; खाना eat, पीना drink, पढ़ना read, देखना see and खरीदना buy take ने whenever their window lights.' },
    { kind: 'para', text: 'And now the surprise the gate was hiding: when ने enters, the verb stops agreeing with the doer and agrees with the OBJECT instead. In लड़के ने रोटी खाई the doer is masculine (the boy), yet the verb carries the feminine ी — खाई (khāī) — because रोटी (roṭī) is feminine. Give the doer a masculine singular object and the verb shows its default masculine form: लड़के ने केला खाया (larke ne kelā khāyā — the boy ate a banana). Make the object plural and the verb follows: लड़कियों ने किताबें पढ़ीं (larkiyoṃ ne kitābeṃ paṛhīṃ — the girls read the books), the feminine-plural verb ं and all. This is the double-agreement surprise: two agreement engines in one sentence, the doer marked by ने (agreeing with nothing — ने itself never changes), the verb echoing the thing done. English has nothing like it; the census names it because exams test it constantly.' },
    { kind: 'callout', tone: 'warn', title: 'Two ने traps that cost marks', text: 'Trap one: ने in an imperfective window — लड़के ने रोटी खाता है is wrong twice over (present tense, and the verb now agrees with nothing); the present says लड़का रोटी खाता है, doer in the direct form, no ने anywhere. Trap two: ने with an intransitive — लड़के ने सोया fails the gate\u2019s transitivity key; the sleeper sleeps as लड़का सोया. The repair drill is the same for both traps: check the two keys in order (transitive? perfective?) before writing a single ने, and remember that ने never changes shape — if the verb looks wrong, fix the verb (it should echo the object), never the ने.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where the census is tested', text: 'The case census is standard-mark territory across the exam lane. CBSE Hindi (Course A/B, code 002/085) tests कारक (kārak, case) recognition and रिक्तस्थान (gap-fill) items that ask exactly for the right postposition and the right oblique form — choose between की and के after a given noun, or supply ने where the perfective transitive demands it. The CUET(UG) Hindi section\u2019s grammar and comprehension questions lean on the same machinery inside real passages, and the UPSC compulsory Hindi paper\u2019s प्रयोग (usage) section asks for sentences "as directed" — dative-experiencer frames like मुझे भूख है, genitive chains, and से-source phrases are stock items. Walk in owning three counts: 7 forms, 8 jobs, 3 lit ने-windows of 5 — and the four-cell oblique grid computed, not memorised.' },
    { kind: 'formula', name: 'The ने gate: both keys, or no entry', latex: '\\text{ne} \\iff \\text{transitive verb} \\land \\text{perfective tense}', note: 'ने enters exactly when a transitive verb stands in one of the three perfective windows (simple past खाया, perfect खाया है, pluperfect खाया था). Fail either key — intransitive लड़का सोया, or imperfective खाता है / खाएगा — and the doer stays direct, unmarked. When ने does enter, the verb echoes the object\u2019s gender and number: खाई (f), खाए (m pl).' },
    { kind: 'heading', text: 'The Census Complete: Reading With the Wheel' },
    { kind: 'para', text: 'The full census now fits on one card. Seven forms: ने, को, से, का/की/के, में, पर, तक. Eight jobs: perfective doer, specific-human object, instrument, source, possessor, in, on, until. Four oblique cells: m sg ा→े else unchanged, m pl े→ों else +ों, f sg unchanged, f pl ियाँ→ियों (एं→ों). One cascade: का m sg, के m pl, की f sg = f pl — chosen by the possessed, owner oblique, every chain link marked. One gate: ने only for transitive + perfective, three windows lit of five, verb echoing the object. Reading real Hindi now becomes a census walk: spot the postposition, run the cell, name the job, check the echo. The Parse-the-spine habit from the example above — doer, mark, place, mark, thing, action — is the same walk in sentence order.' },
    { kind: 'para', text: 'Where the census hands over: lesson 2.3 takes the pronouns, which run this same postpositional machinery but with fused, irregular shapes — मुझे, तुझे, उसे are मैं, तू, वह already wearing को, and इन्होंने, उन्होंने are the plural wearers of ने. Lesson 2.4 adds the adjective\u2019s agreement engine, whose का-cascade-style echoes will feel familiar — the genitive you learned here is the third agreement target the adjectives join. And when lesson 2.5 needs a standard for comparison (राम श्याम से लंबा है — taller THAN Shyam), it will borrow से from this wheel for one more job. The census is the chapter\u2019s load-bearing wall: every later lesson hangs a clause on it. Drill the four figures until the transforms fire before you finish reading the noun — that reflex, not memorised sentences, is what the exercises below are for.' },
    { kind: 'terms', items: [
      { term: 'vibhakti (विभक्ति)', def: 'The grammar\u2019s Sanskrit term for case — the marking of who does what to whom, where, from where and until when. In Hindi the work is done by postpositions plus the oblique shift.' },
      { term: 'postposition (परसर्ग, parasarga)', def: 'A small word placed AFTER the noun to mark its job — the mirror of an English preposition: घर में (ghar meṃ, "house-in"). The census counts 7 forms.' },
      { term: 'oblique (the marked form)', def: 'The shape a noun takes before most postpositions, from a four-cell grid: m sg ा→े (लड़का→लड़के), else unchanged in the singular; plural funnels every noun to a nasalised -ों (लड़कों, घरों, किताबों, लड़कियों).' },
      { term: 'ergative mark (ने, ne)', def: 'The form marking the doer of a transitive, perfective action — लड़के ने रोटी खाई. Never with intransitives (लड़का सोया) or imperfective tenses (खाता है, खाएगा). Never changes shape itself.' },
      { term: 'genitive cascade (का · के · की)', def: 'The possession triple agreeing with the POSSESSED noun: का (m sg), के (m pl), की (f sg = f pl). 4 cells, 3 distinct forms; the owner stands oblique; every link of a chain carries its own genitive.' },
      { term: 'dative experiencer', def: 'The को job where the feeler stands marked and the feeling is the subject: मुझे भूख है (mujhe bhūkh hai, "to-me hunger is"). Pronouns arrive pre-fused: मुझे = मैं + को.' },
      { term: 'instrument vs source (से, se)', def: 'से\u2019s two census jobs: the instrument — with/by, the thing in the doer\u2019s hand (कलम से, qalam se, "with a pen") — and the source — from, the point things move away from (दिल्ली से, dillī se, "from Delhi").' },
      { term: 'double agreement', def: 'The ने-sentence surprise: the verb abandons the doer and echoes the object\u2019s gender and number — लड़के ने रोटी खाई (f object → खाई), लड़कियों ने किताबें पढ़ीं (f-pl object → पढ़ीं).' },
      { term: 'kārak (कारक)', def: 'The school register\u2019s name for the case-jobs of the wheel — the exam term CBSE papers use. The eight jobs are the eight kāraks the classroom counts (with से\u2019s double entry and the vocative folded in differently by different books).' },
    ] },
    { kind: 'quiz', title: 'The Census Check', items: [
      {
        q: 'A postposition follows लड़का (larkā, the boy) in the singular. What is the noun\u2019s oblique form before it?',
        options: ['लड़का (unchanged — the singular never moves)', 'लड़के (larke)', 'लड़कों (larkoṃ)', 'लड़की (larkī)', 'लड़कियों (larkiyoṃ)'],
        answer: 1,
        explain: 'लड़का is masculine singular ending in ा — cell one of the grid, which swaps ा for े: लड़का → लड़के (larkā → larke). Option 1 is the direct-form trap: singular oblique IS visible on -ā masculines. Option 3 is the plural oblique (लड़कों), a different cell. Option 4 changes gender, option 5 changes gender and number — neither applies to the same noun.',
      },
      {
        q: 'In लड़के की किताब (larke kī kitāb, "the boy\u2019s book"), what decides that की is used rather than का or के?',
        options: ['the owner लड़का is masculine singular', 'the owner लड़का is plural', 'the owner ends in a consonant', 'the verb of the sentence is feminine', 'the possessed noun किताब is feminine'],
        answer: 4,
        explain: 'The genitive agrees with the POSSESSED thing — the noun that follows — never with the owner. किताब (kitāb) is feminine (one of lesson 2.1\u2019s loan keepers), so की, whether the book is one or many. Options 1-3 all point at the owner, which only supplies the oblique shape (लड़के); option 4 confuses the genitive with the ने-sentence verb echo.',
      },
      {
        q: 'How many of these five verb phrases open a ने window — खाता है (present), खाया (simple past), खाएगा (future), खाया था (pluperfect), सोया (past of सोना, to sleep)?',
        options: ['3', '1', '2', '4', '5'],
        answer: 2,
        explain: 'Exactly 2 — the third option. खाया (simple past) and खाया था (pluperfect) are transitive and perfective: both keys turn, the windows light. खाता है (present) and खाएगा (future) are imperfective: dark, no ने ever. सोया is past but intransitive — the sleeper does nothing to anything, so the transitivity key fails and ने never enters (लड़का सोया, unmarked). The census lists the counts unsorted on purpose: the classic wrong answer is 3, which wrongly lights the present window.',
      },
      {
        q: 'से is the census\u2019s only double-entry form. Which pair of jobs does it carry?',
        options: ['in + on', 'with/by (instrument) + from (source)', 'on + until', 'the doer-mark + the possessor', 'specific-human object + dative experiencer'],
        answer: 1,
        explain: 'से carries two jobs: the instrument — with/by, the thing in the doer\u2019s hand (कलम से लिखो, "write with a pen") — and the source — from, the point things move away from (दिल्ली से, "from Delhi"). That double entry is why 7 forms carry 8 jobs. Options 3 pairs two locatives that belong to पर and तक; option 4 mixes ने and का/के/की; option 5 lists को\u2019s jobs.',
      },
      {
        q: 'In the chain लड़के की दादी की किताब (larke kī dādī kī kitāb), why does की appear exactly twice?',
        options: ['it is a copying doubling — one की is a typo', 'की agrees with the masculine owner लड़का, twice over', 'one की is singular and the other is plural', 'both links are marked, and each की agrees with its feminine possessed noun — दादी, then किताब', 'की doubles because किताब is a plural noun'],
        answer: 3,
        explain: 'The every-link law: a chain of possessions marks each link with its own genitive, agreeing with the noun that follows it. Link 1: लड़के की दादी — दादी (grandmother) is feminine singular, so की. Link 2: दादी की किताब — किताब (book) is feminine singular, so की again. 2× की, both correctly feminine-singular. The rival options all mis-aim the agreement: at the owner (wrong — the possessed decides), at number (wrong — की covers f sg AND f pl), or at a typo (wrong — the chain is exactly as the census computes it).',
      },
    ] },
    { kind: 'exercises', title: 'The Census Drills', sets: [
      { level: 'L1', questions: [
        {
          q: 'Give the oblique form of घर (ghar, house) and लड़की (larkī, girl) in the singular, and build each into a phrase with में (in).',
          solution: [
            'Split the task by cell: घर is masculine singular ending in a consonant; लड़की is feminine singular.',
            'Take cell one\u2019s law: only the -ā ending moves (ा → े). घर has no ा — it passes unchanged.',
            'Take cell three\u2019s law: feminine singular never changes. लड़की stays लड़की.',
            'Now, build the phrases: घर में (ghar meṃ, in the house) and लड़की में (larkī meṃ, in the girl).',
            'Check the honest point: both obliques are invisible in the singular — the grid ran, and nothing shows.',
            'Hence the singular oblique is real even when it looks like nothing: the postposition, not the eye, proves it.',
          ],
          answer: 'घर में (ghar meṃ) and लड़की में (larkī meṃ) — both nouns pass through cell one / cell three unchanged.',
        },
        {
          q: 'Name the seven postposition forms of the census and give one phrase of meaning for each. How many jobs do they carry in total?',
          solution: [
            'List the forms the way the wheel hangs them: ने, को, से, का / की / के, में, पर, तक — count 7.',
            'Take the jobs one by one: ने marks the perfective doer; को marks the specific human object; से is with/by AND from.',
            'The genitive triple का / की / के marks the possessor; में locates in; पर locates on; तक runs to an endpoint.',
            'Now, the census arithmetic: 7 forms, but से carries two jobs — instrument and source — so 7 + 1 = 8 jobs.',
            'Hence the census\u2019s headline count: 7 forms, 8 jobs, one wheel.',
          ],
          answer: 'ने (perfective doer), को (marked object), से (with/by + from), का/की/के (possessor), में (in), पर (on), तक (until) — 7 forms, 8 jobs.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the oblique plural of घर (ghar, house) and of किताब (kitāb, book), naming the string operation each run performs.',
          solution: [
            'Split the two words by class: घर is masculine pluralising by no change; किताब is feminine pluralising with एं.',
            'Take घर\u2019s run: the m-pl oblique law swaps a direct े for ों, else appends ों — घर has no े, so घर + ों = घरों (gharoṃ).',
            'Now, किताब\u2019s run: the direct plural is किताबें (kitābeṃ); the f-pl law converts एं → ओं, giving किताबों (kitāboṃ).',
            'Check both inside phrases: घरों में (gharoṃ meṃ, in the houses) and किताबों से (kitāboṃ se, from the books).',
            'Notice the flattener: a masculine that adds and a feminine that swaps both land on the same nasalised -ों.',
            'Hence घरों and किताबों — two laws, one ending.',
          ],
          answer: 'घरों (gharoṃ — +ों) and किताबों (kitāboṃ — एं→ों); the plural oblique funnels every noun to -ों.',
          figures: [{ caption: 'The m sg oblique machine: ा → े while everything else passes unchanged — the cell-one law as a string operation.', svg: hin2BSol1('The masculine singular oblique machine showing larkaa becoming larke through the a to e rule while ghar passes through unchanged') }],
        },
        {
          q: 'Translate "the boy\u2019s book" into Hindi, marking the oblique step and naming what decides the genitive form.',
          solution: [
            'Split the possession into owner and possessed: लड़का (larkā) owns किताब (kitāb).',
            'Take the owner first: the genitive is a postposition, so the grid runs — लड़का is m sg ending in ा, giving लड़के (larke).',
            'Now, the possessed: किताब is feminine (a loan keeper from lesson 2.1), and the genitive agrees with the possessed — की.',
            'Assemble: लड़के की किताब (larke kī kitāb).',
            'Check by rotating the possessed: लड़के का घर (larke kā ghar) — same boy, masculine house, का. The owner never decided anything.',
            'Hence the translation, with the agreement engine named: लड़के की किताब.',
          ],
          answer: 'लड़के की किताब (larke kī kitāb) — owner लड़के (oblique), की because the possessed किताब is feminine.',
        },
        {
          q: 'In मुझे भूख है (mujhe bhūkh hai), name the को job at work and explain what the word मुझे is wearing.',
          solution: [
            'Split the sentence into feeler, feeling, verb: मुझे (to me) + भूख (hunger) + है (is).',
            'Take the structure: the FEELER stands marked while the feeling acts as the subject — this is को\u2019s dative-experiencer job.',
            'Now, the fusion: मुझे is not मैं + को written out; it is the pronoun मैं pre-fused with को into one irregular word.',
            'Check the contrast with को\u2019s other job: a specific human OBJECT takes the plain form — लड़के को बुलाओ (call the boy) — no feeling, just marking.',
            'Hence the reading "to-me hunger is" = "I am hungry", the dative-experiencer job, with मुझे wearing को invisibly.',
          ],
          answer: 'The dative-experiencer job of को; मुझे is मैं pre-fused with को — "to-me hunger is".',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'से stands in two sentences: लड़के से सुनो (larke se suno, "hear it from the boy") and कलम से लिखो (qalam se likho, "write with a pen"). Assign each of से\u2019s two census jobs and defend the split.',
          solution: [
            'Split the pair by the question each answers: sentence one answers "whom did it come from?", sentence two answers "what did you use?".',
            'Take sentence one: information moves away from the boy — the source job of से (from). The owner stands oblique: लड़के.',
            'Now, sentence two: the pen is the thing in the doer\u2019s hand — the instrument job of से (with / by). कलम needs no visible change (consonant-final m sg).',
            'Check the form: both sentences use the same tiny word से — this is the wheel\u2019s double entry, the reason 7 forms carry 8 jobs.',
            'Notice the test you can reuse: source phrases paraphrase "starting at", instrument phrases paraphrase "using" — one question settles the job.',
            'Hence लड़के से = source (from), कलम से = instrument (with) — one form, two jobs, cleanly assigned.',
          ],
          answer: 'लड़के से — source ("from the boy"); कलम से — instrument ("with a pen"): से\u2019s two census jobs.',
        },
        {
          q: 'Build the full oblique paradigm of लड़का (larkā) — singular and plural — and place each form in one census phrase.',
          solution: [
            'Split the paradigm into the two cells the word occupies: m sg (cell one) and m pl (cell two).',
            'Take the singular: direct लड़का → oblique swaps ा for े → लड़के (larke).',
            'Now, the plural: direct लड़के → oblique swaps े for ों → लड़कों (larkoṃ).',
            'Place each in a phrase: singular लड़के की किताब (larke kī kitāb, the boy\u2019s book); plural लड़कों की किताबें (larkoṃ kī kitābeṃ, the boys\u2019 books).',
            'Notice the overlap: the m-pl DIRECT form (लड़के) is spelled exactly like the m-sg OBLIQUE — context and the postposition decide which engine ran.',
            'Hence the paradigm: लड़का / लड़के (sg direct/oblique), लड़के / लड़कों (pl direct/oblique) — and both phrases carry their genitives agreeing with feminine possessed nouns.',
          ],
          answer: 'sg: लड़का → लड़के (लड़के की किताब); pl: लड़के → लड़कों (लड़कों की किताबें).',
        },
        {
          q: 'Translate "the girls\u2019 schools" into Hindi — the nouns are लड़कियाँ (larkiyāṃ) and स्कूल (skūl, masculine) — marking every census step.',
          solution: [
            'Split the possession: owner लड़कियाँ (f pl), possessed स्कूल (m, and plural because "schools").',
            'Take the owner: f-pl oblique law converts ियाँ → ियों — लड़कियाँ → लड़कियों (larkiyāṃ → larkiyoṃ).',
            'Now, the possessed: स्कूल as a plural masculine noun takes के — the second cell of the genitive cascade.',
            'Assemble: लड़कियों के स्कूल (larkiyoṃ ke skūl).',
            'Check the singular rotation: one school would take का — लड़कियों का स्कूल — proving again that the possessed, not the owner, picks the form.',
            'Hence the translation: लड़कियों के स्कूल — cell four feeding the owner, cell two of the cascade feeding the possessed.',
          ],
          answer: 'लड़कियों के स्कूल (larkiyoṃ ke skūl) — owner to लड़कियों (ियाँ→ियों), के because स्कूल is m pl.',
          figures: [{ caption: 'Picking का · के · की: the possessed noun decides, rotating घर → का, कमरे → के, किताब → की behind one fixed oblique owner.', svg: hin2BSol3('Picking the Hindi genitive form from the possessed noun: ghar takes kaa, kamre takes ke, kitaab takes kii, all after the oblique owner larke') }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Audit the ने gate on five sentences — for each, state whether ने enters, and repair the ones where it does: (a) लड़का सोया (b) लड़का रोटी खाता है (c) लड़का रोटी खाया (d) लड़का रोटी खाएगा (e) लड़का रोटी खा चुका था.',
          solution: [
            'Split the audit into the gate\u2019s two keys, checked in order: transitive verb? perfective tense?',
            'Take (a): सोना (to sleep) is intransitive — nothing is slept — so no window lights ने for it; the sentence stands as लड़का सोया.',
            'Take (b): the present खाता है is imperfective — window 4 is dark; the sentence stands as लड़का रोटी खाता है, doer direct.',
            'Now, (c): खाना is transitive and the simple past is perfective — both keys turn. ने enters: लड़के ने रोटी खाई, the doer oblique and the verb echoing the f object (खाई, not खाया).',
            'Take (d): the future खाएगा is imperfective — window 5 is dark; no ने.',
            'Now, (e): खा चुका था is the pluperfect — window 1 is lit, transitive verb — ने enters: लड़के ने रोटी खाई थी, with थी also echoing the f object.',
            'Hence the audit: (a), (b), (d) — no ने; (c) → लड़के ने रोटी खाई; (e) → लड़के ने रोटी खाई थी.',
          ],
          answer: '(a), (b), (d) — ने stays out (intransitive / present / future); (c) repairs to लड़के ने रोटी खाई and (e) to लड़के ने रोटी खाई थी.',
          figures: [{ caption: 'The ने gate audited twice: the intransitive sleeper stays dark in every window; the transitive past turns both keys and lights ने.', svg: hin2BSol2('The ne gate audited on two Hindi sentences: the intransitive larkaa soyaa stays unmarked while the transitive past larke ne rotii khaaii lights the ne lamp') }],
        },
        {
          q: 'Explain the double-agreement surprise in लड़के ने रोटी खाई (larke ne roṭī khāī) end to end, then predict the verb if the object were केले (kele, m pl, bananas).',
          solution: [
            'Split the sentence into its two agreement engines: the doer-mark ने and the verb\u2019s ending.',
            'Take the doer: लड़का is masculine, yet nothing in the sentence agrees with it — ने marks it and never changes shape.',
            'Now, the verb: खाई ends in ी (feminine), agreeing with रोटी (roṭī), the f sg object — the verb has switched allegiance to the object.',
            'Check the default: with a masculine singular object the verb shows its plain form — लड़के ने केला खाया (the boy ate a banana).',
            'Now, the prediction: object केले is m pl, so the verb takes the m-pl echo — खाए.',
            'Hence the full sentence: लड़के ने केले खाए (larke ne kele khāe) — same doer, same ने, verb flipped to the object\u2019s gender and number.',
          ],
          answer: 'Under ने the verb echoes the object: खाई for f sg रोटी; with m pl केले the sentence becomes लड़के ने केले खाए.',
        },
        {
          q: 'Count and tag the genitive links in लड़के की दादी की किताब (larke kī dādī kī kitāb), then rebuild the chain for "the girl\u2019s grandmother\u2019s book" with owner लड़की (larkī).',
          solution: [
            'Split the chain at its links: लड़के → दादी and दादी → किताब — two possessions, so two genitives must appear.',
            'Tag link 1: लड़के की दादी — the possessed दादी (dādī, grandmother) is feminine singular, so की.',
            'Tag link 2: दादी की किताब — the possessed किताब (kitāb) is feminine singular, so की again. Count: 2× की.',
            'Check the owner: लड़का stands oblique as लड़के because the genitive pulled it — the agreement never consults the owner.',
            'Now, rebuild with owner लड़की: f sg, cell three — the oblique is unchanged, so लड़की shows no visible move.',
            'Assemble: लड़की की दादी की किताब — still 2× की, both agreeing with the same feminine possessed nouns.',
            'Hence the chain law holds for every owner: the links are marked, and the possessed nouns run the show.',
          ],
          answer: '2 links, 2× की (each की agrees with its f sg possessed noun); the girl\u2019s version is लड़की की दादी की किताब — the owner\u2019s oblique is invisible.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'System-design essay: Hindi replaced Sanskrit\u2019s eight fused case endings with 7 postposition forms and a two-form noun. Argue why the trade is a gain, and name what the language had to pay for it.',
          solution: [
            'Split the comparison into counting load and rule load.',
            'Take the counting load: Sanskrit sews eight endings into every noun, per gender and number — a declension table per noun class. Hindi carries 7 forms total, host-blind: the same से serves every noun in the language.',
            'Now, the noun\u2019s own load: two shapes — direct and oblique — from a four-cell grid, versus a dozen fused endings.',
            'The gain named: the case system became ENUMERABLE. Seven forms, eight jobs, four cells — a census you can audit, teach and test.',
            'Now, the price, honestly: the postposition must sit attached after the noun, so word order and adjacency carry weight English does not feel; and the ने gate installs a second agreement engine — the verb abandoning the doer for the object — which the learner must master separately.',
            'The honest cost of invisibility too: the singular oblique shows on -ā masculines alone, so learners can drill years without seeing the engine run.',
            'Hence the verdict: the analytic trade converts a combinatorial ending system into a small enumerable interpreter — the gain is audit-ability, the prices are adjacency discipline and the double-agreement rule.',
          ],
          answer: 'The trade: 8 fused endings per noun → 7 host-blind forms + 4 oblique cells; the gain is an enumerable, teachable census; the prices are strict adjacency and the ने-sentence verb-echo engine.',
        },
        {
          q: 'A learner writes लड़का की किताब and लड़कों का किताबें. Diagnose both errors against the census and repair each phrase.',
          solution: [
            'Split the two errors by which engine failed: the oblique grid (the owner) or the genitive cascade (the possessed).',
            'Take error one: लड़का की किताब — the की is correct (किताब is feminine), but the owner stands DIRECT before a postposition; cell one must run: लड़का → लड़के.',
            'Repair one: लड़के की किताब (larke kī kitāb).',
            'Now, error two: लड़कों का किताबें — the owner is correct (लड़कों is the oblique plural, cell two), but the cascade read the wrong noun: का belongs to a masculine singular possessed, and किताबें is feminine plural.',
            'Repair two: लड़कों की किताबें (larkoṃ kī kitābeṃ) — की covers f sg AND f pl.',
            'Check the pattern: error one starved the owner of its oblique; error two fed the genitive the owner\u2019s gender — the two engines must never borrow each other\u2019s inputs.',
            'Hence the repairs, with the lesson: the grid feeds the OWNER, the cascade reads the POSSESSED — two engines, two inputs, one phrase.',
          ],
          answer: 'लड़के की किताब (the owner needed its oblique) and लड़कों की किताबें (की because किताबें is f pl) — grid for the owner, cascade for the possessed.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'New loanword census: ट्रेन (ṭren, train — feminine, consonant-final). Give its oblique singular, its oblique plural, and two genitive phrases (with ड्राइवर, driver, m sg, and सीटें, seats, f pl), defending each choice from the grid laws.',
          solution: [
            'Split the task: two oblique cells and two cascade picks, all computed from one new stem.',
            'Take the singular: ट्रेन is f sg — cell three says unchanged, so the oblique singular is ट्रेन: ट्रेन में (ṭren meṃ, in the train).',
            'Now, the plural: the direct plural is ट्रेनें (ṭreneṃ); cell four converts एं → ओं, giving ट्रेनों (ṭrenoṃ): ट्रेनों से (from the trains).',
            'Now, the cascade, pick one: the possessed ड्राइवर is m sg, so का — ट्रेन का ड्राइवर (ṭren kā drāivar, the train\u2019s driver). The owner never moved: consonant-final feminine.',
            'The cascade, pick two: the possessed सीटें is f pl, and की covers f pl as it covers f sg — ट्रेन की सीटें (ṭren kī sīṭeṃ, the train\u2019s seats).',
            'Check the loanword point: ट्रेन is a loan, but the census is host-blind — no new rules were invented, only cells applied.',
            'Hence the full census: ट्रेन (sg oblique), ट्रेनों (pl oblique), ट्रेन का ड्राइवर, ट्रेन की सीटें — four answers, zero exceptions.',
          ],
          answer: 'Obliques: ट्रेन (unchanged f sg), ट्रेनों (एं→ों); genitives: ट्रेन का ड्राइवर (m sg possessed) and ट्रेन की सीटें (f pl possessed) — the cascade reads the possessed, the grid runs host-blind.',
        },
        {
          q: 'Argue for or against: "का / के / की is really an adjective, not a postposition." Deploy the census facts — agreement with the possessed, the oblique owner, chain marking — and settle on the school register\u2019s answer.',
          solution: [
            'Split the motion into its adjective half and its postposition half.',
            'Take the adjective evidence: का / के / की inflects across four cells with three distinct forms — का (m sg), के (m pl), की (f sg = f pl) — the very grid the -ā adjective class of lesson 2.4 will run. Adjectives agree with the noun they colour; so does the genitive.',
            'Now, the postposition evidence: it FOLLOWS the noun (लड़के की, not की लड़के), it pulls the owner into the oblique exactly as में and से do, and it marks a RELATION (possession) rather than a property.',
            'Test the chain: a true adjective would not require every link of लड़के की दादी की किताब to be marked separately; the every-link law is case behaviour, not colour behaviour.',
            'Now, the synthesis: the school register files it as the संबंध कारक (sambandh kārak, the possessive case marker) — counted among the कारक with the other postpositions, while its inflection is described as adjectival.',
            'Hence the settled answer: का / के / की is the genitive POSTPOSITION with adjective-like agreement — position, case-work and chain law from the postposition; the 4-cell / 3-form grid from the adjective. Both halves are true; the register\u2019s label is the case one.',
          ],
          answer: 'का / के / की is the genitive postposition with adjectival agreement — postposition by position and case-work (oblique owner, every link marked), adjective by its 4-cell / 3-form grid; the school register files it as the संबंध कारक.',
        },
      ] },
    ] },
  ],
}
