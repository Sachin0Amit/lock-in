import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 3 "The Verbal System"
 * (CLOSED COMPLETE by the EXAM-GAP LANE, 2026-12-15 — the ALL-SUBJECTS
 * rotation: slot 5 languages' third visit advances the hindi book; the
 * FOUR-SEAT swarm rode the gateway wall and went ORCHESTRATOR-WRITES
 * per the runs 5/6/7/14/22 precedent).
 *
 * The four seats: 3.1 'The Tense-Aspect-Mood Census' (hin-tam-census —
 * 56/56, 6,035 words; the 8-root infinitive mint, the 6-person grid on
 * 4 aux endings, the negative slot law, the continuous echo, the perfect
 * bridge, the 8-form future ladder with the ga promise, the subjunctive,
 * 6 engines = 28 drilled rows, key [0,3,1,2,3]); 3.2 'The Transitive-ne
 * Rule' (hin-transitive-ne-rule — 50/50, 6,061 words; the 3 ne-windows,
 * the 4-cell agreement redirect, the intransitive exemption, the 8+6+1
 * verb-class census with the pakanaa/pakaanaa labile pair, the ko-default,
 * the 8 ne-pronoun forms, key [3,2,0,4,2]); 3.3 'The Participles and the
 * Compounds' (hin-participles-compounds — 44/44, 6,050 words; the 3-species
 * family, the 4+4 adjectival grids, the agentive mint, the 6-vector
 * compound census, the benefactive split diyaa-out/liyaa-in, 19 cells,
 * key [1,0,4,3,4]); 3.4 'The Conjunctive Participle's Craft'
 * (hin-conjunctive-participle — 39/39, 6,100 words; the 8-chain -kar mint,
 * the sequencing law, the means sense, the ne-spanning law, the -ke
 * colloquial twin, 16 drilled frames, key [4,3,2,0,3]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch03-wip/pin_check_hin301.py
 * (72/72 GREEN before any prose) pins every number the chapter prints and
 * the four quiz keys as pairwise distinct and library-fresh against the
 * live all-book census (562 banked keys at the 2026-12-15 census — the
 * near-permutation class, one repeated digit each). Engine law held:
 * verify-first, all four engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (hin3A..hin3D); the shipped lesson
 * objects are byte-pass-through from the parts.
 */


/**
 * hindi — chapter 3 — lesson 3.1 "The Tense-Aspect-Mood Census"
 * (SEAT A of the hindi-ch03 authoring swarm; task 4-A; ORCHESTRATOR-WRITES
 * after the gateway wall, the runs 5/6/7/14/22 precedent).
 *
 * The lesson carries the verb's full engine: the 8-root infinitive mint
 * (खा/जा/पढ़/लिख/बोल/सो/पी/दौड़ + ना), the 6-person present-habitual grid
 * with its 4 distinct aux endings (हूँ, है, हैं, हो), the 3-line negative
 * census (नहीं precedes the verb, agreement intact), the 4-line continuous
 * census (खा रहा/रही/रहे — the root stays bare, the rah- echo reads the
 * SUBJECT), the 3-line perfect census (खाया है — खा + या; गया suppletive),
 * the 8-form future grid (every form carries ग; 2 feminine -गी forms; the
 * तुम -ो- ladder), the presumptive (खाता होगा) and the 4-form subjunctive
 * drill (खाऊँ/खाओ/खाए/खाएँ — the humility register): 6 tenses, 28 drilled
 * rows.
 *
 * Prefix law: every helper and figure function carries the hin3A prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin3Ac = {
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
const hin3Af = 'system-ui, sans-serif'
const hin3Ar = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin3A SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin3ATxt = (
  x: number, y: number, s: string,
  size = 12, color = hin3Ac.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin3Ar(x)}" y="${hin3Ar(y)}" font-family="${hin3Af}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin3ADev = (
  x: number, y: number, glyph: string,
  size: number, color = hin3Ac.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin3Ar(x)}" y="${hin3Ar(y)}" font-family="${hin3Af}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin3ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Ac.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin3Ar(x1)}" y1="${hin3Ar(y1)}" x2="${hin3Ar(x2)}" y2="${hin3Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin3ARect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin3Ar(x)}" y="${hin3Ar(y)}" width="${hin3Ar(w)}" height="${hin3Ar(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin3AArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin3Ar(x)},${hin3Ar(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin3AArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Ac.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin3ALine(x1, y1, x2, y2, color, w, dash) + hin3AArrowHead(x2, y2, a, color)
}

const hin3APill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin3Ac.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin3ARect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin3ATxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin3ABadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin3Ar(cx)}" cy="${hin3Ar(cy)}" r="9.5" fill="${hin3Ac.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin3Ar(cx)}" y="${hin3Ar(cy + 4)}" font-family="${hin3Af}" font-size="11" fill="${hin3Ac.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the TAM census wheel: 6 tense sectors, 28 drilled rows */
const hin3AFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3ARect(6, 6, 688, 430, hin3Ac.paper, hin3Ac.green, 1.6, 12))
  p.push(hin3ATxt(350, 32, 'the tense-aspect-mood census: 6 tenses, 28 drilled rows', 13.5, hin3Ac.deep, 'middle', '700'))
  const tams: Array<[string, string, number, string]> = [
    ['present habitual', 'खाता हूँ — the living default', 6, hin3Ac.green],
    ['negative', 'नहीं खाता — the denied default', 3, hin3Ac.red],
    ['continuous', 'खा रहा हूँ — right now', 4, hin3Ac.teal],
    ['perfect', 'खाया है — done, bridge standing', 3, hin3Ac.amber],
    ['future', 'खाऊँगा — the ग promise', 8, hin3Ac.orange],
    ['subjunctive', 'खाऊँ — the humility mood', 4, hin3Ac.lime],
  ]
  tams.forEach((t, i) => {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = 34 + col * 218
    const y = 50 + row * 148
    p.push(hin3ARect(x, y, 202, 132, row === 0 ? hin3Ac.white : hin3Ac.panel, t[3], 2, 10))
    p.push(hin3ABadge(x + 22, y + 24, String(t[2]), t[3]))
    p.push(hin3ATxt(x + 40, y + 28, t[0], 12, hin3Ac.ink, 'start', '700'))
    p.push(hin3ADev(x + 101, y + 62, t[1].split(' — ')[0], 17))
    p.push(hin3ATxt(x + 101, y + 86, t[1].split(' — ')[1], 9.5, hin3Ac.tealInk))
    p.push(hin3ATxt(x + 101, y + 110, `${t[2]} drilled rows`, 10.5, t[3], 'middle', '700'))
  })
  p.push(hin3ARect(34, 352, 634, 40, hin3Ac.panel, hin3Ac.sep, 1.8, 8))
  p.push(hin3ATxt(350, 370, '6 + 3 + 4 + 3 + 8 + 4 = 28 rows — the census this chapter drills', 12, hin3Ac.deep, 'middle', '700'))
  p.push(hin3ATxt(350, 386, 'each sector is one engine: learn its endings once, reuse it on every verb', 9.5, hin3Ac.tealInk))
  return hin3ASvg(700, 442, label, p.join(''))
}

/* F2 — the 6-person present grid, 4 aux endings colour-coded */
const hin3AFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3ARect(6, 6, 688, 400, hin3Ac.paper, hin3Ac.green, 1.6, 12))
  p.push(hin3ATxt(350, 32, 'the 6-person present-habitual grid: 4 endings carry all six persons', 13.5, hin3Ac.deep, 'middle', '700'))
  const rows: Array<[string, string, string, string, string]> = [
    ['मैं', 'maiṃ', 'खाता हूँ', 'hūṃ', 'I eat'],
    ['तू', 'tū', 'खाता है', 'hai', 'you (intimate) eat'],
    ['यह / वह', 'yah / vo', 'खाता है', 'hai', 'he, she, it (m) eats'],
    ['हम', 'ham', 'खाते हैं', 'haiṃ', 'we eat'],
    ['तुम', 'tum', 'खाते हो', 'ho', 'you (familiar) eat'],
    ['आप', 'āp', 'खाते हैं', 'haiṃ', 'you (formal) eat'],
  ]
  const colors: Record<string, string> = { 'hūṃ': hin3Ac.orange, 'hai': hin3Ac.amber, 'haiṃ': hin3Ac.teal, 'ho': hin3Ac.red }
  p.push(hin3ATxt(40, 60, 'person', 11, hin3Ac.tealInk, 'start', '700'))
  p.push(hin3ATxt(210, 60, 'form of खाना', 11, hin3Ac.tealInk, 'start', '700'))
  p.push(hin3ATxt(430, 60, 'aux ending', 11, hin3Ac.tealInk, 'start', '700'))
  p.push(hin3ATxt(560, 60, 'reads as', 11, hin3Ac.tealInk, 'start', '700'))
  p.push(hin3ALine(30, 68, 672, 68, hin3Ac.sep, 1.6))
  rows.forEach((r, i) => {
    const y = 84 + i * 46
    p.push(hin3ARect(30, y - 16, 642, 40, i % 2 === 0 ? hin3Ac.white : hin3Ac.panel2, colors[r[3]], 1.8, 8))
    p.push(hin3ADev(70, y + 8, r[0], 15))
    p.push(hin3ATxt(120, y + 8, r[1], 9.5, hin3Ac.tealInk, 'start'))
    p.push(hin3ADev(250, y + 8, r[2], 15))
    p.push(hin3APill(408, y - 4, r[3], colors[r[3]], 10.5))
    p.push(hin3ATxt(560, y + 8, r[4], 9.5, hin3Ac.ink, 'start'))
  })
  p.push(hin3ARect(30, 364, 642, 30, hin3Ac.panel, hin3Ac.sep, 1.8, 8))
  p.push(hin3ATxt(350, 384, 'है and हैं each serve 2 rows — 4 endings cover 6 persons', 11.5, hin3Ac.deep, 'middle', '700'))
  return hin3ASvg(700, 412, label, p.join(''))
}

/* F3 — the 8-form future ladder, the ग marker lit */
const hin3AFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3ARect(6, 6, 688, 430, hin3Ac.paper, hin3Ac.green, 1.6, 12))
  p.push(hin3ATxt(350, 32, 'the future ladder: 8 forms, every one carries the ग promise', 13.5, hin3Ac.deep, 'middle', '700'))
  const forms: Array<[string, string, string, string, boolean]> = [
    ['मैं खाऊँगा', 'maiṃ khāūṃgā', 'I will eat (m)', 'the 1sg stem खाऊँ + गा', false],
    ['मैं खाऊँगी', 'maiṃ khāūṃgī', 'I will eat (f)', 'the feminine echo -गी', true],
    ['तू खाएगा', 'tū khāegā', 'you (intimate) will eat', 'the bare-stem + एगा', false],
    ['वह खाएगा', 'vo khāegā', 'he will eat', 'the default 3sg future', false],
    ['हम खाएँगे', 'ham khāeṃge', 'we will eat', 'the nasal एँ + गे', false],
    ['तुम खाओगे', 'tum khāoge', 'you (familiar) will eat', 'the -ो- ladder rung', false],
    ['आप खाएँगे', 'āp khāeṃge', 'you (formal) will eat', 'formal shares the हम rung', false],
    ['वे खाएँगी', 've khāeṃgī', 'they (f) will eat', 'the feminine plural -गी', true],
  ]
  forms.forEach((f, i) => {
    const y = 50 + i * 44
    p.push(hin3ARect(30, y, 420, 38, i % 2 === 0 ? hin3Ac.white : hin3Ac.panel2, f[4] ? hin3Ac.orange : hin3Ac.amber, 1.8, 8))
    p.push(hin3ADev(80, y + 24, f[0], 15))
    p.push(hin3ATxt(180, y + 24, f[1], 9.5, hin3Ac.tealInk, 'start'))
    p.push(hin3ATxt(330, y + 24, f[2], 9.5, hin3Ac.ink, 'start'))
    p.push(hin3ARect(462, y, 202, 38, hin3Ac.panel, hin3Ac.sep, 1.6, 8))
    p.push(hin3ATxt(563, y + 24, f[3], 9.5, f[4] ? hin3Ac.orange : hin3Ac.tealInk))
    if (f[4]) p.push(hin3ABadge(652, y + 19, 'गी', hin3Ac.orange))
    else p.push(hin3ABadge(652, y + 19, 'ग', hin3Ac.amber))
  })
  p.push(hin3ARect(30, 400, 634, 24, hin3Ac.panel, hin3Ac.sep, 1.8, 8))
  p.push(hin3ATxt(350, 417, '8 forms, 8 ग markers — the future is the one tense that announces itself', 10.5, hin3Ac.deep, 'middle', '700'))
  return hin3ASvg(700, 438, label, p.join(''))
}

/* F4 — the negative placement line: नहीं slots before the verb */
const hin3AFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin3ARect(6, 6, 688, 300, hin3Ac.paper, hin3Ac.green, 1.6, 12))
  p.push(hin3ATxt(350, 32, 'the negative law: नहीं slides before the verb, the echo stays', 13.5, hin3Ac.deep, 'middle', '700'))
  const lines: Array<[string, string, string]> = [
    ['मैं खाता हूँ', 'I eat', '→ मैं नहीं खाता (I do not eat)'],
    ['वह खाती है', 'she eats', '→ वह नहीं खाती (she does not eat)'],
    ['हम खाते हैं', 'we eat', '→ हम नहीं खाते (we do not eat)'],
  ]
  lines.forEach((l, i) => {
    const y = 56 + i * 62
    p.push(hin3ARect(30, y, 300, 50, hin3Ac.white, hin3Ac.amber, 1.8, 8))
    p.push(hin3ADev(90, y + 30, l[0], 16))
    p.push(hin3ATxt(240, y + 30, l[1], 9.5, hin3Ac.tealInk, 'start'))
    p.push(hin3AArrow(336, y + 25, 378, y + 25, hin3Ac.green, 2.4))
    p.push(hin3ARect(384, y, 280, 50, hin3Ac.panel, hin3Ac.red, 1.8, 8))
    p.push(hin3ADev(452, y + 30, l[2].split(' (')[0], 15))
    p.push(hin3ATxt(560, y + 30, '(' + l[2].split(' (')[1], 8.5, hin3Ac.tealInk, 'start'))
    p.push(hin3ATxt(524, y - 6, 'नहीं lands BEFORE the verb — the echo never moves', 9.5, hin3Ac.red))
  })
  p.push(hin3ARect(30, 248, 634, 40, hin3Ac.panel, hin3Ac.sep, 1.8, 8))
  p.push(hin3ATxt(350, 266, 'subject → नहीं → echoed verb: one fixed slot, zero re-conjugation', 11.5, hin3Ac.deep, 'middle', '700'))
  p.push(hin3ATxt(350, 281, 'the negative costs you one word, never a new ending', 9.5, hin3Ac.tealInk))
  return hin3ASvg(700, 312, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin3ASol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3ARect(6, 6, 478, 150, hin3Ac.paper, hin3Ac.amber, 1.6, 10))
  p.push(hin3ATxt(245, 30, 'the 4-ending present machine', 12, hin3Ac.deep, 'middle', '700'))
  const ends: Array<[string, string]> = [['हूँ', '1sg'], ['है', '2int + 3sg'], ['हैं', '1pl + 2form'], ['हो', '2fam']]
  ends.forEach((e, i) => {
    const x = 34 + i * 112
    p.push(hin3ARect(x, 52, 100, 60, hin3Ac.white, hin3Ac.amber, 1.8, 8))
    p.push(hin3ADev(x + 50, 80, e[0], 17))
    p.push(hin3ATxt(x + 50, 102, e[1], 9, hin3Ac.tealInk))
  })
  p.push(hin3ATxt(245, 136, '6 persons × 1 grid = the whole habitual world', 10, hin3Ac.ink, 'middle', '600'))
  return hin3ASvg(490, 162, label, p.join(''))
}

const hin3ASol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3ARect(6, 6, 478, 150, hin3Ac.paper, hin3Ac.teal, 1.6, 10))
  p.push(hin3ATxt(245, 30, 'the continuous echo: rah- reads the subject', 12, hin3Ac.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [['रहा', 'm subject', 'खा रहा हूँ'], ['रही', 'f subject', 'पढ़ रही है'], ['रहे', 'm.pl subject', 'खा रहे हैं']]
  rows.forEach((r, i) => {
    const y = 46 + i * 32
    p.push(hin3ARect(30, y, 120, 26, hin3Ac.white, hin3Ac.teal, 1.6, 6))
    p.push(hin3ADev(60, y + 18, r[0], 13))
    p.push(hin3ATxt(160, y + 18, r[1], 9.5, hin3Ac.ink, 'start'))
    p.push(hin3ADev(320, y + 18, r[2], 13))
  })
  p.push(hin3ATxt(245, 142, 'the root stays bare — only the echo moves', 9.5, hin3Ac.tealInk, 'middle', '600'))
  return hin3ASvg(490, 162, label, p.join(''))
}

const hin3ASol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3ARect(6, 6, 478, 150, hin3Ac.paper, hin3Ac.orange, 1.6, 10))
  p.push(hin3ATxt(245, 30, 'the future ग ladder', 12, hin3Ac.deep, 'middle', '700'))
  const rungs: Array<[string, string]> = [['खाऊँगा', '1sg m'], ['खाएगा', '3sg'], ['खाएँगे', '1pl/2form'], ['खाओगे', '2fam'], ['खाएँगी', '3pl f']]
  rungs.forEach((r, i) => {
    const x = 26 + i * 92
    p.push(hin3ARect(x, 52, 84, 60, i === 4 ? hin3Ac.panel2 : hin3Ac.white, i === 4 ? hin3Ac.orange : hin3Ac.amber, 1.8, 8))
    p.push(hin3ADev(x + 42, 80, r[0], 12.5))
    p.push(hin3ATxt(x + 42, 102, r[1], 9, hin3Ac.tealInk))
    p.push(hin3ABadge(x + 42, 46, 'ग', hin3Ac.amber))
  })
  p.push(hin3ATxt(245, 136, 'one ग per rung — the promise marker never drops', 10, hin3Ac.ink, 'middle', '600'))
  return hin3ASvg(490, 162, label, p.join(''))
}


/**
 * hindi — chapter 3 — lesson 3.2 "The Transitive-ne Rule"
 * (SEAT B of the hindi-ch03 authoring swarm; task 4-B; ORCHESTRATOR-WRITES
 * after the gateway wall, the runs 5/6/7/14/22 precedent).
 *
 * The lesson carries the ergative surprise: the 3 ne-windows (simple past,
 * perfect, pluperfect — the only windows where ने lives), the 4-cell
 * agreement redirect (the verb echoes the OBJECT, never the ने-subject:
 * f.sg→खाई, m.sg→खाया, f.pl→खाईं, m.pl→खाए), the 4-line intransitive
 * exemption (सोया/गई/हँसे/दौड़ा — no ने ever), the verb-class census
 * 8 transitive + 6 intransitive + the labile pair पकना/पकाना, the 3-line
 * ko-default (the marked object → the 3mp default), and the 8 ne-pronoun
 * forms (मैंने…उन्होंने).
 *
 * Prefix law: every helper and figure function carries the hin3B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin3Bc = {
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
const hin3Bf = 'system-ui, sans-serif'
const hin3Br = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin3B SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin3BTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin3Bc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin3Br(x)}" y="${hin3Br(y)}" font-family="${hin3Bf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin3BDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin3Bc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin3Br(x)}" y="${hin3Br(y)}" font-family="${hin3Bf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Bc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin3Br(x1)}" y1="${hin3Br(y1)}" x2="${hin3Br(x2)}" y2="${hin3Br(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin3BRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin3Br(x)}" y="${hin3Br(y)}" width="${hin3Br(w)}" height="${hin3Br(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin3BArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin3Br(x)},${hin3Br(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin3BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Bc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin3BLine(x1, y1, x2, y2, color, w, dash) + hin3BArrowHead(x2, y2, a, color)
}

const hin3BPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin3Bc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin3BRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin3BTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin3BBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin3Br(cx)}" cy="${hin3Br(cy)}" r="9.5" fill="${hin3Bc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin3Br(cx)}" y="${hin3Br(cy + 4)}" font-family="${hin3Bf}" font-size="11" fill="${hin3Bc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`


/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the ne decision tree */
const hin3BFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 688, 440, hin3Bc.paper, hin3Bc.green, 1.6, 12))
  p.push(hin3BTxt(350, 32, 'the ne decision tree: three gates before the ने lands', 13.5, hin3Bc.deep, 'middle', '700'))
  const gates: Array<[string, string, string, string, string]> = [
    ['1', 'GATE 1 — is the verb transitive?', 'खाना, पीना, पढ़ना, लिखना … pass; सोना, जाना, हँसना exit', 'the class decides first — 8 transitive vs 6 intransitive', hin3Bc.amber],
    ['2', 'GATE 2 — is the aspect perfective?', 'the 3 windows: simple past, perfect, pluperfect', 'the imperfective (खाता है) and continuous (खा रहा है) exit', hin3Bc.orange],
    ['3', 'GATE 3 — who is the subject?', 'the agent takes ने: मैंने, उसने, लड़के ने', 'intransitives never pass gate 1, so ने never reaches them', hin3Bc.teal],
  ]
  gates.forEach((g, i) => {
    const y = 52 + i * 108
    p.push(hin3BRect(30, y, 640, 92, i % 2 === 0 ? hin3Bc.white : hin3Bc.panel, g[4], 2, 10))
    p.push(hin3BBadge(56, y + 46, g[0], g[4]))
    p.push(hin3BTxt(80, y + 28, g[1], 12.5, g[4], 'start', '700'))
    p.push(hin3BTxt(80, y + 48, g[2], 10.5, hin3Bc.ink, 'start'))
    p.push(hin3BTxt(80, y + 66, g[3], 10, hin3Bc.tealInk, 'start'))
    if (i < 2) p.push(hin3BArrow(350, y + 94, 350, y + 105, hin3Bc.green, 2.4))
  })
  p.push(hin3BRect(30, 380, 640, 44, hin3Bc.panel, hin3Bc.sep, 1.8, 8))
  p.push(hin3BTxt(350, 398, 'transitive + perfective = ने; any other answer = no ने', 12, hin3Bc.deep, 'middle', '700'))
  p.push(hin3BTxt(350, 414, 'the tree is short on purpose: two questions, one verdict', 9.5, hin3Bc.tealInk))
  return hin3BSvg(700, 452, label, p.join(''))
}

/* F2 — the 3-window timeline */
const hin3BFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 688, 330, hin3Bc.paper, hin3Bc.green, 1.6, 12))
  p.push(hin3BTxt(350, 32, 'the three ne-windows: only the perfective aspects let ने through', 13.5, hin3Bc.deep, 'middle', '700'))
  const axis = 60
  p.push(hin3BLine(50, 250, 650, 250, hin3Bc.ink, 2.4))
  p.push(hin3BArrowHead(650, 250, 0, hin3Bc.ink))
  p.push(hin3BTxt(660, 254, 'now', 10.5, hin3Bc.ink, 'start', '700'))
  const wins: Array<[string, string, string, boolean]> = [
    ['simple past', 'लड़के ने रोटी खाई', 'the done deal', true],
    ['perfect', 'लड़के ने रोटी खाई है', 'the bridge standing', true],
    ['pluperfect', 'लड़के ने रोटी खाई थी', 'the earlier of two pasts', true],
    ['imperfective', 'लड़का रोटी खाता है', 'window shut — no ने', false],
    ['continuous', 'लड़का रोटी खा रहा है', 'window shut — no ने', false],
  ]
  wins.forEach((w, i) => {
    const x = 70 + i * 122
    const y = w[3] ? 70 : 170
    p.push(hin3BRect(x, y, 110, 66, w[3] ? hin3Bc.panel2 : hin3Bc.white, w[3] ? hin3Bc.amber : hin3Bc.red, 1.8, 8))
    p.push(hin3BTxt(x + 55, y + 18, w[0], 11, w[3] ? hin3Bc.amber : hin3Bc.red, 'middle', '700'))
    p.push(hin3BTxt(x + 55, y + 36, w[3] ? 'ने LIVES' : 'no ने', 9.5, w[3] ? hin3Bc.deep : hin3Bc.red, 'middle', '700'))
    p.push(hin3BTxt(x + 55, y + 52, w[2], 8.5, hin3Bc.tealInk, 'middle'))
    if (w[3]) p.push(hin3BLine(x + 55, y + 66, x + 55, 244, hin3Bc.amber, 1.4, '3,3'))
  })
  p.push(hin3BRect(50, 272, 600, 44, hin3Bc.panel, hin3Bc.sep, 1.8, 8))
  p.push(hin3BTxt(350, 290, '3 lit windows + 2 shut windows = the full aspect map of ने', 11.5, hin3Bc.deep, 'middle', '700'))
  p.push(hin3BTxt(350, 306, 'the ने windows are exactly the tenses built on the perfective participle', 9.5, hin3Bc.tealInk))
  return hin3BSvg(700, 342, label, p.join(''))
}

/* F3 — the agreement redirect diagram */
const hin3BFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 688, 330, hin3Bc.paper, hin3Bc.green, 1.6, 12))
  p.push(hin3BTxt(350, 32, 'the redirect: the verb bends to the OBJECT, never to the ने-subject', 13.5, hin3Bc.deep, 'middle', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['लड़के ने रोटी खाई', 'रोटी = f.sg', 'verb = खाई (f)', 'the ती echo reads the BREAD'],
    ['लड़के ने सेब खाया', 'सेब = m.sg', 'verb = खाया (m)', 'the या echo reads the APPLE'],
    ['लड़के ने रोटियाँ खाईं', 'रोटियाँ = f.pl', 'verb = खाईं (f.pl)', 'the ईं echo reads the BREADS'],
    ['लड़के ने सेब खाए', 'सेब = m.pl', 'verb = खाए (m.pl)', 'the ए echo reads the APPLES'],
  ]
  rows.forEach((r, i) => {
    const y = 52 + i * 56
    p.push(hin3BRect(30, y, 300, 46, i % 2 === 0 ? hin3Bc.white : hin3Bc.panel2, hin3Bc.amber, 1.8, 8))
    p.push(hin3BDev(150, y + 30, r[0], 14.5))
    p.push(hin3BArrow(336, y + 23, 372, y + 23, hin3Bc.orange, 2.2))
    p.push(hin3BRect(378, y, 130, 46, hin3Bc.panel, hin3Bc.sep, 1.6, 8))
    p.push(hin3BTxt(443, y + 28, r[1], 10.5, hin3Bc.ink, 'middle', '700'))
    p.push(hin3BArrow(514, y + 23, 550, y + 23, hin3Bc.orange, 2.2))
    p.push(hin3BRect(556, y, 116, 46, hin3Bc.white, hin3Bc.orange, 1.8, 8))
    p.push(hin3BDev(614, y + 30, r[2], 13.5))
    p.push(hin3BTxt(350, y - 6, r[3], 9, hin3Bc.tealInk))
  })
  p.push(hin3BRect(30, 288, 642, 28, hin3Bc.panel, hin3Bc.sep, 1.8, 8))
  p.push(hin3BTxt(350, 306, 'the ने arrow points LEFT at the agent; the echo-arrow bends RIGHT to the object', 10.5, hin3Bc.deep, 'middle', '700'))
  return hin3BSvg(700, 340, label, p.join(''))
}

/* F4 — the ko-default board */
const hin3BFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 688, 300, hin3Bc.paper, hin3Bc.green, 1.6, 12))
  p.push(hin3BTxt(350, 32, 'the ko-default: a marked object frees the verb to the 3mp default', 13.5, hin3Bc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['माँ ने बच्चे को सुलाया', 'बच्चे को = marked', 'सुलाया — 3sg default, deaf to the child'],
    ['लड़के ने लड़की को देखा', 'लड़की को = marked', 'देखा — 3sg default, deaf to the girl'],
    ['उन्होंने हमें बुलाया', 'हमें = marked', 'बुलाया — 3sg default, deaf to us'],
  ]
  rows.forEach((r, i) => {
    const y = 52 + i * 62
    p.push(hin3BRect(30, y, 320, 52, i % 2 === 0 ? hin3Bc.white : hin3Bc.panel2, hin3Bc.amber, 1.8, 8))
    p.push(hin3BDev(190, y + 32, r[0], 14))
    p.push(hin3BPill(368, y + 16, r[1], hin3Bc.orange, 9.5))
    p.push(hin3BRect(500, y, 172, 52, hin3Bc.panel, hin3Bc.teal, 1.8, 8))
    p.push(hin3BDev(586, y + 24, r[2].split(' — ')[0], 13.5))
    p.push(hin3BTxt(586, y + 42, r[2].split(' — ')[1], 8, hin3Bc.tealInk))
  })
  p.push(hin3BRect(30, 248, 642, 40, hin3Bc.panel, hin3Bc.sep, 1.8, 8))
  p.push(hin3BTxt(350, 266, 'को marks the object as specific — and the verb stops echoing it', 11.5, hin3Bc.deep, 'middle', '700'))
  p.push(hin3BTxt(350, 280, 'the default form is the bare 3sg masculine: सुलाया, देखा, बुलाया', 9.5, hin3Bc.tealInk))
  return hin3BSvg(700, 312, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin3BSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 478, 150, hin3Bc.paper, hin3Bc.amber, 1.6, 10))
  p.push(hin3BTxt(245, 30, 'the verb-class split board', 12, hin3Bc.deep, 'middle', '700'))
  p.push(hin3BRect(30, 50, 210, 80, hin3Bc.white, hin3Bc.amber, 1.8, 8))
  p.push(hin3BTxt(135, 70, '8 transitive (ने possible)', 10.5, hin3Bc.amber, 'middle', '700'))
  p.push(hin3BDev(135, 102, 'खाना पीना पढ़ना लिखना', 11.5))
  p.push(hin3BRect(250, 50, 210, 80, hin3Bc.white, hin3Bc.teal, 1.8, 8))
  p.push(hin3BTxt(355, 70, '6 intransitive (ने never)', 10.5, hin3Bc.teal, 'middle', '700'))
  p.push(hin3BDev(355, 102, 'सोना जाना आना हँसना', 11.5))
  p.push(hin3BTxt(245, 140, 'the labile pair पकना/पकाना bridges the boards', 9.5, hin3Bc.ink, 'middle', '600'))
  return hin3BSvg(490, 162, label, p.join(''))
}

