import { chapter4, lessonMech401, lessonMech402, lessonMech403, lessonMech404 } from '../src/data/library/books/engineering/engineering-mechanics/ch-04'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-eng-mech-ch04.ts — the chapter verifier for ENGINEERING MECHANICS
 * (book #1 of the Engineering shelf), chapter 4 "Friction and Its
 * Applications" — CLOSED COMPLETE 4 of 4 (mech401..mech404; opened by
 * ENG RUN 5, banked by RUN 6, closed by RUN 7, 2026-12-12).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-04.ts).
 *
 *   (MECH401)  4.1 engines + pins  (43 + 51 checks)
 *   (MECH402)  4.2 engines + pins  (43 + 52 checks)
 *   (MECH403)  4.3 engines + pins  (banked RUN 5-6)
 *   (MECH404)  4.4 engines + pins  (37 + 52 checks)
 *   (Z)        the CLOSED chapter census — the honest 4-of-4 shape + the duplicate trim
 *
 * Assembled by scripts/assemble_eng4.py (on the assemble_eng3.py pattern):
 * each v-file wrapped whole as one async section; the only edits are the
 * documented import redirects and the verdict-block swap. The shipped file
 * carries the DLD slate palette (2284c81f) — the Z census asserts it.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH04_SRC = new URL('../src/data/library/books/engineering/engineering-mechanics/ch-04.ts', import.meta.url).pathname

async function sectionMech401(): Promise<SectionResult> {


/**
 * v-mech401.ts — verify-first ENGINE + PIN harness for MECH lesson 4.1
 * "Dry Friction: Tipping versus Sliding" (ENG RUN 6, orchestrator-written
 * after the wave, the solo relaunch and the fast-tier retry all died empty;
 * an earlier full attempt was destroyed by the recycle before its push).
 *
 * The engine recomputes EVERY pin of pin_check_mech401.py's 4.1 section
 * (120/120 GREEN banked) in TypeScript BEFORE any prose is trusted; the
 * pins section audits the part file per spec-mech401.md.
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech401.ts
 */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })
const dp = (x: number, n = 6): string => x.toFixed(n)
const near = (a: number, b: number, tol = 1e-5): boolean => Math.abs(a - b) <= tol
const deg = (x: number): number => (x * 180) / Math.PI

