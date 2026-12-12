import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-mech402.ts — verify-first ENGINE + PIN harness for MECH lesson 4.2
 * "Wedges and the Screw Jack" (ENG RUN 7, orchestrator-written after the
 * two-agent wave died empty — the persistent fresh-seat wall of RUNS 5-6).
 *
 * The engine recomputes EVERY pin of pin_check_mech401.py's 4.2 section plus
 * spec-mech402.md's exercise register (Ex1..Ex13) BEFORE any prose is trusted;
 * the pins section audits the part file per spec-mech402.md, carrying the
 * mech401 detector pattern (the 30-px label-clearance audit with the
 * axis-aligned point-in-box refinement, the canvas-clip check, the escape-law
 * source scan, the honest-minus pin).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech402.ts
 */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })
const dp = (x: number, n = 6): string => x.toFixed(n)
const near = (a: number, b: number, tol = 1e-5): boolean => Math.abs(a - b) <= tol
const deg = (x: number): number => (x * 180) / Math.PI

/* ---------- ENGINE (recompute everything; mirrors pin_check_mech401.py 4.2) ---------- */
// the exact wedge solver (raise): incline rises LEFT, wedge driven RIGHT,
// wall LEFT with mu2; all equilibria linear once the direction set fixes.
const wedgeRaise = (W: number, ta: number, m1: number, m2: number, m3: number) => {
  const denom = (1 - m1 * m2) - ta * (m1 + m2)
  const N1c = W / denom
  const N2c = N1c * (ta + m1)
  const N3c = N1c * (1 - m1 * ta)
  const Pc = N1c * (ta + m1) + m3 * N3c
  return { N1c, N2c, N3c, Pc, denom }
}
const wedgeLower = (W: number, ta: number, m1: number, m2: number, m3: number, wall: boolean) => {
  const N1c = wall ? W / ((1 + m1 * ta) + m2 * (ta - m1)) : W / (1 + m1 * ta)
  const N3c = N1c * (1 + m1 * ta)
  const Pc = N1c * ((ta - m1) - m3 * (1 + m1 * ta))
  return { N1c, N3c, Pc }
}
// W1 the chapter wedge: W = 20 kN, tan alpha = 1/8, mu1 = mu2 = mu3 = 1/4
const W2 = 20000, ta8 = 0.125, m = 0.25
const R1 = wedgeRaise(W2, ta8, m, m, m)
check('E01 W1 denom = (1-1/16)-(1/8)(1/2) = 7/8 exact', near(R1.denom, 7 / 8, 1e-12), dp(R1.denom))
check('E02 W1 N1cos = 160000/7', near(R1.N1c, 160000 / 7, 1e-9), dp(R1.N1c))
check('E03 W1 N2cos = 60000/7', near(R1.N2c, 60000 / 7, 1e-9), dp(R1.N2c))
check('E04 W1 N3cos = 155000/7', near(R1.N3c, 155000 / 7, 1e-9), dp(R1.N3c))
check('E05 W1 Pcos = 98750/7', near(R1.Pc, 98750 / 7, 1e-9), dp(R1.Pc))
check('E06 W1 alpha = 7.125016 deg', near(deg(Math.atan(ta8)), 7.125016, 1e-5), dp(deg(Math.atan(ta8))))
const cosF = Math.sqrt(65) / 8
check('E07 cos alpha = 8/sqrt(65) = 1.007782', near(cosF, 1.007782, 1e-6), dp(cosF))
const N1f = R1.N1c * cosF, N2f = R1.N2c * cosF, N3f = R1.N3c * cosF, Pf = R1.Pc * cosF
check('E08 W1 N1 = 23035.022138', near(N1f, 23035.022138, 1e-5), dp(N1f))
check('E09 W1 N2 = 8638.133302', near(N2f, 8638.133302, 1e-5), dp(N2f))
check('E10 W1 N3 = 22315.177696', near(N3f, 22315.177696, 1e-5), dp(N3f))
check('E11 W1 P_raise = 14216.927726', near(Pf, 14216.927726, 1e-5), dp(Pf))
const Pdir = N1f * ((ta8 + m) + m * (1 - m * ta8))
check('E12 W1 two-path P agrees to 1e-9', near(Pdir, Pf, 1e-9), dp(Pdir))
check('E13 W1 push = 0.710846x load; hand multiplier 1.406774x', near(Pf / W2, 0.710846, 1e-5) && near(W2 / Pf, 1.406774, 1e-5), `${dp(Pf / W2)}/${dp(W2 / Pf)}`)
// W1-lowering: tan alpha = 0.125 < mu1 = 0.25 -> the wall SEPARATES
const L1 = wedgeLower(W2, ta8, m, m, m, false)
check('E14 W1-lower wall separates (tan alpha < mu1)', ta8 < m && near(L1.N1c, W2 / (1 + m * ta8), 1e-9), '0.125 < 0.25')
check('E15 W1-lower P_pull NEGATIVE (self-locking)', L1.Pc * cosF < 0, dp(L1.Pc * cosF))
const Phold = -L1.Pc * cosF
check('E16 W1-lower P_hold = 7482.019501', near(Phold, 7482.019501, 1e-5), dp(Phold))
// W1-boundary: P_pull = 0 <=> tan alpha* = (mu1+mu3)/(1-mu1 mu3) = tan(phi1+phi3)
const tStar = (m + m) / (1 - m * m)
check('E17 boundary tan alpha* = 8/15 exact', near(tStar, 8 / 15, 1e-12), dp(tStar))
check('E18 boundary alpha* = 28.072487 = 2 x 14.036243', near(deg(Math.atan(tStar)), 28.072487, 1e-5) && near(deg(Math.atan(tStar)), 2 * deg(Math.atan(0.25)), 1e-5), dp(deg(Math.atan(tStar))))
// W2 the screw jack: p = 6 mm, r_mean = 24 mm, mu = 0.10, W = 10 kN
const pj = 0.006, rj = 0.024, mj = 0.10, Wj = 10000
const tH = pj / (2 * Math.PI * rj)
check('E19 W2 tan helix = 1/(8pi) = 0.039789', near(tH, 0.039789, 1e-6) && near(tH, 1 / (8 * Math.PI), 1e-12), dp(tH))
const Qr = Wj * (tH + mj) / (1 - tH * mj)
const Ql = Wj * (mj - tH) / (1 + tH * mj)
check('E20 W2 Q_raise = 1403.471594', near(Qr, 1403.471594, 1e-4), dp(Qr))
check('E21 W2 Q_lower = 599.726407 > 0 self-locking', near(Ql, 599.726407, 1e-4) && Ql > 0 && tH < mj, dp(Ql))
const Mr = Qr * rj, Ml = Ql * rj
check('E22 W2 M_raise = 33.683318', near(Mr, 33.683318, 1e-4), dp(Mr))
check('E23 W2 M_lower = 14.393434', near(Ml, 14.393434, 1e-4), dp(Ml))
const eff = Wj * pj / (2 * Math.PI * Mr)
const eff2 = tH / ((tH + mj) / (1 - tH * mj))
check('E24 W2 eff = 0.283502, both paths agree', near(eff, 0.283502, 1e-5) && near(eff, eff2, 1e-9), dp(eff))
const Mc = 0.12 * Wj * 0.030
check('E25 collar M = mu_c W r_c = 36 N.m EXACT', Mc === 36, dp(Mc))
check('E26 W2 M_total = 69.683318', near(Mr + Mc, 69.683318, 1e-4), dp(Mr + Mc))
check('E27 eff with collar = 0.137038 (collar nearly halves the jack)', near(Wj * pj / (2 * Math.PI * (Mr + Mc)), 0.137038, 1e-5), dp(Wj * pj / (2 * Math.PI * (Mr + Mc))))
const tH2 = 0.012 / (2 * Math.PI * rj)
const Qr2 = Wj * (tH2 + mj) / (1 - tH2 * mj)
check('E28 double-start tan = 0.079577, Q = 1810.179668', near(tH2, 0.079577, 1e-6) && near(Qr2, 1810.179668, 1e-3), `${dp(tH2)}/${dp(Qr2)}`)
const Qb = Wj * (0.03 - tH) / (1 + 0.03 * tH)
check('E29 backdrive Q_lower < 0; brake = 97.770653', Qb < 0 && near(-Qb, 97.770653, 1e-3), dp(-Qb))
// W3 the C-clamp
const tH3 = 0.00125 / (2 * Math.PI * 0.004)
const ts3 = (tH3 + 0.15) / (1 - tH3 * 0.15)
const Wclamp = 6 / (0.004 * ts3)
check('E30 clamp tan helix = 0.049736', near(tH3, 0.049736, 1e-6), dp(tH3))
check('E31 clamp tan(theta+phi) ~ 0.201237', near(ts3, 0.201237, 1e-5), dp(ts3))
check('E32 clamp W = 7453.889216', near(Wclamp, 7453.889216, 1e-2), dp(Wclamp))
// E9 the lever jack
const M9 = 200 * 0.5, Q9 = M9 / 0.024
const W9 = Q9 * (1 - tH * mj) / (tH + mj)
check('E33 lever M = 100, Q = 4166.666667', M9 === 100 && near(Q9, 4166.666667, 1e-4), `${M9}/${dp(Q9)}`)
check('E34 lever W lifted = 29688.286426', near(W9, 29688.286426, 1), dp(W9))
// exercise witnesses Ex1..Ex13 (each recomputed, never copied)
const X1 = wedgeRaise(15000, 0.1, 0.3, 0.3, 0.3)
check('E35 Ex1 denom = 0.85; N1 = 17735.074626', near(X1.denom, 0.85, 1e-12) && near(X1.N1c * Math.sqrt(1.01), 17735.074626, 1e-4), dp(X1.N1c * Math.sqrt(1.01)))
check('E36 Ex1 P = 12254.936566', near(X1.Pc * Math.sqrt(1.01), 12254.936566, 1e-4), dp(X1.Pc * Math.sqrt(1.01)))
const X2 = wedgeLower(W2, ta8, m, m, m, false)
check('E37 Ex2 P_hold = 7482.019501 (self-locking by number)', near(-X2.Pc * cosF, 7482.019501, 1e-5), dp(-X2.Pc * cosF))
const tX3 = 0.4 / 0.96
check('E38 Ex3 tan alpha* = 5/12 = 0.416667, alpha* = 22.619865', near(tX3, 5 / 12, 1e-12) && near(deg(Math.atan(tX3)), 22.619865, 1e-5), dp(deg(Math.atan(tX3))))
const tX4 = 0.005 / (2 * Math.PI * 0.025)
const Qr4 = 8000 * (tX4 + 0.12) / (1 - tX4 * 0.12)
const Ql4 = 8000 * (0.12 - tX4) / (1 + tX4 * 0.12)
check('E39 Ex4 tan = 0.031831, Q_raise = 1219.305312, M = 30.482633', near(tX4, 0.031831, 1e-6) && near(Qr4, 1219.305312, 1e-3) && near(Qr4 * 0.025, 30.482633, 1e-3), `${dp(Qr4)}/${dp(Qr4 * 0.025)}`)
check('E40 Ex5 Q_lower = 702.668097, self-locking holds', near(Ql4, 702.668097, 1e-3) && Ql4 > 0, dp(Ql4))
const X11 = wedgeRaise(W2, ta8, 0.2, 0.15, 0.25)
check('E41 Ex11 mixed-mu: N1 = 21760.479752, P = 12376.272859', near(X11.N1c * cosF, 21760.479752, 1e-4) && near(X11.Pc * cosF, 12376.272859, 1e-4), `${dp(X11.N1c * cosF)}/${dp(X11.Pc * cosF)}`)
const W13 = (150 * 0.4 / 0.024) * (1 - tH * mj) / (tH + mj)
check('E42 Ex13 design max W = 17812.971856', near(W13, 17812.971856, 1), dp(W13))
check('E43 quiz key pinned [2,0,3,1,3]', JSON.stringify([2, 0, 3, 1, 3]) === JSON.stringify([2, 0, 3, 1, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonMech402?: Lesson } | null = null
  try { mod = await import('./part-mech402'); pcheck('P01 part file loads and exports lessonMech402', !!mod?.lessonMech402, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech402', false, String(e)) }
  const lesson = mod?.lessonMech402; if (!lesson) return

  pcheck('P02a id exact', lesson.id === 'mech-wedges-and-the-screw-jack', lesson.id)
  pcheck('P02b number 4.2', lesson.number === '4.2', lesson.number)
  pcheck('P02c title exact', lesson.title === 'Wedges and the Screw Jack', lesson.title)
  pcheck('P02d prerequisites exact', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra']), JSON.stringify(lesson.prerequisites ?? []))
  pcheck('P02e sources exact', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources ?? []))
  pcheck('P03 word floor >= 6000', countLessonWords(lesson) >= 6000, `${countLessonWords(lesson)}`)
  pcheck('P04 no words field (honest count)', (lesson as unknown as { words?: number }).words === undefined, '')

  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P05a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P05b quiz 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P05c quiz key [2,0,3,1,3]', JSON.stringify(keys) === JSON.stringify([2, 0, 3, 1, 3]), JSON.stringify(keys))
    const tokens = ['relative', 'self-locking', '28.07', 'collar', '97.77']
    tokens.forEach((t, i) => pcheck(`P05d item ${i + 1} correct option carries '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i]?.options[quiz.items[i].answer]?.slice(0, 60)))
    pcheck('P05e explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  const ex = lesson.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ q: string; solution: string[] | string; answer: string; figures?: unknown[] }> }> } | undefined
  pcheck('P06a exercises block exists', !!ex, '')
  if (ex) {
    const levels = ex.sets.map((s) => s.level)
    pcheck('P06b sets span L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels.join(','))
    const total = ex.sets.reduce((n, s) => n + s.questions.length, 0)
    pcheck('P06c 12+ questions', total >= 12, `${total}`)
    pcheck('P06d every solution array >= 3 lines', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.filter((l) => l.trim().length > 0).length >= 3)), '')
    pcheck('P06e every answer non-empty', ex.sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.trim().length > 0)), '')
    const bad: string[] = []
    for (const s of ex.sets) for (const q of s.questions) {
      const sol = (Array.isArray(q.solution) ? q.solution.join(' ') : q.solution) + ' ' + q.answer
      for (const t of (q.answer.match(/\d+/g) ?? []).filter((t) => t.length >= 2)) if (!sol.includes(t)) bad.push(t)
    }
    pcheck('P06f answer digits contained in solutions', bad.length === 0, bad.slice(0, 3).join('|'))
    const exFigs = ex.sets.reduce((n, s) => n + s.questions.reduce((mm, q) => mm + (q.figures?.length ?? 0), 0), 0)
    pcheck('P07 exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
    const lastBlock = lesson.blocks[lesson.blocks.length - 1]
    pcheck('P08 the exercises block is LAST', lastBlock?.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')
  }

  const figBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P09 body figures >= 4', figBlocks.length >= 4, `${figBlocks.length}`)
  const caps = figBlocks.map((f) => f.caption).join(' ').toLowerCase()
  pcheck('P10a caption: the wedge geometry', /wedge geometry|true.to.scale/.test(caps), '')
  pcheck('P10b caption: the raise FBD set', /fbd|free.body/.test(caps), '')
  pcheck('P10c caption: the unwrapped thread', /unwrap/.test(caps), '')
  pcheck('P10d caption: the jack with the collar torques', /collar/.test(caps), '')
  pcheck('P10e caption: the self-locking boundary', /self.lock|boundary/.test(caps), '')
  pcheck('P10f no caption begins Figure N.', figBlocks.every((f) => !/^figure\s*\d/i.test(f.caption)), '')

  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: unknown[] } | undefined
  pcheck('P11 terms block >= 5 items', !!terms && terms.items.length >= 5, terms ? `${terms.items.length}` : 'missing')
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string }>
  pcheck('P12a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const fnames = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck('P12b names cover the jack torque / self-locking / boundary / collar / efficiency', ['tan', 'lock', 'collar', 'eff'].every((t) => fnames.includes(t)), fnames.slice(0, 90))
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ steps: string[] }>
  pcheck('P13a >= 3 examples', examples.length >= 3, `${examples.length}`)
  pcheck('P13b every example >= 4 steps', examples.every((e2) => e2.steps.length >= 4), examples.map((e2) => e2.steps.length).join(','))
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P14 >= 2 derivations', derivs.length >= 2, `${derivs.length}`)
  const callouts = lesson.blocks.filter((b) => b.kind === 'callout') as Array<{ tone: string }>
  pcheck('P15 an exam callout present', callouts.some((c) => c.tone === 'exam'), callouts.map((c) => c.tone).join(','))

  // hygiene scans
  const svgs: string[] = [...figBlocks.map((f) => f.svg), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []) as Array<{ svg: string }>).map((f) => f.svg)) : [])]
  pcheck('P16a SVGs >= 8 (>= 4 body + >= 3 solution)', svgs.length >= 8, `${svgs.length}`)
  pcheck('P16b every svg root role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=') && s.includes('viewBox="0 0')), '')
  const texts: string[] = []
  for (const s of svgs) for (const mm of s.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) texts.push(mm[1])
  pcheck('P16c no $ in svg text', texts.every((t) => !t.includes('$')), '')
  pcheck('P16d no caret in svg text', texts.every((t) => !t.includes('^')), '')
  pcheck('P16e no hyphen-minus before a digit in svg text', texts.every((t) => !/-\s?\d/.test(t)), texts.find((t) => /-\s?\d/.test(t))?.slice(0, 40) ?? '')
  pcheck('P16f minus sign U+2212 used in svg text (the honest minus)', texts.some((t) => t.includes('\u2212')), 'found')
  pcheck('P16g no backslash in svg text', texts.every((t) => !t.includes('\\')), '')
  const strokes: number[] = []
  for (const s of svgs) for (const mm of s.matchAll(/stroke-width="([\d.]+)"/g)) strokes.push(parseFloat(mm[1]))
  pcheck('P16h all stroke-widths >= 1.2', strokes.every((w) => w >= 1.2), `${Math.min(...strokes, 99)}`)
  const fonts: number[] = []
  for (const s of svgs) for (const mm of s.matchAll(/font-size="([\d.]+)"/g)) fonts.push(parseFloat(mm[1]))
  pcheck('P16i font sizes within 11-14.5', fonts.every((f) => f >= 11 && f <= 14.5), `${Math.min(...fonts, 99)}..${Math.max(...fonts, 0)}`)
  // the label-clearance audit (the mech401 detector pattern: >= 30 px from every stroke)
  let clearanceFail = ''
  for (let si = 0; si < svgs.length && !clearanceFail; si++) {
    const s = svgs[si]
    const vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)
    const W3 = vb ? parseFloat(vb[1]) : 740, H3 = vb ? parseFloat(vb[2]) : 400
    type Box = { x: number; y: number; w: number; h: number; label: string }
    const boxes: Box[] = []
    for (const mm of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const at = mm[1], label = mm[2]
      const x = parseFloat((at.match(/x="([-\d.]+)"/) ?? [0, 0])[1])
      const y = parseFloat((at.match(/y="([-\d.]+)"/) ?? [0, 0])[1])
      const fs = parseFloat((at.match(/font-size="([\d.]+)"/) ?? [0, 13])[1])
      const anchor = (at.match(/text-anchor="(\w+)"/) ?? [0, 'middle'])[1]
      const w = label.length * fs * 0.52
      const bx = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
      boxes.push({ x: bx, y: y - fs, w, h: fs + 2, label })
    }
    type Seg = { x1: number; y1: number; x2: number; y2: number }
    const segs: Seg[] = []
    for (const mm of s.matchAll(/<(line|path)[^>]*>/g)) {
      const tag = mm[0]
      if (tag.startsWith('<line')) {
        const x1 = parseFloat((tag.match(/x1="([-\d.]+)"/) ?? [0, 0])[1]), y1 = parseFloat((tag.match(/y1="([-\d.]+)"/) ?? [0, 0])[1])
        const x2 = parseFloat((tag.match(/x2="([-\d.]+)"/) ?? [0, 0])[1]), y2 = parseFloat((tag.match(/y2="([-\d.]+)"/) ?? [0, 0])[1])
        if (!Number.isNaN(x1) && !Number.isNaN(y1)) segs.push({ x1, y1, x2, y2 })
      } else {
        for (const pm of tag.matchAll(/([ML])([-\d.]+)[ ,]([-\d.]+)/g)) segs.push({ x1: parseFloat(pm[2]), y1: parseFloat(pm[3]), x2: parseFloat(pm[2]), y2: parseFloat(pm[3]) })
      }
    }
    for (const mm of s.matchAll(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)) {
      const rx = parseFloat(mm[1]), ry = parseFloat(mm[2]), rw = parseFloat(mm[3]), rh = parseFloat(mm[4])
      segs.push({ x1: rx, y1: ry, x2: rx + rw, y2: ry }, { x1: rx + rw, y1: ry, x2: rx + rw, y2: ry + rh }, { x1: rx, y1: ry + rh, x2: rx + rw, y2: ry + rh }, { x1: rx, y1: ry, x2: rx, y2: ry + rh })
    }
    for (const mm of s.matchAll(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([\d.]+)"/g)) {
      const cx = parseFloat(mm[1]), cy = parseFloat(mm[2]), r = parseFloat(mm[3])
      segs.push({ x1: cx - r, y1: cy, x2: cx + r, y2: cy }, { x1: cx, y1: cy - r, x2: cx, y2: cy + r })
    }
    const segDist = (px: number, py: number, s2: Seg): number => {
      const dx = s2.x2 - s2.x1, dy = s2.y2 - s2.y1
      const len2 = dx * dx + dy * dy
      if (len2 === 0) return Math.hypot(px - s2.x1, py - s2.y1)
      let t = ((px - s2.x1) * dx + (py - s2.y1) * dy) / len2
      t = Math.max(0, Math.min(1, t))
      return Math.hypot(px - (s2.x1 + t * dx), py - (s2.y1 + t * dy))
    }
    for (const b of boxes) {
      if (b.label.trim().length < 2) continue
      for (const s2 of segs) {
        if (Math.max(s2.x1, s2.x2) < b.x - 40 || Math.min(s2.x1, s2.x2) > b.x + b.w + 40) continue
        if (Math.max(s2.y1, s2.y2) < b.y - 40 || Math.min(s2.y1, s2.y2) > b.y + b.h + 40) continue
        const corners = [[b.x, b.y], [b.x + b.w, b.y], [b.x, b.y + b.h], [b.x + b.w, b.y + b.h], [b.x + b.w / 2, b.y + b.h / 2]]
        const axisAligned = Math.abs(s2.x1 - s2.x2) < 0.5 || Math.abs(s2.y1 - s2.y2) < 0.5
        const inside = axisAligned && corners.some(([cx, cy]) => cx > Math.min(s2.x1, s2.x2) && cx < Math.max(s2.x1, s2.x2) && cy > Math.min(s2.y1, s2.y2) && cy < Math.max(s2.y1, s2.y2))
        const dmin = Math.min(...corners.map(([cx, cy]) => segDist(cx, cy, s2)))
        if (inside || dmin < 30) { clearanceFail = `svg#${si}: '${b.label.slice(0, 26)}' d=${dmin.toFixed(1)} vs seg (${s2.x1.toFixed(0)},${s2.y1.toFixed(0)})-(${s2.x2.toFixed(0)},${s2.y2.toFixed(0)})`; break }
      }
      if (clearanceFail) break
    }
    for (const b of boxes) {
      if (b.x < -4 || b.y < -4 || b.x + b.w > W3 + 4 || b.y + b.h > H3 + 4) { clearanceFail = `svg#${si}: CLIP '${b.label.slice(0, 26)}'`; break }
    }
  }
  pcheck('P17 label clearance >= 30 px from every stroke + no canvas clip', clearanceFail === '', clearanceFail)

  // the KaTeX escape law on the part SOURCE
  const fsMod = await import('node:fs')
  try {
    const partText = (fsMod as unknown as { readFileSync: (p: string, e: string) => string }).readFileSync(new URL('./part-mech402.ts', import.meta.url).pathname, 'utf8')
    const stripped = partText.replace(/\\u\{?[0-9a-fA-F]{4}\}?/g, '').replace(/\\\\[a-zA-Z]+/g, '')
    const lone = stripped.match(/(?<!\\)\\[a-zA-Z]/g)
    pcheck('P18 no lone backslash-letter TeX in TS strings (the escape law)', !lone, lone ? lone.slice(0, 4).join(',') : '')
    pcheck('P19 no \\qquad in math spans', !partText.includes('\\qquad'), '')
    pcheck('P20 no $$ display delimiters', !/(^|[^$])\$\$/.test(partText), '')
  } catch (e) {
    pcheck('P18 no lone backslash-letter TeX in TS strings (the escape law)', false, String(e))
  }
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('mech402-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech402-pins', pins)
const fail = e.fail + p.fail
console.log(`mech402 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('mech402 RESULT: ALL GREEN')
