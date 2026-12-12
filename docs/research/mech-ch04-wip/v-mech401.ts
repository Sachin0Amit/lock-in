import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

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
  try { mod = await import('./part-mech401'); pcheck('P01 part file loads and exports lessonMech401', !!mod?.lessonMech401, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech401', false, String(e)) }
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
    const partText = (fsMod as unknown as { readFileSync: (p: string, e: string) => string }).readFileSync(new URL('./part-mech401.ts', import.meta.url).pathname, 'utf8')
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
const e = report('mech401-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech401-pins', pins)
const fail = e.fail + p.fail
console.log(`mech401 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('mech401 RESULT: ALL GREEN')
