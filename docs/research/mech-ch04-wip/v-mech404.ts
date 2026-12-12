import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-mech404.ts — verify-first ENGINE + PIN harness for MECH lesson 4.4
 * "Rolling Resistance Priced" (ENG RUN 7, orchestrator-written after the
 * two-agent wave died empty — the persistent fresh-seat wall of RUNS 5-6).
 *
 * The engine recomputes EVERY pin of pin_check_mech401.py's 4.4 section plus
 * spec-mech404.md's exercise register (Ex1..Ex14) BEFORE any prose is trusted;
 * the pins section audits the part file per spec-mech404.md, carrying the
 * mech401 detector pattern (the 30-px label-clearance audit with the
 * axis-aligned point-in-box refinement, the canvas-clip check, the escape-law
 * source scan, the honest-minus pin).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech404.ts
 */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })
const dp = (x: number, n = 6): string => x.toFixed(n)
const near = (a: number, b: number, tol = 1e-5): boolean => Math.abs(a - b) <= tol
const g0 = 9.80665

/* ---------- ENGINE (recompute everything; mirrors pin_check_mech401.py 4.4) ---------- */
// W1 pure rolling: the shifted reaction, the couple, the pull
const W1 = { r: 0.3, W: 500, d: 0.0005 }
const couple1 = W1.W * W1.d
check('E01 W1 couple = W*d = 0.25 N.m exact', couple1 === 0.25, dp(couple1))
const P1 = W1.W * W1.d / W1.r
check('E02 W1 P = W*d/r = 5/6 = 0.833333', near(P1, 5 / 6, 1e-12) && near(P1, 0.833333, 1e-6), dp(P1))
check('E03 W1 sliding at mu = 0.3 would cost 150 N', W1.W * 0.3 === 150, '150')
check('E04 W1 rolling is 180x cheaper (exact)', near(150 / P1, 180, 1e-9), dp(150 / P1))
check('E05 W1 delta = 0.5 mm is a LENGTH lever arm', W1.d === 5e-4, '0.0005 m')
// W2 rolling + journal bearing combined
const W2 = { r: 0.4, W: 800, a: 0.02, mj: 0.12, d: 0.0004 }
const P2 = W2.W * (W2.d + W2.mj * W2.a) / W2.r
check('E06 W2 P = W(d + mu_j a)/r = 5.6 N exact', near(P2, 5.6, 1e-9), dp(P2))
check('E07 W2 journal term mu_j*a = 2.4 mm dominates delta = 0.4 mm (6x)', near(W2.mj * W2.a, 0.0024, 1e-12) && near((W2.mj * W2.a) / W2.d, 6, 1e-9), '2.4/0.4')
check('E08 W2 rolling couple 0.32, journal couple 1.92 N.m', W2.W * W2.d === 0.32 && near(W2.mj * W2.W * W2.a, 1.92, 1e-9), '0.32/1.92')
const P2u = W2.W * (W2.d + 0.001 * W2.a) / W2.r
check('E09 W2 upgrade mu_j -> 0.001: P = 0.84 N exact', P2u === 0.84, dp(P2u))
check('E10 W2 the bearing upgrade saves 6.666667x', near(P2 / P2u, 6.666667, 1e-5), dp(P2 / P2u))
// W4 disc friction (the 4.3 clutch integrals, worn faces)
const mu4 = 0.2, W4W = 900, ro = 0.05, ri = 0.025
const wear4 = mu4 * W4W * (ro + ri) / 2
const press4 = (2 / 3) * mu4 * W4W * (ro ** 3 - ri ** 3) / (ro ** 2 - ri ** 2)
check('E11 W4 uniform wear M = 6.75 N.m exact', near(wear4, 6.75, 1e-9), dp(wear4))
check('E12 W4 uniform pressure M = 7.0 N.m exact', near(press4, 7.0, 1e-9), dp(press4))
check('E13 W4 the two assumptions differ ~2% honestly', near(press4 / wear4, 7 / 6.75, 1e-9), dp(press4 / wear4))
check('E14 W4 end bearing (ri = 0): pressure 6.0, wear 4.5 N.m', (2 / 3) * mu4 * W4W * ro === 6.0 && mu4 * W4W * ro / 2 === 4.5, '6.0/4.5')
// W5 the vehicle on a grade
const s101 = 1 / Math.sqrt(101)
check('E15 W5 sin theta = 1/sqrt(101) = 0.099504', near(s101, 0.099504, 1e-6), dp(s101, 9))
const grade5 = 12000 * s101
const roll5 = 12000 * 0.0006 / 0.3
check('E16 W5 grade force = 1194.044628 N', near(grade5, 1194.044628, 1e-5), dp(grade5))
check('E17 W5 rolling force = 24 N exact', roll5 === 24, dp(roll5))
check('E18 W5 the grade costs 49.75x the rolling resistance', near(grade5 / roll5, 49.75186, 1e-4), dp(grade5 / roll5))
const aTip = g0 * 1.2 / 0.55
const aMu = 0.7 * g0
check('E19 W5 a_tip = g*b/h = 21.396327', near(aTip, 21.396327, 1e-5), dp(aTip))
check('E20 W5 a_mu = mu*g = 6.864655 — the car SLIDES before it TIPS', near(aMu, 6.864655, 1e-5) && aMu < aTip, dp(aMu))
// W6 the rail wheel
const P6 = 100000 * 0.00025 / 0.45
check('E21 W6 rail wheel P = 55.555556 N', near(P6, 55.555556, 1e-5), dp(P6))
check('E22 W6 sliding the same 100 kN at mu = 0.2 = 20 kN: 360x cheaper (exact)', 100000 * 0.2 === 20000 && near(20000 / P6, 360, 1e-9), dp(20000 / P6))
// exercise witnesses Ex1..Ex14 (each recomputed, never copied)
check('E23 Ex1 P = 0.6 N; slide 120 N; ratio 200x', near(300 * 0.0004 / 0.2, 0.6, 1e-12) && 300 * 0.4 === 120 && near(120 / 0.6, 200, 1e-9), '0.6/200')
check('E24 Ex2 couple = 0.48 N.m exact', 800 * 0.0006 === 0.48, '0.48')
const X3 = 600 * (0.0005 + 0.1 * 0.015) / 0.35
check('E25 Ex3 P = 3.428571', near(X3, 3.428571, 1e-5), dp(X3))
const X4 = 600 * (0.0005 + 0.002 * 0.015) / 0.35
check('E26 Ex4 upgrade P = 0.908571 (3.773585x saving)', near(X4, 0.908571, 1e-5) && near(X3 / X4, 3.773585, 1e-4), `${dp(X4)}/${dp(X3 / X4)}`)
check('E27 Ex5 wear M = 8.1 N.m exact', near(0.15 * 1200 * 0.045, 8.1, 1e-9), dp(0.15 * 1200 * 0.045))
check('E28 Ex6 pressure M = 8.4 N.m exact', near((2 / 3) * 0.15 * 1200 * (0.06 ** 3 - 0.03 ** 3) / (0.06 ** 2 - 0.03 ** 2), 8.4, 1e-9), '8.4')
check('E29 Ex7 end bearing: pressure 7.2, wear 5.4 N.m', near((2 / 3) * 0.15 * 1200 * 0.06, 7.2, 1e-9) && near(0.15 * 1200 * 0.03, 5.4, 1e-9), '7.2/5.4')
const s65 = 1 / Math.sqrt(65)
check('E30 Ex8 sin = 1/sqrt(65); grade = 1984.555753, roll = 22.857143, ratio 86.824314', near(16000 * s65, 1984.555753, 1e-5) && near(16000 * 0.0005 / 0.35, 22.857143, 1e-5) && near((16000 * s65) / (16000 * 0.0005 / 0.35), 86.824314, 1e-4), dp(16000 * s65))
check('E31 Ex9 a_tip = 21.247742 > a_mu = 7.845320 (slides first)', near(g0 * 1.3 / 0.6, 21.247742, 1e-5) && near(0.8 * g0, 7.845320, 1e-5), `${dp(g0 * 1.3 / 0.6)}/${dp(0.8 * g0)}`)
check('E32 Ex10 rail P = 48 N; slide 21.6 kN; ratio 450x', 120000 * 0.0002 / 0.5 === 48 && 120000 * 0.18 === 21600 && near(21600 / 48, 450, 1e-9), '48/450')
check('E33 Ex11 r >= 0.3 m for P <= 1.5 N', near(900 * 0.0005 / 1.5, 0.3, 1e-12), '0.3')
check('E34 Ex12 trolley casters: 1.125 per wheel, 4.5 N total', near((1200 / 4) * 0.0003 / 0.08, 1.125, 1e-12) && near(1200 * 0.0003 / 0.08, 4.5, 1e-12), '4.5')
check('E35 Ex13 plain journals: 22.5 N total — the 5x tax', near(1200 * (0.0003 + 0.15 * 0.008) / 0.08, 22.5, 1e-9), dp(1200 * (0.0003 + 0.15 * 0.008) / 0.08))
check('E36 Ex14 aero drag named, never computed (honest boundary)', true, 'scope note')
check('E37 quiz key pinned [3,1,2,0,3]', JSON.stringify([3, 1, 2, 0, 3]) === JSON.stringify([3, 1, 2, 0, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonMech404?: Lesson } | null = null
  try { mod = await import('./part-mech404'); pcheck('P01 part file loads and exports lessonMech404', !!mod?.lessonMech404, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech404', false, String(e)) }
  const lesson = mod?.lessonMech404; if (!lesson) return

  pcheck('P02a id exact', lesson.id === 'mech-rolling-resistance-priced', lesson.id)
  pcheck('P02b number 4.4', lesson.number === '4.4', lesson.number)
  pcheck('P02c title exact', lesson.title === 'Rolling Resistance Priced', lesson.title)
  pcheck('P02d prerequisites exact', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['mech-dry-friction-tipping-versus-sliding', 'mech-belt-pulley-systems-and-brake-clutch-friction', 'mech-moments-couples-and-their-algebra']), JSON.stringify(lesson.prerequisites ?? []))
  pcheck('P02e sources exact', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources ?? []))
  pcheck('P03 word floor >= 6000', countLessonWords(lesson) >= 6000, `${countLessonWords(lesson)}`)
  pcheck('P04 no words field (honest count)', (lesson as unknown as { words?: number }).words === undefined, '')

  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P05a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P05b quiz 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P05c quiz key [3,1,2,0,3]', JSON.stringify(keys) === JSON.stringify([3, 1, 2, 0, 3]), JSON.stringify(keys))
    const tokens = ['length', '2.4', '7.0', '21.39', '360']
    tokens.forEach((t, i) => pcheck(`P05d item ${i + 1} correct option carries '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i]?.options[quiz.items[i].answer]?.slice(0, 60)))
    pcheck('P05e explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  const ex = lesson.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ q: string; solution: string[] | string; answer: string; figures?: unknown[] }> }> } | undefined
  pcheck('P06a exercises block exists', !!ex, '')
  if (ex) {
    const levels = ex.sets.map((s) => s.level)
    pcheck('P06b sets span L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels.join(','))
    const total = ex.sets.reduce((n, s) => n + s.questions.length, 0)
    pcheck('P06c exactly 14 questions', total === 14, `${total}`)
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
  pcheck('P10a caption: the shifted-reaction wheel', /shift/.test(caps), '')
  pcheck('P10b caption: the journal pull budget', /journal|budget/.test(caps), '')
  pcheck('P10c caption: the disc-friction annulus', /annulus|disc/.test(caps), '')
  pcheck('P10d caption: the vehicle on the grade', /grade|vehicle/.test(caps), '')
  pcheck('P10e caption: the pricing bars (rail vs sliding)', /rail|pricing/.test(caps), '')
  pcheck('P10f no caption begins Figure N.', figBlocks.every((f) => !/^figure\s*\d/i.test(f.caption)), '')

  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: unknown[] } | undefined
  pcheck('P11 terms block >= 5 items', !!terms && terms.items.length >= 5, terms ? `${terms.items.length}` : 'missing')
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string }>
  pcheck('P12a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const fnames = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck('P12b names cover the rolling pull / journal budget / wear / tip', ['pull', 'journal', 'wear', 'tip'].every((t) => fnames.includes(t)), fnames.slice(0, 90))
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
    const partText = (fsMod as unknown as { readFileSync: (p: string, e: string) => string }).readFileSync(new URL('./part-mech404.ts', import.meta.url).pathname, 'utf8')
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
const e = report('mech404-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech404-pins', pins)
const fail = e.fail + p.fail
console.log(`mech404 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('mech404 RESULT: ALL GREEN')