const hin3BSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 478, 150, hin3Bc.paper, hin3Bc.orange, 1.6, 10))
  p.push(hin3BTxt(245, 30, 'the 4-cell agreement redirect', 12, hin3Bc.deep, 'middle', '700'))
  const cells: Array<[string, string]> = [['रोटी → खाई', 'f.sg'], ['सेब → खाया', 'm.sg'], ['रोटियाँ → खाईं', 'f.pl'], ['सेब → खाए', 'm.pl']]
  cells.forEach((c, i) => {
    const x = 30 + (i % 2) * 224
    const y = 48 + Math.floor(i / 2) * 44
    p.push(hin3BRect(x, y, 210, 36, i % 2 === 0 ? hin3Bc.white : hin3Bc.panel2, hin3Bc.orange, 1.6, 8))
    p.push(hin3BDev(x + 100, y + 24, c[0], 12))
    p.push(hin3BTxt(x + 190, y + 24, c[1], 8.5, hin3Bc.tealInk, 'start'))
  })
  p.push(hin3BTxt(245, 142, 'the object commands; the ने-subject never echoes', 9.5, hin3Bc.tealInk, 'middle', '600'))
  return hin3BSvg(490, 162, label, p.join(''))
}

const hin3BSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 478, 150, hin3Bc.paper, hin3Bc.teal, 1.6, 10))
  p.push(hin3BTxt(245, 30, 'the 8 ne-pronoun forms', 12, hin3Bc.deep, 'middle', '700'))
  const forms: Array<[string, string]> = [['मैंने', '1sg'], ['हमने', '1pl'], ['तूने', '2int'], ['तुमने', '2fam'], ['इसने', '3near'], ['उसने', '3far'], ['इन्होंने', '3near pl'], ['उन्होंने', '3far pl']]
  forms.forEach((f, i) => {
    const x = 26 + (i % 4) * 112
    const y = 46 + Math.floor(i / 4) * 44
    p.push(hin3BRect(x, y, 104, 36, (i % 2 === 0 ? hin3Bc.white : hin3Bc.panel2), i >= 6 ? hin3Bc.orange : hin3Bc.teal, 1.6, 8))
    p.push(hin3BDev(x + 52, y + 24, f[0], 11.5))
    p.push(hin3BTxt(x + 52, y + 34, f[1], 7.5, hin3Bc.tealInk))
  })
  p.push(hin3BTxt(245, 142, 'the plural ergatives spell themselves out: इन्होंने / उन्होंने', 9, hin3Bc.ink, 'middle', '600'))
  return hin3BSvg(490, 162, label, p.join(''))
}


/**
 * hindi — chapter 3 — lesson 3.3 "The Participles and the Compounds"
 * (SEAT C of the hindi-ch03 authoring swarm; task 4-C; ORCHESTRATOR-WRITES).
 *
 * The lesson carries the participle family (3 species: imperfective
 * -ta/-tii/-te/-tiin, perfective -yaa/-ii/-e/-iin, agentive -ne vaalaa),
 * the 4+4 adjectival grids, the 3-cell agentive drill, the 6-vector
 * compound census (kar denaa, kar lenaa, kar jaanaa, khaa jaanaa, paRh
 * Daalnaa, uTh baiThnaa) and the benefactive contrast pair (diyaa out /
 * liyaa in): 19 cells.
 *
 * Prefix law: every helper and figure function carries the hin3C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin3Cc = {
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
const hin3Cf = 'system-ui, sans-serif'
const hin3Cr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin3C SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin3CTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin3Cc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin3Cr(x)}" y="${hin3Cr(y)}" font-family="${hin3Cf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin3CDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin3Cc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin3Cr(x)}" y="${hin3Cr(y)}" font-family="${hin3Cf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Cc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin3Cr(x1)}" y1="${hin3Cr(y1)}" x2="${hin3Cr(x2)}" y2="${hin3Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin3CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin3Cr(x)}" y="${hin3Cr(y)}" width="${hin3Cr(w)}" height="${hin3Cr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin3CArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin3Cr(x)},${hin3Cr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin3CArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Cc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin3CLine(x1, y1, x2, y2, color, w, dash) + hin3CArrowHead(x2, y2, a, color)
}

const hin3CPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin3Cc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin3CRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin3CTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin3CBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin3Cr(cx)}" cy="${hin3Cr(cy)}" r="9.5" fill="${hin3Cc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin3Cr(cx)}" y="${hin3Cr(cy + 4)}" font-family="${hin3Cf}" font-size="11" fill="${hin3Cc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`


/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the participle family tree: 3 species */
const hin3CFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 688, 330, hin3Cc.paper, hin3Cc.green, 1.6, 12))
  p.push(hin3CTxt(350, 32, 'the participle family: 3 species off one root', 13.5, hin3Cc.deep, 'middle', '700'))
  p.push(hin3CRect(280, 50, 140, 46, hin3Cc.panel2, hin3Cc.amber, 2, 10))
  p.push(hin3CDev(350, 80, 'खा (khā)', 16))
  p.push(hin3CTxt(350, 112, 'the root feeds all three', 9.5, hin3Cc.tealInk))
  const species: Array<[string, string, string, string, number, string]> = [
    ['imperfective', 'खाता / खाती / खाते / खातीं', 'the -त family: ongoing', 'adjectival: it echoes the noun', 80, hin3Cc.teal],
    ['perfective', 'खाया / खाई / खाए / खाईं', 'the -या family — done', 'the ne-window engine', 268, hin3Cc.orange],
    ['agentive', 'खाने वाला / वाली / वाले', 'the -ने वाला family — the doer', 'ने frozen; वाला echoes', 456, hin3Cc.amber],
  ]
  species.forEach((sp) => {
    const x = sp[4]
    p.push(hin3CRect(x, 150, 190, 128, hin3Cc.white, sp[5], 2, 10))
    p.push(hin3CTxt(x + 95, 174, sp[0], 12, sp[5], 'middle', '700'))
    p.push(hin3CDev(x + 95, 204, sp[1], 12.5))
    p.push(hin3CTxt(x + 95, 230, sp[2], 9.5, hin3Cc.ink))
    p.push(hin3CTxt(x + 95, 250, sp[3], 9.5, hin3Cc.tealInk))
    p.push(hin3CArrow(350, 120, x + 95, 146, hin3Cc.green, 2))
  })
  p.push(hin3CRect(30, 292, 640, 26, hin3Cc.panel, hin3Cc.sep, 1.8, 8))
  p.push(hin3CTxt(350, 309, 'one root, three species — the endings decide the job', 11, hin3Cc.deep, 'middle', '700'))
  return hin3CSvg(700, 340, label, p.join(''))
}

/* F2 — the imperfective echo grid on 4 nouns */
const hin3CFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 688, 300, hin3Cc.paper, hin3Cc.green, 1.6, 12))
  p.push(hin3CTxt(350, 32, 'the imperfective echo grid: दौड़त- bare, the ending obeys the noun', 13.5, hin3Cc.deep, 'middle', '700'))
  const cells: Array<[string, string, string, string]> = [
    ['दौड़ता घोड़ा', 'dauṛtā ghoṛā', 'm.sg', 'the stallion running'],
    ['दौड़ती गाय', 'dauṛtī gāy', 'f.sg', 'the cow running'],
    ['दौड़ते घोड़े', 'dauṛte ghoṛe', 'm.pl', 'the stallions running'],
    ['दौड़ती गायें', 'dauṛtī gāyeṃ', 'f.pl', 'the cows running'],
  ]
  cells.forEach((c, i) => {
    const x = 34 + (i % 2) * 340
    const y = 56 + Math.floor(i / 2) * 92
    p.push(hin3CRect(x, y, 320, 78, i % 2 === 0 ? hin3Cc.white : hin3Cc.panel2, i === 1 || i === 3 ? hin3Cc.orange : hin3Cc.teal, 2, 10))
    p.push(hin3CDev(x + 160, y + 34, c[0], 16))
    p.push(hin3CTxt(x + 160, y + 56, c[1], 9.5, hin3Cc.tealInk))
    p.push(hin3CPill(x + 24, y + 22, c[2], i === 1 || i === 3 ? hin3Cc.orange : hin3Cc.teal, 10.5))
    p.push(hin3CTxt(x + 160, y + 72, c[3], 9, hin3Cc.ink))
  })
  p.push(hin3CRect(30, 250, 640, 36, hin3Cc.panel, hin3Cc.sep, 1.8, 8))
  p.push(hin3CTxt(350, 268, '3 distinct forms cover 4 cells — f.pl shares f.sg (दौड़ती twice)', 11.5, hin3Cc.deep, 'middle', '700'))
  p.push(hin3CTxt(350, 280, 'the same sharing chapter 2 taught on the adjectives — the participle is an adjective in job', 9.5, hin3Cc.tealInk))
  return hin3CSvg(700, 312, label, p.join(''))
}

/* F3 — the vector nuance wheel: 6 frames */
const hin3CFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 688, 400, hin3Cc.paper, hin3Cc.green, 1.6, 12))
  p.push(hin3CTxt(350, 32, 'the compound-verb vectors: 6 frames, 6 shades of done', 13.5, hin3Cc.deep, 'middle', '700'))
  const vectors: Array<[string, string, string, string]> = [
    ['कर देना', 'completion FOR ANOTHER', 'the deed done, thoroughly, outward', hin3Cc.teal],
    ['कर लेना', 'benefit TO SELF', 'the deed done for one\u2019s own sake', hin3Cc.orange],
    ['कर जाना', 'done DESPITE', 'against odds, the deed lands anyway', hin3Cc.amber],
    ['खा जाना', 'eaten UP', 'up-termination — gone entirely', hin3Cc.red],
    ['पढ़ डालना', 'read OFF', 'vivid-quick, one dash through', hin3Cc.lime],
    ['उठ बैठना', 'sat UP with a start', 'the sudden jar into action', hin3Cc.deep],
  ]
  vectors.forEach((v, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = 40 + col * 330
    const y = 54 + row * 100
    p.push(hin3CRect(x, y, 310, 86, row % 2 === 0 ? hin3Cc.white : hin3Cc.panel2, v[3], 2, 10))
    p.push(hin3CDev(x + 90, y + 40, v[0], 15.5))
    p.push(hin3CTxt(x + 200, y + 36, v[1], 9.5, v[3], 'middle', '700'))
    p.push(hin3CTxt(x + 200, y + 54, v[2], 9, hin3Cc.tealInk, 'middle'))
    p.push(hin3CTxt(x + 155, y + 74, 'root + vector verb', 8.5, hin3Cc.ink))
  })
  p.push(hin3CRect(30, 356, 640, 32, hin3Cc.panel, hin3Cc.sep, 1.8, 8))
  p.push(hin3CTxt(350, 376, 'the root names the action; the vector verb names the SHADE', 11.5, hin3Cc.deep, 'middle', '700'))
  return hin3CSvg(700, 410, label, p.join(''))
}

/* F4 — the benefactive split board */
const hin3CFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 688, 280, hin3Cc.paper, hin3Cc.green, 1.6, 12))
  p.push(hin3CTxt(350, 32, 'the benefactive split: देना sends the benefit OUT, लेना pulls it IN', 13.5, hin3Cc.deep, 'middle', '700'))
  p.push(hin3CRect(30, 60, 300, 120, hin3Cc.white, hin3Cc.teal, 2, 10))
  p.push(hin3CDev(180, 96, 'मैंने उसके लिए खत लिख दिया', 13))
  p.push(hin3CTxt(180, 124, 'maiṃne uske lie khat likh diyā', 9.5, hin3Cc.tealInk))
  p.push(hin3CTxt(180, 148, 'I wrote the letter FOR HIM', 10, hin3Cc.teal, 'middle', '700'))
  p.push(hin3CArrow(200, 190, 260, 232, hin3Cc.teal, 2.4))
  p.push(hin3CTxt(236, 224, 'OUT', 11, hin3Cc.teal, 'middle', '700'))
  p.push(hin3CRect(358, 60, 300, 120, hin3Cc.panel2, hin3Cc.orange, 2, 10))
  p.push(hin3CDev(508, 96, 'मैंने अपने लिए खत लिख लिया', 13))
  p.push(hin3CTxt(508, 124, 'maiṃne apne lie khat likh liyā', 9.5, hin3Cc.tealInk))
  p.push(hin3CTxt(508, 148, 'I wrote the letter FOR MYSELF', 10, hin3Cc.orange, 'middle', '700'))
  p.push(hin3CArrow(470, 232, 510, 190, hin3Cc.orange, 2.4))
  p.push(hin3CTxt(464, 200, 'IN', 11, hin3Cc.orange, 'middle', '700'))
  p.push(hin3CRect(30, 236, 640, 32, hin3Cc.panel, hin3Cc.sep, 1.8, 8))
  p.push(hin3CTxt(350, 256, 'दिया ends line one; लिया ends line two — the vectors carry the benefit\u2019s direction', 11, hin3Cc.deep, 'middle', '700'))
  return hin3CSvg(700, 292, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin3CSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 478, 150, hin3Cc.paper, hin3Cc.teal, 1.6, 10))
  p.push(hin3CTxt(245, 30, 'the echo-sharing law', 12, hin3Cc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [['m.sg', 'दौड़ता', '1 form'], ['f.sg', 'दौड़ती', 'shared'], ['m.pl', 'दौड़ते', '1 form'], ['f.pl', 'दौड़ती', 'shared']]
  rows.forEach((r, i) => {
    const x = 26 + (i % 4) * 114
    p.push(hin3CRect(x, 52, 106, 60, i === 1 || i === 3 ? hin3Cc.panel2 : hin3Cc.white, i === 1 || i === 3 ? hin3Cc.orange : hin3Cc.teal, 1.8, 8))
    p.push(hin3CTxt(x + 53, 72, r[0], 10.5, hin3Cc.ink, 'middle', '700'))
    p.push(hin3CDev(x + 53, 98, r[1], 13))
    p.push(hin3CTxt(x + 53, 108, r[2], 8, hin3Cc.tealInk))
  })
  p.push(hin3CTxt(245, 140, '4 cells, 3 forms — the chapter-2 sharing rides the participle', 9.5, hin3Cc.tealInk, 'middle', '600'))
  return hin3CSvg(490, 162, label, p.join(''))
}

const hin3CSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 478, 150, hin3Cc.paper, hin3Cc.orange, 1.6, 10))
  p.push(hin3CTxt(245, 30, 'the agentive mint: बोलने वाला', 12, hin3Cc.deep, 'middle', '700'))
  const cells: Array<[string, string]> = [['बोलने वाला', 'm.sg — the speaker'], ['बोलने वाली', 'f.sg — the speaker (f)'], ['बोलने वाले', 'm.pl — the speakers']]
  cells.forEach((c, i) => {
    const y = 48 + i * 32
    p.push(hin3CRect(30, y, 300, 26, i % 2 === 0 ? hin3Cc.white : hin3Cc.panel2, hin3Cc.orange, 1.6, 6))
    p.push(hin3CDev(120, y + 19, c[0], 11.5))
    p.push(hin3CTxt(240, y + 19, c[1], 9, hin3Cc.ink, 'start'))
  })
  p.push(hin3CTxt(245, 142, 'बोलने never moves — only वाला echoes', 9.5, hin3Cc.tealInk, 'middle', '600'))
  return hin3CSvg(490, 162, label, p.join(''))
}

const hin3CSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 478, 150, hin3Cc.paper, hin3Cc.amber, 1.6, 10))
  p.push(hin3CTxt(245, 30, 'the 6-vector census, countable', 12, hin3Cc.deep, 'middle', '700'))
  const rows: Array<[string, string]> = [['कर देना', 'out-completion'], ['कर लेना', 'in-benefit'], ['कर जाना', 'despite-done'], ['खा जाना', 'up-eaten'], ['पढ़ डालना', 'quick-dash'], ['उठ बैठना', 'sudden-start']]
  rows.forEach((r, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = 30 + col * 224
    const y = 46 + row * 26
    p.push(hin3CRect(x, y, 210, 22, (row + col) % 2 === 0 ? hin3Cc.white : hin3Cc.panel2, hin3Cc.amber, 1.4, 6))
    p.push(hin3CDev(x + 70, y + 16, r[0], 10.5))
    p.push(hin3CTxt(x + 180, y + 16, r[1], 8.5, hin3Cc.tealInk, 'start'))
  })
  p.push(hin3CTxt(245, 142, '6 frames = the vector census of lesson 3.3', 9.5, hin3Cc.ink, 'middle', '600'))
  return hin3CSvg(490, 162, label, p.join(''))
}

// __FIGS__


/**
 * hindi — chapter 3 — lesson 3.4 "The Conjunctive Participle's Craft"
 * (SEAT D of the hindi-ch03 authoring swarm; task 4-D; ORCHESTRATOR-WRITES).
 *
 * The lesson carries the 'having done' engine: the 8-chain -kar mint (khaa
 * kar, paRha kar, jaa kar, aa kar, dekh kar, sun kar, uTh kar, baiTh kar),
 * the 3-chain sequencing drill, the 2-line ne-spanning drill, the 3-frame
 * means census and the colloquial -ke variant: 16 drilled frames.
 *
 * Prefix law: every helper and figure function carries the hin3D prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin3Dc = {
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
const hin3Df = 'system-ui, sans-serif'
const hin3Dr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin3D SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin3DTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin3Dc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin3Dr(x)}" y="${hin3Dr(y)}" font-family="${hin3Df}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin3DDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin3Dc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin3Dr(x)}" y="${hin3Dr(y)}" font-family="${hin3Df}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Dc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin3Dr(x1)}" y1="${hin3Dr(y1)}" x2="${hin3Dr(x2)}" y2="${hin3Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin3DRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin3Dr(x)}" y="${hin3Dr(y)}" width="${hin3Dr(w)}" height="${hin3Dr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin3DArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin3Dr(x)},${hin3Dr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin3DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Dc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin3DLine(x1, y1, x2, y2, color, w, dash) + hin3DArrowHead(x2, y2, a, color)
}

const hin3DPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin3Dc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin3DRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin3DTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin3DBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin3Dr(cx)}" cy="${hin3Dr(cy)}" r="9.5" fill="${hin3Dc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin3Dr(cx)}" y="${hin3Dr(cy + 4)}" font-family="${hin3Df}" font-size="11" fill="${hin3Dc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the -kar machine: 8 chains */
const hin3DFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 688, 300, hin3Dc.paper, hin3Dc.green, 1.6, 12))
  p.push(hin3DTxt(350, 32, 'the -कर machine: 8 chains, one law — root + कर', 13.5, hin3Dc.deep, 'middle', '700'))
  const chains: Array<[string, string, string]> = [
    ['खा कर', 'khā kar', 'having eaten'],
    ['पढ़ कर', 'paṛh kar', 'having read'],
    ['जा कर', 'jā kar', 'having gone'],
    ['आ कर', 'ā kar', 'having come'],
    ['देख कर', 'dekh kar', 'having seen'],
    ['सुन कर', 'sun kar', 'having heard'],
    ['उठ कर', 'uṭh kar', 'having risen'],
    ['बैठ कर', 'baiṭh kar', 'having sat'],
  ]
  chains.forEach((c, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 34 + col * 166
    const y = 52 + row * 96
    p.push(hin3DRect(x, y, 150, 82, (i % 2 === 0) ? hin3Dc.white : hin3Dc.panel2, row === 0 ? hin3Dc.amber : hin3Dc.teal, 2, 10))
    p.push(hin3DDev(x + 75, y + 36, c[0], 15))
    p.push(hin3DTxt(x + 75, y + 58, c[1], 9, hin3Dc.tealInk))
    p.push(hin3DTxt(x + 75, y + 74, c[2], 9, hin3Dc.ink))
  })
  p.push(hin3DRect(34, 254, 634, 34, hin3Dc.panel, hin3Dc.sep, 1.8, 8))
  p.push(hin3DTxt(350, 276, '8 drilled chains — every one root + कर, no exceptions', 11.5, hin3Dc.deep, 'middle', '700'))
  return hin3DSvg(700, 312, label, p.join(''))
}

/* F2 — the 2-action timeline: kar action first */
const hin3DFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 688, 330, hin3Dc.paper, hin3Dc.green, 1.6, 12))
  p.push(hin3DTxt(350, 32, 'the sequencing law: the कर action PRECEDES the main verb', 13.5, hin3Dc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['खाना खा कर सो गया', 'khaanaa khaa kar so gayaa', 'ATE, THEN slept'],
    ['पत्र पढ़ कर मुस्कुराया', 'patra paRha kar muskurraayaa', 'READ the letter, THEN smiled'],
    ['बाज़ार जा कर सब्ज़ी लाया', 'baazaar jaa kar sabzi laayaa', 'WENT to the market, THEN brought vegetables'],
  ]
  rows.forEach((r, i) => {
    const y = 52 + i * 78
    p.push(hin3DRect(30, y, 380, 62, i % 2 === 0 ? hin3Dc.white : hin3Dc.panel2, hin3Dc.amber, 2, 10))
    p.push(hin3DDev(140, y + 28, r[0], 13))
    p.push(hin3DTxt(140, y + 50, r[1], 8.5, hin3Dc.tealInk))
    p.push(hin3DArrow(416, y + 31, 452, y + 31, hin3Dc.green, 2.4))
    p.push(hin3DRect(458, y, 216, 62, hin3Dc.panel, hin3Dc.sep, 1.6, 10))
    p.push(hin3DTxt(566, y + 38, r[2], 10, hin3Dc.deep, 'middle', '700'))
    p.push(hin3DTxt(350, y - 6, 'कर sits between the actions — time flows left to right', 9, hin3Dc.tealInk))
  })
  p.push(hin3DRect(30, 286, 642, 32, hin3Dc.panel, hin3Dc.sep, 1.8, 8))
  p.push(hin3DTxt(350, 306, 'first action + कर, then the main verb — the order is the grammar', 11, hin3Dc.deep, 'middle', '700'))
  return hin3DSvg(700, 340, label, p.join(''))
}

/* F3 — the means board: 3 travel frames */
const hin3DFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 688, 260, hin3Dc.paper, hin3Dc.green, 1.6, 12))
  p.push(hin3DTxt(350, 32, 'the means census: जा कर carries HOW the going happened', 13.5, hin3Dc.deep, 'middle', '700'))
  const frames: Array<[string, string, string, string]> = [
    ['पैदल जा कर', 'paidal jaa kar', 'going ON FOOT', hin3Dc.teal],
    ['बस में जा कर', 'bas meM jaa kar', 'going BY BUS', hin3Dc.amber],
    ['ट्रेन में जा कर', 'tren meM jaa kar', 'going BY TRAIN', hin3Dc.orange],
  ]
  frames.forEach((f, i) => {
    const x = 40 + i * 220
    p.push(hin3DRect(x, 56, 200, 120, i % 2 === 0 ? hin3Dc.white : hin3Dc.panel2, f[3], 2, 10))
    p.push(hin3DDev(x + 100, 92, f[0], 14.5))
    p.push(hin3DTxt(x + 100, 118, f[1], 9, hin3Dc.tealInk))
    p.push(hin3DTxt(x + 100, 144, f[2], 10.5, f[3], 'middle', '700'))
    p.push(hin3DRect(x + 40, 152, 120, 12, f[3], f[3], 1.2, 6))
  })
  p.push(hin3DRect(30, 192, 640, 56, hin3Dc.panel, hin3Dc.sep, 1.8, 8))
  p.push(hin3DTxt(350, 214, 'the same जा कर chain names the MEANS — walking, bus, train', 11.5, hin3Dc.deep, 'middle', '700'))
  p.push(hin3DTxt(350, 234, 'कर\u2019s second job: not sequence but instrument — \u201cby doing\u201d', 9.5, hin3Dc.tealInk))
  return hin3DSvg(700, 268, label, p.join(''))
}

/* F4 — the ne-spanning diagram: one ne covers both clauses */
const hin3DFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 688, 300, hin3Dc.paper, hin3Dc.green, 1.6, 12))
  p.push(hin3DTxt(350, 32, 'the ne-spanning law: ONE ने covers BOTH clauses', 13.5, hin3Dc.deep, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['मैंने हाथ धो कर खाना खाया', 'maiMne haath dho kar khaanaa khaayaa'],
    ['उसने किताब बंद कर सो गया', 'usne kitaab baMda kar so gayaa'],
  ]
  rows.forEach((r, i) => {
    const y = 60 + i * 92
    p.push(hin3DRect(30, y, 630, 72, i % 2 === 0 ? hin3Dc.white : hin3Dc.panel2, hin3Dc.amber, 2, 10))
    p.push(hin3DDev(345, y + 34, r[0], 15))
    p.push(hin3DTxt(345, y + 58, r[1], 9, hin3Dc.tealInk))
    p.push(hin3DArrow(70, y + 80, 610, y + 80, hin3Dc.red, 2.2, '6,4'))
    p.push(hin3DTxt(345, y + 84, 'one ने arc — it licenses the whole compound sentence', 9.5, hin3Dc.red))
    p.push(hin3DBadge(80, y + 36, 'ने', hin3Dc.orange))
  })
  p.push(hin3DRect(30, 252, 642, 36, hin3Dc.panel, hin3Dc.sep, 1.8, 8))
  p.push(hin3DTxt(350, 272, 'exactly one ने per spanning line — never one per clause', 11.5, hin3Dc.deep, 'middle', '700'))
  return hin3DSvg(700, 312, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin3DSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 478, 150, hin3Dc.paper, hin3Dc.amber, 1.6, 10))
  p.push(hin3DTxt(245, 30, 'the chain mint: root + कर', 12, hin3Dc.deep, 'middle', '700'))
  const mint: Array<[string, string]> = [['खा', 'खा कर'], ['पढ़', 'पढ़ कर'], ['जा', 'जा कर'], ['देख', 'देख कर']]
  mint.forEach((m, i) => {
    const x = 30 + i * 112
    p.push(hin3DRect(x, 52, 104, 62, hin3Dc.white, hin3Dc.amber, 1.8, 8))
    p.push(hin3DDev(x + 34, 82, m[0], 13))
    p.push(hin3DArrow(x + 52, 84, x + 66, 84, hin3Dc.green, 1.8))
    p.push(hin3DDev(x + 82, 82, m[1].split(' ')[1], 12.5))
    p.push(hin3DTxt(x + 52, 104, m[1], 9, hin3Dc.tealInk))
  })
  p.push(hin3DTxt(245, 138, 'the root never changes; कर bolts on', 9.5, hin3Dc.ink, 'middle', '600'))
  return hin3DSvg(490, 162, label, p.join(''))
}

const hin3DSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 478, 150, hin3Dc.paper, hin3Dc.teal, 1.6, 10))
  p.push(hin3DTxt(245, 30, 'the -कर vs -के register line', 12, hin3Dc.deep, 'middle', '700'))
  p.push(hin3DRect(30, 52, 200, 60, hin3Dc.white, hin3Dc.teal, 1.8, 8))
  p.push(hin3DDev(130, 78, 'बैठकर', 14))
  p.push(hin3DTxt(130, 102, 'written standard', 9, hin3Dc.teal, 'middle', '700'))
  p.push(hin3DRect(250, 52, 200, 60, hin3Dc.panel2, hin3Dc.orange, 1.8, 8))
  p.push(hin3DDev(350, 78, 'बैठके', 14))
  p.push(hin3DTxt(350, 102, 'speech register', 9, hin3Dc.orange, 'middle', '700'))
  p.push(hin3DTxt(245, 138, 'one chain, two dress-codes — exams want कर', 9.5, hin3Dc.ink, 'middle', '600'))
  return hin3DSvg(490, 162, label, p.join(''))
}

const hin3DSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 478, 150, hin3Dc.paper, hin3Dc.orange, 1.6, 10))
  p.push(hin3DTxt(245, 30, 'the means frames, countable', 12, hin3Dc.deep, 'middle', '700'))
  const frames: Array<[string, string]> = [['पैदल जा कर', 'on foot'], ['बस में जा कर', 'by bus'], ['ट्रेन में जा कर', 'by train'], ['साइकिल से जा कर', 'by cycle']]
  frames.forEach((f, i) => {
    const x = 30 + (i % 2) * 224
    const y = 48 + Math.floor(i / 2) * 40
    p.push(hin3DRect(x, y, 210, 32, (i % 2 === 0) ? hin3Dc.white : hin3Dc.panel2, hin3Dc.orange, 1.6, 8))
    p.push(hin3DDev(x + 110, y + 22, f[0], 11))
    p.push(hin3DTxt(x + 196, y + 22, f[1], 8, hin3Dc.tealInk, 'start'))
  })
  p.push(hin3DTxt(245, 142, 'the chain constant, the means variable', 9.5, hin3Dc.ink, 'middle', '600'))
  return hin3DSvg(490, 162, label, p.join(''))
}

// __LESSON__