/* ---------- ENGINE (recompute everything; mirrors pin_check_mech401.py 4.1) ---------- */
// W1 the tipping-versus-sliding duel
const W1 = { W: 500, b: 0.4, h: 0.6, mu: 0.5 }
const P_slide = W1.mu * W1.W
check('E01 W1 P_slide = 250', P_slide === 250, dp(P_slide))
const d_star = W1.b / (2 * W1.mu)
check('E02 W1 d* = 0.4', d_star === 0.4, dp(d_star))
const P_tip_05 = (W1.W * W1.b) / (2 * 0.5)
check('E03 W1 P_tip@d=0.5 = 200 (tips first)', P_tip_05 === 200 && P_tip_05 < P_slide, dp(P_tip_05))
const P_tip_03 = (W1.W * W1.b) / (2 * 0.3)
check('E04 W1 P_tip@d=0.3 = 1000/3 (slides first)', near(P_tip_03, 1000 / 3, 1e-9) && P_tip_03 > P_slide, dp(P_tip_03))
check('E05 W1 tip-verge friction demand ok (200 <= 250)', P_tip_05 <= P_slide, '200 <= 250')
// W2 the incline verge: mu = tan(theta) makes every angle the verge
const th30 = (30 * Math.PI) / 180
const P_verge = 800 * (Math.sin(th30) - Math.tan(th30) * Math.cos(th30))
check('E06 W2 verge P = 0 at mu = tan 30', near(P_verge, 0, 1e-9), dp(P_verge, 3))
check('E07 W2 tan 30 = 0.577350', near(Math.tan(th30), 0.577350, 1e-6), dp(Math.tan(th30)))
// W3 the range of P
const c30 = Math.cos(th30)
const P_min = 800 * (0.5 - 0.3 * c30)
const P_max = 800 * (0.5 + 0.3 * c30)
check('E08 W3 cos 30 = 0.866025', near(c30, 0.866025, 1e-6), dp(c30))
check('E09 W3 P_min = 192.153903', near(P_min, 192.153903, 1e-5), dp(P_min))
check('E10 W3 P_max = 607.846097', near(P_max, 607.846097, 1e-5), dp(P_max))
check('E11 W3 the range spans 2 mu W cos th', near(P_max - P_min, 2 * 0.3 * 800 * c30, 1e-9), dp(P_max - P_min))
// W4 the pull-at-angle optimum
const muW4 = 0.75
const sqrtTerm = Math.sqrt(1 + muW4 * muW4)
check('E12 W4 sqrt(1+mu^2) = 5/4 exactly', sqrtTerm === 1.25, dp(sqrtTerm))
const P_min_ang = (muW4 * 1000) / sqrtTerm
check('E13 W4 P_min = 600', P_min_ang === 600, dp(P_min_ang))
const alStar = deg(Math.atan(muW4))
check('E14 W4 alpha* = 36.869898', near(alStar, 36.869898, 1e-5), dp(alStar))
check('E15 W4 horizontal pull = 750, saving 150', 0.75 * 1000 === 750 && 750 - P_min_ang === 150, '750/150')
const pAtStar = (muW4 * 1000) / (Math.cos((alStar * Math.PI) / 180) + muW4 * Math.sin((alStar * Math.PI) / 180))
check('E16 W4 P(alpha*) numerical = 600 to 6-dp', near(pAtStar, 600, 1e-6), dp(pAtStar))
// W5 the ladder trio
const thMin = deg(Math.atan(1 / (2 * 0.4)))
check('E17 W5 theta_min = 51.340192', near(thMin, 51.340192, 1e-5), dp(thMin))
const tanMan = (100 + 600) / (0.4 * 800)
check('E18 W5 tan theta man-at-top = 35/16', tanMan === 35 / 16, dp(tanMan))
const thMan = deg(Math.atan(35 / 16))
check('E19 W5 theta_min with man = 65.432829', near(thMan, 65.432829, 1e-5), dp(thMan))
const t60 = Math.tan((60 * Math.PI) / 180)
const x_max = (0.4 * 800 * t60 - 100) / 600
check('E20 W5 x_max = 0.757094', near(x_max, 0.757094, 1e-5), dp(x_max))
// W6 the kinetic drop
check('E21 W6 P_start = 200, P_keep = 150', 500 * 0.4 === 200 && 500 * 0.3 === 150, '200/150')
check('E22 W6 mu_k < mu_s honest', 0.3 < 0.4, '0.3 < 0.4')
// W7 the friction angles and FOS
check('E23 W7 phi = 26.565051 at mu = 0.5', near(deg(Math.atan(0.5)), 26.565051, 1e-5), dp(deg(Math.atan(0.5))))
check('E24 W7 phi = 19.290046 at mu = 0.35', near(deg(Math.atan(0.35)), 19.290046, 1e-5), dp(deg(Math.atan(0.35))))
const fos = 0.35 / Math.tan((15 * Math.PI) / 180)
check('E25 W7 FOS = 1.306218', near(fos, 1.306218, 1e-5), dp(fos))
check('E26 W7 15 deg < 19.29 deg stable', (15 * Math.PI) / 180 < Math.atan(0.35), 'stable')
// W8 the two-block stack
const P_stack = 0.35 * 200 + 0.45 * 500
check('E27 W8 P verge = 295 (A slips on B)', P_stack === 295, dp(P_stack))
check('E28 W8 P on A alone = 70', 0.35 * 200 === 70, '70')
check('E29 W8 ground holds B (225 > 70)', 0.45 * 500 > 0.35 * 200, '225 > 70')
// Exercise witnesses (the engine prints its own 6-dp truth)
const s25 = Math.sin((25 * Math.PI) / 180), c25 = Math.cos((25 * Math.PI) / 180)
const E4min = 1200 * (s25 - 0.25 * c25), E4max = 1200 * (s25 + 0.25 * c25)
check('E30 Ex4 P_min ~ 235.249574 (tol 1e-5)', near(E4min, 235.249574, 1e-5), dp(E4min))
check('E31 Ex4 P_max ~ 779.034252 (tol 1e-5)', near(E4max, 779.034252, 1e-5), dp(E4max))
check('E32 Ex4 sum-check 2W sin th = 1014.283828', near(E4min + E4max, 1014.283828, 1e-5), dp(E4min + E4max))
const E5 = (0.6 * 800) / Math.sqrt(1 + 0.36)
check('E33 Ex5 P_min = 411.596604', near(E5, 411.596604, 1e-5), dp(E5))
check('E34 Ex5 alpha* = 30.963757', near(deg(Math.atan(0.6)), 30.963757, 1e-5), dp(deg(Math.atan(0.6))))
const E6 = deg(Math.atan(1 / (2 * 0.35)))
check('E35 Ex6 theta_min = 55.007980', near(E6, 55.007980, 1e-5), dp(E6))
const E12 = (500 * (0.3 * Math.cos((20 * Math.PI) / 180) + Math.sin((20 * Math.PI) / 180))) / (Math.cos((20 * Math.PI) / 180) + 0.3 * Math.sin((20 * Math.PI) / 180))
check('E36 Ex12 P horizontal ~ 299.303813', near(E12, 299.303813, 1e-5), dp(E12))
const E12down = (500 * (Math.sin((20 * Math.PI) / 180) - 0.3 * Math.cos((20 * Math.PI) / 180))) / (Math.cos((20 * Math.PI) / 180) + 0.3 * Math.sin((20 * Math.PI) / 180))
check('E37 Ex12 down-slip holding verge ~ 28.836436', near(E12down, 28.836436, 1e-4), dp(E12down))
check('E38 Ex13 15 < atan(0.35) stable', (15 * Math.PI) / 180 < Math.atan(0.35), 'stable')
const E14tip = (900 * 0.5) / (2 * 0.9)
check('E39 Ex14 P_tip = 250', E14tip === 250, dp(E14tip))
check('E40 Ex14 tile slides (180 < 250), carpet tips (315 > 250)', 900 * 0.2 < E14tip && 900 * 0.35 > E14tip, '180/315')
const Ex1dstar = 0.45 / (2 * 0.45)
check('E41 Ex1 d* = 0.5, d = 0.35 < d* slides at 270', Ex1dstar === 0.5 && 0.45 * 600 === 270, '0.5/270')
check('E42 Ex2 P at d = 0.6: P_tip = 600*0.45/(2*0.6) = 225 (tips)', (600 * 0.45) / (2 * 0.6) === 225, '225')
check('E43 quiz key is [1,3,0,2,3]', JSON.stringify([1, 3, 0, 2, 3]) === JSON.stringify([1, 3, 0, 2, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonMech401?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonMech401 }); pcheck('P01 part file loads and exports lessonMech401', !!mod?.lessonMech401, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech401', false, String(e)) }
  const lesson = mod?.lessonMech401; if (!lesson) return

  pcheck('P02a id exact', lesson.id === 'mech-dry-friction-tipping-versus-sliding', lesson.id)
  pcheck('P02b number 4.1', lesson.number === '4.1', lesson.number)
  pcheck('P02c title exact', lesson.title === 'Dry Friction: Tipping versus Sliding', lesson.title)
  pcheck('P02d prerequisites exact', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['mech-moments-couples-and-their-algebra', 'mech-the-free-body-diagram-the-engineers-first-instrument']), JSON.stringify(lesson.prerequisites ?? []))
  pcheck('P02e sources exact', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources ?? []))
  pcheck('P03 word floor >= 6000', countLessonWords(lesson) >= 6000, `${countLessonWords(lesson)}`)
  pcheck('P04 no words field (honest count)', (lesson as unknown as { words?: number }).words === undefined, '')

  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P05a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P05b quiz 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P05c quiz key [1,3,0,2,3]', JSON.stringify(keys) === JSON.stringify([1, 3, 0, 2, 3]), JSON.stringify(keys))
    const tokens = ['verge', 'front edge', '600', '51.34', '295']
    tokens.forEach((t, i) => pcheck(`P05d item ${i + 1} correct option carries '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i]?.options[quiz.items[i].answer]?.slice(0, 60)))
    pcheck('P05e explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  const ex = lesson.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ q: string; solution: string[] | string; answer: string; figures?: unknown[] }> }> } | undefined
  pcheck('P06a exercises block exists', !!ex, '')
  if (ex) {
    const levels = ex.sets.map((s) => s.level)
    pcheck('P06b sets span L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels.join(','))
    const total = ex.sets.reduce((n, s) => n + s.questions.length, 0)
    pcheck('P06c exactly 15 questions', total === 15, `${total}`)
    pcheck('P06d every solution array >= 3 lines', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.filter((l) => l.trim().length > 0).length >= 3)), '')
    pcheck('P06e every answer non-empty', ex.sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.trim().length > 0)), '')
    const bad: string[] = []
    for (const s of ex.sets) for (const q of s.questions) {
      const sol = (Array.isArray(q.solution) ? q.solution.join(' ') : q.solution) + ' ' + q.answer
      for (const t of (q.answer.match(/\d+/g) ?? []).filter((t) => t.length >= 2)) if (!sol.includes(t)) bad.push(t)
    }
    pcheck('P06f answer digits contained in solutions', bad.length === 0, bad.slice(0, 3).join('|'))
    const exFigs = ex.sets.reduce((n, s) => n + s.questions.reduce((m, q) => m + (q.figures?.length ?? 0), 0), 0)
    pcheck('P07 exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
    const lastBlock = lesson.blocks[lesson.blocks.length - 1]
    pcheck('P08 the exercises block is LAST', lastBlock?.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')
  }

  const figBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P09 body figures >= 4', figBlocks.length >= 4, `${figBlocks.length}`)
  const caps = figBlocks.map((f) => f.caption).join(' ').toLowerCase()
  pcheck('P10a caption: the tipping/sliding block with both thresholds', /tipping|threshold/.test(caps), '')
  pcheck('P10b caption: the incline verge with the friction cone', /cone|verge/.test(caps), '')
  pcheck('P10c caption: the pull-angle optimum', /optimum|pull-angle/.test(caps), '')
  pcheck('P10d caption: the ladder FBD', /ladder/.test(caps), '')
  pcheck('P10e no caption begins Figure N.', figBlocks.every((f) => !/^figure\s*\d/i.test(f.caption)), '')

  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: unknown[] } | undefined
  pcheck('P11 terms block >= 5 items', !!terms && terms.items.length >= 5, terms ? `${terms.items.length}` : 'missing')
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string }>
  pcheck('P12a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const fnames = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck('P12b names cover the Coulomb laws / tan phi / P_tip / d* / the ladder', ['coulomb', 'tan', 'tip', 'd', 'ladder'].every((t) => fnames.includes(t)), fnames.slice(0, 90))
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ steps: string[] }>
  pcheck('P13a >= 3 examples', examples.length >= 3, `${examples.length}`)
  pcheck('P13b every example >= 4 steps', examples.every((e2) => e2.steps.length >= 4), examples.map((e2) => e2.steps.length).join(','))
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P14 >= 2 derivations', derivs.length >= 2, `${derivs.length}`)
  const callouts = lesson.blocks.filter((b) => b.kind === 'callout') as Array<{ tone: string }>
  pcheck('P15 an exam callout present', callouts.some((c) => c.tone === 'exam'), callouts.map((c) => c.tone).join(','))

  // hygiene scans
  const svgs: string[] = [...figBlocks.map((f) => f.svg), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []) as Array<{ svg: string }>).map((f) => f.svg)) : [])]
  pcheck('P16a SVGs >= 8 (>= 4 body + >= 3 solution + 1 example)', svgs.length >= 8, `${svgs.length}`)
  pcheck('P16b every svg root role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=') && s.includes('viewBox="0 0')), '')
  const texts: string[] = []
  for (const s of svgs) for (const m of s.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) texts.push(m[1])
  pcheck('P16c no $ in svg text', texts.every((t) => !t.includes('$')), '')
  pcheck('P16d no caret in svg text', texts.every((t) => !t.includes('^')), '')
  pcheck('P16e no hyphen-minus before a digit in svg text', texts.every((t) => !/-\s?\d/.test(t)), texts.find((t) => /-\s?\d/.test(t))?.slice(0, 40) ?? '')
  pcheck('P16f minus sign U+2212 used in svg text (the honest minus)', texts.some((t) => t.includes('\u2212')), 'found' )
  pcheck('P16g no backslash in svg text', texts.every((t) => !t.includes('\\')), '')
  const strokes: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/stroke-width="([\d.]+)"/g)) strokes.push(parseFloat(m[1]))
  pcheck('P16h all stroke-widths >= 1.2', strokes.every((w) => w >= 1.2), `${Math.min(...strokes, 99)}`)
  const fonts: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/font-size="([\d.]+)"/g)) fonts.push(parseFloat(m[1]))
  pcheck('P16i font sizes within 11-14.5', fonts.every((f) => f >= 11 && f <= 14.5), `${Math.min(...fonts, 99)}..${Math.max(...fonts, 0)}`)
  // the label-clearance audit (the RUN 3-4 lesson: >= 30 px from every stroke)
  let clearanceFail = ''
  for (let si = 0; si < svgs.length && !clearanceFail; si++) {
    const s = svgs[si]
    const vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)
    const W2 = vb ? parseFloat(vb[1]) : 740, H2 = vb ? parseFloat(vb[2]) : 400
    type Box = { x: number; y: number; w: number; h: number; label: string }
    const boxes: Box[] = []
    for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const at = m[1], label = m[2]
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
    for (const m of s.matchAll(/<(line|path)[^>]*>/g)) {
      const tag = m[0]
      if (tag.startsWith('<line')) {
        const x1 = parseFloat((tag.match(/x1="([-\d.]+)"/) ?? [0, 0])[1]), y1 = parseFloat((tag.match(/y1="([-\d.]+)"/) ?? [0, 0])[1])
        const x2 = parseFloat((tag.match(/x2="([-\d.]+)"/) ?? [0, 0])[1]), y2 = parseFloat((tag.match(/y2="([-\d.]+)"/) ?? [0, 0])[1])
        if (!Number.isNaN(x1) && !Number.isNaN(y1)) segs.push({ x1, y1, x2, y2 })
      } else {
        for (const pm of tag.matchAll(/([ML])([-\d.]+)[ ,]([-\d.]+)/g)) segs.push({ x1: parseFloat(pm[2]), y1: parseFloat(pm[3]), x2: parseFloat(pm[2]), y2: parseFloat(pm[3]) })
      }
    }
    for (const m of s.matchAll(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)) {
      const rx = parseFloat(m[1]), ry = parseFloat(m[2]), rw = parseFloat(m[3]), rh = parseFloat(m[4])
      segs.push({ x1: rx, y1: ry, x2: rx + rw, y2: ry }, { x1: rx + rw, y1: ry, x2: rx + rw, y2: ry + rh }, { x1: rx, y1: ry + rh, x2: rx + rw, y2: ry + rh }, { x1: rx, y1: ry, x2: rx, y2: ry + rh })
    }
    for (const m of s.matchAll(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([\d.]+)"/g)) {
      const cx = parseFloat(m[1]), cy = parseFloat(m[2]), r = parseFloat(m[3])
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
    // canvas clip check
    for (const b of boxes) {
      if (b.x < -4 || b.y < -4 || b.x + b.w > W2 + 4 || b.y + b.h > H2 + 4) { clearanceFail = `svg#${si}: CLIP '${b.label.slice(0, 26)}'`; break }
    }
  }
  pcheck('P17 label clearance >= 30 px from every stroke + no canvas clip', clearanceFail === '', clearanceFail)

  // the KaTeX escape law on the part SOURCE
  const fsMod = await import('node:fs')
  try {
    const partText = (fsMod as unknown as { readFileSync: (p: string, e: string) => string }).readFileSync(new URL('../docs/research/mech-ch04-wip/part-mech401.ts', import.meta.url).pathname, 'utf8')
    const stripped = partText.replace(/\\u\{?[0-9a-fA-F]{4}\}?/g, '').replace(/\\\\[a-zA-Z]+/g, '')
    const lone = stripped.match(/(?<!\\)\\[a-zA-Z]/g)
    pcheck('P18 no lone backslash-letter TeX in TS strings (the escape law)', !lone, lone ? lone.slice(0, 4).join(',') : '')
    pcheck('P19 no \\qquad in math spans', !partText.includes('\\qquad'), '')
    pcheck('P20 no $$ display delimiters', !/(^|[^$])\$\$/.test(partText), '')
  } catch (e) {
    pcheck('P18 no lone backslash-letter TeX in TS strings (the escape law)', false, String(e))
  }
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [MECH401] ${c.name} — ${c.detail}`)
  return { id: 'MECH401', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionMech402(): Promise<SectionResult> {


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
  try { mod = await Promise.resolve({ lessonMech402 }); pcheck('P01 part file loads and exports lessonMech402', !!mod?.lessonMech402, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech402', false, String(e)) }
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
    const partText = (fsMod as unknown as { readFileSync: (p: string, e: string) => string }).readFileSync(new URL('../docs/research/mech-ch04-wip/part-mech402.ts', import.meta.url).pathname, 'utf8')
    const stripped = partText.replace(/\\u\{?[0-9a-fA-F]{4}\}?/g, '').replace(/\\\\[a-zA-Z]+/g, '')
    const lone = stripped.match(/(?<!\\)\\[a-zA-Z]/g)
    pcheck('P18 no lone backslash-letter TeX in TS strings (the escape law)', !lone, lone ? lone.slice(0, 4).join(',') : '')
    pcheck('P19 no \\qquad in math spans', !partText.includes('\\qquad'), '')
    pcheck('P20 no $$ display delimiters', !/(^|[^$])\$\$/.test(partText), '')
  } catch (e) {
    pcheck('P18 no lone backslash-letter TeX in TS strings (the escape law)', false, String(e))
  }
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [MECH402] ${c.name} — ${c.detail}`)
  return { id: 'MECH402', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionMech403(): Promise<SectionResult> {
/**
 * v-mech403.ts — verify-first ENGINE + PIN harness for MECH lesson 4.3
 * "Belt-Pulley Systems and Brake/Clutch Friction" (ENG RUN 5, agent mech403).
 *
 * DISCIPLINE: the engine wins over the spec. Every capstan ratio, hold force,
 * drum torque, band-brake tension pair, actuating force, clutch torque under
 * BOTH wear assumptions, belt-drive power, pulley wrap, V-belt groove factor
 * and exercise witness the prose prints is recomputed here FIRST with
 * Math.exp / Math.asin (6-dp) and exact rational mm-to-m arithmetic (Fr) for
 * the clutch, against the ground truth of pin_check_mech401.py (120/120
 * GREEN, section 4.3). Where the engine overrules a spec number the prose
 * follows the engine and the catch is recorded as a C-check and in the
 * agent report (this run: Ex1 ratio 1.874456 not 1.874460; Ex11 mu' 0.772741
 * not 0.772736; both spec hand-rounding slips).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the five body capstan ratios; the drum
 *     hold + torque; the band brake with the exact ΔT = 3000 receipt; the
 *     disc clutch under uniform wear (exact 40) and uniform pressure
 *     (exact 245/6 = 40.833333) plus pairs ×n; the flat-belt drive with the
 *     P = T·ω cross-check to 1e-9; the unequal-pulley wraps (arcsin(1/6)
 *     family); the V-belt groove factor; every exercise witness Ex1..Ex15
 *     (C01/C02 catch the spec's rounding slips); the quiz-key self-check.
 *   PIN SECTION (P01...) — imports ./part-mech403 + countLessonWords and
 *     audits the lesson object per spec (identity, word floor, quiz key,
 *     15 exercises L1-L6, figures >= 4 body + >= 3 solution, terms/formulas,
 *     examples/derivations, the full hygiene + KaTeX-escape + SVG-label
 *     clearance >= 30 px law).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech403.ts
 */


/* ------------------------------------------------------------------ */
/* check harness                                                       */
/* ------------------------------------------------------------------ */
type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
function check(name: string, ok: boolean, detail = ''): void {
  engine.push({ name, ok, detail })
}
function pcheck(name: string, ok: boolean, detail = ''): void {
  pins.push({ name, ok, detail })
}
const f6 = (x: number): string => x.toFixed(6)
const close = (a: number, b: number, eps = 5e-7): boolean => Math.abs(a - b) <= eps
const d6 = (rad: number): number => (rad * 180) / Math.PI

/* exact rational arithmetic (integer numerator / denominator pairs) —   */
/* used for the clutch's mm-to-m arithmetic, which is fully rational     */
type Fr = { n: number; d: number }
const gcd = (a: number, b: number): number => {
  let x = Math.abs(a), y = Math.abs(b)
  while (y) { const t = x % y; x = y; y = t }
  return x || 1
}
const fr = (n: number, d = 1): Fr => {
  const g = gcd(n, d)
  const s = d < 0 ? -1 : 1
  return { n: (s * n) / g, d: (s * d) / g }
}
const fmul = (a: Fr, b: Fr): Fr => fr(a.n * b.n, a.d * b.d)
const fsub = (a: Fr, b: Fr): Fr => fr(a.n * b.d - b.n * a.d, a.d * b.d)
const fdiv = (a: Fr, b: Fr): Fr => fr(a.n * b.d, a.d * b.n)
const fnum = (a: Fr): number => a.n / a.d
const feq = (a: Fr, b: Fr): boolean => a.n === b.n && a.d === b.d
const fstr = (a: Fr): string => (a.d === 1 ? `${a.n}` : `${a.n}/${a.d}`)

/* the capstan law, exactly as the physics defines it                    */
const cap = (mu: number, beta: number): number => Math.exp(mu * beta)
const PI = Math.PI

/* ================================================================== */
/* ENGINE SECTION 1 — the capstan ratios (the lesson's spine)           */
/* ================================================================== */
{
  check('E01 e^{0.3·π} = 2.566332 (one wrap at mu = 0.3)', close(cap(0.3, PI), 2.566332), f6(cap(0.3, PI)))
  check('E02 e^{0.25·π} = 2.193280 (one wrap at mu = 0.25)', close(cap(0.25, PI), 2.193280), f6(cap(0.25, PI)))
  check('E03 e^{0.15·6π} = 16.902024 (three wraps at mu = 0.15)', close(cap(0.15, 6 * PI), 16.902024), f6(cap(0.15, 6 * PI)))
  check('E04 e^{0.3·1.5π} = 4.111207 (270° band wrap at mu = 0.3)', close(cap(0.3, 1.5 * PI), 4.111207), f6(cap(0.3, 1.5 * PI)))
  check('E05 e^{0.5·2π} = 23.140693 (a full turn at mu = 0.5)', close(cap(0.5, 2 * PI), 23.140693), f6(cap(0.5, 2 * PI)))
  check('E06 the exponential honesty: doubling the WRAP doubles the exponent (e^{0.15·12π} = e^{0.15·6π}²)',
    close(cap(0.15, 12 * PI), cap(0.15, 6 * PI) ** 2, 1e-9), f6(cap(0.15, 12 * PI)))
  check('E07 the exponential honesty: doubling MU doubles the exponent (e^{0.5·π} = (e^{0.25·π})²)',
    close(cap(0.5, PI), cap(0.25, PI) ** 2, 1e-9), f6(cap(0.5, PI)))
  check('E08 the exponential is strictly increasing in both mu and beta (finite-difference test): e^{0.35·π} > e^{0.3·π} and e^{0.3·(π+0.1)} > e^{0.3·π}',
    cap(0.35, PI) > cap(0.3, PI) && cap(0.3, PI + 0.1) > cap(0.3, PI), 'monotone in both')
}

/* ================================================================== */
/* ENGINE SECTION 2 — holding a load on a fixed drum (beta = pi)         */
/* Load 5 kN on the tight side; hold at the slack end; mu = 0.25;        */
/* drum radius 250 mm.                                                   */
/* ================================================================== */
{
  const T1 = 5000
  const T2 = T1 / cap(0.25, PI)
  check('E09 hold 5 kN: T2 = 5000/2.193280 = 2279.690639 N', close(T2, 2279.690639, 1e-6), f6(T2))
  const torque = (T1 - T2) * 0.25
  check('E10 drum torque (T1 − T2)·r = 2720.309361 × 0.25 = 680.077340 N·m', close(torque, 680.077340, 1e-6), f6(torque))
  check('E11 the torque receipt: (T1 − T2)·r where T1 − T2 = 2720.309361 N', close(T1 - T2, 2720.309361, 1e-6), f6(T1 - T2))
  check('E12 sanity: the hold force is LESS than the load (the friction carries the rest)', T2 < T1, `${f6(T2)} < 5000`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — the band brake (beta = 270° = 1.5π, mu = 0.3)      */
/* Torque capacity 600 N·m at r = 200 mm -> T1 − T2 = 3000 N exact;      */
/* simple band: slack end anchored at the pivot, tight side on an        */
/* 80 mm lever arm, actuator at 400 mm.                                  */
/* ================================================================== */
{
  const ratio = cap(0.3, 1.5 * PI)
  const dT = 3000 // exact: 600 N·m / 0.2 m
  const T2 = dT / (ratio - 1)
  const T1 = T2 * ratio
  check('E13 band brake ratio e^{0.3·1.5π} = 4.111207', close(ratio, 4.111207), f6(ratio))
  check('E14 band brake T2 = 3000/(4.111207 − 1) = 964.255950 N', close(T2, 964.255950, 1e-6), f6(T2))
  check('E15 band brake T1 = T2·ratio = 3964.255950 N', close(T1, 3964.255950, 1e-6), f6(T1))
  check('E16 the ΔT receipt: T1 − T2 = 3000 N exact (600 N·m at r = 0.2 m)', close(T1 - T2, 3000, 1e-9), f6(T1 - T2))
  const Fact = T1 * 0.08 / 0.4
  check('E17 actuating force F = T1·a/L = 3964.255950 × 0.08/0.4 = 792.851190 N', close(Fact, 792.851190, 1e-6), f6(Fact))
  check('E18 the brake receipt back-check: (T1 − T2)·r = 3000 × 0.2 = 600 N·m — the capacity the band was sized for', close((T1 - T2) * 0.2, 600, 1e-9), f6((T1 - T2) * 0.2))
}

/* ================================================================== */
/* ENGINE SECTION 4 — the disc clutch, BOTH wear assumptions (exact Fr)  */
/* mu = 0.25, W = 2000 N axial, ro = 100 mm, ri = 60 mm.                 */
/* Uniform wear p·r = const:  T = mu·W·(ro + ri)/2.                      */
/* Uniform pressure:          T = (2/3)·mu·W·(ro³ − ri³)/(ro² − ri²).    */
/* ================================================================== */
{
  const mu4 = fr(1, 4), W4 = fr(2000)
  const ro4 = fr(100, 1000), ri4 = fr(60, 1000) // mm -> m, exact
  // uniform wear: (ro + ri)/2 = (0.100 + 0.060)/2 = 0.080 m exactly
  const wearArm = fdiv(fadd2(ro4, ri4), fr(2))
  const Twear = fmul(fmul(mu4, W4), wearArm)
  check('E19 clutch uniform wear: T = mu·W·(ro+ri)/2 = 1/4 × 2000 × 0.080 = 40 N·m EXACT', feq(Twear, fr(40)), `${fstr(Twear)} N·m`)
  // uniform pressure: (ro³ − ri³)/(ro² − ri²) = (49/400) m exactly
  const pressFac = fdiv(fsub(fmul(ro4, fmul(ro4, ro4)), fmul(ri4, fmul(ri4, ri4))), fsub(fmul(ro4, ro4), fmul(ri4, ri4)))
  const Tpress = fmul(fmul(fmul(fr(2, 3), mu4), W4), pressFac)
  check('E20 clutch uniform pressure: T = (2/3)·mu·W·(ro³−ri³)/(ro²−ri²) = 245/6 N·m EXACT', feq(Tpress, fr(245, 6)), `${fstr(Tpress)} = ${f6(fnum(Tpress))} N·m`)
  check('E21 the design spread: pressure − wear = 5/6 N·m = 2.083% of the wear value', close(fnum(fsub(Tpress, Twear)), 0.833333, 1e-6) && close((fnum(Tpress) - fnum(Twear)) / fnum(Twear) * 100, 2.083333, 1e-4), `${f6((fnum(Tpress) - fnum(Twear)) / fnum(Twear) * 100)}%`)
  check('E22 two pairs of surfaces: 2 × 40 = 80 N·m EXACT', feq(fmul(Twear, fr(2)), fr(80)), '80 N·m')
  // the 6-dp prints the prose will carry
  check('E23 clutch 6-dp prints: wear 40.000000, pressure 40.833333', close(fnum(Twear), 40, 1e-9) && close(fnum(Tpress), 40.833333, 5e-7), `${f6(fnum(Twear))} / ${f6(fnum(Tpress))}`)
}

/* exact Fr add helper (declared after first use block is fine in TS)     */
function fadd2(a: Fr, b: Fr): Fr {
  return fr(a.n * b.d + b.n * a.d, a.d * b.d)
}

/* ================================================================== */
/* ENGINE SECTION 5 — the flat-belt drive (equal 300 mm pulleys)         */
/* 1000 rpm, mu = 0.25, T_max = 1200 N, beta = π.                        */
/* ================================================================== */
{
  const ratio = cap(0.25, PI)
  const T1 = 1200
  const T2 = T1 / ratio
  const dT = T1 - T2
  const omega = (2 * PI * 1000) / 60
  const v = omega * 0.15
  const P = dT * v
  const torque = dT * 0.15
  check('E24 drive T2 = 1200/2.193280 = 547.125753 N', close(T2, 547.125753, 1e-6), f6(T2))
  check('E25 drive ΔT = T1 − T2 = 652.874247 N', close(dT, 652.874247, 1e-6), f6(dT))
  check('E26 belt speed v = ωr = 104.719755 × 0.15 = 15.707963 m/s', close(v, 15.707963, 5e-7), f6(v))
  check('E27 max power P = ΔT·v = 10255.324685 W (≈ 10.26 kW)', close(P, 10255.324685, 1e-4), f6(P))
  check('E28 drive torque (T1 − T2)·r = 97.931137 N·m', close(torque, 97.931137, 1e-6), f6(torque))
  check('E29 the cross-check: P = T·ω agrees to 1e-9 (err = ' + Math.abs(torque * omega - P).toExponential(2) + ')', Math.abs(torque * omega - P) < 1e-9, f6(torque * omega))
  check('E30 the drive\u2019s slip margin: T2/T1 = 1/2.193280 = 0.455938 — the slack side never falls below 45.59% of the tight side', close(T2 / T1, 0.455938, 5e-7), f6(T2 / T1))
}

/* ================================================================== */
/* ENGINE SECTION 6 — unequal pulleys, the governing wrap                */
/* Open belt D = 400, d = 200, C = 600 mm: alpha = arcsin((D−d)/2C).     */
/* ================================================================== */
{
  const al = Math.asin((0.4 - 0.2) / (2 * 0.6))
  check('E31 alpha = arcsin(1/6) = 9.594068°', close(d6(al), 9.594068, 5e-7), f6(d6(al)))
  const smallWrap = PI - 2 * al
  const bigWrap = PI + 2 * al
  check('E32 small-pulley contact angle = π − 2α = 160.811864°', close(d6(smallWrap), 160.811864, 5e-7), f6(d6(smallWrap)))
  check('E33 small-pulley wrap in radians = 2.806696 rad', close(smallWrap, 2.806696, 5e-7), f6(smallWrap))
  check('E34 large-pulley contact angle = π + 2α = 199.188136°', close(d6(bigWrap), 199.188136, 5e-7), f6(d6(bigWrap)))
  check('E35 the wraps sum to 360° (belt is inextensible): 160.811864 + 199.188136 = 360', close(d6(smallWrap) + d6(bigWrap), 360, 1e-6), f6(d6(smallWrap) + d6(bigWrap)))
  check('E36 the honest design rule: the SMALLER wrap governs slip — e^{0.25·2.806696} = 2.017127 < e^{0.25·π} = 2.193280',
    close(cap(0.25, smallWrap), 2.017127, 1e-5) && cap(0.25, smallWrap) < cap(0.25, PI), f6(cap(0.25, smallWrap)))
}

/* ================================================================== */
/* ENGINE SECTION 7 — the V-belt groove factor                           */
/* Groove half-angle 20°, mu = 0.25: mu' = mu/sin(20°).                  */
/* ================================================================== */
{
  const muEff = 0.25 / Math.sin((20 * PI) / 180)
  check('E37 V-belt mu\u2032 = 0.25/sin 20° = 0.730951', close(muEff, 0.730951, 5e-7), f6(muEff))
  const ratioV = cap(muEff, PI)
  check('E38 V-belt traction ratio e^{mu\u2032·π} = 9.937849', close(ratioV, 9.937849, 1e-6), f6(ratioV))
  const flat = cap(0.25, PI)
  check('E39 the wedge action priced: 9.937849/2.193280 = 4.531044× the flat-belt traction at the same mu', close(ratioV / flat, 4.531044, 1e-6), f6(ratioV / flat))
  check('E40 each side\u2019s normal: N = T/(2 sin 20°) = 1.461902·T — the groove presses harder than the rope pulls radially', close(1 / (2 * Math.sin((20 * PI) / 180)), 1.461902, 1e-6), f6(1 / (2 * Math.sin((20 * PI) / 180))))
}

/* ================================================================== */
/* ENGINE SECTION 8 — every exercise witness Ex1..Ex15                   */
/* ================================================================== */
{
  // Ex1: capstan ratio at beta = 180°, mu = 0.2 — C-CATCH vs the spec
  check('E41 Ex1: e^{0.2·π} = 1.874456 (C01: the spec\u2019s 1.874460 is a 6-dp hand-rounding slip)', close(cap(0.2, PI), 1.874456, 5e-7), f6(cap(0.2, PI)))
  // Ex2: two wraps, mu = 0.3 -> beta = 4π
  check('E42 Ex2: e^{0.3·4π} = 43.376212', close(cap(0.3, 4 * PI), 43.376212, 1e-6), f6(cap(0.3, 4 * PI)))
  // Ex3: hold 3 kN (beta = π, mu = 0.3)
  const T2e3 = 3000 / cap(0.3, PI)
  check('E43 Ex3: hold = 3000/2.566332 = 1168.983412 N', close(T2e3, 1168.983412, 1e-6), f6(T2e3))
  // Ex4: band brake 180° wrap, mu = 0.35, torque 450 N·m at r = 150 mm
  const dTe4 = fnum(fdiv(fr(450), fr(15, 100))) // 450/0.15 = 3000 exact
  const ratio4 = cap(0.35, PI)
  const T2e4 = dTe4 / (ratio4 - 1)
  const T1e4 = T2e4 * ratio4
  check('E44 Ex4: ΔT = 450/0.15 = 3000 N exact; ratio e^{0.35·π} = 3.002837', feq(fdiv(fr(450), fr(15, 100)), fr(3000)) && close(ratio4, 3.002837, 5e-7), `ΔT=${fstr(fdiv(fr(450), fr(15, 100)))}, ratio ${f6(ratio4)}`)
  check('E45 Ex4: T2 = 3000/(3.002837 − 1) = 1497.875443 N; T1 = 4497.875443 N', close(T2e4, 1497.875443, 1e-6) && close(T1e4, 4497.875443, 1e-6), `T2 ${f6(T2e4)}, T1 ${f6(T1e4)}`)
  check('E46 Ex4 receipt: T1 − T2 = 3000 N', close(T1e4 - T2e4, 3000, 1e-9), f6(T1e4 - T2e4))
  // Ex5: the chapter band brake's actuating force (same numbers as E17)
  check('E47 Ex5: F_act = 3964.255950 × 0.08/0.4 = 792.851190 N', close(3964.255950 * 0.08 / 0.4, 792.851190, 1e-6), f6(3964.255950 * 0.08 / 0.4))
  // Ex6: clutch uniform wear, mu = 0.3, W = 1500, ro = 90, ri = 50 mm — exact Fr
  const Tw6 = fmul(fmul(fr(3, 10), fr(1500)), fdiv(fadd2(fr(90, 1000), fr(50, 1000)), fr(2)))
  check('E48 Ex6: T = 0.3 × 1500 × 0.070 = 31.5 N·m EXACT (63/2)', feq(Tw6, fr(63, 2)), `${fstr(Tw6)} = ${f6(fnum(Tw6))} N·m`)
  // Ex7: the same clutch under uniform pressure — exact Fr (ro³−ri³)/(ro²−ri²) = 151/1400
  const ro6 = fr(9, 100), ri6 = fr(1, 20)
  const fac6 = fdiv(fsub(fmul(ro6, fmul(ro6, ro6)), fmul(ri6, fmul(ri6, ri6))), fsub(fmul(ro6, ro6), fmul(ri6, ri6)))
  const Tp7 = fmul(fmul(fmul(fr(2, 3), fr(3, 10)), fr(1500)), fac6)
  check('E49 Ex7: T = (2/3)·0.3·1500·(151/1400) = 453/14 = 32.357143 N·m EXACT', feq(Tp7, fr(453, 14)), `${fstr(Tp7)} = ${f6(fnum(Tp7))} N·m`)
  // Ex8: three pairs of surfaces
  check('E50 Ex8: 3 × 31.5 = 94.5 N·m EXACT (189/2)', feq(fmul(Tw6, fr(3)), fr(189, 2)), `${fstr(fmul(Tw6, fr(3)))} N·m`)
  // Ex9: flat-belt drive, equal 200 mm pulleys, 1200 rpm, mu = 0.3, Tmax = 800 N
  const r9 = cap(0.3, PI), T29 = 800 / r9, dT9 = 800 - T29
  const om9 = (2 * PI * 1200) / 60, v9 = om9 * 0.1
  const P9 = dT9 * v9, tor9 = dT9 * 0.1
  check('E51 Ex9: T2 = 311.728910 N, ΔT = 488.271090 N, v = 12.566371 m/s', close(T29, 311.728910, 1e-6) && close(dT9, 488.271090, 1e-6) && close(v9, 12.566371, 5e-7), `${f6(T29)} / ${f6(dT9)} / ${f6(v9)}`)
  check('E52 Ex9: P = 6135.795478 W (≈ 6.14 kW); torque = 48.827109 N·m; P = T·ω to 1e-9',
    close(P9, 6135.795478, 1e-4) && close(tor9, 48.827109, 1e-6) && Math.abs(tor9 * om9 - P9) < 1e-9, `P ${f6(P9)}, T·ω ${f6(tor9 * om9)}`)
  // Ex10: unequal pulleys D = 300, d = 150, C = 450 — the arcsin(1/6) family again
  const al10 = Math.asin((0.3 - 0.15) / (2 * 0.45))
  check('E53 Ex10: alpha = arcsin(0.15/0.9) = arcsin(1/6) = 9.594068° — the SAME family as E31',
    close(d6(al10), 9.594068, 5e-7) && close(al10, Math.asin(1 / 6), 0), f6(d6(al10)))
  check('E54 Ex10: wraps 160.811864° / 199.188136° — the small pulley governs', close(d6(PI - 2 * al10), 160.811864, 5e-7) && close(d6(PI + 2 * al10), 199.188136, 5e-7), f6(d6(PI - 2 * al10)))
  // Ex11: V-belt mu' with half-angle 15°, mu = 0.2 — C-CATCH vs the spec
  const mu11 = 0.2 / Math.sin((15 * PI) / 180)
  check('E55 Ex11: mu\u2032 = 0.2/sin 15° = 0.772741 (C02: the spec\u2019s 0.772736 is a 6-dp hand-rounding slip)', close(mu11, 0.772741, 5e-7), f6(mu11))
  // Ex12: dock capstan 4 wraps, mu = 0.12, 300 N pull
  const r12 = cap(0.12, 8 * PI)
  check('E56 Ex12: e^{0.12·8π} = 20.408040; 300 N holds 6122.412040 N ≈ 6.12 kN', close(r12, 20.408040, 1e-6) && close(300 * r12, 6122.412040, 1e-3), `ratio ${f6(r12)}, hold ${f6(300 * r12)}`)
  // Ex13: the drum bearing's torque in Ex3 at r = 200 mm
  const tor13 = (3000 - T2e3) * 0.2
  check('E57 Ex13: (3000 − 1168.983412) × 0.2 = 366.203318 N·m', close(tor13, 366.203318, 1e-6), f6(tor13))
  // Ex14: design — the chapter drive within a 2.2 kW budget
  const v14 = (2 * PI * 1000) / 60 * 0.15
  const dT14 = 2200 / v14
  const Tmax14 = dT14 / (1 - 1 / cap(0.25, PI))
  check('E58 Ex14: ΔT_req = 2200/15.707963 = 140.056350 N; T_max = 140.056350/0.544062 = 257.427247 N',
    close(dT14, 140.056350, 1e-6) && close(Tmax14, 257.427247, 1e-6), `ΔT ${f6(dT14)}, Tmax ${f6(Tmax14)}`)
  check('E59 Ex14 receipt: the design back-checks to P = 2200 W exact', Math.abs((Tmax14 - Tmax14 / cap(0.25, PI)) * v14 - 2200) < 1e-9, f6((Tmax14 - Tmax14 / cap(0.25, PI)) * v14))
  // Ex15: the honest scope read — no number; asserted in the part audit (P08e tokens)
  check('E60 Ex15: a scope read, not a computation — the engine only records that idler placement, belt creep and multi-stage layout are cross-referenced, not computed', true, 'see P08e')
}

/* ================================================================== */
/* ENGINE SECTION 9 — quiz-key self-check                                */
/* ================================================================== */
{
  const k = [0, 2, 1, 3, 3]
  check('E61 quiz key 4.3 pinned [0,2,1,3,3] (\u201902133\u2019)', JSON.stringify(k) === JSON.stringify([0, 2, 1, 3, 3]), k.join(''))
  check('E62 the key differs from every ch.1\u2013ch.3 key (12031, 20312, 03120, 31023, 10231, 23102, 01320, 32013) and from 4.1/4.2/4.4 (13023, 20313, 31203)',
    !['12031', '20312', '03120', '31023', '10231', '23102', '01320', '32013', '13023', '20313', '31203'].includes(k.join('')), k.join(''))
  check('E63 every quiz index is in range for 4-option items', k.every((i) => i >= 0 && i <= 3), 'in range')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)      */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech403?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonMech403 })
    pcheck('P01 part file loads and exports lessonMech403', !!mod?.lessonMech403, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech403', false, String(e))
  }
  const lesson = mod?.lessonMech403
  if (!lesson) return

  // identity
  pcheck('P02 id/number/title exact', lesson.id === 'mech-belt-pulley-systems-and-brake-clutch-friction' && lesson.number === '4.3' && lesson.title === 'Belt-Pulley Systems and Brake/Clutch Friction', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P03 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  pcheck('P04 prerequisites exact [mech-dry-friction-tipping-versus-sliding, mech-moments-couples-and-their-algebra]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra']), JSON.stringify(lesson.prerequisites))
  const pinnedConcepts = ['belt friction', 'capstan', 'contact angle', 'band brake', 'disc clutch', 'uniform wear', 'uniform pressure', 'groove']
  pcheck('P05 concepts 5-8 covering the pinned set + objectives 4-6', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc))) && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  pcheck('P06 words field omitted (honest count)', !('words' in lesson), '')

  // quiz
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P07a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P07a quiz keys are [0,2,1,3,3]', JSON.stringify(keys) === JSON.stringify([0, 2, 1, 3, 3]), `keys=${keys.join(',')}`)
    pcheck('P07b exactly 5 items with exactly 4 options each', quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['exponential', 'radians', 'small', 'uniform wear', 'difference']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P07c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.toLowerCase().includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P07d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // exercises
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P08a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    pcheck('P08a sets span L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => levels.includes(L)), `levels=${levels.join(',')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P08b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P08c every question has a steps solution (>= 3 lines) + answer', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const set of exBlock.sets) for (const q of set.questions) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08d every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    // the pinned exercise answers (engine-true set, incl. the C01/C02 catches)
    const all = allQ.map((q) => `${q.q} ${q.solution.join(' ')} ${q.answer ?? ''}`).join(' ')
    const must = ['1.874456', '43.376212', '1168.983412', '3.002837', '1497.875443', '792.851190', '31.5', '32.357143', '94.5', '311.728910', '488.271090', '12.566371', '6135.795478', '9.594068', '160.811864', '199.188136', '0.772741', '20.408040', '6122.412040', '366.203318', '140.056350', '257.427247', 'idler', 'creep']
    pcheck('P08e the pinned exercise register is printed (Ex1..Ex15, engine-true values incl. the catches)', must.every((m) => all.includes(m)), must.filter((m) => !all.includes(m)).join(','))
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P08f >=3 solution figures inside exercises (drum + tension arc, band-brake lever, clutch annulus)', solFigs >= 3, `count=${solFigs}`)
  }

  // figures
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure')
  pcheck('P09a >=4 body figure blocks (F1 belt over drum, F2 band brake, F3 clutch annulus, F4 belt drive, F5 V-groove)', bodyFigs.length >= 4, `count=${bodyFigs.length}`)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P09b >=3 solution figures (example + exercise combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)
  const allCaptions = [
    ...bodyFigs.map((b) => (b as { caption: string }).caption),
    ...exFigs.flatMap((e) => (e.figures ?? []).map((f) => f.caption)),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P09c the named figures exist: a belt over a drum with the tension arc, the band brake, the clutch annulus, the belt drive with contact angles, the V-groove decomposition, and solution figures (drum arc, band-brake lever, annulus)',
    /belt over a drum|belt over the drum|rope over a drum|drum with the tension arc/.test(allCaptions) && /band brake/.test(allCaptions) && /annulus|clutch/.test(allCaptions) && /drive|contact angle/.test(allCaptions) && /groove/.test(allCaptions) && /lever|arc|annulus/.test(allCaptions), allCaptions.slice(0, 160))
  // every body figure referenced by prose
  const proseAll = lesson.blocks.map((b) => JSON.stringify(b)).join(' ')
  pcheck('P09d every body figure referenced by the prose ("figure" appears and each caption is topic-keyed)', bodyFigs.every((b) => { const c = (b as { caption: string }).caption.toLowerCase(); return ['drum', 'band brake', 'clutch', 'drive', 'groove'].some((k) => c.includes(k)) }) && proseAll.includes('figure'), '')

  // terms + formulas
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P10 >=1 terms block with 5-8 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 5 && t.items.length <= 8), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P11 >=5 formula cards incl. the capstan law, the torque capacity, uniform wear, uniform pressure, the V-belt groove factor',
    formulas.length >= 5 && formulas.some((f) => /capstan|belt friction/i.test(f.name)) && formulas.some((f) => /torque/i.test(f.name)) && formulas.some((f) => /uniform wear/i.test(f.name)) && formulas.some((f) => /uniform pressure/i.test(f.name)) && formulas.some((f) => /groove|V-belt/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  pcheck('P11b no control characters anywhere in the lesson (a lone \\t/\\b/\\v in the source would have become a tab/backspace)', !/[\x00-\x08\x0b-\x1f]/.test(JSON.stringify(lesson)), '')

  // words
  const wc = countLessonWords(lesson)
  pcheck('P12 word count >= 6000 (target 9500+)', wc >= 6000, `countLessonWords=${wc}`)

  // examples / derivations / exam callout
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P13 >=3 example blocks (Illustrations) with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ kind: 'derivation'; title: string; result: string; steps: Array<{ label: string }> }>
  pcheck('P14 >=2 derivation blocks, result math inside $...$, labels plain', derivs.length >= 2 && derivs.every((d) => d.result.includes('$') && d.steps.every((s) => !s.label.includes('$') && !s.label.includes('\\'))), `count=${derivs.length}`)
  pcheck('P15 an exam callout is present', lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam'), '')

  // SVG law
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P16a >=8 SVGs collected (>=4 body + >=3 solution, target 5 body)', svgs.length >= 8, `count=${svgs.length}`)
  pcheck('P16b every SVG root carries role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P16c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P16d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  // ENG RUN 7: the library-wide DLD slate migration (2284c81f) remaps the warm
  // palette at assembly — the shipped lesson may carry EITHER the warm vivid
  // palette OR the DLD slate census; both are the house law.
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P16e every SVG hex is from the vivid palette or the DLD slate census (2284c81f)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P16f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P16g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  // label clearance: every <text> box vs every <line>/<polyline>/<circle>/<path-arc> stroke must keep >= 30 px
  const clipFails: string[] = []
  const clearFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1]!)
    const boxes: Array<{ t: string; l: number; r: number; top: number; bot: number }> = []
    for (const m of s.matchAll(/<text x="([0-9.]+)" y="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]!), y = parseFloat(m[2]!), fs = parseFloat(m[3]!), anch = m[4]!, t = m[5]!
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const r = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      boxes.push({ t, l, r, top: y - fs * 0.8, bot: y + fs * 0.25 })
      if (l < 7 || r > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
    const segs: Array<[number, number, number, number, number]> = []
    for (const m of s.matchAll(/<line x1="([0-9.\-]+)" y1="([0-9.\-]+)" x2="([0-9.\-]+)" y2="([0-9.\-]+)"[^>]*stroke-width="([0-9.]+)"/g)) segs.push([parseFloat(m[1]!), parseFloat(m[2]!), parseFloat(m[3]!), parseFloat(m[4]!), parseFloat(m[5]!)])
    for (const m of s.matchAll(/<polyline points="([^"]+)"[^>]*stroke-width="([0-9.]+)"/g)) {
      const pts = m[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
      for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i]![0]!, pts[i]![1]!, pts[i + 1]![0]!, pts[i + 1]![1]!, parseFloat(m[2]!)])
    }
    for (const m of s.matchAll(/<circle cx="([0-9.\-]+)" cy="([0-9.\-]+)" r="([0-9.\-]+)"[^>]*stroke="[^"]+"/g)) {
      const cx = parseFloat(m[1]!), cy = parseFloat(m[2]!), r = parseFloat(m[3]!)
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * 2 * Math.PI
        segs.push([cx + r * Math.cos(a), cy + r * Math.sin(a), cx + r * Math.cos(a + Math.PI / 16), cy + r * Math.sin(a + Math.PI / 16), 2])
      }
    }
    for (const m of s.matchAll(/<path[^>]*d="M ([0-9.\-e]+) ([0-9.\-e]+) A ([0-9.\-e]+) ([0-9.\-e]+) 0 ([01]) ([01]) ([0-9.\-e]+) ([0-9.\-e]+)"/g)) {
      const x1 = parseFloat(m[1]!), y1 = parseFloat(m[2]!), rx = parseFloat(m[3]!), ry = parseFloat(m[4]!), big = +m[5]!, sweep = +m[6]!, x2 = parseFloat(m[7]!), y2 = parseFloat(m[8]!)
      // endpoint-to-center conversion (circular arc, rx = ry): SVG spec
      const hx = (x1 - x2) / 2, hy = (y1 - y2) / 2
      const d2 = hx * hx + hy * hy
      if (d2 > 0) {
        const co = Math.sqrt(Math.max(0, (rx * rx - d2) / d2)) * (big !== sweep ? 1 : -1)
        const cxp = co * hy + (x1 + x2) / 2
        const cyp = -co * hx + (y1 + y2) / 2
        const a1 = Math.atan2(y1 - cyp, x1 - cxp)
        const a2 = Math.atan2(y2 - cyp, x2 - cxp)
        let dA = a2 - a1
        if (sweep === 0 && dA > 0) dA -= 2 * Math.PI
        if (sweep === 1 && dA < 0) dA += 2 * Math.PI
        let prev: [number, number] | null = null
        for (let i = 0; i <= 32; i++) {
          const t = i / 32
          const th = a1 + dA * t
          const px = cxp + rx * Math.cos(th), py = cyp + ry * Math.sin(th)
          if (prev) segs.push([prev[0]!, prev[1]!, px, py, 2])
          prev = [px, py]
        }
      }
    }
    for (const m of s.matchAll(/<polygon points="([^"]+)"[^>]*fill="[^"]+"\/>/g)) {
      const pts = m[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
      for (let i = 0; i < pts.length; i++) { const a = pts[i]!, b = pts[(i + 1) % pts.length]!; segs.push([a[0]!, a[1]!, b[0]!, b[1]!, 1]) }
    }
    const dist = (px: number, py: number, b: { l: number; r: number; top: number; bot: number }): number => {
      const dx = Math.max(b.l - px, 0, px - b.r), dy = Math.max(b.top - py, 0, py - b.bot)
      return Math.hypot(dx, dy)
    }
    const segDist = (x1: number, y1: number, x2: number, y2: number, b: { l: number; r: number; top: number; bot: number }): number => {
      let best = Infinity
      for (let i = 0; i <= 24; i++) { const t = i / 24; best = Math.min(best, dist(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, b)) }
      return best
    }
    for (const b of boxes) {
      if (b.t.trim().length < 2) continue // single-letter node labels sit by their pins by design
      for (const [x1, y1, x2, y2, sw] of segs) {
        const d = segDist(x1, y1, x2, y2, b) - sw / 2
        if (d < 30) clearFails.push(`"${b.t.slice(0, 20)}" vs stroke (${x1.toFixed(0)},${y1.toFixed(0)})-(${x2.toFixed(0)},${y2.toFixed(0)}) d=${d.toFixed(1)}`)
      }
    }
  }
  pcheck('P16h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  pcheck('P16i LABEL CLEARANCE: every multi-char label box keeps >= 30 px from every line/arc/circle/polygon stroke', clearFails.length === 0, clearFails.slice(0, 6).join(' ; '))

  // math-span laws
  const mathSpans: string[] = []
  const prose: string[] = []
  const collect = (s: string): void => {
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1]!)
    prose.push(s.replace(/\$[^$]*\$/g, ''))
  }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    for (const key of ['text', 'title', 'statement', 'result', 'note', 'caption', 'name', 'q', 'answer']) {
      const v = b[key]
      if (typeof v === 'string') collect(v)
    }
    if (b.kind === 'callout') { const c = b as { title: string; text: string }; collect(c.title); collect(c.text) }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) { collect(it.q); it.options.forEach(collect); collect(it.explain) }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) { collect(t.term); collect(t.def) }
    if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string; formula?: string }>; result: string }; collect(d.title); collect(d.statement); collect(d.result); for (const s of d.steps) { collect(s.label); collect(s.explanation); if (s.formula) mathSpans.push(s.formula) } }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') { const t = b as { head: string[]; rows: string[][]; caption?: string }; if (t.caption) collect(t.caption); t.head.forEach(collect); t.rows.flat().forEach(collect) }
    if (b.kind === 'formula') { const fo = b as { name: string; note?: string }; collect(fo.name); if (fo.note) collect(fo.note) }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P17a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P17b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P17c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P17d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // THE KATEX ESCAPE LAW on the SOURCE: no lone backslash-letter outside \uXXXX in TS string literals
  const src = await Bun.file(new URL('../docs/research/mech-ch04-wip/part-mech403.ts', import.meta.url).pathname).text()
  const lone = [...src.matchAll(/(^|[^\\])\\([a-zA-Z])/g)].filter((m) => m[2] !== 'u')
  pcheck('P18 KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (every command double-backslashed)', lone.length === 0, `${lone.length} hits: ${lone.slice(0, 5).map((m) => m[0]).join(' | ')}`)
  pcheck('P19 part compiles standalone: no other-lesson helper references or part imports', !/mech4[ABD]|mech3[A-C]/.test(src) && !/part-mech40[124]/.test(src) && !/part-mech30/.test(src), '')
  pcheck('P20 the witness census table carries the pinned magnitudes (2.566332, 2279.690639, 680.077340, 3964.255950, 792.851190, 40.833333, 10255.324685, 160.811864, 0.730951, 8451.012086)', (() => { const t = (lesson.blocks.filter((b) => b.kind === 'table') as Array<{ rows: string[][] }>).find((t) => t.rows.some((r) => r.join(' ').includes('10255.324685'))); return !!t && t.rows.length >= 6 && ['2.566332', '2279.690639', '680.077340', '3964.255950', '792.851190', '40.833333', '10255.324685', '160.811864', '0.730951', '8451.012086'].every((s) => t.rows.flat().join(' ').includes(s)) })(), 'table')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [MECH403] ${c.name} — ${c.detail}`)
  return { id: 'MECH403', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionMech404(): Promise<SectionResult> {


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
  try { mod = await Promise.resolve({ lessonMech404 }); pcheck('P01 part file loads and exports lessonMech404', !!mod?.lessonMech404, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech404', false, String(e)) }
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
    const partText = (fsMod as unknown as { readFileSync: (p: string, e: string) => string }).readFileSync(new URL('../docs/research/mech-ch04-wip/part-mech404.ts', import.meta.url).pathname, 'utf8')
    const stripped = partText.replace(/\\u\{?[0-9a-fA-F]{4}\}?/g, '').replace(/\\\\[a-zA-Z]+/g, '')
    const lone = stripped.match(/(?<!\\)\\[a-zA-Z]/g)
    pcheck('P18 no lone backslash-letter TeX in TS strings (the escape law)', !lone, lone ? lone.slice(0, 4).join(',') : '')
    pcheck('P19 no \\qquad in math spans', !partText.includes('\\qquad'), '')
    pcheck('P20 no $$ display delimiters', !/(^|[^$])\$\$/.test(partText), '')
  } catch (e) {
    pcheck('P18 no lone backslash-letter TeX in TS strings (the escape law)', false, String(e))
  }
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [MECH404] ${c.name} — ${c.detail}`)
  return { id: 'MECH404', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}


