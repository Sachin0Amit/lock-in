import type { Lesson } from '../../../src/data/library/types'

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