export const lessonHin301: Lesson = {
  id: 'hin-tam-census',
  number: '3.1',
  title: 'The Tense-Aspect-Mood Census',
  concepts: [
    'the 8-root infinitive mint (धातु dhātu + ना)',
    'the 6-person present grid on 4 aux endings',
    'the नहीं slot: negate by one word, never a new ending',
    'the continuous echo: रहा/रही/रहे reads the subject',
    'the perfect bridge: खाया है on honaa',
    'the future ग promise and the तुम -ो- rung',
    'the subjunctive\u2019s humility register',
  ],
  objectives: [
    'Mint the infinitive of any root with the root + ना law.',
    'Conjugate the present habitual across all 6 persons with the 4-ending grid.',
    'Negate any sentence by slotting नहीं without touching the echo.',
    'Build continuous, perfect and future forms, and read the ग marker in every future.',
  ],
  prerequisites: ['hin-cardinal-numbers'],
  sources: ['hin-ch03-ground'],
  blocks: [
    { kind: 'heading', text: 'The Verb\u2019s Engine Room' },
    { kind: 'para', text: 'Chapter 2 gave you the nouns, their genders and their echo machinery; this chapter opens the verb\u2019s own engine room. Hindi verbs are built, not memorised: a root (धातु, dhātu) goes in one end, and the tense-aspect-mood machinery — linguists compress this to TAM — stamps the endings that tell the listener when the action sits, whether it is flowing or finished, and how the speaker feels about saying it. The census of this lesson is deliberately complete: six tenses, twenty-eight drilled rows, every one of them computed from a handful of endings rather than memorised as a dictionary of forms. The payoff is enormous. A learner who thinks in census rows can conjugate a verb they met for the first time thirty seconds ago; a learner who memorised cards cannot. The engine room is the whole point of chapter 3.' },
    { kind: 'callout', tone: 'definition', title: 'TAM (tense-aspect-mood) — the formal definition', text: 'Tense fixes WHEN the action sits relative to now (past, present, future). Aspect fixes HOW the action flows (ongoing, completed, habitual). Mood fixes HOW the speaker frames it (fact, possibility, wish, command). Hindi weaves all three into one verb word plus, in compound tenses, a helping form of होना (honā, to be). The census below walks the six tenses a learner needs for the boards and the bazaar: the present habitual, its negative, the continuous, the perfect, the future and the subjunctive. Each is one engine with its own ending set; learn the ending set once and it bolts onto every verb in the language.' },
    { kind: 'para', text: 'The chapter\u2019s drill verb is खाना (khānā, to eat) — chosen because its root खा (khā) is clean, its forms are regular, and eating is the one action every reader performs daily. Every row you meet is therefore a sentence you can say tonight at dinner. The drill companions — जाना (jānā, to go), पढ़ना (paṛhnā, to read), लिखना (likhnā, to write), बोलना (bolnā, to speak), सोना (sonā, to sleep), पीना (pīnā, to drink) and दौड़ना (dauṛnā, to run) — round out the eight-root mint, and they are the eight verbs the exercises run hardest. Note already that सोना and पीना look irregular but are not: सो + ना, पी + ना, the same root + ना law. Hindi\u2019s surface can look ornate; its machinery is spare.' },
    { kind: 'figure', caption: 'The TAM census at one glance: six tense engines with their drilled row counts — 6 present rows, 3 negative, 4 continuous, 3 perfect, 8 future, 4 subjunctive = 28 rows the chapter drills.', svg: hin3AFig1('The tense aspect mood census wheel with six sectors: present habitual, negative, continuous, perfect, future and subjunctive, carrying row counts six, three, four, three, eight and four') },
    { kind: 'heading', text: 'The Infinitive Mint' },
    { kind: 'para', text: 'Every Hindi verb enters the dictionary as an infinitive, and the mint is mechanical: root + ना (nā). खा gives खाना (to eat); जा gives जाना (to go); पढ़ gives पढ़ना (to read or to study); लिख gives लिखना (to write); बोल gives बोलना (to speak); सो gives सोना (to sleep); पी gives पीना (to drink); दौड़ gives दौड़ना (to run). The root is the fossil core — the part that never moves — and every TAM engine in this lesson attaches to it directly or to a slight stem adjustment of it. Learn the root and you have minted the verb. The infinitive itself already earns its keep: खाना अच्छा है (khānā acchā hai, eating is good) uses it as a noun; मैं जाना चाहता हूँ (I want to go) uses it with the wanting verb. But the real power comes when the endings take over.' },
    { kind: 'para', text: 'The infinitive\u2019s noun side deserves one more beat, because it is the learner\u2019s first bridge from chapter 2 to this chapter. As a masculine noun, the infinitive takes the full nominal treatment you already own: \u0938\u094b\u0928\u093e \u091c\u093c\u0930\u0942\u0930\u0940 \u0939\u0948 (son\u0101 zar\u016br\u012b hai, sleeping is necessary \u2014 the habitual\u2019s copula saying it), \u0916\u093e\u0928\u0947 \u0915\u093e \u0938\u092e\u092f (kh\u0101ne k\u0101 samay, the time of eating \u2014 the oblique form \u0916\u093e\u0928\u0947 with the genitive you drilled in chapter 2), \u092a\u0922\u093c\u0928\u0947 \u092e\u0947\u0902 \u092e\u0916 \u0939\u0948 (pa\u1e5dhne me\u1e43 makh hai, there is fun in studying \u2014 the locative). Notice the mint quietly re-inflecting: \u0916\u093e\u0928\u093e becomes \u0916\u093e\u0928\u0947 before a postposition, exactly the oblique law chapter 2 pinned. So the census of this lesson stands on the nominal system\u2019s shoulders \u2014 the same 4 endings, the same oblique law, the same echo discipline \u2014 now stamped onto action words. Nothing here is new grammar; it is the old grammar, moving.' },

    { kind: 'heading', text: 'The Present Habitual: Six Persons, Four Endings' },
    { kind: 'para', text: 'The present habitual is the living default — the tense of routines, general truths and the eternal present of small talk. Its engine takes the root, stamps the imperfective ending (खा gives खाता, with the -ता you will meet again as a participle in lesson 3.3), and then attaches one of the four aux endings of होना: हूँ (hūṃ) for I, है (hai) for the intimate you and the third singular, हैं (haiṃ) for we and the formal you, and हो (ho) for the familiar you. The six-person grid is therefore not six things to memorise but four endings meeting six pronouns, and the grid in the figure lays the whole meeting out. मैं खाता हूँ (maiṃ khātā hūṃ, I eat); तू खाता है (tū khātā hai, you — intimate — eat); वह खाता है (vo khātā hai, he eats); हम खाते हैं (ham khāte haiṃ, we eat); तुम खाते हो (tum khāte ho, you — familiar — eat); आप खाते हैं (āp khāte haiṃ, you — formal — eat).' },
    { kind: 'para', text: 'Two echoes ride along from chapter 2 and they ride here too. The masculine subject echoes -ता while the feminine echoes -ती: वह खाता है (he eats) against वह खाती है (vo khātī hai, she eats). And the plural echoes -ते: वे खाते हैं (ve khāte haiṃ, they eat — masculine or mixed), while an all-feminine plural takes वे खाती हैं (ve khātī haiṃ, they eat — feminine). The aux (हूँ/है/हैं/हो) reads the PERSON; the echo (ता/ती/ते) reads the GENDER and NUMBER. Two systems, two jobs, one word. When you conjugate a new verb — say दौड़ना (to run) — the whole decision is: root दौड़, echo by gender, aux by person. दौड़ता हूँ, दौड़ती है, दौड़ते हैं: the machine never surprises you twice.' },
    { kind: 'figure', caption: 'The 6-person present-habitual grid with the four aux endings colour-coded — हूँ, है, हैं, हो — and the echo column खाता/खाती/खाते riding gender and number, not person.', svg: hin3AFig2('The six person present habitual grid for khaanaa with the four aux endings huun hai hain ho colour coded and the gender echo column khaataa khaatii khaate') },
    { kind: 'table', caption: 'The present-habitual census: 6 person rows on 4 aux endings, with the gender echo column.', head: ['person', 'pronoun', 'form of खाना (m subject)', 'IAST', 'echo note'], rows: [
      ['1sg', 'मैं (maiṃ)', 'खाता हूँ', 'khātā hūṃ', 'हूँ is I alone'],
      ['2 intimate', 'तू (tū)', 'खाता है', 'khātā hai', 'है shared with 3sg'],
      ['3sg', 'यह/वह (yah/vo)', 'खाता है / खाती है', 'khātā/khātī hai', 'the echo flips ता/ती'],
      ['1pl', 'हम (ham)', 'खाते हैं', 'khāte haiṃ', 'हैं shared with 2form'],
      ['2 familiar', 'तुम (tum)', 'खाते हो', 'khāte ho', 'हो is तुम alone'],
      ['2 formal', 'आप (āp)', 'खाते हैं', 'khāte haiṃ', 'formal borrows the plural rung'],
    ] },
    { kind: 'heading', text: 'The Negative: One Word, No New Ending' },
    { kind: 'para', text: 'English negatives force surgery — do not eat, does not eat, did not eat, each a new construction. Hindi\u2019s negative is one word dropped into a fixed slot: नहीं (nahīṃ) sits between the subject and the echoed verb, and nothing else moves. मैं खाता हूँ becomes मैं नहीं खाता (maiṃ nahīṃ khātā, I do not eat); वह खाती है becomes वह नहीं खाती (vo nahīṃ khātī, she does not eat); हम खाते हैं becomes हम नहीं खाते (ham nahīṃ khāte, we do not eat). The echo — खाता, खाती, खाते — stays exactly as it was, because the gender and number of the subject did not change. The aux हूँ/है even drops silently in the bare negative (मैं नहीं खाता, not मैं नहीं खाता हूँ — both are heard, but the shorter one is the natural negative response). This is the cheapest negative in any language you will meet, and it is the reason Hindi dialogue moves so fast: deny in one beat, agree in one beat.' },
    { kind: 'callout', tone: 'warn', title: 'The नहीं slot is fixed — do not park it at the end', text: 'The single most common learner error with नहीं is parking it where the English not goes — at the end. मैं खाता नहीं is heard, but it carries a correction flavour (I do not EAT — I do something else), and the neutral negation puts नहीं before the echoed verb: मैं नहीं खाता. In exam scripts the before-verb slot is the expected answer; the end-slot reads as contrastive emphasis. The same fixed slot holds in the continuous (मैं नहीं खा रहा हूँ — नहीं before the whole रहा chain) and the perfect (मैंने नहीं खाया — नहीं after the ने subject). One slot, one habit, learned once.' },
    { kind: 'figure', caption: 'The negative placement line: नहीं slides into the slot before the echoed verb; the खाता/खाती/खाते echo never moves and the aux may fall silent.', svg: hin3AFig4('The negative placement law showing nahiiN landing before the echoed verb in three lines: main khaataa, vo nahiiN khaatii and ham nahiiN khaate') },
    { kind: 'para', text: 'The negative family has two more members worth naming, with chapter 4 holding their full seats. The bare न (na) negates nouns and linked phrases — खाना न पीना (khānā na pīnā, eating or not eating — neither confirmed), and it fronts the literary negative. The imperative negative मत (mat) stops an action aimed at the listener — यह मत खाओ (yah mat khāo, do not eat this) — and chapter 4 prices its register against नहीं\u2019s. The habit to bank from this lesson is the slot law itself: whichever negative word a sentence uses, the slot before the echoed verb is where Hindi expects it, and the echo inside the verb never changes. That invariance is what makes Hindi\u2019s negative the cheapest in your language collection: no auxiliary surgery, no do-support, no conjugated not — one word, one slot, zero re-conjugation, every tense.' },
    { kind: 'heading', text: 'The Continuous: Action in Flight' },
    { kind: 'para', text: 'Where the habitual says what happens, the continuous says what is happening — the action caught in flight. Its engine is a three-part chain: the bare root, the रहा (rahā) carrier, and the aux of होना. मैं खा रहा हूँ (maiṃ khā rahā hūṃ, I am eating); मैं खा रही हूँ (maiṃ khā rahī hūṃ, I am eating — feminine speaker); वे खा रहे हैं (ve khā rahe haiṃ, they are eating). The root never inflects — खा stays खा in every continuous sentence, which makes this the easiest tense to build — and the रहा/रही/रहे echo reads the SUBJECT\u2019s gender and number exactly as the habitual\u2019s echo did. The drilled census runs four lines deep, with लड़कियाँ पढ़ रही हैं (laṛkiyāṁ paṛh rahī haiṃ, the girls are studying) as the feminine-plural star: the रही echoes the all-feminine plural, and the aux हैं closes the chain.' },
    { kind: 'para', text: 'The रहा carrier is itself the imperfective participle of रहना (rahnaa, to stay), and its literal flavour — the action STAYS happening — is why Hindi uses it where English uses the -ing ending. The overlap with English is close enough to translate word for word almost always: वह पढ़ रहा है (vo paṛh rahā hai, he is studying); बच्चे सो रहे हैं (bacce so rahe haiṃ, the children are sleeping); माँ खाना बना रही है (māṁ khānā banā rahī hai, mother is making food). The one honest difference: Hindi does not use the continuous for future arrangements the way English does — the English "I am eating with him tomorrow" comes out in Hindi as the plain future (मैं कल उसके साथ खाऊँगा), because the रहा chain pins the action to NOW. The continuous also carries the background action in a narrative — the thing happening WHILE the foreground event lands: in जब मैं पढ़ रहा था, बारिश हुई (jab maiṃ paṛh rahā thā, barish huī, while I was studying, it rained) the study-chain runs behind and the rain interrupts, and this background-continuous + foreground-perfective rhythm is the most common storytelling frame in Hindi prose. Keep the continuous for the present flight and the tense map stays honest.' },
    { kind: 'heading', text: 'The Perfect: The Bridge Stands' },
    { kind: 'para', text: 'The perfect connects a finished action to the present — the bridge from then to now. Its engine: the perfective participle (खा gives खाया, khāyā; and जा gives the suppletive गया, gayā — the one genuinely irregular form in the drill set) plus the aux of होना in the present: मैंने खाया है (maiṃne khāyā hai, I have eaten); उसने खाया है (usne khāyā hai, he has eaten); लड़की गई है (laṛkī gaī hai, the girl has gone). The ने on the subject is the ergative marker you previewed in chapter 2 — it appears here because the perfect is one of the three perfective windows where ने lives, and lesson 3.2 gives it a full chapter of its own. For now read the census rows as units: subject with ने, perfective participle agreeing with the object, aux है/हैं closing the bridge.' },
    { kind: 'para', text: 'When to reach for the perfect rather than the plain past? The same test English runs: is the result still standing? मैंने खाना खाया है (I have eaten — hence I am not hungry now) versus मैंने खाना खाया (I ate — a done deal at some past time). The perfect answers the questions the present cares about: have you eaten, have you read the letter, has the train come (ट्रेन आई है — ṭren āī hai). The participle\u2019s agreement — खाया/खाई/खाए/खाईं — is lesson 3.2\u2019s subject matter; here in the census it is enough to see the four forms exist and hear the feminine आई in ट्रेन आई है. The bridge metaphor is worth keeping: the perfect is never about the past alone — it is about what the past has left standing in the present.' },
    { kind: 'para', text: 'The auxiliary \u2014 the helping \u0939\u094b\u0928\u093e \u2014 deserves its own look, because it is the verb the compound tenses lean on. \u0939\u094b\u0928\u093e (hon\u0101, to be) is itself conjugated by the same census: \u0939\u0942\u0901, \u0939\u0948, \u0939\u0948\u0902, \u0925\u093e, \u0939\u094b\u0917\u093e, \u0939\u094b \u2014 and every compound tense in this lesson is really a participle plus one of those forms. \u092e\u0948\u0902 \u0916\u093e \u0930\u0939\u093e \u0939\u0942\u0901 is literally \u201cI, eating, am\u201d; \u092e\u0948\u0902\u0928\u0947 \u0916\u093e\u092f\u093e \u0939\u0948 is \u201cI, having eaten, am\u201d; \u0935\u0939 \u0916\u093e\u0924\u093e \u0939\u094b\u0917\u093e is \u201che, eating, will be\u201d. Once you see the aux as a full verb in its own right, the compound machinery stops being a list and becomes arithmetic: participle (the action) + honaa (the time). The past aux \u0925\u093e (th\u0101) is the pluperfect\u2019s hinge \u2014 \u092e\u0948\u0902\u0928\u0947 \u0916\u093e\u092f\u093e \u0925\u093e, I had eaten \u2014 the second \u0928\u0947 window lesson 3.2 will drill. Learn \u0939\u094b\u0928\u093e\u2019s ladder once and every compound tense in the language assembles itself.' },

    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE Hindi Course A/B papers (code 002/085) drill the tense census in the व्याकरण section every year: रिक्त स्थान (gap fill) items hand you a sentence with the verb\u2019s TAM slot blank and four candidate forms — exactly the grid this lesson pins. The present-habitual 6-person grid and the future\u2019s ग forms are the two most-tested rows; the continuous रहा chain runs second. CUET(UG)\u2019s Hindi section and the UPSC compulsory Hindi paper test the same census from the comprehension side: a paragraph in the reading section is only parseable if you can hear which TAM engine each sentence rides. The 28-row census of this lesson is, quite literally, the answer key to those items — and lesson 3.2\u2019s ने rule, which the perfect rows preview, is the classic discriminator item.' },
    { kind: 'heading', text: 'The Future: The ग Promise' },
    { kind: 'para', text: 'The future is the one tense that announces itself: every form, in every person, carries the letter ग (ga) — the promise marker. The engine builds on a stem that often adds a connecting vowel, and the ladder of forms runs eight deep in the census: मैं खाऊँगा (maiṃ khāūṃgā, I will eat — masculine), मैं खाऊँगी (maiṃ khāūṃgī, I will eat — feminine), तू खाएगा (tū khāegā, you-intimate will eat), वह खाएगा (vo khāegā, he will eat), हम खाएँगे (ham khāeṃge, we will eat), तुम खाओगे (tum khāoge, you-familiar will eat), आप खाएँगे (āp khāeṃge, you-formal will eat), वे खाएँगी (ve khāeṃgī, they-feminine will eat). The gender echo rides the ग itself: masculine गा/गे, feminine गी. The one rung worth memorising as a rung is तुम\u2019s: it takes the -ो- vowel (खाओगे) where every other person takes -ए- — a fossil of the older language, still standing.' },
    { kind: 'para', text: 'The future\u2019s honesty is its best feature: because ग announces the tense in every form, a listener hears "future" before anything else, and a learner spots their own errors instantly — a future missing its ग is simply not a future. The presumptive builds on the same machinery: take the habitual form and add होगा (hogā) — वह खाता होगा (vo khātā hogā, he probably eats / he must be eating) — the "must be" tense that reads probabilities off present evidence. The subjunctive drops the ग instead: खाऊँ (khāūṃ, that I may eat), खाओ (khāo, that you may eat), खाए (khāe), खाएँ (khāeṃ) — the humility mood of wishes, suggestions and मुझे खाना खाना है-adjacent constructions. Drill its four forms as the gentle register: मैं भी जाऊँ? (maiṃ bhī jāūṃ?, shall I also go?); हम चलें? (hum chaleṃ?, shall we leave?).' },
    { kind: 'para', text: 'A warning about the future\u2019s favourite time word: कल (kal) means BOTH yesterday and tomorrow — the same word, and the adverb alone never disambiguates it. The tense carries the meaning: कल खाऊँगा (kal khāūṃgā, tomorrow I will eat — the ग promise pulls कल forward), कल खाया (kal khāyā, yesterday I ate — the perfective pulls it back). This is one of the most delightful collisions a learner meets, and the boards love it as a comprehension trap: a sentence with कल and no tense marker is genuinely ambiguous out of context. The census resolves it mechanically — read the engine first, and the time word follows. अगले हफ़्ते (agle hafte, next week) and पिछले हफ़्ते (pichle hafte, last week) disambiguate honestly when the stakes are real, but inside the sentence the ग marker and the perfective participle are the true tense tellers.' },

    { kind: 'figure', caption: 'The 8-form future ladder with every ग marker badged — and the two feminine forms (खाऊँगी, खाएँगी) carrying the गी echo; the तुम rung wears the fossil -ो-.', svg: hin3AFig3('The eight form future ladder for khaanaa: khaaungaa, khaaungii, khaaegaa, khaaegaa, khaaemge, khaaoge, khaaemge and khaaemgii with the ga promise marker badged on every rung') },
    { kind: 'callout', tone: 'insight', title: 'Why a census beats a card deck', text: 'Learners often ask whether Hindi\u2019s TAM system is "hard" — three genders, four endings, echo systems everywhere. The honest answer: it is dense but closed. The six engines of this lesson cover the overwhelming majority of everything said in Hindi, and each engine\u2019s endings bolt onto EVERY verb with almost no exceptions (गया is the star exception, and it is one word). A card deck hides this architecture: you memorise खाऊँगा as a fact about खाना, and जाऊँगा as another fact about जाना. The census shows the truth — one future engine, stamped on different roots. Once you see the machinery, the language stops being thousands of forms and becomes a dozen engines. That is the whole pedagogical bet of this book: engines before words, census before cards.' },
    { kind: 'callout', tone: 'historical', title: 'Where the endings came from', text: 'The TAM census is the modern register of a thousand years of erosion. The imperfective -ता descends from Old Indo-Aryan present participles; the perfective या endings carry the same participle ancestry; the future\u2019s ग is the remnant of the Old Indo-Aryan -ता स्य form\u2019s स्य with the ग hardened through Middle Indo-Aryan stages; and the auxiliary होना chain is the coordinate-verb construction ("having eaten, was") grammaticalised into the compound tenses the modern language runs on. The तुम future\u2019s fossil -ो- and the subjunctive\u2019s ऊँ are survivals of the older subjunctive paradigms that Sanskrit carried in fuller dress. Nothing in the modern census is arbitrary: every ending is a worn tool, and the wear marks tell you which jobs the language has been doing for two millennia.' },
    { kind: 'formula', name: 'The TAM build, compressed', latex: '\\mathrm{form} = \\text{root} + \\text{TAM ending} \\; (\\times \\text{gender echo}) \\; (+ \\text{aux of } \\text{honaa})', note: 'the habitual stamps -ता/-ती/-ते then the aux (हूँ/है/हैं/हो); the continuous takes the bare root + रहा/रही/रहे + aux; the perfect takes the perfective participle + aux; the future stamps the stem + गा/गे/गी directly. One formula, six engines.' },
    { kind: 'derivation', title: 'The census arithmetic: 6 + 3 + 4 + 3 + 8 + 4 = 28', statement: 'Derive the chapter\u2019s 28-row TAM census from the six engines\u2019 drilled rows and verify the total.', steps: [
      { label: 'List the six engines', explanation: 'present habitual, negative, continuous, perfect, future, subjunctive — the six tenses the lesson drills.' },
      { label: 'Count the present rows', explanation: 'the 6-person grid (मैं, तू, यह/वह, हम, तुम, आप) drills 6 rows on 4 aux endings.' },
      { label: 'Count the negative rows', explanation: 'the negative census re-drills 3 of those persons with नहीं slotted in: मैं नहीं खाता, वह नहीं खाती, हम नहीं खाते.' },
      { label: 'Count the continuous rows', explanation: '4 lines: मैं खा रहा हूँ, मैं खा रही हूँ, वे खा रहे हैं, लड़कियाँ पढ़ रही हैं — the echo census रहा/रही/रहे.' },
      { label: 'Count the perfect rows', explanation: '3 lines: मैंने खाया है, उसने खाया है, लड़की गई है — the bridge census with the suppletive गया.' },
      { label: 'Count the future rows', explanation: '8 forms: the ग ladder from खाऊँगा to खाएँगी, the largest single engine in the census.' },
      { label: 'Count the subjunctive rows', explanation: '4 forms: खाऊँ, खाओ, खाए, खाएँ — the humility register.' },
      { label: 'Sum', explanation: '6 + 3 + 4 + 3 + 8 + 4 = 28 drilled rows across 6 engines.' },
    ], result: '28 drilled rows across 6 TAM engines — the census this chapter and its exercises hold the learner to.' },
    { kind: 'example', title: 'Conjugate दौड़ना (dauṛnā, to run) through three engines', steps: [
      'Take the root: दौड़ (dauṛ) — mint the infinitive दौड़ना by the root + ना law.',
      'Present habitual: stamp the echo by gender, the aux by person — मैं दौड़ता हूँ (dauṛtā hūṃ), वह दौड़ती है (dauṛtī hai), हम दौड़ते हैं (dauṛte haiṃ).',
      'Continuous: bare root + रहा echo + aux — घोड़ा दौड़ रहा है (ghoṛā dauṛ rahā hai, the horse is running).',
      'Future: stem + ग promise — मैं दौड़ूँगा (dauṛūṃgā), वे दौड़ेंगे (dauṛeṃge), लड़की दौड़ेगी (dauṛegī).',
      'Hence one root feeds every engine: the census is a machine, not a memory contest.',
    ], answer: 'दौड़ता हूँ / दौड़ती है / दौड़ते हैं; दौड़ रहा है; दौड़ूँगा/दौड़ेगी — one root, three engines, zero surprises.' },
    { kind: 'example', title: 'Read the echo across a full day\u2019s sentences', steps: [
      'सुबह: बच्चे दूध पी रहे हैं (bacce dūdh pī rahe haiṃ) — the continuous echo रहे reads the masculine plural बच्चे.',
      'दोपहर: माँ खाना बना रही है (māṁ khānā banā rahī hai) — रही reads the feminine माँ.',
      'शाम: हम बाज़ार जाएँगे (ham bāzār jāeṃge) — the future\u2019s गे reads the हम rung.',
      'रात: वह नहीं सोती (vo nahīṃ sotī) — नहीं sits before the echoed सोती; the -ती echo reads her gender.',
      'Hence one day\u2019s speech runs the whole census — and every line resolves to root + echo + aux.',
    ], answer: 'रहे/रही/गे/नहीं + ती — the four census signals, heard in one family\u2019s day.' },
    { kind: 'heading', text: 'The Terms of the Engine Room' },
    { kind: 'terms', items: [
      { term: 'धातु (dhātu)', def: 'the verb root — the fossil core that never inflects; खा in खाता हूँ, जा in जाएगा. Mint the infinitive as root + ना.' },
      { term: 'TAM (tense-aspect-mood)', def: 'the three-way stamp on the verb: when (tense), how it flows (aspect), how the speaker frames it (mood). Hindi packs all three into one word plus, in compound tenses, an aux of होना.' },
      { term: 'हूँ/है/हैं/हो', def: 'the four aux endings of the present habitual — I, intimate-you/3sg, we/formal-you, familiar-you. Four endings cover the six-person grid.' },
      { term: 'नहीं (nahīṃ)', def: 'the negative particle; slides into the fixed slot before the echoed verb. The cheapest negative in any language: one word, no re-conjugation.' },
      { term: 'रहा/रही/रहे', def: 'the continuous carrier — the imperfective participle of रहना bolted onto the bare root; its echo reads the subject\u2019s gender and number.' },
      { term: 'खाया / गया', def: 'the perfective participles of खाना and जाना; गया is suppletive (the drill set\u2019s one true irregular). They open the perfect bridge on the aux of होना.' },
      { term: 'ग (ga) promise', def: 'the letter that announces every future form — गा masculine singular, गे plural, गी feminine. Spot the ग and you have read the tense.' },
      { term: 'खाऊँ (khāūṃ)', def: 'the 1sg subjunctive — the humility mood for wishes and proposals: मैं भी जाऊँ? Shall I also go?' },
    ] },
    { kind: 'quiz', title: 'The TAM Census Check', items: [
      {
        q: 'How many distinct aux endings does the 6-person present-habitual grid use?',
        options: ['4 — हूँ, है, हैं, हो', '6 — one per person', '5 — one per person minus the echo', '3 — हूँ, है, हैं', '2 — है and हैं'],
        answer: 0,
        explain: 'The grid runs on exactly 4 aux endings: हूँ (I), है (intimate you + 3sg), हैं (we + formal you), हो (familiar you). है and हैं each serve two rows, so 4 endings cover 6 persons. Five would double-count, and the ता/ती/ते echo is a separate system reading gender and number, not person.',
      },
      {
        q: 'मैं खाता हूँ (maiṃ khātā hūṃ) becomes negative. What is the natural sentence?',
        options: ['मैं खाता नहीं हूँ', 'मैं नहीं खाता', 'नहीं मैं खाता हूँ', 'मैं खा नहीं हूँ', 'नहीं खाता मैं हूँ'],
        answer: 1,
        explain: 'नहीं slides into the fixed slot between subject and echoed verb: मैं नहीं खाता. The echo खाता never moves, and the aux हूँ falls silent in the bare negative — both मैं नहीं खाता and मैं नहीं खाता हूँ are heard, but the shorter form is the neutral answer. Parking नहीं at the end (option 1) carries contrastive emphasis instead.',
      },
      {
        q: 'Which future form is FEMININE?',
        options: ['मैं खाऊँगा', 'तुम खाओगे', 'वे खाएँगी', 'हम खाएँगे', 'वह खाएगा'],
        answer: 2,
        explain: 'वे खाएँगी carries the गी echo — the feminine future marker. Every form in the ladder announces the future with a ग, and the gender rides the ग: गा/गे masculine, गी feminine. The other four options are all masculine rungs (गा and गे) — तुम खाओगे wears the fossil -ो- but is still masculine.',
      },
      {
        q: 'लड़कियाँ पढ़ रही हैं (laṛkiyāṁ paṛh rahī haiṃ) — what does the रही echo read?',
        options: ['the verb\u2019s own gender', 'the object\u2019s number', 'the time of day', 'the politeness register', 'the subject\u2019s gender and number — an all-feminine plural'],
        answer: 4,
        explain: 'In the continuous the root stays bare (पढ़) and the रहा/रही/रहे carrier echoes the SUBJECT: लड़कियाँ is an all-feminine plural, so the carrier is रही and the aux closes as हैं. The carrier never reads the verb or the object — it is the subject\u2019s mirror, exactly like the habitual\u2019s ता/ती/ते echo.',
      },
      {
        q: 'Which pair correctly shows the perfect\u2019s bridge standing versus a done deal?',
        options: ['मैंने खाया है vs मैंने खाया', 'खाता हूँ vs खाता था', 'खा रहा हूँ vs खाता है', 'खाऊँगा vs खाएगा', 'खाओ vs खाऊँ'],
        answer: 0,
        explain: 'मैंने खाया है (I have eaten — the result still stands: I am not hungry) is the perfect; मैंने खाया (I ate — a finished event at some past time) is the plain past. The bridge metaphor is the discriminator: the perfect binds the finished action to the present, and that binding is exactly what the ने-marked subject plus है aux builds. The other options contrast different tenses, not the perfect-past pair.',
      },
    ] },
    { kind: 'exercises', title: 'The Census Drill', sets: [
      { level: 'L1', questions: [
        {
          q: 'Mint the infinitives of the roots पढ़ (paṛh) and दौड़ (dauṛ), and give their 3sg masculine present-habitual forms.',
          solution: [
            'Split the mint law: infinitive = root + ना.',
            'So, पढ़ → पढ़ना (paṛhnā, to read) and दौड़ → दौड़ना (dauṛnā, to run).',
            'Take the habitual engine: root + echo ता (masc 3sg) + aux है.',
            'So, वह पढ़ता है (vo paṛhtā hai, he reads) and वह दौड़ता है (vo dauṛtā hai, he runs).',
            'Hence two roots, two infinitives, two habituals — one machine.',
          ],
          answer: 'पढ़ना / दौड़ना; वह पढ़ता है, वह दौड़ता है — root + ना, then ता echo + है aux.',
        },
        {
          q: 'Negate वह खाती है (vo khātī hai, she eats) and state the law the negation follows.',
          solution: [
            'Identify the echoed verb: खाती — the ती echo reads the feminine subject.',
            'Take the negative law: नहीं slots before the echoed verb.',
            'So, वह नहीं खाती (vo nahīṃ khātī, she does not eat).',
            'Check the echo: खाती stays ती — the gender echo never moves for negation.',
            'Hence one word added, zero endings changed.',
          ],
          answer: 'वह नहीं खाती — नहीं before the echoed verb, the ती echo intact.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Conjugate सोना (sonā, to sleep) for मैं and हम in the present habitual, and name the aux endings used.',
          solution: [
            'Take the root: सो (so) — the infinitive is सो + ना = सोना.',
            'Take the habitual engine: root + echo (सोता m) + aux.',
            'So, मैं सोता हूँ (maiṃ sotā hūṃ, I sleep) — the हूँ aux serves 1sg alone.',
            'So, हम सोते हैं (ham sote haiṃ, we sleep) — the ते plural echo + the हैं aux shared with आप.',
            'Hence the two rows use two of the four endings: हूँ and हैं.',
          ],
          answer: 'मैं सोता हूँ / हम सोते हैं — aux हूँ (1sg) and हैं (1pl) on the सो root.',
          figures: [{ caption: 'The 4-ending machine with the two rungs this solution uses: हूँ and हैं.', svg: hin3ASol1('Solution figure of the four aux ending machine highlighting the huun and hain rungs used for main and ham') }],
        },
        {
          q: 'Build the feminine continuous for माँ (māṁ, mother) with खाना बनाना (to make food), and identify which word carries the echo.',
          solution: [
            'Split the continuous engine: bare root + रहा carrier + aux.',
            'Take the root of बनाना: बना (banā).',
            'Read the subject: माँ is feminine singular — the carrier echoes रही.',
            'So, माँ खाना बना रही है (māṁ khānā banā rahī hai, mother is making food).',
            'Hence the echo rides रही, not the root — the root stays bare in every continuous.',
          ],
          answer: 'माँ खाना बना रही है — the echo lives on रही; बना stays bare.',
          figures: [{ caption: 'The continuous echo census: रहा/रही/रहे by subject class.', svg: hin3ASol2('Solution figure of the continuous echo census with rahaa for masculine, rahii for feminine and rahe for masculine plural subjects') }],
        },
        {
          q: 'Convert the assertion हम खाते हैं (ham khāte haiṃ) into the future, and name the rung the ग lands on.',
          solution: [
            'Take the future engine: stem + the ग promise + the person rung.',
            'Read the person: हम takes the nasal एँ + गे rung.',
            'So, हम खाएँगे (ham khāeṃge, we will eat).',
            'Check the promise: the ग sits inside गे — one ग per rung, never dropped.',
            'Hence the future announces itself exactly as the census pins.',
          ],
          answer: 'हम खाएँगे — the गे rung (nasal एँ + गे) on the खा stem.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A sentence runs बच्चे सो रहे हैं (bacce so rahe haiṃ). Rebuild it (a) negative and (b) future, keeping the subject.',
          solution: [
            'Read the base: the continuous with a masculine plural subject — echo रहे.',
            'Take (a): the negative law slots नहीं before the whole रहा chain.',
            'So, (a) बच्चे नहीं सो रहे हैं (bacce nahīṃ so rahe haiṃ, the children are not sleeping).',
            'Take (b): the future engine replaces the whole chain — stem + ग + person.',
            'So, (b) बच्चे सोएँगे (bacce soeṃge, the children will sleep) — the गे rung.',
            'Hence the same subject rides two engines; only the endings moved.',
          ],
          answer: '(a) बच्चे नहीं सो रहे हैं; (b) बच्चे सोएँगे.',
        },
        {
          q: 'Distinguish in one sentence each: the habitual, the continuous and the presumptive readings of वह खाता है, वह खा रहा है and वह खाता होगा.',
          solution: [
            'Take the habitual: वह खाता है — what happens, as routine or general truth (he eats).',
            'Take the continuous: वह खा रहा है — what is happening right now, in flight (he is eating).',
            'Take the presumptive: वह खाता होगा — what must be happening, read off evidence (he must be eating).',
            'Check the machinery: the first two differ in the रहा carrier; the third bolts होगा onto the habitual.',
            'Hence three readings, one root — the census does the work.',
          ],
          answer: 'routine (खाता है) / in-flight (खा रहा है) / probable (खाता होगा).',
        },
        {
          q: 'Sort the six census engines by drilled-row count, largest first, and give the total.',
          solution: [
            'List the counts: present 6, negative 3, continuous 4, perfect 3, future 8, subjunctive 4.',
            'Sort descending: future 8, present 6, continuous 4, subjunctive 4, negative 3, perfect 3.',
            'Take the sum: 8 + 6 + 4 + 4 + 3 + 3 = 28.',
            'Check against the census wheel: the same 28 rows the figure badges.',
            'Hence the future is the largest engine — 8 of the 28 rows.',
          ],
          answer: '8 (future) > 6 (present) > 4 (continuous) = 4 (subjunctive) > 3 (negative) = 3 (perfect); total 28.',
          figures: [{ caption: 'The future ग ladder — the largest engine in the census.', svg: hin3ASol3('Solution figure of the future ga ladder showing five rungs khaaungaa khaaegaa khaaemge khaaoge khaaemgii each badged with the ga promise marker') }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A dialogue runs: मैं भी जाऊँ? (maiṃ bhī jāūṃ?) — हम चलें? (hum chaleṃ?). Name the mood, explain why the ग is absent, and give the plain-future counterparts.',
          solution: [
            'Read the mood: wishes and proposals — the subjunctive, the humility register.',
            'Take the machinery: the subjunctive drops the ग — the promise marker belongs to assertions.',
            'So, जाऊँ (jāūṃ) and चलें (chaleṃ) are proposals, not predictions.',
            'Take the plain futures: मैं जाऊँगा (I will go) and हम चलेंगे (we will go).',
            'Hence the ग\u2019s presence splits asserting from proposing: same stem, different promise.',
          ],
          answer: 'Subjunctive — ग absent because proposals promise nothing; futures मैं जाऊँगा / हम चलेंगे.',
        },
        {
          q: 'Translate the census into a timeline: place खाता हूँ, खा रहा हूँ, खाया है, खाया था and खाऊँगा on a before-now/now/after-now axis with their engine names.',
          solution: [
            'Take the now-row: खाता हूँ (habitual — what happens at now) and खा रहा हूँ (continuous — in flight at now).',
            'Take the bridge row: खाया है (perfect — finished but standing into now).',
            'Take the before-now row: खाया था (pluperfect — finished before a past reference; the second ने window).',
            'Take the after-now row: खाऊँगा (future — the ग promise after now).',
            'Hence five forms, four positions, one root — the axis is the census.',
          ],
          answer: 'before-now: खाया था; bridge: खाया है; now: खाता हूँ + खा रहा हूँ; after-now: खाऊँगा.',
        },
        {
          q: 'Conjugate दौड़ना for all six persons in the present habitual (masculine column), then mark which two rows share an aux ending.',
          solution: [
            'Take the root दौड़ and stamp the masculine echo दौड़ता/दौड़ते per number.',
            'Row 1: मैं दौड़ता हूँ (हूँ). Row 2: तू दौड़ता है (है). Row 3: वह दौड़ता है (है).',
            'Row 4: हम दौड़ते हैं (हैं). Row 5: तुम दौड़ते हो (हो). Row 6: आप दौड़ते हैं (हैं).',
            'Mark the sharings: है serves rows 2 and 3; हैं serves rows 4 and 6.',
            'Hence 6 persons on 4 endings — the sharing is the design, not a shortcut.',
          ],
          answer: 'दौड़ता हूँ / दौड़ता है / दौड़ता है / दौड़ते हैं / दौड़ते हो / दौड़ते हैं — है (2+3), हैं (4+6).',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Prove from primitives that the negative costs one word and no endings: run खाना through (मैं, तू, हम) positive and negative, and diff the forms.',
          solution: [
            'Build the positives: मैं खाता हूँ, तू खाता है, हम खाते हैं.',
            'Apply the negative law: नहीं slots before the echoed verb; the aux may drop.',
            'So: मैं नहीं खाता, तू नहीं खाता, हम नहीं खाते.',
            'Diff the columns: the echo (ता/ता/ते) and the aux choice are identical; the only addition is नहीं.',
            'Hence the negative is a slotting operation, not a re-conjugation.',
          ],
          answer: 'Positive vs negative differ by exactly one word (नहीं); every echo and aux unchanged.',
        },
        {
          q: 'A learner writes मैं कल उसके साथ खा रहा हूँ for "I am eating with him tomorrow". Diagnose the TAM error and give the correct form with its engine.',
          solution: [
            'Read the learner\u2019s chain: the continuous — whose रहा carrier pins the action to NOW.',
            'Diagnose: English uses the -ing for tomorrow-arrangements, but Hindi\u2019s रहा cannot reach tomorrow.',
            'Take the correct engine: the plain future for arrangements.',
            'So, मैं कल उसके साथ खाऊँगा (maiṃ kal uske sāth khāūṃgā).',
            'Hence the repair is one engine swap: continuous → future, the ग promise restored.',
          ],
          answer: 'मैं कल उसके साथ खाऊँगा — the रहा chain cannot carry tomorrow; the future engine takes over.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Audit a paragraph: वह स्कूल जाता है। वह क्रिकेट खेल रहा है। वह कल दिल्ली जाएगा। Name each sentence\u2019s engine and its echo carrier.',
          solution: [
            'Sentence 1: जाता है — the habitual; the echo rides जाता (-ता masculine).',
            'Sentence 2: खेल रहा है — the continuous; the echo rides the carrier रहा (root खेल bare).',
            'Sentence 3: जाएगा — the future; the promise rides गा (the ग never drops).',
            'Check the pattern: three engines, three echo sites — verb-word, carrier, or ग.',
            'Hence the audit confirms the census: every Hindi sentence resolves to one engine plus one echo site.',
          ],
          answer: '1 habitual (echo on जाता), 2 continuous (echo on रहा), 3 future (echo on गा).',
        },
        {
          q: 'Derive the full future ladder of सोना (sonā) for the eight census forms, and mark the rung where the -ो- fossil does NOT apply.',
          solution: [
            'Take the root सो and the future engine: stem + connector + ग + rung.',
            'Build: मैं सोऊँगा / मैं सोऊँगी (1sg), तू सोएगा, वह सोएगा (3sg), हम सोएँगे, तुम सोओगे (the -ो- rung), आप सोएँगे, वे सोएँगी.',
            'Mark the rungs: only तुम carries the fossil -ो- (सोओगे); every other rung takes -ए- or the nasal एँ.',
            'Check the ग: present in all eight — the promise never drops.',
            'Hence the ladder mirrors खाना\u2019s exactly: one engine, stamped on a new root.',
          ],
          answer: 'सोऊँगा/सोऊँगी/सोएगा/सोएगा/सोएँगे/सोओगे/सोएँगे/सोएँगी — the fossil -ो- lives only on the तुम rung (सोओगे).',
          figures: [{ caption: 'The ग ladder stamped on a second root — the engine, not the verb, does the work.', svg: hin3ASol1('Solution figure of the four aux ending machine reused as the future ladder template showing the engine stamps onto a new root') }],
        },
      ] },
    ] },
  ],
}

export const lessonHin302: Lesson = {
  id: 'hin-transitive-ne-rule',
  number: '3.2',
  title: 'The Transitive-ne Rule',
  concepts: [
    'the 3 ne-windows: simple past, perfect, pluperfect',
    'the agreement redirect: the verb echoes the OBJECT',
    'the intransitive exemption: no ने ever',
    'the verb-class census: 8 transitive + 6 intransitive',
    'the labile pair पकना/पकाना and the -ā transitiviser',
    'the ko-default: the marked object frees the verb',
    'the 8 ne-pronoun forms',
  ],
  objectives: [
    'Decide in two gates whether a sentence takes ने.',
    'Redirect the verb\u2019s echo to the object across all four number-gender cells.',
    'Split any verb into the transitive or intransitive class, and name the labile pair.',
    'Pick the 3mp default when the object carries को, and recite the 8 ne-pronoun forms.',
  ],
  prerequisites: ['hin-tam-census'],
  sources: ['hin-ch03-ground'],
  blocks: [
    { kind: 'heading', text: 'The Ergative Surprise' },
    { kind: 'para', text: 'Lesson 3.1\u2019s perfect rows wore a small word on the subject — ने — and promised this lesson would price it. Here is the promise kept. Hindi does something most big languages do not: in the three perfective windows, the sentence\u2019s GRAMMAR reorganises. The doer stops behaving like a normal subject — it takes the postposition ने (ne), and the verb stops listening to it. Instead the verb turns and echoes the OBJECT: लड़के ने रोटी खाई (laṛke ne roṭī khāī, the boy ate the bread) — the verb खाई is feminine, not because the boy is feminine, but because the BREAD is. Linguists call this the ergative alignment, and Hindi runs it with such regularity that once the two gates are learned, the system is entirely mechanical. The surprise is real — every learner feels it — but the machine behind it is the same echo discipline chapter 2 and lesson 3.1 already taught you to read.' },
    { kind: 'callout', tone: 'definition', title: 'The ergative (ने) construction — the formal definition', text: 'In the three perfective windows (the simple past, the perfect and the pluperfect), a TRANSITIVE verb\u2019s agent is marked with the postposition ने, and the verb agrees with the direct OBJECT — its gender and number — rather than with the agent. The agent\u2019s own gender becomes grammatically invisible in those windows: मैंने (maiṃne, I — masculine speaker — having done) and मैंने carry no ता/ती echo at all. The construction is called ergative because the marked agent (the ergative) stands apart from the unmarked subject of every intransitive sentence, which keeps its ordinary agreement. The rule is closed: no ने outside the three windows, no ने with an intransitive, no verb echo of a ने-marked agent.' },
    { kind: 'para', text: 'Read the classic sentence slowly and watch the machinery. लड़के ने रोटी खाई (laṛke ne roṭī khāī). The subject लड़का (laṛkā, boy) has morphed to लड़के — the oblique form you drilled in chapter 2, because postpositions force the oblique — and carries ने. The verb खाना (to eat) has shed its infinitive and worn the perfective participle खाई — feminine singular, the gender of रोटी (roṭī, bread). The boy\u2019s masculinity appears NOWHERE in the verb. Swap the object for an apple — लड़के ने सेब खाया (laṛke ne seb khāyā) — and the verb turns masculine, because सेब (seb) is masculine. The boy did not change; the grammar did. This is the single most examined fact of Hindi grammar, and this lesson pins every cell of it.' },
    { kind: 'para', text: 'The redirect\u2019s pronoun side shows the loyalty flip at its starkest. \u092e\u0948\u0902\u0928\u0947 \u0930\u094b\u091f\u0940 \u0916\u093e\u0908 (mai\u1e43ne ro\u1e6d\u012b kh\u0101\u012b, I ate the bread) \u2014 the speaker\u2019s own gender (male or female) leaves no trace on the verb; the bread\u2019s gender owns it completely. Compare the unmarked frame \u092e\u0948\u0902 \u0930\u094b\u091f\u0940 \u0916\u093e\u0924\u093e \u0939\u0942\u0901 (I eat bread), where the verb\u2019s \u0916\u093e\u0924\u093e reads the SPEAKER. Same person, same verb root, opposite echo owners \u2014 and the switch is entirely the \u0928\u0947\u2019s doing. This is the cleanest possible demonstration that the ergative is about grammar, not about sex or animacy: the moment \u0928\u0947 lands, the agent\u2019s echo vote is revoked and the object votes instead. Boards love this frame because it separates learners who memorised \u201cne means past\u201d from learners who understood the redirect.' },

    { kind: 'heading', text: 'The Two Gates' },
    { kind: 'para', text: 'Whether ने appears is settled by two questions, asked in order. Gate 1: is the verb TRANSITIVE — does it act on an object? The census of this lesson names 8 drilled transitives (खाना to eat, पीना to drink, पढ़ना to read, लिखना to write, देखना to see, करना to do, बनाना to make, तोड़ना to break) and 6 drilled intransitives (सोना to sleep, जाना to go, आना to come, हँसना to laugh, बैठना to sit, दौड़ना to run). Intransitives fail gate 1 instantly and permanently: लड़का सोया (laṛkā soyā, the boy slept), लड़की गई (laṛkī gaī, the girl went), वे हँसे (ve hase, they laughed), घोड़ा दौड़ा (ghoṛā dauṛā, the horse ran) — no ने, ever, and the verb echoes the SUBJECT as usual (सोया masculine because the boy is; गई feminine because the girl is). Gate 2: is the aspect PERFECTIVE — one of the three windows (simple past, perfect, pluperfect)? An imperfective or continuous sentence fails gate 2 even with a transitive verb: लड़का रोटी खाता है (the boy eats bread — habitual, no ने, verb echoes the boy) and लड़का रोटी खा रहा है (the boy is eating bread — continuous, no ने). Pass both gates and ने lands on the agent.' },
    { kind: 'figure', caption: 'The ne decision tree: gate 1 asks transitive or not; gate 2 asks perfective or not; the agent then wears ने and the verb bends to the object.', svg: hin3BFig1('The ne decision tree with three gates: transitivity, perfective aspect and the agent marker, from khaana to sopa with the eight transitive and six intransitive census verbs') },
    { kind: 'figure', caption: 'The three ne-windows lit against the two shut aspects: simple past, perfect and pluperfect carry ने; the habitual and the continuous never do.', svg: hin3BFig2('The three ne windows timeline: simple past, perfect and pluperfect lit with ne living, against the imperfective and continuous windows shut with no ne') },
    { kind: 'heading', text: 'The Agreement Redirect: Four Cells' },
    { kind: 'para', text: 'Once ने lands, the verb\u2019s loyalty flips. The perfective participle carries the same four-way echo chapter 2 taught on adjectives — but now it points at the object. The census runs the grid on one agent (लड़के ने, the boy having done) and four objects: रोटी खाई (roṭī khāī — feminine singular object, feminine singular verb); सेब खाया (seb khāyā — masculine singular object, masculine singular verb); रोटियाँ खाईं (roṭiyāṁ khāīṃ — feminine plural object, feminine plural verb, the nasal ईं); सेब खाए (seb khāe — masculine plural object, masculine plural verb). Four cells, four forms, zero exceptions. And the flip is total: the agent could be a room full of boys and the verb would still be खाई if the bread is one feminine piece. The listener hears the object through the verb — the ergative sentence is an object-announcing machine.' },
    { kind: 'para', text: 'The redirect\u2019s most quoted demonstration is the double-agreement surprise: लड़के ने रोटी खाई (the boy ate the bread) versus लड़की ने रोटी खाई (the GIRL ate the bread). The verbs are identical — both खाई — because the object never changed. Only the ने marker changes: लड़के ने (the boy) against लड़की ने (the girl; a feminine subject takes ने directly, no oblique needed since लड़की already ends consonant-side). Now flip the object instead: लड़के ने सेब खाया — the verb turns masculine. Two levers, two readings: ने marks WHO did it, the echo says WHAT got done. Boards exploit both levers in the same question, and the figure lays the four cells out with the echo-arrow bends.' },
    { kind: 'para', text: 'Plural agents stress-test the redirect and show its indifference to number. लड़कों ने रोटी खाई (laṛkoṃ ne roṭī khāī, the boys ate the bread) — the plural agent wears ने after the oblique plural लड़कों, and the verb stays singular feminine खाई because ONE bread was eaten. Compare लड़कों ने रोटियाँ खाईं — many boys, many breads, and now the verb is feminine plural. The redirect tracks the OBJECT’S number, never the agent’s: a thousand agents and one bread is still खाई. The mixed-gender agent group runs the same law: लड़के और लड़की ने खेल देखा (the boy and the girl saw the match) — one ने after the whole compound subject, the verb masculine because the match is. Learners who expect agreement with the nearest agent lose the mark here; the object’s census is the only census the verb reads.' },
    { kind: 'figure', caption: 'The agreement redirect diagram: the ने arrow points at the agent, but the verb\u2019s echo-arrow bends to the object — all four gender-number cells shown on one agent.', svg: hin3BFig3('The agreement redirect diagram with four rows: rotii khaaii, seb khaayaa, rotiyaan khaaiin and seb khaae showing the verb bending to each object class') },
    { kind: 'table', caption: 'The agreement redirect census: 4 cells on one agent, the verb reading the object in every one.', head: ['object', 'object class', 'sentence', 'verb form'], rows: [
      ['रोटी (roṭī)', 'feminine singular', 'लड़के ने रोटी खाई', 'खाई — f echo'],
      ['सेब (seb)', 'masculine singular', 'लड़के ने सेब खाया', 'खाया — m echo'],
      ['रोटियाँ (roṭiyāṁ)', 'feminine plural', 'लड़के ने रोटियाँ खाईं', 'खाईं — f.pl echo'],
      ['सेब (seb, plural sense)', 'masculine plural', 'लड़के ने सेब खाए', 'खाए — m.pl echo'],
    ] },
    { kind: 'heading', text: 'The Verb-Class Census' },
    { kind: 'para', text: 'Gate 1 needs a verb-class reflex, and reflexes come from censuses. The transitive side holds 8 drill verbs: खाना (eat), पीना (drink), पढ़ना (read), लिखना (write), देखना (see), करना (do), बनाना (make) and तोड़ना (break) — every one of them acts on an object, every one of them can open a ने window. The intransitive side holds 6: सोना (sleep), जाना (go), आना (come), हँसना (laugh), बैठना (sit) and दौड़ना (run) — actions that live in the doer and spill onto nothing. Drill the split until it is a reflex: hear पीना and think ने-possible; hear गिरना (fall) and think ने-impossible. One honest wrinkle completes the census: the labile pair पकना (paknā, to cook — of the food itself) and पकाना (pakānā, to cook — of the cook) — the same root with the -ā transitiviser bolted on. खाना पक गया (the food got cooked — intransitive, no ने) versus उसने खाना पकाया (he cooked the food — transitive, ने on the cook). The -ā suffix is Hindi\u2019s standing transitiviser, and meeting it here explains a hundred verb pairs at once.' },
    { kind: 'callout', tone: 'warn', title: 'The reflexive trap: हँसना and its false friends', text: 'The two most reliable intransitive errors in exam scripts: treating हँसना (hasnā, to laugh) as transitive because laughter "acts on" a joke, and treating जाना (jānā, to go) as transitive because you go TO somewhere. The test is grammatical, not semantic: हँसना takes no object (हम हँसे — we laughed; never हमने हँसा in the standard register), and जाना\u2019s destination rides a postposition (बाज़ार को/में), which makes it an oblique companion, not a direct object. The same defence covers सोना, बैठना and दौड़ना. When in doubt, run the frame test: can you ask the verb WHAT was acted upon? If the answer needs a postposition to phrase, the verb is intransitive and the ने windows stay shut.' },
    { kind: 'heading', text: 'The ko-Default' },
    { kind: 'para', text: 'One refinement completes the redirect, and it is the refinement boards test hardest. When the object is SPECIFIC and HUMAN (or specific enough to matter), Hindi marks it with को (ko) — the accusative postposition chapter 2 introduced — and the verb, freed from echoing, falls back to its default: the bare masculine singular. माँ ने बच्चे को सुलाया (māṁ ne bacce ko sulāyā, the mother put the child to sleep) — the verb सुलाया is masculine singular regardless of the child\u2019s gender. लड़के ने लड़की को देखा (laṛke ne laṛkī ko dekhā, the boy saw the girl) — देखा is masculine singular although the girl is feminine; compare the unmarked लड़के ने लड़की देखी (the boy saw a girl — the girl is a class member, the verb echoes her). The 3rd drilled line runs it on a pronoun: उन्होंने हमें बुलाया (unhonne hameṃ bulāyā, they called us) — हमें is the marked form of हम, and बुलाया stays default. The principle: marked object, silent echo; unmarked object, live echo.' },
    { kind: 'para', text: 'The pronoun objects make the override a daily reflex, because their को-forms are fused and frequent. मुझे (mujhe, me), हमें (hameṃ, us), तुम्हें (tumheṃ, you-all), उसे (use, him-her), इन्हें (inheṃ, these) — the dative-accusative forms chapter 2’s grid pinned. Every one of them, as an object in a ne-window, triggers the default: उसने मुझे देखा (usne mujhe dekhā, he saw me — देखा default, deaf to the fact that I am the object); उसने हमें बुलाया (he called us); मैंने उसे पढ़ा (maiṃne use paṛhā, I read it-him). The contrast with the unmarked pronoun object is rarer but real — the demonstrative objects can appear bare in the neuter-generic sense — but the drilled habit is simple: fused को-form in sight, verb in the default. The exercise set drills this until the eye catches मुझे/हमें/उसे the way it catches ने itself.' },
    { kind: 'para', text: 'Why does the language run a default at all? Because को already says the object is specific and individuated — the listener has the person pinned — so the echo would be redundant information, and Hindi drops redundancies when the listener is already served. The default is the verb\u2019s dictionary-citation form for the perfective: the bare masculine singular. This is also the form Hindi quotes verbs in when telling stories about doing: पढ़ा, लिखा, देखा, किया (from करना\u2019s irregular perfective किया). The ko-default therefore doubles as the story-teller\u2019s resting form — one more reason the boards drill it: a marked object with an echoing verb is a mechanical error, and spotting it is a guaranteed mark.' },
    { kind: 'figure', caption: 'The ko-default board: three drilled lines where the marked object (को/हमें) frees the verb into the bare 3sg masculine default.', svg: hin3BFig4('The ko default board with three rows: maa ne bacce ko sulaayaa, larke ne larkee ko dekhaa and unhonne hameN bulaayaa showing the bare masculine singular default verbs') },
    { kind: 'heading', text: 'The ne-Pronouns' },
    { kind: 'para', text: 'The agents of ने sentences wear the ergative pronoun forms — chapter 2\u2019s grid, column 3, now doing its main job. The census runs all 8: मैंने (maiṃne, I), हमने (hamne, we), तूने (tūne, you-intimate), तुमने (tumne, you-familiar), इसने (isne, this-one), उसने (usne, that-one), इन्होंने (inhonne, these) and उन्होंने (unhonne, those). The plural ergatives spell themselves out — इन्होंने and उन्होंने are long words, and learners who shortcut them to इन्होने lose the mark; the nasal हों carries the plural. The noun agents follow the oblique-plus-ने pattern: लड़का → लड़के ने, आदमी → आदमी ने (no change — the oblique of a consonant-final noun is itself), माता → माता ने. The ergative pronouns are worth reciting as a chant, because they appear in every past-tense conversation: मैंने खाया (I ate), तुमने लिखा (you wrote), उसने देखा (he saw). Eight forms, one job, forever.' },
    { kind: 'para', text: 'The noun agents’ oblique choreography deserves its own recitation, because postpositions always force the oblique — and ने is a postposition. The masculine -ā nouns flip: लड़का becomes लड़के ने, कमरा would become कमरे ने (if a room ever did anything). Consonant-final nouns do not change: आदमी ने (the man did), दोस्त ने (the friend did) — the oblique of a consonant-final noun is the noun itself, as chapter 2 pinned. Feminine nouns do not change either: बहन ने (the sister did), माता ने, सरकार ने. So the only morphological event the ने phrase ever triggers is the masculine -ā → -e flip, one rule, already yours from the postposition table. The learner’s checklist therefore collapses to: mint the ergative pronoun or flip the -ā, stamp ने, and let the verb answer to the object. Three moves, the whole agent side of the ergative.' },
    { kind: 'para', text: 'One more recitation completes the reflex set: the interrogative and demonstrative agents. \u0915\u093f\u0938\u0928\u0947 (kisne, who \u2014 ergative) opens the past-tense question: \u0915\u093f\u0938\u0928\u0947 \u0926\u0930\u0935\u093e\u091c\u093c\u093e \u0916\u094b\u0932\u093e? (kisne darv\u0101z\u0101 khol\u0101, who opened the door?) \u2014 the mint is mechanical, interrogative + \u0928\u0947. \u0907\u0938\u0928\u0947 \u0915\u094d\u092f\u093e \u0915\u093f\u092f\u093e? (isne ky\u0101 kiy\u0101, what did this-one do?) pairs the ergative with \u0915\u093f\u092f\u093e, the irregular perfective of \u0915\u0930\u0928\u093e, and that two-word exchange \u2014 \u0915\u093f\u0938\u0928\u0947? \u2014 \u092e\u0948\u0902\u0928\u0947! (who did? \u2014 I did!) \u2014 is the most common past-tense mini-dialogue in the language. Drill the pair until the ergative reflex fires on questions too: the \u0928\u0947 windows do not care whether the sentence asserts, asks or denies; transitive + perfective + agent = \u0928\u0947, and the verb still answers only to its object.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The ने rule is the CBSE Hindi Course A/B grammar section\u2019s favourite discriminator: the शुद्ध वाक्य (correct the sentence) items present sentences with ने on an intransitive (लड़का ने सोया — wrong, the correction drops the ने) or an echoing verb on a marked object (लड़के ने लड़की को देखी — wrong, the correction restores the default देखा), and the कर्तृवाचक ने item is a standing class. CUET(UG)\u2019s Hindi section runs the same rule from the reading side, and the UPSC compulsory Hindi paper\u2019s प्रयोग items ask for sentences with ने used correctly — the four-cell redirect plus the ko-default is the full answer grid. Lesson 3.1\u2019s perfect rows previewed this rule; the boards test it here at full depth. Master the two gates and the four cells, and these items stop being traps and become free marks.' },
    { kind: 'para', text: 'Negation inside the ne-windows completes the picture, and it is pleasingly regular: lesson 3.1\u2019s slot law holds, with \u0928\u0939\u0940\u0902 sliding after the \u0928\u0947 phrase. \u0932\u0921\u093c\u0915\u0947 \u0928\u0947 \u0928\u0939\u0940\u0902 \u0916\u093e\u092f\u093e (la\u1e5bke ne nah\u012b\u1e43 kh\u0101y\u0101, the boy did not eat) \u2014 \u0928\u0947 stays on the agent, \u0928\u0939\u0940\u0902 sits before the perfective verb, and the echo still reads the object: \u0932\u0921\u093c\u0915\u0947 \u0928\u0947 \u0930\u094b\u091f\u0940 \u0928\u0939\u0940\u0902 \u0916\u093e\u0908 (the boy did not eat the bread \u2014 \u0916\u093e\u0908 feminine, the bread\u2019s). The redirect survives negation untouched, which is why drilled pairs like \u0916\u093e\u092f\u093e / \u0928\u0939\u0940\u0902 \u0916\u093e\u092f\u093e make such clean exam items: the only mover is \u0928\u0939\u0940\u0902. The pluperfect negative stacks the same way \u2014 \u0928\u0947 + \u0928\u0939\u0940\u0902 + participle + \u0925\u093e \u2014 and the perfect negative puts \u0928\u0939\u0940\u0902 before the aux (\u0928\u0939\u0940\u0902 \u0916\u093e\u092f\u093e \u0939\u0948). One slot law, three windows, zero new machinery.' },
    { kind: 'callout', tone: 'insight', title: 'Why an ergative at all?', text: 'Hindi\u2019s ergative looks eccentric from English, but it solves a real information problem elegantly. In a normal nominative language, the subject is the verb\u2019s echo-bearer, and the object is silent. Hindi\u2019s perfective windows invert this: the ने marker says "this is the doer" — freeing the verb to broadcast the object\u2019s identity. In a language where the verb agrees with whatever it agrees with, the ergative arrangement actually doubles the sentence\u2019s information: you learn WHO (the ने phrase) and WHAT (the echo) independently. Listen to a fluent speaker narrate the past — लड़के ने रोटी खाई, बहन ने पत्र लिखा, पिता ने दरवाज़ा खोला — and hear the rhythm: doer, ने, object-echo. The alignment that feels alien in a grammar table is a storytelling instrument in use.' },
    { kind: 'para', text: 'A reading strategy closes the lesson. When a past-tense sentence arrives, run the audit in order: spot the \u0928\u0947 (if any) \u2014 its presence tells you the aspect is perfective and the verb is transitive before you even read the verb; find the verb\u2019s ending \u2014 it names the object\u2019s class (\u0916\u093e\u0908 f.sg, \u0916\u093e\u092f\u093e m.sg, \u0916\u093e\u0908\u0902 f.pl, \u0916\u093e\u090f m.pl, or the bare default); and only then ask who did it, from the \u0928\u0947 phrase. Fluent readers do this in reverse order of the English habit \u2014 object first, agent second \u2014 and the habit transfers: comprehension of past-tense Hindi prose is largely the speed of this audit. News Hindi runs ne-sentences in nearly every paragraph (\u201cthe minister announced\u2026\u201d, \u201cthe court rejected\u2026\u201d, \u201cthe team won\u2026\u201d), so the audit is not an academic exercise; it is the daily reading motion of the language.' },
    { kind: 'para', text: 'The pluperfect window deserves its own beat, because it is the window boards save for the last item. The aux \u0925\u093e (th\u0101) pushes the perfective one step further back \u2014 \u0932\u0921\u093c\u0915\u0947 \u0928\u0947 \u0930\u094b\u091f\u0940 \u0916\u093e\u0908 \u0925\u0940 (la\u1e5bke ne ro\u1e6d\u012b kh\u0101\u012b th\u012b, the boy HAD eaten the bread) \u2014 the past-before-a-past, and \u0928\u094e lives there exactly as in the simple past. The choreography: two past events, the earlier one wears \u0925\u093e. \u091c\u092c \u092e\u0948\u0902 \u092a\u0939\u0941\u0901\u0901\u091a\u093e, \u0932\u0921\u093c\u0915\u0947 \u0928\u0947 \u0916\u093e\u0928\u093e \u0916\u093e \u0932\u093f\u092f\u093e \u0925\u093e (when I arrived, the boy had already eaten) \u2014 the \u0932\u093f\u092f\u093e \u0925\u093e marks the eating as the earlier event. Note also that \u0925\u093e itself echoes the object (\u0916\u093e\u0908 \u0925\u0940, \u0916\u093e\u092f\u093e \u0925\u093e), the redirect running through the whole compound. And for compound agents \u2014 \u0932\u0921\u093c\u0915\u093e \u0914\u0930 \u0932\u0921\u093c\u0915\u0940 \u0928\u0947 (the boy and the girl, having done) \u2014 the mixed group takes \u0928\u0947 once, after the full phrase, and the verb obeys the object as always. The window system, the redirect and the override all survive compound subjects without modification.' },

    { kind: 'callout', tone: 'historical', title: 'The burden of the old participle', text: 'The ergative did not arrive by accident — it is the fossil of a grammaticalisation every Indo-Aryanist can date. The perfective forms of the modern language descend from old past PARTICIPLES agreeing like adjectives: "the bread, eaten by the boy" — literally. In that old construction the bread was the grammatical subject of a passive-style participle, which is why the participle agreed with it, and the real doer stood in an oblique agent phrase (the ancestor of the ने phrase). Over the middle period the construction hardened: the agent phrase became compulsory with transitives, the participle stayed loyal to its old subject — now the object — and the modern ergative was born. TheRedirect\u2019s mystery dissolves in that history: the verb never "stopped" echoing the subject; it never started, because the object IS the old subject. Grammars are institutions — they remember jobs their words once did.' },
    { kind: 'formula', name: 'The ne law, compressed', latex: '\\text{ne} \\iff \\text{transitive} \\wedge \\text{perfective} \\wedge \\text{agent}, \\quad \\mathrm{verb} \\to \\mathrm{echo}(\\text{object})', note: 'pass both gates and the agent wears ने; the verb then echoes the object — except when the object carries को, in which case the verb falls to the bare 3sg masculine default. Intransitives never pass gate 1, so their verbs keep echoing their subjects in every aspect.' },
    { kind: 'derivation', title: 'The redirect census: 4 cells on one agent', statement: 'Derive the four agreement-redirect cells from one agent (लड़के ने) and the four object classes, and verify the verb forms.', steps: [
      { label: 'Fix the agent', explanation: 'लड़का (m.sg) in a ne-window becomes लड़के ने — the oblique + ने. The agent\u2019s gender now sits outside the verb.' },
      { label: 'Cell 1 — f.sg object', explanation: 'रोटी (f.sg) unmarked → the verb takes the feminine singular perfective: खाई.' },
      { label: 'Cell 2 — m.sg object', explanation: 'सेब (m.sg) unmarked → the verb takes the masculine singular perfective: खाया.' },
      { label: 'Cell 3 — f.pl object', explanation: 'रोटियाँ (f.pl) unmarked → the verb takes the feminine plural perfective: खाईं (the nasal ईं marks the plural).' },
      { label: 'Cell 4 — m.pl object', explanation: 'सेब read as plural → the verb takes the masculine plural perfective: खाए.' },
      { label: 'The ko-override', explanation: 'mark any object with को (or its pronoun form हमें) and the echo goes silent: the verb defaults to the bare masculine singular — सुलाया, देखा, बुलाया.' },
      { label: 'Verify the total', explanation: '4 echo cells + 1 default override = the 5 verdicts this lesson drills on one agent; the census is closed.' },
    ], result: '4 redirect cells (खाई/खाया/खाईं/खाए) + the ko-default — the verb reads the object, and only an unmarked one.' },
    { kind: 'example', title: 'Run the two gates on four sentences', steps: [
      'Sentence 1: लड़की गई (laṛkī gaī) — gate 1: जाना is intransitive → FAIL, no ने; the verb echoes the subject (गई, feminine).',
      'Sentence 2: लड़का रोटी खाता है — gate 1 passes (खाना transitive), gate 2 fails (habitual) → no ने; the verb echoes the subject (खाता).',
      'Sentence 3: लड़के ने रोटी खाई — gate 1 passes, gate 2 passes (simple past) → ने lands; the verb echoes the object (खाई).',
      'Sentence 4: माँ ने बच्चे को सुलाया — both gates pass, but the object carries को → the default: सुलाया, bare masculine singular.',
      'Hence four sentences, four verdicts, two gates and one override — the whole rule in one pass.',
    ], answer: 'no-ने / no-ने / ने + खाई / ने + default सुलाया — the gates decide, the object commands, the override frees.' },
    { kind: 'heading', text: 'The Terms of the Redirect' },
    { kind: 'terms', items: [
      { term: 'कर्तृवाचक ने (kartṛvācak ne)', def: 'the ergative agent marker — the postposition that flags the doer of a transitive perfective. The name literally means "subject-denoting": in the perfective windows, the ने phrase is the sentence\u2019s true agent seat.' },
      { term: 'the 3 ne-windows', def: 'simple past (खाया), perfect (खाया है), pluperfect (खाया था) — the only aspects where ने lives; the habitual and continuous windows stay shut.' },
      { term: 'the agreement redirect', def: 'the verb\u2019s echo loyalty flipping from subject to object in ne-windows: the perfective participle reads the object\u2019s gender and number in 4 cells.' },
      { term: 'transitive / intransitive', def: 'the gate-1 split: 8 drill transitives (खाना पीना पढ़ना लिखना देखना करना बनाना तोड़ना) vs 6 drill intransitives (सोना जाना आना हँसना बैठना दौड़ना).' },
      { term: 'पकना/पकाना', def: 'the labile pair — the intransitive "get cooked" and its -ā-transitivised partner "to cook (something)"; the suffix that mints transitives from intransitives.' },
      { term: 'को (ko) default', def: 'the marked-object override: a specific object carrying को (or हमें/उसे) frees the verb to the bare masculine singular — सुलाया, देखा, बुलाया.' },
      { term: 'इन्होंने / उन्होंने', def: 'the plural ergative pronouns — the long spellings the boards check; the nasal हों carries the plural through.' },
      { term: 'किया (kiyā)', def: 'the irregular perfective of करना (to do) — the story-teller\u2019s workhorse: उसने किया, he did it. It follows the ko-default like every other transitive.' },
    ] },
    { kind: 'quiz', title: 'The ne-Rule Check', items: [
      {
        q: 'लड़के ने रोटी खाई (laṛke ne roṭī khāī) — why is the verb feminine?',
        options: ['because the speaker is feminine', 'because the object रोटी is feminine — the verb echoes the object in ne-windows', 'because खाना is a feminine verb', 'because plural agents take feminine verbs', 'because past tenses are always feminine in Hindi'],
        answer: 1,
        explain: 'In the ne-windows the verb\u2019s echo flips to the OBJECT: रोटी is feminine singular, so the perfective participle is खाई. The agent\u2019s gender (the boy\u2019s) is grammatically silent — swap him for a girl and the verb stays खाई. Nothing about खाना itself or the speaker carries gender here; the redirect is the whole story.',
      },
      {
        q: 'Which sentence is CORRECT as written?',
        options: ['लड़का ने सोया', 'लड़के ने रोटी खाता है', 'लड़के ने लड़की को देखी', 'लड़का ने गया', 'लड़की गई'],
        answer: 4,
        explain: 'लड़की गई is the textbook intransitive: जाना never takes ने, and the verb echoes the subject (गई, feminine). The others break the law in the four classic ways — ने on an intransitive (लड़का ने सोया, लड़का ने गया), ने in a non-perfective window (खाता है), and an echo on a marked object (को देखी should default to देखा).',
      },
      {
        q: 'उन्होंने हमें बुलाया — what does बुलाया demonstrate?',
        options: ['the verb echoing the object हमें', 'the verb echoing the plural agents', 'an error — the verb should be बुलाईं', 'the ko-default: a marked object frees the verb to the bare masculine singular', 'the future tense of बुलाना'],
        answer: 3,
        explain: 'हमें is the marked (को-type) form of हम, so the verb goes to its default — the bare masculine singular बुलाया — deaf to both the object\u2019s number and the agents\u2019. Echoing हमें (बुलाए) would be the mechanical error the boards test; the default is the law.',
      },
      {
        q: 'खाना पक गया (khānā pak gayā) versus उसने खाना पकाया (usne khānā pakāyā) — what does the pair show?',
        options: ['the labile pair: the intransitive पकना takes no ने, the -ā-transitivised पकाना takes ने', 'an irregular verb with two pasts', 'that गया can replace ने', 'that food words block the ergative', 'the pluperfect and the perfect of one verb'],
        answer: 0,
        explain: 'This is the labile pair: पकना (the food cooks — intransitive, no ने, verb runs on the subject) against पकाना (someone cooks the food — transitive, ने on the cook). The -ā suffix is Hindi\u2019s standing transitiviser, and the pair shows both gates in one example: same root, different class, different ने verdict.',
      },
      {
        q: 'Which is the correct 3pl-far ergative pronoun?',
        options: ['इन्होने', 'उन्होंने', 'वे ने', 'उनके ने', 'उनसे'],
        answer: 1,
        explain: 'उन्होंने (unhon ne) is the 3pl-far ergative — the long spelling with the nasal हों; its near partner is इन्होंने. The shortcuts (उनके ने, वे ने) are not attested forms, and उनसे is the instrumental/se-mark postposition, not the agent marker.',
      },
    ] },
    { kind: 'exercises', title: 'The Gates and the Redirect', sets: [
      { level: 'L1', questions: [
        {
          q: 'Sort देखना and सोना into their verb classes, and give the simple-past 3sg form of each without ने.',
          solution: [
            'Run gate 1 on देखना: it acts on an object (see WHAT) — transitive.',
            'Run gate 1 on सोना: nothing is acted upon — intransitive.',
            'Take the 3sg past without ने: for the intransitive, वह सोया (m) / वह सोई (f) — the verb echoes the subject.',
            'For the transitive without ने, the plain frame is awkward in the standard register; the transitive past NEEDS its agent marked, which is why the ने frame exists.',
            'Hence देखना is ने-possible, सोना ने-impossible — two classes, two verdicts.',
          ],
          answer: 'देखना transitive (ने-possible); सोना intransitive — वह सोया/सोई, no ने ever.',
        },
        {
          q: 'Give the ergative pronoun forms of मैं and तुम, and use each in one perfective sentence.',
          solution: [
            'Take the ergative mint: pronoun + ने.',
            'So, मैं → मैंने (maiṃne) and तुम → तुमने (tumne).',
            'Build sentence 1: मैंने पत्र लिखा (maiṃne patra likhā, I wrote a letter) — लिखा echoes the masculine पत्र.',
            'Build sentence 2: तुमने रोटी खाई (tumne roṭī khāī, you ate the bread) — खाई echoes the feminine रोटी.',
            'Hence two pronouns minted, two sentences built, both echoes landing on objects.',
          ],
          answer: 'मैंने / तुमने; मैंने पत्र लिखा, तुमने रोटी खाई.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Fill the redirect cell: लड़के ने रोटियाँ ____ (the boy ate the breads). Give the verb form and name the cell.',
          solution: [
            'Read the object: रोटियाँ — feminine plural.',
            'Take the redirect: the perfective participle echoes the object\u2019s class.',
            'So, the verb is खाईं — the feminine plural with the nasal ईं.',
            'Check the agent: लड़के ने is masculine, and the verb ignored him entirely.',
            'Hence the cell is f.pl, and the form is खाईं.',
          ],
          answer: 'लड़के ने रोटियाँ खाईं — the f.pl echo cell.',
          figures: [{ caption: 'The 4-cell redirect grid with the f.pl cell lit.', svg: hin3BSol2('Solution figure of the four cell agreement redirect grid highlighting the feminine plural cell rotiyaan khaaiin') }],
        },
        {
          q: 'Correct the error: लड़का ने सोया (laṛkā ne soyā). Name the broken gate and give the standard sentence.',
          solution: [
            'Run the gates: सोना is intransitive — gate 1 fails.',
            'Diagnose: ने can never attach to an intransitive\u2019s agent.',
            'So, drop the ने: लड़का सोया (laṛkā soyā, the boy slept).',
            'Check the echo: सोया is masculine — the verb now echoes the subject, as intransitives always do.',
            'Hence the repair is one deletion, and the echo returns to its default loyalty.',
          ],
          answer: 'लड़का सोया — ने deleted; gate 1 never lets an intransitive through.',
        },
        {
          q: 'Convert to the perfect window: लड़के ने सेब खाया → "the boy HAS eaten the apple".',
          solution: [
            'Take the window map: the perfect = the perfective participle + the present aux of होना.',
            'So, लड़के ने सेब खाया है (laṛke ne seb khāyā hai).',
            'Check the echo: खाया still reads the masculine singular सेब; the aux है closes the bridge.',
            'Check ने: it lives in the perfect exactly as in the simple past — window 2 of 3.',
            'Hence the conversion adds one aux and nothing else.',
          ],
          answer: 'लड़के ने सेब खाया है — the same redirect, bridge aux है attached.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Contrast the pair in one line each: लड़के ने लड़की देखी vs लड़के ने लड़की को देखा. What changed and why?',
          solution: [
            'Read sentence 1: the object लड़की is unmarked — a class member, a girl.',
            'Take the redirect: the verb echoes her — देखी, feminine singular.',
            'Read sentence 2: the object carries को — specific and individuated.',
            'Take the override: the echo goes silent; the verb defaults to देखा, bare masculine singular.',
            'Hence one small postposition flips the verb\u2019s loyalty: unmarked echo, marked default.',
          ],
          answer: 'unmarked → देखी (echo lives); को-marked → देखा (default takes over).',
        },
        {
          q: 'A sentence runs पकना/पकाना twice: खाना पक गया and उसने खाना पकाया. Explain the class difference and the ने verdicts.',
          solution: [
            'Read sentence 1: खाना पक गया — the food cooked; पकना is the intransitive of the pair.',
            'Verdict 1: no ने; गया (the aux-like perfective of जाना) runs on the subject खाना.',
            'Read sentence 2: उसने खाना पकाया — someone cooked the food; पकाना is the -ā transitivised partner.',
            'Verdict 2: ने lands on उस; पकाया echoes the masculine object खाना.',
            'Hence one root, two classes, two verdicts — the labile pair in full dress.',
          ],
          answer: 'पकना intransitive (no ने) vs पकाना transitive (ने + खाया) — the -ā transitiviser decides.',
          figures: [{ caption: 'The verb-class split board with the labile pair bridging the two sides.', svg: hin3BSol1('Solution figure of the verb class split board showing the eight transitive and six intransitive census verbs with the labile pair pakanaa pakaanaa bridging') }],
        },
        {
          q: 'Recite the 8 ergative pronoun forms and mark the two long plural spellings.',
          solution: [
            'Mint each pronoun + ने: मैंने, हमने, तूने, तुमने, इसने, उसने.',
            'Take the plurals: ये → इन्होंने and वे → उन्होंने — the long spellings.',
            'Mark them: इन्होंने (these — near plural) and उन्होंने (those — far plural).',
            'Check the nasals: the हों carries the plural in both.',
            'Hence 8 forms, 2 long spellings, 1 job — the agent seat in every ne-window.',
          ],
          answer: 'मैंने हमने तूने तुमने इसने उसने इन्होंने उन्होंने — the long plurals are इन्होंने/उन्होंने.',
          figures: [{ caption: 'The 8-form ergative pronoun board with the long plurals ringed.', svg: hin3BSol3('Solution figure of the eight ne pronoun forms board with the long plural spellings inhonne and unhonne ringed') }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Build the full redirect on a feminine agent: "the girl ate (a) the bread, (b) the apple, (c) the breads." Give all three sentences.',
          solution: [
            'Mint the agent: लड़की takes ने directly (consonant-final): लड़की ने.',
            'Cell (a): रोटी f.sg unmarked → लड़की ने रोटी खाई.',
            'Cell (b): सेब m.sg unmarked → लड़की ने सेब खाया — the verb went masculine despite the girl.',
            'Cell (c): रोटियाँ f.pl unmarked → लड़की ने रोटियाँ खाईं.',
            'Hence the agent\u2019s gender never leaks into the verb — the object rules all three cells.',
          ],
          answer: 'लड़की ने रोटी खाई / लड़की ने सेब खाया / लड़की ने रोटियाँ खाईं.',
        },
        {
          q: 'Diagnose the compound error: लड़के ने रोटी खा रहा है (laṛke ne roṭī khā rahā hai). Name both faults and repair.',
          solution: [
            'Run gate 2: the continuous खा रहा है is not perfective — the ने window is shut.',
            'Fault 1: ने cannot appear in the continuous.',
            'Fault 2: even without ने, the verb\u2019s carrier रहा echoes the SUBJECT — but लड़के is the oblique, not a subject form.',
            'Repair to the continuous: लड़का रोटी खा रहा है (the boy is eating bread) — oblique dropped, subject restored.',
            'Repair to the past: लड़के ने रोटी खाई — the perfective window opened, ने restored, the echo on the bread.',
            'Hence one sentence, two engines, two clean repairs.',
          ],
          answer: 'Faults: ने in a shut window + an oblique in the subject seat; repairs: लड़का रोटी खा रहा है or लड़के ने रोटी खाई.',
        },
        {
          q: 'Prove the windows closed: explain why लड़के ने रोज़ रोटी खाता है must drop the ने, and give the correct sentence.',
          solution: [
            'Read the verb: खाता है — the habitual, the living default.',
            'Run gate 2: the habitual is imperfective — no window.',
            'Diagnose: ने is aspect-locked; routine actions never enter the ergative.',
            'Repair: लड़का रोज़ रोटी खाता है (the boy eats bread daily) — the subject back in its nominative seat, the echo खाता reading him.',
            'Hence the aspect gate outranks everything: transitive + imperfective = ordinary agreement.',
          ],
          answer: 'लड़का रोज़ रोटी खाता है — the habitual window is shut; ने deleted, the echo back on the subject.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Audit a paragraph: उसने किताब पढ़ी। वह हँसा। बहन ने खाना बनाया। पिता ने सबको बुलाया। Name each sentence\u2019s verdict (ne/no-ne + echo owner).',
          solution: [
            'Sentence 1: पढ़ना transitive + simple past → ने on उस; पढ़ी echoes the feminine किताब.',
            'Sentence 2: हँसना intransitive → no ने; हँसा echoes the subject वह (masculine).',
            'Sentence 3: बनाना transitive + simple past → ने on बहन; बनाया echoes the masculine खाना — the sister\u2019s gender is silent.',
            'Sentence 4: बुलाना transitive, the object सबको carries को → the default: बुलाया, bare masculine singular.',
            'Hence the paragraph runs the whole rule: 2 echo cells, 1 exemption, 1 default.',
          ],
          answer: 'ने+किताब-f echo / no-ने subject echo / ने+खाना-m echo / ने+default — four verdicts, one rule.',
        },
        {
          q: 'Translate the logic: why does the verb ignore a feminine agent in बहन ने खाना बनाया but obey a feminine object in लड़के ने रोटी खाई? State the law in one sentence.',
          solution: [
            'Read sentence 1: the agent बहन is ने-marked — her gender is grammatically fenced off.',
            'Read sentence 2: the object रोटी is unmarked — she is the echo\u2019s owner.',
            'State the law: in the ne-windows, only the UNMARKED object commands the verb; the ने-marked agent commands nothing.',
            'Check the override: mark the object with को and even the object loses the echo (the default).',
            'Hence the verb\u2019s loyalty order: unmarked object → default → (never) the ने-agent.',
          ],
          answer: 'Only the unmarked object commands the verb; the ने-agent is fenced out by its own marker.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive the -ā transitiviser\u2019s productivity: given the intransitive बैठना (to sit), predict the transitive mint for "to seat someone" and test it in a ne-sentence.',
          solution: [
            'Take the pattern: पकना → पकाना — the root + आ (the -ā transitiviser).',
            'Apply to बैठ: the root of बैठना → बिठाना (biṭhānā, to seat someone) — the vowel shifts with the suffix (a real-world irregularity worth naming).',
            'Build the ne-sentence: माँ ने बच्चे को बिठाया (māṁ ne bacce ko biṭhāyā, the mother seated the child).',
            'Check the gates: बिठाना is transitive, the frame is perfective — ने lands; the object carries को → the default बिठाया.',
            'Hence the suffix mints transitives productively, and the full rule applies to the mint itself.',
          ],
          answer: 'बिठाना (with the vowel shift); माँ ने बच्चे को बिठाया — ne + default on the minted transitive.',
        },
        {
          q: 'Compose a 4-line story in the simple past that exercises: (1) an f.sg echo, (2) an intransitive exemption, (3) a ko-default, (4) a long plural ergative. Label each line.',
          solution: [
            'Line 1 (f.sg echo): बहन ने चिट्ठी पढ़ी (behen ne chiṭṭhī paṛhī) — पढ़ी echoes the feminine चिट्ठी.',
            'Line 2 (exemption): भाई हँसा (bhāī hasā) — हँसना intransitive, no ने, the echo on the brother.',
            'Line 3 (ko-default): बहन ने भाई को बुलाया (behen ne bhāī ko bulāyā) — the marked object frees the verb to the default.',
            'Line 4 (long plural): दोनों ने मिलकर खाना बनाया or with a 3pl agent: उन्होंने खाना बनाया (unhon ne khānā banāyā) — the long ergative opens the line.',
            'Hence one story, all four verdicts — the rule now lives in prose, not in tables.',
          ],
          answer: 'बहन ने चिट्ठी पढ़ी / भाई हँसा / बहन ने भाई को बुलाया / उन्होंने खाना बनाया.',
        },
      ] },
    ] },
  ],
}

export const lessonHin303: Lesson = {
  id: 'hin-participles-compounds',
  number: '3.3',
  title: 'The Participles and the Compounds',
  concepts: [
    'the 3-species participle family off one root',
    'the imperfective echo grid: 4 cells, 3 forms',
    'the perfective participle as the ne-window engine',
    'the agentive बोलने वाला: the doer mint',
    'the 6-vector compound census',
    'the benefactive split: देना out, लेना in',
  ],
  objectives: [
    'Identify the 3 participle species and their ending sets.',
    'Deploy imperfective and perfective participles as adjectives with the 4-cell echo.',
    'Mint the agentive with the immobile ने stem and the echoing वाला.',
    'Choose among the 6 compound vectors by shade, and split देना/लेना by benefit direction.',
  ],
  prerequisites: ['hin-transitive-ne-rule'],
  sources: ['hin-ch03-ground'],
  blocks: [
    { kind: 'heading', text: 'The Root\u2019s Three Masks' },
    { kind: 'para', text: 'Lesson 3.1 built tenses on the root; this lesson lets the root step out of the verb word and wear masks. A participle (कृदन्त, kṛdanta in the Sanskrit tradition) is a verb dressed as another part of speech — usually an adjective — and Hindi runs three species of them off every root: the imperfective (दौड़ता, dauṛtā — running), the perfective (खाया, khāyā — eaten) and the agentive (बोलने वाला, bolne vālā — the one who speaks). The census of this lesson is small and complete: 3 species, 4+4 adjectival cells, 3 agentive cells, 6 compound vectors, 2 benefactive lines — 19 cells — and every cell reuses machinery you already own. The participle is where Hindi\u2019s verb system and its adjective system meet, and the meeting is seamless because both run the same echo.' },
        { kind: 'para', text: 'One orientation before the census: the participle family answers the question \u201cwhat is a verb doing outside a verb\u2019s job?\u201d English knows the move well \u2014 \u201cthe running water\u201d, \u201cthe broken window\u201d \u2014 but Hindi runs it with more discipline and more productiveness: every verb in the language, without exception, can wear all three masks, and each mask keeps the verb\u2019s aspect while borrowing the adjective\u2019s echo. The three masks also split the labour cleanly: the imperfective describes the doer or thing IN ACTION (\u0926\u094c\u0921\u093c\u0924\u093e \u0918\u094b\u0921\u093c\u093e); the perfective describes the thing the action LANDED ON (\u0916\u093e\u092f\u093e \u0916\u093e\u0928\u093e, the eaten food) and powers the perfective windows of lesson 3.2; the agentive names the DOER as a person-category (\u0916\u093e\u0928\u0947 \u0935\u093e\u0932\u093e, the eater). Hold that split \u2014 in-action, landed-on, doer \u2014 and the entire family organises itself in the mind.' },
    { kind: 'para', text: 'The family\u2019s productivity is its deepest feature: any new verb the reader ever meets will mint all three masks by the same laws. Take \u0916\u0947\u0932\u0928\u093e (khel\u0101, to play): \u0916\u0947\u0932\u0924\u093e \u092c\u091a\u094d\u091a\u093e (khelt\u0101 bacc\u0101, the playing child), \u0916\u0947\u0932\u093e \u092e\u0948\u091a (khel\u0101 m\u0101ch, the played match), \u0916\u0947\u0932\u0928\u0947 \u0935\u093e\u0932\u093e (khelne v\u0101l\u0101, the player), \u0916\u0947\u0932 \u0921\u093e\u0932\u093e (khel \u1e0d\u0101l\u0101, played off in a dash). Four forms, minted without consulting anything but the census. This productivity is the reason the lesson drills CELLS and LAWS rather than word lists: a vocabulary card teaches one verb\u2019s forms; the census teaches the mint that all verbs share. The exam items are drawn from the regular mint precisely because the boards test the system, not the exceptions \u2014 the exceptions (\u0917\u092f\u093e, \u0915\u093f\u092f\u093e) are famous exactly because they are rare.' },
    { kind: 'callout', tone: 'definition', title: 'Participle (कृदन्त, kṛdanta) — the formal definition', text: 'A participle is a verbal adjective: a form built on a verb root that inflects like an adjective (echoing gender and number) while carrying the verb\u2019s aspect. Hindi\u2019s three species: the IMPERFECTIVE participle (root + ता/ती/ते/तीं) marks the action as ongoing or habitual and modifies the noun performing it; the PERFECTIVE participle (root + या/ई/ए/ईं) marks the action as completed and modifies the noun it lands on — and is the very engine the ne-windows run on; the AGENTIVE participle (oblique infinitive + ने वाला) names the DOER of the action. All three appear inside the lesson\u2019s 19-cell census, and all three obey the chapter-2 adjective echo without modification.' },
    { kind: 'para', text: 'The imperfective first. Take the root दौड़ (dauṛ, run), stamp the -त family, and you hold a mobile modifier: दौड़ता घोड़ा (dauṛtā ghoṛā, the running horse — masculine singular), दौड़ती गाय (dauṛtī gāy, the running cow), दौड़ते घोड़े (dauṛte ghoṛe, the running horses), दौड़ती गायें (dauṛtī gāyeṃ, the running cows). The grid is the chapter-2 adjective grid exactly — 4 cells, 3 distinct forms, the feminine plural sharing the feminine singular — because the participle IS an adjective in job, wearing verb aspect. The root never inflects: दौड़त- stays constant, and only the ending obeys the noun. Drill the grid on a second root (पढ़ता बच्चा, paṛhtā baccā, the studying child; पढ़ती लड़की, the studying girl) and the reflex is set: participle = root + त + the adjective echo.' },
    { kind: 'para', text: 'Where the imperfective participle actually lives: everywhere the language describes the world mid-flow. Signboards, news captions and classroom speech run on it — बढ़ता शहर (baṜhʼtā shahar, the growing city), खुलता मामला (khultā māmlā, the opening case), प्रतीक्षा करती भीड़ (pratīkṣā kartī bheṜ, the waiting crowd) are all participle phrases. The participle also anchors Hindi’s most common existential frame: खड़ी है (khaṟī hai, is standing) and बैठी है (baiṭhī hai, is sitting) are participle-plus-aux constructions that English renders as simple verbs but Hindi treats as a state described by an adjective before a copula. This is the bridge between lesson 3.1’s continuous and the plain participle: the continuous adds रहा (the staying-participle) because the action FLIES; the bare participle with है because the state HOLDS. Read a page of Hindi prose and half the descriptive weight rides these adjectival forms.' },
    { kind: 'figure', caption: 'The participle family tree: one root, three species — the imperfective -त family, the perfective -या family (the ne-window engine) and the agentive -ने वाला family.', svg: hin3CFig1('The participle family tree with three species branches: imperfective khaataa, perfective khaayaa and agentive khaane vaalaa, all off the khaa root') },
    { kind: 'heading', text: 'The Perfective as Adjective — and as Engine' },
    { kind: 'para', text: 'The perfective participle wears two hats, and the lesson\u2019s job is to show them as one. Hat one: the adjective. टूटा मंच (ṭūṭā mañc, the broken platform), टूटी कुर्सी (ṭūṭī kursī, the broken chair), टूटे मंच (the broken platforms), टूटी कुर्सियाँ (the broken chairs) — the 4-cell echo again, the -या family running on the root टूट (ṭūṭ, break). Hat two: the engine of lesson 3.2. Every ne-window sentence is built on this participle — लड़के ने रोटी खाई is literally "the boy having-eaten the bread" — and its echo redirects to the object exactly because the participle\u2019s old habit was to agree with whatever it modified. One form, two hats: modify a noun directly (टूटी कुर्सी) and it echoes that noun; anchor a ne-sentence and it echoes the object. Learners who meet the two hats separately treat them as unrelated facts; the census shows they are the same fact at two jobs.' },
    { kind: 'para', text: 'The perfective participle earns a third minor hat worth naming: the STATIVE reading with है. खड़ी गाड़ी (khaṟī gāṟī, the stopped car) describes a car that has come to rest — and गाड़ी खड़ी है (the car is stopped) reports the RESULT STATE, not the event: the stopping happened sometime, and what matters now is the rest. English “is stopped” carries exactly this ambiguity, and Hindi resolves it the same way — the perfective participle plus है reads the standing result, while the perfect of lesson 3.1 reports the fresh completion. The boards’ comprehension passages lean on this line: a स्थित (stative) sentence describes a scene, an eventive one narrates a news beat — and the participle’s frame is the switch between them.' },
    { kind: 'para', text: 'The agentive completes the family. Take the infinitive\u2019s oblique form (खाने, khāne — the ना flips to ने before a postposition, chapter 2\u2019s law) and bolt on वाला (vālā, literally "owner" — the same वाला that marks association in chapter 2\u2019s vocabulary): खाने वाला (khāne vālā, the eater — the one who eats). The drill census runs three cells: बोलने वाला (the speaker, masculine), बोलने वाली (feminine), बोलने वाले (plural). The stem NEVER moves — बोलने is frozen — and only वाला echoes the person: the agentive is a doer-mint, and it doubles as the imminent-future ("the one about to...") in the right context. The वाला\u2019s owner-etymology is worth saying aloud: Hindi names the doer as the ACTION\u2019S OWNER — a small philosophy embedded in the mint.' },
    { kind: 'para', text: 'The वाला mint earns its keep across the whole vocabulary, not just in participles — and knowing its other jobs sharpens the participle sense. In chapter 2’s association register, दुकान वाला (dukān vālā, the shop one) means the shopkeeper; बड़ी डिब्बी वाली घड़ी names the big-dial clock. In the imminent-future reading, वाला paints about-to: कहानी कहने वाला (kahānī kahne vālā) is both the storyteller-by-trade AND the one about to tell the story — context picks the reading, and neither reading disturbs the mint. The participle agentive is therefore one face of a general association word — Hindi’s equivalent of English’s productive -er and -ing combos fused into one flexible suffix. When a reader meets वाला in the wild, the question is never “what does वाला mean?” — it is “what does it own here?”' },
    { kind: 'figure', caption: 'The imperfective echo grid: the दौड़त- root bare across all four cells, the ending obeying the noun — 3 distinct forms over 4 cells, f.pl sharing f.sg.', svg: hin3CFig2('The imperfective echo grid on four nouns: daurtaa ghoda, daurtii gaay, daurte ghode and daurtii gaayem with the three distinct forms counted') },
    { kind: 'heading', text: 'The Compound Craft: Root + Vector' },
    { kind: 'para', text: 'Hindi\u2019s finest shade-machinery is the compound verb (हिन्दी की संयुक्त क्रिया, saṃyukt kriyā): a main verb root plus a VECTOR verb — देना (give), लेना (take), जाना (go), डालना (dash), उठना (rise), बैठना (sit) — that has lost its dictionary meaning and now paints the ACTION\u2019S MANNER. The census runs 6 frames. कर देना (kar denā): the deed done THOROUGHLY and FOR ANOTHER — मैंने उसके लिए खत लिख दिया (I wrote the letter for him — done, complete, a favour out). कर लेना (kar lenā): the deed done FOR ONESELF — मैंने अपने लिए खत लिख लिया (I wrote the letter for myself — the benefit flows in). कर जाना (kar jānā): done DESPITE — बोल गया (he spoke after all, against the odds). खा जाना (khā jānā): eaten UP, entirely — चूहे ने सारा खाना खा लिया... rather खा गया: the up-completion of eating. पढ़ डालना (paṛh ḍālnā): read OFF in one vivid dash — उसने पूरा पत्र पढ़ डाला. उठ बैठना (uṭh baiṭhnā): to sit UP with a start — बच्चा उठ बैठा (the child sat up suddenly). Six frames, six shades of the same root actions.' },
    { kind: 'para', text: 'The benefactive split — देना versus लेना — is the compound system\u2019s deepest line and the one the boards test. The pair of drilled lines: मैंने उसके लिए खत लिख दिया (maiṃne uske lie khat likh diyā — the letter written FOR HIM: the benefit flows OUT, देना\u2019s giving) against मैंने अपने लिए खत लिख लिया (maiṃne apne lie khat likh liyā — the letter written FOR MYSELF: the benefit flows IN, लेना\u2019s taking). One letter of difference — दिया versus लिया — and a whole social geometry flips: favour-given versus favour-kept. The vector\u2019s choice is not grammar pedantry; it is how Hindi speakers announce whose interest an action serves. Learn to hear the difference and a large part of Hindi\u2019s politeness — who does what for whom — becomes audible.' },
    { kind: 'para', text: 'The social reading extends to praise, blame and excuse. \u0932\u093f\u0916 \u0926\u093f\u092f\u093e said of a colleague means the favour was done; \u0932\u093f\u0916 \u0932\u093f\u092f\u093e means the work was claimed and kept. Parents say \u0916\u093e \u0932\u094b (kh\u0101 lo \u2014 eat up, take-for-yourself) with affection because \u0932\u0947\u0928\u093e frames the food as a gift being received; hosts say \u0916\u093e \u091c\u093e\u090f (kh\u0101 j\u0101iye \u2014 eat up entirely) to honour the appetite. The vectors also carry blame: \u0921\u093e\u0932 \u0926\u093f\u092f\u093e (painted it on someone) and \u0916\u093e \u0917\u092f\u093e (polished it off, uninvited) carry the sting in the vector, not the root. The census\u2019s six frames therefore read as a small social lexicon \u2014 and in the comprehension passages of CUET and the boards, questions about a character\u2019s INTENT are answered from exactly these markers.' },
    { kind: 'para', text: 'The compound\u2019s syntax has one law worth pinning: the TENSE lives on the VECTOR, never on the root. The main verb root appears in its bare or perfective-converted form, and every tense-aspect marker — the future’s ग, the continuous’s रहा, the habitual’s ता — attaches to the vector verb: कर देगा (kar degā, will get done-for-another), कर दे रहा है (is in the middle of doing-out), कर लेता है (habitually does-for-self). The compound is grammatically ONE verb wearing two clothes — negation, tense, echo all resolve on the vector — and the ने windows of lesson 3.2 treat the compound as a single transitive: मैंने पूरा पत्र पढ़ डाला (maĩne pūrā patra paṝh ḍālā, I read off the whole letter) runs the full ergative apparatus. So the learner’s checklist is: pick the shade, mint the root+vector pair, and conjugate the VECTOR by the lesson-3.1 census — the root never conjugates at all.' },
    { kind: 'figure', caption: 'The vector nuance wheel: 6 compound frames with their shades — the root names the action, the vector verb names the manner of done.', svg: hin3CFig3('The vector nuance wheel with six compound frames: kar denaa, kar lenaa, kar jaanaa, khaa jaanaa, paRha Daalanaa and uTh baiThnaa with their shades labelled') },
    { kind: 'table', caption: 'The vector census: 6 frames with the root, the vector verb and the shade each paints.', head: ['frame', 'root + vector', 'shade painted', 'drilled line'], rows: [
      ['कर देना', 'कर + देना', 'completion for another', 'मैंने उसके लिए खत लिख दिया'],
      ['कर लेना', 'कर + लेना', 'benefit to self', 'मैंने अपने लिए खत लिख लिया'],
      ['कर जाना', 'कर + जाना', 'done despite', 'बोल गया — spoke after all'],
      ['खा जाना', 'खा + जाना', 'up-completion, gone', 'सारा खाना खा गया'],
      ['पढ़ डालना', 'पढ़ + डालना', 'vivid-quick dash', 'पूरा पत्र पढ़ डाला'],
      ['उठ बैठना', 'उठ + बैठना', 'sudden start', 'बच्चा उठ बैठा'],
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE grammar section tests the participle echo directly (fill the blank: दौड़ती ____ for a feminine noun) and the compound verbs as the वाक्य प्रयोग (use in a sentence) items — कर देना and कर लेना are the two most-demanded frames, and the दिया/लिया contrast IS the answer key. CUET(UG)\u2019s Hindi comprehension rewards the same skill from the reading side: a passage\u2019s compound verbs carry the narrator\u2019s stance (who benefits, what got done anyway), and candidates who read only the main verb lose the stance. The UPSC compulsory Hindi paper\u2019s प्रयोग items ask for compound-verb sentences by shade; the 6-frame census plus the benefactive split is the complete answer bank. The agentive वाला appears in the पहचान (identify) items: बोलने वाला as कर्ता-वाचक (agent-marking) is a standing one-mark question.' },
    { kind: 'callout', tone: 'warn', title: 'The ता-participle is not a present tense', text: 'The most common boundary error: reading the adjectival participle as a finite verb. दौड़ता घोड़ा (the running horse) has NO tense and NO person — it is an adjective phrase, and it needs a finite verb to make a sentence: दौड़ता घोड़ा थक गया (the running horse got tired). Writing दौड़ता घोड़ा as a complete sentence is the classic fragment error. The test is mechanical: a participle-modified noun is a noun phrase — ask "and then what?" If the sentence stops there, the participle has eaten the verb\u2019s job and the sentence needs a finite verb added. The same defence covers the perfective adjective (टूटी कुर्सी is a chair, not an event) — only the ne-window usage (lesson 3.2) makes the perfective finite.' },
    { kind: 'para', text: 'The boundary between the participle and the INFINITIVE completes the map. खाना (khānā) is the verbal noun — the action as a thing (lesson 3.1’s noun-side): खाना ले कर आएँ (khānā le kar āẽ, bring the food) treats the eating as merchandise. खाया खाना (khāyā khānā, the eaten food) treats it as done goods, the perfective participle modifying the noun. The pair खाना बनाना (to make food — the activity) versus बनाया खाना (the made food — the product) shows the switch in one frame: infinitive = the doing, participle = the done. Boards test the switch as पदबंध (word-choice) items, and the honest reflex is: ask whether the sentence wants the ACT or its RESULT.' },
    { kind: 'callout', tone: 'insight', title: 'Why vectors exist at all', text: 'English hides manner inside adverbs — ate up, read off, sat up quickly. Hindi promotes manner into VERBS: the vector verb is a full grammatical citizen with its own slot, and its choice is as obligatory as tense. This is why Hindi speech feels so vivid: every action arrives pre-shaded — done-for-you (देना), grabbed-for-me (लेना), forced-through (जाना), demolished (डालना). The linguist\u2019s term is "light verb construction", but the learner\u2019s term is simpler: the second verb is the ACTION\u2019S MOOD RING. When you can choose between लिख दिया and लिख लिया with intent, you are no longer translating Hindi — you are conducting it. That is the register this lesson\u2019s census buys.' },
    { kind: 'callout', tone: 'historical', title: 'वाला\u2019s journey from owner to maker-of-doers', text: 'The agentive\u2019s वाला descends from the Sanskrit-Prakrit line of "owner, possessor" words — the same वाला that survives in compound nouns for trades and associations (दुकानदार\u2019s cousin register, the वाले of होलीवाले "the Holi people"). Over the middle period the word widened from owning THINGS to being the AGENT ASSOCIATED WITH an action — the owner of the deed — and grammaticalised into the agentive mint. The vector verbs travelled a parallel road: full motion and transfer verbs (go, give, take) eroded into aspect-and-benefit markers, exactly as the auxiliary honaa eroded into the tense engine of lesson 3.1. Hindi\u2019s modern elegance is built from worn-down workhorses — the census of this lesson is their retirement gallery, still on duty.' },
    { kind: 'para', text: 'One register note closes the family: the PRONOUN objects inside compound frames. मुझे देख लेना (mujhe dekh lenā, to take a look at me) shows the fused को-form riding before the compound, and the irregular perfective किया of करना carries the compound’s past: मैंने यह काम कर लिया (maĩne yah kām kar liyā, I got this work done for myself) — the लिया is the compound’s past, not किया’s. Learners sometimes double-mark the past (किया लिया) — wrong, the vector owns the tense. Drill the three frames कर दिया, कर लिया, कर देगा and the whole compound tense-system transfers from lesson 3.1 without modification.' },
    { kind: 'para', text: 'The वाले-of-people register deserves its civic beat, because it is how Hindi names communities and their associations. होलीवाले (holīvāle, the Holi people — the Holi players), दिल्लीवाले (dillīvāle, the Delhi folk), खेल देखने वाले (khel dekhne vāle, the match-watchers) — the same mint that names doers names belonging. News Hindi and the street both run it: रेल लाईन रोकने वाले लोग (rail line rokne vāle log, the people blocking the rail line) is the standard protest-report phrase. The agentive participle is thus the language’s standing solution to “the people who ___” — and in exam comprehension it is the phrase most worth underlining, because it compresses a full relative clause into two words.' },
    { kind: 'para', text: 'The compounds’ behaviour under negation and tense is the final mechanical check, and it is uniform: the negator and the TAM markers all sit on the vector. लिख दिया becomes नहीं लिख दिया (nahīṃ likh diyā — नहीं before the compound); the future is लिख देगा (likh degā); the continuous is लिख दे रहा है; the habitual is लिख देता है. The root लिख stays bare in every frame — only the vector conjugates. Drill the 3×2 grid (कर देना/कर लेना × past/future/continuous) and the whole compound system rides lesson 3.1’s census unchanged: same aux endings, same ग promise, same रहा carrier, same नहीं slot — now painting shades instead of bare actions.' },
    { kind: 'para', text: 'A closing reading strategy binds the family. When a sentence carries more than one verb-form, sort them by mask before parsing: participle-adjectives first (they decorate nouns and own the adjective echo), compound vectors second (they shade the main action and own the tense), and the finite verb last (it anchors the clause). In थकी लड़की ने पानी पी लिया (thakī laṛkī ne pānī pī liyā, the tired girl drank up the water) — the audit runs: थकी is the participle on the girl; पी is the bare root; लिया is the vector carrying the past and the self-benefit shade. Three masks, one clause, all lawful — and the audit is now the reader’s reflex.' },
    { kind: 'para', text: 'A note on the compound’s politeness work closes the register. खा लीजिये (khā lījiye, please eat — with the respectful लीजिये) and बैठ जाइए (baiṭh jāiye, please sit) run the लेना/जाना vectors inside the honourific imperatives: the same machinery that shades benefits shades requests. लेना in a request softens it (take-for-yourself = be my guest); देना in a promise commits the speaker (मैं कर दूँंगा, I WILL get it done — for you). This is why the compound census belongs to the speaking chapters as much as to the grammar ones: the vectors are where Hindi’s etiquette lives. A learner who commands the 6 frames does not just parse prose faster — they host guests, make promises and soften requests like a speaker rather than like a translator.' },
    { kind: 'formula', name: 'The participle mint, compressed', latex: '\\mathrm{participle} = \\text{root} + \\begin{cases} \\text{ता/ती/ते/तीं} & \\text{imperfective} \\\\ \\text{या/ई/ए/ईं} & \\text{perfective} \\\\ \\text{ने वाला/वाली/वाले} & \\text{agentive} \\end{cases}', note: 'the imperfective and perfective inflect like adjectives (4 cells, 3 forms, f.pl = f.sg); the agentive freezes the ने stem and inflects only वाला. The compound craft adds a vector verb after the root: कर देना / कर लेना / कर जाना / खा जाना / पढ़ डालना / उठ बैठना.' },
    { kind: 'derivation', title: 'The register arithmetic: 4 + 4 + 3 + 6 + 2 = 19', statement: 'Derive the lesson\u2019s 19-cell census from its five components and verify the total.', steps: [
      { label: 'Count the imperfective cells', explanation: 'the दौड़ grid on 4 nouns: दौड़ता, दौड़ती, दौड़ते, दौड़ती — 4 cells.' },
      { label: 'Count the distinct forms', explanation: 'दौड़ता / दौड़ती / दौड़ते = 3 distinct forms; the f.pl shares the f.sg दौड़ती.' },
      { label: 'Count the perfective cells', explanation: 'the टूट grid: टूटा, टूटी, टूटे, टूटी — 4 cells on the second root.' },
      { label: 'Count the agentive cells', explanation: 'बोलने वाला / वाली / वाले = 3 cells; the बोलने stem frozen in all three.' },
      { label: 'Count the vector frames', explanation: 'कर देना, कर लेना, कर जाना, खा जाना, पढ़ डालना, उठ बैठना = 6 frames.' },
      { label: 'Count the benefactive lines', explanation: 'the दिया-out line and the लिया-in line = 2 drilled sentences.' },
      { label: 'Sum', explanation: '4 + 4 + 3 + 6 + 2 = 19 cells — the lesson\u2019s full register.' },
    ], result: '19 cells across 5 components — the participle-and-compound census this chapter holds the learner to.' },
    { kind: 'example', title: 'One root, three masks: पढ़ (paṛh, read)', steps: [
      'Imperfective mask: पढ़ता बच्चा (paṛhtā baccā, the studying child) — adjective echo, no tense.',
      'Perfective mask: पढ़ी किताब (paṛhī kitāb, the read book — the book that got read) — adjective echo on the done side.',
      'Agentive mask: पढ़ने वाला (paṛhne vālā, the reader — the one who reads) — frozen stem, echoing वाला.',
      'Compound frame: पढ़ डाला (paṛh ḍālā, read off in one dash) — the vector paint.',
      'Hence one root wears four different jobs before lunch — the census in action.',
    ], answer: 'पढ़ता / पढ़ी / पढ़ने वाला / पढ़ डाला — four masks off one root, each with its own echo law.' },
    { kind: 'para', text: 'The participle also carries the work that English assigns to relative clauses, which is why it is a compression tool as much as a mask. English: “the letter that was written yesterday”. Hindi: कल लिखी पत्र (kal likhī patra) — one perfective participle, no clause machinery. “The girl who is singing” becomes गाती लड़की (gātī laṛkī); “the man sitting there” becomes वहां बैठे आदमी (vahā̃ baiṭhe ādmī). The participle phrase stands before the noun it paints, exactly like an adjective, and the reader unpacks it at speed. This compression explains why Hindi prose moves so fast once the participle reflex is set — and it explains the exam habit of asking candidates to JOIN sentences (वाक्य संयोजन): the expected answer is usually a participle phrase, not a relative construction.' },
    { kind: 'figure', caption: 'The benefactive split board: दिया sends the benefit OUT to उसके लिए; लिया pulls it IN for अपने लिए — one letter, one social geometry.', svg: hin3CFig4('The benefactive split board with the diyaa-out line for him and the liyaa-in line for myself, arrows showing benefit direction') },
    { kind: 'heading', text: 'The Terms of the Family' },
    { kind: 'terms', items: [
      { term: 'कृदन्त (kṛdanta)', def: 'the participle — a verbal adjective: verb aspect on an adjective\u2019s echo. Hindi\u2019s three species share one root and split the jobs.' },
      { term: 'the imperfective -त family', def: 'दौड़ता/दौड़ती/दौड़ते/दौड़तीं — the ongoing-habitual mask; 4 cells, 3 distinct forms, f.pl = f.sg.' },
      { term: 'the perfective -या family', def: 'टूटा/टूटी/टूटे/टूटी — the done mask; adjective by day (टूटी कुर्सी), ne-window engine by night (lesson 3.2).' },
      { term: 'the agentive -ने वाला', def: 'बोलने वाला/वाली/वाले — the doer mint; the ने stem frozen, वाला echoing the person. From वाला "owner": the deed\u2019s owner.' },
      { term: 'vector verb (देना/लेना/जाना/डालना…)', def: 'the second verb in a compound (संयुक्त क्रिया) that lost its dictionary sense and now paints the action\u2019s manner — the action\u2019s mood ring.' },
      { term: 'कर देना / कर लेना', def: 'the benefactive split: देना sends the benefit OUT (the favour given), लेना pulls it IN (the favour kept). दिया vs लिया.' },
      { term: 'उठ बैठना', def: 'the sudden-start frame — sat up with a jar; the vector pair that paints shock into motion.' },
      { term: 'पढ़ डालना', def: 'the vivid-dash frame — read off in one go; डालना paints demolition-speed onto the root\u2019s action.' },
    ] },
    { kind: 'para', text: 'The imperfective participle carries one more ambient job worth naming: the polite present. \u0916\u093e\u0924\u0947 \u0939\u0948\u0902? (kh\u0101te hai\u1e43?, are you eating? \u2014 polite) and \u0916\u093e\u0924\u0940 \u0939\u0942\u0901 (kh\u0101t\u012b h\u016b\u1e43, I am eating \u2014 feminine speaker) show the habitual\u2019s echo doing the continuous\u2019s work in colloquial speech: for actions genuinely in flight, speech often drops the \u0930\u0939\u093e carrier and lets the habitual carry the present moment. The register line is real \u2014 news Hindi keeps the \u0930\u0939\u093e chain, the market drops it \u2014 and the boards test the STANDARD form: keep the continuous for in-flight actions in written answers, hear the habitual-present as the spoken shorthand. One more mask, same echo, and the census stays closed.' },
    { kind: 'para', text: 'The family meets the reader everywhere outside the grammar book, and the meeting is the best drill. Shop signs (\u201c\u0920\u0902\u0921\u093e \u092a\u0940\u0928\u0947 \u0935\u093e\u0932\u093e \u0936\u0930\u092c\u0924\u201d \u2014 the one selling cold drinks), film titles (\u201c\u0932\u0921\u093c\u0915\u0940 \u0928\u0947 \u0915\u0939\u093e\u0928\u0940 \u0915\u0939\u093e\u0928\u0940\u201d \u2014 the girl who tells stories), cricket commentary (\u201c\u0935\u094b \u0926\u093e\u0917\u093e \u0932\u0917\u093e \u0926\u0947\u0917\u093e\u201d \u2014 he WILL take it down, the \u0926\u0947\u0928\u093e vector promising demolition) and the railway announcement board all run the census\u2019s masks. Reading with the masks on turns every signboard into a conjugation drill and every commentary line into a vector exercise \u2014 and that ambient drill, repeated daily, is what makes the census permanent. The lesson\u2019s exercises close with two composition seats precisely so the masks leave the page and enter the reader\u2019s own sentences.' },
    { kind: 'quiz', title: 'The Family Check', items: [
      {
        q: 'How many species does the participle family hold?',
        options: ['2', '3 — imperfective, perfective, agentive', '4', '5', '6'],
        answer: 1,
        explain: 'Three: the imperfective (-ता family), the perfective (-या family) and the agentive (-ने वाला). The six vector frames are compound verbs, not participle species — a different census, and the confusion between the two counts is the exam\u2019s favourite trap.',
      },
      {
        q: 'दौड़ती गायें (dauṛtī gāyeṃ) — what does the participle\u2019s form show?',
        options: ['दौड़ती — the feminine plural shares the feminine singular form; 3 forms cover 4 cells', 'दौड़तीं — the feminine plural takes its own nasal form', 'दौड़ते — plurals always take ते', 'दौड़ता — the root form never inflects', 'दौड़ने — the agentive takes over in plurals'],
        answer: 0,
        explain: 'The echo-sharing law from chapter 2 rides the participle unchanged: the feminine plural कुर्सी-class nouns take the same दौड़ती as the feminine singular. Three distinct forms (ता/ती/ते) cover the four cells — the तीं form exists in some fixed uses but the drilled grid runs on three. The agentive never appears here; it names doers, not modifiers.',
      },
      {
        q: 'Which form is the AGENTIVE participle of बोलना (to speak)?',
        options: ['बोलता', 'बोला', 'बोल रहा', 'बोल कर', 'बोलने वाला'],
        answer: 4,
        explain: 'बोलने वाला is the doer mint: the oblique infinitive stem बोलने (frozen) plus the echoing वाला. बोलता is the imperfective, बोला the perfective, बोल रहा the continuous chain, बोल कर the conjunctive chain (lesson 3.4\u2019s subject) — each mask a different census row.',
      },
      {
        q: 'कर लेना versus कर देना — what is the contrast?',
        options: ['the two are interchangeable shades', 'देना marks self-benefit', 'लेना marks other-benefit', 'लेना pulls the benefit to the doer; देना sends it out to another', 'the vector verbs carry tense only'],
        answer: 3,
        explain: 'लेना TAKES: the benefit flows to the doer (लिख लिया — wrote it for myself). देना GIVES: the benefit flows out (लिख दिया — wrote it for him, done). The drilled pair दिया/लिया ends the two census lines, and the social geometry (favour-given vs favour-kept) rides entirely on the vector.',
      },
      {
        q: 'उठ बैठना (uṭh baiṭhnā) conveys which shade?',
        options: ['routine sitting', 'a polite request', 'completion for another', 'the continuous of बैठना', 'the sudden start — sat up with a jar'],
        answer: 4,
        explain: 'उठ बैठना paints shock: the child उठ बैठा — bolted upright. The frame is one of the 6 vector census rows; its partner in vividness is पढ़ डालना (read off in a dash). The other four options misread the frame as ordinary posture or grammar — the vector\u2019s whole job is the shade no plain verb carries.',
      },
    ] },
    { kind: 'exercises', title: 'The Family Drill', sets: [
      { level: 'L1', questions: [
        {
          q: 'Give the imperfective participle of दौड़ना for लड़का, गाय and घोड़े, with IAST.',
          solution: [
            'Take the root: दौड़ (dauṛ).',
            'Stamp the -त family: दौड़त-.',
            'Echo the noun: दौड़ता लड़का (dauṛtā laṛkā — m.sg), दौड़ती गाय (dauṛtī gāy — f.sg), दौड़ते घोड़े (dauṛte ghoṛe — m.pl).',
            'Check the sharing: the three forms are distinct; a f.pl noun would take दौड़ती again.',
            'Hence one root, three cells, the adjective law throughout.',
          ],
          answer: 'दौड़ता लड़का / दौड़ती गाय / दौड़ते घोड़े.',
        },
        {
          q: 'Mint the agentive of पीना (pīnā, to drink) for a masculine and a feminine doer.',
          solution: [
            'Take the oblique infinitive stem: पीना → पीने (pīne) — the ना→ने flip.',
            'Bolt the mint: पीने वाला (pīne vālā, the drinker — masculine).',
            'Feminine cell: पीने वाली (pīne vālī) — only वाला moved.',
            'Check the freeze: पीने never inflects — the doer\u2019s echo lives on वाला alone.',
            'Hence the agentive mint holds: stem + वाला/वाली.',
          ],
          answer: 'पीने वाला / पीने वाली — the पीने stem frozen, वाला echoing.',
          figures: [{ caption: 'The agentive mint with the immobile stem and the echoing वाला.', svg: hin3CSol2('Solution figure of the agentive mint showing bolne vaalaa, bolne vaalii and bolne vaale with the frozen stem and echoing vaalaa') }],
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Correct the fragment: दौड़ता घोड़ा। Name the fault and give a complete sentence.',
          solution: [
            'Diagnose: दौड़ता घोड़ा is a noun phrase — the participle carries no tense or person.',
            'Take the rule: a participle-modified noun needs a finite verb to make a sentence.',
            'So, add one: दौड़ता घोड़ा थक गया (dauṛtā ghoṛā thak gayā, the running horse got tired).',
            'Check the frame: the participle now modifies inside a full clause.',
            'Hence the fragment is repaired by one finite verb — the participle returns to its adjective job.',
          ],
          answer: 'दौड़ता घोड़ा is a fragment; दौड़ता घोड़ा थक गया completes it.',
        },
        {
          q: 'Deploy the perfective participle as an adjective on कुर्सी (kursī, chair) and मंच (mañc, platform), using टूटना (to break).',
          solution: [
            'Take the perfective family of टूट: टूटा/टूटी/टूटे/टूटी.',
            'Cell f.sg: टूटी कुर्सी (ṭūṭī kursī, the broken chair).',
            'Cell m.sg: टूटा मंच (ṭūṭā mañc, the broken platform).',
            'Cell m.pl: टूटे मंच (ṭūṭe mañc, the broken platforms).',
            'Hence the same 4-cell echo as the imperfective — only the aspect changed.',
          ],
          answer: 'टूटी कुर्सी / टूटा मंच / टूटे मंच — the perfective echo grid.',
        },
        {
          q: 'Choose the right vector: "I finished the work FOR my brother" — किया, कर दिया, or कर लिया?',
          solution: [
            'Read the intent: the work benefits ANOTHER (the brother).',
            'Take the benefactive law: देना sends the benefit OUT.',
            'So, मैंने भाई के लिए काम कर दिया (maiṃne bhāī ke lie kām kar diyā).',
            'Check the contrast: कर लिया would pull the benefit in — wrong beneficiary.',
            'Hence the vector, not the main verb, carries the social fact.',
          ],
          answer: 'कर दिया — the out-benefit vector for the brother\u2019s sake.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Contrast the pairs: खाना खाया vs खाना खा लिया vs खाना खा गया. What does each vector paint?',
          solution: [
            'Read frame 1: खाना खाया — the plain perfective; the event stated, no shade.',
            'Read frame 2: खाना खा लिया — the लेना vector: eaten up FOR ONESELF (self-serving, complete).',
            'Read frame 3: खाना खा गया — the जाना vector: eaten up AND GONE (up-completion, the eater departing).',
            'Check the census: all three run on one root खा; the vectors carry the shades.',
            'Hence three frames, three social readings — the compound craft in miniature.',
          ],
          answer: 'plain done / self-benefit up-done / done-and-gone — the vectors, not the root, shade it.',
        },
        {
          q: 'Build the four imperfective cells on पढ़ना with बच्चा (baccā, m.sg child), लड़की (laṛkī, f.sg), बच्चे (bacce, m.pl), लड़कियाँ (laṛkiyāṁ, f.pl).',
          solution: [
            'Take the root पढ़ and stamp पढ़त-.',
            'Cell m.sg: पढ़ता बच्चा (paṛhtā baccā).',
            'Cell f.sg: पढ़ती लड़की (paṛhtī laṛkī).',
            'Cell m.pl: पढ़ते बच्चे (paṛhte bacce).',
            'Cell f.pl: पढ़ती लड़कियाँ (paṛhtī laṛkiyāṁ) — the f.pl shares the f.sg form.',
            'Hence 4 cells, 3 distinct forms — the sharing counted once more.',
          ],
          answer: 'पढ़ता बच्चा / पढ़ती लड़की / पढ़ते बच्चे / पढ़ती लड़कियाँ.',
          figures: [{ caption: 'The echo-sharing law counted on the पढ़ grid.', svg: hin3CSol1('Solution figure of the echo sharing law showing the four cells with three distinct forms and the feminine plural sharing the feminine singular form') }],
        },
        {
          q: 'Identify each: बोलता, बोला, बोलने वाला, बोल डाला — name the mask of each form of बोलना.',
          solution: [
            'बोलता: the imperfective mask — the -त family, adjective job (the speaking one, ongoing-habitual).',
            'बोला: the perfective mask — the -या family (the spoken thing / the ne-window engine).',
            'बोलने वाला: the agentive mask — the doer mint, frozen stem + वाला.',
            'बोल डाला: the compound frame — डालना painting the vivid-dash shade (blurted out).',
            'Hence four forms, four census rows — the family map in one question.',
          ],
          answer: 'imperfective / perfective / agentive / vector-compound.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A story line runs: चूहे ने सारा चीज़ खा लिया — audit the vector, and give the alternative that frames the mouse as gone-after-eating.',
          solution: [
            'Read the frame: खा लिया — the लेना vector: eaten up for the eater\u2019s own benefit.',
            'Check the census: the shade is self-benefit up-completion — correct for a mouse raiding food.',
            'Take the alternative: खा गया — the जाना vector: eaten up AND GONE.',
            'So, चूहा सारा खाना खा गया (the mouse ate up all the food and left) — the escape painted in.',
            'Hence the vector swap re-frames the scene: benefit vs departure.',
          ],
          answer: 'खा लिया = self-benefit up-done; खा गया = done-and-gone — the escape frame.',
        },
        {
          q: 'Rewrite with an agentive: "the reader of this book" and "the ones who speak" — mint both from पढ़ना and बोलना.',
          solution: [
            'Take the oblique infinitive stems: पढ़ने, बोलने.',
            'Mint 1: इस किताब के पढ़ने वाले (is kitāb ke paṛhne vāle — the readers of this book; the plural वाले).',
            'Mint 2: बोलने वाले लोग (bolne vāle log — the people who speak).',
            'Check the freeze: पढ़ने/बोलने never inflect; only वाला echoed.',
            'Hence the agentive turns relative clauses into single minted nouns.',
          ],
          answer: 'इस किताब के पढ़ने वाले / बोलने वाले लोग.',
        },
        {
          q: 'Pick the compound for "read off in one dash" and deploy it on a letter (पत्र).',
          solution: [
            'Take the census: the vivid-dash frame is पढ़ डालना — the डालना vector.',
            'Build: उसने पूरा पत्र पढ़ डाला (usne pūrā patra paṛh ḍālā).',
            'Check the echo: पढ़ डाला is masculine singular — the perfective of the compound, default form after उसने with a masculine object पत्र.',
            'Compare the plain: पढ़ा states the event; पढ़ डाला paints the dash.',
            'Hence the vector adds the manner the adverb would carry in English.',
          ],
          answer: 'उसने पूरा पत्र पढ़ डाला — the डालना vector paints the one-dash read.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Audit a paragraph: टूटी कुर्सी खरीदी। उसने काम कर लिया। बच्चा उठ बैठा। Name each construction and its echo owner.',
          solution: [
            'Line 1: टूटी कुर्सी — the perfective participle as adjective; the echo lives on कुर्सी (f.sg टूटी).',
            'Line 2: काम कर लिया — the लेना vector; the benefit flows IN (to उस).',
            'Line 3: उठ बैठा — the sudden-start frame; the vector pair उठ+बैठ on the child.',
            'Check: one adjective-participle, two vector frames — no finite verb in line 1, all vectors perfective.',
            'Hence the paragraph exercises three of the census\u2019s five components.',
          ],
          answer: 'perfective adjective (echo on कुर्सी) / लेना-vector / sudden-start frame.',
        },
        {
          q: 'Prove the 19-cell total from the census components, and name the two components that share a form.',
          solution: [
            'List: imperfective grid 4, perfective grid 4, agentive cells 3, vector frames 6, benefactive lines 2.',
            'Sum: 4 + 4 + 3 + 6 + 2 = 19.',
            'Take the sharing: the imperfective f.pl cell and f.sg cell both carry दौड़ती — the two sharing components.',
            'Check: the perfective grid runs its own 4 cells on the टूट root (no sharing claimed there in the drill).',
            'Hence 19 cells, one documented sharing — the census closes.',
          ],
          answer: '19 = 4+4+3+6+2; the sharing pair is the imperfective\u2019s f.sg/f.pl दौड़ती.',
          figures: [{ caption: 'The 6-vector census countable, two sharing forms marked.', svg: hin3CSol3('Solution figure of the six vector census frames countable in a grid with the benefactive pair highlighted') }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Compose a 3-line mini-story using: (1) an imperfective participle as adjective, (2) a कर देना frame, (3) an agentive. Label each.',
          solution: [
            'Line 1 (imperfective adjective): पढ़ता बच्चा खिड़की के पास बैठा था (paṛhtā baccā khiṛkī ke pās baiṭhā thā, the studying child sat by the window).',
            'Line 2 (कर देना): उसकी बहन ने उसके लिए चाय बना दी (his sister made tea FOR HIM — the out-benefit frame).',
            'Line 3 (agentive): पढ़ने वाला लड़का मुस्कुराया (the reading boy smiled — the mint modifying a noun).',
            'Check: three masks of two roots, all echoes lawful.',
            'Hence the census now lives in prose.',
          ],
          answer: 'पढ़ता बच्चा… / चाय बना दी / पढ़ने वाला लड़का — adjective, out-vector, agentive.',
        },
        {
          q: 'Derive the family tree in words: given a new root चल (cal, walk), predict its three participle masks and one vector frame with जाना.',
          solution: [
            'Imperfective: चलता/चलती/चलते (caltā/caltī/calte) — the -त family on the new root.',
            'Perfective: चला/चली (calā/calī) — the -या family; note the root-final vowel absorbing the या.',
            'Agentive: चलने वाला (calne vālā) — the oblique infinitive + वाला.',
            'Vector frame: चला जाना (calā jānā) — the जाना vector on the perfective: went-along, kept moving.',
            'Hence the tree is productive: any root mints all three masks plus frames — the census is a machine.',
          ],
          answer: 'चलता/चलती/चलते; चला/चली; चलने वाला; चला जाना — the mint generalises.',
        },
      ] },
    ] },
  ],
}

export const lessonHin304: Lesson = {
  id: 'hin-conjunctive-participle',
  number: '3.4',
  title: 'The Conjunctive Participle\u2019s Craft',
  concepts: [
    'the -कर mint: root + कर, 8 drilled chains',
    'the sequencing law: the कर action precedes the main verb',
    'the means sense: पैदल जा कर — by doing, the instrument',
    'the ne-spanning law: one ने covers both clauses',
    'the colloquial -के variant vs the written -कर',
    'the craft total: 16 drilled frames',
  ],
  objectives: [
    'Mint the -कर chain of any root and read its two jobs (sequence, means).',
    'Order two actions correctly around कर in narration.',
    'Span the ergative ने across both clauses with one marker.',
    'Choose the written -कर register over the colloquial -के in exam work.',
  ],
  prerequisites: ['hin-participles-compounds'],
  sources: ['hin-ch03-ground'],
  blocks: [
    { kind: 'heading', text: 'The Having-Done Engine' },
    { kind: 'para', text: 'Chapter 3\u2019s closing engine is the smallest and the most used: the conjunctive participle — the \u201chaving done\u201d form. Take a root, bolt on कर (kar, the perfective of करना, to do), and you hold a clause-link: खा कर (khā kar, having eaten), पढ़ कर (paṛh kar, having read), जा कर (jā kar, having gone), आ कर (ā kar, having come), देख कर (dekh kar, having seen), सुन कर (sun kar, having heard), उठ कर (uṭh kar, having risen), बैठ कर (baiṭh kar, having sat). The mint is the 8-chain census of this lesson, and its grammar is two jobs: SEQUENCE (the कर action happened BEFORE the main verb\u2019s) and MEANS (the कर action is HOW the main action was carried out). Two jobs, one form, sixteen drilled frames — and the form appears in nearly every third sentence of natural Hindi narration, which is why the chapter closes on it: it is the hinge between Hindi\u2019s clauses.' },
    { kind: 'callout', tone: 'definition', title: 'The conjunctive participle (समानाधिकरण कृदन्त) — the formal definition', text: 'The conjunctive participle is an indeclinable verb form — root + कर — that links a preceding action to the main clause. It shares its SUBJECT with the main verb (the same doer runs both actions) and fixes the कर action\u2019s time as BEFORE the main verb\u2019s. Because it never inflects — no gender, no number, no person — it is the one verb-form in the language with no echo at all. In the ergative windows the कर chain rides under the main clause\u2019s single ने (the ne-spanning law). The colloquial register runs a -के variant (बैठके for बैठकर); the written standard keeps कर.' },
    { kind: 'para', text: 'The sequencing law first, on the census\u2019s star drill: खाना खा कर सो गया (khānā khā kar so gayā, having eaten dinner, he went to sleep). The order is fixed by the grammar, not by habit: whatever sits before कर happened FIRST, and the main verb happened SECOND. Read the three drilled chains as a timeline exercise: खाना खा कर सो गया — eat, then sleep; पत्र पढ़ कर मुस्कुराया (patra paṛh kar muskurāyā) — read the letter, then smile; बाज़ार जा कर सब्ज़ी लाया (bāzār jā kar sabzī lāyā) — go to the market, then bring vegetables. English speakers must fight their instinct to mirror "after" clauses — Hindi\u2019s कर chain states the earlier action and lets the order do the work of the conjunction. The line between the actions is the grammar itself.' },
    { kind: 'para', text: 'The taxonomy walk shows the chain\u2019s neutrality: it rides under ANY main verb. With an intransitive main verb the sentence keeps plain agreement \u2014 \u0932\u0921\u093c\u0915\u093e \u0916\u093e \u0915\u0930 \u0938\u094b \u0917\u092f\u093e (the boy ate and then slept \u2014 \u0938\u094b\u092f\u093e echoes the boy, no \u0928\u0947). With a transitive main verb in a perfective window the ergative lands once \u2014 \u0909\u0938\u0928\u0947 \u0916\u093f\u0921\u093c\u0915\u0940 \u0916\u094b\u0932 \u0915\u0930 \u0916\u093e\u0928\u093e \u0916\u093e\u092f\u093e (having opened the window, he ate \u2014 \u0916\u093e\u092f\u093e echoing the masculine food, one \u0928\u0947 spanning both actions). With a future main verb the \u0917 promise rides the main verb \u2014 \u0916\u093e \u0915\u0930 \u0938\u094b\u090f\u0917\u093e (having eaten, he WILL sleep). And with a continuous main verb the \u0930\u0939\u093e carrier closes the sentence. The chain itself never changes in any of the four frames: the invariant holds while every lesson of this chapter plays around it.' },
    { kind: 'figure', caption: 'The -कर machine: the 8-chain census, every chain root + कर with its IAST and gloss — the mint that never varies.', svg: hin3DFig1('The kar machine with eight chains: khaa kar, paRha kar, jaa kar, aa kar, dekh kar, sun kar, uTh kar and baiTh kar numbered as the census') },
    { kind: 'heading', text: 'The Means Sense' },
    { kind: 'para', text: 'The second job drops the timeline and carries the INSTRUMENT: जा कर with a means-word names HOW the going happened. The census runs three travel frames: पैदल जा कर (paidal jā kar, going on foot), बस में जा कर (bas meṃ jā kar, going by bus), ट्रेन में जा कर (ṭren meṃ jā kar, going by train). The chain itself is constant — जा कर — and only the means-word changes; the sense reads as \u201cby going\u201d: पैदल जा कर पहुँचा (paidal jā kar pahuñcā, he arrived by walking). English splits this job across \u201cby\u201d and gerunds; Hindi keeps one engine and lets the means-word ride in front. The means sense also explains why the कर chain feels so natural with manner words: दौड़ते हुए uses the related हुए form for simultaneity, but the by-means-of frame belongs to कर — the instrument\u2019s marker.' },
    { kind: 'para', text: 'The instruction register is where the chain earns its daily bread: recipes, directions and how-to speech run on \u0915\u0930 chains almost exclusively. A recipe line \u2014 \u0924\u0947\u0932 \u0917\u0930\u094d\u092e \u0915\u0930 \u0915\u0930 \u092a\u094d\u092f\u093e\u091c\u093c \u0921\u093e\u0932\u094b (having heated the oil, add the onions) \u2014 compresses two steps into one breath, and a five-step sequence reads as one sentence: \u0927\u094b \u0915\u0930, \u0915\u093e\u091f \u0915\u0930, \u0928\u092e\u0915 \u0932\u0917\u093e \u0915\u0930 \u0926\u092c\u093e \u0926\u094b. The direction frame works the same: \u0938\u0940\u0927\u093e \u091a\u0932 \u0915\u0930 \u0926\u093e\u0908\u0902 \u092e\u0941\u095c\u0928\u093e (having gone straight, turn right). Boards occasionally set a recipe-comprehension item precisely because the chain-order reading is the skill: whichever step carries \u0915\u0930 happens before the step that follows. Learn to read the register and the whole how-to genre of Hindi opens at once.' },
    { kind: 'para', text: 'The anchor-first reading strategy makes long sentences cheap. Find the main verb first \u2014 it carries the tense, the echo and the \u0928\u0947 window \u2014 then walk backwards through the \u0915\u0930 chains, which are all earlier actions stacked in order. \u0932\u0921\u093c\u0915\u093e \u0909\u0920 \u0915\u0930, \u0939\u093e\u0925 \u0927\u094b \u0915\u0930, \u0928\u093e\u0936\u094d\u0924\u093e \u0916\u093e \u0915\u0930 \u0938\u094d\u0915\u0942\u0932 \u0917\u092f\u093e parses in seconds once \u0938\u094d\u0915\u0942\u0932 \u0917\u092f\u093e is found: woke, washed, ate breakfast, went to school. The front-to-back parse is how beginners drown; the anchor-first parse is how fluent readers move. News Hindi and story prose both run multi-chain sentences exactly of this shape, and the boards\u2019 long comprehension passages are built on the same skeleton.' },
    { kind: 'para', text: 'Narrative prose runs the chain at full density, and reading it trains the ear faster than any drill. Open a Hindi story \u2014 Premchand\u2019s simplest tales are the classic recommendation \u2014 and the first paragraph will carry several chains: \u0918\u0930 \u092a\u0939\u0941\u0901\u091a \u0915\u0930 (arriving home), \u092b\u091f\u093e\u092b\u091f \u0939\u093e\u0925 \u0927\u094b \u0915\u0930 (hurriedly washing hands), \u0925\u093e\u0932\u0940 \u092c\u0928\u093e \u0915\u0930 \u092c\u0948\u0920 \u0917\u092f\u093e (laying the plate and sitting down). Each chain marks a beat in the scene\u2019s timeline, and the reader who parses them in order reconstructs the action exactly as the author laid it. This is also why the translation exercises reward chain-preserving: a Hindi paragraph rendered sentence-by-sentence loses its rhythm, but rendered chain-by-chain keeps both the events and their order intact.' },
    { kind: 'para', text: 'The same-subject law keeps the two jobs honest: whatever doer runs the main verb runs the कर chain too — खा कर सो गया is one person eating and sleeping, not two. When the doers differ, Hindi switches machinery (the जब clause, or full sentences), and the boards test exactly this boundary: a कर chain with two different doers is the classic wrong-answer construction. And the same-subject law sets up the ne-spanning law: since the doer is ONE, the ergative ने of the main clause licenses the whole compound sentence with a single marker.' },
    { kind: 'para', text: 'The boundary drill: three verdicts in a row. \u092e\u0948\u0902\u0928\u0947 \u0939\u093e\u0925 \u0927\u094b \u0915\u0930 \u0916\u093e\u0928\u093e \u0916\u093e\u092f\u093e \u2014 one doer, chain lawful, one \u0928\u0947. \u092e\u093e\u0901 \u0928\u0947 \u0916\u093e\u0928\u093e \u092c\u0928\u093e\u092f\u093e, \u092c\u091a\u094d\u091a\u093e \u0938\u094b \u0917\u092f\u093e \u2014 two doers, the chain is FORBIDDEN, and the \u091c\u092c clause or two full sentences take over. \u0932\u0921\u093c\u0915\u0940 \u0917\u093e\u0928\u093e \u0917\u093e \u0915\u0930 \u0928\u0943\u0924\u094d\u092f \u0915\u0930\u0928\u0947 \u0932\u0917\u0940 \u2014 one doer again (she sang, then began to dance), the chain lawful. The audit is fast because the doer test is semantic: WHO did the \u0915\u0930 action? The same WHO as the main verb \u2192 chain; anyone else \u2192 no chain. That one question settles every joining decision the boards set.' },
    { kind: 'para', text: 'The tense question on chains has a one-line answer worth pinning: the chain NEVER carries tense \u2014 the main verb owns it all. \u0916\u093e \u0915\u0930 \u0938\u094b\u092f\u093e (ate then slept), \u0916\u093e \u0915\u0930 \u0938\u094b\u090f\u0917\u093e (will eat then sleep), \u0916\u093e \u0915\u0930 \u0938\u094b \u0930\u0939\u093e \u0939\u0948 (has eaten and is sleeping) \u2014 the chain \u0916\u093e \u0915\u0930 is identical in all three; only the main verb moved through past, future and continuous. The audit follows: a \u0917 or \u0924\u093e or \u0930\u0939\u093e on the CHAIN itself is an error. Boards test this as the \u0938\u0939\u0940 \u0930\u0942\u092a item \u2014 and the honest reflex is: tense lives on the anchor, the chain stays timeless.' },
    { kind: 'figure', caption: 'The sequencing timeline: three drilled chains with the कर action preceding the main verb — the order is the grammar.', svg: hin3DFig2('The sequencing timeline with three chains: khaanaa khaa kar so gayaa, patra paRha kar muskurraayaa and baazaar jaa kar sabzi laayaa showing first-then order arrows') },
    { kind: 'table', caption: 'The craft census: 16 drilled frames across 4 sets — the mint, the sequencings, the ne-spans and the means frames.', head: ['set', 'frames', 'members'], rows: [
      ['the -\u0915\u0930 mint', '8', '\u0916\u093e \u0915\u0930, \u092a\u0922\u093c \u0915\u0930, \u091c\u093e \u0915\u0930, \u0906 \u0915\u0930, \u0926\u0947\u0916 \u0915\u0930, \u0938\u0941\u0928 \u0915\u0930, \u0909\u0920 \u0915\u0930, \u092c\u0948\u0920 \u0915\u0930'],
      ['the sequencings', '3', '\u0916\u093e\u0928\u093e \u0916\u093e \u0915\u0930 \u0938\u094b \u0917\u092f\u093e; \u092a\u0924\u094d\u0930 \u092a\u0922\u093c \u0915\u0930 \u092e\u0941\u0938\u094d\u0915\u0941\u0930\u093e\u092f\u093e; \u092c\u093e\u091c\u093c\u093e\u0930 \u091c\u093e \u0915\u0930 \u0938\u092c\u094d\u091c\u093c\u0940 \u0932\u093e\u092f\u093e'],
      ['the ne-spans', '2', '\u092e\u0948\u0902\u0928\u0947 \u0939\u093e\u0925 \u0927\u094b \u0915\u0930 \u0916\u093e\u0928\u093e \u0916\u093e\u092f\u093e; \u0909\u0938\u0928\u0947 \u0915\u093f\u0924\u093e\u092c \u092c\u0902\u0926 \u0915\u0930 \u0938\u094b \u0917\u092f\u093e'],
      ['the means frames', '3', '\u092a\u0948\u0926\u0932 \u091c\u093e \u0915\u0930; \u092c\u0938 \u092e\u0947\u0902 \u091c\u093e \u0915\u0930; \u091f\u094d\u0930\u0947\u0928 \u092e\u0947\u0902 \u091c\u093e \u0915\u0930'],
    ] },
    { kind: 'heading', text: 'The ne-Spanning Law' },
    { kind: 'para', text: 'Lesson 3.2\u2019s ergative meets its widest application here. When a ne-window main clause carries a कर chain, ONE ने spans both actions: मैंने हाथ धो कर खाना खाया (maiṃne hāth dho kar khānā khāyā, having washed my hands, I ate — one मैंने licenses washing AND eating); उसने किताब बंद कर सो गया (usne kitāb baṃda kar so gayā, having closed the book, he slept). The drilled census runs 2 lines, and both carry exactly one ने — never one per clause, because the clauses share one doer and one ergative licence. The audit habit: spot the कर, count the ने, and if you find two, one of them is wrong — usually the second, bolted on by an English-trained instinct. The spanning law is also the ne-windows\u2019 widest sentence: the transitive perfective governs everything its single doer did on the way to the main verb.' },
    { kind: 'para', text: 'The chain also partners the compound verbs of lesson 3.3, and the partnership is seamless: the vector rides the MAIN verb while the chain sits before it. \u0916\u0924 \u0932\u093f\u0916 \u0915\u0930 \u092d\u0947\u091c \u0926\u093f\u092f\u093e (having written the letter, sent it off) \u2014 \u092d\u0947\u091c \u0926\u093f\u092f\u093e is the \u0926\u0947\u0928\u093e vector carrying the out-benefit; the chain \u0932\u093f\u0916 \u0915\u0930 is untouched by it. The audit habit from that lesson extends unchanged: find the main verb, read its vector shade, then read the chain as the earlier action. A sentence can carry BOTH machinery and stay parseable because each layer has its own law \u2014 the chain owns order, the vector owns shade, the ergative owns the window. Three systems, one sentence, no interference.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE grammar section tests the कर chain three ways: the वाक्य संयोजन (join the sentences) items — the expected answer is almost always a कर chain (\u201cवह सोया। पहले उसने खाना खाया।\u201d → उसने खाना खा कर सोया); the शुद्ध वाक्य items with the -के colloquialism planted for correction; and the sequence items where the options differ only in action order. CUET(UG)\u2019s comprehension rewards the ne-spanning read: a long sentence with कर and one ने parses only if you license the whole chain with the single marker. The UPSC compulsory Hindi paper\u2019s प्रयोग items ask for कर sentences in both senses (sequence and means) — the 16-frame census is the answer bank, and the same-subject law is the discriminator.' },
    { kind: 'callout', tone: 'warn', title: 'The कर chain is not a passive voice', text: 'The most persistent learner error: reading the ne-spanning sentence as passive (because English \u201chaving been washed\u201d reflexes fire). मैंने हाथ धो कर खाना खाया is ACTIVE throughout — one agent, two actions, one ने. The test: the doer of the कर action and the main verb is the SAME person, and both actions are the agent\u2019s own. If the कर action\u2019s doer were someone else, the sentence would be ungrammatical — the same-subject law forbids it. A second trap: splitting the chain into two sentences with two ने markers (मैंने हाथ धोए। मैंने खाना खाया।) — grammatical but stilted, and it loses the chain\u2019s sequencing tightness. The boards\u2019 वाक्य संयोजन items reward the chain exactly because it compresses two sentences into one clean grammar.' },
    { kind: 'heading', text: 'The ke-Variant and the Registers' },
    { kind: 'para', text: 'The colloquial register runs a second mint: के (ke) instead of कर — बैठके (baiṭhke) for बैठकर, खाके for खाकर. The drilled contrast pairs बैठकर (the written standard) against बैठके (the speech register): one chain, two dress-codes. The exam law is simple: the written answer keeps कर; the -के variant is heard in every market and film but is marked wrong in formal scripts. The historical note rides with the form: both कर and के descend from the same perfective participle family of करना, and the split is a register decision the language has carried for centuries. Learners who hear बैठके in speech and write it in exams lose a mark; learners who hear it and mentally translate to कर read both registers fluently.' },
    { kind: 'para', text: 'The chain\u2019s boundary with the simultaneous form \u2014 the \u0939\u0941\u090f construction \u2014 completes the clause-link map. \u0916\u093e\u0924\u0947 \u0939\u0941\u090f (kh\u0101te hue) means WHILE eating \u2014 simultaneity; \u0916\u093e \u0915\u0930 means AFTER or BY eating \u2014 sequence or instrument. The pair \u0926\u094c\u0921\u093c\u0924\u0947 \u0939\u0941\u090f \u0917\u093f\u0930\u093e (fell while running) against \u0926\u094c\u0921\u093c \u0915\u0930 \u0917\u093f\u0930\u093e (fell by dashing) shows the line: \u0939\u0941\u090f paints overlap, \u0915\u0930 paints order. Boards set the pair as a one-mark discrimination item, and the honest reflex is to ask: do the two actions OVERLAP (\u0939\u0941\u090f) or does one FINISH before the other begins (\u0915\u0930)? The lesson\u2019s census belongs wholly to \u0915\u0930; the \u0939\u0941\u090f form belongs to chapter 4\u2019s fuller clause machinery \u2014 but the boundary is worth naming here because speech uses both, side by side, every day.' },
    { kind: 'figure', caption: 'The means board: the three travel frames — the chain constant, the means variable, the sense \u201cby going\u201d.', svg: hin3DFig3('The means board with three travel frames: paidal jaa kar on foot, bas mem jaa kar by bus and tren mem jaa kar by train') },
    { kind: 'callout', tone: 'insight', title: 'Why a no-echo form is a gift', text: 'Every other verb-form in this book carries an echo — ता/ती/ते, या/ई/ए, गा/गे/गी — and each echo is a decision the speaker must get right. The कर chain carries NO echo at all: it never inflects, never agrees, never changes. That is why it is the learner\u2019s safest joining tool and the narrator\u2019s fastest: no agreement audit needed, just the order law and the same-subject law. Linguists call such forms invariant; the learner can call them the fixed gear — the one form that never surprises. The chapter\u2019s engine-room arc ends on this note: Hindi\u2019s verb system is echo-heavy everywhere, and its one echo-free joint — the कर chain — does more sentence-glue work than any inflected form in the language.' },
    { kind: 'para', text: 'Pedagogically the invariant changes the learning order: because the chain carries no echo, it can be taught BEFORE the finer agreement laws and used immediately \u2014 which is exactly how children acquire it. A Hindi-speaking toddler says \u0916\u093e \u0915\u0930 \u0938\u094b \u0917\u092f\u093e years before mastering the four-cell redirect of lesson 3.2, because the chain asks nothing but the order. The classroom implication for adult learners is the same: the chain is the FIRST clause-joining tool to deploy and the LAST to worry about \u2014 order and same-subject are its only laws. Everything else in the sentence runs by the earlier lessons\u2019 engines, and the chain simply rides under them.' },
    { kind: 'para', text: 'The relative timing inside the chain also has a fixed reading: the \u0915\u0930 action is COMPLETE before the main verb begins \u2014 not merely earlier. \u0916\u093e \u0915\u0930 \u0938\u094b\u092f\u093e means the eating was FINISHED when the sleeping started; Hindi has other machinery (\u0916\u093e\u0924\u0947 \u0939\u0941\u090f, the \u0939\u0941\u090f form) for overlap. This completeness is why the chain pairs so naturally with perfective main verbs: two completed actions, one agent, ordered. The exam items that hand you \u0916\u093e \u0915\u0930 against \u0916\u093e\u0924\u0947 \u0939\u0941\u090f as options are testing exactly this: completed-first versus overlapping \u2014 one form, one meaning, no crossover.' },
    { kind: 'callout', tone: 'historical', title: 'करना\u2019s long apprenticeship', text: 'The कर chain\u2019s helper is the same करना whose perfective किया lesson 3.2 met, and its apprenticeship to clause-linking goes back to the middle period: the old absolute construction (\u201chaving done X, [agent] did Y\u201d — Sanskrit\u2019s चेतुम्-family cousin) survived Indo-Aryan\u2019s restructuring as the कर/के pair. The means sense followed the sequence sense: a chain that stated \u201cdoing X first\u201d widened to \u201cdoing X as the instrument\u201d — पैदल जा कर is literally \u201chaving-walked, went\u201d compressed to \u201cwent by foot\u201d. The -के variant is the same form\u2019s speech-register twin, the split itself a register phenomenon the grammarians of the nineteenth century already noted. The chain you drill is thus the modern face of a construction older than the language\u2019s name.' },
    { kind: 'para', text: 'The twin jobs\u2019 history explains their modern division of labour. The SEQUENCE sense is the old absolute construction\u2019s direct heir: two actions, one agent, the earlier one in a participle form \u2014 the grammar of every storytelling tradition in the language. The MEANS sense grew later, as chains attached to motion verbs widened from \u201cdid X first\u201d to \u201cdid X by\u201d \u2014 the going became the instrument of the arriving. The modern language keeps both under one form because the underlying logic is identical: the \u0915\u0930 clause is the ACTION THE MAIN ONE STANDS ON \u2014 its premise, whether in time (sequence) or in manner (means). Read any \u0915\u0930 chain with that single thought and both jobs resolve.' },
    { kind: 'para', text: 'The proverbs and courtesy idioms deserve their own line, because the chain hides inside them. \u0926\u0947\u0916 \u0915\u0930 \u092c\u094b\u0932\u0928\u093e (to speak after seeing \u2014 look before you speak), \u0938\u094b\u091a \u0915\u0930 \u0915\u0939\u0928\u093e (to say after thinking \u2014 the measured reply) and \u0938\u0941\u0928 \u0915\u0930 \u092f\u093e\u0926 \u0915\u0930\u093e\u0928\u093e (to remind after hearing) are \u0915\u0930 chains with the main verb as the moral \u2014 the muhaavaraa stock the boards draw on. The request formulas ride the chain too: \u0916\u093e \u0915\u0930 \u091c\u093e\u0928\u093e (eat before going \u2014 the host\u2019s insistence) and \u092a\u0940 \u0915\u0930 \u091c\u093e\u0928\u093e are the courtesy imperatives of every household, and the teacher\u2019s \u0938\u0941\u0928 \u0915\u0930 \u092c\u0924\u093e\u092f\u094b (listen, then tell) is the daily drill-master of the form. A learner who reads the chain reflexively already owns half the idiom list \u2014 hear a two-word verb chain, expect a moral or a manner.' },
    { kind: 'para', text: 'The chain\u2019s service to the summary register closes the set: sports commentary, minutes and report speech compress identical chains. \u0916\u0947\u0932 \u0926\u0947\u0916 \u0915\u0930 \u0932\u094c\u091f \u0932\u093f\u092f\u093e (watched the game, then took a nap) is the family register; \u092c\u0948\u0920 \u0915\u0930 \u092a\u0922\u093c\u093e (sat and studied) the student register; \u0935\u093f\u0936\u094d\u0932\u0947\u0937\u0923 \u0915\u0930 \u0915\u0930 \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u0926\u093f\u092f\u093e (analysed, then reported) the office register. One mint, three walks of life \u2014 and the exam-fresh reader who hears the chain as order-plus-completion parses all three without a second look. The chapter\u2019s engines close on that practical note: the smallest form in the grammar, doing the largest share of the daily work.' },
    { kind: 'para', text: 'A last word on the chain\u2019s exam discipline. The \u0935\u093e\u0915\u094d\u092f \u0938\u0902\u092f\u094b\u091c\u0928 items reward the chain; the \u0936\u0941\u0926\u094d\u0927 \u0935\u093e\u0915\u094d\u092f items punish the -\u0915\u0947 colloquialism and the double \u0928\u0947; and the comprehension passages test the order reading at speed. The drill habit that covers all three: write one chain sentence a day in each job \u2014 sequence, means, span \u2014 and audit it with the three laws (mint, order, same-subject). Sixty sentences in two months and the chain stops being grammar and becomes reflex \u2014 which is the chapter\u2019s real exit criterion. The verbal system\u2019s census is now complete: mint the root, stamp the tense, echo the class, redirect the object, wear the masks, and link the clauses \u2014 Hindi\u2019s verb, end to end.' },
    { kind: 'para', text: 'One closing word on the chain\u2019s universality: it serves every register without changing a letter. The child\u2019s \u0916\u093e \u0915\u0930 \u0938\u094b \u0917\u092f\u093e, the newsreader\u2019s \u0938\u092e\u0940\u0915\u094d\u0937\u093e \u0915\u0930 \u0915\u0930 \u0918\u094b\u0937\u0923\u093e \u0915\u0940, the grandmother\u2019s \u0916\u093e \u0915\u0930 \u091c\u093e\u0928\u093e and the to-do list\u2019s \u092b\u093c\u093e\u0907\u0932 \u092d\u0947\u091c \u0915\u0930 \u0938\u094b \u091c\u093e\u090f \u2014 one mint, four lives. Few forms in any language serve every speaker so evenly, and fewer still reward the learner so instantly: master the chain and every register of Hindi becomes auditable at speed. The chapter\u2019s engines are yours \u2014 the census closes, and the sentence craft of chapter 4 awaits.' },
    { kind: 'para', text: 'And a practical gift for the exercises ahead: the chain is the cheapest sentence-stretcher in the language. When a composition asks for a fuller paragraph, the fastest honest expansion is chaining \u2014 take any two short sentences you can write correctly, order their actions, and join them with \u0915\u0930. \u0935\u0939 \u092c\u093e\u091c\u093c\u093e\u0930 \u0917\u092f\u093e plus \u0938\u092c\u094d\u091c\u093c\u0940 \u0932\u093e\u0908 becomes \u0935\u0939 \u092c\u093e\u091c\u093c\u093e\u0930 \u091c\u093e \u0915\u0930 \u0938\u092c\u094d\u091c\u093c\u0940 \u0932\u093e\u0908 \u2014 instantly more fluent, still fully lawful. Examiners read chained sentences as fluency markers; the reader hears them as native rhythm. Keep the mint, keep the order, keep the single subject \u2014 and the chain will carry your prose through every exam the shelf serves.' },
    { kind: 'formula', name: 'The कर craft, compressed', latex: '\\text{chain} = \\text{root} + \\text{कर} \\; (\\text{invariant}), \\quad \\text{main verb} \\to \\text{second action}', note: 'two jobs: sequence (कर action first) and means (कर action as instrument). One subject spans both clauses; one ने licenses the whole sentence in the perfective windows; the colloquial mint runs के, the written standard कर. 8 chains + 3 sequencings + 2 ne-spans + 3 means = 16 drilled frames.' },
    { kind: 'derivation', title: 'The craft total: 8 + 3 + 2 + 3 = 16', statement: 'Derive the lesson\u2019s 16-frame census from its four drilled sets and verify the total.', steps: [
      { label: 'Count the chains', explanation: 'the -कर mint: खा कर, पढ़ कर, जा कर, आ कर, देख कर, सुन कर, उठ कर, बैठ कर = 8 chains.' },
      { label: 'Count the sequencings', explanation: 'खाना खा कर सो गया, पत्र पढ़ कर मुस्कुराया, बाज़ार जा कर सब्ज़ी लाया = 3 sequencing drills.' },
      { label: 'Count the ne-spans', explanation: 'मैंने हाथ धो कर खाना खाया, उसने किताब बंद कर सो गया = 2 spanning drills, one ने each.' },
      { label: 'Count the means frames', explanation: 'पैदल जा कर, बस में जा कर, ट्रेन में जा कर = 3 travel frames.' },
      { label: 'Sum', explanation: '8 + 3 + 2 + 3 = 16 drilled frames — the craft census.' },
      { label: 'Verify the mint law', explanation: 'all 8 chains are root + कर with zero exceptions; the -के variant is a register twin, not a ninth chain.' },
    ], result: '16 drilled frames across 4 sets — the conjunctive craft this chapter holds the learner to.' },
    { kind: 'para', text: 'A worked walk through the census closes the arithmetic. Frame set 1, the mint: 8 chains, every one root + \u0915\u0930, testable in seconds. Frame set 2, the sequencings: 3 drilled narrations whose order is the grammar \u2014 eat-then-sleep, read-then-smile, go-then-bring. Frame set 3, the ne-spans: 2 sentences whose single \u0928\u0947 licenses both clauses. Frame set 4, the means: 3 travel frames on the constant \u091c\u093e \u0915\u0930 chain. The sum is 16, and the sets are deliberately unbalanced \u2014 the mint is the biggest because it is the productive core from which the other sets are built. Every exercise in this lesson draws from exactly these 16 frames; nothing outside the census appears.' },
    { kind: 'para', text: 'The compression economics explain the genre. A two-sentence English narration \u2014 \u201cShe cooked dinner. Then she called everyone.\u201d \u2014 becomes one Hindi sentence: \u0926\u093e\u0935\u0924 \u092c\u0928\u093e \u0915\u0930 \u0938\u092c\u0915\u094b \u092c\u0941\u0932\u093e\u092f\u093e \u2014 fewer words, same events, explicit order. News Hindi compresses identically: the minister reviewed the situation and announced the package as \u092e\u093f\u0928\u0938\u094d\u091f\u0930 \u0928\u0947 \u0938\u094d\u0925\u093f\u0924\u093f \u0915\u0940 \u0938\u092e\u0940\u0915\u094d\u0937\u093e \u0915\u0930 \u0915\u0930 \u092a\u0948\u0915\u0947\u091c \u0915\u0940 \u0918\u094b\u0937\u0923\u093e \u0915\u0940 \u2014 one \u0928\u0947, one chain, one main verb. This is why the UPSC paper\u2019s translation-from-Hindi items are chain-dense: the candidate who misses a chain misses an event. The census\u2019s 16 frames are small, but the reading skill they buy is the difference between translating Hindi and reading it.' },
    { kind: 'para', text: 'One more register note completes the picture: the chain in classroom and workplace instructions. The teacher\u2019s \u0938\u0941\u0928 \u0915\u0930 \u092c\u0924\u093e\u092f\u094b (listen, then tell), the supervisor\u2019s \u0926\u0947\u0916 \u0915\u0930 \u092c\u0924\u093e\u092f\u094b (check, then report) and the doctor\u2019s \u0916\u093e \u0915\u0930 \u0926\u0935\u093e \u0932\u0947\u0928\u093e (eat, then take the medicine \u2014 the order IS the medicine) are the daily drill-masters of the form. Workplace Hindi compresses checklists the same way: \u092b\u093c\u093e\u0907\u0932 \u0916\u094b\u0932 \u0915\u0930, \u0921\u0947\u091f\u093e \u0926\u0947\u0916 \u0915\u0930, \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u092c\u0928\u093e \u0915\u0930 \u092d\u0947\u091c\u094b \u2014 four steps in one breath. The chain is thus the register of DOING \u2014 wherever Hindi organises action into steps, the \u0915\u0930 mint is the step-maker.' },
    { kind: 'para', text: 'The compression economics explain the genre. A two-sentence English narration \u2014 \u201cShe cooked dinner. Then she called everyone.\u201d \u2014 becomes one Hindi sentence: \u0926\u093e\u0935\u0924 \u092c\u0928\u093e \u0915\u0930 \u0938\u092c\u0915\u094b \u092c\u0941\u0932\u093e\u092f\u093e \u2014 fewer words, same events, explicit order. News Hindi compresses identically: the minister reviewed the situation and announced the package as \u092e\u093f\u0928\u0938\u094d\u091f\u0930 \u0928\u0947 \u0938\u094d\u0925\u093f\u0924\u093f \u0915\u0940 \u0938\u092e\u0940\u0915\u094d\u0937\u093e \u0915\u0930 \u0915\u0930 \u092a\u0948\u0915\u0947\u091c \u0915\u0940 \u0918\u094b\u0937\u0923\u093e \u0915\u0940 \u2014 one \u0928\u0947, one chain, one main verb. This is why the UPSC paper\u2019s translation-from-Hindi items are chain-dense: the candidate who misses a chain misses an event. The census\u2019s 16 frames are small, but the reading skill they buy is the difference between translating Hindi and reading it.' },
    { kind: 'example', title: 'Join two sentences with a कर chain', steps: [
      'Read the pair: उसने हाथ धोए। (he washed his hands.) फिर खाना खाया। (then he ate.)',
      'Take the law: the earlier action takes कर; the same subject spans both.',
      'Mint the chain: हाथ धो कर (having washed hands).',
      'Build the main clause with its ergative: उसने ... खाना खाया.',
      'Hence: उसने हाथ धो कर खाना खाया — one ने, one chain, the फिर absorbed into the order.',
    ], answer: 'उसने हाथ धो कर खाना खाया — the two sentences joined by the chain, the adverb retired.' },
    { kind: 'figure', caption: 'The ne-spanning diagram: two drilled sentences, each carrying exactly one ने that licenses both clauses of the chain.', svg: hin3DFig4('The ne spanning diagram with two sentences and a single ne arc covering both clauses of each chain') },
    { kind: 'heading', text: 'The Terms of the Chain' },
    { kind: 'terms', items: [
      { term: 'conjunctive participle', def: 'the root + कर link-form — invariant, no echo; the earlier action\u2019s carrier in narration and the instrument\u2019s marker in the means sense.' },
      { term: 'the sequencing law', def: 'the कर action precedes the main verb — the order is the grammar; no \u201cafter\u201d word needed.' },
      { term: 'the means sense', def: 'जा कर with a means-word (पैदल, बस में, ट्रेन में) names HOW the going happened — \u201cby doing\u201d.' },
      { term: 'the same-subject law', def: 'one doer spans both clauses; two doers need different machinery (the जब clause).' },
      { term: 'the ne-spanning law', def: 'in the perfective windows, ONE ने on the shared doer licenses the whole compound sentence — never one per clause.' },
      { term: 'बैठके', def: 'the colloquial -के variant of बैठकर — the speech register\u2019s twin mint; exams require कर.' },
      { term: 'खा कर', def: 'the census\u2019s first chain — having eaten; the pattern every other chain copies.' },
      { term: 'the invariant', def: 'the कर chain\u2019s gift: no gender, number or person — the one verb-form with no echo audit.' },
    ] },
    { kind: 'quiz', title: 'The Craft Check', items: [
      {
        q: 'खाना खा कर सो गया (khānā khā kar so gayā) — which action happened FIRST?',
        options: ['sleeping — the main verb leads', 'both together', 'the order is free', 'कर marks the second action', 'eating — the कर action precedes the main verb'],
        answer: 4,
        explain: 'The sequencing law: the कर action happened FIRST — eating, then sleeping. The chain\u2019s position before the main verb is the grammar itself; no adverb is needed, and the options that read the main verb first or the actions as simultaneous break the order law.',
      },
      {
        q: 'Which is the correct means-frame for \u201cwent by bus\u201d?',
        options: ['बस जा कर', 'बस का जा कर', 'जा कर बस', 'बस में जा कर', 'बस को जा कर'],
        answer: 3,
        explain: 'बस में जा कर — the means-word rides with its locative postposition before the constant chain जा कर. The census drills three frames (पैदल, बस में, ट्रेन में); the others either drop the postposition or scramble the chain.',
      },
      {
        q: 'मैंने हाथ धो कर खाना खाया — how many ने markers does the sentence carry?',
        options: ['two — one per clause', 'zero — कर blocks the ergative', 'one — the ने spans both clauses', 'three — one per verb and one for the object', 'ने never appears with कर chains'],
        answer: 2,
        explain: 'The ne-spanning law: one ने on the shared doer licenses the whole compound sentence — मैंने covers washing AND eating. Two ने markers is the classic error; zero breaks the perfective window; and कर never blocks the ergative — it rides under the main clause\u2019s licence.',
      },
      {
        q: 'उसने किताब बंद कर सो गया — the कर chain here carries which job?',
        options: ['the sequencing sense — closed first, then slept', 'the means sense — by closing', 'the passive voice', 'a question marker', 'the future marker'],
        answer: 0,
        explain: 'This is the sequence job: the closing happened first, the sleeping second. The means sense (जा कर with a travel frame) names the instrument of the MAIN action; here the chain is a first event, not an instrument. And the sentence stays active — one doer, two actions, one ने.',
      },
      {
        q: 'The colloquial variant of बैठकर heard in speech is…',
        options: ['बैठना', 'बैठता', 'बैठेंगे', 'बैठके', 'बैठा कर'],
        answer: 3,
        explain: 'बैठके is the speech register\u2019s twin mint of बैठकर — one chain, two dress-codes. The written standard and the exam answer keep कर; बैठता is the imperfective participle, बैठेंगे a future, and बैठा कर is not an attested variant.',
      },
    ] },
    { kind: 'exercises', title: 'The Chain Drill', sets: [
      { level: 'L1', questions: [
        {
          q: 'Mint the कर chain of देखना (to see) and उठना (to rise), with IAST.',
          solution: [
            'Take the mint: root + कर.',
            'So, देख → देख कर (dekh kar, having seen) and उठ → उठ कर (uṭh kar, having risen).',
            'Check the census: both chains are among the 8 drilled (chains 5 and 7).',
            'Note the invariance: no gender, no number — the same form serves every doer.',
            'Hence the mint is mechanical: root + कर, nothing else.',
          ],
          answer: 'देख कर (dekh kar) / उठ कर (uṭh kar) — root + कर.',
        },
        {
          q: 'Order the actions: \u201c(1) read the book, (2) sleep\u201d into one कर-chain sentence (subject: लड़का).',
          solution: [
            'Take the sequencing law: the FIRST action takes कर.',
            'Mint the chain: किताब पढ़ कर (kitāb paṛh kar, having read the book).',
            'Build the main verb: लड़का सोया (laṛkā soyā — the boy slept; intransitive, no ने, per lesson 3.2).',
            'So, लड़का किताब पढ़ कर सोया.',
            'Hence the order rides the grammar: reading chain first, sleeping main verb.',
          ],
          answer: 'लड़का किताब पढ़ कर सोया — read first, slept second.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Join with a chain: \u201cवह मुस्कुराया। पहले उसने पत्र पढ़ा।\u201d',
          solution: [
            'Identify the earlier action: reading the letter (पहले marks it).',
            'Mint the chain: पत्र पढ़ कर.',
            'Keep the main clause\u2019s ergative: उसने (the reading was transitive; the smiling carries the licence).',
            'So, उसने पत्र पढ़ कर मुस्कुराया — one ने, the पहले absorbed.',
            'Hence the two sentences are one chain: read, then smile.',
          ],
          answer: 'उसने पत्र पढ़ कर मुस्कुराया.',
        },
        {
          q: 'Give the means-frame sentence for \u201creached the city by train\u201d (subject: हम, verb पहुँचना past पहुँचे).',
          solution: [
            'Take the means census: ट्रेन में जा कर is the train frame.',
            'Build: हम ट्रेन में जा कर शहर पहुँचे (ham ṭren meṃ jā kar shahar pahuñce).',
            'Check the chain: जा कर carries the going; पहुँचे is the main verb — intransitive past, no ने.',
            'The sense: by-going, arrived — the instrument named.',
            'Hence the means frame answers HOW without an adverb.',
          ],
          answer: 'हम ट्रेन में जा कर शहर पहुँचे.',
          figures: [{ caption: 'The means frames counted, with the train frame lit.', svg: hin3DSol3('Solution figure of the means frames countable with the train frame highlighted among paidal, bas and cycle') }],
        },
        {
          q: 'Correct the register: \u201cवह बैठके खाना खाता है।\u201d for written exam use.',
          solution: [
            'Spot the colloquialism: बैठके is the -के variant.',
            'Take the exam law: the written standard keeps कर.',
            'So, वह बैठकर खाना खाता है.',
            'Note the sense: sitting, he eats — the कर chain as the accompanying pose (the means sense again).',
            'Hence one letter of register repaired: के → कर.',
          ],
          answer: 'वह बैठकर खाना खाता है — the written-standard chain.',
          figures: [{ caption: 'The register line: कर for scripts, के for speech.', svg: hin3DSol2('Solution figure of the kar versus ke register line showing baithakar as written standard and baithake as speech register') }],
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Build the ne-spanning sentence: \u201cI washed my hands, then ate.\u201d Then count the ने markers.',
          solution: [
            'Take the earlier action: hand-washing → the chain हाथ धो कर.',
            'License the perfective: the eater\u2019s ने — मैंने.',
            'Build: मैंने हाथ धो कर खाना खाया.',
            'Count: exactly ONE ने — it spans both clauses per the spanning law.',
            'Hence the sentence is licensed once; a second ने would be the classic error.',
          ],
          answer: 'मैंने हाथ धो कर खाना खाया — one ने, spanning both actions.',
        },
        {
          q: 'Two doers appear: \u201cमाँ ने खाना बनाया। बच्चा सो गया।\u201d — can these join as a कर chain? Explain and give the lawful joining.',
          solution: [
            'Run the same-subject law: the cook (माँ) and the sleeper (बच्चा) differ.',
            'Verdict: no कर chain — two doers need different machinery.',
            'Take the जब clause: जब माँ ने खाना बनाया, बच्चा सो गया (when mother cooked, the child slept).',
            'Note each clause keeps its own grammar: the ne-window on the cooking, the plain past on the sleeping.',
            'Hence the कर chain is for shared doers only — the boundary the boards test.',
          ],
          answer: 'No chain — same-subject law; use जब माँ ने खाना बनाया, बच्चा सो गया.',
        },
        {
          q: 'Read the long sentence: \u201cबहन ने चाय बना कर दद्दी को दिया।\u201d — parse both actions, the chain\u2019s job, and the ने span.',
          solution: [
            'Spot the chain: बना कर (having made) — the earlier action.',
            'Parse action 1: the sister made tea (बनाना, transitive).',
            'Parse the main verb: दिया (देना\u2019s perfective — gave, the vector verb of lesson 3.3\u2019s out-benefit).',
            'Check the ने: बहन ने — ONE marker licensing making AND giving.',
            'Hence the sentence is a ne-spanned chain with a vector main verb — three lessons in one line.',
          ],
          answer: 'बना कर (make-first) + दिया (give-main); बहन ने spans both — the out-benefit vector closing the chain.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Compose the full 4-action morning of a student as ONE sentence with three chains: wake → wash → eat → leave.',
          solution: [
            'Chain the earlier actions: उठ कर (waking), धो कर (washing), खा कर (eating).',
            'Main verb last: निकला (left) or गया (went).',
            'Build: लड़का उठ कर हाथ धो कर नाश्ता खा कर स्कूल गया (laṛkā uṭh kar hāth dho kar nāśtā khā kar skūl gayā).',
            'Check: three chains, one doer, one main verb — intransitive गया, no ने needed.',
            'Hence the chain machinery scales to any number of same-doer actions.',
          ],
          answer: 'लड़का उठ कर हाथ धो कर नाश्ता खा कर स्कूल गया — three chains, one doer.',
        },
        {
          q: 'Convert to the future: \u201cखाना खा कर सो गया\u201d → \u201chaving eaten, he WILL sleep.\u201d What carries the future?',
          solution: [
            'Keep the chain: खा कर — the invariant never changes.',
            'Send the future to the main verb: सोएगा (the ग promise, lesson 3.1).',
            'So, खाना खा कर सोएगा.',
            'Check: no ग on the chain — the carrier is always the main verb.',
            'Hence tense lives on the main clause; the chain stays timeless.',
          ],
          answer: 'खाना खा कर सोएगा — the chain invariant, the future on the main verb.',
        },
        {
          q: 'Deploy the means sense twice on one journey: walk to the station, then take the train — one sentence.',
          solution: [
            'Frame 1 (walk): पैदल स्टेशन जा कर — walking-to-the-station as the first leg.',
            'Frame 2 (train): ट्रेन में बैठ कर — or keep the means on the main verb.',
            'Build: वह पैदल स्टेशन जा कर ट्रेन में बैठ गया (vo paidal sṭeśan jā kar ṭren meṃ baiṭh gayā).',
            'Check the order: walking chain first, boarding main verb — the sequencing law.',
            'Hence both senses cooperate in one sentence: the means word rides the chain, the order carries the story.',
          ],
          answer: 'वह पैदल स्टेशन जा कर ट्रेन में बैठ गया.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Audit: \u201cउसने खिड़की खोल कर पत्र पढ़ा।\u201d — name the chain, the main verb\u2019s class, and the ने span.',
          solution: [
            'Chain: खोल कर (having opened) — the window-opening first.',
            'Main verb: पढ़ा — पढ़ना transitive, simple past (a ne-window).',
            'Span: उसने — one ergative licensing opening AND reading.',
            'Check the objects: खिड़की (f) opened; पत्र (m) read — the main verb echoes the LETTER (पढ़ा masculine), the chain\u2019s खोल is invariant.',
            'Hence the audit confirms: chain first, echo on the main verb\u2019s object, one ने.',
          ],
          answer: 'खोल कर chain; पढ़ा transitive ne-window echoing पत्र; one ने spans both.',
        },
        {
          q: 'Translate the narrative logic: why does Hindi prefer \u201cखा कर सो गया\u201d to two sentences? Give one stylistic and one grammatical reason.',
          solution: [
            'Stylistic: the chain compresses two clauses into one breath — narration flows at speech speed.',
            'Grammatical: the chain states the ORDER structurally — no फिर/पहले adverb needed, no ambiguity.',
            'Add the licensing economy: one ने (or none) serves both clauses.',
            'Note the genre habit: Hindi storytelling runs chains in nearly every third sentence.',
            'Hence the chain is both the economy and the rhythm of Hindi narration.',
          ],
          answer: 'Compression + structural order: one breath, no adverbs, one licence.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Compose a 3-line story exercising: (1) a sequencing chain, (2) a means frame, (3) a ne-spanned chain with a transitive main verb. Label each.',
          solution: [
            'Line 1 (sequence): वह पढ़ कर हँसा (vo paṛh kar hasā — he read, then laughed; intransitive main, no ने).',
            'Line 2 (means): वह पैदल बाज़ार जा कर सब्ज़ी लाया (walking frame + bring-main).',
            'Line 3 (ne-span): उसने सब्ज़ी धो कर खाना बनाया (washed-first chain; बनाना transitive, ने spans).',
            'Check: three frames, one doer, all laws held.',
            'Hence the craft closes the chapter in prose.',
          ],
          answer: 'पढ़ कर हँसा / पैदल जा कर लाया / धो कर बनाया — sequence, means, ne-span.',
        },
        {
          q: 'Prove the 16-frame total from the census and verify the mint law across all 8 chains.',
          solution: [
            'List the sets: chains 8 (खा, पढ़, जा, आ, देख, सुन, उठ, बैठ + कर), sequencings 3, ne-spans 2, means 3.',
            'Sum: 8 + 3 + 2 + 3 = 16.',
            'Verify the mint: every chain is exactly root + कर — no affixes, no exceptions.',
            'Verify the invariance: no chain changes for any doer — the no-echo gift.',
            'Hence 16 frames on one mechanical mint — the chapter\u2019s last census closes.',
          ],
          answer: '16 = 8 + 3 + 2 + 3; all 8 chains root + कर, fully invariant.',
          figures: [{ caption: 'The chain mint and its 8 products, counted.', svg: hin3DSol1('Solution figure of the chain mint showing four roots khaa paRha jaa dekh each bolting kar to form the chains') }],
        },
      ] },
    ] },
  ],
}


export const chapter3: Chapter = {
  number: 3,
  slug: 'verbal-system',
  title: 'The Verbal System',
  summary:
    'The verb\u2019s full engine: the root and the stem\u2019s anatomy (the dhatu\u2019s craft); the tense-aspect-mood census in full (the simple past\u2019s transitive-ne rule — the ergative\u2019s Hindi surprise priced and drilled; the present habitual and its negative nahin forms; the continuous\u2019s rahaa construction; the perfect\u2019s possessive-ena geometry; the future\u2019s craft and its presumptive ga/ge/gii; the subjunctive\u2019s humility register); the imperative\u2019s three politenesses (the tu-tum-aap commands); the participles\u2019 census (the present, past, agentive — the adjectival\u2019s inflection); the compound verbs\u2019 craft (the vector\u2019s aspectual nuance — the kar dena-kar lena-kar jaana\u2019s fine shades); and the conjunctive participle\u2019s \u2019having done\u2019 engine.',
  status: 'complete',
  lessons: [lessonHin301, lessonHin302, lessonHin303, lessonHin304],
}