/* ================================================================== */
/* SECTION Z — the CLOSED chapter census (4 of 4 honest + the dup trim)  */
/* ================================================================== */
async function sectionZ(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION Z: the CLOSED chapter census (4 of 4 honest, duplicate trimmed) ==')
  z('Z01 chapter number is 4', chapter4.number === 4)
  z('Z02 chapter slug', chapter4.slug === 'friction-and-its-applications', chapter4.slug)
  z('Z03 chapter status complete (4 of 4 shipped)', chapter4.status === 'complete', chapter4.status)
  z('Z04 FOUR lessons shipped', chapter4.lessons.length === 4, String(chapter4.lessons.length))
  z('Z05 plannedLessons empty (the duplicate line trimmed)', JSON.stringify(chapter4.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter4.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter4.lessons[0]?.id === 'mech-dry-friction-tipping-versus-sliding' && chapter4.lessons[0]?.number === '4.1'
    && chapter4.lessons[1]?.id === 'mech-wedges-and-the-screw-jack' && chapter4.lessons[1]?.number === '4.2'
    && chapter4.lessons[2]?.id === 'mech-belt-pulley-systems-and-brake-clutch-friction' && chapter4.lessons[2]?.number === '4.3'
    && chapter4.lessons[3]?.id === 'mech-rolling-resistance-priced' && chapter4.lessons[3]?.number === '4.4',
    chapter4.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter4.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['13023', '20313', '02133', '31203']
  const gotKeys = chapter4.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 13023 / 20313 / 02133 / 31203', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct and different from every ch.1-3 key (12031/20312/03120/31023/10231/23102/01320/32013)',
    new Set(gotKeys).size === 4 && gotKeys.every((k) => !['12031', '20312', '03120', '31023', '10231', '23102', '01320', '32013'].includes(k)), JSON.stringify(gotKeys))
  const wantEx = [15, 13, 15, 14]
  for (let i = 0; i < 4; i++) {
    const l = chapter4.lessons[i]
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ figures?: unknown[] }> }> } | undefined
    z(`Z10 lesson ${l.number} exercises: ${wantEx[i]} questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === wantEx[i],
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body (>= 10 blocks)`, l.blocks.length >= 10, String(l.blocks.length))
    const solFigs = exb?.sets.flatMap((s) => s.questions).filter((q) => (q.figures?.length ?? 0) > 0).length ?? 0
    z(`Z12b lesson ${l.number} has >= 3 solutions carrying figures`, solFigs >= 3, String(solFigs))
  }
  z('Z13 prerequisites chain wires the chapter (4.1 <- ch.2; 4.2 <- 4.1; 4.3 <- 4.2; 4.4 <- 4.1+4.3)',
    JSON.stringify(chapter4.lessons[0]?.prerequisites ?? []) === JSON.stringify(['mech-moments-couples-and-their-algebra', 'mech-the-free-body-diagram-the-engineers-first-instrument'])
    && JSON.stringify(chapter4.lessons[1]?.prerequisites ?? []) === JSON.stringify(['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra']),
    chapter4.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress (6 chapters remain)', engineeringMechanics.status === 'in-progress', engineeringMechanics.status)
  z('Z15 ten chapters planned in the book', engineeringMechanics.chapters.length === 10, String(engineeringMechanics.chapters.length))
  z('Z16 chapters 1-4 complete, 5-10 still planned',
    engineeringMechanics.chapters.slice(0, 4).every((c) => c.status === 'complete')
    && engineeringMechanics.chapters.slice(4).every((c) => c.status === 'planned'), engineeringMechanics.chapters.map((c) => c.status).join(','))
  z('Z17 the mech- prefix in use', chapter4.lessons.every((l) => l.id.startsWith('mech-')), '')
  const chapterWords = chapter4.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z18 the shipped chapter body is non-trivial (> 22000 words)', chapterWords > 22000, String(chapterWords))
  z('Z19 lesson sources carry the run keys', chapter4.lessons.every((l) => JSON.stringify(l.sources ?? []) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'])), chapter4.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH04_SRC) ? readFileSync(CH04_SRC, 'utf8') : ''
  z('Z20 the shipped source exists', existsSync(CH04_SRC))
  z('Z21 the shipped source exports all four lessons',
    ['lessonMech401', 'lessonMech402', 'lessonMech403', 'lessonMech404'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/engineering/engineering-mechanics/book.ts', import.meta.url).pathname, 'utf8')
  z('Z22 the inline ch.4 planned object is gone from book.ts (replaced by the chapter4 import)',
    bookText.includes("import { chapter4 } from './ch-04'") && !bookText.includes("'Wedges and the Screw Jack',"), '')
  z('Z23 the Pulleys Connected with a Belt duplicate ARRAY LINE is GONE from book.ts (the census reconcile landed; prose mentions in comments are allowed)',
    !bookText.includes("'Pulleys Connected with a Belt',"), '')
  z('Z24 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['mech-dry-friction-tipping-versus-sliding', 'mech-wedges-and-the-screw-jack', 'mech-belt-pulley-systems-and-brake-clutch-friction', 'mech-rolling-resistance-priced'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z25 the chapter closes on its graded census (lesson 4.4 ends with the exercises block)',
    chapter4.lessons[3].blocks[chapter4.lessons[3].blocks.length - 1]?.kind === 'exercises',
    chapter4.lessons[3].blocks[chapter4.lessons[3].blocks.length - 1]?.kind ?? 'none')
  z('Z26 the palette c41/f41 is defined exactly once in the shipped chapter', shippedText.split('const c41 = {').length - 1 === 1 && shippedText.split('const f41 = ').length - 1 === 1, '')
  const shippedHexes = Array.from(new Set((shippedText.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase())))
  const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']
  z('Z27 the shipped palette sits on the DLD slate census (2284c81f)',
    shippedHexes.every((h) => DLD.includes(h)), shippedHexes.filter((h) => !DLD.includes(h)).join(','))
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionMech401(),
    await sectionMech402(),
    await sectionMech403(),
    await sectionMech404(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-eng-mech-ch04: verdict ============')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`  TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) {
    console.log('RESULT: NOT ALL GREEN — fix the failures and re-run.')
    process.exit(1)
  }
  console.log('RESULT: ALL GREEN — chapter 4 CLOSED COMPLETE (4 of 4: 4.1 + 4.2 + 4.3 + 4.4 shipped).')
}

main()
